// What the rig can draw, arranged for a person to pick from: shared by the playground and the
// storyboard page.
import { BEARDS, CHARMS, GEAR, HATS, MOUNTS, PROPS, propPath, ROBES, type Face, type PropKind } from 'stickmanui-rig';

export const FACES: Face[] = ['calm', 'happy', 'sad', 'surprised', 'angry', 'sleepy', 'none'];

export const PARTS = { hat: HATS, beard: BEARDS, robe: ROBES, charm: CHARMS, gear: GEAR, gearB: GEAR, mount: MOUNTS } as const;
export type Part = keyof typeof PARTS;
/** The label key of each part; a piece's own label is `${partPrefix(part)}_${piece}`. */
export const partLabel: Record<Part, string> = { hat: 'hat', beard: 'beard', robe: 'robe', charm: 'charm', gear: 'gearF', gearB: 'gearB', mount: 'mount' };
export const partPrefix = (p: Part) => (p === 'gearB' ? 'gear' : p);

export const PROP_KINDS = Object.keys(PROPS) as PropKind[];
/** Props that hang in the air, and ones drawn smaller to leave room for people. */
export const SKY = new Set<string>(['cloud', 'sun', 'moon', 'star', 'bird', 'geese', 'butterfly', 'heart', 'question', 'exclaim', 'zzz', 'lantern']);
export const BIG = new Set<string>(['house', 'cottage', 'gate', 'moongate', 'pavilion', 'ship', 'mountain', 'tent', 'bridge', 'screen', 'bed', 'plum', 'peach', 'tree', 'bamboo', 'well', 'cart', 'table']);

/** The prop gallery's tiles, named by `t`. Call `fitPropTiles()` once they are on the page. */
export const propTiles = (t: (key: string) => string, pressed = true) =>
  PROP_KINDS.map(
    (k) =>
      `<button type="button" class="prop-tile" ${pressed ? 'aria-pressed="false" ' : ''}data-prop="${k}"><svg aria-hidden="true"><path d="${propPath(k, { text: '' })}"/></svg><span data-i18n="prop_${k}">${t(`prop_${k}`)}</span></button>`,
  ).join('');

/** Fit each drawing to its tile: it has to be on the page to be measured. */
export function fitPropTiles(host: ParentNode) {
  host.querySelectorAll<SVGSVGElement>('.prop-tile svg').forEach((svg) => {
    const b = (svg.firstElementChild as SVGPathElement).getBBox();
    const pad = Math.max(b.width, b.height) * 0.08 + 2;
    svg.setAttribute('viewBox', `${b.x - pad} ${b.y - pad} ${b.width + pad * 2} ${b.height + pad * 2}`);
  });
}
