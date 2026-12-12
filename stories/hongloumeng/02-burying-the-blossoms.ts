import type { Costume, Story } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 紅樓夢 · 第二十三回「西廂記妙詞通戲語」、第二十七回「埋香冢飛燕泣殘紅」與第二十八回開頭: Daiyu buries
// the fallen petals, twice, in nine pages. 繁中 is told in Cantonese for children; 简中 follows the
// novel closely; English is a plain retelling.

// A few years on from Book 1: Daiyu and Baoyu are a little taller, Baochai a little older still.
const TEEN = 0.9;

const enter = (id: CastId, x: number, o: { from?: number; z?: number; facing?: 1 | -1 | 0; scale?: number; costume?: Costume } = {}) => ({
  enter: id,
  name: CAST[id].name,
  x,
  from: o.from,
  z: o.z,
  scale: o.scale ?? TEEN,
  facing: o.facing,
  tone: (CAST[id] as { tone?: 'accent' }).tone,
  face: 'calm' as const,
  costume: o.costume ?? CAST[id].costume,
});

// Daiyu with her flower hoe over her shoulder and the gauze bag hung on it.
const withHoe: Costume = { ...CAST.daiyu.costume, gear: 'hoe' };
const reading: Costume = { ...CAST.baoyu.costume, gear: 'book' };

export const BURYING_THE_BLOSSOMS: Story = {
  title: { en: 'Burying the Blossoms', 'zh-Hant': '黛玉葬花', 'zh-Hans': '黛玉葬花' },
  stage: { width: 800, height: 440, groundY: 390 },
  // In D, a falling line that keeps climbing back: petals drifting down in spring.
  music: { key: 'D', theme: [[4, 1], [5, 1], [4, 1], [2, 1], [1, 2], [2, 1], [1, 1], [0, 2], [2, 1], [4, 1], [2, 2], [1, 1], [0, 1]] },
  beats: [
    {
      mood: 'calm',
      caption: {
        en: 'Some years later, the young cousins all live in the Grand View Garden, the most beautiful garden in the world. One spring morning, Baoyu sits on a rock under a peach tree by the stream, reading. A breeze blows, and peach petals fall all over him, all over his book, all over the ground.',
        'zh-Hant': '一眨眼過咗幾年，寶玉同一班表姐妹搬晒入大觀園住。大觀園係全世界最靚嘅花園嚟㗎！有一日春天朝早，寶玉坐咗喺溪邊一棵桃樹下面嘅石頭度睇書。忽然間一陣風吹過，啲桃花瓣嘩啦啦噉跌落嚟，佢成身都係，本書都係，成地都係！',
        'zh-Hans': '那一日正当三月中浣，早饭后，宝玉携了一套《会真记》，走到沁芳闸桥边桃花底下一块石上坐着，展开《会真记》，从头细玩。正看到「落红成阵」，只见一阵风过，把树头上桃花吹下一大半来，落的满身满书满地皆是。',
      },
      steps: [
        [
          { draw: 'peach', kind: 'peach', x: 230, scale: 1.4 },
          { draw: 'stream', kind: 'river', x: 600, w: 340, flow: 0.15 },
          { draw: 'rock', kind: 'rock', x: 262 },
        ],
        enter('baoyu', 262, { from: -60, facing: 1, costume: reading }),
        { play: 'baoyu', clip: 'sit' },
        {
          say: 'baoyu',
          text: {
            en: '“Red petals falling in a crowd…”',
            'zh-Hant': '「落紅成陣……」',
            'zh-Hans': '落红成阵……',
          },
        },
        { draw: 'fall', kind: 'petals', x: 240, w: 170, flow: 0.06 },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Baoyu wants to shake the petals off, but he is afraid of treading on them. So he gathers them up in the front of his robe, carries them to the water and pours them in. The petals float away down the stream and out of the garden.',
        'zh-Hant': '寶玉想抖甩身上啲花瓣，但係又驚踩爛佢哋。於是佢用件衫兜住啲花瓣，行到水邊，成兜倒落水度。啲花瓣浮喺水面，飄吖飄，飄吖飄，一路流出花園。你話寶玉係咪好錫啲花呢？',
        'zh-Hans': '宝玉要抖将下来，恐怕脚步践踏了，只得兜了那花瓣，来至池边，抖在池内。那花瓣浮在水面，飘飘荡荡，竟流出沁芳闸去了。',
      },
      steps: [
        [
          { hush: 'baoyu' },
          { play: 'baoyu', clip: 'idle' },
        ],
        {
          say: 'baoyu',
          style: 'thought',
          text: {
            en: 'I mustn’t tread on them.',
            'zh-Hant': '唔好踩親啲花呀……',
            'zh-Hans': '恐怕脚步践踏了。',
          },
        },
        [
          { hush: 'baoyu' },
          { dress: 'baoyu', costume: CAST.baoyu.costume },
          { move: 'baoyu', to: 430 },
        ],
        [
          { draw: 'p1', kind: 'petal', x: 446, z: 44 },
          { draw: 'p2', kind: 'petal', x: 452, z: 40 },
          { draw: 'p3', kind: 'petal', x: 442, z: 38 },
          { play: 'baoyu', clip: 'bow' },
        ],
        [
          { throw: 'p1', to: 500, z: 4, h: 20, duration: 1 },
          { throw: 'p2', to: 540, z: 6, h: 24, duration: 1.3 },
          { throw: 'p3', to: 575, z: 3, h: 18, duration: 1.6 },
        ],
        { face: 'baoyu', is: 'happy' },
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: '“What are you doing here?” It is Daiyu, with a flower hoe over her shoulder, a gauze bag hung on it, and a broom in her hand. Baoyu asks her to sweep the petals into the water too. But Daiyu shakes her head.',
        'zh-Hant': '「喂，你喺度做乜嘢呀？」原來係黛玉嚟咗！佢膊頭擔住把花鋤，鋤頭度掛住個紗袋，手揸住把掃把。寶玉叫佢一齊將啲花瓣掃落水，點知黛玉擰擰頭，話唔得喎。',
        'zh-Hans': '只听背后有人说道：「你在这里作什么？」宝玉一回头，却是林黛玉来了，肩上担着花锄，锄上挂着花囊，手内拿着花帚。宝玉笑道：「好，好，来把这个花扫起来，撂在那水里。我才撂了好些在那里呢。」林黛玉道：「撂在水里不好。你看这里的水干净，只一流出去，有人家的地方脏的臭的混倒，仍旧把花糟蹋了。」',
      },
      steps: [
        [
          { erase: 'p1' },
          { erase: 'p2' },
          { erase: 'p3' },
          { face: 'baoyu', is: 'calm' },
        ],
        enter('daiyu', 300, { from: -60, facing: 1, costume: withHoe }),
        { turn: 'daiyu', facing: 1 },
        {
          say: 'daiyu',
          text: {
            en: 'What are you doing here?',
            'zh-Hant': '喂，你喺度做乜嘢呀？',
            'zh-Hans': '你在这里作什么？',
          },
        },
        { hush: 'daiyu' },
        [
          { turn: 'baoyu', facing: -1 },
          { face: 'baoyu', is: 'happy' },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'Come and sweep these petals into the water. I’ve put lots in already!',
            'zh-Hant': '嚟嚟嚟，幫手將啲花瓣掃落水！我啱啱倒咗好多落去㗎喇。',
            'zh-Hans': '来把这个花扫起来，撂在那水里。我才撂了好些在那里呢。',
          },
        },
        { hush: 'baoyu' },
        {
          say: 'daiyu',
          text: {
            en: 'Not the water. Out of the garden it flows past dirty places, and spoils them.',
            'zh-Hant': '唔好掟落水呀。水一流出園，經過啲污糟邋遢嘅地方，啲花咪又係俾人糟質？',
            'zh-Hans': '撂在水里不好。只一流出去，脏的臭的混倒，仍旧把花糟蹋了。',
          },
        },
        { face: 'baoyu', is: 'surprised' },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Daiyu has made a flower grave in a corner of the garden. They sweep the petals into her bag and bury them there, so that one day they turn back into earth, clean. Baoyu is delighted, puts down his book and helps her.',
        'zh-Hant': '原來黛玉喺花園角落頭整咗個「花塚」，即係啲花嘅墳墓嚟嘅。佢哋將啲花瓣掃入紗袋，埋落泥度，過一排佢哋就會變返做泥，乾乾淨淨。寶玉聽到開心到不得了，即刻放低本書幫手。',
        'zh-Hans': '林黛玉道：「那畸角上我有一个花冢，如今把他扫了，装在这绢袋里，拿土埋上，日久不过随土化了，岂不干净。」宝玉听了喜不自禁，笑道：「待我放下书，帮你来收拾。」',
      },
      steps: [
        { hush: 'daiyu' },
        {
          say: 'daiyu',
          text: {
            en: 'I have a flower grave in the corner. We’ll bury them there, and they’ll turn back into earth.',
            'zh-Hant': '我喺角落頭整咗個花塚㗎。將啲花埋落去，慢慢佢哋就會變返做泥，咪乾淨囉。',
            'zh-Hans': '那畸角上我有一个花冢，拿土埋上，日久不过随土化了，岂不干净。',
          },
        },
        { hush: 'daiyu' },
        { face: 'baoyu', is: 'happy' },
        {
          say: 'baoyu',
          text: {
            en: 'Let me help you!',
            'zh-Hant': '等埋我！我幫你手！',
            'zh-Hans': '待我放下书，帮你来收拾。',
          },
        },
        [
          { hush: 'baoyu' },
          { draw: 'grave', kind: 'grave', x: 110 },
          { turn: 'daiyu', facing: -1 },
          { turn: 'baoyu', facing: -1 },
        ],
        [
          { move: 'daiyu', to: 180 },
          { move: 'baoyu', to: 270 },
        ],
        [
          { turn: 'daiyu', facing: -1 },
          { turn: 'baoyu', facing: -1 },
        ],
        { play: 'daiyu', clip: 'dig' },
        { wait: 1.6 },
        [
          { play: 'daiyu', clip: 'idle' },
          { face: 'daiyu', is: 'happy' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Some days later comes the Festival of Grain in Ear, when spring ends. The girls tie ribbons on every tree to say goodbye to the flower gods. Baochai spies a pair of butterflies, as big as fans, and chases them with her fan, tiptoeing all the way to the pond.',
        'zh-Hant': '過咗一排，到咗「芒種節」，即係送走春天嘅日子。啲表姐妹喺每棵樹度都綁滿彩帶，同花神講拜拜。寶釵見到一對好大隻嘅蝴蝶，大到好似把扇噉，佢就攞把扇出嚟撲，靜雞雞一路追，追到落池塘邊。',
        'zh-Hans': '至次日乃是四月二十六日，这日未时交芒种节。尚古风俗：凡交芒种节的这日，都要设摆各色礼物，祭饯花神。满园里绣带飘飖，花枝招展。宝钗忽见前面一双玉色蝴蝶，大如团扇，一上一下迎风翩跹，十分有趣，遂向袖中取出扇子来，向草地下来扑。',
      },
      steps: [
        [
          { exit: 'daiyu', to: -80 },
          { exit: 'baoyu', to: -80 },
          { erase: 'grave' },
          { erase: 'stream' },
          { erase: 'rock' },
          { erase: 'fall' },
        ],
        [
          { draw: 'ribbons1', kind: 'ribbons', x: 222, z: 118, flow: 0.4 },
          { draw: 'peach2', kind: 'peach', x: 660, scale: 1.2 },
          { draw: 'ribbons2', kind: 'ribbons', x: 655, z: 98, w: 70, flow: 0.4 },
          { draw: 'bfly', kind: 'butterfly', x: 470, z: 130, flow: 0.5 },
        ],
        enter('baochai', 600, { from: 880, facing: -1, scale: 0.94 }),
        [
          { turn: 'baochai', facing: -1 },
          { face: 'baochai', is: 'happy' },
        ],
        {
          say: 'baochai',
          style: 'thought',
          text: {
            en: 'What lovely butterflies! I’ll catch them.',
            'zh-Hant': '嘩，啲蝴蝶好靚呀！等我撲佢返嚟玩吓先。',
            'zh-Hans': '好一双玉色蝴蝶，扑了来玩耍。',
          },
        },
        { hush: 'baochai' },
        [
          { throw: 'bfly', to: 330, z: 160, h: 40, duration: 1.8 },
          { move: 'baochai', to: 440 },
        ],
        [
          { throw: 'bfly', to: 170, z: 150, h: 50, duration: 1.8 },
          { move: 'baochai', to: 345 },
        ],
        [
          { face: 'baochai', is: 'surprised' },
          { play: 'baochai', clip: 'shrug' },
        ],
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'Daiyu does not come to the festival. The night before, she knocked at Baoyu’s gate, and a maid inside, in a bad temper, would not open it. Daiyu heard Baoyu laughing inside, and went home in tears. Now she takes her hoe to the flower grave, alone.',
        'zh-Hant': '黛玉冇嚟過節。原來琴晚佢去搵寶玉，拍門，入面個丫鬟晴雯發緊脾氣，唔肯開門，仲話：「二爺吩咐咗，邊個都唔俾入嚟！」黛玉聽到寶玉喺入面嘻嘻哈哈，以為寶玉唔想見佢，一路喊一路返屋企。今日佢一個人擔住花鋤，又去咗花塚嗰度。',
        'zh-Hans': '原来昨晚林黛玉去怡红院，叫门不开。晴雯偏生还没听出来，便使性子说道：「凭你是谁，二爷吩咐的，一概不许放人进来呢！」林黛玉听了，不觉气怔在门外。又听见里面一阵笑语之声，细听一听，竟是宝玉、宝钗二人。林黛玉心中益发动了气，越想越伤感，也不顾苍苔露冷，花径风寒，独立墙角边花阴之下，悲悲戚戚呜咽起来。',
      },
      steps: [
        [
          { exit: 'baochai', to: -80 },
          { erase: 'bfly' },
          { erase: 'ribbons1' },
          { erase: 'ribbons2' },
          { erase: 'peach2' },
        ],
        [
          { draw: 'grave', kind: 'grave', x: 150 },
          { draw: 'fall', kind: 'petals', x: 240, w: 170, flow: 0.06 },
        ],
        enter('daiyu', 300, { from: -60, facing: 1, costume: withHoe }),
        [
          { turn: 'daiyu', facing: -1 },
          { face: 'daiyu', is: 'sad' },
        ],
        {
          say: 'daiyu',
          style: 'thought',
          text: {
            en: 'They wouldn’t let me in last night. Doesn’t Baoyu want to see me any more?',
            'zh-Hant': '琴晚唔俾我入去……寶玉係咪唔想再見我呀？',
            'zh-Hans': '你今儿不叫我进来，难道明儿就不见面了！',
          },
        },
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'She buries the fallen petals, and as she digs she cries, and she makes up a sad song about the flowers: they bloom so bright, then fall, and nobody minds. It is one of the most famous poems in all of China, “Burying the Flowers”.',
        'zh-Hant': '黛玉一路埋花，一路喊，喊到眼濕濕，仲自己作咗首歌：啲花開得咁靚，一陣間就跌落地，都冇人理佢哋。呢首就係全中國最出名嘅詩之一，叫《葬花吟》。小朋友，你大個咗都可以讀吓㗎。',
        'zh-Hans': '只听山坡那边有呜咽之声，一行数落着，哭的好不伤感。原来是林黛玉，一面埋花，一面哭道：「花谢花飞花满天，红消香断有谁怜？……愿侬此日生双翼，随花飞到天尽头。」',
      },
      steps: [
        [
          { hush: 'daiyu' },
          { move: 'daiyu', to: 248 },
        ],
        { turn: 'daiyu', facing: -1 },
        { play: 'daiyu', clip: 'dig' },
        {
          verse: {
            en: 'Flowers fade and fly; who is sorry for them?\nI wish I had wings, to fly with them to the sky’s end.',
            'zh-Hant': '花謝花飛花滿天\n紅消香斷有誰憐\n願儂此日生雙翼\n隨花飛到天盡頭',
            'zh-Hans': '花谢花飞花满天\n红消香断有谁怜\n愿侬此日生双翼\n随花飞到天尽头',
          },
        },
        [
          { dress: 'daiyu', costume: CAST.daiyu.costume },
          { play: 'daiyu', clip: 'weep' },
        ],
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'On the hillside, Baoyu has come with an armful of fallen petals for her. He hears the song, and it is so sad that he sits down on the slope and cries, and the petals spill everywhere. Daiyu hears him. She looks up and sees who it is.',
        'zh-Hant': '原來寶玉都兜住一大堆落花嚟搵黛玉。佢喺山坡後面聽到首歌，聽到好心酸，成個人坐咗喺山坡度喊，啲花瓣撒到成地都係。黛玉聽到有人喊，擰轉頭一望，原來係寶玉！',
        'zh-Hans': '宝玉在山坡上听见，先不过点头感叹，次又听到「侬今葬花人笑痴，他年葬侬知是谁」等句，不觉恸倒山坡之上，怀里兜的落花撒了一地。林黛玉正自伤感，忽听山坡上也有悲声，心下想道：「人人都笑我有些痴病，难道还有一个痴子不成？」抬头一看，见是宝玉。',
      },
      steps: [
        { draw: 'hill', kind: 'mountain', x: 710, w: 220, h: 80 },
        enter('baoyu', 560, { from: 880, facing: -1 }),
        [
          { turn: 'baoyu', facing: -1 },
          { face: 'baoyu', is: 'sad' },
          { draw: 's1', kind: 'petal', x: 552, z: 42 },
          { draw: 's2', kind: 'petal', x: 560, z: 46 },
          { draw: 's3', kind: 'petal', x: 566, z: 40 },
        ],
        [
          { play: 'baoyu', clip: 'kneel' },
          { throw: 's1', to: 520, h: 20, duration: 0.9 },
          { throw: 's2', to: 545, h: 24, duration: 1.1 },
          { throw: 's3', to: 590, h: 18, duration: 1 },
        ],
        [
          { play: 'daiyu', clip: 'idle' },
          { turn: 'daiyu', facing: 1 },
          { face: 'daiyu', is: 'surprised' },
        ],
        {
          say: 'daiyu',
          style: 'thought',
          text: {
            en: 'Everyone laughs at me for being silly. Is there another silly one here?',
            'zh-Hant': '個個都笑我傻，唔通仲有第二個傻嘅？',
            'zh-Hans': '人人都笑我有些痴病，难道还有一个痴子不成？',
          },
        },
        { hush: 'daiyu' },
        { face: 'daiyu', is: 'angry' },
        {
          say: 'daiyu',
          text: {
            en: 'Hmph! So it’s you, you heartless…',
            'zh-Hant': '哼！我估係邊個，原來係你呢個冇良心嘅……',
            'zh-Hans': '啐！我道是谁，原来是这个狠心短命的……',
          },
        },
        { hush: 'daiyu' },
        [
          { turn: 'daiyu', facing: -1 },
          { face: 'daiyu', is: 'sad' },
        ],
        { move: 'daiyu', to: 60 },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Baoyu runs after her and begs her to listen. It was all a mistake: he never knew she had come, and his maids were too lazy to open the gate. Daiyu smiles again, and the two of them make up. End of the twenty-seventh chapter.',
        'zh-Hant': '寶玉追上去，求黛玉聽佢講一句。原來係一場誤會嚟嘅：佢根本唔知黛玉嚟過，係啲丫鬟蛇王，懶得開門咋。黛玉終於笑返，兩個又和好如初喇。所以呀，有咩唔開心，講清楚就冇事喇。今晚講到呢度先，乖乖瞓覺喇。',
        'zh-Hans': '宝玉道：「你站着，我知道你不理我，我只说一句话。」林黛玉道：「你既这么说，昨儿为什么我去了，你不叫丫头开门？」宝玉诧异道：「这话从那里说起？我要是这么样，立刻就死了！」林黛玉想了一想，笑道：「是了，想必是你的丫头们懒待动，丧声歪气的也是有的。」——第二十七回完',
      },
      steps: [
        [
          { play: 'baoyu', clip: 'idle' },
          { erase: 's1' },
          { erase: 's2' },
          { erase: 's3' },
        ],
        { move: 'baoyu', to: 300 },
        { turn: 'baoyu', facing: -1 },
        {
          say: 'baoyu',
          text: {
            en: 'Wait! Just one word!',
            'zh-Hant': '等陣先！我講一句咋！',
            'zh-Hans': '你站着，我只说一句话。',
          },
        },
        { hush: 'baoyu' },
        { turn: 'daiyu', facing: 1 },
        {
          say: 'daiyu',
          text: {
            en: 'Then why wouldn’t you let me in last night?',
            'zh-Hant': '噉點解琴晚我嚟搵你，你唔叫人開門吖？',
            'zh-Hans': '昨儿为什么我去了，你不叫丫头开门？',
          },
        },
        { hush: 'daiyu' },
        { face: 'baoyu', is: 'surprised' },
        {
          say: 'baoyu',
          text: {
            en: 'What? I never knew! If I did that, let me turn into a pig!',
            'zh-Hant': '吓？我真係唔知㗎！如果係我唔俾你入，我即刻變豬！',
            'zh-Hans': '这话从那里说起？我要是这么样，立刻就死了！',
          },
        },
        { hush: 'baoyu' },
        { play: 'daiyu', clip: 'think' },
        { wait: 1.2 },
        [
          { play: 'daiyu', clip: 'idle' },
          { face: 'daiyu', is: 'happy' },
        ],
        {
          say: 'daiyu',
          text: {
            en: 'Oh. Then it must have been your maids, too lazy to open the gate.',
            'zh-Hant': '哦，一定係你啲丫鬟蛇王，懶得起身開門啫。',
            'zh-Hans': '想必是你的丫头们懒待动，丧声歪气的也是有的。',
          },
        },
        { face: 'baoyu', is: 'happy' },
      ],
    },
  ],
};
