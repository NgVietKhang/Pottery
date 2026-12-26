import * as T from './vendor/three/three.module.min.js';
import { daylight, motionBudget, getRenderer, mesh, release, shadows, texture } from './scene.js';
import { matte, point, stem, windowFrame } from './studio.js';
import { group, box, drum, steel, grains, sack } from './cement-models.js';
import { ready, curingTime } from './cement-draft.js';
import { slab, slabSize, slabShadow } from './models.js';

const { PI, sin, cos, sqrt } = Math;
const clamp = t => Math.min(1,Math.max(0,t));
const smooth = t => clamp(t)**2 * (3-2*clamp(t));
const sides = [-1,1];

function rim(parent,mat,r,y,d) {
  return mesh(parent,new T.TorusGeometry(r,d,8,64).rotateX(PI/2),mat,0,y,0);
}

// Cùng một thành có vành cuộn, đáy và mặt trong cho xô và khay trộn.
function vessel(parent,m,color,h) {
  const profile = [[0,0],[.79,0],[.85,.06],[1,h],[.94,h],[.8,.14],[0,.14]];
  const wall = new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),64);
  if (color===m.enamel) {
    // Tối dần sát chỗ nối thành với đáy, giữ màu men ở mặt ngoài.
    color.vertexColors = true;
    const shade = new T.Float32BufferAttribute(new Float32Array(wall.attributes.position.count*3),3);
    for (let i=0; i<shade.count; i++) {
      const light = [1,1,1,1,1.8,.32,2.1][i%profile.length];
      shade.setXYZ(i,light,light,light);
    }
    wall.setAttribute('color',shade);
    rim(parent,m.trim,.80,.153,.019);
  }
  mesh(parent,wall,color,0,0,0);
  rim(parent,m.edge,.971,h,.048);
  rim(parent,m.trim,.842,.085,.026);
}

function heap(parent,color,x,y,r,h) {
  const pile = group(parent,x,y,0);
  if (x) drum(pile,color,0,-.28,0,.99,.56,.89);
  const profile = [[0,-.04],[1,0],[.77,.29],[.36,.85],[.14,.98],[0,1]];
  const geo = new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a,b)),36);
  const p = geo.attributes.position;
  for (let i=0; i<p.count; i++) {
    p.setY(i,p.getY(i)+.058*sin(12*p.getX(i))*cos(17*p.getZ(i)));
  }
  geo.computeVertexNormals();
  mesh(pile,geo,color,0,0,0);
  grains(pile,new T.IcosahedronGeometry(1),color,210)(i=>{
    const d = sqrt((i+.5)/210), a = i*2.4;
    return [d*cos(a),1.18-1.16*d,d*sin(a),.022+.034*sin(i)**2];
  });
  pile.scale.set(r,h,r);
  return pile;
}

function stones(parent,count,place) {
  const pebbles = new T.IcosahedronGeometry(1,0);
  const p = pebbles.attributes.position;
  for (let i=0; i<p.count; i++) p.setY(i,p.getY(i)*.77);
  pebbles.computeVertexNormals();
  for (let j=0; j<3; j++) {
    const color = matte([0x584e47,0xe6cba6,0x91857c][j]);
    grains(parent,pebbles,color,count)(i=>place(3*i+j));
  }
}

const panSize = 1.1;
const closeUp = (step,action,t) => step==='use' || step==='mortar' ? 1 :
  action==='gravel' ? 1-smooth((t-.55)/.45) : 0;
const waterFill = t => smooth((t-.26)/.48);

// Xô giữ nguyên góc trong lúc rót. Kéo dài tia tới đúng mực nước đang dâng.
function cascade(scene,m) {
  const jet = group(scene);
  jet.name = 'waterJet';
  const path = new T.CatmullRomCurve3([point(0,0,0),point(0,-.1,.34),
    point(0,-.48,.77),point(0,-1,1.06)]);
  mesh(jet,new T.TubeGeometry(path,20,.095,10),m.water,0,0,0);
  mesh(jet,new T.TubeGeometry(path,20,.021,6),m.glint,-.078,0,.048);
  const ring = rim(jet,m.glint,.26,-.99,.018);
  ring.position.z = 1.06;
  jet.flow = (lip,height,t) => {
    jet.visible = true;
    jet.position.copy(lip);
    jet.scale.y = lip.y-height;
    jet.scale.x = .65+.35*sin(PI*waterFill(t));
    ring.scale.setScalar(.64+.46*sin(t*19)**2);
  };
  return jet;
}

function supplies(scene,m) {
  const rack = group(scene,0,0,-2.04);
  rack.scale.setScalar(.88);
  const bag = sack(rack);
  bag.position.x = -2.22;
  bag.rotation.y = .19;
  bag.scale.setScalar(1.28);
  const sand = group(rack,2.27);
  vessel(sand,m,m.clay,1.02);
  rim(sand,m.cream,.96,.78,.033);
  drum(sand,m.sand,0,.93,0,.916,.08);
  const dune = heap(sand,m.sand,0,.97,.91,.65);
  const water = group(rack), gravel = group(rack,1.88);
  for (const pail of [water,gravel]) {
    vessel(pail,m,m.tin,1.53);
    rim(pail,m.edge,.885,.42,.019);
    rim(pail,m.trim,.95,1.09,.021);
    stem(pail,[point(-.99,1.28,0),point(-.82,.74,.56),point(0,.45,.99),
      point(.82,.74,.56),point(.99,1.28,0)],.032,m.trim);
    for (const x of sides) box(pail,m.gold,x,1.25,0,.08,.22,.19,.03);
  }
  const level = group(water,0,1.37);
  drum(level,m.water,0,0,0,.923,.05);
  const stream = cascade(scene,m);
  for (const x of [-.19,.28]) {
    mesh(level,new T.TorusGeometry(.65,.023,6,22,.93).rotateX(PI/2),
      m.glint,0,.036,0).rotation.y = x*5+.4;
  }
  const load = group(gravel);
  drum(load,m.grit,0,1.35,0,.91,.12);
  stones(load,10,i=>{
    const a = i*2.40, d = sqrt(i/30);
    return [.8*d*cos(a),1.87-.46*d,.8*d*sin(a),.18+.076*cos(i)**2];
  });
  const pads = [bag,water,sand,gravel].map(()=>{
    const pad = group(rack);
    shadows(pad)(.12,.01,.06,3.33,2.56,.85);
    return pad;
  });
  return {bag,water,sand,gravel, draw({step,mix=[],retry},action,t) {
    const choose = step==='use';
    const tipping = action==='gravel' && t<.55;
    rack.visible = choose || step==='mortar' || tipping;
    stream.visible = false;
    if (!rack.visible) return;
    bag.visible = sand.visible = choose;
    gravel.visible = !choose;
    water.visible = !tipping;
    const tip = tipping ? smooth(t/.16) : 0;
    const away = tipping ? smooth((t-.35)/.2) : 0;
    gravel.position.set(1.88-.51*tip+4*away,2.37*tip+3*away,.79*tip-4*away);
    gravel.rotation.x = .93*tip*(1-away);
    const empty = tipping ? smooth((t-.16)/.19) : 0;
    load.scale.set(1-.15*empty,1-.86*empty,1-.15*empty);
    load.visible = empty<1;
    const pouring = action==='water' && t<1;
    const lift = pouring ? smooth(t/.26)*smooth((1-t)/.26) : 0;
    const amount = pouring ? waterFill(t) : +(retry || mix.includes('water'));
    const x = choose ? 0 : -1.88;
    water.position.set(x*(1-.48*lift),1.8*lift,.99*lift);
    water.rotation.x = .61*lift;
    level.rotation.x = -water.rotation.x;
    level.scale.set(1,1,1/cos(water.rotation.x));
    level.position.y = (1.37-.35*amount)*(1-lift)+.96*lift;
    level.scale.multiplyScalar(1-.035*amount);
    if (pouring && t>.26 && t<.74) {
      const lip = water.localToWorld(point(0,1.53,.97));
      stream.flow(lip,choose ? (.15+.56*amount)*panSize : 1.17*panSize,t);
    }
    dune.scale.y = mix.includes('sand') ? .16 : .65;
    bag.scale.y = mix.includes('cement') ? 1 : 1.28;
    [bag,water,sand,gravel].forEach((item,i)=>{
      pads[i].position.x = item===water ? x : item.position.x;
      pads[i].visible = item.visible && !tipping;
    });
  }};
}

function trowel(parent,m) {
  const tool = group(parent);
  const triangle = new T.Shape();
  triangle.moveTo(-.75,0);
  triangle.lineTo(.51,-.33);
  triangle.lineTo(.51,.33);
  triangle.closePath();
  const blade = new T.ExtrudeGeometry(triangle,{depth:.036,bevelSize:.045,bevelThickness:.023,bevelSegments:2});
  mesh(tool,blade,m.edge,0,0,0).rotation.x = -PI/2;
  stem(tool,[point(.32,0,0),point(.38,.31,0),point(.54,.39,0),point(.82,.39,0)],.056,m.trim);
  const handle = group(tool,.78,.39,0);
  handle.rotation.z = -PI/2;
  drum(handle,m.clay,0,.67,0,.135,1.32,.17);
  for (const y of [.03,.16,1.28]) drum(handle,m.gold,0,y,0,y>1 ? .146 : .178,.066);
  return tool;
}

// Mũi bay đi từ ngoài vào trong hai vòng. Xác định khi nào bay đi qua
// từng đỉnh theo góc cực để rãnh không chạy trước lưỡi hoặc xoay theo khay.
const radius = t => 1.58-1.29*t;
function trace(x,z) {
  const d = Math.hypot(x,z), angle = Math.atan2(-z,-x)/(4*PI);
  const time = angle+.5*Math.round(((1.58-d)/1.29-angle)*2);
  const offset = (d-radius(time))/.14;
  const ridge = .059*Math.exp(-((Math.abs(offset)-1.36)**2)*3);
  const cut = ridge-.125*Math.exp(-offset*offset);
  const base = .021*sin(8*x+2*z)*cos(7*z-x)+.014*cos(16*z+4*x);
  return {time,base,cut:time<0 || time>1 ? 0 : cut};
}

function paste(parent,m) {
  const wet = group(parent);
  const geo = new T.RingGeometry(0,2.025,112,52).rotateX(-PI/2);
  const p = geo.attributes.position;
  const points = Array.from({length:p.count},(_,i)=>trace(p.getX(i),p.getZ(i)));
  const shade = new T.Float32BufferAttribute(new Float32Array(p.count*3),3);
  geo.setAttribute('color',shade);
  const coating = m.wet.clone();
  coating.vertexColors = true;
  const surface = mesh(wet,geo,coating,0,0,0);
  surface.name = 'mortarSurface';
  drum(wet,m.wet,0,-.29,0,1.98,.24,1.86);
  const chips = group(wet);
  chips.name = 'embeddedGravel';
  stones(chips,13,i=>{
    const a = i*2.4, d = 1.8*sqrt(i/39), x = d*cos(a), z = d*sin(a);
    const {base,cut} = trace(x,z);
    return [x,base+cut-.019+.03*sin(i),z,.155+.113*cos(i)**2];
  });
  let last;
  function groove(progress) {
    if (progress===last) return;
    last = progress;
    points.forEach(({time,base,cut},i)=>{
      const depth = cut*smooth((progress-time+.018)/.025);
      p.setY(i,base+depth);
      const light = 1+depth*4.6;
      shade.setXYZ(i,light,light,light);
    });
    shade.needsUpdate = p.needsUpdate = true;
    geo.computeVertexNormals();
  }
  return {wet,chips,groove};
}

function mixer(scene,m) {
  const tub = group(scene);
  const inside = group(tub);
  inside.scale.set(2.19,1,1.42);
  vessel(inside,m,m.enamel,1.28);
  rim(inside,m.cream,.971,1.06,.021);
  for (const s of sides) {
    stem(tub,[point(s*2.08,.89,-.39),point(s*2.56,.95,-.3),point(s*2.56,.95,.3),
      point(s*2.08,.89,.39)],.067,m.gold);
    for (const z of [-.4,.4]) box(tub,m.trim,s*2.06,.89,z,.14,.35,.18,.04);
  }
  const pad = group(scene);
  shadows(pad)(.21,.008,.14,7.1,4.2,.81);
  const loose = group(tub);
  const water = drum(loose,m.water,0,0,0,1.92,1,1.74);
  water.name = 'waterInTray';
  const ripple = rim(loose,m.glint,1.74,.72,.016);
  const dust = heap(loose,m.dust,-.81,.6,1.04,.86);
  const sand = heap(loose,m.sand,.81,.6,1.04,.86);
  const turn = group(tub);
  const {wet,chips,groove} = paste(turn,m);
  loose.scale.z = turn.scale.z = .65;
  const tool = trowel(tub,m);
  const pool = drum(tub,m.water,-.77,1.08,.27,.63,.18);
  const tip = new T.Vector3();
  tool.name = 'trowel';
  pool.scale.z = .55;
  return {tub,draw({step,mix=[],retry},animation,t,preview) {
    const use = step==='use', mortar = step==='mortar', pouring = animation==='pour' && t<1;
    tub.visible = pad.visible = use || mortar || step==='concrete' || pouring;
    if (!tub.visible) return;
    const stirring = animation==='stir' && t<1;
    const start = preview.mixed || 0;
    const stir = stirring ? start+(1-start)*t : preview.stir || 0;
    const tilt = pouring ? preview.initial+(1-preview.initial)*smooth(t/.3) : preview.pour || 0;
    const fill = pouring ? smooth((t-.25)/.63) : 0;
    const close = closeUp(step,animation,t);
    const z = -1.85+2.97*close;
    tub.scale.setScalar(1+(panSize-1)*close);
    tub.rotation.x = tilt*1.12;
    const retreat = pouring ? smooth((t-.8)/.2) : 0;
    tub.position.set(0,tilt*2.47+retreat*3,z+tilt*1.16-retreat*5);
    pad.position.z = tub.position.z;
    pad.visible = tilt<.8;
    loose.visible = use || stirring;
    const fold = smooth(stir/.57);
    loose.scale.y = 1-.65*fold;
    dust.visible = stirring || mix.includes('cement');
    sand.visible = stirring || mix.includes('sand');
    water.visible = stirring || mix.includes('water');
    const amount = animation==='water' && use ? waterFill(t) : 1;
    water.scale.y = .56*amount;
    water.position.y = .15+water.scale.y/2;
    ripple.visible = water.visible && amount===1;
    wet.visible = !use && !stirring || stir>0;
    if (wet.visible) groove(use || stirring ? stir : 1);
    wet.position.y = use || stirring ? .45+fold*.62 : 1.07;
    wet.rotation.x = -.46*tilt;
    const spread = use || stirring ? .88+.12*fold : 1;
    wet.scale.set(spread,1,spread);
    wet.position.z = 0;
    if (tilt) {
      // Vữa có sỏi dồn về miệng khay, bề mặt thoải hơn đáy khay khi nghiêng.
      wet.position.z = tilt*1.42;
      wet.scale.set(1-.28*tilt-.56*fill,1-.45*fill,1-.62*tilt);
      wet.visible = fill<1;
    }
    chips.visible = !use && !mortar;
    if (chips.visible) {
      for (const [i,batch] of chips.children.entries()) {
        const fall = animation==='gravel' ? clamp((t-.16-i*.08)/.27) : 1;
        batch.visible = fall>0;
        batch.position.set(1.1*(1-fall),.94*(1-fall*fall),-1.26*(1-fall));
        batch.scale.set(.35+.65*fall,1,.35+.65*fall);
      }
    }
    pool.visible = !!retry;
    pool.scale.x = pool.scale.y = animation==='water' ? waterFill(t) : 1;
    tool.visible = mortar || use && ready(mix) && !(animation==='water' && t<.8);
    const progress = mortar && !stirring ? 1 : stir;
    const a = PI+4*PI*progress, r = radius(progress);
    const pitch = .41, yaw = -.51-.66*Math.max(0,r*cos(a))+.16*sin(a);
    tool.rotation.set(0,yaw,pitch,'YXZ');
    // Đặt chính mũi tam giác (-.75,0,0) vào vệt vừa rạch.
    tip.set(-.75,0,0).applyEuler(tool.rotation);
    const height = use || stirring ? 1.01+.25*(1-fold) : 1.01;
    tool.position.set(r*cos(a),height,.65*r*sin(a)).sub(tip);
  }};
}

function mold(scene,m) {
  const {width,depth,height,foot,inset,bevel} = slabSize;
  const bed = group(scene,0,.003,0), frame = group(bed);
  const grain = texture(256,(c,n)=>{
    c.fillStyle = '#b96532';
    c.fillRect(0,0,n,n);
    for (let i=0; i<240; i++) {
      c.fillStyle = i%3 ? '#7d3b1e38' : '#ffd99140';
      c.fillRect(i*137%n,i*93%n,14+i%62,1+i%4);
    }
  });
  const wood = new T.MeshLambertMaterial({map:grain});
  const panels = [];
  const wall = .2, rimHeight = height+.096;
  for (const sign of sides) {
    const long = group(frame), end = group(frame);
    panels.push({long,end,sign});
    box(long,wood,0,rimHeight/2,sign*(depth+wall)/2,width+2*wall,rimHeight,wall,.032);
    box(end,wood,sign*(width+wall)/2,rimHeight/2,0,wall,rimHeight,depth,.032);
    // Nẹp ở đáy khuôn tạo phần chân lùi, rút theo từng tấm khi tháo.
    box(long,wood,0,foot/2,sign*(depth-inset)/2,width,foot,inset,.012);
    box(end,wood,sign*(width-inset)/2,foot/2,0,inset,foot,depth-2*inset,.012);
    for (const x of [-2.82,2.82]) {
      box(long,m.gold,x,.41,sign*(depth/2+wall),.27,.81,.06,.027);
      for (const y of [.17,.64]) {
        drum(long,m.trim,x,y,sign*(depth/2+wall+.05),.068,.058).rotation.x = PI/2;
      }
    }
  }
  const trim = group(bed);
  const shade = shadows(trim);
  for (const s of sides) {
    shade(0,.007,s*1.53,8.84,.94,.43);
    shade(s*3.06,.007,0,.83,4.82,.44);
  }
  const under = slabShadow(bed,.006,4/7,-5/7);
  const base = slab(1);
  bed.add(base);
  const wet = group(bed);
  box(wet,m.wet.clone(),0,0,0,width-2*bevel,.08,depth-2*bevel,.036);
  stones(wet,25,i=>[(i%15-7)*.378+.068*sin(i),.021+.043*sin(i*13),
    (Math.floor(i/15)-2)*.54+.16*cos(i),.09+.082*cos(i*6)**2]);
  wet.traverse(object=>{
    if (object.isMesh) {
      object.renderOrder = object.isInstancedMesh ? 2 : 1;
      object.material.transparent = true;
      object.material.depthWrite = false;
    }
  });
  // Dòng tràn qua vành rồi rơi thẳng dần. Trục y tính từ mặt khuôn lên miệng khay.
  const curve = new T.CatmullRomCurve3([point(0,1.17,-.26),point(0,1.09,.03),
    point(0,.86,.21),point(0,.42,.35),point(0,-.02,.42)]);
  const flow = new T.TubeGeometry(curve,26,.26,12);
  const edge = flow.attributes.position;
  for (let i=0; i<edge.count; i++) {
    const y = edge.getY(i), x = edge.getX(i);
    edge.setX(i,x*(.58+.65*y+.11*sin(y*43))+.022*cos(18*y));
    edge.setZ(i,edge.getZ(i)+.027*sin(x*26+13*y));
  }
  flow.computeVertexNormals();
  const stream = mesh(bed,flow,m.wet,0,0,0);
  const falling = group(bed);
  stones(falling,4,i=>[.16*cos(i*4),.08+i*.081,.07*sin(i*4)-.02*i,.075+.033*sin(i)**2]);
  return {draw(step,animation,t) {
    bed.visible = !['use','mortar'].includes(step) && !(animation==='gravel' && t<.68);
    if (!bed.visible) return;
    const lifting = animation==='lift' && t<1;
    const pouring = animation==='pour' && t<1;
    const fill = step==='concrete' ? 0 : pouring ? smooth((t-.25)/.63) : 1;
    const set = step==='curing' ? smooth(t) : ['poured','concrete'].includes(step) ? 0 : 1;
    const approach = animation==='gravel' ? 4*smooth((1-t)/.32) : 0;
    bed.position.z = step==='concrete' ? 1.56+approach : pouring ? 1.56*(1-smooth((t-.82)/.18)) : 0;
    frame.visible = lifting || !['base','saved'].includes(step);
    trim.visible = frame.visible && !lifting;
    const open = lifting ? smooth(t/.2)*(inset+.04) : 0;
    for (const {long,end,sign} of panels) {
      long.position.z = end.position.x = sign*open;
    }
    frame.position.y = lifting ? smooth((t-.2)/.8)*4.6 : 0;
    frame.position.z = lifting ? -smooth((t-.45)/.55)*4.8 : 0;
    // Giữ đáy bệ tại y = 0 khi mực bê tông dâng.
    under.visible = base.visible = fill>0;
    base.scale.y = fill;
    wet.visible = fill>0 && set<1;
    wet.traverse(object=>{
      if (object.isMesh) object.material.opacity = 1-set;
    });
    wet.position.y = height*fill;
    wet.scale.y = (1-.8*set)*Math.min(1,fill*8);
    stream.visible = falling.visible = pouring && t>.25 && fill<1;
    if (stream.visible) {
      const h = 1.78-height*fill;
      const spread = 1.45-1.02*fill;
      stream.scale.set(spread,h,1);
      stream.position.set(0,height*fill,-.45);
      falling.scale.set(spread,h,.9);
      falling.position.set(0,height*fill-(t*8%1)*.15,.16);
    }
  }};
}

const times = {stir:1550,water:1310,gravel:1130,pour:1740,set:curingTime,lift:960};
function motion(from,step) {
  if (step==='curing') return 'set';
  if (from==='water' && step==='use') return 'water';
  return ({'use-mortar':'stir','mortar-mortar':'water','mortar-concrete':'gravel',
    'concrete-poured':'pour','hard-base':'lift'})[from+'-'+step];
}

export function mount(plant,lost) {
  const pixelsFor = motionBudget(840000,195000,105000);
  const renderer = getRenderer('castingCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-3,3,3,-3,.1,70);
  daylight(scene);
  const room = group(scene);
  windowFrame(room);
  scene.background = new T.Color(0xcde5eb);
  room.position.z = 1.24;
  room.scale.z = 2.12;
  room.scale.x = .83;
  const oak = texture(512,(c,n)=>{
    c.fillStyle = '#d39963';
    c.fillRect(0,0,n,n);
    for (let i=0; i<1300; i++) {
      const y = (i*137)%n, x = (i*83)%n;
      c.fillStyle = i%2 ? '#91562a24' : '#ffebb624';
      c.fillRect(x,y,6+i%109,1+i%3);
    }
    for (let i=0; i<n; i+=128) {
      c.fillStyle = '#99593588';
      c.fillRect(0,i,n,2);
      c.fillStyle = '#ffe8ac88';
      c.fillRect(0,i+2,n,2);
    }
  });
  oak.wrapS = oak.wrapT = T.RepeatWrapping;
  oak.repeat.set(3,3);
  mesh(scene,new T.PlaneGeometry(24,16).rotateX(-PI/2),new T.MeshLambertMaterial({map:oak}),0,.003,3.82);
  const rays = texture(256,(c,n)=>{
    c.transform(1,0,-.48,1,0,0);
    c.filter = 'blur(4px)';
    c.fillStyle = '#fff1bd';
    for (let x=-30; x<420; x+=61) for (let y=0; y<n; y+=96) c.fillRect(x,y,54,87);
  });
  mesh(scene,new T.PlaneGeometry(14,12).rotateX(-PI/2),
    new T.MeshBasicMaterial({map:rays,transparent:true,opacity:.31,depthWrite:false}),0,.005,2);
  const m = {
    tin:steel(0x839599), trim:steel(0x354249), edge:steel(0xd3dfd9),
    gold:steel(0xeaac51), clay:matte(0xb44b29), cream:matte(0xffedcd),
    enamel:steel(0x176264), sand:matte(0xe0a04b), dust:matte(0xb4aea6),
    water:steel(0x47b8d0), glint:matte(0xdaf9fc), grit:matte(0x796c61),
    wet:new T.MeshPhongMaterial({color:0x887f77,specular:0x777268,shininess:24})
  };
  m.sand.map = texture(128,(c,n)=>{
    c.fillStyle = '#fff3cb';
    c.fillRect(0,0,n,n);
    for (let i=0; i<3100; i++) {
      c.fillStyle = i%3 ? '#91461075' : '#fffefa';
      c.fillRect(n*sin(37*i)**2,n*cos(91*i)**2,1.65,1.65);
    }
  });
  const stock = supplies(scene,m), pan = mixer(scene,m), cast = mold(scene,m);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let data, turned, frame, action, firstFrame, start, elapsed=0, paused=false, disposed=false, preview={};

  function request() {
    if (!frame && !paused && !disposed) frame = requestAnimationFrame(draw);
  }
  function draw() {
    frame = null;
    const w = plant.clientWidth, h = plant.clientHeight;
    if (!w || !h || !data || paused || disposed) return;
    try {
      const {step} = data;
      const moving = action && !reduced.matches;
      const t = !moving ? 1 : firstFrame ? 0 : clamp((performance.now()-start+elapsed)/times[action]);
      const pouring = action==='pour' && t<1;
      const near = pouring ? smooth((t-.86)/.14) : ['use','mortar','concrete'].includes(step) ? 0 : 1;
      const close = closeUp(step,action,t);
      const y = 1.1-.35*near+.1*close;
      const fit = Math.max((7.58-.13*near-1.28*close)/w,(6.65-2.18*near-.55*close)/h);
      const scale = fit*(turned ? 1.1+.055*close : 1);
      camera.right = w*scale/2;
      camera.left = -camera.right;
      camera.top = h*scale/2;
      camera.bottom = -camera.top;
      camera.position.set(turned ? -5.2 : 1.3+near*1.2-.49*close,y+(turned ? 11 : 8.9)-near*2.4+close*4.2,12);
      camera.lookAt(0,y,0);
      camera.updateProjectionMatrix();
      const ratio = Math.min(devicePixelRatio,2,Math.sqrt(pixelsFor(t<1 || preview.stir || preview.pour)/(w*h)));
      const cw = Math.round(w*ratio), ch = Math.round(h*ratio);
      if (canvas.width!==cw || canvas.height!==ch) renderer.setSize(cw,ch,false);
      stock.draw(data,action,t);
      pan.draw(data,action,t,preview);
      cast.draw(step,action,t);
      renderer.render(scene,camera);
      if (firstFrame) {
        start = performance.now();
        elapsed = 0;
        firstFrame();
        firstFrame = null;
      }
      if (t<1) request();
    } catch {
      lost();
    }
  }

  const observer = new ResizeObserver(request);
  observer.observe(plant);
  reduced.addEventListener('change',request);
  canvas.addEventListener('webglcontextlost',lost);
  plant.append(canvas);
  return {
    update(state,side,from,afterDraw) {
      if (!data || data.step!==state.step || from) {
        firstFrame = afterDraw;
        action = motion(from,state.step);
        if (action!=='pour' && action!=='stir') preview = {initial:0};
        start = performance.now();
        elapsed = 0;
      }
      data = {step:state.step,mix:state.mix,retry:state.retry};
      turned = side;
      request();
    },
    pick(event) {
      const targets = {
        use:{cement:stock.bag, water:stock.water, sand:stock.sand, stir:pan.tub},
        mortar:{water:stock.water,gravel:stock.gravel},
        concrete:{pour:pan.tub}
      }[data.step];
      if (!targets) return;
      const b = canvas.getBoundingClientRect(), ray = new T.Raycaster();
      ray.setFromCamera({x:2*(event.clientX-b.left)/b.width-1,y:1-2*(event.clientY-b.top)/b.height},camera);
      const hit = ray.intersectObjects(Object.values(targets)).find(({object})=>{
        for (let node=object; node; node=node.parent) if (!node.visible) return false;
        return true;
      });
      for (let node=hit?.object; node; node=node.parent) {
        for (const [key,root] of Object.entries(targets)) if (root===node) return key;
      }
    },
    preview(target,delta,distance) {
      if (!target) preview = {initial:preview.pour || 0,mixed:preview.stir || 0};
      else if (target==='pour') preview.pour = clamp(delta.dy/85)*.63;
      else if (target==='stir' && !reduced.matches) preview.stir = clamp(distance/150)*.5;
      request();
    },
    pause() {
      if (paused) return;
      paused = true;
      elapsed += performance.now()-start;
      cancelAnimationFrame(frame);
      frame = null;
    },
    resume() {
      if (!paused) return;
      paused = false;
      start = performance.now();
      request();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener('change',request);
      canvas.removeEventListener('webglcontextlost',lost);
      canvas.remove();
      release(scene);
    }
  };
}
