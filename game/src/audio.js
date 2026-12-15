// audio.js — tiny WebAudio synth: no audio files, everything is oscillators.

let audioContext = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!audioContext) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (Ctor) audioContext = new Ctor();
  }
  if (audioContext && audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function tone(freq, startOffset, duration, type = 'sine', gain = 0.16) {
  if (muted) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t0 = ctx.currentTime + startOffset;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

/** A satisfying two-note chime; pitch climbs with the combo. */
export function playFound(combo = 1) {
  const lift = Math.min(combo - 1, 6) * 40;
  tone(880 + lift, 0, 0.16, 'sine', 0.18);
  tone(1318 + lift, 0.07, 0.24, 'sine', 0.16);
  tone(1760 + lift, 0.14, 0.18, 'triangle', 0.08);
}

/** A soft low thud for a wrong click. */
export function playWrong() {
  tone(160, 0, 0.22, 'triangle', 0.2);
  tone(110, 0.05, 0.26, 'sine', 0.18);
}

/** A sparkly arpeggio when a hint is spent. */
export function playHint() {
  tone(1046, 0, 0.14, 'sine', 0.12);
  tone(1568, 0.08, 0.14, 'sine', 0.12);
  tone(2093, 0.16, 0.2, 'sine', 0.1);
}

/** Short fanfare for finishing a scene. */
export function playComplete() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.12, 0.34, 'triangle', 0.16));
}

/** A falling line when the clock runs out. */
export function playGameOver() {
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.18, 0.36, 'triangle', 0.15));
}

/** One tick per second in the last ten seconds. */
export function playTick() {
  tone(1200, 0, 0.06, 'square', 0.05);
}
