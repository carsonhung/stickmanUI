import { type Story, musicBox, speechVoice, BEARDS, CHARMS, CLIPS, GEAR, HATS, MOODS, MOUNTS, PROPS, propPath, ROBES, type Mood, figureSVG, injectBoil, mountFigure, pick, renderComic, Stage, StoryPlayer, type ClipName, type Costume, type Face, type Facing, type PropKind } from 'stickmanui-rig';
import { TEXT, type Locale } from './i18n';
import { addKitLabels } from './kit-labels';
import { mountPoseEditor } from './pose-editor';
import { THE_GAP } from './story-data';
import { PEACH_GARDEN_OATH } from '../../stories/sango/01-peach-garden-oath';
import { CAST } from '../../stories/sango/cast';
import { CAST as HOUSE } from '../../stories/hongloumeng/cast';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel)!;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

addKitLabels(TEXT);
let lang: Locale = 'en';
const t = (key: string) => TEXT[lang][key] ?? TEXT.en[key] ?? key;

// ---------------------------------------------------------------- icons (line only)

const ICONS: Record<string, string> = {
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  tick: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  cross: '<path d="M6 6l12 12M18 6L6 18"/>',
  heart: '<path d="M12 20C4 14 3 9 6 6.5S11 5 12 8c1-3 4-4 6-1.5S20 14 12 20z"/>',
};
const icon = (name: string, size = 20) =>
  `<svg class="sk-svg" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
$$('[data-icon]').forEach((n) => (n.outerHTML = icon(n.dataset.icon!)));

// ---------------------------------------------------------------- figures in the page

injectBoil();
$('[data-logo]').innerHTML = figureSVG('cheer', { face: 'happy', facing: 0, label: 'stickmanUI' });
$('[data-empty-figure]').innerHTML = figureSVG('shrug', { face: 'calm', ground: true });
$('[data-dialog-figure]').innerHTML = figureSVG('think', { face: 'surprised', ground: true });
mountFigure($('[data-runner]'), { clip: 'run', face: 'happy', tone: 'accent', label: 'Loading' });

function versus(host: HTMLElement, clip: ClipName, facing: 1 | -1, name: string, hp: number, tone: 'ink' | 'accent') {
  host.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'w-28';
  host.append(box);
  mountFigure(box, { clip, facing, tone, face: 'angry' });
  const label = document.createElement('span');
  label.className = 'sk-heading';
  label.dataset.i18n = name;
  label.textContent = t(name);
  const bar = document.createElement('div');
  bar.className = `sk-hp w-28 ${tone === 'accent' ? 'text-sk-accent' : ''}`;
  bar.innerHTML = Array.from({ length: 5 }, (_, i) => `<i data-on="${i < hp}"></i>`).join('');
  host.append(label, bar);
}
versus($('[data-vs-a]'), 'push', 1, 'me', 4, 'accent');
versus($('[data-vs-b]'), 'idle', -1, 'rival', 2, 'ink');

// ---------------------------------------------------------------- story

const STORIES: Record<string, Story> = { gap: THE_GAP, oath: PEACH_GARDEN_OATH };
let story: Story = THE_GAP;
const storyHost = $('[data-stage]');
const stage = new Stage(storyHost, { ...THE_GAP.stage, label: 'Story' });
const count = $('[data-count]');
const nextBtn = $<HTMLButtonElement>('[data-next]');
const prevBtn = $<HTMLButtonElement>('[data-prev]');
// A sound book: autoplay turns the beats, and a voice can read captions and bubbles aloud.
const voice = speechVoice();
const autoplayBox = $<HTMLInputElement>('[data-autoplay]');
const soundBox = $<HTMLInputElement>('[data-sound]');
const makePlayer = (s: Story) => new StoryPlayer(stage, s, {
  lang: () => lang,
  autoplay: autoplayBox.checked,
  voice: soundBox.checked ? voice : undefined,
  onBeat: (i, total) => {
    count.textContent = `${i + 1} / ${total}`;
    $('[data-story-text]').textContent = pick(story.beats[i].caption, lang);
    const pageEl = $('[data-story-page]');
    pageEl.classList.remove('is-turning');
    void pageEl.offsetWidth;
    pageEl.classList.add('is-turning');
    prevBtn.disabled = i === 0;
    nextBtn.textContent = i === total - 1 ? t('end') : t('next');
    nextBtn.dataset.i18n = i === total - 1 ? 'end' : 'next';
  },
});
let player = makePlayer(story);
autoplayBox.addEventListener('change', () => (player.autoplay = autoplayBox.checked));
// Background music follows the story's moods (桃園結義 has them; The Gap plays none).
const music = musicBox();
const musicSwitch = $<HTMLInputElement>('[data-music]');
musicSwitch.addEventListener('change', () => {
  if (musicSwitch.checked) {
    music.start();
    player.music = music;
  } else {
    music.mood(null);
    player.music = undefined;
  }
});
soundBox.addEventListener('change', () => {
  player.voice = soundBox.checked ? voice : undefined;
  if (!soundBox.checked) voice.stop();
  // Read the beat on screen again, now aloud.
  else if (player.index >= 0) void player.goto(player.index);
});

// Story picker: every story shares the one stage; switching starts the new one from its first beat.
const pickHost = $('[data-story-pick]');
pickHost.innerHTML = Object.keys(STORIES)
  .map((k) => `<button type="button" class="sk-chip" aria-pressed="${k === 'gap'}" data-story="${k}">${pick(STORIES[k].title, lang)}</button>`)
  .join('');
pickHost.querySelectorAll<HTMLButtonElement>('button').forEach((b) =>
  b.addEventListener('click', () => {
    pickHost.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    story = STORIES[b.dataset.story!];
    $('[data-story-title]').textContent = pick(story.title, lang);
    player.stop();
    player = makePlayer(story);
    // The new story plays its own moods; one with none lets the music fade.
    if (musicSwitch.checked) player.music = music;
    else music.mood(null);
    void player.goto(0);
    if (!comicHost.hidden) void renderComic(story, comicHost, lang, { cols: 2 });
  }),
);

const advance = () => (player.index === player.total - 1 && !player.playing ? player.restart() : player.next());
nextBtn.addEventListener('click', advance);
prevBtn.addEventListener('click', () => player.prev());
$('[data-restart]').addEventListener('click', () => player.restart());
storyHost.addEventListener('click', advance);
document.addEventListener('keydown', (e) => {
  const tag = (e.target as HTMLElement).tagName;
  if (/INPUT|TEXTAREA|SELECT|BUTTON/.test(tag) || $('[data-story-play]').hidden) return;
  if (e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    void advance();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    void player.prev();
  }
});

// Start the story when it scrolls into view, so the draw-on is seen rather than missed.
new IntersectionObserver((entries, io) => {
  if (entries.some((e) => e.isIntersecting)) {
    io.disconnect();
    void player.goto(0);
  }
}, { threshold: 0.4 }).observe(storyHost);

const comicHost = $('[data-comic]');
$$('[data-view-group] button').forEach((b) =>
  b.addEventListener('click', async () => {
    $$('[data-view-group] button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const comic = b.dataset.view === 'comic';
    $('[data-story-play]').hidden = comic;
    comicHost.hidden = !comic;
    if (comic) await renderComic(story, comicHost, lang, { cols: 2 });
  }),
);

// ---------------------------------------------------------------- rig playground

const rigHost = $('[data-rig-stage]');
const rig = new Stage(rigHost, { width: 480, height: 360, groundY: 320, label: 'Rig playground' });
let fig = rig.addActor({ id: 'fig', x: 240, face: 'happy', tone: 'accent' });
let currentClip: ClipName = 'idle';

const clipNames = Object.keys(CLIPS) as ClipName[];
const clipsHost = $('[data-clips]');
clipsHost.innerHTML = clipNames
  .map((c) => `<button type="button" class="sk-chip" aria-pressed="${c === 'idle'}" data-clip="${c}" data-i18n="clip_${c}">${t(`clip_${c}`)}</button>`)
  .join('');
clipsHost.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-clip]');
  if (!b) return;
  currentClip = b.dataset.clip as ClipName;
  $$('[data-clip]', clipsHost).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  void fig.play(currentClip);
});

const faces: Face[] = ['calm', 'happy', 'sad', 'surprised', 'angry', 'sleepy', 'none'];
const facesHost = $('[data-faces]');
facesHost.innerHTML = faces
  .map((f) => `<button type="button" class="sk-chip" aria-pressed="${f === 'happy'}" data-face="${f}" data-i18n="face_${f}">${t(`face_${f}`)}</button>`)
  .join('');
facesHost.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-face]');
  if (!b) return;
  fig.face = b.dataset.face as Face;
  $$('[data-face]', facesHost).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
});

// Costumes: a plain figure, people from both book series, and every piece on its own.
type Named = { name: Record<Locale, string>; costume: Costume };
const people: Record<string, Named> = {
  liu: { ...CAST.liu, costume: { ...CAST.liu.costume, gear: 'sword', gearB: 'sword' } },
  guan: { ...CAST.guan, costume: { ...CAST.guan.costume, gear: 'glaive', gearB: 'none' } },
  zhang: { ...CAST.zhang, costume: { ...CAST.zhang.costume, gear: 'spear', gearB: 'none' } },
  zhuge: CAST.zhuge,
  cao: CAST.cao,
  zhao: CAST.zhao,
  daiyu: HOUSE.daiyu,
  baoyu: HOUSE.baoyu,
  xifeng: HOUSE.xifeng,
  liulaolao: HOUSE.liulaolao,
};
const castName = (k: string) => (k === 'plain' ? t('costume_plain') : pick(people[k].name, lang));
const costumesHost = $('[data-costumes]');
costumesHost.innerHTML = ['plain', ...Object.keys(people)]
  .map((k) => `<button type="button" class="sk-chip" aria-pressed="${k === 'plain'}" data-costume="${k}">${castName(k)}</button>`)
  .join('');

const PARTS = { hat: HATS, beard: BEARDS, robe: ROBES, charm: CHARMS, gear: GEAR, gearB: GEAR, mount: MOUNTS } as const;
type Part = keyof typeof PARTS;
const partLabel: Record<Part, string> = { hat: 'hat', beard: 'beard', robe: 'robe', charm: 'charm', gear: 'gearF', gearB: 'gearB', mount: 'mount' };
const partPrefix = (p: Part) => (p === 'gearB' ? 'gear' : p);
const partsHost = $('[data-costume-parts]');
partsHost.innerHTML = (Object.keys(PARTS) as Part[])
  .map((p) => `<label class="flex flex-col gap-1"><span class="sk-hint" data-i18n="${partLabel[p]}">${t(partLabel[p])}</span>
    <select class="sk-select" data-part="${p}">${PARTS[p].map((v) => `<option value="${v}" data-i18n="${partPrefix(p)}_${v}">${t(`${partPrefix(p)}_${v}`)}</option>`).join('')}</select></label>`)
  .join('');
const syncParts = () =>
  $$<HTMLSelectElement>('[data-part]', partsHost).forEach((sel) => (sel.value = (fig.costume as Record<string, string | undefined>)[sel.dataset.part!] ?? 'none'));
const dress = (c: Costume) => {
  // Every piece is named, so nothing from the last costume is left behind.
  fig.costume = { hat: 'none', beard: 'none', robe: 'none', charm: 'none', gear: 'none', gearB: 'none', mount: 'none', ...c };
  syncParts();
};
costumesHost.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-costume]');
  if (!b) return;
  dress(b.dataset.costume === 'plain' ? {} : people[b.dataset.costume!].costume);
  $$('[data-costume]', costumesHost).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
});
partsHost.addEventListener('change', (e) => {
  const sel = e.target as HTMLSelectElement;
  dress({ ...fig.costume, [sel.dataset.part!]: sel.value });
  $$('[data-costume]', costumesHost).forEach((x) => x.setAttribute('aria-pressed', 'false'));
});

$$('[data-fps] button').forEach((b) =>
  b.addEventListener('click', () => {
    rig.fps = Number(b.dataset.v);
    $$('[data-fps] button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }),
);
// Right, then out at the reader, then left, then out again, then right.
let lastSide: Facing = 1;
$('[data-turn]').addEventListener('click', () => {
  const next: Facing = fig.facing === 0 ? (lastSide === 1 ? -1 : 1) : 0;
  if (fig.facing !== 0) lastSide = fig.facing;
  fig.turn(next);
});
$('[data-walk]').addEventListener('click', async () => {
  await fig.moveTo(fig.x < 240 ? 400 : 80, { then: currentClip === 'walk' || currentClip === 'run' ? 'idle' : currentClip });
});
$('[data-redraw]').addEventListener('click', async () => {
  const { face, costume } = fig;
  await rig.removeActor('fig');
  fig = rig.addActor({ id: 'fig', x: 240, face, costume, tone: 'accent' });
  void fig.play(currentClip);
});

// Every prop, drawn small in a gallery; a tile toggles that prop on the playground stage.
const propKinds = Object.keys(PROPS) as PropKind[];
const SKY = new Set(['cloud', 'sun', 'moon', 'star', 'bird', 'geese', 'butterfly', 'heart', 'question', 'exclaim', 'zzz', 'lantern']);
const BIG = new Set(['house', 'cottage', 'gate', 'moongate', 'pavilion', 'ship', 'mountain', 'tent', 'bridge', 'screen', 'bed', 'plum', 'peach', 'tree', 'bamboo', 'well', 'cart', 'table']);
const propSpots: Record<string, { x: number; z?: number; scale?: number }> = {
  tree: { x: 70 }, peach: { x: 400 }, altar: { x: 400 }, jar: { x: 330 }, house: { x: 400, scale: 0.9 }, door: { x: 370 }, box: { x: 330 }, ball: { x: 300 },
  chair: { x: 150 }, sign: { x: 420 }, cloud: { x: 120, z: 240 }, sun: { x: 410, z: 250, scale: 0.7 }, moon: { x: 410, z: 250, scale: 0.7 },
};
// Props without a set place are spread over the right of the stage, so several do not stack.
const spotFor = (k: PropKind) => {
  const x = 300 + ((propKinds.indexOf(k) * 47) % 150);
  return propSpots[k] ?? (SKY.has(k) ? { x, z: 220 } : BIG.has(k) ? { x, scale: 0.7 } : { x });
};
const propsHost = $('[data-props]');
propsHost.innerHTML = propKinds
  .map((k) => `<button type="button" class="prop-tile" aria-pressed="false" data-prop="${k}"><svg aria-hidden="true"><path d="${propPath(k, { text: '' })}"/></svg><span data-i18n="prop_${k}">${t(`prop_${k}`)}</span></button>`)
  .join('');
$('[data-prop-count]').textContent = `· ${propKinds.length}`;
// Fit each drawing to its tile once it is on the page and can be measured.
requestAnimationFrame(() =>
  $$<SVGSVGElement>('.prop-tile svg', propsHost).forEach((svg) => {
    const b = (svg.firstElementChild as SVGPathElement).getBBox();
    const pad = Math.max(b.width, b.height) * 0.08 + 2;
    svg.setAttribute('viewBox', `${b.x - pad} ${b.y - pad} ${b.width + pad * 2} ${b.height + pad * 2}`);
  }),
);
propsHost.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-prop]');
  if (!b) return;
  const kind = b.dataset.prop as PropKind;
  const on = b.getAttribute('aria-pressed') === 'true';
  b.setAttribute('aria-pressed', String(!on));
  if (on) void rig.removeProp(kind);
  else rig.addProp({ id: kind, kind, ...spotFor(kind), text: kind === 'sign' ? t('signText') : undefined });
});
$('[data-clear-props]').addEventListener('click', () => {
  $$('[data-prop][aria-pressed="true"]', propsHost).forEach((b) => {
    b.setAttribute('aria-pressed', 'false');
    void rig.removeProp(b.dataset.prop!);
  });
});

// Music: each mood on its own, played on the page's one music box.
const moodsHost = $('[data-moods]');
moodsHost.innerHTML = [...MOODS, 'stop']
  .map((m) => `<button type="button" class="sk-chip" aria-pressed="false" data-mood="${m}" data-i18n="${m === 'stop' ? 'musicStop' : `mood_${m}`}">${t(m === 'stop' ? 'musicStop' : `mood_${m}`)}</button>`)
  .join('');
moodsHost.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-mood]');
  if (!b) return;
  const m = b.dataset.mood!;
  $$('[data-mood]', moodsHost).forEach((x) => x.setAttribute('aria-pressed', String(x === b && m !== 'stop')));
  if (m === 'stop') {
    music.mood(null);
    return;
  }
  if (!music.playing) music.start();
  music.mood(m as Mood);
});

// A poem on the picture: down the side in Chinese, across in English.
const verseBtn = $('[data-verse]');
const writeVerse = () => {
  void rig.verse(null);
  if (verseBtn.getAttribute('aria-pressed') === 'true') void rig.verse(t('verseText'), { across: lang === 'en', side: 'left' });
};
verseBtn.addEventListener('click', () => {
  verseBtn.setAttribute('aria-pressed', String(verseBtn.getAttribute('aria-pressed') !== 'true'));
  writeVerse();
});

// ---------------------------------------------------------------- pose editor

mountPoseEditor($('[data-pose-editor]'), t);

// ---------------------------------------------------------------- page controls

function applyLang(next: Locale) {
  lang = next;
  // Shared with the 三國演義 books page, so the language follows the reader across pages.
  localStorage.setItem('stickmanui-lang', next);
  document.documentElement.lang = next;
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.lang === next)));
  $$('[data-i18n]').forEach((n) => (n.textContent = t(n.dataset.i18n!)));
  $$('[data-i18n-placeholder]').forEach((n) => n.setAttribute('placeholder', t(n.dataset.i18nPlaceholder!)));
  $$('[data-i18n-label]').forEach((n) => n.setAttribute('aria-label', t(n.dataset.i18nLabel!)));
  $('[data-story-title]').textContent = pick(story.title, next);
  pickHost.querySelectorAll<HTMLButtonElement>('button').forEach((b) => (b.textContent = pick(STORIES[b.dataset.story!].title, next)));
  document.querySelectorAll<HTMLButtonElement>('[data-costume]').forEach((b) => (b.textContent = castName(b.dataset.costume!)));
  writeVerse();
  const sign = rig.props.get('sign');
  if (sign) rig.addProp({ ...sign.spec, text: t('signText'), drawOn: false });
  if (player.index >= 0) void player.goto(player.index, false);
  if (!comicHost.hidden) void renderComic(story, comicHost, lang, { cols: 2 });
}
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang as Locale)));
const savedLang = localStorage.getItem('stickmanui-lang') as Locale | null;
if (savedLang && savedLang !== 'en' && savedLang in TEXT) applyLang(savedLang);

$$('[data-theme-group] button').forEach((b) =>
  b.addEventListener('click', () => {
    $$('[data-theme-group] button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (b.dataset.theme === 'chalk') document.body.dataset.skTheme = 'chalk';
    else delete document.body.dataset.skTheme;
  }),
);

const boil = $<HTMLInputElement>('[data-boil]');
const setBoil = () => {
  for (const s of [storyHost, rigHost, $('[data-logo]')]) s.querySelector('svg')?.classList.toggle('sk-boil', boil.checked);
  $('[data-logo]').classList.toggle('sk-boil', false);
};
boil.addEventListener('change', setBoil);
setBoil();

const motion = $<HTMLInputElement>('[data-motion]');
motion.addEventListener('change', () => {
  if (motion.checked) document.body.dataset.skMotion = 'reduce';
  else delete document.body.dataset.skMotion;
});

// ---------------------------------------------------------------- components

const slider = $<HTMLInputElement>('[data-slider]');
const fillSlider = () => slider.style.setProperty('--sk-fill', `${slider.value}%`);
slider.addEventListener('input', fillSlider);
fillSlider();

$$('[data-chips] .sk-chip').forEach((c) =>
  c.addEventListener('click', () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'))),
);

const rating = $('[data-rating]');
rating.innerHTML = [1, 2, 3, 4, 5].map((n) => `<button type="button" aria-pressed="${n <= 3}" aria-label="${n}">${icon('heart', 22)}</button>`).join('');
rating.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button');
  if (!b) return;
  const n = Number(b.getAttribute('aria-label'));
  $$('button', rating).forEach((x, i) => x.setAttribute('aria-pressed', String(i < n)));
});

let progress = 60;
const bar = $('[data-progress]');
setInterval(() => {
  progress = progress >= 100 ? 0 : progress + 10;
  bar.style.setProperty('--sk-value', String(progress));
  bar.setAttribute('aria-valuenow', String(progress));
  $('[data-progress-text]').textContent = `${progress}%`;
}, 1600);

function toast(title: string, body: string, clip: ClipName, tone: 'info' | 'success' | 'danger' = 'success') {
  const host = $('[data-toasts]');
  const el = document.createElement('div');
  el.className = `sk-alert sk-alert-${tone} sk-toast`;
  el.setAttribute('role', 'status');
  el.innerHTML = `<span class="w-14 shrink-0" data-fig></span><div><p class="sk-alert-title"></p><p class="m-0"></p></div>`;
  $('.sk-alert-title', el).textContent = title;
  $('p.m-0', el).textContent = body;
  host.append(el);
  const { stage: s } = mountFigure($('[data-fig]', el), { clip, face: 'happy', ground: false, width: 100 });
  setTimeout(() => {
    el.classList.add('is-leaving');
    setTimeout(() => {
      s.destroy();
      el.remove();
    }, 300);
  }, 3200);
}
$('[data-toast]').addEventListener('click', () => toast(t('toastT'), t('toastB'), 'cheer'));

const dialog = $<HTMLDialogElement>('[data-dialog]');
$('[data-open-dialog]').addEventListener('click', () => dialog.showModal());
$('[data-danger-btn]').addEventListener('click', () => dialog.showModal());
dialog.addEventListener('close', () => {
  if (dialog.returnValue === 'erase') toast(t('erased'), t('erasedB'), 'shrug', 'danger');
});
