import type { Story } from 'stickmanui-rig';
import { PEACH_GARDEN_OATH } from './01-peach-garden-oath';
import { THREE_HEROES_AGAINST_LU_BU } from './02-three-heroes-against-lu-bu';
import { THREE_VISITS_TO_THE_COTTAGE } from './03-three-visits-to-the-cottage';
import { CHANGBAN } from './04-changban';
import { BORROWING_ARROWS } from './05-borrowing-arrows';
import { RED_CLIFFS } from './06-red-cliffs';
import { EMPTY_CITY } from './07-empty-city';
import { WUZHANG_PLAINS } from './08-wuzhang-plains';
import type { CastId } from './cast';

export { CAST, type CastId, type Character } from './cast';

type T = Record<'en' | 'zh-Hant' | 'zh-Hans', string>;

export interface Book {
  /** Book number in the series. */
  n: number;
  /** The novel's chapters (回) this book retells. */
  chapters: [number, number?];
  title: T;
  /** One line for the shelf and the cover. */
  blurb: T;
  /** Who is on the cover. */
  cover: CastId[];
  /** Missing until the book is written: it shows on the shelf as coming soon. */
  story?: Story;
}

export const SERIES = {
  title: { en: 'Romance of the Three Kingdoms', 'zh-Hant': '三國演義', 'zh-Hans': '三国演义' } as T,
  subtitle: { en: 'An animated book in lines', 'zh-Hant': '一筆一劃動畫書', 'zh-Hans': '一笔一划动画书' } as T,
  opening: {
    en: 'The empire, long divided, must unite; long united, must divide.',
    'zh-Hant': '話說天下大勢，分久必合，合久必分。',
    'zh-Hans': '话说天下大势，分久必合，合久必分。',
  } as T,
};

// In story order. Add a book by writing its story file and setting `story` here.
export const BOOKS: Book[] = [
  {
    n: 1,
    chapters: [1],
    title: { en: 'The Oath of the Peach Garden', 'zh-Hant': '桃園結義', 'zh-Hans': '桃园结义' },
    blurb: {
      en: 'Three strangers meet over a recruiting notice and swear to be brothers.',
      'zh-Hant': '一張告示，三個唔識嘅人，變咗三兄弟。',
      'zh-Hans': '一张榜文，三个陌生人，结为异姓兄弟。',
    },
    cover: ['guan', 'liu', 'zhang'],
    story: PEACH_GARDEN_OATH,
  },
  {
    n: 2,
    chapters: [5],
    title: { en: 'Three Heroes Against Lü Bu', 'zh-Hant': '三英戰呂布', 'zh-Hans': '三英战吕布' },
    blurb: {
      en: 'At Hulao Pass, the brothers take on the fiercest warrior alive, together.',
      'zh-Hant': '虎牢關前面，三兄弟一齊大戰全世界最勁嘅呂布。',
      'zh-Hans': '虎牢关前，三兄弟合战天下第一猛将。',
    },
    cover: ['zhang', 'lu', 'guan'],
    story: THREE_HEROES_AGAINST_LU_BU,
  },
  {
    n: 3,
    chapters: [37, 38],
    title: { en: 'Three Visits to the Thatched Cottage', 'zh-Hant': '三顧茅廬', 'zh-Hans': '三顾茅庐' },
    blurb: {
      en: 'Liu Bei calls three times on a hermit in the hills: Zhuge Liang.',
      'zh-Hant': '劉備去咗三次隆中，終於請到臥龍先生諸葛亮。',
      'zh-Hans': '刘备三上隆中，请出卧龙诸葛亮。',
    },
    cover: ['liu', 'zhuge'],
    story: THREE_VISITS_TO_THE_COTTAGE,
  },
  {
    n: 4,
    chapters: [41, 42],
    title: { en: 'Alone Through the Army at Changban', 'zh-Hant': '長坂坡', 'zh-Hans': '长坂坡' },
    blurb: {
      en: 'Zhao Yun rides back into Cao Cao’s army for Liu Bei’s infant son, and Zhang Fei holds the bridge alone.',
      'zh-Hant': '趙雲一個人一匹馬，衝入幾十萬大軍救阿斗；張飛喺橋頭大叫一聲，嚇走曹兵。',
      'zh-Hans': '赵子龙单骑救主，张翼德大闹长坂桥。',
    },
    cover: ['zhao', 'cao'],
    story: CHANGBAN,
  },
  {
    n: 5,
    chapters: [46],
    title: { en: 'Borrowing Arrows with Straw Boats', 'zh-Hant': '草船借箭', 'zh-Hans': '草船借箭' },
    blurb: {
      en: 'Asked for a hundred thousand arrows in ten days, Zhuge Liang needs three, and some fog.',
      'zh-Hant': '十日要十萬枝箭？孔明話三日就得，只要一場大霧。',
      'zh-Hans': '十日要十万支箭，孔明只要三日，和一场大雾。',
    },
    cover: ['zhuge', 'zhou'],
    story: BORROWING_ARROWS,
  },
  {
    n: 6,
    chapters: [46, 50],
    title: { en: 'Fire at Red Cliffs', 'zh-Hant': '火燒赤壁', 'zh-Hans': '火烧赤壁' },
    blurb: {
      en: 'A beaten general, a chained fleet, a borrowed wind and one spark decide the three kingdoms.',
      'zh-Hant': '苦肉計、連環計、借東風，一把火燒到曹操八十萬大軍走晒。',
      'zh-Hans': '苦肉计、连环计、借东风，一把火烧得曹军大败。',
    },
    cover: ['zhou', 'zhuge', 'cao'],
    story: RED_CLIFFS,
  },
  {
    n: 7,
    chapters: [95],
    title: { en: 'The Empty City', 'zh-Hant': '空城計', 'zh-Hans': '空城计' },
    blurb: {
      en: 'No army left, the gates wide open, and Zhuge Liang playing the zither on the wall.',
      'zh-Hant': '城入面冇兵，四道城門大開，孔明喺城樓上面笑住彈琴。',
      'zh-Hans': '城中无兵，四门大开，孔明城楼抚琴。',
    },
    cover: ['zhuge', 'simayi', 'simazhao'],
    story: EMPTY_CITY,
  },
  {
    n: 8,
    chapters: [103, 104],
    title: { en: 'The Last Trick of Zhuge Liang', 'zh-Hant': '死諸葛走生仲達', 'zh-Hans': '死诸葛走生仲达' },
    blurb: {
      en: 'Fire in the valley, rain from the sky, and a statue in a carriage: Zhuge Liang’s last game with Sima Yi.',
      'zh-Hant': '上方谷一把火，天降大雨；五丈原星落，一個木像仲嚇走司馬懿。',
      'zh-Hans': '上方谷火起，天降大雨；五丈原星落，木像吓退司马懿。',
    },
    cover: ['zhuge', 'simayi', 'jiangwei'],
    story: WUZHANG_PLAINS,
  },
];
