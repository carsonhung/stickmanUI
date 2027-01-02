# stickmanui-css changelog

## 0.3.0

- First version on npm.
- Layout for `bookReader()` in stickmanui-rig: `sk-reader`, `sk-reader-view`, `sk-reader-shelf`,
  `sk-reader-section`, `sk-reader-hero`, `sk-reader-bar`, `sk-reader-switches`, `sk-reader-row`,
  `sk-reader-narrow`, `sk-cover-blurb`, `sk-person-text` and `sk-portrait.is-accent`, so the reader
  needs no Tailwind utilities. `sk-reader[data-bleed]` lets a phone's book run to the screen's edges
  past side padding of `--sk-reader-bleed` (0.75rem).
- The reader works on a page with no Tailwind reset: `sk-reader` keeps `hidden` parts hidden and
  sizes its boxes border to border by itself. Without the reset the shelf, the cover and the end
  page all showed at once.
- The reader's picture shows a pointer, as a click on it turns the page, and its all-pages view
  drops bubble name tags. Both were styles of the demo's own, so other pages did not get them.
- On a screen narrower than 40rem, `sk-book` drops its side padding so the picture takes the
  book's whole width; the page text keeps a margin of its own.
- A plain CSS build for Tailwind CSS v3 or v2, or no Tailwind: `stickmanui-css/dist/stickmanui.css`
  with `@theme` and `@layer` compiled away, and
  `stickmanui-css/dist/tailwind-preset.cjs` for the `sk` colour and font utilities. Tailwind is now an
  optional peer.
- Read-along: in `sk-page-text`, a sentence span with `.is-reading` is underlined in the accent
  pen while it is read aloud.
- Comic panels put their caption in a box above the picture instead of over its top corner, so a
  long caption no longer hides the top of the drawing or a speech bubble there.
- On a small stage a bubble's tail sits nearer its end, so a speaker near the right edge keeps the
  whole bubble on the picture.
- On a phone-sized stage, bubbles and verse keep shrinking with the picture, so they no longer
  cover heads or run off its edges. Bubble text goes down to 8px, verse to 9px, and a bubble's tail
  shrinks too. From about 600px wide up, bubbles look as before.
- Verse (`.sk-verse` in a stage's layer): lines of a poem written on the picture, top to bottom and
  right to left (`data-side="left"`, `.is-across` for horizontal), each character fading in; set a
  little larger inside a book's `.sk-page`. Each line's paper strip is only as long as its words.
- `.sk-stage-bare`: a stage with no frame or paper, for a scene set into a cover (`.sk-cover-art`
  sizes one) or a card.
- `.sk-textarea-hand`: a textarea in the handwriting face on wider rules, for writing out a poem.

## 0.2.0

- Animated books (`components/book.css`): `.sk-shelf` of `.sk-spine` volumes (`.is-soon` for ones
  not written yet), `.sk-book` with `.sk-cover`, `.sk-page` (`.is-turning` slides a page in;
  `.sk-page-text` sets the words under the picture), and `.sk-cast` of `.sk-person` with
  `.sk-portrait` figures. Page turns and hover lifts stop under reduced motion.

## 0.1.0

- First release. Tokens (`--color-sk-*`, `--sk-stroke`, `--sk-motion-*`) with a light paper theme and
  `data-sk-theme="chalk"`; reduced motion through `prefers-reduced-motion` or `data-sk-motion="reduce"`.
- Line tools: `.sk-hatch`, `.sk-hatch-cross`, `.sk-draw` (stroke draw-on and `.is-erasing`), `.sk-boil`,
  `.sk-svg`, `.sk-underline`, `.sk-rule`.
- Components: `sk-btn` (primary, solid, ghost, danger, sizes, group), `sk-card` (echo, accent, dashed,
  tape), `sk-panel`, `sk-tabs`, `sk-segmented`, `sk-switch`, `sk-check`, `sk-radio`, `sk-input`,
  `sk-select`, `sk-textarea`, `sk-slider`, `sk-progress`, `sk-stepper`, `sk-badge`, `sk-count`,
  `sk-chip`, `sk-kbd`, `sk-alert`, `sk-toast`, `sk-tooltip`, `sk-dialog`, `sk-drawer`.
- Story parts: `sk-bubble` (speech, `sk-thought`, `sk-shout`), `sk-caption`, `sk-stage`, `sk-comic`,
  `sk-figure`, `sk-empty`, `sk-avatar`.
- Loading and game parts: `sk-spinner`, `sk-skeleton`, `sk-dots`, `sk-stat`, `sk-quest`, `sk-tally`,
  `sk-rating`, `sk-versus`, `sk-hp`.
