// A series of animated books: a shelf of volumes, then each book read page by page, with
// autoplay, a voice, music, read-along text and tap-to-repeat. One reader for every series: a
// series page hands over its books, cast and the few words of its own (see sango.ts).
// A page is one beat of the book's story: the picture animates, the words sit underneath.
import { figureSVG, musicBox, pick, renderComic, speechVoice, Stage, StoryPlayer, type ClipName, type Costume, type Story, type Tone } from 'stickmanui-rig';
import { readAlong } from './read-along';
import { clipVoice } from './clip-voice';

type T = Record<'en' | 'zh-Hant' | 'zh-Hans', string>;
type CastId = string;

export interface ReaderBook {
  n: number;
  chapters: [number, number?];
  title: T;
  blurb: T;
  cover: CastId[];
  /** Missing until the book is written: it shows on the shelf as coming soon. */
  story?: Story;
}
type Book = ReaderBook;

export interface ReaderCharacter {
  name: T;
  note: T;
  costume: Costume;
  tone?: Tone;
}

export interface ReaderSeries {
  /** Names the series in recorded voice folders: `voice/<key>-<book>/<lang>/`. */
  key: string;
  books: ReaderBook[];
  cast: Record<string, ReaderCharacter>;
  series: { title: T; subtitle: T; opening: T };
  /** Who stands beside the title, and how. */
  hero: { who: string; clip: ClipName };
  /** How to tell the cast apart, under the cast heading. */
  castHint: T;
  /** A character's other name, with its wording: `{s}` is the name (字, a pen name, a nickname). */
  also: T;
  alsoOf: (id: string) => T;
}

type Locale = 'en' | 'zh-Hant' | 'zh-Hans';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel)!;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

// Cantonese in 繁中, as in the rest of the demo.
const TEXT: Record<Locale, Record<string, string>> = {
  en: {
    kit: '← stickmanUI', shelf: 'The books', cast: 'Who’s who',
    autoplay: 'Autoplay', sound: 'Read aloud', music: 'Music', toShelf: '← All books', read: 'Read', allPages: 'All pages', open: 'Open the book', prevPage: 'Back', nextPage: 'Turn the page', lastPage: 'Close the book',
    theEnd: 'The end', again: 'Read again', nextBook: 'Next: {t}', soon: 'Coming soon', readBook: 'Read', book: 'Book {n}',
    chapter: 'Chapter {a}', chapters: 'Chapters {a}–{b}', pageOf: 'Page {i} of {n}', endNote: 'Book {n} of {total}. More are on the shelf, being drawn.', endNoteAll: 'Book {n} of {total}. That is the whole shelf: pick any book to read again.',
    hint: 'Click the picture, press Space or → to turn the page. ← goes back.',
  },
  'zh-Hant': {
    kit: '← stickmanUI', shelf: '書架', cast: '人物',
    autoplay: '自動揭頁', sound: '讀出嚟', music: '配樂', toShelf: '← 返書架', read: '睇書', allPages: '全部頁', open: '打開本書', prevPage: '上一頁', nextPage: '揭頁', lastPage: '合埋本書',
    theEnd: '完', again: '再睇一次', nextBook: '下一本：{t}', soon: '即將出版', readBook: '睇', book: '第{n}冊',
    chapter: '第{a}回', chapters: '第{a}至{b}回', pageOf: '第{i}頁，共{n}頁', endNote: '全套第{n}冊，共{total}冊。其餘幾本仲畫緊。', endNoteAll: '全套第{n}冊，共{total}冊。成套書出齊喇，鍾意邊本就再睇邊本。',
    hint: '撳幅畫、空白鍵或者 → 揭頁，← 返轉頭。',
  },
  'zh-Hans': {
    kit: '← stickmanUI', shelf: '书架', cast: '人物',
    autoplay: '自动翻页', sound: '朗读', music: '配乐', toShelf: '← 回书架', read: '阅读', allPages: '全部页面', open: '打开这本书', prevPage: '上一页', nextPage: '翻页', lastPage: '合上书',
    theEnd: '完', again: '再读一遍', nextBook: '下一本：{t}', soon: '即将出版', readBook: '阅读', book: '第{n}册',
    chapter: '第{a}回', chapters: '第{a}至{b}回', pageOf: '第{i}页，共{n}页', endNote: '全套第{n}册，共{total}册。其余几本正在绘制中。', endNoteAll: '全套第{n}册，共{total}册。整套书已经出齐，想读哪本就再读哪本。',
    hint: '点击画面、按空格键或 → 翻页，← 返回。',
  },
};

export function bookReader(cfg: ReaderSeries) {
  const BOOKS = cfg.books;
  const CAST = cfg.cast;
  const SERIES = cfg.series;

  const NUM_HANT = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const KEY = 'stickmanui-lang';
  let lang: Locale = (localStorage.getItem(KEY) as Locale) || 'en';
  const t = (key: string, vars: Record<string, string | number> = {}) =>
    (TEXT[lang][key] ?? TEXT.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
  /** Chinese numerals for book and chapter numbers in 繁中 and 简中 (up to 999). */
  const num = (n: number) => {
    if (lang === 'en') return String(n);
    if (n <= 10) return NUM_HANT[n];
    // Hundreds: 一百、一百零三、一百一十、一百二十。
    if (n >= 100) {
      const rest = n % 100;
      const head = `${NUM_HANT[Math.floor(n / 100)]}百`;
      if (!rest) return head;
      if (rest < 10) return `${head}零${NUM_HANT[rest]}`;
      return `${head}${NUM_HANT[Math.floor(rest / 10)]}十${rest % 10 ? NUM_HANT[rest % 10] : ''}`;
    }
    const tens = Math.floor(n / 10);
    return `${tens > 1 ? NUM_HANT[tens] : ''}十${NUM_HANT[n % 10]}`;
  };
  const chapterLabel = (b: Book) =>
    b.chapters[1] ? t('chapters', { a: num(b.chapters[0]), b: num(b.chapters[1]) }) : t('chapter', { a: num(b.chapters[0]) });

  /** A character drawn on their own, in costume. */
  const portrait = (id: CastId, clip: ClipName = 'guard', facing: 0 | 1 | -1 = 0) =>
    figureSVG(clip, { face: 'calm', facing, costume: CAST[id].costume, label: pick(CAST[id].name, lang) }).replace(
      'class="sk-svg sk-figure"',
      `class="sk-svg sk-portrait${CAST[id].tone === 'accent' ? ' text-sk-accent' : ''}"`,
    );

  // ---------------------------------------------------------------- shelf

  function renderShelf() {
    $('[data-hero]').innerHTML = portrait(cfg.hero.who, cfg.hero.clip, 1);
    $('[data-series-title]').textContent = pick(SERIES.title, lang);
    $('[data-series-subtitle]').textContent = pick(SERIES.subtitle, lang);
    $('[data-series-opening]').textContent = pick(SERIES.opening, lang);
    $('[data-shelf]').innerHTML = BOOKS.map((b) => {
      const ready = !!b.story;
      return `<a class="sk-spine${ready ? '' : ' is-soon'}" ${ready ? `href="#book-${b.n}"` : 'aria-disabled="true"'}>
        <span class="sk-label">${t('book', { n: num(b.n) })} · ${chapterLabel(b)}</span>
        <span class="sk-spine-cast">${b.cover.map((id) => portrait(id)).join('')}</span>
        <strong class="sk-heading">${pick(b.title, lang)}</strong>
        <span class="sk-hint">${pick(b.blurb, lang)}</span>
        ${ready ? `<span class="sk-btn sk-btn-sm sk-btn-primary self-start">${t('readBook')}</span>` : `<span class="sk-badge self-start">${t('soon')}</span>`}
      </a>`;
    }).join('');
    $('[data-cast]').innerHTML = Object.keys(CAST)
      .map(
        (id) => `<div class="sk-person">
          ${portrait(id, 'guard', 1)}
          <div class="flex flex-col gap-1">
            <strong class="sk-heading">${pick(CAST[id].name, lang)}</strong>
            <span class="sk-label">${pick(cfg.also, lang).replace('{s}', pick(cfg.alsoOf(id), lang))}</span>
            <span class="sk-hint">${pick(CAST[id].note, lang)}</span>
          </div>
        </div>`,
      )
      .join('');
  }

  // ---------------------------------------------------------------- book

  const stageHost = $('[data-stage]');
  const stage = new Stage(stageHost, { width: 800, height: 340, groundY: 300, label: 'Book page' });
  let book: Book | null = null;
  let player: StoryPlayer | null = null;
  const page = $('[data-page]');
  const pageText = readAlong($('[data-text]'));

  // A sound book: autoplay turns the pages, and a voice reads each page and every line aloud
  // (Cantonese for 繁中, Mandarin for 简中, where the device has those voices).
  // A little slower than normal speech: these are read to children.
  // Where a book has recorded lines (demo/public/voice), those are played instead.
  const voice = clipVoice(speechVoice({ rate: 0.88 }), () => (book ? `${cfg.key}-${book.n}` : null));
  const autoplayBox = $<HTMLInputElement>('[data-autoplay]');
  const soundBox = $<HTMLInputElement>('[data-sound]');
  autoplayBox.checked = localStorage.getItem('stickmanui-autoplay') === '1';
  soundBox.checked = localStorage.getItem('stickmanui-sound') === '1';
  autoplayBox.addEventListener('change', () => {
    localStorage.setItem('stickmanui-autoplay', autoplayBox.checked ? '1' : '0');
    if (player) player.autoplay = autoplayBox.checked;
  });
  soundBox.addEventListener('change', () => {
    localStorage.setItem('stickmanui-sound', soundBox.checked ? '1' : '0');
    if (!player) return;
    player.voice = soundBox.checked ? voice : undefined;
    if (!soundBox.checked) voice.stop();
    else if (!page.hidden && player.index >= 0) void player.goto(player.index);
  });

  // Music made as it plays, in each book's own key and theme, following each page's mood. The switch
  // is remembered, but browsers only start sound from a click, so it begins on the reader's next one.
  const music = musicBox();
  const musicBox_ = $<HTMLInputElement>('[data-music]');
  musicBox_.checked = localStorage.getItem('stickmanui-music') === '1';
  let musicReady = false;
  const startMusic = () => {
    if (!musicBox_.checked || musicReady) return;
    music.start();
    musicReady = true;
    if (player && !page.hidden) player.music = music;
  };
  document.addEventListener('pointerdown', startMusic);
  document.addEventListener('keydown', startMusic);
  musicBox_.addEventListener('change', () => {
    localStorage.setItem('stickmanui-music', musicBox_.checked ? '1' : '0');
    if (musicBox_.checked) {
      startMusic();
      if (player && !page.hidden) player.music = music;
    } else {
      music.mood(null);
      if (player) player.music = undefined;
    }
  });

  type Part = 'cover' | 'page' | 'end';
  function show(part: Part) {
    if (part !== 'page') voice.stop();
    // The cover is quiet; a page plays its mood; the end page lets the last one ring on.
    if (part === 'cover') music.mood(null);
    $('[data-cover]').hidden = part !== 'cover';
    page.hidden = part !== 'page';
    $('[data-end]').hidden = part !== 'end';
    $('[data-hint]').hidden = part !== 'page';
  }

  function renderCover(b: Book) {
    $('[data-cover-number]').textContent = `${pick(SERIES.title, lang)} · ${t('book', { n: num(b.n) })}`;
    $('[data-cover-title]').textContent = pick(b.title, lang);
    $('[data-cover-chapters]').textContent = chapterLabel(b);
    $('[data-cover-cast]').innerHTML = b.cover.map((id) => portrait(id)).join('');
    $('[data-cover-blurb]').textContent = pick(b.blurb, lang);
    const next = BOOKS.find((x) => x.n === b.n + 1);
    const nb = $<HTMLButtonElement>('[data-next-book]');
    nb.hidden = !next;
    if (next) {
      nb.textContent = next.story ? t('nextBook', { t: pick(next.title, lang) }) : `${t('nextBook', { t: pick(next.title, lang) })} · ${t('soon')}`;
      nb.disabled = !next.story;
    }
    $('[data-end-note]').textContent = t(BOOKS.every((x) => x.story) ? 'endNoteAll' : 'endNote', { n: num(b.n), total: num(BOOKS.length) });
  }

  function openBook(b: Book) {
    player?.stop();
    book = b;
    stage.clear();
    player = new StoryPlayer(stage, b.story!, {
      lang: () => lang,
      autoplay: autoplayBox.checked,
      voice: soundBox.checked ? voice : undefined,
      onEnd: () => show('end'),
      // The sentence being read is marked on the page; a character's own line needs no mark.
      onRead: (text, done, who) => who || pageText.read(text, done),
      onBeat: (i, total) => {
        $('[data-count]').textContent = t('pageOf', { i: num(i + 1), n: num(total) });
        pageText.set(pick(b.story!.beats[i].caption, lang));
        $<HTMLButtonElement>('[data-prev]').disabled = i === 0;
        $('[data-next]').textContent = i === total - 1 ? t('lastPage') : t('nextPage');
        // A page turn: the new page slides in, unless motion is reduced.
        page.classList.remove('is-turning');
        void page.offsetWidth;
        page.classList.add('is-turning');
      },
    });
    renderCover(b);
    setMode('read');
    show('cover');
  }

  const turn = () => {
    if (!player) return;
    if (player.index === player.total - 1 && !player.playing) {
      player.stop();
      show('end');
      return;
    }
    void player.next();
  };
  const withMusic = () => {
    if (player && musicReady && musicBox_.checked) player.music = music;
  };
  $('[data-open]').addEventListener('click', () => {
    show('page');
    withMusic();
    void player?.goto(0);
  });
  $('[data-next]').addEventListener('click', turn);
  // A tap on a character who has spoken says the line again; anywhere else turns the page.
  stageHost.addEventListener('click', (e) => {
    const who = soundBox.checked && player && !player.playing ? stage.actorAt(e.clientX, e.clientY) : null;
    if (who && stage.line(who)) void player!.repeat(who);
    else turn();
  });
  $('[data-prev]').addEventListener('click', () => void player?.prev());
  $('[data-again]').addEventListener('click', () => {
    show('page');
    withMusic();
    void player?.goto(0);
  });
  $('[data-next-book]').addEventListener('click', () => {
    if (book) location.hash = `book-${book.n + 1}`;
  });
  $('[data-to-shelf]').addEventListener('click', () => (location.hash = ''));
  document.addEventListener('keydown', (e) => {
    if (page.hidden || /INPUT|TEXTAREA|SELECT|BUTTON/.test((e.target as HTMLElement).tagName)) return;
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      turn();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      void player?.prev();
    }
  });

  const allPages = $('[data-all-pages]');
  function setMode(mode: 'read' | 'pages') {
    $$('[data-mode-group] button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.mode === mode)));
    $('[data-book]').hidden = mode !== 'read';
    allPages.hidden = mode !== 'pages';
    if (mode === 'pages') {
      $('[data-hint]').hidden = true;
      if (book?.story) void renderComic(book.story, allPages, lang, { cols: 2 });
    } else if (!page.hidden) $('[data-hint]').hidden = false;
  }
  $$('[data-mode-group] button').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode as 'read' | 'pages')));

  // ---------------------------------------------------------------- routes and language

  function route() {
    const m = /^#book-(\d+)$/.exec(location.hash);
    const b = m ? BOOKS.find((x) => x.n === Number(m[1]) && x.story) : undefined;
    $('[data-view="shelf"]').hidden = !!b;
    $('[data-view="book"]').hidden = !b;
    if (b) openBook(b);
    else {
      player?.stop();
      music.mood(null);
      book = null;
    }
    window.scrollTo({ top: 0 });
  }
  window.addEventListener('hashchange', route);

  function applyLang(next: Locale) {
    lang = next;
    localStorage.setItem(KEY, next);
    document.documentElement.lang = next;
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.lang === next)));
    $$('[data-t]').forEach((n) => (n.textContent = n.dataset.t === 'castHint' ? pick(cfg.castHint, lang) : t(n.dataset.t!)));
    renderShelf();
    if (book) {
      renderCover(book);
      if (!page.hidden && player && player.index >= 0) void player.goto(player.index, false);
      if (!allPages.hidden && book.story) void renderComic(book.story, allPages, lang, { cols: 2 });
    }
  }
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang as Locale)));

  applyLang(lang);
  route();
}
