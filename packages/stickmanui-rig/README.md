# stickmanui-rig

Line-only stick figures for the browser: poses, clips, costumes, props, a stage with speech bubbles
and a camera, and a player for stories told beat by beat. TypeScript, no dependencies.

```bash
npm i stickmanui-rig stickmanui-css
```

[stickmanui-css](https://www.npmjs.com/package/stickmanui-css) styles the stage, bubbles and books.

```html
<div id="stage"></div>
```

```ts
import { Stage } from 'stickmanui-rig';

const stage = new Stage(document.querySelector('#stage')!, { width: 800, height: 340 });
const dot = stage.addActor({ id: 'dot', x: 160, tone: 'accent', face: 'happy' });
await dot.moveTo(400);
stage.say('dot', 'Hello!');
```

A story is data: beats of steps, where an array step runs its actions together.

```ts
import { StoryPlayer, type Story } from 'stickmanui-rig';

const story: Story = {
  title: 'Hello',
  beats: [
    { caption: 'A blank page.', steps: [{ enter: 'dot', x: 170 }, { play: 'dot', clip: 'wave' }, { say: 'dot', text: 'Hi!' }] },
    { steps: [[{ draw: 'tree', kind: 'tree', x: 600 }, { move: 'dot', to: 520 }]] },
  ],
};
new StoryPlayer(stage, story).goto(0);
```

It can also read a story aloud, play music made in the browser, draw a story as a comic strip with
`renderComic()`, and show a whole shelf of animated books with `bookReader()`. Examples are in
[the project README](https://github.com/carsonhung/stickmanUI#use), and everything runs in the
[live demo](https://carsonhung.github.io/stickmanUI/).

## Licence

[Apache License 2.0](LICENSE). See [NOTICE](NOTICE).
