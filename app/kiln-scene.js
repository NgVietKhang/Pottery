import * as T from './vendor/three/three.module.min.js';
import { vessel } from './vessel.js';

const { PI, cos, sin } = Math;
function mesh(parent, geometry, material, x, y, z) {
  const obj = new T.Mesh(geometry, material);
  obj.position.set(x,y,z);
  parent.add(obj);
  return obj;
}

// Bo góc trên khối hộp trước khi uốn từng viên theo bán kính vòm.
function block(w,h,d, bevel = .025, arch = 0) {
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

function texture(size, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  paint(canvas.getContext('2d'),size);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

// Gộp thân lò tĩnh vào một lần vẽ. Sắc độ tối dần về phía lòng lò.
function masonry(scene) {
  const positions = [], normals = [], colors = [], uv = [], index = [];
  let seed = 17;
  const rand = () => (seed = seed*16807%2147483647)/2147483647;
  function add(g, color, x, y, z, inner = false) {
    const {position,normal} = g.attributes;
    const shade = new T.Color(color);
    const start = positions.length/3, offset = rand();
    for (const i of g.index.array) index.push(i+start);
    for (let i=0; i<position.count; i++) {
      const px = position.getX(i)+x, py = position.getY(i)+y, pz = position.getZ(i)+z;
      const nx = normal.getX(i), ny = normal.getY(i), nz = normal.getZ(i);
      const ao = inner ? .35+.65*T.MathUtils.smoothstep(pz,-.6,1.65) : 1;
      positions.push(px,py,pz);
      normals.push(nx,ny,nz);
      colors.push(shade.r*ao,shade.g*ao,shade.b*ao);
      uv.push(offset+px+pz*.65,py-pz*.8);
    }
    g.dispose();
  }
  const brick = () => new T.Color(0xd4815d).multiplyScalar(.82+rand()*.29);
  const iron = 0x403b38, stone = 0xcfaa86;
  add(block(5.04,.21,3.65,.05),stone,0,.105,0);
  add(block(4.99,.21,3.62,.04),0xdec09f,0,1.615,0);
  add(block(2.7,.09,3.4),0x4b3127,0,.25,0);
  for (const sign of [-1,1]) {
    for (let row=0; row<3; row++) {
      for (let k=0; k<3; k++) {
        const z = 1.12*(1-k);
        add(block(1.04,.428,1.115),brick(),sign*1.88,.427+row*.433,z,true);
        add(block(.49,.449,1.115),brick(),sign*2.155,1.947+row*.454,z,true);
      }
    }
  }
  // Vách sau nằm sâu hơn miệng lò.
  add(block(4.72,2.82,.22),0x603428,0,1.67,-1.54,true);
  add(new T.CylinderGeometry(2.36,2.36,.22,56,1,false,-PI/2,PI).rotateX(-PI/2),
    0x603428,0,3.08,-1.54,true);
  const count = 17, step = PI/count;
  for (let j=0; j<count; j++) {
    const a = (j+.5)*step-PI/2;
    for (let k=0; k<3; k++) {
      const wedge = block(step*2.155-.007,.49,1.115,.021,2.155);
      add(wedge.rotateZ(a),brick(),0,3.08,1.12*(1-k),true);
    }
  }
  for (const z of [-.94,.98]) {
    add(new T.TorusGeometry(2.412,.044,8,72,PI),iron,0,3.08,z);
    for (const sign of [-1,1]) add(block(.065,1.36,.085,.01),iron,2.41*sign,2.4,z);
  }
  for (const [r,h,y] of [[.44,.12,5.34],[.35,.62,5.58],[.405,.105,5.91]]) {
    add(new T.CylinderGeometry(r,r,h,32),iron,-.87,y,-.56);
  }
  add(new T.CylinderGeometry(.317,.317,.012,32),0x191614,-.87,5.967,-.56);
  add(block(.9,.72,.12,.04),iron,1.87,.83,1.74);
  add(block(.7,.115,.03,.012),0x211b18,1.87,.785,1.813);
  for (const i of [-1,0,1]) add(block(.032,.08,.02,.008),0xf2cb94,1.87+.263*i,1.025,1.81);
  for (const i of [-1,1]) for (const j of [-1,1])
    add(new T.SphereGeometry(.027,8,6),0x9c8a72,1.87+.37*i,.83+.28*j,1.8);

  const g = new T.BufferGeometry();
  for (const [name,values] of Object.entries({position:positions, normal:normals, color:colors, uv}))
    g.setAttribute(name,new T.Float32BufferAttribute(values,name === 'uv' ? 2 : 3));
  g.setIndex(index);
  const grain = texture(128,(ctx,n) => {
    const image = ctx.createImageData(n,n);
    for (let j=0; j<image.data.length; j+=4) {
      const tone = 236+rand()*19;
      image.data.set([tone,tone,tone,255],j);
    }
    ctx.putImageData(image,0,0);
  });
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  mesh(scene,g,new T.MeshLambertMaterial({vertexColors:true,map:grain}),0,0,0);
}

function workshop(scene) {
  const floor = new T.MeshBasicMaterial({color:0xead4b9});
  mesh(scene,new T.PlaneGeometry(80,80).rotateX(-PI/2),floor,0,-.002,0);
  const plaster = texture(512,(ctx,n) => {
    const grad = ctx.createLinearGradient(120,280,360,n);
    grad.addColorStop(0,'#fff2dd');
    grad.addColorStop(1,'#c9b49e');
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,n,n);
    ctx.filter = 'blur(8px)';
    ctx.transform(1,0,-.48,1,135,0);
    ctx.fillStyle = '#fff7df77';
    for (const x of [190,265,340]) for (const y of [200,320]) ctx.fillRect(x,y,66,108);
  });
  mesh(scene,new T.PlaneGeometry(36,14),new T.MeshBasicMaterial({map:plaster}),0,7,-4);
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
  contact(.35,.006,-.12,9,6.6,.54);
  contact(0,.01,1.58,7.6,1.3,.61);
  contact(2.9,.012,1.06,2.8,3.6,.79);
  contact(0,1.725,.25,2.8,2.52,.8);
  contact(0,1.73,.2,1.98,1.94,.91);
}

function logs(scene) {
  const end = texture(128,(ctx,n) => {
    ctx.fillStyle = '#efb575';
    ctx.fillRect(0,0,n,n);
    ctx.strokeStyle = '#ac6034';
    ctx.lineWidth = 3;
    for (let r=8; r<64; r+=14) {
      ctx.beginPath();
      ctx.ellipse(62,65,r,r*.94,.5,0,PI*2);
      ctx.stroke();
    }
    ctx.fillStyle = '#74361e';
    ctx.fill(new Path2D('M32 0L53 42L40 0ZM110 128L78 92L102 128Z'));
  });
  const bark = texture(128,(ctx,n) => {
    ctx.fillStyle = '#894522';
    ctx.fillRect(0,0,n,n);
    for (let i=0; i<48; i++) {
      ctx.fillStyle = i%2 ? '#542c1e77' : '#d7864166';
      ctx.fillRect((i*57)%128,(i*31)%150-30,1+i%4,50+i%13);
    }
  });
  const materials = [new T.MeshLambertMaterial({map:bark}),new T.MeshLambertMaterial({map:end})];
  const geo = new T.CylinderGeometry(.215,.223,1.67,12);
  geo.groups[2].materialIndex = 1;
  function log(x,y,z,angle) {
    const obj = mesh(scene,geo,materials,x,y,z);
    obj.rotation.order = 'YXZ';
    obj.rotation.set(PI/2,angle,0);
    return obj;
  }

  for (const [x,y,z] of [[2.65,.23,1.44],[3.08,.23,1.5],[3.51,.23,1.4],[2.87,.61,1.48],[3.30,.61,1.45]])
    log(x,y,z,-.39);
  const stick = log(3.08,.99,1.47,-.39);
  const start = stick.position.clone(), target = new T.Vector3(.03,.55,.52);
  return {
    move(empty, t) {
      if (empty) t = 0;
      stick.position.lerpVectors(start,target,t);
      stick.position.z += 2.1*sin(PI*t);
      stick.position.y += .37*sin(PI*t);
      stick.rotation.y = -.39+.31*t;
    }
  };
}

// Mỗi ngọn lửa uốn cong, thon dần và chuyển màu từ gốc đến ngọn.
function firelight(scene) {
  const flames = new T.Group();
  scene.add(flames);
  const material = new T.MeshBasicMaterial({vertexColors:true});
  const points = [[0,0],[.8,.04],[1,.21],[.83,.43],[.51,.6],[.36,.74],[.19,.89],[.005,1]];
  const shape = new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),10);
  const p = shape.attributes.position, colors = [];
  for (let i=0; i<p.count; i++) {
    const y = p.getY(i);
    p.setX(i,p.getX(i)+.48*sin(y*6)+y*y*.61);
    const c = new T.Color().setRGB(1, .058+.9*(1-y)**1.45, .01+.48*(1-y)**3);
    colors.push(c.r,c.g,c.b);
  }
  shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  for (let i=0; i<16; i++) {
    const x = (i%8-3.5)*.32;
    mesh(flames,shape,material,x,.315,i<8 ? .54 : 1.19);
  }
  const coal = new T.MeshBasicMaterial({color:0xb94015});
  mesh(flames,block(2.51,.073,1.3),coal,0,.31,.76);
  function lamp(x,y,z) {
    const light = new T.PointLight(0xff5b17,0,3.7,2);
    light.position.set(x,y,z);
    scene.add(light);
    return light;
  }
  const rear = lamp(0,1.92,-.5);
  const base = lamp(0,1.05,1.4), left = lamp(-1.36,2.02,.85), right = lamp(1.36,2.02,.85);
  return (heat,time) => {
    flames.visible = heat > .015;
    rear.intensity = heat*5;
    base.intensity = heat*8;
    left.intensity = right.intensity = heat*4;
    for (let i=0; i<16; i++) {
      const flame = flames.children[i], a = time*.008+i*13.7;
      const h = Math.min(1.16,(.14+heat*1.06)*(.85+.19*sin(a)+.21*cos(i*7.5)));
      const width = (.077+heat*.101)*(.96+.15*cos(a));
      flame.scale.set(width,h,width);
      flame.rotation.z = .1*sin(a);
      flame.rotation.y = i*2+sin(a*.54);
    }
  };
}

// Dùng lại đúng một ngữ cảnh. Giữa hai lượt chỉ giữ bộ đệm 1 × 1.
let renderer;
function getRenderer() {
  if (renderer && !renderer.getContext().isContextLost()) return renderer;
  renderer?.dispose();
  const canvas = document.createElement('canvas');
  canvas.id = 'kilnCanvas';
  canvas.setAttribute('aria-hidden','true');
  const context = canvas.getContext('webgl2',{
    antialias:devicePixelRatio < 1.5, alpha:false, preserveDrawingBuffer:true
  });
  if (!context) throw new Error('Thiếu WebGL2');
  renderer = new T.WebGLRenderer({canvas,context});
  return renderer;
}

export function mount(stage, data, addWood, lost) {
  const renderer = getRenderer(), canvas = renderer.domElement;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-4,4,3,-3,.1,60);
  const target = new T.Vector3(.39,2.84,.24);
  const sun = new T.DirectionalLight(0xfff1de,2.05);
  sun.position.set(-4,7,5);
  scene.add(sun,new T.HemisphereLight(0xfff9f4,0xf6b48b,1.72));
  workshop(scene);
  masonry(scene);
  const pot = vessel(data);
  pot.position.set(0,1.73,.47);
  scene.add(pot);
  const wood = logs(scene);
  const lever = mesh(scene,new T.CylinderGeometry(.123,.105,.19,24).rotateX(PI/2),
    new T.MeshPhongMaterial({color:0xe59b4b}),1.61,.785,1.92);
  const fire = firelight(scene);
  let side = 1, width, height, bounds, lastHeat;
  let previousTime = 0, slowFrames = 0, pixels = 650000;
  function resize(w,h) {
    width = w;
    height = h;
    const ratio = Math.min(2, devicePixelRatio, Math.sqrt(pixels/(w*h)));
    renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
    const span = Math.max(7.1,7.34*h/w)/2;
    camera.top = span;
    camera.bottom = -span;
    camera.right = span*w/h;
    camera.left = -camera.right;
    camera.position.copy(target).add(new T.Vector3(side*3.35,3,17));
    camera.lookAt(target);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    lastHeat = null;
    // Khi nhiệt đã ổn định chỉ lửa chuyển động. Giữ phần còn lại của
    // bộ đệm màu, cập nhật cả độ sâu và màu trong vùng buồng đốt.
    const fireBox = new T.Vector3(0,.87,.95).project(camera);
    const r = canvas.height/(2*span);
    renderer.setScissor(canvas.width*(1+fireBox.x)/2-1.73*r, canvas.height*(1+fireBox.y)/2-.89*r,
      3.46*r,1.78*r);
    const center = new T.Vector3(3.11,.54,1.56).project(camera);
    const size = h/(2*span);
    bounds = {x:w*(1+center.x)/2, y:h*(1-center.y)/2, dx:Math.max(24,size*.9), dy:Math.max(24,size*.71)};
  }
  function hit(e) {
    if (!bounds || data.kiln.phase !== 'empty') return false;
    return Math.abs(e.offsetX-bounds.x) <= bounds.dx && Math.abs(e.offsetY-bounds.y) <= bounds.dy;
  }
  canvas.onpointermove = e => { canvas.style.cursor = hit(e) ? 'pointer' : ''; };
  canvas.onclick = e => { if (hit(e)) addWood(); };
  canvas.addEventListener('webglcontextlost', lost);
  stage.prepend(canvas);
  return {
    turn() { side = side ? 0 : 1; width = null; },
    draw({phase,air}, heat, time, slide) {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      // Hạ độ phân giải cảnh khi máy vẽ chậm kéo dài. Không đổi kích
      // thước vùng chạm, chữ, texture nét vẽ hay thời gian của mô phỏng.
      if (pixels > 280000 && heat && previousTime && time-previousTime > 50) {
        if (++slowFrames === 3) {
          pixels = 280000;
          width = null;
        }
      }
      previousTime = heat ? time : 0;
      if (width !== w || height !== h) resize(w,h);
      lever.position.x = 1.87+.263*(air-1);
      wood.move(phase === 'empty',slide);
      if (heat === lastHeat && slide === 1 && !time && heat > 0) return;
      fire(heat,time);
      renderer.setScissorTest(heat === lastHeat && slide === 1 && heat > 0);
      renderer.render(scene,camera);
      lastHeat = slide === 1 ? heat : null;
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost',lost);
      canvas.onclick = canvas.onpointermove = null;
      canvas.remove();
      const resources = new Set();
      scene.traverse(obj => {
        if (!obj.isMesh) return;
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
    }
  };
}
