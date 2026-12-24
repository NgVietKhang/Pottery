import { cement as workshop } from './workshops.js';
import { steps, order, key, blank, inRange } from './cement-draft.js';
import { gestures } from './gestures.js';
import { factory } from './factory.js';
import { casting } from './casting.js';
import { timer as createTimer } from './timer.js';
import { chime, silence } from './sound.js';

const root = document.querySelector('#cement');
const get = selector => root.querySelector(selector);
const range = get('input'), scene = get('#plant > svg'), next = get('#process');
const hint = get('#explanation'), preset = get('#preset');
const transition = createTimer();
let notice, temporary = false;
function report(text) {
  get('#cementNotice').textContent = text;
  clearTimeout(notice);
  notice = setTimeout(() => get('#cementNotice').textContent = '', 3200);
}

export function reset() {
  delete data.power;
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
    localStorage.setItem(key, JSON.stringify(data));
    temporary = false;
  } catch {
    temporary = true;
    report('Thay đổi chỉ còn trong tab này.');
  }
}

const plant = get('#plant'), angle = get('#turnFactory'), mode = get('#factoryMode');
const up = get('#kilnUp'), down = get('#kilnDown');
let view, pending, paused = false, turned = false, drag;

// Hủy lượt tải cũ khi đổi xưởng hoặc sang bàn trộn.
function leaveFactory() {
  pending = null;
  view?.dispose();
  view = null;
  turned = false;
  angle.setAttribute('aria-pressed','false');
  angle.hidden = mode.hidden = true;
}

function fallback() {
  gesture.cancel();
  leaveFactory();
  mode.hidden = false;
  scene.innerHTML = factory(data.step,data.power);
  if (data.step === 'ratio') adjust();
}

function displayFactory() {
  if (view) {
    view.update(data,turned);
    return;
  }
  scene.innerHTML = factory(data.step,data.power);
  if (!mode.hidden || pending) return;
  const ticket = pending = import('./factory-scene.js');
  ticket.then(({mount}) => {
    if (ticket !== pending) return;
    view = mount(plant,fallback);
    scene.replaceChildren();
    angle.hidden = false;
    view.update(data,turned);
    if (paused) view.pause();
  }).catch(() => {
    if (ticket === pending) fallback();
  });
}

function adjust() {
  const n = data.limestone = range.valueAsNumber;
  get('#addLime span').textContent = n + '%';
  get('#addClay span').textContent = 100 - n + '%';
  get('#addLime').disabled = n === 100;
  get('#addClay').disabled = n === 0;
  range.style.setProperty('--lime', n + '%');
  range.setAttribute('aria-valuetext', n + '% đá vôi, ' + (100-n) + '% đất sét');
  next.disabled = !inRange(n);
  hint.textContent = next.disabled ? steps.ratio[1] : 'Tỉ lệ phù hợp. Hãy nghiền nhỏ nguyên liệu.';
  for (const [i, pile] of scene.querySelectorAll('.pile').entries()) {
    const amount = i ? 100 - n : n;
    pile.setAttribute('transform', 'translate(0 ' + 138*(1-Math.sqrt(amount/100)) + ')');
  }
  view?.update(data,turned);
}
range.oninput = adjust;
range.onchange = save;

// Kéo lên làm đầy chính phễu đang chạm. Chỉ ghi nháp khi nhấc tay.
const gesture = gestures(plant, event => {
  if (paused || data.step !== 'ratio' || event.target.id !== 'factoryCanvas') return false;
  const side = view.hopper(event);
  if (!side) return false;
  drag = {side,initial:data.limestone};
  return true;
}, point => {
  range.value = drag.initial - drag.side * Math.round(point.dy * .55);
  adjust();
}, point => {
  range.value = drag.initial + drag.side * (point.length < 5 ? 5 : -Math.round(point.dy * .55));
  adjust();
  save();
}, () => {
  range.value = drag.initial;
  adjust();
});

function power() {
  const level = data.power;
  down.disabled = level === 0;
  up.disabled = level === 2;
  next.disabled = level !== 1;
  get('#kilnPower output').textContent = ['Công suất thấp','≈ 1.450 °C','Công suất cao'][level];
  hint.textContent = [steps.rotary[1],'Đủ nhiệt. Nung phối liệu để tạo clinker.',
    'Nhiệt quá cao. Giảm công suất về khoảng 1.450 °C.'][level];
}

function render() {
  transition.stop();
  const {step, retry} = data;
  const [title, text, action] = steps[step];
  const site = order.indexOf(step) >= order.indexOf('use');
  root.dataset.step = step;
  root.dataset.place = site ? 'site' : ['ratio','crushed','mixed'].includes(step) ? 'yard' : 'hall';
  get('h1').textContent = title;
  get('#cementSound').setAttribute('aria-pressed', data.sound);
  get('#cementBack').setAttribute('aria-label', step === 'ratio' ? 'Quay lại · Xưởng gốm' : 'Quay lại');
  hint.textContent = retry ? 'Thêm nước vẫn thiếu cốt liệu thô. Hãy chọn vật liệu có hạt lớn hơn cát.'
    : step === 'saved' && data === student && temporary ? 'Bệ chỉ được giữ trong tab này.' : text;
  get('#toGarden').hidden = step !== 'saved';
  get('#ratio').hidden = preset.hidden = step !== 'ratio';
  get('#moreWater').hidden = get('#gravel').hidden = step !== 'mortar';
  next.className = step === 'saved' ? 'round' : 'action';
  next.hidden = !action;
  next.disabled = false;
  next.textContent = action || '';
  get('#kilnPower').hidden = step !== 'rotary';
  if (site) {
    leaveFactory();
    scene.innerHTML = casting(step);
  } else displayFactory();
  if (step === 'rotary') power();
  if (step === 'ratio') {
    range.value = data.limestone;
    adjust();
  }
  if (step === 'curing') {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    transition.start(() => go('hard', true), reduced ? 0 : 2200);
  }
}

function go(step, automatic = false) {
  gesture.cancel();
  if (step === 'rotary') data.power = 0;
  else delete data.power;
  data.retry = step === 'mortar' && data.step === 'mortar';
  if (step === 'ratio' && data.step === 'saved') data.limestone = 55;
  if (step === 'saved') data.product = {cast:true, pattern:1};
  data.step = step;
  save();
  render();
  if (data.sound && !automatic) chime(data.retry ? 330 : step === 'saved' ? 880 : 550);
  const focus = step === 'saved' ? get('#toGarden') : step === 'ratio' ? range : step === 'rotary' ? up : step === 'mortar' ? get('#moreWater') : next;
  focus.focus({preventScroll:true});
}

let last;
root.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (paused || gesture() || !button || button.disabled || button.closest('[hidden]')) return;
  if (event.pointerType === 'touch' || event.sourceCapabilities?.firesTouchEvents) {
    if (last && event.timeStamp-last.timeStamp < 280 &&
        Math.hypot(event.clientX-last.clientX,event.clientY-last.clientY) < 20) return;
    last = event;
  } else if (event.detail > 1) return;
  const {step} = data;
  const i = order.indexOf(step);
  if (button === angle) {
    turned = !turned;
    angle.setAttribute('aria-pressed',turned);
    view.update(data,turned);
  } else if (step === 'rotary' && (button === up || button === down)) {
    data.power += button === up ? 1 : -1;
    power();
    save();
    displayFactory();
    if (button.disabled) (button === up ? down : up).focus({preventScroll:true});
  } else if (step === 'ratio' && [preset,get('#addLime'),get('#addClay')].includes(button)) {
    range.value = button === preset ? 80 : data.limestone + (button.id === 'addLime' ? 5 : -5);
    adjust();
    save();
    if (data.sound) chime();
  } else if (button.id === 'cementSound') {
    data.sound = !data.sound;
    button.setAttribute('aria-pressed', data.sound);
    if (data.sound) chime();
    else silence();
    save();
  } else if (button.id === 'cementBack') {
    if (!i) location.hash = 'gom';
    else go(step === 'hard' ? 'poured' : order[i-1]);
  } else if (button.id === 'toGarden') root.dispatchEvent(new Event('complete'));
  else if (button === next) {
    if (!steps[step][2] || (step === 'ratio' && !inRange(data.limestone))
        || (step === 'rotary' && data.power !== 1)) return;
    go(step === 'saved' ? 'ratio' : order[i+1]);
  } else if (step === 'mortar' && ['gravel','moreWater'].includes(button.id)) go(button.id === 'gravel' ? 'concrete' : 'mortar');
});
root.addEventListener('keydown', event => {
  if (event.repeat && event.key === 'Enter') event.preventDefault();
});

export function pause() {
  gesture.cancel();
  paused = true;
  view?.pause();
  transition.pause();
  silence();
}
export function unpause() {
  paused = false;
  view?.resume();
  transition.resume();
}
export function leave() {
  gesture.cancel();
  transition.stop();
  leaveFactory();
}
export function resume() {
  paused = false;
  if (data === student && workshop.warning) {
    report(workshop.warning);
    workshop.warning = null;
  }
  render();
}
