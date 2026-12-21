import {createRequire} from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { readFileSync } from 'node:fs';
const read = f => readFileSync(new URL('../'+f, import.meta.url),'utf8');

test('one public GoatCounter visit, isolated from private URLs and offline use', () => {
  const entry = 'https://peterkuo.github.io/typing-studio/';
  const code = read('index.html').split('// Count public page visits only.')[1].split('// End page count.')[0].split('\n').slice(1).join('\n');
  function simulate(url, online = true, frame = false, src = code, referrer = '', type = 'navigate') {
    const hits = [], handlers = new Set();
    const document = {
      visibilityState: 'hidden', title: 'private', referrer,
      addEventListener: (_, fn) => handlers.add(fn),
      removeEventListener: (_, fn) => handlers.delete(fn)
    };
    const self = {};
    runInNewContext(src, {
      URL,
      location:new URL(url), navigator:{onLine:online}, window:{self,top:frame ? {} : self,performance:{getEntriesByType:()=>[{type}]}},
      document, fetch:(u,options) => { hits.push([new URL(u),options]); return Promise.reject(Error('blocked')); }
    });
    assert.equal(hits.length,0);
    document.visibilityState = 'visible';
    for (let i=0; i<2; i++) for (const fn of handlers) fn();
    return hits;
  }
  for (const suffix of ['?lang=ja&room=private#private','index.html']) {
    const hits = simulate(entry+suffix);
    assert.equal(hits.length,1);
    const [[u,options]] = hits;
    assert.equal(u.origin+u.pathname,'https://taione.goatcounter.com/count');
    assert.deepEqual([...u.searchParams.keys()],['p','t','rnd']);
    assert.equal(u.searchParams.get('p'),'/typing-studio/');
    assert.equal(u.searchParams.get('t'),'typing-studio');
    assert.equal(options.credentials,'omit');
    assert.equal(options.referrerPolicy,'origin');
  }
  for (const addr of ['file:///typing-studio/index.html','http://localhost/typing-studio/',
    'https://example.org/typing-studio/',entry+'other.html',entry+'offline.html',entry+'nested/']) {
    assert.equal(simulate(addr).length,0);
  }
  assert.equal(simulate(entry,false).length,0);
  assert.equal(simulate(entry,true,true).length,0);
  const { SEO_PAGES } = createRequire(import.meta.url)('../scripts/build_seo_pages.js');
  assert.equal(SEO_PAGES.length, 17);
  for (const {slug} of SEO_PAGES) {
    const html = read('lang/'+slug+'/index.html');
    assert.ok(!html.includes('gc.zgo.at') && !/<script[^>]+src=/.test(html));
    const src = html.split('<script>').at(-1).split('</script>')[0];
    const landing = entry + 'lang/' + slug + '/';
    for (const suffix of ['?room=private#private', 'index.html']) {
      const hits = simulate(landing+suffix,true,false,src);
      assert.equal(hits.length,1);
      const [[u,options]] = hits;
      assert.equal(u.origin+u.pathname,'https://taione.goatcounter.com/count');
      assert.deepEqual([...u.searchParams.keys()],['p','t','rnd']);
      assert.equal(u.searchParams.get('p'),'/typing-studio/lang/'+slug+'/');
      assert.equal(u.searchParams.get('t'),'typing-studio-'+slug);
      assert.equal(options.credentials,'omit');
      assert.equal(options.referrerPolicy,'origin');
      assert.equal(simulate(entry,true,false,code,landing+suffix).length,0);
      assert.equal(simulate(entry,true,false,code,landing+suffix,'reload').length,1);
    }
    assert.equal(simulate(landing,false,false,src).length,0);
    assert.equal(simulate(landing,true,true,src).length,0);
    assert.equal(simulate(entry,true,false,src).length,0);
    assert.equal(simulate(landing.replace('peterkuo','example'),true,false,src).length,0);
  }
});
