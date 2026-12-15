// Names for every piece the rig can draw, so the playground can offer all of them: props, costume
// pieces, clips and music moods, in English, 繁中 (Cantonese) and 简中. A key already in i18n.ts
// wins over the one here.

type Three = [en: string, hant: string, hans: string];

export const KIT_LABELS: Record<string, Three> = {
  // The link to the storyboard page.
  storyboardLink: ['Make a storyboard →', '整分鏡 →', '制作分镜 →'],
  // Playground headings and buttons.
  costumeParts: ['Or dress piece by piece', '或者逐件着', '或者逐件穿'],
  hat: ['Hat or hair', '帽 / 髮型', '帽子 / 发型'],
  beard: ['Beard', '鬚', '胡子'],
  robe: ['Robe', '衫', '衣服'],
  charm: ['At the neck', '頸上', '颈上'],
  gearF: ['In the front hand', '前手拎住', '前手拿着'],
  gearB: ['In the back hand', '後手拎住', '后手拿着'],
  mount: ['Riding', '騎', '骑'],
  propsHint: ['Every prop in the rig. Tap one to put it on the stage; tap again to take it off.', '個 rig 入面所有道具。撳一下就擺上台，再撳就攞走。', 'rig 里的所有道具。点一下放上舞台，再点一下拿走。'],
  clearProps: ['Clear the stage', '清晒個台', '清空舞台'],
  musicHead: ['Music', '配樂', '配乐'],
  musicHint: ['Ten moods in a Chinese-opera band: erhu, dizi, zheng and percussion. Tap one to hear it.', '十種心情，用戲班嘅二胡、笛子、古箏同鑼鼓。撳一下就聽到。', '十种情绪，戏班的二胡、笛子、古筝和锣鼓。点一下就能听到。'],
  musicStop: ['Stop', '停', '停止'],
  verseHead: ['Poem on the picture', '詩寫喺畫上面', '诗写在画上'],
  verseOn: ['Write a poem', '寫首詩上去', '题一首诗'],
  verseText: [
    'Before my bed, the bright moonlight —\nI wonder if it is frost on the ground.\nI lift my head to the bright moon,\nlower it, and think of home.',
    '床前明月光\n疑是地上霜\n舉頭望明月\n低頭思故鄉',
    '床前明月光\n疑是地上霜\n举头望明月\n低头思故乡',
  ],
  none: ['None', '冇', '无'],

  // Clips added since the first playground.
  clip_weep: ['Weep', '喊', '哭泣'], clip_dig: ['Dig', '掘地', '挖土'], clip_pluck: ['Pluck', '彈琴', '弹琴'],
  clip_listen: ['Listen', '聽', '倾听'], clip_ponder: ['Ponder', '諗嘢', '沉思'], clip_thrust: ['Thrust', '刺', '刺'],
  clip_parry: ['Parry', '擋', '格挡'],

  // Music moods.
  mood_calm: ['Calm', '平靜', '平静'], mood_warm: ['Warm', '溫暖', '温暖'], mood_mystery: ['Mystery', '神秘', '神秘'],
  mood_tense: ['Tense', '緊張', '紧张'], mood_march: ['March', '行軍', '行军'], mood_battle: ['Battle', '打仗', '交战'],
  mood_heroic: ['Heroic', '英雄', '英雄'], mood_sad: ['Sad', '傷心', '悲伤'], mood_comic: ['Comic', '搞笑', '诙谐'],
  mood_triumph: ['Triumph', '大勝', '凯旋'],

  // Hats and hairstyles.
  hat_none: ['None', '冇', '无'], hat_topknot: ['Topknot', '髻', '发髻'], hat_scholar: ['Scholar’s cap', '綸巾', '纶巾'],
  hat_crown: ['Crown', '冠', '冠'], hat_helmet: ['Helmet', '頭盔', '头盔'], hat_band: ['Headband', '頭巾', '头巾'],
  hat_plumes: ['Plumes', '雉雞翎', '雉鸡翎'], hat_bun: ['Hair bun', '婦人髻', '妇人髻'], hat_updo: ['Updo', '盤髮', '盘发'],
  hat_twinbuns: ['Twin buns', '孖髻', '双髻'], hat_phoenix: ['Phoenix pins', '鳳釵', '凤钗'], hat_circlet: ['Gold circlet', '金冠', '金冠'],
  hat_matron: ['Matron’s bun', '老太太髻', '老太太髻'], hat_blossoms: ['Head of flowers', '一頭花', '满头花'],

  beard_none: ['None', '冇', '无'], beard_long: ['Long', '長鬚', '长须'], beard_spiky: ['Spiky', '虎鬚', '虎须'], beard_whiskers: ['Whiskers', '八字鬚', '八字胡'],
  robe_none: ['None', '冇', '无'], robe_skirt: ['Long skirt', '長裙', '长裙'], robe_cloak: ['Snow cloak', '斗篷', '斗篷'],
  charm_none: ['None', '冇', '无'], charm_jade: ['Jade', '玉', '玉'], charm_lock: ['Gold lock', '金鎖', '金锁'],
  mount_none: ['On foot', '行路', '步行'], mount_horse: ['Horse', '馬', '马'],

  gear_none: ['Nothing', '冇', '无'], gear_glaive: ['Glaive', '青龍刀', '青龙刀'], gear_spear: ['Spear', '槍', '枪'],
  gear_halberd: ['Halberd', '方天戟', '方天戟'], gear_sword: ['Sword', '劍', '剑'], gear_fan: ['Feather fan', '羽扇', '羽扇'],
  gear_cup: ['Wine cup', '酒杯', '酒杯'], gear_flag: ['Flag', '旗', '旗'], gear_baby: ['Baby', 'BB', '婴儿'], gear_bow: ['Bow', '弓', '弓'],
  gear_broom: ['Broom', '掃把', '扫帚'], gear_hanky: ['Handkerchief', '手帕', '手帕'], gear_cane: ['Walking stick', '拐杖', '拐杖'],
  gear_hoe: ['Flower hoe', '花鋤', '花锄'], gear_needle: ['Needle', '針', '针'], gear_brush: ['Brush', '毛筆', '毛笔'],
  gear_book: ['Book', '書', '书'], gear_chopsticks: ['Chopsticks', '筷子', '筷子'], gear_plum: ['Plum branch', '梅花', '梅花'],

  // Props not named in i18n.ts.
  prop_bush: ['Bush', '樹叢', '灌木'], prop_flower: ['Flower', '花', '花'], prop_rock: ['Rock', '石頭', '石头'],
  prop_bridge: ['Bridge', '橋', '桥'], prop_platform: ['Platform', '台', '台子'], prop_moon: ['Moon', '月亮', '月亮'],
  prop_star: ['Star', '星', '星星'], prop_bird: ['Bird', '雀仔', '鸟'], prop_pencil: ['Pencil', '鉛筆', '铅笔'],
  prop_heart: ['Heart', '心', '心'], prop_question: ['Question mark', '問號', '问号'], prop_exclaim: ['Exclamation', '感嘆號', '感叹号'],
  prop_zzz: ['Zzz', 'Zzz', 'Zzz'], prop_petal: ['Petal', '花瓣', '花瓣'], prop_gate: ['City gate', '城門', '城门'],
  prop_snow: ['Snow', '落雪', '下雪'], prop_baby: ['Baby', 'BB', '婴儿'], prop_arrow: ['Arrow', '箭', '箭'],
  prop_arrows: ['Arrows', '一排箭', '箭雨'], prop_dust: ['Dust', '塵', '尘土'], prop_speedlines: ['Speed lines', '速度線', '速度线'],
  prop_zheng: ['Zheng', '古箏', '古筝'], prop_mountain: ['Mountain', '山', '山'], prop_river: ['River', '河', '河'],
  prop_rain: ['Rain', '落雨', '下雨'], prop_geese: ['Geese', '雁', '大雁'], prop_mist: ['Mist', '霧', '雾'],
  prop_ripple: ['Ripples', '水紋', '涟漪'], prop_bamboo: ['Bamboo', '竹', '竹子'], prop_moongate: ['Moon gate', '月洞門', '月洞门'],
  prop_pavilion: ['Pavilion', '亭', '亭子'], prop_desk: ['Desk', '書枱', '书桌'], prop_peony: ['Peony', '牡丹', '牡丹'],
  prop_lantern: ['Lantern', '燈籠', '灯笼'], prop_jade: ['Jade', '玉', '玉'], prop_petals: ['Falling petals', '落花', '落花'],
  prop_butterfly: ['Butterflies', '蝴蝶', '蝴蝶'], prop_grave: ['Flower grave', '花塚', '花冢'], prop_ribbons: ['Ribbons', '綵帶', '彩带'],
  prop_begonia: ['Crab-apple', '海棠', '海棠'], prop_incense: ['Incense stick', '香', '香'], prop_poem: ['Poem sheet', '詩稿', '诗稿'],
  prop_basket: ['Basket', '籃', '篮子'], prop_table: ['Table', '枱', '桌子'], prop_egg: ['Egg', '蛋', '蛋'],
  prop_mirror: ['Mirror', '鏡', '镜子'], prop_bed: ['Bed', '床', '床'], prop_plum: ['Plum tree', '梅樹', '梅树'],
  prop_grill: ['Grill', '火爐', '火炉'], prop_screen: ['Screen', '屏風', '屏风'], prop_smoke: ['Smoke', '煙', '烟'],
  prop_wind: ['Wind', '風', '风'], prop_chain: ['Chain', '鐵鏈', '铁链'], prop_cart: ['Carriage', '四輪車', '四轮车'],
  prop_window: ['Window', '窗', '窗'],
};

/** Fill the gaps in each language's table from KIT_LABELS. */
export function addKitLabels(text: Record<'en' | 'zh-Hant' | 'zh-Hans', Record<string, string>>) {
  for (const [key, [en, hant, hans]] of Object.entries(KIT_LABELS)) {
    text.en[key] ??= en;
    text['zh-Hant'][key] ??= hant;
    text['zh-Hans'][key] ??= hans;
  }
}
