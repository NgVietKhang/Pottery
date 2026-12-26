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

function factoryRoom(parent,m) {
  const frame = beams(parent), bar = frame.add;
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
  frame.build();
}

function loadingBay(parent,m,bar) {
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

// Giữ cửa cắt đứng yên. Vành, bu lông và đường mạch lớp lót cùng quay quanh trục z.
const mouth = 2.1, bore = .94, tyre = 1.18, roller = .26;
function drumWall(kiln,m,bar) {
  const wall = steel(0x426864);
  const brick = texture(256,(c,n)=>{
    const g = c.createLinearGradient(0,0,0,n);
    g.addColorStop(0,'#ffeed2');
    g.addColorStop(.38,'#ffb16e');
    g.addColorStop(1,'#7b3b29');
    c.fillStyle = g;
    c.fillRect(0,0,n,n);
    c.fillStyle = '#47190e59';
    for (let j=0;j<8;j++) {
      c.fillRect(0,j*32,n,1.5);
      for (let i=0;i<16;i++) c.fillRect(i*16+j%2*8,j*32,1,32);
    }
  });
  brick.wrapS = T.RepeatWrapping;
  const lining = new T.MeshLambertMaterial({color:0x933821,map:brick,
    side:T.BackSide,emissiveMap:brick});
  // Ba đoạn dùng chung tọa độ vân gạch.
  const start = -.88, end = PI+.17;
  for (const [a,b,cut] of [[-mouth,-1.32,false],[-1.32,.8,true],[.8,mouth,false]]) {
    for (const [r,mat] of [[1.08,wall],[bore,lining]]) {
      const sector = new T.CylinderGeometry(r,r,b-a,48,1,true,cut ? start : 0,cut ? end-start : 2*PI);
      const uv = sector.attributes.uv;
      for (let i=0;i<uv.count;i++) {
        const u = uv.getX(i);
        uv.setXY(i,cut ? (start+u*(end-start))/(2*PI) : u,(a+mouth+uv.getY(i)*(b-a))/(2*mouth));
      }
      mesh(kiln,sector.rotateX(PI/2),mat,0,0,(a+b)/2);
    }
  }
  for (const a of [start,end])
    bar(m.trim,1.01*sin(a),-1.01*cos(a),-.26,.035,.15,2.12,0,a);
  for (const [z,sign] of [[-1.32,1],[.8,-1]]) {
    const face = new T.RingGeometry(bore,1.08,24,1,end-PI/2,2*PI+start-end);
    if (sign<0) face.rotateX(PI).rotateZ(PI+start+end);
    mesh(kiln,face,m.trim,0,0,z);
  }
  for (const s of sides) {
    const rim = new T.RingGeometry(bore,1.08,48);
    if (s<0) rim.rotateY(PI);
    mesh(kiln,rim,m.trim,0,0,s*mouth);
  }
  return (angle,heat)=>{
    brick.offset.x = -angle/(2*PI);
    lining.emissive.setHex(0xff851a).multiplyScalar(heat);
  };
}

function drive(parent,kiln,m,shadow) {
  const turn = group(kiln), bolts = beams(turn), rolls = [];
  turn.name = 'drive';
  const rim = new T.LatheGeometry([[1.075,-.105],[1.15,-.105],[tyre,-.075],
    [tyre,.075],[1.15,.105],[1.075,.105]].map(p=>new T.Vector2(...p)),48).rotateX(PI/2);
  for (const z of [-1.48,.96,-1.95,1.97]) {
    const track = Math.abs(z)<1.8;
    mesh(turn,rim,track ? m.steel : m.gold,0,0,z);
    for (let i=0;i<24;i++) {
      const a = i*PI/12;
      if (z< -1.8) bolts.add(m.iron,tyre*cos(a),tyre*sin(a),z,.105,.11,.18,0,a);
      else bolts.add(m.iron,1.116*cos(a),1.116*sin(a),z+.11,.06,.064,.042,0,a);
    }
    if (!track) continue;
    // Trục con lăn song song trục lò, mặt con lăn tiếp xúc vòng đỡ.
    const drop = Math.sqrt((tyre+roller)**2-.82**2);
    const foot = group(parent);
    foot.position.copy(kiln.localToWorld(point(0,-drop,z)));
    foot.rotation.y = kiln.rotation.y;
    const h = foot.position.y-.33;
    foot.position.y = 0;
    shadow(foot.position.x,.009,foot.position.z,4.2,2.6,.94);
    box(foot,m.concrete,0,h/2,0,2.13,h,.56,.046);
    box(foot,m.iron,0,h,0,2.24,.12,.64);
    box(foot,m.blue,0,.12,0,2.28,.24,.72);
    for (const s of sides) {
      const roll = group(kiln,s*.82,-drop,z);
      wheel(roll,m.iron,0,0,0,roller,.4);
      wheel(roll,m.gold,0,0,.21,.196,.05);
      wheel(roll,m.blue,0,0,.25,.107,.06);
      box(roll,m.trim,0,0,.29,.13,.036,.026);
      rolls.push(roll);
    }
  }
  bolts.build();
  return angle=>{
    turn.rotation.z = angle;
    for (const roll of rolls) roll.rotation.z = -angle*tyre/roller;
  };
}

const deck = .74, beltSpeed = 1.65;
const rotaryTime = 4.2, pourTime = 2.9, coolTime = 2.12, fallTime = .49;
function conveyor(belt,m) {
  shadows(belt)(0,.01,0,8.6,2.65,.88);
  const frame = beams(belt), bar = frame.add;
  for (const x of [-2.24,0,2.24]) {
    bar(m.blue,x,.22,0,.2,.44,1.24);
    bar(m.iron,x,.07,0,.38,.14,1.42);
  }
  box(belt,m.dark,0,deck-.2,0,5.44,.4,1.32,.12);
  for (const s of sides) {
    bar(m.blue,0,.68,s*.69,5.28,.31,.08);
    bar(m.gold,0,.84,s*.69,5.28,.05,.09);
  }
  const axles = [];
  for (let i=-5;i<=5;i++) {
    const x = i*.49;
    wheel(belt,m.steel,x,.51,.71,.148,.09);
    wheel(belt,m.iron,x,.51,.766,.098,.045);
    axles.push(box(belt,m.trim,x,.51,.8,.12,.035,.028));
  }
  bar(m.gold,0,.34,.71,5.35,.064,.11);
  frame.build();
  const tread = new T.InstancedMesh(new T.BoxGeometry(.032,.008,1.27),m.iron,11);
  belt.add(tread);
  const matrix = new T.Matrix4();
  return distance=>{
    axles.forEach(r=>r.rotation.z = distance/.2);
    for (let i=0;i<11;i++)
      tread.setMatrixAt(i,matrix.makeTranslation(2.52-(i*.46+distance)%5.06,deck,0));
    tread.instanceMatrix.needsUpdate = true;
  };
}

function blower(belt,m) {
  const air = group(belt,-2.06,1.74,0);
  const cold = new T.MeshBasicMaterial({color:0x85f4ff});
  box(air,m.blue,-.27,-.8,-.86,.34,1.83,.31,.06);
  wheel(air,m.iron,-.23,0,-.19,.45,1.06);
  wheel(air,m.trim,-.23,0,.34,.33,.06);
  const fan = group(air,-.23,0,.39);
  for (let i=0; i<3; i++) box(fan,m.blue,0,0,0,.11,.61,.05,.02).rotation.z=i*PI/3;
  wheel(air,m.gold,-.23,0,.45,.093,.08);
  drum(air,m.steel,.22,0,0,.23,.53,.33).rotation.z=-PI/2;
  const jets = Array.from({length:5},(_,i)=>{
    const jet = group(air,.5,0,0);
    const y = (i-2)*.106;
    stem(jet,[point(0,y,0),point(.52,y-.04,.06),point(.88,y-.13,.07),
      point(1.16,y*1.28-.54,.07)],.026,cold);
    return jet;
  });
  return (cooling,t)=>{
    air.visible = cooling;
    fan.rotation.z = t*18;
    jets.forEach((jet,i) => jet.scale.x = 1.28+.29*sin(i+t*21));
  };
}

// Một lưới duy nhất từ trong lò qua vành xả tới ba làn trên băng.
// Chỉ bắt đầu rơi khi cả viên đã ra khỏi lò. Chuyển sang hệ băng trước khi tính trọng lực.
function discharge(kiln,belt) {
  const hot = matte(0xad4321);
  const count = 39;
  const stones = grains(belt,new T.DodecahedronGeometry(1),hot,count);
  const toBelt = new T.Matrix4().copy(belt.matrix).invert().multiply(kiln.matrix);
  const p = point(0,0,0);
  const particles = Array.from({length:count},(_,i)=>{
    const lane = i%3-1;
    const radius = .124+.022*cos(i*4)**2;
    const release = .36+(pourTime-.36)*i/(count-1);
    return {lane,radius,release,x:2.19+.052*cos(41*i),z:lane*.35+.026*sin(i*24)};
  });
  const batch = stones(i=>[0,0,0,particles[i].radius]);
  batch.name = 'clinker';
  const matrix = new T.Matrix4();
  return (time,cooling)=>{
    batch.visible = time>0;
    if (!batch.visible) return;
    const warmth = 1-clamp(cooling*1.4);
    hot.emissive.setHex(0xf43a04).multiplyScalar(.23*warmth);
    hot.color.setRGB(.175+.57*warmth,.152-.041*warmth,.14-.128*warmth);
    batch.count = 0;
    for (let i=0;i<count;i++) {
      const stone = particles[i];
      const age = time-stone.release;
      const z = mouth+.155+Math.min(0,age)*2.72;
      if (z<.81) break;
      const lane = stone.lane;
      p.set(-lane*.276,-.69+.065*lane**2+.03*sin(i*6.8),z).applyMatrix4(toBelt);
      const f = clamp(age/fallTime);
      p.x += (stone.x-p.x)*f-beltSpeed*Math.max(0,age-fallTime);
      p.y += (deck+stone.radius-p.y)*(.14*f+.86*f*f);
      p.z += (stone.z-p.z)*f;
      batch.getMatrixAt(i,matrix);
      batch.setMatrixAt(i,matrix.setPosition(p));
      batch.count++;
    }
    batch.instanceMatrix.needsUpdate = true;
  };
}

function rotary(parent,m) {
  const shadow = shadows(parent);
  shadow(.25,.005,.36,8.4,6,.8);
  shadow(.46,.007,.48,6.6,3.7,.72);
  const kiln = group(parent,0,3.12,0);
  kiln.name = 'rotary';
  kiln.rotation.set(.135,.92,0,'YXZ');
  const parts = beams(kiln);
  const glow = drumWall(kiln,m,parts.add);
  const spin = drive(parent,kiln,m,shadow);
  // Máng phối liệu hở, hai gờ thấp ở đầu vào. Đáy máng kết thúc trong lòng lò.
  chute(parts.add,m,0,1.01,.49,-3.24,-.45,-1.75);
  parts.build();
  const feed = grains(kiln,new T.IcosahedronGeometry(1),matte(0xf0ca8f),180);
  const belt = group(parent,0,0,2.48);
  belt.rotation.y = .32;
  belt.updateMatrix();
  const run = conveyor(belt,m), pour = discharge(kiln,belt), blow = blower(belt,m);
  let lastStep, lastPower, offset=0, angle=0, poured=0, startCool;
  return {
    draw({step,power},t) {
      const cooling = step==='cooled', firing = step==='rotary';
      const heat = cooling ? .94*(1-t) : [.17,.94,1.86][power ?? 1];
      if (lastStep!==step || lastPower!==power) {
        if (cooling) startCool = lastStep==='clinker' ? poured : pourTime;
        offset = angle;
        lastStep = step;
        lastPower = power;
      }
      // Nếu bấm khí sớm, hoàn tất đường rơi từ khung vừa vẽ, không nhảy cóc tới cuối băng.
      const remaining = cooling ? pourTime+fallTime-startCool : 0;
      const tail = Math.min(remaining,t*coolTime*Math.max(1,remaining/1.55));
      poured = firing ? 0 : cooling ? startCool+tail : t*pourTime;
      angle = offset+(firing ? rotaryTime*t : cooling ? tail : poured)*1.14;
      spin(angle);
      glow(angle,heat);
      feed(i=>{
        const z = -3.16+((i*.163+angle*.92)%4.18);
        const u = clamp((z+1.75)*2.4);
        const a = .61*sin(i*78)+.14*sin(angle*5+i);
        const x = .34*sin(i*3.77);
        const y = .66-.631*(z+3.24);
        const depth = .82-.12*sin(i*3.8)**2;
        return [x*(1-u)+depth*sin(a)*u,y*(1-u)-depth*cos(a)*u,z,.098];
      },cooling ? 0 : 180);
      pour(poured,cooling ? t : 0);
      run(poured*beltSpeed);
      blow(cooling,t);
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
  let workshop, room;
  // Bề rộng, chiều cao cần thấy, độ cao điểm ngắm và độ dốc camera.
  const stages = new Map();
  const prep = [batching,5.94,7.16,2.04,7.65];
  const fire = [rotary,6.48,7.12,2.16,5.75];
  const finish = [grinding,4.32,4.85,1.72,5.65];
  const silo = [packing,5.8,6.27,2.4,3.25];
  const layout = {ratio:prep,crushed:prep,mixed:prep,rotary:fire,clinker:fire,
    cooled:fire,gypsum:finish,powder:finish,silo,bag:silo};
  const duration = {crushed:1380,mixed:990,rotary:rotaryTime*1000,clinker:pourTime*1000,cooled:coolTime*1000,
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
      const [create,width,height,aim,slope] = layout[step];
      const yard = create===batching, kiln = create===rotary;
      if ((yard || kiln) && !room) {
        room = group(scene);
        factoryRoom(room,materials);
      }
      if (room) room.visible = yard || kiln;
      if (!yard && !kiln && !workshop) {
        workshop = group(scene);
        hall(workshop,materials);
      }
      if (workshop) workshop.visible = !yard && !kiln;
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
      // Ở góc nghiêng đầu băng gần máy hơn, hạ điểm ngắm để thấy cả chân đỡ.
      const y = kiln && turned ? 1.55 : aim;
      const z = yard ? .52 : kiln ? .48 : 0;
      if (kiln) camera.position.set(turned ? -3.42 : 1.05,y+slope+(turned ? 2.25 : 0),10+z);
      else camera.position.set(turned ? -4.7 : yard ? 1.88 : .75,y+slope+(turned ? 2.4 : 0),10+z);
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
