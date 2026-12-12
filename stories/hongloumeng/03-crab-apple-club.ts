import type { Costume, Story, Text } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 紅樓夢 · 第三十七回「秋爽齋偶結海棠社，蘅蕪苑夜擬菊花題」: Tanchun starts a poetry club, everyone
// takes a pen name, and they race an incense stick to write on the white crab-apple, in nine
// pages. 繁中 is told in Cantonese for children; 简中 follows the novel closely; English is a plain
// retelling.

// The cousins are the age they were in Book 2; Li Wan is a grown woman.
const TEEN = 0.9;
const MAID_SCALE = 0.72;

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

const MAID: Text = { en: 'Maid', 'zh-Hant': '丫鬟', 'zh-Hans': '丫鬟' };
const maid = { hat: 'twinbuns', robe: 'skirt' } satisfies Costume;
const writing: Costume = { ...CAST.daiyu.costume, gear: 'brush' };

export const CRAB_APPLE_CLUB: Story = {
  title: { en: 'The Crab-Apple Poetry Club', 'zh-Hant': '海棠詩社', 'zh-Hans': '海棠诗社' },
  stage: { width: 800, height: 440, groundY: 390 },
  // In A, a skipping tune that keeps turning back on itself: a room of clever girls, trading jokes.
  music: { key: 'A', theme: [[0, 1], [2, 1], [4, 1], [5, 1], [4, 2], [2, 1], [4, 1], [5, 1], [7, 1], [5, 2], [4, 1], [2, 1], [0, 2]] },
  beats: [
    {
      mood: 'calm',
      caption: {
        en: 'Autumn comes to the Grand View Garden. One morning a maid brings Baoyu a letter on pretty flowered paper. It is from his clever little sister Tanchun: “Let’s start a poetry club, all of us together!”',
        'zh-Hant': '秋天嚟喇，大觀園啲葉開始黃晒。有一朝，有個丫鬟遞咗封信俾寶玉，信紙仲印住花㗎，好靚㗎。邊個寫嘅呢？原來係佢個精靈妹妹探春：「哥哥，不如我哋一班人搞個詩社，一齊作詩，好唔好呀？」',
        'zh-Hans': '这年贾政点了学差，择于八月二十日起身。宝玉每日在园中任意纵性的逛荡，真把光阴虚度。这日正无聊之际，只见翠墨进来，手里拿着一副花笺送与他。宝玉看时，原来是探春的帖儿：「……若蒙棹雪而来，娣则扫花以待。」',
      },
      steps: [
        { draw: 'tree', kind: 'tree', x: 150, scale: 1.3 },
        enter('baoyu', 330, { from: -60, facing: 1 }),
        [
          { enter: 'maid', name: MAID, x: 560, from: 880, scale: MAID_SCALE, face: 'happy', facing: -1, costume: maid },
          { draw: 'note', kind: 'letter', x: 548, z: 40 },
        ],
        {
          say: 'maid',
          text: {
            en: 'A letter from Miss Tanchun!',
            'zh-Hant': '二爺，三姑娘寫俾你㗎！',
            'zh-Hans': '三姑娘的帖儿。',
          },
        },
        [
          { hush: 'maid' },
          { throw: 'note', to: 345, z: 46, h: 30, duration: 0.9 },
        ],
        [
          { erase: 'note' },
          { play: 'baoyu', clip: 'think' },
        ],
        {
          say: 'baoyu',
          style: 'thought',
          text: {
            en: 'A poetry club? What a wonderful idea!',
            'zh-Hant': '搞詩社？正呀！點解我諗唔到嘅？',
            'zh-Hans': '倒是三妹妹的高雅。',
          },
        },
        [
          { hush: 'baoyu' },
          { face: 'baoyu', is: 'happy' },
          { play: 'baoyu', clip: 'cheer' },
        ],
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Baoyu runs all the way to Tanchun’s rooms, the Hall of Autumn Freshness. Daiyu and Baochai are there already, and so is Li Wan, their kind elder sister-in-law. “What fun!” she says. “And since I’m the eldest, I’ll be in charge.”',
        'zh-Hant': '寶玉一路跑一路跑，跑到探春住嘅秋爽齋。嘩，原來黛玉同寶釵早就到咗，連大嫂李紈都嚟埋！李紈一聽就拍手：「好嘢喎，咁風雅！我年紀最大，不如我嚟做社長啦。」',
        'zh-Hans': '宝玉听了，便拍手笑道：「倒是三妹妹的高雅，我如今就去商议。」一面说，一面就走。至秋爽斋，只见宝钗、黛玉、迎春、惜春已都在那里了。一语未了，李纨也来了，进门笑道：「雅的紧！要起诗社，我自荐我掌坛。」',
      },
      steps: [
        [
          { exit: 'maid', to: 880 },
          { exit: 'baoyu', to: 880 },
          { erase: 'tree' },
        ],
        [
          { draw: 'window', kind: 'window', x: 540 },
          { draw: 'desk', kind: 'desk', x: 710 },
        ],
        [
          enter('tanchun', 600, { from: 880, facing: -1 }),
          enter('daiyu', 250, { from: -60, facing: 1 }),
          enter('baochai', 350, { from: -60, facing: 1, scale: 0.94 }),
        ],
        enter('baoyu', 470, { from: -60, facing: 1 }),
        { face: 'baoyu', is: 'happy' },
        {
          say: 'tanchun',
          text: {
            en: 'You’ve come! So, shall we have a poetry club?',
            'zh-Hant': '哥哥你嚟喇！點呀，搞唔搞？',
            'zh-Hans': '我偶然起个念头，写了几个帖儿试一试，谁知一招皆到。',
          },
        },
        { hush: 'tanchun' },
        [
          { face: 'baoyu', is: 'happy' },
          { play: 'baoyu', clip: 'cheer' },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'Yes! We should have done it long ago!',
            'zh-Hant': '搞！梗係搞啦！早就應該搞喇！',
            'zh-Hans': '可惜迟了，早该起个社的。',
          },
        },
        [
          { hush: 'baoyu' },
          { play: 'baoyu', clip: 'idle' },
        ],
        enter('liwan', 140, { from: -60, facing: 1, scale: 1 }),
        { face: 'liwan', is: 'happy' },
        {
          say: 'liwan',
          text: {
            en: 'How elegant! I’m the eldest, so I’ll be head of the club.',
            'zh-Hant': '咁風雅嘅事，點少得我？我最大，我做社長！',
            'zh-Hans': '雅的紧！要起诗社，我自荐我掌坛。',
          },
        },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Real poets have pen names, so everyone must choose one. Tanchun loves the plantain trees in her yard, so she calls herself “the Guest under the Plantain”. But Daiyu has a joke ready: in an old story, a hunter hid a deer under a plantain leaf…',
        'zh-Hant': '作詩嘅人，個個都要改個雅號，即係詩人嘅花名。探春最鍾意院子啲芭蕉，就叫自己做「蕉下客」。點知黛玉即刻笑佢：古時有個故事，有人用芭蕉葉收埋咗隻鹿喎。噉蕉下客咪即係……一隻鹿？',
        'zh-Hans': '李纨道：「既是三妹妹高兴，就该起个号。」探春笑道：「我最喜芭蕉，就称『蕉下客』罢。」众人都道别致有趣。黛玉笑道：「你们快牵了他去，炖了脯子吃酒。」众人不解。黛玉笑道：「古人曾云『蕉叶覆鹿』。他自称『蕉下客』，可不是一只鹿了？快做了鹿脯来。」众人听了都笑起来。',
      },
      steps: [
        { hush: 'liwan' },
        {
          say: 'tanchun',
          text: {
            en: 'I love my plantain trees. I’ll be “the Guest under the Plantain”!',
            'zh-Hant': '我最鍾意芭蕉，我就叫「蕉下客」！',
            'zh-Hans': '我最喜芭蕉，就称「蕉下客」罢。',
          },
        },
        { hush: 'tanchun' },
        { face: 'daiyu', is: 'happy' },
        {
          say: 'daiyu',
          text: {
            en: 'A deer under a plantain leaf! Quick, take her away and make venison!',
            'zh-Hant': '芭蕉葉下面收埋咗隻鹿喎！快啲拉佢去整鹿肉乾送酒！',
            'zh-Hans': '你们快牵了他去，炖了脯子吃酒。',
          },
        },
        [
          { hush: 'daiyu' },
          { face: 'liwan', is: 'happy' },
          { face: 'baochai', is: 'happy' },
          { face: 'baoyu', is: 'happy' },
          { play: 'baoyu', clip: 'cheer' },
          { play: 'liwan', clip: 'cheer' },
        ],
        { wait: 1 },
        [
          { play: 'baoyu', clip: 'idle' },
          { play: 'liwan', clip: 'idle' },
          { face: 'tanchun', is: 'angry' },
        ],
        {
          say: 'tanchun',
          text: {
            en: 'Don’t laugh! You’re always crying, so you shall be “the River Queen”!',
            'zh-Hant': '你咪笑人！你成日喊苦喊忽，我送個名俾你：「瀟湘妃子」！',
            'zh-Hans': '他住的是潇湘馆，他又爱哭，以后都叫他作「潇湘妃子」就完了。',
          },
        },
        [
          { hush: 'tanchun' },
          { face: 'daiyu', is: 'surprised' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Li Wan grew up among rice fields, so she is “the Old Farmer of Paddy Sweet”. Baochai is “the Lady of the Herb Garden”. And Baoyu? He has no job, no worries and plenty of money. Baochai knows just the name for him.',
        'zh-Hant': '李紈住嘅地方叫稻香村，佢就叫「稻香老農」。寶釵叫「蘅蕪君」。噉寶玉呢？佢唔使返工，又唔使讀書，又咁有錢，成日喺度遊手好閒。寶釵一諗，就幫佢改咗個好啱佢嘅名。你估吓叫咩？',
        'zh-Hans': '李纨道：「我是定了『稻香老农』，再无人占的。」又向宝钗道：「我替你想了一个，『蘅芜君』，不知你们以为如何。」宝玉道：「我呢？你们也替我想一个。」宝钗笑道：「天下难得的是富贵，又难得的是闲散，这两样再不能兼有，不想你兼有了，就叫你『富贵闲人』也罢了。」',
      },
      steps: [
        { face: 'daiyu', is: 'calm' },
        {
          say: 'liwan',
          text: {
            en: 'I’m “the Old Farmer”, and Baochai shall be “the Lady of the Herb Garden”.',
            'zh-Hant': '我叫「稻香老農」，寶釵就叫「蘅蕪君」啦。',
            'zh-Hans': '我是定了「稻香老农」。我替你想了一个，「蘅芜君」。',
          },
        },
        { hush: 'liwan' },
        { turn: 'baoyu', facing: -1 },
        {
          say: 'baoyu',
          text: {
            en: 'What about me? Give me one too!',
            'zh-Hant': '咁我呢？我呢？都幫我改個啦！',
            'zh-Hans': '我呢？你们也替我想一个。',
          },
        },
        { hush: 'baoyu' },
        { face: 'baochai', is: 'happy' },
        {
          say: 'baochai',
          text: {
            en: 'Rich and with nothing to do: you’re “the Gentleman of Leisure”!',
            'zh-Hant': '你又有錢又得閒，就叫「富貴閒人」啦！',
            'zh-Hans': '就叫你「富贵闲人」也罢了。',
          },
        },
        [
          { hush: 'baochai' },
          { face: 'baoyu', is: 'surprised' },
          { play: 'baoyu', clip: 'shrug' },
        ],
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'What shall they write about? That very day, two pots of white crab-apple flowers have arrived as a present. “The crab-apples!” says Li Wan. She lights a stick of incense. When it burns down, every poem must be finished.',
        'zh-Hant': '噉寫啲咩好呢？咁啱今日有人送咗兩盆白海棠嚟，白雪雪，好靚。李紈話：「就寫白海棠啦！」跟住佢點咗一支香。小朋友，你知唔知點解要點香呢？因為呀，支香一燒完，個個都要交卷㗎喇！',
        'zh-Hans': '李纨道：「方才我来时，看见他们抬进两盆白海棠来，倒是好花。你们何不就咏起他来？」迎春便向书架上抽出一本诗来，随手一揭，……又要了韵牌匣子过来，抽出「门、盆、魂、痕、昏」五字。宝玉道：「这『盆』『门』两个字不大好作呢！」待书一样预备下四分纸笔，便都悄然各自思索起来。迎春又令丫鬟炷了一支「梦甜香」。原来这「梦甜香」只有三寸来长，有灯草粗细，以其易烬，故以此烬为限，如香烬未成便要罚。',
      },
      steps: [
        [
          { hush: 'baochai' },
          { play: 'baoyu', clip: 'idle' },
          { face: 'baoyu', is: 'calm' },
          { draw: 'pot1', kind: 'begonia', x: 732, z: 36 },
          { draw: 'pot2', kind: 'begonia', x: 776 },
        ],
        {
          say: 'liwan',
          text: {
            en: 'We’ll write about the white crab-apples!',
            'zh-Hant': '就寫呢兩盆白海棠啦！',
            'zh-Hans': '你们何不就咏起他来？',
          },
        },
        { hush: 'liwan' },
        { draw: 'stick', kind: 'incense', x: 682, z: 36, h: 40 },
        {
          say: 'liwan',
          text: {
            en: 'When this incense burns out, your poems must be done!',
            'zh-Hant': '呢支香燒完，就要交卷！唔准賴皮㗎！',
            'zh-Hans': '如香烬未成便要罚。',
          },
        },
        [
          { hush: 'liwan' },
          { face: 'baoyu', is: 'surprised' },
        ],
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'Everyone sets to thinking. Tanchun writes hers out first, then Baochai. Baoyu walks up and down, up and down. And Daiyu? She just strolls about, looking at the autumn leaves, and has not written a single word.',
        'zh-Hant': '大家即刻諗詩。探春第一個寫好，跟住寶釵都寫好。寶玉就喺度行嚟行去，急到好似熱鍋上嘅螞蟻噉。黛玉呢？佢就喺度周圍行吓、望吓啲秋葉，一隻字都未寫喎，你話急唔急人？',
        'zh-Hans': '独黛玉或抚梧桐，或看秋色，或又和丫鬟们嘲笑。迎春又令丫鬟炷了一支「梦甜香」。一时探春便先有了，自己提笔写出，又改抹了一回，递与迎春。因问宝钗：「蘅芜君，你可有了？」宝钗道：「有却有了，只是不好。」宝玉背着手，在回廊上踱来踱去，因向黛玉说道：「你听，他们都有了。」',
      },
      steps: [
        [
          { face: 'baoyu', is: 'calm' },
          { move: 'tanchun', to: 650 },
          { turn: 'daiyu', facing: -1 },
        ],
        [
          { turn: 'tanchun', facing: 1 },
          { play: 'tanchun', clip: 'think' },
          { play: 'baochai', clip: 'think' },
        ],
        [
          { move: 'baoyu', to: 420 },
          { face: 'baoyu', is: 'sad' },
        ],
        { move: 'baoyu', to: 500 },
        [
          { erase: 'stick' },
          { draw: 'stick', kind: 'incense', x: 682, z: 36, h: 14 },
        ],
        [
          { move: 'baoyu', to: 440 },
          { turn: 'baoyu', facing: -1 },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'Listen! They’ve all finished, and the incense is nearly out!',
            'zh-Hant': '喂！佢哋個個都寫好喇，支香就快燒完喇！',
            'zh-Hans': '你听，他们都有了。',
          },
        },
        { hush: 'baoyu' },
        { turn: 'daiyu', facing: 1 },
        {
          say: 'daiyu',
          text: {
            en: 'Never mind me. Mind your own!',
            'zh-Hant': '你理我咩，顧掂你自己先啦！',
            'zh-Hans': '你别管我。',
          },
        },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'At the very last moment, Daiyu picks up a brush and writes her poem straight off, in one go, without stopping, and tosses it over. The crab-apple is so white, she writes, it must have stolen its white from the pear blossom, and borrowed its soul from the plum.',
        'zh-Hant': '到咗最後一刻，黛玉先至攞起枝筆，一口氣唰唰唰寫完，掟俾李紈。佢話白海棠咁白，一定係偷咗梨花三分白；咁香，一定係借咗梅花一縷魂。你聽吓，係咪寫得好靚呢？',
        'zh-Hans': '黛玉听说，也不答言，提笔一挥而就，掷与众人。李纨等看他写道是：「半卷湘帘半掩门，碾冰为土玉为盆。」看了这句，宝玉先喝起彩来，只说「从何处想来！」又看下面道：「偷来梨蕊三分白，借得梅花一缕魂。」众人看了也都不禁叫好，说「果然比别人又是一样心肠」。',
      },
      steps: [
        [
          { hush: 'daiyu' },
          { play: 'tanchun', clip: 'idle' },
          { play: 'baochai', clip: 'idle' },
          { face: 'baoyu', is: 'calm' },
          { dress: 'daiyu', costume: writing },
          { play: 'daiyu', clip: 'think' },
        ],
        { wait: 0.8 },
        [
          { play: 'daiyu', clip: 'idle' },
          { draw: 'sheet', kind: 'poem', x: 238, z: 40 },
          { turn: 'daiyu', facing: -1 },
        ],
        { throw: 'sheet', to: 160, z: 50, h: 30, duration: 0.8 },
        {
          verse: {
            en: 'She stole three parts of white from the pear blossom,\nand borrowed a soul from the plum.',
            'zh-Hant': '半捲湘簾半掩門\n碾冰為土玉為盆\n偷來梨蕊三分白\n借得梅花一縷魂',
            'zh-Hans': '半卷湘帘半掩门\n碾冰为土玉为盆\n偷来梨蕊三分白\n借得梅花一缕魂',
          },
        },
        [
          { erase: 'sheet' },
          { dress: 'daiyu', costume: CAST.daiyu.costume },
          { face: 'baoyu', is: 'happy' },
          { play: 'baoyu', clip: 'cheer' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Now Li Wan must judge. Baochai’s poem is calm and deep, so it comes first; Daiyu’s is fresh and clever, so it comes second. And Baoyu’s comes last of all! He protests that Daiyu’s was the best, but the one who comes last does not get a say.',
        'zh-Hant': '跟住到李紈做評判喇。佢話寶釵首詩穩陣、有深度，排第一；黛玉首詩清新、夠特別，排第二。仲有寶玉，排最尾！寶玉即刻唔服：「瀟湘妃子嗰首明明仲好！」李紈話：「你包尾㗎，冇得你出聲！」',
        'zh-Hans': '李纨道：「若论风流别致，自是这首；若论含蓄浑厚，终让蘅稿。」探春道：「这评的有理，潇湘妃子当居第二。」李纨道：「怡红公子是压尾，你服不服？」宝玉道：「我的那首原不好了，这评的最公。」又笑道：「只是蘅、潇二首还要斟酌。」李纨道：「原是依我评论，不与你们相干，再有多说者必罚。」宝玉听说，只得罢了。',
      },
      steps: [
        [
          { play: 'baoyu', clip: 'idle' },
          { turn: 'baoyu', facing: -1 },
        ],
        {
          say: 'liwan',
          text: {
            en: 'Baochai first, Daiyu second, and Baoyu, last of all!',
            'zh-Hant': '寶釵第一，黛玉第二，寶玉……包尾！',
            'zh-Hans': '若论含蓄浑厚，终让蘅稿。怡红公子是压尾，你服不服？',
          },
        },
        [
          { hush: 'liwan' },
          { face: 'baochai', is: 'happy' },
          { face: 'baoyu', is: 'surprised' },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'Mine was bad, fair enough. But Daiyu’s was the best!',
            'zh-Hant': '我包尾就算啦，不過瀟湘妃子嗰首明明仲好喎！',
            'zh-Hans': '这评的最公。只是蘅、潇二首还要斟酌。',
          },
        },
        { hush: 'baoyu' },
        { face: 'liwan', is: 'angry' },
        {
          say: 'liwan',
          text: {
            en: 'I’m the judge! Last place gets no say!',
            'zh-Hant': '我做評判㗎！包尾嗰個冇得出聲！',
            'zh-Hans': '原是依我评论，不与你们相干，再有多说者必罚。',
          },
        },
        [
          { hush: 'liwan' },
          { face: 'baoyu', is: 'sad' },
          { play: 'baoyu', clip: 'shrug' },
          { face: 'daiyu', is: 'happy' },
        ],
      ],
    },
    {
      mood: 'triumph',
      caption: {
        en: 'Since the first poems were about crab-apples, they call it the Crab-Apple Club, and it will meet twice every month. Everyone cheers, even Baoyu, who has come last. Next time, he promises, he will do better. End of the thirty-seventh chapter.',
        'zh-Hant': '第一次就寫白海棠，所以個詩社就叫「海棠社」，每個月初二、十六開兩次。個個都好開心，連包尾嘅寶玉都笑返，仲話下次一定要贏返。你睇，輸咗唔緊要，最緊要開心吖嘛。好喇，今晚講到呢度，乖乖瞓覺，聽日再講過。',
        'zh-Hans': '李纨道：「从此后我定于每月初二、十六这两日开社，出题限韵都要依我。」探春笑道：「只是原系我起的意，我须得先做个东道主人，方不负我这兴。」李纨道：「既如此说，明日你就先开一社如何？」探春道：「……就是海棠社罢。」——第三十七回完',
      },
      steps: [
        [
          { play: 'baoyu', clip: 'idle' },
          { face: 'liwan', is: 'happy' },
          { erase: 'stick' },
        ],
        {
          say: 'tanchun',
          text: {
            en: 'We’ll call it the Crab-Apple Club!',
            'zh-Hant': '我哋就叫「海棠社」！每個月開兩次！',
            'zh-Hans': '就是海棠社罢。',
          },
        },
        { hush: 'tanchun' },
        [
          { face: 'tanchun', is: 'happy' },
          { face: 'baochai', is: 'happy' },
          { face: 'baoyu', is: 'happy' },
          { play: 'tanchun', clip: 'cheer' },
          { play: 'baoyu', clip: 'cheer' },
          { play: 'daiyu', clip: 'cheer' },
          { play: 'baochai', clip: 'cheer' },
          { play: 'liwan', clip: 'cheer' },
        ],
      ],
    },
  ],
};
