import type { Costume, Tone } from 'stickmanui-rig';

type T = Record<'en' | 'zh-Hant' | 'zh-Hans', string>;

export interface Character {
  name: T;
  /** Courtesy name (字), the way the novel often calls them. */
  style: T;
  /** One line on who they are. */
  note: T;
  costume: Costume;
  tone?: Tone;
}

// Line-only, so nobody is told apart by colour or a filled-in face: each character has their own
// mix of hat, beard and weapon. Keep it that way when adding someone.
export const CAST = {
  liu: {
    name: { en: 'Liu Bei', 'zh-Hant': '劉備', 'zh-Hans': '刘备' },
    style: { en: 'Xuande', 'zh-Hant': '玄德', 'zh-Hans': '玄德' },
    note: {
      en: 'A distant kinsman of the Han emperors, selling straw sandals. Kind, patient, and loved for it.',
      'zh-Hant': '漢室宗親，織蓆販屨為生。寬厚仁德，人心所歸。',
      'zh-Hans': '汉室宗亲，织席贩屦为生。宽厚仁德，人心所归。',
    },
    costume: { hat: 'topknot', beard: 'whiskers', gear: 'sword', gearB: 'sword' },
    tone: 'accent',
  },
  guan: {
    name: { en: 'Guan Yu', 'zh-Hant': '關羽', 'zh-Hans': '关羽' },
    style: { en: 'Yunchang', 'zh-Hant': '雲長', 'zh-Hans': '云长' },
    note: {
      en: 'Nine feet tall with a beard two feet long. Loyal to the end, with his crescent glaive.',
      'zh-Hant': '身長九尺，髯長二尺。義薄雲天，手提青龍偃月刀。',
      'zh-Hans': '身长九尺，髯长二尺。义薄云天，手提青龙偃月刀。',
    },
    costume: { hat: 'scholar', beard: 'long', gear: 'glaive' },
  },
  zhang: {
    name: { en: 'Zhang Fei', 'zh-Hant': '張飛', 'zh-Hans': '张飞' },
    style: { en: 'Yide', 'zh-Hant': '翼德', 'zh-Hans': '翼德' },
    note: {
      en: 'A butcher with a voice like thunder and a temper to match. Wields the eighteen-foot serpent spear.',
      'zh-Hant': '豹頭環眼，燕頷虎鬚，聲若巨雷。使丈八蛇矛。',
      'zh-Hans': '豹头环眼，燕颔虎须，声若巨雷。使丈八蛇矛。',
    },
    costume: { hat: 'band', beard: 'spiky', gear: 'spear' },
  },
  zhuge: {
    name: { en: 'Zhuge Liang', 'zh-Hant': '諸葛亮', 'zh-Hans': '诸葛亮' },
    style: { en: 'Kongming', 'zh-Hant': '孔明', 'zh-Hans': '孔明' },
    note: {
      en: 'The Sleeping Dragon. A strategist who reads wind and minds, never without his feather fan.',
      'zh-Hant': '臥龍先生。羽扇綸巾，神機妙算。',
      'zh-Hans': '卧龙先生。羽扇纶巾，神机妙算。',
    },
    costume: { hat: 'scholar', beard: 'whiskers', gear: 'fan' },
  },
  zhao: {
    name: { en: 'Zhao Yun', 'zh-Hant': '趙雲', 'zh-Hans': '赵云' },
    style: { en: 'Zilong', 'zh-Hant': '子龍', 'zh-Hans': '子龙' },
    note: {
      en: 'A young general, brave all through. Rode alone through Cao Cao’s army to save Liu Bei’s son.',
      'zh-Hant': '一身是膽。長坂坡單騎救主。',
      'zh-Hans': '一身是胆。长坂坡单骑救主。',
    },
    costume: { hat: 'helmet', beard: 'none', gear: 'spear' },
  },
  cao: {
    name: { en: 'Cao Cao', 'zh-Hant': '曹操', 'zh-Hans': '曹操' },
    style: { en: 'Mengde', 'zh-Hant': '孟德', 'zh-Hans': '孟德' },
    note: {
      en: 'Chancellor of the Han, poet and general. A hero to some, a usurper to others.',
      'zh-Hant': '治世之能臣，亂世之奸雄。挾天子以令諸侯。',
      'zh-Hans': '治世之能臣，乱世之奸雄。挟天子以令诸侯。',
    },
    costume: { hat: 'crown', beard: 'whiskers', gear: 'sword' },
  },
  sun: {
    name: { en: 'Sun Quan', 'zh-Hant': '孫權', 'zh-Hans': '孙权' },
    style: { en: 'Zhongmou', 'zh-Hant': '仲謀', 'zh-Hans': '仲谋' },
    note: {
      en: 'Lord of the lands south of the Yangtze, holding what his father and brother won.',
      'zh-Hant': '坐領江東，承父兄基業。',
      'zh-Hans': '坐领江东，承父兄基业。',
    },
    costume: { hat: 'crown', beard: 'spiky', gear: 'flag' },
  },
  zhou: {
    name: { en: 'Zhou Yu', 'zh-Hant': '周瑜', 'zh-Hans': '周瑜' },
    style: { en: 'Gongjin', 'zh-Hant': '公瑾', 'zh-Hans': '公瑾' },
    note: {
      en: 'Wu’s young commander, musician and tactician, who set the river on fire at Red Cliffs.',
      'zh-Hant': '東吳都督，雅量高致。赤壁一把火。',
      'zh-Hans': '东吴都督，雅量高致。赤壁一把火。',
    },
    costume: { hat: 'topknot', beard: 'none', gear: 'sword' },
  },
  lusu: {
    name: { en: 'Lu Su', 'zh-Hant': '魯肅', 'zh-Hans': '鲁肃' },
    style: { en: 'Zijing', 'zh-Hant': '子敬', 'zh-Hans': '子敬' },
    note: {
      en: 'Wu’s kind, honest adviser, forever caught between Zhou Yu and Zhuge Liang.',
      'zh-Hant': '東吳忠厚長者，夾喺周瑜同孔明中間。',
      'zh-Hans': '东吴忠厚长者，夹在周瑜与孔明之间。',
    },
    costume: { hat: 'crown', beard: 'long', gear: 'none' },
  },
  huanggai: {
    name: { en: 'Huang Gai', 'zh-Hant': '黃蓋', 'zh-Hans': '黄盖' },
    style: { en: 'Gongfu', 'zh-Hant': '公覆', 'zh-Hans': '公覆' },
    note: {
      en: 'An old general of Wu who took a beating to fool Cao Cao, then sailed the fire boats in.',
      'zh-Hant': '東吳老將。苦肉計，周瑜打黃蓋，一個願打，一個願捱。',
      'zh-Hans': '东吴老将。苦肉计，周瑜打黄盖，一个愿打，一个愿挨。',
    },
    costume: { hat: 'helmet', beard: 'long', gear: 'sword' },
  },
  pangtong: {
    name: { en: 'Pang Tong', 'zh-Hant': '龐統', 'zh-Hans': '庞统' },
    style: { en: 'Shiyuan', 'zh-Hant': '士元', 'zh-Hans': '士元' },
    note: {
      en: 'The Fledgling Phoenix, as wise as the Sleeping Dragon, who talked Cao Cao into chaining his fleet.',
      'zh-Hant': '鳳雛先生。臥龍鳳雛，得一可安天下。',
      'zh-Hans': '凤雏先生。卧龙凤雏，得一可安天下。',
    },
    costume: { hat: 'scholar', beard: 'spiky', gear: 'none' },
  },
  simayi: {
    name: { en: 'Sima Yi', 'zh-Hant': '司馬懿', 'zh-Hans': '司马懿' },
    style: { en: 'Zhongda', 'zh-Hant': '仲達', 'zh-Hans': '仲达' },
    note: {
      en: 'Wei’s cautious commander, Zhuge Liang’s great rival, who never takes a risk he can see.',
      'zh-Hant': '魏國大都督，孔明一生嘅對手。做事小心，從來唔冒險。',
      'zh-Hans': '魏国大都督，孔明一生的对手。用兵谨慎，从不弄险。',
    },
    costume: { hat: 'helmet', beard: 'whiskers', gear: 'sword' },
  },
  jiangwei: {
    name: { en: 'Jiang Wei', 'zh-Hant': '姜維', 'zh-Hans': '姜维' },
    style: { en: 'Boyue', 'zh-Hant': '伯約', 'zh-Hans': '伯约' },
    note: {
      en: 'Zhuge Liang’s pupil and heir, the young general who carried out his last plan.',
      'zh-Hant': '孔明嘅徒弟，接佢班嘅年輕大將。',
      'zh-Hans': '孔明传人，继其遗志的年轻大将。',
    },
    costume: { hat: 'helmet', beard: 'none', gear: 'spear' },
  },
  simazhao: {
    name: { en: 'Sima Zhao', 'zh-Hant': '司馬昭', 'zh-Hans': '司马昭' },
    style: { en: 'Zishang', 'zh-Hant': '子上', 'zh-Hans': '子上' },
    note: {
      en: 'Sima Yi’s bold younger son.',
      'zh-Hant': '司馬懿個仔，膽子大過佢老豆。',
      'zh-Hans': '司马懿次子，胆大敢言。',
    },
    costume: { hat: 'helmet', beard: 'none', gear: 'spear' },
  },
  lu: {
    name: { en: 'Lü Bu', 'zh-Hant': '呂布', 'zh-Hans': '吕布' },
    style: { en: 'Fengxian', 'zh-Hant': '奉先', 'zh-Hans': '奉先' },
    note: {
      en: 'The fiercest warrior of his age, with pheasant plumes and a sky-piercing halberd. Trusted by no one.',
      'zh-Hant': '人中呂布，馬中赤兔。頭戴雉雞翎，手持方天畫戟。',
      'zh-Hans': '人中吕布，马中赤兔。头戴雉鸡翎，手持方天画戟。',
    },
    costume: { hat: 'plumes', beard: 'none', gear: 'halberd' },
  },
} satisfies Record<string, Character>;

export type CastId = keyof typeof CAST;
