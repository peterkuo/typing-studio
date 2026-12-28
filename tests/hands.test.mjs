import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('only reassigned fingers follow the centroid of their visible keys', () => {
  const svg = {dataset:{}};
  const source = readFileSync(new URL('../js/keyboard.js', import.meta.url), 'utf8');
  const centers = {};
  const codes = [];
  const api = runInNewContext(source + `
    alignSpacebarToPhysicalSpan = () => {};
    getKeyCenterInWrapper = code => centers[code];
    ({KEY_ROWS, buildFloatingHandsSVG, getAssignedCodesByFinger, getRecommendedShiftCode})
  `, { centers, document:{
    getElementById: id => id === 'floating-hands-svg' ? svg : null,
    querySelectorAll: () => codes.map(code => ({dataset:{code}}))
  } });
  api.KEY_ROWS.forEach((row,y) => row.forEach(({code},x) => {
    centers[code] = {x:40*x+10*y, y:40*y, w:code==='Space'?240:38, h:38};
    codes.push(code);
  }));
  centers.Space.x = (centers.KeyF.x + centers.KeyJ.x) / 2;
  function draw(overrides) {
    api.buildFloatingHandsSVG(overrides);
    const dots = svg.innerHTML.matchAll(/data-tip="(\w+)" cx="([\d.-]+)" cy="([\d.-]+)"/g);
    return Object.fromEntries(Array.from(dots, ([,id,x,y]) => [id,[+x,+y]]));
  }
  const standard = draw({});
  for (const [finger,code] of [['li','KeyF'],['ri','KeyJ']]) {
    assert.deepEqual(standard[finger],[centers[code].x,centers[code].y]);
  }
  assert.ok(standard.lthumb[0] < standard.rthumb[0]);
  const changes = {KeyQ:'li', KeyD:'rthumb'};
  const assigned = api.getAssignedCodesByFinger(codes, changes);
  const custom = draw(changes);
  // KeyQ 僅為上排微調，lp 仍守 KeyA、li 仍守 KeyF，休息指尖保持在標準基準鍵不漂移
  assert.deepEqual(custom.lp, standard.lp);
  assert.deepEqual(custom.li, standard.li);
  // lm 失去原基準鍵 KeyD、rthumb 承接非空白鍵，兩者改採可見負責鍵的中心平均
  for (const finger of ['lm','rthumb']) {
    const points = assigned[finger].map(code=>centers[code]).filter(Boolean);
    const expected = ['x','y'].map(k=>points.reduce((s,p)=>s+p[k],0)/points.length);
    assert.ok(custom[finger].every((v,i)=>Math.abs(v-expected[i])<0.06),finger);
  }
  assert.deepEqual(custom.ri,standard.ri);
  assert.equal(draw({Space:'rthumb'}).lthumb,undefined);
  assert.equal(draw({Space:'lthumb'}).rthumb,undefined);
  assert.ok(draw({Space:'lthumb',KeyD:'rthumb'}).rthumb);
  const noMiddle = Object.fromEntries(assigned.lm.map(code => [code,'li']));
  assert.equal(draw({...changes,...noMiddle}).lm, undefined);
  for (const [id,other] of [['l','right'],['r','left']]) {
    const only = Object.fromEntries(codes.map(code => [code, id + (code === 'Space' ? 'thumb' : 'i')]));
    assert.deepEqual(Object.keys(draw(only)).sort(), [id+'i',id+'thumb']);
    assert.equal(draw(only)[id+'thumb'][0],centers.Space.x);
    assert.ok(!svg.innerHTML.includes('data-hand="' + other + '"'));
    codes.push('Enter');
    centers.Enter = {x:510,y:80,w:38,h:38};
    assert.ok(draw(only).rp);
    codes.pop();
  }
  assert.equal(api.getRecommendedShiftCode('KeyF',{}),'ShiftRight');
  assert.equal(api.getRecommendedShiftCode('KeyF',{ShiftRight:'li'}),'ShiftLeft');
  assert.deepEqual(draw({}),standard);
});
