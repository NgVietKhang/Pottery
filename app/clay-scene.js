import * as T from './vendor/three/three.module.min.js';
import { block, mesh, texture, daylight, shadows, motionBudget, getRenderer, release } from './scene.js';
import { windowFrame, stem, point, matte, leaf } from './studio.js';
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

function pitcher(parent) {
  const cup = group(parent), teal = glaze(0x158987), ivory = glaze(0xffe4aa);
  // Gốc nằm ở tâm ca để có thể nghiêng ca quanh thân.
  const body = lathe(cup,teal,[[0,-.67],[.41,-.67],[.46,-.62],[.54,.58],[.56,.64],
    [.55,.68],[.5,.68],[.48,.63],[.39,-.56],[0,-.56]]);
  body.geometry.rotateY(PI);
  const p = body.geometry.attributes.position;
  for (let i=0; i<p.count; i++) {
    const lip = Math.max(0,p.getX(i)*-2)**3 * exp(-36*p.getZ(i)**2)*Math.max(0,p.getY(i));
    p.setXYZ(i,p.getX(i)-.24*lip,p.getY(i)+.07*lip,p.getZ(i));
  }
  body.geometry.computeVertexNormals();
  stem(cup,[point(.48,.43,0),point(.83,.43,0),point(.92,.16,0),
    point(.78,-.16,0),point(.46,-.34,0)],.079,teal);
  ring(cup,ivory,.502,-.025,.025);
  ring(cup,ivory,.498,-.1,.012);
  ring(cup,teal,.415,-.65,.025);
  const water = glaze(0x64c2d0);
  water.emissive.setHex(0x12333a);
  const surface = mesh(cup,new T.CylinderGeometry(.5,.47,.05,48),water,0,.55,0);
  const reflection = new T.MeshBasicMaterial({color:0xd9ffff});
  const arc = new T.TorusGeometry(.37,.014,5,24,1.32).rotateX(-PI/2);
  mesh(surface,arc,reflection,0,.028,0).rotation.y = 2.9;
  const stream = group(parent);
  mesh(stream,new T.CylinderGeometry(.069,.048,1,16),water,0,-.5,0);
  mesh(stream,new T.CylinderGeometry(.012,.007,1,8),reflection,-.031,-.5,.047);
  const pool = group(parent);
  pool.position.set(-.2,1.37,.61);
  mesh(pool,new T.SphereGeometry(1,32,16),water,0,0,0).scale.set(.53,.071,.4);
  mesh(pool,arc,reflection,0,.055,0).scale.set(.95,1,.75);
  function pour(tilt, flow, wet, poured) {
    cup.rotation.z = 1.04*tilt;
    cup.position.set(.79+.04*tilt,.83+1.44*tilt,-1.04+1.65*tilt);
    surface.rotation.z = -.34*tilt;
    surface.position.y = .55-.26*tilt-(poured ? .29*(1-tilt) : 0);
    stream.visible = flow>0;
    stream.position.copy(point(-.77,.73,0).applyQuaternion(cup.quaternion)).add(cup.position);
    stream.scale.set(flow,Math.max(0,stream.position.y-1.40),flow);
    pool.visible = wet>0;
    pool.scale.set(wet,1,wet);
  }
  return {cup,pour};
}

// Khối đất có nếp gấp mờ dần sau mỗi lần ấn. Đáy luôn nằm trên thớt.
function dough(parent) {
  const g = new T.SphereGeometry(1,64,32,0,2*PI,0,PI*.56);
  const position = g.attributes.position, base = position.array.slice();
  const grain = texture(512,(ctx,n) => {
    ctx.fillStyle = '#fff9f3';
    ctx.fillRect(0,0,n,n);
    let seed = 367;
    const rand = () => (seed = seed*16807%2147483647)/2147483647;
    for (let i=0;i<19000;i++) {
      ctx.fillStyle = i%3 ? '#ffefd526' : '#7b3c2033';
      ctx.fillRect(rand()*n,rand()*n,1.4,1.3);
    }
  });
  const mat = new T.MeshPhongMaterial({map:grain,shininess:16,vertexColors:true});
  const shades = [];
  for (let i=0;i<position.count;i++) {
    const light = .55+.45*Math.min(1,.26+position.getY(i)*2);
    shades.push(light,light,light);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(shades,3));
  const lump = mesh(parent,g,mat,0,.164,.46);
  const dry = new T.Color(0xde8855), wet = new T.Color(0xbe603e);
  let previous;
  function press(kneads, force, at, soaked) {
    mat.color.copy(soaked ? wet : dry);
    mat.specular.setHex(soaked ? 0x774536 : 0x19100d);
    if (!force && previous===kneads) return;
    previous = force ? null : kneads;
    const rough = 1-kneads/3;
    for (let i=0; i<position.count; i++) {
      const x = base[i*3], y = base[i*3+1], z = base[i*3+2];
      const fold = sin(8*x+3*z+2*y)*cos(7*z-4*y)+.44*sin(13*x-6*y+9*z);
      const crack = Math.abs(sin(5*x-3*y+2*z));
      const edge = 1+rough*(.12*fold-.115*exp(-crack*12))+.014*sin(6*z+5*x);
      const dent = force*exp(-4*((x-at)**2+(.4-z)**2));
      const h = Math.max(-.185,y)+.185;
      const hollow = (x*1.46+.2)**2+(z*1.18-.15)**2;
      const basin = Math.min(1,Math.max(0,1.45-hollow/.42))*Math.min(1,1.5*rough);
      const height = h*1.09*edge*(1-basin)+(1.14+.49*hollow)*basin;
      position.setXYZ(i,1.46*x*(edge+.13*force)+.14*force*at,
        height-h*(.13*force+.24*dent),1.18*z*(edge+.11*force));
    }
    position.needsUpdate = true;
    g.computeVertexNormals();
  }
  return {lump, press};
}

function bench(scene) {
  const table = group(scene), contact = shadows(table);
  mesh(table,block(3.84,.16,2.94,.065),grain('#b97549'),0,.08,.45);
  contact(.07,.007,.53,5.6,4.35,.67);
  contact(.08,.166,.52,3.94,3.15,.86);
  contact(.12,.168,.52,3.54,2.81,.84);
  const {lump,press} = dough(table);
  const {cup,pour} = pitcher(table);
  const stones = [[-.93,1.15,1.02],[.1,.98,1.6],[.79,1.31,.57]].map(([x,y,z],i) => {
    const obj = group(table);
    obj.position.set(x,y,z);
    const rock = mesh(obj,new T.DodecahedronGeometry(.225,0),
      new T.MeshPhongMaterial({color:0x354354,flatShading:true,shininess:10,specular:0x6e706e}),0,0,0);
    rock.rotation.set(.3*i,.58*i,.61*i);
    rock.scale.y = .83;
    mesh(obj,new T.SphereGeometry(.248,24,12),matte(0x793725),0,-.085,-.06)
      .scale.set(1,.47,1);
    return obj;
  });
  return {table, stones, lump, press, cup, pour};
}

export function turntable(scene) {
  const base = group(scene), contact = shadows(base);
  const brass = glaze(0xbf7942), iron = matte(0x483834);
  contact(.06,.006,.09,4.5,3.95,.75);
  lathe(base,iron,[[0,0],[1.22,0],[1.28,.05],[1.28,.13],[1.13,.17],[.7,.22],[.7,.32],[0,.32]]);
  ring(base,brass,1.224,.155,.024);
  const disk = group(base);
  lathe(disk,grain('#99532e'),[[0,.25],[1.53,.25],[1.58,.29],[1.58,.48],[1.54,.52],[0,.52]]);
  mesh(disk,new T.CircleGeometry(1.54,80).rotateX(-PI/2),grain('#c7824d'),0,.522,0);
  ring(disk,brass,1.575,.31,.017);
  for (const r of [.88,1.06,1.29,1.36,1.51]) {
    ring(disk,matte(0x854729),r,.523,.008);
    ring(disk,matte(0xe6aa68),r+.015,.523,.006);
  }
  for (let i=0; i<12; i++) {
    const a = i*PI/6;
    mesh(disk,block(.13,.052,.015,.006),brass,1.58*sin(a),.4,1.58*cos(a)).rotation.y = a;
  }
  contact(.1,.534,.06,2.56,2.2,.88);
  contact(0,.535,0,1.96,1.8,.79);
  return {base,disk};
}

function clayWheel(scene,data) {
  const {base,disk} = turntable(scene);
  const {pot,form} = wheelVessel(data);
  disk.add(pot);
  pot.position.y = .524;
  return {base, disk, form};
}

export function mount(stage,pot,data,lost) {
  const pixelsFor = motionBudget(740000,130000,85000);
  const renderer = getRenderer('clayCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-2,2,2,-2,.1,60);
  room(scene);
  let prep, wheel, w, h, budget, onWheel, side;
  function layout(shaping, turned, moving) {
    const pixels = pixelsFor(moving);
    if (w===stage.clientWidth && h===stage.clientHeight && budget===pixels &&
        onWheel===shaping && side===turned) return;
    w = stage.clientWidth;
    h = stage.clientHeight;
    if (!w || !h) return;
    budget = pixels;
    side = turned;
    onWheel = shaping;
    const ratio = Math.min(devicePixelRatio,2,Math.sqrt(pixels/(w*h)));
    renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
    const unit = (shaping ? 3.64 : 4.18)/Math.min(w,h);
    camera.right = unit*w/2;
    camera.left = -camera.right;
    camera.top = unit*h/2;
    camera.bottom = -camera.top;
    const y = shaping ? 1.43 : 1;
    camera.position.set(turned ? -6 : 0,y+(turned ? 5 : shaping ? 2.6 : 5.4),10);
    camera.lookAt(0,y,0);
    camera.updateProjectionMatrix();
  }
  canvas.addEventListener('webglcontextlost',lost);
  pot.append(canvas);
  return {
    draw({shaping,turned,moving,amount,angle,dry,tilt,flow,wet,force,at}) {
      layout(shaping,turned,moving);
      if (prep) prep.table.visible = !shaping;
      if (wheel) wheel.base.visible = shaping;
      if (shaping) {
        wheel ??= clayWheel(scene,data);
        wheel.form(amount,dry);
        wheel.disk.rotation.y = angle;
      } else {
        prep ??= bench(scene);
        prep.press(data.kneads,force,at,data.step!=='water');
        prep.pour(tilt,flow,force ? 0 : wet,data.step!=='water');
        prep.stones.forEach((obj,i) => obj.visible = data.step==='clean' && data.stones.includes(i));
      }
      renderer.render(scene,camera);
    },
    hit(event) {
      if (onWheel || data.step==='clean') return true;
      const box = canvas.getBoundingClientRect();
      const x = (event.clientX-box.left)/box.width, y = (event.clientY-box.top)/box.height;
      const ray = new T.Raycaster();
      ray.setFromCamera({x:2*x-1,y:1-2*y},camera);
      if (data.step==='water') {
        const bounds = new T.Box3().setFromObject(prep.cup).expandByScalar(.22);
        return ray.ray.intersectsBox(bounds);
      }
      // Chừa khoảng bấm ở mép khối đất đang biến dạng, kể cả khi chạm liên tiếp.
      return ray.ray.intersectsBox(new T.Box3().setFromObject(prep.lump).expandByScalar(.12));
    },
    // Chiếu tâm từng viên sạn về cùng ô vuông 400 đơn vị như cử chỉ.
    stone(x,y) {
      const scale = Math.min(w,h);
      let nearest = null, distance = Math.max(25,scale*.085);
      for (const id of data.stones) {
        const p = prep.stones[id].position.clone().project(camera);
        const d = Math.hypot(p.x*w/2-(x-200)*scale/400,p.y*h/2+(y-200)*scale/400);
        if (d<distance) { nearest = id; distance = d; }
      }
      return nearest;
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost',lost);
      canvas.remove();
      release(scene);
    }
  };
}
