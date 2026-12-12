// A stick figure is a circle head and ten segments. A pose is joint angles in degrees; positions
// are worked out here so every figure in a product shares one set of proportions (docs/BRIEF.md).

export type Limb = readonly [upper: number, bend: number];

export interface Pose {
  /** Hip offset forward (in the facing direction), in figure units. */
  x: number;
  /** Hip offset down (positive) or up (negative) from standing height. */
  y: number;
  /** Spine lean from upright; positive leans forward. */
  spine: number;
  /** Head tilt relative to the spine; positive nods forward. */
  head: number;
  /** Arms: upper arm from hanging along the body (positive swings forward), elbow bend (positive folds the forearm forward and up). */
  armF: Limb;
  armB: Limb;
  /** Legs: thigh from straight down (positive swings forward), knee bend (positive folds the shin back). */
  legF: Limb;
  legB: Limb;
}

export type PoseInput = Partial<Pose>;

export const BONES = {
  thigh: 22,
  shin: 21,
  spine: 34,
  neck: 5,
  headR: 9,
  upperArm: 18,
  forearm: 17,
  /** The shoulders sit a little below the top of the spine. */
  shoulderAt: 0.9,
} as const;

/** Standing hip height: 43 units, so the head's top is 100 units above the feet. */
export const HIP_HEIGHT = BONES.thigh + BONES.shin;

export const REST: Pose = {
  x: 0,
  y: 0,
  spine: 0,
  head: 0,
  armF: [10, 12],
  armB: [-8, 10],
  legF: [5, 2],
  legB: [-4, 3],
};

export function fillPose(p: PoseInput, base: Pose = REST): Pose {
  return {
    x: p.x ?? base.x,
    y: p.y ?? base.y,
    spine: p.spine ?? base.spine,
    head: p.head ?? base.head,
    armF: p.armF ?? base.armF,
    armB: p.armB ?? base.armB,
    legF: p.legF ?? base.legF,
    legB: p.legB ?? base.legB,
  };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpLimb = (a: Limb, b: Limb, t: number): Limb => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

export function mixPose(a: Pose, b: Pose, t: number): Pose {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    spine: lerp(a.spine, b.spine, t),
    head: lerp(a.head, b.head, t),
    armF: lerpLimb(a.armF, b.armF, t),
    armB: lerpLimb(a.armB, b.armB, t),
    legF: lerpLimb(a.legF, b.legF, t),
    legB: lerpLimb(a.legB, b.legB, t),
  };
}

export type Point = { x: number; y: number };

export interface Joints {
  hip: Point;
  neck: Point;
  shoulder: Point;
  head: Point;
  elbowF: Point;
  handF: Point;
  elbowB: Point;
  handB: Point;
  kneeF: Point;
  footF: Point;
  kneeB: Point;
  footB: Point;
  /** Direction the face looks along, as a unit vector. */
  gaze: Point;
}

const RAD = Math.PI / 180;

/**
 * Joint positions for a pose, with the feet's ground at y = 0 and the figure standing at x = 0.
 * Angles are measured from straight down; `facing` mirrors forward to the left when -1.
 */
export function solve(pose: Pose, facing: 1 | -1 = 1): Joints {
  const down = (deg: number, len: number, from: Point): Point => ({
    x: from.x + facing * Math.sin(deg * RAD) * len,
    y: from.y + Math.cos(deg * RAD) * len,
  });
  const up = (deg: number, len: number, from: Point): Point => ({
    x: from.x + facing * Math.sin(deg * RAD) * len,
    y: from.y - Math.cos(deg * RAD) * len,
  });

  const hip = { x: facing * pose.x, y: -HIP_HEIGHT + pose.y };
  const neck = up(pose.spine, BONES.spine, hip);
  const shoulder = up(pose.spine, BONES.spine * BONES.shoulderAt, hip);
  const headTilt = pose.spine + pose.head;
  const headBase = up(headTilt, BONES.neck, neck);
  const head = up(headTilt, BONES.headR, headBase);

  // Arms hang along the body, so a forward lean carries them with it.
  const arm = ([upper, bend]: Limb) => {
    const ua = upper - pose.spine;
    const elbow = down(ua, BONES.upperArm, shoulder);
    const hand = down(ua + bend, BONES.forearm, elbow);
    return [elbow, hand] as const;
  };
  const leg = ([thigh, bend]: Limb) => {
    const knee = down(thigh, BONES.thigh, hip);
    const foot = down(thigh - bend, BONES.shin, knee);
    return [knee, foot] as const;
  };

  const [elbowF, handF] = arm(pose.armF);
  const [elbowB, handB] = arm(pose.armB);
  const [kneeF, footF] = leg(pose.legF);
  const [kneeB, footB] = leg(pose.legB);
  const g = headTilt + 90;
  const gaze = { x: facing * Math.sin(g * RAD), y: -Math.cos(g * RAD) };

  return { hip, neck, shoulder, head, elbowF, handF, elbowB, handB, kneeF, footF, kneeB, footB, gaze };
}

export type Face = 'none' | 'calm' | 'happy' | 'sad' | 'surprised' | 'angry';

const f = (n: number) => Math.round(n * 10) / 10;
const pt = (p: Point) => `${f(p.x)} ${f(p.y)}`;

/** The body as three single polylines, in the order a hand draws them: spine, arms, legs. */
export function bodyParts(j: Joints): [spine: string, arms: string, legs: string] {
  return [
    `M${pt(j.hip)}L${pt(j.neck)}`,
    `M${pt(j.handB)}L${pt(j.elbowB)}L${pt(j.shoulder)}L${pt(j.elbowF)}L${pt(j.handF)}`,
    `M${pt(j.footB)}L${pt(j.kneeB)}L${pt(j.hip)}L${pt(j.kneeF)}L${pt(j.footF)}`,
  ];
}

/** The body as one path (head drawn separately as a circle). */
export function bodyPath(j: Joints): string {
  return bodyParts(j).join('');
}

/** Two short strokes for eyes and one for a mouth, all line, set on the facing side of the head. */
export function facePath(j: Joints, face: Face, facing: 1 | -1 = 1): string {
  if (face === 'none') return '';
  const c = j.head;
  const g = j.gaze;
  // `a` runs along the gaze, `b` down the face; d is the face's "down", whichever way it looks.
  const d = { x: -g.y * facing, y: g.x * facing };
  const at = (a: number, b: number): Point => ({ x: c.x + g.x * a + d.x * b, y: c.y + g.y * a + d.y * b });
  const stroke = (a: number, b1: number, b2: number) => `M${pt(at(a, b1))}L${pt(at(a, b2))}`;
  const r = BONES.headR;
  const h = face === 'surprised' ? 2.4 : 1.5;
  let out = stroke(r * 0.3, -1.5 - h, -1.5 + h) + stroke(r * 0.7, -1.5 - h, -1.5 + h);
  if (face === 'angry') out += `M${pt(at(r * 0.15, -5.2))}L${pt(at(r * 0.85, -3.6))}`;
  if (face === 'surprised') {
    out += `M${pt(at(r * 0.45, 3.4))}L${pt(at(r * 0.65, 3.4))}L${pt(at(r * 0.65, 5.6))}L${pt(at(r * 0.45, 5.6))}Z`;
  } else {
    const curve = face === 'happy' ? 6.8 : face === 'sad' || face === 'angry' ? 2.2 : 4.4;
    out += `M${pt(at(r * 0.22, 4.2))}Q${pt(at(r * 0.52, curve))} ${pt(at(r * 0.82, 4.2))}`;
  }
  return out;
}
