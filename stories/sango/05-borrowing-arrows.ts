import type { Costume, Story, Step } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 三國演義 · 第四十六回「用奇謀孔明借箭」, borrowing arrows with straw boats, in nine pages.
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

// Cao Cao's archers on the north bank: helmets and bows.
const ARCHER = { en: 'Archer', 'zh-Hant': '弓箭手', 'zh-Hans': '弓箭手' };
const archer = (id: string, x: number) => ({
  enter: id,
  name: ARCHER,
  x,
  face: 'angry' as const,
  facing: -1 as const,
  costume: { hat: 'helmet', gear: 'bow' } satisfies Costume,
});

// On deck: the boat's hull is 28 high.
const DECK = 28;

/** A volley: three arrows fly from the bank into the straw at once. */
const volley = (tag: string): Step[] => [
  [
    { draw: `${tag}1`, kind: 'arrow', x: 560, z: 72 },
    { draw: `${tag}2`, kind: 'arrow', x: 620, z: 80 },
    { draw: `${tag}3`, kind: 'arrow', x: 590, z: 64 },
  ],
  [
    { throw: `${tag}1`, to: 300, z: 44, h: 24, duration: 650 },
    { throw: `${tag}2`, to: 380, z: 52, h: 30, duration: 700 },
    { throw: `${tag}3`, to: 250, z: 40, h: 20, duration: 600 },
  ],
  [{ erase: `${tag}1` }, { erase: `${tag}2` }, { erase: `${tag}3` }],
];

export const BORROWING_ARROWS: Story = {
  title: { en: 'Borrowing Arrows with Straw Boats', 'zh-Hant': '草船借箭', 'zh-Hans': '草船借箭' },
  // Tall: people speak from a boat's deck, so their bubbles sit high.
  stage: { width: 800, height: 440, groundY: 390 },
  music: { key: 'C', theme: [[0, 0.5], [1, 0.5], [2, 1], [4, 0.5], [2, 0.5], [4, 1], [5, 1], [6, 0.5], [5, 0.5], [4, 1], [2, 1], [1, 1], [2, 1], [0, 2], [-1, 1], [0, 3]] },
  beats: [
    {
      mood: 'tense',
      caption: {
        en: 'Zhou Yu of Wu is jealous of clever Zhuge Liang, and sets him a trap: a hundred thousand arrows, in ten days.',
        'zh-Hant': '東吳有個大都督叫周瑜，佢好妒忌諸葛亮咁聰明，就諗咗個計仔整蠱佢：叫佢十日之內，整十萬枝箭出嚟！',
        'zh-Hans': '周瑜心怀妒忌，欲害孔明，乃问曰：「军中正缺箭用，敢烦先生监造十万枝箭。」',
      },
      steps: [
        { draw: 'tent', kind: 'tent', x: 110 },
        [
          enter('zhuge', 290, { from: -80 }),
          enter('lusu', 420, { from: -160, facing: 0 }),
          enter('zhou', 560, { from: 880, facing: -1 }),
        ],
        [
          { turn: 'zhou', facing: -1 },
          { turn: 'lusu', facing: 0 },
        ],
        {
          say: 'zhou',
          text: {
            en: 'Can you make a hundred thousand arrows in ten days?',
            'zh-Hant': '十日之內，你整唔整到十萬枝箭？',
            'zh-Hans': '十日之内，可办完否？',
          },
        },
        { hush: 'zhou' },
        { say: 'zhuge', text: { en: 'Three days will do.', 'zh-Hant': '唔使十日，三日就得。', 'zh-Hans': '只消三日，便可拜纳十万枝箭。' } },
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'Zhou Yu makes him sign a pledge: if the arrows are late, he will be punished. Lu Su can hardly believe it.',
        'zh-Hant': '周瑜暗暗好開心，即刻叫諸葛亮寫低張「軍令狀」，即係話：三日交唔到箭，就要受罰！魯肅喺隔籬聽到，嚇到眼都凸埋。',
        'zh-Hans': '瑜曰：「军中无戏言。」孔明曰：「怎敢戏都督！愿纳军令状。」瑜大喜。鲁肃大惊。',
      },
      steps: [
        { hush: 'zhuge' },
        { face: 'zhou', is: 'happy' },
        { say: 'zhou', text: { en: 'No jokes in the army!', 'zh-Hant': '講得出就要做得到㗎！', 'zh-Hans': '军中无戏言。' } },
        { hush: 'zhou' },
        { draw: 'pledge', kind: 'sign', x: 360, w: 70, text: { en: 'Pledge', 'zh-Hant': '軍令狀', 'zh-Hans': '军令状' } },
        { play: 'zhuge', clip: 'draw' },
        { face: 'lusu', is: 'surprised' },
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'Afterwards Zhuge Liang asks Lu Su, quietly, for twenty boats lined with straw bundles, and thirty men in each. “Don’t tell Zhou Yu.”',
        'zh-Hant': '周瑜走咗之後，諸葛亮靜靜雞同魯肅講：「借我二十隻船，每隻船三十個兵，船邊綁滿一紮紮嘅禾草。千祈唔好話畀周都督知呀！」魯肅聽到一頭霧水，不過都幫咗佢。',
        'zh-Hans': '孔明谓肃曰：「望子敬借我二十只船，每船要军士三十人，船上皆用青布为幔，各束草千余个，分布两边。切不可教公瑾得知。」',
      },
      steps: [
        [
          { exit: 'zhou', to: 880 },
          { erase: 'pledge' },
          { face: 'lusu', is: 'calm' },
        ],
        { turn: 'lusu', facing: -1 },
        { move: 'zhuge', to: 330 },
        {
          say: 'zhuge',
          text: {
            en: 'Lend me twenty boats, lined with straw. And not a word to Zhou Yu!',
            'zh-Hant': '借我二十隻船，綁滿禾草。千祈唔好話畀周都督知！',
            'zh-Hans': '切不可教公瑾得知。',
          },
        },
        { play: 'lusu', clip: 'think' },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'The first day: nothing. The second day: nothing. Lu Su paces up and down. Zhuge Liang just fans himself.',
        'zh-Hant': '第一日，諸葛亮冇做嘢。第二日，佢都係冇做嘢。魯肅急到行嚟行去，諸葛亮就坐喺度，撥吓佢把扇，一啲都唔緊張。',
        'zh-Hans': '第一日却不见孔明动静；第二日亦只不动。',
      },
      steps: [
        { hush: 'zhuge' },
        { draw: 'stool', kind: 'box', x: 300, w: 22, h: 18 },
        { move: 'zhuge', to: 300 },
        [
          { turn: 'zhuge', facing: 1 },
          { play: 'zhuge', clip: 'sit' },
          { draw: 'sun', kind: 'sun', x: 690, z: 190 },
        ],
        [
          { move: 'lusu', to: 520 },
        ],
        [
          { erase: 'sun' },
          { draw: 'moon', kind: 'moon', x: 690, z: 200 },
          { move: 'lusu', to: 430 },
        ],
        { turn: 'lusu', facing: -1 },
        { face: 'lusu', is: 'sad' },
        {
          say: 'lusu',
          text: {
            en: 'Two days gone, and not a single arrow!',
            'zh-Hant': '兩日喇，一枝箭都未見到！',
            'zh-Hans': '先生，两日了，箭在何处？',
          },
        },
        { hush: 'lusu' },
        { say: 'zhuge', text: { en: 'No hurry.', 'zh-Hant': '唔使急。', 'zh-Hans': '不必心急。' } },
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'On the third night a thick fog lies on the river. Zhuge Liang takes Lu Su aboard, and the boats sail north toward Cao Cao’s camp.',
        'zh-Hant': '到咗第三晚，江面起咗好大好大嘅霧，大到對面都睇唔見。諸葛亮拉埋魯肅上船，二十隻草船一隻跟一隻，向住北岸曹操嘅大營划過去。',
        'zh-Hans': '是夜大雾漫天，长江之中，雾气更甚，对面不相见。孔明促舟前进，果然是好大雾。',
      },
      steps: [
        [
          { hush: 'zhuge' },
          { exit: 'zhuge', to: -80 },
          { exit: 'lusu', to: -80 },
          { erase: 'tent' },
          { erase: 'stool' },
          { erase: 'moon' },
        ],
        { draw: 'river', kind: 'river', x: 290, w: 580, flow: 0.3 },
        { draw: 'boat', kind: 'boat', x: 300, w: 300 },
        [
          enter('lusu', 240, { z: DECK, facing: 1 }),
          enter('zhuge', 340, { z: DECK, facing: 1 }),
        ],
        [
          { draw: 'mist1', kind: 'mist', x: 260, z: 60, w: 520, flow: 0.15, front: true },
          { draw: 'mist2', kind: 'mist', x: 520, z: 140, w: 460, flow: 0.1 },
        ],
        { turn: 'lusu', facing: 1 },
        { say: 'lusu', text: { en: 'Where are we going?', 'zh-Hant': '我哋去邊度呀？', 'zh-Hans': '先生何往？' } },
        { hush: 'lusu' },
        { say: 'zhuge', text: { en: 'To borrow some arrows.', 'zh-Hant': '去借箭囉。', 'zh-Hans': '特来请子敬同往取箭。' } },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Near Cao Cao’s camp, Zhuge Liang has the drums beaten and the men shout. Lu Su is terrified. Zhuge Liang pours them both some wine.',
        'zh-Hant': '去到曹營附近，諸葛亮叫啲兵擂鼓、大叫，扮成要打埋去噉。魯肅嚇到腳都軟：「曹兵衝出嚟點算呀？」諸葛亮就笑笑口，倒杯酒畀佢。',
        'zh-Hans': '孔明教把船只头西尾东，一带摆开，就船上擂鼓呐喊。鲁肃惊曰：「倘曹兵齐出，如之奈何？」',
      },
      steps: [
        { hush: 'zhuge' },
        { draw: 'drum', kind: 'drum', x: 410, z: DECK },
        { say: 'zhuge', style: 'shout', text: { en: 'Beat the drums! Shout!', 'zh-Hant': '擂鼓！大聲叫！', 'zh-Hans': '擂鼓呐喊！' } },
        { hush: 'zhuge' },
        { face: 'lusu', is: 'surprised' },
        {
          say: 'lusu',
          text: { en: 'What if they come out to fight?', 'zh-Hant': '曹兵衝出嚟點算呀？', 'zh-Hans': '倘曹兵齐出，如之奈何？' },
        },
        { hush: 'lusu' },
        { dress: 'zhuge', costume: { gearB: 'cup' } },
        { turn: 'zhuge', facing: -1 },
        { play: 'zhuge', clip: 'toast' },
        {
          say: 'zhuge',
          text: {
            en: 'In this fog, Cao Cao will never come out. Drink, and we’ll go home when it lifts.',
            'zh-Hant': '霧咁大，曹操一定唔敢出嚟。飲杯酒先，霧散咗就返去。',
            'zh-Hans': '吾料曹操于重雾中必不敢出。吾等只顾酌酒取乐，待雾散便回。',
          },
        },
      ],
    },
    {
      mood: 'battle',
      caption: {
        en: 'In his camp, Cao Cao hears the drums but cannot see a thing. Afraid of a trap, he orders his archers to shoot into the fog.',
        'zh-Hant': '曹操聽到鼓聲，但係霧咁大，乜都睇唔到。佢驚有埋伏，唔敢派兵出去，就叫啲弓箭手亂咁射！一萬幾個人一齊射，啲箭好似落雨咁，全部插晒落啲禾草度。',
        'zh-Hans': '操曰：「重雾迷江，彼军忽至，必有埋伏，切不可轻动。可拨水军弓弩手乱箭射之。」箭如雨发。',
      },
      steps: [
        [
          { hush: 'zhuge' },
          { turn: 'zhuge', facing: 1 },
          { face: 'lusu', is: 'calm' },
        ],
        { draw: 'camp', kind: 'tent', x: 730 },
        [
          enter('cao', 680, { facing: -1 }),
          archer('a1', 560),
          archer('a2', 620),
        ],
        { face: 'cao', is: 'surprised' },
        {
          say: 'cao',
          style: 'shout',
          text: {
            en: 'A trap in the fog! Archers, shoot!',
            'zh-Hant': '霧咁大，一定有埋伏！弓箭手，射！',
            'zh-Hans': '必有埋伏！弓弩手乱箭射之！',
          },
        },
        [
          { play: 'a1', clip: 'point' },
          { play: 'a2', clip: 'point' },
        ],
        ...volley('v'),
        { draw: 'stuck', kind: 'arrows', x: 300, w: 230, n: 10 },
        ...volley('w'),
        [
          { erase: 'stuck' },
          { draw: 'stuck2', kind: 'arrows', x: 300, w: 230, n: 22 },
        ],
      ],
    },
    {
      mood: 'triumph',
      caption: {
        en: 'Zhuge Liang turns the boats so the other side fills too. At sunrise, the fog lifts, and the boats bristle with arrows. They sail home, and the men shout their thanks.',
        'zh-Hant': '諸葛亮叫啲船掉轉頭，等另外一邊都插滿箭。到天光，霧散咗，二十隻船插到好似箭豬咁！佢哋掉頭返去，仲叫埋啲兵大叫：「多謝丞相嘅箭！」曹操知道中計，激到跳腳。',
        'zh-Hans': '孔明教把船吊回，头东尾西，逼近水寨受箭。待至日高雾散，孔明令收船急回，令各船上军士齐声叫曰：「谢丞相箭！」',
      },
      steps: [
        [
          { hush: 'cao' },
          { turn: 'zhuge', facing: -1 },
          { turn: 'lusu', facing: -1 },
        ],
        ...volley('x'),
        [
          { erase: 'stuck2' },
          { draw: 'stuck3', kind: 'arrows', x: 300, w: 240, n: 34 },
        ],
        [
          { erase: 'mist1' },
          { erase: 'mist2' },
          { draw: 'sun', kind: 'sun', x: 110, z: 200 },
        ],
        [
          { turn: 'zhuge', facing: 1 },
          { face: 'zhuge', is: 'happy' },
          { face: 'lusu', is: 'happy' },
        ],
        {
          say: 'zhuge',
          style: 'shout',
          text: { en: 'Thank you for the arrows, Chancellor!', 'zh-Hant': '多謝丞相嘅箭！', 'zh-Hans': '谢丞相箭！' },
        },
        { face: 'cao', is: 'angry' },
      ],
    },
    {
      mood: 'triumph',
      caption: {
        en: 'Back in camp they count more than a hundred thousand arrows. Zhou Yu sighs: Zhuge Liang is cleverer than he is. End of the forty-sixth chapter.',
        'zh-Hant': '返到東吳，一數，有成十萬幾枝箭！周瑜呆咗，嘆咗一啖氣話：「孔明真係料事如神，我真係比唔上佢！」原來借箭，只需要一個聰明嘅腦，同埋一場大霧。今日個故事講到呢度，下次再講啦。',
        'zh-Hans': '二十只船，每船上箭约五六千矣，不费江东半分之力，已得十万余箭。周瑜大惊，慨然叹曰：「孔明神机妙算，吾不如也！」——第四十六回完',
      },
      steps: [
        [
          { hush: 'zhuge' },
          { exit: 'cao', to: 880 },
          { exit: 'a1', to: 880 },
          { exit: 'a2', to: 880 },
        ],
        [
          { erase: 'camp' },
          { erase: 'drum' },
          { erase: 'river' },
          { erase: 'sun' },
          { exit: 'zhuge', to: -80 },
          { exit: 'lusu', to: -80 },
        ],
        [
          { erase: 'boat' },
          { erase: 'stuck3' },
        ],
        [
          { draw: 'tent', kind: 'tent', x: 110 },
          { draw: 'heap', kind: 'arrows', x: 450, z: -30, w: 120, n: 30 },
        ],
        [
          enter('zhuge', 300, { from: -80 }),
          enter('lusu', 210, { from: -160 }),
          enter('zhou', 580, { from: 880, facing: -1 }),
        ],
        [
          { turn: 'zhou', facing: -1 },
          { face: 'zhou', is: 'surprised' },
        ],
        {
          say: 'zhou',
          text: {
            en: 'Zhuge Liang sees everything coming. I am no match for him!',
            'zh-Hant': '孔明真係料事如神，我比唔上佢！',
            'zh-Hans': '孔明神机妙算，吾不如也！',
          },
        },
        [
          { face: 'zhuge', is: 'happy' },
          { face: 'lusu', is: 'happy' },
        ],
      ],
    },
  ],
};
