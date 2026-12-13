import type { Costume, Story, Text } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 三國演義 · 第一百三至一百四回: the fire in Shangfang Valley that the rain put out, Zhuge Liang's
// last night at Wuzhang Plains, and the wooden statue that sent Sima Yi galloping home.
// 繁中 is told in Cantonese for children; 简中 follows the novel closely; English is a plain retelling.
// Zhuge Liang's death is told gently: a fading star, a falling star, eyes closed.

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

const MESSENGER: Text = { en: 'Messenger', 'zh-Hant': '使者', 'zh-Hans': '使者' };

export const WUZHANG_PLAINS: Story = {
  title: { en: 'The Last Trick of Zhuge Liang', 'zh-Hant': '死諸葛走生仲達', 'zh-Hans': '死诸葛走生仲达' },
  stage: { width: 800, height: 440, groundY: 390 },
  music: { key: 'Bb', theme: [[2, 1], [4, 1], [5, 2], [4, 1], [2, 1], [1, 2], [2, 1], [0, 1], [-1, 2], [0, 4]] },
  beats: [
    {
      mood: 'calm',
      caption: {
        en: 'Years later, Zhuge Liang leads the army of Shu north once more, and camps at Wuzhang Plains. Facing him is his old rival Sima Yi, who will not come out to fight: Shu is far from home, and he means to wait until its food runs out.',
        'zh-Hant': '過咗幾年，諸葛亮又帶兵北伐，喺五丈原紮營。對面又係老對手司馬懿。不過司馬懿學乖咗，點都唔肯出嚟打：「蜀兵咁遠嚟，糧食遲早食晒，我等佢走就得。」',
        'zh-Hans': '孔明屯兵五丈原，累令人搦战，魏兵只不出。懿曰：「孔明远来，粮草不继，必不能久。坚守不出，可也。」',
      },
      steps: [
        [
          { draw: 'shu', kind: 'tent', x: 100 },
          { draw: 'wei', kind: 'tent', x: 710 },
        ],
        [
          enter('zhuge', 250, { from: -80, facing: 1 }),
          enter('simayi', 560, { from: 880, facing: -1 }),
        ],
        [
          { turn: 'zhuge', facing: 1 },
          { turn: 'simayi', facing: -1 },
        ],
        { play: 'simayi', clip: 'ponder' },
        {
          say: 'simayi',
          text: {
            en: 'I won’t fight. His food will run out.',
            'zh-Hant': '我唔出去，佢啲糧食遲早食晒。',
            'zh-Hans': '坚守不出，可也。',
          },
        },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'To shame him into fighting, Zhuge Liang sends Sima Yi a present: a woman’s dress and hairpins. If you won’t fight like a man, it says, you may as well wear these. Sima Yi only laughs, and keeps them.',
        'zh-Hant': '諸葛亮想激佢出嚟打，就送咗份禮物畀司馬懿：一套女人衫同頭飾，意思係話：「你唔敢打，不如著女人衫啦！」點知司馬懿笑一笑，就收咗，仲攞嚟試戴吓！',
        'zh-Hans': '孔明乃取巾帼并妇人缟素之服，盛于大盒之内，修书一封，遣人送至魏寨。懿看毕，心中大怒，乃佯笑曰：「孔明视我为妇人耶！」即受之。',
      },
      steps: [
        { hush: 'simayi' },
        [
          { enter: 'msg', name: MESSENGER, x: 380, from: 260, face: 'calm', facing: 1, costume: { hat: 'band', gear: 'none' } },
          { draw: 'gift', kind: 'box', x: 400, z: 40, w: 26, h: 18 },
        ],
        { throw: 'gift', to: 520, z: 40, h: 20, duration: 600 },
        [
          { erase: 'gift' },
          { face: 'simayi', is: 'surprised' },
        ],
        { dress: 'simayi', costume: { hat: 'bun' } },
        { face: 'simayi', is: 'happy' },
        {
          say: 'simayi',
          text: {
            en: 'So Kongming thinks I’m a lady! Thank you!',
            'zh-Hant': '孔明當我係女人？好，多謝晒！',
            'zh-Hans': '孔明视我为妇人耶！',
          },
        },
        { face: 'zhuge', is: 'surprised' },
      ],
    },
    {
      mood: 'tense',
      caption: {
        en: 'At last Zhuge Liang tempts him out with a store of grain in Shangfang Valley. Sima Yi rides in after it with his sons. But under the grass, the valley is full of dry wood.',
        'zh-Hant': '終於，諸葛亮諗到辦法引司馬懿出嚟：佢喺上方谷放咗好多糧食做餌。司馬懿帶住個仔衝入山谷搶糧。佢唔知，山谷入面早就收埋晒乾柴同火藥！',
        'zh-Hans': '司马懿与二子引兵杀入上方谷。懿见谷中尽是草房，堆积干柴，大惊曰：「倘若断了谷口，如之奈何？」',
      },
      steps: [
        [
          { hush: 'simayi' },
          { exit: 'msg', to: -80 },
          { exit: 'zhuge', to: -80 },
          { exit: 'simayi', to: 880 },
        ],
        [
          { erase: 'shu' },
          { erase: 'wei' },
        ],
        [
          { draw: 'hillL', kind: 'mountain', x: 90, w: 220 },
          { draw: 'hillR', kind: 'mountain', x: 720, w: 220 },
        ],
        [
          enter('simayi', 440, { from: 900, facing: -1, costume: riding('simayi') }),
          enter('simazhao', 560, { from: 980, facing: -1, costume: riding('simazhao') }),
        ],
        [
          { turn: 'simayi', facing: -1 },
          { turn: 'simazhao', facing: -1 },
        ],
        { face: 'simayi', is: 'surprised' },
        {
          say: 'simayi',
          text: {
            en: 'Dry wood everywhere… it’s a trap!',
            'zh-Hant': '咦，周圍都係乾柴……中計喇！',
            'zh-Hans': '倘若断了谷口，如之奈何？',
          },
        },
      ],
    },
    {
      mood: 'battle',
      caption: {
        en: 'Fire arrows fly, the dry wood blazes, and the way out is blocked. Sima Yi jumps down, throws his arms round his sons, and cries out.',
        'zh-Hant': '突然火箭射落嚟，啲乾柴即刻燒起，谷口又畀人堵死咗。司馬懿嚇到跳落馬，攬住個仔大喊……',
        'zh-Hans': '只见火箭射下，地雷一齐突出，草房内干柴都着，火势冲天。司马懿惊得手足无措，乃下马抱二子大哭曰：「我父子三人皆死于此处矣！」',
      },
      steps: [
        { hush: 'simayi' },
        [
          { draw: 'fire1', kind: 'fire', x: 260, w: 130, flow: 1 },
          { draw: 'fire2', kind: 'fire', x: 660, w: 110, flow: 1 },
        ],
        [
          { draw: 'smoke1', kind: 'smoke', x: 260, z: 40, flow: 0.6 },
          { draw: 'smoke2', kind: 'smoke', x: 660, z: 40, flow: 0.5 },
        ],
        [
          { dress: 'simayi', costume: { mount: 'none' } },
          { dress: 'simazhao', costume: { mount: 'none' } },
        ],
        [
          { move: 'simayi', to: 450 },
          { move: 'simazhao', to: 500 },
        ],
        [
          { turn: 'simayi', facing: 1 },
          { face: 'simazhao', is: 'surprised' },
        ],
        {
          say: 'simayi',
          style: 'shout',
          text: {
            en: 'We will all die here!',
            'zh-Hant': '我哋兩父子要死喺度喇！',
            'zh-Hans': '我父子三人皆死于此处矣！',
          },
        },
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'Then, out of a clear sky, a great storm breaks. The rain puts out every flame, and Sima Yi and his son escape. Watching from the hill, Zhuge Liang sighs.',
        'zh-Hant': '點知，突然間天昏地暗，落咗場好大好大嘅雨，啲火全部淋熄晒！司馬懿兩父子即刻逃走。諸葛亮喺山上望住，嘆咗一啖氣。',
        'zh-Hans': '忽然狂风大作，黑气漫空，一声霹雳响处，骤雨倾盆。满谷之火，尽皆浇灭。司马懿大喜，与二子奋力杀出。孔明叹曰：「谋事在人，成事在天。不可强也！」',
      },
      steps: [
        { hush: 'simayi' },
        { draw: 'rain', kind: 'rain', x: 420, z: 60, w: 700, h: 260, flow: 1 },
        [
          { erase: 'fire1' },
          { erase: 'fire2' },
          { erase: 'smoke1' },
          { erase: 'smoke2' },
        ],
        [
          { face: 'simayi', is: 'happy' },
          { face: 'simazhao', is: 'happy' },
        ],
        [
          { exit: 'simayi', to: 900 },
          { exit: 'simazhao', to: 960 },
        ],
        enter('zhuge', 120, { from: -80, facing: 1 }),
        { face: 'zhuge', is: 'sad' },
        {
          say: 'zhuge',
          text: {
            en: 'Man makes the plan; heaven decides.',
            'zh-Hant': '謀事在人，成事在天。',
            'zh-Hans': '谋事在人，成事在天。不可强也！',
          },
        },
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'Zhuge Liang has worked too hard for too long, and falls ill. One autumn night he looks up at the stars, and sees that his own star is growing faint.',
        'zh-Hant': '諸葛亮成日做到好夜，太辛苦，終於病倒咗。一個秋天嘅晚上，佢望住天上啲星，見到代表自己嗰粒星，越嚟越暗……',
        'zh-Hans': '孔明自觉神思不宁，扶病出帐，仰观天文，见本命星已失其明，叹曰：「吾命在旦夕矣！」',
      },
      steps: [
        [
          { hush: 'zhuge' },
          { exit: 'zhuge', to: -80 },
          { erase: 'rain' },
        ],
        [
          { erase: 'hillL' },
          { erase: 'hillR' },
        ],
        [
          { draw: 'shu', kind: 'tent', x: 130 },
          { draw: 'moon', kind: 'moon', x: 680, z: 200 },
          { draw: 's1', kind: 'star', x: 420, z: 230 },
          { draw: 's2', kind: 'star', x: 560, z: 250 },
          { draw: 's3', kind: 'star', x: 330, z: 205 },
        ],
        enter('zhuge', 320, { from: 170, facing: 1 }),
        { turn: 'zhuge', facing: 1 },
        { play: 'zhuge', clip: 'ponder' },
        { erase: 's2' },
        { face: 'zhuge', is: 'sad' },
        {
          say: 'zhuge',
          style: 'thought',
          text: {
            en: 'My star is fading.',
            'zh-Hant': '我嗰粒星，暗咗喇……',
            'zh-Hans': '吾命在旦夕矣！',
          },
        },
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'He calls his young general Jiang Wei and tells him one last plan. That night a great red star falls from the sky, and Zhuge Liang closes his eyes for ever.',
        'zh-Hant': '佢叫年輕大將姜維嚟，教咗佢最後一條計。嗰晚，天上有一粒好大嘅紅星跌咗落嚟，諸葛亮就永遠閉埋眼，離開咗我哋。',
        'zh-Hans': '孔明唤姜维至，嘱咐退兵之计。是夜，天愁地惨，月色无光，一大星赤色，坠于营中。孔明奄然归天。',
      },
      steps: [
        { hush: 'zhuge' },
        enter('jiangwei', 470, { from: 880, facing: -1 }),
        { turn: 'jiangwei', facing: -1 },
        { draw: 'chair', kind: 'chair', x: 300 },
        { play: 'zhuge', clip: 'sit' },
        {
          say: 'zhuge',
          text: {
            en: 'When I am gone, carve a wooden me, and sit it in my carriage.',
            'zh-Hant': '我走咗之後，整個我嘅木像，放喺我架車度。',
            'zh-Hans': '吾死之后，可用木雕吾像，安于车上。',
          },
        },
        { hush: 'zhuge' },
        { face: 'jiangwei', is: 'sad' },
        { draw: 'fall', kind: 'star', x: 620, z: 270, scale: 1.4 },
        { throw: 'fall', to: 380, z: 120, h: 10, duration: 1400 },
        [
          { erase: 'fall' },
          { face: 'zhuge', is: 'sleepy' },
          { play: 'jiangwei', clip: 'kneel' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'As Shu’s army marches quietly home, Sima Yi hears that Zhuge Liang is dead, and gives chase. Suddenly the Shu army turns, drums beat, and out rolls a carriage with Zhuge Liang himself in it, fan in hand. Sima Yi gallops away in terror, and asks: is my head still on?',
        'zh-Hant': '蜀軍靜靜雞退兵，司馬懿知道諸葛亮死咗，即刻追上嚟。點知蜀軍突然掉頭，擂起戰鼓，推出一架車，車上面坐住嘅，竟然係揸住羽毛扇嘅諸葛亮！司馬懿嚇到魂飛魄散，掉頭就走，走咗好遠，仲摸吓個頭問：「我個頭仲喺唔喺度呀？」',
        'zh-Hans': '懿追至山脚下，忽然蜀兵一声炮响，喊声大震。中军数十员上将，拥出一辆四轮车来；车上端坐孔明，纶巾羽扇。懿大惊曰：「孔明尚在！」急回马便走。走了五十余里，以手摸头曰：「我有头否？」',
      },
      steps: [
        [
          { exit: 'jiangwei', to: 880 },
          { exit: 'zhuge', to: -80 },
          { erase: 'chair' },
          { erase: 'shu' },
          { erase: 'moon' },
          { erase: 's1' },
          { erase: 's3' },
        ],
        { draw: 'cart', kind: 'cart', x: 230 },
        [
          {
            enter: 'statue',
            name: { en: 'Zhuge Liang?', 'zh-Hant': '諸葛亮？', 'zh-Hans': '诸葛亮？' },
            x: 236,
            z: 4,
            face: 'calm',
            facing: 1,
            costume: CAST.zhuge.costume,
          },
          enter('jiangwei', 340, { from: -80, facing: 1, costume: { ...CAST.jiangwei.costume, gear: 'flag' } }),
        ],
        [
          { play: 'statue', clip: 'sit' },
          { turn: 'jiangwei', facing: 1 },
        ],
        enter('simayi', 620, { from: 900, facing: -1, costume: riding('simayi', { hat: 'helmet' }) }),
        { turn: 'simayi', facing: -1 },
        { face: 'simayi', is: 'surprised' },
        {
          say: 'simayi',
          style: 'shout',
          text: {
            en: 'He’s alive! A trap! Run!',
            'zh-Hant': '孔明未死！中計喇！快走！',
            'zh-Hans': '孔明尚在！',
          },
        },
        { hush: 'simayi' },
        { turn: 'simayi', facing: 1 },
        { move: 'simayi', to: 720 },
        { play: 'simayi', clip: 'think' },
        {
          say: 'simayi',
          text: {
            en: 'Is my head still on?',
            'zh-Hant': '我個頭仲喺唔喺度呀？',
            'zh-Hans': '我有头否？',
          },
        },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Only later does Sima Yi learn it was a wooden statue. People make up a saying: “A dead Zhuge Liang chased off a living Sima Yi.” Sima Yi just shakes his head. Zhuge Liang is gone, but his wisdom is remembered to this day. End of the hundred-and-fourth chapter.',
        'zh-Hant': '後來司馬懿先知道，原來車上面嗰個係木頭公仔！啲百姓就編咗句說話嚟笑佢：「死諸葛嚇走生仲達。」司馬懿都唯有搖頭。諸葛亮雖然唔喺度喇，但係佢嘅聰明，到今日大家都仲記得。今日嘅故事講到呢度，下次再講啦。',
        'zh-Hans': '后人知是木像，百姓为之谚曰：「死诸葛能走生仲达。」懿闻之，笑曰：「吾能料其生，不能料其死也！」——第一百四回完',
      },
      steps: [
        [
          { hush: 'simayi' },
          { play: 'simayi', clip: 'idle' },
          { turn: 'simayi', facing: -1 },
        ],
        { move: 'simayi', to: 660 },
        { face: 'simayi', is: 'sad' },
        {
          say: 'simayi',
          text: {
            en: 'I can outguess the living, but not the dead!',
            'zh-Hant': '我估到生人，估唔到死人呀！',
            'zh-Hans': '吾能料其生，不能料其死也！',
          },
        },
        [
          { face: 'jiangwei', is: 'happy' },
          { play: 'jiangwei', clip: 'cheer' },
        ],
      ],
    },
  ],
};
