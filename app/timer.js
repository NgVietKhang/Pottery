// Giữ cả phần thời gian còn lại khi giở sổ giữa lúc làm khô, nung hoặc đúc.
export function timer() {
  let id, deadline, remaining, action;
  function stop() {
    clearTimeout(id);
    id = action = null;
  }
  function pause() {
    if (id == null) return;
    clearTimeout(id);
    id = null;
    remaining = Math.max(0, deadline - performance.now());
  }
  function resume() {
    if (!action || id != null) return;
    deadline = performance.now() + remaining;
    id = setTimeout(() => {
      const run = action;
      stop();
      run();
    }, remaining);
  }
  function start(run, delay) {
    stop();
    action = run;
    remaining = delay;
    resume();
  }
  return {start, stop, pause, resume};
}
