import * as T from './vendor/three/three.module.min.js';
import { block, mesh, texture, daylight, shadows, motionBudget, getRenderer, release } from './scene.js';
import { windowFrame, stem, point, matte, leaf } from './studio.js';
import { roomLight, sillRoom } from './sill-room.js';
import { wheelVessel } from './vessel.js';

const { PI, sin, cos, exp } = Math;
const glaze = color => new T.MeshPhongMaterial({color,shininess:36,specular:0x887962});
const group = parent => {
  const obj = new T.Group();
  parent.add(obj);
  return obj;
};
function lathe(parent, material, path) {
  const profile = path.map(([r,y]) => new T.Vector2(r,y));
  return mesh(parent,new T.LatheGeometry(profile,64),material,0,0,0);
}
function ring(parent, material, r, y, size) {
  mesh(parent,new T.TorusGeometry(r,size,8,64).rotateX(PI/2),material,0,y,0);
}

export function room(scene) {
  daylight(scene);
  const rim = new T.DirectionalLight(0xffdda2,1.25);
  rim.position.set(-3,3,-4);
  scene.add(rim);
  const studio = group(scene);
  windowFrame(studio);
  studio.position.x = -2;
  const wood = matte(0xa95d35), cream = matte(0xffe4af);
  const plaster = texture(512,(ctx,n) => {
    ctx.fillStyle = '#edb185';
    ctx.fillRect(0,0,n,n);
    ctx.transform(1,0,.66,1,-150,0);
    ctx.filter = 'blur(2px)';
    ctx.fillStyle = '#ffda9c';
    for (let i=0;i<4;i++) for (let j=0;j<3;j++) ctx.fillRect(i*104,j*158,91,142);
  });
  mesh(scene,new T.PlaneGeometry(7,5),new T.MeshLambertMaterial({map:plaster}),4.49,2,-2.35);
  // Nhánh dây rủ cạnh cửa sổ, để hở khoảng sáng ngay sau đất và ca.
  const vine = [];
  for (let i=0; i<=10; i++) {
    const tip = point(-1.86+.23*sin(i*.81),3.78-.29*i,-1.88);
    vine.push(tip);
    leaf(scene,tip,point(i%2 ? -.34 : .49,-.39,.18),.11,.172,i%2 ? 0x598446 : 0x91ae45);
  }
  stem(scene,vine,.018,matte(0x5f7840));
  mesh(scene,block(.14,10,.42),cream,1.01,4,-2.43);
  mesh(scene,block(5,.12,.68),wood,3.74,1.36,-1.96);
  const sample = group(scene);
  sample.position.set(1.78,1.42,-1.99);
  sample.scale.setScalar(.88);
  shadows(scene)(1.79,1.43,-1.99,1.04,.59,.7);
  lathe(sample,glaze(0x488681),[[0,0],[.26,0],[.36,.14],[.39,.32],[.36,.49],
    [.22,.64],[.19,.74],[.2,.82],[.16,.82],[.16,.74],[0,.65]]);
  ring(sample,cream,.39,.32,.018);
  ring(sample,cream,.2,.82,.016);
  // Que gọt và dao nặn trên mặt gỗ, bên ngoài vùng thao tác.
  const tools = group(scene);
  tools.position.set(-2.32,.07,-.11);
  tools.rotation.y = .22;
  mesh(tools,block(.14,.12,1.4,.05),wood,0,0,.24);
  mesh(tools,block(.14,.124,.16),glaze(0x806252),0,0,-.39);
  stem(tools,[point(0,0,-.46),point(-.13,0,-.7),point(0,0,-.82),
    point(.13,0,-.7),point(0,0,-.46)],.019,matte(0x423f40));
  mesh(tools,block(.12,.1,1.57,.045),matte(0xcd8347),-.28,0,.11).rotation.y = -.08;
  shadows(tools)(-.13,-.064,0,.77,2.83,.76);
}

function grain(color) {
  const map = texture(512,(ctx,n) => {
    ctx.fillStyle = color;
    ctx.fillRect(0,0,n,n);
    for (let i=0; i<1000; i++) {
      const x = i*107%n, y = i*39%n;
      ctx.strokeStyle = i%2 ? '#572c2125' : '#ffeca733';
      ctx.lineWidth = .6+(i%5)*.45;
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.quadraticCurveTo(x+65,y+6*sin(i),x+35+i%146,y);
      ctx.stroke();
    }
  });
  return new T.MeshLambertMaterial({map});
}

const clamp = n => Math.max(0,Math.min(1,n));
const tiltMax = .74, lip = point(-.81,.76,0);
const raised = point(.88,2.39,.52);
const landing = raised.clone().add(lip.clone().applyAxisAngle(point(0,0,1),tiltMax));
landing.y = 1.29;

function pitcher(parent) {
  const cup = group(parent), teal = glaze(0x20766d), ivory = glaze(0xffe6bb);
  // Cùng một mỏ rót cho hai mặt thành, chỉ men và mép nước.
  const spout = (x,z) => x<0 ? exp(-24*z*z) : 0;
  const profile = [[0,-.76],[.42,-.76],[.46,-.72],[.52,-.53],[.52,.41],
    [.53,.64],[.55,.71],[.55,.75],[.535,.77],[.48,.77],[.46,.74],
    [.46,.65],[.46,.41],[.46,-.53],[.38,-.66],[0,-.66]];
  const wall = new T.MeshPhongMaterial({vertexColors:true,shininess:42,specular:0x66645a});
  const body = lathe(cup,wall,profile);
  const p = body.geometry.attributes.position, tint = [];
  for (let i=0;i<p.count;i++) {
    const j = i%profile.length, y = p.getY(i);
    p.setX(i,p.getX(i)-.28*spout(p.getX(i),p.getZ(i))*clamp((y-.41)/.32));
    tint.push(...new T.Color(j>=7 && j<=9 ? 0xffecc9 : j>9 ? 0x114743 : 0x20766d).toArray());
  }
  body.geometry.setAttribute('color',new T.Float32BufferAttribute(tint,3));
  body.geometry.computeVertexNormals();
  stem(cup,[point(.48,.5,0),point(.86,.51,0),point(.96,.22,0),
    point(.84,-.16,0),point(.48,-.41,0)],.083,teal);
  ring(cup,ivory,.52,.07,.021);
  ring(cup,ivory,.52,-.014,.011);
  ring(cup,teal,.428,-.736,.024);

  const water = glaze(0x70c8d1);
  water.emissive.setHex(0x153b46);
  const surface = mesh(cup,new T.CylinderGeometry(.465,.41,1,64),water,0,0,0);
  const vertices = surface.geometry.attributes.position, rest = vertices.array.slice();
  const glint = new T.MeshBasicMaterial({color:0xe3ffff});
  const arc = new T.TorusGeometry(.34,.014,6,28,1.67).rotateX(-PI/2);
  const shine = mesh(cup,arc,glint,0,0,0);
  const stream = group(parent);
  // Nước uốn qua chỉ men trước khi rơi thẳng xuống hõm đất.
  const crest = mesh(cup,new T.SphereGeometry(1,16,10),water,-.77,.78,0);
  crest.rotation.z = -tiltMax;
  mesh(stream,new T.CylinderGeometry(.079,.052,1,16),water,0,-.5,0);
  mesh(stream,new T.CylinderGeometry(.012,.008,1,8),glint,-.036,-.5,.054);
  const pool = group(parent);
  pool.position.copy(landing);
  mesh(pool,new T.SphereGeometry(1,40,16),water,0,0,0).scale.set(.56,.082,.42);
  mesh(pool,arc,glint,0,.062,0).scale.set(1.14,1,.84);
  const shadow = group(parent);
  shadow.position.set(.81,0,-1.23);
  shadows(shadow)(0,.006,0,1.84,1.45,.9);
  function pour(tilt,flow,wet,poured) {
    const angle = tiltMax*tilt, slope = Math.tan(angle);
    cup.rotation.z = angle;
    cup.position.set(.68,.76,-1.22).lerp(raised,tilt**2);
    cup.position.y = .76+(raised.y-.76)*Math.min(1,tilt*1.32);
    shadow.visible = tilt<.1;
    // Mặt nước nằm ngang trong hệ của bàn và hạ dần tới mép trong khi nghiêng ca.
    const level = (poured ? .18 : .62)*(1-tilt)+tilt*(.77-.74*slope);
    for (let i=0;i<vertices.count;i++) {
      const x = rest[3*i], z = rest[3*i+2], top = rest[3*i+1]>0;
      const extra = .28*spout(x,z);
      const u = top ? x-extra*clamp((level-x*slope-.41)/(.32-extra*slope)) : x;
      vertices.setXYZ(i,u,top ? level-u*slope : -.62,z);
    }
    vertices.needsUpdate = true;
    surface.geometry.computeVertexNormals();
    shine.position.y = level+.006;
    shine.rotation.z = -angle;
    crest.visible = stream.visible = flow>0;
    crest.scale.set(.13,.056*flow,.081*flow);
    stream.position.copy(lip).applyQuaternion(cup.quaternion).add(cup.position);
    stream.scale.set(flow,stream.position.y-landing.y+.07,flow);
    pool.visible = wet>0;
    pool.scale.set(wet,1,wet);
    pool.position.y = landing.y-.1*(1-wet);
  }
  return {cup,pour};
}

// Vòng đỉnh, thân, gót bo và đáy kín dùng chung đỉnh ở đường nối.
function clayMesh() {
  const sides = 80, rows = 32;
  const coords = [0,1,0], uv = [.5,.5], indices = [];
  for (let j=1;j<=rows;j++) {
    const a = Math.min(j,rows-2)*PI/(2*(rows-2));
    const radius = j===rows ? .91 : j===rows-1 ? .975 : sin(a);
    const height = j===rows ? 0 : j===rows-1 ? .035 : .12+.88*cos(a);
    const start = coords.length/3;
    for (let i=0;i<sides;i++) {
      const x = radius*sin(i*2*PI/sides), z = radius*cos(i*2*PI/sides);
      coords.push(x,height,z);
      uv.push(.5+x*a*.31,.5+z*a*.31);
      const u = start+i, v = start+(i+1)%sides;
      if (j===1) indices.push(0,u,v);
      else indices.push(u-sides,u,v,v,v-sides,u-sides);
    }
  }
  const bottom = coords.length/3;
  coords.push(0,0,0);
  uv.push(.5,.5);
  for (let i=0;i<sides;i++)
    indices.push(bottom,bottom-sides+(i+1)%sides,bottom-sides+i);
  const g = new T.BufferGeometry();
  g.setIndex(indices);
  g.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(coords.length),3));
  return g;
}

function dough(parent) {
  const g = clayMesh(), {position,color} = g.attributes, rest = position.array.slice();
  const specks = texture(512,(ctx,n) => {
    ctx.fillStyle = '#fff9f3';
    ctx.fillRect(0,0,n,n);
    let seed = 367;
    const rand = () => (seed = seed*16807%2147483647)/2147483647;
    for (let i=0;i<19000;i++) {
      ctx.fillStyle = i%3 ? '#ffefd526' : '#7b3c2033';
      ctx.fillRect(rand()*n,rand()*n,1.4,1.3);
    }
  });
  const mat = new T.MeshPhongMaterial({map:specks,vertexColors:true});
  const lump = mesh(parent,g,mat,0,0,.46);
  const gravel = new T.DodecahedronGeometry(.215);
  const anchors = [[-.59,.43],[.064,.84],[.51,.17]].map(([x,z])=>
    point(x,.12+.88*Math.sqrt(1-x*x-z*z),z));
  const stones = anchors.map((a,i)=>{
    const rock = mesh(parent,gravel,matte([0x465462,0x565351,0x445764][i]),0,0,0);
    rock.scale.set(1,.82,.91);
    rock.rotation.set(.3+i,.53*i,.42*i);
    return rock;
  });
  const front = point(0,0,0), right = point(0,0,0), up = point(0,0,0);
  const v = point(0,0,0);
  let previous;
  function press(data,force,at,camera,unit) {
    const {kneads,step} = data, clean = kneads===3;
    const dry = step==='water', rough = 1-kneads/3;
    stones.forEach((obj,i)=>obj.visible = step==='clean' && data.stones.includes(i));
    mat.color.setHex(dry ? 0xd88a59 : 0xba6041);
    mat.specular.setHex(dry ? 0x160f09 : 0x63483b);
    mat.shininess = dry ? 8 : 29;
    if (!force && previous===kneads) return;
    previous = force ? null : kneads;
    // Đo theo cả hai trục của camera để nếp gấp bám ngón tay ở cả hai góc.
    camera.matrixWorld.extractBasis(right,up,front);
    const px = at ? (at.x-200)*unit/400 : 0, py = at ? (200-at.y)*unit/400 : -.16;
    function deform(x,y,z,index) {
      const fold = sin(7*x+3*z+2*y)*cos(7*z-4*y)+.46*sin(13*x-6*y+9*z);
      const crack = Math.abs(sin(5*x-3*y+2*z));
      const edge = 1+rough*(.084*fold-.085*exp(-crack*11))+.012*sin(6*z+5*x);
      let shade = .52+.48*clamp(y*4);
      let inset = 0;
      // Lõm theo pháp tuyến gần đúng, kể cả hạt nằm trên sườn dốc phía trước.
      if (clean) for (const a of anchors) {
        const d = (x-a.x)**2+(y-a.y)**2+(z-a.z)**2;
        const pit = exp(-77*d);
        inset += .088*pit-.013*exp(-25*d);
        shade -= .42*pit;
      }
      const r = edge-inset;
      v.set(1.5*x*r,1.44*y*r,1.23*z*r);
      if (rough && y>.56) {
        const d = (v.x-landing.x)**2+(v.z+.46-landing.z)**2;
        const basin = clamp((.53-d)*5)*clamp(1.5*rough);
        v.y += (1.23+.5*d-v.y)*basin;
      }
      if (force) {
        const dx = v.dot(right)+.46*right.z-px;
        const dy = v.dot(up)-up.y+.46*up.z-py;
        const pressure = force*clamp((x*front.x+y*front.y+z*front.z)*2);
        const dent = pressure*exp(-4*dx*dx-7*dy*dy);
        const ridge = pressure*exp(-3*dx*dx-49*(dy+.39+.24*dx*dx)**2);
        v.multiplyScalar(1+.074*force-.21*dent+.085*ridge);
        v.y *= 1-.2*force-.09*dent;
        shade -= .33*dent;
      }
      if (index!=null) color.setXYZ(index,shade,shade,shade);
      return v;
    }
    for (let i=0;i<position.count;i++) {
      deform(rest[3*i],rest[3*i+1],rest[3*i+2],i);
      position.setXYZ(i,v.x,v.y,v.z);
    }
    if (clean) anchors.forEach((a,i)=>{
      stones[i].position.copy(deform(a.x,a.y,a.z)).add(lump.position).addScaledVector(a,.145);
    });
    position.needsUpdate = color.needsUpdate = true;
    g.computeVertexNormals();
    g.computeBoundingSphere();
  }
  return {lump,press,stones};
}

function bench(scene) {
  const contact = shadows(scene);
  contact(.24,.005,.34,4.48,3.42,.86);
  contact(.04,.008,.48,3.66,3.04,.92);
  return {...dough(scene),...pitcher(scene)};
}

// Cùng mặt kê và khung chính diện với bàn vẽ 400 × 400.
export const wheelTop = .524;
export function frameWheel(camera,close=1,turned=false,margin=0) {
  const center = wheelTop+120*.00745;
  const wide = 1-close, y = center-.075*wide;
  camera.position.set(turned ? 5.6*wide : 0,y+1.23+(turned ? 3.37 : .22)*wide,10);
  camera.lookAt(0,y,0);
  const span = 400*.00745;
  return span+(Math.max(turned ? 3.59 : 3.25,margin)-span)*wide;
}

export function turntable(scene) {
  const brass = glaze(0xbc8347), iron = matte(0x30463f);
  const contact = shadows(scene);
  contact(.24,.006,-.1,4.18,3.04,.85);
  contact(0,.008,0,2.14,2.14,.95);
  // Bệ đứng yên. Trục mang đĩa, các mốc ở vành và cả chậu cùng quay.
  lathe(scene,iron,[[0,0],[.78,0],[.82,.025],[.82,.057],[.78,.077],
    [.45,.08],[.34,.09],[.33,.105],[0,.105]]);
  ring(scene,brass,.81,.061,.011);
  const disk = group(scene);
  lathe(disk,brass,[[0,.105],[.31,.105],[.31,.132],[.25,.15],[.25,.326],
    [.38,.34],[.42,.38],[0,.38]]);
  lathe(disk,grain('#874329'),[[0,.38],[1.4,.38],[1.447,.4],[1.46,.426],
    [1.46,.488],[1.425,wheelTop]]);
  ring(disk,brass,1.457,.428,.012);
  const marks = new T.InstancedMesh(block(.096,.034,.012,.004),brass,12);
  const matrix = new T.Matrix4();
  for (let i=0;i<12;i++) {
    const a = i*PI/6;
    marks.setMatrixAt(i,matrix.makeRotationY(a).setPosition(1.46*sin(a),.467,1.46*cos(a)));
  }
  disk.add(marks);
  // Rãnh tiện lõm trên mặt gỗ, không chồng hai mặt phẳng ở chân chậu.
  const path = [[1.425,wheelTop]];
  for (const r of [1.36,1.29,1.07,.85])
    path.push([r+.018,wheelTop],[r,wheelTop-.012],[r-.018,wheelTop]);
  path.push([0,wheelTop]);
  const top = lathe(disk,grain('#c48550'),path);
  const {position,uv} = top.geometry.attributes;
  const tint = [];
  for (let i=0;i<position.count;i++) {
    uv.setXY(i,.5+position.getX(i)/3,.5-position.getZ(i)/3);
    const shade = position.getY(i)<wheelTop-.006 ? .35 : 1;
    tint.push(shade,shade,shade);
  }
  top.material.vertexColors = true;
  top.geometry.setAttribute('color',new T.Float32BufferAttribute(tint,3));
  contact(.16,wheelTop+.002,-.07,2.48,2.24,.85);
  contact(0,wheelTop+.003,0,1.86,1.86,1);
  return {disk};
}

function clayWheel(scene,data) {
  const {disk} = turntable(scene);
  const {pot,form} = wheelVessel(data);
  disk.add(pot);
  pot.position.y = wheelTop;
  return {disk, pot, form};
}

export function mount(stage,pot,data,lost) {
  const span = 4.18;
  const pixelsFor = motionBudget(740000,130000,85000);
  const renderer = getRenderer('clayCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-2,2,2,-2,.1,60);
  roomLight(scene);
  sillRoom(scene,false);
  const clayRoom = group(scene), wheelRoom = group(scene);
  const ray = new T.Raycaster();
  let prep, wheel, w, h, budget, onWheel, side, zoom;
  function layout(shaping, turned, moving, close) {
    const pixels = pixelsFor(moving);
    if (w===stage.clientWidth && h===stage.clientHeight && budget===pixels &&
        onWheel===shaping && side===turned && zoom===close) return;
    w = stage.clientWidth;
    h = stage.clientHeight;
    if (!w || !h) return;
    zoom = close;
    budget = pixels;
    side = turned;
    onWheel = shaping;
    const ratio = Math.min(devicePixelRatio,2,Math.sqrt(pixels/(w*h)));
    const width = Math.round(w*ratio), height = Math.round(h*ratio);
    if (canvas.width!==width || canvas.height!==height) renderer.setSize(width,height,false);
    // Chừa góc trên phải cho nút đổi góc khi miệng loe sát mép màn nhỏ.
    const size = Math.min(w,h);
    const margin = h>1.3*w ? 0 : 2.5*size/Math.max(1,w-108);
    const unit = (shaping ? frameWheel(camera,close,turned,margin) : span)/size;
    camera.right = unit*w/2;
    camera.left = -camera.right;
    camera.top = unit*h/2;
    camera.bottom = -camera.top;
    if (!shaping) {
      camera.position.set(turned ? 3.9 : 0,turned ? 7.7 : 6.4,10);
      camera.lookAt(0,1,0);
    }
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }
  canvas.addEventListener('webglcontextlost',lost);
  pot.append(canvas);
  return {
    draw({shaping,turned,moving,amount,angle,dry,tilt,flow,wet,force,at}) {
      // Tiến nhẹ tới khung vẽ trong phần cuối của nhịp khô.
      const t = clamp((dry-.6)/.4);
      layout(shaping,turned,moving,t*t*(3-2*t));
      clayRoom.visible = !shaping;
      wheelRoom.visible = shaping;
      if (shaping) {
        wheel ??= clayWheel(wheelRoom,data);
        wheel.form(amount,dry);
        wheel.disk.rotation.y = angle;
      } else {
        prep ??= bench(clayRoom);
        prep.press(data,force,at,camera,span);
        prep.pour(tilt,flow,force ? 0 : wet,data.step!=='water');
      }
      renderer.render(scene,camera);
    },
    hit(event) {
      if (data.step==='clean') return true;
      const box = canvas.getBoundingClientRect();
      const x = (event.clientX-box.left)/box.width, y = (event.clientY-box.top)/box.height;
      ray.setFromCamera({x:2*x-1,y:1-2*y},camera);
      if (onWheel) return ray.intersectObject(wheel.pot,false).length>0;
      const cup = data.step==='water';
      const target = cup ? prep.cup : prep.lump;
      if (ray.intersectObject(target).length) return true;
      // Nới mép ca và đất khi ngón tay che vật nhỏ.
      const bounds = new T.Box3().setFromObject(target).expandByScalar(cup ? .22 : .1);
      return ray.ray.intersectsBox(bounds);
    },
    // Chiếu tâm từng viên sạn về cùng ô vuông 400 đơn vị như cử chỉ.
    stone(x,y) {
      const scale = Math.min(w,h);
      ray.setFromCamera({x:(x-200)*scale/(200*w),y:(200-y)*scale/(200*h)},camera);
      const hit = ray.intersectObjects(data.stones.map(id=>prep.stones[id]))[0];
      if (hit) return prep.stones.indexOf(hit.object);
      let nearest = null, distance = Math.max(25,scale*.078);
      for (const id of prep.stones.keys()) {
        const p = prep.stones[id].position.clone().project(camera);
        const d = Math.hypot(p.x*w/2-(x-200)*scale/400,p.y*h/2+(y-200)*scale/400);
        if (d<distance) { nearest = id; distance = d; }
      }
      return data.stones.includes(nearest) ? nearest : null;
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost',lost);
      canvas.remove();
      release(scene);
    }
  };
}
