export const colors = ['#174fba','#008c80','#ef5039','#ffb400'];
export const names = ['Lam', 'Ngọc', 'San hô', 'Vàng'];
export const labels = { fine: 'Nhỏ', broad: 'Lớn', erase: 'Tẩy', lotus: 'Sen', leaf: 'Lá', wave: 'Sóng' };

// Lớp màu loãng dưới đường viền và gân cánh. mirror in thêm nửa đối xứng.
export const stamps = {
  lotus: [
    { wash: true, fill: 'M0 23C-33 6-17-21 0-49C18-20 33 6 0 23Z' },
    { wash: true, mirror: true, fill: 'M1 23Q34 3 13-27L27-43Q55-13 22 14Q37-9 53-22Q56 7 25 19Q43 1 76-2Q60 26 1 23Z' },
    { mirror: true, fill: 'M0-49Q-17-17-12 0Q-18-13 0-49M0-49Q-10-26-4-16Q-6-29 0-49M27-43L19-26L25-32Q26-23 30-18L28-32L35-20ZM53-22Q44-4 36 4Q51-7 53-22M76-2Q58 4 47 13Q66 4 76-2' },
    { width: 2.3, stroke: 'M0 23C-33 6-17-21 0-49C18-20 33 6 0 23Z' },
    { width: 2, mirror: true, stroke: 'M13-27L27-43Q41-25 34-4M1 23C28 19 34-9 53-22Q55 5 23 18M6 23Q26 19 40 8Q56-2 76-2C61 19 33 27 6 23Z' },
    { fill: 'M-2 22Q-11 49-1 74L4 74Q-6 48 3 22M-3 25C-17 38-34 24-53 43Q-27 47-6 31L-34 40Q-11 30-3 25M3 23Q17-8 34-9Q40 21 3 23Z' },
    { alpha: .6, width: 1, stroke: 'M0 25Q-19 37-48 43M1 31Q19 41 40 34' }
  ],
  leaf: [
    { wash: true, fill: 'M-33 29Q-55-9-9-23Q12-30 33-46Q43 16-33 29Z' },
    { width: 2, stroke: 'M-33 29Q-55-9-9-23Q12-30 33-46Q43 16-33 29Z' },
    { fill: 'M-44 44Q-12 7 33-46Q14-16-36 45ZM-24 19Q-27-5-16-17Q-23-7-21 16ZM-10 3Q-10-12 0-23Q-6-12-7 0ZM-19 16Q3 17 17 5Q-2 14-16 13ZM-2-4Q15-6 26-18Q16-9-1-7ZM33-46Q39-4 11 10Q30-7 33-46' }
  ],
  wave: [
    { fill: 'M-72 11Q-47-16-23-2T20-2Q43-19 71 8Q41-5 23 6T-25 6Q-46-6-72 11M-65 2Q-42-22-19-7Q-45-15-65 2M-2-2Q33-25 50-12Q36-16 19-7Q7 0-2-2' },
    { alpha: .78, fill: 'M-56 12Q-41 1-21 15Q-37 10-56 12M12 15Q40 0 58 10Q43 8 12 15' }
  ]
};

export function stamp(ctx, tool, color) {
  const wash = ctx.createLinearGradient(0, -48, 0, 28);
  wash.addColorStop(0, color + 'dc');
  wash.addColorStop(.5, color + '66');
  wash.addColorStop(1, color + '14');
  ctx.lineJoin = 'round';
  for (const layer of stamps[tool]) {
    const path = new Path2D(layer.fill ?? layer.stroke);
    if (layer.mirror) path.addPath(new Path2D(layer.fill ?? layer.stroke), new DOMMatrix().scale(-1, 1));
    ctx.globalAlpha = layer.alpha ?? 1;
    ctx.lineWidth = layer.width ?? 1;
    ctx.fillStyle = layer.wash ? wash : color;
    if (layer.fill) ctx.fill(path);
    else ctx.stroke(path);
  }
}

export function icon(tool, color) {
  const art = {
    lotus: '<path d="M0 9Q-12-1 0-15Q12-1 0 9M-3 10Q-12 6-13-8L-7-4Q-8 4-3 10M3 10Q12 6 13-8L7-4Q8 4 3 10M-1 12Q-16 12-18 0Q-11 8-1 12M1 12Q16 12 18 0Q11 8 1 12"/>',
    leaf: '<path d="M-11 10Q-19-4-3-8Q4-10 12-16Q17 8-9 11Q2 2 7-9Q0 1-11 10M-14 15Q-9 7 1 0L-11 14Z"/>',
    wave: '<path d="M-17 0Q-10-9-2-4T16-6Q12 4 0 0T-17 0M-17 8Q-10-1-2 4T16 2Q12 12 0 8T-17 8"/>',
    fine: '<path d="M-9 3 8-13Q13-17 14-11L-3 7Z" fill="#ffb041" stroke="currentColor" stroke-width="2"/><path d="M-9 4Q-14 4-15 14Q-3 14-4 8Z"/>',
    broad: '<path d="M-9-1 6-14Q15-17 14-6L1 7Z" fill="#ffb041" stroke="currentColor" stroke-width="2"/><path d="M-9 1Q-15 3-15 14Q-2 16-1 8Z"/>',
    erase: '<g stroke="currentColor" stroke-width="2.5"><path d="m-14 5 16-18 12 10-14 16h-5Z" fill="#fff"/><path d="m-6-4 8-9 12 10-8 8Z" fill="#ff916d"/><path d="M-4 13H14"/></g>'
  };
  return `<svg viewBox="-18 -18 36 36" aria-hidden="true" style="fill:${color};stroke:none">${art[tool]}</svg>`;
}

export const example = {
  shape:'tapered',
  actions:[
    ['lotus',200,176], ['wave',125,72], ['wave',275,72],
    ['wave',200,284], ['leaf',133,222], ['leaf',272,212]
  ].map(([tool,x,y]) => ({tool, color:0, paths:[[x*10,y*10]]}))
};

// Một cành mực lam trên nửa trước của chậu mẫu. Chỉ kép theo độ võng của miệng.
export function sprig(ctx) {
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.strokeStyle = '#193c66';
  function line(path, width) {
    ctx.lineWidth = width;
    ctx.stroke(new Path2D(path));
  }
  line('M34 55A166 19 0 0 0 366 55 M96 279A104 10 0 0 0 304 279',3);
  line('M34 62A166 19 0 0 0 366 62 M96 286A104 10 0 0 0 304 286',1.6);
  line('M111 265 C163 258 162 211 213 185 Q241 171 254 133',3.8);
  line('M172 222 Q120 221 109 162 M209 188 Q258 205 289 155 M150 245 Q218 256 236 216',2.5);
  const wash = ctx.createLinearGradient(0,0,0,-1);
  wash.addColorStop(0,'#102e53');
  wash.addColorStop(1,'#40648dbb');
  function blade(x,y,angle,length,width) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.scale(width,length);
    ctx.fillStyle = wash;
    ctx.fill(new Path2D('M0 0Q-1.22-.38 0-1Q1.04-.35 0 0'));
    ctx.strokeStyle = '#fff0dca0';
    line('M0-.09Q-.1-.35 0-.83',.046);
    ctx.restore();
  }
  for (const leaf of [[147,248,-1.42,40,22],[167,225,-.33,54,22],[129,202,-1.24,47,23],
    [119,188,.29,37,15],[191,201,-.83,56,27],[218,181,-.26,51,24],[239,159,1.18,37,17],
    [251,185,1.94,45,22],[270,176,-.17,39,16],[173,246,2.08,39,17],[220,235,1.85,47,20]])
    blade(...leaf);
  for (const [x,y,size] of [[109,164,33],[236,219,40],[290,157,36]])
    for (let k=-2; k<=2; k++) blade(x,y,k*.51,size-Math.abs(k)*5,size*.49);
}
