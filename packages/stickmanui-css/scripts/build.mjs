// Builds dist/ for projects that are not on Tailwind CSS v4: Tailwind v3 or v2, or no Tailwind.
//   dist/stickmanui.css       plain CSS: `@theme` becomes `:root`, `@layer` blocks are unwrapped
//   dist/tailwind-preset.cjs  a preset for v3 and v2, so bg-sk-paper, text-sk-ink, font-sk-hand work
// src/ stays the source for Tailwind v4. No dependencies: the source only uses these two at-rules.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const dist = join(root, 'dist');

/** Inlines `@import "./file.css";` lines, depth first. */
function inline(file) {
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  return text.replace(/^@import\s+["'](\.[^"']+)["'];[ \t]*\n?/gm, (_, path) => inline(join(dirname(file), path)));
}

/** Index of the `}` that closes the block opened by the `{` at `open`, skipping comments and strings. */
function blockEnd(css, open) {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    const c = css[i];
    if (c === '/' && css[i + 1] === '*') i = css.indexOf('*/', i + 2) + 1;
    else if (c === '"' || c === "'") {
      for (i++; css[i] !== c; i++) if (css[i] === '\\') i++;
    } else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return i;
  }
  throw new Error('unclosed block');
}

/** Removes one level of indent, as the block's wrapper is gone. */
const dedent = (body) => body.replace(/^ {2}/gm, '').replace(/^\n+|\s+$/g, '');

/** Rewrites every top-level `@name ... { body }` with `rewrite(body)`. */
function eachBlock(css, pattern, rewrite) {
  let out = '';
  let at = 0;
  for (let m; (m = pattern.exec(css)); ) {
    const open = m.index + m[0].length - 1;
    const end = blockEnd(css, open);
    out += css.slice(at, m.index) + rewrite(css.slice(open + 1, end));
    at = end + 1;
    pattern.lastIndex = at;
  }
  return out + css.slice(at);
}

let css = inline(join(src, 'index.css'));
const tokens = {};
css = eachBlock(css, /^@theme\s*\{/gm, (body) => {
  for (const [, name, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) tokens[name] = value.trim();
  return `:root {\n${body.replace(/^\n+|\s+$/g, '')}\n}`;
});
css = eachBlock(css, /^@layer\s+[\w-]+\s*\{/gm, dedent);

const left = css.match(/^@(theme|layer|import|utility|variant|custom-variant|source|plugin|apply)\b.*$/m);
if (left) throw new Error(`Tailwind-only syntax left in the build: ${left[0]}`);

const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const banner = `/* stickmanui-css ${version}: plain CSS, built from src/. Needs no Tailwind; on Tailwind v3 or v2,
   load it before the utilities and add tailwind-preset.cjs. Tailwind v4 projects import src/. */\n`;

// The preset points at the CSS variables, so the chalk theme recolours the utilities too.
const colors = {};
const fontFamily = {};
for (const name of Object.keys(tokens)) {
  const color = name.match(/^--color-sk-(.+)$/);
  const font = name.match(/^--font-(sk-.+)$/);
  if (color) colors[color[1]] = `var(${name})`;
  if (font) fontFamily[font[1]] = `var(${name})`;
}
const preset = `// stickmanui-css ${version}: a preset for Tailwind CSS v3 and v2. Built from src/tokens.css.
module.exports = ${JSON.stringify({ theme: { extend: { colors: { sk: colors }, fontFamily } } }, null, 2)};
`;

mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, 'stickmanui.css'), banner + css.trim() + '\n');
writeFileSync(join(dist, 'tailwind-preset.cjs'), preset);
console.log(`stickmanui-css: built dist/stickmanui.css (${Object.keys(tokens).length} tokens) and dist/tailwind-preset.cjs`);
