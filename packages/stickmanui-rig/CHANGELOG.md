# stickmanui-rig changelog

## 0.7.0

- First version on npm.
- Shots: `stage.zoom(zoom, { x, z, ms })`, and `{ zoom: 3, x: 400 }` in a story, move the camera in on
  a spot, or cut to it with `ms: 0`. Lines keep their one weight, speech bubbles their size, and
  someone out of the picture is heard from its edge; a figure's neck is drawn. `stage.view` is what the camera sees, and
  `viewAt()` works out a shot without a stage. `zoom(1)` goes back to the whole stage.
- `bookReader(el, series, options)`: a whole series of animated books in one element, with a shelf,
  the cast, covers, page turning, autoplay, voice, music, an all-pages view, `#book-<n>` links and
  English, 繁中 and 简中 wording (`labels` adds or replaces words). It writes its own markup with the
  `sk-reader` classes of stickmanui-css. `reader.setLang()`, `reader.open(n)`, `reader.destroy()`.
- `clipVoice(fallback, folder)` plays recorded lines from a folder with a `manifest.json`, one
  after another, and uses the fallback voice for a line with no clip.
- `readAlong(el)` splits a page's text into sentences and marks the one being read with
  `.is-reading`, from the player's `onRead`.
- A bubble that lies across a neighbour's head is lifted just clear of it, on the stage and in
  `renderComic()` stills: a short or seated speaker beside a taller figure. `bubbleLift()` is the
  rule, and `actor.headBox()` gives a head's box on screen.
- A speaker's mouth moves while its line is read aloud: `actor.talking`, and `facePath()` takes
  an `open` amount. The story player sets it for as long as the voice says the line.
- `Voice.speak()` takes `onStart` and `onProgress` (how much of the line has been said, 0 to 1),
  and the player's `onRead(text, done, who)` passes them on, for marking the words being read.
- `player.repeat(who)` says an actor's last line on the page again, with its bubble back up;
  `stage.actorAt(clientX, clientY)` finds the actor or bubble under a tap, and `stage.line(who)`
  gives that line.
- Sound: plucked strings made in the browser (Karplus-Strong, no recordings). `setSound(true)`
  inside a click turns it on; `pluckTone()` plays a pitch, `zhengFreq()` tunes a zheng's strings
  to the D pentatonic. `stage.sound = false` silences one stage.
- Prop `zheng`: a zheng from the front with thin strings and slanted 柱. Story action
  `{ pluck: id, strings, gap?, bend? }` sounds strings one after another and makes each shimmer in
  the accent pen while it rings; `bend` presses the string up (按音).
- Flowing props `river`, `rain`, `geese`, `mist` and `ripple` loop on their own once set flowing:
  `draw` takes `flow`, and the action `{ flow: id, speed }` changes or stops it. Also `mountain`
  and `window`.
- Props can sit in front of figures (`front: true`) and hide what is behind them with a paper
  knockout (`KNOCKOUT`), and can carry a second, thin-pen path (`THIN`).
- Story action `{ verse: text }` writes a line of a poem onto the picture, set vertically and a
  character at a time; lines clear at the next page.
- Clips `pluck` (seated behind an instrument), `listen` and `ponder` (seated).
- Placed hands: `actor.reach('F' | 'B', point)` puts a hand on a point whatever the clip does, and
  `actor.armsOver` draws the arms above props in front of the figure. Story action
  `{ seat: actor, at: prop }` seats a player at a zheng, whose `pluck` then moves the right hand to
  each string and flicks it off, and presses with the left for a bend.
- `verse` takes several lines at once, separated by line breaks; an empty verse writes nothing.
- Face `sleepy`: closed eyes and a small mouth, side-on and from the front.
- Props `cottage` (a thatched hut with an open front), `snow` (a scatter of flakes) and `map` (a map on
  a stand, cut three ways).
- Story `enter` takes `scale`, for children and other small figures.
- Hat `bun` (hair gathered low with a hairpin) and gear `baby` (a swaddled infant held in the arm).
- Props `well` and `baby` (a swaddled baby set down).
- `StoryPlayer.replay()` plays the current beat again from its start; `prev(true)` plays the beat
  it goes back to instead of landing on its last frame.
- Reader's words: `splitPages(text, pages)` shares a pasted text out over a book's pages, whole
  stanzas together when there are enough; `liveText(get)` is `Text` read each time it is shown, for
  a story written before its words are known.
- Prop `bamboo`: three jointed stalks with sprays of leaves. `snow` falls when set flowing; still,
  it sits where it always did.
- Background music: `musicBox()` makes music in the browser as it plays in the manner of a
  Chinese historical drama score: erhu, dizi and zheng voices, opera clapper, small gong, cymbals,
  war drums and a big gong, written a bar at a time so it never loops. Ten moods (`calm`, `warm`, `mystery`, `tense`, `march`, `battle`, `heroic`, `sad`, `comic` or `triumph`); a beat names its `mood` (or `'silence'`) and a story its `music`: a key
  and a theme, played in every mood. A mood changes at once, the old one fading in half a second.
  `StoryPlayer` takes `music` and dips it under the voice. `musicBox({ context })` also renders
  into an OfflineAudioContext.
- Prop `cart`: Zhuge Liang's four-wheeled carriage, which a figure can sit in.
- Gear `broom`, held low with its bristles fanned on the ground.
- Props `fire`, `smoke` and `wind` (flowing: flames that leap, smoke that curls up, gusts that
  sweep along; a negative `w` turns the wind to blow left), `chain` (iron links hung between
  boats), `ship` (a warship with a square sail) and `letter`.
- Gear `bow`. Props `boat` (a war boat lined with straw bundles), `arrow` (one in flight, for `throw`),
  `arrows` (`n` arrows stuck fast in straw), `drum` and `tent`.
- For a house of girls and women (紅樓夢): hats `updo` (a high loop of hair with a hairpin),
  `twinbuns` (丫髻), `phoenix` (two wide loops, phoenix spikes and pearls), `circlet` (a boy's gold
  cap and brow band) and `matron` (a bun and a jewelled brow band). Costume `robe: 'skirt'`, a long
  skirt with a sash that follows the legs, and `charm: 'jade' | 'lock'`, hung on a cord at the
  chest (`ROBES`, `CHARMS`). Gear `hanky`, `cane`, `hoe` (a flower hoe with a bag hung on it),
  `needle` and `brush`.
- Clip `weep`: head bowed, a hand at the eyes, the shoulders shaking.
- Props `moongate` (a garden wall with a round gate and a name plaque), `pavilion`, `desk` (paper,
  inkstone and brushes), `peony`, `lantern` (`h` sets its cord), `jade` (a pendant, for `throw`)
  and `screen` (a four-panel folding screen).
- Gear `book` (held open). Clip `dig` (a hoe swung up and down into the ground). Props `petals`
  (flowing: petals drifting down from a tree, turning as they fall), `butterfly` (flowing: a pair
  with beating wings, for `throw`), `ribbons` (flowing: streamers tied along a branch) and `grave`
  (a flower grave).
- Props `begonia` (white crab-apples in a pot), `incense` (a stick in a burner; `h` is how much is
  left, so drawing it again shorter shows time running out) and `poem` (a written sheet, for
  `throw`).
- Hat `blossoms` (a headband with flowers stuck all over the head) and gear `chopsticks` (a long
  pair held out ahead). Props `basket` (of melons and greens), `table` (dining, with dishes; `w`),
  `egg` (a pigeon egg, for `throw`), `mirror` (tall, in a frame on a stand) and `bed` (a canopy bed
  with curtains; `w`).
- Clip `nap` (sit down on a low bench and lie back along it, asleep). Props `bench` (a long stone
  bench, `w` for its length), `fan` (a round fan dropped on the ground) and `bees` (bees that dart
  about when set flowing).
- Clip `sew` (seated, head bent, drawing a needle up and out; hold `gear: 'needle'`). Props
  `peacock` (the peacock-feather cloak on a clothes stand), `burn` (a burnt hole with a wisp of
  smoke), `darn` (stitches woven across a hole), `clock` (a western striking clock at four
  o'clock) and `snuff` (a little snuff bottle).
- Robe `cloak` (a long hooded cape for the snow; side-on it hangs out behind) and gear `plum` (a
  branch of plum blossom held up). Props `plum` (a red plum tree with snow on its branches) and
  `grill` (a brazier with venison on the grate).
- `speechVoice()` picks the most natural-sounding voice the device has for each language: neural
  voices such as Edge's "Online (Natural)" Cantonese and Mandarin first, then premium ones, then
  network voices, then the old built-in ones. `voiceQuality(voice)` gives the ranking.
- A `verse` with no Chinese characters in it, such as an English translation, runs across unless
  the step sets `across`.

## 0.6.0

- Sound books: `StoryPlayer` takes `voice` and `autoplay` (both can be changed while playing),
  `pause` and `onEnd`. With a voice, each beat's caption is read as the narrator and each speech
  bubble by its speaker, and the story waits for a line before going on; autoplay turns to the next
  beat once a beat has played and been read. `speechVoice()` reads with the browser's speech
  (Cantonese for 繁中, Mandarin for 简中); implement `Voice` to use recorded audio instead.
  `readingTime()` paces autoplay when nothing is read aloud.
- Horses: `costume: { mount: 'horse' }`. The rider sits astride and any clip plays from the waist
  up; the horse gallops while its rider moves (`horsePath()`, `mountedPose()`).
- Clips `thrust` and `parry`. A straight arm held level or higher now points its weapon along the arm.
- Props `gate` (a pass with a gate tower and a name plaque) and `dust`; `LABEL_Y` places prop text.
- Story actors pick their own travelling clip: `walk` on foot, `guard` on horseback.

## 0.5.0

- Hat `plumes`: a helmet with two long pheasant feathers.
- Gear `halberd`: a straight point with a crescent blade either side.

## 0.4.0

- Costumes: `costume: { hat, beard, gear, gearB }` on `addActor()`, `mountFigure()`, `figureSVG()`
  and the story action `enter`, settable later as `actor.costume` or with the story action `dress`.
  Hats `topknot`, `scholar`, `crown`, `helmet`, `band`; beards `long`, `spiky`, `whiskers`; gear
  `glaive`, `spear`, `sword`, `fan`, `cup`, `flag`. `costumePaths()` gives the raw path data.
- Clips `salute` (clasped hands), `kneel`, `toast`, `guard` and `strike`.
- Props `peach` (a tree in blossom), `petal`, `altar` and `jar`.
- `StoryPlayer.stop()` stops a running story, so another can take over its stage.

## 0.3.0

- Front view: `facing: 0` draws a figure looking straight at the reader, on `solve()`, `facePath()`,
  `figureSVG()`, `Actor.turn()`, `mountFigure()` and the story actions `enter` and `turn`. Every
  existing pose and clip works in it; faces are centred and raised arms open out past the head.
- New type `Facing` (`1 | -1 | 0`) replaces `1 | -1` for those options.

## 0.2.0

- `aim(pose, handle, target, facing)` moves one joint (`hip`, `neck`, `head`, `elbowF`, `handF`,
  `elbowB`, `handB`, `kneeF`, `footF`, `kneeB`, `footB`) to a point and returns the pose that puts it
  there. Hands and feet use two-bone IK and keep their elbow or knee bending the same way.
- `swapSides(pose)` swaps the front and back limbs.

## 0.1.0

- First release. `solve()`, `bodyParts()`, `bodyPath()` and `facePath()` turn a `Pose` (joint angles)
  into line paths with fixed proportions (`BONES`, 100 units tall); faces `calm`, `happy`, `sad`,
  `surprised`, `angry`, `none`.
- 14 clips in `CLIPS`: idle, walk, run, jump, wave, cheer, think, sit, fall, point, push, shrug, draw,
  bow; `sample()` and `keyPose()` for the reduced-motion pose.
- 23 line props in `PROPS` (tree, house, door, box, ball, sign, bridge, cloud, sun and more).
- `Stage` with actors, props, speech bubbles, captions, a panning camera, ground gaps, draw-on and
  erase, `fps` stepping (12 by default) and reduced motion; `mountFigure()` for small inline figures.
- `StoryPlayer` plays a story beat by beat and scrubs back instantly; `renderComic()` turns a story
  into a comic strip; `figureSVG()` and `injectBoil()` work without the ticker.
