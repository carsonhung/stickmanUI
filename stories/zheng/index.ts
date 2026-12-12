import type { Action, Story } from 'stickmanui-rig';
import { line } from './verses';

// 聽陳蕾士的琴箏: a poet listens to 陳蕾士 play the zheng, and the music fills the room with
// water, hills, geese and rain, then leaves it quiet. A first draft of the pages: each page holds
// two placeholder lines of the poem; move the `line()` numbers to match the stanzas once the text
// is in `verses.ts`. The captions are our own words, not the poem's.

type T = Record<'en' | 'zh-Hant' | 'zh-Hans', string>;

export const BOOK = {
  title: { en: 'Listening to Chen Lei-shi’s Zheng', 'zh-Hant': '聽陳蕾士的琴箏', 'zh-Hans': '听陈蕾士的琴筝' } as T,
  author: { en: 'after the poem by Yu Kwang-chung', 'zh-Hant': '據余光中詩意', 'zh-Hans': '据余光中诗意' } as T,
  blurb: {
    en: 'One evening, thirteen strings, and everything a listener sees while they ring.',
    'zh-Hant': '一個晚上，十三根弦，和弦聲響起時聽者眼前的一切。',
    'zh-Hans': '一个晚上，十三根弦，和弦声响起时听者眼前的一切。',
  } as T,
};

const player = 'chen';
const poet = 'yu';
/** Strings `a` to `b` in order, either way. */
const run = (a: number, b: number) => Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => a + Math.sign(b - a) * i);
const tremolo = (k: number, n: number) => Array<number>(n).fill(k);
const pluck = (strings: number[], gap = 220, bend?: number): Action => ({ pluck: 'zheng', strings, gap, bend });

export const ZHENG: Story = {
  title: BOOK.title,
  stage: { width: 640, height: 280, groundY: 250, label: '聽陳蕾士的琴箏' },
  beats: [
    {
      caption: {
        en: 'Evening. A plain room, a window, a moon. The player sits down at the zheng; the poet takes a chair.',
        'zh-Hant': '夜裏，一間素淨的房間，一扇窗，一輪月。琴人坐到箏前，詩人在旁坐下。',
        'zh-Hans': '夜里，一间素净的房间，一扇窗，一轮月。琴人坐到筝前，诗人在旁坐下。',
      },
      steps: [
        [
          { draw: 'window', kind: 'window', x: 250 },
          { draw: 'moon', kind: 'moon', x: 254, z: 115, scale: 0.45, tone: 'soft' },
        ],
        { draw: 'chair', kind: 'chair', x: 110 },
        [
          { enter: poet, name: { en: 'Yu Kwang-chung', 'zh-Hant': '余光中', 'zh-Hans': '余光中' }, from: 40, x: 110, face: 'calm' },
          { enter: player, name: { en: 'Chen Lei-shi', 'zh-Hant': '陳蕾士', 'zh-Hans': '陈蕾士' }, from: 560, x: 400, face: 'calm', tone: 'accent' },
        ],
        [
          { play: poet, clip: 'listen' },
          { turn: player, facing: 0 },
          { draw: 'zheng', kind: 'zheng', x: 400, front: true },
        ],
        { play: player, clip: 'pluck', speed: 0.15 },
        { verse: line(0) },
        { verse: line(1) },
      ],
    },
    {
      caption: {
        en: 'The first notes, one at a time, each left to ring out before the next.',
        'zh-Hant': '第一聲，一聲一聲地彈，每一聲都讓它響完才彈下一聲。',
        'zh-Hans': '第一声，一声一声地弹，每一声都让它响完才弹下一声。',
      },
      steps: [
        { play: player, clip: 'pluck', speed: 1 },
        [pluck([8, 6, 5], 650), { verse: line(2) }],
        pluck([3], 0, 2),
        { wait: 600 },
        [pluck([6, 5, 3, 2], 420), { verse: line(3) }],
      ],
    },
    {
      caption: {
        en: 'A run up the strings, and the floor is running water.',
        'zh-Hant': '一串音沿弦而上，腳下的地板成了流水。',
        'zh-Hans': '一串音沿弦而上，脚下的地板成了流水。',
      },
      steps: [
        [pluck(run(12, 4), 130), { draw: 'river', kind: 'river', x: 320, z: -6, w: 620, tone: 'soft', flow: 0.35 }],
        [pluck([4, 5, 6, 5, 4, 3], 260), { verse: line(4) }, { draw: 'ripple', kind: 'ripple', x: 250, z: -2, tone: 'soft', flow: 0.6 }],
        { verse: line(5) },
      ],
    },
    {
      caption: {
        en: 'Pressed notes bend and hold. Hills come up out of the mist behind the wall.',
        'zh-Hant': '按弦，音往上彎，停住。牆後的霧裏浮起山來。',
        'zh-Hans': '按弦，音往上弯，停住。墙后的雾里浮起山来。',
      },
      steps: [
        [{ erase: 'window' }, { erase: 'moon' }],
        [
          { draw: 'hills', kind: 'mountain', x: 280, z: 104, w: 420, h: 125, tone: 'soft' },
          { draw: 'mist', kind: 'mist', x: 280, z: 96, w: 400, tone: 'soft', flow: 0.12 },
          pluck([10], 0, 2),
        ],
        { wait: 700 },
        [pluck([7], 0, 2), { verse: line(6) }],
        { wait: 500 },
        [pluck([9, 7, 5], 600), { verse: line(7) }],
      ],
    },
    {
      caption: {
        en: 'A sweep across every string, and a line of geese crosses the sky.',
        'zh-Hant': '一手刮過所有的弦，一行雁飛過天空。',
        'zh-Hans': '一手刮过所有的弦，一行雁飞过天空。',
      },
      steps: [
        [
          pluck(run(0, 12), 45),
          { draw: 'geese', kind: 'geese', x: 700, z: 200, tone: 'soft', flow: 1.4 },
        ],
        [{ throw: 'geese', to: -60, z: 215, h: 0, duration: 7 }, pluck(run(12, 0), 60), { verse: line(8) }],
        { verse: line(9) },
      ],
    },
    {
      caption: {
        en: 'Fast tremolo on one string, then another: rain, close and loud. The poet shuts his eyes.',
        'zh-Hant': '一根弦上急急地搖，又換一根：雨，又近又密。詩人閉上眼睛。',
        'zh-Hans': '一根弦上急急地摇，又换一根：雨，又近又密。诗人闭上眼睛。',
      },
      steps: [
        [{ erase: 'geese' }, { erase: 'mist' }, { flow: 'river', speed: 0.9 }],
        [
          { draw: 'rain', kind: 'rain', x: 320, w: 680, h: 260, tone: 'soft', flow: 0.9 },
          pluck(tremolo(3, 16), 70),
          { play: poet, clip: 'ponder' },
          { face: poet, is: 'sad' },
        ],
        [pluck(tremolo(5, 14), 70), { verse: line(10) }],
        [pluck(tremolo(2, 18), 60), { verse: line(11) }],
      ],
    },
    {
      caption: {
        en: 'The rain thins out. One low string, then nothing but the room again.',
        'zh-Hant': '雨漸漸稀了。最後一根低弦，然後又只剩這間房。',
        'zh-Hans': '雨渐渐稀了。最后一根低弦，然后又只剩这间房。',
      },
      steps: [
        [{ erase: 'rain' }, { flow: 'river', speed: 0.15 }, pluck([5, 6, 8], 700)],
        [{ erase: 'hills' }, { erase: 'ripple' }, { verse: line(12) }],
        [pluck([12], 0), { play: player, clip: 'pluck', speed: 0.15 }, { play: poet, clip: 'listen' }, { face: poet, is: 'calm' }],
        [{ erase: 'river' }, { draw: 'window', kind: 'window', x: 250 }, { draw: 'moon', kind: 'moon', x: 254, z: 115, scale: 0.45, tone: 'soft' }],
        { verse: line(13) },
      ],
    },
  ],
};
