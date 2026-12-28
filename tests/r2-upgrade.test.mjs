import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('R2 4-layer KNOWLEDGE.md, CI workflow, design tokens and OG tags are present', () => {
  const knowledge = read('docs/KNOWLEDGE.md');
  assert.match(knowledge, /第一層：願景、憲法與真人原話/);
  assert.match(knowledge, /第二層：給人看的技術真相與決策依據/);
  assert.match(knowledge, /第三層：核心決策與踩坑解法/);
  assert.match(knowledge, /第四層：近期討論收件區/);
  assert.ok(knowledge.split('\n').length <= 150, 'KNOWLEDGE.md should stay <= 150 lines');

  const ci = read('.github/workflows/verify.yml');
  assert.match(ci, /node --test/);
  assert.match(ci, /verify-corpora\.mjs/);

  const css = read('css/style.css');
  for (const tok of ['--bg:', '--surface:', '--ink:', '--accent:', '--line:', '--radius:', '--tap-min:']) {
    assert.ok(css.includes(tok), `Missing token ${tok}`);
  }
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);

  const tpl = read('src/index.template.html');
  assert.match(tpl, /property="og:type" content="website"/);
  assert.match(tpl, /property="og:title"/);
  assert.match(tpl, /property="og:description"/);
  assert.match(tpl, /id="btn-share-app"/);
  assert.match(tpl, /id="app-toast"/);
  assert.match(tpl, /id="app-error-banner"/);
});

test('R053 share & error-escape i18n keys cover all 18 UI languages and bugs are fixed', () => {
  const files = ['js/i18n.js', 'js/i18n_bn.js', 'js/i18n_global_full.js'];
  const code = files.map(read).join('\n;\n') + '\n;(' + function () {
    const langs18 = ['zh-TW', 'en', 'zh-CN', 'ja', 'ko', 'es', 'pt', 'id', 'vi', 'de', 'fr', 'it', 'tr', 'ru', 'ar', 'hi', 'th', 'bn'];
    const req = ['shareAppBtn', 'shareAppCopied', 'shareAppText', 'shareAppFail', 'errTitle', 'errReloadBtn', 'errResetBtn', 'errResetConfirm'];
    const missing = [];
    for (const lang of langs18) {
      const dict = (typeof I18N !== 'undefined' && I18N[lang]) || (typeof GLOBAL_I18N_EXTRA !== 'undefined' && GLOBAL_I18N_EXTRA[lang]) || {};
      for (const k of req) {
        if (!dict[k]) missing.push(`${lang}.${k}`);
      }
    }
    return missing;
  }.toString() + ')()';
  const missing = vm.runInNewContext(code, { console, Object, Array, String });
  assert.equal(missing.length, 0, missing.join(', '));

  const app = read('js/app.js');
  assert.match(app, /const DATA_SCHEMA_VERSION = 2;/);
  assert.match(app, /zhuyin:\s*'zh-tw'/);
  assert.match(app, /pt_qwerty:\s*'pt'/);
  assert.doesNotMatch(app, /zh_zhuyin:/);
  assert.doesNotMatch(app, /pt_br:/);
  assert.match(app, /unhandledrejection/);
  assert.match(app, /if \(!prof \|\| typeof prof !== 'object'\) continue;/);
});

test('minimal header, settings, inline onboarding and translated actions are present', () => {
  const tpl = read('src/index.template.html');
  assert.doesNotMatch(tpl, /id="header-row-2"/);
  assert.doesNotMatch(tpl, /id="drawer-theme-select"/);
  assert.doesNotMatch(tpl, /id="toggle-sound-mode"/);
  assert.doesNotMatch(tpl, /id="toggle-gamification"/);
  assert.doesNotMatch(tpl, /id="btn-quick-weak"/);
  assert.doesNotMatch(tpl, /btn-classroom-menu|classroom-popover/);
  assert.match(tpl, /id="options-backdrop"/);
  assert.match(tpl, /id="view-options" class="options-drawer/);
  assert.match(tpl, /id="onboarding-modal"[^>]*class="hidden ob-inline-bar"/);
  assert.match(tpl, /id="app-toast"[^>]*popover="manual"/);
  assert.match(tpl, /id="app-toast-action"/);

  const files = ['js/i18n.js', 'js/i18n_bn.js', 'js/i18n_global_full.js'];
  const code = files.map(read).join('\n;\n') + '\n;(' + function () {
    const langs18 = ['zh-TW', 'en', 'zh-CN', 'ja', 'ko', 'es', 'pt', 'id', 'vi', 'de', 'fr', 'it', 'tr', 'ru', 'ar', 'hi', 'th', 'bn'];
    const req = ['navTeacher', 'navMp', 'mistakeClearedMsg', 'undoBtn'];
    const missing = [];
    for (const lang of langs18) {
      const dict = (typeof I18N !== 'undefined' && I18N[lang]) || (typeof GLOBAL_I18N_EXTRA !== 'undefined' && GLOBAL_I18N_EXTRA[lang]) || {};
      for (const k of req) {
        if (!dict[k]) missing.push(`${lang}.${k}`);
      }
      for (const k of ['navTeacher', 'navMp']) {
        if (/\p{Extended_Pictographic}/u.test(dict[k])) missing.push(`${lang}.${k} needs a plain text label`);
      }
    }
    return { missing, stripped: stripUiEmoji('✈️ 實境短句'), keptFlag: stripUiEmoji('🇹🇼 注音') };
  }.toString() + ')()';
  const res = vm.runInNewContext(code, { console, Object, Array, String });
  assert.equal(res.missing.length, 0, res.missing.join(', '));
  assert.equal(res.stripped, '實境短句');
  assert.equal(res.keptFlag, '🇹🇼 注音');
});

test('homework and multiplayer open directly from the header, with only homework offline', () => {
  for (const file of ['src/index.template.html', 'index.html', 'offline.html']) {
    const html = read(file);
    const header = html.split('id="header-row-1"')[1].split('</header>')[0];
    assert.doesNotMatch(html, /btn-classroom-menu|classroom-popover/);
    const order = ['data-tab="reports"', ...(file === 'offline.html' ? [] : ['id="btn-open-mp"']),
      'id="btn-open-teacher"', 'id="header-kb-btn"', 'id="header-lang-btn"', 'id="btn-open-account"'];
    let previous = -1;
    for (const marker of order) {
      const position = header.indexOf(marker);
      assert.ok(position > previous, file + ' header order at ' + marker);
      previous = position;
    }
    for (const [id, key, panel] of [['teacher','navTeacher','teacher-modal'], ['mp','navMp','mp-modal']]) {
      const expected = file === 'offline.html' && id === 'mp' ? 0 : 1;
      assert.equal(html.split('id="btn-open-' + id + '"').length - 1, expected, file);
      if (!expected) continue;
      const tag = header.match(new RegExp('<button id="btn-open-' + id + '"[^>]*>'))?.[0];
      assert.ok(tag?.includes('data-i18n="' + key + '"') && tag.includes('aria-controls="' + panel + '"'), file);
      assert.ok(html.includes('id="' + panel + '"'));
    }
  }
});
