#!/usr/bin/env node
// Checks for the /tipos-de-inferencia page:
//  1. key parity between src/i18n/es/tipos.ts and src/i18n/en/tipos.ts
//  2. word budgets (plan-tipos-de-inferencia.md §Presupuesto): max 100 words
//     per section on the main reading path, max 800 total, both languages
// check-fomo.mjs is hardwired to the `fomo` namespace; this is the same
// pattern adapted to `tipos`, not a reuse.
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// the i18n modules are plain `export default { ... }` object literals, so they
// import cleanly as ESM once copied to a .mjs file (no eval needed). Wrapped
// under a `tipos` key so key paths match the dot-keys used by useLanguage().
async function loadDict(lang, tmpDir) {
  const src = await readFile(path.join(root, `src/i18n/${lang}/tipos.ts`), 'utf8');
  const tmp = path.join(tmpDir, `${lang}.mjs`);
  await writeFile(tmp, src);
  const dict = (await import(`file://${tmp}`)).default;
  return { tipos: dict };
}

function flatten(dict, prefix = '', out = new Set()) {
  for (const [k, v] of Object.entries(dict)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') out.add(key);
    else flatten(v, key, out);
  }
  return out;
}

function get(dict, key) {
  return key.split('.').reduce((node, part) => (node == null ? node : node[part]), dict);
}

// a word is any token with a letter or digit; separators like · or % are not
function words(text) {
  return (text.match(/[^\s]+/g) ?? []).filter((w) => /[0-9A-Za-zÀ-ÿ]/.test(w)).length;
}

// sections of the main reading path (plan §Presupuesto): titles, subtitles,
// formulas and body intros per section; interaction internals (combo lines,
// clue lists, options, slider steps, game cards) and ui chrome do not count
const SECTIONS = {
  hero: ['tipos.hero.sticker', 'tipos.hero.title', 'tipos.hero.sub', 'tipos.hero.f1', 'tipos.hero.f2', 'tipos.hero.f3'],
  deductiva: ['tipos.deductiva.sticker', 'tipos.deductiva.title', 'tipos.deductiva.sub', 'tipos.deductiva.intro', 'tipos.deductiva.formula'],
  inductiva: ['tipos.inductiva.sticker', 'tipos.inductiva.title', 'tipos.inductiva.sub', 'tipos.inductiva.intro', 'tipos.inductiva.formula'],
  abductiva: ['tipos.abductiva.sticker', 'tipos.abductiva.title', 'tipos.abductiva.sub', 'tipos.abductiva.intro', 'tipos.abductiva.formula'],
  duelo: ['tipos.duelo.sticker', 'tipos.duelo.title', 'tipos.duelo.sub', 'tipos.duelo.intro'],
  energia: ['tipos.energia.sticker', 'tipos.energia.title', 'tipos.energia.sub', 'tipos.energia.intro'],
  juego: ['tipos.juego.sticker', 'tipos.juego.title', 'tipos.juego.sub'],
  bridge: ['tipos.bridge.title', 'tipos.bridge.sub', 'tipos.bridge.closing'],
};

const MAX_PER_SECTION = 100;
const MAX_TOTAL = 800;

let failed = false;
const fail = (msg) => {
  failed = true;
  console.error(`FAIL ${msg}`);
};

const tmpDir = await mkdtemp(path.join(tmpdir(), 'check-tipos-'));
try {
  const [es, en] = await Promise.all([loadDict('es', tmpDir), loadDict('en', tmpDir)]);
  await runChecks(es, en);
} finally {
  await rm(tmpDir, { recursive: true, force: true });
}

async function runChecks(es, en) {
  // 1. key parity
  const esKeys = flatten(es);
  const enKeys = flatten(en);
  for (const k of esKeys) if (!enKeys.has(k)) fail(`missing in en/tipos.ts: ${k}`);
  for (const k of enKeys) if (!esKeys.has(k)) fail(`missing in es/tipos.ts: ${k}`);

  // 2. word budgets
  const report = [];
  for (const [lang, dict] of [['es', es], ['en', en]]) {
    let total = 0;
    for (const [section, keys] of Object.entries(SECTIONS)) {
      let sectionWords = 0;
      for (const key of keys) {
        const v = get(dict, key);
        if (typeof v !== 'string') fail(`${lang}: main-path key not a string: ${key}`);
        else sectionWords += words(v);
      }
      report.push(`${lang} ${section}: ${sectionWords} words`);
      if (sectionWords > MAX_PER_SECTION) {
        fail(`${lang} ${section} exceeds ${MAX_PER_SECTION} words (${sectionWords})`);
      }
      total += sectionWords;
    }
    report.push(`${lang} main path total: ${total} words`);
    if (total > MAX_TOTAL) fail(`${lang} main path exceeds ${MAX_TOTAL} words (${total})`);
  }
  report.forEach((line) => console.log(line));
}

if (failed) process.exit(1);
console.log('check-tipos: OK');
