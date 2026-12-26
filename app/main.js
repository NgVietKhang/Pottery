import { pottery as workshop } from './workshops.js';
import { cold } from './kiln.js';
import { fire } from './firing.js';
import { colors, names, labels, icon } from './patterns.js';
import { blank, save } from './draft.js';
import { timer as createTimer } from './timer.js';
import { chime, silence } from './sound.js';
import { mountPot } from './pot.js';
import { painting } from './painting.js';
import { drawing } from './drawing.js';
import { mountClay, showClay, clayWork, dragShape, dryTime } from './clay.js';
import { gestures } from './gestures.js';
import { magnifier } from './lens.js';

const main = document.querySelector('#pottery');
const get = selector => main.querySelector(selector);
const palette = get('#palette'), tools = get('#tools'), more = get('#more');
const canvas = get('#paint'), dialog = document.querySelector('#newPot');
let timer, kiln, work, studio;
export function leave() {
  transition.stop();
  studio?.dispose();
  studio = null;
  work?.dispose();
  work = null;
  kiln?.dispose();
  kiln = null;
}
function report(message) {
  get('#notice').textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => get('#notice').textContent = '', 3600);
}
const student = workshop.student;
export let data = student;
export function useSample(enabled) {
  leave();
  if (enabled) studentBrush = brush;
  data = workshop.data;
  pad.use(data);
  brush = enabled ? 'fine' : studentBrush;
  pot.style.removeProperty('--remaining');
}
let studentBrush, brush = data.tool === 'broad' ? 'broad' : 'fine';
const pot = get('#pot'), next = get('#next'), lens = get('#lens');
const surface = {
  pick: (x,y) => studio ? studio.pick(x,y) : [x,y],
  project: (x,y) => studio ? studio.project(x,y) : [x,y],
  ink: patch => studio?.ink(patch),
  inspect
};
const glass = magnifier(canvas,surface);
mountClay(get('#earthwork'));
let mounted;
function showShape(shape) {
  if (mounted !== shape) {
    mountPot(shape);
    mounted = shape;
  }
}
showShape(data.shape);
const pad = drawing(canvas, data, action => {
  data.actions.push(action);
  get('#undo').disabled = false;
  persist();
}, () => {
  expand(false);
  if (data.sound) chime(390);
}, surface);

function expand(open) {
  tools.hidden = !open;
  more.setAttribute('aria-expanded', open);
}

// Tiêu đề, gợi ý, hành động chạm, đường lùi.
const steps = {
  water: ['Trộn đất sét', 'Nghiêng ca để thêm nước vào đất.', 'Thêm nước'],
  knead: ['Nhào đất sét', 'Ấn hoặc vuốt khối đất cho dẻo mịn.', 'Nhào đất', 'water'],
  clean: ['Lọc tạp chất', 'Chạm từng viên sạn để lấy ra khỏi đất.', 'Nhặt sạn', 'knead'],
  smooth: ['Đất đã mịn', 'Đất đã sạch sạn và sẵn sàng tạo hình.', 'Đặt lên bàn xoay', 'clean'],
  shape: ['Tạo dáng', 'Kéo trái để nặn tròn, kéo phải để loe miệng.', 'Làm khô', 'smooth'],
  dry: ['Làm khô · Tua nhanh', 'Thân chậu khô dần trước khi vẽ dưới men.', 'Đến bước vẽ', 'shape'],
  draw: ['Vẽ lên chậu', '', '', 'shape'],
  glaze: ['Tráng men', 'Vuốt lên chậu để phủ men lên hình vẽ.', 'Phủ tự động', 'draw'],
  preview: ['Xem thử men', 'Nung ở nhiệt độ cao', 'Nung chậu', 'draw'],
  firing: ['Nung chậu', '', '', 'preview'],
  fired: ['Soi chậu', 'Thủy tinh ở đâu trên chậu? Chạm hoặc kéo kính để soi.', 'Soi tự động', 'preview'],
  inspect: ['Soi lớp men', 'Men gốm là lớp thủy tinh mỏng phủ trên thân gốm.', 'Lưu cho góc xanh', 'fired'],
  done: ['Chậu của bạn', 'Đã lưu chậu cho góc xanh.', 'Làm chậu mới', 'inspect'],
};

function render() {
  const { step, shape, kneads, stones } = data;
  const [title, hint, label, back] = steps[step];
  const clay = ['water','knead','clean','smooth'].includes(step);
  const drawing = step === 'draw';
  showShape(shape);
  main.dataset.step = step;
  pot.classList.toggle('decorated', Boolean(data.actions.length));
  main.classList.toggle('glazed', ['preview','firing','fired','inspect','done'].includes(step));
  pot.classList.toggle('interactive', ['water','knead','clean','shape','glaze','fired','inspect'].includes(step));
  get('#earthwork').style.display = clay ? '' : 'none';
  get('#vessel').style.display = clay ? 'none' : '';
  if (clay) showClay(step, kneads, stones);
  lens.hidden = step !== 'inspect' && step !== 'fired';
  get('h1').textContent = title;
  get('#hint').hidden = !hint;
  get('#hint').textContent = hint;
  get('#shapes').hidden = step !== 'shape';
  for (const button of get('#shapes').children) {
    button.setAttribute('aria-pressed', button.dataset.shape === shape);
  }
  get('#toCement').hidden = step !== 'done';
  next.className = step === 'done' ? 'round' : 'action';
  const firing = step === 'firing';
  next.hidden = drawing || firing;
  get('#kilnControls').hidden = !firing;
  get('#stage').setAttribute('aria-label', firing ? 'Lò nung gốm' : clay ? 'Bàn nhào đất' : 'Bàn xoay');
  next.textContent = label;
  if (step === 'knead') next.textContent += ' · ' + (kneads+1) + '/3';
  if (step === 'clean') next.textContent += ' · ' + stones.length;
  palette.hidden = get('#glaze').hidden = !drawing;
  get('#edit').hidden = step !== 'preview';
  canvas.style.visibility = clay ? 'hidden' : '';
  canvas.tabIndex = drawing ? 0 : -1;
  canvas.setAttribute('aria-label', lens.hidden ? 'Vẽ trên thân chậu. Dùng phím mũi tên để di chuyển, Enter hoặc phím cách để chấm hoặc đặt dấu.'
    : 'Soi chậu. Dùng phím mũi tên để di chuyển, Enter hoặc phím cách để soi điểm đã chọn.');
  canvas.setAttribute('aria-disabled', !drawing);
  get('#undo').disabled = !data.actions.length;
  get('#sound').setAttribute('aria-pressed', data.sound);
  get('#back').setAttribute('aria-label', back ? 'Quay lại · ' + steps[back][0] : data.actions.length ? 'Làm lại' : 'Quay lại · Xưởng thủy tinh');
  for (const [i,button] of swatches.entries()) button.setAttribute('aria-pressed', i === data.color);
  for (const button of tools.children) {
    button.setAttribute('aria-pressed', button.dataset.tool === data.tool);
  }
  more.innerHTML = icon(data.tool, colors[data.color]);
  more.title = 'Công cụ · ' + tools.querySelector('[aria-pressed=true]').getAttribute('aria-label');
  more.setAttribute('aria-label', more.title);
  const shaping = clay || step==='shape' || step==='dry';
  if (studio && (shaping || firing)) {
    studio.dispose();
    studio = null;
  }
  if (shaping) {
    work ??= clayWork(main,data,() => handling.cancel());
    work.update();
  } else if (work) {
    work.dispose();
    work = null;
  }
  if (!shaping && !firing) {
    studio ??= painting(main,data,pad,glass,handling);
    studio.update();
  }
  get('#spot').hidden = step!=='inspect';
  if (firing) kiln ??= fire(main, data, persist, () => go('fired', true));
  if (step === 'preview') import('./kiln-scene.js').catch(() => {});
}

function change(update, hz) {
  if (pad.busy() || handling()) return;
  expand(false);
  update();
  render();
  persist();
  if (data.sound) chime(hz);
}

const swatches = colors.map((color, i) => {
  const button = document.createElement('button');
  button.className = 'swatch';
  button.style.setProperty('--paint', color);
  button.title = names[i];
  button.setAttribute('aria-label', names[i]);
  button.onclick = () => change(() => {
    data.color = i;
    if (data.tool === 'erase') {
      data.tool = brush;
    }
  }, 510 + i*75);
  palette.insertBefore(button, more);
  return button;
});

for (const [tool, label] of Object.entries(labels)) {
  const button = document.createElement('button');
  button.dataset.tool = tool;
  button.innerHTML = icon(tool, colors[0]) + label;
  button.setAttribute('aria-label', ({
    fine: 'Cọ nhỏ', broad: 'Cọ lớn', erase: 'Tẩy', lotus: 'Hoa sen', leaf: 'Lá', wave: 'Sóng'
  })[tool]);
  button.onclick = () => change(() => {
    if (tool === 'broad' || tool === 'fine') brush = tool;
    data.tool = tool;
    more.focus({preventScroll:true});
  });
  tools.append(button);
}

more.onclick = () => {
  if (pad.busy() || handling()) return;
  expand(tools.hidden);
  if (!tools.hidden) tools.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  if (data.sound) chime();
};
get('#paintModes').addEventListener('focusin', () => expand(false));
document.addEventListener('pointerdown', event => {
  if (!event.target.closest('#actions, #back, #shapes')) lastTap = null;
  if (!tools.contains(event.target) && !more.contains(event.target)) expand(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !tools.hidden) {
    event.preventDefault();
    expand(false);
    more.focus();
  }
});
get('#undo').onclick = () => change(() => {
  data.actions.pop();
  pad.redraw();
}, 440);
get('#sound').onclick = () => change(() => {
  data.sound = !data.sound;
  if (!data.sound) silence();
}, 780);
window.addEventListener('blur', silence);
document.addEventListener('visibilitychange', () => { if (document.hidden) silence(); });

function persist() {
  if (data === student && !save(data, report) && data.step === 'done') {
    get('#hint').textContent = 'Chậu chỉ được giữ trong tab này.';
  }
}

const transition = createTimer();
function schedule() {
  transition.stop();
  const { step } = data;
  if (step !== 'dry') return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  transition.start(() => go('draw', true), reduced ? 0 : dryTime);
}

function go(step, automatic = false, spot) {
  if (pad.busy() || handling()) return;
  expand(false);
  if (step === 'water' || step === 'knead') data.kneads = 0;
  if (['water','knead','clean'].includes(step)) data.stones = [0,1,2];
  if (step === 'done') {
    data.product = { shape: data.shape, actions: structuredClone(data.actions), glazed: true, fired: true };
  }
  if (step !== 'preview') pot.style.removeProperty('--remaining');
  if (kiln) leave();
  if (step === 'firing') data.kiln = cold();
  else delete data.kiln;
  if (step==='inspect' && spot) data.spot = spot;
  else delete data.spot;
  data.step = step;
  render();
  persist();
  if (step === 'fired' || step === 'inspect') glass.prepare(data.spot);
  if (data.sound && !automatic) chime(step === 'draw' ? 530 : 870);
  const focus = {firing:'#kilnAction', draw:'#glaze', done:'#toCement'};
  get(focus[step] || '#next').focus({preventScroll:true});
  schedule();
}

function knead() {
  if (data.kneads === 2) {
    data.kneads = 3;
    go('clean');
  } else change(() => data.kneads++, 310);
}
function removeStone(id) {
  if (data.stones.length === 1) {
    data.stones = [];
    go('smooth');
  } else change(() => data.stones.splice(data.stones.indexOf(id), 1), 720);
}
function choose(shape) {
  change(() => { data.shape = shape; }, 420);
  pad.redraw();
}

function resetDialog() {
  expand(false);
  dialog.returnValue = 'keep';
  dialog.showModal();
}
dialog.onclose = () => {
  if (dialog.returnValue !== 'reset') return;
  Object.assign(data, blank(), { sound: data.sound, product: data.product });
  brush = 'fine';
  go('water');
  pad.redraw();
};

const advance = {
  water: () => go('knead'), knead, clean: () => removeStone(data.stones[0]),
  smooth: () => go('shape'), shape: () => go('dry'), dry: () => go('draw'),
  glaze: () => go('preview'), preview: () => go('firing'),
  fired: () => go('inspect'), inspect: () => go('done'), done: resetDialog
};

// Hai lần chạm nhanh cùng chỗ không được bật luôn nút của bước kế tiếp.
let lastTap;
function control(button, action) {
  button.onclick = event => {
    if (pad.busy() || handling()) return;
    if (event.pointerType === 'touch' || event.sourceCapabilities?.firesTouchEvents) {
      if (lastTap && event.timeStamp-lastTap.timeStamp < 280 &&
          Math.hypot(event.clientX-lastTap.clientX,event.clientY-lastTap.clientY) < 20) return;
      lastTap = event;
    } else if (event.detail > 1) return;
    action();
  };
  button.onkeydown = event => {
    if (event.repeat && event.key === 'Enter') event.preventDefault();
  };
}
control(get('#toCement'), () => { main.dispatchEvent(new Event('complete')); });
control(next, () => advance[data.step]?.());
control(get('#glaze'), () => go('glaze'));
control(get('#edit'), () => go('draw'));
control(get('#back'), () => {
  const back = steps[data.step][3];
  if (back) go(back);
  else if (data.actions.length) resetDialog();
  else location.hash = 'thuy-tinh';
});
for (const button of get('#shapes').children) control(button, () => choose(button.dataset.shape));

function preview(point) {
  work?.preview(point);
  studio?.preview(point);
  const {x,y,dx,length} = point;
  switch (data.step) {
    case 'shape':
      if (!main.classList.contains('clay3d') && mounted !== dragShape(data.shape,dx)) {
        showShape(dragShape(data.shape,dx));
        pad.redraw(mounted);
      }
      break;
    case 'glaze':
      pot.style.setProperty('--uncovered', Math.max(0, 93-length) + '%');
      break;
    case 'fired':
    case 'inspect': {
      const spot = pad.pick(x,y);
      if (spot) {
        pot.classList.add('looking');
        glass.move(spot);
      }
      break;
    }
    case 'knead':
      get('#dough').style.transform = `scale(1.05,${.93-Math.min(.14,length/600)})`;
      break;
  }
}
function release() {
  work?.cancel();
  studio?.cancel();
  if (!lens.hidden) glass.restore();
  pot.style.removeProperty('--uncovered');
  pot.classList.remove('looking');
  get('#dough').style.transform = '';
  if (mounted !== data.shape) {
    showShape(data.shape);
    pad.redraw();
  }
}
function inspect(spot) {
  if (!spot) return;
  if (data.step==='fired') go('inspect',false,spot);
  else if (data.step==='inspect') {
    data.spot = spot;
    glass.select(spot);
    persist();
  }
}
function commit(point, x, y) {
  if (!work && data.step==='glaze' && point.length>=38) {
    studio.preview(point);
    pot.style.removeProperty('--uncovered');
  } else if (!work) release();
  else get('#dough').style.transform = '';
  switch (data.step) {
    case 'draw': studio.turn(point); break;
    case 'water': go('knead'); break;
    case 'knead': knead(); break;
    case 'clean': {
      const stone = work.stone(x,y);
      if (stone !== null) removeStone(stone);
      break;
    }
    case 'shape': choose(dragShape(data.shape,point.dx)); break;
    case 'glaze':
      if (point.length >= 38) {
        // Tiếp tục từ mép men lúc nhấc tay, tránh phủ lại từ đầu.
        pot.style.setProperty('--remaining', Math.max(0, 93-point.length) + '%');
        go('preview');
      }
      break;
    case 'fired':
    case 'inspect': inspect(pad.pick(point.x,point.y)); break;
  }
}
const handling = gestures(pot, event => {
  if (main.classList.contains('turning')) {
    const r = pot.getBoundingClientRect();
    return studio.hitAt((event.clientX-r.left)*400/r.width,(event.clientY-r.top)*400/r.height);
  }
  if (!pot.classList.contains('interactive')) return false;
  if (work) return work.hit(event);
  if (!lens.hidden) {
    const box = lens.getBoundingClientRect();
    if (Math.hypot(event.clientX-box.x-box.width/2,event.clientY-box.y-box.height/2)<box.width/2) return true;
  }
  const r = pot.getBoundingClientRect();
  return pad.pick((event.clientX-r.left)*400/r.width,(event.clientY-r.top)*400/r.width);
}, preview, commit, release);
export function reset() {
  leave();
  delete data.kiln;
  delete data.spot;
  Object.assign(data, blank(), {sound:data.sound});
  brush = 'fine';
  persist();
  pad.redraw();
}
export function pause() {
  pad.finish();
  handling.cancel();
  silence();
  transition.pause();
  studio?.pause();
  work?.pause();
  kiln?.pause();
  expand(false);
  if (dialog.open) dialog.close('keep');
}
export function unpause() {
  transition.resume();
  studio?.resume();
  work?.resume();
  kiln?.resume();
}
export function resume() {
  if (data === student && workshop.warning) {
    report(workshop.warning);
    workshop.warning = null;
  }
  render();
  pad.redraw();
  if (!lens.hidden) glass.prepare(data.spot);
  schedule();
}
