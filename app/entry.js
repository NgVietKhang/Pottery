import { addBooks } from './handbook.js';
import { presentation } from './show.js';
import { shops, working, status } from './workshops.js';
import { silence } from './sound.js';
import { showGarden, leaveGarden, warn } from './garden.js';

const get = s => document.querySelector(s);
const key = 'silicate.journey';
const fresh = () => ({ version:1, path:'', name:'', answers:[false,false,false] });
function read() {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fresh();
    const j = JSON.parse(raw);
    if (j.version === 1 && ['', 'goc-xanh', ...shops.map(s => s.path)].includes(j.path)
      && typeof j.name === 'string' && [...j.name].length <= 40
      && Array.isArray(j.answers) && j.answers.length === 3
      && j.answers.every(a => typeof a === 'boolean')) return j;
    warn('Không đọc được hành trình. Các xưởng vẫn giữ nháp riêng.');
  } catch {
    warn('Không mở được hành trình đã lưu trên máy này.');
  }
  return fresh();
}
let journey = read();
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(journey));
    return true;
  } catch {
    warn('Thay đổi chỉ còn trong tab này.');
    return false;
  }
}

// Bản cũ chưa có khóa hành trình. Ưu tiên nháp dở trước thành phẩm.
function resumePath() {
  if (journey.path) return journey.path;
  const draft = shops.find(working);
  if (draft) return draft.path;
  if (shops.some(s => s.data.product))
    return shops.find(s => !s.data.product)?.path || 'goc-xanh';
  return '';
}

const menu = get('#routes');
let current;
function pause() {
  current?.module?.pause();
  silence();
}
for (const button of document.querySelectorAll('.route')) button.onclick = () => {
  pause();
  get('#destinations').replaceChildren(...shops.map((shop, i) => {
    const {path, title} = shop;
    const b = document.createElement('button');
    b.className = 'round';
    b.dataset.route = path;
    const name = document.createElement('span');
    name.textContent = '0' + (i+1) + ' · ' + title;
    const label = document.createElement('small');
    label.textContent = status(shop);
    if (working(shop) && shop.data.product) label.append(' · Giữ món cũ');
    if (path === current?.path) b.setAttribute('aria-current','page');
    b.append(name, label);
    return b;
  }));
  menu.dataset.from = current?.path || '';
  get('#routes [data-route=""]').hidden = get('#presentHere').hidden =
    !current && get('#garden').dataset.page === 'welcome';
  menu.showModal();
};
menu.onclick = e => {
  const button = e.target.closest('[data-route]');
  if (!button) return;
  menu.close();
  location.hash = button.dataset.route;
};
menu.onclose = () => {
  if (!show.active() && current && menu.dataset.from === current.path && current.path === location.hash.slice(1)) {
    if (!document.hidden) current.module.unpause?.();
  }
};
get('#restart').onclick = () => {
  get('#confirm').returnValue = '';
  get('#confirm').showModal();
};
get('#confirm').onclose = () => {
  if (get('#confirm').returnValue !== 'reset') return;
  for (const shop of shops) {
    shop.warning = null;
    if (shop.module) shop.module.reset();
    else {
      Object.assign(shop.student, shop.blank(), {sound:shop.student.sound});
      delete shop.student.kiln;
      delete shop.student.thermal;
      delete shop.student.power;
      delete shop.student.mix;
      try { localStorage.setItem(shop.key, JSON.stringify(shop.student)); }
      catch { warn('Thay đổi chỉ còn trong tab này.'); }
    }
  }
  journey = fresh();
  location.hash = shops[0].path;
};
get('#start').onclick = () => { location.hash = resumePath() || shops[0].path; };
get('#home').onclick = () => { location.hash = ''; };

let sample, returnFocus;
const show = presentation(shops, display, () => {
  show.end();
  display(location.hash.slice(1));
  returnFocus?.focus({preventScroll:true});
});

function begin() {
  menu.close();
  returnFocus = get('main:not([hidden]) .route:not([hidden])');
  if (!current && get('#garden').dataset.page === 'welcome') returnFocus = get('#present');
  pause();
  sample = fresh();
  show.begin(location.hash.slice(1),current?.data.step);
}
get('#present').onclick = get('#presentHere').onclick = begin;
for (const [i,shop] of shops.entries()) {
  get(shop.root).addEventListener('complete', () => {
    if (show.active()) show.nextShop();
    else location.hash = shops[i+1]?.path || 'goc-xanh';
  });
}

addBooks(() => {
  if (show.active()) {
    show.suspend();
    return show.context();
  }
  pause();
  return {path:location.hash.slice(1), step:current?.data.step};
}, () => {
  if (document.hidden) return;
  if (show.active()) show.resume();
  else current?.module?.unpause?.();
});

let revision = 0;
async function display(path) {
  const ticket = ++revision;
  current?.module?.leave?.();
  leaveGarden();
  const shop = shops.find(s => s.path === path);
  current = null;
  if (shop && !shop.module) {
    const previous = get('main:not([hidden])');
    if (previous) previous.inert = true;
    document.body.classList.add('loading');
    // Không gắn cảnh cũ nếu đã đổi hash hoặc nhảy mốc trong lúc tải.
    try {
      const loaded = await shop.open();
      if (ticket !== revision) return;
      shop.module = loaded;
      if (shop.sample) loaded.useSample(true);
    } catch {
      if (ticket !== revision) return;
      show.end();
      history.replaceState(null,'',location.pathname+location.search);
      display('');
      warn('Chưa tải được xưởng. Kiểm tra kết nối rồi tải lại trang.');
      return;
    }
  }
  document.body.classList.remove('loading');
  current = shop;
  const result = path === 'goc-xanh';
  const active = get(current?.root || '#garden');
  for (const main of document.querySelectorAll('main')) {
    main.hidden = main !== active;
    main.inert = main === active && show.paused();
  }
  if (current) {
    current.module.resume();
    if (active.inert || document.hidden || get('#routes[open], #handbook[open]')) current.module.pause();
  } else {
    const products = shops.map(s => s.data.product);
    if (show.active()) showGarden(result, result ? products : [], sample, () => true, {demo:true});
    else {
      const resume = resumePath();
      const next = shops.find(s => s.path === resume);
      const destination = next ? next.title + ' · ' + status(next) : resume ? 'Góc xanh' : '';
      showGarden(result, products, journey, save, {destination});
    }
  }
  document.title = (current ? 'Xưởng ' + current.title.toLowerCase() : get('#garden h1').textContent)
    + ' · Xưởng Silicate';
  active.tabIndex = -1;
  if (!show.active()) active.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function navigate() {
  pause();
  show.end();
  for (const d of document.querySelectorAll('dialog[open]')) d.close();
  const path = location.hash.slice(1);
  if (shops.some(s => s.path === path) || path === 'goc-xanh') {
    journey.path = path;
    save();
  }
  display(path);
}
// Giữ thời gian còn lại khi đổi tab. Đóng sổ hoặc bấm Tiếp tục
// vẫn là thao tác riêng nếu người dùng đã dừng trước khi rời tab.
function visibility() {
  document.body.classList.toggle('background', document.hidden);
  if (document.hidden) {
    if (show.active()) show.suspend();
    else pause();
  } else if (!get('#handbook[open], #routes[open]')) {
    if (show.active()) show.resume();
    else current?.module?.unpause?.();
  }
}
document.addEventListener('visibilitychange', visibility);
window.addEventListener('hashchange', navigate);
navigate();
if (document.hidden) visibility();
