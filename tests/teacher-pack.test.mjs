import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = (path, encoding = 'utf8') => readFileSync(new URL('../' + path, import.meta.url), encoding);
const page = read('teachers/zh-tw/index.html');

test('teacher pack links preserve the English guide and open Traditional Zhuyin', () => {
  assert.ok(read('teachers/index.html').includes('href="./zh-tw/"'));
  assert.ok(read('lang/zh-tw/index.html').includes('href="../../teachers/zh-tw/"'));
  assert.ok(page.includes('href="../" lang="en"'));
  assert.ok(page.includes('href="../../?lang=zh-TW&amp;kb=zhuyin"'));
  const url = 'https://peterkuo.github.io/typing-studio/teachers/zh-tw/';
  assert.ok(page.includes('rel="canonical" href="' + url + '"'));
  assert.equal(read('sitemap.xml').split('<loc>' + url + '</loc>').length, 2);
});

test('teacher pack includes the complete lesson, schedule and offline chart', () => {
  assert.deepEqual([...page.matchAll(/(\d\d–\d\d) 分/g)].map(m => m[1]),
    ['00–05', '05–12', '12–25', '25–35', '35–40']);
  assert.deepEqual([...page.matchAll(/<b>(\d\d)<\/b>/g)].map(m => Number(m[1])),
    Array.from({length: 14}, (_, i) => i + 1));
  assert.ok(page.includes('src="data:image/svg+xml;base64,' + read('charts/zh-tw.svg', 'base64') + '"'));
  for (const href of ['index.html', '../../offline.html', '../../charts/zh-tw.svg']) {
    assert.ok(page.includes('href="' + href + '" download='));
  }
  assert.doesNotMatch(page, /<form|<script[^>]+src=|goatcounter|fetch\(|sendBeacon|\{\{/i);
});
