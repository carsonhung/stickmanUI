// 聽陳蕾士的琴箏 as an animated book: a cover, a page per beat, plucked strings you can hear.
import { pick, setSound, Stage, StoryPlayer } from 'stickmanui-rig';
import { BOOK, ZHENG } from '../../stories/zheng';

type Locale = 'en' | 'zh-Hant' | 'zh-Hans';
const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector<T>(sel)!;
const $$ = <T extends Element = HTMLElement>(sel: string) => [...document.querySelectorAll<T>(sel)];

// Cantonese in 繁中, as in the rest of the demo.
const TEXT: Record<Locale, Record<string, string>> = {
  en: {
    kit: '← stickmanUI', open: 'Open the book', prevPage: 'Back', nextPage: 'Turn the page', lastPage: 'Close the book',
    theEnd: 'The end', again: 'Read again', pageOf: 'Page {i} of {n}', soundOn: 'Sound on', soundOff: 'Sound off',
    soundHint: 'The strings are made in your browser as you read. Turn the sound up.',
    hint: 'Click the picture, press Space or → to turn the page. ← goes back.',
  },
  'zh-Hant': {
    kit: '← stickmanUI', open: '打開本書', prevPage: '上一頁', nextPage: '揭頁', lastPage: '合埋本書',
    theEnd: '完', again: '再睇一次', pageOf: '第{i}頁，共{n}頁', soundOn: '有聲', soundOff: '靜音',
    soundHint: '箏聲係你睇嘅時候喺瀏覽器即場彈出嚟嘅，記得開聲。',
    hint: '撳幅畫、空白鍵或者 → 揭頁，← 返轉頭。',
  },
  'zh-Hans': {
    kit: '← stickmanUI', open: '打开这本书', prevPage: '上一页', nextPage: '翻页', lastPage: '合上书',
    theEnd: '完', again: '再读一遍', pageOf: '第{i}页，共{n}页', soundOn: '有声', soundOff: '静音',
    soundHint: '筝声是你阅读时在浏览器里即时弹出来的，记得打开声音。',
    hint: '点击画面、按空格键或 → 翻页，← 返回。',
  },
};

const KEY = 'stickmanui-lang';
let lang: Locale = (localStorage.getItem(KEY) as Locale) || 'en';
const t = (key: string, vars: Record<string, string | number> = {}) =>
  (TEXT[lang][key] ?? TEXT.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));

let sound = true;
const soundBtn = $<HTMLButtonElement>('[data-sound]');
const renderSound = () => {
  soundBtn.setAttribute('aria-pressed', String(sound));
  soundBtn.textContent = sound ? t('soundOn') : t('soundOff');
};

const stageHost = $('[data-stage]');
const stage = new Stage(stageHost, ZHENG.stage);
const page = $('[data-page]');
const player = new StoryPlayer(stage, ZHENG, {
  lang: () => lang,
  onBeat: (i, total) => {
    $('[data-count]').textContent = t('pageOf', { i: i + 1, n: total });
    $('[data-text]').textContent = pick(ZHENG.beats[i].caption, lang);
    $<HTMLButtonElement>('[data-prev]').disabled = i === 0;
    $('[data-next]').textContent = i === total - 1 ? t('lastPage') : t('nextPage');
    page.classList.remove('is-turning');
    void page.offsetWidth;
    page.classList.add('is-turning');
  },
});

function show(part: 'cover' | 'page' | 'end') {
  $('[data-cover]').hidden = part !== 'cover';
  page.hidden = part !== 'page';
  $('[data-end]').hidden = part !== 'end';
  $('[data-hint]').hidden = part !== 'page';
}

// Every way of turning a page is a click or a key press, so audio may start from any of them.
const wake = () => setSound(sound);
const turn = () => {
  wake();
  if (player.index === player.total - 1 && !player.playing) {
    player.stop();
    show('end');
    return;
  }
  void player.next();
};
const start = () => {
  wake();
  show('page');
  void player.goto(0);
};
$('[data-open]').addEventListener('click', start);
$('[data-again]').addEventListener('click', start);
$('[data-next]').addEventListener('click', turn);
stageHost.addEventListener('click', turn);
$('[data-prev]').addEventListener('click', () => void player.prev());
soundBtn.addEventListener('click', () => {
  sound = !sound;
  stage.sound = sound;
  setSound(sound);
  renderSound();
});
document.addEventListener('keydown', (e) => {
  if (page.hidden || /INPUT|TEXTAREA|SELECT|BUTTON/.test((e.target as HTMLElement).tagName)) return;
  if (e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    turn();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    void player.prev();
  }
});

function applyLang(next: Locale) {
  lang = next;
  localStorage.setItem(KEY, next);
  document.documentElement.lang = next;
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.lang === next)));
  $$('[data-t]').forEach((n) => (n.textContent = t(n.dataset.t!)));
  $('[data-title]').textContent = pick(BOOK.title, lang);
  $('[data-author]').textContent = pick(BOOK.author, lang);
  $('[data-blurb]').textContent = pick(BOOK.blurb, lang);
  document.title = `${pick(BOOK.title, lang)} · stickmanUI`;
  renderSound();
  if (!page.hidden && player.index >= 0) void player.goto(player.index, false);
}
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang as Locale)));

// The cover: the player at the zheng, hands resting on the strings, drawn on a small stage.
{
  const host = $('[data-cover-figure]');
  host.classList.add('zheng-cover');
  const cover = new Stage(host, { width: 220, height: 130, groundY: 122, ground: [[20, 200]], label: pick(BOOK.title, 'zh-Hant') });
  cover.instant = true;
  cover.addActor({ id: 'chen', x: 110, facing: 0, face: 'calm', tone: 'accent', drawOn: false });
  cover.addProp({ id: 'zheng', kind: 'zheng', x: 110, front: true, drawOn: false });
  cover.instant = false;
  void cover.actor('chen').play('pluck', 0.15);
}
applyLang(lang);
show('cover');
