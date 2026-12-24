// Mức nhiệt tương đối cho mô phỏng. Chỉ lưu các mốc, không lưu đồng hồ.
export const cold = () => ({phase:'empty', air:0});

export function readKiln(value) {
  const {phase, air} = value ?? {};
  if ([0,1,2].includes(air) && (['empty','lit'].includes(phase) ||
      (air === 1 && ['ready','holding','cooling'].includes(phase)))) return {phase, air};
  return cold();
}

export function adjust(state, action) {
  const {phase, air} = state;
  if (phase === 'holding' || phase === 'cooling') return state;
  if (action === 'wood' && phase === 'empty') return {phase:'lit', air};
  if (action === 'hold' && phase === 'ready') return {phase:'holding', air};
  if ((action === 1 || action === -1) && air+action >= 0 && air+action <= 2)
    return {phase:phase === 'empty' ? 'empty' : 'lit', air:air+action};
  return state;
}

// Mỗi lần đổi gió đặt lại thời gian ổn định, kể cả khi chỉ đi ngang mức vừa.
export function cycle({phase, air}, reduced) {
  if (phase === 'lit' && air === 1) return {ms:reduced ? 650 : 1500, next:'ready'};
  if (phase === 'holding') return {ms:reduced ? 500 : 2300, next:'cooling'};
  if (phase === 'cooling') return {ms:reduced ? 500 : 2100, next:'fired'};
}

export function reading({phase, air}, progress) {
  if (phase === 'empty') return [0, 'Chưa nhóm lửa', 'Chạm vào đống củi để nhóm lửa.'];
  if (phase === 'cooling') return [.62*(1-progress), 'Đang nguội', 'Chờ chậu nguội rồi soi men.'];
  if (phase === 'holding') return [.62, 'Đang nung', 'Giữ nhiệt để nung chậu.'];
  if (phase === 'ready') return [.62, 'Đủ nhiệt', 'Lửa đã ổn định. Hãy giữ nhiệt.'];
  if (air === 0) return [.25, 'Lửa yếu', 'Mở thêm cửa gió.'];
  if (air === 2) return [.98, 'Lửa quá mạnh', 'Khép bớt cửa gió.'];
  return [.43+.19*progress, 'Đang ổn định', 'Để cửa gió ở mức vừa.'];
}
