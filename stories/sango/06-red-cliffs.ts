import type { Costume, Story } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 三國演義 · 第四十六至五十回: the fire at Red Cliffs, from the beating Huang Gai took to fool Cao Cao,
// through the chained fleet and the borrowed east wind, to Guan Yu letting Cao Cao go at Huarong.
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

const riding = (id: CastId, extra: Costume = {}): Costume => ({ ...CAST[id].costume, mount: 'horse', ...extra });

// On deck: a hull is 28 high.
const DECK = 28;

const SOLDIER = { en: 'Soldier', 'zh-Hant': '士兵', 'zh-Hans': '士兵' };

export const RED_CLIFFS: Story = {
  title: { en: 'Fire at Red Cliffs', 'zh-Hant': '火燒赤壁', 'zh-Hans': '火烧赤壁' },
  // Tall: masts, an altar on a hill, and people speaking from decks and horseback.
  stage: { width: 800, height: 440, groundY: 390 },
  music: { key: 'E', theme: [[0, 1], [0, 0.5], [2, 0.5], [4, 2], [3, 1], [2, 1], [4, 1], [5, 3], [4, 0.5], [2, 0.5], [1, 1], [0, 4]] },
  beats: [
    {
      mood: 'sad',
      caption: {
        en: 'To beat Cao Cao, Zhou Yu needs someone to trick him. Old general Huang Gai has a plan: Zhou Yu will have him beaten in front of everyone, so that Cao Cao believes he truly wants to change sides.',
        'zh-Hant': '周瑜想打贏曹操，就要搵人去呃佢。東吳有個老將軍叫黃蓋，自己諗咗條「苦肉計」：等周瑜當住大家面前打佢一身，曹操就會信佢真係嬲到要投降。係扮嘅，不過打就係真打，好痛㗎！',
        'zh-Hans': '黄盖夜入周瑜帐中，献苦肉计。次日，瑜于众前大怒，喝令将黄盖打一百脊杖，打得皮开肉绽，鲜血迸流。',
      },
      steps: [
        { draw: 'tent', kind: 'tent', x: 110 },
        [
          enter('zhou', 300, { from: -80, facing: 1 }),
          enter('huanggai', 480, { from: 880, facing: -1 }),
        ],
        [
          { turn: 'zhou', facing: 1 },
          { turn: 'huanggai', facing: -1 },
        ],
        {
          say: 'huanggai',
          text: {
            en: 'Beat me in front of everyone. Then Cao Cao will believe me.',
            'zh-Hant': '你當眾打我一身，曹操先會信我。',
            'zh-Hans': '某受孙氏厚恩，虽肝脑涂地，亦无怨悔。',
          },
        },
        { hush: 'huanggai' },
        { face: 'zhou', is: 'sad' },
        { say: 'zhou', text: { en: 'It will hurt.', 'zh-Hant': '會好痛㗎。', 'zh-Hans': '君若肯行此苦肉计，则江东之万幸也。' } },
        { hush: 'zhou' },
        { face: 'zhou', is: 'angry' },
        { say: 'zhou', style: 'shout', text: { en: 'A hundred strokes!', 'zh-Hant': '打佢一百棍！', 'zh-Hans': '打一百脊杖！' } },
        [
          { play: 'huanggai', clip: 'kneel' },
          { face: 'huanggai', is: 'sad' },
        ],
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'Huang Gai sends a secret letter across the river: he will come over to Cao Cao with boats of grain. Cao Cao has heard about the beating, and believes him.',
        'zh-Hant': '黃蓋叫好朋友偷偷送封信過江畀曹操，話自己畀周瑜打到半死，好嬲，想帶埋啲運糧船過去投降。曹操聽講黃蓋真係畀人打到皮開肉綻，就信咗。',
        'zh-Hans': '阚泽密献诈降书。操将书翻覆看了十余次，又闻黄盖受刑之事，乃大喜曰：「黄盖真降矣！」',
      },
      steps: [
        [
          { hush: 'zhou' },
          { exit: 'zhou', to: -80 },
          { erase: 'tent' },
        ],
        [
          { play: 'huanggai', clip: 'idle' },
          { face: 'huanggai', is: 'calm' },
          { move: 'huanggai', to: 200 },
        ],
        { turn: 'huanggai', facing: 1 },
        [
          { draw: 'camp', kind: 'tent', x: 730 },
          enter('cao', 640, { from: 880, facing: -1 }),
        ],
        { turn: 'cao', facing: -1 },
        { draw: 'letter', kind: 'letter', x: 235, z: 52 },
        { throw: 'letter', to: 600, z: 44, h: 70, duration: 1000 },
        [
          { erase: 'letter' },
          { play: 'cao', clip: 'ponder' },
        ],
        { face: 'cao', is: 'happy' },
        {
          say: 'cao',
          text: {
            en: 'Beaten by Zhou Yu, and coming over to me with grain? Good!',
            'zh-Hant': '黃蓋畀周瑜打到傷晒，想過嚟投降我？好！',
            'zh-Hans': '黄盖受刑，必是真降！',
          },
        },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Cao Cao’s northern soldiers are not used to boats, and many are seasick. A wise man, Pang Tong, has advice: chain the ships together, and they will be as steady as dry land. Cao Cao is delighted. But Pang Tong is secretly helping the other side.',
        'zh-Hant': '曹操啲兵係北方人，唔慣坐船，個個暈浪，嘔到七彩。有個好叻嘅先生叫龐統，教曹操：「用鐵鏈將啲船鎖埋一齊，就好似企喺平地咁穩陣喇！」曹操好開心，即刻照做。佢唔知，龐統其實係幫緊東吳㗎！',
        'zh-Hans': '庞统献连环计曰：「若以大船小船各皆配搭，或三十为一排，或五十为一排，首尾用铁环连锁，上铺阔板，休言人可渡，马亦可走矣。」操大喜。',
      },
      steps: [
        [
          { hush: 'cao' },
          { exit: 'huanggai', to: -80 },
          { exit: 'cao', to: 880 },
        ],
        { erase: 'camp' },
        { draw: 'river', kind: 'river', x: 560, w: 520, flow: 0.3 },
        [
          { draw: 'ship1', kind: 'ship', x: 500, w: 160 },
          { draw: 'ship2', kind: 'ship', x: 700, w: 160 },
        ],
        [
          enter('cao', 460, { z: DECK, facing: -1 }),
          { enter: 'sick', name: SOLDIER, x: 665, z: DECK, face: 'sad', facing: -1, costume: { hat: 'helmet', gear: 'spear' } },
        ],
        { play: 'sick', clip: 'sit' },
        {
          say: 'cao',
          text: {
            en: 'My northern men are all seasick!',
            'zh-Hant': '我啲北方兵唔慣坐船，個個暈浪！',
            'zh-Hans': '北方之兵，不习水战，多生疾病。',
          },
        },
        { hush: 'cao' },
        enter('pangtong', 180, { from: -80, facing: 1 }),
        { turn: 'pangtong', facing: 1 },
        {
          say: 'pangtong',
          text: {
            en: 'Chain the ships together. Then they will be as steady as land.',
            'zh-Hant': '用鐵鏈將啲船鎖埋一齊，就好似企喺平地咁穩陣。',
            'zh-Hans': '首尾用铁环连锁，休言人可渡，马亦可走矣。',
          },
        },
        { draw: 'chain', kind: 'chain', x: 600, z: 18, w: 50 },
        [
          { face: 'cao', is: 'happy' },
          { play: 'sick', clip: 'idle' },
          { face: 'sick', is: 'happy' },
        ],
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'All is ready for a fire attack, but the wind blows from the northwest, toward Wu: fire would only blow back at them. Zhou Yu falls ill with worry. Zhuge Liang comes to see him, and writes the cure in sixteen words.',
        'zh-Hant': '放火燒船嘅計準備好晒，點知吹嘅係西北風，即係吹向東吳呢邊！放火就會燒返自己。周瑜一諗到，急到暈低，仲病咗。諸葛亮嚟探佢，寫咗十六個字，就係佢嘅藥方。',
        'zh-Hans': '瑜立于山顶，忽见旗角拂面，猛然想起一事，大叫一声，往后便倒。孔明密书十六字曰：「欲破曹公，宜用火攻；万事俱备，只欠东风。」',
      },
      steps: [
        [
          { hush: 'pangtong' },
          { exit: 'pangtong', to: -80 },
          { exit: 'cao', to: 880 },
          { exit: 'sick', to: 880 },
        ],
        [
          { erase: 'chain' },
          { erase: 'ship1' },
          { erase: 'ship2' },
          { erase: 'river' },
        ],
        enter('zhou', 510, { from: -80, facing: 1, costume: { ...CAST.zhou.costume, gear: 'flag' } }),
        { turn: 'zhou', facing: 1 },
        { draw: 'wind', kind: 'wind', x: 600, z: 140, w: -260, flow: 0.5 },
        { face: 'zhou', is: 'surprised' },
        {
          say: 'zhou',
          style: 'shout',
          text: {
            en: 'A northwest wind! Fire would blow back at us!',
            'zh-Hant': '吹西北風！放火就燒返自己！',
            'zh-Hans': '风从西北来，火攻不成矣！',
          },
        },
        { hush: 'zhou' },
        [
          { play: 'zhou', clip: 'fall' },
          { face: 'zhou', is: 'sleepy' },
        ],
        enter('zhuge', 180, { from: -80, facing: 1 }),
        { turn: 'zhuge', facing: 1 },
        {
          draw: 'cure',
          kind: 'sign',
          x: 330,
          w: 230,
          text: { en: 'All ready but the east wind', 'zh-Hant': '萬事俱備 只欠東風', 'zh-Hans': '万事俱备 只欠东风' },
        },
        {
          say: 'zhuge',
          text: {
            en: 'To beat Cao Cao, use fire. All is ready, except an east wind.',
            'zh-Hant': '要贏曹操，就要用火。萬事俱備，只欠東風。',
            'zh-Hans': '欲破曹公，宜用火攻；万事俱备，只欠东风。',
          },
        },
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'Zhuge Liang says he can borrow the wind. He has an altar built on a hill, the Seven Stars Altar, and there, with his hair let down, he prays for three days and nights of wind from the southeast.',
        'zh-Hant': '諸葛亮話：「我識借風！」佢叫人喺山上起咗個七星壇，自己散開頭髮，喺壇上面拜，求三日三夜嘅東南風。其實呀，諸葛亮識睇天，佢早就知道呢幾日會轉東南風㗎啦！',
        'zh-Hans': '孔明于南屏山建七星坛，沐浴斋戒，身披道衣，跣足散发，来到坛前。孔明曰：「亮借三日三夜东南大风，助都督用兵。」',
      },
      steps: [
        [
          { hush: 'zhuge' },
          { erase: 'cure' },
          { erase: 'wind' },
          { exit: 'zhuge', to: -80 },
          { exit: 'zhou', to: -80 },
        ],
        [
          { draw: 'moon', kind: 'moon', x: 690, z: 190 },
          { draw: 's1', kind: 'star', x: 580, z: 215 },
          { draw: 's2', kind: 'star', x: 770, z: 225 },
          { draw: 's3', kind: 'star', x: 140, z: 210 },
        ],
        { draw: 'hill', kind: 'platform', x: 400, w: 220, h: 40 },
        { draw: 'altar', kind: 'altar', x: 460, z: 40 },
        enter('zhuge', 370, { z: 40, facing: 1, costume: { ...CAST.zhuge.costume, hat: 'none', gear: 'sword' } }),
        { turn: 'zhuge', facing: 1 },
        { play: 'zhuge', clip: 'bow' },
        {
          say: 'zhuge',
          style: 'thought',
          text: {
            en: 'Southeast wind, come for three days and nights.',
            'zh-Hant': '東南風，吹三日三夜啦。',
            'zh-Hans': '借三日三夜东南大风。',
          },
        },
      ],
    },
    {
      mood: 'march',
      caption: {
        en: 'That night the wind swings round to the southeast. Huang Gai’s twenty boats, loaded with dry reeds and oil, sail north under the flag of surrender. Cao Cao thinks his grain boats have come.',
        'zh-Hant': '到咗半夜，真係吹起東南風！黃蓋帶住二十隻船，船上面裝滿乾草同埋油，扮成投降嘅運糧船，順風向住曹營駛過去。曹操仲以為佢真係嚟投降，好開心！',
        'zh-Hans': '是夜东南风大起。黄盖用火船二十只，满载芦苇干柴，灌以鱼油，插青龙牙旗，顺风望曹军进发。操曰：「公覆来降，此天助我也！」',
      },
      steps: [
        [
          { hush: 'zhuge' },
          { exit: 'zhuge', to: -80 },
        ],
        [
          { erase: 'altar' },
          { erase: 'hill' },
          { erase: 's3' },
        ],
        { draw: 'wind', kind: 'wind', x: 420, z: 165, w: 300, flow: 0.5 },
        { draw: 'river', kind: 'river', x: 400, w: 800, flow: 0.3 },
        [
          { draw: 'ship1', kind: 'ship', x: 630, w: 140 },
          { draw: 'ship2', kind: 'ship', x: 790, w: 140 },
          { draw: 'chain', kind: 'chain', x: 715, z: 18, w: 30 },
        ],
        { draw: 'boat', kind: 'boat', x: 250, w: 260 },
        [
          enter('huanggai', 230, { z: DECK, facing: 1, costume: { ...CAST.huanggai.costume, gear: 'flag' } }),
          enter('cao', 595, { z: DECK, facing: -1 }),
        ],
        [
          { turn: 'huanggai', facing: 1 },
          { turn: 'cao', facing: -1 },
          { face: 'cao', is: 'happy' },
        ],
        {
          say: 'cao',
          text: {
            en: 'Huang Gai’s grain boats are here!',
            'zh-Hant': '黃蓋啲糧船嚟投降喇！',
            'zh-Hans': '公覆来降，此天助我也！',
          },
        },
      ],
    },
    {
      mood: 'battle',
      caption: {
        en: 'Close to the fleet, Huang Gai gives the word, and every boat bursts into flame. The wind drives them into Cao Cao’s ships, and the ships are chained together: not one can get away. The whole river burns red, and the cliffs on the bank glow red too.',
        'zh-Hant': '就嚟到曹營，黃蓋一聲令下：「放火！」二十隻船一齊著火，順住東南風衝埋曹操啲戰船度。曹操啲船用鐵鏈鎖埋晒一齊，想走都走唔甩，一隻燒一隻，成條長江都燒到紅晒，連岸邊啲山崖都照到紅噹噹，所以叫「赤壁」。',
        'zh-Hans': '盖用刀一招，前船一齐发火。火趁风威，风助火势，船如箭发，烟焰涨天。曹军船皆被锁，不能逃避。但见三江面上，火逐风飞，一派通红，漫天彻地。',
      },
      steps: [
        { hush: 'cao' },
        { say: 'huanggai', style: 'shout', text: { en: 'Light the fires!', 'zh-Hant': '放火！', 'zh-Hans': '放火！' } },
        { hush: 'huanggai' },
        { draw: 'fire0', kind: 'fire', x: 330, z: DECK, w: 90, flow: 1 },
        [
          { draw: 'fire1', kind: 'fire', x: 675, z: DECK, w: 70, flow: 1 },
          { face: 'cao', is: 'surprised' },
        ],
        [
          { draw: 'fire2', kind: 'fire', x: 790, z: DECK, w: 110, flow: 1 },
          { draw: 'smoke1', kind: 'smoke', x: 660, z: 150, flow: 0.6 },
          { draw: 'smoke2', kind: 'smoke', x: 780, z: 150, flow: 0.5 },
        ],
        {
          say: 'cao',
          text: {
            en: 'The ships are chained! We can’t get free!',
            'zh-Hant': '啲船鎖住咗，散唔開呀！',
            'zh-Hans': '船皆连锁，不能逃避！',
          },
        },
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'Cao Cao’s great fleet is lost. He flees on horseback with a handful of men. On a narrow mountain road, he laughs: Zhou Yu and Zhuge Liang are not so clever after all!',
        'zh-Hant': '曹操八十幾萬大軍，燒到冇剩幾多。佢帶住幾個人騎馬逃走，走到一條窄窄嘅山路，佢竟然仲哈哈大笑：「周瑜同諸葛亮都唔係咁醒啫！」',
        'zh-Hans': '曹操引败军奔华容道。操于马上扬鞭大笑曰：「人皆言周瑜、诸葛亮足智多谋，以吾观之，到底是无能之辈。若使此处伏一旅之师，吾等皆束手受缚矣。」',
      },
      steps: [
        [
          { hush: 'cao' },
          { exit: 'cao', to: 880 },
          { exit: 'huanggai', to: -80 },
        ],
        [
          { erase: 'fire0' },
          { erase: 'boat' },
          { erase: 'wind' },
          { erase: 'river' },
          { erase: 'fire1' },
          { erase: 'fire2' },
          { erase: 'chain' },
          { erase: 'ship1' },
          { erase: 'ship2' },
          { erase: 'smoke1' },
          { erase: 'smoke2' },
          { erase: 'moon' },
          { erase: 's1' },
          { erase: 's2' },
        ],
        [
          { draw: 'peak1', kind: 'mountain', x: 120, w: 260 },
          { draw: 'peak2', kind: 'mountain', x: 330, w: 200 },
        ],
        enter('cao', 520, { from: 880, facing: -1, costume: riding('cao') }),
        { turn: 'cao', facing: -1 },
        [
          { face: 'cao', is: 'happy' },
          { play: 'cao', clip: 'cheer' },
        ],
        {
          say: 'cao',
          style: 'shout',
          text: {
            en: 'If they had soldiers waiting here, I’d be finished! Ha ha!',
            'zh-Hant': '如果佢哋喺度埋伏，我就死梗！哈哈！',
            'zh-Hans': '若使此处伏一旅之师，吾等皆束手受缚矣！',
          },
        },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'At Huarong Pass, Guan Yu is waiting. Long ago, Cao Cao treated him kindly, and Guan Yu never forgets a kindness. He turns his horse aside and lets Cao Cao go. Wu and Liu Bei have won, and the land begins to split in three. End of the fiftieth chapter.',
        'zh-Hant': '點知講完，關羽就喺華容道等緊佢！曹操求佢：「雲長，你記唔記得我以前對你幾好？」關羽係個好重情義嘅人，以前受過曹操嘅恩，佢心軟咗，掉轉馬頭，放咗曹操走。赤壁呢一仗，孫權同劉備打贏咗，天下就開始分成三份喇。今日個故事講到呢度，下次再講啦。',
        'zh-Hans': '一声炮响，关云长提青龙刀，跨赤兔马，截住去路。操曰：「将军宜以昔日之情为重。」云长是个义重如山之人，想起当日曹操许多恩义，于是把马头勒回，放曹操过去。——第五十回完',
      },
      steps: [
        { hush: 'cao' },
        [
          { face: 'cao', is: 'surprised' },
          { play: 'cao', clip: 'idle' },
          enter('guan', 260, { from: -100, facing: 1, costume: riding('guan') }),
        ],
        { turn: 'guan', facing: 1 },
        {
          say: 'guan',
          style: 'shout',
          text: {
            en: 'Cao Cao! I have been waiting for you.',
            'zh-Hant': '曹操！關某喺度等你好耐喇！',
            'zh-Hans': '关某奉军师将令，等候丞相多时。',
          },
        },
        { hush: 'guan' },
        { face: 'cao', is: 'sad' },
        {
          say: 'cao',
          text: {
            en: 'Yunchang, remember how I treated you once?',
            'zh-Hant': '雲長，你記唔記得我以前點對你？',
            'zh-Hans': '将军宜以昔日之情为重。',
          },
        },
        { hush: 'cao' },
        [
          { face: 'guan', is: 'sad' },
          { turn: 'guan', facing: -1 },
        ],
        { move: 'guan', to: 130 },
        [
          { move: 'cao', to: 330 },
          { face: 'cao', is: 'happy' },
        ],
      ],
    },
  ],
};
