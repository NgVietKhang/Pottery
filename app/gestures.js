// Một con trỏ cho các bước ngoài màn vẽ. Chỉ chốt kết quả khi nhấc tay.
export function gestures(element, enabled, preview, commit, cancel) {
  let active;
  function point(event) {
    const { left, top, width } = active.rect;
    const x = (event.clientX-left)*400/width, y = (event.clientY-top)*400/width;
    const dx = x-active.x, dy = y-active.y;
    return { x, y, dx, dy, length: Math.hypot(dx,dy) };
  }
  element.addEventListener('pointerdown', event => {
    if (active || !enabled(event) || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    element.setPointerCapture(event.pointerId);
    active = { id: event.pointerId, rect: element.getBoundingClientRect(), x: 0, y: 0 };
    const { x, y } = point(event);
    active.x = x;
    active.y = y;
    preview(point(event));
  });
  element.addEventListener('pointermove', event => {
    if (active?.id === event.pointerId) preview(point(event));
  });
  function finish(event) {
    if (!active || (event.pointerId != null && event.pointerId !== active.id)) return;
    const end = event.type === 'pointerup' && point(event);
    const { id, x, y } = active;
    active = null;
    if (element.hasPointerCapture(id)) element.releasePointerCapture(id);
    if (end) commit(end, x, y);
    else cancel();
  }
  for (const name of ['pointerup','lostpointercapture','pointercancel']) element.addEventListener(name, finish);
  for (const name of ['blur','pagehide','resize']) window.addEventListener(name, finish);
  document.addEventListener('visibilitychange', finish);
  const busy = () => Boolean(active);
  busy.cancel = () => finish({type:'cancel'});
  return busy;
}
