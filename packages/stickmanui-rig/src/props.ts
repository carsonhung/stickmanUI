// Props are line drawings as SVG path data, in units where the figure is 100 tall. Origin is the
// middle of the prop's base, y up is negative. Every one is strokes only; draw-on traces them in
// the order the path lists them, so each is written in the order a hand would draw it.

export interface PropOptions {
  /** Width for props that stretch (bridge, sign, wall, platform). */
  w?: number;
  /** Height for props that stretch. */
  h?: number;
  /** Words for a sign; set as text, not strokes. */
  text?: string;
}

type Draw = (o: PropOptions) => string;

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;

export const PROPS = {
  tree: () =>
    'M-3 0L-3 -70M3 0L3 -60M-3 -48L-20 -70M3 -40L22 -62M3 -60L3 -72' +
    'M-30 -82C-44 -98 -28 -124 -6 -118C2 -140 34 -134 34 -112C52 -104 46 -78 26 -78C14 -66 -20 -66 -30 -82Z',
  bush: () => 'M-26 0C-38 -6 -34 -26 -18 -24C-14 -40 12 -40 14 -24C30 -28 38 -6 26 0Z',
  flower: () => 'M0 0L0 -26M0 -12L8 -18' + circle(0, -32, 5) + 'M0 -37L0 -42M5 -32L10 -32M0 -27L0 -22M-5 -32L-10 -32',
  rock: () => 'M-22 0L-18 -14L-4 -22L12 -18L22 -6L22 0Z',
  door: () => 'M-20 0L-20 -110L20 -110L20 0M12 -55L12 -52',
  house: () => 'M-55 0L-55 -80L0 -125L55 -80L55 0M-55 -80L55 -80M-14 0L-14 -46L14 -46L14 0M24 -60L44 -60L44 -40L24 -40ZM34 -60L34 -40M24 -50L44 -50',
  box: (o) => {
    const w = o.w ?? 40;
    const h = o.h ?? 36;
    return `M${-w / 2} 0L${-w / 2} ${-h}L${w / 2} ${-h}L${w / 2} 0M${-w / 2} ${-h}L${-w / 2 + 8} ${-h - 8}L${w / 2 + 8} ${-h - 8}L${w / 2} ${-h}M${w / 2 + 8} ${-h - 8}L${w / 2 + 8} -8L${w / 2} 0`;
  },
  ball: () => circle(0, -9, 9) + 'M-9 -9C-3 -5 3 -5 9 -9M0 -18C-4 -12 -4 -6 0 0',
  sign: (o) => {
    const w = o.w ?? 70;
    return `M0 0L0 -60M${-w / 2} -60L${w / 2} -60L${w / 2} -94L${-w / 2} -94Z`;
  },
  bridge: (o) => {
    const w = o.w ?? 120;
    const n = Math.max(2, Math.round(w / 16));
    let d = `M${-w / 2} 0L${w / 2} 0M${-w / 2} -26C${-w / 4} -6 ${w / 4} -6 ${w / 2} -26M${-w / 2} 0L${-w / 2} -30M${w / 2} 0L${w / 2} -30`;
    for (let i = 1; i < n; i += 1) {
      const x = -w / 2 + (w / n) * i;
      const t = i / n;
      const rail = -26 + 15 * 4 * t * (1 - t);
      d += `M${x} 0L${x} ${rail.toFixed(1)}`;
    }
    return d;
  },
  platform: (o) => {
    const w = o.w ?? 80;
    const h = o.h ?? 30;
    return `M${-w / 2} ${-h}L${w / 2} ${-h}M${-w / 2 + 6} ${-h}L${-w / 2 + 6} 0M${w / 2 - 6} ${-h}L${w / 2 - 6} 0`;
  },
  chair: () => 'M-12 0L-12 -22L12 -22L12 0M-12 -22L-14 -56',
  cloud: () => 'M-40 0C-56 0 -56 -22 -38 -22C-36 -40 -10 -42 -4 -28C4 -42 30 -38 30 -22C48 -24 50 0 34 0Z',
  sun: () => {
    let d = circle(0, 0, 16);
    for (let i = 0; i < 8; i += 1) {
      const a = (Math.PI / 4) * i;
      d += `M${(Math.cos(a) * 24).toFixed(1)} ${(Math.sin(a) * 24).toFixed(1)}L${(Math.cos(a) * 34).toFixed(1)} ${(Math.sin(a) * 34).toFixed(1)}`;
    }
    return d;
  },
  moon: () => 'M6 -22A22 22 0 1 0 6 22A16 16 0 1 1 6 -22Z',
  star: () => 'M0 -10L3 -3L10 -3L4 2L6 10L0 5L-6 10L-4 2L-10 -3L-3 -3Z',
  bird: () => 'M-12 0Q-6 -8 0 0Q6 -8 12 0',
  pencil: () => 'M-30 0L24 0L34 -5L24 -10L-30 -10ZM24 0L24 -10M-22 0L-22 -10',
  heart: () => 'M0 0C-30 -18 -18 -42 0 -28C18 -42 30 -18 0 0Z',
  question: () => 'M-8 -30C-8 -44 12 -44 12 -32C12 -24 0 -24 0 -14M0 -6L0 -4',
  exclaim: () => 'M0 -42L0 -14M0 -6L0 -4',
  zzz: () => 'M0 -30L10 -30L0 -20L10 -20M14 -44L22 -44L14 -36L22 -36',
  speedlines: (o) => {
    const w = o.w ?? 40;
    return `M0 -70L${-w} -70M-6 -50L${-w - 10} -50M0 -30L${-w} -30`;
  },
} satisfies Record<string, Draw>;

export type PropKind = keyof typeof PROPS;

export function propPath(kind: PropKind, o: PropOptions = {}): string {
  return (PROPS[kind] as Draw)(o);
}
