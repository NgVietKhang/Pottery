import { cold } from './kiln.js';
import { example } from './patterns.js';

const get = s => document.querySelector(s);
const panel = get('#presenter'), jump = get('#jump'), pause = get('#pauseShow');
const back = get('#previous'), forward = get('#forward'), reveal = get('#reveal');
const line = get('#keyPoint'), invite = get('#invite');
// Gói sao chép sang máy cục bộ hoặc đường dẫn khác cũng không phát mã cho lớp.
const qr = invite.querySelector('img');
const here = new URL(location.href);
here.search = here.hash = '';
function updateInvite() {
  const opening = !panel.hidden && jump.value === 'intro' && line.hidden;
  if (opening && invite.dataset.student === here.href && !qr.hasAttribute('src'))
    qr.src = './student.svg';
  invite.hidden = !opening || !qr.naturalWidth;
}
qr.addEventListener('load', updateInvite);
qr.addEventListener('error', updateInvite);
const clock = seconds => Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0');

// Mốc nói (giây), xưởng, các bước cùng một ý, tiêu đề, câu hỏi, câu chốt.
const full = [
  [0, '', '', 'Mở bài', 'Trên chậu gốm, thủy tinh nằm ở đâu?', 'Hãy giữ dự đoán đến khi soi chậu sau nung.'],
  [30, 'thuy-tinh', 'select grind mix', 'Chuẩn bị mẻ', 'Cần lấy những gì để nấu lọ hoa?', 'Nghiền riêng cát trắng, soda và đá vôi rồi trộn đều.'],
  [50, 'thuy-tinh', 'heat gas', 'Nung phối liệu', 'Vì sao trong lò có bọt khí?', 'Ở 1.500–1.800 °C, đá vôi và soda phản ứng với SiO₂, giải phóng CO₂.'],
  [70, 'thuy-tinh', 'cool soft', 'Hạ nhiệt', 'Vì sao cần hạ nhiệt trước khi thổi?', 'Hạ xuống khoảng 700–1.200 °C để thủy tinh có độ nhớt thích hợp.'],
  [85, 'thuy-tinh', 'blow review saved', 'Thổi lọ', 'Vì sao có thể thổi thủy tinh thành lọ?', 'Thủy tinh vô định hình, mềm dần khi đun nóng và không có nhiệt độ nóng chảy xác định.'],
  [110, 'gom', 'water knead clean smooth', 'Chuẩn bị đất', 'Làm thế nào để đất dẻo và sạch sạn?', 'Trộn đất sét với nước, nhào kĩ rồi loại tạp chất.'],
  [130, 'gom', 'shape dry', 'Tạo dáng', 'Ngoài bàn xoay, còn cách nào tạo hình?', 'Có thể nặn tay hoặc dùng khuôn. Làm khô thân chậu trước khi vẽ.'],
  [150, 'gom', 'draw', 'Đóng dấu hoa sen', 'In sen lên chậu. Ta vẽ trước hay sau khi tráng men?', 'Trong xưởng này, ta vẽ trên thân đã khô rồi mới tráng men.'],
  [170, 'gom', 'glaze preview firing', 'Tráng men và nung', 'Sau khi phủ men, chậu còn cần qua bước nào?', 'Nung chậu ở nhiệt độ cao. Hoa văn nằm dưới lớp men.'],
  [195, 'gom', 'fired inspect done', 'Soi lớp men', 'Kéo kính qua hoa văn. Lớp nào là thủy tinh?', 'Men gốm là lớp thủy tinh mỏng phủ trên thân gốm.'],
  [220, 'xi-mang', 'ratio crushed mixed', 'Phối nguyên liệu', 'Đá vôi hay đất sét chiếm phần lớn?', 'Nguyên liệu thô gồm khoảng 80% đá vôi và 20% đất sét.'],
  [235, 'xi-mang', 'clinker rotary cooled gypsum', 'Tạo clinker', 'Hạt vừa ra khỏi lò quay đã đóng bao được chưa?', 'Nung ở khoảng 1.450 °C tạo clinker. Cần làm nguội bằng khí nén rồi nghiền với thạch cao.'],
  [255, 'xi-mang', 'powder silo bag use', 'Bột xi măng', 'Nghiền clinker nguội với thạch cao thu được gì?', 'Ta thu được bột xi măng, đưa vào silo để bảo quản rồi đóng bao.'],
  [275, 'xi-mang', 'mortar concrete', 'Vữa hay bê tông?', 'Muốn đúc bệ bê tông, vữa còn thiếu gì?', 'Thêm sỏi hoặc đá nhỏ để bổ sung cốt liệu thô.'],
  [290, 'xi-mang', 'poured curing hard base saved', 'Đúc bệ', 'Khi nào có thể nhấc khuôn?', 'Bê tông đông kết rồi cứng dần. Xưởng tua nhanh quá trình này.'],
  [310, 'goc-xanh', '', 'Góc xanh', 'Giơ tác phẩm lên nào! Ai tìm được đủ ba vật liệu?', 'Lọ bằng thủy tinh, chậu gốm phủ men và bệ bê tông có xi măng làm chất kết dính.']
].map(([time,path,group,title,question,answer]) => ({time,path,steps:group.split(' '),title,question,answer}));
const quickTimes = {intro:0, blow:15, draw:50, fired:75, mortar:105, 'goc-xanh':140};
const cueId = cue => cue.steps[0] || cue.path || 'intro';
const short = full.filter(cue => cueId(cue) in quickTimes)
  .map(cue => ({...cue, time:quickTimes[cueId(cue)]}));
const stages = {
  select:'Phối liệu', heat:'Nung', cool:'Hạ nhiệt', blow:'Thổi',
  water:'Đất', shape:'Dáng', draw:'Vẽ', glaze:'Men', fired:'Soi',
  ratio:'Phối liệu', clinker:'Lò', powder:'Bột', mortar:'Vữa', poured:'Bệ'
};

function sequence(route, cue) {
  const track = get('#sequence');
  track.replaceChildren();
  track.hidden = !stages[cueId(cue)];
  if (track.hidden) return;
  for (const item of route) {
    if (!stages[cueId(item)] || (route === full && item.path !== cue.path)) continue;
    const label = document.createElement('span');
    label.textContent = route === short && cueId(item) === 'mortar' ? 'Thêm sỏi' : stages[cueId(item)];
    if (item === cue) label.setAttribute('aria-current', 'step');
    if (track.childElementCount) track.append(' → ');
    track.append(label);
  }
}

// Dựng trạng thái đầu mỗi mốc, giữ dáng lọ và các nét đã làm trong lượt mẫu.
function prepare(shops, cue, quick, step = cue.steps[0]) {
  const [vase,pot,base] = shops.map(s => s.data);

  if (cue.path === 'thuy-tinh') {
    Object.assign(vase, {step, items:step === 'select' ? [] : [0,1,2]});
    delete vase.thermal;
    if (vase.air) vase.product = {air:vase.air,finished:true};
    vase.air = ['review','saved'].includes(step) ? 92 : 0;
    if (step === 'saved') vase.product = {air:vase.air, finished:true};
  }
  if (cue.path === 'gom') {
    delete pot.spot;
    delete pot.kiln;
    if (step === 'firing') pot.kiln = cold();
    const kneads = ['water','knead'].includes(step) ? 0 : 3;
    Object.assign(pot, {step, kneads, stones:!kneads || step === 'clean' ? [0,1,2] : []});
    if (step === 'draw' && quick) pot.tool = 'lotus';
    if (['glaze','fired'].includes(cueId(cue)) && !pot.actions.length) pot.actions = structuredClone(example.actions);
  }
  if (cue.path === 'xi-mang') {
    delete base.power;
    delete base.mix;
    if (step === 'rotary') base.power = 0;
    if (step === 'use') base.mix = [];
    if (step === 'saved') base.product = {cast:true, pattern:1};
    Object.assign(base, {step, limestone:step === 'ratio' ? 55 : 80, retry:false});
  }
  if (step === 'done' || cue.path === 'goc-xanh') {
    pot.product = {shape:pot.shape, actions:structuredClone(pot.actions.length ? pot.actions : example.actions), glazed:true, fired:true};
  }
  if (cue.path === 'goc-xanh') {
    vase.product = {air:vase.air || vase.product?.air || 92, finished:true};
    base.product = {cast:true, pattern:1};
  }
}

export function presentation(shops, display, exit) {
  let route, index, paused, start, elapsed, interval;
  const modes = panel.querySelectorAll('[data-minutes]');
  const active = () => !panel.hidden;
  const current = () => shops.find(s => s.path === route[index].path);
  const elapsedLabel = get('#elapsed');
  function tick() {
    const value = clock(Math.floor((elapsed+performance.now()-start)/1000));
    if (elapsedLabel.textContent !== value) elapsedLabel.textContent = value;
  }
  function suspend() {
    if (!interval) return;
    elapsed += performance.now()-start;
    clearInterval(interval);
    interval = null;
    current()?.module?.pause();
    get('main:not([hidden])').inert = true;
  }
  function resume() {
    if (paused || interval || !active() || document.hidden || get('#handbook[open]')) return;
    get('main:not([hidden])').inert = false;
    current()?.module?.unpause?.();
    start = performance.now();
    tick();
    interval = setInterval(tick, 250);
  }
  function togglePause() {
    paused = !paused;
    if (paused) suspend();
    else resume();
    pause.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
    jump.disabled = paused;
    for (const b of modes) b.disabled = paused;
    bounds();
  }
  function bounds() {
    back.disabled = paused || index === 0;
    forward.disabled = paused || index === route.length-1;
  }
  function showLine(show) {
    line.hidden = !show;
    reveal.textContent = show ? 'Ẩn câu chốt' : 'Hiện câu chốt';
    reveal.setAttribute('aria-expanded', show);
    updateInvite();
  }
  reveal.onclick = () => showLine(line.hidden);
  function label(i) {
    index = i;
    const cue = route[i];
    const n = shops.indexOf(current());
    const until = route[i+1]?.time ?? (route === short ? 180 : 360);
    get('#windowTime').textContent = clock(cue.time)+'–'+clock(until);
    get('#chapter').textContent = (n < 0 ? cue.title : '0'+(n+1)+' · '+shops[n].title)+' · Bài mẫu';
    jump.selectedIndex = i;
    sequence(route,cue);
    get('#position').textContent = (i+1)+' / '+route.length;
    get('#questionLine').textContent = cue.question;
    line.textContent = cue.answer;
    showLine(false);
    get('#cue').scrollTop = 0;
    bounds();
  }
  function visit(i, step) {
    if (paused || !route[i]) return;
    current()?.module?.pause();
    prepare(shops,route[i],route === short,step);
    label(i);
    display(route[i].path);
    (forward.disabled ? back : forward).focus({preventScroll:true});
  }
  function change(routeList, path = '', step = '') {
    if (interval) current()?.module?.pause();
    route = routeList;
    index = 0;
    jump.replaceChildren();
    for (const b of modes) b.setAttribute('aria-pressed', (+b.dataset.minutes === 3) === (route === short));
    let group;
    for (const cue of route) {
      const shop = shops.find(s => s.path === cue.path);
      if (shop && group?.label !== shop.title) {
        group = document.createElement('optgroup');
        group.label = shop.title;
        jump.append(group);
      }
      const option = new Option(clock(cue.time)+' · '+cue.title, cueId(cue));
      (shop ? group : jump).append(option);
    }
    const i = route.findIndex(c => c.path === path && c.steps.includes(step));
    visit(i < 0 ? 0 : i, i < 0 ? undefined : step);
    elapsed = 0;
    start = performance.now();
    tick();
  }
  // Khi dùng nút thật của xưởng, lời dẫn theo bước đang diễn ra.
  const observer = new MutationObserver(() => {
    const shop = current();
    if (!shop) return;
    const i = route.findIndex(c => c.path === shop.path && c.steps.includes(shop.data.step));
    if (i >= 0 && i !== index) label(i);
  });
  function begin(path, step) {
    for (const shop of shops) {
      shop.sample = shop.blank();
      shop.module?.useSample(true);
      observer.observe(get(shop.root), {attributes:true, attributeFilter:['data-step']});
    }
    document.body.classList.add('presenting');
    panel.hidden = false;
    index = 0;
    paused = false;
    pause.textContent = 'Tạm dừng';
    jump.disabled = false;
    for (const b of modes) b.disabled = false;
    change(full,path,step);
    resume();
  }
  function end() {
    if (!active()) return;
    suspend();
    observer.disconnect();
    get('main:not([hidden])').inert = false;
    panel.hidden = true;
    updateInvite();
    document.body.classList.remove('presenting');
    for (const shop of shops) {
      shop.sample = null;
      shop.module?.useSample(false);
    }
  }
  for (const b of modes) b.onclick = () => {
    if (b.getAttribute('aria-pressed') !== 'true') change(+b.dataset.minutes === 3 ? short : full);
  };
  pause.onclick = togglePause;
  jump.onchange = () => visit(jump.selectedIndex);
  back.onclick = e => { if (e.detail < 2) visit(index-1); };
  forward.onclick = e => { if (e.detail < 2) visit(index+1); };
  get('#exitShow').onclick = exit;
  // Để khay bút và các công cụ trong cảnh xử lý phím trước.
  window.addEventListener('keydown', e => {
    if (!active() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey ||
        get('dialog[open]') || e.target.matches('input, textarea, select, [contenteditable]')) return;
    if (e.key === 'Escape') exit();
    else if (['p','c'].includes(e.key.toLowerCase())) {
      e.preventDefault();
      if (!e.repeat) (e.key.toLowerCase() === 'p' ? pause : reveal).click();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      if (!e.repeat) visit(index + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  return {active, begin, end, suspend, resume, paused:() => active() && paused, context:() => ({path:route[index].path, step:current()?.data.step}),
    nextShop:() => visit(route.findIndex((c,i) => i > index && c.path !== route[index].path))};
}
