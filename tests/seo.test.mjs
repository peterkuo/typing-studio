import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {SEO_PAGES} from '../scripts/build_seo_pages.js';

const site = 'https://peterkuo.github.io/typing-studio/';
const read = f => readFileSync(new URL('../'+f,import.meta.url),'utf8');
const sitemap = read('sitemap.xml');
const entries = [...sitemap.matchAll(/<url>([\s\S]+?)<\/url>/g)].map(m=>m[1]);
const paths = entries.map(e=>e.match(/<loc>([^<]+)<\/loc>/)[1]);
const languages = [['x-default',site],...SEO_PAGES.map(p=>[p.hreflang,site+'lang/'+p.slug+'/'])];
const links = s => Array.from(s.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g),m=>[m[1],m[2]]);
const head = url => read(url.slice(site.length)+'index.html').split('</head>')[0];

test('each public page has a unique title, H1 and matching canonical and share metadata',()=>{
  assert.equal(new Set(paths).size,paths.length);
  const titles = new Set();
  for (const url of paths) {
    assert.ok(url.startsWith(site) && url.endsWith('/') && !/[?#]/.test(url),url);
    const html = read(url.slice(site.length)+'index.html');
    const meta = head(url);
    const title = meta.match(/<title>([^<]+)<\/title>/)?.[1];
    const desc = meta.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(desc && title && !titles.has(title),url);
    titles.add(title);
    assert.equal((html.match(/<h1\b/gi)||[]).length,1,url);
    assert.deepEqual(Array.from(meta.matchAll(/rel="canonical" href="([^"]+)"/g),m=>m[1]),[url]);
    assert.ok(meta.includes('property="og:url" content="'+url+'"'),url);
    for(const [name,value] of [['title',title],['description',desc],['image',site+'og-preview.jpg']]) {
      for(const key of ['og:','twitter:']) assert.ok(meta.includes('"'+key+name+'" content="'+value+'"'),url+' '+key+name);
    }
    for(const m of meta.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
    for(const m of html.split('<body')[1].split('<script>')[0].matchAll(/<a\b[^>]* href="([^"]+)"/g)){
      const target=new URL(m[1].replaceAll('&amp;','&'),url);
      if (!target.href.startsWith(site)) continue;
      const file=target.pathname.slice('/typing-studio/'.length);
      assert.ok(existsSync(new URL('../'+file+(target.pathname.endsWith('/')?'index.html':''),import.meta.url)),url+' '+file);
    }
  }
});

test('17 keyboard landing pages and the automatic homepage share one language map',()=>{
  assert.equal(languages.length,18);
  const jpeg=readFileSync(new URL('../og-preview.jpg',import.meta.url));
  // Skip EXIF data and thumbnails, then inspect the main JPEG frame.
  let pos=2;
  while(pos+9<jpeg.length && ![0xc0,0xc2].includes(jpeg[pos+1])) pos+=2+jpeg.readUInt16BE(pos+2);
  assert.ok(pos+9<jpeg.length);
  for(const [axis,offset] of [['width',7],['height',5]]) {
    assert.ok(head(site).includes('property="og:image:'+axis+'" content="'+jpeg.readUInt16BE(pos+offset)+'"'));
  }
  for(const [,url] of languages){
    assert.ok(paths.includes(url),url);
    assert.deepEqual(links(head(url)),languages);
    assert.deepEqual(links(entries[paths.indexOf(url)]),languages);
  }
  for(const page of SEO_PAGES) {
    const html=read('lang/'+page.slug+'/index.html');
    assert.ok(html.includes('lang="'+page.htmlLang+'"'));
    assert.ok(html.includes('?lang='+page.uiLang+'&amp;kb='+page.kb+'"'));
  }
});

test('students and teachers can reach the matching guide and About page',()=>{
  for (const zh of [true,false]){
    const slug=zh?'zh-tw':'en';
    const teacher='teachers/'+(zh?'zh-tw/':'');
    const landing=read('lang/'+slug+'/index.html');
    const lesson=read(teacher+'index.html');
    const about='https://peterkuo.github.io/webApps/about/'+(zh?'zh-tw/':'')+'typing-studio/';
    assert.ok(landing.includes(about) && lesson.includes(about));
    assert.ok(landing.includes('../../'+teacher) && lesson.includes('/lang/'+slug+'/'));
    assert.ok(paths.includes(site+teacher));
    assert.ok(read('index.html').includes(site+teacher));
    assert.ok(read('index.html').includes('href="'+new URL(about).pathname+'"'));
  }
  assert.ok(!read('offline.html').includes('<nav class="practice-resources">'));
});
