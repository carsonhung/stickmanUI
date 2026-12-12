import type { Costume, Story } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 三國演義 · 第四十一、四十二回「趙子龍單騎救主」「張翼德大鬧長坂橋」, the rout at Changban, in nine
// pages. 繁中 is told in Cantonese for children; 简中 follows the novel closely; English is a plain
// retelling. Lady Mi's death is told gently and not shown: she goes behind the well, and the next
// page covers it.

const riding = (id: CastId, extra: Costume = {}): Costume => ({ ...CAST[id].costume, mount: 'horse', ...extra });
const enter = (id: CastId, from: number, x: number, costume: Costume = riding(id)) => ({
  enter: id,
  name: CAST[id].name,
  from,
  x,
  tone: (CAST[id] as { tone?: 'accent' }).tone,
  face: 'calm' as const,
  costume,
});

// Cao Cao's foot soldiers: helmets and spears, no names of their own.
const SOLDIER = { en: 'Cao soldier', 'zh-Hant': '曹兵', 'zh-Hans': '曹兵' };
const soldier = (id: string, from: number, x: number) => ({
  enter: id,
  name: SOLDIER,
  from,
  x,
  face: 'angry' as const,
  facing: -1 as const,
  costume: { hat: 'helmet', gear: 'spear' } satisfies Costume,
});

const MI = { en: 'Lady Mi', 'zh-Hant': '糜夫人', 'zh-Hans': '糜夫人' };

export const CHANGBAN: Story = {
  title: { en: 'Alone Through the Army at Changban', 'zh-Hant': '長坂坡', 'zh-Hans': '长坂坡' },
  // Taller than the other books: riders on a hill and shouts from horseback need the headroom.
  stage: { width: 800, height: 400, groundY: 350 },
  music: { key: 'A', theme: [[5, 1.5], [4, 0.5], [2, 1], [4, 1], [2, 1], [1, 1], [0, 2], [1, 1], [2, 1], [4, 1], [5, 1], [4, 4]] },
  beats: [
    {
      mood: 'tense',
      caption: {
        en: 'Cao Cao’s great army catches Liu Bei’s people at Changban. In the rout, Liu Bei’s wife and baby son are lost. Zhao Yun turns his horse and rides back to find them.',
        'zh-Hant': '曹操帶住好多好多兵，追劉備追到長坂坡。周圍亂晒，劉備嘅老婆同個BB仔阿斗都唔見咗！趙雲好緊張，即刻調轉馬頭，衝返入去搵佢哋。',
        'zh-Hans': '曹操大军追至当阳长坂，玄德军民大乱，甘、糜二夫人与阿斗俱失。赵云回马，杀入重围寻找。',
      },
      steps: [
        [
          { draw: 'dust1', kind: 'dust', x: 760 },
          soldier('s1', 900, 600),
          soldier('s2', 980, 700),
        ],
        { ...enter('zhao', -80, 260), face: 'angry' },
        {
          say: 'zhao',
          text: { en: 'I will find them, or die trying!', 'zh-Hant': '我一定要搵返佢哋！', 'zh-Hans': '吾今往寻主母与小主人去也！' },
        },
      ],
    },
    {
      mood: 'battle',
      caption: {
        en: 'Alone, he charges into the enemy and cuts his way through.',
        'zh-Hant': '趙雲一個人一匹馬，衝入敵人度。佢支槍揮呀揮，啲曹兵一個二個都攔佢唔住！',
        'zh-Hans': '赵云往来冲突，杀入重围，曹兵无人敢当。',
      },
      steps: [
        [
          { hush: 'zhao' },
          { erase: 'dust1' },
        ],
        { move: 'zhao', to: 520 },
        [
          { play: 'zhao', clip: 'thrust' },
          { play: 's1', clip: 'fall' },
          { dress: 's1', costume: { gear: 'none' } },
        ],
        [
          { play: 'zhao', clip: 'strike' },
          { play: 's2', clip: 'fall' },
          { dress: 's2', costume: { gear: 'none' } },
        ],
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'By a broken wall and an old well he finds Lady Mi, wounded, holding the baby, A Dou.',
        'zh-Hant': '終於，喺一道爛牆旁邊、一個舊井隔籬，趙雲搵到糜夫人。佢受咗傷，郁唔到，手入面仲攬實個BB仔阿斗。',
        'zh-Hans': '只见一个人家，被火烧坏土墙，糜夫人抱着阿斗，坐于墙下枯井之傍啼哭。',
      },
      steps: [
        [
          { exit: 's1', to: 900, clip: 'run' },
          { exit: 's2', to: 980, clip: 'run' },
        ],
        [
          { draw: 'well', kind: 'well', x: 640 },
          { draw: 'wall', kind: 'rock', x: 720, scale: 1.6 },
          { draw: 'stool', kind: 'box', x: 594, w: 22, h: 18 },
        ],
        { enter: 'mi', name: MI, x: 590, face: 'sad', facing: -1, clip: 'sit', costume: { hat: 'bun', gear: 'baby' } },
        { move: 'zhao', to: 460 },
        { dress: 'zhao', costume: { mount: 'none' } },
        { play: 'zhao', clip: 'kneel' },
        {
          say: 'mi',
          text: {
            en: 'You’ve come, General. Now A Dou will live.',
            'zh-Hant': '趙將軍，你嚟咗就好喇，阿斗有救喇！',
            'zh-Hans': '妾得见将军，阿斗有命矣。',
          },
        },
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'She gives him the baby. He begs her to take his horse, but she will not: one horse cannot carry them all out.',
        'zh-Hant': '糜夫人將阿斗交畀趙雲。趙雲話：「夫人，你騎我匹馬，我行路保護你！」但係糜夫人知道，一匹馬，冇可能帶晒大家衝出去。',
        'zh-Hans': '夫人曰：「此子性命全在将军身上！」云曰：「请夫人上马，云自步行死战，保夫人透出重围。」',
      },
      steps: [
        { hush: 'mi' },
        { play: 'zhao', clip: 'idle' },
        [
          { dress: 'mi', costume: { gear: 'none' } },
          { dress: 'zhao', costume: { gearB: 'baby' } },
        ],
        {
          say: 'mi',
          text: {
            en: 'His life is in your hands now.',
            'zh-Hant': '呢個細路嘅命，就交畀將軍你喇！',
            'zh-Hans': '此子性命全在将军身上！',
          },
        },
        { hush: 'mi' },
        {
          say: 'zhao',
          text: { en: 'Take my horse, my lady!', 'zh-Hant': '夫人，你騎我匹馬啦！', 'zh-Hans': '请夫人上马！' },
        },
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'While he looks away, Lady Mi slips behind the well, so that he will save the child and not her. Zhao Yun pulls down the wall to cover the well, and bows.',
        'zh-Hant': '糜夫人唔想拖累趙雲，趁佢一個唔留神，就靜靜雞走咗去口井後面……佢用自己嘅命，換阿斗一條生路。趙雲好傷心，推倒道牆蓋住口井，向佢拜咗一拜。',
        'zh-Hans': '夫人乘赵云不备，翻身投入枯井中而死。赵云恐曹军盗尸，便将土墙推倒，掩盖枯井。',
      },
      steps: [
        { hush: 'zhao' },
        { turn: 'zhao', facing: -1 },
        { exit: 'mi', to: 660, clip: 'walk' },
        { turn: 'zhao', facing: 1 },
        { face: 'zhao', is: 'sad' },
        { move: 'zhao', to: 600, then: 'push' },
        [
          { erase: 'wall' },
          { erase: 'well' },
          { erase: 'stool' },
          { draw: 'cover', kind: 'rock', x: 650, scale: 1.4 },
        ],
        { move: 'zhao', to: 520 },
        { play: 'zhao', clip: 'bow' },
      ],
    },
    {
      mood: 'battle',
      caption: {
        en: 'With A Dou held tight, he rides out through the whole army, seven times in and seven times out. Watching from a hill, Cao Cao orders: no arrows, take him alive.',
        'zh-Hant': '趙雲將阿斗綁喺心口，再跳上馬，喺曹操幾十萬大軍度殺出殺入，七進七出！曹操企喺山上面睇到呆咗，話：「好一員猛將！要捉生嘅，唔准放箭！」咁就幫咗趙雲一個大忙。',
        'zh-Hans': '云解开勒甲绦，放下掩心镜，将阿斗抱护在怀，上马。怀抱后主，直透重围，砍倒大旗两面，杀死曹营名将五十余员。',
      },
      steps: [
        [
          { erase: 'cover' },
          { face: 'zhao', is: 'angry' },
          { dress: 'zhao', costume: { mount: 'horse' } },
          { move: 'zhao', to: 320 },
        ],
        { draw: 'hill', kind: 'mountain', x: 740, w: 200, h: 40 },
        { enter: 'cao', name: CAST.cao.name, x: 730, z: 26, face: 'surprised', facing: -1, costume: CAST.cao.costume },
        [
          soldier('s1', 860, 470),
          soldier('s2', 920, 560),
        ],
        { turn: 'zhao', facing: 1 },
        [
          { play: 'zhao', clip: 'thrust' },
          { play: 's1', clip: 'fall' },
          { dress: 's1', costume: { gear: 'none' } },
        ],
        [
          { play: 'zhao', clip: 'strike' },
          { play: 's2', clip: 'fall' },
          { dress: 's2', costume: { gear: 'none' } },
        ],
        { play: 'cao', clip: 'point' },
        {
          say: 'cao',
          text: {
            en: 'A tiger of a general! Take him alive: no arrows!',
            'zh-Hant': '好一員猛將！要捉生嘅，唔准放箭！',
            'zh-Hans': '真虎将也！可生致之。',
          },
        },
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'He breaks free and races for the Changban bridge, where Zhang Fei waits alone. Zhang Fei’s riders drag branches in the woods behind him, so the dust looks like a hidden army.',
        'zh-Hant': '趙雲終於衝咗出嚟，一路跑到長坂橋。橋頭企住一個人，係張飛！佢叫手下喺後面樹林拖住啲樹枝走嚟走去，整到塵土飛揚，好似埋伏咗好多兵噉。',
        'zh-Hans': '云至长坂桥，只见张飞挺矛立马于桥上。飞令二十余骑，砍下树枝，拴在马尾上，在树林内往来驰骋，冲起尘土，以为疑兵。',
      },
      steps: [
        [
          { hush: 'cao' },
          { exit: 's1', to: 900, clip: 'run' },
          { exit: 's2', to: 960, clip: 'run' },
          { exit: 'cao', to: 900 },
        ],
        { erase: 'hill' },
        { exit: 'zhao', to: -120 },
        [
          { draw: 'bridge', kind: 'bridge', x: 400, w: 240 },
          { draw: 'tree1', kind: 'tree', x: 70, scale: 1.1 },
          { draw: 'tree2', kind: 'tree', x: 150 },
        ],
        [
          { draw: 'dust1', kind: 'dust', x: 100 },
          { draw: 'dust2', kind: 'dust', x: 190 },
        ],
        { ...enter('zhang', -80, 420), face: 'angry' },
        { turn: 'zhang', facing: 1 },
        { play: 'zhang', clip: 'guard' },
      ],
    },
    {
      mood: 'heroic',
      caption: {
        en: 'Cao Cao’s army comes up to the bridge. Zhang Fei roars like thunder, and they turn and run.',
        'zh-Hant': '曹操啲兵追到橋頭，見到張飛一個人企喺度，又見到後面塵土飛揚，個個都唔敢過嚟。張飛大叫一聲，好似打雷咁，嚇到佢哋掉頭就走！',
        'zh-Hans': '曹军至桥边，见张飞立马桥上，又见桥东树林之后尘头大起，疑有伏兵，皆勒住马，不敢近前。',
      },
      steps: [
        [
          soldier('s1', 900, 620),
          soldier('s2', 960, 700),
        ],
        {
          say: 'zhang',
          style: 'shout',
          text: {
            en: 'I am Zhang Fei of Yan! Who dares fight me to the death?',
            'zh-Hant': '我係燕人張翼德！邊個夠膽過嚟同我決一死戰？',
            'zh-Hans': '我乃燕人张翼德也！谁敢与我决一死战？',
          },
        },
        [
          { face: 's1', is: 'surprised' },
          { face: 's2', is: 'surprised' },
          { play: 's1', clip: 'fall' },
          { dress: 's1', costume: { gear: 'none' } },
          { turn: 's2', facing: 1 },
        ],
        { move: 's2', to: 760, clip: 'run' },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Zhao Yun reaches Liu Bei and hands him his son. Liu Bei sets the baby down: for this child, he says, I nearly lost a great general. Zhao Yun weeps. End of the forty-second chapter.',
        'zh-Hant': '趙雲終於見到劉備，將阿斗交返畀佢。點知劉備將個BB放低喺地下，話：「為咗呢個細路，差啲冇咗我一員大將！」劉備唔係唔錫個仔，佢係想話畀趙雲知，佢有幾咁緊張呢個好兄弟。趙雲聽完，感動到喊。今日個故事講到呢度，下次再講啦。',
        'zh-Hans': '赵云寻见玄德，双手递与玄德。玄德接过，掷之于地曰：「为汝这孺子，几损我一员大将！」赵云忙向地下抱起阿斗，泣拜曰：「云虽肝脑涂地，不能报也！」——第四十二回完',
      },
      steps: [
        [
          { hush: 'zhang' },
          { exit: 'zhang', to: -120 },
          { exit: 's1', to: 900, clip: 'run' },
          { exit: 's2', to: 960, clip: 'run' },
          { erase: 'dust1' },
          { erase: 'dust2' },
        ],
        [
          { erase: 'bridge' },
          { erase: 'tree1' },
          { erase: 'tree2' },
        ],
        { enter: 'liu', name: CAST.liu.name, from: -80, x: 300, tone: CAST.liu.tone, face: 'calm', costume: CAST.liu.costume },
        { ...enter('zhao', 880, 470, riding('zhao', { gearB: 'baby' })), face: 'calm', facing: -1 },
        { dress: 'zhao', costume: { mount: 'none' } },
        { move: 'zhao', to: 400 },
        [
          { dress: 'zhao', costume: { gearB: 'none' } },
          { dress: 'liu', costume: { gearB: 'baby' } },
        ],
        [
          { dress: 'liu', costume: { gearB: 'none' } },
          { draw: 'adou', kind: 'baby', x: 350 },
        ],
        {
          say: 'liu',
          text: {
            en: 'For this child, I nearly lost a great general!',
            'zh-Hant': '為咗呢個細路，差啲冇咗我一員大將！',
            'zh-Hans': '为汝这孺子，几损我一员大将！',
          },
        },
        { hush: 'liu' },
        { erase: 'adou' },
        { dress: 'zhao', costume: { gearB: 'baby' } },
        { face: 'zhao', is: 'sad' },
        { play: 'zhao', clip: 'kneel' },
        {
          say: 'zhao',
          text: {
            en: 'Even if I gave my life, I could never repay you.',
            'zh-Hant': '趙雲就算死，都報答唔晒主公！',
            'zh-Hans': '云虽肝脑涂地，不能报也！',
          },
        },
      ],
    },
  ],
};
