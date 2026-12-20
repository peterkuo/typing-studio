// Read-only evidence check. Network access is opt-in and never sends local rows.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { deepStrictEqual, ok } from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8').replaceAll('\r\n','\n');
const sha256 = text => createHash('sha256').update(text).digest('hex');
const files = ['js/corpus_en.js','js/corpus.js','js/gloss_matrix.js'];
const eng = 'https://raw.githubusercontent.com/EngTW/English-for-Programmers/d79834fa4a35141bb62b294ed12403637583269f/lists/Taiwan-high-school-6K-108-edition/Data/Taiwan-high-school-english-reference-vocabulary-list-108-edition.json';
const tsi = 'https://raw.githubusercontent.com/chewing/libchewing-data/341c60d575382dbadc5ce958d1a3dd0f32820f43/dict/chewing/tsi.csv';
const muse = 'https://dl.fbaipublicfiles.com/arrival/dictionaries/en-';
const bands = ['tw_junior','tw_gsat','tw_adv'];
const chinese = ['tbcl_3000','tbcl_basic','tbcl_adv','tw_idioms','tw_life'];

function decks(text, names) {
  const rows = {};
  for (const name of names) {
    const start = '  ' + name + ': `\n';
    const block = text.split(start)[1]?.split('\n`')[0];
    ok(block && !block.includes('`'), 'Missing or invalid deck ' + name);
    rows[name] = block.split('\n').map(line => line.split(','));
  }
  return rows;
}

// Run only the local English module, never a downloaded script.
const {raw, excerpt, levels} = runInNewContext(read(files[0]) + `
  const map = new Map();
  for (const row of CEEC_ENTRIES.trim().split('\\n')) {
    for (const word of ceecPracticeKeys(row)) if (!map.has(word)) map.set(word, Number(row.at(-1)));
  }
  ({ raw: EN_DECKS_RAW, excerpt: CEEC_ENTRIES.trim(), levels: map })
`, {}, {timeout:3000});
const english = Object.fromEntries(bands.map(id=>[id,raw[id].trim().split('\n').map(line=>line.split(','))]));
const practiceWords = Object.values(english).flat().map(row=>row[0]);
export const practiceEvidence = {
  deckSha256:sha256(JSON.stringify(raw)), excerptSha256:sha256(excerpt),
  excerptRows:excerpt.split('\n').length,
  byLevel:Array.from({length:6},(_,i)=>practiceWords.filter(w=>levels.get(w)===i+1).length)
};
const zh = decks(read(files[1]), chinese);
const matrix = read(files[2]);
const langs = JSON.parse(matrix.match(/const GLOSS_TARGET_LANGS = (\[.+?\])/)[1]);
const concepts = matrix.split('const GLOSS_MATRIX_RAW = `')[1].split('`')[0]
  .split('\n').map(row => row.split('\t'));
const syllables = value => value.split('|').map(part => part.trim()).join(' ');
const key = (word, reading) => word + '\t' + reading;

export function readings() {
  // Tab-separated editable selection. Exclude other sources' definitions and frequencies.
  const lines = ['# libchewing Core Team (c) 2025. LGPL-2.1-or-later. No warranty.',
    '# Selected and normalized in Typing Studio by 2026-12-19. Export format 2026-12-21.',
    '# ' + tsi, '# See THIRD_PARTY_LICENSES.md and THIRD_PARTY.txt.',
    'deck\tword\treading'];
  for (const [deck, rows] of Object.entries(zh)) {
    for (const [word,,reading] of rows) lines.push(deck + '\t' + key(word,syllables(reading)));
  }
  return lines.join('\n') + '\n';
}

export function localReport() {
  const counts = group => Object.fromEntries(Object.entries(group).map(([k,v]) => [k,v.length]));
  return {
    sha256LF: Object.fromEntries(files.map(f => [f,sha256(read(f))])),
    readingsSha256LF: sha256(readings()),
    english: counts(english), zhuyin: counts(zh), concepts: concepts.length,
    populated: Object.fromEntries(langs.map((lang,i) => [lang,concepts.filter(r => r[i+1]).length]))
  };
}

async function load(url) {
  const response = await fetch(url, {signal:AbortSignal.timeout(45000)});
  ok(response.ok, response.status + ' ' + url);
  const data = await response.text();
  return {data, sha256:sha256(data)};
}

async function compareEnglish() {
  const {data,sha256} = await load(eng);
  const source = JSON.parse(data);
  const levelWords = new Set(source.map(r=>r.Word.toLowerCase()+'\t'+r.Level));
  for (const word of practiceWords) ok(levelWords.has(word+'\t'+levels.get(word)),word);
  const matches = {};
  for (const [i,deck] of bands.entries()) {
    const words = new Set(source.filter(r => Math.ceil(Number(r.Level)/2) === i+1)
      .map(r => r.Word.toLowerCase()));
    matches[deck] = english[deck].filter(([word]) => words.has(word)).length;
  }
  return {url:eng,sha256,sourceRows:source.length,matches};
}

async function compareZhuyin() {
  const {data,sha256} = await load(tsi);
  const words = new Set(), pairs = new Set();
  for (const line of data.split(/\r?\n/)) {
    if (!line || line.startsWith('#')) continue;
    const [word,,reading] = line.split(',');
    words.add(word);
    pairs.add(key(word,reading));
  }
  const matches = {}, different = new Set();
  for (const [deck,rows] of Object.entries(zh)) {
    const found = rows.filter(([word]) => words.has(word)).length;
    const identical = rows.filter(([word,,reading]) => {
      if (pairs.has(key(word,syllables(reading)))) return true;
      different.add(word);
      return false;
    }).length;
    matches[deck] = {found,identical};
  }
  return {url:tsi,sha256,header:data.split(/\r?\n/).slice(0,4),matches,distinctDifferences:different.size};
}

async function compareGlosses() {
  const results = {};
  for (const code of new Set(langs.map(lang => lang.startsWith('zh-') ? 'zh' : lang))) {
    ok(/^[a-z]{2}$/.test(code));
    const url = muse + code + '.txt';
    const {data,sha256} = await load(url);
    // Full dictionaries use both U+0020 and tabs. Only compare complete pairs.
    const pairs = new Set(data.split(/\r?\n/).map(line => line.trim().replace(/[ \t]+/,'\t')));
    const matches = {};
    langs.forEach((lang,i) => {
      if (lang !== code && !lang.startsWith(code+'-')) return;
      matches[lang] = concepts.filter(row => row[i+1] && pairs.has(key(row[0],row[i+1]))).length;
    });
    results[code] = {url,sha256,matches};
  }
  return results;
}

// Inspect only the pinned upstream archive, in memory. Never extract paths to disk.
async function checkRights(proof, files) {
  for (const [name,{url,sha256:expected}] of Object.entries(proof.sources)) {
    const res = await fetch(url,{signal:AbortSignal.timeout(120000)});
    ok(res.ok, url);
    const bytes = Buffer.from(await res.arrayBuffer());
    deepStrictEqual(sha256(bytes),expected,name+' changed. Review before updating the record.');
    if (name==='license') ok(read('THIRD_PARTY.txt').includes(bytes.toString().trim()),name);
    if (name==='readme') {
      const text = bytes.toString();
      ok(text.includes(proof.sources.archive.url) && text.includes('110 large-scale ground-truth bilingual dictionaries'));
    }
    if (name!=='archive') continue;
    const tar = gunzipSync(bytes,{maxOutputLength:500000000});
    const pending = new Set(Object.keys(files));
    for (let at=0; at+512<=tar.length && tar[at];) {
      const path = tar.toString('ascii',at,at+100).split('\0')[0];
      const size = parseInt(tar.toString('ascii',at+124,at+136),8);
      ok(Number.isSafeInteger(size) && size>=0 && at+512+size<=tar.length);
      const code = path.match(/^dictionaries\/en-([a-z]{2})\.txt$/)?.[1];
      if (pending.has(code)) {
        deepStrictEqual(sha256(tar.subarray(at+512,at+512+size)),files[code].sha256,path);
        pending.delete(code);
      }
      at+=512+Math.ceil(size/512)*512;
    }
    deepStrictEqual([...pending],[]);
  }
}

export async function measure() {
  return {local:localReport(), engTW:await compareEnglish(), libchewing:await compareZhuyin(), muse:await compareGlosses()};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const mode = process.argv[2];
  if (mode === '--readings') process.stdout.write(readings());
  else if (mode === '--measure') console.log(JSON.stringify(await measure(),null,2));
  else {
    ok(!mode || mode === '--online','Use --online, --measure or --readings');
    const ref = JSON.parse(read('docs/corpus-sources.json'));
    const proof = JSON.parse(read('docs/rights-evidence.json'));
    deepStrictEqual(practiceEvidence,proof.practice);
    if (mode) {
      deepStrictEqual(await measure(),ref);
      await checkRights(proof,ref.muse);
    }
    else deepStrictEqual(localReport(),ref.local);
    console.log('Matches the recorded ' + (mode ? 'upstream and local' : 'local') + ' data. This is not a license determination.');
  }
}
