import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {runInNewContext} from 'node:vm';
import {fixedPage,versionOf} from '../tools/history.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url),'utf8').replaceAll('\r\n','\n');
const web = read('index.html');
const file = read('offline.html');

test('web embeds exactly the clean offline build, independent of runtime data', () => {
  const encoded = web.match(/id="offlineBytes">([^<]+)<\/script>/)[1];
  assert.ok(gunzipSync(Buffer.from(encoded,'base64')).toString() === file);
  assert.ok(fixedPage(read,read('LICENSE'),{download:true}) === file);
  const version = versionOf(read('js/app.js'));
  assert.equal(versionOf(read('version.js')),version);
  assert.equal(versionOf(file),version);
  assert.equal(versionOf(web),version);
  assert.ok(web.includes('href="./offline.html" download="typingStudio-'+version+'.html"'));
  assert.ok(!/offlineBytes|downloadOffline|versions\.js|goatcounter\.com|serviceWorker|new WebSocket|wss:\/\/|window\.open\(|\bfetch\(|<script[^>]+src=/.test(file));
  assert.ok(file.includes("default-src 'none'") && file.includes('v.localService'));
  assert.ok(file.includes('offline:typingStudio:'+version+':'));
  for (const source of ['LICENSE','THIRD_PARTY_LICENSES.md','THIRD_PARTY.txt']) {
    const escaped=read(source).trim().replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/[ \t]+$/gm,'');
    assert.ok(file.includes(escaped),source);
  }
  assert.ok(file.includes('Copyright (c) 2026 TaiOne') && file.includes('Copyright (c) 2026 peterkuo'));
});

test('save shortcuts run only on plain Ctrl or Meta plus S, ignoring key repeat',()=>{
  let handle, clicks=0;
  const link={addEventListener(){},click(){clicks++}};
  runInNewContext(read('js/download.js'),{
    document:{documentElement:{lang:'en'},getElementById:id=>id==='downloadOffline'?link:{}},
    window:{addEventListener(type,fn){if(type==='keydown')handle=fn}},
    MutationObserver:class {observe(){}}
  });
  for (const [mods,prevented,count] of [
    [{},false,0],[{ctrlKey:true},true,1],[{metaKey:true},true,2],
    [{ctrlKey:true,repeat:true},true,2],[{ctrlKey:true,shiftKey:true},false,2],
    [{metaKey:true,altKey:true},false,2],[{ctrlKey:true,metaKey:true},false,2],
    [{ctrlKey:true,key:'x',code:'KeyX'},false,2],[{metaKey:true,isComposing:true},false,2]
  ]){
    let stopped=false;
    handle({key:'s',code:'KeyS',preventDefault(){stopped=true},stopPropagation(){},...mods});
    assert.equal(stopped,prevented);
    assert.equal(clicks,count);
  }
});

test('Bengali covers English keys and dynamic parameters, including fingers and ranks',()=>{
  const {bn,en}=runInNewContext(read('js/i18n.js')+'\n'+read('js/i18n_bn.js')+'\nI18N');
  assert.deepEqual(Object.keys(bn).sort(),Object.keys(en).sort());
  const params=t=>Array.from(String(t).matchAll(/\{\w+\}/g),m=>m[0]).sort();
  for (const key of Object.keys(en)) {
    assert.ok(bn[key],key);
    assert.deepEqual(params(bn[key]),params(en[key]),key);
  }
  assert.deepEqual(Object.keys(bn.fingers),Object.keys(en.fingers));
  assert.equal(bn.gamifyTitles.length,en.gamifyTitles.length);
});

test('all 18 interface names agree with directory, Apple title source and cached manifests',()=>{
  const names=JSON.parse(read('tools/directory-names.json'));
  const home=runInNewContext(read('js/i18n.js')+'\nhomeNames');
  assert.equal(Object.keys(names).length,18);
  assert.notEqual(names['zh-TW'],names['zh-CN']);
  assert.match(names.bn,/\p{Script=Bengali}/u);
  for(const [lang,title] of Object.entries(names)) {
    const path=lang==='en'?'manifest.json':'manifest-'+lang+'.webmanifest';
    const m=JSON.parse(read(path));
    assert.equal(home[lang],title);
    assert.ok(title.trim() && !/^typingStudio$/i.test(title.trim()),lang);
    assert.deepEqual([m.name,m.short_name,m.lang,m.dir],[title,title,lang,lang==='ar'?'rtl':'ltr']);
    assert.ok(read('sw.js').includes('./'+path));
  }
});
