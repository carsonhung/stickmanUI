// Plucked strings made in the browser, no recordings: each note is a Karplus-Strong string (a burst
// of noise sent round a short delay line that softens each pass), worked out once per pitch and
// cached. A short feedback echo stands in for a room. Sound starts muted until `setSound(true)`,
// which must run inside a click or key press so the browser lets audio play.

let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let on = false;
const cache = new Map<number, AudioBuffer>();

function audio() {
  if (ctx) return ctx;
  const AC = typeof window !== 'undefined' ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) : undefined;
  if (!AC) return null;
  ctx = new AC();
  out = ctx.createGain();
  out.gain.value = 0.55;
  // The room: a quiet, darkening echo.
  const echo = ctx.createDelay(1);
  echo.delayTime.value = 0.19;
  const fb = ctx.createGain();
  fb.gain.value = 0.28;
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 2200;
  out.connect(ctx.destination);
  out.connect(echo);
  echo.connect(tone);
  tone.connect(fb);
  fb.connect(echo);
  tone.connect(ctx.destination);
  return ctx;
}

/** Turn sound on or off. Turning it on must happen in a user gesture. */
export function setSound(next: boolean) {
  on = next;
  if (on) void audio()?.resume();
}

export function soundOn() {
  return on && !!ctx;
}

function stringBuffer(c: AudioContext, freq: number): AudioBuffer {
  const key = Math.round(freq * 10);
  const hit = cache.get(key);
  if (hit) return hit;
  const sr = c.sampleRate;
  const len = Math.floor(sr * 2.8);
  const buf = c.createBuffer(1, len, sr);
  const y = buf.getChannelData(0);
  // The two-sample average delays by half a sample, so the loop is n + ½ samples long.
  const n = Math.max(2, Math.round(sr / freq - 0.5));
  // A plucked, not struck, string: the noise is smoothed a little so the attack is soft.
  let prev = 0;
  for (let i = 0; i <= n; i += 1) {
    prev = prev * 0.45 + (Math.random() * 2 - 1) * 0.55;
    y[i] = prev;
  }
  // Higher strings ring shorter, as on the instrument.
  const decay = Math.min(0.9995, 0.9982 + 0.0012 * (220 / freq));
  for (let i = n + 1; i < len; i += 1) y[i] = decay * 0.5 * (y[i - n] + y[i - n - 1]);
  // Normalise.
  let peak = 0;
  for (let i = 0; i < len; i += 1) peak = Math.max(peak, Math.abs(y[i]));
  if (peak > 0) for (let i = 0; i < len; i += 1) y[i] /= peak;
  cache.set(key, buf);
  return buf;
}

/**
 * Pluck one note at `freq` Hz. `bend` presses the string after the pluck to raise it that many
 * semitones (按音), `gain` is 0..1.
 */
export function pluckTone(freq: number, o: { gain?: number; bend?: number } = {}) {
  if (!on) return;
  const c = audio();
  if (!c || !out) return;
  const src = c.createBufferSource();
  src.buffer = stringBuffer(c, freq);
  const g = c.createGain();
  g.gain.value = (o.gain ?? 0.8) * 0.6;
  src.connect(g);
  g.connect(out);
  const now = c.currentTime;
  if (o.bend) {
    src.playbackRate.setValueAtTime(1, now + 0.12);
    src.playbackRate.linearRampToValueAtTime(2 ** (o.bend / 12), now + 0.4);
  }
  src.start(now);
}

/** A zheng's 13 strings tuned to the D pentatonic (D E F♯ A B), string 0 the highest. */
export function zhengFreq(k: number, n = 13): number {
  const steps = [0, 2, 4, 7, 9];
  const i = Math.max(0, n - 1 - k);
  const semis = Math.floor(i / 5) * 12 + steps[i % 5];
  return 146.83 * 2 ** (semis / 12);
}
