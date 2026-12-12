import type { Story } from 'stickmanui-rig';
import { CAST } from './cast';

// 三國演義 · 第一回「宴桃園豪傑三結義」, retold in nine beats. The novel is public domain.
// 繁中 is told in Cantonese, as a Hong Kong parent tells it to a child; 简中 follows the novel
// closely; English is a plain retelling.

export const PEACH_GARDEN_OATH: Story = {
  title: { en: 'The Oath of the Peach Garden', 'zh-Hant': '桃園結義', 'zh-Hans': '桃园结义' },
  stage: { width: 800, height: 340, groundY: 300 },
  music: { key: 'F', theme: [[0, 1], [2, 1], [4, 2], [5, 1], [4, 1], [2, 2], [1, 1], [2, 1], [4, 1], [2, 1], [0, 4]] },
  beats: [
    {
      mood: 'sad',
      caption: {
        en: 'The end of the Han. Rebels rise; Zhuo county posts a call for volunteers.',
        'zh-Hant': '好耐好耐以前，有個好大嘅國家叫漢朝。嗰陣周圍都有壞人搞事，大家都好驚。有一日，城門口貼咗張大告示：「招兵呀！想保護大家嘅，快啲嚟報名！」有個叔叔叫劉備，睇完之後，就好大聲噉嘆咗一啖氣。',
        'zh-Hans': '东汉末年，黄巾四起。涿县张贴榜文，招募义兵。',
      },
      steps: [
        { draw: 'notice', kind: 'sign', x: 400, w: 80, text: { en: 'Recruits', 'zh-Hant': '招兵榜', 'zh-Hans': '招兵榜' } },
        { enter: 'liu', name: CAST.liu.name, from: -60, x: 330, tone: CAST.liu.tone, face: 'calm', costume: { ...CAST.liu.costume, gear: 'none', gearB: 'none' } },
        { play: 'liu', clip: 'think' },
        { face: 'liu', is: 'sad' },
        { say: 'liu', text: { en: '(sighs deeply)', 'zh-Hant': '（唉……）', 'zh-Hans': '（慨然长叹）' }, style: 'thought' },
      ],
    },
    {
      mood: 'comic',
      caption: { en: 'A voice booms behind him.', 'zh-Hant': '點知佢背後，突然有把好大好大嘅聲——', 'zh-Hans': '随后一人厉声言曰——' },
      steps: [
        { hush: 'liu' },
        { enter: 'zhang', name: CAST.zhang.name, from: 880, x: 540, clip: 'run', face: 'angry', costume: { ...CAST.zhang.costume, gear: 'none' } },
        { play: 'zhang', clip: 'point' },
        {
          say: 'zhang',
          style: 'shout',
          text: {
            en: 'A man who will not serve his country, sighing?',
            'zh-Hant': '男子漢唔去幫國家出力，喺度唉聲嘆氣做乜嘢呀？',
            'zh-Hans': '大丈夫不与国家出力，何故长叹？',
          },
        },
        [
          { play: 'liu', clip: 'idle' },
          { face: 'liu', is: 'surprised' },
        ],
      ],
    },
    {
      mood: 'comic',
      caption: {
        en: 'Liu Bei turns round: a big man with a beard as bristly as a hedgehog. His name is Zhang Fei.',
        'zh-Hant': '劉備轉頭一望，係個好大隻嘅人，啲鬍鬚好似箭豬咁周圍企。佢個名叫張飛。',
        'zh-Hans': '刘备回头一看，是个高大的汉子，胡子像刺猬一样根根竖起。他叫张飞。',
      },
      steps: [
        { hush: 'zhang' },
        { face: 'liu', is: 'calm' },
        { play: 'liu', clip: 'shrug' },
        {
          say: 'liu',
          text: {
            en: 'I would crush the rebels and save the people, but I have not the strength.',
            'zh-Hant': '我好想趕走啲壞人，保護大家，不過我一個人唔夠力呀。',
            'zh-Hans': '我欲破贼安民，恨力不能。',
          },
        },
        { wait: 1400 },
        { hush: 'liu' },
        [
          { face: 'zhang', is: 'happy' },
          { play: 'zhang', clip: 'cheer' },
          {
            say: 'zhang',
            text: {
              en: 'I have money enough. Let us raise men together!',
              'zh-Hant': '我有錢！我哋一齊招多啲人，一齊去打壞人！',
              'zh-Hans': '吾颇有资财，当招募乡勇，与公同举大事！',
            },
          },
        ],
        { face: 'liu', is: 'happy' },
      ],
    },
    {
      mood: 'warm',
      caption: { en: 'They go to an inn to drink on it.', 'zh-Hant': '兩個人越傾越開心，就走咗去一間小酒館，飲杯嘢慢慢傾。', 'zh-Hans': '二人同入村店中饮酒。' },
      steps: [
        { hush: 'zhang' },
        { erase: 'notice' },
        [
          { move: 'liu', to: 300 },
          { move: 'zhang', to: 400 },
        ],
        { turn: 'zhang', facing: -1 },
        { draw: 'jar', kind: 'jar', x: 350 },
        { enter: 'guan', name: CAST.guan.name, from: 900, x: 600, face: 'calm', costume: { ...CAST.guan.costume, gear: 'none' } },
        {
          say: 'guan',
          style: 'shout',
          text: {
            en: 'Wine, and quick! I am off to the city to join the army.',
            'zh-Hant': '老闆，快啲倒碗酒畀我！我飲完就要入城當兵㗎喇！',
            'zh-Hans': '快斟酒来吃，我待赶入城去投军！',
          },
        },
        [
          { turn: 'zhang', facing: 1 },
          { face: 'liu', is: 'surprised' },
          { face: 'zhang', is: 'surprised' },
        ],
      ],
    },
    {
      mood: 'heroic',
      caption: {
        en: 'Nine feet tall, a beard two feet long. Liu asks his name.',
        'zh-Hant': '嘩，你睇吓呢個人，好高好高，把鬍鬚長到落心口！劉備就請佢一齊坐，問佢叫咩名。',
        'zh-Hans': '身长九尺，髯长二尺。玄德邀他同坐，叩其姓名。',
      },
      steps: [
        { hush: 'guan' },
        [
          { face: 'liu', is: 'calm' },
          { face: 'zhang', is: 'calm' },
        ],
        { play: 'guan', clip: 'salute' },
        {
          say: 'guan',
          text: {
            en: 'My name is Guan Yu. I have been on the run five years.',
            'zh-Hant': '我叫關羽，大家叫我雲長。我喺外面流浪咗五六年喇。',
            'zh-Hans': '吾姓关名羽，字长生，后改云长。逃难江湖，五六年矣。',
          },
        },
        { wait: 1200 },
        [
          { play: 'liu', clip: 'salute' },
          { play: 'zhang', clip: 'salute' },
        ],
      ],
    },
    {
      mood: 'calm',
      caption: {
        en: 'The next day, in the peach garden behind Zhang Fei’s farm.',
        'zh-Hant': '第二日，張飛屋企後面有個桃花園，啲桃花開到成棵樹都係。佢哋喺度擺好張香案……',
        'zh-Hans': '次日，于张飞庄后桃园中，备下乌牛白马祭礼。',
      },
      steps: [
        { hush: 'guan' },
        { erase: 'jar' },
        [
          { draw: 'peach1', kind: 'peach', x: 110, scale: 1.3 },
          { draw: 'peach2', kind: 'peach', x: 720, scale: 1.15 },
          { draw: 'altar', kind: 'altar', x: 640 },
        ],
        [
          { move: 'liu', to: 500 },
          { move: 'guan', to: 420 },
          { move: 'zhang', to: 340 },
        ],
        [
          { turn: 'guan', facing: 1 },
          { turn: 'liu', facing: 1 },
          { turn: 'zhang', facing: 1 },
        ],
      ],
    },
    {
      mood: 'heroic',
      caption: {
        en: 'They burn incense, kneel twice, and swear.',
        'zh-Hant': '三個人一齊跪低，點起香，講咗一句好重要嘅說話——',
        'zh-Hans': '三人焚香再拜而说誓曰——',
      },
      steps: [
        [
          { play: 'liu', clip: 'kneel' },
          { play: 'guan', clip: 'kneel' },
          { play: 'zhang', clip: 'kneel' },
          { draw: 'petal1', kind: 'petal', x: 130, z: 110 },
          { draw: 'petal2', kind: 'petal', x: 700, z: 100 },
        ],
        [
          { throw: 'petal1', to: 250, h: 10, duration: 2.4 },
          { throw: 'petal2', to: 590, h: 6, duration: 2.6 },
          {
            say: 'liu',
            accent: true,
            text: {
              en: 'We ask not to be born on the same day, but to die on the same day.',
              'zh-Hant': '不求同年同月同日生，只願同年同月同日死！',
              'zh-Hans': '不求同年同月同日生，只愿同年同月同日死。',
            },
          },
        ],
      ],
    },
    {
      mood: 'warm',
      caption: {
        en: 'Liu Bei is eldest, Guan Yu second, Zhang Fei the youngest.',
        'zh-Hant': '意思即係話：我哋唔係同一日出世，但以後無論有咩事，都會一齊面對。劉備做大哥，關羽做二哥，張飛最細，做三弟。',
        'zh-Hans': '拜玄德为兄，关羽次之，张飞为弟。',
      },
      steps: [
        { hush: 'liu' },
        [
          { play: 'liu', clip: 'idle' },
          { play: 'guan', clip: 'idle' },
          { play: 'zhang', clip: 'idle' },
          { dress: 'liu', costume: { gear: 'cup' } },
          { dress: 'guan', costume: { gear: 'cup' } },
          { dress: 'zhang', costume: { gear: 'cup' } },
        ],
        [
          { turn: 'liu', facing: 0 },
          { turn: 'guan', facing: 0 },
          { turn: 'zhang', facing: 0 },
          { face: 'liu', is: 'happy' },
          { face: 'guan', is: 'happy' },
          { face: 'zhang', is: 'happy' },
        ],
        [
          { play: 'liu', clip: 'toast' },
          { play: 'guan', clip: 'toast' },
          { play: 'zhang', clip: 'toast' },
          { say: 'zhang', style: 'shout', text: { en: 'Brothers!', 'zh-Hant': '大哥！二哥！', 'zh-Hans': '大哥！二哥！' } },
        ],
      ],
    },
    {
      mood: 'triumph',
      caption: {
        en: 'Liu Bei takes two swords, Guan Yu his crescent glaive, Zhang Fei his serpent spear. End of the first chapter.',
        'zh-Hant': '佢哋仲打好咗兵器：大哥兩把劍，二哥一把好大嘅青龍偃月刀，三弟一支彎彎曲曲嘅蛇矛。三兄弟嘅故事，就係咁開始㗎喇！下一本書，我哋再講。',
        'zh-Hans': '玄德造双股剑，云长造青龙偃月刀，翼德造丈八点钢矛。——第一回完',
      },
      steps: [
        { hush: 'zhang' },
        [
          { dress: 'liu', costume: { gear: 'sword', gearB: 'sword' } },
          { dress: 'guan', costume: { gear: 'glaive' } },
          { dress: 'zhang', costume: { gear: 'spear' } },
          { play: 'liu', clip: 'guard' },
          { play: 'guan', clip: 'guard' },
          { play: 'zhang', clip: 'guard' },
        ],
        { wait: 600 },
        [
          { turn: 'liu', facing: 1 },
          { turn: 'guan', facing: 1 },
          { turn: 'zhang', facing: 1 },
          { play: 'guan', clip: 'strike' },
          { play: 'zhang', clip: 'strike' },
          { play: 'liu', clip: 'strike' },
        ],
      ],
    },
  ],
};
