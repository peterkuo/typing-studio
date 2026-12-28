/**
 * Static SEO / GEO high-intent task landing pages for global teachers & foreign-language keyboard learners:
 * - teachers/index.html
 * - learn-korean-keyboard/index.html
 * - learn-japanese-keyboard/index.html
 * - learn-zhuyin-keyboard/index.html
 *
 * 100% static HTML with HowTo + FAQPage JSON-LD, embedded local SVG charts (../charts/*.svg),
 * zero external dependencies, and zero impact on offline.html size.
 */
const fs = require('fs');
const path = require('path');

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SHARED_CSS = `
    :root { --bg:#f8fafc; --card:#fff; --ink:#0f172a; --muted:#475569; --line:#e2e8f0; --accent:#136957; --accent-soft:#ecfdf5; }
    * { box-sizing:border-box; }
    body { margin:0; font:16px/1.75 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; background:var(--bg); color:var(--ink); }
    main { max-width:900px; margin:0 auto; padding:24px 18px 64px; }
    nav.crumb { display:flex; flex-wrap:wrap; gap:10px; font-size:14px; margin-bottom:18px; }
    nav.crumb a { color:var(--accent); text-decoration:none; font-weight:600; }
    nav.crumb a:hover { text-decoration:underline; }
    article { background:var(--card); border:1px solid var(--line); border-radius:20px; padding:28px 26px; box-shadow:0 8px 24px rgba(15,23,42,.04); }
    .badge { display:inline-block; background:var(--accent-soft); color:var(--accent); border:1px solid #a7f3d0; border-radius:999px; padding:3px 12px; font-size:12.5px; font-weight:700; margin-bottom:10px; }
    h1 { margin:0 0 12px; font-size:clamp(24px,4vw,34px); line-height:1.25; letter-spacing:-.02em; }
    .lead { margin:0 0 20px; color:var(--muted); font-size:16.5px; }
    .cta-row { display:flex; flex-wrap:wrap; gap:10px; margin:0 0 24px; }
    .btn { display:inline-flex; align-items:center; gap:6px; padding:11px 18px; border-radius:12px; font-weight:700; font-size:15px; text-decoration:none; }
    .btn-primary { background:var(--accent); color:#fff; }
    .btn-primary:hover { background:#0f5344; }
    .btn-ghost { background:#f1f5f9; color:var(--ink); border:1px solid var(--line); }
    .btn-ghost:hover { border-color:var(--accent); color:var(--accent); }
    h2 { margin:28px 0 10px; font-size:21px; border-bottom:1px solid var(--line); padding-bottom:6px; }
    p { margin:0 0 12px; }
    ul,ol { margin:0 0 14px; padding-left:22px; }
    li { margin-bottom:6px; }
    figure { margin:18px 0 22px; background:#f8fafc; border:1px solid var(--line); border-radius:14px; padding:12px; }
    figure img { width:100%; height:auto; display:block; border-radius:8px; }
    figcaption { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-top:10px; font-size:13.5px; color:var(--muted); }
    figcaption a { color:var(--accent); font-weight:700; text-decoration:none; }
    table { width:100%; border-collapse:collapse; margin:14px 0 18px; font-size:14.5px; }
    th,td { border:1px solid var(--line); padding:9px 12px; text-align:left; vertical-align:top; }
    th { background:#f1f5f9; }
    details { border:1px solid var(--line); border-radius:12px; padding:12px 15px; margin-bottom:10px; background:#fafcfb; }
    summary { font-weight:700; cursor:pointer; }
    details p { margin:8px 0 0; color:var(--muted); }
    code { background:#f1f5f9; padding:2px 6px; border-radius:6px; font-size:.9em; }
    footer.cross { margin-top:26px; padding-top:18px; border-top:1px solid var(--line); font-size:14px; color:var(--muted); display:flex; flex-wrap:wrap; gap:12px; }
    footer.cross a { color:var(--accent); text-decoration:none; font-weight:600; }
    @media(max-width:600px){ article { padding:20px 16px; } }
`;

function renderTaskPage(siteBase, cfg) {
  const canonical = `${siteBase}/${cfg.slug}/`;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: cfg.faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: cfg.howToName,
    description: cfg.desc,
    step: cfg.steps.map((text, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: text[0],
      text: text[1]
    }))
  };
  return `<!DOCTYPE html>
<html lang="${esc(cfg.lang || 'en')}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(cfg.title)}</title>
  <meta name="description" content="${esc(cfg.desc)}">
  <meta name="author" content="TaiOne">
  <link rel="canonical" href="${esc(canonical)}">${cfg.slug === 'teachers' ? '\n  <link rel="icon" href="../icon.svg">' : ''}
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(cfg.title)}">
  <meta property="og:description" content="${esc(cfg.desc)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(siteBase)}/og-preview.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(cfg.title)}">
  <meta name="twitter:description" content="${esc(cfg.desc)}">
  <script type="application/ld+json">${JSON.stringify(howToSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <style>${SHARED_CSS}</style>
</head>
<body>
  <main>
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="../">← Typing Studio</a>
      <span>/</span>
      <a href="../charts/">17 Printable Charts</a>
      <span>/</span>
      <a href="../teachers/">For Teachers</a>${cfg.slug === 'teachers' ? ' <a href="./zh-tw/" lang="zh-TW" hreflang="zh-Hant">繁中教師包</a>' : ''}
      <span>/</span>
      <a href="../guide/">繁中注音指南</a>
    </nav>
    <article>
      <span class="badge">${esc(cfg.badge)}</span>
      <h1>${esc(cfg.h1)}</h1>
      <p class="lead">${esc(cfg.lead)}</p>
      <div class="cta-row">
        <a class="btn btn-primary" href="${esc(cfg.primaryHref)}">${esc(cfg.primaryLabel)}</a>
        ${cfg.secondaryHref ? `<a class="btn btn-ghost" href="${esc(cfg.secondaryHref)}">${esc(cfg.secondaryLabel)}</a>` : ''}
      </div>
      ${cfg.bodyHtml}
      <h2>Frequently Asked Questions</h2>
      ${cfg.faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ')}
      <footer class="cross">
        <span>More free resources by TaiOne:</span>
        <a href="../charts/">17 Printable Keyboard Charts</a>
        <a href="../teachers/">Classroom &amp; Teacher Guide</a>
        <a href="../learn-korean-keyboard/">Learn Korean Keyboard</a>
        <a href="../learn-japanese-keyboard/">Learn Japanese Keyboard</a>
        <a href="../learn-zhuyin-keyboard/">Learn Zhuyin Keyboard</a>
        <a href="../learn-russian-keyboard/">Learn Russian Keyboard</a>
        <a href="../learn-arabic-keyboard/">Learn Arabic Keyboard</a>
        <a href="../learn-thai-keyboard/">Learn Thai Keyboard</a>
        <a href="../learn-german-keyboard/">Learn German Keyboard</a>
        <a href="../zhuyin/">中打與注音練習</a>
        <a href="../guide/">繁中注音指法教學</a>
      </footer>
    </article>
  </main>
</body>
</html>
`;
}

const TASK_PAGES = [
  {
    slug: 'teachers',
    badge: '100% Free · Zero Student Accounts · Offline Classroom Ready',
    title: 'Free Touch Typing Classroom Tool for Teachers (No Accounts, Offline HTML) | Typing Studio',
    desc: 'Run ad-free, privacy-safe touch typing lessons in any school computer lab or world-language class. Zero student sign-ups, shareable assignment URLs, 10-second batch grading, printable SVG charts, and single-file offline HTML.',
    h1: 'Free Touch Typing Classroom for Teachers & School Labs',
    lead: 'Typing Studio is built for K–12 computer labs and world-language classrooms: zero ads, zero student accounts, zero PII collection, shareable URL assignments, and a single offline HTML file that works even when school Wi-Fi is down.',
    primaryHref: '../?lang=en',
    primaryLabel: '▶ Launch Typing Studio',
    secondaryHref: '../charts/',
    secondaryLabel: '🖼️ Download 17 Printable Charts',
    howToName: 'How to Deploy Typing Studio in a School Classroom',
    steps: [
      ['Choose your class language & keyboard', 'Open Typing Studio and pick any of the 17 supported keyboards (English QWERTY, Zhuyin, Japanese, Korean, German, French, Spanish, and more).'],
      ['Create a serverless assignment link', 'Use Teacher Mode to set lesson level (Lv.1–Lv.4) or custom article text, then copy the generated URL directly into Google Classroom, Canvas, or a school portal.'],
      ['Optional: Save the offline single-file HTML', 'Press Ctrl+S (or Help → Download offline HTML) to put one portable file on a shared lab drive or USB stick for air-gapped computers.'],
      ['Batch-grade the whole class in 10 seconds', 'Students paste their tamper-evident TS1| result codes; paste all codes into Teacher Mode to grade instantly and export CSV or a class podium poster.']
    ],
    bodyHtml: `
      <h2>Why Schools &amp; Teachers Choose Typing Studio</h2>
      <table>
        <thead><tr><th>Classroom Requirement</th><th>How Typing Studio Solves It</th></tr></thead>
        <tbody>
          <tr><td><strong>Student Privacy (FERPA / COPPA friendly)</strong></td><td>No accounts, no logins, no cloud database, and zero ad networks. Practice stays 100% inside the student's browser.</td></tr>
          <tr><td><strong>Air-Gapped / Low-Bandwidth Labs</strong></td><td>Downloads as one self-contained <code>offline.html</code> file containing all 17 keyboards, 62,800+ words, and Teacher Mode.</td></tr>
          <tr><td><strong>Serverless Assignments &amp; Grading</strong></td><td>Share one URL in Google Classroom; students return compact <code>TS1|...</code> result codes you can batch-grade and export to Excel CSV in 10 seconds.</td></tr>
          <tr><td><strong>Accessibility &amp; Inclusion</strong></td><td>WCAG 1.4.1 AAA colorblind-safe mode, 12 high-contrast themes, and adaptive one-handed / missing-finger key reassignment.</td></tr>
          <tr><td><strong>World Language Classes</strong></td><td>Students can keep instructions in English while practicing Korean, Japanese, Spanish, French, German, Russian, Arabic, or Taiwanese Zhuyin.</td></tr>
        </tbody>
      </table>
      <h2>Free Classroom Handouts (Printable A4 Finger Charts)</h2>
      <p>Print color-coded 10-finger keyboard posters for computer lab walls or student desks—every chart is free under MIT license and includes a QR code linking straight to that keyboard's practice mode.</p>
      <figure>
        <img src="../charts/en.svg" alt="English QWERTY 10-finger touch typing poster for classrooms" width="1200" height="630">
        <figcaption>
          <span>English QWERTY classroom finger chart (17 languages available)</span>
          <a href="../charts/">Browse all 17 printable charts →</a>
        </figcaption>
      </figure>
    `,
    faqs: [
      ['Do students need an email address or account to use Typing Studio?', 'No. Typing Studio requires zero registration and collects zero personal student data. Teachers can assign lessons using plain URLs in Google Classroom or LMS portals.'],
      ['Does it really work with the internet unplugged?', 'Yes. Download the single offline.html file from the Help menu (or Ctrl+S) and place it on lab computers or a USB drive. All lessons, floating hands, corpora, and teacher grading work 100% offline.'],
      ['Can I print and distribute the keyboard finger charts to my students?', 'Yes! All 17 SVG keyboard charts on /charts/ are free to download, print as A4 handouts, or embed in teacher resource pages.'],
      ['Can I assign my own custom vocabulary or reading passage?', 'Yes. Teacher Mode supports custom Lv.4 full-article typing as well as custom wordlists across all 17 supported keyboards.']
    ]
  },
  {
    slug: 'learn-korean-keyboard',
    badge: 'English UI × Korean 2-Set (두벌식) · No Stickers Needed',
    title: 'Learn Korean Keyboard Typing (Hangul 2-Set) for English Speakers — Free & Offline | Typing Studio',
    desc: 'Learn to touch type Korean Hangul (2-Set / 두벌식) using an English interface—no keyboard stickers required. Floating translucent hands, Shift double-consonant guide, 3,000+ Korean words, and a free printable Hangul finger chart.',
    h1: 'Learn Korean Keyboard Typing (Hangul 2-Set) Without Stickers',
    lead: 'Master the standard South Korean 2-Set (두벌식) Hangul keyboard while keeping all menus and glosses in English. Floating translucent hands show exact finger placement—including opposite-pinky Shift arrows for double consonants (ㅃ ㅉ ㄸ ㄲ ㅆ).',
    primaryHref: '../?lang=en&kb=ko_2set',
    primaryLabel: '▶ Practice Korean Keyboard (English UI)',
    secondaryHref: '../charts/ko.svg',
    secondaryLabel: '⬇️ Download Korean Finger Chart (SVG)',
    howToName: 'How to Learn the Korean Hangul 2-Set Keyboard',
    steps: [
      ['Understand the Left = Consonants, Right = Vowels split', 'Every Korean consonant (자음) sits on the left hand and every vowel (모음) sits on the right hand, creating natural left-right alternation as you build syllables.'],
      ['Keep your eyes on the floating hands, not the keys', 'Open Typing Studio with English UI + Korean 2-Set keyboard so you build real muscle memory instead of relying on plastic keyboard stickers.'],
      ['Master Shift double consonants (쌍자음)', 'Top-row left keys Q/W/E/R/T produce ㅂ/ㅈ/ㄷ/ㄱ/ㅅ, and holding Right-Shift turns them into ㅃ/ㅉ/ㄸ/ㄲ/ㅆ.'],
      ['Practice with 3,000+ real frequency-ranked Korean words', 'Move from home-row Jamo drills into real Korean survival vocabulary and travel phrases with English glosses and native pronunciation.']
    ],
    bodyHtml: `
      <h2>Why Korean 2-Set (두벌식) Is Surprisingly Logical to Learn</h2>
      <ul>
        <li><strong>Left Hand = Consonants (자음)</strong>: All 14 basic consonants live on the left side of the keyboard (Q–T, A–G, Z–V).</li>
        <li><strong>Right Hand = Vowels (모음)</strong>: All basic vowels live on the right side (Y–P, H–L, B–M), so typing Korean syllables naturally alternates hands.</li>
        <li><strong>Top Row Shift = Double Consonants &amp; Compound Vowels</strong>: Hold Shift on <code>Q W E R T</code> for <code>ㅃ ㅉ ㄸ ㄲ ㅆ</code>, and on <code>O P</code> for <code>ㅒ ㅖ</code>.</li>
      </ul>
      <figure>
        <img src="../charts/ko.svg" alt="Korean 2-Set Hangul keyboard 10-finger touch typing chart" width="1200" height="630">
        <figcaption>
          <span>Korean 2-Set (두벌식) 10-finger chart with Shift layer &amp; QR code</span>
          <a href="../charts/ko.svg" download="typing-studio-ko-fingering-chart.svg">⬇️ Download Printable SVG</a>
        </figcaption>
      </figure>
    `,
    faqs: [
      ['Do I need to install a Korean keyboard in my OS to practice?', 'No! Typing Studio translates physical key presses directly into Hangul 2-Set Jamo inside the browser, so you can start practicing on any QWERTY laptop immediately.'],
      ['Should I buy Korean keyboard stickers?', 'Stickers actually slow down touch typing because they train your eyes to look down. Using on-screen floating hands builds true blind-typing muscle memory in about 1–2 weeks of 10-minute daily sessions.'],
      ['Does it support double consonants like ㅃ, ㅉ, ㄸ, ㄲ, ㅆ?', 'Yes, with full opposite-pinky Shift guidance so you learn proper ergonomic Shift habits from Day 1.']
    ]
  },
  {
    slug: 'learn-japanese-keyboard',
    badge: 'English UI × Japanese Typing · 3,000+ Real Words',
    title: 'Learn Japanese Keyboard Typing (Romaji & Kana) for Beginners — Free & Offline | Typing Studio',
    desc: 'Practice Japanese touch typing with an English interface, floating finger guides, 3,000+ real Japanese words and travel phrases, native voice pronunciation, and a free printable Japanese keyboard finger chart.',
    h1: 'Learn Japanese Keyboard Typing for Beginners & Language Learners',
    lead: 'Build fast, accurate Japanese typing skills while keeping instructions and word glosses in English. Practice with real high-frequency Japanese vocabulary, travel phrases, floating finger guides, and zero ads.',
    primaryHref: '../?lang=en&kb=ja_romaji',
    primaryLabel: '▶ Practice Japanese Typing (English UI)',
    secondaryHref: '../charts/ja.svg',
    secondaryLabel: '⬇️ Download Japanese Finger Chart (SVG)',
    howToName: 'How to Learn Japanese Touch Typing',
    steps: [
      ['Start with Romaji touch typing on standard QWERTY', 'Most native Japanese speakers type using Romaji input (ローマ字入力), which maps directly onto the standard QWERTY finger zones.'],
      ['Master Japanese-specific rhythm keys', 'Practice rapid vowel combinations (a/i/u/e/o), doubled consonants for small tsu (っ, e.g., kitte), and the hyphen key for long katakana vowels (ー).'],
      ['Combine muscle memory with JLPT / daily vocabulary', 'Use Typing Studio’s frequency-ranked Japanese word deck with English glosses and native TTS pronunciation so every drill reinforces real words.']
    ],
    bodyHtml: `
      <h2>Key Tips for Fast Japanese Typing</h2>
      <ul>
        <li><strong>Romaji Input Is the Global Standard</strong>: Over 90% of Japanese computer users type in Romaji mode rather than direct Kana layout, making QWERTY 10-finger mastery immediately transferable.</li>
        <li><strong>Long Vowel Mark (ー)</strong>: Located on the <code>-</code> key (right pinky). Typing Studio highlights it clearly on both the floating hands and printable chart.</li>
        <li><strong>Learn Vocabulary While Typing</strong>: Pair Japanese words with instant English glosses and native audio dictation mode to train listening and typing together.</li>
      </ul>
      <figure>
        <img src="../charts/ja.svg" alt="Japanese Romaji 10-finger touch typing keyboard chart" width="1200" height="630">
        <figcaption>
          <span>Japanese keyboard 10-finger chart with color-coded finger zones</span>
          <a href="../charts/ja.svg" download="typing-studio-ja-fingering-chart.svg">⬇️ Download Printable SVG</a>
        </figcaption>
      </figure>
    `,
    faqs: [
      ['Should beginners learn Japanese Romaji input or Kana input?', 'Almost all Japanese learners and native speakers use Romaji input because it works on any standard QWERTY keyboard worldwide without special hardware.'],
      ['Can I see English meanings while practicing Japanese words?', 'Yes! Typing Studio decouples the UI/gloss language from the practice keyboard, so you can type Japanese words while seeing English translations and hearing Japanese pronunciation.'],
      ['Is it free and usable offline on flights or commutes?', 'Yes. Press Ctrl+S on Typing Studio to save one self-contained offline HTML file with zero ads and zero tracking.']
    ]
  },
  {
    slug: 'learn-zhuyin-keyboard',
    badge: 'English UI × Taiwan Zhuyin (Bopomofo / 注音)',
    title: 'Learn Taiwanese Zhuyin (Bopomofo) Keyboard Typing — Free & Offline | Typing Studio',
    desc: 'Learn to touch type Taiwan Zhuyin (Bopomofo / 注音) without stickers! English interface + floating 10-finger guide, 4-zone mnemonic layout, real Traditional Chinese vocabulary, and free printable Zhuyin finger chart.',
    h1: 'Learn Taiwanese Zhuyin (Bopomofo) Keyboard Typing',
    lead: 'Want to type Traditional Chinese with Zhuyin (注音符號) without buying a Taiwanese laptop or keyboard stickers? Typing Studio lets you practice all 37 Zhuyin symbols + 4 tones with an English UI and real-time floating hands.',
    primaryHref: '../?lang=en&kb=zhuyin',
    primaryLabel: '▶ Practice Zhuyin Keyboard (English UI)',
    secondaryHref: '../charts/zh-tw.svg',
    secondaryLabel: '⬇️ Download Zhuyin Finger Chart (SVG)',
    howToName: 'How to Memorize the Taiwanese Zhuyin (Daqian) Keyboard',
    steps: [
      ['Learn the Left-to-Right Syllabic Flow', 'The standard Daqian (大千) Zhuyin keyboard flows from left to right in exact pronunciation order: Initials (聲母) on the left → Medials (ㄧㄨㄩ) in the middle → Finals (韻母) on the right.'],
      ['Remember the Vertical Medial Column (U / J / M)', 'The three medials ㄧ (U), ㄨ (J), and ㄩ (M) sit in one vertical column controlled by your right index finger.'],
      ['Place the 4 Tones on the Number Row + Spacebar', '1st tone = Spacebar, 2nd tone (ˊ) = 6, 3rd tone (ˇ) = 3, 4th tone (ˋ) = 4, Neutral tone (˙) = 7.'],
      ['Drill Progressive Lessons & Syllable Blending', 'Follow Lessons 1–10 in Typing Studio with floating translucent hands until your fingers find all 41 keys automatically.']
    ],
    bodyHtml: `
      <h2>The 4-Zone Structure of the Taiwan Zhuyin Keyboard</h2>
      <ul>
        <li><strong>Left Zone (Initials / 聲母)</strong>: <code>ㄅㄆㄇㄈ</code>, <code>ㄉㄊㄋㄌ</code>, <code>ㄍㄎㄏ</code>, <code>ㄐㄑㄒ</code>, <code>ㄓㄔㄕㄖ</code> arranged in vertical columns from top to bottom.</li>
        <li><strong>Center Column (Medials / 介音)</strong>: <code>U (ㄧ)</code>, <code>J (ㄨ)</code>, <code>M (ㄩ)</code> stacked vertically under your right index finger.</li>
        <li><strong>Right Zone (Finals / 韻母)</strong>: <code>ㄚㄛㄜㄝ</code>, <code>ㄞㄟㄠㄡ</code>, <code>ㄢㄣㄤㄥ</code>, <code>ㄦ</code> on the right hand.</li>
        <li><strong>Tones (聲調)</strong>: <code>Space</code> (1st), <code>6</code> (2nd ˊ), <code>3</code> (3rd ˇ), <code>4</code> (4th ˋ), <code>7</code> (neutral ˙).</li>
      </ul>
      <p>Looking for the Traditional Chinese guide for Taiwanese students &amp; parents? Read <a href="../guide/">繁體中文十指盲打與注音指法完整教學 →</a></p>
      <figure>
        <img src="../charts/zh-tw.svg" alt="Taiwanese Zhuyin Bopomofo 41-key 10-finger touch typing chart" width="1200" height="630">
        <figcaption>
          <span>Taiwanese Zhuyin (Bopomofo) 41-key 10-finger chart with QR code</span>
          <a href="../charts/zh-tw.svg" download="typing-studio-zh-tw-fingering-chart.svg">⬇️ Download Printable SVG</a>
        </figcaption>
      </figure>
    `,
    faqs: [
      ['Can I practice Zhuyin on a regular US English keyboard?', 'Yes! Typing Studio maps your physical US QWERTY keys directly to the standard Taiwanese Daqian Zhuyin layout inside the browser—no OS IME setup or keycap stickers needed.'],
      ['Why learn Zhuyin typing instead of Pinyin?', 'Zhuyin trains exact Mandarin phonetic distinctions (especially for Taiwan learners and heritage speakers) and maps cleanly to 1-to-1 keystrokes with tones built in.'],
      ['Is there a printable Zhuyin keyboard chart for kids?', 'Yes, download the high-resolution SVG above or visit /charts/ to print an A4 landscape poster for free.']
    ]
  },
  {
    slug: 'zhuyin',
    lang: 'zh-TW',
    badge: '免費 · 無廣告 · 免註冊 · 斷網離線可用',
    title: '中打練習、注音打字練習｜免費線上國小注音盲打入門（免註冊無廣告）| Typing Studio',
    desc: '免費線上中打練習與注音打字練習網站！專為台灣國小學生、初學者設計，獨創浮動半透明雙手指法引導、大千注音 41 鍵漸進課程、台灣高頻詞庫、免費可列印 A4 注音指法海報與單檔離線版。',
    h1: '免費線上中打練習與注音盲打入門（無廣告・免註冊）',
    lead: '不用註冊、沒有彈窗廣告、連學校斷網電腦教室都能直接用！用浮動半透明雙手從零建立正確台灣大千注音 41 鍵指法，再銜接 7,505 個台灣常用詞彙與 1 分鐘中打測速。',
    primaryHref: '../?lang=zh-TW&kb=zhuyin',
    primaryLabel: '▶ 立即開始注音中打練習',
    secondaryHref: '../charts/zh-tw.svg',
    secondaryLabel: '⬇️ 免費下載 A4 注音指法海報（SVG）',
    howToName: '如何從零學會注音十指盲打與中打練習',
    steps: [
      ['雙手食指定位在 F（ㄑ）與 J（ㄨ）', '先不看鍵盤，用左右食指摸到 F（ㄑ）與 J（ㄨ）鍵上的凸起橫線，雙手自然輕放基準排，大拇指輕靠空白鍵（一聲）。'],
      ['跟著浮動半透明雙手練第 1～9 課', '每天 10 分鐘，眼睛只看螢幕上的浮動手指連線，不低頭找鍵，依序熟悉聲母、介音（ㄧㄨㄩ）、韻母與數字排聲調。'],
      ['用注音第 10 課音節拼合銜接真實詞彙', '完成 41 鍵後進入台灣高頻詞彙與國小基礎詞庫，搭配「弱點特訓」自動加強常按錯的注音符號。'],
      ['列印指法海報或下載離線單檔帶進教室', '可免費下載高清 A4 注音指法海報貼在書桌或電腦教室，按 Ctrl+S 就能存成單檔離線 HTML 永久保存。']
    ],
    bodyHtml: `
      <h2>為什麼台灣國小老師與家長推薦 Typing Studio 練中打？</h2>
      <ul>
        <li><strong>真正教「正確指法」，不只是打字測速</strong>：半透明浮動雙手即時標示每顆注音該用哪一根手指，幫助小朋友戒掉一指神功。</li>
        <li><strong>零廣告、零追蹤、免註冊</strong>：點開網址 15 秒立刻開練，完全不蒐集學生姓名、Email 或個資。</li>
        <li><strong>電腦教室斷網照樣全速運作</strong>：支援 <code>Ctrl+S</code> 一鍵下載單一離線檔 <code>offline.html</code>，放進教室公用槽就能離線練完全部課程。</li>
        <li><strong>老師免帳號出作業與 10 秒批次批改</strong>：透過純網址指派練習與文章打字，學生貼回成績碼即可一鍵匯出 Excel CSV。</li>
      </ul>
      <figure>
        <img src="../charts/zh-tw.svg" alt="台灣大千注音 41 鍵中打練習十指指法圖" width="1200" height="630">
        <figcaption>
          <span>免費台灣注音鍵盤十指指法圖（附直達 QR Code，歡迎學校自由列印）</span>
          <a href="../guide/">看完整 14 天注音盲打課表 →</a>
        </figcaption>
      </figure>
    `,
    faqs: [
      ['這個中打練習網站真的完全免費且沒有廣告嗎？', '是的。Typing Studio 為非營利開源工具，永久免費、無任何廣告、不需註冊登入，也不追蹤學生個人資料。'],
      ['適合國小幾年級的小朋友學注音打字？', '國小三年級以上剛接觸電腦課的學生最合適，內建漸進式 10 堂注音入門課與小手友善的 41 鍵自訂慣用手指功能。'],
      ['可以同時練英文盲打或檢定測速嗎？', '可以！一鍵即可在注音與英文 QWERTY 之間切換，並支援 30 秒／60 秒／3 分鐘限時中打與英打測速（WPM／CPM）。']
    ]
  },
  {
    slug: 'learn-russian-keyboard',
    badge: 'English UI × Russian ЙЦУКЕН / Phonetic · Zero Stickers',
    title: 'Learn Russian Keyboard Typing (Cyrillic ЙЦУКЕН & Phonetic) — Free & Offline | Typing Studio',
    desc: 'Learn to touch type the Russian Cyrillic keyboard (ЙЦУКЕН or Phonetic ЯВЕРТЫ) using an English interface—no keyboard stickers needed. Floating hands, 3,000+ Russian words, and free printable Cyrillic finger chart.',
    h1: 'Learn Russian Keyboard Typing (ЙЦУКЕН & Phonetic) Without Stickers',
    lead: 'Master the authentic Russian ЙЦУКЕН (JCUKEN) layout—or switch in one click to Learner Phonetic (ЯВЕРТЫ)—while keeping all menus and word glosses in English.',
    primaryHref: '../?lang=en&kb=ru_jcuken',
    primaryLabel: '▶ Practice Russian Keyboard (English UI)',
    secondaryHref: '../charts/ru.svg',
    secondaryLabel: '⬇️ Download Russian Finger Chart (SVG)',
    howToName: 'How to Learn the Russian Cyrillic Keyboard',
    steps: [
      ['Choose Standard ЙЦУКЕН (Recommended) or Phonetic', 'Native Russian speakers worldwide use ЙЦУКЕН, which places the most frequent Cyrillic letters directly on the home row under your strongest fingers.'],
      ['Use Floating Hands Instead of Keycap Stickers', 'Keep your eyes on Typing Studio’s translucent floating hands to memorize all 33 Russian letters without looking down.'],
      ['Drill 3,000+ Frequency-Ranked Russian Words', 'Build speed on real Russian vocabulary and travel phrases with instant English glosses and native pronunciation.']
    ],
    bodyHtml: `
      <h2>Why Learn Standard Russian ЙЦУКЕН Over Phonetic?</h2>
      <ul>
        <li><strong>Ergonomic Home Row</strong>: The highest-frequency Russian vowels and consonants (<code>Ф Ы В А П Р О Л Д Ж Э</code>) sit right under your resting fingers.</li>
        <li><strong>Works on Every Russian Computer &amp; Phone</strong>: Once learned, you can type effortlessly on any standard Russian keyboard without custom drivers.</li>
        <li><strong>1-Click Phonetic Toggle Included</strong>: Prefer ЯВЕРТЫ while starting out? Typing Studio lets you toggle between standard and learner phonetic layouts anytime.</li>
      </ul>
      <figure>
        <img src="../charts/ru.svg" alt="Russian Cyrillic ЙЦУКЕН 10-finger touch typing chart" width="1200" height="630">
        <figcaption>
          <span>Russian ЙЦУКЕН 10-finger chart with color-coded finger zones</span>
          <a href="../charts/ru.svg" download="typing-studio-ru-fingering-chart.svg">⬇️ Download Printable SVG</a>
        </figcaption>
      </figure>
    `,
    faqs: [
      ['Do I need a Russian OS keyboard installed to practice?', 'No. Typing Studio maps physical QWERTY keystrokes directly to Russian Cyrillic inside the browser, completely offline.'],
      ['Is Russian Phonetic (ЯВЕРТЫ) also supported?', 'Yes! You can switch between standard Russian ЙЦУКЕН and Phonetic ЯВЕРТЫ in one click inside keyboard settings.']
    ]
  },
  {
    slug: 'learn-arabic-keyboard',
    badge: 'English UI × Arabic 101 (RTL) · 3,000+ Words',
    title: 'Learn Arabic Keyboard Typing (Standard 101 RTL) for English Speakers — Free & Offline | Typing Studio',
    desc: 'Learn to touch type the standard Arabic 101 right-to-left (RTL) keyboard using an English interface. Floating 10-finger hands, 3,000+ Arabic words with English glosses, and a free printable Arabic keyboard finger chart.',
    h1: 'Learn Arabic Keyboard Typing (Standard 101 RTL) Without Stickers',
    lead: 'Build genuine touch typing fluency on the standard Arabic 101 keyboard with full right-to-left (RTL) connected script rendering, English UI & glosses, floating hands, and zero ads.',
    primaryHref: '../?lang=en&kb=ar_101',
    primaryLabel: '▶ Practice Arabic Keyboard (English UI)',
    secondaryHref: '../charts/ar.svg',
    secondaryLabel: '⬇️ Download Arabic Finger Chart (SVG)',
    howToName: 'How to Learn the Arabic 101 Keyboard',
    steps: [
      ['Start on the Arabic Home Row', 'Anchor your index fingers on ب (F) and ت (J) and practice the core home-row letters with floating translucent hands.'],
      ['Let Connected Script Flow Naturally', 'Typing Studio handles full Arabic RTL shaping automatically while highlighting the exact next key and finger.'],
      ['Practice 3,000+ High-Frequency Arabic Words', 'Reinforce real Arabic vocabulary and travel phrases with English translations and audio dictation mode.']
    ],
    bodyHtml: `
      <h2>Designed for Arabic Learners Worldwide</h2>
      <ul>
        <li><strong>True Right-to-Left (RTL) Practice</strong>: Words shape naturally as you type while keeping your menus and word translations in English.</li>
        <li><strong>Zero Keyboard Stickers Needed</strong>: Visual floating hands train muscle memory directly on any standard QWERTY laptop.</li>
        <li><strong>100% Offline &amp; Ad-Free</strong>: Download as one portable HTML file for classrooms, travel, or distraction-free study.</li>
      </ul>
      <figure>
        <img src="../charts/ar.svg" alt="Arabic 101 10-finger touch typing keyboard chart" width="1200" height="630">
        <figcaption>
          <span>Standard Arabic 101 10-finger chart with QR code</span>
          <a href="../charts/ar.svg" download="typing-studio-ar-fingering-chart.svg">⬇️ Download Printable SVG</a>
        </figcaption>
      </figure>
    `,
    faqs: [
      ['Can I practice Arabic typing on an English laptop without stickers?', 'Yes! Typing Studio maps your physical keys directly to the Arabic 101 layout and shows floating hands on screen so you never need stickers or OS keyboard switching.'],
      ['Does it include English meanings for the Arabic words?', 'Yes, all 3,000+ Arabic words and survival phrases can display English glosses underneath as you type.']
    ]
  },
  {
    slug: 'learn-thai-keyboard',
    badge: 'English UI × Thai Kedmanee (เกษมณี) + Shift Breakdown',
    title: 'Learn Thai Keyboard Typing (Kedmanee) for English Speakers — Free & Offline | Typing Studio',
    desc: 'Learn the Thai Kedmanee (เกษมณี) keyboard with live compound character keystroke breakdowns (ที่ → ท + ี + ่), opposite-pinky Shift guides, floating hands, 3,000+ Thai words, and a free printable Thai finger chart.',
    h1: 'Learn Thai Keyboard Typing (Kedmanee) With Live Keystroke Breakdowns',
    lead: 'Thai script stacks vowels and tone marks above and below consonants. Typing Studio breaks every Thai syllable into clear step-by-step keystrokes (e.g., ที่ → ท + ี + ่) with floating hands and Shift guidance.',
    primaryHref: '../?lang=en&kb=th_kedmanee',
    primaryLabel: '▶ Practice Thai Keyboard (English UI)',
    secondaryHref: '../charts/th.svg',
    secondaryLabel: '⬇️ Download Thai Finger Chart (SVG)',
    howToName: 'How to Learn the Thai Kedmanee Keyboard',
    steps: [
      ['Follow Live Compound Keystroke Breakdowns', 'Typing Studio shows the exact typing order for base consonants, upper/lower vowels, and tone marks so you never guess the sequence.'],
      ['Master Home Row & Shift Layers Together', 'Thai Kedmanee uses Shift extensively; floating hands highlight both the letter key and the ergonomic opposite-pinky Shift key.'],
      ['Build Fluency With 3,000+ Real Thai Words', 'Practice high-frequency Thai vocabulary and travel phrases with English glosses and zero ads.']
    ],
    bodyHtml: `
      <h2>Why Typing Studio Makes Thai Kedmanee Easier</h2>
      <ul>
        <li><strong>Step-by-Step Syllable Breakdown</strong>: Immediately see how stacked Thai clusters decompose into individual keystrokes (<code>ที่ → ท + ี + ่</code>).</li>
        <li><strong>Full Shift-Layer Visual Guide</strong>: Dual fingertip indicators show exactly when to hold Left or Right Shift.</li>
        <li><strong>Free Printable Kedmanee Chart</strong>: Download or print our color-coded Thai finger chart showing both base and Shift characters.</li>
      </ul>
      <figure>
        <img src="../charts/th.svg" alt="Thai Kedmanee 10-finger touch typing keyboard chart" width="1200" height="630">
        <figcaption>
          <span>Thai Kedmanee (เกษมณี) 10-finger chart with Shift layer</span>
          <a href="../charts/th.svg" download="typing-studio-th-fingering-chart.svg">⬇️ Download Printable SVG</a>
        </figcaption>
      </figure>
    `,
    faqs: [
      ['Does Typing Studio show both base and Shift Thai characters?', 'Yes! Both the live on-screen keyboard and the printable SVG chart show base and Shift Thai Kedmanee characters with opposite-pinky Shift guides.'],
      ['Do I need to switch my OS input method to Thai?', 'No—just open Typing Studio in any browser and start typing immediately on your regular physical keyboard.']
    ]
  },
  {
    slug: 'learn-german-keyboard',
    badge: '10-Finger Schreiben lernen · QWERTZ / QWERTY · Kostenlos & Offline',
    title: '10-Finger Schreiben lernen (QWERTZ) & Learn German Keyboard — Free & Offline | Typing Studio',
    desc: 'Kostenlos 10-Finger-Schreiben lernen ohne Werbung und ohne Anmeldung (Deutsch QWERTZ mit Ä, Ö, Ü, ß) — oder als Englischsprachiger die deutsche Tastatur üben. 100 % offline mit ausdruckbarer Tastaturgrafik.',
    h1: '10-Finger Schreiben lernen (QWERTZ) & Learn German Keyboard',
    lead: 'Ob für Schule, Beruf oder Deutschlernende weltweit: Trainiere blindes 10-Finger-Tippen auf der deutschen QWERTZ-Tastatur (inkl. Ä, Ö, Ü, ß) — kostenlos, werbefrei, ohne Registrierung und komplett offline.',
    primaryHref: '../?lang=de&kb=de_qwertz',
    primaryLabel: '▶ Deutsch QWERTZ jetzt üben',
    secondaryHref: '../charts/de.svg',
    secondaryLabel: '⬇️ Deutsche Tastaturgrafik (SVG)',
    howToName: '10-Finger-System auf der deutschen QWERTZ-Tastatur lernen',
    steps: [
      ['Grundstellung auf ASDF und JKLÖ einnehmen', 'Lege beide Zeigefinger auf die fühlbaren Markierungen bei F und J und lass die transparenten Hände auf dem Bildschirm führen.'],
      ['Umlaute (Ä, Ö, Ü) und ß sicher mit dem rechten kleinen Finger treffen', 'Übe gezielt die rechte Tastaturseite und den Z/Y-Tausch von QWERTZ ohne auf die Tasten zu schauen.'],
      ['3.000+ häufige deutsche Wörter & Einzeldatei für Schulen', 'Festige dein Tempo mit echten Alltagswörtern oder speichere Typing Studio per Ctrl+S als Offline-HTML für den Informatikunterricht.']
    ],
    bodyHtml: `
      <h2>Ideal für Schulen, Einsteiger &amp; Deutschlernende</h2>
      <ul>
        <li><strong>Authentisches deutsches QWERTZ (oder 1-Klick-Wechsel auf QWERTY)</strong>: Volle Unterstützung für <code>Ä Ö Ü ß</code> und das deutsche 10-Finger-System.</li>
        <li><strong>Kein Account, keine Werbung, DSGVO-freundlich</strong>: Alle Übungsdaten bleiben lokal im Browser; perfekt für Schulen und Kinder.</li>
        <li><strong>Englische Oberfläche möglich</strong>: Deutschlernende können die Oberfläche auf Englisch lassen und gleichzeitig deutsche Wörter tippen (<a href="../?lang=en&kb=de_qwertz">English UI × German QWERTZ →</a>).</li>
      </ul>
      <figure>
        <img src="../charts/de.svg" alt="Deutsche QWERTZ 10-Finger-System Tastaturgrafik zum Ausdrucken" width="1200" height="630">
        <figcaption>
          <span>Deutsche QWERTZ 10-Finger-Grafik (kostenlos als A4 ausdruckbar)</span>
          <a href="../charts/de.svg" download="typing-studio-de-fingering-chart.svg">⬇️ Kostenlos als SVG laden</a>
        </figcaption>
      </figure>
    `,
    faqs: [
      ['Ist Typing Studio wirklich kostenlos und ohne Anmeldung?', 'Ja. Alle Lektionen, 3.000+ deutsche Wörter, der Lehrermodus und die druckbare Tastaturgrafik sind 100 % kostenlos, werbefrei und ohne Registrierung nutzbar.'],
      ['Funktioniert das 10-Finger-Training offline im Schul-Computerraum?', 'Ja! Mit Ctrl+S (oder Hilfe → Offline-HTML herunterladen) erhältst du eine einzelne Datei, die ganz ohne Internetverbindung läuft.']
    ]
  }
];

function buildTaskGuides(rootDir, siteBase) {
  for (const cfg of TASK_PAGES) {
    const dir = path.join(rootDir, cfg.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), renderTaskPage(siteBase, cfg), 'utf8');
  }
  console.log(`Generated ${TASK_PAGES.length} global task SEO/GEO pages (${TASK_PAGES.map(p => p.slug + '/').join(', ')})`);
}

module.exports = { buildTaskGuides, TASK_PAGE_SLUGS: TASK_PAGES.map(p => p.slug) };
