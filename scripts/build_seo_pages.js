/**
 * 多語系 SEO 入口頁與 Sitemap 自動產生腳本
 * 產出：
 * - lang/<slug>/index.html（17 國高搜尋意圖母語 SEO 入口頁，含 hreflang / Open Graph / JSON-LD）
 * - sitemap.xml（含完整 xhtml:link hreflang 互連）
 * - robots.txt
 */
const fs = require('fs');
const path = require('path');

const SITE_BASE = 'https://peterkuo.github.io/typing-studio';
const OG_IMAGE = `${SITE_BASE}/og-preview.jpg`;
const TODAY = new Date().toISOString().slice(0, 10);

const SEO_PAGES = [
  {
    slug: 'zh-tw', hreflang: 'zh-Hant', htmlLang: 'zh-TW', uiLang: 'zh-TW', kb: 'zhuyin', flag: '🇹🇼', name: '繁體中文 (注音)',
    title: '免費注音打字練習・十指盲打入門 | Typing Studio（100% 離線零廣告）',
    desc: '免費、零廣告、免註冊的台灣注音與多國盲打練習網站。9 課漸進指法、浮動雙手引導、國教院 TBCL 真實詞頻詞庫，支援 Ctrl+S 離線單檔與學校電腦教室。',
    h1: '免費注音打字練習與十指盲打教學',
    cta: '▶ 立即開始注音打字練習',
    altLinks: [{ label: '🇺🇸 用繁中介面練英文打字', query: '?lang=zh-TW&kb=en_qwerty' }],
    bullets: ['台灣大千注音 41 鍵＋實體鍵位直讀，不干擾輸入法', '浮動雙手與指尖連線動態引導，可自訂 10 指習慣鍵位', '內建國教院 TBCL 與 108 課綱真實詞頻詞庫，支援老師出作業與批次批改']
  },
  {
    slug: 'en', hreflang: 'en', htmlLang: 'en', uiLang: 'en', kb: 'en_qwerty', flag: '🇺🇸', name: 'English (QWERTY)',
    title: 'Free Touch Typing Practice & Speed Test (100% Offline, No Ads) | Typing Studio',
    desc: 'Learn touch typing for free with zero ads and no sign-up. 9 progressive QWERTY lessons, floating hands finger guide, real-frequency vocabulary drills, and 17 world keyboards.',
    h1: 'Free Touch Typing Practice — 100% Offline & Ad-Free',
    cta: '▶ Start English Typing Practice',
    altLinks: [{ label: '🇹🇼 Practice Taiwan Zhuyin (Bopomofo)', query: '?lang=en&kb=zhuyin' }],
    bullets: ['9 progressive home-row to full-keyboard lessons with visual finger guides', 'Real-frequency English word drills (3,000+ everyday words) and voice TTS', 'Works 100% offline in a single HTML file — ideal for schools, exams, and self-study']
  },
  {
    slug: 'hi', hreflang: 'hi', htmlLang: 'hi', uiLang: 'hi', kb: 'hi_inscript', flag: '🇮🇳', name: 'हिन्दी (InScript)',
    title: 'निःशुल्क हिन्दी टाइपिंग अभ्यास (InScript) और टच टाइपिंग | Typing Studio',
    desc: 'मुफ़्त, बिना विज्ञापन और 100% ऑफ़लाइन हिन्दी (InScript) व अंग्रेज़ी टच टाइपिंग अभ्यास। 9 पाठ, उँगलियों का लाइव गाइड और सरकारी परीक्षाओं व छात्रों के लिए शब्द अभ्यास।',
    h1: 'निःशुल्क हिन्दी (InScript) और अंग्रेज़ी टच टाइपिंग अभ्यास',
    cta: '▶ हिन्दी (InScript) टाइपिंग शुरू करें',
    altLinks: [{ label: '🇺🇸 हिन्दी इंटरफ़ेस में English QWERTY अभ्यास करें', query: '?lang=hi&kb=en_qwerty' }],
    bullets: ['मानक BIS हिन्दी InScript कीबोर्ड (Shift स्तर व दाएँ कुंजियों सहित) का सटीक अभ्यास', 'स्क्रीन पर लाइव हाथ व उँगली गाइड — बिना कीबोर्ड देखे तेज़ और सटीक टाइपिंग सीखें', '100% निःशुल्क, कोई लॉगिन नहीं, स्कूल और SSC/प्रतियोगी परीक्षाओं के लिए उपयुक्त']
  },
  {
    slug: 'th', hreflang: 'th', htmlLang: 'th', uiLang: 'th', kb: 'th_kedmanee', flag: '🇹🇭', name: 'ภาษาไทย (เกษมณี)',
    title: 'ฝึกพิมพ์สัมผัสภาษาไทย ฟรี (แป้นพิมพ์เกษมณี) ไม่มีโฆษณา | Typing Studio',
    desc: 'เว็บฝึกพิมพ์ดีดสัมผัสภาษาไทยแป้นเกษมณีฟรี 100% ไม่มีโฆษณา รองรับปุ่ม Shift และอักขระครบทุกแป้น พร้อมมือช่วยพิมพ์และบทเรียน 9 ระดับ ใช้งานออฟไลน์ได้ทันที',
    h1: 'ฝึกพิมพ์สัมผัสภาษาไทย (แป้นเกษมณี) ฟรี ออฟไลน์ 100%',
    cta: '▶ เริ่มฝึกพิมพ์ภาษาไทย (เกษมณี)',
    altLinks: [{ label: '🇺🇸 ฝึกพิมพ์ภาษาอังกฤษ (QWERTY) ด้วยเมนูภาษาไทย', query: '?lang=th&kb=en_qwerty' }],
    bullets: ['แป้นพิมพ์เกษมณีมาตรฐานครบทุกแป้น รวมปุ่ม Shift และนิ้วก้อยด้านขวา', 'แสดงตำแหน่งวางนิ้วบนแป้นเหย้า (ฟ ห ก ด / ่ า ส ว) พร้อมมือโปร่งใสช่วยนำทาง', 'ฟรี 100% ไม่ต้องสมัครสมาชิก บันทึกเป็นไฟล์เดียวใช้ในห้องคอมพิวเตอร์โรงเรียนได้']
  },
  {
    slug: 'pt', hreflang: 'pt', htmlLang: 'pt', uiLang: 'pt', kb: 'pt_qwerty', flag: '🇧🇷', name: 'Português (Brasil)',
    title: 'Curso e Teste de Digitação Grátis (Português com Ç) | Typing Studio',
    desc: 'Aprenda digitação com os 10 dedos grátis, sem anúncios e 100% offline. 9 lições progressivas com tecla Ç, guia visual de mãos e mais de 3.000 palavras em português.',
    h1: 'Prática de Digitação Grátis em Português (10 Dedos)',
    cta: '▶ Começar a Praticar Português',
    altLinks: [{ label: '🇺🇸 Praticar Inglês (QWERTY)', query: '?lang=pt&kb=en_qwerty' }],
    bullets: ['Teclado brasileiro com tecla Ç e 9 lições passo a passo da fileira guia', 'Guia flutuante de mãos e mapa de calor para treinar teclas difíceis', '100% gratuito, sem cadastro e funciona offline em qualquer computador escolar']
  },
  {
    slug: 'es', hreflang: 'es', htmlLang: 'es', uiLang: 'es', kb: 'es_qwerty', flag: '🇪🇸', name: 'Español (Ñ)',
    title: 'Mecanografía Online Gratis en Español (Teclado con Ñ) | Typing Studio',
    desc: 'Aprende mecanografía con los 10 dedos gratis, sin anuncios y 100% offline. 9 lecciones progresivas con tecla Ñ, guía de manos y más de 3.000 palabras frecuentes en español.',
    h1: 'Mecanografía Gratis en Español — Sin Anuncios y Offline',
    cta: '▶ Empezar Mecanografía en Español',
    altLinks: [{ label: '🇺🇸 Practicar Inglés (QWERTY)', query: '?lang=es&kb=en_qwerty' }],
    bullets: ['Teclado español con tecla Ñ y 9 lecciones guiadas desde la fila base', 'Manos flotantes interactivas, pronunciación por voz y mapa de calor', '100% gratis, sin registro y listo para aulas escolares sin internet']
  },
  {
    slug: 'id', hreflang: 'id', htmlLang: 'id', uiLang: 'id', kb: 'id_qwerty', flag: '🇮🇩', name: 'Bahasa Indonesia',
    title: 'Latihan Mengetik 10 Jari Gratis (Bahasa Indonesia & Inggris) | Typing Studio',
    desc: 'Belajar mengetik cepat 10 jari gratis, tanpa iklan dan 100% offline. 9 pelajaran bertahap, panduan jari visual, dan 3.000+ kosakata Bahasa Indonesia sehari-hari.',
    h1: 'Latihan Mengetik 10 Jari Gratis & 100% Offline',
    cta: '▶ Mulai Latihan Bahasa Indonesia',
    altLinks: [{ label: '🇺🇸 Latihan Mengetik Bahasa Inggris', query: '?lang=id&kb=en_qwerty' }],
    bullets: ['9 pelajaran bertahap dari tombol dasar (A S D F / J K L ;) hingga seluruh keyboard', 'Panduan tangan transparan di layar dan 3.000+ kata Bahasa Indonesia populer', 'Gratis selamanya, tanpa login, dan dapat disimpan sebagai satu file offline']
  },
  {
    slug: 'ja', hreflang: 'ja', htmlLang: 'ja', uiLang: 'ja', kb: 'ja_romaji', flag: '🇯🇵', name: '日本語 (ローマ字)',
    title: '無料タッチタイピング練習（日本語ローマ字・ヘボン式／訓令式）| Typing Studio',
    desc: '完全無料・広告なし・オフライン対応のブラインドタッチ練習サイト。ヘボン式／訓令式切替、3,000語以上の日本語単語練習、指ガイド表示に対応。',
    h1: '無料タッチタイピング練習（日本語ローマ字）',
    cta: '▶ 日本語タイピングを始める',
    altLinks: [{ label: '🇺🇸 英語タイピングを練習する', query: '?lang=ja&kb=en_qwerty' }],
    bullets: ['ヘボン式 (shi/chi/tsu) と訓令式 (si/ti/tu) をワンクリックで切替可能', '半透明の指ガイドとヒートマップで苦手なキーを重点トレーニング', '登録不要・広告ゼロ・学校のオフラインPCでもそのまま動作']
  },
  {
    slug: 'ko', hreflang: 'ko', htmlLang: 'ko', uiLang: 'ko', kb: 'ko_2set', flag: '🇰🇷', name: '한국어 (두벌식)',
    title: '무료 한글 타자 연습 (두벌식 쌍자음 Shift 지원) | Typing Studio',
    desc: '광고 없고 회원가입 필요 없는 100% 오프라인 한글 두벌식 타자 연습. ㅃㅉㄸㄲㅆ Shift 조합키, 손가락 가이드, 3,000+ 실전 단어 연습을 무료로 제공합니다.',
    h1: '무료 한글 두벌식 타자 연습 (100% 오프라인)',
    cta: '▶ 한글 타자 연습 시작하기',
    altLinks: [{ label: '🇺🇸 영어 타자 연습하기 (QWERTY)', query: '?lang=ko&kb=en_qwerty' }],
    bullets: ['한글 두벌식 기본 자모 및 ㅃㅉㄸㄲㅆㅒㅖ Shift 쌍자음·쌍모음 완벽 지원', '반투명 손가락 가이드와 반대쪽 새끼손가락 Shift 자동 안내', '광고 제로·무료·단일 파일 오프라인 실행으로 학교 컴퓨터실에 최적']
  },
  {
    slug: 'zh-cn', hreflang: 'zh-Hans', htmlLang: 'zh-CN', uiLang: 'zh-CN', kb: 'zh_pinyin', flag: '🇨🇳', name: '简体中文 (拼音)',
    title: '免费拼音打字练习・十指盲打入门（100% 离线无广告）| Typing Studio',
    desc: '免费、零广告、免注册的汉语拼音盲打练习工具。9 课渐进指法、实时浮动双手引导、3,000+ 高频词库，支持繁简一键切换与单文件离线使用。',
    h1: '免费汉语拼音打字练习与十指盲打教学',
    cta: '▶ 立即开始拼音打字练习',
    altLinks: [{ label: '🇺🇸 用中文界面练英文打字', query: '?lang=zh-CN&kb=en_qwerty' }],
    bullets: ['实体键位直读免切换系统输入法，支持 v 输入 ü 与实时繁简切换', '浮动半透明双手引导与热力图统计，精准定位薄弱按键', '100% 免费离线单文件，适合中小学机房与日常盲打提速']
  },
  {
    slug: 'vi', hreflang: 'vi', htmlLang: 'vi', uiLang: 'vi', kb: 'vi_telex', flag: '🇻🇳', name: 'Tiếng Việt (Telex / VNI)',
    title: 'Luyện Gõ 10 Ngón Tiếng Việt Miễn Phí (Telex & VNI) | Typing Studio',
    desc: 'Trang luyện gõ 10 ngón tiếng Việt miễn phí, không quảng cáo, hỗ trợ chuyển đổi Telex và VNI, hơn 3.000 từ vựng thông dụng và chạy 100% ngoại tuyến.',
    h1: 'Luyện Gõ 10 Ngón Tiếng Việt Miễn Phí (Telex & VNI)',
    cta: '▶ Bắt Đầu Luyện Gõ (Telex)',
    altLinks: [{ label: '🔢 Chuyển sang kiểu gõ VNI (1–9)', query: '?lang=vi&kb=vi_telex&variant=vni' }],
    bullets: ['Hỗ trợ đầy đủ cả 2 kiểu gõ Telex và VNI — chuyển đổi chỉ với 1 cú nhấp chuột', 'Hướng dẫn 10 ngón trực quan trên màn hình cùng hơn 3.000 từ vựng tiếng Việt', 'Hoàn toàn miễn phí, không cần đăng ký, lưu dùng ngoại tuyến tại trường học']
  },
  {
    slug: 'de', hreflang: 'de', htmlLang: 'de', uiLang: 'de', kb: 'de_qwertz', flag: '🇩🇪', name: 'Deutsch (QWERTZ)',
    title: 'Kostenlos 10-Finger-Schreiben lernen (Deutsch QWERTZ & QWERTY) | Typing Studio',
    desc: 'Lerne das Zehnfingersystem kostenlos, werbefrei und 100% offline. Deutsches QWERTZ-Layout mit Ä, Ö, Ü, ß sowie US-QWERTY-Modus und über 3.000 deutschen Wörtern.',
    h1: 'Kostenlos 10-Finger-Schreiben lernen (QWERTZ)',
    cta: '▶ Deutsch (QWERTZ) starten',
    altLinks: [{ label: '⌨️ US-QWERTY vereinfachter Modus', query: '?lang=de&kb=de_qwertz&variant=qwerty' }],
    bullets: ['Echtes deutsches QWERTZ-Layout (Ä, Ö, Ü, ß) oder umschaltbar auf US-QWERTY', '9 systematische Lektionen, schwebende Handführung und Tasten-Heatmap', '100% kostenlos, ohne Anmeldung und komplett offline nutzbar']
  },
  {
    slug: 'fr', hreflang: 'fr', htmlLang: 'fr', uiLang: 'fr', kb: 'fr_azerty', flag: '🇫🇷', name: 'Français (AZERTY)',
    title: 'Apprendre la Dactylographie Gratuitement (AZERTY & QWERTY) | Typing Studio',
    desc: 'Entraînez-vous à taper au clavier à 10 doigts gratuitement, sans publicité et 100% hors ligne. Clavier français AZERTY ou QWERTY, 9 leçons progressives et 3 000+ mots.',
    h1: 'Dactylographie Gratuite en Français (AZERTY / QWERTY)',
    cta: '▶ Commencer en Français (AZERTY)',
    altLinks: [{ label: '⌨️ Mode QWERTY simplifié', query: '?lang=fr&kb=fr_azerty&variant=qwerty' }],
    bullets: ['Clavier français AZERTY authentique ou bascule en un clic vers US QWERTY', 'Guide visuel des 10 doigts en temps réel et plus de 3 000 mots courants', '100% gratuit, sans compte, utilisable hors ligne dans les écoles']
  },
  {
    slug: 'it', hreflang: 'it', htmlLang: 'it', uiLang: 'it', kb: 'it_qwerty', flag: '🇮🇹', name: 'Italiano',
    title: 'Corso di Dattilografia Gratis Online (10 Dita, Offline) | Typing Studio',
    desc: 'Impara a scrivere alla tastiera con 10 dita gratis, senza pubblicità e 100% offline. 9 lezioni progressive, guida visiva delle mani e oltre 3.000 parole italiane.',
    h1: 'Dattilografia Gratis in Italiano — 100% Offline',
    cta: '▶ Inizia la Pratica in Italiano',
    altLinks: [{ label: '🇺🇸 Pratica Inglese (QWERTY)', query: '?lang=it&kb=en_qwerty' }],
    bullets: ['9 lezioni graduali dalla fila guida a tutta la tastiera con feedback immediato', 'Mani trasparenti sullo schermo, pronuncia vocale e mappa di calore dei tasti', 'Completamente gratuito, senza registrazione e pronto per l’uso scolastico offline']
  },
  {
    slug: 'tr', hreflang: 'tr', htmlLang: 'tr', uiLang: 'tr', kb: 'tr_q', flag: '🇹🇷', name: 'Türkçe (Q Klavye)',
    title: 'Ücretsiz On Parmak Klavye Çalışması (Türkçe Q Klavye) | Typing Studio',
    desc: 'Reklamsız ve %100 çevrimdışı ücretsiz Türkçe Q klavye (Ğ Ü Ş İ Ö Ç) on parmak yazma egzersizleri. 9 aşamalı ders, parmak rehberi ve 3.000+ günlük kelime.',
    h1: 'Ücretsiz Türkçe Q Klavye On Parmak Çalışması',
    cta: '▶ Türkçe Q Klavye ile Başla',
    altLinks: [{ label: '🇺🇸 İngilizce (QWERTY) Çalış', query: '?lang=tr&kb=en_qwerty' }],
    bullets: ['Türkçe Q klavye (Ğ, Ü, Ş, İ, Ö, Ç ve ı/i ayrımı) tam desteği', 'Ekranda canlı parmak rehberi, sesli okuma ve tuş ısı haritası', 'Ücretsiz, kayıt gerektirmez ve internetsiz bilgisayar sınıflarında çalışır']
  },
  {
    slug: 'ru', hreflang: 'ru', htmlLang: 'ru', uiLang: 'ru', kb: 'ru_jcuken', flag: '🇷🇺', name: 'Русский (ЙЦУКЕН / ЯВЕРТЫ)',
    title: 'Бесплатный тренажёр слепой печати (ЙЦУКЕН и ЯВЕРТЫ) | Typing Studio',
    desc: 'Бесплатный тренажёр слепой десятипальцевой печати без рекламы и 100% офлайн. Раскладки ЙЦУКЕН и фонетическая ЯВЕРТЫ, 9 уроков и более 3 000 русских слов.',
    h1: 'Бесплатный тренажёр слепой печати на русском',
    cta: '▶ Начать печать (ЙЦУКЕН)',
    altLinks: [{ label: '⌨️ Фонетическая раскладка (ЯВЕРТЫ)', query: '?lang=ru&kb=ru_jcuken&variant=phonetic' }],
    bullets: ['Полная русская раскладка ЙЦУКЕН (включая Х, Ъ, Э) и переключение на ЯВЕРТЫ', 'Подсказка положения пальцев на экране и тепловая карта точности', 'Бесплатно, без регистрации, работает офлайн в одном HTML-файле']
  },
  {
    slug: 'ar', hreflang: 'ar', htmlLang: 'ar', dir: 'rtl', uiLang: 'ar', kb: 'ar_101', flag: '🇸🇦', name: 'العربية (101)',
    title: 'تدريب مجاني على الطباعة باللمس باللغة العربية (10 أصابع) | Typing Studio',
    desc: 'تعلّم الطباعة السريعة باللمس باللغة العربية مجاناً، بدون إعلانات وبدون إنترنت 100%. لوحة مفاتيح عربية 101 كاملة مع 9 دروس متدرجة ودليل أصابع مرئي.',
    h1: 'تدريب مجاني على الطباعة باللمس باللغة العربية',
    cta: '▶ ابدأ التدريب باللغة العربية',
    altLinks: [{ label: '🇺🇸 تدريب الطباعة بالإنجليزية (QWERTY)', query: '?lang=ar&kb=en_qwerty' }],
    bullets: ['لوحة مفاتيح عربية 101 كاملة (بما فيها ج، د، ط) مع دعم كامل للكتابة من اليمين لليسار', 'دليل أصابع شفاف على الشاشة وخريطة حرارية لتحديد المفاتيح الضعيفة', 'مجاني تماماً، دون تسجيل، ويعمل دون إنترنت في مختبرات المدارس']
  }
];

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHreflangLinks() {
  const lines = [
    `  <link rel="alternate" hreflang="x-default" href="${SITE_BASE}/">`
  ];
  for (const p of SEO_PAGES) {
    lines.push(`  <link rel="alternate" hreflang="${p.hreflang}" href="${SITE_BASE}/lang/${p.slug}/">`);
  }
  return lines.join('\n');
}

// Only pass build-time paths to the counter. Never forward the query, fragment or document title.
function countPublicVisit(path, title, entrances) {
  if (location.origin !== 'https://peterkuo.github.io' ||
      (location.pathname !== path && location.pathname !== path + 'index.html') ||
      window.top !== window.self || !navigator.onLine) return;

  // The language page already counted this navigation. A later reload is a new view.
  if (entrances && document.referrer && window.performance?.getEntriesByType?.('navigation')[0]?.type !== 'reload') {
    const from = new URL(document.referrer);
    if (from.origin === location.origin && entrances.includes(from.pathname.replace(/index\.html$/, ''))) return;
  }

  function countVisit() {
    if (document.visibilityState !== 'visible' || document.prerendering) return;
    document.removeEventListener('visibilitychange', countVisit);
    if (!navigator.onLine) return;
    const endpoint = 'https://taione.goatcounter.com/count?p=' + path +
      '&t=' + title + '&rnd=' + Math.random().toString(36).slice(2);
    fetch(endpoint, {
      mode: 'no-cors', credentials: 'omit', referrerPolicy: 'origin', cache: 'no-store'
    }).catch(() => {});
  }
  document.addEventListener('visibilitychange', countVisit);
  countVisit();
}

function pageViewScript(slug) {
  const root = new URL(SITE_BASE).pathname + '/';
  const paths = SEO_PAGES.map(p => root + 'lang/' + p.slug + '/');
  const path = slug ? root + 'lang/' + slug + '/' : root;
  const title = slug ? 'typing-studio-' + slug : 'typing-studio';
  const args = [path, title, slug ? null : paths].map(v => JSON.stringify(v)).join(', ');
  return '(' + countPublicVisit.toString() + ')(' + args + ');';
}

function buildSeoPageHtml(page) {
  const canonicalUrl = `${SITE_BASE}/lang/${page.slug}/`;
  const appUrl = `../../index.html?lang=${encodeURIComponent(page.uiLang)}&kb=${encodeURIComponent(page.kb)}`;
  const dirAttr = page.dir === 'rtl' ? ' dir="rtl"' : '';
  const altButtonsHtml = (page.altLinks || []).map(a =>
    `<a class="btn-sub" href="../../index.html${escapeHtml(a.query)}">${escapeHtml(a.label)}</a>`
  ).join('\n        ');
  const bulletsHtml = page.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('\n        ');
  const langNavHtml = SEO_PAGES.map(p => {
    const active = p.slug === page.slug ? ' class="active"' : '';
    return `<a href="../${p.slug}/"${active}>${p.flag} ${escapeHtml(p.name)}</a>`;
  }).join('\n        ');

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Typing Studio',
    url: canonicalUrl,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any (Web Browser, Offline HTML)',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Person', name: 'TaiOne', url: 'https://peterkuo.github.io/' },
    inLanguage: page.htmlLang,
    description: page.desc
  });

  return `<!DOCTYPE html>
<html lang="${page.htmlLang}"${dirAttr}>
<head>
  <meta charset="UTF-8">
  <meta name="author" content="TaiOne">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.desc)}">
  <link rel="canonical" href="${canonicalUrl}">
${buildHreflangLinks()}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="TaiOne · Typing Studio">
  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.desc)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${OG_IMAGE}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.desc)}">
  <meta name="twitter:image" content="${OG_IMAGE}">
  <link rel="icon" type="image/svg+xml" href="../../icon.svg">
  <link rel="manifest" href="../../manifest.json">
  <meta name="theme-color" content="#0284c7">
  <script type="application/ld+json">${jsonLd}</script>
  <style>
    :root { --bg:#f8f7f3; --card:#ffffff; --text:#1e293b; --muted:#475569; --accent:#0284c7; --accent-h:#0369a1; --border:#e2e8f0; }
    @media (prefers-color-scheme: dark) {
      :root { --bg:#0f172a; --card:#1e293b; --text:#f1f5f9; --muted:#94a3b8; --accent:#38bdf8; --accent-h:#0ea5e9; --border:#334155; }
    }
    * { box-sizing: border-box; }
    body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif; background:var(--bg); color:var(--text); line-height:1.65; }
    main { max-width: 780px; margin: 0 auto; padding: 36px 20px 56px; }
    .card { background:var(--card); border:1px solid var(--border); border-radius:20px; padding:32px 28px; box-shadow:0 8px 28px rgba(15,23,42,0.06); }
    .badge { display:inline-block; font-size:13px; font-weight:700; padding:4px 12px; border-radius:999px; background:rgba(2,132,199,0.12); color:var(--accent); margin-bottom:12px; }
    h1 { margin:0 0 12px; font-size:clamp(24px, 4vw, 34px); line-height:1.25; }
    .desc { margin:0 0 22px; color:var(--muted); font-size:16px; }
    .actions { display:flex; flex-wrap:wrap; gap:12px; margin-bottom:24px; }
    .btn-primary { display:inline-block; padding:13px 24px; border-radius:12px; background:var(--accent); color:#fff; font-weight:700; font-size:16px; text-decoration:none; transition:background .15s; }
    .btn-primary:hover { background:var(--accent-h); }
    .btn-sub { display:inline-block; padding:12px 18px; border-radius:12px; border:1px solid var(--border); color:var(--text); font-weight:600; font-size:14px; text-decoration:none; }
    .btn-sub:hover { border-color:var(--accent); color:var(--accent); }
    ul { margin:0; padding-inline-start:20px; color:var(--text); }
    li { margin-bottom:8px; }
    .langs { margin-top:28px; padding-top:20px; border-top:1px solid var(--border); display:flex; flex-wrap:wrap; gap:8px; }
    .langs a { font-size:13px; padding:5px 10px; border-radius:8px; border:1px solid var(--border); color:var(--muted); text-decoration:none; }
    .langs a:hover, .langs a.active { border-color:var(--accent); color:var(--accent); font-weight:700; }
  </style>
</head>
<body>
  <main>
    <article class="card">
      <div class="badge">${page.flag} Typing Studio · 17 Languages · 100% Offline</div>
      <h1>${escapeHtml(page.h1)}</h1>
      <p class="desc">${escapeHtml(page.desc)}</p>
      <div class="actions">
        <a class="btn-primary" href="${appUrl}">${escapeHtml(page.cta)}</a>
        ${altButtonsHtml}
      </div>
      <ul>
        ${bulletsHtml}
      </ul>
      <nav class="langs" aria-label="Languages">
        ${langNavHtml}
      </nav>
    </article>
  </main>
  <script>
    ${pageViewScript(page.slug)}
  </script>
</body>
</html>
`;
}

function buildSitemapXml() {
  const xhtmlLinks = [
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_BASE}/"/>`,
    ...SEO_PAGES.map(p => `    <xhtml:link rel="alternate" hreflang="${p.hreflang}" href="${SITE_BASE}/lang/${p.slug}/"/>`)
  ].join('\n');

  const urls = [
    `  <url>\n    <loc>${SITE_BASE}/</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>1.0</priority>\n${xhtmlLinks}\n  </url>`,
    ...SEO_PAGES.map(p =>
      `  <url>\n    <loc>${SITE_BASE}/lang/${p.slug}/</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>0.9</priority>\n${xhtmlLinks}\n  </url>`
    )
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

function buildSeoAssets(rootDir) {
  const root = rootDir || path.resolve(__dirname, '..');
  for (const page of SEO_PAGES) {
    const dir = path.join(root, 'lang', page.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), buildSeoPageHtml(page), 'utf8');
  }
  fs.writeFileSync(path.join(root, 'sitemap.xml'), buildSitemapXml(), 'utf8');
  fs.writeFileSync(
    path.join(root, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_BASE}/sitemap.xml\n`,
    'utf8'
  );
  console.log(`Generated ${SEO_PAGES.length} multilingual SEO landing pages + sitemap.xml + robots.txt`);
}

if (require.main === module) {
  buildSeoAssets();
}

module.exports = { buildSeoAssets, SEO_PAGES, pageViewScript };
