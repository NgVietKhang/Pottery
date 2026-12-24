import * as T from './vendor/three/three.module.min.js';
import { block, mesh, texture } from './scene.js';

// Cùng hai đoạn Bézier của lọ đã hoàn thiện trong vase.js, quy về chân y = 0.
function profile(air, blowing) {
  const r = 44+103*air/100, n = 19+7*air/100, h = 340, y = h*.61;
  const path = new T.Path();
  path.moveTo(n,0);
  path.bezierCurveTo(n-5,y*.52,r*.87,y*.16,r,y*.86);
  path.bezierCurveTo(r*1.09,y*1.25,r*.84,h,blowing ? 0 : r*.42,h);
  const wall = path.getPoints(blowing ? 16 : 24).reverse().map(p => new T.Vector2(p.x*.0075,(h-p.y)*.0075));
  const outline = [new T.Vector2(0,0), ...wall];
  const neck = n*.0075;
  outline.push(new T.Vector2(neck+.04,2.57), new T.Vector2(neck-.025,2.57));
  for (const p of wall.slice().reverse()) outline.push(new T.Vector2(Math.max(0,p.x-.034),.072+p.y*.97));
  outline.push(new T.Vector2(0,.072));
  const shell = new T.LatheGeometry(outline,blowing ? 48 : 80,-Math.PI);
  return {shell, neck, wall, count:outline.length};
}

export function bottle(air, blowing=false) {
  const group = new T.Group();
  const {shell,neck,wall,count} = profile(blowing ? 0 : air, blowing);
  // Hai biên dạng cùng số đỉnh. Nội suy ngay trên GPU, không cấp phát lại khi giữ.
  if (blowing) {
    const wide = profile(100,true).shell;
    for (const name of ['position','normal']) shell.morphAttributes[name] = [wide.attributes[name]];
  }
  // Các dải sáng hẹp phản chiếu khung cửa trên thành cong. Mép kính đậm hơn.
  const colors = [], normal = shell.attributes.normal;
  for (let i=0; i<normal.count; i++) {
    const edge = (1-Math.abs(normal.getZ(i)))**2;
    const t = Math.floor(i/count)/shell.parameters.segments;
    const v = shell.attributes.position.getY(i);
    const streak = (Math.abs(t-.36)<.019 && v>.76 && v<2.04) ||
      (Math.abs(t-.604)<.01 && v>1.05 && v<1.78);
    const c = new T.Color(0x41d5c8).lerp(new T.Color(0x006664),edge);
    if (streak) c.set(0xfffcea);
    colors.push(c.r,c.g,c.b,streak ? .74 : .24+.7*edge);
  }
  shell.setAttribute('color',new T.Float32BufferAttribute(colors,4));
  const glass = new T.MeshPhongMaterial({
    vertexColors:true, transparent:true, depthWrite:false, side:T.DoubleSide, specular:0xffffff, shininess:56
  });
  const body = mesh(group,shell,glass,0,0,0);
  body.renderOrder = 2;
  if (blowing) {
    group.userData.inflate = value => {
      body.morphTargetInfluences[0] = value/100;
      group.scale.y = .51+.49*Math.sqrt(value/100);
      group.position.y = -2.565*group.scale.y;
    };
    group.userData.inflate(air);
    return group;
  }
  const rim = new T.MeshPhongMaterial({color:0x3cbfb3, specular:0xffffff, shininess:20});
  mesh(group,new T.TorusGeometry(neck,.036,10,48).rotateX(Math.PI/2),rim,0,2.565,0);
  const water = wall.filter(p => p.y < 1.31).map(p => new T.Vector2(p.x-.04,.08+p.y*.94));
  const top = water.at(-1);
  water.push(new T.Vector2(0,top.y));
  mesh(group,new T.LatheGeometry(water,64),
    new T.MeshPhongMaterial({color:0x0eaaa5,transparent:true,opacity:.54,depthWrite:false}),0,0,0).renderOrder = 1;
  mesh(group,new T.TorusGeometry(top.x,.012,6,64).rotateX(Math.PI/2),
    new T.MeshBasicMaterial({color:0xd8ffec}),0,top.y,0);
  return group;
}

export function slab(pattern) {
  // Dữ liệu khuôn 2D hiện chỉ có vân sỏi số 1.
  if (pattern !== 1) throw new Error('Không có mẫu bệ này.');
  const chips = texture(512,(ctx,n) => {
    let seed = pattern;
    const random = () => (seed = seed*16807%2147483647)/2147483647;
    ctx.fillStyle = '#d3bdae';
    ctx.fillRect(0,0,n,n);
    for (let i=0; i<5200; i++) {
      const x = n*random(), y = n*random(), r = (i<450 ? 8 : 2)*random();
      ctx.fillStyle = ['#806b60','#fff2d9','#ae826a','#9c897b','#f3ddc8'][i%5];
      ctx.beginPath();
      for (let k=0; k<5; k++) {
        const a = k*1.257+i, size = r*(.5+random());
        ctx.lineTo(x+size*Math.cos(a),y+size*Math.sin(a));
      }
      ctx.fill();
    }
  });
  chips.wrapS = chips.wrapT = T.RepeatWrapping;
  const geo = block(5.9,.72,2.95,.09);
  const {position:p,normal,uv} = geo.attributes;
  for (let i=0; i<p.count; i++) {
    const u = Math.abs(normal.getX(i))>.8 ? p.getZ(i) : p.getX(i);
    const v = Math.abs(normal.getY(i))>.8 ? p.getZ(i) : p.getY(i);
    uv.setXY(i,u*.32,v*.32);
  }
  geo.translate(0,.36,0);
  return new T.Mesh(geo,new T.MeshLambertMaterial({map:chips}));
}
