import { adjust, cycle, reading } from './kiln.js';

export function fire(main, data, save, finish) {
  const get = selector => main.querySelector(selector);
  const stage = get('#stage'), pot = get('#pot'), controls = get('#kilnControls');
  const less = get('#lessAir'), more = get('#moreAir'), button = get('#kilnAction');
  const meter = get('#heatTrack'), angle = get('#viewAngle'), mode = get('#kilnMode');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const on = (target, event, fn) => target.addEventListener(event, fn, {signal:events.signal});
  let view, frame, paused = false, elapsed = 0, started = performance.now(), time = 0;
  let duration = cycle(data.kiln, motion.matches), addedAt = -Infinity;
  const active = () => !paused && !events.signal.aborted;

  function update() {
    const {phase, air} = data.kiln;
    const locked = ['holding','cooling'].includes(phase);
    const [,status,hint] = reading(data.kiln, 0);
    controls.dataset.heat = phase === 'lit' ? ['weak','warming','strong'][air] : phase;
    get('#heatLabel').textContent = status;
    get('#kilnHint').textContent = hint;
    get('#airLevel').textContent = ['Nhỏ','Vừa','Lớn'][air];
    meter.setAttribute('aria-valuetext', status);
    less.disabled = locked || air === 0;
    more.disabled = locked || air === 2;
    button.disabled = phase !== 'empty' && phase !== 'ready';
    button.textContent = locked ? status + ' · Tua nhanh' : phase === 'empty' ? 'Thêm củi' : 'Giữ nhiệt';
  }

  function set(state) {
    data.kiln = state;
    duration = cycle(state, motion.matches);
    elapsed = 0;
    update();
    save();
  }

  function input(action) {
    if (!active()) return;
    const previous = document.activeElement;
    const state = adjust(data.kiln, action);
    if (state === data.kiln) return;
    if (action === 'wood') addedAt = time;
    set(state);
    started = performance.now();
    paint();
    if (previous?.disabled && state.phase === 'lit')
      (more.disabled ? less : more).focus({preventScroll:true});
  }
  const wood = () => input('wood');
  on(button, 'keydown', event => { if (event.repeat) event.preventDefault(); });
  on(button, 'click', () => input(data.kiln.phase === 'empty' ? 'wood' : 'hold'));
  on(less, 'click', () => input(-1));
  on(more, 'click', () => input(1));
  on(pot, 'click', event => {
    const box = pot.getBoundingClientRect();
    const margin = Math.max(24, box.width*.105);
    if (Math.abs(event.clientX-box.x-box.width*.87) <= margin &&
        Math.abs(event.clientY-box.y-box.height*.86) <= margin) wood();
  });
  on(angle, 'click', () => { if (active()) { view?.turn(); paint(); } });
  on(motion, 'change', paint);

  function flat(heat) {
    get('#glow2d').setAttribute('opacity', heat);
    const {air, phase} = data.kiln;
    get('#fire2d').setAttribute('transform', 'translate(0 346) scale(1 ' + (heat*.82) + ')');
    get('#lever2d').setAttribute('cx', 11+18*air);
    get('#shutter2d').setAttribute('x', 10+18*air);
    get('#shutter2d').setAttribute('width', 42-18*air);
    const empty = phase === 'empty';
    get('#spare2d').style.display = empty ? '' : 'none';
    get('#fuel2d').style.display = empty ? 'none' : '';
  }

  function paint() {
    if (!active()) return;
    cancelAnimationFrame(frame);
    const now = performance.now();
    elapsed += now-started;
    time += now-started;
    started = now;
    if (duration && elapsed >= duration.ms) {
      if (duration.next === 'fired') return finish();
      set({phase:duration.next, air:1});
    }
    const progress = duration ? elapsed/duration.ms : 0;
    const [heat] = reading(data.kiln, progress);
    const level = Math.round(heat*100);
    if (meter.getAttribute('aria-valuenow') !== String(level)) {
      meter.style.setProperty('--level', level+'%');
      meter.setAttribute('aria-valuenow', level);
    }
    if (view) {
      const slide = motion.matches ? 1 : Math.min(1, (time-addedAt)/440);
      // Giới hạn số lần tính lại ánh sáng, thước nhiệt vẫn theo thời gian thực.
      const steps = data.kiln.phase === 'cooling' ? 10 : 4;
      const light = reading(data.kiln, Math.round(progress*steps)/steps)[0];
      try { view.draw(data.kiln, light, motion.matches ? 0 : time, slide); }
      catch { return fallback(); }
    } else flat(heat);
    if (duration || (view && heat && !motion.matches)) frame = requestAnimationFrame(paint);
  }

  function fallback() {
    if (events.signal.aborted) return;
    view?.dispose();
    view = null;
    pot.hidden = false;
    angle.hidden = true;
    mode.hidden = false;
    mode.textContent = 'Chế độ 2D';
    paint();
  }
  const observer = new ResizeObserver(() => { if (view) paint(); });
  observer.observe(stage);
  mode.hidden = false;
  mode.textContent = 'Đang tải lò 3D…';
  update();
  paint();
  import('./kiln-scene.js').then(({mount}) => {
    if (events.signal.aborted) return;
    view = mount(stage, data, wood, fallback);
    pot.hidden = mode.hidden = true;
    angle.hidden = false;
    paint();
  }).catch(fallback);

  return {
    pause() {
      if (!active()) return;
      elapsed += performance.now()-started;
      paused = true;
      cancelAnimationFrame(frame);
    },
    resume() {
      if (!paused) return;
      started = performance.now();
      paused = false;
      paint();
    },
    dispose() {
      events.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      view?.dispose();
      angle.hidden = mode.hidden = true;
      pot.hidden = false;
    }
  };
}
