import type { Action, Costume, Story } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 紅樓夢 · 第五十二回「勇晴雯病補雀金裘」: a sneeze, a peacock cloak, a burnt hole and a long night
// with a needle, in nine pages. 繁中 is told in Cantonese for children; 简中 follows the novel
// closely; English is a plain retelling.

// Baoyu and his maid Qingwen are the age they were in Books 2 to 5; Grandmother Jia is grown.
const TEEN = 0.9;

const enter = (id: CastId, x: number, o: { from?: number; facing?: 1 | -1 | 0; scale?: number; costume?: Costume } = {}) => ({
  enter: id,
  name: CAST[id].name,
  x,
  from: o.from,
  scale: o.scale ?? TEEN,
  facing: o.facing,
  tone: (CAST[id] as { tone?: 'accent' }).tone,
  face: 'calm' as const,
  costume: o.costume ?? CAST[id].costume,
});

// The peacock cloak is worn as a long cape; at home Qingwen is in her nightclothes, nothing in hand.
const cloaked: Costume = { ...CAST.baoyu.costume, robe: 'cloak' };
const withCup: Costume = { ...CAST.baoyu.costume, gear: 'cup' };
const sick: Costume = { ...CAST.qingwen.costume, gear: 'none' };

// Qingwen's bed, on the left, with her in it lying back, her head on the pillow at about x 100.
const inBed: Action[][] = [
  [{ draw: 'bed', kind: 'bed', x: 150, w: 170 }],
  [enter('qingwen', 184, { facing: 1, costume: sick }), { face: 'qingwen', is: 'sleepy' }],
  [{ play: 'qingwen', clip: 'fall' }],
];

// The cloak on its stand, with the hole low on the side Qingwen sits at.
const HOLE = { x: 470, z: 46 };

export const QINGWEN_MENDS_THE_CLOAK: Story = {
  title: { en: 'Qingwen Mends the Peacock Cloak', 'zh-Hant': '晴雯補裘', 'zh-Hans': '晴雯补裘' },
  stage: { width: 800, height: 440, groundY: 390 },
  // In D, a quiet tune that stitches up and down and comes home: a needle going in and out.
  music: { key: 'D', theme: [[4, 1], [2, 1], [0, 2], [2, 1], [4, 1], [7, 2], [9, 1], [7, 1], [4, 1], [2, 1], [4, 2], [0, 2]] },
  beats: [
    {
      mood: 'comic',
      caption: {
        en: 'It is winter, and Baoyu’s maid Qingwen has caught a bad cold. Her nose is all stuffed up. Baoyu brings her a little bottle of western snuff. “Sniff this, and have a good sneeze!” She takes a sniff, then a bigger one, and then: atishoo! Five, six times!',
        'zh-Hant': '冬天，寶玉個丫鬟晴雯冷親咗，病到鼻塞塞。寶玉攞咗樽西洋鼻煙嚟俾佢：「索啲落鼻，打幾個乞嗤就通喇！」晴雯索咗少少，冇咩感覺，就索多啲，跟住……乞嗤！乞嗤！一連打咗五六個，眼淚鼻水一齊流。你有冇試過打咁多個乞嗤呀？',
        'zh-Hans': '宝玉命麝月：「取鼻烟来，给他嗅些，痛打几个嚏喷，就通快了。」晴雯便用指甲挑了些嗅入鼻中，不怎样，便又多多挑了些嗅入。忽觉鼻中一股酸辣透入囟门，接连打了五六个嚏喷，眼泪鼻涕登时齐流。',
      },
      steps: [
        ...inBed,
        enter('baoyu', 400, { from: 880, facing: -1 }),
        {
          say: 'baoyu',
          text: {
            en: 'Sniff some of this snuff and have a good sneeze!',
            'zh-Hant': '索啲鼻煙，打幾個乞嗤就通喇！',
            'zh-Hans': '给他嗅些，痛打几个嚏喷，就通快了。',
          },
        },
        [
          { hush: 'baoyu' },
          { draw: 'snuff', kind: 'snuff', x: 382, z: 52 },
        ],
        { throw: 'snuff', to: 124, z: 30, h: 20, duration: 0.7 },
        [
          { face: 'qingwen', is: 'surprised' },
          { draw: 'sneeze', kind: 'exclaim', x: 104, z: 50 },
        ],
        {
          say: 'qingwen',
          text: {
            en: 'Atishoo! Atishoo! It stings! A hanky!',
            'zh-Hant': '乞嗤！乞嗤！好辣！攞紙嚟！',
            'zh-Hans': '了不得，好爽快！拿纸来。',
          },
        },
        [
          { hush: 'qingwen' },
          { erase: 'sneeze' },
          { erase: 'snuff' },
          { face: 'qingwen', is: 'happy' },
          { face: 'baoyu', is: 'happy' },
        ],
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Next day it is snowing, and Grandmother Jia gives Baoyu a very special cloak. It shines gold and green. “This is peacock cloth,” she says, “woven far away in Russia from threads spun of peacock feathers.” Tomorrow is his uncle’s birthday, and Baoyu must wear it.',
        'zh-Hant': '第二日落雪，老祖宗送咗件好特別嘅斗篷俾寶玉，金光閃閃，綠油油噉，好靚呀！老祖宗話：「呢件叫雀金呢，係好遠好遠嘅俄羅斯國，用孔雀毛撚成線織出嚟㗎。」聽日係舅父生日，寶玉要著住佢去飲。',
        'zh-Hans': '宝玉看时，金翠辉煌，碧彩闪灼。只听贾母笑道：「这叫作『雀金呢』，这是哦啰斯国拿孔雀毛拈了线织的。前儿把那一件野鸭子的给了你小妹妹，这件给你罢。」宝玉磕了一个头，便披在身上。',
      },
      steps: [
        [
          { exit: 'baoyu', to: 880 },
          { exit: 'qingwen', to: -80 },
          { erase: 'bed' },
        ],
        [
          { draw: 'screen', kind: 'screen', x: 160 },
          { draw: 'snow', kind: 'snow', x: 620, flow: 0.12 },
        ],
        [
          enter('jiamu', 280, { from: -60, facing: 1, scale: 1 }),
          enter('baoyu', 400, { from: 880, facing: -1 }),
        ],
        { face: 'jiamu', is: 'happy' },
        {
          say: 'jiamu',
          text: {
            en: 'This is peacock cloth, woven in Russia from peacock feathers. It’s yours!',
            'zh-Hant': '呢件叫雀金呢，係俄羅斯國用孔雀毛織㗎，俾你喇！',
            'zh-Hans': '这叫作「雀金呢」，这是哦啰斯国拿孔雀毛拈了线织的。这件给你罢。',
          },
        },
        [
          { hush: 'jiamu' },
          { play: 'baoyu', clip: 'bow' },
        ],
        [
          { play: 'baoyu', clip: 'idle' },
          { dress: 'baoyu', costume: cloaked },
          { face: 'baoyu', is: 'happy' },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'Thank you, Grandmother!',
            'zh-Hant': '多謝老祖宗！',
            'zh-Hans': '宝玉磕了一个头，便披在身上。',
          },
        },
        { hush: 'baoyu' },
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'That night Baoyu comes home stamping his feet. A spark has burnt a hole in the back of the cloak! The maids send it out to the best tailors and menders, but nobody even knows what the cloth is, and nobody dares to touch it. And he must wear it tomorrow!',
        'zh-Hant': '夜晚，寶玉一入屋就跺晒腳。原來件斗篷後面唔知幾時俾火星燒咗個窿！啲丫鬟即刻拎出去搵最叻嘅裁縫同織補師傅，點知個個都話唔識呢種布，冇人夠膽補。聽日又要著，點算好呢？',
        'zh-Hans': '只见宝玉进来，连声跺脚。宝玉道：「今儿老太太喜喜欢欢的给了这个褂子，谁知不防后襟子上烧了一块。」婆子去了半日，仍旧拿回来，说：「不但能干织补匠人，就连裁缝绣匠并作女工的问了，都不认得这是什么，都不敢揽。」',
      },
      steps: [
        [
          { exit: 'jiamu', to: -80 },
          { exit: 'baoyu', to: 880 },
          { erase: 'screen' },
          { erase: 'snow' },
        ],
        ...inBed,
        enter('baoyu', 380, { from: 880, facing: -1, costume: cloaked }),
        [
          { face: 'baoyu', is: 'angry' },
          { play: 'baoyu', clip: 'jump' },
        ],
        [
          { play: 'baoyu', clip: 'idle' },
          { dress: 'baoyu', costume: CAST.baoyu.costume },
          { draw: 'cloak', kind: 'peacock', x: 500 },
        ],
        { draw: 'hole', kind: 'burn', x: HOLE.x, z: HOLE.z, scale: 1.2 },
        [
          { face: 'baoyu', is: 'sad' },
          { turn: 'baoyu', facing: 1 },
          { play: 'baoyu', clip: 'point' },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'A hole, burnt right through! And I have to wear it tomorrow!',
            'zh-Hant': '燒穿咗個窿呀！聽日仲要著去㗎，點算呀！',
            'zh-Hans': '明儿是正日子，还叫穿这个去呢。偏头一日烧了，岂不扫兴。',
          },
        },
        [
          { hush: 'baoyu' },
          { play: 'baoyu', clip: 'idle' },
        ],
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'Qingwen has been listening from her bed. At last she turns over. “Bring it here and let me look.” She holds it to the lamp. “It is woven with peacock-gold thread. If we weave peacock-gold thread back in, row by row, perhaps no one will see.”',
        'zh-Hant': '晴雯喺床上聽咗好耐，終於忍唔住，轉個身話：「拎嚟俾我睇吓啦。」佢對住燈睇咗一陣，話：「呢啲係孔雀金線嚟嘅。我哋都用孔雀金線，一行一行咁織返密佢，或者冇人睇得出。」晴雯好叻女呀，係咪？',
        'zh-Hans': '晴雯听了半日，忍不住翻身说道：「拿来我瞧瞧罢。没个福气穿就罢了。这会子又着急。」晴雯看了一会，说道：「这是孔雀金线的，如今咱们也拿孔雀金线就像界线似的界密了，只怕还可混得过去。」',
      },
      steps: [
        [
          { turn: 'baoyu', facing: -1 },
          { face: 'qingwen', is: 'calm' },
        ],
        {
          say: 'qingwen',
          text: {
            en: 'Bring it here and let me look.',
            'zh-Hant': '拎嚟俾我睇吓啦。',
            'zh-Hans': '拿来我瞧瞧罢。',
          },
        },
        [
          { hush: 'qingwen' },
          { play: 'qingwen', clip: 'idle' },
        ],
        [
          { move: 'qingwen', to: 410 },
          { move: 'baoyu', to: 260 },
        ],
        { turn: 'baoyu', facing: 1 },
        [
          { play: 'qingwen', clip: 'point' },
          { face: 'qingwen', is: 'happy' },
        ],
        {
          say: 'qingwen',
          text: {
            en: 'Peacock-gold thread! If I weave some back in, row by row, perhaps no one will see.',
            'zh-Hant': '係孔雀金線嚟嘅！我用孔雀金線一行一行織返密佢，或者睇唔出嘅。',
            'zh-Hans': '这是孔雀金线的，就像界线似的界密了，只怕还可混得过去。',
          },
        },
        [
          { hush: 'qingwen' },
          { play: 'qingwen', clip: 'idle' },
        ],
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'But Qingwen is still burning with fever. When she sits up her head is heavy, and gold stars dance before her eyes. She nearly gives up. Then she thinks of Baoyu’s worried face, bites her teeth together, and picks up her needle.',
        'zh-Hant': '不過晴雯仲發緊燒，一坐起身就頭暈身軟，眼前一粒粒金星喺度飛。佢差啲頂唔順。不過一諗到寶玉個樣咁擔心，佢就咬實牙關，執起支針。呢個就叫「勇晴雯」喇！',
        'zh-Hans': '晴雯道：「说不得，我挣命罢了。」一面说，一面坐起来，挽了一挽头发，披了衣裳，只觉头重身轻，满眼金星乱迸，实实撑不住。若不做，又怕宝玉着急，少不得恨命咬牙捱着。',
      },
      steps: [
        [
          { face: 'qingwen', is: 'sleepy' },
          { draw: 'star1', kind: 'star', x: 384, z: 92 },
          { draw: 'star2', kind: 'star', x: 432, z: 104 },
          { draw: 'star3', kind: 'star', x: 404, z: 118 },
        ],
        {
          say: 'qingwen',
          style: 'thought',
          text: {
            en: 'My head is spinning… but I’ll do it anyway!',
            'zh-Hant': '好暈呀……頂硬上啦！',
            'zh-Hans': '说不得，我挣命罢了。',
          },
        },
        [
          { hush: 'qingwen' },
          { erase: 'star1' },
          { erase: 'star2' },
          { erase: 'star3' },
          { face: 'qingwen', is: 'angry' },
          { draw: 'chair', kind: 'chair', x: 402 },
          { dress: 'qingwen', costume: CAST.qingwen.costume },
        ],
        { play: 'qingwen', clip: 'sit' },
        [
          { face: 'qingwen', is: 'calm' },
          { play: 'qingwen', clip: 'sew' },
        ],
        [
          { erase: 'hole' },
          { draw: 'darn', kind: 'darn', x: HOLE.x, z: HOLE.z },
        ],
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'All night by the lamp she sews: two stitches, then a look; two more, then a rest. Baoyu cannot keep still. Would she like hot water? Should she rest? “Little master,” she begs, “just go to bed! If you stay up all night, your eyes will be sore tomorrow!”',
        'zh-Hant': '成晚就喺盞燈下面補，補兩針，睇吓；再補兩針，抖吓。寶玉喺隔籬好心急，一陣問佢飲唔飲滾水，一陣又叫佢抖吓。晴雯話：「我嘅小祖宗！你快啲去瞓啦！再捱多半晚，聽朝對眼腫晒，點算呀？」佢自己病緊，仲擔心寶玉添。',
        'zh-Hans': '补两针，又看看，织补两针，又端详端详。宝玉在旁，一时又问：「吃些滚水不吃？」一时又命：「歇一歇。」急的晴雯央道：「小祖宗！你只管睡罢。再熬上半夜，明儿把眼睛抠搂了，那可怎么好！」',
      },
      steps: [
        { draw: 'lamp', kind: 'lantern', x: 320, z: 120, h: 30 },
        [
          { dress: 'baoyu', costume: withCup },
          { face: 'baoyu', is: 'calm' },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'Some hot water? Have a rest!',
            'zh-Hant': '飲啖滾水先？抖吓啦！',
            'zh-Hans': '吃些滚水不吃？歇一歇。',
          },
        },
        [
          { hush: 'baoyu' },
          { face: 'qingwen', is: 'angry' },
        ],
        {
          say: 'qingwen',
          text: {
            en: 'Little master, just go to bed! Or your eyes will be sore tomorrow!',
            'zh-Hant': '小祖宗！你快啲去瞓啦！唔係聽朝對眼腫晒呀！',
            'zh-Hans': '小祖宗！你只管睡罢。明儿把眼睛抠搂了，那可怎么好！',
          },
        },
        [
          { hush: 'qingwen' },
          { face: 'qingwen', is: 'calm' },
          { face: 'baoyu', is: 'sad' },
          { dress: 'baoyu', costume: CAST.baoyu.costume },
        ],
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'Tick, tock. The western clock strikes four. At last the hole is gone. Qingwen brushes up the threads with a tiny brush. “It’s mended,” she says, “but it still isn’t quite the same… I can’t do any more!” And with a little cry she falls back onto her bed.',
        'zh-Hant': '滴答、滴答……個西洋自鳴鐘噹噹噹噹，敲咗四下，即係凌晨四點喇！個窿終於補好。晴雯話：「補就補好咗，不過始終唔係一模一樣……我真係冇力喇！」「哎喲」一聲，就跌返落床度，郁都郁唔到。',
        'zh-Hans': '一时只听自鸣钟已敲了四下，刚刚补完；又用小牙刷慢慢的剔出绒毛来。晴雯已嗽了几阵，好容易补完了，说了一声：「补虽补了，到底不像，我也再不能了！」嗳哟了一声，便身不由主倒下。',
      },
      steps: [
        { draw: 'clock', kind: 'clock', x: 620 },
        [
          { draw: 'ding', kind: 'exclaim', x: 620, z: 104 },
          { wait: 0.6 },
        ],
        [
          { erase: 'ding' },
          { play: 'qingwen', clip: 'idle' },
          { face: 'qingwen', is: 'sleepy' },
          { erase: 'chair' },
        ],
        {
          say: 'qingwen',
          text: {
            en: 'It’s mended, but it isn’t quite the same… I can’t do any more!',
            'zh-Hant': '補好咗……不過始終唔係一模一樣……我冇力喇！',
            'zh-Hans': '补虽补了，到底不像，我也再不能了！',
          },
        },
        [
          { hush: 'qingwen' },
          { dress: 'qingwen', costume: sick },
          { turn: 'qingwen', facing: -1 },
        ],
        { move: 'qingwen', to: 184 },
        { turn: 'qingwen', facing: 1 },
        { play: 'qingwen', clip: 'fall' },
        { face: 'baoyu', is: 'surprised' },
        {
          say: 'baoyu',
          text: {
            en: 'Qingwen!',
            'zh-Hant': '晴雯！',
            'zh-Hans': '晴雯！',
          },
        },
        { hush: 'baoyu' },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Morning comes. Baoyu holds up the cloak and looks and looks. Where was the hole? He cannot find it anywhere! “It’s just the same as before!” He puts it on and spins round. He looks very fine indeed!',
        'zh-Hant': '天光喇。寶玉拎起件斗篷睇極都睇唔到：個窿喺邊呀？真係搵唔到喎！「一模一樣，真係睇唔出！」佢披返件雀金裘，轉咗個圈，靚仔到不得了！你估呢，佢最想多謝邊個呀？',
        'zh-Hans': '麝月道：「这就很好，若不留心，再看不出的。」宝玉忙要了瞧瞧，说道：「真真一样了。」',
      },
      steps: [
        [
          { erase: 'lamp' },
          { erase: 'clock' },
          { face: 'qingwen', is: 'sleepy' },
          { draw: 'zzz', kind: 'zzz', x: 96, z: 34 },
        ],
        { move: 'baoyu', to: 400 },
        [
          { erase: 'darn' },
          { face: 'baoyu', is: 'surprised' },
        ],
        {
          say: 'baoyu',
          style: 'thought',
          text: {
            en: 'Where was the hole? I can’t see it at all!',
            'zh-Hant': '個窿喺邊呀？完全睇唔出喎！',
            'zh-Hans': '真真一样了。',
          },
        },
        [
          { hush: 'baoyu' },
          { erase: 'cloak' },
          { dress: 'baoyu', costume: cloaked },
          { face: 'baoyu', is: 'happy' },
        ],
        { turn: 'baoyu', facing: -1 },
        { play: 'baoyu', clip: 'cheer' },
      ],
    },
    {
      mood: 'calm',
      caption: {
        en: 'But Baoyu will not go out yet. He tiptoes to Qingwen’s bed and sends for the doctor at once. She is fast asleep, her cheeks still hot. Sick as she was, she worked all night for him, and ever after she is called Brave Qingwen. End of the fifty-second chapter.',
        'zh-Hant': '不過寶玉唔急住出門住，佢踮住腳行到晴雯床邊，叫人即刻請大夫嚟睇佢。晴雯瞓得好熟，塊面仲係熱辣辣。佢病到咁都捱通宵幫寶玉，所以大家都叫佢「勇晴雯」。好喇，晴雯瞓咗，你都要冚好被，瞓覺喇，早唞！',
        'zh-Hans': '宝玉忙命小丫头子来替他捶着，彼此捶打了一会歇下。没一顿饭的工夫，天已大亮，且不出门，只叫快传大夫。——第五十二回完',
      },
      steps: [
        [
          { play: 'baoyu', clip: 'idle' },
          { face: 'baoyu', is: 'calm' },
        ],
        { move: 'baoyu', to: 280 },
        {
          say: 'baoyu',
          text: {
            en: 'Fetch the doctor, quick! Thank you, Qingwen. Get well soon.',
            'zh-Hant': '快啲請大夫嚟！晴雯，多謝你，快啲好返啦。',
            'zh-Hans': '快传大夫。',
          },
        },
        { hush: 'baoyu' },
        {
          verse: {
            en: 'Brave Qingwen, sick as she was,\nmended the peacock cloak.',
            'zh-Hant': '勇晴雯\n病補雀金裘',
            'zh-Hans': '勇晴雯\n病补雀金裘',
          },
        },
      ],
    },
  ],
};
