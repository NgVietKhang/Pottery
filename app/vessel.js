import * as T from './vendor/three/three.module.min.js';
import { replay } from './drawing.js';
import { scaleAt } from './pot.js';

// Biên dạng tính bằng đơn vị của bàn vẽ, đi từ chân lên miệng rồi vào lòng.
export function geometryFor(shape) {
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
  return geometry;
}

function decorate(canvas, shape, actions, opaque = true) {
  canvas.width = canvas.height = 800;
  const ctx = canvas.getContext('2d');
  ctx.scale(2,2);
  replay(ctx,shape,actions);
  if (!opaque) return;
  // Tẩy đã xóa màu trên lớp trong suốt. Lót ngà phía sau cả những chỗ bị tẩy.
  ctx.globalCompositeOperation = 'destination-over';
  ctx.fillStyle = '#ffefda';
  ctx.fillRect(0,0,400,400);
}

export function vessel({shape, actions}) {
  const geometry = geometryFor(shape);
  const canvas = document.createElement('canvas');
  decorate(canvas,shape,actions);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const glaze = {vertexColors:true, specular:0x6f6051, shininess:44};
  return new T.Mesh(geometry, [
    new T.MeshPhongMaterial({...glaze, map}),
    new T.MeshPhongMaterial({...glaze, color:0xffefda})
  ]);
}

// Hai lưới có cùng số lát, thứ tự đỉnh và trục quay. Chỉ nội suy hình học.
// UV của dáng đã chốt giữ hình vẽ bám vào từng lát trong lúc kéo.
export function wheelVessel(data) {
  const geometry = geometryFor(data.shape);
  const other = geometryFor(data.shape==='round' ? 'tapered' : 'round');
  const ends = {
    [data.shape]:{...geometry.attributes},
    [data.shape==='round' ? 'tapered' : 'round']:other.attributes
  };
  // Tách các mảng đang thay đổi khỏi hai biên dạng gốc.
  for (const name of ['position','normal','uv']) {
    const attr = geometry.attributes[name];
    geometry.setAttribute(name,attr.clone());
  }
  const clay = new T.MeshPhongMaterial({vertexColors:true,shininess:18});
  const pot = new T.Mesh(geometry,clay);
  let map;
  if (data.actions.length) {
    const canvas = document.createElement('canvas');
    decorate(canvas,data.shape,data.actions,false);
    map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    // Lớp màu trong suốt chỉ phủ nhóm tam giác mặt trước. Tẩy để lộ đất bên dưới.
    const paint = new T.MeshLambertMaterial({map,transparent:true,depthWrite:false,
      polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
    pot.add(new T.Mesh(geometry,[paint,new T.MeshBasicMaterial({visible:false})]));
  }
  const wet = new T.Color(0xd17a52), dry = new T.Color(0xfff8ec);
  const damp = new T.Color(0x78503d), chalk = new T.Color(0x100b08);
  let shape = data.shape, last;
  // Tạo rãnh nhỏ do tay vuốt đất. Giữ bề mặt mộc mờ khi khô.
  const tint = geometry.attributes.color;
  const pos = geometry.attributes.position;
  for (let i=0; i<tint.count; i++) {
    const y = pos.getY(i);
    const light = tint.getX(i)*(1+.029*Math.sin(y*37)+.016*Math.sin(y*71));
    tint.setXYZ(i,light,light,light);
  }
  function form(amount, dryness) {
    if (shape !== data.shape) {
      shape = data.shape;
      const uv = geometry.attributes.uv;
      uv.copyArray(ends[shape].uv.array);
      uv.needsUpdate = true;
      if (map) {
        decorate(map.image,shape,data.actions,false);
        map.needsUpdate = true;
      }
    }
    if (last !== amount) {
      for (const name of ['position','normal']) {
        const a = ends.round[name].array, b = ends.tapered[name].array;
        const attr = geometry.attributes[name];
        for (let i=0; i<a.length; i++) attr.array[i] = a[i]+amount*(b[i]-a[i]);
        attr.needsUpdate = true;
      }
      last = amount;
    }
    clay.color.lerpColors(wet,dry,dryness);
    clay.specular.lerpColors(damp,chalk,dryness);
  }
  return {pot, form};
}
