import type { Costume, Story } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 三國演義 · 第五回「發矯詔諸鎮應曹公 破關兵三英戰呂布」, the fight at Hulao Pass, in nine pages.
// 繁中 is told in Cantonese for children; 简中 follows the novel closely; English is a plain retelling.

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
  music: { key: 'D', theme: [[0, 0.5], [0, 0.5], [2, 1], [4, 1], [5, 1], [4, 0.5], [5, 0.5], [7, 1], [5, 2], [4, 1], [2, 1], [4, 2], [0, 4]] },
  beats: [
    {
      mood: 'march',
      caption: {
        en: 'Eighteen lords march against the tyrant Dong Zhuo. At Hulao Pass, Lü Bu rides out to meet them.',
        'zh-Hant': '過咗冇幾耐，有個好壞好壞嘅大官叫董卓，搞到成個國家亂晒。十八個將軍一齊去打佢，行到一個叫虎牢關嘅地方。關入面衝咗個好犀利嘅人出嚟，佢就係呂布！你睇吓佢頂帽，插住兩條好長好長嘅羽毛。',
        'zh-Hans': '十八路诸侯共讨董卓，兵临虎牢关。吕布引铁骑三千，飞奔来迎。',
      },
      steps: [
        { draw: 'gate', kind: 'gate', x: 735, scale: 0.85, w: 200, text: { en: 'Hulao', 'zh-Hant': '虎牢關', 'zh-Hans': '虎牢关' } },
        { ...enter('lu', 735, 470), face: 'angry' },
        { play: 'lu', clip: 'strike' },
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'General after general goes out against him and falls. The lords turn pale.',
        'zh-Hant': '呂布真係好勁，打贏一個又一個，嚇到啲將軍個個面都青晒。',
        'zh-Hans': '诸侯连折数将。吕布往来冲突，如入无人之境。',
      },
      steps: [
        { play: 'lu', clip: 'guard' },
        { say: 'lu', style: 'shout', text: { en: 'Who else will face me?', 'zh-Hant': '仲有邊個夠膽過嚟？', 'zh-Hans': '还有谁人敢来？' } },
      ],
    },
    {
      mood: 'heroic',
      caption: { en: 'Then a voice like thunder from behind the lines.', 'zh-Hant': '就喺呢個時候，有把好似打雷咁嘅聲音大叫——', 'zh-Hans': '正危急间，一将大叫而来——' },
      steps: [
        { hush: 'lu' },
        { draw: 'dust1', kind: 'dust', x: 140 },
        { ...enter('zhang', -80, 330), face: 'angry' },
        {
          say: 'zhang',
          style: 'shout',
          text: {
            en: 'Stay, you slave of three fathers! Zhang Fei of Yan is here!',
            'zh-Hant': '三姓家奴咪走！燕人張飛喺度！',
            'zh-Hans': '三姓家奴休走！燕人张飞在此！',
          },
        },
      ],
    },
    {
      mood: 'battle',
      caption: {
        en: 'They fight fifty bouts, and neither gives an inch.',
        'zh-Hant': '係張飛呀！佢同呂布打呀打，打咗五十幾個回合，都分唔到邊個贏。',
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
      mood: 'battle',
      caption: {
        en: 'Guan Yu spurs his horse and swings his eighty-two-pound glaive into the fight.',
        'zh-Hant': '二哥關羽一見，即刻拍馬衝過嚟，揮起佢八十二斤重嘅大刀，一齊幫手！',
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
      mood: 'battle',
      caption: {
        en: 'Thirty more bouts, and still Lü Bu stands. Liu Bei draws his twin swords and rides in.',
        'zh-Hant': '兩個打一個，打咗三十個回合，都仲未打得低呂布。大哥劉備攞起佢兩把劍，都衝埋去喇！',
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
      mood: 'battle',
      caption: {
        en: 'The three circle him like a spinning lantern. All eight armies stop to stare.',
        'zh-Hant': '三兄弟圍住呂布，好似走馬燈咁轉呀轉呀轉，其他將軍睇到眼都唔眨。',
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
      mood: 'tense',
      caption: {
        en: 'Hard pressed, Lü Bu feints at Liu Bei’s face; Liu Bei ducks, and Lü Bu breaks away, back to the pass.',
        'zh-Hant': '呂布頂唔順喇！佢扮咗一下要刺劉備，劉備一閃，呂布就趁機調轉馬頭，走返入關。',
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
      mood: 'triumph',
      caption: {
        en: 'The three give chase to the very gate, but stones and arrows rain down, and they turn back. End of the fifth chapter.',
        'zh-Hant': '三兄弟追到關門口，上面啲箭好似落雨咁射落嚟，唯有返轉頭。不過大家都知道，呢三兄弟真係好犀利！今日個故事講到呢度，下次再講啦。',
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
