import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read = file => readFileSync(new URL('../js/' + file + '.js', import.meta.url), 'utf8');
const app = read('app');
const sources = [
  'i18n', 'i18n_bn', 'keyboard', 'corpus', 'corpus_en', 'corpus_ja', 'corpus_ko', 'corpus_es',
  'corpus_global_1', 'corpus_global_2', 'corpus_global_3', 'corpus_global_4',
  'i18n_global_full', 'gloss_matrix', 'teacher'
].map(read).join('\n');

// Use the real language packs and converters without browser UI or storage.
const navigator = {language:'zh-TW'};
const api = runInNewContext(sources + '\n' + app.slice(0, app.indexOf('function init()')) + `
  renderPrompt = updateUI = () => {};
  state.tab = 'words';
  ({
    languages: UI_LANGUAGES.map(item => item.id),
    detect: detectInitialLocaleOptions,
    choices(uiLang, keyboardLayout, visibleLangs, allLangsUnlocked = false) {
      const previous = state.options;
      state.options = {...previous, uiLang, keyboardLayout, visibleLangs, allLangsUnlocked};
      try {
        return {
          keyboards: getVisibleKeyboardLayouts().map(k => k.id),
          languages: getVisibleUiLanguages().map(l => l.id),
          script: getActiveZhPinyinScript()
        };
      } finally {
        state.options = previous;
      }
    },
    resolve(options, urlLanguage) {
      const opts = normalizeUserData({options}).options;
      resolveUiLanguage(opts, urlLanguage);
      return [opts.uiLang, JSON.parse(JSON.stringify(opts, savedPreference))];
    },
    start(lang) {
      const layout = getDefaultLayoutForUiLang(lang);
      Object.assign(state.options, {uiLang:lang, keyboardLayout:layout});
      generateWordsDrill(introWordsForLayout(layout));
      return {
        lang: getLayoutNativeLang(layout),
        words: state.wordItems,
        targets: state.flatTargets,
        keys: getKeyRowsForLayout(layout).flat().map(key => key.code)
      };
    }
  })
`, {navigator, window:{}, document:{getElementById:()=>null},
  localStorage:{getItem:()=>null}, structuredClone});

test('first preferred language selects a matching keyboard, with English fallback', () => {
  for (const [first, lang, layout] of [
    ['zh-MO','zh-TW','zhuyin'], ['zh-Hant-CN','zh-TW','zhuyin'],
    ['zh-Hans-HK','zh-CN','zh_pinyin'], ['zh-SG','zh-CN','zh_pinyin'],
    ['bn-BD','bn','en_qwerty'], ['pt-BR','pt','pt_qwerty'], ['ja-JP','ja','ja_romaji'],
    ['pl-PL','en','en_qwerty'], ['deu','en','en_qwerty']
  ]) {
    navigator.languages = [first, 'ko-KR'];
    assert.deepEqual({...api.detect()}, {uiLang:lang, keyboardLayout:layout}, first);
  }
  navigator.languages = [];
  assert.equal(api.detect().uiLang, 'zh-TW');
  navigator.language = '';
  assert.equal(api.detect().uiLang, 'en');
});

test('every first line has three unranked words with complete, playable targets', () => {
  assert.equal(api.languages.length, 18);
  for (const lang of api.languages) {
    const {lang:actual, words, targets, keys} = api.start(lang);
    assert.equal(actual, lang === 'bn' ? 'en' : lang);
    assert.equal(words.length, 3, lang);
    for (const [index, word] of words.entries()) {
      assert.equal(word.rank, undefined, lang);
      const group = targets.filter(t => t.wordIdx === index && !t.isWordSpace);
      const letters = word.letters || word.chars.flatMap(ch => ch.codes);
      assert.ok(group.length > 0, lang);
      assert.equal(group.length, letters.length, lang);
      if (word.letters) assert.equal(group.length, Array.from(word.romaji || word.word).length, lang);
      for (const target of group) assert.ok(keys.includes(target.code), lang + ' ' + target.code);
    }
  }
  const zh = api.start('zh-TW');
  assert.equal(zh.words.map(w => w.word).join(' '), '打字 進步 快樂');
  assert.equal(zh.targets.map(t => t.displayZh).join(''), 'ㄉㄚˇㄗˋㄐㄧㄣˋㄅㄨˋㄎㄨㄞˋㄌㄜˋ');
  assert.equal(api.start('zh-CN').words.map(w => w.word).join(' '), '打字 进步 快乐');
  assert.equal(api.start('en').words.map(w => w.word).join(' '), 'typing progress happy');
});

test('links do not replace manual preferences and detection survives persistence', () => {
  navigator.languages = ['nl-NL','zh-TW'];
  const [requested, legacy] = api.resolve({uiLang:'ja'}, 'bn');
  assert.equal(requested, 'bn');
  assert.equal(legacy.uiLang, 'ja');
  assert.equal(api.resolve(legacy, 'constructor')[0], 'ja');
  const [explicit, automatic] = api.resolve({uiPreference:'auto'},'ar');
  assert.equal(explicit,'ar');
  assert.equal(automatic.uiLang,undefined);
  assert.equal(api.resolve(automatic)[0],'en');
  navigator.languages = ['zh-Hant-CN'];
  assert.equal(api.resolve(automatic)[0],'zh-TW');
});

test('Traditional Chinese offers Pinyin without requiring a Simplified Chinese interface', () => {
  for (const layout of ['zhuyin', 'zh_pinyin', 'en_qwerty']) {
    const result = api.choices('zh-TW', layout, ['zh-TW', 'en']);
    assert.deepEqual([...result.keyboards].sort(), ['en_qwerty', 'zh_pinyin', 'zhuyin']);
    assert.ok(!result.languages.includes('zh-CN'));
    assert.equal(result.script, 'trad');
  }
  assert.ok(!api.choices('en', 'en_qwerty', ['en']).keyboards.includes('zh_pinyin'));
  assert.equal(api.choices('zh-CN', 'zh_pinyin', ['zh-CN']).script, 'simp');
  assert.equal(api.choices('zh-TW', 'zhuyin', [], true).keyboards.length, 17);
});
