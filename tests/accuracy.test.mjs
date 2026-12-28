import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const app = read('js/app.js');
const score = runInNewContext('(' + app.match(/function practiceAccuracy[\s\S]*?\n\}/)[0] + ')');

test('an empty line has no score, then one miss and three hits show 75%', () => {
  const round = {typedCount: 0, errorCount: 0};
  assert.equal(score(round), null);
  round.errorCount++;
  assert.equal(score(round).percent, 0);
  round.typedCount = 3;
  assert.deepEqual({...score(round)}, {hits: 3, total: 4, percent: 75});
  assert.equal(score({typedCount: 0, errorCount: 0}), null);
});

test('the timed denominator spans lines until restart', () => {
  const timer = {durationSec:60, startedAt:1, totalTyped:9, totalErrors:1};
  const next = {typedCount:0, errorCount:0};
  assert.equal(score(next, timer).percent, 90);
  timer.startedAt = 0;
  assert.equal(score(next, timer), null);
});

test('18 interfaces label the pending state and denominator', () => {
  const dict = runInNewContext(['i18n','i18n_bn','i18n_global_full']
    .map(f => read('js/' + f + '.js')).join('\n') + '\nGLOBAL_I18N_EXTRA');
  const labels = Object.values(dict).filter(d => d.awaitingScore && d.hitsOfAttempts);
  assert.equal(labels.length, 18);
});
