// A series of animated books in one element: a shelf of volumes and the cast, then each book
// read page by page, with autoplay, a voice, music, read-along text and tap-to-repeat.
//
//   const reader = bookReader(document.querySelector('#books')!, {
//     key: 'sango', books: BOOKS, cast: CAST, series: SERIES, hero: { who: 'liu', clip: 'salute' },
//   }, { lang: 'zh-Hant', clips: '/voice' });
//   reader.setLang('en');
//
// The reader writes its own markup with the kit's `sk-` classes (stickmanui-css), so the page
// gives it an empty element and, if it wants them, its own header and language switch.

import { figureSVG } from './static.js';
import { musicBox } from './music.js';
import { Stage } from './stage.js';
import { pick, renderComic, StoryPlayer, type Story, type Text } from './story.js';
import { clipVoice, speechVoice, type Voice } from './voice.js';
import type { ClipName } from './clips.js';
import type { Costume } from './costume.js';
import type { Tone } from './stage.js';

export interface ReaderBook {
  /** Book number in the series: the reader opens it at `#book-<n>`. */
  n: number;
  /** The chapters of the original this book retells. */
  chapters: [number, number?];
  title: Text;
  /** One line for the shelf and the cover. */
  blurb: Text;
  /** Who is on the cover: ids from the cast. */
  cover: string[];
  /** Missing until the book is written: it shows on the shelf as coming soon. */
  story?: Story;
}

export interface ReaderCharacter {
  name: Text;
  /** One line on who they are. */
  note: Text;
  costume: Costume;
  tone?: Tone;
}

export interface BookSeries {
  /** Names the series in recorded voice folders: `<clips>/<key>-<book>/<lang>/`. */
  key: string;
  books: ReaderBook[];
  cast: Record<string, ReaderCharacter>;
  series: { title: Text; subtitle?: Text; opening?: Text };
  /** Who stands beside the title, and how. */
  hero?: { who: string; clip?: ClipName };
  /** How to tell the cast apart, under the cast heading. */
  castHint?: Text;
  /** A character's other name, with its wording: `{s}` is the name (a courtesy name, a nickname). */
  also?: Text;
  alsoOf?: (id: string) => Text | undefined;
}

export interface ReaderOptions {
  /** The language to start in (default `en`). Change it later with `setLang()`. */
  lang?: string;
  /** Words of the reader's own, by language, over the built-in English, 繁中 and 简中. */
  labels?: Record<string, Record<string, string>>;
  /** Reads pages aloud (default: the device's speech, a little slow, for children). */
  voice?: Voice;
  /**
   * Where recorded lines live, if there are any: clips are looked for in
   * `<clips>/<key>-<book>/<lang>/manifest.json` and the voice is the fallback (see `clipVoice()`).
   */
  clips?: string;
  /** Prefix for the remembered switches in localStorage (default `stickmanui`). */
  store?: string;
  /** Follow `#book-<n>` in the address, so a book can be linked to (default true). */
  hash?: boolean;
  /** On a phone, let the book run past the page's side padding: see `--sk-reader-bleed` in the CSS. */
  bleed?: boolean;
}

export interface BookReader {
  setLang(lang: string): void;
  /** Open a book by number, or go back to the shelf with no number. */
  open(n?: number): void;
  /** Stop everything and empty the element. */
  destroy(): void;
}

// Cantonese in 繁中: these books are told the way a Hong Kong parent tells them.
const TEXT: Record<string, Record<string, string>> = {
  en: {
    shelf: 'The books', cast: 'Who’s who',
    autoplay: 'Autoplay', sound: 'Read aloud', music: 'Music', toShelf: '← All books', read: 'Read', allPages: 'All pages', open: 'Open the book', prevPage: 'Back', nextPage: 'Turn the page', lastPage: 'Close the book',
    theEnd: 'The end', again: 'Read again', nextBook: 'Next: {t}', soon: 'Coming soon', readBook: 'Read', book: 'Book {n}', view: 'View',
    chapter: 'Chapter {a}', chapters: 'Chapters {a}–{b}', pageOf: 'Page {i} of {n}', endNote: 'Book {n} of {total}. More are on the shelf, being drawn.', endNoteAll: 'Book {n} of {total}. That is the whole shelf: pick any book to read again.',
    hint: 'Click the picture, press Space or → to turn the page. ← goes back.',
  },
  'zh-Hant': {
    shelf: '書架', cast: '人物',
    autoplay: '自動揭頁', sound: '讀出嚟', music: '配樂', toShelf: '← 返書架', read: '睇書', allPages: '全部頁', open: '打開本書', prevPage: '上一頁', nextPage: '揭頁', lastPage: '合埋本書',
    theEnd: '完', again: '再睇一次', nextBook: '下一本：{t}', soon: '即將出版', readBook: '睇', book: '第{n}冊', view: '睇法',
    chapter: '第{a}回', chapters: '第{a}至{b}回', pageOf: '第{i}頁，共{n}頁', endNote: '全套第{n}冊，共{total}冊。其餘幾本仲畫緊。', endNoteAll: '全套第{n}冊，共{total}冊。成套書出齊喇，鍾意邊本就再睇邊本。',
    hint: '撳幅畫、空白鍵或者 → 揭頁，← 返轉頭。',
  },
  'zh-Hans': {
    shelf: '书架', cast: '人物',
    autoplay: '自动翻页', sound: '朗读', music: '配乐', toShelf: '← 回书架', read: '阅读', allPages: '全部页面', open: '打开这本书', prevPage: '上一页', nextPage: '翻页', lastPage: '合上书',
    theEnd: '完', again: '再读一遍', nextBook: '下一本：{t}', soon: '即将出版', readBook: '阅读', book: '第{n}册', view: '视图',
    chapter: '第{a}回', chapters: '第{a}至{b}回', pageOf: '第{i}页，共{n}页', endNote: '全套第{n}册，共{total}册。其余几本正在绘制中。', endNoteAll: '全套第{n}册，共{total}册。整套书已经出齐，想读哪本就再读哪本。',
    hint: '点击画面、按空格键或 → 翻页，← 返回。',
  },
};

const MARKUP = `
<div class="sk-reader-view sk-reader-shelf" data-view="shelf">
  <section class="sk-reader-hero">
    <span data-hero></span>
    <h1 class="sk-display" data-series-title></h1>
    <p class="sk-heading" data-series-subtitle></p>
    <p class="sk-hint sk-reader-narrow" data-series-opening></p>
  </section>
  <section class="sk-reader-section">
    <h2 class="sk-title" data-t="shelf"></h2>
    <div class="sk-shelf" data-shelf></div>
  </section>
  <section class="sk-reader-section">
    <h2 class="sk-title" data-t="cast"></h2>
    <p class="sk-hint" data-cast-hint></p>
    <div class="sk-cast" data-cast></div>
  </section>
</div>
<div class="sk-reader-view" data-view="book" hidden>
  <div class="sk-reader-bar">
    <button class="sk-btn sk-btn-ghost sk-btn-sm" type="button" data-to-shelf data-t="toShelf"></button>
    <div class="sk-reader-switches">
      <label class="sk-field-row"><input type="checkbox" class="sk-switch" data-autoplay /><span data-t="autoplay"></span></label>
      <label class="sk-field-row"><input type="checkbox" class="sk-switch" data-sound /><span data-t="sound"></span></label>
      <label class="sk-field-row"><input type="checkbox" class="sk-switch" data-music /><span data-t="music"></span></label>
    </div>
    <div class="sk-segmented" role="group" data-mode-group>
      <button type="button" aria-pressed="true" data-mode="read" data-t="read"></button>
      <button type="button" aria-pressed="false" data-mode="pages" data-t="allPages"></button>
    </div>
  </div>
  <article class="sk-book" data-book>
    <div class="sk-cover" data-cover>
      <p class="sk-label" data-cover-number></p>
      <h1 class="sk-display" data-cover-title></h1>
      <p class="sk-hint" data-cover-chapters></p>
      <div class="sk-cover-cast" data-cover-cast></div>
      <p class="sk-cover-blurb" data-cover-blurb></p>
      <button class="sk-btn sk-btn-primary" type="button" data-open data-t="open"></button>
    </div>
    <div class="sk-page" data-page hidden>
      <div data-stage></div>
      <p class="sk-page-text" data-text></p>
      <div class="sk-stage-bar">
        <button class="sk-btn sk-btn-sm" type="button" data-prev data-t="prevPage"></button>
        <span class="sk-stage-count" data-count></span>
        <button class="sk-btn sk-btn-primary sk-btn-sm" type="button" data-next></button>
      </div>
    </div>
    <div class="sk-cover" data-end hidden>
      <p class="sk-display" data-t="theEnd"></p>
      <p class="sk-hint" data-end-note></p>
      <div class="sk-reader-row">
        <button class="sk-btn" type="button" data-again data-t="again"></button>
        <button class="sk-btn sk-btn-primary" type="button" data-next-book></button>
      </div>
    </div>
  </article>
  <p class="sk-hint" data-hint data-t="hint"></p>
  <div data-all-pages hidden></div>
</div>`;

const NUM_HANT = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

/** A number as the language writes book and chapter numbers: Chinese numerals in Chinese, up to 999. */
function numeral(n: number, lang: string): string {
  if (!lang.startsWith('zh') || n < 1 || n > 999) return String(n);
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
}

const SENTENCE = /[^。！？!?…]+[。！？!?…]*[」』”’"]*\s*/g;

/** How long a piece of text takes to say, in rough units: a pause counts for more than a word. */
function weight(s: string): number {
  let w = 0;
  for (const ch of s) w += /[。！？!?…]/.test(ch) ? 3 : /[，、；：,;:]/.test(ch) ? 2 : /\s/.test(ch) ? 0.3 : /[一-鿿]/.test(ch) ? 1 : 0.35;
  return w;
}

/**
 * Read-along text in an element: the words split into sentences, with `.is-reading` on the one
 * the voice has got to. A recorded clip only says how far through it is, so each sentence's share
 * of the time is guessed from its length, with a little extra for the pause at each stop.
 */
export function readAlong(el: HTMLElement) {
  let text = '';
  let spans: HTMLSpanElement[] = [];
  let ends: number[] = [];
  const mark = (i: number) => spans.forEach((s, k) => s.classList.toggle('is-reading', k === i));
  return {
    /** Show a page's text, split into sentences. */
    set(t: string) {
      text = t;
      el.textContent = '';
      const parts = t.match(SENTENCE) ?? (t ? [t] : []);
      let sum = 0;
      ends = parts.map((p) => (sum += weight(p)));
      ends = ends.map((e) => e / (sum || 1));
      spans = parts.map((p) => {
        const s = document.createElement('span');
        s.textContent = p;
        el.append(s);
        return s;
      });
    },
    /** The voice has read `done` (0 to 1) of `t`: mark its sentence, or none once it has ended. */
    read(t: string, done: number) {
      if (t !== text) return;
      mark(done >= 1 ? -1 : ends.findIndex((e) => done < e));
    },
    clear: () => mark(-1),
  };
}

/** Put a series of books in `host`: the shelf first, then whichever book the reader opens. */
export function bookReader(host: HTMLElement, cfg: BookSeries, o: ReaderOptions = {}): BookReader {
  const BOOKS = cfg.books;
  const CAST = cfg.cast;
  type Book = ReaderBook;
  const store = o.store ?? 'stickmanui';
  const remembered = (k: string) => {
    try {
      return localStorage.getItem(`${store}-${k}`) === '1';
    } catch {
      return false;
    }
  };
  const remember = (k: string, on: boolean) => {
    try {
      localStorage.setItem(`${store}-${k}`, on ? '1' : '0');
    } catch {
      // Private mode: the switch still works for this visit.
    }
  };

  host.classList.add('sk-reader');
  if (o.bleed) host.dataset.bleed = '';
  host.innerHTML = MARKUP;
  const $ = <T extends Element = HTMLElement>(sel: string) => host.querySelector<T>(sel)!;
  const $$ = <T extends Element = HTMLElement>(sel: string) => [...host.querySelectorAll<T>(sel)];

  let lang = o.lang ?? 'en';
  const t = (key: string, vars: Record<string, string | number> = {}) =>
    (o.labels?.[lang]?.[key] ?? TEXT[lang]?.[key] ?? o.labels?.en?.[key] ?? TEXT.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
  const num = (n: number) => numeral(n, lang);
  const chapterLabel = (b: Book) =>
    b.chapters[1] ? t('chapters', { a: num(b.chapters[0]), b: num(b.chapters[1]) }) : t('chapter', { a: num(b.chapters[0]) });

  /** A character drawn on their own, in costume. */
  const portrait = (id: string, clip: ClipName = 'guard', facing: 0 | 1 | -1 = 0) =>
    figureSVG(clip, { face: 'calm', facing, costume: CAST[id].costume, label: pick(CAST[id].name, lang) }).replace(
      'class="sk-svg sk-figure"',
      `class="sk-svg sk-portrait${CAST[id].tone === 'accent' ? ' is-accent' : ''}"`,
    );

  // ---------------------------------------------------------------- shelf

  function renderShelf() {
    $('[data-hero]').innerHTML = cfg.hero ? portrait(cfg.hero.who, cfg.hero.clip ?? 'wave', 1) : '';
    $('[data-series-title]').textContent = pick(cfg.series.title, lang);
    $('[data-series-subtitle]').textContent = pick(cfg.series.subtitle, lang);
    $('[data-series-opening]').textContent = pick(cfg.series.opening, lang);
    $('[data-shelf]').innerHTML = BOOKS.map((b) => {
      const ready = !!b.story;
      return `<a class="sk-spine${ready ? '' : ' is-soon'}" ${ready ? `href="#book-${b.n}" data-book-link="${b.n}"` : 'aria-disabled="true"'}>
        <span class="sk-label">${t('book', { n: num(b.n) })} · ${chapterLabel(b)}</span>
        <span class="sk-spine-cast">${b.cover.map((id) => portrait(id)).join('')}</span>
        <strong class="sk-heading">${pick(b.title, lang)}</strong>
        <span class="sk-hint">${pick(b.blurb, lang)}</span>
        ${ready ? `<span class="sk-btn sk-btn-sm sk-btn-primary">${t('readBook')}</span>` : `<span class="sk-badge">${t('soon')}</span>`}
      </a>`;
    }).join('');
    $('[data-cast-hint]').textContent = pick(cfg.castHint, lang);
    $('[data-cast]').innerHTML = Object.keys(CAST)
      .map((id) => {
        const other = cfg.alsoOf?.(id);
        const also = other ? `<span class="sk-label">${pick(cfg.also ?? '{s}', lang).replace('{s}', pick(other, lang))}</span>` : '';
        return `<div class="sk-person">
          ${portrait(id, 'guard', 1)}
          <div class="sk-person-text">
            <strong class="sk-heading">${pick(CAST[id].name, lang)}</strong>
            ${also}
            <span class="sk-hint">${pick(CAST[id].note, lang)}</span>
          </div>
        </div>`;
      })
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
  // (Cantonese for 繁中, Mandarin for 简中, where the device has those voices). A little slower
  // than normal speech: these are read to children. Recorded lines are played where a book has them.
  const spoken = o.voice ?? speechVoice({ rate: 0.88 });
  const clips = o.clips?.replace(/\/$/, '');
  const voice = clips === undefined ? spoken : clipVoice(spoken, (l) => (book ? `${clips}/${cfg.key}-${book.n}/${l}` : null));
  const autoplayBox = $<HTMLInputElement>('[data-autoplay]');
  const soundBox = $<HTMLInputElement>('[data-sound]');
  autoplayBox.checked = remembered('autoplay');
  soundBox.checked = remembered('sound');
  autoplayBox.addEventListener('change', () => {
    remember('autoplay', autoplayBox.checked);
    if (player) player.autoplay = autoplayBox.checked;
  });
  soundBox.addEventListener('change', () => {
    remember('sound', soundBox.checked);
    if (!player) return;
    player.voice = soundBox.checked ? voice : undefined;
    if (!soundBox.checked) voice.stop();
    else if (!page.hidden && player.index >= 0) void player.goto(player.index);
  });

  // Music made as it plays, in each book's own key and theme, following each page's mood. The
  // switch is remembered, but browsers only start sound from a click, so it begins on the next one.
  const music = musicBox();
  const musicSwitch = $<HTMLInputElement>('[data-music]');
  musicSwitch.checked = remembered('music');
  let musicReady = false;
  const startMusic = () => {
    if (!musicSwitch.checked || musicReady) return;
    music.start();
    musicReady = true;
    if (player && !page.hidden) player.music = music;
  };
  musicSwitch.addEventListener('change', () => {
    remember('music', musicSwitch.checked);
    if (musicSwitch.checked) {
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
    $('[data-cover-number]').textContent = `${pick(cfg.series.title, lang)} · ${t('book', { n: num(b.n) })}`;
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
    if (player && musicReady && musicSwitch.checked) player.music = music;
  };
  const fromTheTop = () => {
    show('page');
    withMusic();
    void player?.goto(0);
  };
  $('[data-open]').addEventListener('click', fromTheTop);
  $('[data-again]').addEventListener('click', fromTheTop);
  $('[data-next]').addEventListener('click', turn);
  // A tap on a character who has spoken says the line again; anywhere else turns the page.
  stageHost.addEventListener('click', (e) => {
    const who = soundBox.checked && player && !player.playing ? stage.actorAt(e.clientX, e.clientY) : null;
    if (who && stage.line(who)) void player!.repeat(who);
    else turn();
  });
  $('[data-prev]').addEventListener('click', () => void player?.prev());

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

  // ---------------------------------------------------------------- which book, and language

  const useHash = o.hash !== false;
  function go(n?: number) {
    const b = n === undefined ? undefined : BOOKS.find((x) => x.n === n && x.story);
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
  const route = () => {
    const m = /^#book-(\d+)$/.exec(location.hash);
    go(m ? Number(m[1]) : undefined);
  };
  /** Open a book, or the shelf: through the address when the reader follows it. */
  const open = (n?: number) => {
    if (!useHash) return go(n);
    const hash = n === undefined ? '' : `#book-${n}`;
    if (location.hash === hash || (!hash && !location.hash)) go(n);
    else location.hash = hash;
  };
  $('[data-next-book]').addEventListener('click', () => {
    if (book) open(book.n + 1);
  });
  $('[data-to-shelf]').addEventListener('click', () => open());
  // Without the address to follow, a spine's link opens its book directly.
  $('[data-shelf]').addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLElement>('[data-book-link]');
    if (!link || useHash) return;
    e.preventDefault();
    go(Number(link.dataset.bookLink));
  });

  const onKey = (e: KeyboardEvent) => {
    startMusic();
    if (page.hidden || /INPUT|TEXTAREA|SELECT|BUTTON/.test((e.target as HTMLElement).tagName)) return;
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      turn();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      void player?.prev();
    }
  };
  document.addEventListener('pointerdown', startMusic);
  document.addEventListener('keydown', onKey);
  if (useHash) window.addEventListener('hashchange', route);

  function setLang(next: string) {
    lang = next;
    $$('[data-t]').forEach((n) => (n.textContent = t(n.dataset.t!)));
    $('[data-mode-group]').setAttribute('aria-label', t('view'));
    renderShelf();
    if (book) {
      renderCover(book);
      if (!page.hidden && player && player.index >= 0) void player.goto(player.index, false);
      if (!allPages.hidden && book.story) void renderComic(book.story, allPages, lang, { cols: 2 });
    }
  }

  setLang(lang);
  if (useHash) route();
  else go();

  return {
    setLang,
    open,
    destroy() {
      player?.stop();
      voice.stop();
      music.mood(null);
      stage.destroy();
      document.removeEventListener('pointerdown', startMusic);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', route);
      host.replaceChildren();
      host.classList.remove('sk-reader');
    },
  };
}
