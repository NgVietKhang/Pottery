let context;

export function chime(hz = 610) {
  if (!window.AudioContext || document.hidden) return;
  try {
    play(hz);
  } catch {
    // Trình duyệt có thể từ chối tạo ngữ cảnh âm thanh dù có API.
    silence();
  }
}

function play(hz) {
  context ??= new AudioContext();
  if (context.state === 'suspended') context.resume().catch(() => {});
  const tone = context.createOscillator();
  const volume = context.createGain();
  const t = context.currentTime;
  tone.frequency.value = hz;
  volume.gain.setValueAtTime(0, t);
  volume.gain.linearRampToValueAtTime(.075, t + .008);
  volume.gain.exponentialRampToValueAtTime(.0001, t + .23);
  tone.connect(volume).connect(context.destination);
  tone.start();
  tone.stop(t + .25);
}

export function silence() {
  context?.close().catch(() => {});
  context = null;
}
