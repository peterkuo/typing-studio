/**
 * 打包腳本：將 src/index.template.html + css/tailwind.min.css + css/style.css + js/*.js
 * 產生網頁 index.html 與無統計、無更新的獨立下載檔 offline.html
 */
const fs = require('fs');
const path = require('path');

const root = __dirname;
const templateHtml = fs.readFileSync(path.join(root, 'src/index.template.html'), 'utf8');
const twCss = fs.readFileSync(path.join(root, 'css/tailwind.min.css'), 'utf8');
const customCss = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8')
  .replace(/@import\s+url\([^)]+\);\s*/g, ''); // 移除外部 Google Fonts 連線，離線零等待

const jsFiles = ['js/i18n.js', 'js/i18n_bn.js', 'js/keyboard.js', 'js/corpus.js', 'js/corpus_en.js', 'js/corpus_ja.js', 'js/corpus_ko.js', 'js/corpus_es.js', 'js/corpus_global_1.js', 'js/corpus_global_2.js', 'js/corpus_global_3.js', 'js/corpus_global_4.js', 'js/i18n_global_full.js', 'js/gloss_matrix.js', 'js/qr_encode.js', 'js/teacher.js', 'js/core_world_vocab_levels.js', 'js/core_world_vocab.js', 'js/share_cards.js', 'js/gamify_plugins.js', 'js/gamify_pets.js', 'js/multiplayer.js', 'js/travel_phrases.js', 'js/app.js'];
const { buildSeoAssets, pageViewScript, buildHreflangLinks } = require('./scripts/build_seo_pages');
const combinedJs = jsFiles
  .map(f => `/* === ${f} === */\n` + fs.readFileSync(path.join(root, f), 'utf8'))
  .join('\n\n')
  .replace('/* __PAGE_VIEW__ */', () => pageViewScript())
  .replace(/<\/script>/gi, '<\\/script>');

let out = templateHtml.replace('  <!-- language-alternates -->', buildHreflangLinks);

// 移除外部 CDN scripts 並內嵌編譯後的純靜態 Tailwind CSS + 自訂樣式（使用箭頭函式避免 $' / $& 等 replace 特殊字元損壞內容）
out = out.replace(
  /<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>[\s\S]*?<link rel="stylesheet" href="css\/style\.css">/,
  () => `<style>\n${twCss}\n\n${customCss}\n</style>`
);

// 內嵌全部本地 JS 模組（使用箭頭函式避免 JS 內的 '$' 字串觸發 String.replace 特殊取代語法）
out = out.replace(
  /<script src="js\/i18n\.js"><\/script>[\s\S]*?<script src="js\/app\.js"><\/script>/,
  () => `<script>\n${combinedJs}\n</script>`
);

// 在單檔開頭嵌入著作權與第三方語料授權聲明（確保 Ctrl+S 離線散佈時符合 LGPL-2.1 / CC BY-SA 4.0 / MIT 標示義務）
const licenseBanner = `<!--
  Typing Studio — TaiOne
  Original code: Copyright (c) 2026 peterkuo and TaiOne, licensed under MIT License.
  Project & Full Source: https://github.com/peterkuo/typing-studio

  Bundled Third-Party Corpora & Libraries (governed by their original licenses):
  - Tailwind CSS: MIT License (Tailwind Labs, Inc.)
  - libchewing-data (tsi.csv): Copyright (c) 2025 libchewing Core Team, LGPL-2.1-or-later
  - CC-CEDICT (via ivankra/tocfl): CC BY-SA 4.0
  - FrequencyWords (OpenSubtitles 2018): CC BY-SA 4.0
  - NAER TBCL (國家教育研究院 臺灣華語文能力基準)
  - CEEC 高中英文參考詞彙表 (111 學年度起適用) pp. 53–103. Non-profit use with attribution. Levels checked against EngTW.
    Profit-making use requires prior written permission from the CEEC Foundation.
  - ECDICT: MIT License (skywind3000) | OpenCC: Apache-2.0 (BYVoid)
  - Facebook Research MUSE bilingual dictionaries. Project license: CC BY-NC 4.0.
  See THIRD_PARTY_LICENSES.md in the repository for complete notices.
-->\n`;

out = out.replace('<!DOCTYPE html>', () => `<!DOCTYPE html>\n${licenseBanner}`);

// 驗證打包後的單檔內嵌 JS 100% 語法正確（防止打包過程誤傷任何字元）
const vm = require('vm');
const scriptMatch = out.match(/<script>([\s\S]*)<\/script>/);
if (!scriptMatch) throw new Error('Build verification failed: <script> block missing in index.html');
new vm.Script(scriptMatch[1]);

// Build the clean file before embedding the web-only download controls and payload.
const { fixedPage, versionOf, noticeText } = require('./tools/history.mjs');
const readSource = file => fs.readFileSync(path.join(root, file), 'utf8').replaceAll('\r\n', '\n');
const version = versionOf(out);
if (!out.includes('__LICENSE_TEXT__')) throw Error('Missing license panel');
out = out.replace('__LICENSE_TEXT__', () => noticeText(readSource, readSource('LICENSE')));
out = out.replace('__RELEASE__', version).replaceAll('\r\n', '\n');
const offline = fixedPage(file => file === 'index.html' ? out : readSource(file), readSource('LICENSE'), {download:true});
new vm.Script(offline.match(/<script>([\s\S]*?)<\/script>/)[1]);
const download = readSource('js/download.js');
new vm.Script(download);
const payload = require('node:zlib').gzipSync(offline, {level:9}).toString('base64');
out = out.replace('</body>', () => [
  '<!-- web-only -->',
  '<script type="application/octet-stream" id="offlineBytes">' + payload + '</script>',
  '<script>' + download + '</script>',
  '<!-- /web-only --></body>'
].join('\n'));
fs.writeFileSync(path.join(root, 'offline.html'), offline);
fs.writeFileSync(path.join(root, 'index.html'), out);
// 共用驗收工具從根目錄讀取版號。單檔本身仍以 js/app.js 為來源。
fs.writeFileSync(path.join(root, 'version.js'), `const APP_VERSION = '${version}';\n`);
console.log('Built', version, 'index.html and offline.html', Buffer.byteLength(offline), 'offline bytes');

// 同步產出 17 國多語系 SEO 入口頁 + sitemap.xml + robots.txt
buildSeoAssets(root);
