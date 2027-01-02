# stickmanUI

Line-only UI, animation and storytelling for Tailwind CSS v4, with a plain CSS build for v3 and
lower. Everything on screen, the people, the
world and the interface, is drawn with one pen: no fills, no shadows, hatching where a shape needs
weight. A sister to [gamifiedUI](https://github.com/carsonhung/gamifiedUI) and [inkpaperUI](https://github.com/carsonhung/inkpaperUI): same component
names with an `sk-` prefix, so a game can switch kits by swapping one import.

The design brief is [docs/BRIEF.md](docs/BRIEF.md).

## Packages

| Package | What it is |
| --- | --- |
| `packages/stickmanui-css` | Tokens, type and one CSS file per component (`sk-shelf`, `sk-spine`, `sk-book`, `sk-cover`, `sk-page` for animated books, `sk-verse` for a poem on the picture, `sk-stage-bare`, `sk-textarea-hand`, `sk-btn`, `sk-card`, `sk-tabs`, `sk-switch`, `sk-check`, `sk-input`, `sk-progress`, `sk-stepper`, `sk-badge`, `sk-alert`, `sk-toast`, `sk-tooltip`, `sk-dialog`, `sk-bubble`, `sk-stage`, `sk-comic`, `sk-spinner`, `sk-quest`, `sk-versus` and more). Light paper and `data-sk-theme="chalk"`. |
| `packages/stickmanui-rig` | Dependency-free TypeScript: a stick-figure skeleton seen side-on or from the front, 19 clips (idle, walk, run, jump, wave, cheer, think, sit, fall, point, push, shrug, draw, bow, salute, kneel, toast, guard, strike), costumes (hats, beards, held gear and a horse to ride), 28 clips in all with thrust, parry and more, 84 line props (including a moon gate, a pavilion, a folding screen, a thatched cottage, snow, a map, a well, straw boats, arrows, a war drum, warships, chains, a four-wheeled carriage, a peacock cloak on its stand, a western striking clock, a stone bench, bees, a zheng, and flowing water, rain, geese, fire, smoke and wind), a sleeping face, a voice and autoplay for sound books, a `Stage` with speech bubbles and a camera, a beat-by-beat `StoryPlayer`, and `renderComic()` to turn a story into a strip, and `aim()` to pose a figure by moving a joint. |
| `stories` | Stories as data, one file each. `stories/sango` is 三國演義 as a series of animated books: the cast, the list of books, Book 1 桃園結義, Book 2 三英戰呂布, Book 3 三顧茅廬, Book 4 長坂坡, Book 5 草船借箭, Book 6 火燒赤壁, Book 7 空城計 and Book 8 死諸葛走生仲達. `stories/hongloumeng` is its sister series, 紅樓夢: a cast of the Jia household, a shelf of seven books, Book 1 黛玉進府, Book 2 黛玉葬花, Book 3 海棠詩社, Book 4 劉姥姥進大觀園, Book 5 白雪紅梅, Book 6 晴雯補裘 and Book 7 湘雲醉眠: the whole shelf. `stories/zheng` is 黃國彬's 聽陳蕾士的琴箏, a poem set to plucked strings, one page per stanza; the poem is not shipped: a reader pastes it into the box under the book, and it stays in their browser. |
| `demo` | Five pages on port 5396. `storyboard.html` is a storyboard maker: plan a story as still panels (people, things, wide, medium and close-up shots, words), check them for mistakes that are slow to fix once they move, then animate the same panels. It saves to the browser or a file, prints, and gives the story as code. `zheng.html` is 聽陳蕾士的琴箏, with zheng notes made in the browser. `sango.html` is the 三國演義 bookshelf: covers, pages that animate as you turn them, and the cast. `hongloumeng.html` is the 紅樓夢 bookshelf, read the same way: both run on the kit's reader, `bookReader()` in `stickmanui-rig`, so a new series is its story files and a short page. In 繁中 the books are read by recorded Cantonese voices, made once with `demo/scripts/voice-book.mjs`; a speaker's mouth moves, the sentence being read is underlined, and a tap on a character says the line again. `index.html` shows the stories "The Gap" and 桃園結義, the rig playground (every prop in a gallery, every costume piece, people from both book series, the ten music moods and a poem on the picture), a pose editor that exports clips, and every component, in English, 繁中 (Cantonese) and 简中. |

## Use

```bash
npm i stickmanui-css stickmanui-rig
```

```css
@import "tailwindcss";
@import "stickmanui-css";
```

On Tailwind CSS v3 or v2, or with no Tailwind, use the plain CSS build instead. It is the same kit
with `@theme` and `@layer` compiled away, made by `npm run build --workspace=stickmanui-css`:

```css
@import "tailwindcss/base";
@import "stickmanui-css/dist/stickmanui.css"; /* before the utilities, so m-0 and friends still win */
@import "tailwindcss/components";
@import "tailwindcss/utilities";
```

```js
// tailwind.config.js: adds bg-sk-paper, text-sk-ink, font-sk-hand and the rest
module.exports = { presets: [require('stickmanui-css/dist/tailwind-preset.cjs')], content: ['./src/**/*.html'] };
```

Tailwind v2 needs two changes. Name the files to scan `purge`, not `content`, or the build keeps
every utility (about 4 MB), or none of them with `mode: 'jit'`. And add `postcss-import` before `tailwindcss` in `postcss.config.js`: v2's
command line does not inline the kit's `@import` by itself, so the kit's styles would be missing.

```js
// postcss.config.js, for v2: npx tailwindcss --postcss postcss.config.js -i in.css -o out.css
module.exports = { plugins: [require('postcss-import'), require('tailwindcss'), require('autoprefixer')] };
```

Without Tailwind, link `dist/stickmanui.css` and use the `sk-` classes. The preset's colours are
CSS variables, so an opacity modifier such as `bg-sk-ink/50` only works on v4.

```ts
import { Stage, StoryPlayer, type Story } from 'stickmanui-rig';

const stage = new Stage(document.querySelector('#stage')!, { width: 800, height: 340 });
const dot = stage.addActor({ id: 'dot', x: 160, tone: 'accent', face: 'happy' });
await dot.moveTo(400);
stage.say('dot', 'Hello!');
```

A story is data: beats of steps, where an array step runs its actions together.

```ts
const story: Story = {
  title: 'Hello',
  beats: [
    { caption: 'A blank page.', steps: [{ enter: 'dot', x: 170 }, { play: 'dot', clip: 'wave' }, { say: 'dot', text: 'Hi!' }] },
    { steps: [[{ draw: 'tree', kind: 'tree', x: 600 }, { move: 'dot', to: 520 }]] },
  ],
};
new StoryPlayer(stage, story).goto(0);
```

A shot moves the camera in, or cuts to it with `ms: 0`. Lines keep their weight at any distance:

```ts
await stage.zoom(4, { x: 400, z: 95, ms: 0 }); // a close-up; in a story: { zoom: 4, x: 400, z: 95, ms: 0 }
await stage.zoom(1); // back to the whole stage
```

A costume says who a figure is in a few strokes, and follows every pose and view:

```ts
stage.addActor({ id: 'guan', x: 400, costume: { hat: 'scholar', beard: 'long', gear: 'glaive' } });
// In a story: { enter: 'guan', x: 400, costume: {...} } and later { dress: 'guan', costume: { gear: 'cup' } }
```

To add a story, see [CONTRIBUTING.md](CONTRIBUTING.md#stories).

A story becomes a sound book with a voice and autoplay:

```ts
import { speechVoice, StoryPlayer } from 'stickmanui-rig';

const player = new StoryPlayer(stage, story, { lang: () => 'zh-Hant', voice: speechVoice(), autoplay: true });
player.goto(0); // reads each caption and line aloud (Cantonese here), turning the page when done
```

A whole series of books, with a shelf, the cast, page turning, autoplay, read-along text and
tap-to-repeat, is one call on an empty element (styled by `stickmanui-css`):

```ts
import { bookReader } from 'stickmanui-rig';

const reader = bookReader(document.querySelector('#books')!, {
  key: 'sango', // names the series: recorded lines are looked for in <clips>/sango-<book>/<lang>/
  books: [{ n: 1, chapters: [1], title: { en: 'The Oath' }, blurb: { en: '…' }, cover: ['liu'], story }],
  cast: { liu: { name: { en: 'Liu Bei' }, note: { en: 'A kind lord.' }, costume: { hat: 'crown' } } },
  series: { title: { en: 'Romance of the Three Kingdoms' } },
}, { lang: 'en', clips: '/voice' }); // clips is optional: without it the device's voice reads
reader.setLang('zh-Hant');
```

`clipVoice(fallback, folder)` is the voice behind `clips`, and `readAlong(el)` marks the sentence
being read; both work on their own with a `StoryPlayer`.

Add background music, made in the browser as it plays: give pages a `mood` (`calm`, `warm`, `mystery`, `tense`, `march`, `battle`, `heroic`, `sad`, `comic` or `triumph`), the story a key and theme (`music: { key: 'D', theme }`), and the player
a music box, started from a click.

```ts
import { musicBox } from 'stickmanui-rig';

const music = musicBox();
button.onclick = () => { music.start(); player.music = music; };
```

## Commands

```powershell
npm install
```

```powershell
npm test
```

```powershell
npm run demo
```

`npm test` checks the CSS rules (colours only in tokens, no `transition: all`, reduced-motion stops)
and the rig's geometry (proportions, mirroring, every clip and prop). `npm run build` builds the rig
and the demo.
