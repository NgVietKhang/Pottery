export const steps = {
  ratio: ['Định lượng nguyên liệu', 'Nguyên liệu thô gồm khoảng 80% đá vôi và 20% đất sét.', 'Nghiền nhỏ'],
  crushed: ['Nghiền nhỏ', 'Đá vôi và đất sét đã nhỏ hơn. Trộn đều hai loại bột.', 'Phối trộn'],
  mixed: ['Phối liệu', 'Phối liệu đã trộn đều. Khởi động trống quay để nung.', 'Khởi động lò quay'],
  rotary: ['Lò quay công nghiệp', 'Tăng công suất để nung ở khoảng 1.450 °C.', 'Nung tạo clinker'],
  clinker: ['Tạo clinker ở ≈ 1.450 °C', 'Hạt clinker vừa ra lò còn nóng. Đóng bao được chưa?', 'Bật khí làm nguội'],
  cooled: ['Làm nguội clinker', 'Khí nén làm nguội clinker. Cần thêm thạch cao trước khi nghiền.', 'Thêm thạch cao'],
  gypsum: ['Thêm thạch cao', 'Hạt trắng là thạch cao. Nghiền cùng clinker đã nguội.', 'Nghiền mịn'],
  powder: ['Bột xi măng', 'Nghiền mịn clinker với thạch cao tạo ra bột xi măng.', 'Chuyển vào silo'],
  silo: ['Silo xi măng', 'Silo chứa bột xi măng. Quan sát mức bột khi đóng bao.', 'Đóng bao'],
  bag: ['Đóng bao', 'Mức bột trong silo hạ xuống. Bao chứa bột xi măng.', 'Sử dụng xi măng'],
  use: ['Bàn trộn vữa', 'Chọn xi măng, nước và cát cho vào khay.', 'Trộn vữa'],
  mortar: ['Vữa hay bê tông?', 'Xi măng, nước và cát tạo thành vữa. Cần thêm gì để đúc bệ?'],
  concrete: ['Bê tông', 'Sỏi hoặc đá nhỏ là cốt liệu thô. Kéo khay về phía khuôn.', 'Đổ khuôn'],
  poured: ['Bê tông trong khuôn', 'Tua nhanh quá trình đông kết và cứng dần.', 'Tua nhanh đóng rắn'],
  curing: ['Đang đóng rắn', 'Tua nhanh quá trình đông kết và cứng dần.', 'Xem kết quả'],
  hard: ['Bê tông đã cứng', 'Bệ đã đủ cứng để tháo khuôn.', 'Tháo khuôn'],
  base: ['Bệ bê tông', 'Bệ đã sẵn sàng để đặt lọ và chậu.', 'Lưu cho góc xanh'],
  saved: ['Bệ của bạn', 'Đã lưu bệ cho góc xanh.', 'Đúc bệ mới']
};
export const curingTime = 2200;
export const ingredients = ['cement','water','sand'];
export const ready = mix => ingredients.every(item => mix.includes(item));
export const order = Object.keys(steps);
// Chỉ diễn lại đường vật liệu khi tiến một bước trong khâu hoàn thiện.
export const finishingMove = (from,step) => ['gypsum','powder','silo','bag'].includes(step)
  && order[order.indexOf(step)-1]===from;
export const key = 'silicate.cement';
export const inRange = n => Math.abs(n - 80) <= 3;

export const blank = () => ({version:1, step:'ratio', limestone:55, retry:false, sound:false, product:null});
export function load(report) {
  const empty = blank();
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return empty;
    const data = JSON.parse(raw);
    if (data?.version !== 1) throw new Error();
    const {step, limestone, sound, product, retry, power, mix} = data;
    const validProduct = product?.cast === true && product.pattern === 1;
    if (validProduct) empty.product = {cast:true, pattern:1};
    if (typeof sound === 'boolean') empty.sound = sound;
    if (!order.includes(step) || !Number.isInteger(limestone) || limestone < 0 || limestone > 100
        || (step !== 'ratio' && !inRange(limestone)) || (step === 'saved' && !validProduct)) {
      report('Nháp bệ bị lỗi. Hãy chọn lại tỉ lệ.');
      return empty;
    }
    Object.assign(empty,{step,limestone,retry:step === 'mortar' && retry === true});
    if (step === 'rotary') empty.power = [0,1,2].includes(power) ? power : 0;
    if (step === 'use') {
      empty.mix = ingredients.filter(item => Array.isArray(mix) && mix.includes(item));
    }
    const damaged = mix !== undefined && (!Array.isArray(mix) || mix.length !== empty.mix?.length);
    if (damaged || product !== null && !validProduct || typeof sound !== 'boolean'
        || typeof retry !== 'boolean' || retry !== empty.retry || power !== empty.power)
      report('Đã khôi phục phần hợp lệ của nháp bệ.');
  } catch {
    report('Không mở được nháp bệ trên máy này.');
  }
  return empty;
}
