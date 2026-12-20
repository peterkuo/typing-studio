import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
const audio = source.slice(0, source.indexOf('// ==================== 2.'));
const plugins = readFileSync(new URL('../js/gamify_plugins.js', import.meta.url), 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));

// Control the completion order independently of the statechange events.
function setup(sound = true) {
  const events = {}, contexts = [], oscillators = [], spoken = [];
  let now = 0;
  const options = { sound, soundMode: 'click' };
  const param = () => ({
    setValueAtTime(v) { this.value = v; },
    exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {}
  });
  class Node {
    connect(to) { this.output = to; }
    disconnect() { this.output = null; }
  }
  class Context {
    constructor() { contexts.push(this); }
    state = 'suspended';
    currentTime = 10;
    destination = {};
    resumes = [];
    pauses = [];
    resume() {
      const job = Promise.withResolvers();
      this.resumes.push(job);
      return job.promise;
    }
    suspend() {
      const job = Promise.withResolvers();
      this.pauses.push(job);
      return job.promise;
    }
    change(state) { this.state = state; this.onstatechange(); }
    createGain() { return Object.assign(new Node(), { gain: param() }); }
    createOscillator() {
      return Object.assign(new Node(), {
        frequency: param(),
        start(time) { this.time = time; oscillators.push(this); },
        stop(time) { this.stopped = time; }
      });
    }
  }
  const addEventListener = (name, fn) => { events[name] = fn; };
  const document = { visibilityState: 'visible', addEventListener };
  const window = { AudioContext: Context, addEventListener,
    speechSynthesis: { getVoices: () => [], cancel() {}, speak(u) { spoken.push(u.text); } } };
  const env = { state: { options, tab: 'lessons' }, document, window,
    performance: { now: () => now }, getActiveLayout: () => 'en_qwerty', isLatinLayout: () => true,
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } }
  };
  runInNewContext(audio + plugins.slice(plugins.indexOf('function playGamifySynth'), plugins.indexOf('function getFxLayer')) +
    '\nbindAudioLifecycle();', env);
  const visible = value => {
    document.visibilityState = value ? 'visible' : 'hidden';
    events.visibilitychange();
  };
  const key = (code = 'KeyF') => { events.keydown(); env.playTone(true, false, code); };
  const tones = () => oscillators.filter(o => o.frequency.value !== 20);
  const keep = () => oscillators.filter(o => o.frequency.value === 20 && o.output);
  return { events, contexts, options, env, spoken, visible, key, tones, keep, advance(ms) { now += ms; } };
}

test('keyboard unlock, ordered cold keys, one warm signal and low-latency warm typing', async () => {
  const t = setup();
  t.events.pageshow();
  assert.equal(t.contexts.length, 0);
  t.key(); t.key(); t.key();
  const [ctx] = t.contexts;
  assert.equal(ctx.resumes.length, 1);
  assert.equal(t.tones().length, 0);
  ctx.change('running');
  ctx.resumes[0].resolve();
  await tick();
  t.events.pointerdown(); t.visible(true);
  assert.equal(t.keep().length, 1);
  assert.equal(t.keep()[0].output.gain.value, 0.00001);
  assert.deepEqual(t.tones().map(o => Math.round(1000 * o.time)), [10120, 10145, 10170]);
  ctx.currentTime = 11;
  t.key('Space'); t.key();
  assert.equal(t.tones().length, 4);
  assert.equal(t.tones()[3].time, 11.005);
});

test('pagehide disconnects scheduled audio, rapid return waits for suspend, gesture unblocks automatic resume', async () => {
  const t = setup();
  t.events.pointerdown();
  const [ctx] = t.contexts;
  ctx.change('running');
  t.key();
  const output = t.tones()[0].output.output;
  t.events.pagehide();
  t.key();
  assert.equal(output.output, null);
  assert.equal(t.keep().length, 0);
  t.events.pageshow(); t.key();
  assert.equal(ctx.pauses.length, 1);
  ctx.change('suspended'); ctx.pauses[0].resolve();
  await tick();
  assert.equal(ctx.resumes.length, 2);
  t.key();
  assert.equal(ctx.resumes.length, 3);
  ctx.state = 'running';
  ctx.resumes.reverse().forEach(p => p.resolve());
  await tick();
  ctx.onstatechange();
  assert.equal(t.tones().length, 3);
  assert.equal(t.keep().length, 1);
});

test('background, mute and expired requests cannot replay a delayed key', async () => {
  for (const cause of ['hide', 'mute', 'timeout']) {
    const t = setup();
    t.key();
    const [ctx] = t.contexts;
    if (cause === 'hide') {
      t.visible(false); t.key(); t.env.playGamifySynth('cheer', {preview:true});
    } else if (cause === 'mute') {
      t.options.sound = false; t.env.syncAudioPreference();
    } else t.advance(2000);
    ctx.state = 'running'; ctx.resumes[0].resolve();
    await tick();
    assert.equal(t.tones().length, 0);
    if (cause === 'timeout') continue;
    assert.equal(t.keep().length, 0);
    assert.equal(ctx.pauses.length, 1);
    ctx.change('suspended'); ctx.pauses[0].resolve();
    await tick();
    t.visible(true);
    if (cause === 'mute') t.key();
    assert.equal(ctx.resumes.length, cause === 'mute' ? 1 : 2);
  }
});

test('blocked automatic resume, system interruption and closed context recover without duplicate nodes', async () => {
  const t = setup();
  t.key();
  const [ctx] = t.contexts;
  ctx.change('running'); ctx.resumes[0].resolve();
  await tick();
  ctx.change('interrupted');
  assert.equal(t.keep().length, 0);
  ctx.resumes[1].reject(new Error('activation required'));
  await tick();
  t.key();
  ctx.change('running'); ctx.resumes[2].resolve();
  await tick();
  assert.equal(t.keep().length, 1);
  assert.equal(t.tones().length, 2);
  ctx.change('closed');
  t.key();
  t.contexts[1].change('running');
  assert.equal(t.keep().length, 1);
  assert.equal(t.tones().length, 3);
});

test('muted start, explicit preview, word speech and background effects stay separate', () => {
  const t = setup(false);
  t.events.pointerdown(); t.key(); t.visible(false); t.visible(true);
  assert.equal(t.contexts.length, 0);
  t.env.playTone(true, true, 'KeyF');
  const [ctx] = t.contexts;
  ctx.change('running');
  assert.equal(t.tones().length, 1);
  assert.equal(t.keep().length, 0);
  t.options.sound = true; t.options.soundMode = 'zhuyin';
  t.env.state.tab = 'words';
  t.key();
  assert.deepEqual(t.spoken, []);
  t.env.playTone(true, false, 'KeyD', 'word');
  assert.deepEqual(t.spoken, ['word']);
  t.visible(false);
  t.env.playTone(true, true, 'KeyD', 'hidden');
  t.options.soundMode = 'typewriter';
  t.env.playTypewriterBell();
  t.env.playGamifySynth('cheer', {preview:true});
  assert.deepEqual(t.spoken, ['word']);
  assert.equal(t.tones().length, 1);
});

test('touch release retries blocked activation and a new context ignores old state changes', async () => {
  const t = setup();
  t.env.window.navigator = { userActivation: { isActive: false } };
  t.events.pointerdown();
  t.env.playTone(true, false, 'KeyF');
  const [old] = t.contexts;
  assert.equal(old.resumes.length, 1);
  t.env.window.navigator.userActivation.isActive = true;
  t.events.pointerup();
  assert.equal(old.resumes.length, 2);
  old.change('running');
  old.state = 'closed';
  t.key();
  const ctx = t.contexts[1];
  ctx.change('running');
  old.onstatechange();
  old.resumes.forEach(p => p.resolve());
  await tick();
  assert.equal(t.tones().length, 2);
  assert.equal(t.keep().length, 1);
  assert.equal(t.keep()[0].output.output, ctx.destination);
});
