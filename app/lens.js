import { colors, stamp } from './patterns.js';

// Lấy màu trên chính lớp mực, trước ánh sáng, men và nền ngà.
export function magnifier(paint, surface) {
  const lens = document.querySelector('#lens'), marker = document.querySelector('#spot');
  const view = document.querySelector('#detail').getContext('2d');
  const section = document.querySelector('#section'), example = document.querySelector('#example');
  const pigment = section.querySelector('.pigment');
  const automatic = [2000,1800];
  let size, k;
  let focus, selected, pixels, target;

  function move(spot) {
    const [x,y] = spot.map(n => n/10);
    const i = (Math.floor(y*k)*size+Math.floor(x*k))*4;
    const sample = spot===automatic;
    const color = sample ? colors[0] : pixels[i+3] ? `rgb(${pixels[i]},${pixels[i+1]},${pixels[i+2]})` : null;
    const label = sample ? 'Hình vẽ mẫu' : color ? 'Hình vẽ dưới men' : 'Không có nét';
    if (pigment.textContent!==label) pigment.textContent = label;
    section.style.setProperty('--sample',color ?? 'transparent');
    section.classList.toggle('bare',!color);
    example.hidden = !sample;
    view.fillStyle = '#fff1d8';
    view.fillRect(0,0,480,480);
    if (sample) {
      view.save();
      view.translate(240,240);
      view.scale(2.6,2.6);
      stamp(view,'wave',color);
      view.restore();
    } else {
      view.drawImage(paint,(x-32)*k,(y-32)*k,64*k,64*k,0,0,480,480);
    }
    const [sx,sy] = surface.project(x,y) ?? [x,y];
    marker.style.left = sx/4+'%';
    marker.style.top = sy/4+'%';
    lens.style.left = Math.max(21,Math.min(79,sx/4))+'%';
    lens.style.top = (sy<200 ? 78 : 22)+'%';
    focus = spot;
    surface.section(color);
  }

  function select(spot) {
    selected = spot;
    move(spot);
  }

  // Chỉ dùng sóng minh họa khi tự soi chậu trơn. Chạm tay luôn đọc chậu thật.
  function prepare(spot) {
    if (!pixels) {
      size = paint.width;
      k = size/400;
      pixels = paint.getContext('2d').getImageData(0,0,size,size).data;
      let best = Infinity;
      // Ưu tiên điểm thấy rõ hơn mép khử răng cưa, kể cả với dấu màu loãng.
      for (let i=0; i<pixels.length; i+=4) {
        if (!pixels[i+3]) continue;
        const x = (i/4 % size+.5)/k, y = (Math.floor(i/4/size)+.5)/k;
        const distance = (x-200)**2 + (y-180)**2 + (pixels[i+3]<32 ? 400**2 : 0);
        if (distance<best) {
          best = distance;
          target = [Math.round(10*x),Math.round(10*y)];
        }
      }
    }
    select(spot ?? target ?? automatic);
  }
  function refresh() {
    if (!lens.hidden && focus) move(focus);
  }
  function clear() {
    focus = selected = target = pixels = null;
  }
  return { move, prepare, select, restore: () => move(selected), refresh, clear };
}
