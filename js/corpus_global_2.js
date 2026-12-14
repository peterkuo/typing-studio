/**
 * ============================================================
 * 全球多國語言擴充包 — 第二波（歐洲主力）：🇩🇪 德語 QWERTZ + 🇮🇹 義大利語 + 🇫🇷 法語 AZERTY
 * 100% 原創整理基礎日常核心語彙，零版權風險
 * ============================================================
 */

// ==================== 10. 🇩🇪 德語 (QWERTZ) ====================
GLOBAL_PACKS.push({
  layoutId: 'de_qwertz',
  uiLang: 'de',
  langPrefix: 'de',
  flag: '🇩🇪',
  nativeName: 'Deutsch',
  shortUi: 'DE',
  kbNative: 'Deutsch (QWERTZ)',
  kbShort: '🇩🇪 QWERTZ',
  ttsLang: 'de-DE',
  mode: 'direct',
  keyOverrides: { KeyY: 'Z', KeyZ: 'Y', Semicolon: 'Ö', Minus: 'ß', BracketLeft: 'Ü', Quote: 'Ä' },
  variantKeyOverrides: {
    standard: { KeyY: 'Z', KeyZ: 'Y', Semicolon: 'Ö', Minus: 'ß', BracketLeft: 'Ü', Quote: 'Ä' },
    qwerty: {}
  },
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (A S D F J K L Ö)', titleEn: 'Lesson 1: Home Row (A S D F J K L Ö)', titleLocal: 'Lektion 1: Grundreihe (A S D F J K L Ö)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (G H R T Z U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Z U)', titleLocal: 'Lektion 2: Mitte & oben (G H R T Z U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (Q W E I O P)', titleEn: 'Lesson 3: Top Row Outer (Q W E I O P)', titleLocal: 'Lektion 3: Obere Reihe (Q W E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (Y X C V B N)', titleEn: 'Lesson 4: Bottom Left (Y X C V B N)', titleLocal: 'Lektion 4: Untere Reihe links (Y X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (M , . /)', titleEn: 'Lesson 5: Bottom Right (M , . /)', titleLocal: 'Lektion 5: Untere Reihe rechts (M , . /)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：德語變音與 ß (Ä Ö Ü ß)', titleEn: 'Lesson 6: German Umlauts & ß (Ä Ö Ü ß)', titleLocal: 'Lektion 6: Umlaute & ß (Ä Ö Ü ß)', newKeys: ['Minus', 'BracketLeft', 'Quote'] },
    { id: 7, title: '第 7 課：數字排左半 (1–5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'Lektion 7: Zahlen links (1–5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6–0)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'Lektion 8: Zahlen rechts (6–0)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰 (43 鍵)', titleEn: 'Lesson 9: All 43 Keys Challenge', titleLocal: 'Lektion 9: Alle 43 Tasten', newKeys: [] }
  ],
  decks: [
    {
      id: 'de_basic',
      label: '🇩🇪 Grundwortschatz (Anfänger)',
      words: [
        ['hallo', 980, 'hello'], ['danke', 975, 'thanks'], ['bitte', 970, 'please'], ['haus', 965, 'house'],
        ['wasser', 960, 'water'], ['sonne', 950, 'sun'], ['mond', 940, 'moon'], ['stern', 930, 'star'],
        ['meer', 935, 'sea'], ['berg', 930, 'mountain'], ['wald', 925, 'forest'], ['blume', 925, 'flower'],
        ['baum', 925, 'tree'], ['regen', 930, 'rain'], ['wind', 920, 'wind'], ['schnee', 920, 'snow'],
        ['brot', 940, 'bread'], ['milch', 930, 'milk'], ['apfel', 935, 'apple'], ['kaffee', 945, 'coffee'],
        ['tee', 930, 'tea'], ['salz', 910, 'salt'], ['licht', 925, 'light'], ['zeit', 965, 'time'],
        ['tag', 965, 'day'], ['nacht', 945, 'night'], ['morgen', 955, 'morning / tomorrow'], ['heute', 965, 'today'],
        ['gestern', 940, 'yesterday'], ['jahr', 960, 'year'], ['woche', 945, 'week'], ['monat', 935, 'month'],
        ['freund', 960, 'friend'], ['familie', 955, 'family'], ['mutter', 950, 'mother'], ['vater', 950, 'father'],
        ['kind', 955, 'child'], ['mensch', 950, 'human'], ['hund', 940, 'dog'], ['katze', 945, 'cat'],
        ['vogel', 920, 'bird'], ['fisch', 925, 'fish'], ['pferd', 910, 'horse'], ['rot', 930, 'red'],
        ['blau', 930, 'blue'], ['weiß', 935, 'white'], ['schwarz', 925, 'black'], ['gelb', 915, 'yellow'],
        ['groß', 950, 'big'], ['heiß', 930, 'hot'], ['straße', 945, 'street'], ['fuß', 925, 'foot'],
        ['gruß', 920, 'greeting'], ['spaß', 940, 'fun'], ['süß', 920, 'sweet'], ['schön', 955, 'beautiful'],
        ['können', 950, 'can'], ['hören', 940, 'hear'], ['öffnen', 930, 'open'], ['wörter', 935, 'words'],
        ['löwe', 910, 'lion'], ['vögel', 910, 'birds'], ['buch', 950, 'book'], ['tisch', 935, 'table'],
        ['stuhl', 925, 'chair'], ['fenster', 925, 'window'], ['papier', 920, 'paper'], ['stift', 915, 'pen'],
        ['gut', 965, 'good'], ['neu', 950, 'new'], ['alt', 935, 'old'], ['klein', 940, 'small'],
        ['schnell', 935, 'fast'], ['stark', 925, 'strong'], ['kalt', 925, 'cold'], ['warm', 925, 'warm']
      ]
    },
    {
      id: 'de_daily',
      label: '🏫 Schule & Alltag',
      words: [
        ['schule', 965, 'school'], ['lehrer', 950, 'teacher'], ['lehrerin', 945, 'teacher (f.)'], ['klasse', 950, 'class'],
        ['aufgabe', 940, 'task'], ['lernen', 965, 'learn'], ['lesen', 955, 'read'], ['schreiben', 955, 'write'],
        ['tippen', 950, 'type'], ['tastatur', 955, 'keyboard'], ['bildschirm', 935, 'screen'], ['computer', 945, 'computer'],
        ['internet', 945, 'internet'], ['sprache', 945, 'language'], ['wort', 950, 'word'], ['frage', 945, 'question'],
        ['antwort', 940, 'answer'], ['musik', 940, 'music'], ['sport', 935, 'sport'], ['kunst', 925, 'art'],
        ['geschichte', 930, 'history'], ['mathe', 930, 'math'], ['stadt', 955, 'city'], ['park', 935, 'park'],
        ['markt', 930, 'market'], ['laden', 930, 'shop'], ['zug', 940, 'train'], ['bus', 935, 'bus'],
        ['auto', 945, 'car'], ['fahrrad', 930, 'bicycle'], ['reise', 945, 'trip'], ['essen', 955, 'eat / food'],
        ['trinken', 945, 'drink'], ['arbeit', 955, 'work'], ['team', 935, 'team'], ['projekt', 930, 'project'],
        ['gesund', 940, 'healthy'], ['sicher', 940, 'safe'], ['zukunft', 940, 'future'], ['ziel', 935, 'goal'],
        ['erfolg', 935, 'success'], ['hilfe', 945, 'help'], ['gehen', 960, 'go'], ['kommen', 955, 'come'],
        ['machen', 960, 'make / do'], ['sehen', 955, 'see'], ['denken', 950, 'think'], ['leben', 955, 'live']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — Kostenloses 10-Finger-Schreibtraining (100% Offline)',
    appTitle: 'Typing Studio',
    navLessons: 'Lektionen', navWords: 'Wörter', navReports: 'Bericht', navOptions: 'Einstellungen',
    hoverHint: 'Maus nach oben für Einstellungen',
    speedLabel: 'Tempo', speedUnit: 'APM', accuracyLabel: 'Genauigkeit', progressLabel: 'Fortschritt',
    unlockedPrefix: 'Freigeschaltet', fullscreenEnter: '⛶ Vollbild', fullscreenExit: '✕ Beenden',
    pinIdle: '📌 Fixieren', pinActive: '📌 Fixiert', lessonLabel: 'Lektion:', deckLabel: 'Wortschatz:',
    customImportBtn: '＋ Eigene Liste', toggleHands: 'Hände-Hilfe', toggleZhEn: 'EN-Bedeutung',
    toggleSound: 'Ton', soundVoice: 'Sprache (TTS)', soundPiano: 'Klavier', soundClick: 'Klick',
    toggleProjector: 'Großschrift', toggleGamification: 'Motivation', newLineBtn: 'Neue Zeile',
    footerHintEn: '💡 Schau auf den Bildschirm — Finger auf der Grundreihe (A S D F / J K L Ö)',
    nextKeyPrefix: 'Nächste Taste: ', useFingerPrefix: '→ Nutze „', useFingerSuffix: '“',
    lessonHudPrefix: 'Lektion ', lessonHudSuffix: '', groupPrefix: 'Runde ', groupSuffix: '',
    weakHud: 'Schwächen-Training', reportsHud: 'Bericht', optionsHud: 'Einstellungen',
    repTotalKeys: 'Anschläge gesamt', repAvgSpeed: 'Ø Tempo', repAvgAcc: 'Ø Genauigkeit',
    repHeatTitle: '🗺️ 41-Tasten-Heatmap', repHeatDesc: 'Sieh auf einen Blick, welche Tasten sitzen (grün) und welche Übung brauchen (rot).',
    repHeatMastered: 'Gemeistert {n} / 41', repHeatLegNone: 'Offen', repHeatLegGood: 'Sicher (≥95%)',
    repHeatLegMid: 'Im Aufbau', repHeatLegWeak: 'Üben (<85%)',
    repWeakBtn: '🎯 Schwache Tasten üben', optTitle: 'Einstellungen', optKbLabel: 'Übungstastatur',
    optUiLangLabel: 'Oberflächensprache', optThemeTitle: 'Augenschonende Farbthemes',
    obTitle: '👋 Dein erster Schritt zum Blindschreiben (15 Sek.)', obSubtitle: 'Ab heute gilt: Blick auf den Bildschirm, nicht auf die Tastatur:',
    obStepText: 'Fühle mit beiden Zeigefingern die kleinen Erhebungen auf F und J und drücke beide Tasten einmal!',
    obLeftHint: 'Linker Zeigefinger', obRightHint: 'Rechter Zeigefinger', obWaiting: 'Drücke F und J auf deiner Tastatur',
    obDone: '🎉 Perfekt! Lege die anderen Finger daneben (A S D F / J K L Ö) und los geht’s!', obSkip: 'Überspringen',
    defaultUserName: 'Gast',
    fingers: { lp: 'Kleiner Finger L', lr: 'Ringfinger L', lm: 'Mittelfinger L', li: 'Zeigefinger L', ri: 'Zeigefinger R', rm: 'Mittelfinger R', rr: 'Ringfinger R', rp: 'Kleiner Finger R', thumb: 'Daumen', lthumb: 'Daumen L', rthumb: 'Daumen R' }
  }
});

// ==================== 11. 🇮🇹 義大利語 (IT-QWERTY) ====================
GLOBAL_PACKS.push({
  layoutId: 'it_qwerty',
  uiLang: 'it',
  langPrefix: 'it',
  flag: '🇮🇹',
  nativeName: 'Italiano',
  shortUi: 'IT',
  kbNative: 'Italiano',
  kbShort: '🇮🇹 IT',
  ttsLang: 'it-IT',
  mode: 'direct',
  keyOverrides: {},
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (A S D F J K L ;)', titleEn: 'Lesson 1: Home Row (A S D F J K L ;)', titleLocal: 'Lezione 1: Riga guida (A S D F J K L ;)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (G H R T Y U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Y U)', titleLocal: 'Lezione 2: Centro e riga superiore (G H R T Y U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (Q W E I O P)', titleEn: 'Lesson 3: Top Row Outer (Q W E I O P)', titleLocal: 'Lezione 3: Riga superiore (Q W E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (Z X C V B N)', titleEn: 'Lesson 4: Bottom Left (Z X C V B N)', titleLocal: 'Lezione 4: Riga inferiore sin. (Z X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (M , . /)', titleEn: 'Lesson 5: Bottom Right (M , . /)', titleLocal: 'Lezione 5: Riga inferiore des. (M , . /)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：26 字母綜合複習', titleEn: 'Lesson 6: All 26 Letters Review', titleLocal: 'Lezione 6: Ripasso 26 lettere', newKeys: [] },
    { id: 7, title: '第 7 課：數字排左半 (1–5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'Lezione 7: Numeri sinistra (1–5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6–0)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'Lezione 8: Numeri destra (6–0)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', titleLocal: 'Lezione 9: Sfida 41 tasti', newKeys: [] }
  ],
  decks: [
    {
      id: 'it_basic',
      label: '🇮🇹 Parole di Base (Principianti)',
      words: [
        ['ciao', 980, 'hello'], ['grazie', 975, 'thank you'], ['casa', 965, 'house'], ['acqua', 960, 'water'],
        ['sole', 950, 'sun'], ['luna', 940, 'moon'], ['mare', 945, 'sea'], ['stella', 930, 'star'],
        ['fiore', 925, 'flower'], ['albero', 925, 'tree'], ['pane', 940, 'bread'], ['latte', 930, 'milk'],
        ['mela', 925, 'apple'], ['pizza', 945, 'pizza'], ['pasta', 945, 'pasta'], ['luce', 925, 'light'],
        ['voce', 920, 'voice'], ['pace', 925, 'peace'], ['vita', 955, 'life'], ['mano', 945, 'hand'],
        ['cuore', 950, 'heart'], ['amico', 960, 'friend'], ['famiglia', 955, 'family'], ['madre', 945, 'mother'],
        ['padre', 945, 'father'], ['gatto', 940, 'cat'], ['cane', 940, 'dog'], ['pesce', 915, 'fish'],
        ['rosso', 925, 'red'], ['blu', 925, 'blue'], ['verde', 925, 'green'], ['bianco', 920, 'white'],
        ['nero', 920, 'black'], ['giallo', 915, 'yellow'], ['oggi', 965, 'today'], ['domani', 955, 'tomorrow'],
        ['ieri', 940, 'yesterday'], ['ora', 960, 'now'], ['sempre', 950, 'always'], ['tempo', 965, 'time'],
        ['giorno', 955, 'day'], ['notte', 945, 'night'], ['anno', 960, 'year'], ['libro', 950, 'book'],
        ['tavolo', 930, 'table'], ['sedia', 920, 'chair'], ['porta', 930, 'door'], ['finestra', 920, 'window'],
        ['buono', 950, 'good'], ['grande', 945, 'big'], ['piccolo', 940, 'small'], ['nuovo', 945, 'new'],
        ['felice', 945, 'happy'], ['bello', 950, 'beautiful'], ['caldo', 920, 'hot'], ['freddo', 920, 'cold']
      ]
    },
    {
      id: 'it_daily',
      label: '🏫 Scuola e Vita Quotidiana',
      words: [
        ['scuola', 965, 'school'], ['maestro', 945, 'teacher'], ['studente', 950, 'student'], ['classe', 950, 'class'],
        ['compito', 935, 'homework'], ['esame', 930, 'exam'], ['biblioteca', 925, 'library'], ['quaderno', 925, 'notebook'],
        ['zaino', 920, 'backpack'], ['scienza', 925, 'science'], ['storia', 935, 'history'], ['arte', 930, 'art'],
        ['musica', 940, 'music'], ['sport', 930, 'sport'], ['lingua', 940, 'language'], ['parola', 945, 'word'],
        ['tastiera', 955, 'keyboard'], ['schermo', 940, 'screen'], ['computer', 945, 'computer'], ['internet', 945, 'internet'],
        ['messaggio', 930, 'message'], ['strada', 945, 'street'], ['parco', 935, 'park'], ['piazza', 935, 'square'],
        ['negozio', 930, 'shop'], ['treno', 935, 'train'], ['viaggio', 945, 'travel'], ['lavoro', 955, 'work'],
        ['salute', 940, 'health'], ['futuro', 940, 'future'], ['sogno', 940, 'dream'], ['sorriso', 935, 'smile'],
        ['mangiare', 950, 'eat'], ['bere', 935, 'drink'], ['vedere', 955, 'see'], ['parlare', 955, 'speak'],
        ['leggere', 950, 'read'], ['scrivere', 950, 'write'], ['imparare', 955, 'learn'], ['studiare', 950, 'study']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — Dattilografia gratis, senza pubblicità e 100% offline',
    appTitle: 'Typing Studio',
    navLessons: 'Lezioni', navWords: 'Parole', navReports: 'Report', navOptions: 'Impostazioni',
    hoverHint: 'Passa il mouse in alto per le impostazioni',
    speedLabel: 'Velocità', speedUnit: 'PPM', accuracyLabel: 'Precisione', progressLabel: 'Progresso',
    unlockedPrefix: 'Sbloccati', fullscreenEnter: '⛶ Schermo intero', fullscreenExit: '✕ Esci',
    pinIdle: '📌 Fissa', pinActive: '📌 Fissato', lessonLabel: 'Lezione:', deckLabel: 'Vocabolario:',
    customImportBtn: '＋ Importa', toggleHands: 'Guida mani', toggleZhEn: 'Traduzione EN',
    toggleSound: 'Audio', soundVoice: 'Voce (TTS)', soundPiano: 'Piano', soundClick: 'Clic',
    toggleProjector: 'Testo grande', toggleGamification: 'Motivazione', newLineBtn: 'Nuova riga',
    footerHintEn: '💡 Guarda lo schermo e tieni le dita sulla riga guida (A S D F / J K L ;)',
    nextKeyPrefix: 'Prossimo tasto: ', useFingerPrefix: '→ Usa "', useFingerSuffix: '"',
    lessonHudPrefix: 'Lezione ', lessonHudSuffix: '', groupPrefix: 'Serie ', groupSuffix: '',
    weakHud: 'Tasti difficili', reportsHud: 'Report', optionsHud: 'Impostazioni',
    repTotalKeys: 'Battute totali', repAvgSpeed: 'Velocità media', repAvgAcc: 'Precisione media',
    repHeatTitle: '🗺️ Mappa di calore 41 tasti', repHeatDesc: 'Scopri a colpo d’occhio quali tasti padroneggi (verde) e quali esercitare (rosso).',
    repHeatMastered: 'Padroneggiati {n} / 41', repHeatLegNone: 'Nuovo', repHeatLegGood: 'Ottimo (≥95%)',
    repHeatLegMid: 'In corso', repHeatLegWeak: 'Da migliorare',
    repWeakBtn: '🎯 Allena tasti difficili', optTitle: 'Impostazioni', optKbLabel: 'Tastiera di pratica',
    optUiLangLabel: 'Lingua interfaccia', optThemeTitle: 'Temi salva-vista',
    obTitle: '👋 Primo passo nella dattilografia (15 s)', obSubtitle: 'Da oggi guarda lo schermo e non la tastiera:',
    obStepText: 'Senti con gli indici i piccoli rilievi sui tasti F e J e premili una volta ciascuno!',
    obLeftHint: 'Indice sinistro', obRightHint: 'Indice destro', obWaiting: 'Premi F e J sulla tastiera',
    obDone: '🎉 Perfetto! Appoggia le altre dita accanto (A S D F / J K L ;) e iniziamo!', obSkip: 'Salta',
    defaultUserName: 'Ospite',
    fingers: { lp: 'Mignolo sin.', lr: 'Anulare sin.', lm: 'Medio sin.', li: 'Indice sin.', ri: 'Indice des.', rm: 'Medio des.', rr: 'Anulare des.', rp: 'Mignolo des.', thumb: 'Pollici', lthumb: 'Pollice sin.', rthumb: 'Pollice des.' }
  }
});

// ==================== 12. 🇫🇷 法語 (AZERTY) ====================
GLOBAL_PACKS.push({
  layoutId: 'fr_azerty',
  uiLang: 'fr',
  langPrefix: 'fr',
  flag: '🇫🇷',
  nativeName: 'Français',
  shortUi: 'FR',
  kbNative: 'Français (AZERTY)',
  kbShort: '🇫🇷 AZERTY',
  ttsLang: 'fr-FR',
  mode: 'direct',
  keyOverrides: { KeyQ: 'A', KeyA: 'Q', KeyW: 'Z', KeyZ: 'W', Semicolon: 'M', KeyM: ',' },
  variantKeyOverrides: {
    standard: { KeyQ: 'A', KeyA: 'Q', KeyW: 'Z', KeyZ: 'W', Semicolon: 'M', KeyM: ',' },
    qwerty: {}
  },
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (Q S D F J K L M)', titleEn: 'Lesson 1: Home Row (Q S D F J K L M)', titleLocal: 'Leçon 1 : Rangée guide (Q S D F J K L M)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (G H R T Y U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Y U)', titleLocal: 'Leçon 2 : Centre et haut (G H R T Y U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (A Z E I O P)', titleEn: 'Lesson 3: Top Row Outer (A Z E I O P)', titleLocal: 'Leçon 3 : Rangée supérieure (A Z E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (W X C V B N)', titleEn: 'Lesson 4: Bottom Left (W X C V B N)', titleLocal: 'Leçon 4 : Rangée inférieure gauche (W X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (, ; : !)', titleEn: 'Lesson 5: Bottom Right', titleLocal: 'Leçon 5 : Rangée inférieure droite', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：AZERTY 26 字母複習', titleEn: 'Lesson 6: All 26 AZERTY Letters', titleLocal: 'Leçon 6 : Révision des 26 lettres AZERTY', newKeys: [] },
    { id: 7, title: '第 7 課：數字排左半 (1–5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'Leçon 7 : Rangée supérieure gauche', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6–0)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'Leçon 8 : Rangée supérieure droite', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', titleLocal: 'Leçon 9 : Défi complet (41 touches)', newKeys: [] }
  ],
  decks: [
    {
      id: 'fr_basic',
      label: '🇫🇷 Mots de Base (Débutant)',
      words: [
        ['bonjour', 980, 'hello'], ['merci', 975, 'thank you'], ['maison', 965, 'house'], ['eau', 960, 'water'],
        ['soleil', 950, 'sun'], ['lune', 940, 'moon'], ['mer', 940, 'sea'], ['fleur', 925, 'flower'],
        ['arbre', 925, 'tree'], ['pain', 940, 'bread'], ['lait', 930, 'milk'], ['pomme', 930, 'apple'],
        ['pluie', 930, 'rain'], ['vent', 920, 'wind'], ['neige', 920, 'snow'], ['ciel', 935, 'sky'],
        ['terre', 935, 'earth'], ['vie', 955, 'life'], ['main', 945, 'hand'], ['coeur', 945, 'heart'],
        ['ami', 960, 'friend'], ['famille', 955, 'family'], ['maman', 950, 'mom'], ['papa', 950, 'dad'],
        ['enfant', 950, 'child'], ['chat', 945, 'cat'], ['chien', 945, 'dog'], ['oiseau', 920, 'bird'],
        ['poisson', 920, 'fish'], ['rouge', 925, 'red'], ['bleu', 930, 'blue'], ['vert', 925, 'green'],
        ['blanc', 920, 'white'], ['noir', 920, 'black'], ['jaune', 915, 'yellow'], ['jour', 960, 'day'],
        ['nuit', 945, 'night'], ['matin', 950, 'morning'], ['soir', 940, 'evening'], ['demain', 955, 'tomorrow'],
        ['hier', 940, 'yesterday'], ['temps', 965, 'time'], ['semaine', 945, 'week'], ['mois', 940, 'month'],
        ['livre', 950, 'book'], ['table', 935, 'table'], ['chaise', 925, 'chair'], ['porte', 930, 'door'],
        ['bon', 955, 'good'], ['grand', 945, 'big'], ['petit', 945, 'small'], ['nouveau', 940, 'new'],
        ['heureux', 940, 'happy'], ['beau', 945, 'beautiful'], ['chaud', 920, 'hot'], ['froid', 920, 'cold']
      ]
    },
    {
      id: 'fr_daily',
      label: '🏫 École et Vie Quotidienne',
      words: [
        ['ecole', 965, 'school'], ['professeur', 945, 'teacher'], ['eleve', 950, 'student'], ['classe', 950, 'class'],
        ['devoir', 935, 'homework'], ['examen', 930, 'exam'], ['cahier', 930, 'notebook'], ['crayon', 925, 'pencil'],
        ['science', 925, 'science'], ['histoire', 935, 'history'], ['art', 930, 'art'], ['musique', 940, 'music'],
        ['sport', 935, 'sport'], ['langue', 945, 'language'], ['mot', 950, 'word'], ['lettre', 935, 'letter'],
        ['clavier', 955, 'keyboard'], ['ecran', 940, 'screen'], ['ordinateur', 945, 'computer'], ['internet', 945, 'internet'],
        ['message', 935, 'message'], ['ville', 955, 'city'], ['rue', 945, 'street'], ['parc', 935, 'park'],
        ['train', 935, 'train'], ['voiture', 940, 'car'], ['velo', 925, 'bicycle'], ['voyage', 945, 'travel'],
        ['travail', 955, 'work'], ['equipe', 935, 'team'], ['projet', 930, 'project'], ['sante', 940, 'health'],
        ['avenir', 940, 'future'], ['espoir', 925, 'hope'], ['sourire', 935, 'smile'], ['manger', 950, 'eat'],
        ['boire', 935, 'drink'], ['voir', 955, 'see'], ['parler', 955, 'speak'], ['lire', 950, 'read'],
        ['ecrire', 950, 'write'], ['apprendre', 955, 'learn'], ['etudier', 950, 'study'], ['jouer', 945, 'play']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — Dactylographie gratuite, sans pub et 100% hors ligne',
    appTitle: 'Typing Studio',
    navLessons: 'Leçons', navWords: 'Mots', navReports: 'Bilans', navOptions: 'Réglages',
    hoverHint: 'Survolez le haut pour les réglages',
    speedLabel: 'Vitesse', speedUnit: 'MPM', accuracyLabel: 'Précision', progressLabel: 'Progrès',
    unlockedPrefix: 'Débloquées', fullscreenEnter: '⛶ Plein écran', fullscreenExit: '✕ Quitter',
    pinIdle: '📌 Épingler', pinActive: '📌 Épinglé', lessonLabel: 'Leçon :', deckLabel: 'Vocabulaire :',
    customImportBtn: '＋ Importer', toggleHands: 'Mains guides', toggleZhEn: 'Traduction EN',
    toggleSound: 'Son', soundVoice: 'Voix (TTS)', soundPiano: 'Piano', soundClick: 'Clic',
    toggleProjector: 'Grand texte', toggleGamification: 'Motivation', newLineBtn: 'Nouvelle ligne',
    footerHintEn: '💡 Regardez l’écran et placez vos doigts sur la rangée guide (Q S D F / J K L M)',
    nextKeyPrefix: 'Touche suivante : ', useFingerPrefix: '→ Utilisez « ', useFingerSuffix: ' »',
    lessonHudPrefix: 'Leçon ', lessonHudSuffix: '', groupPrefix: 'Série ', groupSuffix: '',
    weakHud: 'Touches difficiles', reportsHud: 'Bilans', optionsHud: 'Réglages',
    repTotalKeys: 'Frappes totales', repAvgSpeed: 'Vitesse moy.', repAvgAcc: 'Précision moy.',
    repHeatTitle: '🗺️ Carte de maîtrise (41 touches)', repHeatDesc: 'Visualisez vos touches maîtrisées (vert) et à travailler (rouge).',
    repHeatMastered: 'Maîtrisées {n} / 41', repHeatLegNone: 'Nouveau', repHeatLegGood: 'Maîtrisée (≥95%)',
    repHeatLegMid: 'En cours', repHeatLegWeak: 'À travailler',
    repWeakBtn: '🎯 Travailler les touches difficiles', optTitle: 'Réglages', optKbLabel: 'Clavier d’exercice',
    optUiLangLabel: 'Langue de l’interface', optThemeTitle: 'Thèmes confort visuel',
    obTitle: '👋 Votre premier pas en dactylo (15 s)', obSubtitle: 'Dès aujourd’hui, regardez l’écran sans regarder le clavier :',
    obStepText: 'Avec vos deux index, sentez les petits repères sur F et J puis appuyez une fois sur chacun !',
    obLeftHint: 'Index gauche', obRightHint: 'Index droit', obWaiting: 'Appuyez sur F et J',
    obDone: '🎉 Parfait ! Posez les autres doigts à côté (Q S D F / J K L M) et commençons !', obSkip: 'Passer',
    defaultUserName: 'Invité',
    fingers: { lp: 'Auriculaire G', lr: 'Annulaire G', lm: 'Majeur G', li: 'Index G', ri: 'Index D', rm: 'Majeur D', rr: 'Annulaire D', rp: 'Auriculaire D', thumb: 'Pouces', lthumb: 'Pouce G', rthumb: 'Pouce D' }
  }
});
