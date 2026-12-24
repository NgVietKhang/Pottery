export const reactions = 'CaCO₃ + SiO₂ → CaSiO₃ + CO₂↑\nNa₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂↑';
export const steps = {
  select: ['Chọn nguyên liệu', 'Chạm vào cả ba khay để lấy nguyên liệu.', 'Nghiền riêng'],
  grind: ['Nghiền riêng', 'Ba loại bột đã nghiền mịn. Trộn đều để có phối liệu đồng nhất.', 'Phối trộn'],
  mix: ['Phối liệu', 'Đưa hỗn hợp đã trộn đều vào lò gạch.', 'Nung phối liệu'],
  heat: ['Nấu thủy tinh', 'Chạm vào bọt CO₂ để xem khí sinh ra từ đâu.', 'Xem phản ứng'],
  gas: ['Bọt khí CO₂', reactions, 'Hạ nhiệt'],
  cool: ['Hạ nhiệt', 'Hạ nhiệt để thủy tinh có độ nhớt thích hợp cho việc tạo hình.', 'Vì sao thổi được?'],
  soft: ['Thủy tinh mềm dần', 'Thủy tinh là chất rắn vô định hình, không có nhiệt độ nóng chảy xác định.', 'Bắt đầu thổi'],
  blow: ['Thổi thủy tinh'],
  review: ['Thử dáng lọ', 'Cắt và mài bóng miệng lọ khi đã ưng dáng.', 'Hoàn thiện lọ'],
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
    const {step, items, product, air} = data;
    if (data.version===1 && order.includes(step) && typeof data.sound==='boolean'
        && Array.isArray(items) && items.every(i => [0,1,2].includes(i))
        && new Set(items).size===items.length && (step==='select' || items.length===3)
        && (['review','saved'].includes(step) ? validAir(air) : air===0)
        && (product===null || (product.finished===true && validAir(product.air)))
        && (step!=='saved' || air===product?.air)) return data;
    report('Nháp lọ bị lỗi. Hãy chọn lại nguyên liệu.');
  } catch {
    report('Không mở được nháp lọ trên máy này.');
  }
  return empty;
}
