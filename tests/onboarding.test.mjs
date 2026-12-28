import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const app = read('js/app.js');

test('F/J suppresses the lesson target, which returns after the guide closes', () => {
  const expr = app.match(/const curTargetObj = (.*);/)[1];
  const target = {code:'Digit2'};
  const context = {state:{flatTargets:[target], cursor:0}, onboardingState:{active:true}};
  assert.equal(runInNewContext(expr, context), null);
  context.onboardingState.active = false;
  assert.equal(runInNewContext(expr, context), target);
});

test('the guide requests only the remaining key, then removes the request', () => {
  const src = app.slice(app.indexOf('  const statusEl = document.getElementById(\'ob-status\')'));
  const code = src.slice(0, src.indexOf('\n  }') + 4);
  let hidden = false;
  const status = {classList:{toggle(){}}};
  const document = {
    getElementById: () => status,
    querySelector: () => ({classList:{toggle:(_, value) => { hidden = value; }}})
  };
  for (const [fDone, jDone, label] of [[true,true,'obDone'],[false,true,'→ F'],[true,false,'→ J'],[false,false,'obWaiting']]) {
    runInNewContext(code, {onboardingState:{fDone,jDone}, document, t:key => key});
    assert.equal(status.textContent, label);
    assert.equal(hidden, fDone || jDone);
  }
});

test('destructive action, neighboring drill and undo keep independent touch boxes', () => {
  const css = read('css/style.css');
  for (const id of ['btn-clear-mistakes','btn-practice-mistakes','app-toast-action']) {
    const block = css.split('}').find(rule => rule.includes('#' + id) && rule.includes('min-height'));
    assert.match(block, /min-height: 56px/);
    assert.match(block, /min-width: 56px/);
  }
});
