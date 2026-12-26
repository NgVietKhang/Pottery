import * as T from './vendor/three/three.module.min.js';
import { mesh, block, texture, shadows } from './scene.js';
import { matte } from './studio.js';

// Khối gỗ bo mép. Vân chạy dọc thớ cả trên mặt bàn lẫn cạnh ván.
function wood(w,h,d,offset=0) {
  const g = block(w,h,d,.018);
  const {position:p,normal,uv} = g.attributes;
  for (let i=0; i<p.count; i++) {
    const end = Math.abs(normal.getX(i))>.9;
    const top = Math.abs(normal.getY(i))>.9;
    uv.setXY(i,(end ? p.getZ(i) : p.getX(i))/6+offset,
      (top ? -p.getZ(i) : p.getY(i))/2+offset);
  }
  return g;
}

function timber() {
  const map = texture(512,(ctx,n) => {
    ctx.fillStyle = '#a36440';
    ctx.fillRect(0,0,n,n);
    for (let j=0; j<1650; j++) {
      const y = j*71%n, x = j*131%n-n*.25;
      ctx.strokeStyle = ['#54251732','#f0ae7126','#ffc98538','#76341840'][j%4];
      ctx.lineWidth = j%7 ? .65 : 2;
      ctx.beginPath();
      for (let k=0; k<=10; k++) {
        const u = x+k*(4+j%24);
        ctx.lineTo(u,y+2*Math.sin(u*.027+y*.09)+.6*Math.cos(u*.061));
      }
      ctx.stroke();
    }
  });
  map.wrapS = map.wrapT = T.RepeatWrapping;
  return new T.MeshLambertMaterial({map});
}

function shutters(scene,oak) {
  const paint = matte(0x346657), edge = matte(0x295448);
  const rail = block(.17,9,.26), cross = block(1.56,.21,.21);
  const back = block(1.9,9,.15);
  // Một lượt vẽ cho cả hai dãy nan có mặt lưng và cạnh dưới.
  const slats = new T.InstancedMesh(block(1.56,.32,.096,.012),paint,56);
  const m = new T.Matrix4().makeRotationX(-.46);
  for (const [i,x] of [-4.08,-2.16].entries()) {
    mesh(scene,back,matte(0x132f29),x,4.5,-2.93);
    for (const side of [-1,1]) mesh(scene,rail,edge,x+side*.865,4.5,-2.67);
    for (const y of [.39,3.6,6.81]) mesh(scene,cross,edge,x,y,-2.59);
    for (let j=0; j<28; j++) slats.setMatrixAt(i*28+j,m.setPosition(x,.32+j*.315,-2.7));
  }
  scene.add(slats);
  mesh(scene,wood(4.12,.26,.85),oak,-3.12,.13,-2.58);
}

function turned(profile,segments=32) {
  return new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),segments);
}

function tools(scene,contact) {
  // Bát pha màu lồng nhau và ống đựng cọ, ngoài hai cạnh bệ.
  const bowl = turned([[0,0],[.27,0],[.3,.05],[.45,.16],[.5,.28],[.5,.32],
    [.46,.32],[.4,.2],[.26,.09],[0,.09]]);
  const cream = matte(0xead0a9);
  for (let i=0; i<3; i++)
    mesh(scene,bowl,i===1 ? matte(0xab613d) : cream,-3.52,.14*i,-.14);
  contact(-3.42,.008,-.18,1.65,1.22,.85);

  const cup = new T.Group();
  cup.position.set(3.46,0,-.53);
  scene.add(cup);
  contact(3.56,.008,-.6,1.45,1.22,.88);
  mesh(cup,turned([[0,0],[.31,0],[.34,.04],[.38,.87],[.37,.9],[.33,.9],[.29,.11],[0,.11]]),
    matte(0x254845),0,0,0);
  const brass = matte(0xc38b47);
  mesh(cup,new T.TorusGeometry(.375,.017,6,32),brass,0,.83,0).rotation.x = Math.PI/2;
  const handle = new T.CylinderGeometry(.038,.029,1.4,10);
  const band = new T.CylinderGeometry(.043,.04,.17,10);
  const tip = turned([[0,0],[.042,0],[.055,.08],[.047,.15],[0,.29]],10);
  const ink = matte(0x321f19), bamboo = matte(0xb77736), red = matte(0x77361e);
  for (const [i,angle] of [-.32,-.14,.04,.18,.33].entries()) {
    const brush = new T.Group();
    cup.add(brush);
    brush.rotation.set(i%2 ? -.14 : .08,0,angle);
    brush.position.y = .12;
    brush.scale.y = [1,.88,1.05,.93,1.02][i];
    mesh(brush,handle,i%2 ? red : bamboo,0,.7,0);
    mesh(brush,band,brass,0,1.485,0);
    mesh(brush,tip,ink,0,1.57,0);
  }
}

function sampleShelf(oak) {
  const shelf = new T.Group();
  shelf.name = 'shelf';
  shelf.position.set(4.26,3.16,-2.52);
  mesh(shelf,wood(3,.16,.96),oak,0,-.08,0);
  const jar = turned([[0,0],[.24,0],[.33,.32],[.32,.46],[.19,.58],[.19,.71],
    [.22,.75],[.16,.75],[.14,.56],[.25,.41],[.2,.12],[0,.12]],24);
  const contact = shadows(shelf);
  for (const [i,color] of [0x9a6248,0x607762,0xb96743].entries()) {
    const x = -.96+i*.84;
    mesh(shelf,jar,matte(color),x,0,0).scale.y = [.85,1.25,1.54][i];
    contact(x+.06,.004,0,1,.88,.82);
  }
  return shelf;
}

export function roomLight(scene) {
  const sun = new T.DirectionalLight(0xffe6bc,2.8);
  sun.position.set(-6,7,3.8);
  const fill = new T.DirectionalLight(0xe6f4ff,.85);
  fill.position.set(4,3,-4);
  scene.add(sun,fill,new T.HemisphereLight(0xe6f4ff,0xffcca1,1.44));

  return sun;
}

export function sillRoom(scene, display=true) {
  scene.background = new T.Color(0xc5a275);
  // Nắng xiên và hạt vôi nằm trên mặt tường. Không cần bản đồ bóng động.
  const plaster = texture(1024,(ctx,n) => {
    ctx.fillStyle = '#c9a77d';
    ctx.fillRect(0,0,n,n);
    ctx.save();
    ctx.filter = 'blur(5px)';
    ctx.transform(1,-.29,.57,1,0,0);
    ctx.fillStyle = '#ffe5aa68';
    for (let i=0; i<8; i++) ctx.fillRect(124,82+i*148,382,112);
    ctx.restore();
    let seed = 1;
    const random = () => (seed = seed*16807%2147483647)/2147483647;
    for (const color of ['#53371e22','#ffedd828']) {
      ctx.fillStyle = color;
      for (let j=0; j<28000; j++) ctx.fillRect(random()*n,random()*n,1.5,1.5);
    }
  });
  mesh(scene,new T.BoxGeometry(18,14,.24),new T.MeshLambertMaterial({map:plaster}),0,4,-3.12);
  const oak = timber();
  for (let j=0; j<6; j++) mesh(scene,wood(18,.3,1.25,j*.27),oak,0,-.15,-2.375+j*1.25);
  mesh(scene,wood(18,6,.34),oak,0,-3.3,4.02);
  // Bóng nan trên gỗ, xén ở mép bàn. Lớp bóng chân bệ nằm phía trên.
  const shade = texture(512,(ctx,n) => {
    ctx.filter = 'blur(3px)';
    ctx.fillStyle = '#391e16';
    ctx.transform(1,-.4,0,1,0,0);
    for (let y=0; y<n*1.5; y+=116) ctx.fillRect(0,y,n,21);
  });
  mesh(scene,new T.PlaneGeometry(18,7.46).rotateX(-Math.PI/2),
    new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,opacity:.28}),0,.002,.75);
  shutters(scene,oak);
  if (!display) return;
  tools(scene,shadows(scene));
  const shelf = sampleShelf(oak);
  scene.add(shelf);
  return shelf;
}
