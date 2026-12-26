// Góc xem và độ phủ chỉ phục vụ thao tác. Dữ liệu tranh vẫn là actions v1/v2.
export function painting(main, data, pad, glass, handling) {
  const get = selector => main.querySelector(selector);
  const stage = get('#stage'), pot = get('#pot'), canvas = get('#paint');
  const modes = get('#paintModes'), turn = get('#turnControls');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  main.classList.add('painting');
  let view, disposed, paused, step, turning = false;
  let angle = 0, rotation = 0, coverage = 0, from, start, frame, dirty = true;
  const observer = new ResizeObserver(() => {
    draw();
    pad.position();
    glass.refresh();
  });
  observer.observe(stage);

  // Đổi màn hình có thể đổi DPR mà không đổi chiều rộng CSS.
  let density;
  function watchDensity() {
    density = matchMedia(`(resolution: ${devicePixelRatio}dppx)`);
    density.addEventListener('change',densityChanged,{once:true});
  }
  function densityChanged() {
    watchDensity();
    pad.finish();
    handling.cancel();
    draw();
  }
  watchDensity();

  function draw(patch) {
    if (!view || paused || disposed) return;
    cancelAnimationFrame(frame);
    if (start!=null) {
      const t = reduced.matches ? 1 : Math.min(1,(performance.now()-start)/460);
      coverage = from+(1-from)*t;
      if (t<1) frame = requestAnimationFrame(() => draw());
      else start = null;
    }
    try {
      view.draw(rotation,coverage,dirty,patch);
      dirty = false;
    } catch {
      fallback();
    }
  }
  function request() {
    if (!view || paused || disposed) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => draw());
  }
  function controls() {
    const editing = step==='draw';
    modes.hidden = !editing || !get('#paintMode').hidden;
    modes.inert = !view;
    turn.hidden = !turning;
    main.classList.toggle('turning',turning);
    get('#drawMode').setAttribute('aria-pressed',!turning);
    get('#turnMode').setAttribute('aria-pressed',turning);
    get('#palette').hidden = !editing || turning;
    const enabled = (editing && !turning) || step==='fired' || step==='inspect';
    canvas.tabIndex = enabled ? 0 : -1;
    canvas.setAttribute('aria-disabled',!enabled);
    if (editing) get('h1').textContent = turning ? 'Kéo ngang để xoay' : 'Vẽ lên chậu';
  }
  function rotate(value) {
    rotation = angle = Math.max(-1.35,Math.min(1.35,value));
    draw();
  }
  modes.onclick = e => {
    const button = e.target.closest('button');
    if (!button || pad.busy() || handling()) return;
    if ((button.id==='turnMode')===turning) return;
    turning = button.id==='turnMode';
    controls();
    rotate(turning ? .52 : 0);
  };
  turn.onclick = e => {
    const button = e.target.closest('button');
    if (!button || handling()) return;
    rotate(button.value ? angle+Number(button.value) : 0);
  };
  function fallback() {
    if (disposed) return;
    view?.dispose();
    view = null;
    cancelAnimationFrame(frame);
    pad.finish();
    handling.cancel();
    main.classList.remove('paint3d');
    get('#paintMode').hidden = false;
    turning = false;
    controls();
    pad.position();
    glass.refresh();
  }
  import('./paint-scene.js').then(({mount}) => {
    if (disposed) return;
    // Kết thúc nét trước khi đổi phép chiếu nếu mô-đun tải chậm.
    pad.finish();
    handling.cancel();
    view = mount(stage,pot,canvas,data.shape,fallback);
    main.classList.add('paint3d');
    controls();
    draw();
    pad.position();
    glass.refresh();
  }).catch(fallback);

  return {
    update() {
      if (step!==data.step) {
        const sweeping = step==='glaze' && data.step==='preview';
        from = coverage;
        start = sweeping ? performance.now() : null;
        step = data.step;
        if (!sweeping) coverage = ['draw','glaze'].includes(step) ? 0 : 1;
        angle = rotation = 0;
        turning = false;
        request();
      }
      controls();
    },
    ink(patch) {
      // drawing.js đã gom các mẫu di chuyển trong cùng một khung.
      const partial = patch && !dirty;
      dirty = true;
      if (patch) draw(partial && patch);
      else request();
    },
    hitAt(x,y) { return view?.hitAt(x,y); },
    pick(x,y) { return view ? view.pick(x,y) : [x,y]; },
    project(x,y) { return view ? view.project(x,y) : [x,y]; },
    preview(point) {
      if (turning) rotation = Math.max(-1.35,Math.min(1.35,angle+point.dx/128));
      else if (step==='glaze') coverage = Math.min(1,point.length/195);
      else return;
      request();
    },
    cancel() {
      rotation = angle;
      if (step==='glaze') coverage = 0;
      request();
    },
    turn(point) { rotate(angle+point.dx/128); },
    pause() { paused = performance.now(); cancelAnimationFrame(frame); },
    resume() {
      if (start!=null && paused) start += performance.now()-paused;
      paused = null;
      draw();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      density.removeEventListener('change',densityChanged);
      view?.dispose();
      modes.onclick = turn.onclick = null;
      modes.hidden = turn.hidden = get('#paintMode').hidden = true;
      main.classList.remove('painting','paint3d','turning');
    }
  };
}
