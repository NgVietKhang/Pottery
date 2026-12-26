// Đất và ca nước trên cùng mặt bàn 400 × 400 với chậu.
const chunks = [
  [100,249,.86,-28], [168,199,1.02,-12], [249,210,.98,22], [301,251,.86,25],
  [236,265,1.15,-9], [148,267,.92,13], [58,299,.26,6], [325,305,.17,0]
];
const positions = [[112,216],[209,263],[275,189]];

export function mountClay(element) {
  element.innerHTML = `
    <defs>
      <radialGradient id="earth" cx=".32" cy=".12" r=".86">
        <stop stop-color="#ffcd8d"/><stop offset=".28" stop-color="#ea955d"/>
        <stop offset=".72" stop-color="#c05e39"/><stop offset=".93" stop-color="#984329"/>
        <stop offset="1" stop-color="#73302a"/>
      </radialGradient>
      <linearGradient id="imprint" x2="0" y2="1">
        <stop stop-color="#753721"/><stop offset=".68" stop-color="#ba5f3c"/>
        <stop offset="1" stop-color="#f3aa6b"/>
      </linearGradient>
      <linearGradient id="enamel">
        <stop stop-color="#168892"/><stop offset=".22" stop-color="#a3ffec"/>
        <stop offset=".57" stop-color="#35bfbb"/><stop offset=".91" stop-color="#006464"/>
        <stop offset="1" stop-color="#4dc4b3"/>
      </linearGradient>
      <g id="lump" stroke-linejoin="round">
        <path d="M-62 5Q-53-40-25-47L16-51Q54-46 61-12L67 17Q61 52 4 51Q-81 52-62 5Z"
          fill="url(#earth)" stroke="#733730" stroke-width="3"/>
        <path d="M-57 4Q-42-39-23-43L16-47Q39-41 46-27L1-12-42-16Z" fill="#ffca8b" opacity=".64"/>
        <path d="M-50 12L-25-1L5 1L27-10L13 4-20 8ZM17 36l11-12 15-3-12 7Z" fill="#87331d" opacity=".55"/>
        <path d="M-41-23Q-26-43 3-41M-21-18l10-2" fill="none" stroke="#ffe2a1" stroke-width="4"/>
      </g>
      <g id="drop">
        <path d="M0-18C-4-9-20 9-1 12C17 11 6-7 0-18" fill="#6ee4ff" stroke="#197397" stroke-width="2"/>
        <path d="M-4 1l1-4" stroke="white" stroke-width="3" stroke-linecap="round"/>
      </g>
    </defs>
    <g id="dough">
      <path d="M52 266Q50 190 106 161C156 113 257 129 301 170Q353 209 348 274C344 344 48 342 52 266"
        fill="url(#earth)" stroke="#6d352b" stroke-width="4"/>
      <g fill="none" stroke-linecap="round">
        <path d="M71 212Q94 154 175 143M196 142h11M103 293Q182 320 287 290" stroke="#ffdf96" stroke-width="5"/>
        <path d="M68 235Q108 318 286 264M143 168Q259 128 324 229M185 311q98 2 136-33" stroke="#95361e" stroke-width="5" opacity=".4"/>
        <path d="M79 243Q111 290 218 275M101 173Q127 152 158 151" stroke="#ffcd89" stroke-width="6"/>
      </g>
      <g id="chunks">${chunks.map(([x,y,r,a]) => `<use href="#lump" transform="translate(${x} ${y}) rotate(${a}) scale(${r})"/>`).join('')}</g>
      <g id="water">
        <path d="M89 208Q132 172 169 200T268 207T289 256Q277 301 201 279T129 272Q70 263 89 208"
          fill="#4dc8e5" fill-opacity=".64" stroke="#ffeac6" stroke-width="3"/>
        <path d="M105 212q15-18 44-11M114 247q10 14 36 4M215 269q50 12 69-16M234 230l11-3" fill="none" stroke="white" stroke-width="5" stroke-linecap="round"/>
        <use href="#drop" x="75" y="158"/><use href="#drop" x="319" y="128"/>
      </g>
    </g>
    <g id="pitcher" transform="translate(254 70) rotate(-30)" stroke-linejoin="round">
      <path d="M40-31Q109-36 77 9Q64 33 44 31" fill="none" stroke="#17364b" stroke-width="19"/>
      <path d="M40-31Q109-36 77 9Q64 33 44 31" fill="none" stroke="#ffbf53" stroke-width="11"/>
      <path d="M-81-53L-53-16L-47 44Q-43 64 43 49Q53 48 54 38L59-47Z" fill="url(#enamel)" stroke="#153957" stroke-width="4"/>
      <path d="M-52 2Q-14 22 56 1M-51 12Q-14 32 55 11" fill="none" stroke="#ffebaa" stroke-width="5"/>
      <path d="M-81-53C-6-88 99-55 46-38Q-10-25-81-53Z" fill="#064e68" stroke="#17364b" stroke-width="4"/>
      <path d="M-69-51Q6-70 49-42Q3-27-69-51" fill="#5ad8ef"/>
      <path d="M-70-51Q-4-25 49-41M-38-20l1 13M-34 26l1 12" fill="none" stroke="#ffffdd" stroke-width="5" stroke-linecap="round"/>
    </g>
    <g id="drips"><use href="#drop" x="150" y="113"/><use href="#drop" x="172" y="157"/></g>
    ${positions.map(([x,y], i) => `<ellipse id="pit${i}" cx="${x}" cy="${y}" rx="20" ry="14" fill="url(#imprint)" opacity=".8"/>
    <g id="stone${i}" transform="translate(${x} ${y})">
      <ellipse cy="12" rx="26" ry="11" fill="#67221f" opacity=".58"/>
      <circle r="34" fill="none" stroke="#fff5ae" stroke-dasharray="6 6" stroke-width="3"/>
      <path d="M-21 3L-10-18L9-22L22-6L16 14L-4 19L-19 13Z" fill="#444761" stroke="#17203c" stroke-width="3"/>
      <path d="M-18 2L-8-16L8-20L15-10L-1-4Z" fill="#bfc0bf"/>
      <path d="M-1-4L16-10L13 10L-5 15Z" fill="#767799"/>
    </g>`).join('')}`;
}

export function showClay(step, kneads, stones) {
  const show = (id, visible) => document.getElementById(id).style.display = visible ? '' : 'none';
  show('chunks', step === 'water' || (step === 'knead' && kneads < 2));
  show('water', step === 'knead' && kneads < 2);
  show('pitcher', step === 'water');
  show('drips', step === 'water');
  document.querySelector('#chunks').style.opacity = step === 'knead' && kneads === 1 ? .46 : 1;
  positions.forEach((_,i) => {
    show('stone'+i, step === 'clean' && stones.includes(i));
    show('pit'+i, step === 'smooth' || step === 'clean' && !stones.includes(i));
  });
}

export function nearestStone(x, y, stones) {
  const distance = i => Math.hypot(x-positions[i][0], y-positions[i][1]);
  const id = stones.reduce((a,b) => distance(a) < distance(b) ? a : b);
  return distance(id) <= 42 ? id : null;
}

export const dryTime = 1300;
const clamp = n => Math.max(0,Math.min(1,n));
const endpoint = shape => shape==='round' ? 0 : 1;
function dragAmount(shape,dx) {
  return clamp(endpoint(shape)+dx/108);
}
export function dragShape(shape,dx) {
  return dragAmount(shape,dx)<.5 ? 'round' : 'tapered';
}

// Hoạt cảnh chỉ minh họa. Các nút vẫn dùng được khi cảnh tải chậm
// hoặc khi mất ngữ cảnh WebGL.
export function clayWork(main,data,cancel) {
  const stage = main.querySelector('#stage'), pot = main.querySelector('#pot');
  const angle = main.querySelector('#viewAngle'), mode = main.querySelector('#clayMode');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let view, frame, paused = false, disposed = false, turned = false;
  let step, shape, kneads, touch, animation, start, elapsed = 0, from, lastAmount;
  const observer = new ResizeObserver(paint);
  observer.observe(stage);
  function paint() {
    cancelAnimationFrame(frame);
    if (paused || disposed || (!view && step!=='dry')) return;
    const shaping = step==='shape' || step==='dry';
    const ms = elapsed+performance.now()-start;
    const t = reduced.matches || !animation ? 1 : clamp(ms/animation.duration);
    // Một đồng hồ cho đất, thanh tiến độ và SVG nếu mất WebGL giữa chừng.
    if (step==='dry') main.style.setProperty('--dryness',t);
    if (!view) {
      if (t<1) frame = requestAnimationFrame(paint);
      return;
    }
    const pulse = t===1 ? 0 : Math.sin(Math.PI*t), action = animation?.action;
    const pour = action==='pour' && t<1;
    const moving = t<1 || !!touch;
    angle.disabled = !!touch || (!shaping && moving);
    const value = endpoint(shape);
    lastAmount = touch && shaping ? dragAmount(shape,touch.dx)
      : action==='spin' ? from+(value-from)*(1-(1-t)**3) : value;
    const tilt = touch && step==='water' ? clamp(.21+touch.length/105)
      : pour ? Math.min(1,from+5*t,4*(1-t)) : 0;
    const flow = pour ? clamp(Math.min(t-.23,.75-t)*12) : 0;
    const wet = step==='knead' ? (pour ? clamp((t-.23)*3) : 1)*[1,.65,0][kneads] : 0;
    const force = touch && step==='knead' ? clamp(.54+touch.length/140) : action==='press' ? pulse : 0;
    const rotation = touch ? (lastAmount-value)*.52 : action==='spin'
      ? animation.angle*(1-t)+(value-from)*pulse*.43 : 0;
    try {
      view.draw({shaping,turned,moving,amount:lastAmount,angle:rotation,
        dry:step==='dry' ? t : 0,tilt,flow,wet,force,at:touch ?? animation?.at});
    } catch {
      fallback();
      return;
    }
    if (t<1) frame = requestAnimationFrame(paint);
  }
  function update() {
    if (data.step!==step || data.shape!==shape || data.kneads!==kneads || (touch && step==='shape')) {
      animation = null;
      if (data.step==='knead' && step==='water') {
        from = touch ? clamp(.21+touch.length/105) : 0;
        animation = {action:'pour',duration:850};
      } else if (step==='knead' && data.kneads>kneads) {
        animation = {action:'press',duration:310,at:touch};
      } else if (data.step==='shape' && (shape!==data.shape || touch || step==='smooth')) {
        from = lastAmount ?? endpoint(data.shape);
        animation = {action:'spin',duration:340,angle:touch ? (from-endpoint(shape))*.52 : 0};
      } else if (data.step==='dry') {
        animation = {action:'dry',duration:dryTime*.83};
      }
      start = performance.now();
      elapsed = 0;
      if (data.step!==step && (data.step==='shape' || step==='shape' && data.step!=='dry')) turned = false;
      ({step,shape,kneads} = data);
    }
    touch = null;
    angle.hidden = !view || step==='dry';
    cancelAnimationFrame(frame);
    if (view || step==='dry') frame = requestAnimationFrame(paint);
  }
  function fallback() {
    if (disposed) return;
    view?.dispose();
    view = null;
    cancelAnimationFrame(frame);
    cancel();
    main.classList.remove('clay3d');
    angle.disabled = false;
    angle.hidden = true;
    mode.hidden = false;
    if (step==='dry') paint();
  }
  angle.onclick = () => {
    if (touch || paused || angle.disabled) return;
    turned = !turned;
    paint();
  };
  reduced.addEventListener('change',paint);
  import('./clay-scene.js').then(({mount}) => {
    if (disposed) return;
    cancel();
    view = mount(stage,pot,data,fallback);
    main.classList.add('clay3d');
    update();
    paint();
  }).catch(fallback);
  return {
    update,
    hit(event) {
      return !view || view.hit(event);
    },
    preview(point) {
      if (!view || step==='clean') return;
      touch = point;
      if (step!=='dry') animation = null;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    },
    cancel() {
      touch = null;
      paint();
    },
    stone(x,y) {
      return view ? view.stone(x,y) : nearestStone(x,y,data.stones);
    },
    pause() {
      if (paused) return;
      paused = true;
      elapsed += performance.now()-start;
      cancelAnimationFrame(frame);
    },
    resume() {
      if (!paused) return;
      paused = false;
      start = performance.now();
      paint();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener('change',paint);
      view?.dispose();
      angle.onclick = null;
      angle.disabled = false;
      angle.hidden = mode.hidden = true;
      main.classList.remove('clay3d');
      main.style.removeProperty('--dryness');
    }
  };
}
