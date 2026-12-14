// 三國演義 as a series of animated books: the kit's reader (`bookReader()` in stickmanui-rig) with
// this series' shelf, cast and wording. The page keeps its own header and language switch.
import { bookReader } from 'stickmanui-rig';
import { BOOKS, CAST, SERIES, type CastId } from '../../stories/sango';

type Locale = 'en' | 'zh-Hant' | 'zh-Hans';
const KEY = 'stickmanui-lang';
const KIT: Record<Locale, string> = { en: '← stickmanUI', 'zh-Hant': '← stickmanUI', 'zh-Hans': '← stickmanUI' };

const reader = bookReader(
  document.querySelector<HTMLElement>('[data-reader]')!,
  {
    key: 'sango',
    books: BOOKS,
    cast: CAST,
    series: SERIES,
    hero: { who: 'liu', clip: 'salute' },
    castHint: {
      en: 'Everyone is one pen: tell them apart by hat, beard and what they carry.',
      'zh-Hant': '人人都係一枝筆畫出嚟：睇頂帽、把鬚同手上拎住乜嘢就分得出。',
      'zh-Hans': '人人都是一支笔画出来的：看帽子、胡子和手上拿着什么就能分辨。',
    },
    // The courtesy name (字), the way the novel often calls them.
    also: { en: 'also called {s}', 'zh-Hant': '字{s}', 'zh-Hans': '字{s}' },
    alsoOf: (id) => CAST[id as CastId].style,
  },
  {
    lang: (localStorage.getItem(KEY) as Locale) || 'en',
    // Recorded Cantonese lines, made with demo/scripts/voice-book.mjs.
    clips: `${import.meta.env.BASE_URL}voice`,
    // On a phone the book runs from edge to edge: the page's side padding is 0.75rem there.
    bleed: true,
  },
);

function applyLang(lang: Locale) {
  localStorage.setItem(KEY, lang);
  document.documentElement.lang = lang;
  document.querySelectorAll<HTMLElement>('[data-lang]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.lang === lang)));
  document.querySelector('[data-t="kit"]')!.textContent = KIT[lang];
  reader.setLang(lang);
}
document.querySelectorAll<HTMLElement>('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang as Locale)));
applyLang((localStorage.getItem(KEY) as Locale) || 'en');
