export const steps = {
  ratio: ['Phối nguyên liệu', 'Chỉnh về khoảng 80% đá vôi và 20% đất sét.', 'Nghiền nhỏ'],
  crushed: ['Nghiền nhỏ', 'Đá vôi và đất sét đã được nghiền nhỏ.', 'Phối trộn'],
  mixed: ['Phối liệu', 'Hai loại bột đã trộn đều. Đưa phối liệu vào lò quay.', 'Nung trong lò quay'],
  clinker: ['Tạo clinker', 'Lò quay tạo clinker ở khoảng 1.450 °C. Đóng bao được chưa?', 'Bật khí làm nguội'],
  cooled: ['Làm nguội clinker', 'Chưa thể đóng bao. Sau khi làm nguội bằng khí nén, cần nghiền clinker với thạch cao.', 'Thêm thạch cao'],
  gypsum: ['Thêm thạch cao', 'Nghiền clinker cùng thạch cao để tạo xi măng.', 'Nghiền mịn'],
  powder: ['Bột xi măng', 'Đây mới là xi măng. Đưa bột mịn vào silo để bảo quản.', 'Chuyển vào silo'],
  silo: ['Silo xi măng', 'Xi măng được giữ trong silo trước khi đóng bao.', 'Đóng bao'],
  bag: ['Đóng bao', 'Xi măng đã đóng bao. Mang một bao sang bàn trộn để đúc bệ.', 'Sử dụng xi măng'],
  use: ['Trộn vữa', 'Trộn xi măng với nước và cát.', 'Trộn đều'],
  mortar: ['Vữa hay bê tông?', 'Bạn đã trộn được vữa! Cần thêm gì để tạo bê tông?'],
  concrete: ['Bê tông', 'Sỏi là cốt liệu thô. Xi măng, nước, cát và sỏi hoặc đá nhỏ tạo thành bê tông.', 'Đổ vào khuôn'],
  poured: ['Đổ khuôn', 'Bê tông còn ướt. Hãy tua nhanh để xem quá trình đóng rắn.', 'Tua nhanh đóng rắn'],
  curing: ['Tua nhanh', 'Bê tông đông kết rồi cứng dần.', 'Bỏ qua'],
  hard: ['Bê tông đã cứng', 'Sau khi tua nhanh, bệ đã đủ cứng để tháo khuôn.', 'Nhấc khuôn'],
  base: ['Bệ bê tông', 'Bệ đã sẵn sàng để đặt lọ và chậu.', 'Lưu cho góc xanh'],
  saved: ['Bệ của bạn', 'Đã lưu bệ cho góc xanh.', 'Đúc bệ mới']
};
export const order = Object.keys(steps);
export const key = 'silicate.cement';
export const inRange = n => Math.abs(n - 80) <= 3;

export const blank = () => ({version:1, step:'ratio', limestone:55, retry:false, sound:false, product:null});
export function load(report) {
  const empty = blank();
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return empty;
    const data = JSON.parse(raw);
    const {step, limestone, product, retry} = data;
    if (data.version === 1 && order.includes(step) && typeof data.sound === 'boolean'
        && typeof retry === 'boolean' && (!retry || step === 'mortar')
        && Number.isInteger(limestone) && limestone >= 0 && limestone <= 100
        && (step === 'ratio' || inRange(limestone))
        && (product === null || (product.cast === true && product.pattern === 1))
        && (step !== 'saved' || product)) return data;
    report('Nháp bệ bị lỗi. Hãy chọn lại tỉ lệ.');
  } catch {
    report('Không mở được nháp bệ trên máy này.');
  }
  return empty;
}
