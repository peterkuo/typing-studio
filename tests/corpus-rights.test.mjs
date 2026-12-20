import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {localReport,practiceEvidence,readings} from '../tools/verify-corpora.mjs';

const read = f => readFileSync(new URL('../'+f,import.meta.url),'utf8').replaceAll('\r\n','\n');
const reference = JSON.parse(read('docs/corpus-sources.json'));

test('vocabulary matches the recorded source comparison without making requests', () => {
  assert.deepEqual(localReport(),reference.local);
  assert.deepEqual(reference.engTW.matches,reference.local.english);
  for(const [deck,total] of Object.entries(reference.local.zhuyin)) {
    assert.equal(reference.libchewing.matches[deck].found,total);
  }
  assert.equal(Object.keys(reference.muse).length,15);
  const pairs=Object.assign({},...Object.values(reference.muse).map(r=>r.matches));
  for(const [lang,count] of Object.entries(reference.local.populated)){
    assert.ok(pairs[lang] > 0 && pairs[lang] <= count,lang);
  }
});

test('the six original CEEC levels reproduce every previous English deck in order',()=>{
  const evidence=JSON.parse(read('docs/rights-evidence.json'));
  assert.deepEqual(practiceEvidence,evidence.practice);
  assert.deepEqual(practiceEvidence.byLevel,[1022,1005,968,979,959,993]);
  assert.equal(practiceEvidence.excerptRows,5791);
  const result=runInNewContext(read('js/corpus_en.js')+`
    const entries = CEEC_ENTRIES.trim().split('\\n');
    const notes = EN_PRACTICE_NOTES.trim().split('\\n');
    const sizes = ['tw_junior','tw_gsat','tw_adv'].map(id=>{
      selectEnDeck(id);
      return activeEnWordPool.length;
    });
    JSON.stringify({sizes, unique:new Set(notes.map(l=>l.split(',')[0])).size,
      source:entries.every(l=>/ [1-6]$/.test(l) && !/[\\u4e00-\\u9fff]/.test(l)),
      annotations:notes.every(l=>/^[a-z]+,\\d+,.+/.test(l))})
  `);
  assert.deepEqual(JSON.parse(result),{sizes:[2027,1947,1952],unique:5926,source:true,annotations:true});
});

test('credit, scope and separate conditions accompany each distribution',()=>{
  for (const file of ['README.md','README.zh-TW.md','README.ja.md','README.es.md','README.ko.md']) {
    const page=read(file);
    assert.ok(page.includes('THIRD_PARTY_LICENSES.md') && page.includes('MUSE'),file);
  }
  const terms=read('THIRD_PARTY_LICENSES.md');
  for (const fragment of ['5,791','5,926','free, ad-free, non-profit','Word Translation Without Parallel Data',
    'https://dl.fbaipublicfiles.com/arrival/dictionaries.tar.gz','noncommercial','prior written permission']) {
    assert.ok(terms.includes(fragment),fragment);
  }
  for (const file of ['index.html','offline.html']) {
    const html=read(file);
    const module=html.split('/* === js/corpus_en.js === */')[1].split('/* === js/corpus_ja.js === */')[0].trim();
    const source=read('js/corpus_en.js').trim();
    // The fixed-file builder strips line-end spaces, including one in daily_3000.
    assert.ok(module===(file==='offline.html'?source.replace(/[ \t]+$/gm,''):source),file);
    assert.ok(module.split('  exam_global:')[0]===source.split('  exam_global:')[0],file);
    assert.ok(html.includes('TaiOne，諧音「臺灣」') && html.includes('MIT (code)'),file);
  }
});

test('extracted Zhuyin has rights metadata and excludes separate definitions and frequency fields', () => {
  const tsv = readings();
  assert.match(tsv,/LGPL-2\.1-or-later/);
  assert.match(tsv,/libchewing Core Team/);
  const rows = tsv.trimEnd().split('\n').filter(r=>!r.startsWith('#'));
  assert.equal(rows.shift(),'deck\tword\treading');
  assert.equal(rows.length,7505);
  for (const row of rows) {
    const parts=row.split('\t');
    assert.equal(parts.length,3);
    assert.ok(parts[1] && parts[2]);
  }
});

test('the same complete notices are readable in Help on the site and in the fixed file',()=>{
  const expected=['LICENSE','THIRD_PARTY_LICENSES.md','THIRD_PARTY.txt'].map(read)
    .join('\n\n').replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/[ \t]+$/gm,'');
  for(const file of ['index.html','offline.html']) {
    const html=read(file);
    const panel=html.match(/<details id="corpus-notices">([\s\S]*?)<\/details>/)?.[1];
    assert.ok(panel && !panel.includes('<pre hidden'),file);
    assert.equal(html.split('id="licenseText"').length,2,file);
    assert.ok(panel.includes('>'+expected+'</pre>'),file);
    for(const fragment of ['大學入學考試中心基金會','EngTW','2025.11.17','LGPL-2.1-or-later','MUSE','CC BY-NC 4.0']){
      assert.ok(panel.includes(fragment),fragment);
    }
  }
});
