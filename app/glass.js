import { gestures } from './gestures.js';
import { glass as workshop } from './workshops.js';
import { steps, order, key, blank } from './glass-draft.js';
import { bins, mountBatch, previewPour, mountFurnace } from './batch.js';
import { mountVase } from './vase.js';
import { chime, silence } from './sound.js';

const root = document.querySelector('#glassworks');
const get = s => root.querySelector(s);
const scene = get('#scene'), materials = get('#materials'), next = get('#continue');
const blow = get('#blow'), meter = get('meter'), again = get('#again');
let message, temporary = false;
function report(text) {
  get('#glassNotice').textContent = text;
  clearTimeout(message);
  message = setTimeout(() => get('#glassNotice').textContent = '', 3500);
}

export function reset() {
  delete data.thermal;
  Object.assign(data, blank(), {sound:data.sound});
  save();
}

const student = workshop.student;
export let data = student;
export function useSample() {
  data = workshop.data;
}
function save() {
  if (data !== student) return;
  try {
    localStorage.setItem(key,JSON.stringify(data));
    temporary = false;
  } catch {
    temporary = true;
    report('Thay đổi chỉ còn trong tab này.');
    if (data.step==='saved') get('#lesson').textContent = 'Lọ chỉ được giữ trong tab này.';
  }
}

const up = get('#powerUp'), down = get('#powerDown'), bubble = get('#bubble');
const mode = get('#glassMode'), turn = get('#turnGlass');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let view, mount, kind, flat, paused = true, ticket = 0, turned, drawVase, drawBatch, drawFurnace;
let frame, started, elapsed, duration, time, tilt = 0, working = false;
const station = step => ['select','grind','mix'].includes(step) ? 'batch'
  : ['heat','gas','cool','soft'].includes(step) ? 'furnace' : step==='saved' ? 'saved' : 'pipe';
const adjusting = () => ['heat','cool'].includes(data.step);
const high = () => data.step==='gas' || (data.step==='heat' ? !!data.thermal : !data.thermal);
const ready = () => data.thermal==='ready';

function controls() {
  const {step,items} = data;
  const [title,hint,action] = steps[step];
  root.dataset.step = step;
  get('h1').textContent = title;
  const blowing = step==='blow', saved = step==='saved', heating = step==='heat';
  get('#glassBack').setAttribute('aria-label', step==='select' ? 'Về trang đầu' : 'Quay lại');
  get('#glassSound').setAttribute('aria-pressed', data.sound);
  const lesson = get('#lesson');
  lesson.hidden = blowing;
  lesson.textContent = saved && data===student && temporary ? 'Lọ chỉ được giữ trong tab này.' : hint || '';
  next.hidden = blowing;
  next.disabled = step==='select' && items.length<3 || adjusting() && !ready();
  next.textContent = action || '';
  // Giữ tiêu điểm bàn phím trên hành động kế tiếp trong lúc chày đang chạy.
  next.setAttribute('aria-disabled',working || next.disabled);
  if (working) lesson.textContent = step==='grind' ? 'Đang nghiền riêng từng loại.' : 'Đang đổ bột vào bát chung.';
  if (step==='select') {
    next.textContent += ' · '+items.length+'/3';
    if (items.length===3) lesson.textContent = 'Đủ ba loại. Nghiền riêng từng loại trong cối.';
    for (const b of materials.children) b.setAttribute('aria-pressed',items.includes(+b.dataset.item));
  }
  const temp = get('#temperature');
  temp.hidden = station(step)!=='furnace';
  get('#power').hidden = !adjusting();
  bubble.hidden = !heating || !ready();
  if (!temp.hidden) {
    const changing = data.thermal==='changing';
    const hot = heating ? ready() : step==='gas' || step==='cool' && !data.thermal;
    temp.textContent = hot ? 'Nung phối liệu · 1.500–1.800 °C'
      : heating ? 'Mục tiêu nung · 1.500–1.800 °C'
      : changing ? 'Mục tiêu ủ · 700–1.200 °C' : 'Sau khi ủ · 700–1.200 °C';
    if (changing) lesson.textContent = heating ? 'Đang nung phối liệu · Tua nhanh' : 'Đang hạ nhiệt · Tua nhanh';
    if (ready()) lesson.textContent = heating ? 'Còn quá nóng để thổi. Chạm bọt CO₂ để xem phản ứng.'
      : 'Có thể tạo hình. Hạ nhiệt giúp thủy tinh đạt độ nhớt thích hợp.';
    up.disabled = high();
    down.disabled = !high();
    get('#powerLevel').textContent = high() ? 'Cao' : 'Thấp';
  }
  again.hidden = !['review','saved'].includes(step);
  blow.hidden = get('#auto').hidden = !blowing;
  get('#breath').hidden = !blowing && step!=='review';
  materials.hidden = step!=='select';
  turn.hidden = !view || kind==='pipe' && again.hidden;
  turn.setAttribute('aria-label',kind==='batch' ? 'Đổi góc xem bàn nguyên liệu'
    : kind==='furnace' ? 'Đổi góc xem nồi nấu' : 'Xoay xem lọ');
  turn.disabled = working || data.thermal==='changing';
  turn.setAttribute('aria-pressed',turned);
}

function flatScene() {
  scene.innerHTML = '<svg viewBox="0 0 400 430" aria-hidden="true"></svg>';
  const svg = scene.firstChild;
  const {step,items} = data;
  drawVase = drawBatch = drawFurnace = null;
  if (kind==='batch') drawBatch = mountBatch(svg,step,items);
  else if (kind==='furnace') drawFurnace = mountFurnace(svg);
  else drawVase = mountVase(svg,step==='saved');
}

function fallback() {
  view?.dispose();
  view = null;
  pouring.cancel();
  flat = true;
  root.classList.add('flatGlass');
  mode.textContent = 'Chế độ 2D';
  mode.hidden = false;
  turn.hidden = true;
  flatScene();
  paint();
}

function buildScene() {
  if (flat) return flatScene();
  if (!mount || view) return;
  try {
    view = mount(scene,kind,data.air,fallback);
    mode.hidden = true;
    turn.hidden = kind==='pipe' && again.hidden;
  } catch { fallback(); }
}

// Một đồng hồ cho cả thay đổi công suất và hình ảnh. Mốc nháp không chứa thời gian thực.
function paint() {
  if (paused) return;
  cancelAnimationFrame(frame);
  const now = performance.now();
  elapsed += now-started;
  time += now-started;
  started = now;
  if (reduced.matches && (kind==='pipe' || kind==='saved')) duration = 0;
  const t = duration ? Math.min(1,elapsed/duration) : 1;
  if (t===1 && working) {
    working = false;
    controls();
  }
  if (t===1 && data.thermal==='changing') {
    data.thermal = 'ready';
    controls();
    save();
  }
  const {step} = data;
  // Tự thổi chỉ diễn lại lượng hơi đã chọn. Thả tay giữ đúng nhịp vừa thổi.
  if (step==='review') showAir(Math.round(data.air*t*(2-t)));
  const air = kind==='pipe' ? meter.value : data.air;
  const clock = reduced.matches ? 0 : time;
  if (view) {
    try { view.draw(data,t,clock,air,turned,tilt); }
    catch { return fallback(); }
  } else if (drawBatch) drawBatch(t,tilt);
  else if (drawFurnace) drawFurnace(data,t,clock);
  else drawVase?.(air,t);
  // Dừng bọt ở màn đọc phương trình để nhường tài nguyên cho phần trình chiếu.
  const rising = step==='heat' && ready();
  if (t<1 || ((view || drawFurnace) && rising && !reduced.matches)) frame = requestAnimationFrame(paint);
}

function render(animate=false, auto=false) {
  const {step} = data;
  const target = station(step);
  const keepAngle = kind===target && (kind==='batch' || kind==='furnace');
  if (kind!==target) {
    view?.dispose();
    view = null;
    kind = target;
  }
  if (!keepAngle) turned = false;
  working = animate && !reduced.matches && ['grind','mix'].includes(step);
  controls();
  if (step==='blow') showAir(0);
  buildScene();
  duration = data.thermal==='changing' ? (reduced.matches ? 180 : 1350)
    : working ? (step==='grind' ? 1350 : 1650)
    : reduced.matches ? 0 : auto ? 580 : animate && step==='saved' ? 1100 : 0;
  elapsed = step==='mix' ? previewPour(tilt)*duration : 0;
  tilt = 0;
  started = performance.now();
  paint();
}

function go(step, air=0, auto=false) {
  pouring.cancel();
  const forward = order.indexOf(step)>order.indexOf(data.step);
  data.step = step;
  data.air = air;
  if (step==='heat' && !forward) data.thermal = 'ready';
  else delete data.thermal;
  if (step==='saved') data.product = {air, finished:true};
  render(forward,auto);
  save();
  if (data.sound) chime(step==='saved'?880:540);
  (step==='blow' ? blow : step==='select' ? materials.firstElementChild :
    next.disabled ? (high() ? down : up) : next).focus({preventScroll:true});
}

function power(higher) {
  if (!adjusting() || high()===higher) return;
  if (higher===(data.step==='heat')) data.thermal = 'changing';
  else delete data.thermal;
  render();
  save();
  (higher ? down : up).focus({preventScroll:true});
}

function showAir(value) {
  meter.value = value;
  meter.style.setProperty('--fill', value+'%');
  get('#airValue').textContent = value+'%';
}

let hold, breathFrame;
function amount(now=performance.now()) {
  // Khi GPU bận, lấy mốc của sự kiện nhấc tay, không tính thời gian đợi vẽ.
  const t = Math.max(0,now-hold.start)/1000;
  return Math.min(100,Math.round(10+96*(1-Math.exp(-t/1.5))));
}
function update() {
  const value = amount();
  if (meter.value!==value) {
    showAir(value);
    paint();
  }
  if (value<100) breathFrame = requestAnimationFrame(update);
}
function start(id, start) {
  if (paused || hold || data.step!=='blow') return;
  hold = {id, start};
  blow.textContent = 'Thả để chốt';
  blow.classList.add('holding');
  update();
}
function stop(commit=false, end) {
  if (!hold) return;
  const air = amount(end), {id} = hold;
  hold = null;
  cancelAnimationFrame(breathFrame);
  if (typeof id==='number' && blow.hasPointerCapture(id)) blow.releasePointerCapture(id);
  blow.classList.remove('holding');
  blow.textContent = 'Giữ để thổi';
  if (commit) go('review',air);
  else { showAir(0); paint(); }
}

blow.onpointerdown = event => {
  if (paused || data.step!=='blow' || !event.isPrimary || event.button!==0 || hold) return;
  blow.setPointerCapture(event.pointerId);
  start(event.pointerId,event.timeStamp);
};
blow.onpointerup = event => {
  if (hold?.id!==event.pointerId) return;
  last = event;
  stop(blow.hasPointerCapture(event.pointerId),event.timeStamp);
};
blow.onpointercancel = blow.onlostpointercapture = event => {
  if (hold?.id===event.pointerId) stop();
};
blow.oncontextmenu = event => event.preventDefault();
blow.onkeydown = event => {
  if (['Enter',' '].includes(event.key)) {
    event.preventDefault();
    if (!event.repeat) start(event.key,event.timeStamp);
  }
  if (event.key==='Escape') stop();
};
blow.onkeyup = event => {
  if (hold?.id===event.key) stop(true,event.timeStamp);
};
blow.onblur = () => stop();
window.addEventListener('blur', () => { stop(); pouring.cancel(); });
window.addEventListener('pagehide',pause);
window.addEventListener('pageshow', () => {
  if (!root.hidden && !root.inert && !document.hidden && !document.querySelector('dialog[open]')) unpause();
});

materials.innerHTML = bins();
function take(id) {
  const {items} = data;
  if (items.includes(id)) items.splice(items.indexOf(id),1);
  else items.push(id);
  render();
  save();
  if (data.sound) chime(480+id*80);
}

function cancelTilt() {
  tilt = 0;
  paint();
}
const pouring = gestures(scene, event => !paused && !working && data.step==='grind'
  && (flat || view && view.hit(event)>=0), ({dy}) => {
  if (reduced.matches) return;
  tilt = Math.max(0,Math.min(1,dy/82));
  paint();
}, ({dy}) => {
  if (dy>39) go('mix');
  else cancelTilt();
}, cancelTilt);

let last;
root.addEventListener('click', event => {
  const button = event.target.closest('button');
  const tray = event.target.closest('[data-tray]');
  const film = event.target.closest('.gas');
  const onModel = event.target===get('#glassCanvas') || tray || film;
  if (paused || (!button && !onModel) || hold || button===blow || button?.disabled) return;
  if ((button===next || button===turn) && (working || pouring())) return;
  if (event.pointerType==='touch' || event.sourceCapabilities?.firesTouchEvents) {
    if (last && event.timeStamp-last.timeStamp<280 &&
        Math.hypot(event.clientX-last.clientX,event.clientY-last.clientY)<20) return;
    last = event;
  } else if (event.detail>1) return;
  const {step} = data;
  const index = order.indexOf(step);
  if (onModel) {
    const id = tray ? +tray.dataset.tray : film ? 0 : view.hit(event);
    if (id<0) return;
    if (step==='select') take(id);
    else if (step==='heat' && ready()) go('gas');
  } else if (button===next) {
    if (step==='saved') root.dispatchEvent(new Event('complete'));
    else if (step==='review') go('saved',data.air);
    else if (step!=='blow' && (!adjusting() || ready())) go(order[index+1]);
  } else if (button===again) go('blow');
  else if (button.id==='glassBack' && !index) location.hash='';
  else if (button.id==='glassBack') go(order[index-1],step==='saved'?data.air:0);
  else if (button===up || button===down) power(button===up);
  else if (button===bubble && !bubble.hidden) go('gas');
  else if (button===turn) {
    turned = !turned;
    turn.setAttribute('aria-pressed',turned);
    paint();
  } else if (button.dataset.air) go('review', +button.dataset.air,true);
  else if (button.dataset.item) take(+button.dataset.item);
  else if (button.id==='glassSound') {
    data.sound = !data.sound;
    button.setAttribute('aria-pressed',data.sound);
    if (data.sound) chime();
    else silence();
    save();
  }
});
root.addEventListener('keydown', event => {
  if (event.repeat && event.key==='Enter') event.preventDefault();
});

const observer = new ResizeObserver(paint);
reduced.addEventListener('change',paint);

export function pause() {
  if (paused) return;
  elapsed += performance.now()-started;
  paused = true;
  root.classList.add('glassPaused');
  stop();
  pouring.cancel();
  cancelAnimationFrame(frame);
  silence();
}
export function unpause() {
  if (!paused || root.hidden) return;
  paused = false;
  root.classList.remove('glassPaused');
  started = performance.now();
  paint();
}
export function leave() {
  pause();
  ticket++;
  observer.disconnect();
  view?.dispose();
  view = drawVase = drawBatch = drawFurnace = null;
  scene.replaceChildren();
  clearTimeout(message);
  get('#glassNotice').textContent = '';
}
export function resume() {
  if (data === student && workshop.warning) {
    report(workshop.warning);
    workshop.warning = null;
  }
  const current = ++ticket;
  paused = flat = false;
  time = tilt = 0;
  turned = false;
  last = null;
  root.classList.remove('flatGlass','glassPaused');
  mode.textContent = 'Đang tải xưởng 3D…';
  mode.hidden = false;
  render();
  observer.observe(scene);
  if (!mount) import('./glass-scene.js').then(module => {
    if (current!==ticket) return;
    mount = module.mount;
    buildScene();
    paint();
  }).catch(() => {
    if (current===ticket) fallback();
  });
}
