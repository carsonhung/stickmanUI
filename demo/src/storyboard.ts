// The storyboard page: plan a story as still panels, check them, then watch the same panels move.
import { CLIPS, figureSVG, MOODS, musicBox, speechVoice, Stage, StoryPlayer, type BubbleStyle, type ClipName, type Costume, type Facing, type Mood, type PropKind, type Tone } from 'stickmanui-rig';
import { CAST as HEROES } from '../../stories/sango/cast';
import { CAST as HOUSE } from '../../stories/hongloumeng/cast';
import { TEXT, type Locale } from './i18n';
import { addKitLabels } from './kit-labels';
import { BIG, FACES, fitPropTiles, partLabel, partPrefix, PARTS, propTiles, SKY, type Part } from './kit-parts';
import {
  blankPanel, carryOn, drawPanel, freeId, isSign, panelTime, readBoard, review, shotView, SIZE, stretches, toCode, toStory,
  type Arrive, type Board, type Panel, type Person, type Shot, type Spot, type Thing,
} from './storyboard-model';
import { BOARD_TEXT } from './storyboard-text';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel)!;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

addKitLabels(TEXT);
const load = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const store = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
};
const LANG = 'stickmanui-lang';
const KEY = 'stickmanui-storyboard';
const savedLang = load(LANG);
let lang: Locale = savedLang && savedLang in TEXT ? (savedLang as Locale) : 'en';
const t = (key: string, vars: Record<string, string | number> = {}) =>
  (BOARD_TEXT[lang][key] ?? TEXT[lang][key] ?? TEXT.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));

// ---------------------------------------------------------------- a first board to change

function sample(): Board {
  const spot = (id: string, x: number, o: Partial<Spot> = {}): Spot => ({ id, x, facing: 1, face: 'calm', clip: 'idle', arrive: 'draw', ...o });
  const things: Thing[] = [
    { id: 't1', kind: 'box', x: 350, z: 0, scale: 1, tone: 'ink', front: false },
    { id: 't2', kind: 'tree', x: 90, z: 0, scale: 1.2, tone: 'ink', front: false },
    { id: 't3', kind: 'cloud', x: 520, z: 250, scale: 1, tone: 'soft', front: false },
  ];
  const panel = (o: Partial<Panel>): Panel => ({ ...blankPanel(), things: structuredClone(things), ...o });
  return {
    title: t('s_title'),
    cast: {
      p1: { name: t('s_mei'), costume: { hat: 'bun' }, tone: 'accent', scale: 1 },
      p2: { name: t('s_kit'), costume: { hat: 'band' }, tone: 'ink', scale: 1 },
    },
    panels: [
      panel({ caption: t('s_1'), note: t('s_n1'), mood: 'calm', people: [spot('p1', 280, { arrive: 'left', clip: 'point', face: 'surprised' })] }),
      panel({ caption: t('s_2'), shot: 'close', on: 'p1', mood: 'mystery', people: [spot('p1', 280, { clip: 'think' })], lines: [{ who: 'p1', text: t('s_2l'), style: 'thought' }] }),
      panel({
        caption: t('s_3'), mood: 'comic', lines: [{ who: 'p2', text: t('s_3l'), style: 'shout' }],
        people: [spot('p1', 280, { face: 'surprised' }), spot('p2', 450, { arrive: 'right', facing: -1, clip: 'wave', face: 'surprised' })],
      }),
      panel({
        caption: t('s_4'), shot: 'close', on: 'p2', mood: 'warm', lines: [{ who: 'p2', text: t('s_4l'), style: 'speech' }],
        people: [spot('p1', 280, { face: 'surprised' }), spot('p2', 450, { facing: -1, clip: 'shrug' })],
      }),
      panel({
        caption: t('s_5'), shot: 'medium', move: true, mood: 'triumph', lines: [{ who: 'p1', text: t('s_5l'), style: 'speech' }],
        people: [spot('p1', 280, { face: 'happy', clip: 'cheer' }), spot('p2', 450, { facing: -1, face: 'happy', clip: 'wave' })],
      }),
    ],
  };
}

// ---------------------------------------------------------------- state and undo

const open = (): Board | null => {
  try {
    return readBoard(JSON.parse(load(KEY) ?? 'null'));
  } catch {
    return null;
  }
};
let board: Board = open() ?? sample();
let at = 0;
/** The person (p…) or thing (t…) being changed. */
let selected: string | null = null;
let view: 'plan' | 'check' | 'animate' = 'plan';

type Moment = { board: Board; at: number };
const past: Moment[] = [];
let future: Moment[] = [];
let lastKey = '';

const panel = () => board.panels[at];
const spotOf = (id: string | null) => panel().people.find((s) => s.id === id);
const thingOf = (id: string | null) => panel().things.find((x) => x.id === id);

/** Change the board. Changes in a row with the same `key` (typing, sliding) undo as one. */
function change(f: (b: Board) => void, key = '') {
  if (!key || key !== lastKey) past.push({ board: structuredClone(board), at });
  if (past.length > 100) past.shift();
  lastKey = key;
  future = [];
  f(board);
  saved();
}

function saved() {
  message(store(KEY, JSON.stringify(board)) ? '' : t('noStore'));
  draw();
}

function travel(from: Moment[], to: Moment[]) {
  const m = from.pop();
  if (!m) return;
  to.push({ board, at });
  ({ board, at } = m);
  lastKey = '';
  saved();
}

function message(text: string) {
  const el = $('[data-message]');
  el.textContent = text;
  el.hidden = !text;
}

// ---------------------------------------------------------------- stills

const scratch = new Stage($('[data-scratch]').appendChild(document.createElement('div')), SIZE);
const stills = new Map<string, string>();

/** A panel through its camera, as markup. Kept, so only a panel that changed is drawn again. */
function still(p: Panel): string {
  const key = JSON.stringify([p.shot, p.on, p.people, p.things, p.lines, p.people.map((s) => board.cast[s.id])]);
  let html = stills.get(key);
  if (!html) {
    drawPanel(scratch, board, p, true);
    const shot = scratch.snapshot();
    html = `<div class="sb-still" aria-hidden="true"><div class="sk-stage">${shot.svg}<div class="sk-stage-layer">${shot.layer}</div></div></div>`;
    if (stills.size > 200) stills.clear();
    stills.set(key, html);
  }
  return html;
}

const fit = new ResizeObserver((list) => list.forEach((e) => e.contentRect.width && (e.target as HTMLElement).style.setProperty('--s', String(e.contentRect.width / SIZE.width))));
/** Replace a host's markup, letting go of the stills that were in it. */
function fill(host: HTMLElement, html: string) {
  $$('.sb-still', host).forEach((s) => fit.unobserve(s));
  host.innerHTML = html;
  $$('.sb-still', host).forEach((s) => fit.observe(s));
}

// ---------------------------------------------------------------- plan: the picture

const stageHost = $('[data-stage]');
const stage = new Stage(stageHost, SIZE);
stageHost.insertAdjacentHTML('beforeend', `<svg class="sb-overlay" viewBox="0 0 ${SIZE.width} ${SIZE.height}" aria-hidden="true"></svg>`);

type Box = { x: number; y: number; w: number; h: number };

/** A person's or thing's outline on the stage, in stage units. */
function boxOf(id: string): Box | null {
  const a = stage.actors.get(id);
  const p = stage.props.get(id);
  const it = a ?? p;
  if (!it) return null;
  const b = it.g.getBBox();
  const k = a ? a.scale : (p!.spec.scale ?? 1);
  return { x: it.x + b.x * k, y: SIZE.groundY - it.z + b.y * k, w: b.width * k, h: b.height * k };
}

function drawOverlay() {
  const v = shotView(board, panel());
  const r = (c: string, b: Box, pad = 0) =>
    `<rect class="${c}" x="${b.x - pad}" y="${b.y - pad}" width="${b.w + pad * 2}" height="${b.h + pad * 2}"/>`;
  const box = selected ? boxOf(selected) : null;
  $('.sb-overlay', stageHost).innerHTML =
    (v.zoom > 1 ? r('sb-frame', { x: v.x, y: v.y, w: SIZE.width / v.zoom, h: SIZE.height / v.zoom }) : '') + (box ? r('sb-selected', box, 5) : '');
}

const stagePoint = (e: PointerEvent) => {
  const r = stage.svg.getBoundingClientRect();
  return { x: ((e.clientX - r.left) / r.width) * SIZE.width, y: ((e.clientY - r.top) / r.height) * SIZE.height };
};

/** What is under a point: people before things, and the smallest first, so rain does not hide a ball. */
function hit(x: number, y: number): string | null {
  const under = (ids: string[]) =>
    ids
      .map((id) => ({ id, b: boxOf(id) }))
      .filter((o): o is { id: string; b: Box } => !!o.b && x > o.b.x - 6 && x < o.b.x + o.b.w + 6 && y > o.b.y - 6 && y < o.b.y + o.b.h + 6)
      .sort((a, b) => a.b.w * a.b.h - b.b.w * b.b.h)[0]?.id;
  return under(panel().people.map((s) => s.id)) ?? under(panel().things.map((o) => o.id)) ?? null;
}

const clampX = (x: number) => Math.round(Math.max(0, Math.min(SIZE.width, x)));
const clampZ = (z: number) => {
  // Things near the ground settle on it.
  const r = Math.round(Math.max(-30, Math.min(SIZE.groundY, z)));
  return Math.abs(r) < 6 ? 0 : r;
};

let drag: { id: string; dx: number; dy: number; moved: boolean; x: number; z: number } | null = null;
stageHost.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  const bubble = (e.target as HTMLElement).closest<HTMLElement>('[data-speaker]');
  const p = stagePoint(e);
  select(bubble?.dataset.speaker ?? hit(p.x, p.y));
  const it = selected ? (stage.actors.get(selected) ?? stage.props.get(selected)) : null;
  if (!it || !selected) return;
  drag = { id: selected, dx: it.x - p.x, dy: it.z + p.y, moved: false, x: it.x, z: it.z };
  stageHost.setPointerCapture(e.pointerId);
});
stageHost.addEventListener('pointermove', (e) => {
  const p = stagePoint(e);
  if (!drag) {
    stageHost.style.cursor = hit(p.x, p.y) ? 'grab' : '';
    return;
  }
  const x = clampX(p.x + drag.dx);
  if (!drag.moved && Math.abs(x - drag.x) < 3 && Math.abs(drag.dy - p.y - drag.z) < 3) return;
  drag.moved = true;
  stageHost.style.cursor = 'grabbing';
  drag.x = x;
  const a = stage.actors.get(drag.id);
  if (a) a.x = x;
  else {
    const o = stage.props.get(drag.id)!;
    o.x = x;
    o.z = drag.z = clampZ(drag.dy - p.y);
  }
  stage.render();
  drawOverlay();
});
const drop = () => {
  const d = drag;
  drag = null;
  if (d?.moved) place(d.id, d.x, d.z);
};
stageHost.addEventListener('pointerup', drop);
stageHost.addEventListener('pointercancel', drop);

function place(id: string, x: number, z: number, key = '') {
  change(() => {
    const s = spotOf(id);
    if (s) s.x = clampX(x);
    const o = thingOf(id);
    if (o) Object.assign(o, { x: clampX(x), z });
  }, key);
}

stageHost.addEventListener('keydown', (e) => {
  const it = spotOf(selected) ?? thingOf(selected);
  if (!it) return;
  const by = e.shiftKey ? 40 : 8;
  const go: Record<string, [number, number]> = { ArrowLeft: [-by, 0], ArrowRight: [by, 0], ArrowUp: [0, by], ArrowDown: [0, -by] };
  if (go[e.key]) {
    e.preventDefault();
    const [dx, dz] = go[e.key];
    place(it.id, it.x + dx, clampZ(('z' in it ? it.z : 0) + dz), `nudge ${at} ${it.id}`);
  } else if (e.key === 'Delete' || e.key === 'Backspace') {
    e.preventDefault();
    removeSelected();
  }
});

function select(id: string | null) {
  if (id === selected) return;
  selected = id;
  drawOverlay();
  drawHere();
  drawInspector();
}

function removeSelected() {
  const id = selected;
  if (!id) return;
  selected = null;
  change(() => {
    const p = panel();
    p.people = p.people.filter((s) => s.id !== id);
    p.things = p.things.filter((o) => o.id !== id);
    p.lines = p.lines.filter((l) => l.who !== id);
    if (p.on === id) p.on = '';
  });
}

// ---------------------------------------------------------------- plan: the forms

const option = (v: string, label: string, now: string) => `<option value="${esc(v)}"${v === now ? ' selected' : ''}>${esc(label)}</option>`;
const field = (label: string, control: string) => `<label class="flex flex-col gap-1"><span class="sk-hint">${label}</span>${control}</label>`;
const segmented = (f: string, label: string, items: [string, string][], now: string) =>
  `<div class="flex flex-col items-start gap-1"><span class="sk-hint">${label}</span><div class="sk-segmented" role="group" aria-label="${label}">${items
    .map(([v, text]) => `<button type="button" data-set="${f}" data-v="${v}" aria-pressed="${v === now}">${text}</button>`)
    .join('')}</div></div>`;
const slider = (f: string, label: string, v: number, min: number, max: number, step: number) =>
  field(label, `<input type="range" class="sk-slider" data-f="${f}" min="${min}" max="${max}" step="${step}" value="${v}" style="--sk-fill:${((v - min) / (max - min)) * 100}%" />`);
const pens = () => (['ink', 'accent', 'soft'] as Tone[]).map((k): [string, string] => [k, t(`pen_${k}`)]);

const inspector = $('[data-inspector]');
function drawInspector() {
  const s = spotOf(selected);
  const o = thingOf(selected);
  const head = (text: string) => `<h2 class="sk-panel-title">${esc(text)}</h2>`;
  const remove = `<button type="button" class="sk-btn sk-btn-sm sk-btn-danger self-start" data-do="remove">${t('remove')}</button>`;
  if (s) {
    const who = board.cast[s.id];
    const isNew = !board.panels[at - 1]?.people.some((n) => n.id === s.id);
    inspector.innerHTML =
      head(who.name) +
      segmented('facing', t('looking'), [['-1', t('left')], ['0', t('front')], ['1', t('right')]], String(s.facing)) +
      field(t('faceT'), `<select class="sk-select" data-f="face">${FACES.map((f) => option(f, t(`face_${f}`), s.face)).join('')}</select>`) +
      `<div class="flex flex-col gap-1"><span class="sk-hint">${t('pose')}</span><div class="sb-poses" role="group" aria-label="${t('pose')}">${(Object.keys(CLIPS) as ClipName[])
        .map((c) => `<button type="button" class="prop-tile" data-set="clip" data-v="${c}" aria-pressed="${c === s.clip}">${figureSVG(c, { facing: s.facing })}<span>${t(`clip_${c}`)}</span></button>`)
        .join('')}</div></div>` +
      (isNew ? field(t('arrive'), `<select class="sk-select" data-f="arrive">${(['draw', 'left', 'right'] as Arrive[]).map((a) => option(a, t(`arrive_${a}`), s.arrive)).join('')}</select>`) : '') +
      `<details data-looks><summary class="sk-heading cursor-pointer">${t('looks')}</summary><div class="mt-3 flex flex-col gap-3">` +
      field(t('name'), `<input class="sk-input" data-f="name" maxlength="60" value="${esc(who.name)}" />`) +
      segmented('personTone', t('pen'), pens(), who.tone) +
      slider('personScale', t('size'), who.scale, 0.6, 1.3, 0.05) +
      `<div class="grid grid-cols-2 gap-3">${(Object.keys(PARTS) as Part[])
        .map((p) => field(t(partLabel[p]), `<select class="sk-select" data-f="part" data-part="${p}">${PARTS[p].map((v) => option(v, t(`${partPrefix(p)}_${v}`), who.costume[p] ?? 'none')).join('')}</select>`))
        .join('')}</div></div></details>` +
      remove;
    return;
  }
  if (o) {
    inspector.innerHTML =
      head(t(`prop_${o.kind}`)) +
      (isSign(o.kind) ? field(t('words'), `<input class="sk-input" data-f="text" maxlength="40" value="${esc(o.text ?? '')}" />`) : '') +
      slider('scale', t('size'), o.scale, 0.3, 2.5, 0.1) +
      (stretches(o.kind) ? slider('w', t('width'), o.w ?? 140, 20, 640, 10) : '') +
      segmented('tone', t('pen'), pens(), o.tone) +
      `<label class="sk-field-row"><input type="checkbox" class="sk-switch" data-f="front"${o.front ? ' checked' : ''} /><span>${t('inFront')}</span></label>` +
      remove;
    return;
  }
  inspector.innerHTML = head(t('selection')) + `<p class="sk-hint m-0">${t('pickHint')}</p>`;
}

const card = $('[data-panel-card]');
function drawCard() {
  const p = panel();
  const last = board.panels.length - 1;
  card.innerHTML =
    `<h2 class="sk-panel-title">${t('panelN', { n: at + 1 })}</h2>` +
    (at > 0 ? segmented('move', t('toShot'), [['', t('cut')], ['1', t('moveCam')]], p.move ? '1' : '') : '') +
    field(t('mood'), `<select class="sk-select" data-f="mood">${option('', t('moodSame'), p.mood)}${MOODS.map((m) => option(m, t(`mood_${m}`), p.mood)).join('')}</select>`) +
    field(t('note'), `<textarea class="sk-textarea sb-short" rows="2" maxlength="2000" data-f="note" placeholder="${t('notePh')}">${esc(p.note)}</textarea>`) +
    `<div class="flex flex-wrap gap-2">
      <button type="button" class="sk-btn sk-btn-sm" data-do="earlier"${at === 0 ? ' disabled' : ''}>${t('earlier')}</button>
      <button type="button" class="sk-btn sk-btn-sm" data-do="later"${at === last ? ' disabled' : ''}>${t('later')}</button>
      <button type="button" class="sk-btn sk-btn-sm" data-do="copyPanel">${t('copy')}</button>
      <button type="button" class="sk-btn sk-btn-sm sk-btn-danger" data-do="deletePanel">${t('del')}</button></div>`;
}

function drawHere() {
  const p = panel();
  const chip = (id: string, label: string) => `<button type="button" class="sk-chip" data-pick="${id}" aria-pressed="${id === selected}">${esc(label)}</button>`;
  $('[data-here]').innerHTML = [...p.people.map((s) => chip(s.id, board.cast[s.id].name)), ...p.things.map((o) => chip(o.id, t(`prop_${o.kind}`)))].join('');
}

function drawLines() {
  const p = panel();
  $('[data-lines]').innerHTML = p.lines.length
    ? p.lines
        .map(
          (l, i) => `<div class="sb-line" data-line="${i}">
        <select class="sk-select" data-f="who" aria-label="${t('who')}">${p.people.map((s) => option(s.id, board.cast[s.id].name, l.who)).join('')}</select>
        <select class="sk-select" data-f="style" aria-label="${t('style')}">${(['speech', 'thought', 'shout'] as BubbleStyle[]).map((v) => option(v, t(`say_${v}`), l.style)).join('')}</select>
        <button type="button" class="sk-btn sk-btn-ghost sk-btn-sm" data-do="removeLine" aria-label="${t('removeLine')}">✕</button>
        <input class="sk-input" data-f="line" maxlength="400" value="${esc(l.text)}" placeholder="${t('linePh')}" aria-label="${t('linePh')}" /></div>`,
        )
        .join('')
    : `<p class="sk-hint m-0">${t('noLines')}</p>`;
  $<HTMLButtonElement>('[data-do="addLine"]').disabled = !p.people.length;
}

const strip = $('[data-strip]');
let shownAt = -1;
function drawStrip() {
  const scroll = strip.scrollLeft;
  fill(
    strip,
    board.panels
      .map(
        (p, i) => `<div role="button" tabindex="0" class="sb-thumb" draggable="true" data-go="${i}"${i === at ? ' aria-current="true"' : ''} aria-label="${t('panelN', { n: i + 1 })}. ${esc(p.caption)}">
        ${still(p)}<span class="sb-thumb-words">${i + 1}. ${esc(p.caption || t(`shot_${p.shot}`))}</span></div>`,
      )
      .join('') + `<button type="button" class="sk-btn sk-btn-sm sb-add" data-do="addPanel">${t('addPanel')}</button>`,
  );
  strip.scrollLeft = scroll;
  if (shownAt !== at) {
    // Scroll the row only, never the page.
    const el = strip.children[at] as HTMLElement;
    const x = el.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    if (x < 0 || x + el.offsetWidth > strip.clientWidth) strip.scrollLeft += x - 12;
    shownAt = at;
  }
}

/** Redraw part of the page, keeping the keyboard, the scroll and what is open where they were. */
function redraw(host: HTMLElement, f: () => void) {
  const a = host.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null;
  // Typing goes on in the field as it is.
  if (a?.matches('input:not([type="checkbox"]), textarea')) return;
  const scroll = $('.sb-poses', host)?.scrollTop ?? 0;
  const looks = !!$<HTMLDetailsElement>('[data-looks]', host)?.open;
  const id = (n: HTMLElement) => {
    const { f: name, part, set, v, do: act, pick } = n.dataset;
    return JSON.stringify([n.tagName === 'SUMMARY', name, part, set, v, act, pick, n.closest<HTMLElement>('[data-line]')?.dataset.line]);
  };
  const was = a && id(a);
  const panelFocused = a?.dataset.go !== undefined;
  f();
  const details = $<HTMLDetailsElement>('[data-looks]', host);
  if (details) details.open = looks;
  const poses = $('.sb-poses', host);
  if (poses) poses.scrollTop = scroll;
  if (!a) return;
  const next = panelFocused ? $(`[data-go="${at}"]`, host) : $$('summary, button, select, input', host).find((n) => id(n) === was);
  next?.focus({ preventScroll: true });
}

function draw() {
  at = Math.max(0, Math.min(board.panels.length - 1, at));
  if (selected && !spotOf(selected) && !thingOf(selected)) selected = null;
  $<HTMLButtonElement>('[data-do="undo"]').disabled = !past.length;
  $<HTMLButtonElement>('[data-do="redo"]').disabled = !future.length;
  const title = $<HTMLInputElement>('[data-title]');
  if (document.activeElement !== title) title.value = board.title;
  if (view === 'check') return drawCheck();
  if (view !== 'plan') return;
  const p = panel();
  drawPanel(stage, board, p, false);
  drawOverlay();
  redraw(strip, drawStrip);
  redraw($('[data-here]'), drawHere);
  redraw($('[data-lines]'), drawLines);
  redraw(inspector, drawInspector);
  redraw(card, drawCard);
  const caption = $<HTMLTextAreaElement>('[data-caption]');
  if (document.activeElement !== caption) caption.value = p.caption;
  $$('[data-shot]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.shot === p.shot)));
  const on = $<HTMLSelectElement>('[data-on]');
  on.innerHTML = option('', t('everyone'), p.on) + p.people.map((s) => option(s.id, board.cast[s.id].name, p.on)).join('');
  on.hidden = p.shot === 'wide';
}

function goTo(i: number) {
  const a = document.activeElement as HTMLElement | null;
  if (a?.matches('input, textarea')) a.blur();
  at = i;
  selected = null;
  lastKey = '';
  draw();
}

// ---------------------------------------------------------------- plan: changes

/** Everything set from a form control, by its `data-f` or `data-set` name. */
function setValue(f: string, v: string, el: HTMLElement) {
  const s = spotOf(selected);
  const o = thingOf(selected);
  const p = panel();
  const row = el.closest<HTMLElement>('[data-line]')?.dataset.line;
  const line = p.lines[Number(row)];
  const who = s && board.cast[s.id];
  const typing = el.matches('input:not([type="checkbox"]), textarea') ? `${f} ${at} ${selected} ${row}` : '';
  const sets: Record<string, () => void> = {
    facing: () => s && (s.facing = Number(v) as Facing),
    face: () => s && (s.face = v as Spot['face']),
    clip: () => s && (s.clip = v as ClipName),
    arrive: () => s && (s.arrive = v as Arrive),
    name: () => who && (who.name = v.trim() || t('person')),
    personTone: () => who && (who.tone = v as Tone),
    personScale: () => who && (who.scale = Number(v)),
    part: () => who && (who.costume = { ...who.costume, [el.dataset.part!]: v }),
    text: () => o && (o.text = v),
    scale: () => o && (o.scale = Number(v)),
    w: () => o && (o.w = Number(v)),
    tone: () => o && (o.tone = v as Tone),
    front: () => o && (o.front = (el as HTMLInputElement).checked),
    move: () => (p.move = v === '1'),
    mood: () => (p.mood = v as Mood | ''),
    note: () => (p.note = v),
    who: () => line && (line.who = v),
    style: () => line && (line.style = v as BubbleStyle),
    line: () => line && (line.text = v),
  };
  if (sets[f]) change(sets[f], typing);
}

const planPane = $('[data-pane="plan"]');
planPane.addEventListener('input', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.type === 'range') el.style.setProperty('--sk-fill', `${((Number(el.value) - Number(el.min)) / (Number(el.max) - Number(el.min))) * 100}%`);
  if (el.matches('[data-caption]')) change(() => (panel().caption = el.value), `caption ${at}`);
  else if (el.matches('[data-on]')) change(() => (panel().on = el.value));
  else if (el.dataset.f) setValue(el.dataset.f, el.value, el);
});
planPane.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button, [data-go]');
  if (!b) return;
  if (b.dataset.set) setValue(b.dataset.set, b.dataset.v!, b);
  else if (b.dataset.go) goTo(Number(b.dataset.go));
  else if (b.dataset.pick) redraw($('[data-here]'), () => select(b.dataset.pick === selected ? null : b.dataset.pick!));
  else if (b.dataset.shot) change(() => (panel().shot = b.dataset.shot as Shot));
});
// Typing in a field ends when the field is left: the next change is its own undo, and anything that
// shows the words, such as a name in a list, catches up.
document.addEventListener('focusout', (e) => {
  const el = e.target as HTMLElement;
  if (!el.matches('input, textarea')) return;
  lastKey = '';
  if (view === 'plan' && el.dataset.f === 'name') setTimeout(draw);
});
$('[data-title]').addEventListener('input', (e) => change((b) => (b.title = (e.target as HTMLInputElement).value), 'title'));

// Panels can be dragged into a new order; Earlier and Later do the same from the keyboard.
let carried = -1;
const thumbAt = (e: Event) => (e.target as HTMLElement).closest<HTMLElement>('[data-go]');
const clearTarget = () => $$('.is-target', strip).forEach((n) => n.classList.remove('is-target'));
strip.addEventListener('keydown', (e) => {
  const b = thumbAt(e);
  if (!b || (e.key !== 'Enter' && e.key !== ' ')) return;
  e.preventDefault();
  goTo(Number(b.dataset.go));
});
strip.addEventListener('dragstart', (e) => {
  carried = Number(thumbAt(e)?.dataset.go ?? -1);
  e.dataTransfer?.setData('text/plain', String(carried + 1));
});
strip.addEventListener('dragover', (e) => {
  if (carried < 0) return;
  e.preventDefault();
  clearTarget();
  thumbAt(e)?.classList.add('is-target');
});
strip.addEventListener('drop', (e) => {
  e.preventDefault();
  const to = thumbAt(e)?.dataset.go;
  if (carried >= 0 && to !== undefined) movePanel(carried, Number(to));
});
strip.addEventListener('dragend', () => {
  carried = -1;
  clearTarget();
});
function movePanel(from: number, to: number) {
  if (from === to) return;
  change((b) => {
    b.panels.splice(to, 0, ...b.panels.splice(from, 1));
    at = to;
  });
}

/** A clear place on the panel: the first spot with room, or the one furthest from everyone. */
function roomFor(taken: number[]): number {
  const tries = [320, 200, 440, 120, 520, 260, 380, 60, 580];
  const gap = (x: number) => Math.min(...taken.map((n) => Math.abs(n - x)), 999);
  return tries.find((x) => gap(x) >= 90) ?? tries.sort((a, b) => gap(b) - gap(a))[0];
}

function addPerson(id: string, who?: Person) {
  dialog.close();
  change((b) => {
    if (who) b.cast[id] = who;
    const p = panel();
    const x = roomFor(p.people.map((s) => s.x));
    p.people.push({ id, x, facing: x > 320 ? -1 : 1, face: 'calm', clip: 'idle', arrive: 'draw' });
    selected = id;
  });
}

// ---------------------------------------------------------------- dialogs

const dialog = $<HTMLDialogElement>('[data-dialog]');
const body = $('[data-dialog-body]');
function show(title: string, html: string) {
  $('[data-dialog-title]').textContent = title;
  body.innerHTML = html;
  dialog.showModal();
  body.scrollTop = 0;
}

type Known = { name: Record<Locale, string>; costume: Costume };
const KNOWN: Known[] = [...Object.values<Known>(HEROES), ...Object.values<Known>(HOUSE)];

function choosePerson() {
  const tile = (attr: string, name: string, costume: Costume) =>
    `<button type="button" class="prop-tile" ${attr}>${figureSVG('idle', { costume, facing: 0, face: 'happy' })}<span>${esc(name)}</span></button>`;
  const group = (title: string, tiles: string) => `<h3 class="sk-heading m-0">${title}</h3><div class="sb-people">${tiles}</div>`;
  const away = Object.entries(board.cast).filter(([id]) => !spotOf(id));
  show(
    t('addPerson').replace('+ ', ''),
    group(t('yourCast'), away.map(([id, c]) => tile(`data-cast="${id}"`, c.name, c.costume)).join('') + tile('data-known="-1"', t('newPerson'), {})) +
      group(t('fromBooks'), KNOWN.map((c, i) => tile(`data-known="${i}"`, c.name[lang], c.costume)).join('')),
  );
}

function chooseThing() {
  show(
    t('addThing').replace('+ ', ''),
    `<input class="sk-input" type="search" data-find placeholder="${t('find')}" aria-label="${t('find')}" /><div class="prop-grid">${propTiles(t, false)}</div><p class="sk-hint m-0" data-none hidden>${t('noFind')}</p>`,
  );
  fitPropTiles(body);
}

function showGuide() {
  const item = (k: string) => `<div><dt>${t(`g_${k}`)}</dt><dd>${t(`g_${k}B`)}</dd></div>`;
  show(t('guide'), `<dl class="sb-guide">${['what', 'panel', 'key', 'shot', 'side', 'do'].map(item).join('')}</dl>`);
}

function showCode() {
  show(
    t('code'),
    `<p class="sk-hint m-0">${t('codeHint')}</p><textarea class="sk-textarea pe-code" rows="12" readonly aria-label="${t('code')}" data-code></textarea><button type="button" class="sk-btn sk-btn-sm self-start" data-copy-code>${t('copyCode')}</button>`,
  );
  $<HTMLTextAreaElement>('[data-code]').value = toCode(board);
}

body.addEventListener('input', (e) => {
  const el = e.target as HTMLInputElement;
  if (!el.matches('[data-find]')) return;
  const q = el.value.trim().toLowerCase();
  let left = 0;
  $$('[data-prop]', body).forEach((b) => {
    b.hidden = !b.textContent!.toLowerCase().includes(q) && !b.dataset.prop!.includes(q);
    if (!b.hidden) left += 1;
  });
  $('[data-none]', body).hidden = left > 0;
});
body.addEventListener('click', async (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!b) return;
  if (b.dataset.cast) addPerson(b.dataset.cast);
  else if (b.dataset.known) {
    const known: Known | undefined = KNOWN[Number(b.dataset.known)];
    const id = freeId('p', Object.keys(board.cast));
    addPerson(id, { name: known?.name[lang] ?? `${t('person')} ${id.slice(1)}`, costume: known ? { ...known.costume } : {}, tone: 'ink', scale: 1 });
  } else if (b.dataset.prop) {
    const kind = b.dataset.prop as PropKind;
    dialog.close();
    change((all) => {
      const id = freeId('t', all.panels.flatMap((p) => p.things.map((o) => o.id)));
      const p = panel();
      const x = roomFor([...p.people.map((s) => s.x), ...p.things.map((o) => o.x)]);
      p.things.push({ id, kind, x, z: SKY.has(kind) ? 220 : 0, scale: BIG.has(kind) ? 0.8 : 1, tone: 'ink', front: false, text: isSign(kind) ? t('signText') : undefined });
      selected = id;
    });
  } else if ('copyCode' in b.dataset) {
    const code = $<HTMLTextAreaElement>('[data-code]');
    try {
      await navigator.clipboard.writeText(code.value);
      b.textContent = t('copied');
    } catch {
      // No clipboard here: leave the code selected, ready for Ctrl+C.
      code.focus();
      code.select();
    }
  }
});

// ---------------------------------------------------------------- check

function drawCheck() {
  const findings = review(board);
  const s = Math.round(board.panels.reduce((n, p, i) => n + panelTime(p, board.panels[i - 1]), 0) / 1000);
  const time = s < 60 ? t('sec', { s }) : t('min', { m: Math.floor(s / 60), s: s % 60 });
  $('[data-summary]').textContent = `${t('summary', { n: board.panels.length, t: time })} · ${findings.length ? t('findN', { n: findings.length }) : t('findNone')}`;
  fill(
    $('[data-sheet]'),
    board.panels
      .map((p, i) => {
        const mine = findings.filter((f) => f.panel === i);
        const said = p.lines.filter((l) => l.text.trim());
        return `<li>
          <div class="flex items-center justify-between gap-2"><span class="sk-heading">${i + 1} · ${t(`shot_${p.shot}`)}${p.shot !== 'wide' && p.on ? ` · ${esc(board.cast[p.on].name)}` : ''}</span>
          <button type="button" class="sk-btn sk-btn-ghost sk-btn-sm" data-edit="${i}" aria-label="${t('edit')}: ${t('panelN', { n: i + 1 })}">${t('edit')}</button></div>
          ${still(p)}
          ${p.caption.trim() ? `<p>${esc(p.caption)}</p>` : ''}
          ${said.map((l) => `<p><span class="sk-heading">${esc(board.cast[l.who].name)}:</span> ${esc(l.text)}</p>`).join('')}
          ${p.note.trim() ? `<p class="sk-hint">${esc(p.note)}</p>` : ''}
          ${mine.length ? `<ul class="sb-findings">${mine.map((f) => `<li>→ ${esc(t(f.key, f.vars))}</li>`).join('')}</ul>` : ''}
        </li>`;
      })
      .join(''),
  );
}
$('[data-sheet]').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-edit]');
  if (b) showView('plan', Number(b.dataset.edit));
});

// ---------------------------------------------------------------- animate

const playHost = $('[data-play-stage]');
const playStage = new Stage(playHost, SIZE);
const voice = speechVoice();
const music = musicBox();
const autoplay = $<HTMLInputElement>('[data-autoplay]');
const aloud = $<HTMLInputElement>('[data-aloud]');
const musicOn = $<HTMLInputElement>('[data-music]');
let player: StoryPlayer | null = null;

function animate(from = 0) {
  player?.stop();
  const story = toStory(board);
  player = new StoryPlayer(playStage, story, {
    lang: () => lang,
    autoplay: autoplay.checked,
    voice: aloud.checked ? voice : undefined,
    onBeat: (i, total) => {
      // The words go under the picture, like a book: `.sk-page` hides the caption on the stage.
      $('[data-play-text]').textContent = board.panels[i].caption;
      $('[data-count]').textContent = `${i + 1} / ${total}`;
      $<HTMLButtonElement>('[data-do="prev"]').disabled = i === 0;
      $('[data-do="next"]').textContent = t(i === total - 1 ? 'again' : 'next');
    },
  });
  if (musicOn.checked) player.music = music;
  void player.goto(from);
}
const stopPlaying = () => {
  player?.stop();
  music.mood(null);
  player = null;
};
const nextPage = () => {
  if (!player) return;
  if (player.index === player.total - 1 && !player.playing) void player.restart();
  else void player.next();
};
autoplay.addEventListener('change', () => player && (player.autoplay = autoplay.checked));
aloud.addEventListener('change', () => player && animate(Math.max(0, player.index)));
musicOn.addEventListener('change', () => {
  if (musicOn.checked) music.start();
  else music.mood(null);
  if (player) player.music = musicOn.checked ? music : undefined;
});
playHost.addEventListener('click', nextPage);

// ---------------------------------------------------------------- views, files, keys

function showView(next: typeof view, panelAt = at) {
  if (view === 'animate') stopPlaying();
  view = next;
  at = panelAt;
  selected = null;
  lastKey = '';
  $$('button[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  $$('[data-pane]').forEach((p) => (p.hidden = p.dataset.pane !== view));
  draw();
  if (view === 'animate') animate();
}
$$('button[data-view]').forEach((b) => b.addEventListener('click', () => showView(b.dataset.view as typeof view)));

const file = $<HTMLInputElement>('[data-file]');
file.addEventListener('change', async () => {
  const f = file.files?.[0];
  if (!f) return;
  let next: Board | null = null;
  try {
    next = readBoard(JSON.parse(await f.text()));
  } catch {
    // Not JSON: said below.
  }
  file.value = '';
  if (!next) return message(t('badFile'));
  replace(next);
});
function replace(next: Board) {
  change(() => {
    board = next;
    at = 0;
    selected = null;
  });
  if (view !== 'plan') showView('plan', 0);
}

function saveFile() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(board, null, 2)], { type: 'application/json' }));
  a.download = `${board.title.replace(/[\\/:*?"<>|]/g, '').trim() || 'storyboard'}.storyboard.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const DO: Record<string, (b: HTMLElement) => void> = {
  undo: () => travel(past, future),
  redo: () => travel(future, past),
  new: () => replace({ title: '', cast: {}, panels: [blankPanel()] }),
  open: () => file.click(),
  save: saveFile,
  guide: showGuide,
  addPerson: choosePerson,
  addThing: chooseThing,
  addLine: () => {
    change(() => {
      const p = panel();
      // Whoever is selected speaks, or whoever did not speak last.
      const who = spotOf(selected)?.id ?? (p.people.find((s) => s.id !== p.lines.at(-1)?.who) ?? p.people[0]).id;
      p.lines.push({ who, text: '', style: 'speech' });
    });
    $$('[data-f="line"]').at(-1)?.focus();
  },
  removeLine: (b) => change(() => panel().lines.splice(Number(b.closest<HTMLElement>('[data-line]')!.dataset.line), 1)),
  remove: removeSelected,
  addPanel: () =>
    change((b) => {
      // After the last panel, where the button is.
      b.panels.push(carryOn(b.panels[b.panels.length - 1]));
      at = b.panels.length - 1;
      selected = null;
    }),
  copyPanel: () =>
    change((b) => {
      b.panels.splice(at + 1, 0, structuredClone(panel()));
      at += 1;
    }),
  deletePanel: () =>
    change((b) => {
      b.panels.splice(at, 1);
      if (!b.panels.length) b.panels.push(blankPanel());
      selected = null;
    }),
  earlier: () => movePanel(at, at - 1),
  later: () => movePanel(at, at + 1),
  print: () => window.print(),
  code: showCode,
  prev: () => void player?.prev(true),
  restart: () => void player?.restart(),
  next: nextPage,
  fix: () => showView('plan', Math.max(0, player?.index ?? 0)),
};
document.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-do]');
  if (b) DO[b.dataset.do!](b);
});

document.addEventListener('keydown', (e) => {
  const el = e.target as HTMLElement;
  if (dialog.open || el.matches('input:not([type="checkbox"]):not([type="range"]), textarea')) return;
  const key = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && (key === 'z' || key === 'y')) {
    e.preventDefault();
    if (view !== 'animate') DO[key === 'y' || e.shiftKey ? 'redo' : 'undo'](el);
  } else if (view === 'animate' && !el.matches('button, input')) {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      nextPage();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      DO.prev(el);
    }
  }
});

function applyLang(next: Locale) {
  lang = next;
  store(LANG, next);
  document.documentElement.lang = next;
  // The sample speaks the reader's language until they change it and it becomes theirs.
  if (!past.length && !future.length && !load(KEY)) board = sample();
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.lang === next)));
  $$('[data-t]').forEach((n) => (n.textContent = t(n.dataset.t!)));
  $$('[data-t-label]').forEach((n) => n.setAttribute('aria-label', t(n.dataset.tLabel!)));
  $$('[data-t-ph]').forEach((n) => n.setAttribute('placeholder', t(n.dataset.tPh!)));
  draw();
  if (view === 'animate') animate(Math.max(0, player?.index ?? 0));
}
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang as Locale)));
applyLang(lang);
// Bubbles are measured as stills are made, so make them again once the hand font has arrived.
void document.fonts.ready.then(() => {
  stills.clear();
  draw();
});
