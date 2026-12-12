import type { Action, Story } from 'stickmanui-rig';
import { verse } from './verses';

// 黃國彬《聽陳蕾士的琴箏》(1982): one afternoon in the music room at Chung Chi College, 陳蕾士
// plays the zheng for 思果 and the poet, and the music fills the room with a lake at dawn, a moonlit
// night, the Milky Way, hawks in a frosty sky, wind and rain, a snow mountain and a palace under the
// moon. One page for each of the poem's ten stanzas; each writes its stanza in, in two halves (see
// `verses.ts`). The captions are our own words, not the poem's.

type T = Record<'en' | 'zh-Hant' | 'zh-Hans', string>;

export const BOOK = {
  title: { en: 'Listening to Chen Lei-shi’s Zheng', 'zh-Hant': '聽陳蕾士的琴箏', 'zh-Hans': '听陈蕾士的琴筝' } as T,
  author: { en: 'after the poem by Laurence Wong (Wong Kwok-pun), 1982', 'zh-Hant': '據黃國彬詩意（一九八二）', 'zh-Hans': '据黄国彬诗意（一九八二）' } as T,
  blurb: {
    en: 'An afternoon in a quiet music room, thirteen strings, and everything two listeners see while they ring.',
    'zh-Hant': '幽靜的音樂室裏一個下午，十三根弦，和弦聲響起時兩位聽者眼前的一切。',
    'zh-Hans': '幽静的音乐室里一个下午，十三根弦，和弦声响起时两位听者眼前的一切。',
  } as T,
};

const player = 'chen';
const poet = 'wong';
const friend = 'siguo';
/** Strings `a` to `b` in order, either way. */
const run = (a: number, b: number) => Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => a + Math.sign(b - a) * i);
const tremolo = (k: number, n: number) => Array<number>(n).fill(k);
const pluck = (strings: number[], gap = 220, bend?: number): Action => ({ pluck: 'zheng', strings, gap, bend });
const soft = 'soft' as const;
const stars = (xs: [number, number][]): Action[] => xs.map(([x, z], i) => ({ draw: `star${i}`, kind: 'star', x, z, scale: 0.45, tone: soft }));
const unstars = (n: number): Action[] => Array.from({ length: n }, (_, i) => ({ erase: `star${i}` }));
const SKY: [number, number][] = [[90, 220], [170, 190], [230, 232], [300, 205], [360, 226], [470, 214]];

export const ZHENG: Story = {
  title: BOOK.title,
  stage: { width: 640, height: 280, groundY: 250, label: '聽陳蕾士的琴箏' },
  beats: [
    // Stanza 1.
    {
      caption: {
        en: 'A quiet music room with ivy at the window. He sweeps his sleeve across the strings and the world seems to wake: a waterbird glides down over West Lake at first light.',
        'zh-Hant': '幽靜的音樂室，窗外長着常春藤。他衣袖一揮掃過琴弦，四周彷彿都醒了：一隻水鳥在清早的西湖上滑翔下來。',
        'zh-Hans': '幽静的音乐室，窗外长着常春藤。他衣袖一挥扫过琴弦，四周仿佛都醒了：一只水鸟在清早的西湖上滑翔下来。',
      },
      steps: [
        [
          { draw: 'window', kind: 'window', x: 250 },
          { draw: 'ivy', kind: 'bush', x: 250, z: 70, scale: 0.8, tone: soft },
          { draw: 'chair1', kind: 'chair', x: 60 },
          { draw: 'chair2', kind: 'chair', x: 140 },
        ],
        [
          { enter: friend, name: { en: 'Si Guo', 'zh-Hant': '思果', 'zh-Hans': '思果' }, from: -20, x: 60, face: 'calm' },
          { enter: poet, name: { en: 'Laurence Wong', 'zh-Hant': '黃國彬', 'zh-Hans': '黄国彬' }, from: 20, x: 140, face: 'calm' },
          { enter: player, name: { en: 'Chen Lei-shi', 'zh-Hant': '陳蕾士', 'zh-Hans': '陈蕾士' }, from: 560, x: 400, face: 'calm', tone: 'accent' },
        ],
        [
          { play: friend, clip: 'listen' },
          { play: poet, clip: 'listen' },
          { turn: player, facing: 0 },
          { draw: 'zheng', kind: 'zheng', x: 400, front: true },
        ],
        [{ play: player, clip: 'pluck', speed: 0.15 }, { seat: player, at: 'zheng' }],
        [pluck(run(0, 12), 45), { draw: 'lake', kind: 'river', x: 320, z: -6, w: 620, tone: soft, flow: 0.25 }],
        [
          { draw: 'bird', kind: 'bird', x: 40, z: 230, scale: 1.2, tone: soft },
          { verse: verse(0, 0) },
        ],
        [{ throw: 'bird', to: 300, z: 4, h: 0, duration: 2.6 }, pluck([9, 8, 6], 700)],
        [{ erase: 'bird' }, { draw: 'ripple', kind: 'ripple', x: 300, z: -2, tone: soft, flow: 0.5 }, pluck([5], 0)],
        { verse: verse(0, 1) },
      ],
    },
    // Stanza 2.
    {
      caption: {
        en: 'Night. Moonlight wavers in the water, dew settles quietly on the osmanthus, and the scent of water lilies grows cool above the lake.',
        'zh-Hant': '夜裏，月光在水中晃動，露水悄悄落在桂花上，睡蓮的清香在湖上漸漸變涼。',
        'zh-Hans': '夜里，月光在水中晃动，露水悄悄落在桂花上，睡莲的清香在湖上渐渐变凉。',
      },
      steps: [
        [{ erase: 'ripple' }, { erase: 'ivy' }],
        [{ draw: 'moon', kind: 'moon', x: 330, z: 205, scale: 0.9, tone: soft }, pluck([7], 0, 1)],
        { wait: 500 },
        [{ draw: 'cool', kind: 'mist', x: 300, z: 20, w: 520, tone: soft, flow: 0.08 }, pluck([6, 5], 800), { verse: verse(1, 0) }],
        [pluck([8, 6, 7], 650), { verse: verse(1, 1) }],
      ],
    },
    // Stanza 3.
    {
      caption: {
        en: 'A drop of dew taps the moon’s reflection. The sound floats in through the window on a southern breeze; the lake trembles once and settles.',
        'zh-Hant': '一滴露珠點在水中月影上，叮的一聲隨南風飄進窗來；湖面晃了一下，又平靜了。',
        'zh-Hans': '一滴露珠点在水中月影上，叮的一声随南风飘进窗来；湖面晃了一下，又平静了。',
      },
      steps: [
        [pluck([1], 0), { draw: 'drop', kind: 'ripple', x: 330, z: -2, tone: soft, flow: 0.7 }],
        { wait: 700 },
        [pluck([2], 0), { verse: verse(2, 0) }],
        { wait: 600 },
        [pluck([3, 1], 900), { flow: 'lake', speed: 0.6 }],
        [{ flow: 'lake', speed: 0 }, { erase: 'drop' }, { verse: verse(2, 1) }],
      ],
    },
    // Stanza 4.
    {
      caption: {
        en: 'His left hand presses and lifts, his right hand wanders, as if picking stars along the Milky Way. Then both hands swoop and wheel like falcons.',
        'zh-Hant': '左手按弦起伏，右手來回撥動，好像在銀河兩邊摘星。忽然兩手像隼一樣俯衝、盤旋。',
        'zh-Hans': '左手按弦起伏，右手来回拨动，好像在银河两边摘星。忽然两手像隼一样俯冲、盘旋。',
      },
      steps: [
        [{ erase: 'moon' }, { erase: 'cool' }, { erase: 'window' }],
        [...stars(SKY), { draw: 'galaxy', kind: 'mist', x: 290, z: 200, w: 460, tone: soft, flow: 0.05 }],
        [pluck([8], 0, 2), { verse: verse(3, 0) }],
        { wait: 400 },
        [pluck([6], 0, 1)],
        { wait: 400 },
        [
          { draw: 'falcon1', kind: 'bird', x: 120, z: 235, tone: soft },
          { draw: 'falcon2', kind: 'bird', x: 200, z: 225, tone: soft },
        ],
        [
          { throw: 'falcon1', to: 330, z: 120, h: 0, duration: 1.2 },
          { throw: 'falcon2', to: 420, z: 140, h: 0, duration: 1.3 },
          pluck(run(10, 2), 90),
        ],
        [
          { throw: 'falcon1', to: 520, z: 215, h: 0, duration: 1.2 },
          { throw: 'falcon2', to: 600, z: 200, h: 0, duration: 1.3 },
          pluck(run(2, 9), 90),
          { verse: verse(3, 1) },
        ],
      ],
    },
    // Stanza 5.
    {
      caption: {
        en: 'High notes jump from the strings into a frosty sky, and the low notes beat after them like hawks into the cold wind.',
        'zh-Hant': '高音從弦上跳起，飛進結霜的天空；低音像鷹一樣拍着翅膀追上去，迎着寒風。',
        'zh-Hans': '高音从弦上跳起，飞进结霜的天空；低音像鹰一样拍着翅膀追上去，迎着寒风。',
      },
      steps: [
        [...unstars(SKY.length), { erase: 'galaxy' }, { erase: 'falcon1' }, { erase: 'falcon2' }],
        [{ draw: 'frost', kind: 'mist', x: 300, z: 170, w: 520, tone: soft, flow: 0.3 }],
        [
          { draw: 'hawk1', kind: 'bird', x: 380, z: 60, tone: soft },
          { draw: 'hawk2', kind: 'bird', x: 420, z: 70, tone: soft },
          pluck([2, 0, 3, 1], 130),
        ],
        [
          { throw: 'hawk1', to: 220, z: 225, h: 0, duration: 1.4 },
          { throw: 'hawk2', to: 300, z: 238, h: 0, duration: 1.2 },
          pluck([7, 5, 8, 6, 9], 140),
          { verse: verse(4, 0) },
        ],
        [
          { draw: 'hawk3', kind: 'bird', x: 400, z: 60, tone: soft },
          { draw: 'hawk4', kind: 'bird', x: 440, z: 50, tone: soft },
        ],
        [
          { throw: 'hawk3', to: 120, z: 215, h: 0, duration: 1.4 },
          { throw: 'hawk4', to: 60, z: 232, h: 0, duration: 1.6 },
          pluck([11, 9, 12, 10], 160),
          { verse: verse(4, 1) },
        ],
      ],
    },
    // Stanza 6.
    {
      caption: {
        en: 'Ten fingers dart about like a startled hare, a gull, geese dropping to the sand. A west wind blows out of the bamboo, and leaves fall into the river.',
        'zh-Hant': '十指飛快跳動，像受驚的兔子、海鷗，像雁羣落向沙漠。西風吹出竹林，樹葉紛紛落進江裏。',
        'zh-Hans': '十指飞快跳动，像受惊的兔子、海鸥，像雁群落向沙漠。西风吹出竹林，树叶纷纷落进江里。',
      },
      steps: [
        [{ erase: 'frost' }, { erase: 'hawk1' }, { erase: 'hawk2' }, { erase: 'hawk3' }, { erase: 'hawk4' }],
        [{ draw: 'geese', kind: 'geese', x: 60, z: 235, tone: soft, flow: 1.4 }, pluck(run(4, 11), 80)],
        [{ throw: 'geese', to: 320, z: 140, h: 0, duration: 2 }, pluck(run(11, 3), 80), { verse: verse(5, 0) }],
        [
          { draw: 'bamboo', kind: 'bamboo', x: 250, tone: soft },
          { flow: 'lake', speed: 0.9 },
          { draw: 'leaf1', kind: 'petal', x: 230, z: 110, scale: 1.4, tone: soft },
          { draw: 'leaf2', kind: 'petal', x: 270, z: 120, scale: 1.4, tone: soft },
        ],
        [
          { throw: 'leaf1', to: 150, z: -4, h: 20, duration: 1.4 },
          { throw: 'leaf2', to: 330, z: -4, h: 30, duration: 1.7 },
          pluck(run(0, 12), 50),
          { verse: verse(5, 1) },
        ],
      ],
    },
    // Stanza 7.
    {
      caption: {
        en: 'A sudden shower lashes the window and the floating weed, flashing like swordplay, until the strings bring up the colours of dawn.',
        'zh-Hant': '一陣急雨打在窗上和水面的浮萍上，閃閃像舞劍；雨停了，弦聲把早晨的彩霞彈了出來。',
        'zh-Hans': '一阵急雨打在窗上和水面的浮萍上，闪闪像舞剑；雨停了，弦声把早晨的彩霞弹了出来。',
      },
      steps: [
        [{ erase: 'geese' }, { erase: 'bamboo' }, { erase: 'leaf1' }, { erase: 'leaf2' }],
        [
          { draw: 'window', kind: 'window', x: 250 },
          { draw: 'rain', kind: 'rain', x: 320, w: 680, h: 260, tone: soft, flow: 1 },
          { draw: 'weed', kind: 'ripple', x: 520, z: -2, tone: soft, flow: 0.9 },
          pluck(tremolo(3, 16), 65),
        ],
        [pluck(tremolo(5, 14), 65), { verse: verse(6, 0) }],
        [{ erase: 'rain' }, pluck(run(8, 2), 120)],
        [
          { draw: 'cloud', kind: 'cloud', x: 160, z: 190, scale: 0.9, tone: soft },
          { draw: 'sun', kind: 'sun', x: 330, z: 200, scale: 0.9, tone: soft },
          pluck([4, 6, 8], 300),
          { verse: verse(6, 1) },
        ],
      ],
    },
    // Stanza 8.
    {
      caption: {
        en: 'The snow stops, and the mountains and glaciers go quiet. On the peak of Kunlun the golden sun makes purple crystal sparkle.',
        'zh-Hant': '雪停了，羣山和冰川都安靜下來。崑崙山頂，金色陽光照得紫晶閃閃生光。',
        'zh-Hans': '雪停了，群山和冰川都安静下来。昆仑山顶，金色阳光照得紫晶闪闪生光。',
      },
      steps: [
        [{ erase: 'cloud' }, { erase: 'weed' }, { erase: 'window' }, { flow: 'lake', speed: 0.15 }],
        [
          { draw: 'kunlun', kind: 'mountain', x: 280, z: 104, w: 420, h: 125, tone: soft },
          { draw: 'snow', kind: 'snow', x: 200, z: 70, tone: soft, flow: 0.15 },
          { draw: 'snow2', kind: 'snow', x: 470, z: 80, tone: soft, flow: 0.12 },
        ],
        [pluck([0], 0), { verse: verse(7, 0) }],
        { wait: 700 },
        [pluck([2], 0)],
        { wait: 500 },
        [pluck([1, 3, 0], 450), { flow: 'snow', speed: 0 }, { flow: 'snow2', speed: 0 }, { verse: verse(7, 1) }],
      ],
    },
    // Stanza 9.
    {
      caption: {
        en: 'Suddenly all five fingers stop. Crystal clinks against ice, the snow mountain’s silver light hangs in mid-air, and even the Milky Way stops moving.',
        'zh-Hant': '五根手指忽然一齊停住。冰與晶相碰一響，雪山的銀光懸在半空，銀河也一動不動。',
        'zh-Hans': '五根手指忽然一齐停住。冰与晶相碰一响，雪山的银光悬在半空，银河也一动不动。',
      },
      steps: [
        [{ erase: 'sun' }, pluck(run(6, 1), 70)],
        [pluck([12, 7, 2], 25), { flow: 'lake', speed: 0 }, { play: player, clip: 'pluck', speed: 0 }],
        [...stars(SKY), { draw: 'galaxy', kind: 'mist', x: 290, z: 200, w: 460, tone: soft }, { verse: verse(8, 0) }],
        { wait: 900 },
        { verse: verse(8, 1) },
      ],
    },
    // Stanza 10.
    {
      caption: {
        en: 'Moonlight runs across the sky. Palace halls with upturned eaves listen in silence as the music drifts away and rises out of sight.',
        'zh-Hant': '月色淌過夜空。宮殿和翹起的屋簷默默聽着，樂聲越飄越遠，升上天去。',
        'zh-Hans': '月色淌过夜空。宫殿和翘起的屋檐默默听着，乐声越飘越远，升上天去。',
      },
      steps: [
        [{ erase: 'kunlun' }, { erase: 'snow' }, { erase: 'snow2' }, { erase: 'galaxy' }, ...unstars(SKY.length)],
        [
          { draw: 'palace', kind: 'gate', x: 290, z: 90, w: 220, tone: soft },
          { draw: 'moon', kind: 'moon', x: 470, z: 215, scale: 0.7, tone: soft },
          { play: player, clip: 'pluck', speed: 0.6 },
          pluck([9, 10, 11], 600),
        ],
        [pluck([12], 0), { verse: verse(9, 0) }],
        [{ erase: 'palace' }, { flow: 'lake', speed: 0.1 }, { play: player, clip: 'pluck', speed: 0.15 }],
        [{ erase: 'lake' }, { draw: 'window', kind: 'window', x: 250 }, { draw: 'ivy', kind: 'bush', x: 250, z: 70, scale: 0.8, tone: soft }],
        { verse: verse(9, 1) },
      ],
    },
  ],
};
