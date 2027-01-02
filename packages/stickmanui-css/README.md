# stickmanui-css

Line-only UI for Tailwind CSS v4, drawn with one pen: no fills, no shadows, hatching where a shape
needs weight. A plain CSS build covers Tailwind v3, v2 or no Tailwind. Sister to
[gamifiedui-css](https://www.npmjs.com/package/gamifiedui-css) and
[inkpaperui-css](https://www.npmjs.com/package/inkpaperui-css) (`gx-btn` there is `sk-btn` here).

```bash
npm i stickmanui-css
```

```css
@import "tailwindcss";
@import "stickmanui-css";
```

```html
<body class="sk-paper">
  <button class="sk-btn sk-btn-primary">Start</button>
</body>
```

Set `data-sk-theme="chalk"` for white lines on a dark board. Live demo:
[carsonhung.github.io/stickmanUI](https://carsonhung.github.io/stickmanUI/).

The stick figures, stories and animated books come from
[stickmanui-rig](https://www.npmjs.com/package/stickmanui-rig).

## Without Tailwind v4

With no Tailwind, link the built file and use the `sk-` classes:

```html
<link rel="stylesheet" href="node_modules/stickmanui-css/dist/stickmanui.css">
```

On Tailwind v3, import `stickmanui-css/dist/stickmanui.css` between `tailwindcss/base` and
`tailwindcss/utilities`, and add the preset for the `sk` colours and fonts:

```js
// tailwind.config.js
module.exports = { presets: [require('stickmanui-css/dist/tailwind-preset.cjs')], content: ['./src/**/*.html'] };
```

Tailwind v2 needs two more settings: see
[the project README](https://github.com/carsonhung/stickmanUI#use).

## Fonts

Handwriting uses Architects Daughter, then LXGW WenKai TC and LXGW WenKai for Chinese. They are not
in the package: load them yourself, for example from `@fontsource`.

## Licence

[Apache License 2.0](LICENSE). See [NOTICE](NOTICE).
