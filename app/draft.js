import { colors, labels, stamps } from './patterns.js';

const key = 'silicate.pottery';
export const blank = () => ({
  version: 1, workshop: 'pottery', step: 'draw', shape: 'tapered',
  sound: false, color: 0, tool: 'fine', actions: [],
});

const validColor = n => Number.isInteger(n) && n >= 0 && n < colors.length;
function validAction(action) {
  const { tool, color, paths } = action;
  return typeof tool === 'string' && Object.hasOwn(labels, tool) && validColor(color)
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
    if (data.version === 1 && data.workshop === 'pottery' && data.shape === 'tapered'
      && ['draw', 'preview'].includes(data.step) && typeof data.sound === 'boolean'
      && validColor(data.color) && typeof data.tool === 'string' && Object.hasOwn(labels, data.tool)
      && Array.isArray(data.actions) && data.actions.every(validAction)) return data;
    report('Không đọc được bản nháp. Đã mở chậu trống.');
  } catch {
    report('Không mở được bản nháp trên máy này.');
  }
  return blank();
}

export function save(data, report) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    report('Không lưu được. Nét mới chỉ còn trong tab này.');
  }
}
