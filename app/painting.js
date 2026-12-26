// Góc xem và độ phủ chỉ phục vụ thao tác. Dữ liệu tranh vẫn là actions v1/v2.
export function painting(main, data, pad, glass, handling) {
  const get = selector => main.querySelector(selector);
  const stage = get('#stage'), pot = get('#pot'), canvas = get('#paint');
  const modes = get('#paintModes'), turn = get('#turnControls');
  const finish = get('#finish'), edge = get('#wetEdge');
  const turnSlice = get('#turnSlice');
  const automatic = {x:155,y:115};
  let source = automatic;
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

  // Dùng cùng bán kính cho lớp trong trên lưới và hình chiếu 2D.
  // Nửa đầu lan trên bụng, phần cuối đi vòng qua hai bên tới lưng chậu.
  function flatCoat(radius) {
    if (!radius || coverage===1) {
      if (!finish.style.clipPath) return;
      finish.style.removeProperty('clip-path');
      edge.setAttribute('r',0);
      return;
    }
    const {x,y} = source, r = radius/.00745;
    finish.style.clipPath = `circle(${r/4}% at ${x/4}% ${y/4}%)`;
    edge.setAttribute('cx',x);
    edge.setAttribute('cy',y);
    edge.setAttribute('r',r);
  }

  function draw(patch) {
    if (paused || disposed) return;
    cancelAnimationFrame(frame);
    if (start!=null) {
      const t = reduced.matches ? 1 : Math.min(1,(performance.now()-start)/460);
      coverage = from+(1-from)*t;
      if (t<1) frame = requestAnimationFrame(() => draw());
      else start = null;
    }
    const radius = 2*coverage + 2.75*coverage**5;
    if (!view) return flatCoat(radius);
    const coating = step==='glaze' || step==='preview';
    try {
      view.draw(rotation,coverage,dirty,patch,coating ? source : null,radius);
      dirty = false;
    } catch {
      fallback();
    }
  }
  function request() {
    if (paused || disposed) return;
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
  turnSlice.onclick = () => {
    if (!view || handling() || paused) return;
    try {
      view.turnSlice();
    } catch {
      fallback();
    }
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
    draw();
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
    flatCoat(0);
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
        start = sweeping && coverage<1 ? performance.now() : null;
        if (!sweeping) source = automatic;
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
    section(color) {
      if (!view || step!=='inspect' || paused) return;
      try {
        view.section(color);
      } catch {
        fallback();
      }
    },
    hitAt(x,y) { return view?.hitAt(x,y); },
    pick(x,y) { return view ? view.pick(x,y) : [x,y]; },
    project(x,y) { return view ? view.project(x,y) : [x,y]; },
    preview(point) {
      if (turning) rotation = Math.max(-1.35,Math.min(1.35,angle+point.dx/128));
      else if (step==='glaze') {
        if (!coverage) {
          source = {x:point.x,y:point.y};
          coverage = .04;
          return draw();
        }
        coverage = Math.min(1,.04+.96*point.length/195);
      } else return;
      request();
    },
    cancel() {
      rotation = angle;
      if (step==='glaze') {
        source = automatic;
        coverage = 0;
      }
      request();
    },
    turn(point) { rotate(angle+point.dx/128); },
    pause() { paused = performance.now(); cancelAnimationFrame(frame); },
    resume() {
      if (start!=null && paused) start += performance.now()-paused;
      paused = null;
      draw();
      glass.refresh();
    },
    dispose() {
      disposed = true;
      flatCoat(0);
      cancelAnimationFrame(frame);
      observer.disconnect();
      density.removeEventListener('change',densityChanged);
      view?.dispose();
      modes.onclick = turn.onclick = turnSlice.onclick = null;
      modes.hidden = turn.hidden = get('#paintMode').hidden = true;
      main.classList.remove('painting','paint3d','turning');
    }
  };
}
