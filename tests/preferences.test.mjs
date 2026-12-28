import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
function loadFunction(path, name, globals = {}) {
  const source = read(path);
  const start = source.indexOf('function ' + name + '(');
  assert.ok(start >= 0, name);
  return runInNewContext(source.slice(start, source.indexOf('\n}', start) + 2) + '\n' + name, globals);
}

test('practice controls stay outside settings and only per-key assignments remain', () => {
  const html = read('src/index.template.html');
  for (const id of ['ui-choices', 'keyboard-choices']) assert.ok(html.includes('id="' + id + '" hidden'));
  const panel = html.split('id="view-options"')[1].split('</section>')[0];
  assert.doesNotMatch(panel, /id="opt-(keyboard-select|uilang-select|sound|en-legends|gloss-select|hands)"/);
  assert.match(panel, /<details id="finger-settings">[\s\S]*id="mini-keyboard"/);
  assert.doesNotMatch(panel, /active-fingers|btn-preset-(left|right)-only|data-toggle-finger/);
});

test('assigning a key affects only that key, including both thumbs for Space', () => {
  const options = {fingerOverrides:{Space:'lthumb'}};
  const noop = () => {};
  const set = loadFunction('js/app.js', 'setKeyFingerPreference', {
    state:{options}, CODE_TO_KEY:{KeyF:{zone:'li'}, Space:{zone:'thumb'}},
    persistData:noop, syncFingerPrefsUI:noop, updateUI:noop
  });
  set('KeyF','lp');
  assert.deepEqual(options.fingerOverrides, {Space:'lthumb',KeyF:'lp'});
  set('Space','thumb');
  set('KeyF','li');
  assert.deepEqual(options.fingerOverrides, {});
});

test('mastery uses five hits and the larger error count without double counting', () => {
  const stats = loadFunction('js/app.js', 'heatmapKeyStats');
  assert.equal(stats('KeyF',{}).acc, null);
  assert.equal(stats('KeyF',{KeyF:{hits:4}}).mastered, false);
  const keyStats = {KeyF:{hits:19, errs:1}};
  assert.equal(stats('KeyF', keyStats, {KeyF:1}).mastered, true);
  assert.equal(stats('KeyF', keyStats, {KeyF:2}).mastered, false);
});

test('share card fits every active key and centers Space even on a wider layout', () => {
  const boxes = [], labels = [];
  const render = loadFunction('js/share_cards.js', 'drawMiniHeatmapCanvas', {
    KEY_ROWS:[], getKeyRowsForLayout: size => [size,12,11,9,1].map(n =>
      Array.from({length:n}, () => ({code:n === 1 ? 'Space' : 'KeyF', wide:n === 1}))),
    heatmapKeyStats:loadFunction('js/app.js','heatmapKeyStats'),
    drawRoundedRectPath:(_,x,y,w,h) => boxes.push({x,y,w,h})
  });
  for (const layout of [9,13]) {
    boxes.length = labels.length = 0;
    render({fill(){}, stroke(){}, fillText(t){labels.push(t)}}, {x:0,y:0,width:600,maxHeight:200,layout});
    assert.equal(boxes.length, layout + 33);
    assert.ok(boxes.every(({x,y,w,h}) => x >= 0 && y >= 0 && x+w <= 600 && y+h <= 200));
    assert.equal(labels.at(-1), 'SPACE');
    const space = boxes.at(-1);
    assert.equal(space.x + space.w / 2, 300);
  }
});
