import * as T from '../../app/vendor/three/three.module.min.js';
import { build } from './mau.js';

const data=[
  ['A','Nắng qua chớp','Xưởng thủ công',
   'Gỗ nâu ấm, men ngà vẽ lam và kính xanh rêu. Ánh nắng đi qua từng nan cửa, cắt chéo bức tường sau bàn.',
   'Cảm giác ngồi ngay bên bàn thợ.','Bắt đầu từ góc nhìn ngang tầm tay. Khi vẽ, kéo máy lại sát và để lọ, kệ, cọ ra ngoài vùng đặt nét.',
   'Lọ có cổ hẹp, đáy dày và vệt phản chiếu khung cửa. Xoay nhẹ để thấy vệt sáng trượt qua cành hoa bên trong.',
   'Đường tiện hơi gợn dưới men ngà. Nét chàm đậm nhạt chạy dọc cành lá, tách khỏi hai chỉ mảnh ở miệng.',
   'Bê tông mài điểm vụn đá màu đất. Mép vát nhỏ ăn sáng, chân bệ lùi vào để bóng chạm tách khỏi bàn.',
   'Hợp nhất khi muốn thấy tay nghề. Cần hạ tương phản hậu cảnh lúc vẽ để nét của học sinh nổi rõ.',
   ['#214370','#d5c5a1','#a86338','#376857','#253731']],
  ['B','Xưởng mái ngói','Sa bàn',
   'Nhìn chếch xuống một xưởng thu nhỏ. Mái ngói đỏ, sàn gỗ và kệ men xanh bao quanh ba vật liệu chính.',
   'Nhìn trọn một công đoạn.','Mở ở góc nhìn bao quát. Chọn một món để đưa nó lên gần. Khi làm xi măng, góc này giúp lần theo đường đi của clinker.',
   'Miệng lọ dày, thân chia múi nhẹ. Sắc xanh lạnh và cánh hoa vàng tách lọ khỏi kệ phía sau.',
   'Màu đất nung đi cùng băng hoa sáng. Thành chậu loe, miệng dày và nét lớn giúp đọc được hình từ xa.',
   'Viên kê có góc bo rộng hơn mẫu A. Cốt liệu sáng tạo một mảng ngang, tách ba món khỏi đế sa bàn.',
   'Hợp khi trình chiếu cả quy trình. Trên máy nhỏ cần thu gần vật đang chạm để tránh bấm nhầm kệ.',
   ['#934128','#dc8b40','#efcf96','#326756','#a8bdb9']],
  ['C','Phòng mẫu','Trưng bày vật liệu',
   'Lọ hổ phách và chậu men xanh thẫm nằm trong một vòng sáng. Nền tối để lộ đường viền của kính, men và đá.',
   'Đọc vật liệu qua ánh sáng.','Dùng phản sáng ở vai lọ để thấy độ phồng. Khi soi men, đổi sang ánh sáng trung tính để phân biệt nét vẽ và lớp men.',
   'Kính màu trà, cổ hắt sáng và vòng nước mảnh. Vệt phản chiếu thay đổi theo góc nhìn. Đây là kính cách điệu.',
   'Vân quạt màu mật ong chạy theo mặt cong. Xoay để thấy khác biệt giữa đường trang trí đứng yên và phản sáng.',
   'Bệ bê tông mài sẫm điểm hạt ấm. Đường chỉ màu đồng nằm trên bục trưng bày, tách khỏi mẫu bê tông.',
   'Hợp khi muốn xem gần bề mặt. Máy chiếu lớp sáng dễ làm mất viền tối, cần thử một bản nền sáng.',
   ['#122331','#235059','#678581','#ba762d','#f5ca88']]
];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const canvas=$('canvas'),stage=$('#stage'),alt=$('#alt');
let current=-1, view=0, angle=0, lift=0, drawing, wire=false, comparing=false, pending;
const renderer=canvas.getContext('webgl2',{antialias:true,alpha:false,preserveDrawingBuffer:true})?
  new T.WebGLRenderer({canvas,context:canvas.getContext('webgl2')}):null;
if(renderer){
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
}
const camera=new T.PerspectiveCamera(32,1,.08,120);
const shots=[
  [[0,2.14,0,6.0,6.77,-.19,.235],[0,1.74,-.22,7.52,9.43,.46,.46],[0,2.07,0,6.2,7.12,.14,.19]],
  [[-1.26,1.6,.07,3.1,2.58,-.24,.12]],
  [[1.07,1.39,0,2.77,2.92,.23,.18]],
  [[0,.29,0,3.7,6.64,.31,.48]]
];
function draw(){
  pending=0;
  if(comparing||!drawing||canvas.hidden)return;
  const w=stage.clientWidth,h=stage.clientHeight,ratio=Math.min(2,devicePixelRatio,Math.sqrt((drag?415000:1700000)/(w*h)));
  if(!w||!h)return;
  const width=Math.round(w*ratio),height=Math.round(h*ratio);
  if(canvas.width!==width||canvas.height!==height) renderer.setSize(width,height,false);
  const [x,y,z,hh,ww,az,el]=shots[view][view===0?current:0];
  const a=az+angle,e=Math.max(.06,Math.min(.98,el+lift));
  camera.aspect=w/h;
  const dist=Math.max(hh,ww/camera.aspect)/(2*Math.tan(camera.fov*Math.PI/360));
  camera.position.set(x+dist*Math.sin(a)*Math.cos(e),y+dist*Math.sin(e),z+dist*Math.cos(a)*Math.cos(e));
  camera.lookAt(x,y,z);
  camera.updateProjectionMatrix();
  renderer.render(drawing.scene,camera);
}
function refresh(){if(!pending)pending=requestAnimationFrame(draw)}
function drop(){
  const resources=new Set();
  drawing?.scene.traverse(o=>{
    if(o.geometry)resources.add(o.geometry);
    if(o.material){resources.add(o.material);if(o.material.map)resources.add(o.material.map)}
    if(o.shadow)o.shadow.dispose();
  });
  resources.forEach(r=>r.dispose());
}
function focusAt(n){
  const d=data[current];
  view=n;angle=lift=0;
  if(drawing && drawing.under.visible!==(n!==3)) {
    drawing.under.visible=drawing.objects[0].visible=drawing.objects[1].visible=n!==3;
    renderer.shadowMap.needsUpdate=true;
  }
  $$('.set button').forEach((b,k)=>b.setAttribute('aria-pressed',k===n));
  $('#point h3').textContent=n?['','01  /  Lọ thủy tinh','02  /  Chậu gốm','03  /  Bệ bê tông'][n]:d[4];
  $('#point p').textContent=d[5+n];
  refresh();
}
function change(id){
  const d=data[id];
  comparing=false;
  $('main').hidden=false;$('#all').hidden=true;
  $('#compare span').textContent='So sánh';
  document.body.dataset.id=id;
  $('main h1').textContent=d[1];$('.kicker').textContent='Mẫu '+d[0]+'   /   '+d[2];
  $('#intro').textContent=d[3];$('#trade').textContent=d[9];
  $('.swatch').replaceChildren(...d[10].map(color=>{
    const b=document.createElement('span');b.style.background=color;b.title=color;return b;
  }));
  $$('nav button').forEach((b,k)=>b.setAttribute('aria-pressed',id===k));
  if(id!==current){
    current=id;
    alt.src=images[id];
    alt.alt=d[1]+' · '+d[3];
    if(renderer&&!canvas.hidden){
      drop();
      drawing=build(current);
      renderer.shadowMap.needsUpdate=true;
      applyWire();
    }
  }
  focusAt(view);
  if(canvas.hidden)fallback();
}
const images=['./A.webp','./B.webp','./C.webp'];
for(const [k,d] of data.entries()){
  const tab=document.createElement('button');
  tab.innerHTML='<b>'+d[0]+'</b><span>'+d[1]+'</span>';
  tab.setAttribute('aria-label',d[0]+' · '+d[1]);
  tab.onclick=()=>change(k);
  $('nav').append(tab);
  const b=document.createElement('button');
  b.innerHTML='<img alt="" src="'+images[k]+'"><strong>'+d[0]+' · '+d[1]+'</strong><p>'+d[3]+'</p>';
  b.onclick=()=>{view=0;change(k);window.scrollTo(0,0)};
  $('#row').append(b);
}
function fallback(){
  canvas.hidden=true;alt.hidden=false;
  $('.bar').hidden=true;$('#help').textContent='Đang xem ảnh chụp vì WebGL2 không khả dụng.';
  focusAt(0);
}
$('#compare').onclick=()=>{
  if(comparing){change(current);return}
  comparing=true;document.body.dataset.id=0;
  $('#compare span').textContent='Xem riêng';
  $('main').hidden=true;$('#all').hidden=false;
  $$('nav button').forEach(b=>b.setAttribute('aria-pressed','false'));
};
function applyWire(){
  if(renderer)renderer.shadowMap.needsUpdate=true;
  drawing?.objects.forEach(g=>g.traverse(o=>{
    if(o.isMesh&&!o.userData.shade)o.material.wireframe=wire;
  }));
  $('#wire').setAttribute('aria-pressed',wire);
  refresh();
}
$('#wire').onclick=()=>{wire=!wire;applyWire()};
$$('.set button').forEach((b,k)=>b.onclick=()=>focusAt(k));
function move(a,b=0){
  angle=Math.max(-.92,Math.min(.92,angle+a));lift=Math.max(-.38,Math.min(.6,lift+b));refresh();
}
$('#left').onclick=()=>move(-.24);
$('#right').onclick=()=>move(.24);
$('#reset').onclick=()=>focusAt(view);
let drag;
canvas.onpointerdown=e=>{
  if(!e.isPrimary)return;
  drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove=e=>{
  if(!drag||!e.isPrimary)return;
  move((drag[0]-e.clientX)*.006,(e.clientY-drag[1])*.005);
  drag=[e.clientX,e.clientY];
};
canvas.onlostpointercapture=()=>{drag=null;refresh()};
window.onkeydown=e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(['1','2','3'].includes(e.key))change(+e.key-1);
  if(e.target!==canvas)return;
  const dir={ArrowLeft:[-.16],ArrowRight:[.16],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];
  if(dir){e.preventDefault();move(...dir)}
};
canvas.addEventListener('webglcontextlost',fallback);
new ResizeObserver(refresh).observe(stage);
if(!renderer)canvas.hidden=true;
change(0);
