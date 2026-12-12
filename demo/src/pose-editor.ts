// Pose editor: drag a joint or move a slider, collect poses as keyframes, play them back on twos,
// and copy the result as a clip to paste into CLIPS. Everything here goes through the rig's own
// solve() and aim(), so what you see is exactly what a Stage will draw.
import {
  aim,
  BONES,
  CLIPS,
  facePath,
  fillPose,
  REST,
  sample,
  solve,
  swapSides,
  type Clip,
  type ClipName,
  type Face,
  type Facing,
  type Handle,
  type Joints,
  type Limb,
  type Pose,
  type PoseInput,
} from 'stickmanui-rig';

type T = (key: string) => string;
type Key = { t: number; pose: Pose };

const SVGNS = 'http://www.w3.org/2000/svg';
const svgEl = <K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number> = {}) => {
  const n = document.createElementNS(SVGNS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  return n;
};

const HANDLES: Handle[] = ['hip', 'neck', 'head', 'elbowB', 'handB', 'kneeB', 'footB', 'elbowF', 'handF', 'kneeF', 'footF'];

type Field = { id: string; label: string; min: number; max: number; get: (p: Pose) => number; set: (p: Pose, v: number) => Pose };
const limb = (key: 'armF' | 'armB' | 'legF' | 'legB', i: 0 | 1, min: number, max: number): Field => ({
  id: `${key}${i}`,
  label: `pe_${key}${i}`,
  min,
  max,
  get: (p) => p[key][i],
  set: (p, v) => ({ ...p, [key]: (i === 0 ? [v, p[key][1]] : [p[key][0], v]) as Limb }),
});
const FIELDS: Field[] = [
  { id: 'x', label: 'pe_x', min: -40, max: 40, get: (p) => p.x, set: (p, v) => ({ ...p, x: v }) },
  { id: 'y', label: 'pe_y', min: -60, max: 45, get: (p) => p.y, set: (p, v) => ({ ...p, y: v }) },
  { id: 'spine', label: 'pe_spine', min: -100, max: 100, get: (p) => p.spine, set: (p, v) => ({ ...p, spine: v }) },
  { id: 'head', label: 'pe_head', min: -60, max: 60, get: (p) => p.head, set: (p, v) => ({ ...p, head: v }) },
  limb('armF', 0, -180, 200), limb('armF', 1, -150, 150),
  limb('armB', 0, -180, 200), limb('armB', 1, -150, 150),
  limb('legF', 0, -120, 130), limb('legF', 1, -20, 150),
  limb('legB', 0, -120, 130), limb('legB', 1, -20, 150),
];

const r1 = (n: number) => Math.round(n * 10) / 10;
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Only what differs from the rest pose, rounded: the shape clips in CLIPS are written in. */
function diff(p: Pose): PoseInput {
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(REST) as (keyof Pose)[]) {
    const v = p[k];
    const r = Array.isArray(v) ? v.map((n) => Math.round(n)) : r1(v as number);
    if (!same(r, REST[k])) out[k] = r;
  }
  return out as PoseInput;
}

const poseCode = (p: PoseInput) =>
  Object.keys(p).length === 0
    ? '{}'
    : `{ ${Object.entries(p)
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? `[${v.join(', ')}]` : v}`)
    .join(', ')} }`;

export function mountPoseEditor(host: HTMLElement, t: T) {
  host.innerHTML = `
    <div class="pe-canvas">
      <div class="pe-figure" data-pe-figure>
        <p class="pe-front-hint sk-hint" data-pe-front-hint data-i18n="pe_frontHint" hidden>${t('pe_frontHint')}</p>
      </div>
      <div class="pe-keys" data-pe-keys role="group" data-i18n-label="pe_keys" aria-label="${t('pe_keys')}"></div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" class="sk-btn sk-btn-sm" data-pe-add data-i18n="pe_add">${t('pe_add')}</button>
        <button type="button" class="sk-btn sk-btn-sm sk-btn-danger" data-pe-del data-i18n="pe_del">${t('pe_del')}</button>
        <label class="sk-field-row sk-hint"><span data-i18n="pe_time">${t('pe_time')}</span>
          <input type="number" class="sk-input pe-num" min="0" max="1" step="0.05" data-pe-t /></label>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <button type="button" class="sk-btn sk-btn-primary sk-btn-sm" data-pe-play data-i18n="pe_play">${t('pe_play')}</button>
        <label class="sk-field-row sk-hint"><span data-i18n="pe_duration">${t('pe_duration')}</span>
          <input type="number" class="sk-input pe-num" min="0.2" max="5" step="0.1" value="1" data-pe-duration /></label>
        <label class="sk-field-row"><input type="checkbox" class="sk-switch" data-pe-loop checked /><span data-i18n="pe_loop">${t('pe_loop')}</span></label>
      </div>
      <div class="sk-field">
        <div class="flex items-center justify-between gap-2">
          <label for="pe-code" data-i18n="pe_code">${t('pe_code')}</label>
          <button type="button" class="sk-btn sk-btn-sm" data-pe-copy data-i18n="pe_copy">${t('pe_copy')}</button>
        </div>
        <textarea id="pe-code" class="sk-textarea pe-code" rows="6" readonly data-pe-code></textarea>
      </div>
    </div>
    <div class="flex flex-col gap-4">
      <div class="flex flex-wrap items-end gap-3">
        <div class="sk-field grow">
          <label for="pe-from" data-i18n="pe_from">${t('pe_from')}</label>
          <select id="pe-from" class="sk-select" data-pe-from>
            <option value="" data-i18n="pe_blank">${t('pe_blank')}</option>
            ${(Object.keys(CLIPS) as ClipName[]).map((c) => `<option value="${c}" data-i18n="clip_${c}">${t(`clip_${c}`)}</option>`).join('')}
          </select>
        </div>
        <select class="sk-select pe-face" aria-label="Face" data-pe-face>
          ${(['calm', 'happy', 'sad', 'surprised', 'angry', 'sleepy', 'none'] as Face[]).map((f) => `<option value="${f}" data-i18n="face_${f}">${t(`face_${f}`)}</option>`).join('')}
        </select>
      </div>
      <div class="flex flex-wrap gap-2">
        <button type="button" class="sk-btn sk-btn-sm" data-pe-turn data-i18n="turn">${t('turn')}</button>
        <button type="button" class="sk-btn sk-btn-sm" data-pe-swap data-i18n="pe_swap">${t('pe_swap')}</button>
        <button type="button" class="sk-btn sk-btn-sm sk-btn-ghost" data-pe-reset data-i18n="pe_reset">${t('pe_reset')}</button>
      </div>
      <div class="pe-fields" data-pe-fields></div>
    </div>`;

  const q = <E extends Element = HTMLElement>(s: string) => host.querySelector<E>(s)!;
  const figHost = q('[data-pe-figure]');
  const keysHost = q('[data-pe-keys]');
  const tInput = q<HTMLInputElement>('[data-pe-t]');
  const durInput = q<HTMLInputElement>('[data-pe-duration]');
  const loopInput = q<HTMLInputElement>('[data-pe-loop]');
  const playBtn = q<HTMLButtonElement>('[data-pe-play]');
  const code = q<HTMLTextAreaElement>('[data-pe-code]');
  const faceSel = q<HTMLSelectElement>('[data-pe-face]');

  let keys: Key[] = [{ t: 0, pose: REST }];
  let sel = 0;
  let facing: Facing = 1;
  let lastSide: 1 | -1 = 1;
  let face: Face = 'calm';
  let playing = 0;

  // ---- drawing: back limbs soft, front limbs accent, onion skins of the neighbouring keys faint.
  const svg = svgEl('svg', { viewBox: '-110 -150 220 168', class: 'sk-svg pe-svg', role: 'img', 'aria-label': 'Pose' });
  const grid = svgEl('path', { class: 'pe-grid', d: [-100, -50, 0, 50, 100].map((x) => `M${x} -145V12`).join('') + [-100, -50].map((y) => `M-105 ${y}H105`).join('') });
  const ground = svgEl('path', { d: 'M-105 0H105' });
  const onion = svgEl('g', { class: 'pe-onion' });
  const fig = svgEl('g');
  const back = svgEl('path', { class: 'pe-back' });
  const front = svgEl('path', { class: 'pe-front' });
  const spine = svgEl('path');
  const head = svgEl('circle', { r: BONES.headR });
  const faceEl = svgEl('path', { 'stroke-width': 1 });
  fig.append(back, spine, head, faceEl, front);
  const handlesG = svgEl('g', { class: 'pe-handles' });
  const handleEls = new Map<Handle, SVGCircleElement>();
  for (const h of HANDLES) {
    const c = svgEl('circle', { r: 3.2, 'data-h': h, class: h.endsWith('F') ? 'is-front' : h.endsWith('B') ? 'is-back' : '' });
    handleEls.set(h, c);
    handlesG.append(c);
  }
  svg.append(grid, ground, onion, fig, handlesG);
  figHost.append(svg);

  const limbPath = (a: Joints, ...pts: (keyof Joints)[]) => 'M' + pts.map((k) => `${a[k].x.toFixed(1)} ${a[k].y.toFixed(1)}`).join('L');
  const figurePaths = (j: Joints) => ({
    back: limbPath(j, 'handB', 'elbowB', 'shoulder') + limbPath(j, 'footB', 'kneeB', 'hip'),
    front: limbPath(j, 'shoulder', 'elbowF', 'handF') + limbPath(j, 'hip', 'kneeF', 'footF'),
    spine: limbPath(j, 'hip', 'neck'),
  });

  function draw(p: Pose, withHandles = true) {
    const j = solve(p, facing);
    const d = figurePaths(j);
    back.setAttribute('d', d.back);
    front.setAttribute('d', d.front);
    spine.setAttribute('d', d.spine);
    head.setAttribute('cx', j.head.x.toFixed(1));
    head.setAttribute('cy', j.head.y.toFixed(1));
    faceEl.setAttribute('d', facePath(j, face, facing));
    handlesG.style.display = withHandles && facing !== 0 ? '' : 'none';
    for (const [h, c] of handleEls) {
      c.setAttribute('cx', j[h].x.toFixed(1));
      c.setAttribute('cy', j[h].y.toFixed(1));
    }
  }

  function drawOnion() {
    onion.replaceChildren();
    for (const i of [sel - 1, sel + 1]) {
      const k = keys[i];
      if (!k) continue;
      const j = solve(k.pose, facing);
      const d = figurePaths(j);
      onion.append(
        svgEl('path', { d: d.back + d.front + d.spine }),
        svgEl('circle', { cx: j.head.x.toFixed(1), cy: j.head.y.toFixed(1), r: BONES.headR }),
      );
    }
  }

  // ---- sliders
  const fieldsHost = q('[data-pe-fields]');
  fieldsHost.innerHTML = FIELDS.map(
    (f) => `<label class="pe-field"><span data-i18n="${f.label}">${t(f.label)}</span>
      <input type="range" class="sk-slider" min="${f.min}" max="${f.max}" step="1" data-f="${f.id}" />
      <output data-o="${f.id}"></output></label>`,
  ).join('');
  const inputs = new Map(FIELDS.map((f) => [f.id, fieldsHost.querySelector<HTMLInputElement>(`[data-f="${f.id}"]`)!]));
  const outputs = new Map(FIELDS.map((f) => [f.id, fieldsHost.querySelector<HTMLOutputElement>(`[data-o="${f.id}"]`)!]));
  fieldsHost.addEventListener('input', (e) => {
    const input = e.target as HTMLInputElement;
    const f = FIELDS.find((x) => x.id === input.dataset.f);
    if (!f) return;
    setPose(f.set(keys[sel].pose, Number(input.value)), false);
  });

  function syncFields(p: Pose) {
    for (const f of FIELDS) {
      const v = f.get(p);
      const input = inputs.get(f.id)!;
      input.value = String(Math.round(v));
      input.style.setProperty('--sk-fill', `${((v - f.min) / (f.max - f.min)) * 100}%`);
      outputs.get(f.id)!.textContent = String(Math.round(v));
    }
  }

  // ---- keys
  function renderKeys() {
    keysHost.innerHTML = keys
      .map((k, i) => `<button type="button" class="sk-chip" aria-pressed="${i === sel}" data-k="${i}">${i + 1}<span class="sk-hint">${k.t.toFixed(2)}</span></button>`)
      .join('');
    tInput.value = keys[sel].t.toFixed(2);
    // The first key sits at 0 and the last at 1; only keys in between can move in time.
    tInput.disabled = sel === 0 || sel === keys.length - 1;
    q<HTMLButtonElement>('[data-pe-del]').disabled = keys.length < 2;
  }

  keysHost.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-k]');
    if (!b) return;
    stop();
    sel = Number(b.dataset.k);
    refresh();
  });

  function respace() {
    keys.sort((a, b) => a.t - b.t);
    if (keys.length > 1) {
      keys[0].t = 0;
      keys[keys.length - 1].t = 1;
    }
  }

  q('[data-pe-add]').addEventListener('click', () => {
    stop();
    const cur = keys[sel];
    const next = keys[sel + 1];
    if (next) keys.splice(sel + 1, 0, { t: r1((cur.t + next.t) / 2 * 10) / 10, pose: cur.pose });
    else {
      // Adding after the last key: squeeze the timeline so the new key becomes the end.
      const n = keys.length;
      keys.forEach((k) => (k.t = Math.round((k.t * n) / (n + 1) * 100) / 100));
      keys.push({ t: 1, pose: cur.pose });
    }
    sel += 1;
    respace();
    refresh();
  });

  q('[data-pe-del]').addEventListener('click', () => {
    if (keys.length < 2) return;
    stop();
    keys.splice(sel, 1);
    sel = Math.min(sel, keys.length - 1);
    respace();
    refresh();
  });

  tInput.addEventListener('change', () => {
    const lo = keys[sel - 1]?.t ?? 0;
    const hi = keys[sel + 1]?.t ?? 1;
    keys[sel].t = Math.min(hi - 0.01, Math.max(lo + 0.01, Number(tInput.value) || 0));
    refresh();
  });

  // ---- clip in and out
  const clip = (): Clip => ({ duration: Number(durInput.value) || 1, loop: loopInput.checked, keys: keys.map((k) => ({ t: k.t, pose: k.pose })) });

  function exportCode() {
    const c = clip();
    const lines = keys.map((k) => `      { t: ${Math.round(k.t * 100) / 100}, pose: ${poseCode(diff(k.pose))} },`);
    code.value = `  myClip: {\n    duration: ${c.duration},\n    loop: ${c.loop},\n    keys: [\n${lines.join('\n')}\n    ],\n  },`;
  }

  q<HTMLSelectElement>('[data-pe-from]').addEventListener('change', (e) => {
    const name = (e.target as HTMLSelectElement).value as ClipName | '';
    stop();
    if (!name) keys = [{ t: 0, pose: REST }];
    else {
      const c: Clip = CLIPS[name];
      keys = c.keys.map((k) => ({ t: k.t, pose: fillPose(k.pose) }));
      durInput.value = String(c.duration);
      loopInput.checked = c.loop;
    }
    sel = 0;
    refresh();
  });

  // ---- pose edits
  function setPose(p: Pose, fields = true) {
    keys[sel] = { ...keys[sel], pose: p };
    draw(p);
    if (fields) syncFields(p);
    else for (const f of FIELDS) outputs.get(f.id)!.textContent = String(Math.round(f.get(p)));
    exportCode();
  }

  q('[data-pe-turn]').addEventListener('click', () => {
    // Right, out at the reader, left, out again: joints can only be dragged side-on.
    if (facing === 0) facing = lastSide === 1 ? -1 : 1;
    else {
      lastSide = facing;
      facing = 0;
    }
    // Facing the reader, joints have no side to be dragged along; the sliders still work.
    q('[data-pe-front-hint]').hidden = facing !== 0;
    refresh();
  });
  q('[data-pe-swap]').addEventListener('click', () => setPose(swapSides(keys[sel].pose)));
  q('[data-pe-reset]').addEventListener('click', () => setPose(REST));
  faceSel.addEventListener('change', () => {
    face = faceSel.value as Face;
    draw(keys[sel].pose, !playing);
  });
  durInput.addEventListener('change', exportCode);
  loopInput.addEventListener('change', exportCode);

  q('[data-pe-copy]').addEventListener('click', async (e) => {
    const b = e.currentTarget as HTMLElement;
    await navigator.clipboard?.writeText(code.value).catch(() => code.select());
    b.textContent = t('pe_copied');
    setTimeout(() => (b.textContent = t('pe_copy')), 1400);
  });

  // ---- dragging: pointer position in figure units, then aim() the joint there.
  let dragging: Handle | null = null;
  const toFigure = (e: PointerEvent) => {
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
    return { x: pt.x, y: pt.y };
  };
  svg.addEventListener('pointerdown', (e) => {
    const h = (e.target as Element).getAttribute('data-h') as Handle | null;
    if (!h || playing) return;
    dragging = h;
    svg.setPointerCapture(e.pointerId);
    svg.classList.add('is-dragging');
    e.preventDefault();
  });
  svg.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    if (facing !== 0) setPose(aim(keys[sel].pose, dragging, toFigure(e), facing));
  });
  const endDrag = () => {
    dragging = null;
    svg.classList.remove('is-dragging');
  };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  // ---- playback on twos, through the rig's own sampler.
  function stop() {
    if (!playing) return;
    cancelAnimationFrame(playing);
    playing = 0;
    playBtn.textContent = t('pe_play');
    playBtn.dataset.i18n = 'pe_play';
    draw(keys[sel].pose);
    drawOnion();
  }

  playBtn.addEventListener('click', () => {
    if (playing) return stop();
    if (keys.length < 2) return;
    const c = clip();
    const start = performance.now();
    onion.replaceChildren();
    playBtn.textContent = t('pe_stop');
    playBtn.dataset.i18n = 'pe_stop';
    const tick = (now: number) => {
      const secs = Math.floor(((now - start) / 1000) * 12) / 12;
      const phase = c.loop ? (secs / c.duration) % 1 : Math.min(1, secs / c.duration);
      draw(sample(c, phase), false);
      if (!c.loop && phase >= 1) {
        playing = requestAnimationFrame(() => stop());
        return;
      }
      playing = requestAnimationFrame(tick);
    };
    playing = requestAnimationFrame(tick);
  });

  function refresh() {
    renderKeys();
    draw(keys[sel].pose);
    drawOnion();
    syncFields(keys[sel].pose);
    exportCode();
  }

  refresh();
}
