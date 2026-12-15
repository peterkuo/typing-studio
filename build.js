/**
 * 打包腳本：將 src/index.template.html + css/tailwind.min.css + css/style.css + js/*.js
 * 合併為 100% 離線、零外部 CDN 依賴的單一 index.html（供 GitHub Pages 與 Ctrl+S 另存新檔離線使用）
 */
const fs = require('fs');
const path = require('path');

const root = __dirname;
const templateHtml = fs.readFileSync(path.join(root, 'src/index.template.html'), 'utf8');
const twCss = fs.readFileSync(path.join(root, 'css/tailwind.min.css'), 'utf8');
const customCss = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8')
  .replace(/@import\s+url\([^)]+\);\s*/g, ''); // 移除外部 Google Fonts 連線，離線零等待

const jsFiles = ['js/i18n.js', 'js/keyboard.js', 'js/corpus.js', 'js/corpus_en.js', 'js/corpus_ja.js', 'js/corpus_ko.js', 'js/corpus_es.js', 'js/corpus_global_1.js', 'js/corpus_global_2.js', 'js/corpus_global_3.js', 'js/corpus_global_4.js', 'js/i18n_global_full.js', 'js/gloss_matrix.js', 'js/teacher.js', 'js/share_cards.js', 'js/gamify_plugins.js', 'js/gamify_pets.js', 'js/multiplayer.js', 'js/travel_phrases.js', 'js/app.js'];
const combinedJs = jsFiles
  .map(f => `/* === ${f} === */\n` + fs.readFileSync(path.join(root, f), 'utf8'))
  .join('\n\n')
  .replace(/<\/script>/gi, '<\\/script>');

let out = templateHtml;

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
  Typing Studio — Offline Standalone Edition
  Source Code: Copyright (c) 2026 peterkuo, licensed under MIT License.
  Project & Full Source: https://github.com/peterkuo/typing-studio

  Bundled Third-Party Corpora & Libraries (governed by their original licenses):
  - Tailwind CSS: MIT License (Tailwind Labs, Inc.)
  - libchewing-data (tsi.csv): Copyright (c) 2025 libchewing Core Team, LGPL-2.1-or-later
  - CC-CEDICT (via ivankra/tocfl): CC BY-SA 4.0
  - FrequencyWords (OpenSubtitles 2018): CC BY-SA 4.0
  - NAER TBCL (國家教育研究院 臺灣華語文能力基準) & Taiwan 108 6K Reference Vocabulary
  - ECDICT: MIT License (skywind3000) | OpenCC: Apache-2.0 (BYVoid)
  - Facebook Research MUSE Bilingual Dictionaries: CC BY-NC 4.0
  See THIRD_PARTY_LICENSES.md in the repository for complete notices.
-->\n`;

out = out.replace('<!DOCTYPE html>', () => `<!DOCTYPE html>\n${licenseBanner}`);

// 驗證打包後的單檔內嵌 JS 100% 語法正確（防止打包過程誤傷任何字元）
const vm = require('vm');
const scriptMatch = out.match(/<script>([\s\S]*)<\/script>/);
if (!scriptMatch) throw new Error('Build verification failed: <script> block missing in index.html');
new vm.Script(scriptMatch[1]);

fs.writeFileSync(path.join(root, 'index.html'), out, 'utf8');

// 驗證零外部連線依賴
const extRefs = out.match(/https?:\/\/[^\s"'<>]+/g) || [];
console.log('Built 100% offline index.html! Size (KB):', (Buffer.byteLength(out, 'utf8') / 1024).toFixed(1));
console.log('External http(s) URLs remaining:', extRefs.length);
if (extRefs.length > 0) console.log('Remaining URLs:', extRefs);

// 同步產出 17 國多語系 SEO 入口頁 + sitemap.xml + robots.txt
const { buildSeoAssets } = require('./scripts/build_seo_pages');
buildSeoAssets(root);
