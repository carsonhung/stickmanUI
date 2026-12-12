// Inverse of solve(): move one joint to a point and get the pose that puts it there. Hands and feet
// use two-bone IK and keep the elbow or knee bending the way it already did; elbows and knees aim
// the upper bone only. Used by pose editors and for reaching props ("put the hand on the door").
import { BONES, HIP_HEIGHT, solve, type Limb, type Point, type Pose } from './skeleton.js';

export type Handle =
  | 'hip'
  | 'neck'
  | 'head'
  | 'elbowF'
  | 'handF'
  | 'elbowB'
  | 'handB'
  | 'kneeF'
  | 'footF'
  | 'kneeB'
  | 'footB';

const DEG = 180 / Math.PI;

/** Angle from straight down (positive forward), as solve() measures limbs. */
const fromDown = (v: Point, facing: 1 | -1) => Math.atan2(facing * v.x, v.y) * DEG;
/** Angle from straight up (positive forward), as solve() measures the spine and head. */
const fromUp = (v: Point, facing: 1 | -1) => Math.atan2(facing * v.x, -v.y) * DEG;

/** `a` moved by whole turns to sit nearest `near`, so dragging never flips a joint by 360°. */
const near = (a: number, nearTo: number) => a + 360 * Math.round((nearTo - a) / 360);

const sub = (a: Point, b: Point): Point => ({ x: a.x - b.x, y: a.y - b.y });

/** Two-bone reach: absolute angles (from down) of both bones so the chain from `root` ends at `target`. */
function reach(root: Point, target: Point, l1: number, l2: number, current: number, facing: 1 | -1) {
  const v = sub(target, root);
  const d = Math.min(l1 + l2 - 0.01, Math.max(Math.abs(l1 - l2) + 0.01, Math.hypot(v.x, v.y)));
  const base = fromDown(v, facing);
  const inner = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)) * DEG;
  const a = near(base + inner, current);
  const b = near(base - inner, current);
  const upper = Math.abs(a - current) <= Math.abs(b - current) ? a : b;
  const rad = upper / DEG;
  const joint = { x: root.x + facing * Math.sin(rad) * l1, y: root.y + Math.cos(rad) * l1 };
  const lower = fromDown(sub(target, joint), facing);
  return [upper, near(lower, upper)] as const;
}

/** A copy of `pose` with `handle` moved as close to `target` (figure units, feet at y = 0) as the bones allow. */
export function aim(pose: Pose, handle: Handle, target: Point, facing: 1 | -1 = 1): Pose {
  const p: Pose = { ...pose };
  const j = solve(pose, facing);
  const round = (n: number) => Math.round(n * 10) / 10;

  switch (handle) {
    case 'hip':
      p.x = round(facing * target.x);
      p.y = round(target.y + HIP_HEIGHT);
      break;
    case 'neck':
      p.spine = round(near(fromUp(sub(target, j.hip), facing), pose.spine));
      break;
    case 'head':
      p.head = round(near(fromUp(sub(target, j.neck), facing), pose.spine + pose.head) - pose.spine);
      break;
    case 'elbowF':
    case 'elbowB': {
      const key = handle === 'elbowF' ? 'armF' : 'armB';
      const ua = near(fromDown(sub(target, j.shoulder), facing), pose[key][0] - pose.spine);
      p[key] = [round(ua + pose.spine), pose[key][1]] as Limb;
      break;
    }
    case 'handF':
    case 'handB': {
      const key = handle === 'handF' ? 'armF' : 'armB';
      const [ua, fa] = reach(j.shoulder, target, BONES.upperArm, BONES.forearm, pose[key][0] - pose.spine, facing);
      p[key] = [round(ua + pose.spine), round(fa - ua)] as Limb;
      break;
    }
    case 'kneeF':
    case 'kneeB': {
      const key = handle === 'kneeF' ? 'legF' : 'legB';
      p[key] = [round(near(fromDown(sub(target, j.hip), facing), pose[key][0])), pose[key][1]] as Limb;
      break;
    }
    case 'footF':
    case 'footB': {
      const key = handle === 'footF' ? 'legF' : 'legB';
      const [thigh, shin] = reach(j.hip, target, BONES.thigh, BONES.shin, pose[key][0], facing);
      p[key] = [round(thigh), round(thigh - shin)] as Limb;
      break;
    }
  }
  return p;
}

/** Swap front and back limbs: the same pose seen from the other side of the body. */
export function swapSides(pose: Pose): Pose {
  return { ...pose, armF: pose.armB, armB: pose.armF, legF: pose.legB, legB: pose.legF };
}
