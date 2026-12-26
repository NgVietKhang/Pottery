import * as T from './vendor/three/three.module.min.js';
import { replayProduct } from './drawing.js';
import { scaleAt } from './pot.js';

// Biên dạng tính bằng đơn vị của bàn vẽ, đi từ chân lên miệng rồi vào lòng.
export function geometryFor(shape) {
  const scale = .00745, sides = 96;
  const profile = [], shades = [];
  function point(radius, y, shade = 1) {
    profile.push(new T.Vector2(radius*scale, (320-y)*scale));
    shades.push(shade);
  }
  // Đáy khoét nông, vòng chân tiếp xúc ở y=320. Chừa một rãnh dưới vai chân.
  point(0,314,.45);
  point(77,314,.45);
  point(82,320,.48);
  point(92,320,.55);
  const outside = profile.length;
  point(95,318,.68);
  point(96,315,.87);
  point(96,310,.92);
  point(95,308,.68);
  point(93,307,.6);
  point(98,305,.77);
  const body = y => (151 - 50*(y-84)/218)*scaleAt(shape,y);
  for (let i=0; i<=32; i++) {
    const y = 302-218*i/32;
    // Vết tiện nhẹ trên thân, cùng cao độ và tỉ lệ ở mọi cảnh.
    const turn = Math.sin(i*2.36) + .4*Math.sin(i*1.25);
    point(body(y),y,(1+.028*turn)*(1-.24*Math.exp((84-y)/9)));
  }
  const rim = scaleAt(shape,36);
  // Gờ tròn nhô khỏi cổ. Chỉ mặt ngoài nhận mực, vành trên và lòng để trơn.
  for (const [r,y,shade] of [[158,82,.73],[161,79,.88],[162,74],[163,55],
    [162,52,.75],[165,50,.9],[167,46],[167,41],[166,37]])
    point(r*rim,y,shade);
  const inside = profile.length;
  point(163*rim,33);
  point(157*rim,32);
  point(151*rim,33);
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
      if (j >= outside && j < inside && Math.abs(angle) <= Math.PI/2) {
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

// Mực không mang màu nền. Cùng một phép trộn cho bàn xoay, bàn vẽ, lò và bậu.
function decorate(canvas, data) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(2,0,0,2,0,0);
  replayProduct(ctx,data);
}

function inkMap(data) {
  if (data && !data.actions.length) return null;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 800;
  decorate(canvas,data);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

function porcelain(map, coat) {
  const material = new T.MeshPhongMaterial({
    map, color:0xfff0dc, vertexColors:true, specular:0x16110d, shininess:9
  });
  material.onBeforeCompile = shader => {
    shader.uniforms.coat = coat;
    shader.vertexShader = 'varying float heightOnPot;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n heightOnPot = position.y;');
    shader.fragmentShader = 'varying float heightOnPot; uniform float coat;\n' +
      shader.fragmentShader.replace('#include <map_fragment>', `
        #ifdef USE_MAP
          vec4 ink = texture2D(map, vMapUv);
          diffuseColor.rgb = mix(diffuseColor.rgb, ink.rgb, ink.a);
        #endif
      `).replace('#include <lights_phong_fragment>', `
        #include <lights_phong_fragment>
        float level = 2.22 * (1.0 - coat) - 0.04;
        float wet = smoothstep(level - .016, level + .016, heightOnPot);
        material.specularColor = mix(specular, vec3(.075, .066, .056), wet);
        material.specularShininess = mix(shininess, 54., wet);
        #ifdef USE_MAP
          // Giảm lóa trên nét cũ khi xem lại dáng đất ướt.
          material.specularColor *= 1. - .88 * ink.a * smoothstep(9., 36., shininess);
        #endif
      `).replace('#include <opaque_fragment>', `
        float edge = 1.0 - smoothstep(.0, .032, abs(heightOnPot - level));
        float band = abs(normal.x + .48 + normal.y * .16);
        float pane = (1.0 - smoothstep(.036, .13, band)) * smoothstep(.006, .017, band);
        float shine = pow(1.0 - clamp(normal.z, 0., 1.), 3.0);
        outgoingLight += wet * (.115 * pane + .13 * shine) + .42 * edge;
        #include <opaque_fragment>
      `);
  };
  return material;
}

export function ceramic(map, coat) {
  const front = porcelain(map,coat);
  return map ? [front,porcelain(null,coat)] : front;
}

export function vessel(data) {
  return new T.Mesh(geometryFor(data?.shape ?? 'tapered'),ceramic(inkMap(data),{value:1}));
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
  // Tia chạm phải bao trọn cả miệng loe lẫn bụng tròn trong khi nội suy.
  geometry.computeBoundingSphere();
  other.computeBoundingSphere();
  geometry.boundingSphere.union(other.boundingSphere);
  // Tách các mảng đang thay đổi khỏi hai biên dạng gốc.
  for (const name of ['position','normal','uv']) {
    const attr = geometry.attributes[name];
    geometry.setAttribute(name,attr.clone());
  }
  const map = inkMap(data);
  const pot = new T.Mesh(geometry,ceramic(map,{value:0}));
  const clays = [pot.material].flat();
  const wet = new T.Color(0xd17a52), dry = new T.Color(0xfff0dc);
  const damp = new T.Color(0x765240), chalk = new T.Color(0x16110d);
  let shape = data.shape, last;
  function form(amount, dryness) {
    if (shape !== data.shape) {
      shape = data.shape;
      const uv = geometry.attributes.uv;
      uv.copyArray(ends[shape].uv.array);
      uv.needsUpdate = true;
      if (map) {
        decorate(map.image,data);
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
    for (const clay of clays) {
      clay.color.lerpColors(wet,dry,dryness);
      clay.specular.lerpColors(damp,chalk,dryness);
      clay.shininess = 36-27*dryness;
    }
  }
  return {pot, form};
}
