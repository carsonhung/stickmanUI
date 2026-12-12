import type { Costume, Story } from 'stickmanui-rig';

// 三國演義 · 第一回「宴桃園豪傑三結義」, retold in nine beats. The novel is public domain; the lines
// below follow it closely in 繁中 and 简中, with an English rendering.

/** Who is who, by line alone: each brother has his own hat, beard and weapon. */
export const CAST: Record<'liu' | 'guan' | 'zhang', { name: Record<string, string>; costume: Costume }> = {
  liu: { name: { en: 'Liu Bei', 'zh-Hant': '劉備', 'zh-Hans': '刘备' }, costume: { hat: 'topknot', beard: 'whiskers' } },
  guan: { name: { en: 'Guan Yu', 'zh-Hant': '關羽', 'zh-Hans': '关羽' }, costume: { hat: 'scholar', beard: 'long' } },
  zhang: { name: { en: 'Zhang Fei', 'zh-Hant': '張飛', 'zh-Hans': '张飞' }, costume: { hat: 'band', beard: 'spiky' } },
};

export const PEACH_GARDEN_OATH: Story = {
  title: { en: 'The Oath of the Peach Garden', 'zh-Hant': '桃園結義', 'zh-Hans': '桃园结义' },
  stage: { width: 800, height: 340, groundY: 300 },
  beats: [
    {
      caption: {
        en: 'The end of the Han. Rebels rise; Zhuo county posts a call for volunteers.',
        'zh-Hant': '東漢末年，黃巾四起。涿縣張貼榜文，招募義兵。',
        'zh-Hans': '东汉末年，黄巾四起。涿县张贴榜文，招募义兵。',
      },
      steps: [
        { draw: 'notice', kind: 'sign', x: 400, w: 80, text: { en: 'Recruits', 'zh-Hant': '招兵榜', 'zh-Hans': '招兵榜' } },
        { enter: 'liu', name: CAST.liu.name, from: -60, x: 330, tone: 'accent', face: 'calm', costume: CAST.liu.costume },
        { play: 'liu', clip: 'think' },
        { face: 'liu', is: 'sad' },
        { say: 'liu', text: { en: '(sighs deeply)', 'zh-Hant': '（慨然長歎）', 'zh-Hans': '（慨然长叹）' }, style: 'thought' },
      ],
    },
    {
      caption: { en: 'A voice booms behind him.', 'zh-Hant': '隨後一人厲聲言曰——', 'zh-Hans': '随后一人厉声言曰——' },
      steps: [
        { hush: 'liu' },
        { enter: 'zhang', name: CAST.zhang.name, from: 880, x: 540, clip: 'run', face: 'angry', costume: CAST.zhang.costume },
        { play: 'zhang', clip: 'point' },
        {
          say: 'zhang',
          style: 'shout',
          text: {
            en: 'A man who will not serve his country, sighing?',
            'zh-Hant': '大丈夫不與國家出力，何故長歎？',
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
      steps: [
        { hush: 'zhang' },
        { face: 'liu', is: 'calm' },
        { play: 'liu', clip: 'shrug' },
        {
          say: 'liu',
          text: {
            en: 'I would crush the rebels and save the people, but I have not the strength.',
            'zh-Hant': '我欲破賊安民，恨力不能。',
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
              'zh-Hant': '吾頗有資財，當招募鄉勇，與公同舉大事！',
              'zh-Hans': '吾颇有资财，当招募乡勇，与公同举大事！',
            },
          },
        ],
        { face: 'liu', is: 'happy' },
      ],
    },
    {
      caption: { en: 'They go to an inn to drink on it.', 'zh-Hant': '二人同入村店中飲酒。', 'zh-Hans': '二人同入村店中饮酒。' },
      steps: [
        { hush: 'zhang' },
        { erase: 'notice' },
        [
          { move: 'liu', to: 300 },
          { move: 'zhang', to: 400 },
        ],
        { turn: 'zhang', facing: -1 },
        { draw: 'jar', kind: 'jar', x: 350 },
        { enter: 'guan', name: CAST.guan.name, from: 900, x: 600, face: 'calm', costume: CAST.guan.costume },
        {
          say: 'guan',
          style: 'shout',
          text: {
            en: 'Wine, and quick! I am off to the city to join the army.',
            'zh-Hant': '快斟酒來吃，我待趕入城去投軍！',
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
      caption: {
        en: 'Nine feet tall, a beard two feet long. Liu asks his name.',
        'zh-Hant': '身長九尺，髯長二尺。玄德邀他同坐，叩其姓名。',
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
            'zh-Hant': '吾姓關名羽，字長生，後改雲長。逃難江湖，五六年矣。',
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
      caption: {
        en: 'The next day, in the peach garden behind Zhang Fei’s farm.',
        'zh-Hant': '次日，於張飛莊後桃園中，備下烏牛白馬祭禮。',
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
      caption: {
        en: 'They burn incense, kneel twice, and swear.',
        'zh-Hant': '三人焚香再拜而說誓曰——',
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
              'zh-Hant': '不求同年同月同日生，只願同年同月同日死。',
              'zh-Hans': '不求同年同月同日生，只愿同年同月同日死。',
            },
          },
        ],
      ],
    },
    {
      caption: {
        en: 'Liu Bei is eldest, Guan Yu second, Zhang Fei the youngest.',
        'zh-Hant': '拜玄德為兄，關羽次之，張飛為弟。',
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
      caption: {
        en: 'Liu Bei takes two swords, Guan Yu his crescent glaive, Zhang Fei his serpent spear. End of the first chapter.',
        'zh-Hant': '玄德造雙股劍，雲長造青龍偃月刀，翼德造丈八點鋼矛。——第一回完',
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
