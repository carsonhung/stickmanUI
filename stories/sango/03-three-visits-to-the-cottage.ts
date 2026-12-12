import type { Costume, Story } from 'stickmanui-rig';
import { CAST, type CastId } from './cast';

// 三國演義 · 第三十七、三十八回「劉玄德三顧草廬」「定三分隆中決策」, the three visits to Longzhong,
// in nine pages. 繁中 is told in Cantonese for children; 简中 follows the novel closely; English is
// a plain retelling.

const enter = (id: CastId, from: number, x: number, costume: Costume = CAST[id].costume) => ({
  enter: id,
  name: CAST[id].name,
  from,
  x,
  tone: (CAST[id] as { tone?: 'accent' }).tone,
  face: 'calm' as const,
  costume,
});

// The boy who keeps Zhuge Liang's door: child-sized, not in the cast.
const BOY = { en: 'Houseboy', 'zh-Hant': '書童', 'zh-Hans': '书童' };

export const THREE_VISITS_TO_THE_COTTAGE: Story = {
  title: { en: 'Three Visits to the Thatched Cottage', 'zh-Hant': '三顧茅廬', 'zh-Hans': '三顾茅庐' },
  stage: { width: 800, height: 340, groundY: 300 },
  music: { key: 'G', theme: [[4, 2], [3, 1], [2, 1], [1, 2], [2, 1], [0, 1], [-1, 2], [0, 2], [1, 1], [2, 3]] },
  beats: [
    {
      mood: 'calm',
      caption: {
        en: 'Liu Bei hears of a wise man living in the hills of Longzhong: the Sleeping Dragon, Zhuge Liang. The three brothers set out to find him.',
        'zh-Hant': '劉備聽人講，隆中嘅山入面，住咗個好聰明好聰明嘅人，個個都叫佢「臥龍先生」，佢個名叫諸葛亮。劉備好想請佢幫手，就帶埋兩個弟弟，行咗好遠好遠嘅路去搵佢。',
        'zh-Hans': '玄德闻水镜先生言：卧龙、凤雏，两人得一，可安天下。遂同关、张来隆中，访诸葛孔明。',
      },
      steps: [
        { draw: 'cottage', kind: 'cottage', x: 610 },
        [
          { draw: 'tree1', kind: 'tree', x: 750, scale: 1.2 },
          { draw: 'bush1', kind: 'bush', x: 60 },
        ],
        [
          enter('liu', -60, 380),
          enter('guan', -160, 260),
          enter('zhang', -260, 150),
        ],
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'A boy answers the gate. The master went out this morning, and no one knows when he will be back.',
        'zh-Hant': '劉備好有禮貌噉喺門口叫人，出嚟嘅係個細路書童。點知書童話：「先生今朝一早出咗去，唔知幾時返嚟喎。」劉備好失望，唯有返屋企先。',
        'zh-Hans': '玄德亲叩柴门，一童出问。童子曰：「先生今早少出。」「归期亦不定。」玄德惆怅不已。',
      },
      steps: [
        { move: 'liu', to: 470 },
        { play: 'liu', clip: 'bow' },
        { enter: 'boy', name: BOY, from: 610, x: 540, scale: 0.68, face: 'calm', facing: -1, costume: { hat: 'topknot' } },
        { say: 'boy', text: { en: 'The master is out today.', 'zh-Hant': '先生今朝出咗去喇。', 'zh-Hans': '先生今早少出。' } },
        { face: 'liu', is: 'sad' },
      ],
    },
    {
      mood: 'sad',
      caption: {
        en: 'Days later, in heavy snow, they come again. Again he is out.',
        'zh-Hant': '過咗幾日，落緊好大好大嘅雪，劉備又去第二次。啲雪落到成地白晒，點知諸葛亮又唔喺屋企。張飛凍到騰騰震，發晒脾氣。',
        'zh-Hans': '时值隆冬，天气严寒，彤云密布。玄德冒雪再往，先生又不在。',
      },
      steps: [
        { hush: 'boy' },
        [
          { draw: 'snow1', kind: 'snow', x: 160 },
          { draw: 'snow2', kind: 'snow', x: 400 },
          { draw: 'snow3', kind: 'snow', x: 680 },
        ],
        { say: 'boy', text: { en: 'He went out again.', 'zh-Hant': '先生又出咗去喇。', 'zh-Hans': '先生又出外闲游去了。' } },
        { hush: 'boy' },
        { face: 'zhang', is: 'angry' },
        {
          say: 'zhang',
          style: 'shout',
          text: {
            en: 'It’s freezing! Why chase a man who is never home? Let’s go back!',
            'zh-Hant': '咁凍仲要嚟搵個唔喺屋企嘅人？返去啦！',
            'zh-Hans': '天寒地冻，岂宜远见无益之人乎！不如回新野以避风雪。',
          },
        },
      ],
    },
    {
      mood: 'calm',
      caption: {
        en: 'In spring they come a third time. This time he is home, asleep in his hall. Liu Bei will not let anyone wake him.',
        'zh-Hant': '到咗春天，劉備第三次去。今次諸葛亮終於喺屋企喇！不過佢喺草堂度瞓緊晏覺。劉備話：「唔好嘈醒佢，我喺度等。」佢就企喺門口，一直等、一直等。',
        'zh-Hans': '新春，玄德第三番往隆中。童子曰：「今日先生虽在家，但今在草堂上昼寝未醒。」玄德曰：「既如此，且休通报。」拱立阶下。',
      },
      steps: [
        { hush: 'zhang' },
        [
          { erase: 'snow1' },
          { erase: 'snow2' },
          { erase: 'snow3' },
          { face: 'zhang', is: 'calm' },
        ],
        [
          { draw: 'flower1', kind: 'flower', x: 90 },
          { draw: 'flower2', kind: 'flower', x: 320 },
          { draw: 'stool', kind: 'box', x: 646, w: 26, h: 22 },
        ],
        { enter: 'zhuge', name: CAST.zhuge.name, x: 640, face: 'sleepy', facing: -1, costume: CAST.zhuge.costume, clip: 'sit' },
        { draw: 'zzz', kind: 'zzz', x: 612, z: 52 },
        { say: 'boy', text: { en: 'He is asleep.', 'zh-Hant': '先生瞓緊覺。', 'zh-Hans': '先生昼寝未醒。' } },
        { hush: 'boy' },
        { face: 'liu', is: 'calm' },
        { say: 'liu', text: { en: 'Don’t wake him. I’ll wait.', 'zh-Hant': '唔好嘈醒佢，我等。', 'zh-Hans': '既如此，且休通报。' } },
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Hours pass. Zhang Fei loses his temper, and Guan Yu holds him back.',
        'zh-Hant': '等咗好耐好耐，張飛終於忍唔住喇，話要去屋後面放火！好彩二哥關羽一手拉住佢。',
        'zh-Hans': '张飞大怒曰：「这先生如何傲慢！见我哥哥侍立阶下，他竟高卧，推睡不起！」云长再三劝住。',
      },
      steps: [
        { hush: 'liu' },
        { face: 'zhang', is: 'angry' },
        { play: 'zhang', clip: 'point' },
        {
          say: 'zhang',
          style: 'shout',
          text: {
            en: 'I’ll set fire to his house and see if he gets up then!',
            'zh-Hant': '等我去後面放把火，睇佢起唔起身！',
            'zh-Hans': '等我去屋后放一把火，看他起不起！',
          },
        },
        { hush: 'zhang' },
        { move: 'zhang', to: 300, clip: 'run' },
        { move: 'guan', to: 250, clip: 'run' },
        { play: 'guan', clip: 'push' },
        { say: 'guan', text: { en: 'Third brother! No!', 'zh-Hant': '三弟！唔好！', 'zh-Hans': '三弟休得无礼！' } },
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'At last Zhuge Liang wakes, and says a little poem to himself.',
        'zh-Hant': '終於，諸葛亮醒喇。佢伸個懶腰，自己吟咗首詩。意思即係話：「人生好似發夢咁，邊個最早醒呢？春天瞓得好舒服，窗外面嘅太陽慢慢行。」',
        'zh-Hans': '良久，先生翻身将起，口吟诗曰——',
      },
      steps: [
        [
          { hush: 'guan' },
          { face: 'zhang', is: 'calm' },
          { exit: 'boy', to: 610 },
        ],
        [
          { move: 'zhang', to: 150 },
          { move: 'guan', to: 260 },
        ],
        { erase: 'zzz' },
        { face: 'zhuge', is: 'calm' },
        {
          say: 'zhuge',
          text: {
            en: 'Who wakes first from the great dream? I have always known. My spring sleep in the straw hall was long; outside, the sun goes slowly.',
            'zh-Hant': '大夢誰先覺？平生我自知。草堂春睡足，窗外日遲遲。',
            'zh-Hans': '大梦谁先觉？平生我自知。草堂春睡足，窗外日迟迟。',
          },
        },
      ],
    },
    {
      mood: 'mystery',
      caption: {
        en: 'They talk at last. On a map he shows how the land will split in three, and where Liu Bei can make his stand.',
        'zh-Hant': '兩個人終於見面喇。諸葛亮攞出張地圖，話：「北邊畀曹操，東邊畀孫權，你就去西邊，三個人分天下。」劉備聽完，好似突然睇得好清楚噉。',
        'zh-Hans': '孔明命童子取出画一轴，挂于中堂，指谓玄德曰：此西川五十四州之图也。',
      },
      steps: [
        { hush: 'zhuge' },
        { move: 'zhuge', to: 590 },
        { move: 'liu', to: 420 },
        { draw: 'map', kind: 'map', x: 505, scale: 0.9 },
        { play: 'zhuge', clip: 'point' },
        {
          say: 'zhuge',
          text: {
            en: 'Let Cao Cao have the north, and Sun Quan the south…',
            'zh-Hant': '北讓曹操佔天時，南讓孫權佔地利……',
            'zh-Hans': '北让曹操占天时，南让孙权占地利……',
          },
        },
        { hush: 'zhuge' },
        { say: 'zhuge', text: { en: '…and you shall have the people’s hearts.', 'zh-Hant': '將軍可佔人和。', 'zh-Hans': '将军可占人和。' } },
        { face: 'liu', is: 'surprised' },
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Liu Bei bows and begs him, with tears, to come. Zhuge Liang agrees.',
        'zh-Hant': '劉備喊住同佢講：「先生你唔出嚟幫手，天下咁多百姓點算呀？」諸葛亮見佢咁有誠意，就答應咗佢。',
        'zh-Hans': '玄德泣曰：「先生不出，如苍生何！」孔明见其意甚诚，乃曰：「将军既不相弃，愿效犬马之劳。」',
      },
      steps: [
        { hush: 'zhuge' },
        { erase: 'map' },
        { face: 'liu', is: 'sad' },
        { play: 'liu', clip: 'bow' },
        {
          say: 'liu',
          text: {
            en: 'If you will not come, what will become of the people?',
            'zh-Hant': '先生唔出山，天下百姓點算呀？',
            'zh-Hans': '先生不出，如苍生何！',
          },
        },
        { hush: 'liu' },
        { play: 'zhuge', clip: 'bow' },
        {
          say: 'zhuge',
          text: {
            en: 'If you will have me, I will serve you.',
            'zh-Hant': '將軍唔嫌棄，亮願意幫手。',
            'zh-Hans': '将军既不相弃，愿效犬马之劳。',
          },
        },
        { face: 'liu', is: 'happy' },
      ],
    },
    {
      mood: 'triumph',
      caption: {
        en: 'So the Sleeping Dragon leaves his cottage. From this day, Liu Bei has the wisest adviser of all. End of the thirty-eighth chapter.',
        'zh-Hant': '就係咁，臥龍先生行出咗佢間茅屋。由呢日開始，劉備身邊多咗個全世界最叻嘅軍師。你話，三次都唔放棄，係咪好有誠意呢？今日個故事講到呢度，下次再講啦。',
        'zh-Hans': '次日，孔明随玄德出山。——第三十八回完',
      },
      steps: [
        { hush: 'zhuge' },
        [
          { face: 'zhuge', is: 'happy' },
          { face: 'guan', is: 'happy' },
          { face: 'zhang', is: 'happy' },
        ],
        [
          { move: 'zhuge', to: 470 },
          { move: 'liu', to: 360 },
          { move: 'guan', to: 250 },
          { move: 'zhang', to: 150 },
        ],
        [
          { turn: 'zhuge', facing: 0 },
          { turn: 'liu', facing: 0 },
          { turn: 'guan', facing: 0 },
          { turn: 'zhang', facing: 0 },
        ],
      ],
    },
  ],
};
