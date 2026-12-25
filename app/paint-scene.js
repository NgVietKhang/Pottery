import * as T from './vendor/three/three.module.min.js';
import { getRenderer, release, mesh, shadows } from './scene.js';
import { room, turntable } from './clay-scene.js';
import { ceramic, geometryFor } from './vessel.js';
import { colors } from './patterns.js';
import { matte } from './studio.js';

// Chén màu và cọ đặt bên bàn xoay, ngoài vùng đặt bút.
function brushes(scene) {
  const set = new T.Group();
  scene.add(set);
  set.position.set(1.74,0,.08);
  const china = new T.MeshPhongMaterial({color:0x387779,shininess:54});
  function cup(x,z,size) {
    const path = [[0,0],[.19,0],[.21,.03],[.25,size],[.23,size+.025],[.21,size],[.17,.03],[0,.03]];
    mesh(set,new T.LatheGeometry(path.map(p=>new T.Vector2(...p)),36),china,x,0,z);
    shadows(set)(x,.008,z,.83,.73,.64);
  }
  cup(0,-.58,.68);
  for (const [i,color] of colors.entries()) {
    const brush = new T.Group();
    set.add(brush);
    brush.position.set(.056*(i-1.5),.45,-.58);
    brush.rotation.z = .28-.19*i;
    brush.rotation.x = .12*Math.sin(i*2);
    const tip = .76+.095*(i%3);
    mesh(brush,new T.CylinderGeometry(.028,.021,tip),matte(0xe69e51),0,tip/2,0);
    mesh(brush,new T.CylinderGeometry(.044,.032,.16),matte(0x9d6e43),0,tip,0);
    mesh(brush,new T.SphereGeometry(.045,12,12),matte(color),0,tip+.17,0).scale.y = 2.5;
    const x = -.015+.47*(i%2), z = .15+.47*Math.floor(i/2);
    cup(x,z,.13);
    mesh(set,new T.CircleGeometry(.216,32).rotateX(-Math.PI/2),matte(color),x,.123,z);
  }
}

export function mount(stage, pot, paint, shape, lost) {
  const renderer = getRenderer('paintCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene();
  room(scene);
  brushes(scene);
  const {disk} = turntable(scene);
  const geo = geometryFor(shape), coat = {value:0};
  const map = new T.CanvasTexture(paint);
  map.colorSpace = T.SRGBColorSpace;
  map.minFilter = T.LinearFilter;
  map.generateMipmaps = false;
  const body = mesh(disk,geo,ceramic(map,coat),0,.524,0);
  const camera = new T.OrthographicCamera(-2,2,2,-2,.1,60);
  const center = .524+120*.00745;
  camera.position.set(0,center+1.23,10);
  camera.lookAt(0,center,0);
  const ray = new T.Raycaster();
  let w, h, size, previousAngle;
  // Giữ nền trong bộ đệm. Khi vẽ chỉ cần kết xuất lại chính thân chậu.
  body.layers.enable(1);
  scene.traverse(obj => { if (obj.isLight) obj.layers.enable(1); });
  function draw(angle, coverage, dirty) {
    const full = w!==stage.clientWidth || h!==stage.clientHeight || size!==pot.clientWidth;
    if (full) {
      w = stage.clientWidth;
      h = stage.clientHeight;
      size = pot.clientWidth;
      if (!size) return;
      const ratio = Math.min(devicePixelRatio,2,Math.sqrt(850000/(w*h)));
      renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
      const unit = 400*.00745/size;
      camera.right = unit*w/2;
      camera.left = -camera.right;
      camera.top = unit*h/2;
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
    }
    if (!full && !dirty && angle===previousAngle && coverage===coat.value) return;
    previousAngle = angle;
    if (dirty) map.needsUpdate = true;
    disk.rotation.y = angle;
    coat.value = coverage;
    try {
      if (!full) {
        camera.layers.set(1);
        renderer.autoClear = false;
        renderer.clearDepth();
      }
      renderer.render(scene,camera);
    } finally {
      renderer.autoClear = true;
      camera.layers.set(0);
    }
  }

  // Lấy tam giác gần nhất, kể cả khi chạm phải phần che khuất tranh.
  function pick(x,y) {
    ray.setFromCamera({x:(x-200)*size/(200*w), y:(200-y)*size/(200*h)},camera);
    const hit = ray.intersectObject(body,false)[0];
    if (hit?.face.materialIndex!==0) return null;
    return [hit.uv.x*400,(1-hit.uv.y)*400];
  }

  // Chiếu ngược điểm tranh lên đúng tam giác để đặt con trỏ phím và kính.
  function project(x,y) {
    const {uv,position} = geo.attributes, indices = geo.index.array;
    const target = new T.Vector3(x/400,1-y/400,0);
    const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
    const weights = new T.Vector3();
    const read = (v,i) => v.set(uv.getX(i),uv.getY(i),0);
    for (let i=0; i<geo.groups[0].count; i+=3) {
      const ia = indices[i], ib = indices[i+1], ic = indices[i+2];
      read(a,ia); read(b,ib); read(c,ic);
      if (!T.Triangle.getBarycoord(target,a,b,c,weights) ||
          Math.min(weights.x,weights.y,weights.z)<-1e-6) continue;
      a.fromBufferAttribute(position,ia).multiplyScalar(weights.x)
        .addScaledVector(b.fromBufferAttribute(position,ib),weights.y)
        .addScaledVector(c.fromBufferAttribute(position,ic),weights.z);
      a.applyMatrix4(body.matrixWorld).project(camera);
      return [200+200*a.x*w/size,200-200*a.y*h/size];
    }
    return null;
  }

  canvas.addEventListener('webglcontextlost',lost);
  pot.prepend(canvas);
  return {draw,pick,project,dispose() {
    canvas.removeEventListener('webglcontextlost',lost);
    canvas.remove();
    release(scene);
  }};
}
