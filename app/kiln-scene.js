import * as T from './vendor/three/three.module.min.js';
import { vessel } from './vessel.js';

import { mesh, block, texture, getRenderer, daylight, shadows, motionBudget, release } from './scene.js';

const { PI, cos, sin } = Math;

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
  const brick = () => new T.Color(0xd78259).multiplyScalar(.72+rand()*.42);
  const iron = 0x403b38, stone = 0xcfaa86;
  add(block(5.04,.21,3.65,.05),stone,0,.105,0);
  add(block(4.99,.21,3.62,.04),0xdec09f,0,1.615,0);
  // Lòng bếp thấp hơn vỉ. Hai đà ngang đỡ các song chạy vào trong.
  add(block(2.7,.065,3.34),0x38241e,0,.243,0);
  for (const z of [-.68,1.46]) {
    add(block(2.7,.105,.13,.015),iron,0,.332,z);
    for (const x of [-1.16,1.16]) add(block(.17,.13,.18),iron,x,.29,z);
  }
  for (let i=-5; i<=5; i++)
    add(block(.119,.096,2.61,.016),0x605652,.246*i,.432,.32,true);
  for (const sign of [-1,1]) {
    for (let row=0; row<3; row++) {
      for (let k=0; k<3; k++) {
        const z = 1.12*(1-k);
        add(block(1.04,.418,1.115),brick(),sign*1.88,.427+row*.433,z,true);
        add(block(.49,.438,1.115),brick(),sign*2.155,1.947+row*.454,z,true);
      }
    }
  }
  // Vách sau nằm sâu hơn miệng lò.
  add(block(4.72,2.82,.22),0x603428,0,1.67,-1.54,true);
  // Mặt gang khoét hai rãnh. Đáy tối nằm sau mép nổi, các nan ở
  // giữa. Khe trên lộ dần khi kéo núm dọc rãnh dưới.
  const cx = 1.88;
  add(block(.96,.89,.064,.024),0x211b19,cx,.89,1.71);
  for (const sign of [-1,1]) {
    add(block(.104,.89,.15,.017),iron,cx+sign*.428,.89,1.817);
    for (const y of [.54,1.24])
      add(new T.CylinderGeometry(.035,.04,.034,8).rotateX(PI/2),0xc7a574,cx+sign*.428,y,1.9);
  }
  for (const [y,h] of [[.51,.13],[.846,.197],[1.27,.13]])
    add(block(.76,h,.15,.014),iron,cx,y,1.817);
  for (let i=-2; i<=2; i++) add(block(.039,.27,.07,.009),0x82776b,cx+i*.13,1.075,1.79);
  for (const i of [-1,0,1]) add(block(.035,.074,.018,.008),0xffda95,cx+.25*i,.868,1.896);

  const hearthCount = index.length;
  add(new T.CylinderGeometry(2.36,2.36,.22,56,1,false,-PI/2,PI).rotateX(-PI/2),
    0x603428,0,3.08,-1.54,true);
  // Mạch so le lùi vào dưới vòm. Chôn đầu hàng vào thành, tránh ló
  // góc vuông ra ngoài đường cong của viên cuốn.
  for (let row=0; row<8; row++) {
    const y = 1.947+row*.454;
    const edge = Math.sqrt(2.27**2-Math.max(0,y+.22-3.08)**2);
    for (let i=-3; i<=2; i++) {
      const x = (i+.5*(row%2))*.96;
      const left = Math.max(-edge,x-.47), right = Math.min(edge,x+.47);
      if (right-left>.06)
        add(block(right-left,.436,.16,.026),new T.Color(0xa85b42).multiplyScalar(.74+rand()*.36),
            (left+right)/2,y,-1.36,true);
    }
  }
  const count = 17, step = PI/count;
  for (let j=0; j<count; j++) {
    const a = (j+.5)*step-PI/2;
    for (let k=0; k<3; k++) {
      const wedge = block(step*2.155-.016,.49,1.115,.021,2.155);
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
  return partial => g.setDrawRange(0,partial ? hearthCount : index.length);
}

function vent(scene) {
  const shutter = mesh(scene,block(.64,.24,.043,.009),
    new T.MeshPhongMaterial({color:0x67584d}),0,1.075,1.86);
  const brass = new T.MeshPhongMaterial({color:0xe6a454,specular:0x8a6235,shininess:24});
  const profile = [[0,0],[.06,0],[.06,.15],[.119,.16],[.14,.19],[.14,.266],
    [.112,.295],[.092,.295],[.086,.281],[.076,.294],[0,.294]];
  const knob = mesh(scene,new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),24)
    .rotateX(PI/2),brass,0,.661,1.744);
  return air => {
    knob.position.x = 1.88+.25*(air-1);
    const opening = .64-.25*air;
    shutter.scale.x = opening/.64;
    shutter.position.x = 2.25-opening/2;
  };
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
  const contact = shadows(scene);
  contact(.35,.006,-.12,9,6.6,.54);
  contact(0,.01,1.58,7.6,1.3,.61);
  contact(3.1,.012,1.06,2.8,3.6,.79);
  contact(0,1.725,.25,2.8,2.52,.8);
  contact(0,1.73,.2,1.98,1.94,.91);
}

function logs(scene) {
  const end = texture(128,(ctx,n) => {
    ctx.fillStyle = '#efb575';
    ctx.fillRect(0,0,n,n);
    ctx.strokeStyle = '#693819';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(64,64,64,0,PI*2);
    ctx.stroke();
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
  const geo = new T.CylinderGeometry(.215,.223,1.67,14);
  // Cạnh vỏ sẫm ở mép cắt, tâm gỗ sáng hơn. Xoay vân riêng từng thanh.
  const p = geo.attributes.position;
  for (let i=0; i<p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const k = 1+.038*sin(5*Math.atan2(x,z));
    p.setXYZ(i,x*k,p.getY(i),z*k);
  }
  geo.groups[2].materialIndex = 1;
  const stack = new T.Group();
  scene.add(stack);
  function log(x,y,z,angle) {
    const obj = mesh(stack,geo,materials,x,y,z);
    obj.rotation.set(PI/2,angle,0,'YXZ');
    return obj;
  }

  for (const [x,y,z] of [[2.65,.23,1.44],[3.08,.23,1.5],[3.51,.23,1.4],[2.87,.61,1.48],[3.30,.61,1.45]])
    log(x+.086,y,z,-.31).rotateY(stack.children.length*2.4);
  const stick = log(3.166,.99,1.47,-.31);
  const start = stick.position.clone(), target = new T.Vector3(.03,.698,.71);
  return {
    stack,
    move(empty, t) {
      if (empty) t = 0;
      stick.position.lerpVectors(start,target,t);
      stick.position.z += 2.1*sin(PI*t);
      stick.position.y += .37*sin(PI*t);
      stick.rotation.y = -.31+.23*t;
    }
  };
}

// Hai lớp lửa cùng một lưới xoay. Giữ chân ngọn trên vỉ và chặn
// đỉnh dưới đáy kệ (y = 1,51), kể cả khi mở hết cửa gió.
function firelight(scene) {
  const profile = [[0,0],[.81,.04],[1,.2],[.75,.41],[.48,.58],[.34,.75],[.16,.89],[0,1]];
  const shape = new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),10);
  const p = shape.attributes.position, colors = [];
  for (let i=0; i<p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    p.setX(i,x+.36*sin(y*6)+y*y*.75);
    const core = (1-y)*(.8+.2*z);
    colors.push(1,.048+.94*core**1.6,.003+.48*core**4);
  }
  shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const flames = new T.InstancedMesh(shape,new T.MeshBasicMaterial({vertexColors:true}),16);
  flames.frustumCulled = false;
  scene.add(flames);
  const tongue = new T.Object3D();
  const lamps = [-1,1].map(sign => {
    const light = new T.PointLight(0xff651c,0,1.52,1.4);
    light.position.set(sign*.75,.92,1.42);
    scene.add(light);
    return light;
  });
  // Lớp than giữa các song, không che đầu thanh củi.
  const ember = new T.MeshBasicMaterial();
  const coals = mesh(scene,block(2.51,.067,1.14),ember,0,.414,.78);
  return (heat,time) => {
    coals.visible = heat > 0;
    ember.color.setRGB(.12+.85*heat,.016+.073*heat,.004);
    for (const lamp of lamps) lamp.intensity = heat*3.25;
    flames.visible = heat > .015;
    if (!flames.visible) return;
    for (let i=0; i<flames.count; i++) {
      const a = time*.008+i*13.7, front = i>=8;
      const x = (i%8-3.5)*.305;
      const height = Math.min(.808,(.09+heat*.96)*(.82+.17*sin(a)+.25*cos(i*7.5)));
      const width = (.091+heat*.122)*(1+.14*cos(a));
      tongue.position.set(x+.045*sin(4*i),.48,front ? 1.27 : .81);
      tongue.scale.set(width,front ? height*.73 : height,width*.86);
      tongue.rotation.set(0,i*2+sin(a*.54),.085*sin(a));
      tongue.updateMatrix();
      flames.setMatrixAt(i,tongue.matrix);
    }
    flames.instanceMatrix.needsUpdate = true;
  };
}

export function mount(stage, data, addWood, lost) {
  const renderer = getRenderer('kilnCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-4,4,3,-3,.1,60);
  const target = new T.Vector3(.39,2.84,.24);
  daylight(scene);
  workshop(scene);
  const drawBricks = masonry(scene);
  const pot = vessel(data);
  pot.position.set(0,1.73,.47);
  scene.add(pot);
  const wood = logs(scene);
  const setAir = vent(scene);
  const ray = new T.Raycaster(), pointer = new T.Vector2();
  const fire = firelight(scene);
  let side = 1, width, height, bounds, lastHeat;
  const budget = motionBudget(650000,650000,280000);
  let pixels;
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
    renderer.setScissor(canvas.width*(1+fireBox.x)/2-1.73*r, canvas.height*(1+fireBox.y)/2-.68*r,
      3.46*r,1.32*r);
    const center = new T.Vector3(3.166,.54,1.56).project(camera);
    const size = h/(2*span);
    bounds = {x:w*(1+center.x)/2, y:h*(1-center.y)/2, dx:Math.max(24,size*.9), dy:Math.max(24,size*.71)};
  }
  function hit(e) {
    if (!bounds || data.kiln.phase !== 'empty') return false;
    pointer.set(2*e.offsetX/width-1,1-2*e.offsetY/height);
    ray.setFromCamera(pointer,camera);
    if (ray.intersectObject(wood.stack).length) return true;
    // Giữ khoảng chạm giữa các thanh và vùng 48 px trên máy nhỏ.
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
      const limit = budget(heat && time);
      if (width !== w || height !== h || pixels !== limit) {
        pixels = limit;
        resize(w,h);
      }
      setAir(air);
      wood.move(phase === 'empty',slide);
      if (heat === lastHeat && slide === 1 && !time && heat > 0) return;
      fire(heat,time);
      // Khi chỉ lửa đổi dáng, bỏ hẳn tam giác của chậu và mái vòm.
      const partial = heat === lastHeat && slide === 1 && heat > 0;
      pot.visible = !partial;
      drawBricks(partial);
      renderer.setScissorTest(partial);
      renderer.render(scene,camera);
      lastHeat = slide === 1 ? heat : null;
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost',lost);
      canvas.onclick = canvas.onpointermove = null;
      canvas.remove();
      release(scene);
    }
  };
}
