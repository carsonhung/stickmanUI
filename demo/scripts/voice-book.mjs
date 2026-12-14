// Voice a book once with Gemini text-to-speech, so the reader can play recorded lines
// instead of the device's own voice.
//
//   node demo/scripts/voice-book.mjs <story file> <out name> [lang] [--env path/to/.env]
//   node demo/scripts/voice-book.mjs stories/hongloumeng/06-qingwen-mends-the-cloak.ts hongloumeng-6 zh-Hant
//
// Reads OPENROUTER_API_KEY from the environment or from the --env file, sends every caption and
// speech line of the story in one language to Google's Gemini TTS through OpenRouter, softens and
// evens each clip with ffmpeg, and writes demo/public/voice/<out name>/<lang>/<hash>.mp3 with a
// manifest.json that maps each line's text to its clip. Lines already voiced are skipped.

import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { build } from 'esbuild';

const run = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ENDPOINT = 'https://openrouter.ai/api/v1/audio/speech';
const MODEL = 'google/gemini-3.8-flash-tts';

// The narrator reads like a parent at bedtime; each speaker gets a voice and a way of speaking.
// Gemini reads the instruction as direction, not as words, when it is sent beside the text.
const STYLE = {
  'zh-Hant': {
    narrator: { voice: 'Aoede', how: '用溫柔、親切、慢慢嘅香港廣東話，好似爸爸媽媽喺床邊講故事咁讀出：' },
    female: { voice: 'Leda', how: '用年輕女仔嘅聲，自然地用香港廣東話講：' },
    male: { voice: 'Puck', how: '用年輕男仔嘅聲，自然地用香港廣東話講：' },
    old: { voice: 'Sulafat', how: '用慈祥老婆婆嘅聲，慢慢用香港廣東話講：' },
    oldman: { voice: 'Charon', how: '用老伯伯嘅聲，用香港廣東話講：' },
  },
};

// Who sounds like what: a kind from STYLE, or a voice and a way of speaking of the speaker's own,
// so the cousins can be told apart by ear. Unknown speakers fall back to the narrator's voice.
const part = (voice, how) => ({ 'zh-Hant': { voice, how: `用${how}，自然地用香港廣東話講：` } });
const SPEAKERS = {
  baoyu: 'male', qingwen: 'female', jiamu: 'old',
  daiyu: part('Achernar', '斯文、柔弱、有啲多愁善感嘅少女聲'),
  baochai: part('Kore', '溫柔穩重嘅少女聲'),
  xiangyun: part('Zephyr', '爽朗活潑、成日笑嘅少女聲'),
  tanchun: part('Despina', '爽快醒目嘅少女聲'),
  xifeng: part('Laomedeia', '精明爽快、笑笑口嘅少奶奶聲'),
  liwan: part('Callirrhoe', '溫和斯文嘅大嫂聲'),
  wangfuren: part('Vindemiatrix', '端莊溫和嘅太太聲'),
  liulaolao: part('Gacrux', '鄉下老婆婆嘅聲，爽朗又搞笑'),
  xiren: part('Autonoe', '溫柔體貼嘅丫鬟聲'),
  maid: part('Erinome', '細細個、好活潑嘅小丫鬟聲'),
  // 三國演義
  liu: part('Achird', '仁厚溫和嘅大哥聲'),
  guan: part('Orus', '沉穩威嚴、講嘢慢而有力嘅聲'),
  zhang: part('Fenrir', '粗豪大聲、火爆嘅大漢聲'),
  zhuge: part('Sadaltager', '從容淡定、胸有成竹嘅軍師聲'),
  zhao: part('Iapetus', '英勇爽朗嘅年輕將軍聲'),
  cao: part('Algenib', '霸氣多疑、沉厚嘅梟雄聲'),
  zhou: part('Algieba', '年輕、有啲傲氣嘅都督聲'),
  lusu: part('Umbriel', '老實厚道嘅聲'),
  huanggai: part('Charon', '忠心老將軍嘅沙啞聲'),
  pangtong: part('Zubenelgenubi', '鬼馬聰明嘅謀士聲'),
  simayi: part('Schedar', '老謀深算、小心多疑嘅老臣聲'),
  simazhao: part('Sadachbia', '心急嘅年輕人聲'),
  lu: part('Alnilam', '目中無人、勇猛嘅猛將聲'),
  mi: part('Kore', '溫柔但好堅決嘅夫人聲'),
  boy: part('Leda', '天真嘅細路仔聲'),
  off1: part('Rasalgethi', '緊張報告嘅軍官聲'),
  scout: part('Enceladus', '喘住氣趕嚟報信嘅探子聲'),
};

const args = process.argv.slice(2);
const envAt = args.indexOf('--env');
const envFile = envAt >= 0 ? args.splice(envAt, 2)[1] : undefined;
const [storyFile, outName, lang = 'zh-Hant'] = args;
if (!storyFile || !outName) {
  console.error('usage: node demo/scripts/voice-book.mjs <story file> <out name> [lang] [--env file]');
  process.exit(1);
}

async function apiKey() {
  if (process.env.OPENROUTER_API_KEY) return process.env.OPENROUTER_API_KEY;
  if (envFile) {
    const line = (await readFile(envFile, 'utf8')).split(/\r?\n/).find((l) => l.startsWith('OPENROUTER_API_KEY='));
    if (line) return line.slice('OPENROUTER_API_KEY='.length).trim().replace(/^["']|["']$/g, '');
  }
  throw new Error('No OPENROUTER_API_KEY in the environment or the --env file.');
}

/** Load a story module (TypeScript) by bundling it to a temporary ES module. */
async function loadStory(file) {
  const tmp = path.join(ROOT, 'node_modules/.cache/voice-book', `${outName}.mjs`);
  await build({ entryPoints: [path.resolve(ROOT, file)], bundle: true, format: 'esm', platform: 'node', outfile: tmp, logLevel: 'error' });
  const mod = await import(pathToFileURL(tmp).href + `?t=${Date.now()}`);
  const story = Object.values(mod).find((v) => v && typeof v === 'object' && Array.isArray(v.beats));
  if (!story) throw new Error(`No story with beats exported from ${file}`);
  return story;
}

const pick = (t) => (t === undefined ? '' : typeof t === 'string' ? t : (t[lang] ?? Object.values(t)[0] ?? ''));

/** Every line the reader would say, in order: each caption, then each speech bubble. */
function lines(story) {
  const out = [];
  const walk = (step) => {
    if (Array.isArray(step)) return step.forEach(walk);
    if (step && 'say' in step && step.text) out.push({ text: pick(step.text), who: step.say });
  };
  for (const beat of story.beats) {
    const caption = pick(beat.caption);
    if (caption) out.push({ text: caption });
    beat.steps.forEach(walk);
  }
  const seen = new Set();
  return out.filter((l) => l.text.trim() && !seen.has(l.text) && seen.add(l.text));
}

/** The clip's name: the same text always maps to the same file. */
export const clipName = (text) => createHash('sha1').update(text).digest('hex').slice(0, 12) + '.mp3';

async function voiceLine(key, { text, who }, file) {
  const styles = STYLE[lang];
  if (!styles) throw new Error(`No voices set up for ${lang}`);
  const own = who ? (SPEAKERS[who] ?? 'narrator') : 'narrator';
  const s = typeof own === 'string' ? styles[own] : own[lang];
  if (!s) throw new Error(`No ${lang} voice for ${who}`);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, voice: s.voice, input: text, instructions: s.how, response_format: 'pcm' }),
    signal: AbortSignal.timeout(90_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
  const raw = file.replace(/\.mp3$/, '.pcm');
  await writeFile(raw, Buffer.from(await res.arrayBuffer()));
  // Gemini returns 24 kHz 16-bit mono PCM: ease the sibilance and even the loudness.
  const filter = 'deesser=i=0.4,equalizer=f=4500:t=q:w=1.2:g=-2,loudnorm=I=-18:TP=-1.5:LRA=11';
  await run(process.env.FFMPEG_PATH || 'ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', raw,
    '-af', filter, '-ac', '1', '-ar', '44100', '-b:a', '64k', file,
  ]);
  await rm(raw);
  return s.voice;
}

async function main() {
  const key = await apiKey();
  const story = await loadStory(storyFile);
  const dir = path.join(ROOT, 'demo/public/voice', outName, lang);
  await mkdir(dir, { recursive: true });
  const manifestFile = path.join(dir, 'manifest.json');
  const manifest = existsSync(manifestFile) ? JSON.parse(await readFile(manifestFile, 'utf8')) : { lines: {} };
  manifest.model = MODEL;
  manifest.note = 'AI-generated narration: Google Gemini TTS via OpenRouter.';
  const all = lines(story);
  let made = 0;
  for (const [i, line] of all.entries()) {
    const name = clipName(line.text);
    const file = path.join(dir, name);
    if (existsSync(file) && manifest.lines[line.text]) continue;
    try {
      const voice = await voiceLine(key, line, file);
      manifest.lines[line.text] = name;
      made += 1;
      console.log(`${i + 1}/${all.length} ${voice.padEnd(8)} ${line.text.slice(0, 30)}`);
      await writeFile(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
    } catch (e) {
      console.error(`${i + 1}/${all.length} failed: ${e.message}`);
    }
  }
  console.log(`${made} new clips, ${Object.keys(manifest.lines).length} of ${all.length} lines voiced in ${path.relative(ROOT, dir)}`);
}

main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
