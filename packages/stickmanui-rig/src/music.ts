// Background music for books, made in the browser as it plays, in the manner of a Chinese historical
// drama score: a bowed erhu line and a dizi flute carry each book's own theme, a zheng plucks under
// them, and opera percussion (clapper, small gong, cymbals), war drums and a big gong mark the action.
// Nothing is recorded and nothing loops: bars are written a little ahead from each mood's rules.
//
// A book gives its key and theme (`Score`); each page names a mood. Turning the page fades the old
// mood out in half a second and starts the new one at once, on the theme's first note. While a line
// is read aloud the music dips. Like all sound here, `start()` must run inside a click or key press.

export type Mood =
  | 'calm'
  | 'warm'
  | 'mystery'
  | 'tense'
  | 'march'
  | 'battle'
  | 'heroic'
  | 'sad'
  | 'comic'
  | 'triumph';

export const MOODS: readonly Mood[] = ['calm', 'warm', 'mystery', 'tense', 'march', 'battle', 'heroic', 'sad', 'comic', 'triumph'];

export type Key = 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'Bb';

/** A book's music: its key, and its theme as [degree, beats] pairs on the five-note scale. Degree 0
 * is the key note, 5 the same an octave up; negative degrees go below. */
export interface Score {
  key?: Key;
  theme?: [number, number][];
}

export interface Music {
  /** Unlock audio and begin; call from a click or key press. */
  start(): void;
  /** Change mood now (the old one fades in half a second); `null` fades to silence. A new score
   * restarts the theme too. */
  mood(m: Mood | null, score?: Score | null): void;
  /** Dip under speech while `on` (nested calls are counted). */
  duck(on: boolean): void;
  /** Write music up to `seconds` ahead of now; the scheduler does this by itself while running.
   * With an OfflineAudioContext, call it before rendering. */
  fill(seconds: number): void;
  /** Stop at once and release the audio. */
  stop(): void;
  readonly playing: boolean;
  readonly current: Mood | null;
}

const KEYS: Record<Key, number> = { C: 130.81, D: 146.83, E: 164.81, F: 174.61, G: 196, A: 220, Bb: 233.08 };
const MAJOR = [0, 2, 4, 7, 9];
const MINOR = [0, 3, 5, 7, 10];

/** Used when a book gives no theme: a plain rise and fall. */
const DEFAULT_THEME: [number, number][] = [[2, 1], [4, 1], [5, 2], [4, 1], [2, 1], [1, 2], [0, 4]];

type Voice = 'erhu' | 'dizi' | 'zheng';

interface Bar {
  /** Seconds per beat. */
  beat: number;
  /** Bar number since this mood began. */
  n: number;
  /** Play the theme on from where it left off, filling `beats` from `at`. */
  theme(voice: Voice, o?: { at?: number; beats?: number; speed?: number; octave?: number; gain?: number; minor?: boolean }): void;
  note(voice: Voice, at: number, degree: number, beats: number, o?: { octave?: number; gain?: number; minor?: boolean; bend?: number }): void;
  /** A zheng chord of degrees, strummed upward. */
  strum(at: number, degrees: number[], o?: { octave?: number; gain?: number; minor?: boolean; spread?: number }): void;
  drone(o?: { minor?: boolean; gain?: number }): void;
  drum(at: number, o?: { gain?: number; low?: boolean }): void;
  clap(at: number, o?: { gain?: number }): void;
  /** The opera clapper's roll: strokes speeding up from `at` to `to`. */
  roll(at: number, to: number, o?: { gain?: number }): void;
  jing(at: number, o?: { gain?: number }): void;
  cymbal(at: number, o?: { gain?: number }): void;
  gong(at: number, o?: { gain?: number }): void;
  chance(p: number): boolean;
}

const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

/** Each mood: tempo, and how to write one bar of four beats. */
const MOODS_SPEC: Record<Mood, { bpm: number; bar: (b: Bar) => void }> = {
  // The theme on the dizi, slow, over gentle zheng chords.
  calm: {
    bpm: 66,
    bar: (b) => {
      b.strum(0, [0, 2, 4], { octave: -1, gain: 0.35 });
      if (b.chance(0.5)) b.strum(2, [1, 3, 5], { octave: -1, gain: 0.25 });
      b.theme('dizi', { gain: 0.42 });
    },
  },
  // Brotherhood and kindness: the erhu sings the theme, the zheng rolls under it.
  warm: {
    bpm: 72,
    bar: (b) => {
      [0, 2, 4, 5, 4, 2, 0, 2].forEach((d, i) => b.note('zheng', i / 2, d, 0.5, { octave: -1, gain: 0.28 }));
      b.theme('erhu', { gain: 0.42 });
    },
  },
  // Night, fog, a wise man: a dark drone, long flute notes in the minor, a woodblock now and then.
  mystery: {
    bpm: 58,
    bar: (b) => {
      b.drone({ minor: true, gain: 0.3 });
      b.theme('dizi', { speed: 2, minor: true, gain: 0.32 });
      if (b.chance(0.5)) b.clap(pick([1.5, 3]), { gain: 0.25 });
      if (b.n % 4 === 3) b.jing(3.5, { gain: 0.2 });
    },
  },
  // A trap, a danger: heartbeat drum, low ostinato, the theme's opening pulled thin on the erhu.
  tense: {
    bpm: 80,
    bar: (b) => {
      b.drone({ minor: true, gain: 0.22 });
      [0, 0.75, 1.5, 2, 2.75, 3.5].forEach((t) => b.note('zheng', t, t === 2 ? 1 : 0, 0.5, { octave: -1, minor: true, gain: 0.32 }));
      b.drum(0, { low: true, gain: 0.5 });
      b.drum(0.4, { low: true, gain: 0.32 });
      b.drum(2, { low: true, gain: 0.45 });
      b.drum(2.4, { low: true, gain: 0.28 });
      if (b.n % 2 === 1) b.theme('erhu', { at: 1, beats: 3, minor: true, gain: 0.3 });
    },
  },
  // Setting out: a steady drum, cymbals on the off-beats, the theme on the dizi at walking pace.
  march: {
    bpm: 104,
    bar: (b) => {
      [0, 1, 2, 3].forEach((t) => b.drum(t, { gain: t % 2 ? 0.35 : 0.55 }));
      b.cymbal(1, { gain: 0.18 });
      b.cymbal(3, { gain: 0.18 });
      [0, 4, 2, 4].forEach((d, i) => b.note('zheng', i, d, 1, { octave: -1, gain: 0.3 }));
      b.theme('dizi', { gain: 0.4 });
    },
  },
  // The fight: opera clapper rolls into a gong, war drums in eighths, the theme doubled fast.
  battle: {
    bpm: 138,
    bar: (b) => {
      if (b.n % 8 === 0) {
        b.roll(0, 2.5, { gain: 0.4 });
        b.gong(3, { gain: 0.4 });
        b.drum(3, { gain: 0.9 });
        return;
      }
      [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5].forEach((t) => b.drum(t, { gain: t % 1 ? 0.4 : 0.7 }));
      b.cymbal(0, { gain: 0.22 });
      if (b.n % 4 === 0) b.jing(2, { gain: 0.25 });
      b.theme('erhu', { speed: 0.5, gain: 0.4 });
      b.theme('dizi', { speed: 0.5, octave: 1, gain: 0.22 });
      b.strum(0, [0, 2, 4], { octave: -1, gain: 0.35, spread: 0.02 });
      b.strum(2, [0, 2, 4], { octave: -1, gain: 0.35, spread: 0.02 });
    },
  },
  // One brave figure: big drums on the strong beats, a gong to open, the theme high and proud.
  heroic: {
    bpm: 96,
    bar: (b) => {
      if (b.n % 4 === 0) b.gong(0, { gain: 0.45 });
      b.drum(0, { gain: 0.85 });
      b.drum(2, { gain: 0.7 });
      b.drum(3.5, { gain: 0.4 });
      b.strum(0, [0, 2, 4, 5], { octave: -1, gain: 0.4 });
      b.theme('dizi', { octave: 1, gain: 0.36 });
      b.theme('erhu', { gain: 0.3 });
    },
  },
  // Loss: the theme slowed and in the minor on the erhu, sliding down; a few plucked low notes.
  sad: {
    bpm: 54,
    bar: (b) => {
      b.note('zheng', 0, 0, 2, { octave: -1, minor: true, gain: 0.3 });
      if (b.chance(0.5)) b.note('zheng', 2, 2, 2, { octave: -1, minor: true, gain: 0.22 });
      b.theme('erhu', { speed: 1.5, minor: true, gain: 0.42 });
    },
  },
  // A trick, a grumble, a scare: bouncy clapper, plucked staccato theme with grace notes.
  comic: {
    bpm: 116,
    bar: (b) => {
      [0, 1, 1.5, 2.5, 3].forEach((t) => b.clap(t, { gain: 0.3 }));
      if (b.n % 2 === 1) b.jing(3.5, { gain: 0.22 });
      b.note('zheng', 0, 0, 0.5, { octave: -1, gain: 0.35 });
      b.note('zheng', 2, 4, 0.5, { octave: -1, gain: 0.3 });
      b.theme('zheng', { speed: 0.5, gain: 0.42 });
    },
  },
  // The end of a book: the theme in full on flute and erhu together, drums, cymbals and a gong.
  triumph: {
    bpm: 100,
    bar: (b) => {
      if (b.n % 4 === 0) {
        b.gong(0, { gain: 0.5 });
        b.cymbal(0, { gain: 0.3 });
      }
      b.drum(0, { gain: 0.8 });
      b.drum(2, { gain: 0.6 });
      b.drum(2.5, { gain: 0.4 });
      b.cymbal(2, { gain: 0.16 });
      b.strum(0, [0, 2, 4, 5], { octave: -1, gain: 0.4 });
      b.strum(2, [1, 3, 5], { octave: -1, gain: 0.32 });
      b.theme('dizi', { octave: 1, gain: 0.34 });
      b.theme('erhu', { gain: 0.34 });
    },
  },
};

/**
 * A music box: one AudioContext (or one you give, such as an OfflineAudioContext), a room echo,
 * and a scheduler that writes bars ahead. `volume` is 0..1 (default 0.35: under narration).
 */
export function musicBox(o: { volume?: number; context?: BaseAudioContext } = {}): Music {
  const volume = o.volume ?? 0.35;
  let ctx: BaseAudioContext | null = o.context ?? null;
  let master: GainNode | null = null;
  let layer: GainNode | null = null;
  let timer = 0;
  let mood: Mood | null = null;
  let score: Score | null = null;
  let barAt = 0;
  let barN = 0;
  let cursor = 0; // where the theme is up to, in notes
  let ducks = 0;
  const strings = new Map<number, AudioBuffer>();
  let noise: AudioBuffer | null = null;

  const level = () => volume * (ducks > 0 ? 0.35 : 1);

  function setup() {
    if (!ctx) {
      const AC = typeof window !== 'undefined' ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) : undefined;
      if (!AC) return null;
      ctx = new AC();
    }
    if (master) return ctx;
    master = ctx.createGain();
    master.gain.value = level();
    const echo = ctx.createDelay(1);
    echo.delayTime.value = 0.27;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 2000;
    const wet = ctx.createGain();
    wet.gain.value = 0.6;
    master.connect(ctx.destination);
    master.connect(echo);
    echo.connect(tone);
    tone.connect(fb);
    fb.connect(echo);
    tone.connect(wet);
    wet.connect(ctx.destination);
    return ctx;
  }

  function stringBuffer(c: BaseAudioContext, freq: number): AudioBuffer {
    const key = Math.round(freq * 10);
    const hit = strings.get(key);
    if (hit) return hit;
    const sr = c.sampleRate;
    const len = Math.floor(sr * 2.2);
    const buf = c.createBuffer(1, len, sr);
    const y = buf.getChannelData(0);
    const n = Math.max(2, Math.round(sr / freq - 0.5));
    let prev = 0;
    for (let i = 0; i <= n; i += 1) {
      prev = prev * 0.4 + (Math.random() * 2 - 1) * 0.6;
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

  function noiseBuffer(c: BaseAudioContext) {
    if (noise) return noise;
    noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const y = noise.getChannelData(0);
    for (let i = 0; i < y.length; i += 1) y[i] = Math.random() * 2 - 1;
    return noise;
  }

  /** Swap to a fresh layer: the old one fades in `fade` seconds, taking its scheduled notes with it. */
  function newLayer(fade: number) {
    const c = ctx!;
    const now = c.currentTime;
    if (layer) {
      const old = layer;
      old.gain.cancelScheduledValues(now);
      old.gain.setValueAtTime(old.gain.value, now);
      old.gain.linearRampToValueAtTime(0, now + fade);
      setTimeout(() => old.disconnect(), (fade + 3) * 1000);
    }
    layer = c.createGain();
    layer.gain.setValueAtTime(0, now);
    layer.gain.linearRampToValueAtTime(1, now + 0.25);
    layer.connect(master!);
  }

  function writeBar(m: Mood, t0: number): number {
    const c = ctx!;
    const out = layer!;
    const spec = MOODS_SPEC[m];
    const beat = 60 / spec.bpm;
    const root = KEYS[score?.key ?? 'D'];
    const theme = score?.theme?.length ? score.theme : DEFAULT_THEME;
    const freq = (degree: number, octave = 0, minor = false) => {
      const steps = minor ? MINOR : MAJOR;
      const oct = Math.floor(degree / 5) + octave;
      return root * 2 ** (oct + steps[((degree % 5) + 5) % 5] / 12);
    };
    let lastFreq: Partial<Record<Voice, number>> = {};

    const env = (g: GainNode, when: number, peak: number, attack: number, hold: number, release: number) => {
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), when + attack);
      g.gain.setValueAtTime(Math.max(0.0002, peak * 0.85), when + Math.max(attack, hold));
      g.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(attack, hold) + release);
    };

    const vibrato = (target: AudioParam, when: number, end: number, f: number, rate: number, depth: number) => {
      const lfo = c.createOscillator();
      lfo.frequency.value = rate;
      const amt = c.createGain();
      amt.gain.setValueAtTime(0, when);
      amt.gain.linearRampToValueAtTime(f * depth, when + 0.35);
      lfo.connect(amt);
      amt.connect(target);
      lfo.start(when);
      lfo.stop(end);
    };

    const play = (voice: Voice, when: number, f: number, secs: number, gain: number, bend = 0) => {
      const end = when + secs + 0.4;
      if (voice === 'zheng') {
        const src = c.createBufferSource();
        src.buffer = stringBuffer(c, f);
        const g = c.createGain();
        g.gain.value = gain * 0.8;
        src.connect(g);
        g.connect(out);
        if (bend) {
          src.playbackRate.setValueAtTime(1, when + 0.12);
          src.playbackRate.linearRampToValueAtTime(2 ** (bend / 12), when + Math.min(secs, 0.5));
        }
        src.start(when);
        src.stop(when + 2.2);
        return;
      }
      const g = c.createGain();
      if (voice === 'erhu') {
        // Two slightly detuned saws through a soft filter: a bowed, nasal string, sliding into
        // each note from the last and swelling into vibrato.
        const filter = c.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = Math.min(4000, f * 6);
        filter.Q.value = 2;
        const body = c.createBiquadFilter();
        body.type = 'peaking';
        body.frequency.value = 1100;
        body.gain.value = 5;
        [1, 1.004].forEach((detune) => {
          const osc = c.createOscillator();
          osc.type = 'sawtooth';
          const from = lastFreq.erhu;
          if (from && Math.abs(from - f) / f < 0.6) {
            osc.frequency.setValueAtTime(from * detune, when);
            osc.frequency.exponentialRampToValueAtTime(f * detune, when + 0.09);
          } else osc.frequency.setValueAtTime(f * detune, when);
          if (bend) osc.frequency.exponentialRampToValueAtTime(f * detune * 2 ** (bend / 12), when + secs);
          vibrato(osc.frequency, when, end, f, 5.6, 0.012);
          osc.connect(filter);
          osc.start(when);
          osc.stop(end);
        });
        filter.connect(body);
        body.connect(g);
        env(g, when, gain * 0.16, 0.09, secs, 0.18);
        lastFreq.erhu = f;
      } else {
        // The dizi: a pure tone and its octave, breath noise, a little chiff at the start.
        const osc = c.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        const over = c.createOscillator();
        over.type = 'triangle';
        over.frequency.value = f * 2;
        const og = c.createGain();
        og.gain.value = 0.18;
        vibrato(osc.frequency, when, end, f, 5, 0.008);
        osc.connect(g);
        over.connect(og);
        og.connect(g);
        osc.start(when);
        over.start(when);
        osc.stop(end);
        over.stop(end);
        const breath = c.createBufferSource();
        breath.buffer = noiseBuffer(c);
        const bp = c.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = f * 2;
        bp.Q.value = 3;
        const bg = c.createGain();
        env(bg, when, gain * 0.05, 0.02, secs, 0.1);
        breath.connect(bp);
        bp.connect(bg);
        bg.connect(out);
        breath.start(when);
        breath.stop(end);
        env(g, when, gain * 0.32, 0.05, secs, 0.15);
        lastFreq.dizi = f;
      }
      g.connect(out);
    };

    const noiseHit = (when: number, o: { type: BiquadFilterType; f: number; q?: number; gain: number; decay: number }) => {
      const src = c.createBufferSource();
      src.buffer = noiseBuffer(c);
      const filter = c.createBiquadFilter();
      filter.type = o.type;
      filter.frequency.value = o.f;
      filter.Q.value = o.q ?? 1;
      const g = c.createGain();
      g.gain.setValueAtTime(o.gain, when);
      g.gain.exponentialRampToValueAtTime(0.0001, when + o.decay);
      src.connect(filter);
      filter.connect(g);
      g.connect(out);
      src.start(when);
      src.stop(when + o.decay + 0.05);
    };

    const tone = (when: number, f0: number, f1: number, gain: number, decay: number, type: OscillatorType = 'sine') => {
      const osc = c.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(f0, when);
      osc.frequency.exponentialRampToValueAtTime(f1, when + decay * 0.6);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(gain, when + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, when + decay);
      osc.connect(g);
      g.connect(out);
      osc.start(when);
      osc.stop(when + decay + 0.05);
    };

    const at = (beats: number) => t0 + beats * beat;
    const bar: Bar = {
      beat,
      n: barN,
      theme(voice, p = {}) {
        let t = p.at ?? 0;
        const stop = t + (p.beats ?? 4);
        const speed = p.speed ?? 1;
        // Each mood starts the theme from its first note; it then runs on from bar to bar.
        while (t < stop - 0.01) {
          const [deg, len] = theme[cursor % theme.length];
          const beats = len * speed;
          play(voice, at(t), freq(deg, p.octave ?? 0, p.minor), Math.min(beats, stop - t) * beat * 0.95, p.gain ?? 0.4);
          t += beats;
          cursor += 1;
        }
      },
      note(voice, t, degree, beats, p = {}) {
        play(voice, at(t), freq(degree, p.octave ?? 0, p.minor), beats * beat * 0.95, p.gain ?? 0.4, p.bend ?? 0);
      },
      strum(t, degrees, p = {}) {
        degrees.forEach((d, i) => play('zheng', at(t) + i * (p.spread ?? 0.04), freq(d, p.octave ?? 0, p.minor), beat, (p.gain ?? 0.35) * (1 - i * 0.1)));
      },
      drone(p = {}) {
        const g = c.createGain();
        const secs = 4 * beat;
        const filter = c.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 380;
        [freq(0, -1, p.minor), freq(3, -2, p.minor)].forEach((f) => {
          [1, 1.006].forEach((d) => {
            const osc = c.createOscillator();
            osc.type = 'sawtooth';
            osc.frequency.value = f * d;
            osc.connect(filter);
            osc.start(t0);
            osc.stop(t0 + secs + 0.6);
          });
        });
        filter.connect(g);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime((p.gain ?? 0.25) * 0.12, t0 + 0.6);
        g.gain.setValueAtTime((p.gain ?? 0.25) * 0.12, t0 + secs - 0.2);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + secs + 0.5);
        g.connect(out);
      },
      drum(t, p = {}) {
        const when = at(t);
        const top = p.low ? 70 : 105;
        tone(when, top, top * 0.5, (p.gain ?? 0.6) * 0.9, p.low ? 0.5 : 0.4);
        noiseHit(when, { type: 'lowpass', f: p.low ? 300 : 800, gain: (p.gain ?? 0.6) * 0.3, decay: 0.08 });
      },
      clap(t, p = {}) {
        // 板: a hard wooden crack.
        const when = at(t);
        tone(when, 1250, 1100, (p.gain ?? 0.3) * 0.5, 0.06, 'triangle');
        noiseHit(when, { type: 'highpass', f: 2500, gain: (p.gain ?? 0.3) * 0.4, decay: 0.03 });
      },
      roll(from, to, p = {}) {
        // Strokes closing in, as the clapper does before the gong.
        let t = from;
        let gap = 0.5;
        while (t < to) {
          bar.clap(t, { gain: (p.gain ?? 0.35) * (0.6 + (0.4 * (t - from)) / (to - from)) });
          t += gap;
          gap = Math.max(0.09, gap * 0.78);
        }
      },
      jing(t, p = {}) {
        // 小鑼: a small gong whose pitch slides up.
        tone(at(t), 640, 760, (p.gain ?? 0.25) * 0.5, 0.9);
        tone(at(t), 640 * 2.4, 760 * 2.4, (p.gain ?? 0.25) * 0.12, 0.5);
      },
      cymbal(t, p = {}) {
        noiseHit(at(t), { type: 'highpass', f: 5000, gain: (p.gain ?? 0.2) * 0.6, decay: 0.7 });
        noiseHit(at(t), { type: 'bandpass', f: 3200, q: 4, gain: (p.gain ?? 0.2) * 0.3, decay: 0.4 });
      },
      gong(t, p = {}) {
        const when = at(t);
        [1, 1.48, 2.11, 2.73, 3.6].forEach((r, i) => {
          const osc = c.createOscillator();
          osc.frequency.value = 92 * r;
          const g = c.createGain();
          const peak = ((p.gain ?? 0.4) * 0.5) / (i + 1);
          g.gain.setValueAtTime(0.0001, when);
          g.gain.exponentialRampToValueAtTime(peak, when + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, when + 5 - i * 0.7);
          osc.connect(g);
          g.connect(out);
          osc.start(when);
          osc.stop(when + 5.2);
        });
      },
      chance: (q) => Math.random() < q,
    };
    spec.bar(bar);
    return 4 * beat;
  }

  function fill(seconds: number) {
    if (!ctx || !mood || !layer) return;
    while (barAt < ctx.currentTime + seconds) {
      barAt = Math.max(barAt, ctx.currentTime + 0.03);
      barAt += writeBar(mood, barAt);
      barN += 1;
    }
  }

  const realtime = () => typeof AudioContext !== 'undefined' && ctx instanceof AudioContext;

  return {
    start() {
      const c = setup();
      if (!c) return;
      if (realtime()) {
        void (c as AudioContext).resume();
        if (!timer) timer = window.setInterval(() => fill(0.5), 100);
      }
    },
    mood(m, s) {
      const sameScore = s === undefined || s === score;
      if (s !== undefined) score = s;
      if (m === mood && sameScore) return;
      mood = m;
      if (!ctx || !master) return;
      newLayer(0.5);
      barN = 0;
      cursor = 0;
      barAt = ctx.currentTime + 0.08;
      if (m) fill(0.5);
    },
    duck(down) {
      ducks = Math.max(0, ducks + (down ? 1 : -1));
      if (!ctx || !master) return;
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(level(), now + 0.35);
    },
    fill,
    stop() {
      clearInterval(timer);
      timer = 0;
      mood = null;
      ducks = 0;
      if (realtime()) void (ctx as AudioContext).close();
      ctx = o.context ?? null;
      master = null;
      layer = null;
      strings.clear();
      noise = null;
      barAt = 0;
    },
    get playing() {
      return !!ctx && !!mood;
    },
    get current() {
      return mood;
    },
  };
}
