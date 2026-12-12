// The poem's own lines, spread over the book's pages.
//
// 余光中《聽陳蕾士的琴箏》 is still in copyright (余光中 died in 2017), so the book ships without
// its text: a reader pastes the poem in on the page (the demo keeps it only in their own browser),
// or calls `setPoem()`. Until then each page shows numbered placeholders, so the pages can be laid
// out and timed first.
import type { Text } from 'stickmanui-rig';

/** Pages in the book, each with two moments where verse is written in. */
export const PAGES = 7;

/** The pasted poem as lines for each page; `null` until there is one. */
let pages: string[][] | null = null;

/**
 * Use `text` as the poem. Stanzas are separated by blank lines: with at least one stanza a page,
 * whole stanzas are kept together on the pages, in order; otherwise the lines are shared out
 * evenly. Empty text goes back to the placeholders. Returns how many lines it found.
 */
export function setPoem(text: string): number {
  const stanzas = text
    .replace(/\r/g, '')
    .split(/\n\s*\n/)
    .map((s) => s.split('\n').map((l) => l.trim()).filter(Boolean))
    .filter((s) => s.length);
  const lines = stanzas.flat();
  if (!lines.length) {
    pages = null;
    return 0;
  }
  pages = Array.from({ length: PAGES }, () => [] as string[]);
  if (stanzas.length >= PAGES) {
    stanzas.forEach((s, i) => pages![Math.floor((i * PAGES) / stanzas.length)].push(...s));
  } else {
    lines.forEach((l, i) => pages![Math.floor((i * PAGES) / lines.length)].push(l));
  }
  return lines.length;
}

const CN = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
const cn = (n: number) => (n <= 10 ? CN[n] : n < 20 ? `十${n % 10 ? CN[n % 10] : ''}` : `${CN[Math.floor(n / 10)]}十${n % 10 ? CN[n % 10] : ''}`);

/** The first (`half` 0) or second (1) half of page `p`'s lines, one per row. */
function text(p: number, half: 0 | 1): string {
  if (!pages) return `〔第${cn(p * 2 + half + 1)}句〕`;
  const l = pages[p];
  const cut = Math.ceil(l.length / 2);
  return (half ? l.slice(cut) : l.slice(0, cut)).join('\n');
}

/**
 * Verse for a page, read when the page plays, so a poem pasted in later shows at once. The poem is
 * shown as written in every language; English readers get the caption below the picture.
 */
export function verse(p: number, half: 0 | 1): Text {
  const t = {} as Record<'zh-Hant' | 'zh-Hans' | 'en', string>;
  for (const k of ['zh-Hant', 'zh-Hans', 'en'] as const) Object.defineProperty(t, k, { get: () => text(p, half), enumerable: true });
  return t;
}
