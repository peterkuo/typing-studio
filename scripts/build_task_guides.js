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
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(cfg.title)}</title>
  <meta name="description" content="${esc(cfg.desc)}">
  <meta name="author" content="TaiOne">
  <link rel="canonical" href="${esc(canonical)}">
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
      <a href="../teachers/">For Teachers</a>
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
