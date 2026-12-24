import { readKiln } from './kiln.js';
import { colors, labels, stamps } from './patterns.js';

export const key = 'silicate.pottery';
export const blank = () => ({
  version: 2, workshop: 'pottery', step: 'water', shape: 'tapered',
  kneads: 0, stones: [0, 1, 2], product: null,
  sound: false, color: 0, tool: 'fine', actions: [],
});

const validColor = n => Number.isInteger(n) && n >= 0 && n < colors.length;
const validShape = shape => ['round', 'tapered'].includes(shape);
const validArt = art => validShape(art?.shape) && Array.isArray(art.actions) && art.actions.every(validAction);
function validAction(action) {
  if (!action) return false;
  const { tool, color, paths } = action;
  return typeof tool === 'string' && Object.hasOwn(labels, tool) && validColor(color)
    && (action.shape === undefined || validShape(action.shape))
    && Array.isArray(paths) && paths.length > 0
    && (!Object.hasOwn(stamps, tool) || (paths.length === 1 && paths[0]?.length === 2))
    && paths.every(line => Array.isArray(line) && line.length >= 2 && line.length % 2 === 0
      && line.every(n => Number.isInteger(n) && n >= 0 && n <= 4000));
}

export function load(report) {
  try {
    const json = localStorage.getItem(key);
    if (json === null) return blank();
    const data = JSON.parse(json);
    const product = data?.workshop==='pottery' && data.version===2 && data.product?.glazed===true
      && data.product.fired===true && validArt(data.product) ? data.product : null;
    if (data?.workshop === 'pottery' && typeof data.sound === 'boolean' && validArt(data)
      && validColor(data.color) && typeof data.tool === 'string' && Object.hasOwn(labels, data.tool)) {
      if (data.version === 1 && data.shape === 'tapered' && ['draw', 'preview'].includes(data.step)) {
        return { ...data, version: 2, kneads: 3, stones: [], product: null };
      }
      const { step, kneads, stones } = data;
      if (data.version === 2 && ['water','knead','clean','smooth','shape','dry','draw','glaze',
        'preview','firing','fired','inspect','done'].includes(step)) {
        // Phục hồi riêng từng phần để lỗi ở bàn đất không xóa nét hoặc thành phẩm.
        data.kneads = step==='water' ? 0 : step!=='knead' ? 3
          : [0,1,2].includes(kneads) ? kneads : 0;
        const validStones = Array.isArray(stones) && stones.length>0 &&
          stones.every(i => [0,1,2].includes(i)) && new Set(stones).size===stones.length;
        data.stones = step==='clean' && validStones ? stones
          : ['water','knead','clean'].includes(step) ? [0,1,2] : [];
        if ((step==='knead' && kneads!==data.kneads) || (step==='clean' && !validStones))
          report('Đã đặt lại bước làm đất. Nét vẽ vẫn được giữ.');
        if (!product && (data.product || step==='done')) {
          report('Không đọc được chậu đã lưu. Bản nháp vẫn còn.');
          if (step==='done') data.step = 'inspect';
        }
        data.product = product;
        if (step!=='inspect' || !Array.isArray(data.spot) || data.spot.length!==2 ||
            !data.spot.every(n=>Number.isInteger(n) && n>=0 && n<=4000)) delete data.spot;
        if (step === 'firing') data.kiln = readKiln(data.kiln);
        else delete data.kiln;
        return data;
      }
    }
    report('Không đọc được bản nháp. Đã mở chậu trống.');
    return {...blank(),product};
  } catch {
    report('Không mở được bản nháp trên máy này.');
  }
  return blank();
}

export function save(data, report) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    report('Không lưu được. Thay đổi chỉ còn trong tab này.');
    return false;
  }
}
