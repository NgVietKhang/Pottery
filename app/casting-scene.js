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
  mesh(parent,wall,color,0,0,0);
  rim(parent,m.edge,.971,h,.048);
  rim(parent,m.trim,.842,.085,.026);
}

function heap(parent,color,x,y,r,h) {
  const pile = group(parent,x,y,0);
  if (x) drum(pile,color,0,-.33,0,.98,.66,.81);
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

function supplies(scene,m) {
  const rack = group(scene,0,0,-2.18);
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
  drum(level,m.water,0,0,0,.913,.05);
  for (const x of [-.19,.28]) {
    mesh(level,new T.TorusGeometry(.65,.023,6,22,.93).rotateX(PI/2),
      m.glint,0,.036,0).rotation.y = x*5+.4;
  }
  drum(gravel,m.grit,0,1.35,0,.91,.12);
  stones(gravel,10,i=>{
    const a = i*2.40, d = sqrt(i/30);
    return [.8*d*cos(a),1.87-.46*d,.8*d*sin(a),.18+.076*cos(i)**2];
  });
  const pads = [bag,water,sand,gravel].map(()=>{
    const pad = group(rack);
    shadows(pad)(.12,.01,.06,3.33,2.56,.85);
    return pad;
  });
  return {bag,water,sand,gravel, draw(step,mix,retry) {
    const choose = step==='use';
    rack.visible = choose || step==='mortar';
    if (!rack.visible) return;
    bag.visible = sand.visible = choose;
    gravel.visible = !choose;
    water.position.x = choose ? 0 : -1.88;
    level.position.y = retry || mix.includes('water') ? 1.02 : 1.37;
    dune.scale.y = mix.includes('sand') ? .16 : .65;
    bag.scale.y = mix.includes('cement') ? 1 : 1.28;
    [bag,water,sand,gravel].forEach((item,i)=>{
      pads[i].position.x = item.position.x;
      pads[i].visible = item.visible;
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

// Gợn xoắn trên mặt vữa được tạo ngay trên lưới. Các hạt nhô một phần lên khỏi mặt.
function paste(parent,m) {
  const wet = group(parent);
  const geo = new T.RingGeometry(.001,1.895,88,42).rotateX(-PI/2);
  const p = geo.attributes.position;
  for (let i=0; i<p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), d = Math.hypot(x,z);
    const wave = sin(16*d+2*Math.atan2(z,x)+.6*cos(5*x));
    p.setY(i,.046*wave*Math.min(1,d*3)+.055*cos(4*z+x));
  }
  geo.computeVertexNormals();
  mesh(wet,geo,m.wet,0,0,0);
  drum(wet,m.wet,0,-.16,0,1.89,.17);
  const chips = group(wet);
  stones(chips,13,i=>{
    const a = i*2.40, d = 1.69*sqrt(i/39);
    return [d*cos(a),.025+.042*sin(i),d*sin(a),.125+.104*cos(i)**2];
  });
  return {wet,chips};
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
  const water = drum(loose,m.water,0,.44,0,1.93,.58,1.69);
  const dust = heap(loose,m.dust,-.81,.6,1.04,.86);
  const sand = heap(loose,m.sand,.81,.6,1.04,.86);
  const turn = group(tub);
  const {wet,chips} = paste(turn,m);
  loose.scale.z = turn.scale.z = .65;
  const tool = trowel(tub,m);
  const pool = drum(tub,m.water,-.68,1.16,.35,.73,.04);
  pool.scale.z = .55;
  return {tub,draw({step,mix=[],retry},animation,t,preview) {
    const use = step==='use', mortar = step==='mortar', pouring = animation==='pour' && t<1;
    tub.visible = pad.visible = use || mortar || step==='concrete' || pouring;
    if (!tub.visible) return;
    const stirring = animation==='stir' && t<1;
    const stir = stirring ? t : preview.stir || 0;
    const tilt = pouring ? preview.initial+(1-preview.initial)*smooth(t/.3) : preview.pour || 0;
    const fill = pouring ? smooth((t-.25)/.63) : 0;
    const z = use || mortar ? 1.12 : -1.85;
    tub.rotation.x = tilt*1.12;
    const retreat = pouring ? smooth((t-.8)/.2) : 0;
    tub.position.set(0,tilt*2.47+retreat*3,z+tilt*1.16-retreat*5);
    pad.position.z = tub.position.z;
    pad.visible = tilt<.8;
    loose.visible = use || stirring;
    const fold = use ? stir*.6 : smooth(t/.68);
    loose.scale.y = 1-.67*fold;
    dust.visible = stirring || mix.includes('cement');
    sand.visible = stirring || mix.includes('sand');
    water.visible = stirring || mix.includes('water');
    wet.visible = !use || stir>0;
    wet.position.y = use || stirring ? .43+fold*.64 : 1.07;
    wet.rotation.set(-.46*tilt,stir*PI*2,0);
    wet.scale.y = 1;
    wet.scale.x = 1;
    wet.scale.z = 1;
    wet.position.z = 0;
    if (tilt) {
      // Vữa có sỏi dồn về miệng khay, bề mặt thoải hơn đáy khay khi nghiêng.
      wet.position.z = tilt*1.42;
      wet.scale.set(1-.28*tilt-.56*fill,1-.45*fill,1-.62*tilt);
      wet.visible = fill<1;
    }
    chips.visible = !use && !mortar;
    chips.position.y = animation==='gravel' ? (1-smooth(t))*1.13 : 0;
    pool.visible = !!retry;
    pool.scale.x = animation==='water' ? .25+.75*smooth(t) : 1;
    tool.visible = mortar || use && ready(mix);
    const a = stir*PI*4;
    tool.position.set(.54*cos(a),1.135-.19*sin(a),.43*sin(a));
    tool.rotation.set(.25,-.57+.4*sin(a),.37+.15*cos(a));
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
    bed.visible = !['use','mortar'].includes(step);
    if (!bed.visible) return;
    const lifting = animation==='lift' && t<1;
    const pouring = animation==='pour' && t<1;
    const fill = step==='concrete' ? 0 : pouring ? smooth((t-.25)/.63) : 1;
    const set = step==='curing' ? smooth(t) : ['poured','concrete'].includes(step) ? 0 : 1;
    bed.position.z = step==='concrete' ? 1.56 : pouring ? 1.56*(1-smooth((t-.82)/.18)) : 0;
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

const times = {stir:1250,water:590,gravel:650,pour:1740,set:curingTime,lift:960};
function motion(from,step) {
  if (step==='curing') return 'set';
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
    wet:new T.MeshPhongMaterial({color:0x887d73,specular:0x918b7f,shininess:16})
  };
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
      const {step,mix=[],retry} = data;
      const moving = action && !reduced.matches;
      const t = !moving ? 1 : firstFrame ? 0 : clamp((performance.now()-start+elapsed)/times[action]);
      const pouring = action==='pour' && t<1;
      const near = pouring ? smooth((t-.86)/.14) : ['use','mortar','concrete'].includes(step) ? 0 : 1;
      const y = 1.1-.35*near;
      const scale = Math.max((7.58-.13*near)/w,(6.65-2.18*near)/h)*(turned ? 1.1 : 1);
      camera.right = w*scale/2;
      camera.left = -camera.right;
      camera.top = h*scale/2;
      camera.bottom = -camera.top;
      camera.position.set(turned ? -5.2 : 1.3+near*1.2,y+(turned ? 11 : 8.9)-near*2.4,12);
      camera.lookAt(0,y,0);
      camera.updateProjectionMatrix();
      const ratio = Math.min(devicePixelRatio,2,Math.sqrt(pixelsFor(t<1 || preview.stir || preview.pour)/(w*h)));
      const cw = Math.round(w*ratio), ch = Math.round(h*ratio);
      if (canvas.width!==cw || canvas.height!==ch) renderer.setSize(cw,ch,false);
      stock.draw(step,mix,retry);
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
        if (action!=='pour') preview = {initial:0};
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
      if (!target) preview = {initial:preview.pour || 0};
      else if (target==='pour') preview.pour = clamp(delta.dy/85)*.63;
      else if (target==='stir') preview.stir = clamp(distance/150);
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
