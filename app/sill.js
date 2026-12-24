import * as T from './vendor/three/three.module.min.js';
import { mesh, block, texture, daylight, shadows, getRenderer, release } from './scene.js';
import { bottle, slab } from './models.js';
import { vessel } from './vessel.js';
import { example } from './patterns.js';

const { PI, sin, cos } = Math;
const matte = color => new T.MeshLambertMaterial({color});
const point = (x,y,z) => new T.Vector3(x,y,z);

function stem(parent, points, size, material) {
  const curve = new T.CatmullRomCurve3(points);
  mesh(parent,new T.TubeGeometry(curve,16,size,6),material,0,0,0);
}

// Phiến cong, gân giữa nhô lên. Độ nghiêng và màu thay đổi từ cuống đến đầu lá.
function leaf(parent, origin, delta, arch, width, color) {
  const g = new T.PlaneGeometry(1,1,10,14);
  const p = g.attributes.position, colors = [];
  const across = point(-delta.z,0,delta.x).normalize();
  const tint = new T.Color(color);
  for (let i=0; i<p.count; i++) {
    const t = .5-p.getY(i), u = p.getX(i)*2, bend = sin(t*PI);
    const v = origin.clone().addScaledVector(delta,t)
      .addScaledVector(across,u*width*bend**.8*(1.24-.48*t));
    v.y += bend*(arch-width*.45*Math.abs(u))+.22*u*bend;
    p.setXYZ(i,v.x,v.y,v.z);
    const shade = .54+.46*t+.18*bend;
    const c = tint.clone().multiplyScalar(shade);
    if (u === 0) c.lerp(new T.Color(0xd9e863),.43);
    colors.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  mesh(parent,g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),0,0,0);
}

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

function bouquet(vase) {
  const green = matte(0x507934), gold = matte(0xffb51b), yellow = matte(0xffdc50);
  const petal = new T.SphereGeometry(1,12,8);
  for (const [i,[x,y,z]] of [[-.63,3.59,.11],[.18,4.02,-.12],[.66,3.41,.25],[-.16,3.26,.32]].entries()) {
    stem(vase,[point(-x*.46,.12,-z*.5),point(0,2.52,0),point(x*.46,y-.24,z*.68),point(x,y,z)],.024,green);
    const head = new T.Group();
    head.position.set(x,y,z);
    head.rotation.set(-.34,x*.65,i);
    head.scale.setScalar([.92,1,.75,.68][i]);
    vase.add(head);
    for (let k=0; k<9; k++) {
      const a = k*PI*2/9;
      const piece = mesh(head,petal,i%2 ? gold : yellow,.21*cos(a),.21*sin(a),0);
      piece.scale.set(.19,.098,.054);
      piece.rotation.set(0,-.23,a,'ZXY');
    }
    mesh(head,petal,matte(0xc56116),0,0,.04).scale.set(.137,.137,.092);
    mesh(head,petal,gold,0,0,.106).scale.set(.09,.09,.052);
  }
  leaf(vase,point(0,2.78,0),point(-.79,.32,.22),.18,.2,0x659931);
  leaf(vase,point(0,2.86,0),point(.5,.54,-.14),.13,.2,0x82a437);
}

function windowFrame(scene) {
  scene.background = new T.Color(0xb1dce9);
  const sky = texture(128,(ctx,n) => {
    const grad = ctx.createLinearGradient(0,0,0,n);
    grad.addColorStop(0,'#73badd');
    grad.addColorStop(.7,'#e0f5f1');
    grad.addColorStop(1,'#fff5d9');
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,n,n);
  });
  mesh(scene,new T.PlaneGeometry(60,16),new T.MeshBasicMaterial({map:sky}),0,5,-10);
  // Các lớp cây xanh phía sau khung cửa.
  const hill = new T.SphereGeometry(1,24,12);
  for (let i=-5; i<=5; i++) {
    mesh(scene,hill,new T.MeshBasicMaterial({color:[0xb4d4b5,0xa1c6af,0xc2ddc9][(i+6)%3]}),
      3.5*i,-1.4,-7+cos(i*3)).scale.set(4,3.1+sin(i*2)*.72,1.3);
  }
  const oak = texture(512,(ctx,n) => {
    ctx.fillStyle = '#e8b580';
    ctx.fillRect(0,0,n,n);
    for (let i=0; i<500; i++) {
      const y = i*31%n;
      ctx.fillStyle = i%2 ? '#90542b18' : '#ffe2a936';
      ctx.fillRect(i*79%n,y,15+i%139,.5+i%3);
    }
    ctx.fillStyle = '#86401b35';
    ctx.fillRect(0,0,n,3);
  });
  oak.wrapS = oak.wrapT = T.RepeatWrapping;
  oak.repeat.set(4,3);
  const frame = matte(0xffdda3), trim = matte(0xe5ab70);
  const ledge = new T.MeshLambertMaterial({map:oak});
  mesh(scene,new T.BoxGeometry(26,.5,7),ledge,0,-.25,.5);
  mesh(scene,new T.BoxGeometry(26,12,.2),matte(0xebc59b),0,-6,2.35);
  mesh(scene,block(26,.55,.62),trim,0,.27,-2.55);
  mesh(scene,block(26,.17,.78),frame,0,.58,-2.55);
  for (const x of [-7,-3,2.95,7]) {
    mesh(scene,block(.28,14,.48),trim,x,7,-2.76);
    mesh(scene,block(.17,14,.53),frame,x,7,-2.73);
  }
  for (const y of [1.97,5.94]) {
    mesh(scene,block(26,.19,.36),trim,0,y,-2.8);
    mesh(scene,block(26,.12,.38),frame,0,y+.03,-2.77);
  }
  // Ánh nắng qua khung cửa trên mặt gỗ.
  const light = texture(256,(ctx,n) => {
    ctx.transform(1,0,-.35,1,0,0);
    ctx.filter = 'blur(3px)';
    ctx.fillStyle = '#fff4bc';
    for (let x=-30; x<360; x+=76) for (let y=-20; y<n; y+=115) ctx.fillRect(x,y,68,106);
  });
  mesh(scene,new T.PlaneGeometry(26,7).rotateX(-PI/2),
    new T.MeshBasicMaterial({map:light,transparent:true,opacity:.43,depthWrite:false}),0,.001,.5);
  const vine = matte(0x63844b);
  for (const side of [-1,1]) {
    const points = [];
    for (let i=0; i<=8; i++) {
      const p = point(side*(3.65+.44*cos(i*.68)),7.64-i*.46+(side>0?.96:0),-1.97);
      points.push(p);
      leaf(scene,p,point((i%2 ? -.76 : .67)*side,-.77,.3),.23,.31,i%2 ? 0x7b9f44 : 0x97b74d);
    }
    stem(scene,points,.024,vine);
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
  function draw() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio,2,Math.sqrt(1250000/(w*h)));
    renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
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
  const resize = new ResizeObserver(draw);
  resize.observe(stage);
  return {
    turn() { side *= -1; draw(); },
    dispose() {
      resize.disconnect();
      canvas.removeEventListener('webglcontextlost',lost);
      canvas.onclick = canvas.onpointermove = null;
      canvas.remove();
      release(scene);
    }
  };
}
