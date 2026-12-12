# stickmanui-rig changelog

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
