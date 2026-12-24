import { cement as workshop } from './workshops.js';
import { steps, order, key, blank, inRange } from './cement-draft.js';
import { factory } from './factory.js';
import { casting } from './casting.js';
import { timer as createTimer } from './timer.js';
import { chime, silence } from './sound.js';

const root = document.querySelector('#cement');
const get = selector => root.querySelector(selector);
const range = get('input'), scene = get('#plant svg'), next = get('#process');
const hint = get('#explanation'), preset = get('#preset');
const transition = createTimer();
let notice, temporary = false;
function report(text) {
  get('#cementNotice').textContent = text;
  clearTimeout(notice);
  notice = setTimeout(() => get('#cementNotice').textContent = '', 3200);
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
    localStorage.setItem(key, JSON.stringify(data));
    temporary = false;
  } catch {
    temporary = true;
    report('Thay đổi chỉ còn trong tab này.');
  }
}

function adjust() {
  const n = data.limestone = range.valueAsNumber;
  get('#ratio span:first-child').textContent = n + '%';
  get('#ratio span:last-child').textContent = 100 - n + '%';
  range.style.setProperty('--lime', n + '%');
  range.setAttribute('aria-valuetext', n + '% đá vôi, ' + (100-n) + '% đất sét');
  next.disabled = !inRange(n);
  hint.textContent = next.disabled ? steps.ratio[1] : 'Tỉ lệ phù hợp. Hãy nghiền nhỏ nguyên liệu.';
  for (const [i, pile] of scene.querySelectorAll('.pile').entries()) {
    const amount = i ? 100 - n : n;
    pile.setAttribute('transform', 'translate(0 ' + 138*(1-Math.sqrt(amount/100)) + ')');
  }
}
range.oninput = adjust;
range.onchange = save;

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
  scene.innerHTML = site ? casting(step) : factory(step);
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
  data.retry = step === 'mortar' && data.step === 'mortar';
  if (step === 'ratio' && data.step === 'saved') data.limestone = 55;
  if (step === 'saved') data.product = {cast:true, pattern:1};
  data.step = step;
  save();
  render();
  if (data.sound && !automatic) chime(data.retry ? 330 : step === 'saved' ? 880 : 550);
  const focus = step === 'saved' ? get('#toGarden') : step === 'ratio' ? range : step === 'mortar' ? get('#moreWater') : next;
  focus.focus({preventScroll:true});
}

let last;
root.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled || button.hidden) return;
  if (event.pointerType === 'touch' || event.sourceCapabilities?.firesTouchEvents) {
    if (last && event.timeStamp-last.timeStamp < 280 &&
        Math.hypot(event.clientX-last.clientX,event.clientY-last.clientY) < 20) return;
    last = event;
  } else if (event.detail > 1) return;
  const {step} = data;
  const i = order.indexOf(step);
  if (button === preset) {
    range.value = 80;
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
  else if (button === next) go(step === 'saved' ? 'ratio' : order[i+1]);
  else if (step === 'mortar' && ['gravel','moreWater'].includes(button.id)) go(button.id === 'gravel' ? 'concrete' : 'mortar');
});
root.addEventListener('keydown', event => {
  if (event.repeat && event.key === 'Enter') event.preventDefault();
});

export function pause() {
  transition.pause();
  silence();
}
export const unpause = transition.resume;
export function resume() {
  if (data === student && workshop.warning) {
    report(workshop.warning);
    workshop.warning = null;
  }
  render();
}
