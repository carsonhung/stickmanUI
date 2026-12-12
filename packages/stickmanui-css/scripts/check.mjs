// Keeps the kit's two hard rules: colours live only in tokens.css, and nothing transitions `all`.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('../src/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const files = ['base.css', ...readdirSync(join(src, 'components')).map((f) => `components/${f}`)];
const problems = [];

for (const file of files) {
  const text = readFileSync(join(src, file), 'utf8');
  text.split('\n').forEach((line, i) => {
    if (/#[0-9a-f]{3,8}\b/i.test(line) && !line.includes('url(#')) problems.push(`${file}:${i + 1} colour outside tokens.css`);
    if (/\brgba?\(|\bhsla?\(/.test(line)) problems.push(`${file}:${i + 1} colour function outside tokens.css`);
    if (/transition:\s*all|transition-all/.test(line)) problems.push(`${file}:${i + 1} transition: all`);
  });
  if (/@keyframes|animation:/.test(text) && /infinite/.test(text) && !/animation:\s*none/.test(text)) {
    problems.push(`${file}: infinite animation without a reduced-motion stop`);
  }
}

const index = readFileSync(join(src, 'index.css'), 'utf8');
for (const file of files.filter((f) => f.startsWith('components/'))) {
  if (!index.includes(`./${file}`)) problems.push(`index.css does not import ${file}`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`stickmanui-css: ${files.length} files ok`);
