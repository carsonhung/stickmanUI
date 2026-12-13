// Clips are poses on a 0..1 timeline. Loops repeat; one-shots hold their last pose. `key` is the
// pose shown when motion is reduced: the one drawing that best tells what the clip is.
import { fillPose, mixPose, REST, type Pose, type PoseInput } from './skeleton.js';

export interface Clip {
  duration: number;
  loop: boolean;
  keys: { t: number; pose: PoseInput }[];
  /** Index of the key that stands for the clip under reduced motion; default the last for one-shots, the first for loops. */
  key?: number;
}

export const CLIPS = {
  idle: {
    duration: 2.4,
    loop: true,
    keys: [
      { t: 0, pose: {} },
      { t: 0.5, pose: { y: 0.8, spine: 1.5, head: -2, armF: [12, 14], armB: [-10, 12] } },
      { t: 1, pose: {} },
    ],
  },
  walk: {
    duration: 1,
    loop: true,
    key: 0,
    keys: [
      { t: 0, pose: { spine: 4, legF: [24, 4], legB: [-22, 8], armF: [-20, 18], armB: [20, 22] } },
      { t: 0.25, pose: { y: -1.6, spine: 4, legF: [2, 4], legB: [6, 52], armF: [0, 15], armB: [0, 15] } },
      { t: 0.5, pose: { spine: 4, legF: [-22, 8], legB: [24, 4], armF: [20, 22], armB: [-20, 18] } },
      { t: 0.75, pose: { y: -1.6, spine: 4, legF: [6, 52], legB: [2, 4], armF: [0, 15], armB: [0, 15] } },
      { t: 1, pose: { spine: 4, legF: [24, 4], legB: [-22, 8], armF: [-20, 18], armB: [20, 22] } },
    ],
  },
  run: {
    duration: 0.6,
    loop: true,
    key: 0,
    keys: [
      { t: 0, pose: { y: -2, spine: 16, head: -10, legF: [42, 24], legB: [-28, 70], armF: [-30, 95], armB: [45, 95] } },
      { t: 0.25, pose: { y: 2, spine: 16, head: -10, legF: [4, 18], legB: [12, 115], armF: [5, 95], armB: [5, 95] } },
      { t: 0.5, pose: { y: -2, spine: 16, head: -10, legF: [-28, 70], legB: [42, 24], armF: [45, 95], armB: [-30, 95] } },
      { t: 0.75, pose: { y: 2, spine: 16, head: -10, legF: [12, 115], legB: [4, 18], armF: [5, 95], armB: [5, 95] } },
      { t: 1, pose: { y: -2, spine: 16, head: -10, legF: [42, 24], legB: [-28, 70], armF: [-30, 95], armB: [45, 95] } },
    ],
  },
  jump: {
    duration: 1,
    loop: false,
    key: 2,
    keys: [
      { t: 0, pose: {} },
      { t: 0.22, pose: { y: 12, spine: 22, head: -12, legF: [48, 92], legB: [40, 88], armF: [-45, 10], armB: [-50, 10] } },
      { t: 0.45, pose: { y: -38, spine: 2, head: -8, legF: [6, 6], legB: [-8, 14], armF: [165, 10], armB: [150, 15] } },
      { t: 0.7, pose: { y: -22, spine: 6, legF: [40, 70], legB: [30, 80], armF: [120, 20], armB: [100, 20] } },
      { t: 0.86, pose: { y: 8, spine: 14, legF: [30, 60], legB: [24, 56], armF: [30, 20], armB: [20, 20] } },
      { t: 1, pose: {} },
    ],
  },
  wave: {
    duration: 1,
    loop: true,
    keys: [
      { t: 0, pose: { head: 4, armF: [150, 25] } },
      { t: 0.5, pose: { head: 6, armF: [145, -25] } },
      { t: 1, pose: { head: 4, armF: [150, 25] } },
    ],
  },
  cheer: {
    duration: 0.7,
    loop: true,
    keys: [
      { t: 0, pose: { head: -10, armF: [155, 10], armB: [175, -10], legF: [8, 2], legB: [-8, 2] } },
      { t: 0.5, pose: { y: -9, head: -14, armF: [170, -5], armB: [190, -20], legF: [14, 20], legB: [-12, 26] } },
      { t: 1, pose: { head: -10, armF: [155, 10], armB: [175, -10], legF: [8, 2], legB: [-8, 2] } },
    ],
  },
  think: {
    duration: 2.4,
    loop: true,
    keys: [
      { t: 0, pose: { spine: -3, head: -12, armF: [35, 140], armB: [-40, 100] } },
      { t: 0.5, pose: { spine: -3, head: -16, armF: [38, 138], armB: [-40, 100] } },
      { t: 1, pose: { spine: -3, head: -12, armF: [35, 140], armB: [-40, 100] } },
    ],
  },
  // Crying into one hand: head bowed, the hand up at the eyes, the shoulders shaking a little.
  weep: {
    duration: 1.4,
    loop: true,
    keys: [
      { t: 0, pose: { spine: 8, head: 16, armF: [44, 150], armB: [-6, 30] } },
      { t: 0.25, pose: { y: 1, spine: 10, head: 20, armF: [46, 150], armB: [-6, 34] } },
      { t: 0.5, pose: { spine: 8, head: 16, armF: [44, 150], armB: [-6, 30] } },
      { t: 0.75, pose: { y: 1, spine: 10, head: 19, armF: [46, 151], armB: [-6, 33] } },
      { t: 1, pose: { spine: 8, head: 16, armF: [44, 150], armB: [-6, 30] } },
    ],
  },
  // Digging with a hoe: both hands up on the handle, then down into the ground, over and over.
  dig: {
    duration: 1.3,
    loop: true,
    keys: [
      { t: 0, pose: { spine: 6, head: 4, armF: [140, 30], armB: [125, 40], legF: [14, 6], legB: [-10, 4] } },
      { t: 0.45, pose: { y: 3, spine: 24, head: 14, armF: [62, 14], armB: [52, 22], legF: [16, 14], legB: [-10, 8] } },
      { t: 0.6, pose: { y: 3, spine: 24, head: 14, armF: [60, 16], armB: [50, 24], legF: [16, 14], legB: [-10, 8] } },
      { t: 1, pose: { spine: 6, head: 4, armF: [140, 30], armB: [125, 40], legF: [14, 6], legB: [-10, 4] } },
    ],
  },
  sit: {
    duration: 0.8,
    loop: false,
    keys: [
      { t: 0, pose: {} },
      { t: 0.5, pose: { y: 14, spine: 18, legF: [55, 70], legB: [50, 66], armF: [30, 20], armB: [20, 20] } },
      { t: 1, pose: { y: 21, spine: -4, legF: [88, 88], legB: [84, 86], armF: [30, 40], armB: [20, 40] } },
    ],
  },
  fall: {
    duration: 1,
    loop: false,
    keys: [
      { t: 0, pose: {} },
      { t: 0.3, pose: { spine: -28, head: 12, armF: [150, 40], armB: [130, 30], legF: [35, 0], legB: [10, 20] } },
      { t: 0.65, pose: { y: 32, spine: -80, head: 10, armF: [160, 10], armB: [150, 20], legF: [80, 30], legB: [70, 40] } },
      { t: 1, pose: { y: 38, spine: -88, head: 0, armF: [100, 0], armB: [80, 10], legF: [88, 4], legB: [92, 8] } },
    ],
  },
  point: {
    duration: 0.45,
    loop: false,
    keys: [
      { t: 0, pose: {} },
      { t: 1, pose: { spine: 3, head: -3, armF: [88, 0], armB: [-12, 20] } },
    ],
  },
  push: {
    duration: 1,
    loop: true,
    key: 0,
    keys: [
      { t: 0, pose: { y: 3, spine: 28, head: -20, armF: [118, 15], armB: [112, 25], legF: [30, 20], legB: [-32, 2] } },
      { t: 0.5, pose: { y: 4, spine: 32, head: -22, armF: [122, 22], armB: [116, 30], legF: [22, 26], legB: [-36, 4] } },
      { t: 1, pose: { y: 3, spine: 28, head: -20, armF: [118, 15], armB: [112, 25], legF: [30, 20], legB: [-32, 2] } },
    ],
  },
  shrug: {
    duration: 0.6,
    loop: false,
    keys: [
      { t: 0, pose: {} },
      { t: 1, pose: { head: 10, armF: [15, 85], armB: [-10, 85] } },
    ],
  },
  draw: {
    duration: 1.2,
    loop: true,
    keys: [
      { t: 0, pose: { spine: 10, head: 8, armF: [62, 30], armB: [-10, 30] } },
      { t: 0.33, pose: { spine: 11, head: 9, armF: [80, 44], armB: [-10, 30] } },
      { t: 0.66, pose: { spine: 9, head: 7, armF: [70, 14], armB: [-10, 30] } },
      { t: 1, pose: { spine: 10, head: 8, armF: [62, 30], armB: [-10, 30] } },
    ],
  },
  bow: {
    duration: 1.2,
    loop: false,
    key: 1,
    keys: [
      { t: 0, pose: {} },
      { t: 0.45, pose: { spine: 45, head: 10, armF: [-15, 5], armB: [-20, 5] } },
      { t: 1, pose: {} },
    ],
  },
  // Clasped hands in front of the chest (抱拳), with a small nod.
  salute: {
    duration: 0.7,
    loop: false,
    keys: [
      { t: 0, pose: {} },
      { t: 0.55, pose: { spine: 3, armF: [40, 92], armB: [40, 92] } },
      { t: 1, pose: { spine: 8, head: 8, armF: [42, 98], armB: [42, 98] } },
    ],
  },
  // Down on one knee, hands clasped: an oath, a plea, an audience.
  kneel: {
    duration: 1,
    loop: false,
    keys: [
      { t: 0, pose: {} },
      { t: 0.45, pose: { y: 10, spine: 16, legF: [50, 55], legB: [-8, 40], armF: [20, 30], armB: [10, 30] } },
      { t: 1, pose: { y: 21, spine: 2, head: 4, legF: [87, 87], legB: [0, 90], armF: [40, 94], armB: [40, 94] } },
    ],
  },
  // Seated high behind an instrument across the lap, seen from the front: the front hand plucks,
  // the back hand presses. Play it slowly for hands resting on the strings.
  pluck: {
    duration: 0.9,
    loop: true,
    keys: [
      { t: 0, pose: { y: 2, spine: 6, head: 10, legF: [88, 88], legB: [84, 86], armF: [34, 60], armB: [28, 56] } },
      { t: 0.3, pose: { y: 2, spine: 7, head: 13, legF: [88, 88], legB: [84, 86], armF: [42, 44], armB: [28, 58] } },
      { t: 0.6, pose: { y: 2, spine: 6, head: 10, legF: [88, 88], legB: [84, 86], armF: [32, 64], armB: [30, 50] } },
      { t: 1, pose: { y: 2, spine: 6, head: 10, legF: [88, 88], legB: [84, 86], armF: [34, 60], armB: [28, 56] } },
    ],
  },
  // Seated still, head bowed a little, listening.
  listen: {
    duration: 3.2,
    loop: true,
    keys: [
      { t: 0, pose: { y: 21, spine: 2, head: 8, legF: [88, 88], legB: [84, 86], armF: [30, 50], armB: [24, 50] } },
      { t: 0.5, pose: { y: 21.5, spine: 3, head: 13, legF: [88, 88], legB: [84, 86], armF: [30, 52], armB: [24, 52] } },
      { t: 1, pose: { y: 21, spine: 2, head: 8, legF: [88, 88], legB: [84, 86], armF: [30, 50], armB: [24, 50] } },
    ],
  },
  // Seated, chin on the front hand, eyes down: lost in thought.
  ponder: {
    duration: 3,
    loop: true,
    keys: [
      { t: 0, pose: { y: 21, spine: 10, head: 14, legF: [88, 88], legB: [84, 86], armF: [40, 150], armB: [24, 50] } },
      { t: 0.5, pose: { y: 21, spine: 11, head: 18, legF: [88, 88], legB: [84, 86], armF: [42, 148], armB: [24, 52] } },
      { t: 1, pose: { y: 21, spine: 10, head: 14, legF: [88, 88], legB: [84, 86], armF: [40, 150], armB: [24, 50] } },
    ],
  },
  // Seated at work with a needle: head bent close, the back hand holds the cloth, the front hand
  // pushes the needle in and draws the thread up and out. Hold `gear: 'needle'`.
  sew: {
    duration: 1.6,
    loop: true,
    keys: [
      { t: 0, pose: { y: 21, spine: 12, head: 18, legF: [88, 88], legB: [84, 86], armF: [40, 70], armB: [34, 64] } },
      { t: 0.35, pose: { y: 21, spine: 13, head: 20, legF: [88, 88], legB: [84, 86], armF: [36, 64], armB: [34, 64] } },
      { t: 0.7, pose: { y: 21, spine: 10, head: 14, legF: [88, 88], legB: [84, 86], armF: [80, 120], armB: [34, 64] } },
      { t: 1, pose: { y: 21, spine: 12, head: 18, legF: [88, 88], legB: [84, 86], armF: [40, 70], armB: [34, 64] } },
    ],
  },
  // Sit down on a low bench and lie back along it, asleep: the body comes to rest a bench's height
  // (15) above the ground, an arm thrown up by the head.
  nap: {
    duration: 1.4,
    loop: false,
    keys: [
      { t: 0, pose: {} },
      { t: 0.4, pose: { y: 14, spine: 18, legF: [55, 70], legB: [50, 66], armF: [30, 20], armB: [20, 20] } },
      { t: 0.7, pose: { y: 18, spine: -40, head: 6, legF: [80, 40], legB: [78, 40], armF: [60, 20], armB: [40, 20] } },
      { t: 1, pose: { y: 22, spine: -88, head: 4, armF: [150, 60], armB: [80, 10], legF: [88, 4], legB: [92, 10] } },
    ],
  },
  // Lift a cup high: hold `gear: 'cup'` in the front hand.
  toast: {
    duration: 0.8,
    loop: false,
    keys: [
      { t: 0, pose: {} },
      { t: 0.55, pose: { armF: [95, 45], armB: [-10, 12] } },
      { t: 1, pose: { head: -10, spine: -3, armF: [128, 12], armB: [-12, 12] } },
    ],
  },
  // A ready stance with the weapon upright beside the body.
  guard: {
    duration: 0.45,
    loop: false,
    keys: [
      { t: 0, pose: {} },
      { t: 1, pose: { spine: -2, armF: [25, 75], armB: [-14, 20], legF: [14, 4], legB: [-12, 4] } },
    ],
  },
  // Wind up overhead, then chop down and forward.
  strike: {
    duration: 0.9,
    loop: false,
    keys: [
      { t: 0, pose: { spine: -2, armF: [25, 75], armB: [-14, 20], legF: [14, 4], legB: [-12, 4] } },
      { t: 0.45, pose: { spine: -10, head: -6, armF: [170, 25], armB: [-30, 20], legF: [8, 4], legB: [-14, 4] } },
      { t: 0.7, pose: { y: 4, spine: 20, head: -12, armF: [20, 0], armB: [-40, 20], legF: [34, 24], legB: [-28, 4] } },
      { t: 1, pose: { y: 4, spine: 18, head: -12, armF: [18, 0], armB: [-40, 20], legF: [34, 24], legB: [-28, 4] } },
    ],
  },
  // Draw back, then drive the weapon straight forward along the arm.
  thrust: {
    duration: 0.7,
    loop: false,
    keys: [
      { t: 0, pose: { spine: -2, armF: [25, 75], armB: [-14, 20] } },
      { t: 0.4, pose: { spine: -8, armF: [-15, 100], armB: [-20, 20] } },
      { t: 0.65, pose: { spine: 12, head: -6, armF: [90, 2], armB: [-35, 20] } },
      { t: 1, pose: { spine: 10, head: -6, armF: [88, 4], armB: [-35, 20] } },
    ],
  },
  // Weapon thrown up overhead to block a blow.
  parry: {
    duration: 0.45,
    loop: false,
    keys: [
      { t: 0, pose: { spine: -2, armF: [25, 75], armB: [-14, 20] } },
      { t: 1, pose: { spine: -8, head: -10, armF: [150, 30], armB: [135, 40] } },
    ],
  },
} satisfies Record<string, Clip>;

export type ClipName = keyof typeof CLIPS;

const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

/** The pose at time `t` (0..1) of a clip. */
export function sample(clip: Clip, t: number): Pose {
  const { keys } = clip;
  if (t <= keys[0].t) return fillPose(keys[0].pose);
  for (let i = 1; i < keys.length; i += 1) {
    const b = keys[i];
    if (t <= b.t) {
      const a = keys[i - 1];
      const local = (t - a.t) / (b.t - a.t || 1);
      return mixPose(fillPose(a.pose), fillPose(b.pose), ease(local));
    }
  }
  return fillPose(keys[keys.length - 1].pose);
}

export function keyPose(clip: Clip): Pose {
  const i = clip.key ?? (clip.loop ? 0 : clip.keys.length - 1);
  return fillPose(clip.keys[i].pose);
}

export { REST };
