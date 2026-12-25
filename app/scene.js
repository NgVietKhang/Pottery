import * as T from './vendor/three/three.module.min.js';

const { PI, cos, sin } = Math;

export function mesh(parent, geometry, material, x, y, z) {
  const obj = new T.Mesh(geometry, material);
  obj.position.set(x,y,z);
  parent.add(obj);
  return obj;
}

// Bo góc trên khối hộp trước khi uốn từng viên theo bán kính vòm.
export function block(w,h,d, bevel = .025, arch = 0) {
  const g = new T.BoxGeometry(w,h,d,3,3,3);
  const p = g.attributes.position, n = g.attributes.normal;
  const v = new T.Vector3(), normal = new T.Vector3();
  const size = [w,h,d];
  for (let i=0; i<p.count; i++) {
    v.fromBufferAttribute(p,i);
    normal.set(0,0,0);
    for (let j=0; j<3; j++) {
      const a = v.getComponent(j), sign = Math.sign(a);
      if (Math.abs(a) > size[j]*.4) normal.setComponent(j,sign);
      v.setComponent(j,sign*(size[j]/2-bevel));
    }
    normal.normalize();
    v.addScaledVector(normal,bevel);
    if (arch) {
      const t = v.x/arch, r = arch+v.y, nx = normal.x;
      v.set(r*sin(t),r*cos(t),v.z);
      normal.set(nx*cos(t)+normal.y*sin(t),normal.y*cos(t)-nx*sin(t),normal.z);
    }
    p.setXYZ(i,v.x,v.y,v.z);
    n.setXYZ(i,normal.x,normal.y,normal.z);
  }
  return g;
}

export function texture(size, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  paint(canvas.getContext('2d'),size);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

// Dùng lại đúng một ngữ cảnh. Giữa hai lượt chỉ giữ bộ đệm 1 × 1.
let renderer;
export function getRenderer(id) {
  if (renderer && !renderer.getContext().isContextLost()) {
    renderer.domElement.id = id;
    return renderer;
  }
  renderer?.dispose();
  const canvas = document.createElement('canvas');
  canvas.id = id;
  canvas.setAttribute('aria-hidden','true');
  const context = canvas.getContext('webgl2',{
    antialias:devicePixelRatio < 1.5, alpha:false, preserveDrawingBuffer:true
  });
  if (!context) throw new Error('Thiếu WebGL2');
  renderer = new T.WebGLRenderer({canvas,context});
  return renderer;
}

// Chỉ giảm số điểm ảnh trong lúc chuyển động liên tục trên máy chậm.
// Khi thả tay hoặc kết thúc hoạt cảnh, khung cuối luôn lấy lại đủ chi tiết.
export function motionBudget(still, normal, low) {
  let previous, slow = 0;
  return moving => {
    const now = performance.now();
    if (!moving) {
      previous = null;
      slow = 0;
      return still;
    }
    if (previous != null && slow < 3) slow = now-previous > 40 ? slow+1 : 0;
    previous = now;
    return slow === 3 ? low : normal;
  };
}

export function daylight(scene) {
  const sun = new T.DirectionalLight(0xfff1de,2.05);
  sun.position.set(-4,7,5);
  scene.add(sun,new T.HemisphereLight(0xfff9f4,0xf6b48b,1.72));
}

// Một lớp bóng tĩnh trên mỗi mặt đỡ. Trục dọc của ảnh đi theo +z của bàn.
export function contactShadow(scene,y,w,d,paint) {
  const map = texture(256,(ctx,n) => {
    ctx.translate(n/2,n/2);
    ctx.scale(n/w,n/d);
    ctx.fillStyle = '#311b14';
    paint(ctx);
  });
  const mat = new T.MeshBasicMaterial({map,transparent:true,depthWrite:false});
  const plane = mesh(scene,new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),mat,0,y,0);
  plane.renderOrder = .5; // Sau vệt nắng trên gỗ, trước nước và kính.
  return plane;
}

export function shadows(scene) {
  const shadow = texture(128,(ctx,n) => {
    const gradient = ctx.createRadialGradient(64,64,0,64,64,64);
    gradient.addColorStop(0,'#351b10ed');
    gradient.addColorStop(.5,'#351b10bb');
    gradient.addColorStop(1,'#351b1000');
    ctx.fillStyle = gradient;
    ctx.fillRect(0,0,n,n);
  });
  function contact(x,y,z,w,d,opacity) {
    mesh(scene,new T.PlaneGeometry(w,d).rotateX(-PI/2),
      new T.MeshBasicMaterial({map:shadow,transparent:true,opacity,depthWrite:false}),x,y,z);
  }
  return contact;
}

export function release(scene) {
  const resources = new Set();
  scene.traverse(obj => {
    if (!obj.isMesh) return;
    if (obj.isInstancedMesh) resources.add(obj);
    resources.add(obj.geometry);
    for (const mat of [obj.material].flat()) {
      resources.add(mat);
      if (mat.map) resources.add(mat.map);
    }
  });
  for (const resource of resources) resource.dispose();
  renderer.renderLists.dispose();
  renderer.setScissorTest(false);
  renderer.setSize(1,1,false);
  renderer.domElement.style.cursor = '';
}
