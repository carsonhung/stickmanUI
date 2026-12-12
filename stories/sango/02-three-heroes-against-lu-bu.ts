import type { Costume, Story } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 三國演義 · 第五回「發矯詔諸鎮應曹公 破關兵三英戰呂布」, the fight at Hulao Pass, in nine pages.
// Captions follow the novel closely in 繁中 and 简中, with an English rendering.

const riding = (id: CastId): Costume => ({ ...CAST[id].costume, mount: 'horse' });
const enter = (id: CastId, from: number, x: number) => ({
  enter: id,
  name: CAST[id].name,
  from,
  x,
  tone: (CAST[id] as { tone?: 'accent' }).tone,
  face: 'calm' as const,
  costume: riding(id),
});

export const THREE_HEROES_AGAINST_LU_BU: Story = {
  title: { en: 'Three Heroes Against Lü Bu', 'zh-Hant': '三英戰呂布', 'zh-Hans': '三英战吕布' },
  stage: { width: 800, height: 340, groundY: 300 },
  beats: [
    {
      caption: {
        en: 'Eighteen lords march against the tyrant Dong Zhuo. At Hulao Pass, Lü Bu rides out to meet them.',
        'zh-Hant': '十八路諸侯共討董卓，兵臨虎牢關。呂布引鐵騎三千，飛奔來迎。',
        'zh-Hans': '十八路诸侯共讨董卓，兵临虎牢关。吕布引铁骑三千，飞奔来迎。',
      },
      steps: [
        { draw: 'gate', kind: 'gate', x: 735, scale: 0.85, w: 200, text: { en: 'Hulao', 'zh-Hant': '虎牢關', 'zh-Hans': '虎牢关' } },
        { ...enter('lu', 735, 470), face: 'angry' },
        { play: 'lu', clip: 'strike' },
      ],
    },
    {
      caption: {
        en: 'General after general goes out against him and falls. The lords turn pale.',
        'zh-Hant': '諸侯連折數將。呂布往來衝突，如入無人之境。',
        'zh-Hans': '诸侯连折数将。吕布往来冲突，如入无人之境。',
      },
      steps: [
        { play: 'lu', clip: 'guard' },
        { say: 'lu', style: 'shout', text: { en: 'Who else will face me?', 'zh-Hant': '還有誰人敢來？', 'zh-Hans': '还有谁人敢来？' } },
      ],
    },
    {
      caption: { en: 'Then a voice like thunder from behind the lines.', 'zh-Hant': '正危急間，一將大叫而來——', 'zh-Hans': '正危急间，一将大叫而来——' },
      steps: [
        { hush: 'lu' },
        { draw: 'dust1', kind: 'dust', x: 140 },
        { ...enter('zhang', -80, 330), face: 'angry' },
        {
          say: 'zhang',
          style: 'shout',
          text: {
            en: 'Stay, you slave of three fathers! Zhang Fei of Yan is here!',
            'zh-Hant': '三姓家奴休走！燕人張飛在此！',
            'zh-Hans': '三姓家奴休走！燕人张飞在此！',
          },
        },
      ],
    },
    {
      caption: {
        en: 'They fight fifty bouts, and neither gives an inch.',
        'zh-Hant': '呂布便戰張飛。連鬥五十餘合，不分勝負。',
        'zh-Hans': '吕布便战张飞。连斗五十余合，不分胜负。',
      },
      steps: [
        { hush: 'zhang' },
        { erase: 'dust1' },
        [
          { play: 'zhang', clip: 'thrust' },
          { play: 'lu', clip: 'parry' },
        ],
        [
          { play: 'lu', clip: 'strike' },
          { play: 'zhang', clip: 'parry' },
        ],
        [
          { play: 'zhang', clip: 'thrust' },
          { play: 'lu', clip: 'parry' },
        ],
      ],
    },
    {
      caption: {
        en: 'Guan Yu spurs his horse and swings his eighty-two-pound glaive into the fight.',
        'zh-Hant': '雲長見了，把馬一拍，舞八十二斤青龍偃月刀，來夾攻呂布。',
        'zh-Hans': '云长见了，把马一拍，舞八十二斤青龙偃月刀，来夹攻吕布。',
      },
      steps: [
        [
          { play: 'zhang', clip: 'guard' },
          { play: 'lu', clip: 'guard' },
        ],
        { ...enter('guan', -80, 200), face: 'angry' },
        { move: 'zhang', to: 610 },
        { move: 'guan', to: 330 },
        { turn: 'zhang', facing: -1 },
        { turn: 'lu', facing: -1 },
        [
          { play: 'guan', clip: 'strike' },
          { play: 'lu', clip: 'parry' },
        ],
        [
          { play: 'zhang', clip: 'thrust' },
        ],
      ],
    },
    {
      caption: {
        en: 'Thirty more bouts, and still Lü Bu stands. Liu Bei draws his twin swords and rides in.',
        'zh-Hant': '戰到三十合，戰不倒呂布。劉玄德掣雙股劍，驟黃鬃馬，刺斜裏也來助戰。',
        'zh-Hans': '战到三十合，战不倒吕布。刘玄德掣双股剑，骤黄鬃马，刺斜里也来助战。',
      },
      steps: [
        [
          { play: 'guan', clip: 'guard' },
          { play: 'zhang', clip: 'guard' },
          { play: 'lu', clip: 'guard' },
        ],
        { draw: 'dust2', kind: 'dust', x: 120 },
        { ...enter('liu', -80, 200), face: 'angry' },
      ],
    },
    {
      caption: {
        en: 'The three circle him like a spinning lantern. All eight armies stop to stare.',
        'zh-Hant': '這三個圍住呂布，轉燈兒般廝殺。八路人馬，都看得呆了。',
        'zh-Hans': '这三个围住吕布，转灯儿般厮杀。八路人马，都看得呆了。',
      },
      steps: [
        { erase: 'dust2' },
        // Round they go: each rides through to the next place, then all turn on him at once.
        [
          { move: 'zhang', to: 200 },
          { move: 'guan', to: 610 },
          { move: 'liu', to: 330 },
        ],
        [
          { turn: 'zhang', facing: 1 },
          { turn: 'guan', facing: -1 },
          { turn: 'liu', facing: 1 },
          { turn: 'lu', facing: -1 },
        ],
        [
          { play: 'liu', clip: 'strike' },
          { play: 'guan', clip: 'strike' },
          { play: 'zhang', clip: 'thrust' },
          { play: 'lu', clip: 'parry' },
        ],
      ],
    },
    {
      caption: {
        en: 'Hard pressed, Lü Bu feints at Liu Bei’s face; Liu Bei ducks, and Lü Bu breaks away, back to the pass.',
        'zh-Hant': '呂布架隔遮攔不定，看著玄德面上，虛刺一戟，玄德急閃。呂布蕩開陣角，倒拖畫戟，飛馬便回。',
        'zh-Hans': '吕布架隔遮拦不定，看着玄德面上，虚刺一戟，玄德急闪。吕布荡开阵角，倒拖画戟，飞马便回。',
      },
      steps: [
        [
          { play: 'lu', clip: 'thrust' },
          { play: 'liu', clip: 'parry' },
          { face: 'liu', is: 'surprised' },
        ],
        [
          { play: 'zhang', clip: 'guard' },
          { play: 'guan', clip: 'guard' },
        ],
        { exit: 'lu', to: 735 },
      ],
    },
    {
      caption: {
        en: 'The three give chase to the very gate, but stones and arrows rain down, and they turn back. End of the fifth chapter.',
        'zh-Hant': '三個那裏肯捨，拍馬趕來。關上矢石如雨，不能進而回。——第五回完',
        'zh-Hans': '三个那里肯舍，拍马赶来。关上矢石如雨，不能进而回。——第五回完',
      },
      steps: [
        { face: 'liu', is: 'calm' },
        [
          { move: 'guan', to: 600 },
          { move: 'liu', to: 470 },
          { move: 'zhang', to: 540 },
        ],
        { say: 'zhang', style: 'shout', text: { en: 'Come back and fight!', 'zh-Hant': '有種出嚟再打！', 'zh-Hans': '有种出来再打！' } },
        { wait: 1000 },
        { hush: 'zhang' },
        [
          { move: 'zhang', to: 480 },
          { move: 'liu', to: 340 },
          { move: 'guan', to: 200 },
        ],
        [
          { turn: 'liu', facing: 0 },
          { turn: 'guan', facing: 0 },
          { turn: 'zhang', facing: 0 },
          { face: 'liu', is: 'happy' },
          { face: 'guan', is: 'happy' },
          { face: 'zhang', is: 'happy' },
        ],
      ],
    },
  ],
};
