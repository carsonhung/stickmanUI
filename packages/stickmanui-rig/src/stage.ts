// The stage draws figures and props into one SVG and keeps speech bubbles in an HTML layer above
// it. One shared ticker drives every stage on the page; poses are sampled at `fps` drawings a
// second ("on twos" at 12) so motion reads as hand animation, not tweening.
import { CLIPS, keyPose, sample, type Clip, type ClipName } from './clips.js';
import { bodyParts, BONES, facePath, mixPose, REST, solve, type Face, type Facing, type Point, type Pose, type PoseInput, fillPose } from './skeleton.js';
import { costumePaths, GALLOP, horseBob, mountedPose, mountPath, type Costume } from './costume.js';
import { FLOWING, knockoutPath, LABEL_Y, propPath, thinPath, zhengGeometry, type PropKind, type PropOptions } from './props.js';
import { pluckTone, zhengFreq } from './sound.js';

const SVG = 'http://www.w3.org/2000/svg';

// ---------------------------------------------------------------- ticker

type Tickable = { tick(dt: number, now: number): void };
const tickables = new Set<Tickable>();
let rafId = 0;
let last = 0;

function loop(now: number) {
  const dt = Math.min(0.1, (now - (last || now)) / 1000);
  last = now;
  for (const t of tickables) t.tick(dt, now);
  rafId = tickables.size ? requestAnimationFrame(loop) : 0;
  if (!rafId) last = 0;
}

function watch(t: Tickable) {
  tickables.add(t);
  if (!rafId && typeof requestAnimationFrame !== 'undefined') rafId = requestAnimationFrame(loop);
}

function unwatch(t: Tickable) {
  tickables.delete(t);
}

// ---------------------------------------------------------------- helpers

function el<K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number> = {}) {
  const node = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

/** A pen `w` px wide that keeps its width on screen however close the camera is (see `Stage.zoom()`). */
const pen = <T extends SVGElement>(node: T, w: number): T => {
  node.style.strokeWidth = `calc(${w}px / var(--sk-zoom, 1))`;
  return node;
};

const prefersReduced = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A promise that the caller can settle later, used for moves and one-shot clips. */
function deferred() {
  let resolve!: () => void;
  const promise = new Promise<void>((r) => (resolve = r));
  return { promise, resolve };
}

export type Tone = 'ink' | 'accent' | 'soft';

const toneColor: Record<Tone, string> = {
  ink: 'var(--color-sk-ink, currentColor)',
  accent: 'var(--color-sk-accent, currentColor)',
  soft: 'var(--color-sk-ink-soft, currentColor)',
};

// ---------------------------------------------------------------- actor

/**
 * Elbow for a two-bone arm from `s` reaching `t`, bending out to the side `side` (+1 right, -1
 * left): a drawn reach, used where an arm is placed on something rather than posed by angles.
 */
function elbowFor(s: Point, t: Point, side: 1 | -1): { elbow: Point; hand: Point } {
  const l1 = BONES.upperArm;
  const l2 = BONES.forearm;
  const vx = t.x - s.x;
  const vy = t.y - s.y;
  const dist = Math.hypot(vx, vy) || 0.001;
  const d = Math.min(l1 + l2 - 0.01, Math.max(Math.abs(l1 - l2) + 0.01, dist));
  const base = Math.atan2(vy, vx);
  const inner = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
  const at = (a: number) => ({ x: s.x + Math.cos(a) * l1, y: s.y + Math.sin(a) * l1 });
  const e1 = at(base + inner);
  const e2 = at(base - inner);
  const elbow = (e1.x - e2.x) * side > 0 ? e1 : e2;
  const hand = { x: s.x + (vx / dist) * d, y: s.y + (vy / dist) * d };
  // Out of reach: straighten along the line instead.
  if (dist > l1 + l2) return { elbow: { x: s.x + (vx / dist) * l1, y: s.y + (vy / dist) * l1 }, hand };
  return { elbow, hand };
}

export interface ActorOptions {
  id: string;
  name?: string;
  x?: number;
  /** Height of the ground the actor stands on, in stage units above the ground line. */
  z?: number;
  /** 1 faces right, -1 left, 0 faces the reader. */
  facing?: Facing;
  scale?: number;
  tone?: Tone;
  face?: Face;
  /** Hat, beard and what each hand holds. */
  costume?: Costume;
  clip?: ClipName;
  /** Start undrawn and trace in (default true on a stage). */
  drawOn?: boolean;
}

/**
 * How far to lift a bubble, in px, so it clears the heads it lies across: `r` is the bubble's box
 * on screen and `heads` the other figures' heads. A head more than about one and a half heads
 * deep into the bubble is left alone, since lifting that far would leave the tail pointing at nobody.
 */
export function bubbleLift(r: DOMRect, heads: DOMRect[]): number {
  let lift = 0;
  for (const h of heads) {
    if (!h.width || r.right <= h.left || r.left >= h.right || r.bottom <= h.top || r.top >= h.bottom) continue;
    const need = Math.ceil(r.bottom - h.top) + 2;
    if (need <= h.height * 1.5 + 2) lift = Math.max(lift, need);
  }
  return lift;
}

/** How far a talking mouth opens, shape after shape. */
const MOUTH = [1, 0.3, 0.8, 0, 1, 0.5, 0.15, 0.9, 0];

export class Actor {
  readonly id: string;
  name: string;
  x: number;
  z: number;
  facing: Facing;
  scale: number;
  face: Face;
  /** Talking: the mouth opens and closes until this is false again. The story player sets it while a line is said. */
  talking = false;
  readonly g: SVGGElement;
  private parts: SVGPathElement[];
  private headEl: SVGCircleElement;
  private faceEl: SVGPathElement;
  private wearEl: SVGPathElement;
  private gearEl: SVGPathElement;
  private gearBEl: SVGPathElement;
  private mountEl: SVGPathElement;
  private gait = 0;
  private dress: Costume = {};
  private clip: Clip = CLIPS.idle;
  clipName: ClipName | 'pose' = 'idle';
  private time = 0;
  private speed = 1;
  private fixed: Pose | null = null;
  private blendFrom: Pose | null = null;
  private blend = 1;
  private done: (() => void) | null = null;
  private move: { to: number; speed: number; resolve: () => void; then: ClipName } | null = null;
  private reveal = 1;
  private revealDir = 0;
  private revealDone: (() => void) | null = null;
  pose: Pose = REST;
  /** Where each hand is placed, in stage units; set by `reach()`. */
  private hands: { F: Point | null; B: Point | null } = { F: null, B: null };
  /** Arms drawn over props in front of the figure, for a player at an instrument. */
  armsOver = false;
  /** The arms, when drawn over the props; the stage keeps it above everything else. */
  readonly overG: SVGGElement;
  private overArms: SVGPathElement;

  constructor(private stage: Stage, o: ActorOptions) {
    this.id = o.id;
    this.name = o.name ?? o.id;
    this.x = o.x ?? 0;
    this.z = o.z ?? 0;
    this.facing = o.facing ?? 1;
    this.scale = o.scale ?? 1;
    this.face = o.face ?? 'calm';
    this.g = el('g', { 'data-sk-actor': this.id });
    this.g.style.color = toneColor[o.tone ?? 'ink'];
    this.parts = [0, 1, 2].map(() => el('path', { pathLength: 1 }));
    this.headEl = el('circle', { r: BONES.headR, pathLength: 1 });
    this.faceEl = pen(el('path'), 1.6);
    this.wearEl = pen(el('path'), 1.6);
    this.gearEl = pen(el('path'), 2);
    this.gearBEl = pen(el('path'), 2);
    this.mountEl = el('path');
    this.dress = o.costume ?? {};
    this.g.append(this.mountEl, this.gearBEl, this.headEl, ...this.parts, this.wearEl, this.faceEl, this.gearEl);
    this.overG = el('g', { 'data-sk-actor-over': this.id });
    this.overG.style.color = toneColor[o.tone ?? 'ink'];
    this.overArms = el('path');
    this.overG.append(this.overArms);
    if (o.clip) this.setClip(o.clip);
    if (o.drawOn !== false && !stage.instant && !stage.reduced) {
      this.reveal = 0;
      this.revealDir = 1;
    }
    this.render();
  }

  get costume(): Costume {
    return this.dress;
  }

  /** Change what the figure wears or holds; fields left out are kept. */
  set costume(c: Costume) {
    this.dress = { ...this.dress, ...c };
    this.render();
  }

  set tone(t: Tone) {
    this.g.style.color = toneColor[t];
  }

  private setClip(name: ClipName, speed = 1) {
    this.blendFrom = this.pose;
    this.blend = 0;
    this.clip = CLIPS[name];
    this.clipName = name;
    this.time = 0;
    this.speed = speed;
    this.fixed = null;
  }

  /** Play a clip. Resolves when a one-shot ends (it then holds its last pose); loops resolve at once. */
  play(name: ClipName, speed = 1): Promise<void> {
    this.done?.();
    this.done = null;
    this.setClip(name, speed);
    const clip = this.clip;
    if (this.stage.instant || this.stage.reduced) this.blend = 1;
    if (clip.loop) {
      this.render();
      return Promise.resolve();
    }
    if (this.stage.instant || this.stage.reduced) {
      this.time = clip.duration;
      this.render();
      return Promise.resolve();
    }
    const d = deferred();
    this.done = d.resolve;
    return d.promise;
  }

  /** Hold a hand-made pose (merged over the rest pose). */
  hold(p: PoseInput) {
    this.blendFrom = this.pose;
    this.blend = this.stage.instant ? 1 : 0;
    this.fixed = fillPose(p);
    this.clipName = 'pose';
    this.render();
  }

  /** Face right (1), left (-1) or out of the page at the reader (0). */
  turn(facing: Facing) {
    this.facing = facing;
    this.render();
  }

  /** Walk (or run) to `x`, facing the way of travel, then settle into `then` (idle by default). */
  moveTo(x: number, o: { clip?: ClipName; speed?: number; then?: ClipName; face?: boolean } = {}): Promise<void> {
    this.move?.resolve();
    // On horseback the horse does the moving; the rider keeps a guard (or the given clip).
    const riding = this.dress.mount === 'horse';
    const clip = o.clip ?? (riding ? 'guard' : 'walk');
    const speed = o.speed ?? (riding ? 240 : clip === 'run' ? 260 : 110);
    const then = o.then ?? (riding ? 'guard' : 'idle');
    if (o.face !== false && x !== this.x) this.facing = x > this.x ? 1 : -1;
    if (this.stage.instant || this.stage.reduced || x === this.x) {
      this.x = x;
      this.move = null;
      this.setClip(then);
      this.blend = 1;
      this.render();
      return Promise.resolve();
    }
    this.setClip(clip);
    const d = deferred();
    this.move = { to: x, speed, resolve: d.resolve, then };
    return d.promise;
  }

  /** Trace the figure in (1) or erase it (-1). */
  draw(dir: 1 | -1): Promise<void> {
    this.revealDone?.();
    if (this.stage.instant || this.stage.reduced) {
      this.reveal = dir === 1 ? 1 : 0;
      this.revealDir = 0;
      this.render();
      return Promise.resolve();
    }
    this.revealDir = dir;
    const d = deferred();
    this.revealDone = d.resolve;
    return d.promise;
  }

  get drawn() {
    return this.reveal;
  }

  /** Top of the head in stage units, for anchoring speech. */
  /** Where the head is on screen, for keeping other things off a face. */
  headBox(): DOMRect {
    return this.headEl.getBoundingClientRect();
  }

  headTop() {
    const j = solve(this.pose, this.facing);
    return {
      x: this.x + j.head.x * this.scale,
      y: this.stage.groundY - this.z + (j.head.y - BONES.headR) * this.scale,
    };
  }

  tick(dt: number) {
    const st = this.stage;
    if (this.move) {
      this.gait += dt;
      const m = this.move;
      const step = m.speed * dt;
      const dist = m.to - this.x;
      if (Math.abs(dist) <= step) {
        this.x = m.to;
        this.move = null;
        this.setClip(m.then);
        m.resolve();
      } else {
        this.x += Math.sign(dist) * step;
      }
    }
    this.time += dt * this.speed;
    this.blend = Math.min(1, this.blend + dt / 0.15);
    if (!this.clip.loop && this.time >= this.clip.duration && this.done) {
      const done = this.done;
      this.done = null;
      done();
    }
    if (this.revealDir) {
      this.reveal += (this.revealDir * dt) / 0.6;
      // Check the end it is heading for only: on a first frame dt is 0 and a trace-in starts at 0.
      if ((this.revealDir > 0 && this.reveal >= 1) || (this.revealDir < 0 && this.reveal <= 0)) {
        this.reveal = Math.max(0, Math.min(1, this.reveal));
        this.revealDir = 0;
        this.revealDone?.();
        this.revealDone = null;
      }
    }
    void st;
  }

  /**
   * Place a hand (`F` front, `B` back) at a point in stage units, or `null` to give it back to
   * the pose. The arm reaches there from the shoulder whatever the clip does with it.
   */
  reach(hand: 'F' | 'B', p: Point | null) {
    this.hands[hand] = p ? { ...p } : null;
    this.render();
  }

  render() {
    const st = this.stage;
    let pose: Pose;
    if (this.fixed) pose = this.fixed;
    else if (st.reduced) pose = this.clip.loop ? keyPose(this.clip) : sample(this.clip, 1);
    else {
      // Quantise time to the stage's drawing rate so poses change on twos, like hand animation.
      const t = Math.floor(this.time * st.fps) / st.fps;
      const phase = this.clip.loop ? (t / this.clip.duration) % 1 : Math.min(1, t / this.clip.duration);
      pose = sample(this.clip, phase);
    }
    if (this.blendFrom && this.blend < 1 && !st.reduced) {
      pose = mixPose(this.blendFrom, pose, Math.floor(this.blend * 3) / 3);
    }
    // A rider sits astride: the horse's stride sets the bob, on the same drawing rate as the body.
    const moving = !!this.move && !st.reduced;
    const phase = ((Math.floor(this.gait * st.fps) / st.fps) / GALLOP) % 1;
    pose = mountedPose(pose, this.dress, horseBob(phase, moving));
    this.pose = pose;
    const j = solve(pose, this.facing);
    // Placed hands: the arm reaches from the shoulder to the point, elbow out to its own side.
    const toLocal = (p: Point): Point => ({ x: (p.x - this.x) / this.scale, y: (p.y - (st.groundY - this.z)) / this.scale });
    if (this.hands.F) Object.assign(j, ((r) => ({ elbowF: r.elbow, handF: r.hand }))(elbowFor(j.shoulder, toLocal(this.hands.F), this.facing === -1 ? -1 : 1)));
    if (this.hands.B) Object.assign(j, ((r) => ({ elbowB: r.elbow, handB: r.hand }))(elbowFor(j.shoulder, toLocal(this.hands.B), this.facing === 1 ? 1 : -1)));
    const parts = bodyParts(j);
    // The small gap under the head reads as a neck on the whole stage, but as a cut in a close shot.
    if (st.view.zoom > 1) {
      const n = Math.hypot(j.head.x - j.neck.x, j.head.y - j.neck.y) || 1;
      const to = 1 - BONES.headR / n;
      parts[0] += `L${(j.neck.x + (j.head.x - j.neck.x) * to).toFixed(1)} ${(j.neck.y + (j.head.y - j.neck.y) * to).toFixed(1)}`;
    }
    if (this.armsOver) {
      this.overArms.setAttribute('d', this.reveal > 0.95 ? parts[1] : '');
      parts[1] = '';
    } else this.overArms.setAttribute('d', '');
    parts.forEach((d, i) => this.parts[i].setAttribute('d', d));
    this.headEl.setAttribute('cx', j.head.x.toFixed(1));
    this.headEl.setAttribute('cy', j.head.y.toFixed(1));
    const shown = this.reveal > 0.95;
    // A talking mouth flaps on a loose rhythm, about six shapes a second; still under reduced motion.
    const open = this.talking && !st.reduced ? MOUTH[Math.floor(performance.now() / 160) % MOUTH.length] : 0;
    this.faceEl.setAttribute('d', shown ? facePath(j, this.face, this.facing, open) : '');
    // The costume appears once the figure is drawn, like the face.
    const c = costumePaths(j, this.dress, this.facing);
    this.wearEl.setAttribute('d', shown ? c.wear : '');
    this.gearEl.setAttribute('d', shown ? c.front : '');
    this.gearBEl.setAttribute('d', shown ? c.back : '');
    this.mountEl.setAttribute('d', shown ? mountPath(this.dress, this.facing, phase, moving) : '');
    const x = Math.round(this.x * 2) / 2;
    this.g.setAttribute('transform', `translate(${x} ${st.groundY - this.z}) scale(${this.scale})`);
    this.overG.setAttribute('transform', this.g.getAttribute('transform')!);
    // Head, spine, arms, legs: each traces in its own quarter of the reveal, like a hand drawing.
    [this.headEl, ...this.parts].forEach((p, i) => {
      const local = Math.max(0, Math.min(1, this.reveal * 4 - i));
      p.style.strokeDasharray = this.reveal < 1 ? '1 1' : '';
      p.style.strokeDashoffset = this.reveal < 1 ? (1 - local).toFixed(3) : '';
    });
  }
}

// ---------------------------------------------------------------- prop

export interface PropSpec extends PropOptions {
  id: string;
  kind: PropKind;
  x: number;
  /** Height above the ground line (clouds, suns, birds). */
  z?: number;
  scale?: number;
  tone?: Tone;
  drawOn?: boolean;
  /** Draw in front of the figures, e.g. an instrument across a player's lap. */
  front?: boolean;
}

/** One plucked string still ringing: drawn as a wave that dies away. */
interface Ring {
  k: number;
  t: number;
  dur: number;
}

export class Prop {
  readonly id: string;
  readonly kind: PropKind;
  x: number;
  z: number;
  readonly g: SVGGElement;
  private path: SVGPathElement;
  private label: SVGTextElement | null = null;
  private thin: SVGPathElement | null = null;
  private vib: SVGPathElement | null = null;
  private rings: Ring[] = [];
  /** Loops a second while flowing; 0 is still. */
  flow = 0;
  private phase = 0;
  private lastFrame = -1;
  private flight: { from: { x: number; z: number }; to: { x: number; z: number }; h: number; t: number; dur: number; resolve: () => void } | null = null;

  constructor(private stage: Stage, readonly spec: PropSpec) {
    this.id = spec.id;
    this.kind = spec.kind;
    this.x = spec.x;
    this.z = spec.z ?? 0;
    this.g = el('g', { 'data-sk-prop': spec.id });
    this.g.style.color = toneColor[spec.tone ?? 'ink'];
    this.phase = spec.phase ?? 0;
    const ko = knockoutPath(spec.kind, spec);
    if (ko) {
      const k = el('path', { d: ko, 'data-sk-knockout': '' });
      k.style.fill = 'var(--color-sk-paper, #fff)';
      k.style.stroke = 'none';
      this.g.append(k);
    }
    this.path = el('path', { d: propPath(spec.kind, { ...spec, phase: this.phase }), pathLength: 1 });
    this.g.append(this.path);
    const thin = thinPath(spec.kind, spec);
    if (thin) {
      this.thin = el('path', { d: thin, pathLength: 1 });
      pen(this.thin, 1);
      this.g.append(this.thin);
    }
    if (spec.text) {
      this.label = el('text', {
        x: 0,
        y: LABEL_Y[spec.kind] ?? -72,
        'text-anchor': 'middle',
        'dominant-baseline': 'middle',
        fill: 'currentColor',
        stroke: 'none',
        'font-size': 15,
      });
      this.label.style.fontFamily = 'var(--font-sk-hand, cursive)';
      this.label.textContent = spec.text;
      this.g.append(this.label);
    }
    if (spec.drawOn !== false) this.draw(1);
    this.render();
  }

  draw(dir: 1 | -1): Promise<void> {
    const instant = this.stage.instant || this.stage.reduced;
    this.g.classList.remove('sk-draw', 'is-erasing');
    if (instant) {
      if (dir === -1) this.g.remove();
      return Promise.resolve();
    }
    // Restart the CSS draw-on by forcing a style flush between removing and adding the class.
    void this.g.getBoundingClientRect?.();
    this.g.classList.add('sk-draw');
    if (dir === -1) this.g.classList.add('is-erasing');
    if (this.label) this.label.style.opacity = dir === 1 ? '1' : '0';
    return new Promise((resolve) =>
      setTimeout(() => {
        if (dir === -1) this.g.remove();
        resolve();
      }, this.stage.drawMs),
    );
  }

  /** Throw the prop in an arc to `x` (and height `z`), peaking `h` units above the higher end. */
  throwTo(x: number, o: { z?: number; h?: number; duration?: number } = {}): Promise<void> {
    const to = { x, z: o.z ?? 0 };
    if (this.stage.instant || this.stage.reduced) {
      this.x = to.x;
      this.z = to.z;
      this.render();
      return Promise.resolve();
    }
    const d = deferred();
    this.flight = { from: { x: this.x, z: this.z }, to, h: o.h ?? 60, t: 0, dur: o.duration ?? 0.8, resolve: d.resolve };
    return d.promise;
  }

  /** Who sits at this instrument: their arms reach over it and their hands follow the playing. */
  player: Actor | null = null;

  /** A point on string `k`, `at` of the way from its left end (0) to its right end (1), in stage units. */
  stringPoint(k: number, at: number): Point {
    const g = zhengGeometry(this.spec);
    const st = g.strings[Math.max(0, Math.min(g.n - 1, k))];
    const sc = this.spec.scale ?? 1;
    return { x: this.x + (st.x1 + (st.x2 - st.x1) * at) * sc, y: this.stage.groundY - this.z + st.y * sc };
  }

  /** Where string `k` is plucked (right of its 柱) and pressed (left of it), as fractions along it. */
  private spots(k: number) {
    const g = zhengGeometry(this.spec);
    const st = g.strings[Math.max(0, Math.min(g.n - 1, k))];
    const b = (st.bx - st.x1) / (st.x2 - st.x1);
    // Close either side of the 柱, within a stick arm's reach of a player sitting at the middle.
    return { pluck: b + (1 - b) * 0.3, press: b * 0.78 };
  }

  /** Seat `actor` at the zheng: arms over it, the right hand above the strings, the left resting. */
  seat(actor: Actor) {
    this.player = actor;
    actor.armsOver = true;
    this.rest();
  }

  private rest() {
    const a = this.player;
    if (!a) return;
    const k = Math.floor(zhengGeometry(this.spec).n / 2);
    const s = this.spots(k);
    const up = this.stringPoint(k, s.pluck);
    a.reach('F', { x: up.x, y: up.y - 5 });
    a.reach('B', this.stringPoint(k + 2, s.press));
  }

  /**
   * Pluck strings of a zheng, one after another `gap` ms apart: each sounds (when sound is on) and
   * shimmers in the accent pen while it rings, and a seated player's hand plucks it. With `bend`
   * the other hand presses the string left of its 柱 to raise the note.
   */
  async pluck(strings: number[], o: { gap?: number; bend?: number; gain?: number } = {}) {
    if (this.kind !== 'zheng' || this.stage.instant) return;
    const n = zhengGeometry(this.spec).n;
    const gap = o.gap ?? 220;
    for (let i = 0; i < strings.length; i += 1) {
      if (!this.g.isConnected) return;
      const k = Math.max(0, Math.min(n - 1, strings[i]));
      const a = this.player;
      if (a && !this.stage.reduced) this.play(a, k, gap, !!o.bend);
      if (this.stage.sound) pluckTone(zhengFreq(k, n), { bend: o.bend, gain: o.gain });
      if (!this.stage.reduced) {
        this.rings = this.rings.filter((r) => r.k !== k);
        this.rings.push({ k, t: 0, dur: 1.1 });
      }
      if (i < strings.length - 1) await new Promise((r) => setTimeout(r, gap));
    }
    if (this.player && !this.stage.reduced) {
      // Let the last note ring, then the hands settle back to rest.
      await new Promise((r) => setTimeout(r, o.bend ? 500 : Math.min(gap, 400)));
      this.clearMoves();
      this.rest();
    }
  }

  private moves: ReturnType<typeof setTimeout>[] = [];

  private clearMoves() {
    this.moves.forEach(clearTimeout);
    this.moves = [];
  }

  private later(ms: number, f: () => void) {
    this.moves.push(setTimeout(f, ms));
  }

  /**
   * The hands for one note on string `k`. The right hand drops onto the string and flicks well up
   * and out as it lets go; the left hand moves to the same string beside its 柱 and presses, then
   * rocks (揉), or for a bend pushes down and holds. Each move is a few drawings apart, so it
   * reads at the stage's drawing rate even in fast passages.
   */
  private play(a: Actor, k: number, gap: number, bend: boolean) {
    this.clearMoves();
    const s = this.spots(k);
    const at = this.stringPoint(k, s.pluck);
    const press = this.stringPoint(k, s.press);
    const hold = Math.min(120, Math.max(40, gap * 0.4));
    // A slow note gets a wind-up: the hand is seen coming down onto the string.
    if (gap >= 300) a.reach('F', { x: at.x - 6, y: at.y - 16 });
    this.later(gap >= 300 ? 70 : 0, () => {
      a.reach('F', at);
      a.reach('B', { x: press.x, y: press.y - 4 });
    });
    this.later(hold, () => {
      a.reach('F', { x: at.x + 14, y: at.y - 22 });
      a.reach('B', { x: press.x, y: press.y + (bend ? 5 : 3) });
    });
    if (!bend && gap >= 200) {
      this.later(hold * 2.2, () => a.reach('B', { x: press.x + 2, y: press.y - 3 }));
      this.later(hold * 3.4, () => a.reach('B', { x: press.x, y: press.y + 2 }));
    }
  }

  private drawRings() {
    if (!this.rings.length) {
      this.vib?.remove();
      this.vib = null;
      return;
    }
    if (!this.vib) {
      this.vib = el('path', { 'stroke-width': 'var(--sk-stroke-thin, 1.5px)' });
      this.vib.style.color = toneColor.accent;
      this.vib.style.stroke = 'currentColor';
      this.g.append(this.vib);
    }
    const g = zhengGeometry(this.spec);
    let d = '';
    for (const r of this.rings) {
      const s = g.strings[r.k];
      // The string vibrates between its bridge and the 岳山: a standing wave, stepped on twos.
      const amp = 2.4 * (1 - r.t / r.dur) * (Math.floor(r.t * this.stage.fps) % 2 ? 1 : -1);
      const mid = (s.bx + s.x2) / 2;
      d += `M${s.bx.toFixed(1)} ${s.y.toFixed(1)}Q${mid.toFixed(1)} ${(s.y + amp * 2).toFixed(1)} ${s.x2.toFixed(1)} ${s.y.toFixed(1)}`;
      // The part left of the bridge rings faintly too.
      const lm = (s.x1 + s.bx) / 2;
      d += `M${s.x1.toFixed(1)} ${s.y.toFixed(1)}Q${lm.toFixed(1)} ${(s.y - amp * 0.6).toFixed(1)} ${s.bx.toFixed(1)} ${s.y.toFixed(1)}`;
    }
    this.vib.setAttribute('d', d);
  }

  tick(dt: number) {
    if (this.rings.length) {
      for (const r of this.rings) r.t += dt;
      this.rings = this.rings.filter((r) => r.t < r.dur);
      this.drawRings();
    }
    if (this.flow && FLOWING.has(this.kind) && !this.stage.reduced) {
      this.phase = (this.phase + dt * this.flow) % 1;
      // Redrawn on the stage's beat, like the figures, not every display frame.
      const frame = Math.floor(performance.now() / (1000 / this.stage.fps));
      if (frame !== this.lastFrame) {
        this.lastFrame = frame;
        this.path.setAttribute('d', propPath(this.kind, { ...this.spec, phase: this.phase }));
      }
    }
    const f = this.flight;
    if (!f) return;
    f.t = Math.min(1, f.t + dt / f.dur);
    const t = Math.floor(f.t * this.stage.fps * f.dur) / (this.stage.fps * f.dur) || f.t;
    this.x = f.from.x + (f.to.x - f.from.x) * t;
    const top = Math.max(f.from.z, f.to.z) + f.h;
    this.z = (1 - t) * (1 - t) * f.from.z + 2 * (1 - t) * t * (2 * top - (f.from.z + f.to.z) / 2) + t * t * f.to.z;
    if (f.t >= 1) {
      this.x = f.to.x;
      this.z = f.to.z;
      this.flight = null;
      f.resolve();
    }
  }

  render() {
    const s = this.spec.scale ?? 1;
    this.g.setAttribute('transform', `translate(${this.x.toFixed(1)} ${(this.stage.groundY - this.z).toFixed(1)}) scale(${s})`);
  }
}

// ---------------------------------------------------------------- stage

export interface StageOptions {
  width?: number;
  height?: number;
  /** Ground line height from the top, in stage units. */
  groundY?: number;
  /** Ground as [from, to] segments; gaps are holes. `false` draws no ground. */
  ground?: [number, number][] | false;
  /** Drawings per second for figures. 12 reads as hand animation; 60 is smooth. */
  fps?: number;
  /** Label for the SVG, read out by screen readers. */
  label?: string;
}

/** What the camera sees, in stage units: the left edge, how far the top is below the stage's, and how close it is. */
export interface View {
  x: number;
  y: number;
  zoom: number;
}

/**
 * The view that puts `x` (and `z`, a height above the ground) in the middle of the picture at
 * `zoom` times life size. It never looks above or below the stage, so a close shot low on the page
 * rests on the bottom edge.
 */
export function viewAt(size: { width: number; height: number; groundY: number }, zoom: number, x: number, z = 70): View {
  const k = Math.max(1, zoom);
  const h = size.height / k;
  const y = Math.max(0, Math.min(size.height - h, size.groundY - z - h / 2));
  return { x: k === 1 ? 0 : x - size.width / k / 2, y, zoom: k };
}

export type BubbleStyle = 'speech' | 'thought' | 'shout';

export class Stage implements Tickable {
  readonly width: number;
  readonly height: number;
  readonly groundY: number;
  fps: number;
  readonly svg: SVGSVGElement;
  readonly world: SVGGElement;
  /** Arms reaching over props in front: above everything else in the world. */
  private over: SVGGElement;
  readonly layer: HTMLDivElement;
  readonly actors = new Map<string, Actor>();
  readonly props = new Map<string, Prop>();
  private groundEl: SVGPathElement;
  private bubbles = new Map<string, HTMLElement>();
  private said = new Map<string, string>();
  private captionEl: HTMLElement | null = null;
  private cam = { x: 0, to: 0, speed: 0, resolve: null as null | (() => void), y: 0, k: 1 };
  private zooming: { from: View; to: View; t: number; dur: number; resolve: () => void } | null = null;
  /** When true every action completes at once: used to replay earlier beats when scrubbing. */
  instant = false;
  private forceReduced = false;
  drawMs = 600;
  /** Plucked strings sound only when this is on (and `setSound(true)` has run). */
  sound = true;
  private verseEl: HTMLElement | null = null;

  constructor(readonly host: HTMLElement, o: StageOptions = {}) {
    this.width = o.width ?? 800;
    this.height = o.height ?? 350;
    this.groundY = o.groundY ?? this.height - 40;
    this.fps = o.fps ?? 12;
    host.classList.add('sk-stage');
    host.style.setProperty('--sk-stage-ratio', `${this.width} / ${this.height}`);
    this.svg = el('svg', {
      viewBox: `0 0 ${this.width} ${this.height}`,
      class: 'sk-svg',
      role: 'img',
      'aria-label': o.label ?? 'Stick figure scene',
    });
    this.world = el('g');
    this.groundEl = el('path', { 'data-sk-ground': '' });
    this.over = el('g');
    this.world.append(this.groundEl, this.over);
    this.svg.append(this.world);
    this.layer = document.createElement('div');
    this.layer.className = 'sk-stage-layer';
    this.layer.setAttribute('aria-live', 'polite');
    host.append(this.svg, this.layer);
    this.setGround(o.ground === undefined ? [[-2000, 4000]] : o.ground);
    watch(this);
  }

  /** Reduced motion: the OS setting, a `data-sk-motion="reduce"` ancestor, or `reduce()`. */
  get reduced() {
    return this.forceReduced || prefersReduced() || !!this.host.closest?.('[data-sk-motion="reduce"]');
  }

  reduce(on: boolean) {
    this.forceReduced = on;
  }

  setGround(segments: [number, number][] | false) {
    const y = this.groundY;
    this.groundEl.setAttribute('d', segments ? segments.map(([a, b]) => `M${a} ${y}L${b} ${y}`).join('') : '');
  }

  addActor(o: ActorOptions): Actor {
    this.actors.get(o.id)?.g.remove();
    this.actors.get(o.id)?.overG.remove();
    const a = new Actor(this, o);
    this.actors.set(o.id, a);
    this.world.insertBefore(a.g, this.over);
    this.over.append(a.overG);
    return a;
  }

  actor(id: string): Actor {
    const a = this.actors.get(id);
    if (!a) throw new Error(`No actor "${id}" on stage`);
    return a;
  }

  async removeActor(id: string) {
    const a = this.actors.get(id);
    if (!a) return;
    this.hush(id);
    await a.draw(-1);
    a.g.remove();
    a.overG.remove();
    this.actors.delete(id);
  }

  addProp(spec: PropSpec): Prop {
    this.props.get(spec.id)?.g.remove();
    const p = new Prop(this, spec);
    this.props.set(spec.id, p);
    // Props go behind figures, so a figure can stand in front of a tree or a door, unless `front`.
    if (spec.front) this.world.insertBefore(p.g, this.over);
    else this.world.insertBefore(p.g, this.groundEl.nextSibling);
    return p;
  }

  prop(id: string): Prop {
    const p = this.props.get(id);
    if (!p) throw new Error(`No prop "${id}" on stage`);
    return p;
  }

  async removeProp(id: string) {
    const p = this.props.get(id);
    if (!p) return;
    this.props.delete(id);
    await p.draw(-1);
  }

  /** Show a bubble over an actor's head. It stays until the actor speaks again or `hush()`. */
  say(id: string, text: string, o: { style?: BubbleStyle; accent?: boolean; name?: boolean } = {}) {
    const a = this.actor(id);
    this.hush(id);
    const b = document.createElement('p');
    b.className = 'sk-bubble';
    if (o.style === 'thought') b.classList.add('sk-thought');
    if (o.style === 'shout') b.classList.add('sk-shout');
    if (o.accent) b.classList.add('sk-bubble-accent');
    if (!this.instant && !this.reduced) b.classList.add('is-entering');
    if (o.name) {
      const n = document.createElement('span');
      n.className = 'sk-bubble-name';
      n.textContent = a.name;
      b.append(n);
    }
    b.append(text);
    b.dataset.speaker = id;
    this.layer.append(b);
    this.bubbles.set(id, b);
    this.said.set(id, text);
    this.placeBubble(a, b);
  }

  hush(id?: string) {
    for (const [k, b] of this.bubbles) {
      if (id && k !== id) continue;
      b.remove();
      this.bubbles.delete(k);
    }
    // Hushing everyone starts a new page: nobody has said anything on it yet.
    if (!id) this.said.clear();
  }

  /** The line an actor last said on this page, whether or not its bubble is still up. */
  line(id: string): string | undefined {
    return this.said.get(id);
  }

  hasBubble(id: string): boolean {
    return this.bubbles.has(id);
  }

  /**
   * The actor under a point on screen (a tap's `clientX`, `clientY`), or the speaker whose
   * bubble is there. A figure is thin lines, so its whole outline box counts, with a margin.
   */
  actorAt(clientX: number, clientY: number, margin = 10): string | null {
    for (const [id, b] of this.bubbles) {
      const r = b.getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) return id;
    }
    let best: string | null = null;
    let near = Infinity;
    for (const [id, a] of this.actors) {
      const r = a.g.getBoundingClientRect();
      if (!r.width || clientX < r.left - margin || clientX > r.right + margin || clientY < r.top - margin || clientY > r.bottom + margin) continue;
      const d = Math.abs(clientX - (r.left + r.right) / 2);
      if (d < near) [best, near] = [id, d];
    }
    return best;
  }

  caption(text: string | null) {
    this.captionEl?.remove();
    this.captionEl = null;
    if (!text) return;
    const c = document.createElement('p');
    c.className = 'sk-caption sk-stage-caption';
    c.textContent = text;
    this.layer.append(c);
    this.captionEl = c;
  }

  /**
   * Write a line of verse on the page, set vertically, right to left, as Chinese poems are
   * printed. Lines pile up until `verse(null)`; each writes in a character at a time. A text with
   * line breaks writes several lines, one after another; an empty one writes nothing.
   */
  verse(text: string | null, o: { side?: 'left' | 'right'; across?: boolean } = {}) {
    if (text === null) {
      this.verseEl?.remove();
      this.verseEl = null;
      return Promise.resolve();
    }
    const rows = text.split('\n').filter((r) => r.trim());
    if (!rows.length) return Promise.resolve();
    if (!this.verseEl) {
      this.verseEl = document.createElement('div');
      this.verseEl.className = 'sk-verse';
      this.layer.append(this.verseEl);
    }
    this.verseEl.dataset.side = o.side ?? 'right';
    this.verseEl.classList.toggle('is-across', !!o.across);
    const animate = !this.instant && !this.reduced;
    let i = 0;
    for (const row of rows) {
      const line = document.createElement('p');
      line.className = 'sk-verse-line';
      for (const ch of row) {
        const c = document.createElement('span');
        c.textContent = ch;
        if (animate) {
          c.className = 'is-entering';
          c.style.animationDelay = `${i * 110}ms`;
        }
        i += 1;
        line.append(c);
      }
      this.verseEl.append(line);
    }
    return this.wait(animate ? i * 110 + 300 : 0);
  }

  /** Pan the camera so stage x `x` is at the left edge. */
  pan(x: number, speed = 240): Promise<void> {
    this.endZoom();
    this.cam.resolve?.();
    if (this.instant || this.reduced) {
      this.cam.x = this.cam.to = x;
      this.cam.resolve = null;
      this.render();
      return Promise.resolve();
    }
    const d = deferred();
    Object.assign(this.cam, { to: x, speed, resolve: d.resolve });
    return d.promise;
  }

  /**
   * Move the camera in to `zoom` times life size with stage x `x` (and height `z` above the ground,
   * default 70, about a chest) in the middle; `zoom(1)` shows the whole stage again. `ms` is how
   * long the move takes: 0 cuts straight to the shot. Lines keep their weight, and words their size.
   */
  zoom(zoom: number, o: { x?: number; z?: number; ms?: number } = {}): Promise<void> {
    this.endZoom();
    this.cam.resolve?.();
    this.cam.resolve = null;
    const to = viewAt(this, zoom, o.x ?? this.view.x + this.width / this.cam.k / 2, o.z);
    const ms = o.ms ?? 700;
    if (this.instant || this.reduced || ms <= 0) {
      this.setView(to);
      this.render();
      return Promise.resolve();
    }
    const d = deferred();
    this.cam.to = this.cam.x;
    this.zooming = { from: this.view, to, t: 0, dur: ms / 1000, resolve: d.resolve };
    return d.promise;
  }

  /** What the camera sees now. */
  get view(): View {
    return { x: this.cam.x, y: this.cam.y, zoom: this.cam.k };
  }

  private setView(v: View) {
    this.cam.x = this.cam.to = v.x;
    this.cam.y = v.y;
    this.cam.k = v.zoom;
  }

  /** Finish a camera move in progress at once. */
  private endZoom() {
    const z = this.zooming;
    if (!z) return;
    this.zooming = null;
    this.setView(z.to);
    z.resolve();
  }

  wait(ms: number): Promise<void> {
    if (this.instant) return Promise.resolve();
    return new Promise((r) => setTimeout(r, this.reduced ? Math.min(ms, 300) : ms));
  }

  /** Clear everything for a fresh run of a story. */
  clear() {
    for (const a of this.actors.values()) {
      a.g.remove();
      a.overG.remove();
    }
    for (const p of this.props.values()) p.g.remove();
    this.actors.clear();
    this.props.clear();
    this.hush();
    this.caption(null);
    this.verse(null);
    this.endZoom();
    this.setView({ x: 0, y: 0, zoom: 1 });
    this.cam.resolve?.();
    this.cam.resolve = null;
    this.setGround([[-2000, 4000]]);
    this.render();
  }

  private placeBubble(a: Actor, b: HTMLElement) {
    const top = a.headTop();
    const { x: camX, y: camY, k } = this.cam;
    // In a close shot someone out of the picture is still heard: their bubble stays at its edge.
    const at0 = (top.x - camX) * k;
    const sx = k > 1 ? Math.max(this.width * 0.04, Math.min(this.width * 0.96, at0)) : at0;
    // Speakers on the right half get their tail on the right, so bubbles stay inside the stage.
    b.dataset.tail = sx > this.width * 0.6 ? 'right' : 'left';
    b.style.left = `${(sx / this.width) * 100}%`;
    const at = `${(((top.y - 4 - camY) * k) / this.height) * 100}%`;
    b.style.top = at;
    // A short or seated speaker's bubble can reach across a taller neighbour's face. Lift it just
    // clear of that head, by no more than about a head and a half so the tail still points home.
    // The lift only grows while the bubble is up, so a neighbour's idle bob cannot make it jitter.
    const r = b.getBoundingClientRect();
    if (!r.width) return;
    const heads = [...this.actors.values()].filter((o) => o !== a).map((o) => o.headBox());
    const lift = Math.max(Number(b.dataset.lift) || 0, bubbleLift(r, heads));
    if (!lift) return;
    b.dataset.lift = String(lift);
    b.style.top = `calc(${at} - ${lift}px)`;
  }

  tick(dt: number) {
    if (!this.host.isConnected) return;
    const c = this.cam;
    const z = this.zooming;
    if (z) {
      z.t = Math.min(1, z.t + dt / z.dur);
      const e = 0.5 - Math.cos(Math.PI * z.t) / 2;
      const mix = (a: number, b: number) => a + (b - a) * e;
      this.setView({ x: mix(z.from.x, z.to.x), y: mix(z.from.y, z.to.y), zoom: mix(z.from.zoom, z.to.zoom) });
      if (z.t >= 1) this.endZoom();
    } else if (c.x !== c.to) {
      const step = c.speed * dt;
      if (Math.abs(c.to - c.x) <= step) {
        c.x = c.to;
        c.resolve?.();
        c.resolve = null;
      } else c.x += Math.sign(c.to - c.x) * step;
    }
    for (const a of this.actors.values()) a.tick(dt);
    for (const p of this.props.values()) p.tick(dt);
    this.render();
  }

  render() {
    const { x, y, k } = this.cam;
    if (k === 1) {
      this.world.setAttribute('transform', `translate(${(-Math.round(x)).toFixed(0)} 0)`);
      this.world.removeAttribute('style');
    } else {
      this.world.setAttribute('transform', `scale(${k.toFixed(4)}) translate(${(-x).toFixed(2)} ${(-y).toFixed(2)})`);
      this.world.style.setProperty('--sk-zoom', k.toFixed(4));
      this.world.style.strokeWidth = 'calc(var(--sk-stroke, 2.5px) / var(--sk-zoom))';
    }
    for (const a of this.actors.values()) a.render();
    for (const p of this.props.values()) p.render();
    for (const [id, b] of this.bubbles) {
      const a = this.actors.get(id);
      if (a) this.placeBubble(a, b);
    }
  }

  /** A still of the current frame: the SVG and the bubble layer as HTML. */
  snapshot(): { svg: string; layer: string } {
    this.render();
    const svg = this.svg.cloneNode(true) as SVGSVGElement;
    svg.querySelectorAll('.sk-draw').forEach((n) => n.classList.remove('sk-draw', 'is-erasing'));
    svg.querySelectorAll<SVGElement>('[style]').forEach((n) => {
      n.style.strokeDasharray = '';
      n.style.strokeDashoffset = '';
    });
    const layer = this.layer.cloneNode(true) as HTMLElement;
    layer.querySelectorAll('.is-entering').forEach((n) => n.classList.remove('is-entering'));
    return { svg: svg.outerHTML, layer: layer.innerHTML };
  }

  destroy() {
    unwatch(this);
    this.svg.remove();
    this.layer.remove();
  }
}

/** A single figure in its own small stage: for empty states, loaders, avatars and toasts. */
export function mountFigure(
  host: HTMLElement,
  o: { clip?: ClipName; face?: Face; tone?: Tone; facing?: Facing; costume?: Costume; ground?: boolean; fps?: number; width?: number; label?: string } = {},
) {
  const width = o.width ?? 140;
  const stage = new Stage(host, { width, height: 150, groundY: 135, fps: o.fps, ground: o.ground === false ? false : [[10, width - 10]], label: o.label ?? 'Stick figure' });
  host.classList.remove('sk-stage');
  host.classList.add('sk-figure-host');
  const actor = stage.addActor({ id: 'figure', x: width / 2, facing: o.facing, face: o.face, tone: o.tone, costume: o.costume, drawOn: false });
  if (o.clip) void actor.play(o.clip);
  return { stage, actor };
}
