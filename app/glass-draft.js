export const reactions = 'CaCO₃ + SiO₂ → CaSiO₃ + CO₂↑\nNa₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂↑';
export const steps = {
  select: ['Chọn nguyên liệu', 'Chạm từng khay để lấy hoặc trả nguyên liệu.', 'Nghiền riêng'],
  grind: ['Nghiền riêng', 'Kéo cối xuống để đổ ba loại bột vào bát chung.', 'Phối trộn'],
  mix: ['Phối liệu', 'Ba loại bột đã trộn đều. Đưa phối liệu vào lò.', 'Đưa vào lò'],
  heat: ['Nấu thủy tinh', 'Tăng công suất để nung phối liệu.', 'Xem phản ứng'],
  gas: ['Bọt khí CO₂', reactions, 'Hạ nhiệt'],
  cool: ['Ủ trước khi tạo hình', 'Còn quá nóng. Giảm công suất để hạ nhiệt.', 'Vì sao thổi được?'],
  soft: ['Vì sao thổi được?', 'Thủy tinh là chất rắn vô định hình, không có nhiệt độ nóng chảy xác định. Khi đun nóng, nó mềm dần.', 'Bắt đầu thổi'],
  blow: ['Thổi thủy tinh'],
  review: ['Thử dáng lọ', 'Khi ưng dáng, cắt và mài bóng miệng lọ rồi cắm hoa.', 'Hoàn thiện lọ'],
  saved: ['Lọ của bạn', 'Đã lưu lọ cho góc xanh. Trên chậu gốm, thủy tinh nằm ở đâu?', 'Sang xưởng gốm']
};
export const order = Object.keys(steps);
export const key = 'silicate.glass';

const validAir = n => Number.isInteger(n) && n >= 1 && n <= 100;
export const blank = () => ({version:1, step:'select', items:[], air:0, product:null, sound:false});
export function load(report) {
  const empty = blank();
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return empty;
    const data = JSON.parse(raw);
    const {step, items, product, air, thermal} = data;
    if (data.version !== 1) throw new Error();
    // Giữ lọ đã lưu ngay cả khi mốc đang làm hỏng.
    if (product?.finished === true && validAir(product.air))
      empty.product = {air:product.air, finished:true};
    if (typeof data.sound === 'boolean') empty.sound = data.sound;
    if (order.includes(step)
        && Array.isArray(items) && items.every(i => [0,1,2].includes(i))
        && new Set(items).size===items.length && (step==='select' || items.length===3)
        && (['review','saved'].includes(step) ? validAir(air) : air===0)
        && (step!=='saved' || air===empty.product?.air)) {
      Object.assign(empty, {step,items,air});
      if (['heat','cool'].includes(step) && ['changing','ready'].includes(thermal))
        empty.thermal = thermal;
      return empty;
    }
    report('Nháp lọ bị lỗi. Hãy chọn lại nguyên liệu.');
  } catch {
    report('Không mở được nháp lọ trên máy này.');
  }
  return empty;
}
