# stickmanUI · design brief

*Working name, prefix `sk-`.* The third sister after gamifiedUI (a lit arcade cabinet) and
inkpaperUI (a recipe notebook). stickmanUI is a margin doodle that came alive: everything on screen,
the people, the world and the interface, is drawn with one pen of one weight. No fills, no shadows,
no gradients.

## Principles

1. **Everything is a line.** Buttons, cards, bars, props and people are strokes. Where a shape needs
   weight, it gets hatching (more lines), never a solid fill. Text is the only thing that is not a
   stroke.
2. **One pen.** One stroke weight (`--sk-stroke`, 2.5px) with round caps and joins for everything;
   a heavy pen (`--sk-stroke-bold`, 4px) only for the one thing that is on or the one thing to do.
3. **One accent.** Blue pen marks the action, the selection and the hero of a story. Everything
   else is ink on paper.
4. **Straight, not wobbly.** Unlike inkpaperUI, lines are ruler-straight and corners square, the
   way a stick figure is. Life comes from *boil* (the line redrawn a few times a second, opt-in with
   `.sk-boil`) and from motion, not from a crooked outline.
5. **Drawn on, not faded in.** Things enter by their stroke tracing in (`pathLength=1` +
   dash offset) and leave by being erased the same way.
6. **The figure is the mascot.** Empty states, loaders, toasts and errors carry a stick figure doing
   something, so the kit can tell a small story even in a settings page.
7. **Same shape as the sisters.** Class names and data attributes mirror gamifiedUI and inkpaperUI
   (`gx-btn` / `ip-btn` / `sk-btn`) so a game can switch kits by swapping one import.

## Palette

| Token | Light (paper) | Chalk (board) | Use |
| --- | --- | --- | --- |
| `sk-paper` | `#FBFBF8` | `#1E2420` | Background |
| `sk-ink` | `#141414` | `#ECEDE6` | Every line and all text |
| `sk-ink-soft` | `#5B5B57` | `#A9AEA6` | Captions, secondary text |
| `sk-ink-faint` | `#D6D6D0` | `#3C443F` | Guides, tracks, ground shadows; never text |
| `sk-accent` | `#2457D6` | `#FFD447` | Action, selection, the hero |
| `sk-danger` | `#C0331F` | `#FF8A7A` | Always with a cross icon and words |
| `sk-success` | `#1F7A4C` | `#7EE2A8` | Always with a tick and words |

`data-sk-theme="chalk"` switches to the board. Accent text is 5.9:1 on paper and 11:1 on the board.

## Line

- `--sk-stroke` 2.5px for every outline, figure and icon; `--sk-stroke-thin` 1.5px for guides and
  hatching; `--sk-stroke-bold` 4px for the selected or primary thing and the focus ring.
- Corners square (`--sk-radius: 0`). Circles only for heads, knobs and radio dots.
- Hatching (`.sk-hatch`, `--sk-hatch-gap`) is how a shape is "filled": progress, pressed buttons,
  the on side of a switch, the shaded part of a cooldown.

## The figure

A stick figure is a circle head and ten line segments: neck, spine, two upper arms, two forearms,
two thighs, two shins. Proportions (head radius 9, spine 34, arm 18 + 17, leg 22 + 21, in a 100-unit
tall figure) stay fixed so every figure in a product looks related; size changes by scale only.
A face is optional and line only: two short strokes for eyes, one arc for a mouth.

Poses are joint angles; clips are poses on a timeline. The rig (`stickmanui-rig`) ships idle, walk,
run, jump, wave, cheer, think, sit, fall, point, push, shrug, draw and bow. Figures face right by
default and mirror to face left.

**Facing the reader.** `facing: 0` turns a figure to look straight out of the page: the face is
centred, front limbs sit on the reader's right and back limbs on the left. It uses the same poses,
not separate ones: each bone swings by its angle and leans out a little, and only its height and
sideways reach are drawn, so a step lifts a knee and a raised arm opens into a Y. Use it for the
moments a character speaks to the reader (greetings, endings, asides); poses that lie flat, such
as the end of `fall`, read best side-on.

## Costume

Characters are told apart by what they wear and hold, not by colour or fill: a hat, a beard and
something in each hand, a few strokes each, worked out from the joints so they follow every pose
and view. Hats: topknot, scholar's cap, official's crown, helmet, headband, plumed helmet. Beards: long, spiky,
whiskers. Gear: glaive, spear, halberd, sword, feather fan, cup, banner. A fist grips across the forearm,
so a held thing runs perpendicular to it: pole arms lean toward upright, blades sit between, and
a cup stays level. Hats and beards use the thin pen; gear the regular one, drawn behind the body
when it is in the back hand.

## Story

A **stage** is a strip of paper with a ground line. **Actors** are figures; **props** are line
drawings (tree, door, box, ball, sign, bridge, cloud, sun) that draw on and erase. A **story** is a
list of beats; each beat runs its actions together (enter, move, play a clip, say, draw a prop,
pan) and then waits for the reader. Back steps replay instantly to the previous beat, so a story
can be scrubbed like a comic. Comic panels (`.sk-comic`) lay out still frames of the same stage.

**Shots.** The camera has three distances: wide shows where we are, medium what people do, close-up
what someone feels. The pen keeps its one weight at every distance, and words keep their size.

## Storyboards

A storyboard settles a story before anything moves. Each panel is a whole still: who is where, what
they do, how close the camera is, what is said. One panel holds one change. Animating fills in
between panels, so a panel is always the frame its movement ends on, and the moving story can never
differ from the plan. Checks run on the stills, where a mistake costs one drawing: a speaker out of
the shot, two people swapping sides, someone vanishing, a walk lost in a close-up, too many words
(`demo/storyboard.html`).

## Animated books

A book is a story read a page at a time: one beat per page, the picture animating above and the
beat's caption set below it as the page's words, in the hand font. A cover opens it (title, the
chapters it retells, the characters on it), a page slides in when turned, and an end page leads
to the next book. The shelf shows every book in the series; ones not yet drawn sit there dashed,
marked coming soon. The first series is 三國演義 (`demo/sango.html`).

**Sound.** A book can read itself: the narrator reads each page's words while the picture moves,
each speech bubble is said by its speaker (each with their own pitch), and a page waits for its
lines before it turns. Autoplay turns pages on its own; with no voice it waits as long as the words
take to read. Speech comes from the device (Cantonese for 繁中, Mandarin for 简中) until a book
has recorded narration, which plugs in through the same `Voice` interface. Both are off until the
reader turns them on, and speech only starts after a click.

**Music.** It should sound like the score of a Chinese historical drama: an erhu and a dizi carry
a tune, a zheng plucks under them, and opera percussion (clapper, small gong, cymbals), war drums
and a big gong mark the action. Each book has its own key and theme, and each page names one of ten
moods (calm, warm, mystery, tense, march, battle, heroic, sad, comic, triumph), which changes the
moment the page turns. It is made in the browser as it plays, so there are no files and it never
loops. It sits under the narration
and dips further while a line is read. Off until the reader turns it on; the cover is silent, and
the end page lets the last mood ring on.

**Riding.** A horse is a costume piece, not a prop: the rider sits astride and any clip plays from
the waist up, and the horse gallops only while its rider moves.

## Motion

- Tokens: `--sk-motion-fast` 120ms, `--sk-motion-base` 220ms, `--sk-motion-slow` 480ms,
  `--sk-motion-draw` 600ms (draw on).
- Figures animate at 12 drawings a second by default (`fps: 12`, "on twos"), which reads as hand
  animation; `fps: 60` is smooth.
- Reduced motion (`prefers-reduced-motion` or `data-sk-motion="reduce"`): figures hold the key pose
  of each clip, moves jump to their end, draw-on is instant, boil stops. Stories still work, beat by
  beat.

## Open questions

- Final name and prefix (`stickmanUI` / `sk-`).
- Whether chalk is the only dark theme or there is also a blueprint (white on blue).
- Whether to port gamifiedUI's sfx package (pen scratch, page turn) for draw-on and beat changes.
