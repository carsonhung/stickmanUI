# stickmanui-css changelog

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
