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
const validArt = art => validShape(art.shape) && Array.isArray(art.actions) && art.actions.every(validAction);
function validAction(action) {
  const { tool, color, paths } = action;
  return typeof tool === 'string' && Object.hasOwn(labels, tool) && validColor(color)
    && (action.shape === undefined || validShape(action.shape))
    && Array.isArray(paths) && paths.length > 0
    && (!Object.hasOwn(stamps, tool) || (paths.length === 1 && paths[0].length === 2))
    && paths.every(line => Array.isArray(line) && line.length >= 2 && line.length % 2 === 0
      && line.every(n => Number.isInteger(n) && n >= 0 && n <= 4000));
}

export function load(report) {
  try {
    const json = localStorage.getItem(key);
    if (json === null) return blank();
    const data = JSON.parse(json);
    if (data.workshop === 'pottery' && typeof data.sound === 'boolean' && validArt(data)
      && validColor(data.color) && typeof data.tool === 'string' && Object.hasOwn(labels, data.tool)) {
      if (data.version === 1 && data.shape === 'tapered' && ['draw', 'preview'].includes(data.step)) {
        return { ...data, version: 2, kneads: 3, stones: [], product: null };
      }
      const { step, kneads, stones, product } = data;
      if (data.version === 2 && ['water','knead','clean','smooth','shape','dry','draw','glaze',
        'preview','firing','fired','inspect','done'].includes(step)
        && Number.isInteger(kneads) && kneads >= 0 && kneads <= (step === 'knead' ? 2 : 3)
        && Array.isArray(stones) && stones.every(i => [0,1,2].includes(i))
        && new Set(stones).size === stones.length
        && (step !== 'clean' || stones.length) && (step !== 'done' || product)
        && (product === null || (product.glazed === true && product.fired === true && validArt(product)))) {
        if (step === 'firing') data.kiln = readKiln(data.kiln);
        else delete data.kiln;
        return data;
      }
    }
    report('Không đọc được bản nháp. Đã mở chậu trống.');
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
