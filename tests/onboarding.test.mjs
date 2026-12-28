import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const app = read('js/app.js');

test('an intentional practice key can finish the F/J success delay and reach the same drill', () => {
  const start = app.indexOf('function handleKeyDown(e)');
  const guard = app.slice(start, app.indexOf("  if (!practiceOwnsKey(e)) return;", start));
  for (const [timer, event, expected] of [
    [null, {code:'Digit2'}, false],
    [1, {code:'KeyJ', repeat:true}, false],
    [1, {code:'Digit2', ctrlKey:true}, false],
    [1, {code:'Digit2', isComposing:true}, true],
    [1, {code:'KeyF'}, true]
  ]) {
    let hidden = false;
    const env = {
      onboardingState:{closeTimer:timer}, event,
      document:{getElementById:()=>({classList:{contains:()=>hidden}})},
      CODE_TO_KEY:{Digit2:{}, KeyJ:{}, KeyF:{}},
      practiceOwnsKey:e=>!e.ctrlKey, handleOnboardingKey:()=>{},
      closeOnboarding:()=>{hidden=true;}
    };
    assert.equal(runInNewContext(guard + 'return e.code; } handleKeyDown(event)', env),
      expected ? event.code : undefined);
  }
});

test('portrait suggestion follows the practice view and respects manual dismissal', () => {
  const rule = read('css/style.css').split('}').find(s=>s.includes('#mobile-portrait-hint:not(.dismissed)'));
  assert.match(rule, /:has\(#view-practice:not\(\.hidden\)\)/);
  assert.match(rule, /:has\(#view-options\.hidden\)/);
  assert.match(rule, /orientation: portrait/);
});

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
