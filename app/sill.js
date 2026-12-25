import * as T from './vendor/three/three.module.min.js';
import { mesh, daylight, shadows, getRenderer, release } from './scene.js';
import { bottle, slab } from './models.js';
import { vessel } from './vessel.js';
import { example } from './patterns.js';

import { point, matte, leaf, stem, bouquet, windowFrame } from './studio.js';

function plant(pot, round) {
  const radius = round ? .8 : 1.07;
  mesh(pot,new T.CylinderGeometry(radius,radius,.11,48),matte(0x513527),0,2,0);
  const green = matte(0x638336);
  const leaves = [
    [-.46,3.42,-.34,-.86,-.56,.3], [.22,3.58,-.52,.95,-.57,.56],
    [.08,3.17,-.54,-.4,.83,-.36], [.47,2.94,-.1,1.01,-.4,-.18],
    [-.24,3.03,.04,-1.11,-.63,.35], [.18,3.23,.2,.85,-.37,.61],
    [.08,2.87,.3,-.9,-.51,.64], [.31,2.69,.37,1,-.5,.55],
    [-.12,2.71,.17,-1,-.53,.6], [0,2.83,.17,.22,-.43,1.03],
    [.3,3.15,-.11,-.41,-.54,.96], [-.19,3.34,-.42,-.15,-.17,.91]
  ];
  for (const [i,[x,y,z,dx,dy,dz]] of leaves.entries()) {
    const origin = point(x,y,z);
    stem(pot,[point(x*.24,2,z*.4),point(x*.51,(y+2)/2,z*.51),origin],.025,green);
    leaf(pot,origin,point(dx,dy,dz),.37,.41,[0x639338,0x93b62e,0x347d46,0x408334][i%4]);
  }
}

export function mount(stage, products, choose, lost) {
  const renderer = getRenderer('sillCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-4,4,3,-3,.1,60);
  const target = point(0,2.44,0);
  daylight(scene);
  const fill = new T.DirectionalLight(0xe7faff,.86);
  fill.position.set(4,1,5);
  scene.add(fill);
  windowFrame(scene);
  const vase = bottle(products[0]?.air ?? 92);
  bouquet(vase);
  const pot = vessel(products[1] ?? example);
  plant(pot,products[1]?.shape === 'round');
  const base = slab(products[2]?.pattern ?? 1);
  vase.position.set(-1.4,.72,.08);
  pot.position.set(1.18,.72,-.07);
  const objects = [vase,pot,base];
  scene.add(...objects);
  const contact = shadows(scene);
  contact(.18,.007,.06,9.6,5.1,.59);
  contact(.04,.012,1.36,8.3,.84,.83);
  contact(-1.28,.723,.1,2.64,1.97,.63);
  contact(-1.4,.727,.08,1.6,1.43,.77);
  contact(1.39,.723,.02,3.03,2.27,.77);
  contact(1.18,.727,-.07,2.08,1.96,.87);

  let side = 1;
  // Góc chụp cố định, độc lập với tỉ lệ màn hình và góc đang xem.
  function photograph() {
    const w = 1080, h = 1350;
    const photo = new T.OrthographicCamera(-3.46,3.46,4.325,-4.325,.1,60);
    photo.position.copy(target).add(point(2,4,17));
    photo.lookAt(target);
    const frame = new T.WebGLRenderTarget(w,h,{colorSpace:T.SRGBColorSpace, samples:2});
    const previous = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(frame);
      renderer.render(scene,photo);
      const pixels = new Uint8Array(w*h*4);
      renderer.readRenderTargetPixels(frame,0,0,w,h,pixels);
      if (renderer.getContext().isContextLost() || !pixels[3]) throw new Error('Không đọc được cảnh');
      const image = document.createElement('canvas');
      image.width = w;
      image.height = h;
      const ctx = image.getContext('2d');
      const data = ctx.createImageData(w,h);
      // WebGL đọc từ dưới lên, Canvas đọc từ trên xuống.
      for (let y=0; y<h; y++) {
        data.data.set(pixels.subarray(y*w*4,(y+1)*w*4),(h-y-1)*w*4);
      }
      ctx.putImageData(data,0,0);
      return image;
    } finally {
      renderer.setRenderTarget(previous);
      frame.dispose();
    }
  }
  function draw() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio,2,Math.sqrt(1250000/(w*h)));
    const cw = Math.round(w*ratio), ch = Math.round(h*ratio);
    if (canvas.width!==cw || canvas.height!==ch) renderer.setSize(cw,ch,false);
    const span = Math.max(6.02,6.91*h/w)/2;
    camera.top = span;
    camera.bottom = -span;
    camera.right = span*w/h;
    camera.left = -camera.right;
    camera.position.copy(target).add(point(side*2,4,17));
    camera.lookAt(target);
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
  }
  // Điểm chạm theo đúng mặt gần nhất, kể cả hoa và lá, ở cả hai góc nhìn.
  const ray = new T.Raycaster();
  function hit(e) {
    ray.setFromCamera({x:2*e.offsetX/canvas.clientWidth-1,y:1-2*e.offsetY/canvas.clientHeight},camera);
    let object = ray.intersectObjects(objects)[0]?.object;
    while (object && object.parent !== scene) object = object.parent;
    return objects.indexOf(object);
  }
  canvas.onclick = e => {
    const index = hit(e);
    if (index >= 0) choose(index);
  };
  canvas.onpointermove = e => { canvas.style.cursor = hit(e)<0 ? '' : 'pointer'; };
  canvas.addEventListener('webglcontextlost',lost);
  stage.prepend(canvas);
  function refresh() {
    try { draw(); }
    catch { lost(); }
  }
  const resize = new ResizeObserver(refresh);
  resize.observe(stage);
  return {
    photograph,
    turn() { side *= -1; refresh(); return side === 1; },
    dispose() {
      resize.disconnect();
      canvas.removeEventListener('webglcontextlost',lost);
      canvas.onclick = canvas.onpointermove = null;
      canvas.remove();
      release(scene);
    }
  };
}
