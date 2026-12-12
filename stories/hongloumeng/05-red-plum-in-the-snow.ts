import type { Action, Costume, Story } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 紅樓夢 · 第四十九回「琉璃世界白雪紅梅，脂粉香娃割腥啖膻」與第五十回「蘆雪庵爭聯即景詩」: the first
// snow, roast venison, a linked-verse battle and a branch of red plum, in nine pages. 繁中 is told in
// Cantonese for children; 简中 follows the novel closely; English is a plain retelling.

// The cousins are the age they were in Books 2 to 4; Li Wan and Xifeng are grown women.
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

// Everyone is wrapped up against the snow.
const caped = (id: CastId): Costume => ({ ...CAST[id].costume, robe: 'cloak' });
const withPlum: Costume = { ...caped('baoyu'), gear: 'plum' };

// Snow falls over the whole picture, on every page.
const snow: Action[] = [
  { draw: 'snow1', kind: 'snow', x: 120, flow: 0.12 },
  { draw: 'snow2', kind: 'snow', x: 400, flow: 0.1 },
  { draw: 'snow3', kind: 'snow', x: 680, flow: 0.14 },
];

// 蘆雪庵: the cottage by the water, with the grill going in front of it.
const cottage: Action[] = [
  { draw: 'cottage', kind: 'pavilion', x: 10 },
  { draw: 'grill', kind: 'grill', x: 318 },
  { draw: 'smoke', kind: 'smoke', x: 312, z: 4, flow: 0.25 },
];

export const RED_PLUM_IN_THE_SNOW: Story = {
  title: { en: 'Red Plum in a World of Snow', 'zh-Hant': '白雪紅梅', 'zh-Hans': '白雪红梅' },
  stage: { width: 800, height: 440, groundY: 390 },
  // In C, a quick bright tune that keeps skipping upward: children let out into the first snow.
  music: { key: 'C', theme: [[0, 1], [2, 1], [4, 1], [7, 1], [5, 2], [4, 1], [5, 1], [7, 2], [9, 1], [7, 1], [4, 1], [2, 1], [0, 2]] },
  beats: [
    {
      mood: 'calm',
      caption: {
        en: 'One winter night it snows and snows. In the morning Baoyu opens the window and the whole world is white, as if he lived inside a glass bowl. He puts on his cape and runs out. By the little temple, a row of red plum trees is in flower, red as rouge against the snow.',
        'zh-Hant': '有一晚，落咗成晚雪。第二朝寶玉一開窗，嘩！成個世界白晒，好似住咗喺個玻璃碗入面噉。佢即刻披住件斗篷衝出去。行到櫳翠庵門口，見到十幾棵紅梅開晒花，喺白雪入面紅到好似搽咗胭脂噉，靚到佢企喺度呆咗。',
        'zh-Hans': '宝玉此时欢喜非常，忙忙的往芦雪庵来。出了院门，四顾一望，并无二色，远远的是青松翠竹，自己却如装在玻璃盆内一般。于是走至山坡之下，顺着山脚刚转过去，已闻得一股寒香拂鼻。回头一看，恰是妙玉门前栊翠庵中有十数株红梅如胭脂一般，映着雪色，分外显得精神，好不有趣！',
      },
      steps: [
        snow,
        [
          { draw: 'temple', kind: 'moongate', x: 660, w: 240, text: { en: 'Green Lattice', 'zh-Hant': '櫳翠庵', 'zh-Hans': '栊翠庵' } },
          { draw: 'plum', kind: 'plum', x: 470, scale: 1.4 },
        ],
        enter('baoyu', 260, { from: -60, facing: 1, costume: caped('baoyu') }),
        { face: 'baoyu', is: 'surprised' },
        {
          say: 'baoyu',
          style: 'thought',
          text: {
            en: 'It snowed all night! Everything is white!',
            'zh-Hant': '嘩！落咗成晚雪，成個世界白晒！',
            'zh-Hans': '竟如装在玻璃盆内一般。',
          },
        },
        [
          { hush: 'baoyu' },
          { face: 'baoyu', is: 'happy' },
        ],
        { move: 'baoyu', to: 360 },
        {
          say: 'baoyu',
          style: 'thought',
          text: {
            en: 'Red plum in the snow, red as rouge!',
            'zh-Hant': '啲紅梅喺雪入面，紅到好似搽咗胭脂噉！',
            'zh-Hans': '红梅如胭脂一般，映着雪色，好不有趣！',
          },
        },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'The cousins are to meet at the Reed Snow Cottage to write poems about the snow. But first, Xiangyun has a plan. She whispers to Baoyu: there is fresh venison in the kitchen. Why not get a piece and roast it themselves, out here in the snow?',
        'zh-Hant': '今日班表姐妹約咗喺蘆雪庵寫詩詠雪。不過未寫詩之前呢，湘雲有個鬼主意。佢靜雞雞同寶玉講：廚房有新鮮鹿肉喎，不如偷偷攞一塊出嚟，喺雪地度自己燒嚟食，又玩又食，正唔正？',
        'zh-Hans': '湘云便悄和宝玉计较道：「有新鲜鹿肉，不如咱们要一块，自己拿了园里弄着，又顽又吃。」宝玉听了，巴不得一声儿，便真和凤姐要了一块，命婆子送入园来。',
      },
      steps: [
        [
          { hush: 'baoyu' },
          { exit: 'baoyu', to: 880 },
          { erase: 'temple' },
          { erase: 'plum' },
        ],
        cottage,
        [
          enter('xiangyun', 388, { from: -60, facing: 1, costume: caped('xiangyun') }),
          enter('baoyu', 458, { from: 880, facing: -1, costume: caped('baoyu') }),
        ],
        { face: 'xiangyun', is: 'happy' },
        {
          say: 'xiangyun',
          text: {
            en: 'I’ve got fresh venison! Let’s roast it ourselves!',
            'zh-Hant': '我攞咗塊新鮮鹿肉嚟，我哋自己燒嚟食！',
            'zh-Hans': '有新鲜鹿肉，不如咱们自己拿了园里弄着，又顽又吃。',
          },
        },
        { hush: 'xiangyun' },
        [
          { face: 'baoyu', is: 'happy' },
          { play: 'baoyu', clip: 'cheer' },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'Yes! In the snow!',
            'zh-Hant': '好嘢！喺雪地度燒，正呀！',
            'zh-Hans': '巴不得一声儿。',
          },
        },
        [
          { hush: 'baoyu' },
          { play: 'baoyu', clip: 'idle' },
          { turn: 'xiangyun', facing: -1 },
          { turn: 'baoyu', facing: -1 },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Soon the meat is sizzling, and the smoke rises through the snow. Daiyu comes and finds them, all sooty and greasy. “Look at this gang of beggars!” she cries. Even calm Baochai has a taste. But Xiangyun has an answer ready.',
        'zh-Hant': '一陣間，塊肉喺爐度滋滋聲，啲煙喺雪入面飄上天。黛玉嚟到，見到佢哋成面煙灰、成手油，即刻笑佢哋：「邊度嚟咗班乞兒呀？」連平時咁斯文嘅寶釵都忍唔住試咗一啖。不過湘雲呢，佢一啲都唔輸蝕。',
        'zh-Hans': '黛玉笑道：「那里找这一群花子去！罢了，罢了，今日芦雪庵遭劫，生生被云丫头作践了。我为芦雪庵一大哭！」湘云冷笑道：「你知道什么！『是真名士自风流』，你们都是假清高，最可厌的。我们这会子腥膻大吃大嚼，回来却是锦心绣口。」宝钗笑道：「你回来若作的不好了，把那肉掏了出来，就把这雪压的芦苇子揌上些，以完此劫。」',
      },
      steps: [
        [
          enter('daiyu', 528, { from: 880, facing: -1, costume: caped('daiyu') }),
          enter('baochai', 252, { from: -60, facing: 1, scale: 0.94, costume: caped('baochai') }),
        ],
        { face: 'daiyu', is: 'happy' },
        {
          say: 'daiyu',
          text: {
            en: 'Where did this gang of beggars come from? Poor Reed Snow Cottage, ruined by Xiangyun! I could cry!',
            'zh-Hant': '邊度嚟咗班乞兒呀？蘆雪庵今日真係俾雲丫頭搞到烏煙瘴氣，我要為蘆雪庵喊一場！',
            'zh-Hans': '那里找这一群花子去！今日芦雪庵遭劫，生生被云丫头作践了。我为芦雪庵一大哭！',
          },
        },
        { hush: 'daiyu' },
        [
          { turn: 'xiangyun', facing: 1 },
          { face: 'xiangyun', is: 'angry' },
        ],
        {
          say: 'xiangyun',
          text: {
            en: 'What do you know! We eat our fill now, and then we write the finest poems of all!',
            'zh-Hant': '你識咩！我哋而家大啖食肉，等陣寫詩一樣咁好，仲好過你哋啲扮清高嘅！',
            'zh-Hans': '你知道什么！我们这会子腥膻大吃大嚼，回来却是锦心绣口。',
          },
        },
        [
          { hush: 'xiangyun' },
          { face: 'xiangyun', is: 'happy' },
          { face: 'baochai', is: 'happy' },
          { play: 'baochai', clip: 'toast' },
        ],
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Then the poem game begins: everyone adds a line about the snow in turn. Wang Xifeng says she cannot write poems at all, but she offers a first line anyway: “All night the north wind blew hard.” Plain words, but everyone says it is a perfect start.',
        'zh-Hant': '跟住就開始玩聯句，即係你一句、我一句，一齊砌首寫雪嘅詩。鳳姐話自己唔識作詩，不過都諗到一句：「一夜北風緊」，即係成晚北風吹得好勁。好簡單嘅一句，不過個個都話好，因為佢留咗好多位俾後面嘅人寫落去。',
        'zh-Hans': '凤姐儿笑道：「我想下雪必刮北风。昨夜听见了一夜的北风，我有了一句，就是『一夜北风紧』，可使得？」众人听了，都相视笑道：「这句虽粗，不见底下的，这正是会作诗的起法，不但好，而且留了多少地步与后人。」',
      },
      steps: [
        [
          { play: 'baochai', clip: 'idle' },
          enter('liwan', 120, { from: -60, facing: 1, scale: 1, costume: caped('liwan') }),
          enter('xifeng', 185, { from: -60, facing: 1, scale: 1, costume: caped('xifeng') }),
        ],
        { face: 'xifeng', is: 'happy' },
        {
          say: 'xifeng',
          text: {
            en: 'I can’t write poems, but here’s a line: “All night the north wind blew hard.” Will that do?',
            'zh-Hant': '我唔識作詩㗎，不過我諗到一句：「一夜北風緊」，得唔得呀？',
            'zh-Hans': '我有了一句，就是「一夜北风紧」，可使得？',
          },
        },
        { hush: 'xifeng' },
        { face: 'liwan', is: 'happy' },
        {
          say: 'liwan',
          text: {
            en: 'Plain words, but a perfect start: it leaves room for everyone else!',
            'zh-Hant': '好！呢句簡簡單單，但係留咗好多位俾大家寫落去！',
            'zh-Hans': '这句虽粗，这正是会作诗的起法，留了多少地步与后人。',
          },
        },
        { hush: 'liwan' },
        {
          verse: {
            en: 'All night the north wind blew hard;\nI open the door, and still the snow drifts down.',
            'zh-Hant': '一夜北風緊\n開門雪尚飄\n入泥憐潔白\n匝地惜瓊瑤',
            'zh-Hans': '一夜北风紧\n开门雪尚飘\n入泥怜洁白\n匝地惜琼瑶',
          },
        },
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'Line after line, faster and faster! Xiangyun and Daiyu snatch every turn from each other, and Baochai jumps in too. Xiangyun is laughing so hard she bends double. “This isn’t writing poems,” she gasps, “it’s fighting for my life!”',
        'zh-Hant': '一句接一句，越嚟越快！湘雲同黛玉爭住講，寶釵都加埋把口，你搶我、我搶你。湘雲笑到彎晒腰：「我呢啲唔係作詩，係搶命呀！」成班人笑到肚都痛。',
        'zh-Hans': '湘云那里肯让人，且别人也不如他敏捷，都看他扬眉挺身的说道。黛玉、宝琴、宝钗三人共战湘云，十分有趣。湘云笑弯了腰，忙念了一句，众人问「到底说的什么？」湘云喊道：「我也不是作诗，竟是抢命呢。」众人笑道：「倒是你说罢。」',
      },
      steps: [
        { face: 'xiangyun', is: 'happy' },
        {
          say: 'xiangyun',
          text: {
            en: 'My turn! My turn!',
            'zh-Hant': '到我！到我！',
            'zh-Hans': '让我说！',
          },
        },
        [
          { hush: 'xiangyun' },
          { turn: 'daiyu', facing: -1 },
          { face: 'daiyu', is: 'happy' },
        ],
        {
          say: 'daiyu',
          text: {
            en: 'No, mine!',
            'zh-Hant': '唔得，到我先！',
            'zh-Hans': '我也有了。',
          },
        },
        [
          { hush: 'daiyu' },
          { play: 'xiangyun', clip: 'bow' },
        ],
        {
          say: 'xiangyun',
          text: {
            en: 'This isn’t writing poems, it’s fighting for my life!',
            'zh-Hant': '我呢啲唔係作詩，係搶命呀！',
            'zh-Hans': '我也不是作诗，竟是抢命呢。',
          },
        },
        [
          { hush: 'xiangyun' },
          { face: 'baoyu', is: 'happy' },
          { face: 'liwan', is: 'happy' },
          { play: 'baoyu', clip: 'cheer' },
          { play: 'liwan', clip: 'cheer' },
          { play: 'xifeng', clip: 'cheer' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'When it is all over, Li Wan, the judge, says Baoyu has come last again! His forfeit: go to the little temple and bring back a branch of that red plum for a vase. Baoyu is delighted. Li Wan wants a maid to go with him, but Daiyu says no.',
        'zh-Hant': '聯完句，社長李紈一評，又係寶玉包尾！罰佢去櫳翠庵攞一枝紅梅返嚟插瓶。寶玉一啲都唔慘，開心到彈起。李紈想叫個丫鬟跟住佢，黛玉即刻話唔好喎。你估點解呢？',
        'zh-Hans': '李纨笑道：「逐句评去都还一气，只是宝玉又落了第了。」宝玉笑道：「我原不会联句，只好担待我罢。」李纨笑道：「我才看见栊翠庵的红梅有趣，我要折一枝来插瓶。如今罚你去取一枝来。」众人都道这罚的又雅又有趣。宝玉也乐为，答应着就要走。李纨命丫鬟：「好生跟着。」黛玉忙拦说：「不必，有了人反不得了。」',
      },
      steps: [
        [
          { play: 'baoyu', clip: 'idle' },
          { play: 'liwan', clip: 'idle' },
          { play: 'xifeng', clip: 'idle' },
          { play: 'xiangyun', clip: 'idle' },
          { face: 'baoyu', is: 'calm' },
        ],
        {
          say: 'liwan',
          text: {
            en: 'Baoyu is last again! Go and fetch us a branch of red plum!',
            'zh-Hant': '寶玉又包尾！罰你去櫳翠庵攞枝紅梅返嚟！',
            'zh-Hans': '只是宝玉又落了第了。罚你去取一枝来。',
          },
        },
        [
          { hush: 'liwan' },
          { face: 'baoyu', is: 'happy' },
          { play: 'baoyu', clip: 'cheer' },
        ],
        {
          say: 'liwan',
          text: {
            en: 'And send a maid with him.',
            'zh-Hant': '搵個丫鬟跟住佢啦。',
            'zh-Hans': '好生跟着。',
          },
        },
        { hush: 'liwan' },
        {
          say: 'daiyu',
          text: {
            en: 'No need. With someone along, he won’t get any!',
            'zh-Hant': '唔使喇，有人跟住，反而攞唔到㗎。',
            'zh-Hans': '不必，有了人反不得了。',
          },
        },
        [
          { hush: 'daiyu' },
          { play: 'baoyu', clip: 'idle' },
          { exit: 'baoyu', to: 880 },
        ],
      ],
    },
    {
      mood: 'calm',
      caption: {
        en: 'Baoyu walks through the snow, all alone, to the little temple. It is very quiet. The cold plum smell comes to meet him before he sees the trees. He asks for a branch, chooses the loveliest one, and carries it back very carefully.',
        'zh-Hant': '寶玉一個人行喺雪地度，周圍靜靜哋，淨係聽到自己啲腳步聲。未見到梅花，已經聞到一陣陣凍冰冰嘅香味。佢求咗一枝紅梅，揀咗最靚嗰枝，小心翼翼噉拎住返去。',
        'zh-Hans': '宝玉笑欣欣擎了一枝红梅进来。众丫鬟忙已接过，插入瓶内。原来这枝梅花只有二尺来高，旁有一横枝纵横而出，约有五六尺长，其间小枝分歧，或如蟠螭，或如僵蚓，或孤削如笔，或密聚如林，花吐胭脂，香欺兰蕙，各各称赏。',
      },
      steps: [
        [
          { exit: 'liwan', to: -80 },
          { exit: 'xifeng', to: -80 },
          { exit: 'baochai', to: -80 },
          { exit: 'xiangyun', to: -80 },
          { exit: 'daiyu', to: 880 },
          { erase: 'cottage' },
          { erase: 'grill' },
          { erase: 'smoke' },
        ],
        [
          { draw: 'temple', kind: 'moongate', x: 660, w: 240, text: { en: 'Green Lattice', 'zh-Hant': '櫳翠庵', 'zh-Hans': '栊翠庵' } },
          { draw: 'plum', kind: 'plum', x: 470, scale: 1.4 },
        ],
        enter('baoyu', 410, { from: -60, facing: 1, costume: caped('baoyu') }),
        [
          { face: 'baoyu', is: 'happy' },
          { play: 'baoyu', clip: 'point' },
        ],
        [
          { play: 'baoyu', clip: 'idle' },
          { dress: 'baoyu', costume: withPlum },
        ],
        {
          say: 'baoyu',
          style: 'thought',
          text: {
            en: 'The loveliest branch of all!',
            'zh-Hant': '呢枝最靚！佢哋一定鍾意！',
            'zh-Hans': '花吐胭脂，香欺兰蕙。',
          },
        },
        [
          { hush: 'baoyu' },
          { turn: 'baoyu', facing: -1 },
        ],
        { exit: 'baoyu', to: -80 },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Back at the cottage, everyone crowds round the plum branch. Its twigs curl like little dragons, and its flowers are red as rouge. “Now,” says Li Wan, “you must write a poem about fetching it.” And this time Baoyu’s poem is very good.',
        'zh-Hant': '返到蘆雪庵，個個都圍住枝紅梅睇。啲枝彎彎曲曲，好似一條條細龍噉，朵花紅到好似胭脂。李紈話：「好喇，你仲要寫首詩，講你點樣去攞梅花！」今次寶玉寫得好好，唔使再包尾喇！',
        'zh-Hans': '宝玉笑道：「你们如今赏罢，也不知费了我多少精神呢。」……李纨笑道：「宝玉便以『访妙玉乞红梅』为题，作一首来。」宝玉忙道：「我自己作罢，不用限韵。」',
      },
      steps: [
        [
          { erase: 'temple' },
          { erase: 'plum' },
        ],
        cottage,
        [
          enter('liwan', 120, { from: -60, facing: 1, scale: 1, costume: caped('liwan') }),
          enter('xifeng', 185, { from: -60, facing: 1, scale: 1, costume: caped('xifeng') }),
          enter('baochai', 252, { from: -60, facing: 1, scale: 0.94, costume: caped('baochai') }),
          enter('xiangyun', 388, { from: -60, facing: 1, costume: caped('xiangyun') }),
          enter('daiyu', 528, { from: 880, facing: -1, costume: caped('daiyu') }),
        ],
        enter('baoyu', 458, { from: 880, facing: -1, costume: withPlum }),
        [
          { face: 'baoyu', is: 'happy' },
          { face: 'xiangyun', is: 'happy' },
          { face: 'daiyu', is: 'happy' },
          { face: 'baochai', is: 'happy' },
          { play: 'xiangyun', clip: 'cheer' },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'Here it is! You’ve no idea how hard I worked for it!',
            'zh-Hant': '攞返嚟喇！你哋都唔知我幾辛苦㗎！',
            'zh-Hans': '你们如今赏罢，也不知费了我多少精神呢。',
          },
        },
        [
          { hush: 'baoyu' },
          { play: 'xiangyun', clip: 'idle' },
          { face: 'liwan', is: 'happy' },
        ],
        {
          say: 'liwan',
          text: {
            en: 'Now write a poem about fetching it!',
            'zh-Hant': '好！你而家寫首詩，講你點樣去攞梅花！',
            'zh-Hans': '便以「访妙玉乞红梅」为题，作一首来。',
          },
        },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Baoyu writes of the snow and the long walk, and of asking for the plum. The cousins put the branch in a vase, and sit together in the warm cottage while the snow keeps falling outside. End of the fiftieth chapter.',
        'zh-Hant': '寶玉寫佢點樣喺雪入面行咗好遠，去求一枝紅梅返嚟。大家將枝梅插入花瓶，一齊坐喺暖笠笠嘅蘆雪庵入面，出面啲雪仲係不停咁落。你話呢個冬天係咪好開心呢？好喇，今晚講到呢度，冚好被，瞓覺喇。',
        'zh-Hans': '宝玉道：「酒未开樽句未裁，寻春问腊到蓬莱。不求大士瓶中露，为乞孀娥槛外梅。入世冷挑红雪去，离尘香割紫云来。槎枒谁惜诗肩瘦，衣上犹沾佛院苔。」——第五十回完',
      },
      steps: [
        [
          { hush: 'liwan' },
          { play: 'baoyu', clip: 'think' },
        ],
        {
          verse: {
            en: 'I didn’t ask for the holy water in the goddess’s vase;\nI came to beg the plum beyond her fence.',
            'zh-Hant': '酒未開樽句未裁\n尋春問臘到蓬萊\n不求大士瓶中露\n為乞孀娥檻外梅',
            'zh-Hans': '酒未开樽句未裁\n寻春问腊到蓬莱\n不求大士瓶中露\n为乞孀娥槛外梅',
          },
        },
        [
          { play: 'baoyu', clip: 'idle' },
          { face: 'liwan', is: 'happy' },
          { face: 'xifeng', is: 'happy' },
          { play: 'liwan', clip: 'cheer' },
          { play: 'xifeng', clip: 'cheer' },
          { play: 'baochai', clip: 'cheer' },
          { play: 'xiangyun', clip: 'cheer' },
          { play: 'daiyu', clip: 'cheer' },
        ],
      ],
    },
  ],
};
