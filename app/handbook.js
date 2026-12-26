import { shops } from './workshops.js';
import { reactions } from './glass-draft.js';

// Mỗi trang có một hình nhỏ, một ý chính và phần đọc thêm tự mở.
const pages = {
  soda: ['Thủy tinh thường',
    '<path fill="#48c7bd" d="M49 11h22v26c0 10 20 15 20 33q0 17-31 17T29 70c0-18 20-23 20-33Z"/><path fill="none" stroke="white" stroke-width="6" d="M57 21v18Q54 49 44 56l-3 9"/><path fill="#acf4e7" d="M45 8h30v9H45z"/>',
    'Thủy tinh thường chứa khoảng 75% SiO₂, còn có Na₂O, CaO và phụ gia.',
    'Thành phần và nguyên liệu', [
      'Đó là thành phần của thủy tinh đã làm ra. Khi chuẩn bị mẻ, ta lấy cát trắng (SiO₂), soda (Na₂CO₃) và đá vôi (CaCO₃).',
      'Thủy tinh thường trong suốt, dễ tạo hình nhưng chịu lực và chịu nhiệt kém. Ta dùng làm kính cửa sổ, chai lọ và bóng đèn.'
    ]],
  heat: ['Nấu thủy tinh',
    '<path fill="#e37948" d="M17 82V51a43 43 0 0 1 86 0v31Z"/><path fill="#713633" d="M31 82V52a29 29 0 0 1 58 0v30Z"/><path fill="#ffb135" d="M45 82Q28 66 57 46l3 14 12-23Q93 80 72 82"/><path d="M17 51h14m58 0h14M60 8v15M29 20l10 12m52-12L81 32"/>',
    'Khi nung phối liệu ở 1.500–1.800 °C, đá vôi và soda phản ứng với SiO₂, giải phóng CO₂.',
    'Nếu mẻ có K₂CO₃', ['Chỉ khi dùng potassium carbonate (K₂CO₃) mới xét thêm phản ứng này.', '<span class="equations">K₂CO₃ + SiO₂ → K₂SiO₃ + CO₂↑</span>'], reactions],
  blow: ['Thổi lọ',
    '<path stroke-width="8" d="M9 15 67 56"/><path fill="#58c9b7" d="M52 51q10-5 9-14c13 12 23-4 39 8a23 23 0 0 1-31 34C58 70 65 63 52 51Z"/><path stroke="#fff" fill="none" stroke-width="5" d="M74 51q14-5 22 2"/>',
    'Thủy tinh là chất rắn vô định hình, mềm dần khi nóng và không có nhiệt độ nóng chảy xác định.',
    'Vì sao có thể thổi tạo hình?', [
      'Khi đun nóng, thủy tinh mềm dần rồi thành chất lỏng nhớt. Trong xưởng, sau khi nấu, ta hạ nhiệt xuống khoảng 700–1.200 °C để có độ nhớt thích hợp.',
      'Có thể thổi, kéo, cán hoặc ép rồi cắt và mài bóng để hoàn thiện.'
    ]],
  safe: ['Kính an toàn',
    '<path fill="#98deed" d="M12 19 76 8v65L12 85Z"/><path fill="#faac48" d="M20 19 84 8v65L20 85Z"/><path fill="#b0edef" d="M28 19 92 8v65L28 85Z"/><path fill="none" d="m57 14 8 23-21 17 8 26m13-43 27 18M44 54l-16-7"/>',
    'Kính nhiều lớp có lớp xen giữa hai tấm kính giúp giữ các mảnh vỡ.',
    'Kính tôi khác gì?', ['Gia nhiệt rồi làm nguội nhanh trong không khí giúp kính tôi bền hơn kính thường. Khi vỡ, kính tôi tạo mảnh có cạnh tù. Kính an toàn được dùng cho cửa và kính xe.']],
  special: ['Borosilicate và pha lê',
    '<path fill="#fff" d="M24 10h21v30l19 36q3 7-5 7H10q-8 0-5-7l19-36Z"/><path fill="#47b6aa" d="M17 57h35l10 22H7Z"/><path fill="#8bddec" d="M67 45 78 30h26l11 15-24 33Z"/><path fill="none" d="M67 45h48M91 78l-8-33 8-15 9 15-9 33"/>',
    'Borosilicate chứa B₂O₃, chịu nhiệt tốt hơn thủy tinh thường. Pha lê chứa PbO, lấp lánh, dễ vỡ và chịu nhiệt kém.',
    'Thành phần và ứng dụng', [
      'Thủy tinh borosilicate gồm SiO₂, B₂O₃, Na₂O và Al₂O₃. Có thể dùng làm dụng cụ thí nghiệm và đồ bếp.',
      'Pha lê gồm SiO₂, PbO, K₂O, Na₂O, ZnO và Al₂O₃. Có thể dùng làm đồ trang trí và lăng kính.'
    ]],
  clay: ['Thân gốm',
    '<path fill="#ec9b5f" d="M17 24h86L88 79q-28 10-56 0Z"/><ellipse fill="#984b30" cx="60" cy="24" rx="43" ry="10"/><path fill="none" stroke="#ffdf9b" stroke-width="6" d="m32 39 8 33"/>',
    'Thân gốm có thành phần chính là SiO₂ và Al₂O₃. Gốm cứng, giòn, cách điện và chịu nhiệt.',
    'Từ đất sét đến đồ gốm', [
      'Nhào đất sét với nước, loại tạp chất, tạo hình rồi làm khô. Trong xưởng này, ta vẽ trên thân khô, tráng men rồi nung ở nhiệt độ cao.',
      'Gốm chống mài mòn, bền hóa học và không có từ tính. Gạch, ngói và đồ sứ đều thuộc nhóm sản phẩm gốm.'
    ]],
  glaze: ['Men gốm',
    '<path fill="#da8253" d="m12 45 96-16v30L12 79Z"/><path fill="#fff3db" d="m12 35 96-16v20L12 55Z"/><path fill="none" stroke="#164fb9" stroke-width="6" d="M15 45q14-20 29-5t29-5 30-5"/><path fill="#80efef" fill-opacity=".76" d="m12 21 96-16v16L12 37Z"/>',
    'Men là lớp thủy tinh mỏng phủ trên thân gốm. Ở chậu này, hoa văn nằm dưới men.',
    'Các chất trong men có vai trò gì?', [
      'SiO₂ tạo nền men. Al₂O₃ tăng độ nhớt. Oxide kim loại kiềm hoặc kiềm thổ hạ nhiệt độ nóng chảy của hỗn hợp men.',
      'Oxide kim loại chuyển tiếp có thể tạo màu cho men. Ngoài vẽ dưới men, còn có cách vẽ trên men sau khi tráng men và nung.'
    ]],
  kiln: ['Sản xuất xi măng',
    '<path fill="#a2b4bb" d="M12 50V14h64v56H12Z"/><ellipse fill="#647881" cx="76" cy="42" rx="25" ry="28"/><ellipse fill="#ff9b25" cx="76" cy="42" rx="17" ry="20"/><path d="M30 14v56m9-56v56"/><g fill="#6f6159"><circle cx="78" cy="58" r="9"/><circle cx="95" cy="68" r="9"/><circle cx="79" cy="76" r="8"/></g>',
    'Nung phối liệu trong lò quay ở khoảng 1.450 °C tạo clinker. Cần làm nguội clinker bằng khí nén rồi nghiền mịn với thạch cao mới có xi măng.',
    'Từ nguyên liệu đến đóng bao', [
      'Nguyên liệu thô gồm khoảng 80% đá vôi (chủ yếu CaCO₃) và 20% đất sét. Nghiền nhỏ và phối trộn trước khi nung.',
      'Thành phần xi măng được biểu diễn theo các oxide chính CaO, SiO₂, Al₂O₃ và Fe₂O₃. Bột xi măng được giữ trong silo rồi đóng bao.'
    ]],
  mortar: ['Vữa và bê tông',
    '<path fill="#b0a79a" d="M9 35 79 22l31 16v34L39 85 9 68Z"/><path fill="#f1dac0" d="M9 35 79 22l31 16-71 14Z"/><path fill="#90897f" d="M9 35 39 52v33L9 68Z"/><path stroke-width="6" d="m52 65 6-2m18 4 3-1m13-14 6-1m-32-16 3 1"/>',
    'Xi măng, nước và cát tạo vữa. Trong ví dụ đúc bệ, thêm cốt liệu thô như sỏi hoặc đá nhỏ để làm bê tông.',
    'Vai trò của xi măng', ['Xi măng là chất kết dính. Trộn với nước, xi măng tạo hỗn hợp sệt, đông kết rồi cứng dần. Khi đã cứng, vật liệu vẫn bền dưới nước.']],
  craft: ['Nghề Việt Nam',
    '<path fill="#fff0cf" d="M44 12h32q-8 20 7 28c21 14 13 33-2 43H39C24 73 16 54 37 40q15-8 7-28Z"/><path fill="none" stroke="#1856aa" stroke-width="5" d="M46 23h28M36 75h48M27 54q16-16 33 0t33 0M30 62q13-16 30 0t30 0"/>',
    'Thợ thổi thủy tinh thủ công ở miền Bắc nung chảy thủy tinh vụn, dùng hơi thổi tạo hình rồi ủ nguội.',
    'Ba làng gốm và một nhà máy', [
      'Bát Tràng nổi tiếng với men lam, men rạn và men ngọc. Ví dụ sứ Bát Tràng được nung ở khoảng 1.200 °C.',
      'Chu Đậu nổi bật với những hoa văn dân gian tinh xảo vẽ dưới men.',
      'Ở Bàu Trúc, nghệ nhân Chăm trộn đất sét với cát, nặn tay không dùng bàn xoay và nung lộ thiên bằng rơm, củi.',
      'Nhà máy Xi măng Hải Phòng, khởi công cuối thế kỉ XIX, là ví dụ sản xuất công nghiệp quy mô lớn với lò quay.'
    ]]
};

function context(path, step) {
  if (path === 'thuy-tinh') {
    if (['mix','heat','gas'].includes(step)) return 'heat';
    return ['select','grind'].includes(step) ? 'soda' : 'blow';
  }
  if (path === 'gom') return ['water','knead','clean','smooth','shape','dry','draw'].includes(step) ? 'clay' : 'glaze';
  if (path === 'xi-mang') return ['ratio','crushed','mixed','rotary','clinker','cooled','gypsum','powder','silo','bag'].includes(step) ? 'kiln' : 'mortar';
  return path === 'goc-xanh' ? 'craft' : 'soda';
}

// Chỉ gắn quan sát vào trang của thao tác đang dở, không mang sang mục khác.
const observations = {
  select:'Trong khay có cát trắng, soda và đá vôi.',
  grind:'Mỗi nguyên liệu được nghiền trong một cối riêng.',
  mix:'Ba loại bột đã được trộn đều.',
  heat:'Hãy quan sát bọt khí khi tăng công suất lò.',
  gas:'Những bọt nổi lên trong lò chứa khí CO₂.',
  cool:'Trước khi thổi, cần hạ nhiệt để thủy tinh có độ nhớt thích hợp.',
  soft:'Ở khoảng 700–1.200 °C, thủy tinh trong xưởng đã có thể tạo hình.',
  blow:'Khi thổi, bầu thủy tinh nở theo lượng hơi.',
  review:'Lượng hơi làm thay đổi dáng lọ.',
  water:'Thêm nước để nhào đất sét.',
  knead:'Khối đất dẻo dần khi nhào.',
  clean:'Nhặt sạn để loại tạp chất trong đất.',
  smooth:'Đất đã sạch sạn và sẵn sàng để tạo hình.',
  shape:'Trên bàn xoay, cùng một khối đất có thể tạo hai dáng chậu.',
  dry:'Thân chậu cần khô trước khi vẽ.',
  draw:'Nét vẽ nằm trên thân chậu khô, trước khi phủ men.',
  glaze:'Khi vuốt, lớp men phủ dần lên hình vẽ.',
  preview:'Chậu đã phủ men còn cần nung ở nhiệt độ cao.',
  firing:'Củi và gió làm thay đổi ngọn lửa trong mô phỏng.',
  fired:'Soi mặt chậu để tìm lớp phủ bên ngoài hoa văn.',
  inspect:'Từ ngoài vào trong là lớp men, hoa văn rồi đến thân gốm.',
  done:'Trên chậu đã nung, lớp men phủ bên ngoài hoa văn.',
  ratio:'Khoảng 80% đá vôi và 20% đất sét là tỉ lệ nguyên liệu thô.',
  crushed:'Đá vôi và đất sét được nghiền nhỏ trước khi trộn.',
  mixed:'Phối liệu đã sẵn sàng vào lò quay.',
  rotary:'Lò quay nung phối liệu để tạo clinker.',
  clinker:'Hạt nóng vừa ra lò là clinker, chưa thể đóng bao xi măng.',
  cooled:'Khí nén làm nguội clinker trước khi nghiền.',
  gypsum:'Thạch cao được đưa vào cùng clinker đã nguội.',
  powder:'Sau khi nghiền mịn với thạch cao, ta thu được bột xi măng.',
  silo:'Bột xi măng được bảo quản trong silo.',
  bag:'Bao vừa đóng chứa xi măng, chưa có nước và cát.',
  use:'Để có vữa, cần đủ xi măng, nước và cát.',
  mortar:'Thêm nước vào vữa vẫn còn thiếu cốt liệu thô.',
  concrete:'Sỏi trong khay là cốt liệu thô của bê tông.',
  poured:'Bê tông vừa đổ cần thời gian để cứng lại.',
  curing:'Xưởng đang tua nhanh quá trình đông kết và đóng rắn.',
  hard:'Bệ đã đủ cứng để tháo khuôn.',
  base:'Xi măng kết dính các hạt cát và sỏi trong bệ.'
};
const diagrams = {
  glaze:'Thân khô → Vẽ → Tráng men → Nung',
  kiln:'Phối liệu → Nung → Clinker → Làm nguội → Nghiền với thạch cao → Xi măng',
  mortar:'Xi măng + nước + cát → Vữa\nVữa + sỏi → Bê tông'
};

const get = s => document.querySelector(s);
const book = get('#handbook'), menu = get('#pageList'), page = get('#page');
for (const [id,[title]] of Object.entries(pages)) menu.add(new Option(title,id));
const previous = get('#prevPage'), next = get('#nextPage');
let origin, step, shop;
function returnToStep() {
  menu.value = origin;
  read(menu.selectedIndex);
  page.focus({preventScroll:true});
}
function read(i) {
  menu.selectedIndex = i;
  const [topic, sketch, idea, heading, notes, equations] = pages[menu.value];
  // Trong xưởng 01, kể cả khi lật trang, chỉ đưa phản ứng của mẻ đã chọn.
  const batch = shop?.path === 'thuy-tinh' && menu.value==='heat';
  const here = menu.value === origin;
  // Hai xưởng cùng dùng tên bước saved. Không lấy tiêu đề cảnh cũ khi đang tải.
  const observation = shop && step === 'saved'
    ? (shop.path === 'thuy-tinh' ? 'Lượng hơi khi thổi quyết định dáng lọ.' : observations.base)
    : observations[step];
  const title = shop && get(shop.root).dataset.step === step
    ? get(shop.root+' h1').textContent : shop?.title;
  const diagram = diagrams[menu.value];
  const lead = !shop ? '' : here
    ? '<h3></h3><p class="observation">'+observation+'</p>'
    : '<button class="round" id="returnStep">← Về bước đang làm</button>';
  page.innerHTML = `
    <div class="bookLead">
      <svg viewBox="0 0 120 94" aria-hidden="true" stroke="#222e34" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <ellipse fill="#b1744244" stroke="none" cx="61" cy="83" rx="54" ry="8"/>${sketch}
      </svg>
      ${lead}
      <p>${idea}</p>
    </div>
    ${diagram ? '<p class="diagram">'+diagram+'</p>' : ''}
    ${equations ? `<details ${here && step === 'gas' ? 'open' : ''}>
      <summary>Phản ứng trong mẻ đang xét</summary>
      <p class="equations">${equations}</p></details>` : ''}
    ${batch ? '<details><summary>Vì sao có bọt khí?</summary><p>Cả hai phản ứng đều sinh ra CO₂. Khí thoát ra tạo thành bọt trong mẻ.</p></details>'
      : `<details><summary>${heading}</summary>${notes.map(text => '<p>'+text+'</p>').join('')}</details>`}`;
  if (shop && here) {
    const heading = page.querySelector('h3');
    heading.textContent = title;
    heading.hidden = title === topic;
  } else if (shop) get('#returnStep').onclick = returnToStep;
  page.scrollTop = 0;
  get('#folio').textContent = (i+1)+' / '+menu.length;
  previous.disabled = i === 0;
  next.disabled = i === menu.length-1;
}
previous.onclick = () => read(menu.selectedIndex-1);
next.onclick = () => read(menu.selectedIndex+1);
menu.onchange = () => read(menu.selectedIndex);

export function addBooks(open, close) {
  for (const header of document.querySelectorAll('header, #showTop')) {
    const button = get('#bookButton').content.firstElementChild.cloneNode(true);
    header.insertBefore(button, header.querySelector('#sound, [id$=Sound]'));
    button.onclick = () => {
      const current = open();
      step = current.step;
      shop = shops.find(s => s.path === current.path);
      origin = context(current.path,step);
      menu.value = origin;
      read(menu.selectedIndex);
      button.focus({preventScroll:true});
      book.showModal();
    };
  }
  book.onclose = close;
}
