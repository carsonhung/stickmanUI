// A costume is a few strokes that say who a figure is, and what it holds, without filling anything
// in: a hat, a beard, something in each hand. Everything is worked out from the solved joints, so
// it follows every pose, clip and view (side-on either way, or facing the reader).
import { type Facing, type Joints, type Point, type Pose } from './skeleton.js';

/** topknot: a hair bun. scholar: a soft cloth cap with a ribbon. crown: an official's cap with a
 * flat board. helmet: a domed helmet with a crest. band: a headband tied at the back. plumes: a helmet
 * with two long pheasant feathers sweeping back. bun: hair gathered low at the back with a hairpin.
 * updo: a young lady's high loop of hair (高髻) with a hairpin and one dangling pearl. twinbuns: two
 * buns either side of the crown (丫髻), for girls and maids. phoenix: a wide two-loop updo with a
 * fan of five phoenix spikes and strings of pearls (朝陽五鳳掛珠釵). circlet: a boy's small gold cap
 * on the crown and a band across the brow with a pearl (紫金冠、抹額). matron: an old lady's bun at
 * the back and a jewelled band across the brow. blossoms: a headband with flowers stuck all over
 * the head, as on 劉姥姥 when 鳳姐 decorates her (插了一頭的花). */
export type Hat = 'none' | 'topknot' | 'scholar' | 'crown' | 'helmet' | 'band' | 'plumes' | 'bun' | 'updo' | 'twinbuns' | 'phoenix' | 'circlet' | 'matron' | 'blossoms';
/** long: a long flowing beard. spiky: short bristles round the jaw. whiskers: a thin moustache and goatee. */
export type Beard = 'none' | 'long' | 'spiky' | 'whiskers';
/** glaive: a long pole with a curved blade. spear: a long pole with a wavy point. halberd: a straight
 * point with a crescent blade either side. flag: a war banner. baby: a swaddled infant held in the arm. bow: an archer's bow, held upright.
 * hanky: a handkerchief hanging from the fingers. cane: a walking stick with a crook. hoe: a flower hoe
 * over the shoulder with a gauze bag hung on it (花鋤、紗囊). needle: a needle trailing a thread.
 * brush: a writing brush held upright, tip down. book: a book held open in front. chopsticks: a
 * long, heavy pair held out ahead (象牙鑲金的筷子). plum: a branch of plum blossom held up. */
export type Gear = 'none' | 'glaive' | 'spear' | 'halberd' | 'sword' | 'fan' | 'cup' | 'flag' | 'baby' | 'bow' | 'broom' | 'hanky' | 'cane' | 'hoe' | 'needle' | 'brush' | 'book' | 'chopsticks' | 'plum';

/** horse: the figure rides; any clip still plays from the waist up. */
export type Mount = 'none' | 'horse';

/** skirt: a long skirt from the waist to the ankles with a sash, that follows the legs. cloak: a
 * long hooded cape for the snow (斗篷), from the shoulders to the ankles, the hood gathered at the
 * neck; side-on it hangs out behind. */
export type Robe = 'none' | 'skirt' | 'cloak';
/** Worn on a cord round the neck. jade: a jade pendant with a tassel (通靈寶玉). lock: a small gold lock (金鎖). */
export type Charm = 'none' | 'jade' | 'lock';

export interface Costume {
  hat?: Hat;
  beard?: Beard;
  /** Held in the front hand. */
  gear?: Gear;
  /** Held in the back hand, drawn behind the body. */
  gearB?: Gear;
  mount?: Mount;
  robe?: Robe;
  charm?: Charm;
}

export const HATS = ['none', 'topknot', 'scholar', 'crown', 'helmet', 'band', 'plumes', 'bun', 'updo', 'twinbuns', 'phoenix', 'circlet', 'matron', 'blossoms'] as const satisfies readonly Hat[];
export const BEARDS = ['none', 'long', 'spiky', 'whiskers'] as const satisfies readonly Beard[];
export const GEAR = ['none', 'glaive', 'spear', 'halberd', 'sword', 'fan', 'cup', 'flag', 'baby', 'bow', 'broom', 'hanky', 'cane', 'hoe', 'needle', 'brush', 'book', 'chopsticks', 'plum'] as const satisfies readonly Gear[];
export const MOUNTS = ['none', 'horse'] as const satisfies readonly Mount[];
export const ROBES = ['none', 'skirt', 'cloak'] as const satisfies readonly Robe[];
export const CHARMS = ['none', 'jade', 'lock'] as const satisfies readonly Charm[];

type V = Point;
const f = (n: number) => Math.round(n * 10) / 10;
const pt = (p: V) => `${f(p.x)} ${f(p.y)}`;
const norm = (v: V): V => {
  const l = Math.hypot(v.x, v.y) || 1;
  return { x: v.x / l, y: v.y / l };
};
/** p + a*k + b*l + … : a point placed along a frame's axes. */
const at = (p: V, ...terms: [V, number][]): V =>
  terms.reduce((q, [v, k]) => ({ x: q.x + v.x * k, y: q.y + v.y * k }), p);
const M = (...ps: V[]) => `M${pt(ps[0])}` + ps.slice(1).map((p) => `L${pt(p)}`).join('');
const Q = (a: V, c: V, b: V) => `M${pt(a)}Q${pt(c)} ${pt(b)}`;
const ring = (c: V, r: number) => `M${f(c.x - r)} ${f(c.y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

/** The head's own axes: `up` out of the crown, `across` to its right, `fwd` the way the face looks. */
function headFrame(j: Joints, facing: Facing) {
  const up = norm({ x: j.head.x - j.neck.x, y: j.head.y - j.neck.y });
  const across = { x: -up.y, y: up.x };
  const fwd = facing === 0 ? across : { x: across.x * facing, y: across.y * facing };
  return { c: j.head, up, down: { x: -up.x, y: -up.y }, across, fwd };
}

function hatPath(j: Joints, hat: Hat, facing: Facing): string {
  const { c, up, across: r, fwd } = headFrame(j, facing);
  const side = facing !== 0;
  switch (hat) {
    case 'topknot':
      return M(at(c, [up, 9]), at(c, [up, 11.5])) + ring(at(c, [up, 14.5]), 3);
    case 'scholar':
      return (
        M(at(c, [up, 3], [r, -8.8]), at(c, [up, 13.5], [r, -6]), at(c, [up, 13.5], [r, 6]), at(c, [up, 3], [r, 8.8])) +
        M(at(c, [up, 8]), at(c, [up, 13.5])) +
        (side ? Q(at(c, [up, 11], [fwd, -6]), at(c, [up, 6], [fwd, -16]), at(c, [up, -2], [fwd, -17])) : '')
      );
    case 'crown':
      return (
        M(at(c, [up, 7], [r, -5.6]), at(c, [up, 13], [r, -4]), at(c, [up, 13], [r, 4]), at(c, [up, 7], [r, 5.6])) +
        M(at(c, [up, 13], [r, -13]), at(c, [up, 13], [r, 13])) +
        M(at(c, [up, 13], [r, 12]), at(c, [up, 7], [r, 12])) +
        M(at(c, [up, 13], [r, -12]), at(c, [up, 7], [r, -12]))
      );
    case 'helmet':
      return (
        Q(at(c, [up, 1], [r, -10.5]), at(c, [up, 21]), at(c, [up, 1], [r, 10.5])) +
        M(at(c, [up, 11]), at(c, [up, 17])) +
        Q(at(c, [up, 17]), at(c, [up, 21], side ? [fwd, -4] : [r, 0]), at(c, [up, 19], side ? [fwd, -9] : [r, 0]))
      );
    case 'plumes': {
      // Two feathers rise from the crown and arc back (side-on) or out to both sides (front).
      const back = side ? fwd : r;
      const feather = (k: number, lift: number) =>
        Q(at(c, [up, 10], [back, k * -1]), at(c, [up, 34 + lift], [back, k * -6]), at(c, [up, 22 + lift], [back, k * -26]));
      return (
        Q(at(c, [up, 1], [r, -10.5]), at(c, [up, 21]), at(c, [up, 1], [r, 10.5])) +
        (side ? feather(1, 0) + feather(0.7, 6) : feather(1, 0) + feather(-1, 0))
      );
    }
    case 'bun': {
      // Side-on the bun sits low at the back of the head; from the front it shows above the crown.
      const bun = side ? at(c, [up, 5], [fwd, -11]) : at(c, [up, 12]);
      const pin = side ? fwd : r;
      return ring(bun, 4.2) + M(at(bun, [pin, -7], [up, 1.5]), at(bun, [pin, 7], [up, -1.5]));
    }
    case 'updo': {
      // A loop of hair rising from the crown, leaning back side-on, a hairpin through it with a pearl.
      const s = side ? { x: -fwd.x, y: -fwd.y } : r;
      const pin = side ? fwd : r;
      const start = at(c, [up, 14], [pin, -7]);
      const end = at(c, [up, 19], [pin, 7]);
      return (
        `M${pt(at(c, [up, 8], [s, -4]))}C${pt(at(c, [up, 27], [s, -13]))} ${pt(at(c, [up, 33], [s, 7]))} ${pt(at(c, [up, 8.5], [s, 4.5]))}` +
        M(start, end) +
        M(end, at(end, [up, -5])) +
        ring(at(end, [up, -6.6]), 1.6)
      );
    }
    case 'twinbuns':
      // Two buns: either side of the crown from the front; one over the other, side-on.
      return side
        ? ring(at(c, [up, 11], [fwd, 1]), 3.6) + ring(at(c, [up, 7.5], [fwd, -9.5]), 3.6)
        : ring(at(c, [up, 9], [r, -8.6]), 3.6) + ring(at(c, [up, 9], [r, 8.6]), 3.6);
    case 'phoenix': {
      // Two wide loops of hair, five phoenix spikes fanned over them, and pearls hanging at the sides.
      const s = side ? { x: -fwd.x, y: -fwd.y } : r;
      const loop = (k: number) =>
        `M${pt(at(c, [up, 8], [s, -1.5 * k]))}C${pt(at(c, [up, 21], [s, -15 * k]))} ${pt(at(c, [up, 25], [s, -1 * k]))} ${pt(at(c, [up, 9]))}`;
      const P = at(c, [up, 15]);
      const spikes = [-60, -30, 0, 30, 60]
        .map((deg) => {
          const a = (deg * Math.PI) / 180;
          const dir = { x: up.x * Math.cos(a) + s.x * Math.sin(a), y: up.y * Math.cos(a) + s.y * Math.sin(a) };
          return M(at(P, [dir, 4]), at(P, [dir, 11]));
        })
        .join('');
      const pearls = (k: number) => {
        const top = side ? at(c, [up, 6], [fwd, -8.5]) : at(c, [up, 6], [r, 9 * k]);
        return M(top, at(top, [up, -7])) + ring(at(top, [up, -8.4]), 1.4);
      };
      return loop(1) + loop(-1) + spikes + pearls(1) + (side ? '' : pearls(-1));
    }
    case 'circlet': {
      // A band across the brow with a pearl at the front, and a little gold cap with a knob on top.
      const pearl = side ? at(c, [up, 6.5], [fwd, 6]) : at(c, [up, 6.5]);
      const s = side ? fwd : r;
      return (
        (side ? M(at(c, [up, 6.5], [fwd, -6.2]), at(c, [up, 6.5], [fwd, 4.5])) : M(at(c, [up, 6.5], [r, -6.2]), at(pearl, [r, -1.5])) + M(at(pearl, [r, 1.5]), at(c, [up, 6.5], [r, 6.2]))) +
        ring(pearl, 1.5) +
        M(at(c, [up, 8.6], [s, -4.5]), at(c, [up, 14.5], [s, -3.2]), at(c, [up, 14.5], [s, 3.2]), at(c, [up, 8.6], [s, 4.5])) +
        M(at(c, [up, 14.5], [s, -3.2]), at(c, [up, 17], [s, -4.6])) +
        M(at(c, [up, 14.5], [s, 3.2]), at(c, [up, 17], [s, 4.6])) +
        ring(at(c, [up, 17.2]), 1.8)
      );
    }
    case 'matron': {
      // A bun at the back (above the crown from the front) and a band across the brow with a jewel.
      const bun = side ? at(c, [up, 4], [fwd, -11.5]) : at(c, [up, 12.5]);
      const jewel = side ? at(c, [up, 6.5], [fwd, 5.8]) : at(c, [up, 6.5]);
      const band = side
        ? M(at(c, [up, 6.5], [fwd, -6.2]), at(c, [up, 6.5], [fwd, 3.4]))
        : M(at(c, [up, 6.5], [r, -6.2]), at(c, [up, 6.5], [r, -2.6])) + M(at(c, [up, 6.5], [r, 2.6]), at(c, [up, 6.5], [r, 6.2]));
      return ring(bun, 4.6) + band + M(at(jewel, [up, 2.4]), at(jewel, [r, side ? 0 : 2.4], [fwd, side ? 2 : 0]), at(jewel, [up, -2.4]), at(jewel, [r, side ? 0 : -2.4], [fwd, side ? -2 : 0]), at(jewel, [up, 2.4]));
    }
    case 'blossoms': {
      // The headband, and flowers on short stems poking up all over the crown, every which way.
      const band = M(at(c, [up, 3.5], [r, -8.3]), at(c, [up, 3.5], [r, 8.3]));
      return (
        band +
        ([[-10, 9], [-5, 13], [1, 15], [6, 12], [11, 8]] as const)
          .map(([k, h]) => M(at(c, [up, 6], [r, k * 0.6]), at(c, [up, h], [r, k])) + ring(at(c, [up, h + 2.4], [r, k * 1.08]), 2.4))
          .join('')
      );
    }
    case 'band':
      return (
        M(at(c, [up, 3.5], [r, -8.3]), at(c, [up, 3.5], [r, 8.3])) +
        (side
          ? M(at(c, [up, 3.5], [fwd, -8.3]), at(c, [up, 1], [fwd, -17])) + M(at(c, [up, 3.5], [fwd, -8.3]), at(c, [up, 6], [fwd, -16]))
          : '')
      );
    default:
      return '';
  }
}

function beardPath(j: Joints, beard: Beard, facing: Facing): string {
  const { c, down: d, across: r, fwd } = headFrame(j, facing);
  if (beard === 'none') return '';
  if (facing === 0) {
    if (beard === 'long') {
      const tip = at(c, [d, 33]);
      return (
        Q(at(c, [d, 6], [r, -6]), at(c, [d, 20], [r, -6]), tip) +
        M(at(c, [d, 9.5]), tip) +
        Q(at(c, [d, 6], [r, 6]), at(c, [d, 20], [r, 6]), tip) +
        Q(at(c, [d, 3.2], [r, -0.6]), at(c, [d, 3.2], [r, -4.5]), at(c, [d, 6.5], [r, -6.5])) +
        Q(at(c, [d, 3.2], [r, 0.6]), at(c, [d, 3.2], [r, 4.5]), at(c, [d, 6.5], [r, 6.5]))
      );
    }
    if (beard === 'spiky') return spikes(c, d, r, [-70, -45, -20, 0, 20, 45, 70]);
    return (
      Q(at(c, [d, 3.2], [r, -0.6]), at(c, [d, 3.2], [r, -4]), at(c, [d, 6], [r, -6])) +
      Q(at(c, [d, 3.2], [r, 0.6]), at(c, [d, 3.2], [r, 4]), at(c, [d, 6], [r, 6])) +
      M(at(c, [d, 9.5]), at(c, [d, 15]))
    );
  }
  // Side-on the mouth sits forward of the centre, so the beard hangs from the front of the jaw.
  if (beard === 'long') {
    // It hangs clear of the neck, forward of the chest, so it does not merge into the spine.
    const tip = at(c, [d, 31], [fwd, 11]);
    return (
      Q(at(c, [d, 6.5], [fwd, 2]), at(c, [d, 20], [fwd, 4]), tip) +
      Q(at(c, [d, 6], [fwd, 7.5]), at(c, [d, 20], [fwd, 14]), tip) +
      M(at(c, [d, 8], [fwd, 5]), tip) +
      Q(at(c, [d, 2.6], [fwd, 8.6]), at(c, [d, 3.2], [fwd, 11]), at(c, [d, 6.5], [fwd, 11]))
    );
  }
  if (beard === 'spiky') return spikes(c, d, fwd, [-15, 10, 35, 60, 85]);
  return (
    Q(at(c, [d, 2.6], [fwd, 8.6]), at(c, [d, 3.4], [fwd, 10.5]), at(c, [d, 6], [fwd, 10.5])) +
    M(at(c, [d, 8.3], [fwd, 4.5]), at(c, [d, 13.5], [fwd, 6]))
  );
}

/** Short bristles out from the jaw, at angles (degrees) turned from straight down toward `toward`. */
function spikes(c: V, d: V, toward: V, angles: number[]): string {
  return angles
    .map((deg) => {
      const a = (deg * Math.PI) / 180;
      const dir = { x: d.x * Math.cos(a) + toward.x * Math.sin(a), y: d.y * Math.cos(a) + toward.y * Math.sin(a) };
      return M(at(c, [dir, 10]), at(c, [dir, 15.5]));
    })
    .join('');
}

/** A long skirt: from the waist out to just above each ankle, a hem curving between, and a sash. */
function robePath(j: Joints, robe: Robe, facing: Facing): string {
  if (robe === 'cloak') return cloakPath(j, facing);
  if (robe !== 'skirt') return '';
  const { hip, footF, footB } = j;
  const mid = (footF.x + footB.x) / 2;
  // Each side flares out away from the other foot (or to its own side when the feet are together).
  const outF = footF.x - mid > 0.5 ? 1 : footF.x - mid < -0.5 ? -1 : 1;
  const outB = -outF;
  const hem = (foot: V, out: number): V => ({ x: hip.x + (foot.x - hip.x) * 0.86 + out * 7, y: hip.y + (foot.y - hip.y) * 0.86 });
  const a = hem(footF, outF);
  const b = hem(footB, outB);
  const wa = { x: hip.x + outF * 3.5, y: hip.y - 3 };
  const wb = { x: hip.x + outB * 3.5, y: hip.y - 3 };
  const low = Math.max(a.y, b.y) + 3;
  return (
    M(wa, a) +
    `M${pt(a)}Q${pt({ x: (a.x + b.x) / 2, y: low })} ${pt(b)}` +
    M(b, wb) +
    M({ x: hip.x - 6, y: hip.y - 4 }, { x: hip.x + 6, y: hip.y - 4 }) +
    M({ x: hip.x + outB * 2, y: hip.y - 4 }, { x: hip.x + outB * 4, y: hip.y + 9 })
  );
}

/** A long cape hung from the shoulders, flaring to the ankles, with the hood gathered at the neck. */
function cloakPath(j: Joints, facing: Facing): string {
  const { neck, hip, footF, footB } = j;
  const down = norm({ x: hip.x - neck.x, y: hip.y - neck.y });
  const across = { x: -down.y, y: down.x };
  const feet = { x: (footF.x + footB.x) / 2, y: (footF.y + footB.y) / 2 };
  // Side-on the cape hangs behind the body; from the front it falls either side.
  const back = facing === 0 ? 0 : -facing;
  const hemY = neck.y + (feet.y - neck.y) * 0.9;
  const hemX = hip.x + (feet.x - hip.x) * 0.6 + back * 5;
  const top = at(neck, [down, 3]);
  const l = at(top, [across, -6]);
  const r = at(top, [across, 6]);
  const hl = { x: hemX - 17 + back * 4, y: hemY };
  const hr = { x: hemX + 17 + back * 4, y: hemY };
  return (
    `M${pt(l)}Q${pt({ x: l.x - 10 + back * 4, y: (l.y + hemY) / 2 })} ${pt(hl)}` +
    `M${pt(r)}Q${pt({ x: r.x + 10 + back * 4, y: (r.y + hemY) / 2 })} ${pt(hr)}` +
    `M${pt(hl)}Q${pt({ x: hemX + back * 4, y: hemY + 5 })} ${pt(hr)}` +
    // The hood, gathered in folds round the back of the neck, and a tie in front.
    `M${pt(at(neck, [across, -7]))}Q${pt(at(neck, [down, -5], [across, back * 3]))} ${pt(at(neck, [across, 7]))}` +
    M(at(neck, [down, 3]), at(neck, [down, 8], [across, -2])) +
    M(at(neck, [down, 3]), at(neck, [down, 8], [across, 2]))
  );
}

/** Something on a cord round the neck, hanging on the chest. */
function charmPath(j: Joints, charm: Charm, facing: Facing): string {
  if (charm === 'none') return '';
  const down = norm({ x: j.hip.x - j.neck.x, y: j.hip.y - j.neck.y });
  const across = { x: -down.y, y: down.x };
  const out = facing === 0 ? { x: 0, y: 0 } : { x: across.x * -facing, y: across.y * -facing };
  // Side-on it hangs a little forward of the spine, on the chest.
  const chest = at(j.neck, [down, 13], [out, facing === 0 ? 0 : 5]);
  const cord =
    facing === 0
      ? M(at(j.neck, [across, -3.5]), chest, at(j.neck, [across, 3.5]))
      : M(at(j.neck, [out, 1]), chest);
  if (charm === 'jade') {
    const o = at(chest, [down, 4]);
    return cord + `M${f(o.x - 3)} ${f(o.y)}a3 4 0 1 0 6 0a3 4 0 1 0 -6 0` + M(at(o, [down, 4]), at(o, [down, 9])) + M(at(o, [down, 9], [across, -1.6]), at(o, [down, 9], [across, 1.6]));
  }
  const top = at(chest, [down, 2.2]);
  return (
    cord +
    `M${pt(at(top, [across, -2]))}Q${pt(at(chest, [down, -1.8]))} ${pt(at(top, [across, 2]))}` +
    M(at(top, [across, -3.6]), at(top, [across, 3.6]), at(top, [across, 3.6], [down, 5]), at(top, [across, -3.6], [down, 5]), at(top, [across, -3.6])) +
    M(at(top, [down, 2]), at(top, [down, 3.4]))
  );
}

/**
 * Something held in one hand. A fist grips across the forearm, so the grip runs perpendicular to
 * it: pole arms also lean toward upright (held at the ready), blades sit halfway between the two
 * (pointing down-forward with the arm hanging, overhead when raised), and a cup stays level.
 * A straight arm held level or higher points the weapon along it instead, as in a thrust.
 */
function gearPath(shoulder: V, elbow: V, hand: V, gear: Gear, s: 1 | -1): string {
  if (gear === 'none') return '';
  // A bundle held level against the body whatever the arm does, its small head toward the front.
  if (gear === 'baby') {
    const b = at(hand, [{ x: 0, y: -3 }, 1]);
    const k = s === 1 ? 1 : -1;
    return (
      `M${pt(at(b, [{ x: -9 * k, y: 0 }, 1]))}Q${pt(at(b, [{ x: -8 * k, y: -8 }, 1]))} ${pt(at(b, [{ x: 2 * k, y: -6 }, 1]))}` +
      `L${pt(at(b, [{ x: 4 * k, y: 3 }, 1]))}Q${pt(at(b, [{ x: -6 * k, y: 6 }, 1]))} ${pt(at(b, [{ x: -9 * k, y: 0 }, 1]))}` +
      ring(at(b, [{ x: 6 * k, y: -6 }, 1]), 3.6) +
      M(at(b, [{ x: -4 * k, y: -6 }, 1]), at(b, [{ x: -1 * k, y: 4 }, 1]))
    );
  }
  // A bow stands upright in the fist, bowed out the way the forearm points, its string straight.
  if (gear === 'bow') {
    const out = { x: hand.x - elbow.x >= 0 ? 1 : -1, y: 0 };
    const top = at(hand, [{ x: 0, y: -26 }, 1], [out, -4]);
    const bottom = at(hand, [{ x: 0, y: 24 }, 1], [out, -4]);
    return `M${pt(top)}Q${pt(at(hand, [out, 16]))} ${pt(bottom)}` + M(top, bottom);
  }
  // A broom held low, its head on the ground ahead of the feet, bristles fanned.
  if (gear === 'broom') {
    const d = norm({ x: 0.5 * s, y: 1 });
    const q = { x: -d.y, y: d.x };
    const B = at(hand, [d, 36]);
    return (
      M(at(hand, [d, -20]), B) +
      [-9, -3, 3, 9].map((k) => M(B, at(B, [d, Math.abs(k) > 5 ? 13 : 16], [q, k]))).join('') +
      M(at(B, [d, 5], [q, -6]), at(B, [d, 5], [q, 6]))
    );
  }
  // A handkerchief hanging from the fingers, one corner fluttering out.
  if (gear === 'hanky') {
    const k = s;
    return `M${pt(hand)}L${pt(at(hand, [{ x: -4 * k, y: 10 }, 1]))}Q${pt(at(hand, [{ x: 2 * k, y: 14 }, 1]))} ${pt(at(hand, [{ x: 7 * k, y: 9 }, 1]))}Z` + M(at(hand, [{ x: 1 * k, y: 4 }, 1]), at(hand, [{ x: 2 * k, y: 11 }, 1]));
  }
  // A walking stick down to the ground, its crook over the hand.
  if (gear === 'cane') {
    const k = s;
    return M(at(hand, [{ x: 0, y: -3 }, 1]), at(hand, [{ x: 1.5 * k, y: 44 }, 1])) + `M${pt(at(hand, [{ x: 0, y: -3 }, 1]))}Q${pt(at(hand, [{ x: -5 * k, y: -9 }, 1]))} ${pt(at(hand, [{ x: -8 * k, y: -2 }, 1]))}`;
  }
  // A needle in the fingers trailing a loop of thread.
  if (gear === 'needle') {
    const k = s;
    const tip = at(hand, [{ x: 7 * k, y: -8 }, 1]);
    return M(at(hand, [{ x: -1 * k, y: 1 }, 1]), tip) + `M${pt(at(hand, [{ x: -1 * k, y: 1 }, 1]))}C${pt(at(hand, [{ x: -8 * k, y: 6 }, 1]))} ${pt(at(hand, [{ x: -2 * k, y: 16 }, 1]))} ${pt(at(hand, [{ x: 6 * k, y: 12 }, 1]))}`;
  }
  // A writing brush held upright, its tip down.
  if (gear === 'brush') {
    return M(at(hand, [{ x: 0, y: -15 }, 1]), at(hand, [{ x: 0, y: 3 }, 1])) + `M${pt(at(hand, [{ x: -1.8, y: 3 }, 1]))}Q${pt(at(hand, [{ x: 0, y: 12 }, 1]))} ${pt(at(hand, [{ x: 1.8, y: 3 }, 1]))}Z`;
  }
  // A book held open in front, its two pages spread.
  if (gear === 'book') {
    const b = at(hand, [{ x: 0, y: -4 }, 1]);
    const page = (k: number) =>
      `M${pt(b)}Q${pt(at(b, [{ x: 5 * k, y: -3 }, 1]))} ${pt(at(b, [{ x: 10 * k, y: -1 }, 1]))}L${pt(at(b, [{ x: 10 * k, y: 9 }, 1]))}Q${pt(at(b, [{ x: 5 * k, y: 7 }, 1]))} ${pt(at(b, [{ x: 0, y: 10 }, 1]))}Z`;
    return page(1) + page(-1);
  }
  // A long pair of chopsticks held out ahead, a little apart at the tips.
  if (gear === 'chopsticks') {
    const k = s;
    return M(at(hand, [{ x: -4 * k, y: 3 }, 1]), at(hand, [{ x: 20 * k, y: -9 }, 1])) + M(at(hand, [{ x: -4 * k, y: 5 }, 1]), at(hand, [{ x: 21 * k, y: -4 }, 1]));
  }
  // A branch of plum blossom held up over the shoulder, twigs off it and flowers along them.
  if (gear === 'plum') {
    const k = s;
    const p = (x: number, y: number) => at(hand, [{ x: x * k, y }, 1]);
    return (
      M(p(0, 4), p(-3, -14), p(2, -30), p(-1, -40)) +
      M(p(-3, -14), p(-11, -22)) + M(p(2, -30), p(9, -36)) +
      [[-11, -24], [-6, -18], [9, -38], [4, -26], [-2, -42], [1, -34]].map(([x, y]) => ring(p(x, y), 2.2)).join('')
    );
  }
  if (gear === 'cup') return M(at(hand, [{ x: -3, y: -7 }, 1]), at(hand, [{ x: -2, y: -1 }, 1]), at(hand, [{ x: 2, y: -1 }, 1]), at(hand, [{ x: 3, y: -7 }, 1]));
  const a = norm({ x: hand.x - elbow.x, y: hand.y - elbow.y });
  const u = norm({ x: elbow.x - shoulder.x, y: elbow.y - shoulder.y });
  const bend = (Math.acos(Math.max(-1, Math.min(1, u.x * a.x + u.y * a.y))) * 180) / Math.PI;
  const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
  const along = clamp01((25 - bend) / 15) * clamp01((0.4 - a.y) / 0.4);
  const toward = (v: V) => norm({ x: v.x + (a.x - v.x) * along, y: v.y + (a.y - v.y) * along });
  const perp = s === 1 ? { x: a.y, y: -a.x } : { x: -a.y, y: a.x };
  const lean = (upright: number) => toward(norm({ x: perp.x, y: perp.y - upright }));
  const h = hand;
  if (gear === 'sword' || gear === 'fan') {
    const p = toward(norm({ x: a.x + perp.x, y: a.y + perp.y }));
    const q = { x: -p.y * s, y: p.x * s };
    if (gear === 'sword') return M(at(h, [p, -4]), at(h, [p, 28])) + M(at(h, [p, 3], [q, -4]), at(h, [p, 3], [q, 4]));
    const F = at(h, [p, 6]);
    return (
      M(at(h, [p, -2]), F) +
      `M${pt(F)}Q${pt(at(F, [p, 5], [q, 13]))} ${pt(at(F, [p, 18]))}Q${pt(at(F, [p, 5], [q, -13]))} ${pt(F)}` +
      M(F, at(F, [p, 16])) +
      M(F, at(F, [p, 11], [q, 5])) +
      M(F, at(F, [p, 11], [q, -5]))
    );
  }
  const p = gear === 'flag' ? norm({ x: perp.x, y: perp.y - 2.5 }) : lean(0.6);
  const q = { x: -p.y * s, y: p.x * s };
  if (gear === 'glaive') {
    const T = at(h, [p, 48]);
    return (
      M(at(h, [p, -28]), T) +
      `M${pt(at(T, [p, -18]))}Q${pt(at(T, [p, -12], [q, 13]))} ${pt(at(T, [p, 4], [q, 3]))}L${pt(T)}` +
      M(at(T, [p, -14]), at(T, [p, -16], [q, -4]))
    );
  }
  if (gear === 'hoe') {
    // The handle over the shoulder, the blade at the top, a small gauze bag hung from the handle.
    const B = at(h, [p, 40]);
    const bagAt = at(h, [p, 22]);
    const hang = at(bagAt, [{ x: 0, y: 1 }, 7]);
    return (
      M(at(h, [p, -14]), B) +
      M(at(B, [q, -1]), at(B, [q, 9]), at(B, [q, 9], [p, -8]), at(B, [q, 4], [p, -6])) +
      M(bagAt, hang) +
      `M${pt(at(hang, [{ x: -5, y: 0 }, 1]))}Q${pt(at(hang, [{ x: -6, y: 11 }, 1]))} ${pt(at(hang, [{ x: 0, y: 11 }, 1]))}Q${pt(at(hang, [{ x: 6, y: 11 }, 1]))} ${pt(at(hang, [{ x: 5, y: 0 }, 1]))}Z`
    );
  }
  if (gear === 'spear') {
    const B = at(h, [p, 42]);
    return (
      M(at(h, [p, -28]), B, at(B, [p, 4], [q, 2.5]), at(B, [p, 8], [q, -2.5]), at(B, [p, 12], [q, 2]), at(B, [p, 17])) +
      M(at(B, [q, -3.5]), at(B, [q, 3.5])) +
      Q(at(B, [p, -1]), at(B, [p, -6], [q, -6]), at(B, [p, -11], [q, -3]))
    );
  }
  if (gear === 'halberd') {
    const B = at(h, [p, 44]);
    const blade = (k: number) => `M${pt(at(B, [p, 2]))}Q${pt(at(B, [p, 6], [q, 11 * k]))} ${pt(at(B, [p, 13], [q, 4 * k]))}`;
    return M(at(h, [p, -28]), at(B, [p, 18])) + blade(1) + blade(-1) + M(at(B, [p, -1], [q, -4]), at(B, [p, -1], [q, 4]));
  }
  const T = at(h, [p, 88]);
  return M(at(h, [p, -14]), T, at(T, [q, -24]), at(T, [p, -17], [q, -24]), at(T, [p, -17]));
}

/** The costume as path data: `back` goes behind the body, `wear` (hat and beard) and `front` over it. */
export function costumePaths(j: Joints, c: Costume, facing: Facing = 1): { back: string; wear: string; front: string } {
  // Seen from the front the front hand is on the reader's right and the back hand on the left.
  const sF: 1 | -1 = facing === -1 ? -1 : 1;
  const sB: 1 | -1 = facing === 0 ? -1 : sF;
  return {
    back: gearPath(j.shoulder, j.elbowB, j.handB, c.gearB ?? 'none', sB),
    wear: robePath(j, c.robe ?? 'none', facing) + charmPath(j, c.charm ?? 'none', facing) + hatPath(j, c.hat ?? 'none', facing) + beardPath(j, c.beard ?? 'none', facing),
    front: gearPath(j.shoulder, j.elbowF, j.handF, c.gear ?? 'none', sF),
  };
}

// ---------------------------------------------------------------- horse

/** How long one gallop stride takes, in seconds. */
export const GALLOP = 0.55;

/** The body's rise and fall in a gallop, in figure units (up is negative). */
export function horseBob(phase: number, moving: boolean): number {
  return moving ? -1.6 * Math.sin(phase * Math.PI * 4) : 0;
}

/**
 * A rider's pose: the clip's upper body as it is, the hips on the horse's back and the legs astride.
 * So any clip (guard, strike, wave, salute) also plays on horseback.
 */
export function mountedPose(pose: Pose, c: Costume, bob = 0): Pose {
  if (c.mount !== 'horse') return pose;
  return { ...pose, x: 0, y: -7 + bob, legF: [58, 78], legB: [50, 74] };
}

/**
 * The horse, side-on, facing `dir`, saddle under the rider's hips. `phase` (0..1) runs a gallop:
 * each leg swings on its own beat and folds as it comes forward; standing, the legs are planted.
 * Seen from the front a horse would hide its rider, so it stays side-on then.
 */
export function horsePath(dir: 1 | -1, phase = 0, moving = false): string {
  const b = horseBob(phase, moving);
  const P = (x: number, y: number): V => ({ x: x * dir, y: y + b });
  const RAD = Math.PI / 180;
  const leg = (hx: number, off: number, rest: number) => {
    const t = (phase + off) * Math.PI * 2;
    const swing = moving ? 34 * Math.sin(t) : rest;
    const fold = moving ? Math.max(0, Math.sin(t + Math.PI / 2)) * 55 : 0;
    const hip = P(hx, -36);
    const knee = { x: hip.x + dir * Math.sin(swing * RAD) * 17, y: hip.y + Math.cos(swing * RAD) * 17 };
    const lower = swing - fold;
    const hoof = { x: knee.x + dir * Math.sin(lower * RAD) * 19, y: knee.y + Math.cos(lower * RAD) * 19 };
    return M(hip, knee, hoof);
  };
  return (
    // back, chest, belly and rump in one stroke round the barrel
    `M${pt(P(-34, -50))}Q${pt(P(-4, -56))} ${pt(P(22, -50))}Q${pt(P(32, -44))} ${pt(P(24, -35))}` +
    `Q${pt(P(-2, -29))} ${pt(P(-30, -35))}Q${pt(P(-40, -42))} ${pt(P(-34, -50))}` +
    // neck and head
    Q(P(20, -50), P(30, -62), P(36, -79)) +
    Q(P(28, -40), P(40, -52), P(45, -71)) +
    M(P(36, -79), P(57, -65), P(55, -60), P(45, -62), P(45, -71)) +
    M(P(37, -78), P(36, -86), P(41, -79)) +
    // mane and tail
    M(P(33, -70), P(26, -70)) + M(P(29, -63), P(22, -62)) + M(P(25, -56), P(18, -55)) +
    Q(P(-35, -48), P(-50, -46), P(-47, -22)) + Q(P(-35, -46), P(-45, -38), P(-41, -20)) +
    // legs: far ones first, near ones over them
    leg(14, 0.55, 3) + leg(-28, 0.05, -3) + leg(19, 0.65, -2) + leg(-23, 0.15, 2)
  );
}

/** The mount as path data, drawn behind the rider. */
export function mountPath(c: Costume, facing: Facing = 1, phase = 0, moving = false): string {
  if (c.mount !== 'horse') return '';
  return horsePath(facing === -1 ? -1 : 1, phase, moving);
}
