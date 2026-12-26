import * as T from './vendor/three/three.module.min.js';
import { mesh, contactShadow, getRenderer, release } from './scene.js';
import { bottle, slab, slabSize, slabShadow } from './models.js';
import { vessel } from './vessel.js';

import { sillRoom, roomLight } from './sill-room.js';
import { point, matte, leaf, stem, bouquet } from './studio.js';

function plant(pot, round) {
  const radius = round ? .8 : 1.07;
  mesh(pot,new T.CylinderGeometry(radius,radius,.11,48),matte(0x513527),0,2,0);
  const green = matte(0x496834);
  const leaves = [
    [-.4,3.45,-.34,-.76,-.46,.22], [.18,3.65,-.52,.97,-.34,.39],
    [-.32,3.66,-.64,.9,.5,-.24], [.47,2.94,-.1,.88,-.26,-.18],
    [-.24,3.03,.04,-1.11,-.63,.35], [.18,3.23,.2,.79,-.26,.61],
    [.08,2.87,.3,-.9,-.51,.64], [.31,2.69,.37,1,-.5,.55],
    [-.12,2.74,.17,-.93,-.32,.6], [0,2.83,.17,.22,-.43,1.03],
    [.3,3.15,-.11,-.41,-.54,.96], [-.19,3.34,-.42,-.15,-.17,.91]
  ];
  for (const [i,[x,y,z,dx,dy,dz]] of leaves.entries()) {
    const origin = point(x,y,z);
    stem(pot,[point(x*.24,2,z*.4),point(x*.51,(y+2)/2,z*.51),origin],.025,green);
    leaf(pot,origin,point(dx,dy,dz),.24,.32,[0x507e41,0x789541,0x27604b,0x417840][i%4]);
  }
}

// Giữ khoảng cách tới bàn khi đổi tỉ lệ để phối cảnh không đổi theo màn hình.
function frameSill(camera, aspect, target, offset, height) {
  camera.aspect = aspect;
  camera.fov = T.MathUtils.radToDeg(2*Math.atan(height/(2*offset.length())));
  camera.position.copy(target).add(offset);
  camera.lookAt(target);
  camera.updateProjectionMatrix();
}

function lightSill(scene, vase, pot, radius) {
  const sun = roomLight(scene);
  const dx = -sun.position.x/sun.position.y, dz = -sun.position.z/sun.position.y;
  slabShadow(scene,.005,dx,dz);
  const {width,depth,bevel} = slabSize;
  // Giới hạn bóng trong mặt phẳng phía trên mép vát của bệ.
  contactShadow(scene,vase.position.y+.003,width-2*bevel,depth-2*bevel,ctx => {
    function foot({x,z},r,opacity) {
      ctx.filter = 'blur(10px)';
      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.ellipse(x+.48*dx,z+.48*dz,r+.53,r+.26,Math.atan2(dz,dx),0,2*Math.PI);
      ctx.fill();
      ctx.filter = 'blur(5px)';
      ctx.globalAlpha = .8;
      ctx.beginPath();
      ctx.arc(x,z,r+.11,0,2*Math.PI);
      ctx.fill();
    }
    foot(vase.position,radius*.48,.51);
    foot(pot.position,.71,.55);
  });
}

export function mount(stage, products, choose, lost) {
  const renderer = getRenderer('sillCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera();
  const shelf = sillRoom(scene);
  const vase = bottle(products[0]?.air ?? 92);
  // Đo bề ngang của lọ trước khi gắn hoa để bóng thu theo dáng đã thổi.
  const radius = new T.Box3().setFromObject(vase).getSize(point()).x/2;
  bouquet(vase,0xfff4d5);
  const pot = vessel(products[1]);
  // Chỉ giảm lóa trên mặt có mực của chậu trưng bày.
  if (Array.isArray(pot.material)) pot.material[0].defines = {SILL_INK:1};
  plant(pot,products[1]?.shape === 'round');
  const base = slab(products[2]?.pattern ?? 1);
  vase.position.set(-1.4,slabSize.height,.08);
  pot.position.set(1.18,slabSize.height,-.07);
  const selectable = [vase,pot,base];
  scene.add(...selectable);
  lightSill(scene,vase,pot,radius);

  let front = true;
  // Góc chụp cố định, độc lập với tỉ lệ màn hình và góc đang xem.
  function photograph() {
    const w = 1080, h = 1350;
    const photo = new T.PerspectiveCamera();
    // Hạ nhẹ và đưa ống kính gần trục chậu để thấy trọn nét ở hai mép.
    // Khoảng trống trên hoa và dưới chân bệ dành cho giấy và chữ ký.
    frameSill(photo,w/h,point(.02,2.3,0),point(-1.12,2.68,12.8),7.8*h/w);
    const frame = new T.WebGLRenderTarget(w,h,{colorSpace:T.SRGBColorSpace, samples:2});
    const previous = renderer.getRenderTarget(), visible = shelf.visible;
    const face = renderer.getActiveCubeFace(), level = renderer.getActiveMipmapLevel();
    shelf.visible = false;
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
      shelf.visible = visible;
      renderer.setRenderTarget(previous,face,level);
      frame.dispose();
    }
  }
  function draw() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio,2,Math.sqrt(1250000/(w*h)));
    const cw = Math.round(w*ratio), ch = Math.round(h*ratio);
    if (canvas.width!==cw || canvas.height!==ch) renderer.setSize(cw,ch,false);
    shelf.visible = w >= 360 && h >= 330;
    // Chừa chỗ cho hoa ở màn rộng và hai góc gần của bệ ở màn hẹp.
    const offset = front ? point(-2.35,2.95,12) : point(3.45,3.15,12.3);
    const height = Math.max(front ? 6.62 : 6.8,(front ? 7.85 : 8.28)*h/w);
    frameSill(camera,w/h,point(.04,2.25,0),offset,height);
    renderer.render(scene,camera);
  }
  // Điểm chạm theo đúng mặt gần nhất, kể cả hoa và lá, ở cả hai góc nhìn.
  const ray = new T.Raycaster();
  function hit(e) {
    ray.setFromCamera({x:2*e.offsetX/canvas.clientWidth-1,y:1-2*e.offsetY/canvas.clientHeight},camera);
    let object = ray.intersectObjects(selectable,true)[0]?.object;
    while (object && object.parent !== scene) object = object.parent;
    return selectable.indexOf(object);
  }
  // Kéo từ kệ sang một món hoặc rời tab giữa lần nhấn không phải là chọn món.
  let pressed = -1;
  function cancel() { pressed = -1; }
  canvas.onpointerdown = e => { pressed = e.isPrimary && e.button===0 ? hit(e) : -1; };
  canvas.onpointercancel = cancel;
  window.addEventListener('blur',cancel);
  document.addEventListener('visibilitychange',cancel);
  canvas.onclick = e => {
    const index = pressed;
    cancel();
    if (index >= 0 && hit(e) === index) choose(index);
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
    turn() { front = !front; refresh(); return front; },
    dispose() {
      resize.disconnect();
      canvas.removeEventListener('webglcontextlost',lost);
      window.removeEventListener('blur',cancel);
      document.removeEventListener('visibilitychange',cancel);
      canvas.onpointerdown = canvas.onpointercancel = canvas.onclick = canvas.onpointermove = null;
      canvas.remove();
      release(scene);
    }
  };
}
