import { glass as workshop } from './workshops.js';
import { steps, order, key, blank } from './glass-draft.js';
import { bins, mortar, furnace } from './batch.js';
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

let draw;
function render() {
  const {step, items, air} = data;
  const [title, hint, action] = steps[step];
  root.dataset.step = step;
  get('h1').textContent = title;
  const blowing = step==='blow', saved = step==='saved';
  get('#glassBack').setAttribute('aria-label', step==='select' ? 'Về trang đầu' : 'Quay lại');
  get('#glassSound').setAttribute('aria-pressed', data.sound);
  get('#lesson').hidden = blowing;
  get('#lesson').textContent = saved && data === student && temporary ? 'Lọ chỉ được giữ trong tab này.' : hint || '';
  next.hidden = blowing;
  next.disabled = step==='select' && items.length<3;
  next.textContent = action || '';
  if (step==='select') {
    next.textContent += ' · '+items.length+'/3';
    if (items.length===3) get('#lesson').textContent = 'Đã đủ nguyên liệu. Nghiền riêng từng loại trong cối.';
  }
  again.hidden = !['review','saved'].includes(step);
  blow.hidden = get('#auto').hidden = !blowing;
  get('#breath').hidden = !blowing && step!=='review';
  materials.hidden = step!=='select';
  draw = null;
  scene.innerHTML = '<svg viewBox="0 0 400 430" aria-hidden="true"></svg>';
  const svg = scene.firstChild;
  if (['select','grind','mix'].includes(step)) {
    svg.innerHTML = mortar(step, items);
    for (const button of materials.children) button.setAttribute('aria-pressed',items.includes(+button.dataset.item));
  } else if (['heat','gas','cool'].includes(step)) {
    const hot = step!=='cool';
    svg.innerHTML = furnace(hot);
    scene.insertAdjacentHTML('beforeend',`
      <div id="temperature" class="tray">
        <i aria-hidden="true"></i>
        <div>${hot?'Nung phối liệu':'Ủ trước khi tạo hình'}<br>
        <b>${hot?'1.500–1.800':'700–1.200'} °C</b></div>
      </div>
      ${step==='heat'?'<button id="bubble" aria-label="Bọt CO₂ · Xem phản ứng">CO₂</button>':''}`);
  } else {
    draw = mountVase(svg,saved);
    showAir(step==='soft' ? 8 : air);
    if (step==='soft') scene.insertAdjacentHTML('beforeend',
      '<p class="tray">Hai khoảng nhiệt trên dùng trong sản xuất. Khi đun nóng, thủy tinh mềm dần.</p>');
  }
}

function go(step, air=0) {
  data.step = step;
  data.air = air;
  if (step==='saved') data.product = {air, finished:true};
  render();
  save();
  if (data.sound) chime(step==='saved'?880:540);
  (step==='blow' ? blow : step==='select' ? materials.firstElementChild : next).focus({preventScroll:true});
}

function showAir(value) {
  meter.value = value;
  meter.style.setProperty('--fill', value+'%');
  get('#blowHint').textContent = value ? value+'%' : 'Thả để chốt';
  draw(value);
}

let hold, frame;
function amount() {
  const t = (performance.now()-hold.start)/1000;
  return Math.min(100,Math.round(10+96*(1-Math.exp(-t/1.5))));
}
function update() {
  const value = amount();
  if (meter.value!==value) showAir(value);
  if (value<100) frame = requestAnimationFrame(update);
}
function start(id) {
  if (hold || data.step!=='blow') return;
  hold = {id, start:performance.now()};
  blow.textContent = 'Thả để chốt';
  blow.classList.add('holding');
  update();
}
function stop(commit=false) {
  if (!hold) return;
  const air = amount(), {id} = hold;
  hold = null;
  cancelAnimationFrame(frame);
  if (typeof id==='number' && blow.hasPointerCapture(id)) blow.releasePointerCapture(id);
  blow.classList.remove('holding');
  blow.textContent = 'Giữ để thổi';
  if (commit) go('review',air);
  else showAir(0);
}

blow.onpointerdown = event => {
  if (!event.isPrimary || event.button!==0 || hold) return;
  blow.setPointerCapture(event.pointerId);
  start(event.pointerId);
};
blow.onpointerup = event => {
  if (hold?.id!==event.pointerId) return;
  last = event;
  stop(blow.hasPointerCapture(event.pointerId));
};
blow.onpointercancel = blow.onlostpointercapture = event => {
  if (hold?.id===event.pointerId) stop();
};
blow.oncontextmenu = event => event.preventDefault();
blow.onkeydown = event => {
  if (['Enter',' '].includes(event.key)) {
    event.preventDefault();
    if (!event.repeat) start(event.key);
  }
  if (event.key==='Escape') stop();
};
blow.onkeyup = event => {
  if (hold?.id===event.key) stop(true);
};
blow.onblur = () => stop();
for (const event of ['blur','pagehide']) window.addEventListener(event, () => {
  if (!root.hidden) pause();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && !root.hidden) pause();
});

materials.innerHTML = bins();
let last;
root.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || hold || button===blow || button.disabled) return;
  if (event.pointerType==='touch' || event.sourceCapabilities?.firesTouchEvents) {
    if (last && event.timeStamp-last.timeStamp<280 &&
        Math.hypot(event.clientX-last.clientX,event.clientY-last.clientY)<20) return;
    last = event;
  } else if (event.detail>1) return;
  const {step,items} = data;
  const index = order.indexOf(step);
  if (button===next) {
    if (step==='saved') root.dispatchEvent(new Event('complete'));
    else if (step==='review') go('saved',data.air);
    else if (step!=='blow') go(order[index+1]);
  } else if (button===again) go('blow');
  else if (button.id==='glassBack' && !index) location.hash='';
  else if (button.id==='glassBack') go(order[index-1],step==='saved'?data.air:0);
  else if (button.id==='bubble') go('gas');
  else if (button.dataset.air) go('review', +button.dataset.air);
  else if (button.dataset.item) {
    const id = +button.dataset.item;
    if (items.includes(id)) items.splice(items.indexOf(id),1);
    else items.push(id);
    render();
    save();
    if (data.sound) chime(480+id*80);
  } else if (button.id==='glassSound') {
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

export function pause() {
  stop();
  silence();
}
export function resume() {
  if (data === student && workshop.warning) {
    report(workshop.warning);
    workshop.warning = null;
  }
  render();
}
