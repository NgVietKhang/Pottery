import { finishingMove } from './cement-draft.js';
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
// Hai trục nghiền có răng quay ngược chiều nhau.
function mill(parent,m,x,y,z) {
  const frame = group(parent,x,y,z);
  const rollers = [];
  for (const s of sides) {
    box(frame,m.iron,0,-.11,s*.67,1.78,.48,.14,.04);
    const roll = group(frame,s*.4,0,0);
    wheel(roll,m.trim,0,0,0,.33,1.3);
    const teeth = beams(roll);
    for (let i=0; i<10; i++) {
      const a = i*PI/5;
      teeth.add(m.dark,.34*sin(a),.34*cos(a),0,.11,.09,1.22,0,-a);
    }
    teeth.build();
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

const deck = .74, beltSpeed = 1.65, clinkerCount = 39;
const rotaryTime = 4.2, pourTime = 2.9, coolTime = 2.12, fallTime = .49;
function stoneRadius(i) {
  return .124+.022*cos(i*4)**2;
}
function releaseTime(i) {
  return .36+(pourTime-.36)*i/(clinkerCount-1);
}
function landingX(i) {
  return 2.19+.052*cos(41*i);
}
function landingZ(i) {
  return (i%3-1)*.35+.026*sin(i*24);
}
function cooledX(i) {
  return landingX(i)-beltSpeed*(pourTime-releaseTime(i));
}
function conveyor(belt,m,raised=false) {
  if (!raised) shadows(belt)(0,.01,0,8.6,2.65,.88);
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
  // Giữ riêng đầu xả vàng để đối chiếu giữa lò và máy nghiền.
  wheel(belt,m.gold,-2.45,.51,.71,.19,.09).name = 'beltEnd';
  const matrix = new T.Matrix4();
  function caps(mat,r,d,z,first) {
    const row = new T.InstancedMesh(new T.CylinderGeometry(r,r,d,40),mat,6-first);
    matrix.makeRotationX(PI/2);
    for (let i=first;i<=5;i++) row.setMatrixAt(i-first,matrix.setPosition(i*.49,.51,z));
    belt.add(row);
  }
  caps(m.steel,.148,.09,.71,-4);
  caps(m.iron,.098,.045,.766,-5);
  const axles = new T.InstancedMesh(new T.BoxGeometry(.12,.035,.028),m.trim,11);
  belt.add(axles);
  bar(m.gold,0,.34,.71,5.35,.064,.11);
  frame.build();
  const tread = new T.InstancedMesh(new T.BoxGeometry(.032,.008,1.27),m.iron,11);
  belt.add(tread);
  return distance=>{
    matrix.makeRotationZ(distance/.2);
    for (let i=-5;i<=5;i++) axles.setMatrixAt(i+5,matrix.setPosition(i*.49,.51,.8));
    axles.instanceMatrix.needsUpdate = true;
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
  const count = clinkerCount;
  const stones = grains(belt,new T.DodecahedronGeometry(1),hot,count);
  const toBelt = new T.Matrix4().copy(belt.matrix).invert().multiply(kiln.matrix);
  const p = point(0,0,0);
  const particles = Array.from({length:count},(_,i)=>{
    const lane = i%3-1;
    const radius = stoneRadius(i);
    const release = releaseTime(i);
    return {lane,radius,release,x:landingX(i),z:landingZ(i)};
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

// Cùng đầu băng, ba làn và thứ tự nhả hạt như ở cửa lò.
// Thạch cao từ phễu nhỏ bên trái rơi xen vào mẻ clinker nguội.
function grinding(parent,m) {
  const shadow = shadows(parent), frame = beams(parent), bar = frame.add;
  shadow(.22,.008,0,5.8,4.2,.84);
  const belt = group(parent,3.55,2.68,0);
  const run = conveyor(belt,m,true);
  // Dành cuối nhịp cho viên cuối cùng rời mép băng và đáp xuống phễu.
  const edge = belt.position.x-2.72, surface = belt.position.y+deck;
  const fallSpan = .22;
  const last = Math.max(...Array.from({length:clinkerCount},(_,i)=>cooledX(i)));
  const travel = (belt.position.x+last-edge)/(1-fallSpan-.02);
  for (const s of sides) {
    for (const x of [1.31,3.55,5.79]) {
      bar(m.blue,x,1.36,s*.54,.16,2.72,.16);
      bar(m.iron,x,.08,s*.54,.35,.16,.34);
    }
    bar(m.concrete,s*1.09,.14,0,.46,.28,2.13);
    bar(m.blue,s*1.09,1.11,0,.32,1.94,1.72);
    bar(m.gold,s*1.09,1.72,0,.34,.12,1.75);
    bar(m.iron,s*1.08,1.51,.89,.33,.44,.15);
    bar(m.trim,s*1.08,1.51,.98,.12,.12,.06);
    bar(m.steel,s*.83,2.55,0,.11,1.24,1.66,0,-s*.18);
    bar(m.blue,s*.83,2.55,.85,.13,1.24,.1,0,-s*.18);
    bar(m.iron,0,2.04,s*.83,1.55,.16,.1);
    bar(m.gold,0,2.13,s*.83,1.61,.05,.11);
  }
  bar(m.iron,0,2.58,-.8,1.69,1.07,.1);
  bar(m.blue,-1.27,2.99,-.5,.15,2.3,.19);
  bar(m.blue,-.89,4.11,-.5,.88,.15,.19);
  const bin = group(parent,-.55,3.58,0);
  drum(bin,m.steel,0,.36,0,.62,.6,.24);
  drum(bin,m.gold,0,.68,0,.65,.12);
  drum(bin,m.dark,0,.742,0,.57,.01);
  drum(bin,m.iron,0,0,0,.247,.19);
  const white = matte(0xfffbe9);
  const stock = mound(bin,white,0,.75,0,.56,.26);
  const machine = group(parent,0,1.52,0);
  machine.scale.setScalar(1.21);
  const rotate = mill(machine,m,0,0,0);
  chute(bar,m,0,1.27,1.06,.04,.61,1.34);
  frame.build();
  const out = tray(parent,m,0,1.86,2.24);
  const powder = mound(out,m.dust,0,.22,0,1,.85);
  powder.name = 'cementPowder';
  const fine = grains(parent,new T.IcosahedronGeometry(1),m.dust,130);
  const dark = [], light = [];
  const gypsumSlots = new Set([5,9,15,22,25,32,36,38,45]);
  // Xếp theo lớp từ đáy lên, giữ hạt sáng ở cả mặt cắt lẫn phía trên.
  for (let j=0;j<48;j++) {
    const layer = Math.floor(j/12), lane = Math.floor(j%12/4)-1;
    const pale = gypsumSlots.has(j);
    const x = (j%4-1.5)*.32+.018*sin(j*7), z = lane*.39+.022*cos(j*19);
    const y = 2.17+layer*.29;
    const i = dark.length;
    const start = pale ? -.55 : belt.position.x+cooledX(i);
    const laneZ = pale ? 0 : landingZ(i);
    const release = pale ? .13+.62*j/48 : (start-edge)/travel;
    (pale ? light : dark).push({x,y,z,start,laneZ,release,layer,r:pale ? .176 : stoneRadius(i)});
  }
  const stone = grains(parent,new T.DodecahedronGeometry(1),matte(0x746d68),dark.length);
  const gypsum = grains(parent,new T.OctahedronGeometry(1),white,light.length);
  return {draw({step},t) {
    const adding = step==='gypsum';
    const load = adding ? t : 1, grind = adding ? 0 : t;
    run(travel*load);
    rotate(2.6*grind);
    stock.scale.y = .26*(1-load);
    stock.visible = load<1;
    function place({x,y,z,start,laneZ,release,layer,r},pale) {
      if (load<release) return pale ? [start,3.98,0,0] : [start-travel*load,surface+r,laneZ,r];
      const fall = clamp((load-release)/fallSpan);
      if (fall<1) return [x+(1-fall)*((pale ? start : edge)-x),
        y+((pale ? 3.56 : surface+r)-y)*(1-fall*fall),laneZ+(z-laneZ)*fall,r];
      // Dồn hai loại hạt vào khe giữa hai trục. Chỉ vỡ khi tới răng nghiền.
      const remaining = layer-grind/.78*4;
      const drop = clamp(-remaining);
      const height = 2.17+Math.max(0,remaining)*.29-.65*drop;
      return [x*(1-clamp(drop*3)),height,z,r*(1-clamp((drop-.29)/.71))];
    }
    stone(i=>place(dark[i],false),grind<.78 ? dark.length : 0).name = 'millClinker';
    gypsum(i=>place(light[i],true),grind<.78 ? light.length : 0).name = 'gypsum';
    const fill = Math.cbrt(clamp((grind-.24)/.76));
    powder.visible = fill>0;
    powder.scale.set(fill,.85*fill,.7*fill);
    fine(i=>{
      const u = (grind-.1-.68*i/129)/.22;
      if (u<0 || u>1) return [0,0,0,0];
      return [.41*sin(i*41),1.21-.61*u-.35*u**4,.12+1.75*u,.038+.013*cos(i)];
    },grind>.1 && grind<1 ? 130 : 0);
  }};
}

// Mở một cung ở vỏ silo để thấy mặt bột và các vạch mức ở cả hai góc.
function packing(parent,m) {
  const tower = group(parent,-.72,0,-.38);
  const shadow = shadows(tower), frame = beams(tower), bar = frame.add;
  shadow(0,.007,0,5.2,4.3,.87);
  for (const x of sides) for (const z of sides) {
    bar(m.blue,x*.96,1.74,z*.74,.16,3.48,.16);
    bar(m.iron,x*.96,.095,z*.74,.38,.19,.38);
    bar(m.gold,x*.96,.36,z*.74,.17,.09,.17);
  }
  drum(tower,m.steel,0,2.83,0,1.26,1.1,.24);
  drum(tower,m.iron,0,2.2,0,.29,.22);
  drum(tower,m.gold,0,2.11,0,.31,.08);
  const cut = .81;
  const wall = new T.LatheGeometry([[1.26,3.36],[1.26,5.16],[1.18,5.16],[1.18,3.36],[1.26,3.36]]
    .map(p=>new T.Vector2(...p)),52,cut,2*(PI-cut));
  mesh(tower,wall,m.blue,0,0,0);
  for (const s of sides) {
    const rail = group(tower);
    rail.rotation.y = s*cut;
    box(rail,m.trim,0,4.26,1.22,.06,1.8,.115);
    for (let i=0;i<7;i++)
      box(rail,m.gold,-s*.089,3.51+i*.24,1.23,i%3 ? .14 : .25,.043,.06);
  }
  drum(tower,m.dark,0,3.34,0,1.29,.16);
  drum(tower,m.gold,0,3.44,0,1.3,.077);
  drum(tower,m.steel,0,5.18,0,1.32,.12);
  // Lưng tối sát thước để góc cao vẫn đọc được mức bột.
  const inset = new T.CylinderGeometry(1.12,1.12,1.75,32,1,true,-cut-.05,2*cut+.1);
  mesh(tower,inset,m.dark,0,4.29,0);
  const fill = drum(tower,m.dust,0,0,0,1.165,1);
  fill.name = 'siloLevel';
  const crest = mound(tower,m.dust,0,0,0,1.16,.2);
  crest.scale.z = 1.16;
  for (let i=0;i<12;i++) {
    const a = i*PI/6;
    bar(m.gold,1.16*cos(a),5.44,1.16*sin(a),.045,.42,.045);
  }
  mesh(tower,new T.TorusGeometry(1.16,.032,8,48).rotateX(PI/2),m.gold,0,5.65,0);
  frame.build();
  const pipe = [point(1.77,.56,-.46),point(1.77,5.18,-.46),point(1.51,5.59,-.46),
    point(-.42,5.59,-.46),point(-.72,5.23,-.46)];
  stem(parent,pipe,.13,m.blue);
  drum(parent,m.iron,1.77,.43,-.46,.21,.45);
  for (const y of [.58,2.64,5.12]) drum(parent,m.gold,1.77,y,-.46,.167,.1);
  const out = tray(parent,m,1.77,.28,2.24);
  const flour = mound(out,m.dust,0,.22,0,1,.85);
  const flow = grains(tower,new T.IcosahedronGeometry(1),m.dust,80);
  const bag = sack(tower);
  const pad = group(tower);
  shadows(pad)(0,.009,0,2.44,1.48,.98);
  return {draw({step},t) {
    const packed = step==='bag';
    const dose = packed ? clamp(t/.65) : 0;
    const lift = packed ? 1 : clamp((t-.18)/.82);
    const level = lift-.46*dose;
    fill.visible = crest.visible = level>0;
    fill.scale.y = 1.32*level;
    fill.position.y = 3.47+.5*fill.scale.y;
    crest.position.y = 3.47+fill.scale.y;
    const left = Math.cbrt(clamp(1-t/.82));
    flour.visible = !packed && left>0;
    flour.scale.set(left,.85*left,.7*left);
    const flowing = packed ? dose<1 : t>.12 && t<.96;
    flow(i=>{
      const u = (i*.618+4*t)%1;
      return [.118*sin(i*17),packed ? 2.08-.35*u : 5.11-(1.64-1.32*level)*u,(packed ? 0 : 1.14)+.032*cos(i),.052];
    },flowing ? 80 : 0);
    bag.visible = pad.visible = packed;
    const move = clamp((t-.69)/.31);
    bag.seal(dose===1);
    bag.scale.set(1.02,1.02,.41+.61*dose);
    bag.rotation.y = -.08*move;
    bag.position.set(.85*clamp((move-.65)/.35),.01,2.26*move);
    pad.position.copy(bag.position);
    pad.scale.z = bag.scale.z;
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
  factoryRoom(scene,materials);
  // Bề rộng, chiều cao cần thấy, độ cao điểm ngắm và độ dốc camera.
  const stages = new Map();
  const prep = [batching,5.94,7.16,2.04,7.65];
  const fire = [rotary,6.48,7.12,2.16,5.75];
  const finish = [grinding,4.85,6.1,1.76,6.8];
  const silo = [packing,6.12,7.12,2.63,4.25];
  const layout = {ratio:prep,crushed:prep,mixed:prep,rotary:fire,clinker:fire,
    cooled:fire,gypsum:finish,powder:finish,silo,bag:silo};
  const duration = {crushed:1380,mixed:990,rotary:rotaryTime*1000,clinker:pourTime*1000,cooled:coolTime*1000,
    gypsum:1750,powder:1950,silo:1700,bag:1600};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let model, data, step, turned, dragging, frame, start, elapsed=0, paused=false, disposed=false;
  let lastWidth, lastHeight;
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
      lastWidth = w;
      lastHeight = h;
      if (t<1) request();
    } catch {
      lost();
    }
  }
  // ResizeObserver cũng báo lần đầu sau khi update đã vẽ đúng cỡ.
  const observer = new ResizeObserver(() => {
    if (lastWidth!==plant.clientWidth || lastHeight!==plant.clientHeight) request();
  });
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
        // Nháp, mốc trình chiếu và nút lùi mở thẳng công đoạn đã chốt.
        const finishing = layout[step]===finish || layout[step]===silo;
        elapsed = finishing && !finishingMove(data?.step,step) ? duration[step] : 0;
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
