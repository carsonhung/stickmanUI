// The poem's own lines go here, one string per line, in order.
//
// 余光中《聽陳蕾士的琴箏》 is still in copyright (余光中 died in 2017), so the repository ships
// without its text: paste the lines in from your copy for a private build, and ask the estate
// before publishing a book that shows the whole poem. Until a line is filled in, its page shows a
// numbered placeholder, so the pages can be laid out and timed first.
export const VERSES: { 'zh-Hant': string[]; 'zh-Hans': string[] } = {
  'zh-Hant': [],
  'zh-Hans': [],
};

const CN = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
const cn = (n: number) => (n <= 10 ? CN[n] : n < 20 ? `十${n % 10 ? CN[n % 10] : ''}` : `${CN[Math.floor(n / 10)]}十${n % 10 ? CN[n % 10] : ''}`);

/** Line `i` (from 0) of the poem, or a placeholder until it is pasted in above. */
export function line(i: number) {
  const hant = VERSES['zh-Hant'][i] ?? `〔第${cn(i + 1)}句〕`;
  const hans = VERSES['zh-Hans'][i] ?? VERSES['zh-Hant'][i] ?? `〔第${cn(i + 1)}句〕`;
  // The poem is shown in Chinese in every language; English readers get the caption below.
  return { 'zh-Hant': hant, 'zh-Hans': hans, en: hant };
}
