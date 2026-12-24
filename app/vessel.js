import * as T from './vendor/three/three.module.min.js';
import { replay } from './drawing.js';
import { scaleAt } from './pot.js';

// Biên dạng tính bằng đơn vị của bàn vẽ, đi từ chân lên miệng rồi vào lòng.
export function vessel({shape, actions}) {
  const scale = .00745, sides = 96;
  const profile = [], shades = [];
  function point(radius, y, shade = 1) {
    profile.push(new T.Vector2(radius*scale, (320-y)*scale));
    shades.push(shade);
  }
  point(0,320,.5);
  point(89,320,.56);
  point(95,317,.67);
  point(96,311,.8);
  point(94,309,.7);
  const body = y => (151 - 50*(y-84)/218)*scaleAt(shape,y);
  for (let i=0; i<=32; i++) {
    const y = 302-218*i/32;
    point(body(y),y,1-.22*Math.exp((84-y)/9));
  }
  const rim = scaleAt(shape,36);
  for (const [r,y] of [[159,82],[162,77],[165,42],[166,37],[164,33],[159,32],[151,33]])
    point(r*rim,y);
  const inside = profile.length;
  point(148*rim,37,.88);
  point(145*rim,72,.65);
  for (let y=84; y<=282; y+=9) point(body(y)-12,y,.56);
  point(80,295,.45);
  point(0,295,.45);

  // Mặt trước trải từ -π/2 tới π/2. Chiếu tới đúng lát của contour
  // kể cả độ võng của mép miệng. Nửa sau, đáy và lòng để trơn.
  const geometry = new T.LatheGeometry(profile, sides, -Math.PI);
  const uv = geometry.attributes.uv;
  const tint = [];
  for (let i=0; i<=sides; i++) {
    const angle = (i/sides-.5)*Math.PI*2;
    for (const [j,p] of profile.entries()) {
      const index = i*profile.length+j, y = 320-p.y/scale;
      if (j >= 3 && j < inside && Math.abs(angle) <= Math.PI/2) {
        const v = y+(20-12*(y-36)/279)*Math.cos(angle);
        const radius = y > 84 && y <= 302 ? body(Math.min(v,302)) : p.x/scale;
        uv.setXY(index, (200+radius*Math.sin(angle))/400, 1-v/400);
      } else uv.setXY(index,0,0);
      tint.push(shades[j],shades[j],shades[j]);
    }
  }
  geometry.setAttribute('color', new T.Float32BufferAttribute(tint,3));
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 800;
  const ctx = canvas.getContext('2d');
  ctx.scale(2,2);
  replay(ctx,shape,actions);
  // Tẩy đã xóa màu trên lớp trong suốt. Lót ngà phía sau cả những chỗ bị tẩy.
  ctx.globalCompositeOperation = 'destination-over';
  ctx.fillStyle = '#ffefda';
  ctx.fillRect(0,0,400,400);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  // Không nội suy từ UV sát biên qua hình vẽ đến (0,0) của mặt sau.
  const painted = [], plain = [], indices = geometry.index.array;
  for (let i=0; i<indices.length; i+=3) {
    const face = indices.subarray(i,i+3);
    const group = face.every(vertex => uv.getX(vertex) > 0) ? painted : plain;
    group.push(...face);
  }
  geometry.setIndex(painted.concat(plain));
  geometry.addGroup(0,painted.length,0);
  geometry.addGroup(painted.length,plain.length,1);
  const glaze = {vertexColors:true, specular:0x6f6051, shininess:44};
  return new T.Mesh(geometry, [
    new T.MeshPhongMaterial({...glaze, map}),
    new T.MeshPhongMaterial({...glaze, color:0xffefda})
  ]);
}
