// All sound is synthesised with WebAudio oscillators — no audio files.
// The context is created lazily on the first user gesture, as browsers
// require, and every cue is a short envelope-shaped tone or arpeggio.

let ctx = null;
let master = null;

/** Create (once) and resume the audio context; call from a user gesture. */
export function unlockAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
}

/** One enveloped oscillator note. */
function tone(freq, startAt, dur, type = "sine", peak = 0.22) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startAt);
  gain.gain.setValueAtTime(0, startAt);
  gain.gain.linearRampToValueAtTime(peak, startAt + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
  osc.connect(gain).connect(master);
  osc.start(startAt);
  osc.stop(startAt + dur + 0.05);
}

/** A bright two-note chime; the pitch climbs with the player's streak. */
export function playFoundChime(streak) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const step = Math.min(streak, 10);
  const base = 660 * Math.pow(2, step / 12);
  tone(base, t, 0.22, "sine", 0.24);
  tone(base * 1.5, t + 0.07, 0.3, "sine", 0.22);
  tone(base * 2, t + 0.14, 0.36, "triangle", 0.14);
}

/** A low, soft buzz for a wrong click. */
export function playWrongBuzz() {
  if (!ctx) return;
  const t = ctx.currentTime;
  tone(160, t, 0.2, "square", 0.07);
  tone(118, t + 0.03, 0.24, "square", 0.06);
}

/** A curious rising pair for spending a hint. */
export function playHintCue() {
  if (!ctx) return;
  const t = ctx.currentTime;
  tone(880, t, 0.16, "triangle", 0.16);
  tone(1174, t + 0.1, 0.24, "triangle", 0.16);
}

/** The last-ten-seconds tick. */
export function playTick() {
  if (!ctx) return;
  tone(1046, ctx.currentTime, 0.07, "square", 0.05);
}

/** A little major arpeggio for clearing a scene. */
export function playSceneFanfare() {
  if (!ctx) return;
  const t = ctx.currentTime;
  [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * 0.11, 0.42, "triangle", 0.2));
  tone(1318, t + 0.46, 0.6, "sine", 0.18);
}

/** A descending sigh when the lantern burns out. */
export function playTimeUp() {
  if (!ctx) return;
  const t = ctx.currentTime;
  [392, 330, 262].forEach((f, i) => tone(f, t + i * 0.18, 0.4, "triangle", 0.18));
}
