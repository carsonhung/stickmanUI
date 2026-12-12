// Background music for books, made in the browser as it plays: plucked strings (Karplus-Strong, as
// in sound.ts), war drums and a gong, in pentatonic modes. Nothing is recorded and nothing loops: each
// bar is written fresh from the mood's rules, so a page can sit open for minutes without repeating.
//
// A story page names a mood; the music moves to it at the next bar. While a line is read aloud the
// music dips under the voice. Like all sound here, `start()` must run inside a click or key press.

export type Mood = 'calm' | 'tense' | 'battle' | 'sad' | 'triumph';
export const MOODS: readonly Mood[] = ['calm', 'tense', 'battle', 'sad', 'triumph'];

export interface Music {
  /** Unlock audio and begin; call from a click or key press. */
  start(): void;
  /** Change mood at the next bar; `null` fades out to silence. */
  mood(m: Mood | null): void;
  /** Dip under speech while `on` (nested calls are counted). */
  duck(on: boolean): void;
  /** Stop at once and release the audio. */
  stop(): void;
  readonly playing: boolean;
  readonly current: Mood | null;
}

interface Mode {
  bpm: number;
  /** Root in Hz and the pentatonic steps above it, in semitones. */
  root: number;
  steps: number[];
  /** Writes one bar (4 beats) of events. */
  bar: (b: BarWriter) => void;
}

interface BarWriter {
  /** Seconds per beat. */
  beat: number;
  /** Bar number since this mood began. */
  n: number;
  pluck(at: number, degree: number, o?: { gain?: number; bend?: number; octave?: number }): void;
  drum(at: number, o?: { gain?: number; low?: boolean }): void;
  gong(at: number, o?: { gain?: number }): void;
  /** A melody that wanders by small steps between `lo` and `hi` degrees. */
  walk(lo: number, hi: number, leap?: number): number;
  chance(p: number): boolean;
}

const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

const MODES: Record<Mood, Mode> = {
  // Slow zheng phrases over a plucked root: the cottage, the peach garden, waiting.
  calm: {
    bpm: 64,
    root: 146.83, // D
    steps: [0, 2, 4, 7, 9],
    bar: (b) => {
      b.pluck(0, 0, { octave: -1, gain: 0.5 });
      if (b.chance(0.5)) b.pluck(2, 4, { octave: -1, gain: 0.35 });
      const rhythm = pick([[0, 1, 2.5], [0, 1.5, 2, 3], [0.5, 2, 3], [0, 2]]);
      for (const t of rhythm) b.pluck(t, b.walk(5, 12), { gain: 0.55, bend: b.chance(0.12) ? 2 : 0 });
    },
  },
  // A low ostinato and a heartbeat drum, with now and then a high, lonely note: fog, a trap.
  tense: {
    bpm: 76,
    root: 110, // A, minor pentatonic
    steps: [0, 3, 5, 7, 10],
    bar: (b) => {
      for (const t of [0, 0.75, 1.5, 2, 2.75, 3.5]) b.pluck(t, t === 2 ? 3 : 0, { octave: -1, gain: 0.45 });
      b.drum(0, { low: true, gain: 0.55 });
      b.drum(0.33, { low: true, gain: 0.35 });
      b.drum(2, { low: true, gain: 0.5 });
      b.drum(2.33, { low: true, gain: 0.3 });
      if (b.chance(0.45)) b.pluck(pick([1, 3]), b.walk(8, 13), { gain: 0.35, bend: b.chance(0.4) ? 1 : 0 });
    },
  },
  // War drums and running strings: duels, charges, a roar at the bridge.
  battle: {
    bpm: 132,
    root: 146.83,
    steps: [0, 2, 4, 7, 9],
    bar: (b) => {
      b.drum(0, { gain: 0.9 });
      b.drum(1, { gain: 0.5 });
      b.drum(2, { gain: 0.8 });
      b.drum(2.5, { gain: 0.5 });
      b.drum(3, { gain: 0.6 });
      if (b.chance(0.5)) b.drum(3.5, { gain: 0.45 });
      if (b.n % 8 === 0) b.gong(0, { gain: 0.35 });
      // Running eighths: a figure climbs, then the next bar may fall.
      const up = b.n % 2 === 0;
      for (let i = 0; i < 8; i += 1) b.pluck(i / 2, up ? 5 + i : 12 - i, { gain: i % 2 ? 0.3 : 0.45 });
      b.pluck(0, 0, { octave: -1, gain: 0.6 });
    },
  },
  // Few notes, low and long, each sighing down: loss, a farewell.
  sad: {
    bpm: 52,
    root: 164.81, // E, minor pentatonic
    steps: [0, 3, 5, 7, 10],
    bar: (b) => {
      b.pluck(0, 0, { octave: -1, gain: 0.45 });
      const n = b.chance(0.5) ? 2 : 1;
      for (let i = 0; i < n; i += 1) b.pluck(i * 2 + (b.chance(0.5) ? 0.5 : 0), b.walk(3, 9), { gain: 0.5, bend: b.chance(0.5) ? -1 : 0 });
    },
  },
  // Bright rising arpeggios, a drum on the strong beats and a gong to open: an ending, a victory.
  triumph: {
    bpm: 100,
    root: 196, // G
    steps: [0, 2, 4, 7, 9],
    bar: (b) => {
      if (b.n % 4 === 0) b.gong(0, { gain: 0.45 });
      b.drum(0, { gain: 0.7 });
      b.drum(2, { gain: 0.55 });
      const top = b.n % 2 ? 10 : 8;
      [0, 2, 3, 5].forEach((d, i) => b.pluck(i * 0.5, top - 5 + d, { gain: 0.5 }));
      b.pluck(2.5, b.walk(6, 12), { gain: 0.5 });
      b.pluck(3, b.walk(6, 12), { gain: 0.45 });
      b.pluck(0, 0, { octave: -1, gain: 0.55 });
    },
  },
};

/**
 * A music box: one AudioContext, its own room echo, and a scheduler that writes a bar ahead.
 * `volume` is 0..1 (default 0.35: music sits under narration).
 */
export function musicBox(o: { volume?: number } = {}): Music {
  const volume = o.volume ?? 0.35;
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let timer = 0;
  let mood: Mood | null = null;
  let next: Mood | null = null;
  let barAt = 0;
  let barN = 0;
  let ducks = 0;
  let pos = 7; // the melody's current degree
  const strings = new Map<number, AudioBuffer>();
  let noise: AudioBuffer | null = null;

  const level = () => (mood || next ? volume : 0) * (ducks > 0 ? 0.35 : 1);
  const setLevel = (secs: number) => {
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(level(), now + secs);
  };

  function stringBuffer(c: AudioContext, freq: number): AudioBuffer {
    const key = Math.round(freq * 10);
    const hit = strings.get(key);
    if (hit) return hit;
    const sr = c.sampleRate;
    const len = Math.floor(sr * 2.4);
    const buf = c.createBuffer(1, len, sr);
    const y = buf.getChannelData(0);
    const n = Math.max(2, Math.round(sr / freq - 0.5));
    let prev = 0;
    for (let i = 0; i <= n; i += 1) {
      prev = prev * 0.5 + (Math.random() * 2 - 1) * 0.5;
      y[i] = prev;
    }
    const decay = Math.min(0.9994, 0.998 + 0.0012 * (220 / freq));
    for (let i = n + 1; i < len; i += 1) y[i] = decay * 0.5 * (y[i - n] + y[i - n - 1]);
    let peak = 0;
    for (let i = 0; i < len; i += 1) peak = Math.max(peak, Math.abs(y[i]));
    if (peak > 0) for (let i = 0; i < len; i += 1) y[i] /= peak;
    strings.set(key, buf);
    return buf;
  }

  function noiseBuffer(c: AudioContext) {
    if (noise) return noise;
    noise = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate);
    const y = noise.getChannelData(0);
    for (let i = 0; i < y.length; i += 1) y[i] = Math.random() * 2 - 1;
    return noise;
  }

  function setup() {
    if (ctx) return ctx;
    const AC = typeof window !== 'undefined' ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) : undefined;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    const echo = ctx.createDelay(1);
    echo.delayTime.value = 0.23;
    const fb = ctx.createGain();
    fb.gain.value = 0.3;
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 1800;
    master.connect(ctx.destination);
    master.connect(echo);
    echo.connect(tone);
    tone.connect(fb);
    fb.connect(echo);
    tone.connect(ctx.destination);
    return ctx;
  }

  function writeBar(m: Mode, t0: number) {
    const c = ctx!;
    const beat = 60 / m.bpm;
    const freq = (degree: number, octave = 0) => {
      const k = m.steps.length;
      const oct = Math.floor(degree / k) + octave;
      const step = m.steps[((degree % k) + k) % k];
      return m.root * 2 ** (oct + step / 12);
    };
    const writer: BarWriter = {
      beat,
      n: barN,
      pluck(at, degree, p = {}) {
        const src = c.createBufferSource();
        src.buffer = stringBuffer(c, freq(degree, p.octave));
        const g = c.createGain();
        g.gain.value = (p.gain ?? 0.5) * 0.7;
        src.connect(g);
        g.connect(master!);
        const when = t0 + at * beat;
        if (p.bend) {
          src.playbackRate.setValueAtTime(1, when + 0.15);
          src.playbackRate.linearRampToValueAtTime(2 ** (p.bend / 12), when + 0.6);
        }
        src.start(when);
        src.stop(when + 2.4);
      },
      drum(at, p = {}) {
        const when = t0 + at * beat;
        const body = c.createOscillator();
        body.type = 'sine';
        const top = p.low ? 70 : 110;
        body.frequency.setValueAtTime(top, when);
        body.frequency.exponentialRampToValueAtTime(top * 0.5, when + 0.35);
        const g = c.createGain();
        const peak = (p.gain ?? 0.6) * 0.9;
        g.gain.setValueAtTime(0.0001, when);
        g.gain.exponentialRampToValueAtTime(peak, when + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, when + (p.low ? 0.5 : 0.4));
        body.connect(g);
        g.connect(master!);
        body.start(when);
        body.stop(when + 0.6);
        // The skin: a short thud of filtered noise.
        const hit = c.createBufferSource();
        hit.buffer = noiseBuffer(c);
        const f = c.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = p.low ? 300 : 700;
        const hg = c.createGain();
        hg.gain.setValueAtTime(peak * 0.35, when);
        hg.gain.exponentialRampToValueAtTime(0.0001, when + 0.08);
        hit.connect(f);
        f.connect(hg);
        hg.connect(master!);
        hit.start(when);
        hit.stop(when + 0.1);
      },
      gong(at, p = {}) {
        const when = t0 + at * beat;
        // Inharmonic partials, the higher ones dying first: a struck bronze plate.
        [1, 1.48, 2.11, 2.73, 3.6].forEach((r, i) => {
          const osc = c.createOscillator();
          osc.frequency.value = 98 * r;
          const g = c.createGain();
          const peak = ((p.gain ?? 0.4) * 0.5) / (i + 1);
          g.gain.setValueAtTime(0.0001, when);
          g.gain.exponentialRampToValueAtTime(peak, when + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, when + 5 - i * 0.7);
          osc.connect(g);
          g.connect(master!);
          osc.start(when);
          osc.stop(when + 5.2);
        });
      },
      walk(lo, hi, leap = 2) {
        pos += Math.round((Math.random() * 2 - 1) * leap);
        if (pos < lo) pos = lo + (lo - pos);
        if (pos > hi) pos = hi - (pos - hi);
        pos = Math.max(lo, Math.min(hi, pos));
        return pos;
      },
      chance: (q) => Math.random() < q,
    };
    m.bar(writer);
    return 4 * beat;
  }

  // Look a little ahead and write whole bars, so timing never depends on the page's frame rate.
  function tick() {
    if (!ctx) return;
    while (barAt < ctx.currentTime + 0.4) {
      if (next !== mood) {
        mood = next;
        barN = 0;
        setLevel(0.6);
      }
      if (!mood) {
        barAt = ctx.currentTime + 0.25;
        return;
      }
      barAt = Math.max(barAt, ctx.currentTime + 0.05);
      barAt += writeBar(MODES[mood], barAt);
      barN += 1;
    }
  }

  return {
    start() {
      const c = setup();
      if (!c) return;
      void c.resume();
      if (!timer) timer = window.setInterval(tick, 100);
      setLevel(0.5);
    },
    mood(m) {
      next = m;
      if (!m) setLevel(1.2);
    },
    duck(down) {
      ducks = Math.max(0, ducks + (down ? 1 : -1));
      setLevel(0.35);
    },
    stop() {
      clearInterval(timer);
      timer = 0;
      mood = next = null;
      ducks = 0;
      void ctx?.close();
      ctx = null;
      master = null;
      strings.clear();
      noise = null;
      barAt = 0;
    },
    get playing() {
      return !!ctx && !!mood;
    },
    get current() {
      return next;
    },
  };
}
