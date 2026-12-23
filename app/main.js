import { colors, names, labels, icon } from './patterns.js';
import { load, save } from './draft.js';
import { chime, silence } from './sound.js';
import { mountPot } from './pot.js';
import { drawing } from './drawing.js';

const get = selector => document.querySelector(selector);
const palette = get('#palette'), tools = get('#tools'), more = get('#more');
const canvas = get('canvas'), dialog = get('dialog');
let timer;
function report(message) {
  get('#notice').textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => get('#notice').textContent = '', 3600);
}
const data = load(report);
let brush = data.tool === 'broad' ? 'broad' : 'fine';
mountPot();
const pad = drawing(canvas, data, action => {
  data.actions.push(action);
  get('#undo').disabled = false;
  save(data, report);
}, () => {
  expand(false);
  if (data.sound) chime(390);
});

function expand(open) {
  tools.hidden = !open;
  more.setAttribute('aria-expanded', open);
}

function render() {
  const preview = data.step === 'preview';
  get('main').classList.toggle('glazed', preview);
  get('h1').textContent = preview ? 'Xem thử men' : 'Vẽ lên chậu';
  palette.hidden = get('#glaze').hidden = preview;
  get('#edit').hidden = !preview;
  canvas.tabIndex = preview ? -1 : 0;
  canvas.setAttribute('aria-disabled', preview);
  get('#undo').disabled = !data.actions.length;
  get('#sound').setAttribute('aria-pressed', data.sound);
  get('#back').setAttribute('aria-label', preview ? 'Quay lại vẽ' : 'Quay lại');
  for (const [i,button] of swatches.entries()) button.setAttribute('aria-pressed', i === data.color);
  for (const button of tools.children) {
    button.setAttribute('aria-pressed', button.dataset.tool === data.tool);
  }
  more.innerHTML = icon(data.tool, colors[data.color]);
  more.title = 'Công cụ · ' + tools.querySelector('[aria-pressed=true]').getAttribute('aria-label');
  more.setAttribute('aria-label', more.title);
}

function change(update, hz) {
  if (pad.busy()) return;
  expand(false);
  update();
  render();
  save(data, report);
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
  if (pad.busy()) return;
  expand(tools.hidden);
  if (!tools.hidden) tools.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  if (data.sound) chime();
};
document.addEventListener('pointerdown', event => {
  if (!tools.contains(event.target) && !more.contains(event.target)) expand(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !tools.hidden) {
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

function go(step, event) {
  if (event?.detail > 1 || pad.busy()) return;
  change(() => { data.step = step; }, step === 'draw' ? 530 : 870);
  get(step === 'draw' ? '#glaze' : '#edit').focus({preventScroll:true});
}
get('#glaze').onclick = e => go('preview', e);
get('#edit').onclick = e => go('draw', e);
get('#back').onclick = () => {
  if (pad.busy()) return;
  if (data.step === 'preview') return go('draw');
  expand(false);
  dialog.returnValue = 'keep';
  dialog.showModal();
};
dialog.onclose = () => {
  if (dialog.returnValue === 'reset') change(() => {
    data.actions = [];
    data.tool = brush;
    pad.redraw();
  });
};
render();
