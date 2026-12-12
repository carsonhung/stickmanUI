import type { Costume, Story, Text } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 三國演義 · 第九十五回「馬謖拒諫失街亭，武侯彈琴退仲達」: the empty city, in nine pages.
// 繁中 is told in Cantonese for children; 简中 follows the novel closely; English is a plain retelling.

const enter = (id: CastId, x: number, o: { from?: number; z?: number; facing?: 1 | -1 | 0; costume?: Costume } = {}) => ({
  enter: id,
  name: CAST[id].name,
  x,
  from: o.from,
  z: o.z,
  facing: o.facing,
  tone: (CAST[id] as { tone?: 'accent' }).tone,
  face: 'calm' as const,
  costume: o.costume ?? CAST[id].costume,
});

const riding = (id: CastId): Costume => ({ ...CAST[id].costume, mount: 'horse' });

const SCOUT: Text = { en: 'Scout', 'zh-Hant': '探子', 'zh-Hans': '探子' };
const OFFICIAL: Text = { en: 'Official', 'zh-Hant': '文官', 'zh-Hans': '文官' };
const SWEEPER: Text = { en: 'Sweeper', 'zh-Hant': '掃地兵', 'zh-Hans': '扫地兵' };
const BOY: Text = { en: 'Boy', 'zh-Hant': '書童', 'zh-Hans': '书童' };

// The town wall, drawn half as big again: its top is 105 above the ground. Zhuge Liang sits on it
// to the right of the gate tower, with a boy on either side.
const WALL = 105;
const official = { hat: 'scholar', beard: 'long', gear: 'none' } satisfies Costume;
const sweeper = (id: string, x: number, facing: 1 | -1) => ({
  enter: id,
  name: SWEEPER,
  x,
  from: x + 60 * facing,
  face: 'calm' as const,
  facing,
  costume: { hat: 'band', gear: 'broom' } satisfies Costume,
});

export const EMPTY_CITY: Story = {
  title: { en: 'The Empty City', 'zh-Hant': '空城計', 'zh-Hans': '空城计' },
  // Tall: Zhuge Liang plays on the town wall, and speaks from up there.
  stage: { width: 800, height: 440, groundY: 390 },
  music: { key: 'A', theme: [[4, 2], [5, 1], [4, 1], [2, 2], [1, 1], [2, 1], [4, 3], [2, 1], [1, 2], [0, 2]] },
  beats: [
    {
      mood: 'tense',
      caption: {
        en: 'Zhuge Liang has led the army of Shu north. But Ma Su, sent to hold the pass at Jieting, ignored his orders and lost it. Now Zhuge Liang is in the little town of Xicheng with only two thousand five hundred soldiers, and a rider brings terrible news.',
        'zh-Hant': '諸葛亮帶兵北伐，點知佢派去守街亭嘅馬謖唔聽話，失咗街亭。而家諸葛亮喺一個細細嘅西城，身邊得返二千五百個兵。就喺呢個時候，有個探子飛咁跑嚟報信……',
        'zh-Hans': '马谡失了街亭。孔明先引五千兵退去西城县搬运粮草。忽然十余次飞马报到，说：「司马懿引大军十五万，望西城蜂拥而来！」',
      },
      steps: [
        { draw: 'gate', kind: 'gate', x: 200, w: 340, scale: 1.5, text: { en: 'Xicheng', 'zh-Hant': '西城', 'zh-Hans': '西城' } },
        enter('zhuge', 560, { from: 380, facing: 1 }),
        { enter: 'scout', name: SCOUT, x: 690, from: 880, face: 'surprised', facing: -1, costume: { hat: 'helmet', gear: 'flag' } },
        { turn: 'scout', facing: -1 },
        {
          say: 'scout',
          style: 'shout',
          text: {
            en: 'Sima Yi is coming, with 150,000 men!',
            'zh-Hant': '司馬懿帶住十五萬大軍殺緊過嚟呀！',
            'zh-Hans': '司马懿引大军十五万，望西城蜂拥而来！',
          },
        },
        { face: 'zhuge', is: 'surprised' },
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'Everyone turns pale. The great generals are all away; in town there are only clerks and a handful of soldiers. Zhuge Liang looks out, and sees the dust of Sima Yi’s army filling the sky.',
        'zh-Hant': '城入面嘅官員嚇到面青。大將全部派咗出去，城入面得返啲文官同幾個兵。諸葛亮望出去，遠遠見到塵土飛揚，司馬懿嘅大軍真係嚟緊喇！',
        'zh-Hans': '时孔明身边别无大将，只有一班文官，只剩二千五百军在城中。众官听得这个消息，尽皆失色。孔明登城望之，果然尘土冲天，魏兵分两路望西城县杀来。',
      },
      steps: [
        [
          { hush: 'scout' },
          { exit: 'scout', to: 880 },
        ],
        { enter: 'off1', name: OFFICIAL, x: 450, from: 380, face: 'surprised', facing: 1, costume: official },
        { turn: 'off1', facing: 1 },
        {
          say: 'off1',
          text: {
            en: 'No generals, and so few soldiers! What shall we do?',
            'zh-Hant': '我哋冇大將，兵又得咁少，點算呀？',
            'zh-Hans': '城中无大将，如之奈何？',
          },
        },
        { hush: 'off1' },
        [
          { draw: 'dust1', kind: 'dust', x: 740, scale: 1.4 },
          { draw: 'dust2', kind: 'dust', x: 690, z: 20, scale: 1.1 },
        ],
        [
          { face: 'zhuge', is: 'calm' },
          { play: 'zhuge', clip: 'point' },
        ],
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'Zhuge Liang thinks for a moment, then gives his orders: hide every flag, open all four gates, and have twenty soldiers at each gate, dressed as townsfolk, sweep the road. No one is to make a sound. Everyone is puzzled: open the gates, with the enemy coming?',
        'zh-Hant': '諸葛亮諗咗一陣，就落命令：「收埋晒啲旗！打開四道城門！每道門派二十個兵，扮成普通百姓喺度掃地。邊個都唔准出聲！」大家聽到都一頭霧水：敵人嚟緊，仲要開門？',
        'zh-Hans': '孔明传令：「将旌旗尽皆隐匿；诸军各守城铺，如有妄行出入，及高言大语者，斩之！大开四门，每一门用二十军士，扮作百姓，洒扫街道。」',
      },
      steps: [
        { play: 'zhuge', clip: 'think' },
        { turn: 'zhuge', facing: -1 },
        {
          say: 'zhuge',
          text: {
            en: 'Open the gates, and sweep the road. Not a sound!',
            'zh-Hant': '打開城門，喺門口掃地。唔准出聲！',
            'zh-Hans': '大开四门，每一门用二十军士，扮作百姓，洒扫街道。',
          },
        },
        { face: 'off1', is: 'surprised' },
        { hush: 'zhuge' },
        [sweeper('sw1', 110, 1), sweeper('sw2', 290, -1)],
      ],
    },
    {
      mood: 'calm',
      caption: {
        en: 'Then he puts on his crane-feather cloak and climbs the wall with two boys and a zither. He lights incense, sits down and plays, smiling, as if nothing in the world were wrong.',
        'zh-Hant': '跟住，諸葛亮披住鶴氅，戴住綸巾，帶住兩個書童，攞張琴上城樓。佢點咗香，坐低，笑笑口噉彈琴，好似乜嘢事都冇發生過噉。',
        'zh-Hans': '孔明乃披鹤氅，戴纶巾，引二小童携琴一张，于城上敌楼前，凭栏而坐，焚香操琴。',
      },
      steps: [
        [
          { exit: 'zhuge', to: 880 },
          { exit: 'off1', to: 880 },
          { erase: 'dust1' },
          { erase: 'dust2' },
        ],
        [
          enter('zhuge', 360, { z: WALL, facing: 0, costume: { ...CAST.zhuge.costume, gear: 'none' } }),
          { enter: 'boy1', name: BOY, x: 303, z: WALL, scale: 0.68, face: 'calm', facing: 0, costume: { hat: 'topknot', gear: 'sword' } },
          { enter: 'boy2', name: BOY, x: 420, z: WALL, scale: 0.68, face: 'calm', facing: 0, costume: { hat: 'topknot', gear: 'fan' } },
        ],
        { draw: 'zheng', kind: 'zheng', x: 360, z: WALL, w: 100, front: true },
        [{ play: 'zhuge', clip: 'pluck', speed: 0.15 }, { seat: 'zhuge', at: 'zheng' }],
        { face: 'zhuge', is: 'happy' },
        { pluck: 'zheng', strings: [9, 8, 6, 5, 6, 8], gap: 420 },
      ],
    },
    {
      mood: 'march',
      caption: {
        en: 'Sima Yi’s front riders reach the town and see the open gates. They dare not go in, and ride back to tell him. Sima Yi laughs, and rides up to see for himself.',
        'zh-Hant': '司馬懿嘅先頭部隊去到城下，見到城門大開，唔敢入去，即刻返去報告。司馬懿唔信，笑住話：「邊有咁嘅事？」就自己騎馬上前睇吓。',
        'zh-Hans': '却说司马懿前军哨到城下，见了如此模样，皆不敢进，急报与司马懿。懿笑而不信，遂止住三军，自飞马远远望之。',
      },
      steps: [
        [
          enter('simazhao', 775, { from: 900, facing: -1, costume: riding('simazhao') }),
          enter('simayi', 715, { from: 900, facing: -1, costume: riding('simayi') }),
        ],
        [
          { turn: 'simazhao', facing: -1 },
          { turn: 'simayi', facing: -1 },
          { face: 'simayi', is: 'happy' },
        ],
        {
          say: 'simayi',
          text: {
            en: 'Open gates? I don’t believe it.',
            'zh-Hant': '城門大開？我唔信！',
            'zh-Hans': '吾不信也！',
          },
        },
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'There on the wall sits Zhuge Liang, smiling, burning incense and playing. One boy holds a sword, the other a whisk. At the gate, a few townsfolk sweep, without even looking up. Not one note goes wrong.',
        'zh-Hant': '司馬懿睇真啲：諸葛亮坐喺城樓上面，笑容滿面噉彈琴，隔籬一個書童揸住劍，一個揸住扇。城門口幾個人低住頭掃地，睇都唔睇佢哋一眼。琴聲一啲都唔亂。',
        'zh-Hans': '果见孔明坐于城楼之上，笑容可掬，焚香操琴。左有一童子，手捧宝剑；右有一童子，手执麈尾。城门内外，有二十余百姓，低头洒扫，旁若无人。',
      },
      steps: [
        { hush: 'simayi' },
        [
          { face: 'simayi', is: 'surprised' },
          { pluck: 'zheng', strings: [5, 6, 8, 9, 8], gap: 520 },
        ],
        {
          say: 'simayi',
          style: 'thought',
          text: {
            en: 'He just smiles and plays…',
            'zh-Hant': '佢笑住彈琴，好似當我哋冇到噉……',
            'zh-Hans': '笑容可掬，焚香操琴……',
          },
        },
        { pluck: 'zheng', strings: [6, 5, 3], gap: 600 },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'His son Sima Zhao says Zhuge Liang must have no soldiers at all. But Sima Yi knows Zhuge Liang never takes a risk: open gates must mean a trap. He orders the whole army to turn back.',
        'zh-Hant': '司馬懿個仔司馬昭話：「佢一定係冇兵，扮嘢嚟呃我哋咋！」但係司馬懿好清楚，諸葛亮做嘢一向好小心，從來唔冒險，城門咁大開，一定有埋伏！佢即刻叫成隊兵掉頭走。',
        'zh-Hans': '次子司马昭曰：「莫非诸葛亮无军，故作此态？父亲何故便退兵？」懿曰：「亮平生谨慎，不曾弄险。今大开城门，必有埋伏。我兵若进，中其计也。汝辈岂知？宜速退。」於是两路兵尽皆退去。',
      },
      steps: [
        { hush: 'simayi' },
        {
          say: 'simazhao',
          text: {
            en: 'Father, he has no soldiers! He’s only pretending.',
            'zh-Hant': '阿爸，佢根本冇兵，扮嘢㗎咋！',
            'zh-Hans': '莫非诸葛亮无军，故作此态？',
          },
        },
        { hush: 'simazhao' },
        { face: 'simayi', is: 'angry' },
        {
          say: 'simayi',
          text: {
            en: 'It’s a trap! Retreat!',
            'zh-Hant': '一定有埋伏！退兵！',
            'zh-Hans': '必有埋伏，宜速退！',
          },
        },
        { hush: 'simayi' },
        [
          { turn: 'simayi', facing: 1 },
          { turn: 'simazhao', facing: 1 },
        ],
        [
          { move: 'simayi', to: 760 },
          { move: 'simazhao', to: 850 },
        ],
      ],
    },
    {
      mood: 'triumph',
      caption: {
        en: 'Watching the army turn and go, the officials can hardly believe it. Zhuge Liang claps his hands and laughs, and tells them why it worked.',
        'zh-Hant': '睇住司馬懿嘅大軍掉頭走晒，啲官員又驚又喜，問諸葛亮點解會咁。諸葛亮拍手大笑，話畀佢哋聽。',
        'zh-Hans': '孔明见魏军远去，抚掌而笑。众官无不骇然，乃问孔明曰：「司马懿乃魏之名将，今统十五万精兵到此，见了丞相，便速退去，何也？」',
      },
      steps: [
        [
          { exit: 'simayi', to: 900 },
          { exit: 'simazhao', to: 900 },
        ],
        { enter: 'off1', name: OFFICIAL, x: 740, from: 880, face: 'surprised', facing: -1, costume: official },
        { turn: 'off1', facing: -1 },
        {
          say: 'off1',
          text: {
            en: '150,000 men ran away from you! How?',
            'zh-Hant': '十五萬兵見到丞相就走咗？點解㗎？',
            'zh-Hans': '见了丞相，便速退去，何也？',
          },
        },
        { hush: 'off1' },
        { face: 'zhuge', is: 'happy' },
        {
          say: 'zhuge',
          text: {
            en: 'He knows I never take risks, so he feared a trap. I had no choice.',
            'zh-Hant': '佢知我唔冒險，以為有埋伏。我係冇辦法先咁做咋。',
            'zh-Hans': '此人料吾生平谨慎，疑有伏兵。吾非行险，不得已而用之。',
          },
        },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: '“If I were Sima Yi,” he adds, “I would not have turned back.” Everyone bows to him. With a zither and an open gate, and without one fight, he has saved the town. End of the ninety-fifth chapter.',
        'zh-Hant': '諸葛亮仲話：「如果我係司馬懿，我就唔會走。」大家都佩服到五體投地。冇打過一場仗，淨係靠一張琴、幾道打開咗嘅城門，就救咗成個城。呢個就係「空城計」。三國嘅故事仲有好多，今日講到呢度，下次再講啦。',
        'zh-Hans': '孔明曰：「吾若为司马懿，必不便退也。」众皆拜服曰：「丞相之机，神鬼莫测。」——第九十五回完',
      },
      steps: [
        { hush: 'zhuge' },
        {
          say: 'zhuge',
          text: {
            en: 'If I were Sima Yi, I would not have turned back.',
            'zh-Hant': '如果我係司馬懿，我就唔會走。',
            'zh-Hans': '吾若为司马懿，必不便退也。',
          },
        },
        { hush: 'zhuge' },
        [
          { face: 'off1', is: 'happy' },
          { play: 'off1', clip: 'bow' },
          { play: 'sw1', clip: 'cheer' },
          { play: 'sw2', clip: 'cheer' },
          { face: 'sw1', is: 'happy' },
          { face: 'sw2', is: 'happy' },
        ],
        {
          say: 'off1',
          text: {
            en: 'Your plans are beyond gods and ghosts!',
            'zh-Hant': '丞相嘅計，真係神仙都估唔到！',
            'zh-Hans': '丞相之机，神鬼莫测。',
          },
        },
        { pluck: 'zheng', strings: [9, 6, 5, 3, 0], gap: 300 },
      ],
    },
  ],
};
