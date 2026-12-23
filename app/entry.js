import { silence } from './sound.js';

// Giữ cả ba xưởng trong cùng tab khi trình duyệt từ chối localStorage.
const routes = [
  ['', '#glassworks', 'Xưởng thủy tinh', () => import('./glass.js')],
  ['#gom', '#pottery', 'Xưởng gốm', () => import('./main.js')],
  ['#xi-mang', '#cement', 'Xưởng xi măng', () => import('./cement.js')]
];
let workshop;
async function openWorkshop() {
  workshop?.pause();
  silence();
  const [, selector, name, load] = routes.find(([hash]) => hash === location.hash) || routes[0];
  const active = document.querySelector(selector);
  for (const main of document.querySelectorAll('main')) main.hidden = main !== active;
  document.title = name + ' · Xưởng Silicate';
  const module = await load();
  if (!active.hidden) {
    workshop = module;
    workshop.resume();
  }
}
window.addEventListener('hashchange', openWorkshop);
openWorkshop();
