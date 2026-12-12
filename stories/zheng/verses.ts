// The poem's own lines, spread over the book's pages.
//
// 黃國彬《聽陳蕾士的琴箏》(1982) is in copyright, so the book ships without its text: a reader
// pastes the poem in on the page (the demo keeps it only in their own browser), or calls
// `setPoem()`. Until then each page shows a placeholder for its stanza, so the pages can be laid
// out and timed first.
import { liveText, splitPages, type Text } from 'stickmanui-rig';

/** Pages in the book: one for each of the poem's ten stanzas. */
export const PAGES = 10;

/** The pasted poem as lines for each page; `null` until there is one. */
let pages: string[][] | null = null;

/**
 * Use `text` as the poem: its ten stanzas land one to a page (see `splitPages()`). Empty text goes
 * back to the placeholders. Returns how many lines it found.
 */
export function setPoem(text: string): number {
  pages = splitPages(text, PAGES);
  return pages ? pages.flat().length : 0;
}

const CN = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
const cn = (n: number) => (n <= 10 ? CN[n] : n < 20 ? `十${n % 10 ? CN[n % 10] : ''}` : `${CN[Math.floor(n / 10)]}十${n % 10 ? CN[n % 10] : ''}`);

/** The first (`half` 0) or second (1) half of page `p`'s lines, one per row. */
function text(p: number, half: 0 | 1): string {
  if (!pages) return half ? '' : `〔第${cn(p + 1)}段〕`;
  const l = pages[p];
  const cut = Math.ceil(l.length / 2);
  return (half ? l.slice(cut) : l.slice(0, cut)).join('\n');
}

/**
 * Verse for a page, read when the page plays, so a poem pasted in later shows at once. The poem is
 * shown as written in every language; English readers get the caption below the picture.
 */
export const verse = (p: number, half: 0 | 1): Text => liveText(() => text(p, half));
