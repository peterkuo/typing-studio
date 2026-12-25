import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = (p) => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('all 17 keyboards build 600/600 typable CEFR A1 World Core words with 17x17 glosses', () => {
  const files = [
    'js/i18n.js', 'js/i18n_bn.js', 'js/keyboard.js', 'js/corpus.js', 'js/corpus_en.js',
    'js/corpus_ja.js', 'js/corpus_ko.js', 'js/corpus_es.js',
    'js/corpus_global_1.js', 'js/corpus_global_2.js', 'js/corpus_global_3.js', 'js/corpus_global_4.js',
    'js/i18n_global_full.js', 'js/teacher.js', 'js/core_world_vocab_levels.js', 'js/core_world_vocab.js'
  ];
  const code = files.map(read).join('\n;\n') + '\n;(' + function () {
    const layouts = ['zhuyin', 'en_qwerty', 'ja_romaji', 'ko_2set', 'es_qwerty', ...GLOBAL_PACKS.map(p => p.layoutId)];
    const summary = {};
    for (const l of layouts) {
      const pool = buildWorldCorePoolForLayout(l, 'hepburn');
      summary[l] = {
        count: pool.length,
        glossCount: pool[0] && pool[0].glossMap ? Object.keys(pool[0].glossMap).length : 0
      };
    }
    const reqKeys = ['worldCoreDeck', 'freqWeak', 'toggleShowWordRank', 'copyCompactLinkBtn', 'copyCompactLinkDone', 'zh_l10', 'wcLv1', 'wcLv6', 'wcUnmasteredOnly'];
    const langs18 = ['zh-TW', 'en', 'zh-CN', 'ja', 'ko', 'es', 'pt', 'id', 'vi', 'de', 'fr', 'it', 'tr', 'ru', 'ar', 'hi', 'th', 'bn'];
    const missingI18n = [];
    for (const lang of langs18) {
      const dict = (typeof I18N !== 'undefined' && I18N[lang]) || (typeof GLOBAL_I18N_EXTRA !== 'undefined' && GLOBAL_I18N_EXTRA[lang]) || {};
      for (const k of reqKeys) {
        if (!dict[k]) missingI18n.push(`${lang}.${k}`);
      }
    }
    const zhL10 = LESSONS_BY_LAYOUT.zhuyin.find(l => l.id === 10);
    return { layoutsCount: layouts.length, summary, missingI18n, hasZhL10: !!(zhL10 && zhL10.isSyllableBridge) };
  }.toString() + ')()';

  const res = vm.runInNewContext(code, {
    console, Math, Set, Map, Array, Object, String, Number, RegExp, Intl, Float64Array, TextEncoder, TextDecoder
  });
  assert.equal(res.layoutsCount, 17);
  for (const [l, info] of Object.entries(res.summary)) {
    assert.equal(info.count, 600, `${l} should have 600 CEFR A1 core words`);
    assert.equal(info.glossCount, 17, `${l} should have 17 parallel glosses`);
  }
  assert.equal(res.missingI18n.length, 0, res.missingI18n.join(', '));
  assert.equal(res.hasZhL10, true);
});

test('SEO landing pages include FAQPage schema and core keywords', () => {
  const zhTw = read('lang/zh-tw/index.html');
  assert.match(zhTw, /中打練習/);
  assert.match(zhTw, /注音打字練習/);
  assert.match(zhTw, /"@type":"FAQPage"/);
  const en = read('lang/en/index.html');
  assert.match(en, /Typing Speed Test/);
  assert.match(en, /"@type":"FAQPage"/);
});
