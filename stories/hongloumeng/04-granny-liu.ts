import type { Costume, Story, Text } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 紅樓夢 · 第四十回「史太君兩宴大觀園，金鴛鴦三宣牙牌令」與第四十一回「劉姥姥醉臥怡紅院」: Granny Liu
// from the country visits the Grand View Garden and has the whole household laughing, in nine pages.
// 繁中 is told in Cantonese for children; 简中 follows the novel closely; English is a plain retelling.

// The cousins are the age they were in Books 2 and 3.
const TEEN = 0.9;

const enter = (id: CastId, x: number, o: { from?: number; facing?: 1 | -1 | 0; scale?: number; costume?: Costume } = {}) => ({
  enter: id,
  name: CAST[id].name,
  x,
  from: o.from,
  scale: o.scale ?? 1,
  facing: o.facing,
  tone: (CAST[id] as { tone?: 'accent' }).tone,
  face: 'calm' as const,
  costume: o.costume ?? CAST[id].costume,
});

const XIREN: Text = { en: 'Xiren', 'zh-Hant': '襲人', 'zh-Hans': '袭人' };
const maid = { hat: 'twinbuns', robe: 'skirt' } satisfies Costume;
const flowery: Costume = { ...CAST.liulaolao.costume, hat: 'blossoms' };
const eating: Costume = { ...flowery, gear: 'chopsticks' };

export const GRANNY_LIU: Story = {
  title: { en: 'Granny Liu in the Grand View Garden', 'zh-Hant': '劉姥姥進大觀園', 'zh-Hans': '刘姥姥进大观园' },
  stage: { width: 800, height: 440, groundY: 390 },
  // In F, a clumsy, bouncing tune that trips over itself and gets up again.
  music: { key: 'F', theme: [[0, 0.5], [0, 0.5], [4, 1], [2, 0.5], [4, 0.5], [5, 1], [4, 1], [2, 1], [3, 0.5], [2, 0.5], [1, 1], [-1, 1], [0, 0.5], [2, 0.5], [4, 1], [0, 2], [0, 4]] },
  beats: [
    {
      mood: 'calm',
      caption: {
        en: 'Granny Liu is a poor old woman from the countryside, and a far-off relation of the Jia family. In autumn she comes to visit with a basket of melons and greens from her own fields. Grandmother Jia likes her at once.',
        'zh-Hant': '話說有個鄉下婆婆叫劉姥姥，屋企好窮，同賈家算係遠房親戚。秋天佢拎住一籃自己種嘅瓜同菜嚟探人。點知賈母一見佢就好鍾意，兩個老人家傾到好埋。你估吓佢哋邊個大啲呢？',
        'zh-Hans': '刘姥姥带了些瓜菜来，凤姐儿便说与贾母。贾母道：「我正想个积古的老人家说话儿，请了来我见一见。」刘姥姥进去，只见一个老婆婆歪在榻上。刘姥姥便知是贾母了，忙上来陪着笑，福了几福，口里说：「请老寿星安。」',
      },
      steps: [
        { draw: 'gate', kind: 'moongate', x: 650, w: 260, text: { en: 'Grand View', 'zh-Hant': '大觀園', 'zh-Hans': '大观园' } },
        enter('liulaolao', 280, { from: -60, facing: 1 }),
        { draw: 'basket', kind: 'basket', x: 316 },
        enter('jiamu', 460, { from: 880, facing: -1 }),
        { face: 'liulaolao', is: 'happy' },
        {
          say: 'liulaolao',
          text: {
            en: 'Good day to you, long-lived lady!',
            'zh-Hant': '老壽星，你好呀！',
            'zh-Hans': '请老寿星安。',
          },
        },
        { hush: 'liulaolao' },
        { face: 'jiamu', is: 'happy' },
        {
          say: 'jiamu',
          text: {
            en: 'Dear old friend, how old are you this year?',
            'zh-Hant': '老親家，你今年幾大年紀呀？',
            'zh-Hans': '老亲家，你今年多大年纪了？',
          },
        },
        { hush: 'jiamu' },
        {
          say: 'liulaolao',
          text: {
            en: 'Seventy-five!',
            'zh-Hant': '七十五喇！',
            'zh-Hans': '我今年七十五了。',
          },
        },
        { hush: 'liulaolao' },
        {
          say: 'jiamu',
          text: {
            en: 'Older than me, and still so strong!',
            'zh-Hant': '仲大過我幾年，仲咁好腳骨力！',
            'zh-Hans': '这么大年纪了，还这么健朗。比我大好几岁呢。',
          },
        },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Next day Grandmother Jia shows her the garden. Wang Xifeng, who loves a joke, picks a plateful of chrysanthemums and sticks them all over Granny Liu’s head, every which way. Everyone laughs. And Granny Liu? She doesn’t mind one bit.',
        'zh-Hant': '第二日，賈母帶劉姥姥遊大觀園。王熙鳳最鍾意搞笑，攞咗一碟菊花，嚟嚟嚟，一朵一朵插到劉姥姥成頭都係，東插一朵、西插一朵，好似個花盤噉！啲人笑到彎晒腰。劉姥姥呢？佢一啲都唔嬲，仲好開心添。',
        'zh-Hans': '贾母便拣了一朵大红的簪于鬓上，因回头看见了刘姥姥，忙笑道：「过来带花儿。」一语未完，凤姐便拉过刘姥姥，笑道：「让我打扮你。」说着，将一盘子花横三竖四的插了一头。贾母和众人笑的了不得。刘姥姥笑道：「我虽老了，年轻时也风流，爱个花儿粉儿的，今儿老风流才好。」',
      },
      steps: [
        [
          { hush: 'jiamu' },
          { erase: 'gate' },
          { erase: 'basket' },
          { move: 'liulaolao', to: 340 },
          { move: 'jiamu', to: 160 },
        ],
        [
          { draw: 'peony', kind: 'peony', x: 700 },
          { turn: 'jiamu', facing: 1 },
        ],
        enter('xifeng', 520, { from: 880, facing: -1 }),
        { face: 'xifeng', is: 'happy' },
        {
          say: 'xifeng',
          text: {
            en: 'Come here, Granny! Let me make you pretty!',
            'zh-Hant': '姥姥過嚟！等我幫你打扮吓！',
            'zh-Hans': '让我打扮你。',
          },
        },
        [
          { hush: 'xifeng' },
          { turn: 'liulaolao', facing: 1 },
          { move: 'xifeng', to: 400 },
        ],
        { play: 'xifeng', clip: 'point' },
        [
          { dress: 'liulaolao', costume: flowery },
          { play: 'xifeng', clip: 'idle' },
          { face: 'jiamu', is: 'happy' },
          { play: 'jiamu', clip: 'cheer' },
        ],
        [
          { move: 'xifeng', to: 520 },
          { play: 'jiamu', clip: 'idle' },
        ],
        { turn: 'xifeng', facing: -1 },
        {
          say: 'liulaolao',
          text: {
            en: 'I loved flowers when I was young. Today I’ll be a pretty old lady!',
            'zh-Hant': '我後生嗰陣都好鍾意戴花㗎，今日做個老靚女都幾好吖！',
            'zh-Hans': '我虽老了，年轻时也风流，爱个花儿粉儿的，今儿老风流才好。',
          },
        },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'The path is paved with stones, and the moss on them is slippery. “Walk on the grass, Granny!” But Granny Liu says she is used to country paths, and as soon as she says it, whoops! Down she goes, flat on her back.',
        'zh-Hant': '花園啲石仔路生滿青苔，好跣㗎。啲丫鬟叫佢：「姥姥，行草地啦！」劉姥姥話：「唔使驚，我哋鄉下人行慣嘅。」點知講都未講完，跣一跣，嘭！成個人瞓咗落地。真係講完就中，你話好唔好笑？',
        'zh-Hans': '刘姥姥让出路来与贾母众人走，自己却赾走土地。琥珀拉着他说道：「姥姥，你上来走，仔细苍苔滑了。」刘姥姥道：「不相干的，我们走熟了的。」他只顾上头和人说话，不防底下果踩滑了，咕咚一跤跌倒。众人都拍手呵呵的笑起来。贾母笑骂道：「小蹄子们，还不搀起来，只站着笑。」',
      },
      steps: [
        [
          { hush: 'liulaolao' },
          { erase: 'peony' },
          { draw: 'rock1', kind: 'rock', x: 470, scale: 0.6 },
          { draw: 'rock2', kind: 'rock', x: 560, scale: 0.5 },
          { draw: 'bush', kind: 'bush', x: 720 },
        ],
        { turn: 'liulaolao', facing: 1 },
        {
          say: 'liulaolao',
          text: {
            en: 'Don’t worry, we country folk are used to it!',
            'zh-Hant': '唔使驚，我哋鄉下人行慣㗎喇！',
            'zh-Hans': '不相干的，我们走熟了的。',
          },
        },
        [
          { hush: 'liulaolao' },
          { move: 'liulaolao', to: 470 },
        ],
        [
          { face: 'liulaolao', is: 'surprised' },
          { play: 'liulaolao', clip: 'fall' },
        ],
        [
          { face: 'xifeng', is: 'happy' },
          { play: 'xifeng', clip: 'cheer' },
        ],
        { face: 'jiamu', is: 'surprised' },
        {
          say: 'jiamu',
          text: {
            en: 'Don’t just stand there laughing, help her up! Did you hurt your back?',
            'zh-Hant': '仲企喺度笑！快啲扶佢起身！姥姥，扭親腰未呀？',
            'zh-Hans': '小蹄子们，还不搀起来，只站着笑。扭了腰了不曾？',
          },
        },
        [
          { hush: 'jiamu' },
          { play: 'xifeng', clip: 'idle' },
          { play: 'liulaolao', clip: 'idle' },
          { face: 'liulaolao', is: 'happy' },
        ],
        {
          say: 'liulaolao',
          text: {
            en: 'Ha! I boasted, and down I went!',
            'zh-Hant': '哈哈，啱啱先講完嘴，就跣親！',
            'zh-Hans': '才说嘴就打了嘴。',
          },
        },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'At lunch, the maids give Granny Liu a pair of ivory chopsticks bound with gold, long and heavy as a pitchfork. Then, as they had told her to, she stands up and booms out a silly rhyme, puffs out her cheeks and says not another word.',
        'zh-Hant': '食晏嗰陣，啲丫鬟俾咗對象牙鑲金嘅筷子劉姥姥，又長又重，好似攞住支鐵叉噉。跟住佢依照鳳姐教佢嘅，企起身大大聲講咗兩句，講完就鼓起泡腮，一聲都唔出。成班人即刻笑到碌地：湘雲一啖飯噴晒出嚟，黛玉笑到伏低喺枱度，寶玉笑到碌埋賈母懷裡。',
        'zh-Hans': '刘姥姥入了坐，拿起箸来，沉甸甸的不伏手。原是凤姐和鸳鸯商议定了，单拿一双老年四楞象牙镶金的筷子与刘姥姥。刘姥姥便站起身来，高声说道：「老刘，老刘，食量大似牛，吃一个老母猪不抬头。」自己却鼓着腮不语。众人先是发怔，后来一听，上上下下都哈哈的大笑起来。史湘云撑不住，一口饭都喷了出来；林黛玉笑岔了气，伏着桌子嗳哟；宝玉早滚到贾母怀里。',
      },
      steps: [
        [
          { hush: 'liulaolao' },
          { erase: 'rock1' },
          { erase: 'rock2' },
          { erase: 'bush' },
          { move: 'jiamu', to: 120 },
          { move: 'xifeng', to: 220 },
          { move: 'liulaolao', to: 330 },
        ],
        [
          { draw: 'table', kind: 'table', x: 440, w: 120 },
          { turn: 'xifeng', facing: 1 },
          { turn: 'liulaolao', facing: 1 },
          { face: 'jiamu', is: 'calm' },
          { face: 'xifeng', is: 'calm' },
        ],
        [
          enter('xiangyun', 530, { from: 880, facing: -1, scale: TEEN }),
          enter('daiyu', 610, { from: 880, facing: -1, scale: TEEN }),
          enter('baoyu', 690, { from: 880, facing: -1, scale: TEEN }),
        ],
        { dress: 'liulaolao', costume: eating },
        { play: 'liulaolao', clip: 'toast' },
        {
          say: 'liulaolao',
          text: {
            en: 'Old Liu, Old Liu, eats like an ox, I do! I’ll gobble a whole pig and never look up!',
            'zh-Hant': '老劉，老劉，食量大過牛，食隻老母豬唔抬頭！',
            'zh-Hans': '老刘，老刘，食量大似牛，吃一个老母猪不抬头。',
          },
        },
        [
          { hush: 'liulaolao' },
          { play: 'liulaolao', clip: 'idle' },
          { face: 'liulaolao', is: 'calm' },
        ],
        { wait: 0.8 },
        [
          { face: 'xiangyun', is: 'happy' },
          { face: 'daiyu', is: 'happy' },
          { face: 'baoyu', is: 'happy' },
          { face: 'jiamu', is: 'happy' },
          { face: 'xifeng', is: 'happy' },
          { play: 'xiangyun', clip: 'cheer' },
          { play: 'daiyu', clip: 'bow' },
          { play: 'baoyu', clip: 'fall' },
          { play: 'jiamu', clip: 'cheer' },
          { play: 'xifeng', clip: 'cheer' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'On her plate are tiny pigeon eggs. “Even your hens are dainty here,” says Granny Liu, “and lay dainty little eggs!” She chases one round and round with the heavy chopsticks, catches it at last, and it pops out and rolls away under the table.',
        'zh-Hant': '劉姥姥碟入面有幾粒鴿子蛋。佢話：「你哋呢度啲雞都靚啲，生嘅蛋都細粒啲！」佢揸住對重到死嘅筷子，夾嚟夾去都夾唔到，好唔容易夾起一粒，嗖一聲，又跌咗落地，碌咗入枱底。',
        'zh-Hans': '刘姥姥拿起箸来，只觉不听使，又说道：「这里的鸡儿也俊，下的这蛋也小巧，怪俊的。我且得一个儿。」众人方住了笑，听见这话又笑起来。刘姥姥便伸箸子要夹，那里夹的起来，满碗里闹了一阵好的，好容易撮起一个来，才伸着脖子要吃，偏又滑下来滚在地下。',
      },
      steps: [
        [
          { play: 'xiangyun', clip: 'idle' },
          { play: 'daiyu', clip: 'idle' },
          { play: 'baoyu', clip: 'idle' },
          { play: 'jiamu', clip: 'idle' },
          { play: 'xifeng', clip: 'idle' },
          { draw: 'egg', kind: 'egg', x: 402, z: 38 },
        ],
        {
          say: 'liulaolao',
          text: {
            en: 'Even the hens here are dainty, and lay dainty eggs!',
            'zh-Hant': '呢度啲雞都靚啲，生嘅蛋都細粒啲！',
            'zh-Hans': '这里的鸡儿也俊，下的这蛋也小巧。',
          },
        },
        [
          { hush: 'liulaolao' },
          { play: 'liulaolao', clip: 'point' },
        ],
        { throw: 'egg', to: 420, z: 38, h: 10, duration: 0.5 },
        { throw: 'egg', to: 398, z: 38, h: 10, duration: 0.5 },
        { throw: 'egg', to: 362, z: 58, h: 14, duration: 0.6 },
        [
          { face: 'liulaolao', is: 'surprised' },
          { throw: 'egg', to: 470, z: 0, h: 20, duration: 1 },
        ],
        { play: 'liulaolao', clip: 'idle' },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Granny Liu is sorry to lose the egg: “That was a whole silver piece, gone without a sound!” Then Xifeng feeds her a bite of eggplant. Granny Liu cannot believe it is eggplant at all, until Xifeng tells her how it is cooked: with ten chickens!',
        'zh-Hant': '劉姥姥好心痛：「一兩銀一粒㗎，聲都未聽到就冇咗！」鳳姐就夾咗啖茄子俾佢食。劉姥姥食完話：「你哋咪呃我喇，茄子點會咁好食㗎？」鳳姐話呢味嘢要用十隻雞嚟整。嘩，十隻雞！劉姥姥嚇到條脷都伸埋出嚟。',
        'zh-Hans': '刘姥姥叹道：「一两银子，也没听见响声儿就没了。」贾母便说：「把茄鲞搛些喂他。」凤姐儿便搛些茄鲞送入刘姥姥口中。刘姥姥细嚼了半日，笑道：「虽有一点茄子香，只是还不像是茄子。告诉我是个什么法子弄的，我也弄着吃去。」凤姐儿说了一遍。刘姥姥听了，摇头吐舌说道：「我的佛祖！倒得十来只鸡来配他，怪道这个味儿！」',
      },
      steps: [
        { erase: 'egg' },
        [
          { face: 'liulaolao', is: 'sad' },
          { turn: 'liulaolao', facing: 1 },
        ],
        {
          say: 'liulaolao',
          text: {
            en: 'A whole silver piece, gone without a sound!',
            'zh-Hant': '一兩銀㗎，聲都未聽到就冇咗！',
            'zh-Hans': '一两银子，也没听见响声儿就没了。',
          },
        },
        [
          { hush: 'liulaolao' },
          { turn: 'liulaolao', facing: -1 },
          { move: 'xifeng', to: 260 },
        ],
        { play: 'xifeng', clip: 'point' },
        [
          { play: 'xifeng', clip: 'idle' },
          { face: 'liulaolao', is: 'surprised' },
        ],
        {
          say: 'liulaolao',
          text: {
            en: 'Don’t fool me! Eggplant never tastes this good!',
            'zh-Hant': '你哋咪呃我喇，茄子邊有咁好食㗎？',
            'zh-Hans': '只是还不像是茄子。',
          },
        },
        { hush: 'liulaolao' },
        {
          say: 'xifeng',
          text: {
            en: 'It is eggplant! You just cook it with ten chickens.',
            'zh-Hant': '真係茄子嚟㗎！不過要用十隻雞嚟配佢咋。',
            'zh-Hans': '不过拿鸡汤煨干，拿糟油一拌，用鸡瓜一拌就是。',
          },
        },
        { hush: 'xifeng' },
        {
          say: 'liulaolao',
          text: {
            en: 'Ten chickens! No wonder it tastes like that!',
            'zh-Hant': '我嘅天！十隻雞！怪唔得咁好食啦！',
            'zh-Hans': '我的佛祖！倒得十来只鸡来配他，怪道这个味儿！',
          },
        },
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'Granny Liu drinks a little too much wine, goes off on her own, and gets lost. She wanders into a beautiful room, and there in front of her is another old woman, with flowers all over her head! Who could it be?',
        'zh-Hant': '劉姥姥飲多咗兩杯，自己一個行開咗，點知蕩失路。佢行吓行吓，行咗入一間好靚嘅房，啱啱見到前面企住個老婆婆，都係插到成頭花！咦，呢個係邊個嚟㗎呢？',
        'zh-Hans': '刘姥姥因喝了些酒，他的脾气不与黄酒相宜，且吃了许多油腻饮食，发渴多喝了几碗茶，不免通泻起来。出来后被风一吹，眼花头眩，辨不出路径。……刚从屏后得了一门转去，只见他亲家母也从外面迎了进来。刘姥姥诧异，忙问道：「你想是见我这几日没家去，亏你找我来。那一位姑娘带你进来的？」又见他戴着满头花，便笑道：「你好没见世面，见这园里的花好，你就没死活戴了一头。」',
      },
      steps: [
        [
          { hush: 'liulaolao' },
          { exit: 'jiamu', to: -80 },
          { exit: 'xifeng', to: -80 },
          { exit: 'xiangyun', to: 880 },
          { exit: 'daiyu', to: 880 },
          { exit: 'baoyu', to: 880 },
          { erase: 'table' },
          { dress: 'liulaolao', costume: flowery },
        ],
        { exit: 'liulaolao', to: -80 },
        [
          { draw: 'mirror', kind: 'mirror', x: 470 },
          { draw: 'bed', kind: 'bed', x: 660, w: 170 },
        ],
        {
          enter: 'reflection',
          name: CAST.liulaolao.name,
          x: 470,
          scale: 0.78,
          facing: -1,
          face: 'calm',
          costume: flowery,
        },
        enter('liulaolao', 380, { from: -60, facing: 1, costume: flowery }),
        [
          { face: 'liulaolao', is: 'surprised' },
          { face: 'reflection', is: 'surprised' },
        ],
        {
          say: 'liulaolao',
          text: {
            en: 'Oh, it’s you, my old friend! And flowers all over your head, you silly thing!',
            'zh-Hant': '咦，親家母，你都嚟咗呀？仲插到成頭花，唔怕醜咩！',
            'zh-Hans': '你好没见世面，见这园里的花好，你就没死活戴了一头。',
          },
        },
        [
          { hush: 'liulaolao' },
          { play: 'liulaolao', clip: 'point' },
          { play: 'reflection', clip: 'point' },
        ],
        [
          { play: 'liulaolao', clip: 'idle' },
          { play: 'reflection', clip: 'idle' },
          { face: 'liulaolao', is: 'happy' },
          { face: 'reflection', is: 'happy' },
        ],
        {
          say: 'liulaolao',
          style: 'thought',
          text: {
            en: 'Hmm… it’s a mirror! That’s me!',
            'zh-Hant': '哦……原來係塊鏡！嗰個係我自己嚟㗎！',
            'zh-Hans': '这别是我在镜子里头呢罢。',
          },
        },
      ],
    },
    {
      mood: 'calm',
      caption: {
        en: 'By now Granny Liu is very tired, and there is a soft bed with lovely curtains. She lies down for a moment, and is soon fast asleep and snoring. This is Baoyu’s own room! His maid Xiren finds her there.',
        'zh-Hant': '劉姥姥行到好攰，見到張好靚嘅床，仲有帳添，佢諗住瞓一陣啫，一瞓落去就扯晒鼻鼾，呼……呼……原來呢度係寶玉自己間房嚟㗎！寶玉個丫鬟襲人返嚟，嚇咗一大跳。',
        'zh-Hans': '刘姥姥又惊又喜，迈步出来，忽见有一副最精致的床帐。他此时又带了七八分醉，又走乏了，便一屁股坐在床上，只说歇歇，不承望身不由己，前仰后合的，朦胧着两眼，一歪身就睡熟在床上。袭人一直进了房门，只闻得酒屁臭气，满屋一瞧，只见刘姥姥扎手舞脚的仰卧在床上。',
      },
      steps: [
        [
          { hush: 'liulaolao' },
          { exit: 'reflection', to: 470 },
          { face: 'liulaolao', is: 'calm' },
        ],
        { move: 'liulaolao', to: 610 },
        { turn: 'liulaolao', facing: -1 },
        [
          { face: 'liulaolao', is: 'sleepy' },
          { play: 'liulaolao', clip: 'fall' },
        ],
        { draw: 'zzz', kind: 'zzz', x: 700, z: 8 },
        { enter: 'xiren', name: XIREN, x: 540, from: -60, scale: TEEN, face: 'surprised', facing: 1, costume: maid },
        {
          say: 'xiren',
          text: {
            en: 'Granny! Wake up!',
            'zh-Hant': '姥姥！醒吓！醒吓呀！',
            'zh-Hans': '姥姥！',
          },
        },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Granny Liu wakes with a start. “I’ve made the young master’s bed all dirty!” Xiren tidies it quickly and tells no one. A few days later Granny Liu goes home with a cart full of presents, and the Jia family will never forget her. End of the forty-first chapter.',
        'zh-Hant': '劉姥姥驚醒，嚇到彈起：「死喇死喇，我整污糟咗少爺張床！」襲人好好人，即刻幫佢執返好，仲叫佢唔好講俾人知。過咗幾日，劉姥姥返鄉下，賈府送咗佢成車禮物。鄉下婆婆入大觀園，搞到成家人笑足幾日。好喇，今晚講到呢度先，早唞！',
        'zh-Hans': '袭人忙将他没死活的推醒。那刘姥姥惊醒，睁眼见了袭人，连忙爬起来道：「姑娘，我失错了！并没弄脏了床帐。」袭人恐惊动了人，被宝玉知道了，只向他摇手，不叫他说话。忙将当地大鼎内贮了三四把百合香，仍用罩子罩上。所喜不曾呕吐，忙悄悄的笑道：「不相干，有我呢。你随我出来。」——第四十一回完',
      },
      steps: [
        [
          { hush: 'xiren' },
          { erase: 'zzz' },
          { play: 'liulaolao', clip: 'idle' },
          { face: 'liulaolao', is: 'surprised' },
        ],
        {
          say: 'liulaolao',
          text: {
            en: 'Oh no! I’ve made the young master’s bed all dirty!',
            'zh-Hant': '死喇死喇！我整污糟咗少爺張床！',
            'zh-Hans': '姑娘，我失错了！并没弄脏了床帐。',
          },
        },
        { hush: 'liulaolao' },
        { face: 'xiren', is: 'happy' },
        {
          say: 'xiren',
          text: {
            en: 'Never mind, I’ll tidy it. Just don’t tell anyone!',
            'zh-Hant': '唔緊要，等我執返好佢，你唔好講俾人聽就得喇。',
            'zh-Hans': '不相干，有我呢。你随我出来。',
          },
        },
        [
          { hush: 'xiren' },
          { face: 'liulaolao', is: 'happy' },
          { play: 'liulaolao', clip: 'bow' },
        ],
      ],
    },
  ],
};
