import * as T from './vendor/three/three.module.min.js';
import { group, box, drum, steel, grains, sack } from './cement-models.js';
import { daylight, motionBudget, getRenderer, mesh, release, shadows, texture } from './scene.js';
import { matte, point, stem } from './studio.js';

const { PI, sin, cos } = Math;
const sides = [-1,1];
const clamp = n => Math.max(0,Math.min(1,n));

function wheel(parent,mat,x,y,z,r,d) {
  const m = drum(parent,mat,x,y,z,r,d);
  m.rotation.x = PI/2;
  return m;
}
function hall(scene,m) {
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

// Các thanh thép tĩnh cùng vật liệu dùng chung một lưới hộp.
function beams(parent) {
  const parts = new Map();
  return {
    add(mat,x,y,z,w,h,d,rx=0,rz=0) {
      if (!parts.has(mat)) parts.set(mat,[]);
      const matrix = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,0,rz));
      parts.get(mat).push(matrix.scale(new T.Vector3(w,h,d)).setPosition(x,y,z));
    },
    build() {
      const unit = new T.BoxGeometry();
      for (const [mat,matrices] of parts) {
        const batch = new T.InstancedMesh(unit,mat,matrices.length);
        matrices.forEach((matrix,i)=>batch.setMatrixAt(i,matrix));
        parent.add(batch);
      }
    }
  };
}

function loadingBay(parent,m,bar) {
  const wall = matte(0xd6cdba), paint = steel(0x426864);
  const glass = texture(128,(c,n)=>{
    const sky = c.createLinearGradient(0,0,0,n);
    sky.addColorStop(0,'#acd4da');
    sky.addColorStop(.77,'#e2ede5');
    sky.addColorStop(1,'#fff5cf');
    c.fillStyle = sky;
    c.fillRect(0,0,n,n);
  });
  bar(new T.MeshBasicMaterial({map:glass}),0,5.8,-3.45,32,9,.1);
  bar(wall,0,.66,-3.44,32,1.32,.22);
  for (let i=-10; i<=10; i++) {
    const x = i*1.5;
    bar(paint,x,5.7,-3.32,.07,9,.12);
    if (i%3) continue;
    bar(paint,x,5,-3.12,.13,10,.46);
    bar(paint,x,5,-2.91,.32,10,.07);
    bar(m.concrete,x,.32,-3,.52,.64,.66);
    for (const y of [.42,.78]) bar(m.iron,x,y,-2.74,.19,.2,.48);
  }
  for (let i=0;i<6;i++) bar(paint,0,1.32+i*1.6,-3.3,32,.085,.13);
  bar(wall,0,1.22,-3.2,32,.14,.5);
  for (const y of [.42,.78]) {
    drum(parent,y>.5 ? m.gold : m.steel,0,y,-2.5,.085,32).rotation.z = PI/2;
    for (let i=-4;i<=4;i++) {
      drum(parent,m.iron,i*4.5,y,-2.5,.115,.1).rotation.z = PI/2;
    }
  }
  const floor = texture(256,(c,n)=>{
    c.fillStyle = '#c2b7a5';
    c.fillRect(0,0,n,n);
    c.fillStyle = '#a59886';
    c.fillRect(0,0,2,n);
    c.fillRect(0,0,n,2);
    for (let i=0;i<4600;i++) {
      c.fillStyle = i%2 ? '#fff6cb42' : '#705c501e';
      c.fillRect(i*83%n,i*i*157%251,1+i%3,1);
    }
  });
  floor.wrapS = floor.wrapT = T.RepeatWrapping;
  floor.repeat.set(12,8);
  mesh(parent,new T.PlaneGeometry(36,24).rotateX(-PI/2),new T.MeshLambertMaterial({map:floor}),0,0,4);
  const light = texture(512,(c,n)=>{
    c.transform(1,0,-.58,1,0,0);
    c.filter = 'blur(3px)';
    c.fillStyle = '#fff2b8';
    for (let x=0;x<n*2;x+=66) for (let y=0;y<n;y+=99) c.fillRect(x,y,59,88);
  });
  mesh(parent,new T.PlaneGeometry(18,13).rotateX(-PI/2),
    new T.MeshBasicMaterial({map:light,transparent:true,opacity:.42,depthWrite:false}),0,.002,3.1);
  const shadow = shadows(parent);
  for (const x of [-1.28,1.28]) {
    for (const z of [-1.14,.86]) shadow(x+.11,.009,z,4.4,1.24,.94);
    shadow(x+.17,.01,2.48,3.8,2.85,.87);
  }
  shadow(.38,.005,-.22,8.1,5.7,.69);
  for (const s of sides) {
    shadow(s*1.28,.008,.05,3.95,4.2,.8);
    for (const z of [-1.14,.86]) {
      bar(m.concrete,s*1.28,.12,z,2.42,.24,.56);
      bar(m.iron,s*1.28,2.23,z,2.18,.16,.16);
    }
  }
}

// Đáy máng và hai gờ bên cùng dốc từ cửa xả xuống đầu nhận.
function chute(bar,m,x,width,y,z,endY,endZ) {
  const angle = Math.atan2(y-endY,endZ-z);
  const length = Math.hypot(y-endY,endZ-z);
  const cy = (y+endY)/2, cz = (z+endZ)/2;
  bar(m.steel,x,cy,cz,width,.075,length,angle);
  for (const s of sides) {
    bar(m.blue,x+s*width/2,cy+.09*cos(angle),cz+.09*sin(angle),.07,.24,length,angle);
  }
}

function hopper(parent,m,x) {
  const bin = group(parent,x,0,-.64);
  const walls = beams(bin);
  const {add} = walls;
  // Mặt cắt phía trước để nhìn xuyên tới đáy và hai vách nghiêng.
  const back = new T.BoxGeometry(1,1.52,.1);
  const pos = back.attributes.position;
  for (let i=0;i<pos.count;i++) pos.setX(i,pos.getX(i)*(1.9+.4*pos.getY(i)));
  mesh(bin,back,m.iron,0,3.21,-.79);
  // Hai mép nghiêng dẫn vật liệu về khe cấp liệu.
  for (const s of sides) add(m.steel,s*.51,2.52,0,.62,.085,1.54,0,s*.18);
  add(m.dark,0,2.41,0,1.72,.1,1.74);
  add(m.blue,0,2.36,.85,1.76,.17,.09);
  for (const s of sides) {
    const tilt = -s*.193;
    add(m.blue,s*.96,3.22,0,.12,1.56,1.66,0,tilt);
    add(m.trim,s*.96,3.22,.835,.13,1.56,.06,0,tilt);
    add(m.trim,0,4,s*.84,2.34,.09,.12);
    add(m.blue,s*1.11,4,0,.15,.13,1.8);
    add(m.gold,s*1.11,4.074,0,.15,.027,1.8);
    for (let i=0;i<=5;i++) {
      add(m.iron,s*(.82+i*.055),2.54+i*.27,.88,i%5 ? .09 : .13,.032,.04);
    }
  }
  add(m.gold,0,2.49,.85,1.65,.068,.06);
  walls.build();
  return bin;
}

// Một khối thô ứng với một phần trăm mẻ. Xếp xen kẽ từ giữa ra mép.
function rawLoad(bin,clay) {
  const rock = clay ? new T.IcosahedronGeometry(1) : new T.DodecahedronGeometry(1);
  rock.scale(1,.88,clay ? .84 : 1);
  const place = grains(bin,rock,matte(clay ? 0xd46738 : 0xffe7b7),100);
  const cells = Array.from({length:20},(_,j)=>[j%5-2,Math.floor(j/5)-1.5])
    .sort(([a,b],[c,d])=>a*a+b*b-c*c-d*d);
  const batch = place(j=>{
    const k = Math.floor(j/20);
    const [a,b] = cells[j%20];
    return [a*(.31+.021*k)+.04*sin(j*14),2.675+k*.295+.04*cos(j*7),
      b*.36+.04*cos(j*32),.202+.036*sin(j*26)**2];
  });
  return count=>batch.count = count;
}

function batching(parent,m) {
  const frame = beams(parent), bar = frame.add;
  loadingBay(parent,m,bar);
  const grit = new T.IcosahedronGeometry(1);
  const bins = sides.map((s,i) => {
    const x = s*1.28;
    const bin = hopper(parent,m,x);
    const fill = rawLoad(bin,i);
    const ground = matte(i ? 0xcd7046 : 0xf5dcae);
    for (const side of sides) {
      const post = x+side*1.01;
      for (const z of [-1.14,.86]) {
        bar(m.blue,post,1.28,z,.15,2.11,.18);
        bar(m.iron,post,.3,z,.32,.14,.33);
        bar(m.gold,post,.57,z,.17,.13,.2);
      }
      bar(m.blue,post,2.35,-.11,.18,.15,2.19);
      bar(m.blue,post,1.44,1.21,.17,.26,.82);
      bar(m.iron,post,1.53,1.59,.26,.46,.17);
      bar(m.trim,post,1.53,1.69,.105,.105,.05);
      for (const y of [1.39,1.68,2.22]) bar(m.trim,post,y,.975,.069,.069,.065);
      bar(m.steel,post,1.21,-.14,.095,.11,2.57,-.72);
    }
    chute(bar,m,x,1.22,2.27,-.23,2.01,.66);
    const rotate = mill(parent,m,x,1.54,.93);
    chute(bar,m,x,1.06,1.14,.78,.67,1.94);
    const feed = grains(parent,grit,ground,12);
    const dust = grains(parent,grit,ground,56);
    const out = tray(parent,m,x,2.44,1.98);
    const flour = mound(parent,ground,x,.22,2.44,.87,.7);
    const crumbs = grains(parent,grit,ground,140);
    const powder = crumbs(j=>{
      const r = Math.sqrt((j+.5)/140);
      return [.86*r*cos(j*2.4),.7*(1-r)+.02,.69*r*sin(j*2.4),.065];
    });
    powder.position.set(x,.22,2.44);
    return {bin, draw(amount,t,mixed,stir) {
      const progress = clamp(t/.8);
      fill(Math.round(amount*(1-progress)));
      rotate(t);
      const chunks = Math.round(12*amount/100), fines = Math.round(56*amount/100);
      feed(j=>{
        const u = (j/chunks+t*3)%1;
        return [x+.38*sin(j*17),2.35-u*.26,.19+u*.55,.113];
      },t>0 && t<.8 ? chunks : 0);
      dust(j=>{
        const u = (j/fines+t*4)%1;
        return [x+.44*sin(j*2.4)*cos(j*15.7),1.14-.4*u-.27*u**6,.92+1.23*u,.045];
      },t>.08 && t<1 ? fines : 0);
      // Khi trộn, hai phần bột dồn vào giữa khay chung rồi hòa màu.
      const merge = mixed ? clamp(stir*1.5) : 0;
      out.visible = !mixed;
      const scale = Math.cbrt(amount/100*clamp((t-.14)/.86)*(1-merge));
      flour.position.x = powder.position.x = x*(1-merge);
      flour.visible = scale>0;
      flour.scale.set(.87*scale,.7*scale,.7*scale);
      powder.visible = scale>0;
      powder.scale.setScalar(scale);
    }};
  });
  frame.build();
  const combined = tray(parent,m,0,2.44,4.54);
  const blend = mound(combined,matte(0xdab386),0,.22,0,2.12,.72);
  const stir = group(combined,0,.88,0);
  drum(stir,m.steel,0,.24,0,.088,1.15);
  drum(stir,m.gold,0,.82,0,.18,.16);
  box(stir,m.steel,0,0,0,1.21,.11,.11,.02);
  for (const s of sides) box(stir,m.trim,s*.51,-.18,0,.22,.45,.12,.022);
  return {
    bins:bins.map(b=>b.bin),
    draw({step,limestone},t) {
      const mixed = step==='mixed';
      const f = step==='ratio' ? 0 : mixed ? 1 : t;
      bins.forEach((b,i)=>b.draw(i ? 100-limestone : limestone,f,mixed,t));
      combined.visible = mixed;
      blend.scale.y = .72*clamp(t*1.5);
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
  // Hai lượt vẽ cho 64 bu lông cùng quay với trống.
  const bolts = new T.InstancedMesh(new T.BoxGeometry(.04,.068,.09),m.iron,48);
  const caps = new T.InstancedMesh(new T.CylinderGeometry(.044,.044,.036,16).rotateX(PI/2),m.iron,16);
  turn.add(bolts,caps);
  const transform = new T.Matrix4();
  const rings = [-2.13,-1.53,1.29,1.98];
  for (const [i,z] of rings.entries()) {
    const ring = new T.LatheGeometry([[.94,-.09],[1.16,-.09],[1.19,-.06],
      [1.19,.06],[1.16,.09],[.94,.09],[.94,-.09]].map(v=>new T.Vector2(...v)),64);
    mesh(turn,ring.rotateX(PI/2),i===0 || i===2 ? m.gold : m.steel,0,0,z);
    for (let j=0; j<16; j++) {
      const a = j*PI/8;
      transform.makeRotationZ(a);
      if (i===3) caps.setMatrixAt(j,transform.setPosition(1.06*cos(a),1.06*sin(a),z+.1));
      else bolts.setMatrixAt(i*16+j,transform.setPosition(1.19*cos(a),1.19*sin(a),z));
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
  const pixelsFor = motionBudget(820000,210000,105000);
  const renderer = getRenderer('factoryCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-3,3,3,-3,.1,70);
  const materials = {
    iron:steel(0x38434a), dark:matte(0x242833), blue:steel(0x256365),
    gold:steel(0xeda32b), trim:steel(0xd0c7b5), steel:steel(0x89969a),
    concrete:matte(0xab9882), dust:matte(0xbcb7ab)
  };
  daylight(scene);
  scene.background = new T.Color(0xc4dfdf);
  let workshop;
  // Bề rộng, chiều cao cần thấy, độ cao điểm ngắm và độ dốc camera.
  const stages = new Map();
  const prep = [batching,5.94,7.16,2.04,7.65];
  const fire = [rotary,5.97,5.7,1.98,3.65];
  const finish = [grinding,4.32,4.85,1.72,5.65];
  const silo = [packing,5.8,6.27,2.4,3.25];
  const layout = {ratio:prep,crushed:prep,mixed:prep,rotary:fire,clinker:fire,
    cooled:fire,gypsum:finish,powder:finish,silo,bag:silo};
  const duration = {crushed:1380,mixed:990,rotary:4200,clinker:2900,cooled:2120,
    gypsum:760,powder:1510,silo:1600,bag:980};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let model, data, step, turned, dragging, frame, start, elapsed=0, paused=false, disposed=false;
  function request() {
    cancelAnimationFrame(frame);
    if (!paused && !disposed) frame = requestAnimationFrame(draw);
  }
  function draw() {
    const w = plant.clientWidth, h = plant.clientHeight;
    if (!w || !h || !step || paused || disposed) return;
    try {
      const [create,width,height,y,slope] = layout[step];
      const yard = create===batching;
      if (!yard && !workshop) {
        workshop = group(scene);
        hall(workshop,materials);
      }
      if (workshop) workshop.visible = !yard;
      if (!stages.has(create)) {
        const root = group(scene);
        stages.set(create,{root,...create(root,materials)});
      }
      model = stages.get(create);
      for (const stage of stages.values()) stage.root.visible = stage===model;
      const t = reduced.matches || !duration[step] ? 1 :
        clamp((performance.now()-start+elapsed)/duration[step]);
      let scale = Math.max(width/w,height/h)*(turned ? (yard ? 1.15 : 1.09) : 1);
      let shift = 0;
      // Góc cao chiếu mép sau phễu phải tới (2,83 · 2,66) so với tâm.
      // Tránh nút 48 px và chừa 8 px ở mép đối diện trên màn hẹp.
      if (yard && !turned && h/2-2.66/scale<60) {
        scale = Math.max(scale,5.66/Math.max(1,w-68));
        shift = Math.max(0,2.83+(60-w/2)*scale);
      }
      camera.left = shift-w*scale/2;
      camera.right = shift+w*scale/2;
      camera.top = h*scale/2;
      camera.bottom = -camera.top;
      const z = yard ? .52 : 0;
      camera.position.set(turned ? -4.7 : yard ? 1.88 : .75,y+slope+(turned ? 2.4 : 0),10+z);
      camera.lookAt(0,y,z);
      camera.updateProjectionMatrix();
      const pixels = pixelsFor(t<1 || dragging);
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
    update(state,side,moving=false) {
      dragging = moving;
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
