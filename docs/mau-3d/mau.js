// Ba nghiên cứu hình khối cho Xưởng Silicate. Chỉ dùng trong tài liệu duyệt.
import * as T from '../../app/vendor/three/three.module.min.js';
import { block } from '../../app/scene.js';

const { PI,cos,sin }=Math, tau=PI*2;
const v=(...p)=>new T.Vector3(...p);
const style = [
  { back:0xddd4b8, sun:0xffe5b6, fill:0xe4f4ff, ground:0xffc799, dir:[-6,7,3.8],
    ceramic:'#efe8cc', glaze:'#1e4775', stone:'#baab98', glass:0x258974 },
  { back:0xb6c6c2, sun:0xffecd2, fill:0xfff6ed, ground:0xffd9c2, dir:[5,9,4],
    ceramic:'#c55d39', glaze:'#ffdfae', stone:'#d4c69e', glass:0x15869a },
  { back:0x122331, sun:0xffebcf, fill:0xc1d7e9, ground:0xc09670, dir:[-5,7,3.5],
    ceramic:'#103e47', glaze:'#f9ca7e', stone:'#494a45', glass:0xbb600f }
];
function add(parent,obj,x=0,y=0,z=0) {
  parent.add(obj);
  obj.position.set(x,y,z);
  return obj;
}
const group=(parent,...p)=>add(parent,new T.Group(),...p);
const mat=(color,roughness=.87,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
const plain=color=>new T.MeshBasicMaterial({color});
function mesh(parent,geo,m,...p) {
  const obj=add(parent,new T.Mesh(geo,m.isMaterial?m:mat(m)),...p);
  obj.castShadow=obj.receiveShadow=!obj.material.transparent;
  return obj;
}
function box(parent,m,x,y,z,w,h,d,b=.024) {
  return mesh(parent,b?block(w,h,d,Math.min(b,w*.4,h*.4,d*.4)):new T.BoxGeometry(w,h,d),m,x,y,z);
}
const spin=(p,m,profile,x=0,y=0,z=0,n=72)=>mesh(p,
  new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),n,-PI),m,x,y,z);
const tube=(p,m,r,...points)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points),14,r,7),m);
const ring=(p,m,x,y,z,r,t)=>mesh(p,new T.TorusGeometry(r,t,8,72).rotateX(PI/2),m,x,y,z);
function ball(p,m,x,y,z,w,h=w,d=w) {
  const o=mesh(p,new T.SphereGeometry(1,16,10),m,x,y,z);
  o.scale.set(w,h,d);
  return o;
}
function map(w,h,paint) {
  const c=document.createElement('canvas');
  c.width=w; c.height=h;
  paint(c.getContext('2d'),w,h);
  const t=new T.CanvasTexture(c);
  t.colorSpace=T.SRGBColorSpace;
  t.anisotropy=4;
  return t;
}

export function build(i) {
  const s=style[i], B=i===1, C=i===2;
  let seed=597;
  function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  const scene=new T.Scene();
  scene.background=new T.Color(s.back);
  const sun=add(scene,new T.DirectionalLight(s.sun,C?4.3:B?2.25:2.86),...s.dir);
  sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-6,right:6,bottom:-6,top:6,near:.2,far:23});
  sun.shadow.normalBias=.012;
  sun.shadow.bias=-.00022;
  sun.shadow.radius=3;
  scene.add(new T.HemisphereLight(s.fill,s.ground,C?.98:B?1.72:1.56));
  add(scene,new T.DirectionalLight(C?0x8bdaff:0xf5fcff,C?3.9:1.03),4,3,-4);
  const brass=mat(0xc39853,.34,{metalness:.49});
  const shade=map(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,'#170901');g.addColorStop(.52,'#170901aa');g.addColorStop(1,'#17090100');
    c.fillStyle=g;c.fillRect(0,0,128,128);
  });
  function contact(p,x,y,z,w,d,opacity=.63) {
    const m=new T.MeshBasicMaterial({map:shade,transparent:true,opacity,depthWrite:false});
    mesh(p,new T.PlaneGeometry(w,d).rotateX(-PI/2),m,x,y+.004,z).userData.shade=true;
  }
  function flecks(c,w,h,n,tones,size=1) {
    for(let j=0;j<n;j++){
      const x=rnd()*w,y=rnd()*h,r=(.28+rnd()**3)*size;
      c.beginPath(); c.fillStyle=tones[j%tones.length];
      for(let k=0;k<6;k++){
        const a=k*PI/3,rr=r*(.44+rnd()*.9);
        c.lineTo(x+cos(a)*rr,y+sin(a)*rr);
      }
      c.fill();
    }
  }
  // Vẽ vật liệu theo kích thước bề mặt.
  function surface(color,kind='lime') {
    const t=map(512,512,(c,w,h)=>{
      c.fillStyle=color; c.fillRect(0,0,w,h);
      if(kind==='oak'){
        for(let k=0;k<550;k++) {
          const x=rnd()*w,y=rnd()*h,amp=5*rnd();
          c.strokeStyle=k%2?'#51270427':'#ffe9a420'; c.lineWidth=.3+rnd()*2;
          c.beginPath();
          for(let a=-90;a<160;a+=8)c.lineTo(x+a,y+amp*sin((x+a)*.021+y*.06));
          c.stroke();
        }
      } else if(kind==='stone'){
        flecks(c,w,h,1750,C?['#918976','#b88f5b','#212c2d','#363632','#dbc8a9']:
          ['#715447','#96755a','#976652','#d5c7ac','#f9e6c6','#e5ded0'],4.2);
      }
      flecks(c,w,h,30000,['#3519043b','#fff2d433','#331b051f'],1.15);
    });
    t.wrapS=t.wrapT=T.RepeatWrapping;
    return mat(0xffffff,.88,{map:t,bumpMap:t,bumpScale:.012});
  }
  const timber=surface(B?'#b57844':'#a46135','oak');
  const stone=surface(s.stone,'stone');
  function panel(p,m,x,y,z,w,h,d,b=.03,scale=3.7) {
    const o=box(p,m,x,y,z,w,h,d,b);
    const {uv,normal:n,position:q}=o.geometry.attributes;
    for(let j=0;j<q.count;j++){
      uv.setXY(j,(Math.abs(n.getX(j))>.7?q.getZ(j):q.getX(j))/scale+x*.32,
        (Math.abs(n.getY(j))>.7?q.getZ(j):q.getY(j))/scale+z*.3);
    }
    return o;
  }
  // Nét trang trí dành riêng cho chậu mẫu. Khi triển khai, chậu thật phải dùng replay.
  function slip(c,w,h){
    c.fillStyle=s.ceramic;c.fillRect(0,0,w,h);
    for(let j=0;j<230;j++) {
      c.fillStyle=j%2?'#ffe7cc09':'#68321709';
      c.fillRect(0,rnd()*h,w,.8+rnd()*2);
    }
    flecks(c,w,h,26500,['#35190441','#ffffed2e','#3929051c'],1.28);
    c.strokeStyle=c.fillStyle=s.glaze;
    c.lineJoin=c.lineCap='round';
    const line=(path,sz=2)=>{c.lineWidth=sz;c.stroke(new Path2D(path))};
    for(const y of [36,46,105,420,434]){
      c.lineWidth=y===46||y===420?5:2;
      c.beginPath();
      for(let x=0;x<=w;x+=4)c.lineTo(x,y+sin(x*tau/w*4)*1.4+sin(x*tau/w*7)*.76);
      c.stroke();
    }
    function leaf(x,y,a,len,r,opacity=1){
      c.save();c.translate(x,y);c.rotate(a);c.scale(r,len);
      c.globalAlpha=opacity;
      const path=new Path2D('M0 0 Q-1.3 -.36 0 -1 Q1 -.33 0 0');
      c.fill(path);c.globalAlpha=.65;
      c.strokeStyle=s.ceramic;c.lineWidth=.04; c.stroke(new Path2D('M0 -.16 Q-.07 -.35 0 -.78'));
      c.restore();
    }
    c.translate(w/2,0);
    if(B){
      for(let j=-6;j<=6;j++){
        c.save();c.translate(j*w/12,j%2?302:215);
        for(let k=0;k<8;k++)leaf(0,0,k*PI/4,65,32);
        c.beginPath();c.arc(0,0,8,0,tau);c.fill();
        c.restore();
      }
      for(let j=-24;j<=24;j++){
        c.beginPath();c.arc(j*w/48,75,4.5,0,tau);c.fill();
      }
    }else if(C){
      for(let j=-5;j<5;j++){
        c.save();c.translate((j+.5)*w/10,380);
        for(let k=-9;k<=9;k++) {
          const x=k*10;
          line('M0 0 Q'+x*.46+' -140 '+x+' '+(-235+Math.abs(x)*.53),2.2);
        }
        c.beginPath();c.arc(0,-251,6,0,tau);c.fill();c.restore();
      }
    }else{
      for(let j=-2;j<=2;j++){
        c.save();c.translate(j*w/4+22,0);
        line('M-248 391 C-133 376 -131 275 -38 248 Q16 212 32 161',5);
        line('M-100 291 Q-167 307 -199 236 M-40 247 Q58 274 139 206 M-130 332 Q-30 353 58 289',3.4);
        for(const [x,y,r,l,b] of [[-130,327,-1.7,83,53],[-102,293,-.42,88,32],[-63,267,-.98,99,48],[-172,273,.04,91,37],[-187,257,-1.1,65,28],[-17,234,.14,90,39],[15,201,1.03,88,35],[42,251,1.86,85,39],[85,235,.1,64,24],[-65,332,1.91,82,28],[15,316,1.73,90,35],[112,224,1,65,30]])
          leaf(x,y,r,l,b,.51+rnd()*.46);
        for(const [x,y,sz] of [[-173,172,.72],[15,308,1],[147,200,.83]]){
          c.save();c.translate(x,y);c.scale(sz,sz);
          for(let k=-2;k<=2;k++)leaf(0,0,k*.53,76-Math.abs(k)*10,38,.88-Math.abs(k)*.15);
          c.restore();
        }
        c.restore();
      }
    }
  }
  const painted=map(2048,512,slip);
  const porcelain=mat(0xffffff,B?.63:C?.29:.41,{map:painted,vertexColors:true});
  const pot=group(scene,1.07,.46,0);
  const profile=[[0,0],[.62,0],[.685,.013],[.7,.046],[.7,.113],[.68,.127]];
  for(let j=0;j<49;j++){
    const t=j/48;
    profile.push([B?.72+.31*t:C?.695+.24*t+.14*sin(t*PI):.706+.287*t+.138*sin(PI*t)+.002*sin(t*PI*25),.14+1.46*t]);
  }
  const rim=profile.at(-1)[0];
  profile.push([rim+.032,1.624],[rim+.04,1.69],[rim+.02,1.728],[rim-.04,1.736],[rim-.084,1.711],[rim-.09,1.55],[.65,.26],[0,.26]);
  const body=spin(pot,porcelain,profile,0,0,0,B?32:112);
  const {position,uv}=body.geometry.attributes, tint=[];
  for(let j=0;j<position.count;j++) {
    const k=j%profile.length;
    const shade=k>=profile.length-3?.39:k<5?.64:.81+.19*position.getY(j)/1.74;
    tint.push(shade,shade,shade);
    uv.setY(j,k>=profile.length-4?.98:position.getY(j)/1.74);
  }
  body.geometry.setAttribute('color',new T.Float32BufferAttribute(tint,3));
  ring(pot,C?brass:mat(B?0xeeae62:0x9e7449),0,.115,0,.683,.019);
  mesh(pot,new T.CylinderGeometry(rim-.085,rim-.085,.08,56),surface('#513521'),0,1.48,0);
  const greens=[0x467951,0x759844,0x2b6044,0x89a148,0x518558];
  function blade(parent,org,end,width,bend,colour,turn=0) {
    const geo=new T.PlaneGeometry(1,1,B?4:8,B?6:14);
    const q=geo.attributes.position,colors=[];
    const right=v(-end.z,0,end.x).normalize().applyAxisAngle(end.clone().normalize(),turn);
    for(let k=0;k<q.count;k++) {
      const t=.5-q.getY(k),u=q.getX(k)*2,amp=sin(PI*t);
      const a=org.clone().addScaledVector(end,t).addScaledVector(right,width*amp**.77*u);
      a.y+=amp*(bend-Math.abs(u)*width*.36);
      q.setXYZ(k,...a.toArray());
      const c=new T.Color(colour).multiplyScalar(.55+.68*t+.17*amp);
      if(u===0)c.lerp(new T.Color(0xa6b65d),.23);
      colors.push(c.r,c.g,c.b);
    }
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geo.computeVertexNormals();
    mesh(parent,geo,mat(0xffffff,.62,{vertexColors:true,side:T.DoubleSide,flatShading:B}));
  }
  const stemMat=mat(0x5a6734);
  const stalks=[[.02,3.39,.13],[.45,2.69,.13],[-.31,2.87,-.18],[-.51,2.31,.2],[.12,2.24,.69],[.55,2.26,-.4]];
  stalks.forEach(([x,y,z],j)=>{
    const top=v(x,y,z);
    const stalk=[v(.08,1.48,0),v(x*.41,1.94,z*.6),top];
    tube(pot,stemMat,.026,...stalk);
    const curve=new T.CatmullRomCurve3(stalk);
    for(let k=0;k<4;k++){
      const a=k*2.39+j*2.2;
      const L=.57+rnd()*.43;
      const t=1-k*.13;
      blade(pot,curve.getPoint(t),v(L*cos(a),.26-k*.21+rnd()*.22,L*sin(a)),.18+rnd()*.11,.24,greens[(k+j)%5],(rnd()-.5)*1.1);
    }
  });
  const vase=group(scene,-1.26,.46,.07);
  // Kính màu cách điệu. Dải phản chiếu lấy theo pháp tuyến và góc ngắm.
  const glass=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{tint:{value:new T.Color(s.glass)}},
    vertexShader:`
      varying vec3 n,eye;varying float y;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;eye=-p.xyz;y=position.y;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      uniform vec3 tint;varying vec3 n,eye;varying float y;
      void main(){
        vec3 N=normalize(n),V=normalize(eye);
        float edge=pow(1.-max(0.,dot(N,V)),1.55);
        vec3 R=reflect(-V,N);
        vec3 W=(vec4(R,0.)*viewMatrix).xyz;
        float u=atan(W.x,W.z),v=W.y;
        float a=1.-smoothstep(.17,.21,abs(u+.98));
        a*=smoothstep(.016,.026,abs(u+1.));
        a*=smoothstep(-.27,-.21,v)*(1.-smoothstep(.73,.78,v));
        a*=smoothstep(.016,.03,abs(v-.21));
        float b=(1.-smoothstep(.01,.083,abs(u-1.52)))*smoothstep(-.5,.32,v);
        float c=pow(max(0.,dot(W,normalize(vec3(-.7,.5,-.42)))),25.);
        float light=a*.79+b*.81+c*.45;
        float base=smoothstep(.13,.34,y)*(1.-smoothstep(1.95,2.23,y)*.24);
        vec3 color=tint*(.36+max(0.,N.y)*.8+.43*base)*(1.-edge*.83)
             +vec3(.57,.74,.74)*pow(edge,5.)+light*vec3(1.,1.,.89);
        gl_FragColor=vec4(color,clamp(.33+edge*1.38+light+.28*(1.-base),0.,1.));
        #include <colorspace_fragment>
      }`
  });
  const bottle=[[0,0],[.43,0],[.53,.022],[.58,.058],[.617,.1],[.69,.19],[.764,.33],[.8,.5],[.827,.69],[.829,.83],[.803,1],[.748,1.16],[.67,1.29],[.578,1.388],[.443,1.49],[.33,1.57],[.25,1.65],[.194,1.74],[.16,1.89],[.154,2.09],[.163,2.153],[.191,2.18],[.194,2.233],[.176,2.258],[.14,2.26],[.127,2.23],[.122,1.9],[.156,1.74],[.207,1.65],[.408,1.488],[.627,1.29],[.76,1.0],[.79,.83],[.787,.69],[.73,.33],[.55,.136],[.48,.098],[0,.098]];
  spin(vase,glass,bottle,0,0,0,B?24:80).renderOrder=3;
  const lip=mat(s.glass,.19,{transparent:true,opacity:.82});
  ring(vase,lip,0,2.215,0,.166,.038).renderOrder=4;
  ring(vase,lip,0,.066,0,.544,.04);
  const water=mat(C?0xffb538:0x4fa893,.15,{transparent:true,opacity:.44,depthWrite:false});
  spin(vase,water,[[0,.078],[.49,.078],[.645,.2],[.775,.49],[.79,.73],[.777,.94],[0,.94]]).renderOrder=1;
  ring(vase,mat(0xf7ffda,.3,{transparent:true,opacity:.66}),0,.939,0,.772,.008).renderOrder=2;
  const petals=mat(B?0xffb72b:C?0xef9260:0xfffaea,.58,{side:T.DoubleSide});
  const centre=mat(0xe1981d);
  const bouquet=[[-.69,3.29,.16,1],[.01,3.88,-.1,.81],[-.39,3.55,-.37,.61],[.49,3.08,.24,.77],[-.14,2.92,.38,.57]];
  bouquet.forEach(([x,y,z,size],j)=>{
    const a=v(-x*.43,.15,-z*.6),b=v(0,2.22,0),d=v(x*.44,y*.68+.65,z*.52),end=v(x,y,z);
    tube(vase,stemMat,.015,a,v(-x*.07,1.71,-z*.09),b,d,end);
    const f=group(vase,x,y,z);
    f.rotation.set(-.33-rnd()*.54,x*1.05+.1,rnd()*2);
    f.scale.setScalar(size);
    for(let k=0;k<(B?7:11);k++){
      const a=k*tau/(B?7:11);
      const l=group(f);l.rotation.z=a;
      ball(l,petals,0,.169,.02,.079,.164+rnd()*.036,.031).rotation.x=(rnd()-.38)*.9;
    }
    ball(f,centre,0,0,.048,.101,.101,.074);
    for(let k=0;k<12;k++)ball(f,0xffc444,.072*cos(k*.524),.072*sin(k*.524),.105,.018);
    blade(vase,d,v(j%2?.6:-.46,.24,.24),.136,.055,greens[j],.85);
  });
  const base=group(scene);
  panel(base,stone,0,.242,0,5.14,.436,2.56,B?.098:.046,2.02);
  box(base,C?brass:0x7f6046,0,.032,0,4.93,.064,2.36);
  const under=group(base);
  contact(under,0,.46,0,5.6,3.8,.28);
  contact(under,1.07,.46,0,2.36,2.25,.89);
  contact(under,-1.26,.46,.07,1.98,1.92,.86);
  contact(base,.01,0,0,8,4.65,.95);
  for(let k=-2;k<3;k++)contact(base,k*.98,0,0,2.88,3.84,.72);

  function brushes(p,x,y,z) {
    const cup=group(p,x,y,z);
    spin(cup,mat(0x334f52,.45),[[0,0],[.3,0],[.33,.04],[.36,.82],[.35,.875],[.311,.866],[.3,.13],[0,.13]]);
    ring(cup,brass,0,.8,0,.36,.016);
    for(let j=0;j<6;j++){
      const b=group(cup,(rnd()-.5)*.2,.06,(rnd()-.5)*.18);
      b.rotation.z=(j-2.5)*.135;b.rotation.x=(rnd()-.5)*.44;
      const h=1.29+rnd()*.48;
      spin(b,j%2?0xac7133:0x6b3220,[[.026,0],[.043,h]],0,0,0,12);
      spin(b,brass,[[.044,0],[.045,.18]],0,h,0,12);
      spin(b,0x271913,[[.042,0],[.054,.077],[.043,.13],[0,.26]],0,h+.174,0,12);
    }
    contact(cup,0,0,0,1.22,1.18); return cup;
  }
  if(i===0) {
    for(let k=-4;k<5;k++) panel(scene,timber,0,-.132,k*1.18,19,.264,1.177,.019);
    const plaster=surface('#d5b583'), teal=surface('#2d6255');
    panel(scene,plaster,0,4,-3.08,28,16,.27);
    // Cửa chớp đặt lệch một bên bàn. Từng nan có độ dày.
    for(const x of [-4.04,-2.17]){
      panel(scene,teal,x,3.4,-2.67,1.85,7,.21);
      for(const a of [-1,1])panel(scene,teal,x+a*.849,3.4,-2.42,.17,7,.26);
      for(let j=0;j<24;j++)panel(scene,teal,x,.26+j*.302,-2.42,1.52,.336,.112,.014).rotation.x=-.43;
      for(const a of [.26,3.76])panel(scene,teal,x,a,-2.32,1.58,.19,.21);
    }
    panel(scene,timber,-2.85,.177,-2.18,4.19,.35,.57);
    panel(scene,timber,4.78,2.94,-2.28,5.14,.14,1.12);
    for(let k=0;k<6;k++){
      const p=group(scene,2.83+k*.8,3.01,-2.25);
      p.scale.y=.64+rnd()*.84;
      spin(p,[0x96614b,0x5b7160,0xb86948][k%3],[[0,0],[.25,0],[.33,.33],[.32,.46],[.21,.56],[.196,.7],[.22,.74],[.18,.74],[.14,.36],[0,.3]]);
      contact(p,0,0,0,1,1);
    }
    brushes(scene,3.49,0,-.64);
    for(let j=0;j<3;j++){
      spin(scene,j%2?0xa56a48:0xe3ceb1,[[0,0],[.32,0],[.54,.24],[.55,.31],[.52,.32],[.46,.23],[.28,.081],[0,.081]],-3.44,.128*j,0);
    }
    // Nan cửa ngoài khung nhìn đổ bóng lên tường.
    for(let j=0;j<6;j++){
      const o=box(scene,0x292721,-4,5.4,-3+j*1.65,23,.07,.22);
      o.rotation.y=.16;
      o.material.colorWrite=false;o.material.depthWrite=false;
    }
  } else if(B){
    // Sa bàn, chân sàn, tường lửng, kệ mẫu và mái ngói.
    const teal=mat(0x326756), buff=mat(0xf2d59d);
    const floor=box(scene,0xc2d5d4,0,-.76,0,160,.1,160);
    floor.castShadow=false;
    contact(scene,0,-.708,0,12,9,.63);
    box(scene,teal,0,-.4,-.36,6.7,.54,5.03,.12);
    box(scene,buff,0,-.175,-.36,6.77,.15,5.09,.053);
    for(let k=-4;k<=4;k++)panel(scene,timber,0,-.063,k*.55-.36,6.61,.126,.55,.012);
    box(scene,buff,0,1.65,-2.6,6.51,3.31,.32);
    for(let k=-2;k<3;k++){
      box(scene,teal,k*1.52,1.7,-2.31,.12,3.41,.18);
    }
    for(const y of [.2,3.07])box(scene,teal,0,y,-2.27,6.49,.19,.21);
    for(let j=-10;j<=10;j++){
      const roof=group(scene,j*.306,3.45,-2.39);roof.rotation.x=.27;
      box(roof,0xb5452d,0,0,0,.31,.093,1.04);
      mesh(roof,new T.CylinderGeometry(.087,.087,1.07,16),j%2?0xa73c23:0xbd5333,.14,.057,0).rotation.x=PI/2;
    }
    for(const x of [-2.28,2.28]) {
      for(const y of [1.12,2.07]){
        box(scene,timber,x,y,-1.96,1.44,.11,.72);
        for(const a of [-1,1]){
          const p=group(scene,x+.32*a,y+.055,-1.94);
          p.scale.set(.62+rnd()*.28,.52+rnd()*.73,.8);
          spin(p,mat(a>0?0x397f68:y>2?0xe6a357:0xe2b195,.37),[[0,0],[.16,0],[.25,.22],[.25,.36],[.16,.47],[.14,.57],[.16,.61],[.12,.61],[.1,.27],[0,.25]]);
          contact(p,0,0,0,.79,.78);
        }
      }
    }
    brushes(scene,2.83,0,.76).scale.setScalar(.76);
  } else {
    const slate=surface('#1e3037');
    panel(scene,slate,0,-.17,0,44,.34,28);
    panel(scene,surface('#172c37'),0,5,-3.9,46,11,.12);
    const halo=group(scene,-.19,2.21,-3.72);
    mesh(halo,new T.CircleGeometry(3.35,128),mat(0x27505a));
    for(const r of [3.23,3.34])mesh(halo,new T.TorusGeometry(r,.014,8,128),brass,0,0,.024);
    for(const r of [3.18,3.32])ring(scene,brass,0,.003,0,r,.009);
    add(scene,new T.PointLight(0xffbf76,9,5),-2.4,2.4,-1.69);
    add(scene,new T.PointLight(0x85c4ed,5,6),2.8,3.4,.28);
  }
  return {scene,objects:[vase,pot,base],under};
}
