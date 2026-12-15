// Pure-geometry checks on the built rig: proportions hold, feet touch the ground at rest, mirroring
// is exact, and every clip samples to finite numbers across its whole timeline.
import { aim, BEARDS, CHARMS, ROBES, horsePath, mountedPose, MOUNTS, BONES, CLIPS, costumePaths, GEAR, HATS, keyPose, REST, propPath, PROPS, sample, solve, FLOWING, knockoutPath, liveText, splitPages, thinPath, viewAt, voiceQuality, zhengFreq, zhengGeometry } from '../dist/index.js';

const problems = [];
const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;

const rest = solve(REST, 1);
const headTop = rest.head.y - BONES.headR;
if (!(headTop < -98 && headTop > -102)) problems.push(`rest figure is ${-headTop.toFixed(2)} tall, expected about 100`);
for (const foot of [rest.footF, rest.footB]) if (Math.abs(foot.y) > 1) problems.push(`rest foot at y=${foot.y.toFixed(2)}`);

const mirror = solve(REST, -1);
for (const k of Object.keys(rest)) {
  if (k === 'gaze') continue;
  if (!near(rest[k].x, -mirror[k].x) || !near(rest[k].y, mirror[k].y)) problems.push(`facing -1 does not mirror ${k}`);
}

// Front view: same height, feet on the ground, and a pose with matching limbs is mirror-symmetric.
const front = solve(REST, 0);
if (Math.abs(front.head.y - BONES.headR + 100) > 1.5) problems.push(`front figure is ${(BONES.headR - front.head.y).toFixed(2)} tall`);
for (const foot of [front.footF, front.footB]) if (Math.abs(foot.y) > 1.5) problems.push(`front foot at y=${foot.y.toFixed(2)}`);
const even = solve({ ...REST, armB: REST.armF, legB: REST.legF }, 0);
for (const [a, b] of [['handF', 'handB'], ['elbowF', 'elbowB'], ['kneeF', 'kneeB'], ['footF', 'footB']]) {
  if (!near(even[a].x, -even[b].x) || !near(even[a].y, even[b].y)) problems.push(`front view: ${a} and ${b} are not mirror images`);
}
if (!(front.handF.x > 0 && front.handB.x < 0)) problems.push('front view: front limbs should sit on the right');

// The horse gallops to finite numbers in both directions, stands on the ground at rest, and a rider
// sits with the hips on its back.
for (const dir of [1, -1]) {
  for (let ph = 0; ph < 1; ph += 0.05) {
    const d = horsePath(dir, ph, true);
    if (/NaN|Infinity/.test(d)) problems.push(`horse dir ${dir} phase ${ph.toFixed(2)} not finite`);
  }
}
const standing = horsePath(1).match(/-?\d+(\.\d+)?/g).map(Number);
const lowest = Math.max(...standing.filter((_, i) => i % 2 === 1));
if (Math.abs(lowest) > 1.5) problems.push(`standing horse's hooves at y=${lowest}`);
const rider = solve(mountedPose(REST, { mount: 'horse' }), 1);
if (Math.abs(rider.hip.y + 50) > 2) problems.push(`rider's hips at y=${rider.hip.y.toFixed(1)}, expected on the horse's back (about -50)`);

// Every hat, beard and held thing gives finite path data in every clip and view.
let costumes = 0;
for (const [name, clip] of Object.entries(CLIPS)) {
  for (const facing of [1, -1, 0]) {
    const j = solve(keyPose(clip), facing);
    for (let i = 0; i < Math.max(HATS.length, BEARDS.length, GEAR.length); i += 1) {
      const c = { mount: MOUNTS[i % MOUNTS.length], hat: HATS[i % HATS.length], beard: BEARDS[i % BEARDS.length], gear: GEAR[i % GEAR.length], gearB: GEAR[(i + 3) % GEAR.length], robe: ROBES[i % ROBES.length], charm: CHARMS[i % CHARMS.length] };
      const out = costumePaths(j, c, facing);
      for (const d of Object.values(out)) {
        if (/NaN|Infinity|undefined/.test(d)) problems.push(`${name} facing ${facing}: costume ${JSON.stringify(c)} gave ${d.slice(0, 40)}`);
      }
      costumes += 1;
    }
  }
}

for (const [name, clip] of Object.entries(CLIPS)) {
  if (clip.keys[0].t !== 0 || clip.keys.at(-1).t !== 1) problems.push(`${name}: keys must run from t=0 to t=1`);
  for (let t = 0; t <= 1; t += 0.05) {
    for (const facing of [1, 0]) {
      const j = solve(sample(clip, t), facing);
      for (const [k, p] of Object.entries(j)) {
        if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) problems.push(`${name}@${t.toFixed(2)} facing ${facing}: ${k} not finite`);
      }
    }
  }
}

// aim() is solve() run backwards: a reachable target ends up under the dragged joint, either way round.
const targets = {
  handF: { x: 20, y: -60 }, handB: { x: -18, y: -50 }, footF: { x: 15, y: -8 }, footB: { x: -18, y: -6 },
  elbowF: { x: 12, y: -60 }, kneeB: { x: -10, y: -25 }, hip: { x: 5, y: -38 },
};
for (const facing of [1, -1]) {
  for (const [h, t] of Object.entries(targets)) {
    const tgt = { x: t.x * facing, y: t.y };
    const j = solve(aim(REST, h, tgt, facing), facing);
    const got = j[h];
    if (h.startsWith('elbow') || h.startsWith('knee')) {
      const from = h.startsWith('elbow') ? j.shoulder : j.hip;
      const a = Math.atan2(got.y - from.y, got.x - from.x);
      const b = Math.atan2(tgt.y - from.y, tgt.x - from.x);
      if (Math.abs(a - b) > 0.02) problems.push(`aim ${h} facing ${facing}: points the wrong way`);
    } else if (Math.hypot(got.x - tgt.x, got.y - tgt.y) > 0.2) {
      problems.push(`aim ${h} facing ${facing}: off by ${Math.hypot(got.x - tgt.x, got.y - tgt.y).toFixed(2)}`);
    }
  }
}

for (const kind of Object.keys(PROPS)) {
  const d = propPath(kind, { w: 100, h: 40 });
  if (!/^M/.test(d) || /NaN|undefined/.test(d)) problems.push(`prop ${kind}: bad path`);
}

// Pasted text shares out over pages: whole stanzas when there are enough, else lines evenly, and
// live text reads its words when shown, not when made.
{
  const stanzas = Array.from({ length: 10 }, (_, s) => `a${s}\nb${s}\n`).join('\n');
  const ten = splitPages(stanzas, 10);
  if (!ten || ten.length !== 10 || ten.some((p, i) => p.join() !== `a${i},b${i}`)) problems.push(`splitPages: ten stanzas did not land one to a page: ${JSON.stringify(ten)}`);
  const even = splitPages('1\n2\n3\n4\n5\n6\n7', 3);
  if (!even || even.flat().length !== 7 || even.some((p) => p.length < 2)) problems.push(`splitPages: seven lines over three pages gave ${JSON.stringify(even)}`);
  if (splitPages(' \n\n ', 4) !== null) problems.push('splitPages: blank text should give null');
  let word = 'before';
  const live = liveText(() => word);
  word = 'after';
  if (live.en !== 'after' || live['zh-Hant'] !== 'after') problems.push('liveText: did not read its words when shown');
}

// Flowing props stay finite all the way round their loop, and a zheng's strings sit inside its
// board, its 柱 between their ends, and its tuning rises from the back string to the front one.
for (const kind of FLOWING) {
  for (let ph = 0; ph <= 1; ph += 0.05) {
    if (/NaN|Infinity|undefined/.test(propPath(kind, { phase: ph }))) problems.push(`${kind} at phase ${ph.toFixed(2)} not finite`);
  }
}
for (const n of [7, 13, 21]) {
  const g = zhengGeometry({ n });
  if (g.strings.length !== n) problems.push(`zheng n=${n} has ${g.strings.length} strings`);
  for (const s of g.strings) {
    if (!(s.x1 < s.bx && s.bx < s.x2)) problems.push(`zheng n=${n}: a 柱 at ${s.bx.toFixed(1)} is outside its string`);
    if (!(s.y <= g.front && s.y >= g.back)) problems.push(`zheng n=${n}: a string at y=${s.y.toFixed(1)} is off the board`);
  }
  if (/NaN|Infinity|undefined/.test(thinPath('zheng', { n }) + knockoutPath('zheng', { n }))) problems.push(`zheng n=${n} strings not finite`);
  for (let k = 1; k < n; k += 1) if (!(zhengFreq(k - 1, n) > zhengFreq(k, n))) problems.push(`zheng n=${n}: string ${k - 1} is not higher than ${k}`);
}

// Natural voices are picked over the old built-in ones.
const ranked = [
  { name: 'Microsoft HiuMaan Online (Natural) - Chinese (Hong Kong)', localService: false },
  { name: 'Google 粵語（香港）', localService: false },
  { name: 'Microsoft Tracy - Chinese (Traditional, Hong Kong SAR)', localService: true },
].map(voiceQuality);
if (!(ranked[0] > ranked[1] && ranked[1] > ranked[2])) problems.push(`voiceQuality ranks ${ranked.join(' ')}`);

// A shot centres on its spot and never looks above or below the stage.
{
  const size = { width: 800, height: 350, groundY: 310 };
  const whole = viewAt(size, 1, 600);
  if (whole.x !== 0 || whole.y !== 0 || whole.zoom !== 1) problems.push(`zoom 1 should show the whole stage, not ${JSON.stringify(whole)}`);
  for (const z of [-200, 0, 70, 250, 900]) {
    const v = viewAt(size, 2.5, 300, z);
    if (!near(v.x + 160, 300)) problems.push(`a shot on x=300 is centred on ${v.x + 160}`);
    if (v.y < 0 || v.y + 140 > 350 + 1e-6) problems.push(`a shot at z=${z} looks outside the stage (top ${v.y})`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`stickmanui-rig: ${Object.keys(CLIPS).length} clips, ${costumes} costumes, ${Object.keys(PROPS).length} props ok`);
