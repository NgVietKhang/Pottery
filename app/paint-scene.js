import * as T from './vendor/three/three.module.min.js';
import { getRenderer, release, mesh, block, texture, shadows, motionBudget } from './scene.js';
import { roomLight, sillRoom } from './sill-room.js';
import { turntable, wheelTop, frameWheel } from './clay-scene.js';
import { ceramic, geometryFor } from './vessel.js';
import { colors } from './patterns.js';
import { matte } from './studio.js';

// Vén dụng cụ sang hai bên, chừa cả bụng chậu tròn khi xoay.
function brushes(scene) {
  const jar = new T.Group(), bowls = new T.Group();
  scene.add(jar,bowls);
  const turned = (path,n=32) => new T.LatheGeometry(path.map(p=>new T.Vector2(...p)),n);
  const porcelain = color => new T.MeshPhongMaterial({color,shininess:48,specular:0x64543c});
  const brass = porcelain(0xcf9557), ivory = porcelain(0xffeac3);
  const shade = shadows(jar), contact = shadows(bowls);
  mesh(jar,turned([[0,0],[.19,0],[.21,.04],[.25,.66],[.26,.69],[.25,.71],
    [.22,.71],[.2,.68],[.16,.07],[0,.07]]),porcelain(0x234e48),0,0,0);
  mesh(jar,new T.TorusGeometry(.252,.012,6,32).rotateX(Math.PI/2),brass,0,.665,0);
  shade(.06,.006,0,1,.86,.9);

  const bamboo = matte(0xc47e39), lacquer = matte(0x763821);
  const handle = new T.CylinderGeometry(.025,.018,1.1,10);
  const band = turned([[.026,0],[.033,.01],[.033,.045],[.029,.05],[.035,.15]],12);
  const tip = turned([[0,0],[.034,0],[.05,.07],[.043,.125],[.018,.19],[0,.255]],12);
  const bowl = turned([[0,0],[.125,0],[.13,.035],[.2,.075],[.239,.165],
    [.236,.18],[.21,.18],[.18,.1],[.12,.05],[0,.05]]);
  const pool = new T.CylinderGeometry(.206,.195,.016,32);
  for (const [i,color] of colors.entries()) {
    const brush = new T.Group();
    jar.add(brush);
    brush.position.set(.035*(i-1.5),.08,0);
    brush.rotation.set(i%2 ? -.1 : .12,0,.15-.1*i);
    brush.scale.y = [.89,1.06,.97,.82][i];
    const ink = porcelain(color);
    mesh(brush,handle,i%2 ? bamboo : lacquer,0,.55,0);
    mesh(brush,band,brass,0,1.1,0);
    mesh(brush,tip,ink,0,1.25,0);
    const x = -.5*(i%2), z = .95*Math.floor(i/2);
    mesh(bowls,bowl,ivory,x,0,z);
    mesh(bowls,pool,ink,x,.161,z);
    contact(x+.045,.006,z,.8,.68,.82);
  }
  return halfWidth => {
    // Màn hẹp cắt bớt chén ngoài cùng, giữ nguyên tỉ lệ chậu.
    const extra = Math.max(0,Math.min(.4,halfWidth-1.49));
    jar.position.set(1.65+.21*extra,0,-1.03);
    bowls.position.set(-1.31-.28*extra,0,-1.95);
  };
}

// Một mảnh thành chậu nhìn chếch. Đèn trắng riêng, không nhận ánh nắng của bàn.
// Dùng bộ đệm nhỏ để đặt lát cắt sát chú giải mà không vẽ lại cả xưởng khi kéo kính.
function cutaway(renderer, output) {
  const scene = new T.Scene();
  scene.background = new T.Color(0xfaf6ed);
  const camera = new T.OrthographicCamera(-1.8,1.8,1.08,-1.08,.1,20);
  camera.position.set(3,2.3,7);
  camera.lookAt(0,0,0);
  const light = new T.DirectionalLight(0xffffff,2.45);
  light.position.set(-3,4,5);
  scene.add(light,new T.AmbientLight(0xffffff,1.41));
  const grain = texture(256,ctx => {
    ctx.fillStyle = '#e2b787';
    ctx.fillRect(0,0,256,256);
    for (let i=0; i<650; i++) {
      ctx.fillStyle = i%2 ? '#84462666' : '#fff4d780';
      ctx.fillRect(i*73%256,i*i*37%251,1+i%3,3+i%5);
    }
  });
  const clay = new T.MeshPhongMaterial({map:grain,shininess:5,specular:0x110f0d});
  const ink = new T.MeshLambertMaterial();
  const glint = texture(128,ctx => {
    ctx.fillStyle = '#98d7dd';
    ctx.fillRect(0,0,128,128);
    ctx.fillStyle = '#ffffffba';
    ctx.transform(1,0,-.35,1,0,0);
    ctx.fillRect(46,0,5,128);
    ctx.fillRect(53,0,2,128);
  });
  const glass = new T.MeshPhongMaterial({map:glint,specular:0xffffff,shininess:32,
    transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide});
  mesh(scene,block(2.96,.78,1.24,.055),clay,0,-.36,0);
  const paint = mesh(scene,block(2.96,.21,1.24,.018),ink,0,.135,0);
  const glaze = mesh(scene,block(2.96,.36,1.24,.045),glass,0,.42,0);

  const {width,height} = output, ctx = output.getContext('2d');
  const buffer = new T.WebGLRenderTarget(width,height,{colorSpace:T.SRGBColorSpace});
  const image = ctx.createImageData(width,height);
  const bytes = new Uint8Array(image.data.buffer);
  let previous;
  return {
    draw(color) {
      if (color===previous) return;
      paint.visible = Boolean(color);
      if (color) ink.color.set(color);
      glaze.position.y = color ? .42 : .21;
      const target = renderer.getRenderTarget();
      try {
        // Three áp dụng viewport và scissor riêng của từng render target.
        renderer.setRenderTarget(buffer);
        renderer.render(scene,camera);
        bytes[3] = 0;
        renderer.readRenderTargetPixels(buffer,0,0,width,height,bytes);
        if (!bytes[3] || renderer.getContext().isContextLost()) throw new Error('Không đọc được lát cắt');
      } finally {
        renderer.setRenderTarget(target);
      }
      // CSS đảo trục dọc vì hàng đầu của WebGL nằm ở đáy.
      ctx.putImageData(image,0,0);
      previous = color;
    },
    turn() {
      const right = camera.position.x>0;
      camera.position.set(right ? -4 : 3,right ? 3.4 : 2.3,7);
      camera.lookAt(0,0,0);
      const color = previous;
      previous = undefined;
      this.draw(color);
    },
    dispose() {
      buffer.dispose();
      grain.dispose();
      glint.dispose();
      for (const part of scene.children) {
        if (!part.isMesh) continue;
        part.geometry.dispose();
        part.material.dispose();
      }
    }
  };
}

export function mount(stage, pot, paint, shape, lost) {
  const renderer = getRenderer('paintCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene();
  roomLight(scene);
  sillRoom(scene,false);
  const arrange = brushes(scene);
  const {disk} = turntable(scene);
  const geo = geometryFor(shape), coat = {value:0};
  const glaze = {value:new T.Vector4(0,0,0,0)};
  let previousSource;
  const map = new T.CanvasTexture(paint);
  map.colorSpace = T.SRGBColorSpace;
  map.minFilter = T.LinearFilter;
  map.generateMipmaps = false;
  const body = mesh(disk,geo,ceramic(map,coat,glaze),0,wheelTop,0);
  const camera = new T.OrthographicCamera(-2,2,2,-2,.1,60);
  const span = frameWheel(camera);
  const ray = new T.Raycaster();
  const densityFor = motionBudget(2,2,1);
  let w, h, size, dpr, previousAngle;
  // Giữ nền trong bộ đệm. Khi vẽ chỉ cần kết xuất lại chính thân chậu.
  body.layers.enable(1);
  scene.traverse(obj => { if (obj.isLight) obj.layers.enable(1); });
  // Ở chính diện, sai lệch giữa UV và hình chiếu là tuyến tính trên
  // từng tam giác. Lấy biên lớn nhất tại đỉnh để không cắt mất mép nét.
  function inkMargin() {
    const {position,uv} = geo.attributes, v = new T.Vector3();
    let margin = 0;
    for (let i=0;i<position.count;i++) {
      if (!uv.getX(i)) continue;
      v.fromBufferAttribute(position,i).applyMatrix4(body.matrixWorld).project(camera);
      margin = Math.max(margin,Math.abs(200+200*v.x*w/size-400*uv.getX(i)),
        Math.abs(200+200*v.y*h/size-400*uv.getY(i)));
    }
    return margin+2;
  }
  let margin;
  function clipInk({left,top,right,bottom}) {
    margin ??= inkMargin();
    const sx = canvas.width*size/(400*w), sy = canvas.height*size/(400*h);
    const x = Math.floor(canvas.width/2+(left-200-margin)*sx);
    const y = Math.floor(canvas.height/2+(200-bottom-margin)*sy);
    renderer.setScissor(x,y,Math.ceil((right-left+2*margin)*sx)+1,Math.ceil((bottom-top+2*margin)*sy)+1);
    renderer.setScissorTest(true);
  }
  function draw(angle, coverage, dirty, patch, source, radius) {
    // Nếu ba khung phủ liên tiếp đều chậm, hạ riêng độ phân giải
    // kết xuất. Khi phủ xong hoặc ngắt vuốt, trả lại độ nét ban đầu.
    const density = Math.min(devicePixelRatio,densityFor(coverage>0 && coverage<1));
    const resize = w!==stage.clientWidth || h!==stage.clientHeight || size!==pot.clientWidth ||
      dpr!==density;
    // Chân chậu tiếp xúc với bóng trên đĩa. Khi kết thúc nét hoặc
    // chạm vùng chân, vẽ lại cả đĩa để giữ đúng thứ tự che khuất.
    const full = resize || angle!==previousAngle || (dirty && (!patch || patch.bottom>=300)) ||
      (coverage!==coat.value && (coverage===0 || coverage===1));
    if (resize) {
      w = stage.clientWidth;
      h = stage.clientHeight;
      size = pot.clientWidth;
      if (!size) return;
      dpr = density;
      const ratio = Math.min(dpr,Math.sqrt(850000/(w*h)));
      renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
      const unit = span/size;
      camera.right = unit*w/2;
      camera.left = -camera.right;
      arrange(camera.right);
      camera.top = unit*h/2;
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
    }
    if (!full && !dirty && coverage===coat.value && source===previousSource) return;
    disk.rotation.y = angle;
    // Chỉ dò một lần. Điểm phủ ở hệ tọa độ của chậu, độc lập với UV mực.
    if (source && source!==previousSource) {
      camera.updateMatrixWorld();
      body.updateWorldMatrix(true,false);
      const hit = hitAt(source.x,source.y);
      if (hit) glaze.value.copy(body.worldToLocal(hit.point));
    }
    previousSource = source;
    glaze.value.w = source ? radius : 0;
    previousAngle = angle;
    if (dirty) map.needsUpdate = true;
    coat.value = coverage;
    const background = scene.background;
    try {
      if (!full) {
        if (patch && !angle && !coverage) clipInk(patch);
        scene.background = null;
        camera.layers.set(1);
        renderer.autoClear = false;
        renderer.clearDepth();
      }
      renderer.render(scene,camera);
    } finally {
      renderer.setScissorTest(false);
      scene.background = background;
      renderer.autoClear = true;
      camera.layers.set(0);
    }
  }

  // Lấy tam giác gần nhất, kể cả khi chạm phải phần che khuất tranh.
  function hitAt(x,y) {
    ray.setFromCamera({x:(x-200)*size/(200*w), y:(200-y)*size/(200*h)},camera);
    return ray.intersectObject(body,false)[0];
  }
  function pick(x,y) {
    const hit = hitAt(x,y);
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
  let slice;
  function section(color) {
    slice ??= cutaway(renderer,document.querySelector('#slice canvas'));
    slice.draw(color);
  }
  return {draw,pick,project,hitAt,section,turnSlice: () => slice?.turn(),dispose() {
    slice?.dispose();
    canvas.removeEventListener('webglcontextlost',lost);
    canvas.remove();
    release(scene);
  }};
}
