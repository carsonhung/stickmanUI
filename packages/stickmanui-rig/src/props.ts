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
  /** Strings on a zheng (default 13). */
  n?: number;
  /** Where a flowing prop (river, rain, mist, geese) is in its loop, 0..1. Advanced by `flow`. */
  phase?: number;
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
  // A peach tree in blossom: bare crooked branches with flowers as small rings.
  peach: () =>
    'M-4 0C-2 -26 -9 -40 -6 -58M4 0C7 -22 1 -40 4 -56' +
    'M-6 -56C-18 -68 -28 -72 -40 -88M-4 -58C-6 -78 -2 -94 4 -108M4 -56C16 -66 28 -70 38 -84M-26 -72L-36 -64M22 -68L32 -60' +
    [[-40, -91], [-31, -80], [-38, -62], [-16, -96], [4, -112], [10, -98], [-6, -86], [26, -86], [41, -87], [34, -58], [16, -76], [-22, -108], [-4, -70]]
      .map(([x, y]) => circle(x, y, 3.2))
      .join(''),
  petal: () => 'M-3 0Q0 -4 3 0Q0 3 -3 0Z',
  // An altar table with an incense burner, three sticks and a curl of smoke.
  altar: () =>
    'M-40 -36L40 -36M-36 -32L36 -32M-30 -32L-30 0M30 -32L30 0M-30 -22L30 -22' +
    'M-9 -48L-7 -36L7 -36L9 -48ZM-4 -48L-6 -62M0 -48L0 -64M4 -48L6 -62' +
    'M0 -68C-4 -74 4 -78 0 -84C-4 -90 4 -94 0 -100',
  // A wine jar, its mouth tied and a diamond label on its belly.
  jar: () => 'M-8 -40L8 -40M-8 -40C-24 -34 -22 -8 -12 0L12 0C22 -8 24 -34 8 -40M-12 -35L12 -35M0 -30L7 -21L0 -12L-7 -21Z',
  // A pass in the wall: battlements, an arched gate and a gate tower with a name plaque (text).
  gate: (o) => {
    const w = o.w ?? 240;
    let d = `M${-w / 2} 0L${-w / 2} -70L${w / 2} -70L${w / 2} 0`;
    for (let x = -w / 2; x + 8 <= w / 2; x += 16) {
      if (x > -48 && x < 40) continue;
      d += `M${x} -70L${x} -78L${x + 8} -78L${x + 8} -70`;
    }
    return (
      d +
      'M-20 0L-20 -34Q0 -56 20 -34L20 0M0 0L0 -45' +
      'M-36 -70L-36 -104M36 -70L36 -104M-42 -78L42 -78' +
      'M-26 -82L26 -82L26 -99L-26 -99Z' +
      'M-58 -100Q-44 -103 -38 -112L-22 -126L22 -126L38 -112Q44 -103 58 -100M-38 -112L38 -112'
    );
  },
  // A thatched cottage (茅廬): a deep straw roof on four posts, an open front, a low step and a window.
  cottage: () =>
    'M-92 -96Q-50 -150 0 -158Q50 -150 92 -96Q60 -104 0 -104Q-60 -104 -92 -96Z' +
    'M-60 -112L-52 -130M-30 -110L-24 -138M0 -110L0 -146M30 -110L24 -138M60 -112L52 -130' +
    'M-74 -102L-74 0M74 -102L74 0M-30 -104L-30 0M30 -104L30 0' +
    'M-74 -46L-30 -46M30 -46L74 -46M44 -84L64 -84L64 -62L44 -62ZM54 -84L54 -62' +
    'M-40 0L-40 -8L40 -8L40 0',
  // A few snowflakes; draw several, spread out and at different heights.
  // Snowflakes; set flowing, they drift down and come round again from the top. At phase 0 they
  // sit where they always did.
  snow: (o) => {
    const ph = o.phase ?? 0;
    return [[-30, -150], [10, -120], [40, -170], [-10, -80], [26, -50], [-40, -40]]
      .map(([x0, y0], i) => {
        const y = ((((y0 + 170 + ph * 175) % 175) + 175) % 175) - 170;
        const x = x0 + (Math.sin(ph * Math.PI * 2 + i) - Math.sin(i)) * 5;
        return `M${(x - 4).toFixed(1)} ${y.toFixed(1)}L${(x + 4).toFixed(1)} ${y.toFixed(1)}M${(x - 2).toFixed(1)} ${(y - 3.5).toFixed(1)}L${(x + 2).toFixed(1)} ${(y + 3.5).toFixed(1)}M${(x + 2).toFixed(1)} ${(y - 3.5).toFixed(1)}L${(x - 2).toFixed(1)} ${(y + 3.5).toFixed(1)}`;
      })
      .join('');
  },
  // A map of the land on a stand, cut three ways: north, east of the river, and the west.
  map: () =>
    'M-36 0L-24 -40M36 0L24 -40M-46 -40L46 -40L46 -110L-46 -110Z' +
    'M-40 -88Q-10 -80 8 -92Q22 -100 40 -96M4 -90Q0 -66 12 -46M-40 -60Q-22 -66 4 -70' +
    'M-30 -100L-20 -100M18 -66L28 -66M-28 -50L-18 -50',
  // A well: a stone curb, a frame over it and a rope down to the water.
  well: () =>
    'M-30 0L-30 -30L30 -30L30 0M-30 -22L30 -22M-30 -12L30 -12M-10 -30L-10 -22M12 -22L12 -12M-4 -12L-4 0' +
    'M-24 -30L-24 -80M24 -30L24 -80M-30 -80L30 -80M0 -80L0 -46M-5 -46L5 -46L4 -38L-4 -38Z',
  // A swaddled baby lying down, set down on the ground.
  baby: () => 'M-12 0Q-14 -9 -2 -9L8 -7Q10 0 0 0Z' + circle(13, -5, 4) + 'M-6 -8L-3 0',
  // A war boat on the water line: a hull with a raised stern, and a row of straw bundles along it.
  boat: (o) => {
    const w = o.w ?? 240;
    const h = w / 2;
    let d = `M${-h} -28L${h - 16} -28L${h + 10} -44M${-h} -28L${-h + 22} 0L${h - 26} 0L${h - 16} -28M${-h + 16} -16L${h - 30} -16`;
    const n = Math.max(3, Math.round(w / 34));
    for (let i = 0; i < n; i += 1) {
      const x = -h + 24 + ((w - 56) / (n - 1)) * i;
      d += `M${(x - 6).toFixed(1)} -28L${(x - 7).toFixed(1)} -56Q${x.toFixed(1)} -64 ${(x + 7).toFixed(1)} -56L${(x + 6).toFixed(1)} -28M${(x - 7).toFixed(1)} -42L${(x + 7).toFixed(1)} -42`;
    }
    return d;
  },
  // One arrow in flight, pointing left (toward the boats).
  arrow: () => 'M-20 0L20 0M-20 0L-14 -4M-20 0L-14 4M14 0L20 -5M14 0L20 5M10 0L16 -5M10 0L16 5',
  // Arrows stuck fast in straw: their shafts and feathers stick out to the right. `n` sets how many.
  arrows: (o) => {
    const w = o.w ?? 180;
    const n = o.n ?? 12;
    let d = '';
    for (let i = 0; i < n; i += 1) {
      const x = -w / 2 + ((i * 37) % 100) / 100 * w;
      const y = -32 - ((i * 53) % 24);
      const tilt = ((i * 29) % 7) - 3;
      d += `M${x.toFixed(1)} ${y}L${(x + 26).toFixed(1)} ${y + tilt}M${(x + 21).toFixed(1)} ${y + tilt}L${(x + 27).toFixed(1)} ${y + tilt - 5}M${(x + 21).toFixed(1)} ${y + tilt}L${(x + 27).toFixed(1)} ${y + tilt + 5}`;
    }
    return d;
  },
  // A war drum on a stand, and its two sticks.
  drum: () =>
    'M-16 -52Q0 -60 16 -52L16 -30Q0 -22 -16 -30Z M-16 -52Q0 -44 16 -52' +
    'M-12 -28L-18 0M12 -28L18 0M-16 -12L16 -12M22 -60L30 -76M-22 -60L-30 -76',
  // An army tent with a pennant.
  tent: () => 'M-64 0L0 -92L64 0M-64 0L64 0M-16 0L0 -42L16 0M0 -92L0 -110L22 -104L0 -98',
  // A puff of dust kicked up behind a runner or a horse.
  dust: () => 'M-14 0C-20 -6 -12 -14 -6 -10C-4 -18 8 -18 8 -10C14 -14 20 -6 14 0M-24 -4L-30 -4M-22 -12L-27 -15',
  speedlines: (o) => {
    const w = o.w ?? 40;
    return `M0 -70L${-w} -70M-6 -50L${-w - 10} -50M0 -30L${-w} -30`;
  },
  // A zheng seen from the front, lying across the player's lap on a low stand: an arched board,
  // the 岳山 (bridge rail) at the right end where the right hand plucks, and a row of movable
  // 柱 (bridges) running on a slant. The strings are a second, thin path: see THIN.
  zheng: (o) => {
    const g = zhengGeometry(o);
    const { l, r, front, back, skew } = g;
    return (
      `M${l} ${front}Q0 ${front - 4} ${r} ${front}L${r + skew} ${back}Q${skew / 2} ${back - 5} ${l + skew} ${back}Z` +
      // The board's thickness, then the stand.
      `M${l} ${front}L${l + 1} ${front + 5}Q0 ${front + 1} ${r - 1} ${front + 5}L${r} ${front}` +
      `M${l + 8} ${front + 4}L${l + 4} 0M${r - 8} ${front + 4}L${r - 4} 0` +
      `M${r - 16} ${front - 1}L${r - 16 + skew} ${back - 1}`
    );
  },
  // Mountains in two ranges, the far one lower and drawn second, the way ink landscapes stack.
  mountain: (o) => {
    const w = o.w ?? 260;
    const h = o.h ?? 150;
    const x = (t: number) => (-w / 2 + w * t).toFixed(1);
    return (
      `M${x(0)} 0L${x(0.18)} ${-h * 0.55}L${x(0.27)} ${-h * 0.42}L${x(0.42)} ${-h}L${x(0.55)} ${-h * 0.62}L${x(0.66)} ${-h * 0.78}L${x(1)} 0` +
      `M${x(0.36)} ${-h * 0.72}L${x(0.4)} ${-h * 0.6}M${x(0.45)} ${-h * 0.86}L${x(0.5)} ${-h * 0.7}` +
      `M${x(0.6)} ${-h * 0.5}L${x(0.78)} ${-h * 0.4}L${x(0.88)} ${-h * 0.46}`
    );
  },
  // A river in three bands of waves that slide along as `phase` runs.
  river: (o) => {
    const w = o.w ?? 300;
    const ph = o.phase ?? 0;
    let d = '';
    for (let band = 0; band < 3; band += 1) {
      const y = -4 - band * 9;
      const len = 22 - band * 4;
      const step = len * 1.6;
      const shift = ((ph * (band % 2 ? -1 : 1) + band * 0.37) % 1 + 1) % 1;
      for (let x = -w / 2 - step + shift * step; x < w / 2; x += step) {
        const a = Math.max(-w / 2, x);
        const b = Math.min(w / 2, x + len);
        if (b - a < 4) continue;
        d += `M${a.toFixed(1)} ${y}Q${((a + b) / 2).toFixed(1)} ${y - 5} ${b.toFixed(1)} ${y}`;
      }
    }
    return d;
  },
  // Slanted rain, a field of short strokes falling as `phase` runs. Origin is the bottom middle.
  rain: (o) => {
    const w = o.w ?? 300;
    const h = o.h ?? 200;
    const ph = o.phase ?? 0;
    let d = '';
    const cols = Math.round(w / 22);
    for (let c = 0; c < cols; c += 1) {
      for (let r = 0; r < 4; r += 1) {
        // A fixed scatter per drop, then the fall.
        const jitter = ((c * 7 + r * 13) % 10) / 10;
        const t = (((r + jitter) / 4 + ph) % 1 + 1) % 1;
        const x = -w / 2 + (c + 0.5) * (w / cols) + t * 14;
        const y = -h + t * h;
        d += `M${x.toFixed(1)} ${y.toFixed(1)}l${-4} ${-12}`;
      }
    }
    return d;
  },
  // A skein of five geese in a V, wings beating as `phase` runs.
  geese: (o) => {
    const ph = o.phase ?? 0;
    let d = '';
    [[0, 0], [-16, 9], [-32, 18], [-16, -9], [-32, -18]].forEach(([x, y], i) => {
      const lift = Math.sin((ph + i * 0.13) * Math.PI * 2) * 4;
      d += `M${x - 7} ${y - lift}Q${x - 3} ${y - 4} ${x} ${y}Q${x + 3} ${y - 4} ${x + 7} ${y - lift}`;
    });
    return d;
  },
  // Long low lines of mist that drift.
  mist: (o) => {
    const w = o.w ?? 260;
    const ph = o.phase ?? 0;
    let d = '';
    [0, 12, 22].forEach((y, i) => {
      const off = Math.sin((ph + i / 3) * Math.PI * 2) * 14;
      const a = -w / 2 + i * 24 + off;
      const b = w / 2 - i * 30 + off;
      d += `M${a.toFixed(1)} ${-y}C${(a + (b - a) / 3).toFixed(1)} ${-y - 5} ${(a + (2 * (b - a)) / 3).toFixed(1)} ${-y + 5} ${b.toFixed(1)} ${-y}`;
    });
    return d;
  },
  // Rings spreading on water from a single drop.
  ripple: (o) => {
    const ph = o.phase ?? 0;
    let d = '';
    for (let i = 0; i < 3; i += 1) {
      const t = (ph + i / 3) % 1;
      const rx = 4 + t * 34;
      const ry = rx * 0.28;
      d += `M${-rx} 0a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0`;
    }
    return d;
  },
  // A clump of bamboo: three jointed stalks, each node a short tick, and narrow leaves in sprays.
  bamboo: () => {
    let d = '';
    [[-10, 150, -3], [4, 175, 2], [16, 135, 5]].forEach(([x, h, lean]) => {
      d += `M${x} 0L${x + lean} ${-h}`;
      for (let y = 26; y < h; y += 26) {
        const nx = x + (lean * y) / h;
        d += `M${(nx - 3).toFixed(1)} ${-y}L${(nx + 3).toFixed(1)} ${-y}`;
      }
      const top = x + lean;
      d += `M${top} ${-h + 18}l14 -8M${top} ${-h + 18}l12 2M${top} ${-h + 40}l-14 -6M${top} ${-h + 40}l-12 4`;
    });
    return d;
  },
  // A garden wall with a round moon gate (月洞門), tiles along its top and a name plaque (text)
  // over the gate. `w` sets the wall's length; figures walk through the round opening.
  moongate: (o) => {
    const w = o.w ?? 280;
    let d = `M${-w / 2} 0L${-w / 2} -150L${w / 2} -150L${w / 2} 0M${-w / 2 - 8} -158L${w / 2 + 8} -158`;
    for (let x = -w / 2 + 6; x < w / 2; x += 14) d += `M${x} -150L${x - 3} -158`;
    return d + circle(0, -56, 54) + 'M-24 0L24 0M-36 -116L36 -116L36 -142L-36 -142Z';
  },
  // A garden pavilion (亭): a step, four posts with low rails, and a roof whose eaves turn up.
  pavilion: () =>
    'M-64 0L64 0M-60 0L-60 -8L60 -8L60 0' +
    'M-48 -8L-48 -112M48 -8L48 -112M-20 -8L-20 -112M20 -8L20 -112' +
    'M-48 -34L-20 -34M20 -34L48 -34M-48 -26L-20 -26M20 -26L48 -26' +
    'M-56 -112L56 -112M-50 -124L50 -124' +
    'M-82 -104Q-62 -110 -50 -124L0 -160L50 -124Q62 -110 82 -104M0 -160L0 -170' +
    circle(0, -174, 4),
  // A writing desk: paper, an inkstone and a pot of brushes on top.
  desk: () =>
    'M-44 -36L44 -36M-38 -36L-38 0M38 -36L38 0M-38 -28L38 -28' +
    'M-30 -36L-28 -40L-2 -40L-4 -36M6 -36L6 -40L20 -40L20 -36' +
    'M26 -36L27 -48L35 -48L36 -36M29 -48L27 -62M32 -48L32 -64M34 -48L37 -60',
  // A peony bush in flower: leaves at the base, stems, and three blooms of rings and petals.
  peony: () => {
    const bloom = (x: number, y: number) =>
      circle(x, y, 3) + `M${x - 8} ${y}Q${x - 8} ${y - 9} ${x} ${y - 9}Q${x + 8} ${y - 9} ${x + 8} ${y}Q${x + 8} ${y + 7} ${x} ${y + 7}Q${x - 8} ${y + 7} ${x - 8} ${y}`;
    return (
      'M-30 0C-38 -8 -30 -20 -18 -16C-14 -26 0 -26 2 -16C14 -24 30 -14 28 0Z' +
      'M-14 -18L-20 -40M0 -20L2 -52M12 -18L20 -36' +
      bloom(-20, -46) + bloom(2, -60) + bloom(21, -42)
    );
  },
  // A paper lantern hung from above: draw it with `z` for its height and `h` for the cord above it.
  lantern: (o) =>
    `M0 ${-46 - (o.h ?? 18)}L0 -46M-5 -46L5 -46M-5 -22L5 -22` +
    'M-5 -46C-14 -44 -14 -24 -5 -22M5 -46C14 -44 14 -24 5 -22M0 -46L0 -22' +
    'M0 -22L0 -10M-3 -13L0 -8L3 -13',
  // A jade pendant on its cord, the size it is in the hand: throw it, or set it on the floor.
  jade: () => 'M-3 -6a3 4.5 0 1 0 6 0a3 4.5 0 1 0 -6 0M0 -10.5C-6 -18 6 -18 0 -10.5M3 -3L9 0M8 -2L10 2',
  // Petals drifting down from a tree in blossom; set flowing, they fall and come round again from
  // the top, turning as they go. `w` sets how wide they spread.
  petals: (o) => {
    const ph = o.phase ?? 0;
    const w = o.w ?? 160;
    return [[-0.4, -150], [0.05, -125], [0.35, -165], [-0.15, -85], [0.25, -60], [-0.35, -40], [0.1, -20]]
      .map(([fx, y0], i) => {
        const y = ((((y0 + 170 + ph * 175) % 175) + 175) % 175) - 170;
        const x = fx * w + (Math.sin(ph * Math.PI * 2 + i * 1.7) - Math.sin(i * 1.7)) * 9;
        const a = ph * Math.PI * 4 + i;
        const c = Math.cos(a) * 3.5;
        const s = Math.sin(a) * 3.5;
        const f = (v: number) => v.toFixed(1);
        return `M${f(x - c)} ${f(y - s)}Q${f(x - s * 0.8)} ${f(y + c * 0.8)} ${f(x + c)} ${f(y + s)}Q${f(x + s * 0.8)} ${f(y - c * 0.8)} ${f(x - c)} ${f(y - s)}Z`;
      })
      .join('');
  },
  // A pair of butterflies; set flowing, their wings beat. Draw with `z` for their height.
  butterfly: (o) => {
    const ph = o.phase ?? 0;
    const f = (v: number) => v.toFixed(1);
    return [[0, 0], [22, -12]]
      .map(([x, y], i) => {
        const k = 0.25 + 0.75 * Math.abs(Math.cos((ph * 6 + i * 0.37) * Math.PI));
        const wing = (d: number) =>
          `M${x} ${y}Q${f(x + d * 11 * k)} ${y - 13} ${f(x + d * 10 * k)} ${y - 2}Q${f(x + d * 8 * k)} ${y + 7} ${x} ${y + 2}`;
        return wing(1) + wing(-1) + `M${x} ${y - 3}L${x} ${y + 5}M${x} ${y - 3}L${x - 3} ${y - 8}M${x} ${y - 3}L${x + 3} ${y - 8}`;
      })
      .join('');
  },
  // A flower grave (花冢): a low mound of earth with a small stone at its head and petals on it.
  grave: () =>
    'M-44 0Q-30 -24 0 -26Q30 -24 44 0M-28 -14L-28 -44Q-22 -49 -16 -44L-16 -17' +
    'M2 -24Q5 -28 8 -24Q5 -21 2 -24ZM16 -18Q19 -22 22 -18Q19 -15 16 -18ZM-6 -14Q-3 -18 0 -14Q-3 -11 -6 -14Z',
  // Ribbons tied along a branch for the flower gods' farewell (芒種節); set flowing, they sway.
  // The branch is at the prop's base: draw it with `z` at branch height, and the ribbons hang below.
  ribbons: (o) => {
    const w = o.w ?? 90;
    const ph = o.phase ?? 0;
    const f = (v: number) => v.toFixed(1);
    let d = `M${-w / 2 - 6} 4Q0 -6 ${w / 2 + 6} 2`;
    for (let i = 0; i < 5; i += 1) {
      const x = -w / 2 + (w / 4) * i;
      const y = -2 + Math.abs(i - 2) * 1.5;
      const sway = Math.sin((ph + i * 0.21) * Math.PI * 2) * 7;
      const len = 34 + (i % 2) * 12;
      d += `M${f(x - 3)} ${f(y - 3)}L${f(x + 3)} ${f(y + 3)}M${f(x + 3)} ${f(y - 3)}L${f(x - 3)} ${f(y + 3)}`;
      d += `M${f(x)} ${f(y)}C${f(x + sway)} ${f(y + len * 0.4)} ${f(x - sway)} ${f(y + len * 0.7)} ${f(x + sway * 0.8)} ${f(y + len)}`;
    }
    return d;
  },
  // White crab-apple (白海棠) in a pot: a rimmed pot, stems and five-petalled blossoms.
  begonia: () => {
    const blossom = (x: number, y: number) => {
      let d = circle(x, y, 1.5);
      for (let i = 0; i < 5; i += 1) {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        d += circle(+(x + Math.cos(a) * 4.5).toFixed(1), +(y + Math.sin(a) * 4.5).toFixed(1), 3);
      }
      return d;
    };
    return (
      'M-16 -22L16 -22M-14 -22L-11 0L11 0L14 -22M-13 -16L13 -16' +
      'M-4 -22L-14 -44M0 -22L2 -58M4 -22L16 -40M-8 -32L-20 -34M2 -42L10 -50' +
      blossom(-15, -49) + blossom(2, -63) + blossom(17, -45) + blossom(-21, -35) + blossom(11, -53)
    );
  },
  // A stick of incense in a three-legged burner, with a wisp at its tip. `h` is how much of the
  // stick is left (default 40): draw it again shorter to show time running out.
  incense: (o) => {
    const top = -14 - (o.h ?? 40);
    return (
      'M-14 -14L14 -14M-12 -14C-12 -2 12 -2 12 -14M-7 -4L-10 0M7 -4L10 0M0 -3L0 0' +
      `M0 -14L0 ${top}` +
      `M0 ${top - 3}C-5 ${top - 9} 5 ${top - 15} 0 ${top - 21}C-4 ${top - 26} 3 ${top - 30} 0 ${top - 34}`
    );
  },
  // A sheet with a poem on it, written in columns.
  poem: () => 'M-10 -28L10 -28L10 0L-10 0ZM6 -24L6 -6M2 -24L2 -10M-2 -24L-2 -4M-6 -24L-6 -14',
  // A country basket with a handle, two gourds and a melon in it (瓜菜), for 劉姥姥 to bring.
  basket: () =>
    'M-16 -14L-12 0L12 0L16 -14ZM-16 -14L16 -14M-14 -7L14 -7M-16 -14C-14 -36 14 -36 16 -14' +
    'M-10 -14C-14 -20 -8 -26 -4 -22C-2 -26 4 -24 2 -18' + circle(7, -18, 5) + 'M7 -23L8 -26',
  // A dining table with dishes on it: bowls, a plate and a little dish of eggs.
  table: (o) => {
    const w = o.w ?? 120;
    return (
      `M${-w / 2} -34L${w / 2} -34M${-w / 2 + 6} -34L${-w / 2 + 6} 0M${w / 2 - 6} -34L${w / 2 - 6} 0M${-w / 2 + 6} -24L${w / 2 - 6} -24` +
      'M-40 -34C-40 -42 -24 -42 -24 -34M-36 -42L-28 -42' +
      'M-12 -34L-14 -37L14 -37L12 -34' +
      'M24 -34C24 -42 40 -42 40 -34M28 -42L36 -42' +
      'M-6 -37C-6 -41 -2 -41 -2 -37M1 -37C1 -41 5 -41 5 -37'
    );
  },
  // A pigeon egg (鴿子蛋), small enough to chase round a plate; `throw` it.
  egg: () => 'M-2.4 -3C-2.4 -7.4 2.4 -7.4 2.4 -3C2.4 0.4 -2.4 0.4 -2.4 -3Z',
  // A tall mirror in a carved frame on a stand, as in 寶玉's room, that 劉姥姥 takes for a doorway.
  mirror: () =>
    'M-30 0L-24 -8L24 -8L30 0M-26 -8L-26 -124L26 -124L26 -8M-20 -14L-20 -118L20 -118L20 -14Z' +
    'M-26 -124Q0 -138 26 -124M-14 -100L-6 -108M-14 -88L4 -106',
  // A canopy bed: a low base, posts, a canopy and curtains tied back at either side.
  bed: (o) => {
    const w = o.w ?? 150;
    const l = -w / 2;
    const r = w / 2;
    return (
      `M${l} -10L${r} -10M${l} -2L${r} -2M${l} 0L${l} -140M${r} 0L${r} -140M${l - 6} -140L${r + 6} -140M${l} -130L${r} -130` +
      `M${l} -130Q${l + 18} -90 ${l + 6} -40M${l + 4} -80L${l + 14} -80M${r} -130Q${r - 18} -90 ${r - 6} -40M${r - 4} -80L${r - 14} -80` +
      `M${l + 10} -10L${l + 10} -18L${l + 34} -18L${l + 34} -10`
    );
  },
  // A red plum (紅梅) in the snow: a gnarled trunk and crooked branches, blossoms along them as
  // rings, and caps of snow lying on the branches.
  plum: () =>
    'M-6 0C-2 -20 -12 -34 -4 -52C2 -64 -8 -76 -2 -90M6 0C10 -18 2 -30 8 -46' +
    'M-4 -52C-18 -58 -26 -70 -44 -74M8 -46C20 -52 26 -66 44 -70M-2 -90C10 -98 14 -112 26 -118M-2 -90C-12 -100 -14 -110 -26 -120M-30 -64L-34 -54M26 -60L32 -50' +
    'M-44 -76Q-38 -80 -30 -76M44 -72Q38 -76 30 -72M26 -120Q20 -124 14 -118M-26 -122Q-20 -126 -14 -120M-4 -55Q2 -58 8 -54' +
    [[-40, -80], [-24, -72], [-34, -52], [40, -76], [22, -64], [32, -48], [24, -124], [12, -110], [-26, -126], [-12, -104], [4, -96], [-8, -70], [14, -86]]
      .map(([x, y]) => circle(x, y, 3.4))
      .join(''),
  // A brazier on legs with an iron grate over it and pieces of venison grilling (燒鹿肉).
  grill: () =>
    'M-22 -24C-20 -8 20 -8 22 -24ZM-14 -12L-18 0M14 -12L18 0M0 -10L0 0' +
    'M-24 -24L24 -24M-24 -28L24 -28M-16 -28L-16 -24M-6 -28L-6 -24M4 -28L4 -24M14 -28L14 -24' +
    'M-16 -28C-16 -35 -6 -35 -6 -28M2 -28C2 -33 12 -34 13 -28',
  // The peacock-feather cloak (雀金裘) hung on a clothes stand: a cross-bar on a post, the cloak
  // falling from it with its collar, and peacock eyes woven all over it.
  peacock: () =>
    'M-22 0L22 0M0 0L0 -30M0 -124L0 -132M-46 -124L46 -124' +
    'M-14 -124L-40 -30Q0 -24 40 -30L14 -124M-14 -124Q0 -112 14 -124M0 -114L0 -30' +
    [[-24, -44], [-8, -48], [12, -46], [26, -40], [-18, -68], [16, -68], [-8, -90], [8, -88], [0, -66]]
      .map(([x, y]) => circle(x, y, 3) + `M${x} ${y + 3}L${x} ${y + 8}`)
      .join(''),
  // A burnt hole the size of a fingertip, ragged at the edge, with a wisp of smoke: draw it over
  // the cloak with `z`.
  burn: () => 'M-5 -6L-2 -10L2 -8L6 -10L7 -5L4 -2L6 2L1 1L-3 3L-6 -1ZM2 -12C-2 -16 4 -18 0 -22',
  // Fine stitches woven across a hole, warp then weft (界線), as 晴雯 mends it.
  darn: () =>
    'M-5 -11L-5 1M0 -12L0 2M5 -11L5 1' +
    'M-7 -8L7 -8M-7 -3L7 -3',
  // A western striking clock (自鳴鐘) in a tall case, its hands at four o'clock, the pendulum
  // swinging behind a little window.
  clock: () =>
    'M-14 0L-14 -88L14 -88L14 0ZM-18 0L18 0M-17 -88L0 -100L17 -88' +
    circle(0, -72, 10) + 'M0 -72L0 -80M0 -72L5 -69' +
    'M-8 -54L8 -54L8 -14L-8 -14ZM0 -54L0 -28' + circle(0, -25, 3),
  // A little bottle of western snuff (鼻煙) with a stopper, the size it is in the hand.
  snuff: () => 'M-3 0L-4.5 -5L-2 -8L-2 -10L2 -10L2 -8L4.5 -5L3 0ZM-2.6 -11.6L2.6 -11.6',
  // A long stone bench (青板石凳) on two stone feet, low enough to lie on. `w` sets its length.
  bench: (o) => {
    const w = o.w ?? 120;
    const l = -w / 2;
    const r = w / 2;
    return (
      `M${l} -15L${r} -15L${r} -9L${l} -9Z` +
      `M${l + 10} -9L${l + 8} 0L${l + 26} 0L${l + 24} -9M${r - 10} -9L${r - 8} 0L${r - 26} 0L${r - 24} -9`
    );
  },
  // A round silk fan dropped on the ground, half under fallen petals.
  fan: () => 'M-12 -1C-14 -10 -4 -14 2 -9C7 -5 4 0 -2 0ZM2 -3L14 0M-10 -4Q-5 -8 0 -6',
  // Bees buzzing round flowers; set flowing, they dart about and their wings flick. Draw with `z`.
  bees: (o) => {
    const ph = o.phase ?? 0;
    const f = (v: number) => v.toFixed(1);
    return [[0, 0], [18, -10], [-14, -16]]
      .map(([x0, y0], i) => {
        const x = x0 + Math.sin((ph * 4 + i * 0.3) * Math.PI * 2) * 6;
        const y = y0 + Math.cos((ph * 6 + i * 0.5) * Math.PI * 2) * 4;
        const k = Math.abs(Math.cos((ph * 16 + i * 0.4) * Math.PI));
        return (
          `M${f(x - 3)} ${f(y)}Q${f(x)} ${f(y - 2.6)} ${f(x + 3)} ${f(y)}Q${f(x)} ${f(y + 2.6)} ${f(x - 3)} ${f(y)}Z` +
          `M${f(x)} ${f(y - 2)}Q${f(x - 4)} ${f(y - 2 - 5 * k)} ${f(x - 1)} ${f(y - 2)}M${f(x)} ${f(y - 2)}Q${f(x + 4)} ${f(y - 2 - 5 * k)} ${f(x + 1)} ${f(y - 2)}`
        );
      })
      .join('');
  },
  // A folding screen (屏風): four panels with a branch of plum blossom painted across them.
  screen: (o) => {
    const w = o.w ?? 160;
    const h = o.h ?? 112;
    let d = `M${-w / 2} 0L${-w / 2} ${-h}L${w / 2} ${-h}L${w / 2} 0M${-w / 2} -10L${w / 2} -10`;
    for (let i = 1; i < 4; i += 1) d += `M${-w / 2 + (w / 4) * i} 0L${-w / 2 + (w / 4) * i} ${-h}`;
    d += `M${-w / 2 + 10} -24Q${-w / 6} ${-h * 0.45} ${w / 2 - 14} ${-h + 18}M${-w / 10} ${-h * 0.5}L${-w / 12} ${-h * 0.72}`;
    return d + [[-w / 4, -h * 0.4], [w / 10, -h * 0.62], [w / 3, -h * 0.8], [-w / 12, -h * 0.74]].map(([x, y]) => circle(Math.round(x), Math.round(y), 3)).join('');
  },
  // Flames along a burning deck or bank: tongues of fire that leap and sway as `phase` runs.
  fire: (o) => {
    const w = o.w ?? 60;
    const ph = o.phase ?? 0;
    const n = Math.max(1, Math.round(w / 22));
    let d = '';
    for (let i = 0; i < n; i += 1) {
      const x = n === 1 ? 0 : -w / 2 + 10 + ((w - 20) / (n - 1)) * i;
      const a = (ph + i * 0.37) * Math.PI * 2;
      const h = 34 + Math.sin(a) * 9 + (i % 2) * 8;
      const sway = Math.sin(a * 2 + i) * 5;
      const f = (v: number) => v.toFixed(1);
      d += `M${f(x - 9)} 0C${f(x - 14)} ${f(-h * 0.45)} ${f(x - 3)} ${f(-h * 0.6)} ${f(x + sway)} ${f(-h)}C${f(x + 5)} ${f(-h * 0.6)} ${f(x + 14)} ${f(-h * 0.45)} ${f(x + 9)} 0`;
      d += `M${f(x - 4)} 0C${f(x - 6)} ${f(-h * 0.25)} ${f(x)} ${f(-h * 0.35)} ${f(x + sway * 0.5)} ${f(-h * 0.55)}C${f(x + 2)} ${f(-h * 0.35)} ${f(x + 6)} ${f(-h * 0.25)} ${f(x + 4)} 0`;
    }
    return d;
  },
  // Smoke rising in curls that swell as they climb, as `phase` runs.
  smoke: (o) => {
    const ph = o.phase ?? 0;
    let d = '';
    for (let i = 0; i < 4; i += 1) {
      const t = (ph + i / 4) % 1;
      const y = -30 - t * 110;
      const x = Math.sin((t + i * 0.3) * Math.PI * 2) * 10 + t * 18;
      const r = 5 + t * 12;
      d += `M${(x - r).toFixed(1)} ${y.toFixed(1)}C${(x - r).toFixed(1)} ${(y - r).toFixed(1)} ${(x + r).toFixed(1)} ${(y - r).toFixed(1)} ${(x + r).toFixed(1)} ${y.toFixed(1)}C${(x + r).toFixed(1)} ${(y + r * 0.6).toFixed(1)} ${x.toFixed(1)} ${(y + r * 0.6).toFixed(1)} ${x.toFixed(1)} ${(y - r * 0.2).toFixed(1)}`;
    }
    return d;
  },
  // Gusts of wind: streaks that each end in a curl, sweeping along as `phase` runs. They blow to
  // the right; a negative `w` turns them to blow to the left.
  wind: (o) => {
    const w = o.w ?? 180;
    const dir = w < 0 ? -1 : 1;
    const len = Math.abs(w);
    const ph = o.phase ?? 0;
    let d = '';
    [0, 22, 44].forEach((y, i) => {
      const run = ((ph + i * 0.31) % 1) * len * 0.35;
      const a = -len / 2 + i * 14 + run;
      const b = a + len * 0.6;
      const X = (v: number) => (v * dir).toFixed(1);
      d += `M${X(a)} ${-y}C${X(a + (b - a) / 3)} ${-y - 6} ${X(a + (2 * (b - a)) / 3)} ${-y + 6} ${X(b)} ${-y}`;
      d += `C${X(b + 10)} ${-y} ${X(b + 12)} ${-y - 10} ${X(b + 4)} ${-y - 10}C${X(b - 2)} ${-y - 10} ${X(b)} ${-y - 4} ${X(b + 4)} ${-y - 5}`;
    });
    return d;
  },
  // Iron chain hung between boats: oval links, one flat and one edge-on in turn, along `w`.
  chain: (o) => {
    const w = o.w ?? 120;
    const n = Math.max(2, Math.round(w / 12));
    const step = w / n;
    let d = '';
    for (let i = 0; i < n; i += 1) {
      const x = -w / 2 + step * i + step / 2;
      const sag = Math.sin((i / (n - 1)) * Math.PI) * 6;
      d +=
        i % 2
          ? `M${(x - step * 0.6).toFixed(1)} ${(sag - 1).toFixed(1)}L${(x + step * 0.6).toFixed(1)} ${(sag - 1).toFixed(1)}`
          : `M${(x - step * 0.7).toFixed(1)} ${sag.toFixed(1)}a${(step * 0.7).toFixed(1)} 3.5 0 1 0 ${(step * 1.4).toFixed(1)} 0a${(step * 0.7).toFixed(1)} 3.5 0 1 0 ${(-step * 1.4).toFixed(1)} 0`;
    }
    return d;
  },
  // A warship of the northern fleet: hull, and a mast toward the stern with a square sail, battened.
  ship: (o) => {
    const w = o.w ?? 200;
    const h = w / 2;
    const m = w / 4;
    return (
      `M${-h} -28L${h} -28L${h + 12} -42M${-h} -28L${-h + 20} 0L${h - 20} 0L${h} -28M${-h + 14} -16L${h - 14} -16` +
      `M${m} -28L${m} -150M${m - 30} -140L${m + 30} -140L${m + 26} -50L${m - 26} -50ZM${m - 29} -110L${m + 29} -110M${m - 28} -80L${m + 28} -80` +
      `M${m} -150L${m + 14} -144L${m} -138`
    );
  },
  // Zhuge Liang's four-wheeled carriage (四輪車): a low seat with a back on the left, an arm rail,
  // two spoked wheels and push handles behind. Someone sitting in it faces right; enter them at z 4.
  cart: () =>
    'M-34 -26L30 -26M-30 -26L-30 -70M-30 -46L24 -46L24 -26M-30 -70L-44 -76' +
    circle(-18, -13, 13) + circle(18, -13, 13) +
    'M-18 -26L-18 0M-31 -13L-5 -13M18 -26L18 0M5 -13L31 -13',
  // A folded letter tied with a band.
  letter: () => 'M-14 -2L14 -2L14 -20L-14 -20ZM-14 -20L0 -11L14 -20M-4 -2L-4 -20M4 -2L4 -20',
  // A lattice window on the wall of the room.
  window: () => 'M-34 -150L34 -150L34 -80L-34 -80ZM0 -150L0 -80M-34 -115L34 -115M-17 -150L-17 -80M17 -150L17 -80',
} satisfies Record<string, Draw>;

/** A zheng's shape, shared by its drawing, its strings and plucking. */
export function zhengGeometry(o: PropOptions = {}) {
  const w = o.w ?? 150;
  const n = Math.max(5, o.n ?? 13);
  const l = -w / 2;
  const r = w / 2;
  // At lap height, tipped toward the reader so the strings spread apart.
  const front = -12;
  const back = -44;
  const skew = 8;
  // String 0 is nearest the player and highest in pitch, as on the instrument.
  const strings = Array.from({ length: n }, (_, k) => {
    const t = (k + 0.5) / n;
    const y = front - 2 + t * (back - front + 4);
    const x1 = l + 8 + t * skew;
    const x2 = r - 16 + t * skew;
    // The 柱 run on a slant, from right of centre at the front to left of centre at the back,
    // with a little wander so they read as set by hand.
    const bx = x1 + (x2 - x1) * (0.64 - t * 0.3 + (k % 2 ? 0.035 : 0));
    return { x1, x2, y, bx };
  });
  return { w, n, l, r, front, back, skew, strings };
}

/** A second path drawn with the thin pen, for parts too fine for the regular one. */
export const THIN: Partial<Record<string, Draw>> = {
  // Strings, then a small Λ for each 柱 standing under its string.
  zheng: (o) => {
    const { strings } = zhengGeometry(o);
    const f = (v: number) => v.toFixed(1);
    return (
      strings.map((s) => `M${f(s.x1)} ${f(s.y)}L${f(s.x2)} ${f(s.y)}`).join('') +
      strings.map((s) => `M${f(s.bx - 1.6)} ${f(s.y + 1.1)}L${f(s.bx)} ${f(s.y - 0.9)}L${f(s.bx + 1.6)} ${f(s.y + 1.1)}`).join('')
    );
  },
};

/**
 * The outline a prop hides what is behind it with, filled with paper: an instrument in front of
 * its player covers the legs, as a table would. Still no fill you can see, only a gap in the lines.
 */
export const KNOCKOUT: Partial<Record<string, Draw>> = {
  zheng: (o) => {
    const { l, r, front, back, skew } = zhengGeometry(o);
    return `M${l} ${front + 5}L${l} ${front}L${l + skew} ${back}L${r + skew} ${back}L${r} ${front}L${r} ${front + 5}Z`;
  },
};

/** Props that move on their own when set flowing. */
export const FLOWING = new Set<string>(['river', 'rain', 'geese', 'mist', 'ripple', 'snow', 'fire', 'smoke', 'wind', 'petals', 'butterfly', 'ribbons']);

export type PropKind = keyof typeof PROPS;

/** Where a prop's `text` sits, in prop units above its base. */
export const LABEL_Y: Partial<Record<PropKind, number>> = { sign: -72, gate: -90, moongate: -129 };

export function propPath(kind: PropKind, o: PropOptions = {}): string {
  return (PROPS[kind] as Draw)(o);
}

export function knockoutPath(kind: PropKind, o: PropOptions = {}): string {
  return KNOCKOUT[kind]?.(o) ?? '';
}

export function thinPath(kind: PropKind, o: PropOptions = {}): string {
  return THIN[kind]?.(o) ?? '';
}
