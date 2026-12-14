// 三國演義 as a series of animated books: the shared reader (book-reader.ts) with this series'
// shelf, cast and wording.
import { bookReader } from './book-reader';
import { BOOKS, CAST, SERIES, type CastId } from '../../stories/sango';

bookReader({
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
});
