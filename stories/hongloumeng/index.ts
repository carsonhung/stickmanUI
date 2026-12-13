import type { Story } from 'stickmanui-rig';
import { DAIYU_ARRIVES } from './01-daiyu-arrives';
import { BURYING_THE_BLOSSOMS } from './02-burying-the-blossoms';
import { CRAB_APPLE_CLUB } from './03-crab-apple-club';
import { GRANNY_LIU } from './04-granny-liu';
import { RED_PLUM_IN_THE_SNOW } from './05-red-plum-in-the-snow';
import { QINGWEN_MENDS_THE_CLOAK } from './06-qingwen-mends-the-cloak';
import { ASLEEP_AMONG_THE_PEONIES } from './07-asleep-among-the-peonies';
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
  title: { en: 'Dream of the Red Chamber', 'zh-Hant': '紅樓夢', 'zh-Hans': '红楼梦' } as T,
  subtitle: { en: 'An animated book in lines', 'zh-Hant': '一筆一劃動畫書', 'zh-Hans': '一笔一划动画书' } as T,
  opening: {
    en: 'Pages full of fanciful words, and a handful of bitter tears. They call the author a dreamer; who can tell what it all means?',
    'zh-Hant': '滿紙荒唐言，一把辛酸淚。都云作者痴，誰解其中味？',
    'zh-Hans': '满纸荒唐言，一把辛酸泪。都云作者痴，谁解其中味？',
  } as T,
};

// In story order. Add a book by writing its story file and setting `story` here.
export const BOOKS: Book[] = [
  {
    n: 1,
    chapters: [3],
    title: { en: 'Daiyu Comes to the Mansion', 'zh-Hant': '黛玉進府', 'zh-Hans': '黛玉进府' },
    blurb: {
      en: 'A shy girl comes to her grandmother’s great house, meets a laughing “pepper” and a boy with a jade, and is sure she has seen him before.',
      'zh-Hant': '黛玉第一次入賈府：外婆攬住佢喊，鳳姐未見人先聽到笑聲，仲有個戴住玉嘅寶玉話「呢個妹妹我見過㗎」。',
      'zh-Hans': '林黛玉抛父进京都，荣国府初会宝玉：「这个妹妹我曾见过的。」',
    },
    cover: ['jiamu', 'daiyu', 'baoyu'],
    story: DAIYU_ARRIVES,
  },
  {
    n: 2,
    chapters: [23, 28],
    title: { en: 'Burying the Blossoms', 'zh-Hant': '黛玉葬花', 'zh-Hans': '黛玉葬花' },
    blurb: {
      en: 'Petals fall all over the garden, and Daiyu gathers them with a hoe and a bag, so they need not be trodden into the mud.',
      'zh-Hant': '落花滿地，黛玉擔住花鋤，將啲花瓣裝入袋，再埋返落土度，唔使俾人踩爛。',
      'zh-Hans': '花谢花飞花满天，红消香断有谁怜？',
    },
    cover: ['daiyu', 'baoyu'],
    story: BURYING_THE_BLOSSOMS,
  },
  {
    n: 3,
    chapters: [37],
    title: { en: 'The Crab-Apple Poetry Club', 'zh-Hant': '海棠詩社', 'zh-Hans': '海棠诗社' },
    blurb: {
      en: 'Tanchun starts a poetry club. Everyone picks a pen name, and they all write about the white crab-apple flower.',
      'zh-Hant': '探春搞咗個詩社，個個改個雅號，仲要趕住喺一支香燒完之前寫好白海棠。',
      'zh-Hans': '秋爽斋偶结海棠社，众人各起别号，咏白海棠。',
    },
    cover: ['tanchun', 'baochai', 'daiyu'],
    story: CRAB_APPLE_CLUB,
  },
  {
    n: 4,
    chapters: [40, 41],
    title: { en: 'Granny Liu in the Grand View Garden', 'zh-Hant': '劉姥姥進大觀園', 'zh-Hans': '刘姥姥进大观园' },
    blurb: {
      en: 'A countrywoman sees the great garden, chases a pigeon egg round her plate with ivory chopsticks, and makes everyone laugh until they cry.',
      'zh-Hant': '劉姥姥入大觀園，用象牙筷夾鴿蛋，點夾都夾唔起，笑到成班人碌地。',
      'zh-Hans': '老刘，老刘，食量大似牛，吃一个老母猪不抬头！',
    },
    cover: ['liulaolao', 'jiamu', 'xifeng'],
    story: GRANNY_LIU,
  },
  {
    n: 5,
    chapters: [49, 50],
    title: { en: 'Red Plum in a World of Snow', 'zh-Hant': '白雪紅梅', 'zh-Hans': '白雪红梅' },
    blurb: {
      en: 'Snow covers the garden. The cousins roast venison out of doors, write poems in turn, and send Baoyu to fetch a branch of red plum.',
      'zh-Hant': '大雪落滿成個園，姊妹喺蘆雪庵燒鹿肉、輪住作詩，仲罰寶玉去攞枝紅梅返嚟。',
      'zh-Hans': '琉璃世界白雪红梅，脂粉香娃割腥啖膻。',
    },
    cover: ['xiangyun', 'baoyu', 'baochai'],
    story: RED_PLUM_IN_THE_SNOW,
  },
  {
    n: 6,
    chapters: [52],
    title: { en: 'Qingwen Mends the Peacock Cloak', 'zh-Hant': '晴雯補裘', 'zh-Hans': '晴雯补裘' },
    blurb: {
      en: 'Baoyu burns a hole in his peacock-feather cloak, and Qingwen, sick with fever, sews it up through the night.',
      'zh-Hant': '寶玉件雀金裘燒穿咗個窿，晴雯發緊燒，都捱通宵幫佢補返好。',
      'zh-Hans': '勇晴雯病补雀金裘。',
    },
    cover: ['qingwen', 'baoyu'],
    story: QINGWEN_MENDS_THE_CLOAK,
  },
  {
    n: 7,
    chapters: [62],
    title: { en: 'Asleep among the Peonies', 'zh-Hant': '湘雲醉眠', 'zh-Hans': '湘云醉眠' },
    blurb: {
      en: 'At Baoyu’s birthday party, Xiangyun drinks a little too much and falls asleep on a stone bench under the peonies, covered in petals.',
      'zh-Hant': '寶玉生日，湘雲飲多咗兩杯，喺芍藥花下面張石凳瞓著咗，成身都係花瓣。',
      'zh-Hans': '憨湘云醉眠芍药裀。',
    },
    cover: ['xiangyun', 'baochai'],
    story: ASLEEP_AMONG_THE_PEONIES,
  },
];
