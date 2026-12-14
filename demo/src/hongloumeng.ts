// 紅樓夢 as a series of animated books: the shared reader (book-reader.ts) with this series'
// shelf, cast and wording.
import { bookReader } from './book-reader';
import { BOOKS, CAST, SERIES, type CastId } from '../../stories/hongloumeng';

bookReader({
  key: 'hongloumeng',
  books: BOOKS,
  cast: CAST,
  series: SERIES,
  hero: { who: 'daiyu', clip: 'wave' },
  castHint: {
    en: 'Everyone is one pen: tell them apart by hair, what hangs at the neck and what they carry.',
    'zh-Hant': '人人都係一枝筆畫出嚟：睇髮型、頸上戴住乜同手上拎住乜就分得出。',
    'zh-Hans': '人人都是一支笔画出来的：看发髻、颈上挂着什么和手上拿着什么就能分辨。',
  },
  // A pen name from the poetry club, or a nickname.
  also: { en: 'also called {s}', 'zh-Hant': '又叫{s}', 'zh-Hans': '又称{s}' },
  alsoOf: (id) => CAST[id as CastId].alias,
});
