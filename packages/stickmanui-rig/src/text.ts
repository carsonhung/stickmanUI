// Words that come from the reader rather than the story: a poem pasted in, shared out over a
// book's pages, and shown on them when each page plays.
import type { Text } from './story.js';

/**
 * Share `text` out over `pages` pages. Stanzas are separated by blank lines: with at least one
 * stanza a page, whole stanzas stay together, in order; otherwise the lines are shared out
 * evenly. Lines are trimmed and empty ones dropped. Returns `null` for text with no lines.
 */
export function splitPages(text: string, pages: number): string[][] | null {
  const stanzas = text
    .replace(/\r/g, '')
    .split(/\n\s*\n/)
    .map((s) => s.split('\n').map((l) => l.trim()).filter(Boolean))
    .filter((s) => s.length);
  const lines = stanzas.flat();
  const n = Math.max(1, Math.floor(pages));
  if (!lines.length) return null;
  const out = Array.from({ length: n }, () => [] as string[]);
  if (stanzas.length >= n) stanzas.forEach((s, i) => out[Math.floor((i * n) / stanzas.length)].push(...s));
  else lines.forEach((l, i) => out[Math.floor((i * n) / lines.length)].push(l));
  return out;
}

/**
 * Words worked out each time they are shown, in place of fixed `Text`: for a story written before
 * its words are known, such as a book whose poem the reader pastes in. `get` gets the language.
 */
export function liveText(get: (lang: string) => string, langs: readonly string[] = ['en', 'zh-Hant', 'zh-Hans']): Text {
  const t: Record<string, string> = {};
  for (const lang of langs) Object.defineProperty(t, lang, { get: () => get(lang), enumerable: true });
  return t;
}
