// A story is a list of beats. Each beat runs its steps in order (an array step runs its actions
// together) and then waits for the reader. Going back replays earlier beats instantly, so a story
// scrubs like a comic and always lands in the same state.
import type { ClipName } from './clips.js';
import type { Costume } from './costume.js';
import type { PropKind } from './props.js';
import type { Face, Facing } from './skeleton.js';
import { Stage, type BubbleStyle, type StageOptions, type Tone } from './stage.js';

/** Words in one language, or a table of them by locale (first entry is the fallback). */
export type Text = string | Record<string, string>;

export type Action =
  | { enter: string; name?: Text; x: number; from?: number; clip?: ClipName; tone?: Tone; face?: Face; facing?: Facing; costume?: Costume; z?: number }
  | { exit: string; to?: number; clip?: ClipName }
  | { move: string; to: number; clip?: ClipName; speed?: number; then?: ClipName }
  | { play: string; clip: ClipName; speed?: number }
  | { turn: string; facing: Facing }
  | { dress: string; costume: Costume }
  | { face: string; is: Face }
  | { tone: string; is: Tone }
  | { say: string; text: Text; style?: BubbleStyle; accent?: boolean }
  | { hush?: string; all?: true }
  | { draw: string; kind: PropKind; x: number; z?: number; w?: number; h?: number; scale?: number; tone?: Tone; text?: Text }
  | { erase: string }
  | { throw: string; to: number; z?: number; h?: number; duration?: number }
  | { ground: [number, number][] }
  | { pan: number; speed?: number }
  | { wait: number };

export type Step = Action | Action[];

export interface Beat {
  caption?: Text;
  steps: Step[];
}

export interface Story {
  title: Text;
  beats: Beat[];
  stage?: StageOptions;
}

export function pick(t: Text | undefined, lang: string): string {
  if (t === undefined) return '';
  if (typeof t === 'string') return t;
  return t[lang] ?? Object.values(t)[0] ?? '';
}

async function run(stage: Stage, a: Action, lang: string): Promise<void> {
  if ('enter' in a) {
    const actor = stage.addActor({
      id: a.enter,
      name: pick(a.name, lang) || a.enter,
      x: a.from ?? a.x,
      z: a.z,
      tone: a.tone,
      face: a.face,
      facing: a.facing,
      costume: a.costume,
    });
    if (a.from !== undefined && a.from !== a.x) await actor.moveTo(a.x, { clip: a.clip ?? 'walk' });
    else if (a.clip) await actor.play(a.clip);
    if (a.facing !== undefined) actor.turn(a.facing);
    return;
  }
  if ('exit' in a) {
    const actor = stage.actor(a.exit);
    stage.hush(a.exit);
    if (a.to !== undefined) await actor.moveTo(a.to, { clip: a.clip ?? 'walk' });
    await stage.removeActor(a.exit);
    return;
  }
  if ('move' in a) return stage.actor(a.move).moveTo(a.to, { clip: a.clip, speed: a.speed, then: a.then });
  if ('play' in a) return stage.actor(a.play).play(a.clip, a.speed);
  if ('draw' in a) {
    stage.addProp({ id: a.draw, kind: a.kind, x: a.x, z: a.z, w: a.w, h: a.h, scale: a.scale, tone: a.tone, text: pick(a.text, lang) || undefined });
    return stage.wait(stage.drawMs);
  }
  if ('dress' in a) {
    stage.actor(a.dress).costume = a.costume;
    return;
  }
  if ('turn' in a) return stage.actor(a.turn).turn(a.facing);
  if ('face' in a) {
    stage.actor(a.face).face = a.is;
    return;
  }
  if ('tone' in a) {
    stage.actor(a.tone).tone = a.is;
    return;
  }
  if ('say' in a) {
    stage.say(a.say, pick(a.text, lang), { style: a.style, accent: a.accent });
    return;
  }
  if ('hush' in a || 'all' in a) {
    stage.hush((a as { hush?: string }).hush);
    return;
  }
  if ('erase' in a) return stage.removeProp(a.erase);
  if ('throw' in a) return stage.prop(a.throw).throwTo(a.to, { z: a.z, h: a.h, duration: a.duration });
  if ('ground' in a) return stage.setGround(a.ground);
  if ('pan' in a) return stage.pan(a.pan, a.speed);
  if ('wait' in a) return stage.wait(a.wait);
}

export interface PlayerOptions {
  lang?: () => string;
  /** Called when a beat starts, with its index and whether it is still animating. */
  onBeat?: (index: number, total: number) => void;
  onSettle?: (index: number) => void;
}

export class StoryPlayer {
  index = -1;
  playing = false;
  private token = 0;

  constructor(readonly stage: Stage, readonly story: Story, private o: PlayerOptions = {}) {}

  get total() {
    return this.story.beats.length;
  }

  private get lang() {
    return this.o.lang?.() ?? 'en';
  }

  private async runBeat(i: number, token: number) {
    const beat = this.story.beats[i];
    this.stage.hush();
    this.stage.caption(pick(beat.caption, this.lang) || null);
    for (const step of beat.steps) {
      if (token !== this.token) return;
      if (Array.isArray(step)) await Promise.all(step.map((a) => run(this.stage, a, this.lang)));
      else await run(this.stage, step, this.lang);
    }
  }

  /** Jump to beat `i`: replay everything before it instantly, then play it. */
  async goto(i: number, animate = true) {
    const target = Math.max(0, Math.min(this.total - 1, i));
    const token = ++this.token;
    this.stage.clear();
    this.stage.instant = true;
    for (let b = 0; b < target; b += 1) await this.runBeat(b, token);
    this.stage.instant = !animate;
    if (token !== this.token) return;
    this.index = target;
    this.playing = true;
    this.o.onBeat?.(target, this.total);
    await this.runBeat(target, token);
    if (token !== this.token) return;
    this.stage.instant = false;
    this.playing = false;
    this.o.onSettle?.(target);
  }

  next() {
    // A click while a beat is still moving finishes it first, the way a reader skips ahead.
    if (this.playing) return this.goto(this.index, false);
    if (this.index < this.total - 1) return this.goto(this.index + 1);
    return Promise.resolve();
  }

  prev() {
    return this.goto(this.index - 1, false);
  }

  restart() {
    return this.goto(0);
  }

  /** Stop playing: any beat still running stops after its current step. Call before handing the
   * stage to another player. */
  stop() {
    this.token += 1;
    this.playing = false;
  }
}

/**
 * Comic strip from a story: one panel per beat, each a still of the beat's last frame, rendered on
 * a scratch stage that is never shown.
 */
export async function renderComic(story: Story, host: HTMLElement, lang = 'en', o: { cols?: number } = {}) {
  host.classList.add('sk-comic');
  host.style.setProperty('--sk-comic-cols', String(o.cols ?? 3));
  host.replaceChildren();
  const scratch = document.createElement('div');
  const stage = new Stage(scratch, story.stage);
  stage.instant = true;
  const player = new StoryPlayer(stage, story, { lang: () => lang });
  for (let i = 0; i < story.beats.length; i += 1) {
    await player.goto(i, false);
    const shot = stage.snapshot();
    const panel = document.createElement('figure');
    panel.className = 'sk-comic-panel';
    panel.style.margin = '0';
    const frame = document.createElement('div');
    frame.className = 'sk-stage';
    frame.style.setProperty('--sk-stage-ratio', `${stage.width} / ${stage.height}`);
    frame.style.border = '0';
    frame.innerHTML = `${shot.svg}<div class="sk-stage-layer">${shot.layer}</div>`;
    frame.querySelector('.sk-stage-caption')?.remove();
    panel.append(frame);
    const cap = pick(story.beats[i].caption, lang);
    if (cap) {
      const c = document.createElement('figcaption');
      c.className = 'sk-caption';
      c.textContent = `${i + 1}. ${cap}`;
      panel.prepend(c);
    }
    host.append(panel);
  }
  stage.destroy();
}
