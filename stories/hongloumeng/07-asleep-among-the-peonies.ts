import type { Action, Costume, Story } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 紅樓夢 · 第六十二回「憨湘雲醉眠芍藥裀」: a birthday party, a finger game, a duck's head, and
// Xiangyun asleep on a stone bench under the peonies, in nine pages. 繁中 is told in Cantonese for
// children; 简中 follows the novel closely; English is a plain retelling.

// The cousins are the age they were in Books 2 to 6.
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

const withChopsticks: Costume = { ...CAST.xiangyun.costume, gear: 'chopsticks' };
const asleep: Costume = { ...CAST.xiangyun.costume, gear: 'none' };

// A little maid of the garden, who comes running with the news.
const MAID = { en: 'A little maid', 'zh-Hant': '小丫頭', 'zh-Hans': '小丫头' };
const maid: Costume = { hat: 'bun', robe: 'skirt' };

// 紅香圃: the party hall by the peonies, with the table spread for the birthday.
const party: Action[] = [
  { draw: 'table', kind: 'table', x: 330, w: 170 },
  { draw: 'peony1', kind: 'peony', x: 650 },
  { draw: 'peony2', kind: 'peony', x: 730 },
];

const guests: Action[] = [
  enter('baochai', 150, { from: -60, facing: 1, scale: 0.94 }),
  enter('daiyu', 215, { from: -60, facing: 1 }),
  enter('baoyu', 455, { from: 880, facing: -1 }),
  enter('xiangyun', 525, { from: 880, facing: -1 }),
];

export const ASLEEP_AMONG_THE_PEONIES: Story = {
  title: { en: 'Asleep among the Peonies', 'zh-Hant': '湘雲醉眠', 'zh-Hans': '湘云醉眠' },
  stage: { width: 800, height: 440, groundY: 390 },
  // In B flat, a swaying three-step tune that leans and rights itself: a happy, tipsy afternoon.
  music: { key: 'Bb', theme: [[4, 2], [2, 1], [4, 1], [7, 2], [4, 1], [2, 1], [0, 2], [2, 1], [4, 1], [2, 2], [0, 2]] },
  beats: [
    {
      mood: 'warm',
      caption: {
        en: 'It is Baoyu’s birthday, and three of the girls have their birthday on the very same day! The peonies are in full flower, so the cousins lay a feast in the little hall beside them. Everyone raises a cup: happy birthday!',
        'zh-Hant': '今日係寶玉生日，仲好啱，有三個姊妹都係同一日生日添！芍藥花開到成片紅噹噹，大家就喺花旁邊間細廳度擺酒，同佢哋做生日。個個舉起杯：生日快樂！你生日嗰日，又有冇人同你一齊慶祝呢？',
        'zh-Hans': '这日宝玉生日，可巧宝琴、平儿、岫烟也是今日。正值芍药盛开，众人便在红香圃三间小敞厅内摆下酒席，替他们上寿，大家取乐，不可拘泥。',
      },
      steps: [
        party,
        guests,
        [
          { face: 'xiangyun', is: 'happy' },
          { play: 'xiangyun', clip: 'toast' },
        ],
        {
          say: 'xiangyun',
          text: {
            en: 'Happy birthday, Baoyu! Drink up!',
            'zh-Hant': '寶哥哥，生日快樂！飲杯！',
            'zh-Hans': '大家取乐，不可拘泥。',
          },
        },
        [
          { hush: 'xiangyun' },
          { face: 'baoyu', is: 'happy' },
          { face: 'daiyu', is: 'happy' },
          { face: 'baochai', is: 'happy' },
          { play: 'baoyu', clip: 'bow' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Then the games begin. Xiangyun cannot wait: she and Baoyu play the finger game, both shouting numbers at the top of their voices. “Three!” “Five!” Xiangyun is the loudest in the whole room, and she keeps losing, so she keeps having to drink.',
        'zh-Hant': '跟住就玩遊戲。湘雲等唔切，同寶玉猜拳，兩個大大聲嗌數字：「三！」「五！」成間屋最嘈就係佢。不過佢成日輸，輸咗就要罰飲，一杯又一杯。',
        'zh-Hans': '湘云等不得，早和宝玉「三」「五」乱叫，划起拳来。那边尤氏和鸳鸯隔着席也「七」「八」乱叫划起来。平儿、袭人也作了一对划拳，叮叮当当只听得腕上镯子响。',
      },
      steps: [
        [
          { play: 'xiangyun', clip: 'idle' },
          { play: 'baoyu', clip: 'idle' },
          { turn: 'xiangyun', facing: -1 },
        ],
        [
          { play: 'xiangyun', clip: 'point' },
          { face: 'xiangyun', is: 'happy' },
        ],
        {
          say: 'xiangyun',
          text: {
            en: 'Three!',
            'zh-Hant': '三！',
            'zh-Hans': '三！',
          },
        },
        [
          { hush: 'xiangyun' },
          { play: 'baoyu', clip: 'point' },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'Five!',
            'zh-Hant': '五！',
            'zh-Hans': '五！',
          },
        },
        [
          { hush: 'baoyu' },
          { play: 'baoyu', clip: 'cheer' },
          { play: 'xiangyun', clip: 'idle' },
          { face: 'xiangyun', is: 'surprised' },
        ],
        {
          say: 'xiangyun',
          text: {
            en: 'I lost again! Fine, I’ll drink!',
            'zh-Hant': '又輸！得啦得啦，飲就飲！',
            'zh-Hans': '又输了！我吃就是了。',
          },
        },
        [
          { hush: 'xiangyun' },
          { play: 'baoyu', clip: 'idle' },
          { face: 'xiangyun', is: 'happy' },
          { play: 'xiangyun', clip: 'toast' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'When it is Xiangyun’s turn to make a rhyme, she picks up a duck’s head from her bowl with her chopsticks. “This duck’s head is not a maid’s head: where would it get the scented oil for its hair?” In Mandarin, “duck’s head” and “maid’s head” sound the same, and everyone laughs till they cry.',
        'zh-Hant': '輪到湘雲講酒令，佢用筷子夾起一隻鴨頭，話：「呢個鴨頭唔係嗰個丫頭，頭上邊度有桂花油搽呀？」你知唔知笑咩呀？喺普通話度，「鴨頭」同「丫頭」讀音一模一樣㗎！成班人笑到碌地，連啲丫鬟都笑埋。',
        'zh-Hans': '湘云便用箸子举着说道：「这鸭头不是那丫头，头上那讨桂花油。」众人越发笑起来，引的晴雯、小螺、莺儿等一干人都走过来说：「云姑娘会开心儿，拿着我们取笑儿，快罚一杯才罢。」',
      },
      steps: [
        [
          { play: 'xiangyun', clip: 'idle' },
          { dress: 'xiangyun', costume: withChopsticks },
        ],
        {
          say: 'xiangyun',
          text: {
            en: 'This duck’s head is no maid’s head: where would it get scented hair oil?',
            'zh-Hant': '呢個鴨頭唔係嗰個丫頭，頭上邊度有桂花油呀？',
            'zh-Hans': '这鸭头不是那丫头，头上那讨桂花油。',
          },
        },
        [
          { hush: 'xiangyun' },
          { face: 'baoyu', is: 'happy' },
          { face: 'daiyu', is: 'happy' },
          { face: 'baochai', is: 'happy' },
          { play: 'baoyu', clip: 'cheer' },
          { play: 'daiyu', clip: 'cheer' },
          { play: 'baochai', clip: 'cheer' },
        ],
        { wait: 0.8 },
        [
          { play: 'baoyu', clip: 'idle' },
          { play: 'daiyu', clip: 'idle' },
          { play: 'baochai', clip: 'idle' },
          { dress: 'xiangyun', costume: CAST.xiangyun.costume },
        ],
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'The party goes on and on. But after a while, someone looks round: where is Xiangyun? At first they think she has just stepped outside. But she does not come back, and when they send people to look for her, she is nowhere to be found!',
        'zh-Hant': '大家飲飲食食，玩咗成個下晝。突然有人四圍望：咦，湘雲呢？一開頭以為佢出咗去一陣啫，點知等極都唔見佢返嚟，叫人周圍搵，都搵唔到！佢去咗邊呢？',
        'zh-Hans': '大家又该对点的对点，划拳的划拳。谁知一回头，竟不见了湘云，只当他外头自便就来，谁知越等越没了影响，使人各处去找，那里找得着。',
      },
      steps: [
        { exit: 'xiangyun', to: 880 },
        { wait: 0.6 },
        [
          { face: 'baoyu', is: 'surprised' },
          { draw: 'where', kind: 'question', x: 520, z: 60 },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'Where has Xiangyun gone?',
            'zh-Hant': '咦？雲妹妹去咗邊呀？',
            'zh-Hans': '云妹妹那里去了？',
          },
        },
        [
          { hush: 'baoyu' },
          { turn: 'baoyu', facing: 1 },
          { face: 'daiyu', is: 'calm' },
          { face: 'baochai', is: 'calm' },
        ],
        {
          say: 'daiyu',
          text: {
            en: 'We’ve looked everywhere!',
            'zh-Hant': '周圍都搵過喇，都唔見佢！',
            'zh-Hans': '各处去找，那里找得着。',
          },
        },
        { hush: 'daiyu' },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Just then, a little maid comes running in, giggling. “Come quick and look at Miss Xiangyun! She drank too much and wanted somewhere cool, and now she’s fast asleep on a stone bench behind the rocks!”',
        'zh-Hant': '就喺呢個時候，有個小丫頭笑住跑入嚟：「快啲去睇吓雲姑娘呀！佢飲醉咗，想搵個涼爽啲嘅地方，而家喺假山後面張石凳度瞓著咗呀！」大家一聽，即刻起身去睇。',
        'zh-Hans': '正说着，只见一个小丫头笑嘻嘻的走来：「姑娘们快瞧云姑娘去，吃醉了图凉快，在山子后头一块青板石凳上睡着了。」众人听说，都笑道：「快别吵嚷。」说着，都走来看时。',
      },
      steps: [
        [
          { erase: 'where' },
          { enter: 'maid', name: MAID, x: 600, from: 880, scale: 0.8, facing: -1, face: 'happy', costume: maid },
        ],
        [
          { turn: 'baoyu', facing: 1 },
          { turn: 'daiyu', facing: 1 },
        ],
        {
          say: 'maid',
          text: {
            en: 'Come and look! Miss Xiangyun is asleep on a stone bench behind the rocks!',
            'zh-Hant': '快啲嚟睇！雲姑娘喺假山後面張石凳度瞓著咗呀！',
            'zh-Hans': '快瞧云姑娘去，在山子后头一块青板石凳上睡着了。',
          },
        },
        [
          { hush: 'maid' },
          { face: 'baoyu', is: 'happy' },
          { face: 'daiyu', is: 'happy' },
          { face: 'baochai', is: 'happy' },
        ],
        [
          { exit: 'maid', to: 880 },
          { exit: 'baoyu', to: 880 },
          { exit: 'daiyu', to: 880 },
          { exit: 'baochai', to: 880 },
        ],
      ],
    },
    {
      mood: 'calm',
      caption: {
        en: 'And there she is, sound asleep on a stone bench in a quiet corner. Peony petals have blown all over her, on her face, her hair and her clothes. Her fan has fallen to the ground, half buried in petals. Bees and butterflies buzz round her, and for a pillow she has a hanky full of peony petals.',
        'zh-Hant': '果然，湘雲喺個靜靜嘅角落，瞓咗喺張石凳度，瞓到好熟。啲芍藥花瓣飛到佢成身都係，面度、頭髮度、衫度都係。把扇跌咗落地，俾啲花瓣埋咗一半。仲有一大班蜜蜂同蝴蝶喺佢身邊飛嚟飛去，佢個枕頭呢，係用手巾包住一包芍藥花瓣！你話係咪好得意呢？',
        'zh-Hans': '果见湘云卧于山石僻处一个石凳子上，业经香梦沉酣，四面芍药花飞了一身，满头脸衣襟上皆是红香散乱，手中的扇子在地下，也半被落花埋了，一群蜂蝶闹穰穰的围着他，又用鲛帕包了一包芍药花瓣枕着。',
      },
      steps: [
        [
          { erase: 'table' },
          { erase: 'peony1' },
          { erase: 'peony2' },
        ],
        [
          { draw: 'rock1', kind: 'rock', x: 70, scale: 2.4 },
          { draw: 'rock2', kind: 'rock', x: 150, scale: 1.4 },
          { draw: 'peony1', kind: 'peony', x: 40 },
          { draw: 'bench', kind: 'bench', x: 260, w: 130 },
        ],
        [enter('xiangyun', 304, { facing: 1, costume: asleep }), { face: 'xiangyun', is: 'sleepy' }],
        { play: 'xiangyun', clip: 'nap' },
        [
          { draw: 'petals', kind: 'petals', x: 262, w: 150, flow: 0.05 },
          { draw: 'fan', kind: 'fan', x: 334 },
          { draw: 'bees', kind: 'bees', x: 190, z: 62, flow: 0.2 },
          { draw: 'bfly', kind: 'butterfly', x: 250, z: 120, flow: 0.5 },
        ],
        [
          enter('baoyu', 410, { from: 880, facing: -1 }),
          enter('daiyu', 464, { from: 880, facing: -1 }),
          enter('baochai', 516, { from: 880, facing: -1, scale: 0.94 }),
        ],
        { face: 'daiyu', is: 'happy' },
        {
          say: 'daiyu',
          text: {
            en: 'Look! She’s covered in petals!',
            'zh-Hant': '你哋睇！佢成身都係花瓣！',
            'zh-Hans': '满头脸衣襟上皆是红香散乱。',
          },
        },
        { hush: 'daiyu' },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Even asleep, Xiangyun is still playing the drinking game! She mumbles a rhyme in her sleep: “The spring is sweet and the wine is cool; a jade bowl holds its amber light; drink till the moon is on the plum branches, and then help me home, drunk…” Everyone has to cover their mouths to keep from laughing out loud.',
        'zh-Hant': '最好笑係，湘雲瞓著咗都仲玩緊酒令！佢喺度唧唧咕咕，講夢話噉念：「泉水香，酒又清涼，用玉碗盛住，好似琥珀噉發光；一直飲到月亮爬上梅花枝頭，飲醉咗就扶我返屋企……」大家要掩住個口，先唔會笑出聲。',
        'zh-Hans': '众人看了，又是爱，又是笑，忙上来推唤挽扶。湘云口内犹作睡语说酒令，唧唧嘟嘟说：「泉香而酒冽，玉碗盛来琥珀光，直饮到梅梢月上，醉扶归，却为宜会亲友。」',
      },
      steps: [
        {
          say: 'xiangyun',
          style: 'thought',
          text: {
            en: 'Mm… help me home…',
            'zh-Hant': '唔……扶我返去……',
            'zh-Hans': '醉扶归……',
          },
        },
        { hush: 'xiangyun' },
        {
          verse: {
            en: 'Sweet spring, cool wine, a jade bowl of amber light;\ndrink till the moon is on the plum, then help me home.',
            'zh-Hant': '泉香而酒冽\n玉碗盛來琥珀光\n直飲到梅梢月上\n醉扶歸',
            'zh-Hans': '泉香而酒冽\n玉碗盛来琥珀光\n直饮到梅梢月上\n醉扶归',
          },
        },
        [
          { face: 'baoyu', is: 'happy' },
          { face: 'baochai', is: 'happy' },
          { play: 'baoyu', clip: 'cheer' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'They give her a gentle shake. “Wake up! Come and eat! You’ll catch cold sleeping on this damp bench!” Xiangyun slowly opens her eyes, sees everyone round her, then looks down at herself, and only then does she realise she has been drunk. How embarrassing!',
        'zh-Hant': '大家輕輕推醒佢：「快啲醒啦，去食飯喇！喺張濕凳度瞓，因住冷親呀！」湘雲慢慢擘大眼，見到成班人圍住佢，再望吓自己成身花瓣，先知道自己飲醉咗。好尷尬呀！',
        'zh-Hans': '众人笑推他，说道：「快醒醒儿吃饭去，这潮凳上还睡出病来呢。」湘云慢启秋波，见了众人，低头看了一看自己，方知是醉了。原是来纳凉避静的，不觉的因多罚了两杯酒，娇娜不胜，便睡着了，心中反觉自悔。',
      },
      steps: [
        { play: 'baoyu', clip: 'idle' },
        {
          say: 'baoyu',
          text: {
            en: 'Wake up, and come and eat! You’ll catch cold on this damp bench!',
            'zh-Hant': '快啲醒啦，去食飯喇！瞓喺度因住冷親呀！',
            'zh-Hans': '快醒醒儿吃饭去，这潮凳上还睡出病来呢。',
          },
        },
        [
          { hush: 'baoyu' },
          { face: 'xiangyun', is: 'surprised' },
          { play: 'xiangyun', clip: 'sit' },
        ],
        [
          { face: 'xiangyun', is: 'sad' },
          { play: 'xiangyun', clip: 'idle' },
        ],
        {
          say: 'xiangyun',
          text: {
            en: 'I only came to cool off… one cup too many!',
            'zh-Hant': '我想涼吓啫……飲多咗兩杯！',
            'zh-Hans': '原是来纳凉避静的。',
          },
        },
        { hush: 'xiangyun' },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'The maids bring water to wash her face and a mirror to do her hair, right there on the stone bench, and two cups of strong tea. Then back they all go to the party, laughing all the way. Nobody will ever forget the day Xiangyun fell asleep among the peonies. From the sixty-second chapter.',
        'zh-Hant': '啲丫鬟即刻攞水嚟俾佢洗面，又攞鏡嚟俾佢梳頭，就喺張石凳度梳洗返好，仲飲咗兩杯濃茶醒酒。跟住大家又笑住返去飲。湘雲喺芍藥花下面瞓著咗，大家記到一世。七本書講完喇！好喇，你都好眼瞓喇，冚好被，早唞！',
        'zh-Hans': '早有小丫头端了一盆洗脸水，两个捧着镜奁脂粉，就在石凳上重新梳洗，又吃了两盏酽茶。——节选自第六十二回',
      },
      steps: [
        [
          { erase: 'bees' },
          { erase: 'bfly' },
          { erase: 'fan' },
        ],
        [
          { face: 'xiangyun', is: 'happy' },
          { dress: 'xiangyun', costume: CAST.xiangyun.costume },
        ],
        {
          say: 'xiangyun',
          text: {
            en: 'All right, I’m awake! Back to the party!',
            'zh-Hant': '好啦好啦，醒晒喇！返去飲過！',
            'zh-Hans': '又吃了两盏酽茶。',
          },
        },
        [
          { hush: 'xiangyun' },
          { face: 'daiyu', is: 'happy' },
          { play: 'xiangyun', clip: 'toast' },
          { play: 'baoyu', clip: 'cheer' },
          { play: 'daiyu', clip: 'cheer' },
          { play: 'baochai', clip: 'cheer' },
        ],
      ],
    },
  ],
};
