/**
 * 靜態可列印 17 國鍵盤十指指法圖（charts/*.svg + charts/index.html）
 * 與繁體中文十指盲打＆注音指法靜態教學頁（guide/index.html）自動產生器
 *
 * 100% 靜態 HTML + 向量 SVG，零外部依賴、不影響 offline.html 大小。
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function escXml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ZONE_PALETTE = {
  lp:    { fill: '#fef3c7', stroke: '#d97706', ink: '#78350f', zh: '左小指', en: 'L-Pinky' },
  lr:    { fill: '#dbeafe', stroke: '#2563eb', ink: '#1e3a8a', zh: '左無名', en: 'L-Ring' },
  lm:    { fill: '#ccfbf1', stroke: '#0d9488', ink: '#134e4a', zh: '左中指', en: 'L-Mid' },
  li:    { fill: '#dcfce7', stroke: '#16a34a', ink: '#14532d', zh: '左食指', en: 'L-Index' },
  ri:    { fill: '#ffe4e6', stroke: '#e11d48', ink: '#881337', zh: '右食指', en: 'R-Index' },
  rm:    { fill: '#cffafe', stroke: '#0891b2', ink: '#164e63', zh: '右中指', en: 'R-Mid' },
  rr:    { fill: '#e0e7ff', stroke: '#4f46e5', ink: '#312e81', zh: '右無名', en: 'R-Ring' },
  rp:    { fill: '#f3e8ff', stroke: '#9333ea', ink: '#581c87', zh: '右小指', en: 'R-Pinky' },
  thumb: { fill: '#e2e8f0', stroke: '#64748b', ink: '#334155', zh: '大拇指', en: 'Thumb' },
};

function loadKeyboardContext(rootDir) {
  const sandbox = {
    console,
    window: {},
    document: { getElementById: () => null, querySelectorAll: () => [] },
    navigator: { language: 'zh-TW', languages: ['zh-TW'] },
    Intl,
    TextEncoder,
    TextDecoder,
  };
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);
  const files = [
    'js/keyboard.js',
    'js/corpus_ko.js',
    'js/corpus_global_1.js',
    'js/corpus_global_2.js',
    'js/corpus_global_3.js',
    'js/corpus_global_4.js',
    'js/qr_encode.js',
  ];
  for (const f of files) {
    vm.runInContext(fs.readFileSync(path.join(rootDir, f), 'utf8'), ctx, { filename: f });
  }
  return vm.runInContext(`({
    KEY_ROWS,
    KO_CODE_TO_JAMO: typeof KO_CODE_TO_JAMO !== 'undefined' ? KO_CODE_TO_JAMO : {},
    KO_CODE_TO_SHIFT_JAMO: typeof KO_CODE_TO_SHIFT_JAMO !== 'undefined' ? KO_CODE_TO_SHIFT_JAMO : {},
    getGlobalPackByLayout: typeof getGlobalPackByLayout === 'function' ? getGlobalPackByLayout : () => null,
    isLatinLayout: typeof isLatinLayout === 'function' ? isLatinLayout : () => false,
    encodeQR: (typeof window !== 'undefined' && typeof window.QrEncode === 'function')
      ? window.QrEncode
      : (typeof encodeQR === 'function' ? encodeQR : null)
  })`, ctx);
}

function getKeyLabelsForPoster(k, layoutId, kbCtx) {
  if (k.wide) {
    return {
      main: layoutId === 'zhuyin' ? 'SPACE（一聲 / 空格）' : 'SPACE',
      sub: '',
      shift: '',
    };
  }
  const pack = kbCtx.getGlobalPackByLayout(layoutId);
  const overrides = pack && pack.keyOverrides ? pack.keyOverrides : null;
  if (pack && pack.nonLatinKeycaps) {
    const nativeCh = overrides && overrides[k.code];
    const shiftCh = pack.shiftKeyOverrides && pack.shiftKeyOverrides[k.code];
    return { main: nativeCh || k.en, sub: nativeCh ? k.en : '', shift: shiftCh || '' };
  }
  if (layoutId === 'ko_2set') {
    const jamo = kbCtx.KO_CODE_TO_JAMO[k.code] || '';
    const shiftJamo = kbCtx.KO_CODE_TO_SHIFT_JAMO[k.code] || '';
    return { main: jamo || k.en, sub: jamo ? k.en : '', shift: shiftJamo };
  }
  if (kbCtx.isLatinLayout(layoutId)) {
    const labelChar = (overrides && overrides[k.code])
      ? overrides[k.code]
      : (layoutId === 'es_qwerty' && k.code === 'Semicolon')
        ? 'Ñ'
        : k.en;
    const sub = layoutId === 'ja_romaji' && k.code === 'Minus'
      ? 'ー'
      : (labelChar.toLowerCase() !== k.en.toLowerCase() ? k.en : '');
    return { main: labelChar, sub, shift: '' };
  }
  // Zhuyin
  return { main: k.zh, sub: k.en, shift: '' };
}

function renderQrSvgGroup(url, x, y, size, encodeQR) {
  if (typeof encodeQR !== 'function') return '';
  try {
    const matrix = encodeQR(url, 'raw');
    if (!Array.isArray(matrix) || !matrix.length) return '';
    const n = matrix.length;
    const pad = 2;
    const cell = size / (n + pad * 2);
    let rects = `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>`;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c]) {
          const rx = (x + (c + pad) * cell).toFixed(2);
          const ry = (y + (r + pad) * cell).toFixed(2);
          const w = (cell + 0.08).toFixed(2);
          rects += `<rect x="${rx}" y="${ry}" width="${w}" height="${w}" fill="#0f172a"/>`;
        }
      }
    }
    return rects;
  } catch {
    return '';
  }
}

function buildChartSvg(page, kbCtx, siteBase) {
  const W = 1200;
  const H = 630;
  const keyW = 78;
  const keyH = 72;
  const gap = 8;
  const rowStartX = [56, 90, 114, 152];
  const rowStartY = 122;
  const targetUrl = `${siteBase}/?lang=${encodeURIComponent(page.uiLang)}&kb=${encodeURIComponent(page.kb)}`;
  const isZh = page.slug === 'zh-tw' || page.slug === 'zh-cn';

  let keysSvg = '';
  for (let r = 0; r < 4; r++) {
    const row = kbCtx.KEY_ROWS[r];
    const y = rowStartY + r * (keyH + gap);
    row.forEach((k, idx) => {
      const x = rowStartX[r] + idx * (keyW + gap);
      const pal = ZONE_PALETTE[k.zone] || ZONE_PALETTE.thumb;
      const { main, sub, shift } = getKeyLabelsForPoster(k, page.kb, kbCtx);
      const opacity = k.optional && !sub && !shift && page.kb === 'zhuyin' ? ' opacity="0.45"' : '';
      const mainSize = main.length > 2 ? 18 : (sub ? 25 : 27);
      const mainY = sub ? y + 36 : y + 44;

      keysSvg += `<g${opacity}>`;
      keysSvg += `<rect x="${x}" y="${y}" width="${keyW}" height="${keyH}" rx="12" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="${k.home ? 3 : 1.75}"/>`;
      if (shift) {
        keysSvg += `<text x="${x + keyW - 8}" y="${y + 18}" text-anchor="end" font-size="13" font-weight="700" fill="${pal.ink}" opacity="0.72">${escXml(shift)}</text>`;
      }
      keysSvg += `<text x="${x + keyW / 2}" y="${mainY}" text-anchor="middle" font-size="${mainSize}" font-weight="800" fill="${pal.ink}">${escXml(main)}</text>`;
      if (sub) {
        keysSvg += `<text x="${x + keyW / 2}" y="${y + 59}" text-anchor="middle" font-size="13" font-weight="700" fill="${pal.ink}" opacity="0.68">${escXml(sub)}</text>`;
      }
      if (k.home) {
        keysSvg += `<rect x="${x + keyW / 2 - 12}" y="${y + keyH - 8}" width="24" height="3.5" rx="2" fill="${pal.stroke}"/>`;
      }
      keysSvg += `</g>\n`;
    });
  }

  // Spacebar
  const spX = 330;
  const spY = rowStartY + 4 * (keyH + gap);
  const spW = 460;
  const spH = 54;
  const spPal = ZONE_PALETTE.thumb;
  const spLabel = page.kb === 'zhuyin' ? 'SPACE（一聲 / 空格）' : 'SPACE';
  keysSvg += `<g><rect x="${spX}" y="${spY}" width="${spW}" height="${spH}" rx="12" fill="${spPal.fill}" stroke="${spPal.stroke}" stroke-width="1.75"/>`;
  keysSvg += `<text x="${spX + spW / 2}" y="${spY + 33}" text-anchor="middle" font-size="16" font-weight="800" fill="${spPal.ink}">${escXml(spLabel)}</text></g>\n`;

  // Finger legend chips
  const zoneOrder = ['lp', 'lr', 'lm', 'li', 'thumb', 'ri', 'rm', 'rr', 'rp'];
  let legendSvg = '';
  const chipW = 104;
  const chipGap = 8;
  const legendStartX = 56;
  const legendY = 532;
  zoneOrder.forEach((z, idx) => {
    const pal = ZONE_PALETTE[z];
    const x = legendStartX + idx * (chipW + chipGap);
    const label = isZh ? pal.zh : pal.en;
    legendSvg += `<rect x="${x}" y="${legendY}" width="${chipW}" height="32" rx="8" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="1.5"/>`;
    legendSvg += `<text x="${x + chipW / 2}" y="${legendY + 21}" text-anchor="middle" font-size="13" font-weight="800" fill="${pal.ink}">${escXml(label)}</text>\n`;
  });

  // QR code in bottom-right
  const qrSvg = renderQrSvgGroup(targetUrl, W - 134, 494, 96, kbCtx.encodeQR);

  const heading = isZh
    ? `${page.flag} ${page.name} — 十指盲打鍵盤指法圖`
    : `${page.flag} ${page.name} — Touch Typing Finger Chart`;
  const subheading = isZh
    ? '基準定位鍵：左手 A S D F · 右手 J K L ;（粗框為 F / J 凸點定位鍵）｜免費無廣告 · 可自由列印教學使用'
    : 'Home Row: Left A S D F · Right J K L ; (Thick border = F / J bumps) · Free Printable Classroom Handout';

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${escXml(heading)}">
  <defs>
    <style>
      text { font-family: system-ui, -apple-system, "Segoe UI", "Noto Sans TC", "Noto Sans", sans-serif; }
    </style>
  </defs>
  <rect width="${W}" height="${H}" rx="20" fill="#f8fafc"/>
  <rect x="14" y="14" width="${W - 28}" height="${H - 28}" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>

  <text x="56" y="64" font-size="30" font-weight="900" fill="#0f172a">${escXml(heading)}</text>
  <text x="56" y="94" font-size="15" font-weight="600" fill="#475569">${escXml(subheading)}</text>
  <text x="${W - 56}" y="62" text-anchor="end" font-size="18" font-weight="800" fill="#0284c7">Typing Studio</text>
  <text x="${W - 56}" y="86" text-anchor="end" font-size="12" font-weight="600" fill="#64748b">17 Keyboards · 100% Free &amp; Offline</text>

  ${keysSvg}
  ${legendSvg}
  ${qrSvg}

  <text x="56" y="594" font-size="13" font-weight="600" fill="#64748b">Online &amp; Offline Practice: ${escXml(siteBase)}/   ·   MIT / Free for Classroom &amp; Home Printing</text>
</svg>
`;
}

function buildChartsIndexHtml(seoPages, siteBase) {
  const canonical = `${siteBase}/charts/`;
  const cardsHtml = seoPages.map((p, idx) => `
      <article class="chart-card" id="chart-${p.slug}">
        <div class="card-head">
          <h2>${escXml(p.flag)} ${escXml(p.name)}</h2>
          <span class="tag">${escXml(p.kb)}</span>
        </div>
        <a href="./${p.slug}.svg" target="_blank" rel="noopener noreferrer" class="preview-link" aria-label="Open ${escXml(p.name)} SVG chart">
          <img src="./${p.slug}.svg" alt="${escXml(p.name)} 十指盲打鍵盤指法圖 (Touch Typing Finger Chart)" width="1200" height="630" loading="${idx < 2 ? 'eager' : 'lazy'}">
        </a>
        <div class="card-actions">
          <a class="btn-dl" href="./${p.slug}.svg" download="typing-studio-${p.slug}-fingering-chart.svg">⬇️ 下載 SVG</a>
          <button type="button" class="btn-print" onclick="printSingleChart('${p.slug}')">🖨️ 列印 / 存 PDF</button>
          <a class="btn-go" href="../?lang=${encodeURIComponent(p.uiLang)}&amp;kb=${encodeURIComponent(p.kb)}">⌨️ 立即練習</a>
        </div>
      </article>`).join('\n');

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: '免費 17 國鍵盤十指盲打指法圖（可列印 SVG / PDF）— Typing Studio',
    description: '免費下載與列印 17 種世界鍵盤十指盲打指法圖，包含台灣大千注音、英文 QWERTY、日文、韓文、西班牙文、德文、法文、印地文、泰文等，附手指分色與 QR Code。',
    url: canonical,
    isAccessibleForFree: true,
    educationalUse: ['Classroom Handout', 'Touch Typing Practice'],
    inLanguage: ['zh-TW', 'en'],
    author: { '@type': 'Organization', name: 'TaiOne · Typing Studio' }
  });

  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>免費 17 國鍵盤十指指法圖下載與列印（注音、英文、日韓、德法西）｜Typing Studio</title>
  <meta name="description" content="免費下載與列印 17 種世界鍵盤十指盲打指法海報（SVG 向量圖 / A4 橫式列印 PDF）：台灣大千注音 41 鍵、英文 QWERTY、日文、韓文、德法西葡俄阿印泰越，手指分色清楚、免註冊、歡迎學校電腦教室免費印製發放。">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="免費 17 國鍵盤十指指法圖下載與列印（注音、英文、日韓、德法西）｜Typing Studio">
  <meta property="og:description" content="免費下載與列印 17 種世界鍵盤十指盲打指法海報（SVG 向量圖 / A4 橫式列印 PDF）：台灣大千注音 41 鍵、英文 QWERTY、日文、韓文、德法西葡俄阿印泰越，手指分色清楚、免註冊、歡迎學校電腦教室免費印製發放。">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="免費 17 國鍵盤十指指法圖下載與列印（注音、英文、日韓、德法西）｜Typing Studio">
  <meta name="twitter:description" content="免費下載與列印 17 種世界鍵盤十指盲打指法海報（SVG 向量圖 / A4 橫式列印 PDF）：台灣大千注音 41 鍵、英文 QWERTY、日文、韓文、德法西葡俄阿印泰越，手指分色清楚、免註冊、歡迎學校電腦教室免費印製發放。">
  <meta name="twitter:image" content="${siteBase}/og-preview.jpg">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteBase}/og-preview.jpg">
  <link rel="icon" type="image/svg+xml" href="../icon.svg">
  <script type="application/ld+json">${jsonLd}</script>
  <style>
    :root { --bg:#f8f7f3; --card:#ffffff; --text:#1e293b; --muted:#475569; --accent:#0284c7; --accent-h:#0369a1; --border:#e2e8f0; }
    @media (prefers-color-scheme: dark) {
      :root { --bg:#0f172a; --card:#1e293b; --text:#f1f5f9; --muted:#94a3b8; --accent:#38bdf8; --accent-h:#0ea5e9; --border:#334155; }
    }
    * { box-sizing: border-box; }
    body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", "Noto Sans TC", sans-serif; background:var(--bg); color:var(--text); line-height:1.6; }
    header { max-width: 1120px; margin: 0 auto; padding: 32px 20px 18px; }
    .nav-top { display:flex; flex-wrap:wrap; gap:10px; margin-bottom:16px; font-size:14px; font-weight:700; }
    .nav-top a { color:var(--accent); text-decoration:none; padding:6px 12px; border-radius:10px; border:1px solid var(--border); background:var(--card); }
    .nav-top a:hover { border-color:var(--accent); }
    h1 { margin:0 0 10px; font-size:clamp(24px, 3.6vw, 34px); line-height:1.25; }
    .lead { margin:0; color:var(--muted); max-width:760px; font-size:15px; }
    main { max-width: 1120px; margin: 0 auto; padding: 12px 20px 64px; display:grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 20px; }
    .chart-card { background:var(--card); border:1px solid var(--border); border-radius:18px; padding:16px; display:flex; flex-direction:column; gap:12px; box-shadow:0 6px 20px rgba(15,23,42,0.05); }
    .card-head { display:flex; align-items:center; justify-content:space-between; gap:8px; }
    .card-head h2 { margin:0; font-size:17px; }
    .tag { font-size:11px; font-family:ui-monospace, monospace; padding:2px 8px; border-radius:999px; background:rgba(2,132,199,0.12); color:var(--accent); font-weight:700; }
    .preview-link { display:block; border-radius:12px; overflow:hidden; border:1px solid var(--border); background:#fff; }
    .preview-link img { display:block; width:100%; height:auto; }
    .card-actions { display:flex; flex-wrap:wrap; gap:8px; margin-top:auto; }
    .card-actions a, .card-actions button { flex:1 1 auto; text-align:center; padding:8px 10px; border-radius:10px; font-size:13px; font-weight:700; text-decoration:none; cursor:pointer; border:1px solid var(--border); background:transparent; color:var(--text); }
    .card-actions .btn-go { background:var(--accent); border-color:var(--accent); color:#fff; }
    .card-actions .btn-go:hover { background:var(--accent-h); }
    .card-actions .btn-dl:hover, .card-actions .btn-print:hover { border-color:var(--accent); color:var(--accent); }
    @media print {
      @page { size: A4 landscape; margin: 8mm; }
      body { background:#fff; }
      header, .card-head, .card-actions { display:none !important; }
      main { display:block; padding:0; max-width:none; }
      .chart-card { border:none; box-shadow:none; padding:0; page-break-after:always; }
      body.print-single .chart-card { display:none !important; }
      body.print-single .chart-card.print-target { display:block !important; page-break-after:auto; }
      .preview-link { border:none; }
      .preview-link img { width:100%; max-height:190mm; object-fit:contain; }
    }
  </style>
</head>
<body>
  <header>
    <nav class="nav-top" aria-label="Breadcrumb">
      <a href="../teachers/zh-tw/">國小注音盲打教案</a>
      <a href="../">⌨️ 回到 Typing Studio 主練習台</a>
      <a href="../guide/">📖 十指盲打與注音指法教學</a>
      <a href="../lang/zh-tw/">🇹🇼 台灣注音打字入口</a>
    </nav>
    <h1>免費 17 國鍵盤十指盲打指法圖（可下載 SVG / 列印 A4 講義）</h1>
    <p class="lead">每張指法圖皆以高解析度向量 SVG 繪製，清楚標示 8 根手指＋大拇指負責色區、F / J 定位鍵凸點，並內嵌直達練習頁的 QR Code。歡迎學校電腦教室、老師與家長免費下載印製，無需註冊、零浮水印廣告。</p>
  </header>
  <main>
${cardsHtml}
  </main>
  <script>
    function printSingleChart(slug) {
      document.querySelectorAll('.chart-card').forEach(el => el.classList.remove('print-target'));
      const target = document.getElementById('chart-' + slug);
      if (target) {
        target.classList.add('print-target');
        document.body.classList.add('print-single');
        window.print();
        setTimeout(() => {
          document.body.classList.remove('print-single');
          target.classList.remove('print-target');
        }, 400);
      }
    }
  </script>
</body>
</html>
`;
}

function buildGuideHtml(siteBase) {
  const canonical = `${siteBase}/guide/`;
  const faqLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: '小朋友幾年級適合開始學注音與英文盲打？',
        acceptedAnswer: { '@type': 'Answer', text: '一般國小二至三年級（熟悉注音拼讀與基本 26 個英文字母後）即可開始。每天練習 10 分鐘、維持不低頭看鍵盤的習慣，通常 2 週內就能建立穩固的肌肉記憶。' }
      },
      {
        '@type': 'Question',
        name: '小朋友手比較小，按不到數字排的注音鍵怎麼辦？',
        acceptedAnswer: { '@type': 'Answer', text: 'Typing Studio 支援「41 鍵逐鍵自訂慣用手指」與「小手友善預設」，不用硬撐標準指法也能建立一致、不低頭的指法記憶。' }
      },
      {
        '@type': 'Question',
        name: '為什麼練注音盲打建議先用實體鍵位直讀，而不是直接開 Word 打字？',
        acceptedAnswer: { '@type': 'Answer', text: '初學者開一般文書軟體時容易被選字框、破音字與低頭找鍵盤打斷節奏；先用實體鍵位直讀練熟 41 鍵位置與聲母／介音／韻母順序，再切回真實輸入法會快非常多。' }
      }
    ]
  });
  const howToLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: '14 天學會十指盲打與台灣注音鍵盤指法',
    description: '適合台灣國小學生與初學者的十指盲打入門步驟，從 F/J 定位鍵、大千注音四區記憶法到詞彙實戰。',
    step: [
      { '@type': 'HowToStep', name: '第 1 步：放對 F 與 J 定位鍵', text: '雙手食指輕觸鍵盤上 F（ㄑ）與 J（ㄨ）的凸起橫線，其餘手指自然落於 A S D F 與 J K L ;，大拇指輕放空白鍵。' },
      { '@type': 'HowToStep', name: '第 2 步：不低頭看鍵盤，看螢幕浮動雙手提示', text: '眼睛全程看螢幕上的虛擬鍵盤與半透明浮動雙手，讓大腦直接連結「符號 → 手指動作」。' },
      { '@type': 'HowToStep', name: '第 3 步：用大千注音四區分指法練完第 1–10 課', text: '依序掌握左手聲母區、中間介音區、右手韻母區與數字排聲調鍵，再以第 10 課練習完整音節拼合。' },
      { '@type': 'HowToStep', name: '第 4 步：每天 10 分鐘詞彙實戰與弱鍵特訓', text: '切到「詞彙實戰」練習台灣常用詞頻與 CEFR A1 核心 600 詞，並用智慧弱鍵強化補齊最常按錯的鍵位。' }
    ]
  });

  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>正確十指盲打與注音指法教學｜國小中打練習入門指南 — Typing Studio</title>
  <meta name="description" content="免費完整圖解十指盲打指法教學：F/J 定位鍵姿勢、台灣大千注音 41 鍵四區分指記憶法、國小生練中打常見錯誤與 14 天不看鍵盤練習課表，附免費可列印注音與英文鍵盤指法圖。">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="正確十指盲打與注音指法教學｜國小中打練習入門指南 — Typing Studio">
  <meta property="og:description" content="免費完整圖解十指盲打指法教學：F/J 定位鍵姿勢、台灣大千注音 41 鍵四區分指記憶法、國小生練中打常見錯誤與 14 天不看鍵盤練習課表，附免費可列印注音與英文鍵盤指法圖。">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="正確十指盲打與注音指法教學｜國小中打練習入門指南 — Typing Studio">
  <meta name="twitter:description" content="免費完整圖解十指盲打指法教學：F/J 定位鍵姿勢、台灣大千注音 41 鍵四區分指記憶法、國小生練中打常見錯誤與 14 天不看鍵盤練習課表，附免費可列印注音與英文鍵盤指法圖。">
  <meta name="twitter:image" content="${siteBase}/og-preview.jpg">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteBase}/og-preview.jpg">
  <link rel="icon" type="image/svg+xml" href="../icon.svg">
  <script type="application/ld+json">${howToLd}</script>
  <script type="application/ld+json">${faqLd}</script>
  <style>
    :root { --bg:#f8f7f3; --card:#ffffff; --text:#1e293b; --muted:#475569; --accent:#0284c7; --accent-h:#0369a1; --border:#e2e8f0; --soft:#f1f5f9; }
    @media (prefers-color-scheme: dark) {
      :root { --bg:#0f172a; --card:#1e293b; --text:#f1f5f9; --muted:#94a3b8; --accent:#38bdf8; --accent-h:#0ea5e9; --border:#334155; --soft:#0f172a; }
    }
    * { box-sizing: border-box; }
    body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", "Noto Sans TC", sans-serif; background:var(--bg); color:var(--text); line-height:1.75; }
    main { max-width: 860px; margin: 0 auto; padding: 32px 20px 64px; }
    .nav-top { display:flex; flex-wrap:wrap; gap:10px; margin-bottom:18px; font-size:14px; font-weight:700; }
    .nav-top a { color:var(--accent); text-decoration:none; padding:6px 12px; border-radius:10px; border:1px solid var(--border); background:var(--card); }
    article { background:var(--card); border:1px solid var(--border); border-radius:22px; padding:32px 28px; box-shadow:0 8px 28px rgba(15,23,42,0.06); }
    h1 { margin:0 0 12px; font-size:clamp(24px, 4vw, 34px); line-height:1.3; }
    h2 { margin:30px 0 12px; font-size:21px; padding-bottom:6px; border-bottom:1px solid var(--border); }
    p { margin:0 0 14px; color:var(--text); }
    .lead { color:var(--muted); font-size:16px; }
    .cta-row { display:flex; flex-wrap:wrap; gap:10px; margin:20px 0 26px; }
    .btn-primary { display:inline-block; padding:12px 20px; border-radius:12px; background:var(--accent); color:#fff; font-weight:700; text-decoration:none; }
    .btn-primary:hover { background:var(--accent-h); }
    .btn-sub { display:inline-block; padding:11px 16px; border-radius:12px; border:1px solid var(--border); color:var(--text); font-weight:700; text-decoration:none; }
    .btn-sub:hover { border-color:var(--accent); color:var(--accent); }
    figure { margin:18px 0 22px; padding:12px; border:1px solid var(--border); border-radius:14px; background:var(--soft); }
    figure img { display:block; width:100%; height:auto; border-radius:8px; background:#fff; }
    figcaption { margin-top:8px; font-size:13px; color:var(--muted); display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; }
    figcaption a { color:var(--accent); font-weight:700; text-decoration:none; }
    table { width:100%; border-collapse:collapse; margin:14px 0 20px; font-size:14px; }
    th, td { border:1px solid var(--border); padding:10px 12px; text-align:left; }
    th { background:var(--soft); }
    ul { padding-inline-start:20px; }
    li { margin-bottom:8px; }
    details { border:1px solid var(--border); border-radius:12px; padding:12px 14px; margin-bottom:10px; }
    summary { font-weight:700; cursor:pointer; }
    details p { margin:8px 0 0; color:var(--muted); font-size:14px; }
  </style>
</head>
<body>
  <main>
    <nav class="nav-top" aria-label="Breadcrumb">
      <a href="../teachers/zh-tw/">國小注音盲打教案</a>
      <a href="../">⌨️ 開啟 Typing Studio</a>
      <a href="../charts/">🖼️ 17 國可列印鍵盤指法圖</a>
      <a href="../lang/zh-tw/">🇹🇼 台灣注音入口</a>
    </nav>
    <article>
      <h1>正確十指盲打與注音指法教學：從零學會不看鍵盤打字</h1>
      <p class="lead">這份指南專為台灣國小學生、家長與初學者設計。只要從第一天建立「看螢幕、不低頭」的十指分工習慣，不論中文注音打字或英文打字都能事半功倍。</p>
      <div class="cta-row">
        <a class="btn-primary" href="../?lang=zh-TW&amp;kb=zhuyin">▶ 立即免費練習注音盲打</a>
        <a class="btn-sub" href="../?lang=zh-TW&amp;kb=en_qwerty">🇺🇸 開始英文十指盲打</a>
        <a class="btn-sub" href="../?lang=zh-TW&amp;kb=zhuyin&amp;timed=60">⏱️ 1 分鐘測打字速度</a>
      </div>

      <h2>1. 為什麼要從第一天就練「盲打」？</h2>
      <ul>
        <li><strong>不再「一指神功」與抬頭低頭循環</strong>：低頭找鍵、抬頭看螢幕選字會把專注力切得支離破碎，盲打讓思考直接變成文字。</li>
        <li><strong>中打與英打共用同一套手指地圖</strong>：熟練 F / J 定位與 8 指分工後，切換注音、英文甚至日韓外語鍵盤都能快速上手。</li>
        <li><strong>避免養成難改的壞習慣</strong>：一開始慢一點沒關係，先把手指分工做對，速度自然會在一兩週內倍增。</li>
      </ul>

      <h2>2. 十指基準鍵位（Home Row）與正確坐姿</h2>
      <p>閉上眼睛用左右手食指摸鍵盤中間排，你會摸到 <strong>F（ㄑ）</strong> 與 <strong>J（ㄨ）</strong> 上各有一條小小凸起橫線——這就是盲打的「回家座標」。</p>
      <ul>
        <li>左手四指自然輕放：<strong>A（ㄇ）小指、S（ㄋ）無名指、D（ㄎ）中指、F（ㄑ）食指</strong>。</li>
        <li>右手四指自然輕放：<strong>J（ㄨ）食指、K（ㄜ）中指、L（ㄠ）無名指、;（ㄤ）小指</strong>。</li>
        <li>雙手大拇指輕靠在 <strong>Space 空白鍵</strong>（注音一聲與英文空格）。</li>
        <li>按完上下排任意按鍵後，該手指立刻「滑回基準排」，不要整隻手掌漂移離開定位鍵。</li>
      </ul>

      <h2>3. 台灣大千注音 41 鍵「四區分指記憶法」</h2>
      <p>大千注音鍵盤其實非常有規律——由左到右大致按照「<strong>聲母 → 介音 → 韻母</strong>」排列，聲調則集中在數字排：</p>
      <ul>
        <li><strong>左手區（聲母為主）</strong>：ㄅㄆㄇㄈ、ㄉㄊㄋㄌ、ㄍㄎㄏ、ㄐㄑㄒ、ㄓㄔㄕㄖ，以及最左數字排的 <strong>3（三聲 ˇ）</strong> 與 <strong>4（四聲 ˋ）</strong>。</li>
        <li><strong>中央區（介音與平舌音）</strong>：<strong>U（ㄧ）、J（ㄨ）、M（ㄩ）</strong>剛好垂直排成一列，由右手食指負責！</li>
        <li><strong>右手區（韻母與聲調）</strong>：ㄚㄛㄜㄝ、ㄞㄟㄠㄡ、ㄢㄣㄤㄥ、ㄦ，加上數字排 <strong>6（二聲 ˊ）</strong> 與 <strong>7（輕聲 ˙）</strong>。</li>
      </ul>

      <figure>
        <img src="../charts/zh-tw.svg" alt="台灣大千注音 41 鍵十指盲打指法圖" width="1200" height="630">
        <figcaption>
          <span>台灣大千注音十指指法圖（顏色對應各負責手指）</span>
          <a href="../charts/zh-tw.svg" download="typing-studio-zh-tw-fingering-chart.svg">⬇️ 下載高清 SVG（可列印 A4）</a>
        </figcaption>
      </figure>

      <figure>
        <img src="../charts/en.svg" alt="英文 QWERTY 十指盲打指法圖" width="1200" height="630">
        <figcaption>
          <span>英文 QWERTY 十指指法圖（與注音完全共用同一套基準定位）</span>
          <a href="../charts/en.svg" download="typing-studio-en-fingering-chart.svg">⬇️ 下載高清 SVG（可列印 A4）</a>
        </figcaption>
      </figure>

      <h2>4. 國小生與初學者 14 天練習課表（每天 10 分鐘）</h2>
      <table>
        <thead>
          <tr><th>階段</th><th>練習內容</th><th>過關目標</th></tr>
        </thead>
        <tbody>
          <tr><td>第 1–3 天</td><td>課程第 1～4 課（基準排與基本聲母）</td><td>眼睛全程看螢幕浮動雙手，不低頭、正確率達 90%</td></tr>
          <tr><td>第 4–7 天</td><td>課程第 5～9 課（上下排、韻母與聲調鍵）</td><td>熟悉 41 鍵位置，錯誤鍵開「弱點特訓」補齊</td></tr>
          <tr><td>第 8–10 天</td><td>注音第 10 課「音節拼合過渡」＋ 國小基礎詞庫</td><td>流暢連打「聲母＋介音＋韻母＋聲調」不卡頓</td></tr>
          <tr><td>第 11–14 天</td><td>詞彙實戰（台灣常用詞頻 / 核心 600 詞）＋ 1 分鐘測速</td><td>盲打正確率維持 95% 以上，穩定累積每分鐘字數</td></tr>
        </tbody>
      </table>

      <h2>5. 家長與資訊老師常見問題</h2>
      <details open>
        <summary>小朋友手比較小，按不到數字排的注音鍵怎麼辦？</summary>
        <p>Typing Studio 支援「41 鍵逐鍵自訂慣用手指」與小手友善模式，點右上角「設定」即可調整成最適合孩子手型的分工，重點是保持固定分工、不低頭找鍵。</p>
      </details>
      <details>
        <summary>學校電腦教室沒有網路可以用嗎？</summary>
        <p>可以。在 Typing Studio 主頁按 <code>Ctrl+S</code>（或點右上角 <code>?</code> → 下載離線單檔 HTML），就能存成單一離線檔放進隨身碟或教室公用槽，完全斷網也能跑完所有課程、詞庫與作業批改。</p>
      </details>
      <details>
        <summary>有其他國家（日文、韓文、德文、法文、西班牙文）的指法圖嗎？</summary>
        <p>有！我們免費提供全部 17 種世界鍵盤的高清可列印指法圖，請直接前往 <a href="../charts/">17 國鍵盤指法圖總覽頁</a> 免費下載或列印。</p>
      </details>
    </article>
  </main>
</body>
</html>
`;
}

function buildChartsAndGuide(rootDir, seoPages, siteBase) {
  const kbCtx = loadKeyboardContext(rootDir);
  const chartsDir = path.join(rootDir, 'charts');
  const guideDir = path.join(rootDir, 'guide');
  fs.mkdirSync(chartsDir, { recursive: true });
  fs.mkdirSync(guideDir, { recursive: true });

  for (const page of seoPages) {
    const svg = buildChartSvg(page, kbCtx, siteBase);
    fs.writeFileSync(path.join(chartsDir, `${page.slug}.svg`), svg, 'utf8');
  }
  fs.writeFileSync(path.join(chartsDir, 'index.html'), buildChartsIndexHtml(seoPages, siteBase), 'utf8');
  fs.writeFileSync(path.join(guideDir, 'index.html'), buildGuideHtml(siteBase), 'utf8');
  console.log(`Generated ${seoPages.length} printable SVG keyboard charts (charts/) + guide/index.html`);
}

module.exports = { buildChartsAndGuide };
