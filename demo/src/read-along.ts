// Read-along text: the page's words, with the sentence being read marked as the voice gets to
// it. A recorded clip only says how far through it is, so each sentence's share of the time is
// guessed from its length, with a little extra for the pause at each stop.

const SENTENCE = /[^。！？!?…]+[。！？!?…]*[」』”’"]*\s*/g;

/** How long a piece of text takes to say, in rough units: a pause counts for more than a word. */
function weight(s: string): number {
  let w = 0;
  for (const ch of s) w += /[。！？!?…]/.test(ch) ? 3 : /[，、；：,;:]/.test(ch) ? 2 : /\s/.test(ch) ? 0.3 : /[一-鿿]/.test(ch) ? 1 : 0.35;
  return w;
}

export function readAlong(el: HTMLElement) {
  let text = '';
  let spans: HTMLSpanElement[] = [];
  let ends: number[] = [];
  const mark = (i: number) => spans.forEach((s, k) => s.classList.toggle('is-reading', k === i));
  return {
    /** Show a page's text, split into sentences. */
    set(t: string) {
      text = t;
      el.textContent = '';
      const parts = t.match(SENTENCE) ?? (t ? [t] : []);
      let sum = 0;
      ends = parts.map((p) => (sum += weight(p)));
      ends = ends.map((e) => e / (sum || 1));
      spans = parts.map((p) => {
        const s = document.createElement('span');
        s.textContent = p;
        el.append(s);
        return s;
      });
    },
    /** The voice has read `done` (0 to 1) of `t`: mark its sentence, or none once it has ended. */
    read(t: string, done: number) {
      if (t !== text) return;
      mark(done >= 1 ? -1 : ends.findIndex((e) => done < e));
    },
    clear: () => mark(-1),
  };
}
