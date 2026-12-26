import { shops } from './workshops.js';

const get = s => document.querySelector(s);
const garden = get('#garden'), art = get('#art'), quiz = get('#quiz');
const card = get('#card'), signature = get('#signature'), link = get('#download');
const titles = ['Lọ', 'Chậu', 'Bệ'];
const questions = [
  {
    text:'1.500–1.800 °C có phải là nhiệt độ nóng chảy xác định của thủy tinh?',
    options:['Có','Không'], correct:1,
    hint:'Đó là khoảng nhiệt nung phối liệu. Nhớ lại cách thủy tinh mềm dần khi đun nóng.',
    why:'Thủy tinh là chất rắn vô định hình, không có nhiệt độ nóng chảy xác định.'
  },
  {
    text:'Lớp nào trên chậu gốm là thủy tinh?',
    options:['Lớp men','Lớp màu vẽ'], correct:0,
    hint:'Trong chiếc chậu vừa soi, lớp này phủ lên trên hình vẽ.',
    why:'Men là lớp thủy tinh mỏng phủ trên thân gốm.'
  },
  {
    text:'Vữa đã có xi măng, nước và cát. Cần thêm gì để làm bê tông đúc bệ?',
    options:['Thêm nước','Sỏi hoặc đá nhỏ'], correct:1,
    hint:'Cát là cốt liệu mịn. Hãy tìm cốt liệu thô.',
    why:'Sỏi hoặc đá nhỏ bổ sung cốt liệu thô để tạo bê tông.'
  }
];
let journey, save, samples, generation = 0, notice;
export function warn(text) {
  get('#gardenNotice').textContent = text;
  clearTimeout(notice);
  notice = setTimeout(() => get('#gardenNotice').textContent = '', 4000);
}

function source(i) {
  return samples.includes(titles[i]) ? 'Mẫu' : 'Bạn làm';
}

function progress() {
  const count = journey.answers.filter(Boolean).length;
  get('#progress').textContent = count === 3 ? 'Đã ôn đủ 3 câu!' : 'Chạm từng món để ôn bài · ' + count + '/3';
  for (const [i,b] of [...get('#review').children].entries()) {
    b.textContent = (journey.answers[i] ? '✓ ' : '') + titles[i];
    b.dataset.done = journey.answers[i];
    b.setAttribute('aria-haspopup','dialog');
    const label = document.createElement('small');
    label.textContent = source(i);
    b.append(label);
    b.setAttribute('aria-label', titles[i] + ', ' + label.textContent + (journey.answers[i] ? ', đã ôn' : ', ôn bài'));
    b.onclick = () => ask(i);
  }
}

function ask(i) {
  const q = questions[i];
  get('#topic').textContent = titles[i] + ' · ' + source(i) + ' · Câu ' + (i+1) + '/3';
  get('#prompt').textContent = q.text;
  const feedback = get('#feedback');
  feedback.textContent = '';
  const answers = get('#answers');
  answers.hidden = false;
  for (const [index,b] of [...answers.children].entries()) {
    b.textContent = q.options[index];
    b.onclick = () => {
      if (index !== q.correct) {
        feedback.textContent = q.hint + ' Thử lại nhé!';
        return;
      }
      journey.answers[i] = true;
      save();
      progress();
      feedback.textContent = 'Đúng rồi! ' + q.why;
      answers.hidden = true;
      get('#quiz form button').focus();
    };
  }
  const visit = get('#visit');
  visit.hidden = document.body.classList.contains('presenting');
  visit.textContent = 'Đến xưởng ' + shops[i].title.toLowerCase();
  visit.onclick = () => {
    quiz.close();
    location.hash = shops[i].path;
  };
  quiz.showModal();
}

function pick(i) {
  if (garden.dataset.page === 'result') ask(i);
  else if (!document.body.classList.contains('presenting')) location.hash = shops[i].path;
}

art.onclick = event => {
  if (quiz.open) return;
  const {left,top,width} = art.getBoundingClientRect();
  const x = (event.clientX-left)*1080/width, y = (event.clientY-top)*1080/width;
  if (y > 866 || x < 49 || x > 1031) return;
  if (!art.getContext('2d').getImageData(x,y,1,1).data[3]) return;
  if (y > 669 || (y > 580 && (x < 109 || x > 915 || (x > 430 && x < 574)))) pick(2);
  else if (x < 493 && y > 43) pick(0);
  else if (x >= 493) pick(1);
};

let sill, pieces, photo, flatImage;
const mode = get('#sillMode'), turn = get('#turnSill'), flat = get('#stillLife');
function turnLabel(front) {
  turn.title = front ? 'Đổi góc nhìn' : 'Về góc ban đầu';
  turn.setAttribute('aria-label',turn.title);
}
turn.onclick = () => turnLabel(sill.turn());

export async function showGarden(result, products, state, persist, {destination, demo}) {
  pieces = products;
  journey = state;
  save = persist;
  samples = titles.filter((_,i) => demo || !products[i]);
  const version = ++generation;
  garden.dataset.page = result ? 'result' : 'welcome';
  get('#garden h1').textContent = result ? 'Góc xanh của tớ' : 'Góc xanh lớp mình';
  get('#start span').textContent = destination ? 'Chơi tiếp' : 'Vào xưởng';
  get('#restart').hidden = !destination;
  get('#opening').hidden = get('#riddle').hidden = result;
  get('#brand').hidden = get('#options').hidden = get('#start').hidden = result;
  get('#home').hidden = get('#garden header .route').hidden = !result;
  get('#review').hidden = get('#postcard').hidden = !result;
  const saved = titles.filter(title => !samples.includes(title));
  const label = !saved.length ? 'Ba món mẫu' : !samples.length ? 'Đã lưu cả ba món' :
    'Mẫu: ' + samples.join(', ') + ' · Đã lưu: ' + saved.join(', ');
  if (result) progress();
  else {
    const caption = get('#progress');
    caption.textContent = label;
    if (destination) {
      const next = document.createElement('span');
      next.textContent = 'Tiếp theo · ' + destination;
      caption.append(next);
    } else caption.append(' · Chạm để chọn xưởng');
  }
  get('#sunlight').setAttribute('aria-label', 'Bậu cửa sổ. ' + label);
  art.setAttribute('aria-label', 'Lọ hoa và chậu cây trên bệ bê tông. ' + label);
  art.getContext('2d').clearRect(0,0,1080,910);
  get('#postcard').disabled = true;
  async function drawFlat() {
    if (version !== generation) return;
    sill?.dispose();
    sill = null;
    turn.hidden = true;
    get('#postcard').disabled = true;
    mode.hidden = false;
    mode.textContent = 'Chế độ 2D';
    flat.hidden = false;
    if (!get('#window').hasAttribute('src')) get('#window').src = './window.svg';
    try {
      // Có thể mất WebGL ngay khi đang mở bưu thiếp. Chờ cùng một bản
      // dựng để không chụp canvas trống trước khi hai lớp SVG giải mã xong.
      flatImage = import('./art.js').then(({artwork}) => artwork(products));
      const canvas = await flatImage;
      if (version !== generation) return;
      art.getContext('2d').drawImage(canvas,0,0);
      flatImage = art; // Không giữ thêm canvas 1080 × 910 sau khi đã ghép.
      get('#postcard').disabled = !result;
    } catch {
      if (version === generation) warn('Chưa dựng được tranh. Hãy mở lại góc xanh.');
    }
  }
  flat.hidden = true;
  mode.hidden = false;
  mode.textContent = 'Đang tải bậu cửa sổ…';
  try {
    const { mount } = await import('./sill.js');
    if (version !== generation) return;
    sill = mount(get('#sunlight'), products, pick, drawFlat);
    mode.hidden = true;
    turnLabel(true);
    turn.hidden = false;
    get('#postcard').disabled = !result;
  } catch {
    drawFlat();
  }
}

let currentURL, revision = 0, timer;
function discard() {
  clearTimeout(timer);
  revision++;
  get('#picture').hidden = link.hidden = true;
  get('#picture').removeAttribute('src');
  link.removeAttribute('href');
  get('#openPhoto').removeAttribute('href');
  if (currentURL) URL.revokeObjectURL(currentURL);
  currentURL = null;
}
function preview(saved) {
  discard();
  const id = revision;
  const hint = get('#saveHint');
  hint.textContent = 'Đang tạo ảnh…';
  timer = setTimeout(async () => {
    try {
      const { postcard, artwork } = await import('./art.js');
      if (id !== revision) return;
      if (!photo) {
        try {
          photo = sill ? sill.photograph() : flatImage;
        } catch {
          photo = artwork(pieces);
        }
      }
      const image = await photo;
      if (id !== revision) return;
      const blob = await postcard(image,journey.name.trim(),samples);
      if (id !== revision) return;
      currentURL = URL.createObjectURL(blob);
      get('#picture').src = get('#openPhoto').href = link.href = currentURL;
      get('#picture').hidden = link.hidden = false;
      hint.textContent = (image.height === 1350 ? '' : 'Ảnh 2D. ') +
        (saved ? '' : 'Tên chỉ còn trong tab này. ') + 'Chạm ảnh để mở hoặc nhấn giữ để lưu.';
    } catch {
      if (id === revision) hint.textContent = 'Chưa tạo được ảnh. Đóng rồi thử lại nhé.';
    }
  }, 120);
}
get('#postcard').onclick = () => {
  signature.value = journey.name;
  card.showModal();
  preview(save());
};
function changeName(event) {
  if (event.isComposing) return;
  const name = Array.from(signature.value.normalize('NFC')).slice(0,40).join('');
  if (name !== signature.value) signature.value = name;
  if (journey.name === name) return;
  journey.name = name;
  preview(save());
}
signature.oninput = signature.oncompositionend = changeName;
card.onclose = () => {
  if (card.open) return;
  photo = null;
  discard();
};
export function leaveGarden() {
  generation++;
  photo = pieces = flatImage = null;
  sill?.dispose();
  sill = null;
  mode.hidden = turn.hidden = true;
  discard();
}
