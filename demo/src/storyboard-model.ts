// A storyboard as data: people, and panels that each say where everyone is at one moment. A panel
// is a whole picture, not a list of changes, so panels can be moved, copied and fixed on their own.
// `toStory()` works out what has to move between one panel and the next.
import {
  BEARDS, CHARMS, CLIPS, FLOWING, GEAR, HATS, keyPose, LABEL_Y, MOODS, MOUNTS, mountedPose, propPath, PROPS, readingTime, ROBES, solve, viewAt,
  type Action, type BubbleStyle, type ClipName, type Costume, type Face, type Facing, type Mood, type PropKind, type Stage, type Step, type Story, type Tone, type View,
} from 'stickmanui-rig';
import { FACES } from './kit-parts';

/** Every panel is drawn on this stage: 16:9, with people a little under a third of its height. */
export const SIZE = { width: 640, height: 360, groundY: 320 };

export type Shot = 'wide' | 'medium' | 'close';
export const SHOTS: Shot[] = ['wide', 'medium', 'close'];
const ZOOM: Record<Shot, number> = { wide: 1, medium: 1.8, close: 4 };

/** Someone in the story. Looks belong to the person, so they match on every panel. */
export interface Person {
  name: string;
  costume: Costume;
  tone: Tone;
  scale: number;
}

export type Arrive = 'draw' | 'left' | 'right';

/** A person on a panel. */
export interface Spot {
  id: string;
  x: number;
  facing: Facing;
  face: Face;
  clip: ClipName;
  /** How they come in, on the first panel they are in. */
  arrive: Arrive;
}

export interface Thing {
  id: string;
  kind: PropKind;
  x: number;
  z: number;
  scale: number;
  w?: number;
  tone: Tone;
  front: boolean;
  text?: string;
}

export interface Line {
  who: string;
  text: string;
  style: BubbleStyle;
}

export interface Panel {
  /** What happens, in words: the panel's caption, read by the narrator. */
  caption: string;
  /** For the maker only: what this panel is for, or what to take care of. Never shown in the story. */
  note: string;
  shot: Shot;
  /** Who the camera is on; '' is everyone. */
  on: string;
  /** Cut to this panel's shot, or move the camera to it. */
  move: boolean;
  mood: Mood | '';
  people: Spot[];
  things: Thing[];
  /** What is said, in order. */
  lines: Line[];
}

export interface Board {
  title: string;
  cast: Record<string, Person>;
  panels: Panel[];
}

export const blankPanel = (): Panel => ({ caption: '', note: '', shot: 'wide', on: '', move: false, mood: '', people: [], things: [], lines: [] });

/** The next panel, carrying on from `p`: the same picture with nothing said yet. */
export const carryOn = (p: Panel): Panel => ({ ...structuredClone(p), caption: '', note: '', lines: [], mood: '', move: false });

export const isSign = (kind: PropKind) => kind in LABEL_Y;
/** Whether a prop's width can be set: it draws differently when it is. */
export const stretches = (kind: PropKind) => propPath(kind, { w: 90 }) !== propPath(kind, { w: 210 });

export function freeId(prefix: string, taken: Iterable<string>): string {
  const used = new Set(taken);
  let n = 1;
  while (used.has(`${prefix}${n}`)) n += 1;
  return `${prefix}${n}`;
}

// ---------------------------------------------------------------- the camera

/** Where someone's head is, so a close-up of a person sitting or riding still finds their face. */
function head(s: Spot, p: Person) {
  const j = solve(mountedPose(keyPose(CLIPS[s.clip]), p.costume), s.facing);
  return { x: s.x + j.head.x * p.scale, z: -j.head.y * p.scale };
}

/** What `{ zoom }` has to say to frame a panel. */
function aimShot(b: Board, p: Panel): { zoom: number; x: number; z: number } {
  const zoom = ZOOM[p.shot];
  const who = p.people.filter((s) => !p.on || s.id === p.on);
  const heads = (who.length ? who : p.people).map((s) => head(s, b.cast[s.id]));
  if (zoom === 1) return { zoom, x: SIZE.width / 2, z: 70 };
  const mean = (f: (h: { x: number; z: number }) => number, none: number) => (heads.length ? heads.reduce((n, h) => n + f(h), 0) / heads.length : none);
  const half = SIZE.width / zoom / 2;
  const x = Math.max(half, Math.min(SIZE.width - half, mean((h) => h.x, SIZE.width / 2)));
  // A little above the face, which leaves room for what they say.
  const z = mean((h) => h.z, 80) + (p.shot === 'close' ? 8 : 0);
  return { zoom, x: Math.round(x), z: Math.round(z) };
}

export function shotView(b: Board, p: Panel): View {
  const a = aimShot(b, p);
  return viewAt(SIZE, a.zoom, a.x, a.z);
}

// ---------------------------------------------------------------- a panel as a still

const flowOf = (kind: PropKind) => (!FLOWING.has(kind) ? 0 : kind === 'rain' || kind === 'fire' ? 1 : kind === 'snow' || kind === 'petals' ? 0.1 : 0.4);

const propOf = (t: Thing) => ({ kind: t.kind, x: t.x, z: t.z, scale: t.scale, w: t.w, tone: t.tone, front: t.front || undefined, text: isSign(t.kind) ? t.text || undefined : undefined });

/** Put a panel on a stage at once, finished. `framed` looks through the camera; otherwise it shows the whole stage. */
export function drawPanel(stage: Stage, b: Board, p: Panel, framed: boolean) {
  stage.instant = true;
  stage.clear();
  for (const t of p.things) stage.addProp({ id: t.id, ...propOf(t) }).flow = flowOf(t.kind);
  for (const s of p.people) {
    const { name, costume, tone, scale } = b.cast[s.id];
    const a = stage.addActor({ id: s.id, name, costume, tone, scale, x: s.x, facing: s.facing, face: s.face });
    void a.play(s.clip);
  }
  if (framed) {
    const { zoom, ...at } = aimShot(b, p);
    void stage.zoom(zoom, at);
  }
  for (const l of p.lines) if (l.text.trim()) stage.say(l.who, l.text, { style: l.style });
  stage.instant = false;
}

// ---------------------------------------------------------------- panels into a story

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
/** A step of one action is the action; of none, no step. */
const together = (list: Action[]): Step[] => (list.length === 0 ? [] : [list.length === 1 ? list[0] : list]);
const clean = <T extends object>(o: T): T => JSON.parse(JSON.stringify(o));

function steps(b: Board, p: Panel, last: Panel | undefined): Step[] {
  const first: Action[] = [];
  const moves: Action[] = [];
  const acts: Action[] = [];

  const shot = aimShot(b, p);
  const before = last ? aimShot(b, last) : { zoom: 1, x: SIZE.width / 2, z: 70 };
  if (!same(shot, before)) {
    if (last && p.move) moves.push({ ...shot, ms: 900 });
    else first.push({ ...shot, ms: 0 });
  }

  for (const t of last?.things ?? []) if (!p.things.some((n) => n.id === t.id)) moves.push({ erase: t.id });
  for (const t of p.things) {
    const was = last?.things.find((o) => o.id === t.id);
    const spot = { x: t.x, z: t.z };
    if (was && same(was, t)) continue;
    // Only its place changed: it slides there. Anything else about it is drawn again.
    if (was && same({ ...was, ...spot }, t)) moves.push({ throw: t.id, to: t.x, z: t.z, h: 0, duration: 0.8 });
    else moves.push({ draw: t.id, ...propOf(t), flow: flowOf(t.kind) || undefined });
  }

  for (const s of last?.people ?? []) if (!p.people.some((n) => n.id === s.id)) moves.push({ exit: s.id });
  for (const s of p.people) {
    const was = last?.people.find((o) => o.id === s.id);
    const { name, costume, tone, scale } = b.cast[s.id];
    if (!was) {
      const from = s.arrive === 'left' ? -40 : s.arrive === 'right' ? SIZE.width + 40 : undefined;
      moves.push({ enter: s.id, name, x: s.x, from, tone, face: s.face, facing: s.facing, costume, scale });
      // A rider who comes in stops on guard, so even standing easy has to be said.
      if (s.clip !== 'idle' || from !== undefined) acts.push({ play: s.id, clip: s.clip });
      continue;
    }
    if (was.face !== s.face) moves.push({ face: s.id, is: s.face });
    if (was.x !== s.x) {
      // Walking turns them the way they go, and they strike the new pose on arriving.
      moves.push({ move: s.id, to: s.x, then: 'idle' });
      if (Math.sign(s.x - was.x) !== s.facing) acts.push({ turn: s.id, facing: s.facing });
      if (s.clip !== 'idle') acts.push({ play: s.id, clip: s.clip });
    } else {
      if (was.facing !== s.facing) moves.push({ turn: s.id, facing: s.facing });
      if (was.clip !== s.clip) acts.push({ play: s.id, clip: s.clip });
    }
  }

  const said = p.lines.filter((l) => l.text.trim());
  const talk = said.flatMap((l, i): Step[] => {
    const say: Step = { say: l.who, text: l.text, style: l.style === 'speech' ? undefined : l.style };
    // Without a voice, leave time to read one line before the next.
    return i < said.length - 1 ? [say, { wait: Math.min(2500, Math.round(readingTime(l.text) * 0.6)) }] : [say];
  });
  return [...together(first), ...together(moves), ...together(acts), ...talk];
}

/** The board as a story for the kit's player, comic strip and books: one page for each panel. */
export function toStory(b: Board): Story {
  return clean({
    title: b.title,
    stage: SIZE,
    beats: b.panels.map((p, i) => ({ caption: p.caption || undefined, mood: p.mood || undefined, steps: steps(b, p, b.panels[i - 1]) })),
  });
}

export function toCode(b: Board): string {
  const story = toStory(b);
  const beats = story.beats.map((beat) => {
    const { steps: list, ...rest } = beat;
    const head = Object.entries(rest).map(([k, v]) => `      ${k}: ${JSON.stringify(v)},\n`).join('');
    return `    {\n${head}      steps: [\n${list.map((s) => `        ${JSON.stringify(s)},\n`).join('')}      ],\n    },\n`;
  });
  return (
    `import type { Story } from 'stickmanui-rig';\n\nexport const STORY: Story = {\n` +
    `  title: ${JSON.stringify(story.title)},\n  stage: ${JSON.stringify(story.stage)},\n  beats: [\n${beats.join('')}  ],\n};\n`
  );
}

// ---------------------------------------------------------------- checks before animating

export interface Finding {
  panel: number;
  key: string;
  vars?: Record<string, string | number>;
}

/** About how long a panel runs, in ms: reading its words, and anyone's walk. */
export function panelTime(p: Panel, last?: Panel): number {
  const words = [p.caption, ...p.lines.map((l) => l.text)].join(' ').trim();
  const far = p.people.map((s) => {
    const was = last?.people.find((o) => o.id === s.id);
    const from = was ? was.x : s.arrive === 'left' ? -40 : s.arrive === 'right' ? SIZE.width + 40 : s.x;
    return Math.abs(s.x - from) / 110;
  });
  return Math.max(2000, Math.max(0, ...far) * 1000 + (words ? readingTime(words) : 0));
}

/** Mistakes that are quick to fix on a still and slow to fix once it moves. */
export function review(b: Board): Finding[] {
  const out: Finding[] = [];
  b.panels.forEach((p, i) => {
    const last = b.panels[i - 1];
    const add = (key: string, vars?: Finding['vars']) => out.push({ panel: i, key, vars });
    const name = (id: string) => b.cast[id].name;
    if (!p.people.length && !p.things.length) return add('chk_empty');
    if (i === 0 && p.shot !== 'wide') add('chk_open');
    const said = p.lines.filter((l) => l.text.trim());
    if (!p.caption.trim() && !said.length) add('chk_words');

    const v = shotView(b, p);
    const right = v.x + SIZE.width / v.zoom;
    const inShot = (s: Spot) => s.x >= v.x && s.x <= right;
    for (const id of new Set(said.map((l) => l.who))) {
      const s = p.people.find((n) => n.id === id)!;
      if (!inShot(s)) add('chk_offshot', { who: name(id) });
      const others = p.people.filter((n) => n.id !== id);
      if (s.facing !== 0 && others.length && others.every((n) => Math.sign(n.x - s.x) === -s.facing)) add('chk_away', { who: name(id) });
    }
    for (const s of last?.people ?? []) if (!p.people.some((n) => n.id === s.id)) add('chk_gone', { who: name(s.id) });
    p.people.forEach((s, k) => {
      const was = last?.people.find((o) => o.id === s.id);
      const walks = last && (was ? Math.abs(was.x - s.x) > 20 : s.arrive !== 'draw');
      if (p.shot === 'close' && walks) add('chk_walk', { who: name(s.id) });
      for (const n of p.people.slice(k + 1)) {
        if (Math.abs(n.x - s.x) < 28) add('chk_overlap', { a: name(s.id), b: name(n.id) });
        const a0 = last?.people.find((o) => o.id === s.id);
        const b0 = last?.people.find((o) => o.id === n.id);
        if (a0 && b0 && (a0.x - b0.x) * (s.x - n.x) < 0) add('chk_swap', { a: name(s.id), b: name(n.id) });
      }
    });
    if (readingTime([p.caption, ...said.map((l) => l.text)].join(' ')) > 14000) add('chk_long');
    if (last) {
      const picture = (q: Panel) => [q.shot, q.shot === 'wide' ? '' : q.on, q.people.map(({ arrive: _, ...s }) => s), q.things];
      if (same(picture(last), picture(p))) add('chk_same');
    }
  });
  return out;
}

// ---------------------------------------------------------------- opening a file

const obj = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' ? (v as Record<string, unknown>) : {});
const list = (v: unknown) => (Array.isArray(v) ? v : []);
const str = (v: unknown, max = 2000) => (typeof v === 'string' ? v.slice(0, max) : '');
const num = (v: unknown, min: number, max: number, none: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : none);
const one = <T>(v: unknown, of: readonly T[], none: T) => (of.includes(v as T) ? (v as T) : none);
const TONES: Tone[] = ['ink', 'accent', 'soft'];

/** A board from a file or the browser's storage, with anything unknown dropped; null if it is not a board. */
export function readBoard(raw: unknown): Board | null {
  const r = obj(raw);
  if (!Array.isArray(r.panels) || !r.panels.length) return null;
  const cast: Board['cast'] = {};
  for (const [id, v] of Object.entries(obj(r.cast))) {
    if (!/^p\d+$/.test(id)) continue;
    const c = obj(obj(v).costume);
    cast[id] = {
      name: str(obj(v).name, 60) || id,
      costume: {
        hat: one(c.hat, HATS, 'none'), beard: one(c.beard, BEARDS, 'none'), robe: one(c.robe, ROBES, 'none'), charm: one(c.charm, CHARMS, 'none'),
        gear: one(c.gear, GEAR, 'none'), gearB: one(c.gearB, GEAR, 'none'), mount: one(c.mount, MOUNTS, 'none'),
      },
      tone: one(obj(v).tone, TONES, 'ink'),
      scale: num(obj(v).scale, 0.4, 1.6, 1),
    };
  }
  const once = <T extends { id: string }>(items: T[]) => items.filter((x, i) => items.findIndex((y) => y.id === x.id) === i);
  const panels = r.panels.map((v): Panel => {
    const p = obj(v);
    const people = once(
      list(p.people).map(obj).filter((s) => Object.hasOwn(cast, str(s.id))).map((s): Spot => ({
        id: str(s.id), x: num(s.x, 0, SIZE.width, 320), facing: one(s.facing, [1, 0, -1] as Facing[], 1), face: one(s.face, FACES, 'calm'),
        clip: one(s.clip, Object.keys(CLIPS) as ClipName[], 'idle'), arrive: one(s.arrive, ['draw', 'left', 'right'] as Arrive[], 'draw'),
      })),
    );
    const things = once(
      list(p.things).map(obj).filter((t) => Object.hasOwn(PROPS, str(t.kind)) && /^t\d+$/.test(str(t.id))).map((t): Thing => ({
        id: str(t.id), kind: t.kind as PropKind, x: num(t.x, 0, SIZE.width, 320), z: num(t.z, -30, 320, 0), scale: num(t.scale, 0.3, 2.5, 1),
        ...(typeof t.w === 'number' ? { w: num(t.w, 20, 640, 120) } : {}), tone: one(t.tone, TONES, 'ink'), front: t.front === true, text: str(t.text, 40),
      })),
    );
    const here = (id: unknown) => people.some((s) => s.id === id);
    return {
      caption: str(p.caption), note: str(p.note), shot: one(p.shot, SHOTS, 'wide'), on: here(p.on) ? str(p.on) : '', move: p.move === true,
      mood: one<Mood | ''>(p.mood, MOODS, ''), people, things,
      lines: list(p.lines).map(obj).filter((l) => here(l.who)).map((l) => ({ who: str(l.who), text: str(l.text, 400), style: one(l.style, ['speech', 'thought', 'shout'] as BubbleStyle[], 'speech') })),
    };
  });
  return { title: str(r.title, 120), cast, panels };
}
