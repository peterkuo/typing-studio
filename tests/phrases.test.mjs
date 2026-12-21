import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const page = read('index.html');
const scripts = page.match(/<script>([\s\S]*?)<\/script>/)[1];
const app = read('js/app.js');
const prompt = {classList:{add(){},remove(){}}};
const speech = [];
const api = runInNewContext([
  scripts.split('/* === js/share_cards.js')[0],
  read('js/travel_phrases.js'),
  app.slice(0, app.indexOf('function init()')),
  app.slice(app.indexOf('let _dictationPeekUntil'), app.indexOf('function renderGrowthTrendChart')),
  'speakText = recordSpeech; getWordDisplayGloss = () => "";',
  '({renderPrompt,getTravelPhrasesForLayout,buildArticleTypingData,state,KEYBOARD_LAYOUTS,I18N,UI_LANGUAGES,shouldMaskDictationChar})'
].join('\n'), {
  window:{}, navigator:{language:'en'}, document:{getElementById:id=>id==='prompt-words' || id==='prompt-lessons' ? prompt : null},
  requestAnimationFrame:()=>{}, recordSpeech:(word,lang)=>speech.push([word,lang]),
  localStorage:{getItem:()=>null}, structuredClone
});

test('all 18 interfaces expose the two-letter hint in both builds', () => {
  for (const html of [page,read('offline.html')]) {
    const select = html.split('id="dictation-mode-select"')[1].split('</select>')[0];
    assert.equal((select.match(/value="hint2" data-i18n="dictationHint2"/g)||[]).length,1);
  }
  assert.equal(api.UI_LANGUAGES.length,18);
  for (const {id} of api.UI_LANGUAGES) {
    assert.ok(api.I18N[id].dictationHint2 && api.I18N[id].modBalloonsDesc,id);
  }
  api.state.cursor = 0;
  api.state.options.dictationMode = 'hint2';
  assert.deepEqual([0,1,2,3].map(i=>api.shouldMaskDictationChar(i,i,4)),[false,false,true,true]);
});

test('Zhuyin and Korean count hints across syllables, reveal completed characters and speak once', () => {
  for (const [layout,word,lang,keys] of [
    ['zhuyin','打字','zh-TW',['ㄉㄚˇ','ㄗˋ']],
    ['ko_2set','한글','ko-KR',['ㅎㅏㄴ','ㄱㅡㄹ']]
  ]) {
    const {state} = api;
    let index = 0;
    const chars = keys.map((s,i) => ({c:word[i], codes:Array.from(s, sym=>({sym,targetIndex:index++}))}));
    state.wordItems = [{word,chars}];
    state.flatTargets = Array.from({length:index},()=>({wordIdx:0}));
    state.tab = 'words';
    state.cursor = 0;
    Object.assign(state.options,{keyboardLayout:layout,dictationMode:'hint2'});
    speech.length = 0;
    const render = () => {
      api.renderPrompt();
      return Array.from(prompt.innerHTML.matchAll(/id="pt-\d+"[^>]*>([^<]*)</g), m=>m[1]).join('');
    };
    assert.equal(render(),keys[0].slice(0,2)+'＿'.repeat(index-2));
    assert.ok(!prompt.innerHTML.includes('>'+word[0]+'<'));
    state.cursor = keys[0].length;
    assert.equal(render(),keys[0]+'＿'.repeat(keys[1].length));
    assert.ok(prompt.innerHTML.includes('>'+word[0]+'<'));
    state.options.dictationMode = 'off';
    assert.equal(render(),keys.join(''));
    assert.deepEqual(speech,[[word,lang]]);
  }
});

test('17 keyboards have 6 complete sets of 100 distinct phrases, including both Chinese layouts', () => {
  assert.equal(api.KEYBOARD_LAYOUTS.length,17);
  for (const {id} of api.KEYBOARD_LAYOUTS) {
    api.state.options.keyboardLayout = id;
    const get = cat => api.getTravelPhrasesForLayout(id,cat);
    const all = get('all');
    assert.equal(all.length,600,id);
    assert.equal(new Set(all.map(item=>item.text)).size,600,id);
    for (const cat of ['greet','cafe','trip','shop','hotel','daily']) {
      assert.equal(get(cat).length,100,id+' '+cat);
    }
    for (const item of all) {
      for (const value of [item.en,item.zh,item.text]) {
        assert.ok(value.trim() && !/@|\{[AB]\}/.test(value),id+' '+value);
      }
      const art = api.buildArticleTypingData(item.text,id);
      assert.ok(art.targets.length,id+' '+item.text);
      // Arabic tatweel (U+0640) is an elongation mark, not a letter to type.
      const missing = art.tokens.find(t=>!t.typable && /\p{L}/u.test(t.ch.replaceAll('\u0640','')));
      assert.ok(!missing,id+' '+item.text+' '+missing?.ch);
    }
  }
});
