// A voice that plays recorded clips where a book has them (made once with
// demo/scripts/voice-book.mjs) and falls back to the device's own speech where it hasn't.
// Lines are said one after another, in the order they were asked for: the player asks for the
// caption and then each bubble's line while the picture moves.

import { readingTime, type SpeakOptions, type Voice } from 'stickmanui-rig';

type Manifest = Record<string, string>;

export function clipVoice(fallback: Voice, folder: () => string | null): Voice {
  const manifests = new Map<string, Promise<Manifest>>();
  const load = (key: string): Promise<Manifest> => {
    let m = manifests.get(key);
    if (!m) {
      m = fetch(`${import.meta.env.BASE_URL}voice/${key}/manifest.json`)
        .then((r) => (r.ok ? r.json() : { lines: {} }))
        .then((j: { lines?: Manifest }) => j.lines ?? {})
        .catch(() => ({}));
      manifests.set(key, m);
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
      a.onerror = () => {
        timer = window.setTimeout(done, readingTime(text));
      };
      a.play().catch(() => {
        timer = window.setTimeout(done, readingTime(text));
      });
    });

  return {
    speak(text, o) {
      if (!text.trim()) return Promise.resolve();
      const mine = epoch;
      const dir = folder();
      const line = queue.then(async () => {
        if (mine !== epoch) return;
        const lines = dir ? await load(`${dir}/${o.lang}`) : {};
        if (mine !== epoch) return;
        const clip = lines[text];
        if (clip) await play(`${import.meta.env.BASE_URL}voice/${dir}/${o.lang}/${clip}`, text, o);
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
