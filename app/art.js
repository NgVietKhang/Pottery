import { mountVase } from './vase.js';
import { potLayers } from './pot.js';
import { replayProduct } from './drawing.js';
import { pedestal } from './casting.js';

// Tâm miệng chậu trên bậu cửa nằm ở (746, 281).
function foliage(round) {
  const leaves = [
    [730,139,-1,31,1.12], [768,119,1,-27,1.04], [827,170,1,0,1.19],
    [672,176,-1,4,1], [717,188,-1,17,.96], [830,211,1,12,.88],
    [758,192,1,32,.89], [678,227,-1,-6,.83], [747,222,-1,-31,.67]
  ];
  return `
    <defs>
      <linearGradient id="leaf" x2=".2" y2="1">
        <stop stop-color="#d0df36"/><stop offset=".44" stop-color="#64961d"/><stop offset="1" stop-color="#215c29"/>
      </linearGradient>
      <linearGradient id="stripe" x2=".6" y2=".8">
        <stop stop-color="#fff391"/><stop offset=".6" stop-color="#c1da32"/><stop offset="1" stop-color="#77ae18"/>
      </linearGradient>
      <g id="pothos" stroke-linejoin="round">
        <path d="M0 0C9-64 126-83 170 28C118-3 32 87 0 0Z" fill="url(#leaf)" stroke="#f7ed8a" stroke-width="5"/>
        <path d="M0 0C9-64 126-83 170 28C118-3 32 87 0 0Z" fill="none" stroke="#336125" stroke-width="3"/>
        <path d="M4 0Q35-39 90-23L79-37Q128-18 152 11Q113-13 81-4L95-13Q40-6 4 0" fill="url(#stripe)"/>
        <path d="M2 0Q85-31 165 26M41-8Q68-7 84 11M71-8Q105-1 109 6M38-10Q44-28 55-35" stroke="#f6e765" stroke-width="3" fill="none"/>
        <path d="M12-22Q35-51 79-46Q32-43 12-22M13 7Q42 26 69 19Q37 36 13 7" fill="#edfa8a"/>
      </g>
    </defs>
    <ellipse cx="746" cy="283" rx="${round ? 139 : 187}" ry="13" fill="#56362c"/>
    ${leaves.map(([x,y],i) => `<path d="M${728+i*6} 288Q${744+i*2} ${y-13} ${x} ${y}" fill="none" stroke="#396c26" stroke-width="12"/>
      <path d="M${725+i*6} 288Q${741+i*2} ${y-13} ${x} ${y}" fill="none" stroke="#aac42c" stroke-width="4"/>`).join('')}
    <path d="M684 290Q725 279 752 285T815 288Q753 299 684 290" fill="#382426"/>
    <path d="M705 288l13-4 8 4m27 1 15-4 16 4" fill="#925036"/>
    ${leaves.map(([x,y,side,angle,k]) => `<use href="#pothos" transform="translate(${x} ${y}) scale(${side*k} ${k}) rotate(${angle})"/>`).join('')}`;
}

// Tách SVG khỏi các ID trong xưởng. Dùng cùng một Canvas cho màn hình và PNG.
async function layer(content) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="910">${content}</svg>`;
  const url = URL.createObjectURL(new Blob([svg], {type:'image/svg+xml'}));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function artwork([vase, pot, base]) {
  const vessel = document.createElementNS('http://www.w3.org/2000/svg','svg');
  mountVase(vessel, true)(vase?.air ?? 92);
  const shape = pot?.shape ?? 'tapered';
  const { clay, finish } = potLayers(shape);
  const transform = 'translate(482 233) scale(1.32)';
  // Phase 4 chỉ có một kiểu vân sỏi. Mẫu cũng dùng kiểu này.
  const [objects, shine] = await Promise.all([
    layer(`
      <g transform="translate(20 548) scale(2.6 2.05)">${pedestal(base?.pattern ?? 1)}</g>
      <ellipse cx="758" cy="653" rx="188" ry="27" fill="#70382a" opacity=".32"/>
      <ellipse cx="746" cy="654" rx="145" ry="18" fill="#552829" opacity=".59"/>
      <g transform="translate(-10 51) scale(1.48)">${vessel.innerHTML}</g>
      <g transform="${transform}">${clay}</g>`),
    layer(`<g transform="${transform}">${finish}</g>${foliage(shape === 'round')}`)
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 910;
  const ctx = canvas.getContext('2d');
  // Tẩy trên lớp trong suốt trước khi lót thân gốm, tránh xóa cả lớp đất.
  ctx.save();
  ctx.translate(482,233);
  ctx.scale(1.32,1.32);
  replayProduct(ctx,pot);
  ctx.restore();
  ctx.globalCompositeOperation = 'destination-over';
  // Giữ ánh cửa sổ trên men ngà, kể cả chỗ vừa tẩy, tránh lóa trên mực.
  ctx.drawImage(shine,0,0);
  ctx.drawImage(objects,0,0);
  return canvas;
}

// Cặp nhành lá trên giấy, nằm ngoài khung ảnh của cả hai đường dựng.
function border(ctx, y) {
  for (const side of [-1,1]) {
    ctx.save();
    ctx.translate(540+side*472,y);
    ctx.scale(-side,1);
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.quadraticCurveTo(48,11,95,-4);
    ctx.strokeStyle = ctx.fillStyle = '#214370';
    ctx.lineWidth = 3;
    ctx.stroke();
    for (const [x,h] of [[15,-24],[34,22],[55,-19],[76,-7]]) {
      ctx.beginPath();
      ctx.moveTo(x,4);
      ctx.quadraticCurveTo(x+9,h,x+34,h);
      ctx.quadraticCurveTo(x+22,5,x,4);
      ctx.fill();
    }
    ctx.restore();
  }
}

export async function postcard(art, name, samples) {
  const room = art.height === 1350 ? null : new Image();
  if (room) room.src = './window.svg';
  const serif = getComputedStyle(document.body).getPropertyValue('--serif');
  const title = samples.length ? 'Góc xanh' : 'Góc xanh của tớ';
  const label = samples.length ? 'Mẫu: ' + samples.join(', ') : '';
  await Promise.all([room?.decode(), document.fonts.load('84px '+serif,title),
    document.fonts.load('italic 66px '+serif,name), document.fonts.load('600 34px system-ui',label+'XƯỞNG SILICATE')]);
  await document.fonts.ready;
  const card = document.createElement('canvas');
  card.width = 1080;
  card.height = 1350;
  const ctx = card.getContext('2d');
  ctx.fillStyle = '#faf6ed';
  ctx.fillRect(0,0,1080,1350);
  ctx.save();
  ctx.beginPath();
  ctx.rect(32,174,1016,970);
  ctx.clip();
  if (room) ctx.drawImage(room,-1260,-360);
  ctx.drawImage(art,0,room ? 240 : 0);
  ctx.restore();

  // Đo cả dấu và phần nhô của chữ nghiêng. Tên dài co đều, không ép ngang.
  function caption(text, y, size, face, limit, color) {
    let metrics;
    do {
      ctx.font = face(size--);
      metrics = ctx.measureText(text);
    } while (Math.max(metrics.width,metrics.actualBoundingBoxLeft+metrics.actualBoundingBoxRight)>limit && size>16);
    ctx.fillStyle = color;
    ctx.fillText(text,540+(metrics.actualBoundingBoxLeft-metrics.actualBoundingBoxRight)/2,
      y+(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)/2);
  }
  border(ctx,90);
  caption(title,label ? 64 : 88,84,n=>n+'px '+serif,660,'#222e34');
  if (label) caption(label,135,34,n=>'600 '+n+'px system-ui',870,'#214370');
  if (name) caption(name,1217,66,n=>'italic '+n+'px '+serif,940,'#214370');
  caption('XƯỞNG SILICATE',name ? 1297 : 1247,28,n=>'600 '+n+'px system-ui',600,'#625c50');
  return new Promise((resolve,reject) => card.toBlob(blob => blob ? resolve(blob) : reject(), 'image/png'));
}
