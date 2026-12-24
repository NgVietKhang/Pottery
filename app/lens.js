import { stamp } from './patterns.js';

// Phía trên phóng to nét thật sau khi tẩy. Ba dải bên dưới minh họa mặt cắt.
export function magnifier(paint, surface) {
  const lens = document.querySelector('#lens'), marker = document.querySelector('#spot');
  const view = document.querySelector('#detail').getContext('2d');
  const pigment = lens.querySelector('.pigment');
  const sample = document.createElement('canvas');
  sample.width = sample.height = 400;
  const ctx = sample.getContext('2d', { willReadFrequently: true });
  let focus, selected, pixels, example;

  function move(spot) {
    const x = Math.min(399,spot[0]/10), y = Math.min(399,spot[1]/10);
    const k = paint.width / 400;
    view.fillStyle = '#ffebc7';
    view.fillRect(0, 0, 480, 480);
    let color = '#184eb3', label = 'Hình vẽ mẫu';
    if (example) {
      view.save();
      view.translate(240, 115);
      view.scale(2.3, 2.3);
      stamp(view, 'wave', color);
      view.restore();
    } else {
      view.drawImage(paint, (x-55)*k, (y-23)*k, 110*k, 110*k, 0, 0, 480, 480);
      const i = (Math.floor(y)*400 + Math.floor(x))*4;
      color = pixels[i+3] ? `rgb(${pixels[i]},${pixels[i+1]},${pixels[i+2]})` : 'transparent';
      label = pixels[i+3] ? 'Hình vẽ dưới men' : 'Không có nét';
    }
    pigment.textContent = label;
    pigment.style.setProperty('--sample',color);
    const [sx,sy] = surface.project(x,y) ?? [x,y];
    marker.style.left = sx/4+'%';
    marker.style.top = sy/4+'%';
    lens.style.left = Math.max(25,Math.min(75,sx/4))+'%';
    lens.style.top = (sy<200 ? 76 : 24)+'%';
    focus = spot;
  }

  function select(spot) {
    selected = spot;
    move(spot);
  }

  function prepare(spot) {
    // Tìm nét gần tâm trên lớp màu thực, không tính nền ngà hay phản sáng.
    ctx.clearRect(0,0,400,400);
    ctx.drawImage(paint,0,0,400,400);
    pixels = ctx.getImageData(0,0,400,400).data;
    let best = Infinity, target = [2000,1800];
    for (let i = 0; i < pixels.length; i += 4) {
      if (!pixels[i+3]) continue;
      const x = i/4 % 400, y = Math.floor(i/1600);
      const distance = (x-200)**2 + (y-180)**2;
      if (distance < best) {
        best = distance;
        target = [10*x+5,10*y+5];
      }
    }
    example = best === Infinity;
    select(spot ?? target);
  }
  function refresh() {
    if (!lens.hidden && focus) move(focus);
  }
  return { move, prepare, select, restore: () => move(selected), refresh };
}
