// A voice reads a story aloud: each beat's caption as the narrator, each speech bubble as its
// speaker. The player waits for a line to be said before it moves on, so with a voice on, the
// story keeps time with its reading, like a sound book.
//
// `speechVoice()` uses the browser's own speech (no files, every language the device has). For
// recorded narration, implement `Voice` with audio files instead: `speak` plays the clip for a
// line and resolves when it ends.

export interface SpeakOptions {
  lang: string;
  /** The speaker's actor id; none for the narrator. */
  who?: string;
  /** Called when the line starts to sound (it may have waited behind another). */
  onStart?: () => void;
  /** Called as the line is said, with how much of it has been said so far, from 0 to 1. */
  onProgress?: (done: number) => void;
}

export interface Voice {
  /** Say a line; resolves once it has been said, or skipped. `who` is the speaker's actor id, if any. */
  speak(text: string, o: SpeakOptions): Promise<void>;
  /** Stop at once, settling anything still being said. */
  stop(): void;
}

/** Story locales to speech locales: 繁中 is read in Cantonese, 简中 in Mandarin. */
export const SPEECH_LOCALES: Record<string, string> = { en: 'en-GB', 'zh-Hant': 'zh-HK', 'zh-Hans': 'zh-CN' };

const CJK = /[㐀-鿿]/;

/** Roughly how long a reader needs for some text, in ms: used to pace autoplay when nothing is read aloud. */
export function readingTime(text: string): number {
  if (!text) return 0;
  const perChar = CJK.test(text) ? 170 : 55;
  return Math.min(7000, 900 + text.length * perChar);
}

/** A steady pitch for each speaker, so characters sound apart from each other and from the narrator. */
function pitchFor(who?: string): number {
  if (!who) return 1;
  let h = 0;
  for (const ch of who) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return 0.75 + (h % 50) / 100;
}

/**
 * How natural a device voice is likely to sound, from its name: neural voices (Edge's
 * "Online (Natural)", Azure's "Neural") first, then Apple's premium and enhanced ones, then any
 * voice from the network (Chrome's Google voices), then the old voices built into the system.
 */
export function voiceQuality(v: Pick<SpeechSynthesisVoice, 'name' | 'localService'>): number {
  if (/natural|neural/i.test(v.name)) return 3;
  if (/premium|enhanced/i.test(v.name)) return 2;
  if (/google/i.test(v.name) || !v.localService) return 1;
  return 0;
}

/**
 * The browser's speech synthesis as a voice. Picks a voice for each language from those the
 * device has (Cantonese for 繁中 where there is one, else any Chinese voice), and of those the
 * most natural-sounding (see `voiceQuality`). Where speech is not available it says nothing and
 * resolves at once.
 */
export function speechVoice(o: { rate?: number; locales?: Record<string, string>; pitch?: (who?: string) => number } = {}): Voice {
  const synth = typeof speechSynthesis !== 'undefined' ? speechSynthesis : null;
  const locales = { ...SPEECH_LOCALES, ...o.locales };
  const pending = new Set<() => void>();
  const choose = (tag: string) => {
    const voices = synth?.getVoices() ?? [];
    const norm = (s: string) => s.replace('_', '-').toLowerCase();
    const best = (list: SpeechSynthesisVoice[]) =>
      list.reduce<SpeechSynthesisVoice | undefined>((a, v) => (!a || voiceQuality(v) > voiceQuality(a) ? v : a), undefined);
    return (
      best(voices.filter((v) => norm(v.lang) === norm(tag))) ??
      best(voices.filter((v) => norm(v.lang).startsWith(norm(tag).split('-')[0])))
    );
  };
  return {
    speak(text, { lang, who, onStart, onProgress }) {
      if (!synth || !text.trim()) return Promise.resolve();
      return new Promise((resolve) => {
        const tag = locales[lang] ?? lang;
        const u = new SpeechSynthesisUtterance(text);
        u.lang = tag;
        const v = choose(tag);
        if (v) u.voice = v;
        u.rate = o.rate ?? 1;
        u.pitch = (o.pitch ?? pitchFor)(who);
        let timer = 0;
        const done = () => {
          clearTimeout(timer);
          pending.delete(done);
          resolve();
        };
        // Some engines never fire `end`; give up after a generous reading time.
        timer = window.setTimeout(done, 4000 + readingTime(text) * 2);
        u.onstart = () => onStart?.();
        // Word boundaries, where the engine reports them, say how far the reading has got.
        u.onboundary = (e) => onProgress?.(Math.min(1, e.charIndex / text.length));
        u.onend = done;
        // Refused (no click yet) or failed: keep the page up for as long as it takes to read.
        u.onerror = () => {
          clearTimeout(timer);
          timer = window.setTimeout(done, readingTime(text));
        };
        pending.add(done);
        synth.speak(u);
      });
    },
    stop() {
      synth?.cancel();
      for (const done of [...pending]) done();
    },
  };
}

/**
 * A voice that plays recorded clips where there are some and falls back to another voice where
 * there are not. `folder(lang)` gives the address of the folder for the lines being read now (or
 * null for none): it holds a `manifest.json`, `{ "lines": { "<the line's text>": "<file>" } }`,
 * beside the audio files. Lines are said one after another, in the order they were asked for,
 * since a story asks for a page's caption and each bubble's line while the picture moves.
 */
export function clipVoice(fallback: Voice, folder: (lang: string) => string | null): Voice {
  type Lines = Record<string, string>;
  const manifests = new Map<string, Promise<Lines>>();
  const load = (dir: string): Promise<Lines> => {
    let m = manifests.get(dir);
    if (!m) {
      m = fetch(`${dir}/manifest.json`)
        .then((r) => (r.ok ? r.json() : { lines: {} }))
        .then((j: { lines?: Lines }) => j.lines ?? {})
        .catch(() => ({}));
      manifests.set(dir, m);
    }
    return m;
  };

  let queue: Promise<void> = Promise.resolve();
  let epoch = 0;
  let audio: HTMLAudioElement | null = null;
  const pending = new Set<() => void>();

  const play = (url: string, text: string, o: SpeakOptions) =>
    new Promise<void>((resolve) => {
      const a = new Audio(url);
      audio = a;
      let timer = 0;
      const done = () => {
        clearTimeout(timer);
        pending.delete(done);
        if (audio === a) audio = null;
        resolve();
      };
      pending.add(done);
      a.onplaying = () => o.onStart?.();
      a.ontimeupdate = () => a.duration && o.onProgress?.(Math.min(1, a.currentTime / a.duration));
      a.onended = done;
      // Not loaded, or the browser wants a click first: keep the line up as long as it takes to read.
      const wait = () => {
        timer = window.setTimeout(done, readingTime(text));
      };
      a.onerror = wait;
      a.play().catch(wait);
    });

  return {
    speak(text, o) {
      if (!text.trim()) return Promise.resolve();
      const mine = epoch;
      const dir = folder(o.lang);
      const line = queue.then(async () => {
        if (mine !== epoch) return;
        const lines = dir ? await load(dir) : {};
        if (mine !== epoch) return;
        const clip = lines[text];
        if (clip) await play(`${dir}/${clip}`, text, o);
        else await fallback.speak(text, o);
      });
      queue = line;
      return line;
    },
    stop() {
      epoch += 1;
      audio?.pause();
      for (const done of [...pending]) done();
      fallback.stop();
      queue = Promise.resolve();
    },
  };
}
