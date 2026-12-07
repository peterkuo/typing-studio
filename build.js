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

const jsFiles = ['js/i18n.js', 'js/keyboard.js', 'js/corpus.js', 'js/corpus_en.js', 'js/app.js'];
const combinedJs = jsFiles
  .map(f => `/* === ${f} === */\n` + fs.readFileSync(path.join(root, f), 'utf8'))
  .join('\n\n')
  .replace(/<\/script>/gi, '<\\/script>');

let out = templateHtml;

// 移除外部 CDN scripts 並內嵌編譯後的純靜態 Tailwind CSS + 自訂樣式
out = out.replace(
  /<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>[\s\S]*?<link rel="stylesheet" href="css\/style\.css">/,
  `<style>\n${twCss}\n\n${customCss}\n</style>`
);

// 內嵌全部本地 JS 模組
out = out.replace(
  /<script src="js\/i18n\.js"><\/script>[\s\S]*?<script src="js\/app\.js"><\/script>/,
  `<script>\n${combinedJs}\n</script>`
);

fs.writeFileSync(path.join(root, 'index.html'), out, 'utf8');

// 驗證零外部連線依賴
const extRefs = out.match(/https?:\/\/[^\s"'<>]+/g) || [];
console.log('Built 100% offline index.html! Size (KB):', (Buffer.byteLength(out, 'utf8') / 1024).toFixed(1));
console.log('External http(s) URLs remaining:', extRefs.length);
if (extRefs.length > 0) console.log('Remaining URLs:', extRefs);
