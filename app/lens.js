import { stamp } from './patterns.js';

// Phía trên phóng to nét thật sau khi tẩy. Ba dải bên dưới minh họa mặt cắt.
export function magnifier(paint) {
  const lens = document.querySelector('#lens');
  const view = document.querySelector('#detail').getContext('2d');
  const pigment = lens.querySelector('.pigment');
  const sample = document.createElement('canvas');
  sample.width = sample.height = 400;
  const ctx = sample.getContext('2d', { willReadFrequently: true });
  let focus, target, pixels, example;

  function move(x, y) {
    x = Math.max(0, Math.min(x,399));
    y = Math.max(0, Math.min(y,399));
    const k = paint.width / 400;
    view.fillStyle = '#ffebc7';
    view.fillRect(0, 0, 480, 480);
    if (example) {
      // Chậu để trơn chỉ hiện minh họa trong kính, không thêm dấu vào nháp.
      view.save();
      view.translate(240, 115);
      view.scale(2.3, 2.3);
      stamp(view, 'wave', '#184eb3');
      view.restore();
    } else {
      view.drawImage(paint, (x-55)*k, (y-23)*k, 110*k, 110*k, 0, 0, 480, 480);
      const i = (Math.floor(y)*400 + Math.floor(x))*4;
      if (pixels[i+3]) pigment.style.setProperty('--sample', `rgb(${pixels[i]},${pixels[i+1]},${pixels[i+2]})`);
    }
    lens.classList.toggle('left', x > 225);
    lens.style.left = Math.max(32, Math.min(68, x/4)) + '%';
    lens.style.top = Math.max(31, Math.min(57, y/4+9)) + '%';
    focus = [x, y];
  }

  function prepare() {
    // Đọc lớp màu một lần sau nung, tìm điểm có màu gần tâm nhất.
    ctx.clearRect(0,0,400,400);
    ctx.drawImage(paint,0,0,400,400);
    pixels = ctx.getImageData(0,0,400,400).data;
    let best = Infinity;
    target = [200,180];
    for (let i = 0; i < pixels.length; i += 4) {
      if (!pixels[i+3]) continue;
      const x = i/4 % 400, y = Math.floor(i/1600);
      const distance = (x-200)**2 + (y-180)**2;
      if (distance < best) {
        best = distance;
        target = [x,y];
      }
    }
    example = best === Infinity;
    pigment.textContent = example ? 'Hình vẽ mẫu' : 'Hình vẽ dưới men';
    pigment.style.setProperty('--sample', '#184eb3');
    focus = target;
  }
  function refresh() {
    if (!lens.hidden && focus) move(...focus);
  }
  return { move, prepare, auto: () => move(...target), refresh };
}
