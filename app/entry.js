import { silence } from './sound.js';

// Giữ hai xưởng trong cùng tab kể cả khi trình duyệt từ chối localStorage.
const pottery = document.querySelector('#pottery');
const glass = document.querySelector('#glassworks');
let workshop;
async function openWorkshop() {
  workshop?.pause();
  silence();
  const clay = location.hash === '#gom';
  pottery.hidden = !clay;
  glass.hidden = clay;
  document.title = (clay ? 'Xưởng gốm' : 'Xưởng thủy tinh') + ' · Xưởng Silicate';
  const active = clay ? pottery : glass;
  const module = await (clay ? import('./main.js') : import('./glass.js'));
  if (!active.hidden) {
    workshop = module;
    workshop.resume();
  }
}
window.addEventListener('hashchange', openWorkshop);
openWorkshop();
