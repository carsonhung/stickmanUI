// A story is a list of beats. Each beat runs its steps in order (an array step runs its actions
// together) and then waits for the reader. Going back replays earlier beats instantly, so a story
// scrubs like a comic and always lands in the same state.
import type { ClipName } from './clips.js';
import type { Costume } from './costume.js';
import type { PropKind } from './props.js';
import type { Face, Facing } from './skeleton.js';
import { bubbleLift, Stage, type BubbleStyle, type StageOptions, type Tone } from './stage.js';
import type { Mood, Music, Score } from './music.js';
import { readingTime, type Voice } from './voice.js';

/** Words in one language, or a table of them by locale (first entry is the fallback). */
export type Text = string | Record<string, string>;

export type Action =
  | { enter: string; name?: Text; x: number; from?: number; clip?: ClipName; tone?: Tone; face?: Face; facing?: Facing; costume?: Costume; z?: number; scale?: number }
  | { exit: string; to?: number; clip?: ClipName }
  | { move: string; to: number; clip?: ClipName; speed?: number; then?: ClipName }
  | { play: string; clip: ClipName; speed?: number }
  | { turn: string; facing: Facing }
  | { dress: string; costume: Costume }
  | { face: string; is: Face }
  | { tone: string; is: Tone }
  | { say: string; text: Text; style?: BubbleStyle; accent?: boolean }
  | { hush?: string; all?: true }
  | { draw: string; kind: PropKind; x: number; z?: number; w?: number; h?: number; n?: number; scale?: number; tone?: Tone; text?: Text; front?: boolean; flow?: number }
  | { flow: string; speed: number }
  | { pluck: string; strings: number | number[]; gap?: number; bend?: number; gain?: number }
  | { verse: Text; side?: 'left' | 'right'; across?: boolean }
  | { seat: string; at: string }
  | { erase: string }
  | { throw: string; to: number; z?: number; h?: number; duration?: number }
  | { ground: [number, number][] }
  | { pan: number; speed?: number }
  /** A shot: how close the camera is (1 is the whole stage), centred on `x` and height `z`. `ms: 0` cuts to it. */
  | { zoom: number; x?: number; z?: number; ms?: number }
  | { wait: number };

export type Step = Action | Action[];

export interface Beat {
  caption?: Text;
  /** Background music from this page on, until a later page names another (see `musicBox()`). */
  mood?: Mood | 'silence';
  steps: Step[];
}

export interface Story {
  title: Text;
  beats: Beat[];
  stage?: StageOptions;
  /** The story's own music: its key and theme, played in each page's mood (see `musicBox()`). */
  music?: Score;
}

export function pick(t: Text | undefined, lang: string): string {
  if (t === undefined) return '';
  if (typeof t === 'string') return t;
  return t[lang] ?? Object.values(t)[0] ?? '';
}

/** Say an actor's line aloud, the mouth moving for as long as it sounds. */
async function sayAloud(stage: Stage, voice: Voice, who: string, text: string, lang: string): Promise<void> {
  const actor = stage.actors.get(who);
  try {
    await voice.speak(text, { lang, who, onStart: () => actor && (actor.talking = true) });
  } finally {
    if (actor) actor.talking = false;
  }
}

async function run(stage: Stage, a: Action, lang: string, voice?: Voice): Promise<void> {
  if ('enter' in a) {
    const actor = stage.addActor({
      id: a.enter,
      name: pick(a.name, lang) || a.enter,
      x: a.from ?? a.x,
      z: a.z,
      scale: a.scale,
      tone: a.tone,
      face: a.face,
      facing: a.facing,
      costume: a.costume,
    });
    if (a.from !== undefined && a.from !== a.x) await actor.moveTo(a.x, { clip: a.clip });
    else if (a.clip) await actor.play(a.clip);
    if (a.facing !== undefined) actor.turn(a.facing);
    return;
  }
  if ('exit' in a) {
    const actor = stage.actor(a.exit);
    stage.hush(a.exit);
    if (a.to !== undefined) await actor.moveTo(a.to, { clip: a.clip });
    await stage.removeActor(a.exit);
    return;
  }
  if ('move' in a) return stage.actor(a.move).moveTo(a.to, { clip: a.clip, speed: a.speed, then: a.then });
  if ('play' in a) return stage.actor(a.play).play(a.clip, a.speed);
  if ('draw' in a) {
    const p = stage.addProp({ id: a.draw, kind: a.kind, x: a.x, z: a.z, w: a.w, h: a.h, n: a.n, scale: a.scale, tone: a.tone, front: a.front, text: pick(a.text, lang) || undefined });
    if (a.flow) p.flow = a.flow;
    return stage.wait(stage.drawMs);
  }
  if ('flow' in a) {
    stage.prop(a.flow).flow = a.speed;
    return;
  }
  if ('pluck' in a) return stage.prop(a.pluck).pluck(Array.isArray(a.strings) ? a.strings : [a.strings], { gap: a.gap, bend: a.bend, gain: a.gain });
  if ('seat' in a) {
    stage.prop(a.at).seat(stage.actor(a.seat));
    return;
  }
  if ('verse' in a) {
    // Chinese is set top to bottom; a verse with no Chinese characters (an English translation) runs across.
    const text = pick(a.verse, lang);
    await stage.verse(text, { side: a.side, across: a.across ?? !/[\u3400-\u9fff]/.test(text) });
    return;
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
    const text = pick(a.text, lang);
    stage.say(a.say, text, { style: a.style, accent: a.accent });
    // With a voice, the line is said before the story goes on.
    if (voice && !stage.instant && !stage.reduced) await sayAloud(stage, voice, a.say, text, lang);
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
  if ('zoom' in a) return stage.zoom(a.zoom, { x: a.x, z: a.z, ms: a.ms });
  if ('wait' in a) return stage.wait(a.wait);
}

export interface PlayerOptions {
  lang?: () => string;
  /** Called when a beat starts, with its index and whether it is still animating. */
  onBeat?: (index: number, total: number) => void;
  onSettle?: (index: number) => void;
  /** Called when autoplay finishes the last beat. */
  onEnd?: () => void;
  /** Reads captions and speech bubbles aloud (see `speechVoice()`). */
  voice?: Voice;
  /**
   * Called as the voice reads: the text being read, how much of it has been read (0 to 1, and 1
   * once more when it ends), and the speaker, or none for the narrator reading the caption.
   */
  onRead?: (text: string, done: number, who?: string) => void;
  /** Plays each page's mood, and dips under the voice (see `musicBox()`). */
  music?: Music;
  /** Turn to the next beat by itself once a beat has played and been read. */
  autoplay?: boolean;
  /** Pause between beats under autoplay, in ms (default 900). With no voice, reading time is added. */
  pause?: number;
}

export class StoryPlayer {
  index = -1;
  playing = false;
  private token = 0;
  private waiting = 0;
  private repeating = false;
  private autoOn: boolean;
  voice: Voice | undefined;
  private musicBox: Music | undefined;

  constructor(readonly stage: Stage, readonly story: Story, private o: PlayerOptions = {}) {
    this.voice = o.voice;
    this.musicBox = o.music;
    this.autoOn = !!o.autoplay;
  }

  /** Autoplay: turning it on while a beat sits finished moves on after the usual pause. */
  get autoplay() {
    return this.autoOn;
  }

  set autoplay(on: boolean) {
    this.autoOn = on;
    if (on && !this.playing && this.index >= 0) void this.advanceLater(this.token);
  }

  /** Words a beat shows: its caption and every line said in it, for pacing without a voice. */
  private beatText(i: number) {
    const lang = this.lang;
    const lines = this.story.beats[i].steps.flat().map((a) => ('say' in a ? pick(a.text, lang) : ''));
    return [pick(this.story.beats[i].caption, lang), ...lines].join(' ').trim();
  }

  private async advanceLater(token: number) {
    const wait = ++this.waiting;
    const extra = this.voice ? 0 : readingTime(this.beatText(this.index));
    await new Promise((r) => setTimeout(r, (this.o.pause ?? 900) + extra));
    if (token !== this.token || wait !== this.waiting || !this.autoOn || this.playing) return;
    if (this.index < this.total - 1) void this.goto(this.index + 1);
    else this.o.onEnd?.();
  }

  get total() {
    return this.story.beats.length;
  }

  /** Background music: setting it plays the mood of the page on screen. */
  get music() {
    return this.musicBox;
  }

  set music(m: Music | undefined) {
    this.musicBox = m;
    if (this.index >= 0) this.playMood();
  }

  /** The mood in force on the page on screen: the last one named at or before it. */
  moodAt(i: number): Mood | null {
    for (let b = i; b >= 0; b -= 1) {
      const m = this.story.beats[b]?.mood;
      if (m) return m === 'silence' ? null : m;
    }
    return null;
  }

  private playMood() {
    this.musicBox?.mood(this.moodAt(this.index), this.story.music ?? null);
  }

  /** The voice, with the music dipping under every line it says. */
  private get speaker(): Voice | undefined {
    const v = this.voice;
    const m = this.musicBox;
    const onRead = this.o.onRead;
    if (!v || (!m && !onRead)) return v;
    return {
      speak: (text, o) => {
        m?.duck(true);
        const read = (done: number) => onRead?.(text, done, o.who);
        const said = v.speak(text, {
          ...o,
          onStart: () => (o.onStart?.(), read(0)),
          onProgress: (done) => (o.onProgress?.(done), read(done)),
        });
        return said.finally(() => (m?.duck(false), read(1)));
      },
      stop: () => v.stop(),
    };
  }

  private get lang() {
    return this.o.lang?.() ?? 'en';
  }

  private async runBeat(i: number, token: number) {
    const beat = this.story.beats[i];
    this.stage.hush();
    this.stage.verse(null);
    const caption = pick(beat.caption, this.lang);
    this.stage.caption(caption || null);
    // The narrator reads the caption while the picture starts to move; lines queue after it.
    const voice = this.stage.instant ? undefined : this.speaker;
    const narration = voice && caption && !this.stage.reduced ? voice.speak(caption, { lang: this.lang }) : Promise.resolve();
    for (const step of beat.steps) {
      if (token !== this.token) return;
      if (Array.isArray(step)) await Promise.all(step.map((a) => run(this.stage, a, this.lang, voice)));
      else await run(this.stage, step, this.lang, voice);
    }
    await narration;
  }

  /**
   * Say an actor's line again: the last one it said on this page, with its bubble back up. For a
   * reader who taps a character.
   * Does nothing while the page is still playing, with no voice, or if the actor has said nothing.
   */
  async repeat(who: string): Promise<boolean> {
    const voice = this.speaker;
    const text = this.stage.line(who);
    if (!voice || !text || this.playing || this.repeating) return false;
    const token = this.token;
    this.repeating = true;
    const shown = this.stage.hasBubble(who);
    if (!shown) this.stage.say(who, text);
    try {
      await sayAloud(this.stage, voice, who, text, this.lang);
    } finally {
      this.repeating = false;
      if (!shown && token === this.token) this.stage.hush(who);
    }
    return token === this.token;
  }

  /** Jump to beat `i`: replay everything before it instantly, then play it. */
  async goto(i: number, animate = true) {
    const target = Math.max(0, Math.min(this.total - 1, i));
    const token = ++this.token;
    this.voice?.stop();
    this.stage.clear();
    this.stage.instant = true;
    for (let b = 0; b < target; b += 1) await this.runBeat(b, token);
    this.stage.instant = !animate;
    if (token !== this.token) return;
    this.index = target;
    this.playMood();
    this.playing = true;
    this.o.onBeat?.(target, this.total);
    await this.runBeat(target, token);
    if (token !== this.token) return;
    this.stage.instant = false;
    this.playing = false;
    this.o.onSettle?.(target);
    if (this.autoOn) void this.advanceLater(token);
  }

  next() {
    // A click while a beat is still moving finishes it first, the way a reader skips ahead.
    if (this.playing) return this.goto(this.index, false);
    if (this.index < this.total - 1) return this.goto(this.index + 1);
    return Promise.resolve();
  }

  /** Back one beat. It lands finished, like a comic, unless `animate`, which plays it again. */
  prev(animate = false) {
    return this.goto(this.index - 1, animate);
  }

  /** Play the current beat again from its start, sound and all. */
  replay() {
    return this.goto(this.index);
  }

  restart() {
    return this.goto(0);
  }

  /** Stop playing: any beat still running stops after its current step. Call before handing the
   * stage to another player. Music keeps playing: call `music.mood(null)` to fade it. */
  stop() {
    this.token += 1;
    this.playing = false;
    this.voice?.stop();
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
    // The still was made off screen, where nothing has a size: now that it is on the page, lift
    // any bubble that lies across a neighbour's head, as the stage does while a story plays.
    frame.querySelectorAll<HTMLElement>('.sk-bubble').forEach((b) => {
      const heads = [...frame.querySelectorAll<SVGGElement>('[data-sk-actor]')]
        .filter((g) => g.dataset.skActor !== b.dataset.speaker)
        .map((g) => g.querySelector('circle')?.getBoundingClientRect())
        .filter((h): h is DOMRect => !!h);
      const lift = bubbleLift(b.getBoundingClientRect(), heads);
      if (lift) b.style.top = `calc(${b.style.top} - ${lift}px)`;
    });
  }
  stage.destroy();
}
