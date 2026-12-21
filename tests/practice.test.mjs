import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');

// Exercise the real navigation and input guards with a controlled clock.
function practice() {
  const state = {tab:'words', options:{}, windowDrawerOpen:true, flatTargets:[{}], cursor:3, startTime:100};
  const env = {
    state, now:200, variant:'standard', layout:'zhuyin',
    activePanel:null, timedTest:{}, _lastKeyHitAt:100, pausedPractice:null,
    document:{fullscreenElement:null},
    Date:{now:()=>env.now}, persistData:()=>{},
    setDrawerOpen:open=>{env.open=open;}, getActiveLayout:()=>env.layout,
    getActiveKbVariant:()=>env.variant,
    switchTab(tab, line, resume) {
      state.tab = tab;
      if (!['options','reports'].includes(tab) && !resume) state.cursor = 0;
      env.syncPracticeClock();
    }
  };
  const funcs = ['practiceOwnsKey','syncPracticeClock','preferredPractice','rememberPractice',
    'restoreDrawer','navigateTab'].map(name=>{
      const start = app.indexOf('function '+name+'(');
      assert.ok(start >= 0, name);
      return app.slice(start, app.indexOf('\n}', start) + 2);
    });
  const values = app.match(/^const practiceTabs = .*;$/gm);
  runInNewContext([...values,...funcs].join('\n'),env);
  return env;
}

test('settings, reports and reselecting the same mode keep the drill and exclude the break', () => {
  const p = practice();
  p.navigateTab('options');
  p.now += 1000;
  p.navigateTab('reports');
  p.now += 500;
  p.navigateTab('words');
  p.navigateTab('words');
  assert.equal(p.state.cursor,3);
  assert.equal(p.state.startTime,1600);
  assert.equal(p.state.practicePausedAt,null);
  for (const field of ['variant','layout','profile']) {
    const next = practice();
    next.navigateTab('options');
    if (field === 'profile') next.state.options = {};
    else next[field] = 'changed';
    next.navigateTab('words');
    assert.equal(next.state.cursor,0,field);
  }
});

test('controls and layered panels own their keys, timed sessions keep running', () => {
  const p = practice();
  assert.equal(p.practiceOwnsKey({code:'KeyY',isComposing:true}),true);
  for (const e of [{target:{closest:()=>({})}}, {ctrlKey:true}, {defaultPrevented:true}]) {
    assert.equal(p.practiceOwnsKey(e),false);
  }
  p.activePanel = {};
  p.syncPracticeClock();
  assert.equal(p.practiceOwnsKey({}),false);
  p.now += 150;
  p.syncPracticeClock();
  assert.equal(p.practiceOwnsKey({}),false);
  p.now += 100;
  p.activePanel = null;
  p.syncPracticeClock();
  assert.equal(p.state.startTime,350);
  p.timedTest.running = true;
  p.navigateTab('options');
  p.now += 200;
  p.navigateTab('words');
  assert.equal(p.state.startTime,350);
});

test('normal windows open on return and keep the user choice through fullscreen', () => {
  const p = practice();
  p.state.options.drawerOpen = false; // v010 also saved false after onboarding
  p.restoreDrawer();
  assert.equal(p.open,true);
  p.rememberPractice('phrases');
  p.rememberPractice('reports');
  p.rememberPractice('options');
  assert.equal(p.preferredPractice(),'phrases');
  for (const open of [true, false]) {
    p.state.windowDrawerOpen = open;
    p.document.fullscreenElement = {};
    p.restoreDrawer();
    assert.equal(p.open,false);
    p.document.fullscreenElement = null;
    p.restoreDrawer();
    assert.equal(p.open,open);
  }
});

test('practice tabs and reselecting the current mode leave the menu accessible', () => {
  const p = practice();
  p.restoreDrawer();
  for (const mode of ['words','lessons','words','phrases','phrases']) {
    p.navigateTab(mode);
    assert.equal(p.open,true);
    assert.equal(p.practiceOwnsKey({code:'KeyF'}),true);
  }
});
