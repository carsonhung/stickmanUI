import type { Costume, Story, Text } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 紅樓夢 · 第三回「托內兄如海薦西賓，接外孫賈母惜孤女」: Daiyu comes to the Rongguo Mansion and meets
// Baoyu, in nine pages. 繁中 is told in Cantonese for children; 简中 follows the novel closely;
// English is a plain retelling.

// Daiyu and Baoyu are children here, so they are drawn smaller than the grown-ups.
const CHILD = 0.84;
const MAID_SCALE = 0.72;

const enter = (id: CastId, x: number, o: { from?: number; z?: number; facing?: 1 | -1 | 0; scale?: number; costume?: Costume } = {}) => ({
  enter: id,
  name: CAST[id].name,
  x,
  from: o.from,
  z: o.z,
  scale: o.scale,
  facing: o.facing,
  tone: (CAST[id] as { tone?: 'accent' }).tone,
  face: 'calm' as const,
  costume: o.costume ?? CAST[id].costume,
});

const MAID: Text = { en: 'Maid', 'zh-Hant': '丫鬟', 'zh-Hans': '丫鬟' };
const maid = { hat: 'twinbuns', robe: 'skirt' } satisfies Costume;

export const DAIYU_ARRIVES: Story = {
  title: { en: 'Daiyu Comes to the Mansion', 'zh-Hant': '黛玉進府', 'zh-Hans': '黛玉进府' },
  stage: { width: 800, height: 440, groundY: 390 },
  // Sixteen beats in G, rising gently and settling home: a mansion, not a battlefield.
  music: { key: 'G', theme: [[2, 1], [4, 1], [5, 2], [4, 1], [2, 1], [1, 2], [2, 1], [4, 1], [2, 1], [1, 1], [0, 4]] },
  beats: [
    {
      mood: 'calm',
      caption: {
        en: 'Lin Daiyu is a little girl whose mother has just died. Her father sends her far away to the capital, to live in her grandmother’s great house, the Rongguo Mansion. Daiyu is clever, and a little shy. As she steps through the gate, she tells herself to be very careful.',
        'zh-Hant': '話說從前呢，有個細路女叫林黛玉。佢阿媽啱啱過咗身，阿爸冇辦法，就送佢搭船上京城，去外婆屋企住。外婆屋企叫榮國府，嘩，大到好似皇宮噉！黛玉好醒目，不過又有少少怕醜，一行入門口就同自己講：「要小心啲先得㗎。」',
        'zh-Hans': '却说黛玉自那日弃舟登岸时，便有荣国府打发了轿子并拉行李的车辆久候了。这林黛玉常听得母亲说过，他外祖母家与别家不同。因此步步留心，时时在意，不肯轻易多说一句话，多行一步路，惟恐被人耻笑了他去。',
      },
      steps: [
        [
          { draw: 'gate', kind: 'moongate', x: 190, w: 260, text: { en: 'Rongguo', 'zh-Hant': '榮國府', 'zh-Hans': '荣国府' } },
          { draw: 'peony', kind: 'peony', x: 700 },
        ],
        [
          enter('daiyu', 445, { from: 190, facing: 1, scale: CHILD }),
          { enter: 'xueyan', name: MAID, x: 360, from: 150, scale: MAID_SCALE, face: 'calm', facing: 1, costume: maid },
        ],
        { turn: 'daiyu', facing: 1 },
        {
          say: 'daiyu',
          style: 'thought',
          text: {
            en: 'I must watch every step, and not say one word too many.',
            'zh-Hant': '呢度唔同屋企喎，我要小心啲，唔好講錯嘢。',
            'zh-Hans': '步步留心，时时在意，不可多说一句话。',
          },
        },
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'Inside, a white-haired old lady is waiting: her grandmother. Before Daiyu can even bow, Grandmother Jia pulls her into a hug, calls her “my darling, my heart”, and weeps. Daiyu weeps too, and so does everyone in the room.',
        'zh-Hant': '一入到去，有個白頭髮嘅老婆婆等緊佢，就係外婆賈母喇。黛玉都未嚟得切叩頭，外婆已經一手攬實佢，「心肝寶貝」噉叫，喊到收唔到聲。黛玉又喊，成間屋啲人都跟住喊晒。你諗吓吖，外婆好掛住黛玉阿媽㗎嘛，嗰個係佢親生個女嚟㗎。',
        'zh-Hans': '方进入房时，只见两个人搀着一位鬓发如银的老母迎上来，黛玉便知是他外祖母。方欲拜见时，早被他外祖母一把搂入怀中，心肝儿肉叫着大哭起来。当下地下侍立之人，无不掩面涕泣，黛玉也哭个不住。',
      },
      steps: [
        [
          { hush: 'daiyu' },
          { erase: 'gate' },
          { erase: 'peony' },
          { move: 'xueyan', to: 400 },
          { move: 'daiyu', to: 490 },
        ],
        [
          { draw: 'screen', kind: 'screen', x: 110, w: 160 },
          { draw: 'lantern1', kind: 'lantern', x: 260, z: 200, h: 150 },
        ],
        enter('jiamu', 630, { from: 880, facing: -1 }),
        { turn: 'jiamu', facing: -1 },
        { play: 'daiyu', clip: 'bow' },
        [
          { move: 'jiamu', to: 550 },
          { face: 'jiamu', is: 'sad' },
        ],
        {
          say: 'jiamu',
          text: {
            en: 'My darling! My poor little heart!',
            'zh-Hant': '我嘅心肝寶貝呀！',
            'zh-Hans': '心肝儿肉！',
          },
        },
        [
          { play: 'jiamu', clip: 'weep' },
          { face: 'daiyu', is: 'sad' },
          { play: 'daiyu', clip: 'weep' },
          { face: 'xueyan', is: 'sad' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Suddenly, a laugh rings out from the back courtyard. In this house everyone speaks softly, so who dares to be so loud? In sweeps a lady sparkling with jewels, phoenix pins in her hair. Grandmother laughs: this is Wang Xifeng, who runs the whole household.',
        'zh-Hant': '喊完未耐，後面院子突然傳嚟一陣好大聲嘅笑聲。喂，呢度個個講嘢都細細聲㗎喎，邊個咁大膽呀？跟住就行咗個少奶奶入嚟，成頭金光閃閃，插滿鳳凰釵，靚到好似仙女落凡噉。外婆笑住話：佢就係王熙鳳，成個賈府大大小小嘅嘢都係佢話事㗎！',
        'zh-Hans': '一语未了，只听后院中有人笑声，说：「我来迟了，不曾迎接远客！」黛玉纳罕道：「这些人个个皆敛声屏气，恭肃严整如此，这来者系谁，这样放诞无礼？」心下想时，只见一群媳妇丫鬟围拥着一个人从后房门进来，彩绣辉煌，恍若神妃仙子。',
      },
      steps: [
        [
          { hush: 'jiamu' },
          { play: 'jiamu', clip: 'idle' },
          { play: 'daiyu', clip: 'idle' },
          { face: 'daiyu', is: 'calm' },
          { face: 'jiamu', is: 'calm' },
          { face: 'xueyan', is: 'calm' },
          { move: 'jiamu', to: 600 },
        ],
        { turn: 'jiamu', facing: -1 },
        enter('xifeng', 720, { from: 880, facing: -1 }),
        [
          { turn: 'xifeng', facing: -1 },
          { face: 'xifeng', is: 'happy' },
        ],
        {
          say: 'xifeng',
          style: 'shout',
          text: {
            en: 'Oh, I’m late! I wasn’t here to welcome our guest!',
            'zh-Hant': '哎呀，我嚟遲咗，冇出嚟接遠客添！',
            'zh-Hans': '我来迟了，不曾迎接远客！',
          },
        },
        { hush: 'xifeng' },
        { face: 'daiyu', is: 'surprised' },
        {
          say: 'daiyu',
          style: 'thought',
          text: {
            en: 'Everyone here is so quiet. Who dares to laugh so loudly?',
            'zh-Hant': '嘩，呢度個個都咁靜，邊個咁大膽，笑到咁大聲嘅？',
            'zh-Hans': '这来者系谁，这样放诞无礼？',
          },
        },
        { hush: 'daiyu' },
        { face: 'jiamu', is: 'happy' },
        {
          say: 'jiamu',
          text: {
            en: 'She’s our famous hot pepper. Just call her Pepper Phoenix!',
            'zh-Hant': '佢呀，係我哋呢度出晒名嘅潑辣貨，你叫佢「鳳辣子」得㗎喇！',
            'zh-Hans': '他是我们这里有名的一个泼皮破落户儿，你只叫他「凤辣子」就是了。',
          },
        },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Xifeng takes Daiyu’s hand and looks her up and down. She praises her, then dabs her eyes for Daiyu’s mother. When Grandmother says, “Don’t start me crying again!”, Xifeng laughs at once. Quick as that!',
        'zh-Hant': '鳳姐拖住黛玉隻手，由頭睇到落腳，讚完又讚。講吓講吓，又攞條手巾出嚟抹眼淚，話黛玉阿媽好命苦。外婆一話「唔好再搞到我喊喇」，佢即刻又笑返。你睇吓，喊同笑，佢一秒就轉到，係咪好犀利呀？',
        'zh-Hans': '熙凤携着黛玉的手，上下细细打谅了一回，因笑道：「天下真有这样标致的人物，我今儿才算见了！」……说着，便用帕拭泪。贾母笑道：「我才好了，你倒来招我。你妹妹远路才来，身子又弱，也才劝住了，快再休提前话。」这熙凤听了，忙转悲为喜。',
      },
      steps: [
        [
          { hush: 'jiamu' },
          { move: 'jiamu', to: 720 },
          { move: 'xifeng', to: 585 },
          { face: 'daiyu', is: 'calm' },
        ],
        [
          { turn: 'jiamu', facing: -1 },
          { turn: 'xifeng', facing: -1 },
        ],
        {
          say: 'xifeng',
          text: {
            en: 'So there really is such a beauty in the world! Today I’ve seen one.',
            'zh-Hant': '嘩，天下真係有咁標緻嘅人，我今日先至見識到！',
            'zh-Hans': '天下真有这样标致的人物，我今儿才算见了！',
          },
        },
        { hush: 'xifeng' },
        [
          { dress: 'xifeng', costume: { ...CAST.xifeng.costume, gear: 'hanky' } },
          { face: 'xifeng', is: 'sad' },
          { play: 'xifeng', clip: 'weep' },
        ],
        { wait: 0.8 },
        {
          say: 'jiamu',
          text: {
            en: 'I’ve only just stopped crying, and you start me off again!',
            'zh-Hant': '我啱啱先收咗聲，你又搞到我想喊喇！',
            'zh-Hans': '我才好了，你倒来招我。',
          },
        },
        { hush: 'jiamu' },
        [
          { play: 'xifeng', clip: 'idle' },
          { turn: 'xifeng', facing: 1 },
          { face: 'xifeng', is: 'happy' },
        ],
        {
          say: 'xifeng',
          text: {
            en: 'You’re right! I was so happy to see her, I forgot myself. Smack me!',
            'zh-Hant': '係係係！我一見到妹妹就又開心又傷心，唔記得咗老祖宗，抵打，抵打！',
            'zh-Hans': '正是呢！我一见了妹妹，一心都在他身上了，又是欢喜，又是伤心，竟忘记了老祖宗。该打，该打！',
          },
        },
        { face: 'daiyu', is: 'happy' },
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'Next Daiyu visits her aunt, Lady Wang, who has a warning. She has a son called Baoyu, the little demon king of the house. Daiyu has heard of him: born with a piece of jade in his mouth, and wild. What can he be like?',
        'zh-Hant': '之後黛玉去見舅母王夫人。舅母好認真噉吩咐佢：「我有個仔叫寶玉，係屋企個混世魔王嚟㗎！」黛玉以前都聽阿媽講過，呢個表哥一出世個口就含住一塊玉，又曳又古靈精怪。到底佢係乜嘢樣㗎呢？',
        'zh-Hans': '王夫人因说：「我不放心的最是一件：我有一个孽根祸胎，是家里的『混世魔王』，今日因往庙里还愿去了，尚未回来。你只以后不要睬他。」黛玉亦常听得母亲说过，二舅母生的有个表兄，乃衔玉而诞，顽劣异常，极恶读书，最喜在内帏厮混。',
      },
      steps: [
        [
          { hush: 'xifeng' },
          { exit: 'xifeng', to: 900 },
          { exit: 'jiamu', to: 900 },
          { erase: 'lantern1' },
          { face: 'daiyu', is: 'calm' },
        ],
        enter('wangfuren', 640, { from: 880, facing: -1 }),
        { turn: 'wangfuren', facing: -1 },
        {
          say: 'wangfuren',
          text: {
            en: 'My son is the little demon king of this house. Don’t pay him any mind.',
            'zh-Hant': '我個仔係屋企個混世魔王，佢講乜嘢你都唔好睬佢呀。',
            'zh-Hans': '我有一个孽根祸胎，是家里的「混世魔王」。你只以后不要睬他。',
          },
        },
        { hush: 'wangfuren' },
        { play: 'daiyu', clip: 'think' },
        {
          say: 'daiyu',
          style: 'thought',
          text: {
            en: 'The boy born with a jade in his mouth… What can he be like?',
            'zh-Hant': '咪就係嗰個含住塊玉出世嘅表哥囉？唔知佢係點樣㗎呢？',
            'zh-Hans': '这个宝玉，不知是怎生个惫懒人物，懵懂顽童？',
          },
        },
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'That evening, back at Grandmother’s, footsteps patter outside. “Baoyu is here!” In comes a boy with a little gold cap and a jade on a cord round his neck. Daiyu is startled. How strange: she feels she has seen him somewhere before!',
        'zh-Hant': '到咗夜晚，喺外婆嗰度，外面傳嚟一陣腳步聲，「寶玉嚟喇！」行咗個男仔入嚟，頭戴金冠，條頸用條繩吊住一塊玉。黛玉嚇咗一跳：咦？好奇怪喎，點解好似喺邊度見過佢噉嘅？',
        'zh-Hans': '一语未了，只听外面一阵脚步响，丫鬟进来笑道：「宝玉来了！」黛玉心中正疑惑着，这个宝玉，不知是怎生个惫懒人物。及至进来一看，却是位青年公子。黛玉一见，便吃一大惊，心下想道：「好生奇怪，倒像在那里见过一般，何等眼熟到如此！」',
      },
      steps: [
        [
          { hush: 'daiyu' },
          { play: 'daiyu', clip: 'idle' },
          { exit: 'wangfuren', to: 900 },
        ],
        [
          { draw: 'lantern1', kind: 'lantern', x: 260, z: 200, h: 150 },
          { draw: 'lantern2', kind: 'lantern', x: 400, z: 200, h: 150 },
        ],
        enter('jiamu', 720, { from: 880, facing: -1 }),
        { turn: 'jiamu', facing: -1 },
        { enter: 'maid', name: MAID, x: 640, from: 880, scale: MAID_SCALE, face: 'happy', facing: -1, costume: maid },
        { turn: 'maid', facing: -1 },
        {
          say: 'maid',
          style: 'shout',
          text: { en: 'Baoyu is here!', 'zh-Hant': '寶玉嚟喇！', 'zh-Hans': '宝玉来了！' },
        },
        [
          { hush: 'maid' },
          { exit: 'maid', to: 900 },
        ],
        enter('baoyu', 600, { from: 880, facing: -1, scale: CHILD }),
        { turn: 'baoyu', facing: -1 },
        [
          { face: 'daiyu', is: 'surprised' },
          { face: 'baoyu', is: 'surprised' },
        ],
        {
          say: 'daiyu',
          style: 'thought',
          text: {
            en: 'How strange! I feel I’ve seen him somewhere before.',
            'zh-Hant': '咦？好奇怪喎，好似喺邊度見過佢噉。',
            'zh-Hans': '好生奇怪，倒像在那里见过一般，何等眼熟到如此！',
          },
        },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Baoyu looks at Daiyu, and smiles. “I’ve met this cousin before!” Grandmother laughs at him for talking nonsense. Then he gives Daiyu a pet name, Pinpin, “Little Frown”, because her pretty eyebrows always seem a little knit.',
        'zh-Hant': '寶玉望住黛玉，笑笑口話：「呢個妹妹我見過㗎！」外婆即刻笑佢又喺度亂噏。寶玉仲即刻幫黛玉改咗個花名，叫「顰顰」，因為佢兩條眉成日都好似皺埋少少噉，幾得意吖。',
        'zh-Hans': '宝玉看罢，因笑道：「这个妹妹我曾见过的。」贾母笑道：「可又是胡说，你又何曾见过他？」宝玉笑道：「虽然未曾见过他，然我看着面善，心里就算是旧相识，今日只作远别重逢，亦未为不可。」又道：「我送妹妹一妙字，莫若『颦颦』二字极妙。」',
      },
      steps: [
        [
          { hush: 'daiyu' },
          { face: 'daiyu', is: 'calm' },
          { face: 'baoyu', is: 'happy' },
        ],
        {
          say: 'baoyu',
          text: {
            en: 'I’ve met this cousin before!',
            'zh-Hant': '呢個妹妹，我見過㗎！',
            'zh-Hans': '这个妹妹我曾见过的。',
          },
        },
        { hush: 'baoyu' },
        { face: 'jiamu', is: 'happy' },
        {
          say: 'jiamu',
          text: {
            en: 'Nonsense again! When could you have met her?',
            'zh-Hant': '又喺度亂噏喇，你幾時見過佢呀？',
            'zh-Hans': '可又是胡说，你又何曾见过他？',
          },
        },
        { hush: 'jiamu' },
        {
          say: 'baoyu',
          text: {
            en: 'I haven’t, but her face is so familiar. It’s like meeting an old friend again.',
            'zh-Hant': '冇見過，不過好面善，當係好耐冇見嘅老朋友囉。',
            'zh-Hans': '虽然未曾见过他，然我看着面善，今日只作远别重逢，亦未为不可。',
          },
        },
        { face: 'daiyu', is: 'happy' },
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'Then Baoyu asks if Daiyu has a jade too. When she says no, he flies into a temper, pulls off his jade and throws it on the floor! Everyone gasps and rushes to pick it up.',
        'zh-Hant': '跟住寶玉問黛玉有冇玉。黛玉話冇。點知寶玉即刻扯晒火，一手扯斷條繩，將塊玉掟落地！成屋人嚇到彈起，爭住去執。小朋友，嬲嬲豬都唔可以亂掟嘢㗎，知唔知呀？',
        'zh-Hans': '宝玉又问黛玉：「可也有玉没有？」黛玉便忖度着：「因他有玉，故问我有也无。」因答道：「我没有那个。想来那玉是一件罕物，岂能人人有的。」宝玉听了，登时发作起痴狂病来，摘下那玉，就狠命摔去，吓的地下众人一拥争去拾玉。',
      },
      steps: [
        { hush: 'baoyu' },
        {
          say: 'baoyu',
          text: {
            en: 'Cousin, do you have a jade too?',
            'zh-Hant': '妹妹，你有冇玉㗎？',
            'zh-Hans': '可也有玉没有？',
          },
        },
        { hush: 'baoyu' },
        { face: 'daiyu', is: 'calm' },
        {
          say: 'daiyu',
          text: {
            en: 'No. A jade like yours must be very rare. Not everyone can have one.',
            'zh-Hant': '我冇呀。你嗰塊玉咁難得，點會個個都有吖。',
            'zh-Hans': '我没有那个。想来那玉是一件罕物，岂能人人有的。',
          },
        },
        { hush: 'daiyu' },
        { face: 'baoyu', is: 'angry' },
        [
          { dress: 'baoyu', costume: { ...CAST.baoyu.costume, charm: 'none' } },
          { draw: 'jade', kind: 'jade', x: 585, z: 52 },
        ],
        [
          { throw: 'jade', to: 665, h: 60 },
          { play: 'baoyu', clip: 'strike' },
        ],
        {
          say: 'baoyu',
          style: 'shout',
          text: {
            en: 'Rare? Rubbish! I don’t want this silly thing!',
            'zh-Hant': '有乜咁巴閉呀！我唔要呢舊爛石頭喇！',
            'zh-Hans': '什么罕物！我也不要这劳什子了！',
          },
        },
        [
          { face: 'daiyu', is: 'surprised' },
          { face: 'jiamu', is: 'surprised' },
          { face: 'xueyan', is: 'surprised' },
        ],
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Grandmother hugs Baoyu and tells him a kind story: Daiyu had a jade too, but it went with her mother when she died. Baoyu calms down and lets them put his jade back on. And so Daiyu’s new life in the great house begins. End of the third chapter.',
        'zh-Hant': '外婆攬住寶玉，氹佢話：「你妹妹本來都有塊玉㗎，不過佢阿媽過身嗰陣，帶埋落去咗。」寶玉聽完，覺得都啱喎，就唔嬲喇，乖乖哋戴返塊玉。黛玉喺榮國府嘅新生活，就係咁樣開始。佢同寶玉之後仲有好多好多故事，今晚講到呢度先，夠鐘瞓覺喇，早唞！',
        'zh-Hans': '贾母急的搂了宝玉道：「你这妹妹原有这个来的，因你姑妈去世时，舍不得你妹妹，无法处，遂将他的玉带了去了。」宝玉听如此说，想一想大有情理，也就不生别论了。当下，奶娘来问黛玉之房舍。——第三回完',
      },
      steps: [
        [
          { hush: 'baoyu' },
          { play: 'baoyu', clip: 'idle' },
          { move: 'jiamu', to: 665 },
          { face: 'jiamu', is: 'calm' },
        ],
        { turn: 'jiamu', facing: -1 },
        {
          say: 'jiamu',
          text: {
            en: 'Your cousin had one too, my dear. It went with her mother.',
            'zh-Hant': '乖乖，你妹妹本來都有㗎，跟咗佢阿媽去咗啫。',
            'zh-Hans': '你这妹妹原有这个来的，因你姑妈去世时，遂将他的玉带了去了。',
          },
        },
        { hush: 'jiamu' },
        [
          { erase: 'jade' },
          { dress: 'baoyu', costume: CAST.baoyu.costume },
          { face: 'baoyu', is: 'calm' },
        ],
        {
          say: 'baoyu',
          style: 'thought',
          text: {
            en: 'Oh… That sounds right.',
            'zh-Hant': '哦……噉又啱嘅。',
            'zh-Hans': '大有情理。',
          },
        },
        { hush: 'baoyu' },
        [
          { face: 'baoyu', is: 'happy' },
          { face: 'daiyu', is: 'happy' },
          { face: 'jiamu', is: 'happy' },
          { face: 'xueyan', is: 'happy' },
        ],
      ],
    },
  ],
};
