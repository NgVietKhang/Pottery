import * as T from './vendor/three/three.module.min.js';
import { block, daylight, getRenderer, mesh, release, shadows, texture } from './scene.js';
import { matte, point, stem } from './studio.js';

const { PI, sin, cos, sqrt } = Math;
const sides = [-1,1];
const clamp = n => Math.max(0,Math.min(1,n));

function group(parent,x=0,y=0,z=0) {
  const g = new T.Group();
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}
function box(parent,mat,x,y,z,w,h,d,r=0) {
  return mesh(parent,r ? block(w,h,d,r) : new T.BoxGeometry(w,h,d),mat,x,y,z);
}
function drum(parent,mat,x,y,z,r,h,base=r) {
  return mesh(parent,new T.CylinderGeometry(r,base,h,40),mat,x,y,z);
}
function wheel(parent,mat,x,y,z,r,d) {
  const m = drum(parent,mat,x,y,z,r,d);
  m.rotation.x = PI/2;
  return m;
}
function steel(color) {
  return new T.MeshPhongMaterial({color,specular:0x776b5f,shininess:24});
}

// Gộp các hạt cùng loại thành một lượt vẽ. Giữ nguyên vị trí khi đổi cỡ màn hình.
function grains(parent,geometry,mat,count) {
  const batch = new T.InstancedMesh(geometry,mat,count);
  batch.frustumCulled = false;
  parent.add(batch);
  const grain = new T.Object3D();
  for (let i=0; i<count; i++) batch.setColorAt(i,new T.Color().setScalar(.64+.36*sin(i*72)**2));
  return (place,n=count) => {
    batch.count = n;
    for (let i=0; i<n; i++) {
      const [x,y,z,r] = place(i);
      grain.position.set(x,y,z);
      grain.rotation.set(i*41,i*19,i*61);
      grain.scale.set(r,r*(.84+.14*cos(i)),r);
      grain.updateMatrix();
      batch.setMatrixAt(i,grain.matrix);
    }
    batch.instanceMatrix.needsUpdate = true;
  };
}

function hall(scene,m) {
  daylight(scene);
  scene.background = new T.Color(0xc4dfdf);
  const sky = texture(128,(c,n) => {
    const g = c.createLinearGradient(0,0,0,n);
    g.addColorStop(0,'#77bcde');
    g.addColorStop(.62,'#d4ebe8');
    g.addColorStop(1,'#fff3cc');
    c.fillStyle = g;
    c.fillRect(0,0,n,n);
  });
  mesh(scene,new T.PlaneGeometry(48,13),new T.MeshBasicMaterial({map:sky}),0,5,-9);
  for (let i=-6; i<=6; i++) {
    mesh(scene,new T.SphereGeometry(1,16,8),matte(i%2 ? 0xadc48a : 0x91b691),
      i*2.2,.64+sin(i*4)*.44,-7).scale.set(2.1,1.24,1.2);
  }
  const floor = texture(256,(c,n) => {
    c.fillStyle = '#cfb79e';
    c.fillRect(0,0,n,n);
    c.fillStyle = '#ac937f';
    c.fillRect(0,0,1,n);
    c.fillRect(0,0,n,1);
    for (let i=0; i<2500; i++) {
      c.fillStyle = i%2 ? '#fff6cb40' : '#6e55401a';
      c.fillRect(i*37%n,i*i*137%251,1+i%3,1);
    }
  });
  floor.wrapS = floor.wrapT = T.RepeatWrapping;
  floor.repeat.set(12,8);
  mesh(scene,new T.PlaneGeometry(36,24).rotateX(-PI/2),new T.MeshLambertMaterial({map:floor}),0,0,3);
  const light = texture(256,(c,n) => {
    c.transform(1,0,-.46,1,0,0);
    c.filter = 'blur(2px)';
    c.fillStyle = '#fff6c4';
    for (let x=0; x<n*2; x+=46) for (let y=0; y<n; y+=86) c.fillRect(x,y,39,76);
  });
  mesh(scene,new T.PlaneGeometry(16,12).rotateX(-PI/2),
    new T.MeshBasicMaterial({map:light,transparent:true,opacity:.37,depthWrite:false}),0,.002,1);
  const beam = matte(0x76665d), trim = matte(0xae8462);
  box(scene,m.concrete,0,.54,-3.7,32,1.08,.25);
  for (let i=-8; i<=8; i++) {
    box(scene,beam,i*1.8,4,-3.7,i%3 ? .07 : .22,10,.24);
    if (i%3===0) box(scene,trim,i*1.8,4,-3.51,.28,10,.12);
  }
  for (const y of [1.08,3.55,6.1,8.65]) box(scene,beam,0,y,-3.7,32,.1,.3);
  for (const y of [.28,.66]) box(scene,m.gold,0,y,-2.94,24,.05,.05);
  for (let i=-6; i<=6; i++) box(scene,m.gold,i*1.8,.34,-2.94,.06,.68,.06);
}

// Hai trục nghiền có răng quay ngược chiều nhau.
function mill(parent,m,x,y,z) {
  const frame = group(parent,x,y,z);
  const rollers = [];
  for (const s of sides) {
    box(frame,m.iron,0,-.11,s*.67,1.78,.48,.14,.04);
    const roll = group(frame,s*.4,0,0);
    wheel(roll,m.trim,0,0,0,.33,1.3);
    for (let i=0; i<10; i++) {
      const a = i*PI/5;
      box(roll,m.dark,.34*sin(a),.34*cos(a),0,.11,.09,1.22).rotation.z = -a;
    }
    wheel(roll,m.gold,0,0,.76,.24,.08);
    wheel(roll,m.iron,0,0,.82,.15,.07);
    box(roll,m.trim,0,0,.864,.17,.045,.02);
    rollers.push(roll);
  }
  return t => rollers.forEach((r,i) => r.rotation.z = sides[i]*t*6);
}

function tray(parent,m,x,z,w) {
  const g = group(parent,x,0,z);
  shadows(g)(0,.008,.06,w*1.6,2.6,.91);
  box(g,m.dark,0,.12,0,w,.2,1.52,.04);
  for (const s of sides) {
    box(g,m.trim,s*(w/2-.05),.27,0,.1,.42,1.56,.02);
    box(g,m.iron,0,.24,s*.76,w,.34,.09,.02);
    box(g,m.gold,0,.405,s*.76,w,.06,.1,.013);
  }
  return g;
}

function mound(parent,mat,x,y,z,r,h) {
  const g = new T.LatheGeometry([[0,0],[.98,0],[1,.09],[.72,.38],[.24,.89],[.1,.99],[0,1]]
    .map(a=>new T.Vector2(...a)),40);
  const p = g.attributes.position;
  for (let i=0; i<p.count; i++) {
    const a = p.getX(i), b = p.getZ(i);
    p.setY(i,p.getY(i)*(1+.043*sin(14*a)*cos(12*b)));
  }
  g.computeVertexNormals();
  const pile = mesh(parent,g,mat,x,y,z);
  pile.scale.set(r,h,Math.min(.71,r));
  return pile;
}

function batching(parent,m) {
  const chips = new T.DodecahedronGeometry(1);
  const bins = sides.map((s,i) => {
    const bin = group(parent,s*1.18,0,0);
    const raw = matte(i ? 0xd36939 : 0xffe2aa);
    const ground = matte(i ? 0xc36739 : 0xf3d8a4);
    shadows(bin)(0,.006,0,3.5,3,.74);
    for (const side of sides) {
      for (const z of [-.65,.65]) {
        box(bin,m.iron,side*.91,.98,z,.14,1.96,.15,.02);
        box(bin,m.dark,side*.91,.085,z,.27,.17,.3,.025);
      }
      // Mở mặt trước để nhìn mực nguyên liệu trong phễu.
      box(bin,m.blue,side*.9,2.44,0,.14,1.55,1.63,.028).rotation.z = -side*.24;
      box(bin,m.trim,side*.9,2.44,.84,.1,1.55,.07).rotation.z = -side*.24;
      box(bin,m.trim,0,3.2,side*.82,2.28,.12,.13,.02);
      box(bin,m.gold,side*1.07,3.2,0,.14,.14,1.62,.02);
    }
    box(bin,m.dark,0,2.46,-.8,1.92,1.5,.1);
    box(bin,m.blue,0,1.78,0,1.58,.34,1.77,.045);
    box(bin,m.gold,0,1.85,.895,1.5,.08,.034);
    const rotate = mill(bin,m,0,1.34,0);
    const pile = grains(bin,i ? new T.IcosahedronGeometry(1,1) : chips,raw,110);
    const dust = grains(bin,chips,ground,48);
    const out = tray(bin,m,0,.68,1.65);
    const flour = mound(out,ground,0,.21,0,.78,1);
    return {bin, out, rotate, fill(amount,t,mixed) {
      const bulk = sqrt(amount)*(1-t);
      pile(j => {
        const layer = Math.floor(j/20);
        const x = (j%5-2)*(.28+layer*.023)+.05*sin(j*14);
        const z = (Math.floor(j/5)%4-1.5)*.36+.04*cos(j*32);
        const r = (.195+.05*sin(j*26)**2)*Math.min(1,bulk*6);
        return [x,1.97+r*.6+layer*.305+.09*cos(7*j)-.09*(x*x+z*z),z,r];
      },Math.ceil(bulk*110));
      out.visible = !mixed;
      flour.scale.y = sqrt(amount)*.79*t;
      flour.visible = t>0;
      dust(j => [.53*sin(j*31),.54+((j/48+1-t*3)%1+1)%1*.63,.71+.15*cos(j),.055],
        t>0 && t<1 ? 48 : 0);
    }};
  });
  const combined = tray(parent,m,0,1.1,4.14);
  const blend = mound(combined,matte(0xd7ac76),0,.21,0,1.98,.97);
  const stir = group(combined,0,.87,0);
  drum(stir,m.steel,0,.24,0,.088,1.32);
  drum(stir,m.gold,0,.92,0,.18,.16);
  box(stir,m.steel,0,0,0,1.82,.11,.11,.02);
  for (const s of sides) box(stir,m.trim,s*.83,-.15,0,.25,.38,.12,.022);
  return {
    bins:bins.map(b=>b.bin),
    draw({step,limestone},t) {
      const mixed = step==='mixed';
      const amount = limestone/100;
      bins.forEach((b,i) => {
        b.fill(i ? 1-amount : amount,step==='ratio' ? 0 : mixed ? 1 : t,mixed);
        b.rotate(step==='crushed' ? t : 0);
      });
      combined.visible = mixed;
      blend.scale.y = .54+.42*t;
      stir.rotation.y = 2*PI*t;
    }
  };
}

function conveyor(parent,m) {
  const belt = group(parent,0,0,1.72);
  shadows(belt)(0,.01,0,7.4,2,.82);
  for (const x of [-2.12,0,2.12]) {
    box(belt,m.iron,x,.22,0,.19,.44,.95,.02);
    box(belt,m.dark,x,.07,0,.34,.14,1.12,.02);
  }
  box(belt,m.dark,0,.53,0,4.88,.39,1.08,.12);
  const rollers = [];
  for (let i=-5; i<=5; i++) {
    const x = i*.46;
    wheel(belt,m.steel,x,.52,.54,.17,.065);
    wheel(belt,m.iron,x,.52,.59,.107,.06);
    rollers.push(box(belt,m.trim,x,.52,.626,.14,.034,.02));
  }
  box(belt,m.gold,0,.34,.57,4.84,.082,.14,.02);
  const lines = Array.from({length:11},()=>box(belt,m.iron,0,.73,0,.035,.027,1.04));
  return t => {
    rollers.forEach(r=>r.rotation.z = t*3);
    lines.forEach((line,i)=>line.position.x = 2.31-((i+t*1.55)%11)*.42);
  };
}

// Trục z cục bộ chạy dọc lò đến cửa xả trên băng tải.
function rotary(parent,m) {
  const kiln = group(parent,0,2.55,0);
  kiln.rotation.set(.18,.9,0,'YXZ');
  const turn = group(kiln);
  const wall = steel(0x50616c), lining = matte(0x702d1b);
  const heat = new T.PointLight(0xff6017,0,3.7,1.4);
  kiln.add(heat);
  heat.position.set(0,-.14,1.99);
  const run = conveyor(parent,m);

  // Cắt dọc nửa trước trống. Vành đai và các bu lông quay quanh lớp lót.
  function shell(radius,z,length,mat,cut=false) {
    const g = new T.CylinderGeometry(radius,radius,length,64,1,true,
      cut ? -1.52 : 0,cut ? PI*1.46 : PI*2);
    mat.side = T.DoubleSide;
    mesh(kiln,g.rotateX(PI/2),mat,0,0,z);
  }
  const casing = group(kiln);
  shell(1.08,-.12,2.78,wall,true);
  shell(.94,-.12,2.78,lining,true);
  for (const a of [-1.52,PI*1.46-1.52]) {
    box(casing,m.trim,1.01*sin(a),-1.01*cos(a),-.12,.05,.16,2.8).rotation.z=a;
  }
  for (const [z,length] of [[-1.87,.75],[1.65,.78]]) {
    shell(1.08,z,length,wall);
    shell(.94,z,length,lining);
    for (const s of sides) {
      mesh(kiln,new T.RingGeometry(.935,1.098,64),m.trim,0,0,z+s*length/2);
    }
  }
  wheel(kiln,lining,0,0,-2.24,1.08,.07);
  const rings = [-2.13,-1.53,1.29,1.98];
  for (const [i,z] of rings.entries()) {
    const ring = new T.LatheGeometry([[.94,-.09],[1.16,-.09],[1.19,-.06],
      [1.19,.06],[1.16,.09],[.94,.09],[.94,-.09]].map(v=>new T.Vector2(...v)),64);
    mesh(turn,ring.rotateX(PI/2),i===0 || i===2 ? m.gold : m.steel,0,0,z);
    for (let j=0; j<16; j++) {
      const a = j*PI/8;
      if (i===3) wheel(turn,m.iron,1.06*cos(a),1.06*sin(a),z+.1,.044,.036);
      else box(turn,m.iron,1.19*cos(a),1.19*sin(a),z,.04,.068,.09).rotation.z=a;
    }
  }
  for (const z of [-1.53,1.29]) {
    const foot = group(parent,z*sin(.9)*cos(.18),0,z*cos(.9)*cos(.18));
    foot.rotation.y = .9;
    const h = 2.55-z*sin(.18)-1.34;
    shadows(foot)(0,.007,0,3.9,2.4,.91);
    box(foot,m.concrete,0,h/2,0,2.23,h,.64,.065);
    box(foot,m.iron,0,h,0,2.35,.14,.7,.024);
    for (const s of sides) {
      wheel(foot,m.iron,s*.79,h+.14,0,.255,.47);
      wheel(foot,m.gold,s*.79,h+.14,.24,.18,.065);
      wheel(foot,m.dark,s*.79,h+.14,.28,.08,.07);
    }
  }
  const bed = matte(0xe4ac67);
  const flow = grains(kiln,new T.DodecahedronGeometry(1),bed,150);
  const hot = matte(0x9f4630);
  const pellet = new T.IcosahedronGeometry(1,1);
  const out = grains(kiln,pellet,hot,26);
  const stones = grains(parent,pellet,hot,64);
  const air = group(parent,-2.06,1.72,1.68);
  const cold = new T.MeshBasicMaterial({color:0x85f4ff});
  box(air,m.blue,-.27,-.8,-.41,.34,1.83,.42,.06);
  wheel(air,m.iron,-.23,0,0,.45,.65);
  wheel(air,m.trim,-.23,0,.34,.33,.06);
  const fan = group(air,-.23,0,.39);
  for (let i=0; i<3; i++) box(fan,m.blue,0,0,0,.11,.61,.05,.02).rotation.z=i*PI/3;
  wheel(air,m.gold,-.23,0,.45,.093,.08);
  drum(air,m.steel,.22,0,0,.23,.53,.33).rotation.z=-PI/2;
  const jets = Array.from({length:5},(_,i)=>{
    const jet = group(air,.5,0,0);
    const y = (i-2)*.106;
    stem(jet,[point(0,y,0),point(.52,y-.04,.06),point(.88,y-.13,.07),
      point(1.16,y*1.28-.32,.07)],.026,cold);
    return jet;
  });
  return {
    draw({step,power},t) {
      const pouring = step==='clinker', cooling = step==='cooled';
      const level = power ?? 1;
      const time = t*3;
      const warmth = cooling ? 0 : [.22,1,1.6][level];
      heat.intensity = warmth*3.2;
      lining.emissive.setHex(0xff5405).multiplyScalar(warmth);
      hot.emissive.setHex(0xff5006).multiplyScalar(warmth*.66);
      hot.color.setHex(cooling ? 0x5c5555 : 0xa74727);
      turn.rotation.z = time*1.23;
      flow(i => {
        const z = ((i*.127+time*.93)%3.43)-2.08;
        const a = .45*sin(i*78)+.1*sin(time*6+i);
        return [.83*sin(a),-.81*cos(a)+.07*cos(i*43),z,.113];
      },cooling ? 0 : 150);
      out(i => {
        const f = ((i/26+time*.47)%1);
        return [.34*sin(i*14),-.67-.58*f**4+.1*cos(i*5),1.28+.99*f,.153];
      },pouring ? 26 : 0);
      run(time);
      stones(i => {
        const f = (i/64+time*.145)%1;
        const r = .113+.045*cos(i*74)**2;
        return [1.96-4.08*f,.74+r+(i%4===2 ? .17 : 0),1.66+.28*sin(i*23),r];
      },pouring || cooling ? 64 : 0);
      air.visible = cooling;
      fan.rotation.z = time*6;
      jets.forEach((jet,i) => jet.scale.x = 1.28+.29*sin(i+time*7));
    }
  };
}

function grinding(parent,m) {
  const rotate = mill(parent,m,0,1.6,0);
  const contact = shadows(parent);
  contact(0,.01,0,5.3,3.8,.95);
  for (const s of sides) {
    box(parent,m.blue,s*1.28,1.21,0,.43,2.36,1.64,.067);
    box(parent,m.dark,s*1.28,.12,0,.61,.24,1.9,.035);
    box(parent,m.gold,s*1.28,1.8,0,.45,.18,1.7,.025);
    box(parent,m.steel,s*1.3,2.51,0,.17,1.45,1.62,.028).rotation.z=-s*.41;
    box(parent,m.trim,0,3.16,s*.81,3.45,.11,.13,.021);
    box(parent,m.iron,0,2.06,s*.81,2.32,.3,.14,.021);
  }
  box(parent,m.iron,0,2.52,-.81,2.62,1.19,.13);
  const out = tray(parent,m,0,.86,2.06);
  const powder = mound(out,m.dust,0,.22,0,.97,.88);
  const clinker = grains(parent,new T.IcosahedronGeometry(1,1),matte(0x5f5753),65);
  const gypsum = grains(parent,new T.DodecahedronGeometry(1),matte(0xfffceb),18);
  const fine = grains(parent,new T.DodecahedronGeometry(1),m.dust,65);
  return {draw({step},t) {
    const f = step==='powder' ? t : 0;
    const k = clamp(1-f*1.45);
    rotate(f);
    clinker(i=>[(i%7-3)*.32,2.27+.25*Math.floor(i/21)+.05*sin(i*21)-f*.63,(Math.floor(i/7)%3-1)*.38,
      k*(.18+.04*cos(i*4))],k ? 65 : 0);
    gypsum(i=>[(i%6-2.5)*.32,3.13+.16*sin(i*44)-f*.69+1.65*(1-t)**2,.46*cos(i*41),k*.195],k ? 18 : 0);
    powder.visible = f>0;
    powder.scale.y = f*.96;
    fine(i=>[.51*sin(i*41),.5+((i/65+4-f*4)%1)*.78,.71+.19*cos(i),.039],f>0 && f<1 ? 65 : 0);
  }};
}

function sack(parent) {
  const bag = group(parent);
  const paper = matte(0xeab56d);
  const g = new T.BoxGeometry(1.32,1.74,.74,18,18,10);
  const p = g.attributes.position;
  for (let i=0; i<p.count; i++) {
    const x=p.getX(i), y=p.getY(i), z=p.getZ(i);
    const fold = (y/.87)**6, edge = (x/.66)**6;
    p.setXYZ(i,x*(1-.09*fold+.042*cos(y*4)),y,z*(1.16-.78*fold-.3*edge));
  }
  g.computeVertexNormals();
  mesh(bag,g,paper,0,.94,0);
  for (const y of [.082,1.81]) box(bag,paper,0,y,0,1.33,.14,.28,.056);
  const print = texture(512,(ctx,n)=>{
    ctx.fillStyle='#135475';
    ctx.fillRect(0,164,n,187);
    ctx.fillStyle='white';
    ctx.font='bold 88px system-ui';
    ctx.textAlign='center';
    ctx.fillText('XI MĂNG',256,289,472);
    ctx.fillStyle='#a54522';
    ctx.beginPath();
    ctx.moveTo(256,30);
    ctx.lineTo(354,136);
    ctx.lineTo(158,136);
    ctx.fill();
    ctx.fillRect(155,388,202,33);
  });
  const face = new T.PlaneGeometry(1.315,1.38,18,18);
  const v = face.attributes.position;
  for (let i=0; i<v.count; i++)
    v.setZ(i,.37*(1.16-.78*(v.getY(i)/.87)**6-.3*(v.getX(i)/.66)**6)+.008);
  mesh(bag,face,new T.MeshBasicMaterial({map:print,transparent:true}),0,.94,0);
  return bag;
}

function packing(parent,m) {
  const tower = group(parent,-.64,0,-.3);
  shadows(tower)(0,.007,0,4.6,3.65,.87);
  for (const x of sides) for (const z of sides) {
    box(tower,m.blue,x*.78,1.49,z*.71,.16,2.97,.16,.021);
    box(tower,m.dark,x*.78,.083,z*.71,.37,.166,.38,.02);
  }
  drum(tower,m.steel,0,2.32,0,1.15,.93,.23);
  drum(tower,m.trim,0,3.68,0,1.15,1.83);
  drum(tower,m.blue,0,2.96,0,1.176,.33);
  drum(tower,m.gold,0,3.17,0,1.18,.09);
  drum(tower,m.steel,0,4.59,0,1.22,.1);
  drum(tower,m.iron,0,1.79,0,.3,.26);
  for (let i=0; i<12; i++) {
    const a = i*PI/6;
    drum(tower,m.gold,1.08*cos(a),4.82,1.08*sin(a),.026,.42);
  }
  mesh(tower,new T.TorusGeometry(1.08,.032,8,48).rotateX(PI/2),m.gold,0,5.02,0);
  const pipe = [point(1.86,.61,0),point(1.86,4.51,0),point(1.57,4.94,0),
    point(-.46,4.94,0),point(-.64,4.6,0)];
  stem(parent,pipe,.11,m.blue);
  const path = new T.CatmullRomCurve3(pipe);
  const charge = Array.from({length:12},()=>mesh(parent,new T.SphereGeometry(.137,10,8),m.gold,0,0,0));
  drum(parent,m.steel,1.86,.32,0,.71,.62,.49);
  const flour = mound(parent,m.dust,1.86,.61,0,.69,.5);
  // Hộp quan sát mức bột ở thành silo.
  box(tower,m.iron,0,3.84,1.16,.38,1.1,.085,.025);
  const fill = box(tower,m.dust,0,3.85,1.21,.26,1,.05);
  for (let i=0; i<5; i++) box(tower,m.iron,.1,3.46+i*.195,1.25,.1,.026,.025);
  const bag = sack(parent);
  const pad = group(parent);
  shadows(pad)(0,.009,0,2.36,1.4,.88);
  return {draw({step},t) {
    const packed = step==='bag';
    const f = packed ? 1-.31*t : t;
    fill.scale.y = f;
    fill.position.y = 3.34+.5*f;
    flour.scale.y = .54*(1-f);
    flour.visible = !packed && t<1;
    charge.forEach((part,i) => {
      part.visible = !packed && t<1;
      if (part.visible) part.position.copy(path.getPointAt((i/12+t)%1));
    });
    bag.visible = pad.visible = packed;
    bag.scale.setScalar(.42+1.02*t);
    bag.rotation.y = -.18*t;
    bag.position.set(-.64+1.01*t,.01,-.29+1.89*t);
    pad.position.copy(bag.position);
  }};
}

export function mount(plant,lost) {
  const renderer = getRenderer('factoryCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-3,3,3,-3,.1,70);
  const materials = {
    iron:steel(0x38434a), dark:matte(0x242833), blue:steel(0x256365),
    gold:steel(0xeda32b), trim:steel(0xd0c7b5), steel:steel(0x89969a),
    concrete:matte(0xab9882), dust:matte(0xbcb7ab)
  };
  hall(scene,materials);
  // Bề rộng, chiều cao cần thấy, độ cao điểm ngắm và độ dốc camera.
  const stages = new Map();
  const prep = [batching,5.43,5.08,1.73,4.85];
  const fire = [rotary,5.97,5.7,1.98,3.65];
  const finish = [grinding,4.32,4.85,1.72,5.65];
  const silo = [packing,5.8,6.27,2.4,3.25];
  const layout = {ratio:prep,crushed:prep,mixed:prep,rotary:fire,clinker:fire,
    cooled:fire,gypsum:finish,powder:finish,silo,bag:silo};
  const duration = {crushed:1380,mixed:990,rotary:4200,clinker:2900,cooled:2120,
    gypsum:760,powder:1510,silo:1600,bag:980};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let model, data, step, turned, frame, start, elapsed=0, paused=false, disposed=false;
  function request() {
    cancelAnimationFrame(frame);
    if (!paused && !disposed) frame = requestAnimationFrame(draw);
  }
  function draw() {
    const w = plant.clientWidth, h = plant.clientHeight;
    if (!w || !h || !step || paused || disposed) return;
    try {
      const [create,width,height,y,slope] = layout[step];
      if (!stages.has(create)) {
        const root = group(scene);
        stages.set(create,{root,...create(root,materials)});
      }
      model = stages.get(create);
      for (const stage of stages.values()) stage.root.visible = stage===model;
      const t = reduced.matches || !duration[step] ? 1 :
        clamp((performance.now()-start+elapsed)/duration[step]);
      const scale = Math.max(width/w,height/h)*(turned ? 1.09 : 1);
      camera.right = w*scale/2;
      camera.left = -camera.right;
      camera.top = h*scale/2;
      camera.bottom = -camera.top;
      camera.position.set(turned ? -4.7 : .75,y+slope+(turned ? 2.4 : 0),10);
      camera.lookAt(0,y,0);
      camera.updateProjectionMatrix();
      const pixels = t<1 ? 210000 : 820000;
      const ratio = Math.min(devicePixelRatio,2,Math.sqrt(pixels/(w*h)));
      const cw = Math.round(w*ratio), ch = Math.round(h*ratio);
      if (canvas.width!==cw || canvas.height!==ch) renderer.setSize(cw,ch,false);
      model.draw(data,t);
      renderer.render(scene,camera);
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
    update(state,side) {
      if (step!==state.step || data.power!==state.power) {
        step = state.step;
        start = performance.now();
        elapsed = 0;
      }
      data = {step,limestone:state.limestone,power:state.power};
      turned = side;
      request();
    },
    hopper(event) {
      if (!model?.bins) return;
      const b = canvas.getBoundingClientRect(), ray = new T.Raycaster();
      ray.setFromCamera({x:2*(event.clientX-b.left)/b.width-1,y:1-2*(event.clientY-b.top)/b.height},camera);
      const hit = ray.intersectObjects(model.bins)[0];
      if (!hit) return;
      return hit.point.x<0 ? 1 : -1;
    },
    pause() {
      if (paused) return;
      paused = true;
      elapsed += performance.now()-start;
      cancelAnimationFrame(frame);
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
