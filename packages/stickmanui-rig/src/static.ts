// No-ticker helpers: a figure as an SVG string (for markup, server rendering or icons) and the
// filters `.sk-boil` needs.
import { CLIPS, keyPose, type ClipName } from './clips.js';
import { costumePaths, mountedPose, mountPath, type Costume } from './costume.js';
import { bodyPath, BONES, facePath, fillPose, solve, type Face, type Facing, type PoseInput } from './skeleton.js';

/** A still figure as an `<svg>` string, sized to its 100-unit height plus a little margin. */
export function figureSVG(
  pose: ClipName | PoseInput = 'idle',
  o: { face?: Face; facing?: Facing; costume?: Costume; ground?: boolean; label?: string; className?: string } = {},
): string {
  const base = typeof pose === 'string' ? keyPose(CLIPS[pose]) : fillPose(pose);
  const p = o.costume ? mountedPose(base, o.costume) : base;
  const j = solve(p, o.facing ?? 1);
  const label = o.label ? `role="img" aria-label="${o.label.replace(/"/g, '&quot;')}"` : 'aria-hidden="true"';
  const face = facePath(j, o.face ?? 'calm', o.facing ?? 1);
  const c = o.costume ? costumePaths(j, o.costume, o.facing ?? 1) : { back: '', wear: '', front: '' };
  // Gear can reach past the figure, so a costumed figure gets a wider, taller frame.
  const mount = o.costume ? mountPath(o.costume, o.facing ?? 1) : '';
  const box = mount ? '-70 -150 140 156' : o.costume ? '-60 -150 120 156' : '-40 -106 80 110';
  return (
    `<svg class="sk-svg ${o.className ?? 'sk-figure'}" viewBox="${box}" ${label}>` +
    (mount ? `<path d="${mount}"/>` : '') +
    (c.back ? `<path d="${c.back}" stroke-width="2"/>` : '') +
    `<path d="${bodyPath(j)}"/><circle cx="${j.head.x.toFixed(1)}" cy="${j.head.y.toFixed(1)}" r="${BONES.headR}"/>` +
    (c.wear ? `<path d="${c.wear}" stroke-width="1.6"/>` : '') +
    (face ? `<path d="${face}" stroke-width="1.6"/>` : '') +
    (c.front ? `<path d="${c.front}" stroke-width="2"/>` : '') +
    (o.ground ? '<path d="M-36 0L36 0"/>' : '') +
    '</svg>'
  );
}

/** Adds the three displacement filters `.sk-boil` cycles through. Safe to call more than once. */
export function injectBoil(doc: Document = document, strength = 1.6) {
  if (doc.getElementById('sk-boil-0')) return;
  const filters = [0, 1, 2]
    .map(
      (i) =>
        `<filter id="sk-boil-${i}" x="-5%" y="-5%" width="110%" height="110%">` +
        `<feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="${i * 7 + 3}"/>` +
        `<feDisplacementMap in="SourceGraphic" scale="${strength}" xChannelSelector="R" yChannelSelector="G"/></filter>`,
    )
    .join('');
  const holder = doc.createElement('div');
  holder.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${filters}</defs></svg>`;
  doc.body.append(holder.firstElementChild as Element);
}
