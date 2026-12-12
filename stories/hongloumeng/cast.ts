import type { Costume, Tone } from 'stickmanui-rig';

type T = Record<'en' | 'zh-Hant' | 'zh-Hans', string>;

export interface Character {
  name: T;
  /** What the novel or the household also calls them: a pen name from the poetry club, a nickname. */
  alias: T;
  /** One line on who they are. */
  note: T;
  costume: Costume;
  tone?: Tone;
}

// Line-only, so nobody is told apart by colour or a filled-in face. In a house of girls and women
// most wear a long skirt, so each has her own hairstyle, something round her neck or something in
// her hand. Keep it that way when adding someone.
export const CAST = {
  daiyu: {
    name: { en: 'Lin Daiyu', 'zh-Hant': '林黛玉', 'zh-Hans': '林黛玉' },
    alias: { en: 'the River Queen', 'zh-Hant': '瀟湘妃子', 'zh-Hans': '潇湘妃子' },
    note: {
      en: 'An orphaned girl who comes to live with her grandmother. Clever and frail; she writes the best poems and cries the most tears.',
      'zh-Hant': '自細冇咗阿媽，嚟外婆屋企住。好聰明，身子弱，詩寫得最好，眼淚都流得最多。',
      'zh-Hans': '父母双亡，寄居外祖母家。聪慧多病，才情第一，一生还泪。',
    },
    costume: { hat: 'updo', robe: 'skirt', gear: 'hanky' },
    tone: 'accent',
  },
  baoyu: {
    name: { en: 'Jia Baoyu', 'zh-Hant': '賈寶玉', 'zh-Hans': '贾宝玉' },
    alias: { en: 'the Prince of Happy Red', 'zh-Hant': '怡紅公子', 'zh-Hans': '怡红公子' },
    note: {
      en: 'Grandmother Jia’s favourite grandson, born with a piece of jade in his mouth. Loves his girl cousins; hates his lessons.',
      'zh-Hant': '一出世個口就含住一塊玉，係外婆最錫嘅孫。最鍾意同姊妹玩，最憎讀書。',
      'zh-Hans': '衔玉而生，贾母的心肝宝贝。厌读书，最喜在内帏厮混。',
    },
    costume: { hat: 'circlet', charm: 'jade' },
  },
  jiamu: {
    name: { en: 'Grandmother Jia', 'zh-Hant': '賈母', 'zh-Hans': '贾母' },
    alias: { en: 'the Old Ancestress', 'zh-Hant': '老祖宗', 'zh-Hans': '老祖宗' },
    note: {
      en: 'Head of the Jia family and Daiyu’s grandmother. Loves a laugh, a feast and her grandchildren.',
      'zh-Hant': '賈府輩分最高嘅老太太，黛玉嘅外婆。鍾意熱鬧，最錫啲孫。',
      'zh-Hans': '荣府最尊的老太君，黛玉的外祖母。爱热闹，疼儿孙。',
    },
    costume: { hat: 'matron', robe: 'skirt', gear: 'cane' },
  },
  xifeng: {
    name: { en: 'Wang Xifeng', 'zh-Hant': '王熙鳳', 'zh-Hans': '王熙凤' },
    alias: { en: 'Pepper Phoenix', 'zh-Hant': '鳳辣子', 'zh-Hans': '凤辣子' },
    note: {
      en: 'She runs the whole household: quick of tongue and quicker of mind. You hear her laugh before you see her.',
      'zh-Hant': '成個賈府都係佢管，口快，腦筋仲快。未見人，先聽到佢笑。',
      'zh-Hans': '协理荣府，机变无双。未见其人，先闻其声。',
    },
    costume: { hat: 'phoenix', robe: 'skirt' },
  },
  wangfuren: {
    name: { en: 'Lady Wang', 'zh-Hant': '王夫人', 'zh-Hans': '王夫人' },
    alias: { en: 'the Second Lady', 'zh-Hant': '二太太', 'zh-Hans': '二太太' },
    note: {
      en: 'Baoyu’s mother and Daiyu’s aunt. Quiet and devout.',
      'zh-Hant': '寶玉嘅阿媽，黛玉嘅舅母。為人安靜，信佛。',
      'zh-Hans': '宝玉之母，黛玉的舅母。吃斋念佛。',
    },
    costume: { hat: 'bun', robe: 'skirt' },
  },
  baochai: {
    name: { en: 'Xue Baochai', 'zh-Hant': '薛寶釵', 'zh-Hans': '薛宝钗' },
    alias: { en: 'the Lady of the Herb Garden', 'zh-Hant': '蘅蕪君', 'zh-Hans': '蘅芜君' },
    note: {
      en: 'A cousin, gentle and sensible, who wears a little gold lock. Even chasing butterflies with her fan, she minds her manners.',
      'zh-Hant': '另一個表姐，斯文、識諗，頸上戴住把金鎖。就算攞住把扇撲蝴蝶，都好有規矩。',
      'zh-Hans': '端庄稳重，项上挂着金锁。滴翠亭前扑蝴蝶。',
    },
    costume: { hat: 'updo', robe: 'skirt', charm: 'lock', gear: 'fan' },
  },
  tanchun: {
    name: { en: 'Jia Tanchun', 'zh-Hant': '賈探春', 'zh-Hans': '贾探春' },
    alias: { en: 'the Guest under the Plantain', 'zh-Hant': '蕉下客', 'zh-Hans': '蕉下客' },
    note: {
      en: 'Baoyu’s sharp-witted younger sister, who starts the poetry club.',
      'zh-Hant': '寶玉個妹，精明能幹，海棠詩社就係佢搞嘅。',
      'zh-Hans': '才自精明志自高，秋爽斋起海棠诗社。',
    },
    costume: { hat: 'updo', robe: 'skirt', gear: 'brush' },
  },
  liwan: {
    name: { en: 'Li Wan', 'zh-Hant': '李紈', 'zh-Hans': '李纨' },
    alias: { en: 'the Old Farmer of Paddy Sweet', 'zh-Hant': '稻香老農', 'zh-Hans': '稻香老农' },
    note: {
      en: 'Baoyu’s widowed sister-in-law, quiet and kind, who looks after the girls and judges the poetry club.',
      'zh-Hant': '寶玉嘅大嫂，守寡帶住個仔，為人好好，照顧住班妹妹，詩社就係佢做社長同評判。',
      'zh-Hans': '宝玉的寡嫂，槁木死灰一般，只知侍亲养子，陪侍小姑等针黹诵读。海棠社社长。',
    },
    costume: { hat: 'bun', robe: 'skirt', gear: 'book' },
  },
  xiangyun: {
    name: { en: 'Shi Xiangyun', 'zh-Hant': '史湘雲', 'zh-Hans': '史湘云' },
    alias: { en: 'the Old Friend of the Dawn Clouds', 'zh-Hant': '枕霞舊友', 'zh-Hans': '枕霞旧友' },
    note: {
      en: 'Grandmother Jia’s grand-niece: merry and bold, the loudest laugher, who once fell asleep among the peonies.',
      'zh-Hant': '老祖宗外家嘅孫女，爽朗，笑得最大聲，試過飲醉咗瞓喺芍藥花度。',
      'zh-Hans': '英豪阔大宽宏量，憨湘云醉眠芍药裀。',
    },
    costume: { hat: 'twinbuns', robe: 'skirt', gear: 'cup' },
  },
  qingwen: {
    name: { en: 'Qingwen', 'zh-Hant': '晴雯', 'zh-Hans': '晴雯' },
    alias: { en: 'Brave Qingwen', 'zh-Hant': '勇晴雯', 'zh-Hans': '勇晴雯' },
    note: {
      en: 'Baoyu’s maid, sharp-tongued and the best with a needle. Sick with fever, she mended his peacock cloak in one night.',
      'zh-Hant': '寶玉嘅丫鬟，口硬心軟，針線第一。病咗都通宵幫寶玉補好件雀金裘。',
      'zh-Hans': '心比天高，身为下贱。病补雀金裘。',
    },
    costume: { hat: 'twinbuns', robe: 'skirt', gear: 'needle' },
  },
  liulaolao: {
    name: { en: 'Granny Liu', 'zh-Hant': '劉姥姥', 'zh-Hans': '刘姥姥' },
    alias: { en: 'the Granny from the Country', 'zh-Hant': '鄉下婆婆', 'zh-Hans': '庄家老老' },
    note: {
      en: 'An old countrywoman visiting her grand relations, who makes the whole garden laugh until they cry.',
      'zh-Hant': '鄉下嚟嘅老婆婆，一入大觀園，搞到成班人笑到碌地。',
      'zh-Hans': '庄户人家的老妪，一进大观园，满座笑倒。',
    },
    costume: { hat: 'band', robe: 'skirt' },
  },
} satisfies Record<string, Character>;

export type CastId = keyof typeof CAST;
