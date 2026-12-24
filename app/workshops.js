import * as vase from './glass-draft.js';
import * as pot from './draft.js';
import * as base from './cement-draft.js';

// Đọc nháp một lần. Chỉ nhập mã dựng cảnh và gắn sự kiện khi thực sự vào xưởng.
function workshop(path, root, title, draft, open) {
  let warning;
  const student = draft.load(text => { warning = text; });
  return {
    path, root, title, student, warning, open, blank:draft.blank, key:draft.key,
    get data() { return this.sample ?? student; }
  };
}

export const glass = workshop('thuy-tinh','#glassworks','Thủy tinh',vase,() => import('./glass.js'));
export const pottery = workshop('gom','#pottery','Gốm',pot,() => import('./main.js'));
export const cement = workshop('xi-mang','#cement','Xi măng',base,() => import('./cement.js'));
export const shops = [glass, pottery, cement];

export function working({data}) {
  if (data.step === 'saved' || data.step === 'done') return false;
  switch (data.step) {
    case 'select': return !!(data.product || data.items.length);
    case 'water': return !!(data.product || data.actions.length);
    case 'ratio': return !!data.product || data.limestone !== 55;
    default: return true;
  }
}

export function status(shop) {
  if (!working(shop)) return shop.data.product ? 'Đã lưu' : 'Mẫu';
  return shop.data.product ? 'Đang làm · Giữ món cũ' : 'Đang làm';
}
