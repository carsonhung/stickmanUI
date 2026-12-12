import type { Story } from 'stickmanui-rig';

// "The Gap": two figures, one ball, one torn page, and a line drawn to cross it.
export const THE_GAP: Story = {
  title: { en: 'The Gap', 'zh-Hant': '缺口', 'zh-Hans': '缺口' },
  stage: { width: 800, height: 340, groundY: 300 },
  beats: [
    {
      caption: { en: 'A blank page. Then, a line.', 'zh-Hant': '一張白紙。跟住，一條線。', 'zh-Hans': '一张白纸。然后，一条线。' },
      steps: [
        { enter: 'dot', name: { en: 'Dot', 'zh-Hant': '點點', 'zh-Hans': '点点' }, x: 170, tone: 'accent', face: 'calm' },
        { play: 'dot', clip: 'wave' },
        { say: 'dot', text: { en: 'Hello? Anyone here?', 'zh-Hant': '喂？有冇人呀？', 'zh-Hans': '你好？有人吗？' } },
      ],
    },
    {
      caption: { en: 'Something rolls in.', 'zh-Hant': '有嘢滾咗入嚟。', 'zh-Hans': '有东西滚了进来。' },
      steps: [
        { play: 'dot', clip: 'idle' },
        { draw: 'ball', kind: 'ball', x: 760 },
        { throw: 'ball', to: 260, h: 50, duration: 1 },
        [
          { face: 'dot', is: 'surprised' },
          { play: 'dot', clip: 'jump' },
          { say: 'dot', text: { en: 'A ball!', 'zh-Hant': '一個波！', 'zh-Hans': '一个球！' }, style: 'shout' },
        ],
      ],
    },
    {
      caption: { en: 'Its owner is not far behind.', 'zh-Hant': '個主人緊隨其後。', 'zh-Hans': '它的主人紧跟着来了。' },
      steps: [
        { enter: 'dash', name: { en: 'Dash', 'zh-Hant': '線仔', 'zh-Hans': '线线' }, from: 900, x: 600, clip: 'run', face: 'happy' },
        { say: 'dash', text: { en: 'Throw it back?', 'zh-Hant': '掟返俾我得唔得？', 'zh-Hans': '能扔回来吗？' } },
        { face: 'dot', is: 'happy' },
      ],
    },
    {
      steps: [
        { hush: 'dash' },
        { play: 'dot', clip: 'point' },
        { throw: 'ball', to: 560, h: 90, duration: 1.1 },
        [
          { play: 'dash', clip: 'cheer' },
          { say: 'dash', text: { en: 'Nice throw!', 'zh-Hant': '好波！', 'zh-Hans': '好球！' } },
        ],
      ],
    },
    {
      caption: { en: 'Then the page tore.', 'zh-Hant': '然後，張紙爛咗。', 'zh-Hans': '然后，纸撕破了。' },
      steps: [
        [
          { play: 'dash', clip: 'idle' },
          { play: 'dot', clip: 'idle' },
          { ground: [[-2000, 330], [470, 4000]] },
        ],
        [
          { face: 'dot', is: 'sad' },
          { face: 'dash', is: 'surprised' },
          { play: 'dot', clip: 'think' },
          { say: 'dot', text: { en: 'How do I get across?', 'zh-Hant': '點樣過去呢？', 'zh-Hans': '怎么过去呢？' }, style: 'thought' },
        ],
      ],
    },
    {
      caption: { en: 'A line can be anything.', 'zh-Hant': '一條線，乜都可以係。', 'zh-Hans': '一条线，可以是任何东西。' },
      steps: [
        { move: 'dot', to: 290, then: 'draw' },
        { face: 'dot', is: 'calm' },
        { say: 'dot', text: { en: 'So I draw a bridge.', 'zh-Hant': '咁我就畫條橋。', 'zh-Hans': '那我就画一座桥。' }, accent: true },
        { draw: 'bridge', kind: 'bridge', x: 400, w: 140, tone: 'accent' },
        { play: 'dot', clip: 'idle' },
      ],
    },
    {
      caption: { en: 'Lines make the world.', 'zh-Hant': '線，畫出成個世界。', 'zh-Hans': '线，画出整个世界。' },
      steps: [
        { hush: 'dot' },
        [
          { move: 'dot', to: 530 },
          { face: 'dash', is: 'happy' },
        ],
        { face: 'dot', is: 'happy' },
        [
          { play: 'dot', clip: 'cheer' },
          { play: 'dash', clip: 'cheer' },
          { say: 'dash', text: { en: 'You can draw?!', 'zh-Hant': '你識畫畫㗎？！', 'zh-Hans': '你会画画？！' }, style: 'shout' },
        ],
      ],
    },
    {
      caption: { en: 'The end. Or the first line of the next page.', 'zh-Hant': '完。定係下一頁嘅第一條線。', 'zh-Hans': '完。或者，下一页的第一条线。' },
      steps: [
        { hush: 'dash' },
        [
          { draw: 'sun', kind: 'sun', x: 690, z: 220, scale: 0.8 },
          { draw: 'tree', kind: 'tree', x: 90, scale: 1.1 },
          { draw: 'bird', kind: 'bird', x: 210, z: 210 },
        ],
        [
          { turn: 'dot', facing: 0 },
          { turn: 'dash', facing: 0 },
          { play: 'dot', clip: 'wave' },
          { play: 'dash', clip: 'wave' },
          { say: 'dot', text: { en: 'Thanks for reading!', 'zh-Hant': '多謝你睇！', 'zh-Hans': '谢谢你的阅读！' } },
        ],
        { wait: 1600 },
        { hush: 'dot' },
        [
          { exit: 'dot', to: 880 },
          { exit: 'dash', to: 940 },
        ],
      ],
    },
  ],
};
