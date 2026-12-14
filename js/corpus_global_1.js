/**
 * ============================================================
 * 全球多國語言擴充註冊表 (GLOBAL_PACKS) — 第一波：🇧🇷 葡萄牙語 + 🇨🇳 簡體中文拼音
 * 100% 原創整理基礎日常核心語彙，零版權風險
 * ============================================================
 */

const GLOBAL_PACKS = [];

// 第三階段：本國標準 ⇄ 外國人友善模式切換註冊表
const KB_VARIANT_CONFIG = {
  ru_jcuken: {
    defaultId: 'standard',
    options: [
      { id: 'standard', label: 'ЙЦУКЕН' },
      { id: 'phonetic', label: 'Phonetic (ЯВЕРТЫ)' }
    ]
  },
  vi_telex: {
    defaultId: 'telex',
    options: [
      { id: 'telex', label: 'Telex' },
      { id: 'vni', label: 'VNI' }
    ]
  },
  fr_azerty: {
    defaultId: 'standard',
    options: [
      { id: 'standard', label: 'AZERTY' },
      { id: 'qwerty', label: 'QWERTY' }
    ]
  },
  de_qwertz: {
    defaultId: 'standard',
    options: [
      { id: 'standard', label: 'QWERTZ' },
      { id: 'qwerty', label: 'QWERTY' }
    ]
  }
};

const ACTIVE_KB_VARIANTS = {};

function getActiveKbVariant(layoutId) {
  const cfg = KB_VARIANT_CONFIG[layoutId];
  if (!cfg) return 'standard';
  const cur = ACTIVE_KB_VARIANTS[layoutId];
  if (cur && cfg.options.some(o => o.id === cur)) return cur;
  return cfg.defaultId;
}

function setActiveKbVariant(layoutId, variantId) {
  const cfg = KB_VARIANT_CONFIG[layoutId];
  if (!cfg) return;
  const valid = cfg.options.some(o => o.id === variantId) ? variantId : cfg.defaultId;
  ACTIVE_KB_VARIANTS[layoutId] = valid;
}

function getEffectiveKeyOverrides(packOrLayoutId) {
  const pack = (typeof packOrLayoutId === 'string')
    ? getGlobalPackByLayout(packOrLayoutId)
    : packOrLayoutId;
  if (!pack) return {};
  if (pack.variantKeyOverrides) {
    const v = getActiveKbVariant(pack.layoutId);
    if (Object.prototype.hasOwnProperty.call(pack.variantKeyOverrides, v)) {
      return pack.variantKeyOverrides[v] || {};
    }
  }
  return pack.keyOverrides || {};
}

// 越南文 VNI 轉換表（1=sắc, 2=huyền, 3=hỏi, 4=ngã, 5=nặng, 6=â/ê/ô, 7=ơ/ư, 8=ă, 9=đ）
const VI_VNI_MAP = {
  'đ': 'd9',
  'á': 'a1', 'à': 'a2', 'ả': 'a3', 'ã': 'a4', 'ạ': 'a5',
  'ă': 'a8', 'ắ': 'a81', 'ằ': 'a82', 'ẳ': 'a83', 'ẵ': 'a84', 'ặ': 'a85',
  'â': 'a6', 'ấ': 'a61', 'ầ': 'a62', 'ẩ': 'a63', 'ẫ': 'a64', 'ậ': 'a65',
  'é': 'e1', 'è': 'e2', 'ẻ': 'e3', 'ẽ': 'e4', 'ẹ': 'e5',
  'ê': 'e6', 'ế': 'e61', 'ề': 'e62', 'ể': 'e63', 'ễ': 'e64', 'ệ': 'e65',
  'í': 'i1', 'ì': 'i2', 'ỉ': 'i3', 'ĩ': 'i4', 'ị': 'i5',
  'ó': 'o1', 'ò': 'o2', 'ỏ': 'o3', 'õ': 'o4', 'ọ': 'o5',
  'ô': 'o6', 'ố': 'o61', 'ồ': 'o62', 'ổ': 'o63', 'ỗ': 'o64', 'ộ': 'o65',
  'ơ': 'o7', 'ớ': 'o71', 'ờ': 'o72', 'ở': 'o73', 'ỡ': 'o74', 'ợ': 'o75',
  'ú': 'u1', 'ù': 'u2', 'ủ': 'u3', 'ũ': 'u4', 'ụ': 'u5',
  'ư': 'u7', 'ứ': 'u71', 'ừ': 'u72', 'ử': 'u73', 'ữ': 'u74', 'ự': 'u75',
  'ý': 'y1', 'ỳ': 'y2', 'ỷ': 'y3', 'ỹ': 'y4', 'ỵ': 'y5'
};

function viCharToVniSeq(ch) {
  const low = String(ch || '').toLowerCase();
  if (VI_VNI_MAP[low]) return VI_VNI_MAP[low];
  return /^[a-z0-9]$/.test(low) ? low : '';
}

function viWordToVni(word) {
  let out = '';
  for (const ch of Array.from(String(word || '').toLowerCase())) {
    if (ch === ' ') continue;
    const seq = viCharToVniSeq(ch);
    if (!seq) return '';
    out += seq;
  }
  return out;
}

function getGlobalPackByLayout(layoutId) {
  return GLOBAL_PACKS.find(p => p.layoutId === layoutId) || null;
}

function getGlobalPackByUiLang(uiLang) {
  return GLOBAL_PACKS.find(p => p.uiLang === uiLang) || null;
}

// 通用拉丁鍵盤字元轉實體鍵位（支援 keyOverrides，例如 Ç / Ö / ß / Z↔Y / A↔Q）
function mapLatinCharWithOverrides(ch, keyOverrides) {
  const low = String(ch || '').toLowerCase();
  if (keyOverrides) {
    for (const [code, label] of Object.entries(keyOverrides)) {
      if (label.toLowerCase() === low) return code;
    }
  }
  const extraBase = { 'ı': 'i', 'đ': 'd', 'ł': 'l', 'ø': 'o', 'ß': 's' };
  const base = extraBase[low] || low.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (keyOverrides) {
    for (const [code, label] of Object.entries(keyOverrides)) {
      if (label.toLowerCase() === base) return code;
    }
  }
  return EN_CHAR_TO_CODE[base] || null;
}

// 通用多國語系單字元轉實體鍵位（統一支援 keyOverrides、shiftKeyOverrides 與 charToKeySpec）
function resolveGlobalCharSpec(pack, ch) {
  if (!pack || !ch) return null;
  if (typeof pack.charToKeySpec === 'function') {
    return pack.charToKeySpec(ch);
  }
  const activeOv = (typeof getEffectiveKeyOverrides === 'function')
    ? getEffectiveKeyOverrides(pack)
    : (pack.keyOverrides || {});
  if (typeof pack.charToCode === 'function') {
    const c = pack.charToCode(ch);
    return c ? { code: c, shift: false } : null;
  }
  if (pack.nonLatinKeycaps) {
    const up = ch.toUpperCase() === 'Ё' ? 'Е' : ch.toUpperCase();
    for (const [kCode, kLabel] of Object.entries(activeOv)) {
      if (kLabel === ch || String(kLabel).toUpperCase() === up) {
        return { code: kCode, shift: false };
      }
    }
    if (pack.shiftKeyOverrides) {
      for (const [kCode, kLabel] of Object.entries(pack.shiftKeyOverrides)) {
        if (kLabel === ch) return { code: kCode, shift: true };
      }
    }
    return null;
  }
  const c = mapLatinCharWithOverrides(ch, activeOv);
  return c ? { code: c, shift: false } : null;
}

// ==================== 6. 🇧🇷 葡萄牙語 (PT-BR 含 Ç) ====================
GLOBAL_PACKS.push({
  layoutId: 'pt_qwerty',
  uiLang: 'pt',
  langPrefix: 'pt',
  flag: '🇧🇷',
  nativeName: 'Português',
  shortUi: 'PT',
  kbNative: 'Português (Ç)',
  kbShort: '🇧🇷 PT-BR',
  ttsLang: 'pt-BR',
  mode: 'direct', // 'direct' | 'phonetic'
  keyOverrides: { Semicolon: 'Ç' },
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (A S D F J K L Ç)', titleEn: 'Lesson 1: Home Row (A S D F J K L Ç)', titleLocal: 'Lição 1: Fileira guia (A S D F J K L Ç)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (G H R T Y U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Y U)', titleLocal: 'Lição 2: Centro e topo (G H R T Y U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (Q W E I O P)', titleEn: 'Lesson 3: Top Row Outer (Q W E I O P)', titleLocal: 'Lição 3: Fileira superior (Q W E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (Z X C V B N)', titleEn: 'Lesson 4: Bottom Left (Z X C V B N)', titleLocal: 'Lição 4: Fileira inferior esq. (Z X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (M , . /)', titleEn: 'Lesson 5: Bottom Right (M , . /)', titleLocal: 'Lição 5: Fileira inferior dir. (M , . /)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：葡語 27 字母複習 (A–Z + Ç)', titleEn: 'Lesson 6: All 27 Letters (A–Z + Ç)', titleLocal: 'Lição 6: Revisão das 27 letras (A–Z + Ç)', newKeys: [] },
    { id: 7, title: '第 7 課：數字排左半 (1 2 3 4 5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'Lição 7: Números esquerda (1–5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6 7 8 9 0 -)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'Lição 8: Números direita (6–0)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', titleLocal: 'Lição 9: Desafio completo (41 teclas)', newKeys: [] }
  ],
  decks: [
    {
      id: 'pt_basic',
      label: '🇧🇷 Palavras Básicas',
      words: [
        ['ola', 980, 'hello'], ['obrigado', 970, 'thank you'], ['casa', 965, 'house'], ['agua', 960, 'water'],
        ['sol', 950, 'sun'], ['lua', 940, 'moon'], ['mar', 935, 'sea'], ['flor', 925, 'flower'],
        ['pao', 930, 'bread'], ['sal', 900, 'salt'], ['luz', 920, 'light'], ['voz', 910, 'voice'],
        ['paz', 915, 'peace'], ['vida', 955, 'life'], ['mao', 945, 'hand'], ['olho', 925, 'eye'],
        ['boca', 915, 'mouth'], ['coraçao', 960, 'heart'], ['criança', 955, 'child'], ['cabeça', 945, 'head'],
        ['abraço', 950, 'hug'], ['almoço', 935, 'lunch'], ['açucar', 920, 'sugar'], ['maça', 940, 'apple'],
        ['liçao', 945, 'lesson'], ['cançao', 930, 'song'], ['praça', 925, 'square'], ['força', 935, 'strength'],
        ['esperança', 930, 'hope'], ['dança', 925, 'dance'], ['serviço', 915, 'service'], ['espaço', 930, 'space'],
        ['começo', 920, 'beginning'], ['endereço', 910, 'address'], ['peça', 905, 'piece'], ['laço', 895, 'ribbon'],
        ['amigo', 960, 'friend'], ['amiga', 950, 'friend (f.)'], ['familia', 955, 'family'], ['mae', 950, 'mother'],
        ['pai', 950, 'father'], ['irmao', 930, 'brother'], ['irma', 925, 'sister'], ['filho', 930, 'son'],
        ['gato', 940, 'cat'], ['cachorro', 945, 'dog'], ['peixe', 910, 'fish'], ['passaro', 905, 'bird'],
        ['cavalo', 900, 'horse'], ['leao', 895, 'lion'], ['tigre', 890, 'tiger'], ['urso', 885, 'bear'],
        ['vermelho', 920, 'red'], ['azul', 930, 'blue'], ['verde', 925, 'green'], ['branco', 920, 'white'],
        ['preto', 920, 'black'], ['amarelo', 915, 'yellow'], ['rosa', 900, 'pink'], ['cinza', 890, 'gray'],
        ['um', 950, 'one'], ['dois', 945, 'two'], ['tres', 940, 'three'], ['quatro', 930, 'four'],
        ['cinco', 930, 'five'], ['seis', 920, 'six'], ['sete', 920, 'seven'], ['oito', 915, 'eight'],
        ['nove', 910, 'nine'], ['dez', 925, 'ten'], ['hoje', 965, 'today'], ['amanha', 955, 'tomorrow'],
        ['ontem', 940, 'yesterday'], ['agora', 960, 'now'], ['sempre', 950, 'always'], ['nunca', 930, 'never'],
        ['bom', 955, 'good'], ['grande', 945, 'big'], ['novo', 940, 'new'], ['velho', 915, 'old'],
        ['feliz', 950, 'happy'], ['triste', 910, 'sad'], ['forte', 925, 'strong'], ['calor', 920, 'heat'],
        ['frio', 915, 'cold'], ['chuva', 925, 'rain'], ['vento', 915, 'wind'], ['nuvem', 905, 'cloud'],
        ['ceu', 930, 'sky'], ['terra', 935, 'earth'], ['mesa', 930, 'table'], ['cadeira', 920, 'chair'],
        ['porta', 930, 'door'], ['janela', 920, 'window'], ['livro', 945, 'book'], ['papel', 925, 'paper'],
        ['leite', 925, 'milk'], ['queijo', 915, 'cheese'], ['arroz', 920, 'rice'], ['feijao', 925, 'beans']
      ]
    },
    {
      id: 'pt_daily',
      label: '🏫 Vida Diária e Escola',
      words: [
        ['escola', 965, 'school'], ['professor', 950, 'teacher'], ['professora', 945, 'teacher (f.)'], ['aluno', 940, 'student'],
        ['estudante', 945, 'student'], ['aula', 950, 'class'], ['tarefa', 935, 'homework'], ['prova', 925, 'exam'],
        ['biblioteca', 925, 'library'], ['caderno', 930, 'notebook'], ['mochila', 925, 'backpack'], ['lapis', 920, 'pencil'],
        ['ciencia', 925, 'science'], ['historia', 930, 'history'], ['arte', 920, 'art'], ['musica', 935, 'music'],
        ['esporte', 925, 'sport'], ['idioma', 920, 'language'], ['palavra', 940, 'word'], ['letra', 930, 'letter'],
        ['teclado', 955, 'keyboard'], ['tela', 940, 'screen'], ['computador', 940, 'computer'], ['internet', 945, 'internet'],
        ['mensagem', 930, 'message'], ['tempo', 965, 'time / weather'], ['semana', 945, 'week'], ['ano', 960, 'year'],
        ['cidade', 950, 'city'], ['rua', 945, 'street'], ['parque', 935, 'park'], ['ponte', 910, 'bridge'],
        ['mercado', 925, 'market'], ['loja', 935, 'shop'], ['hospital', 930, 'hospital'], ['banco', 920, 'bank'],
        ['trem', 925, 'train'], ['onibus', 930, 'bus'], ['carro', 940, 'car'], ['bicicleta', 920, 'bicycle'],
        ['aviao', 920, 'airplane'], ['viagem', 945, 'travel'], ['comida', 950, 'food'], ['cafe', 945, 'coffee'],
        ['jantar', 925, 'dinner'], ['cozinha', 930, 'kitchen'], ['fruta', 925, 'fruit'], ['trabalho', 955, 'work'],
        ['equipe', 935, 'team'], ['projeto', 930, 'project'], ['saude', 940, 'health'], ['futuro', 940, 'future'],
        ['esforço', 930, 'effort'], ['meta', 925, 'goal'], ['sorriso', 935, 'smile'], ['alegria', 930, 'joy'],
        ['ideia', 945, 'idea'], ['pergunta', 940, 'question'], ['resposta', 935, 'answer'], ['caminho', 940, 'way'],
        ['comer', 950, 'eat'], ['beber', 935, 'drink'], ['ver', 960, 'see'], ['ouvir', 940, 'listen'],
        ['falar', 955, 'speak'], ['ler', 950, 'read'], ['escrever', 950, 'write'], ['aprender', 955, 'learn'],
        ['estudar', 950, 'study'], ['praticar', 945, 'practice'], ['jogar', 945, 'play'], ['caminhar', 935, 'walk'],
        ['pensar', 945, 'think'], ['sentir', 940, 'feel'], ['viver', 950, 'live'], ['ajudar', 940, 'help'],
        ['começar', 935, 'begin'], ['alcançar', 925, 'reach'], ['dançar', 920, 'dance'], ['braço', 915, 'arm']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — Digitação grátis, sem anúncios e 100% offline',
    appTitle: 'Typing Studio',
    navLessons: 'Lições', navWords: 'Palavras', navReports: 'Relatórios', navOptions: 'Ajustes',
    hoverHint: 'Passe o mouse no topo para ajustes',
    speedLabel: 'Velocidade', speedUnit: 'PPM', accuracyLabel: 'Precisão', progressLabel: 'Progresso',
    unlockedPrefix: 'Desbloqueadas', fullscreenEnter: '⛶ Tela cheia', fullscreenExit: '✕ Sair da tela cheia',
    pinIdle: '📌 Fixar', pinActive: '📌 Fixado', lessonLabel: 'Lição:', deckLabel: 'Vocabulário:',
    freqZipf: '📊 Por frequência (recomendado)', freqUniform: '🎲 Aleatório uniforme', freqRare: 'Reforço avançado',
    freqModeLabel: 'Seleção:', weakBadge: 'Treino de teclas difíceis',
    rangeAll: 'Todo vocabulário', range500: '500 básicas', range1500: '1.500 frequentes', rangeTail: 'Avançado',
    customImportBtn: '＋ Importar lista', toggleHands: 'Guia de mãos', toggleEnLegends: 'Letras guia',
    toggleZhEn: 'Tradução EN', toggleEnZh: 'Tradução', toggleSound: 'Som',
    soundVoice: 'Voz (TTS)', soundPiano: 'Piano', soundClick: 'Clique',
    soundVoiceFull: 'Voz (pronuncia cada palavra)', soundPianoFull: 'Escala de piano', soundClickFull: 'Clique mecânico suave',
    toggleProjector: 'Texto grande', toggleGamification: 'Modo motivação', newLineBtn: 'Nova linha',
    nextKeyLabel: 'Próxima tecla:', fingerGuideLabel: 'Dedo:', weakModeLabel: '🎯 Treino de teclas difíceis',
    weakModeBtn: '← Voltar às lições', footerHintZh: '💡 Leitura direta de teclas físicas',
    footerHintEn: '💡 Olhe para a tela e mantenha os dedos na fileira guia (A S D F / J K L Ç)',
    nextKeyPrefix: 'Próxima tecla: ', useFingerPrefix: '→ Use "', useFingerSuffix: '"',
    spaceLabelZhFull: 'ESPAÇO', spaceLabelZhPure: 'Espaço', spaceLabelEn: 'ESPAÇO',
    newKeysPrefix: 'Novas teclas: ', weakKeysPrefix: 'Reforçar: ', allKeysReviewZh: 'Revisão 41 teclas',
    allKeysReviewEn: 'Revisão mista', lessonHudPrefix: 'Lição ', lessonHudSuffix: '',
    groupPrefix: 'Série ', groupSuffix: '', weakHud: 'Teclas difíceis', reportsHud: 'Relatórios', optionsHud: 'Ajustes',
    poolCountPrefix: 'Palavras: ', poolCountUnit: '', bannerDismiss: 'Ok',
    repTotalKeys: 'Teclas digitadas', repAvgSpeed: 'Velocidade média', repAvgAcc: 'Precisão média',
    repHeatTitle: '🗺️ Mapa de calor (41 teclas)', repHeatDesc: 'Veja de relance quais teclas domina (verde) e quais precisa treinar (vermelho).',
    repHeatMastered: 'Dominadas {n} / 41', repHeatLegNone: 'Não treinada', repHeatLegGood: 'Dominada (≥95%)',
    repHeatLegMid: 'Em progresso (85–94%)', repHeatLegWeak: 'Reforçar (<85%)',
    repHeatHint: 'Passe o mouse ou clique em qualquer tecla para ver detalhes.',
    repHeatDetail: '{key} — Precisão {acc}% ({hits} acertos / {errs} erros)', repHeatDetailNone: '{key} — Ainda não treinada',
    repWeakTitle: 'Teclas com mais erros', repWeakDesc: 'Registra automaticamente suas teclas difíceis.',
    repWeakBtn: '🎯 Treinar teclas difíceis', repWeakEmpty: 'Nenhum erro registrado ainda.', repTimesUnit: 'erros',
    repHistoryTitle: 'Histórico recente', repColTime: 'Hora', repColMode: 'Modo / Lição', repColSpeed: 'Velocidade',
    repColAcc: 'Precisão', repColKeys: 'Teclas', repHistoryEmpty: 'Sem sessões registradas',
    optTitle: 'Ajustes (Options)', optKbLabel: 'Teclado de prática', optUiLangLabel: 'Idioma da interface',
    optThemeTitle: 'Tema de cor', optThemeDesc: 'Escolha uma paleta confortável para os olhos.',
    optSoundTitle: 'Som', optSoundDesc: 'Voz, piano ou clique.', optSoundTest: '🔊 Testar',
    optEnLegendsTitle: 'Mostrar letras guia', optEnLegendsDesc: 'Oculte para digitação totalmente às cegas.',
    optZhEnTitle: 'Mostrar tradução em inglês', optZhEnDesc: 'Mostra o significado abaixo da palavra.',
    optEnZhTitle: 'Mostrar tradução', optEnZhDesc: 'Mostra o significado abaixo da palavra.',
    optHandsTitle: 'Mostrar mãos translúcidas', optHandsDesc: 'Mãos sobre a fileira guia com setas.',
    optStrictTitle: 'Modo estrito', optStrictDesc: 'Exige a tecla correta antes de avançar.',
    optUnlockAllTitle: 'Desbloquear todas as lições', optUnlockAllDesc: 'Libera todas as 41 teclas.',
    optGamifyTitle: 'Modo motivação', optGamifyDesc: 'Combos, estrelas, nível e conquistas.',
    optFingerTitle: 'Personalizar dedos', optFingerDesc: 'Ajuste teclas para mãos pequenas ou grandes.',
    optFingerResetAll: '↺ Padrão', optFingerCommon: 'Ajustes comuns', optFingerLarge: 'Mãos grandes',
    optFingerMiniTitle: 'Clique em qualquer tecla abaixo', optFingerMiniAllStd: 'Todas padrão',
    optFingerMiniCustomCnt: '{n} personalizadas', optFingerMiniPrompt: 'Clique em uma tecla acima',
    optFingerMiniResetKey: 'Restaurar tecla', optFingerStdTag: ' (padrão)', optFingerCustomTag: ' (personalizado)',
    optFingerCurrent: 'Selecionada: ', optFingerAssign: 'Dedo atual: ',
    optResetTitle: 'Redefinir progresso', optResetDesc: 'Apaga o histórico do perfil atual.', optResetBtn: 'Redefinir',
    optResetConfirmText: 'Apagar todo o progresso deste perfil?', optResetCancel: 'Cancelar', optResetConfirmBtn: 'Apagar',
    optReplayGuideTitle: 'Rever guia de 15 s (F / J)', optReplayGuideDesc: 'Reveja como achar as marcas táteis de F e J.',
    optReplayGuideBtn: '👋 Ver guia',
    obTitle: '👋 Seu primeiro passo na digitação (15 s)', obSubtitle: 'Desde hoje, olhe para a tela e não para o teclado:',
    obStepText: 'Com os dedos indicadores, sinta as marquinhas em relevo nas teclas F e J e pressione cada uma!',
    obLeftHint: 'Indicador esquerdo', obRightHint: 'Indicador direito', obWaiting: 'Pressione F e J no teclado',
    obDone: '🎉 Perfeito! Apoie os outros dedos ao lado (A S D F / J K L Ç) e vamos começar!', obSkip: 'Pular guia',
    accTitle: 'Perfis locais', accSubtitle: 'Cada aluno salva seu progresso separadamente.',
    accPlaceholder: 'Nome do perfil', accCreateBtn: '＋ Criar', accListTitle: 'Perfis neste computador',
    accActiveBadge: 'Ativo', accRenameBtn: 'Renomear', accDeleteBtn: 'Excluir', accDeleteConfirm: 'Confirmar?',
    accExportBtn: '⬇ Exportar (.json)', accImportBtn: '⬆ Importar', defaultUserName: 'Convidado',
    bannerLessonNext: 'Lição concluída!{extra} Próxima: "{title}"', bannerDrillDone: '5 séries concluídas!{extra} ({speed} {unit} · {acc}%)',
    bannerSwitchedProfile: 'Perfil alterado para "{name}" (Lição {lesson})',
    histWords: 'Palavras', histWeak: 'Teclas difíceis',
    accMsgEnterName: 'Digite um nome.', accMsgRenameHint: 'Edite o nome de "{name}" acima e clique novamente.',
    accMsgRenamed: 'Renomeado para "{name}"!', accMsgDeleted: 'Perfil "{name}" excluído.',
    accMsgExported: 'Backup de "{name}" exportado!', accMsgImported: 'Perfil "{name}" importado!',
    accMsgImportFail: 'Falha ao importar arquivo .json.', impMsgEmpty: 'Cole palavras ou escolha um arquivo.',
    impMsgNoValid: 'Nenhuma palavra válida encontrada.', impMsgReplaced: 'Lista personalizada ativa ({n})!',
    impMsgMerged: '{added} novas palavras adicionadas (total {total})!', impMsgLoadedFile: 'Carregado: {name}',
    impMsgRestored: 'Vocabulário padrão restaurado ({n}).',
    impTitle: 'Importar lista personalizada', impHelpHtml: 'Use vírgula ou linha nova: <code class="px-1 rounded bg-slate-400/15">coraçao,heart</code>',
    impPlaceholder: 'coraçao,heart\nescola,school', impChooseFile: '📂 Arquivo .txt / .csv',
    impMergeBtn: 'Adicionar', impReplaceBtn: 'Treinar só esta', impResetBtn: 'Restaurar',
    optCustomThemeTitle: '🎨 Paleta personalizada', optCustomThemeDesc: 'Ajuste cores com verificação de contraste WCAG.',
    optColorBg: 'Fundo', optColorCard: 'Cartão', optColorFg: 'Texto', optColorAccent: 'Destaque',
    optCustomApply: 'Aplicar', optCustomReset: 'Padrão', contrastLabel: 'Contraste {r}:1 · {grade}',
    fingers: { lp: 'Mindinho esq.', lr: 'Anelar esq.', lm: 'Médio esq.', li: 'Indicador esq.', ri: 'Indicador dir.', rm: 'Médio dir.', rr: 'Anelar dir.', rp: 'Mindinho dir.', thumb: 'Polegares', lthumb: 'Polegar esq.', rthumb: 'Polegar dir.' }
  }
});

// ==================== 7. 🇨🇳 簡體中文 (漢語拼音 QWERTY) ====================
GLOBAL_PACKS.push({
  layoutId: 'zh_pinyin',
  uiLang: 'zh-CN',
  langPrefix: 'zh-cn',
  flag: '🇨🇳',
  nativeName: '简体中文',
  shortUi: '简中',
  kbNative: '汉语拼音',
  kbShort: '🇨🇳 拼音',
  ttsLang: 'zh-CN',
  mode: 'phonetic',
  keyOverrides: {},
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (A S D F J K L ;)', titleEn: 'Lesson 1: Home Row (A S D F J K L ;)', titleLocal: '第 1 课：基准排指法 (A S D F J K L ;)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (G H R T Y U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Y U)', titleLocal: '第 2 课：中段与上排食指 (G H R T Y U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (Q W E I O P)', titleEn: 'Lesson 3: Top Row Outer (Q W E I O P)', titleLocal: '第 3 课：上排左右翼 (Q W E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (Z X C V B N)', titleEn: 'Lesson 4: Bottom Left (Z X C V B N)', titleLocal: '第 4 课：下排左半与中段 (Z X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (M , . /)', titleEn: 'Lesson 5: Bottom Right (M , . /)', titleLocal: '第 5 课：下排右半 (M , . /)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：拼音 26 字母綜合複習', titleEn: 'Lesson 6: All 26 Pinyin Letters', titleLocal: '第 6 课：拼音 26 字母综合复习', newKeys: [] },
    { id: 7, title: '第 7 課：數字排左半 (1 2 3 4 5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: '第 7 课：数字排左半 (1 2 3 4 5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6 7 8 9 0 -)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: '第 8 课：数字排右半 (6 7 8 9 0 -)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', titleLocal: '第 9 课：全键位综合挑战 (41 键)', newKeys: [] }
  ],
  decks: [
    {
      id: 'zhcn_basic',
      label: '🇨🇳 基础常用词 (HSK 1–2)',
      words: [
        ['你好', 'nihao', 980, 'hello'], ['谢谢', 'xiexie', 975, 'thank you'], ['再见', 'zaijian', 950, 'goodbye'],
        ['中国', 'zhongguo', 960, 'China'], ['北京', 'beijing', 945, 'Beijing'], ['上海', 'shanghai', 940, 'Shanghai'],
        ['学生', 'xuesheng', 965, 'student'], ['老师', 'laoshi', 960, 'teacher'], ['学校', 'xuexiao', 965, 'school'],
        ['朋友', 'pengyou', 960, 'friend'], ['家人', 'jiaren', 945, 'family'], ['爸爸', 'baba', 950, 'dad'],
        ['妈妈', 'mama', 950, 'mom'], ['今天', 'jintian', 970, 'today'], ['明天', 'mingtian', 960, 'tomorrow'],
        ['昨天', 'zuotian', 945, 'yesterday'], ['现在', 'xianzai', 965, 'now'], ['时间', 'shijian', 965, 'time'],
        ['早上', 'zaoshang', 940, 'morning'], ['晚上', 'wanshang', 940, 'evening'], ['天气', 'tianqi', 945, 'weather'],
        ['太阳', 'taiyang', 930, 'sun'], ['月亮', 'yueliang', 925, 'moon'], ['星星', 'xingxing', 915, 'star'],
        ['下雨', 'xiayu', 920, 'rain'], ['下雪', 'xiaxue', 910, 'snow'], ['春天', 'chuntian', 920, 'spring'],
        ['夏天', 'xiatian', 925, 'summer'], ['秋天', 'qiutian', 920, 'autumn'], ['冬天', 'dongtian', 925, 'winter'],
        ['苹果', 'pingguo', 940, 'apple'], ['香蕉', 'xiangjiao', 915, 'banana'], ['西瓜', 'xigua', 915, 'watermelon'],
        ['米饭', 'mifan', 935, 'rice'], ['面条', 'miantiao', 925, 'noodles'], ['包子', 'baozi', 915, 'steamed bun'],
        ['饺子', 'jiaozi', 925, 'dumpling'], ['牛奶', 'niunai', 930, 'milk'], ['咖啡', 'kafei', 935, 'coffee'],
        ['喝茶', 'hecha', 925, 'drink tea'], ['喝水', 'heshui', 940, 'drink water'], ['吃饭', 'chifan', 955, 'eat meal'],
        ['小猫', 'xiaomao', 930, 'kitten'], ['小狗', 'xiaogou', 930, 'puppy'], ['熊猫', 'xiongmao', 935, 'panda'],
        ['红色', 'hongse', 925, 'red'], ['蓝色', 'lanse', 925, 'blue'], ['绿色', 'lvse', 920, 'green'],
        ['白色', 'baise', 920, 'white'], ['黑色', 'heise', 920, 'black'], ['黄色', 'huangse', 915, 'yellow'],
        ['学习', 'xuexi', 965, 'study'], ['工作', 'gongzuo', 960, 'work'], ['读书', 'dushu', 940, 'read'],
        ['写字', 'xiezi', 930, 'write'], ['打字', 'dazi', 955, 'type'], ['练习', 'lianxi', 955, 'practice'],
        ['电脑', 'diannao', 950, 'computer'], ['键盘', 'jianpan', 945, 'keyboard'], ['屏幕', 'pingmu', 925, 'screen'],
        ['手机', 'shouji', 955, 'phone'], ['电话', 'dianhua', 935, 'telephone'], ['网络', 'wangluo', 935, 'internet'],
        ['开心', 'kaixin', 950, 'happy'], ['快乐', 'kuaile', 950, 'joyful'], ['喜欢', 'xihuan', 960, 'like'],
        ['谢谢你', 'xiexieni', 940, 'thank you'], ['没关系', 'meiguanxi', 935, 'no problem'], ['对不起', 'duibuqi', 940, 'sorry'],
        ['没问题', 'meiwenti', 945, 'no problem'], ['加油', 'jiayou', 955, 'keep going'], ['欢迎', 'huanying', 945, 'welcome']
      ]
    },
    {
      id: 'zhcn_daily',
      label: '🏫 日常与校园高频词',
      words: [
        ['图书馆', 'tushuguan', 935, 'library'], ['教室', 'jiaoshi', 930, 'classroom'], ['操场', 'caochang', 910, 'playground'],
        ['作业', 'zuoye', 940, 'homework'], ['考试', 'kaoshi', 935, 'exam'], ['成绩', 'chengji', 920, 'grade'],
        ['语文', 'yuwen', 925, 'Chinese'], ['数学', 'shuxue', 935, 'math'], ['英语', 'yingyu', 940, 'English'],
        ['科学', 'kexue', 930, 'science'], ['历史', 'lishi', 925, 'history'], ['音乐', 'yinyue', 935, 'music'],
        ['美术', 'meishu', 910, 'art'], ['体育', 'tiyu', 920, 'PE'], ['同学', 'tongxue', 945, 'classmate'],
        ['书包', 'shubao', 920, 'backpack'], ['铅笔', 'qianbi', 915, 'pencil'], ['笔记本', 'bijiben', 925, 'notebook'],
        ['地铁', 'ditie', 935, 'subway'], ['公交车', 'gongjiaoche', 920, 'bus'], ['火车', 'huoche', 930, 'train'],
        ['高铁', 'gaotie', 935, 'high-speed rail'], ['飞机', 'feiji', 930, 'airplane'], ['自行车', 'zixingche', 925, 'bicycle'],
        ['公园', 'gongyuan', 935, 'park'], ['医院', 'yiyuan', 930, 'hospital'], ['银行', 'yinhang', 920, 'bank'],
        ['超市', 'chaoshi', 935, 'supermarket'], ['餐厅', 'canting', 925, 'restaurant'], ['机场', 'jichang', 915, 'airport'],
        ['旅游', 'lvyou', 940, 'travel'], ['风景', 'fengjing', 925, 'scenery'], ['电影', 'dianying', 945, 'movie'],
        ['运动', 'yundong', 940, 'exercise'], ['篮球', 'lanqiu', 925, 'basketball'], ['足球', 'zuqiu', 925, 'soccer'],
        ['游泳', 'youyong', 920, 'swimming'], ['跑步', 'paobu', 930, 'running'], ['散步', 'sanbu', 920, 'walk'],
        ['健康', 'jiankang', 950, 'health'], ['安全', 'anquan', 940, 'safety'], ['和平', 'heping', 925, 'peace'],
        ['未来', 'weilai', 945, 'future'], ['希望', 'xiwang', 940, 'hope'], ['努力', 'nuli', 945, 'effort'],
        ['目标', 'mubiao', 935, 'goal'], ['成功', 'chenggong', 940, 'success'], ['坚持', 'jianchi', 940, 'persist'],
        ['问题', 'wenti', 955, 'question'], ['答案', 'daan', 940, 'answer'], ['方法', 'fangfa', 945, 'method'],
        ['准备', 'zhunbei', 945, 'prepare'], ['开始', 'kaishi', 955, 'start'], ['完成', 'wancheng', 945, 'finish'],
        ['帮助', 'bangzhu', 945, 'help'], ['感谢', 'ganxie', 945, 'thanks'], ['微笑', 'weixiao', 930, 'smile']
      ]
    }
  ],
  i18n: {
    docTitle: '多语盲打入门 | Typing Studio — 15 国键盘盲打与跨语词汇学习',
    appTitle: '多语盲打入门',
    navLessons: '课程练习', navWords: '词汇实战', navReports: '学习报告', navOptions: '设置',
    hoverHint: '鼠标上移打开设置',
    speedLabel: '速度', speedUnit: '键/分', accuracyLabel: '准确率', progressLabel: '进度',
    unlockedPrefix: '已解锁', fullscreenEnter: '⛶ 全屏', fullscreenExit: '✕ 退出全屏',
    pinIdle: '📌 固定', pinActive: '📌 已固定', lessonLabel: '课程：', deckLabel: '词库：',
    freqZipf: '📊 词频概率抽题（推荐）', freqUniform: '🎲 均等随机', freqRare: '进阶词加强',
    freqModeLabel: '抽题方式：', weakBadge: '弱点特训中',
    rangeAll: '完整词库', range500: '前 500 核心词', range1500: '前 1,500 常用词', rangeTail: '进阶词汇',
    customImportBtn: '＋ 自定义词库', toggleHands: '浮动手形', toggleEnLegends: '英文键位',
    toggleZhEn: '英文释义', toggleEnZh: '中文释义', toggleSound: '音效',
    soundVoice: '按键语音', soundPiano: '琴键音阶', soundClick: '敲击音',
    soundVoiceFull: '按键语音（拼完词汇自动朗读）', soundPianoFull: '琴键音阶', soundClickFull: '清脆敲击音',
    toggleProjector: '大字体', toggleGamification: '游戏激励', newLineBtn: '换一行',
    nextKeyLabel: '下一个按键：', fingerGuideLabel: '指法提示：', weakModeLabel: '🎯 弱点按键特训模式',
    weakModeBtn: '← 返回正常课程', footerHintZh: '💡 直接读取物理键位，无需切换输入法即可流畅盲打',
    footerHintEn: '💡 眼睛看屏幕、手指轻放基准排 (A S D F / J K L ;)',
    nextKeyPrefix: '下一个按键：', useFingerPrefix: '→ 请使用“', useFingerSuffix: '”',
    spaceLabelZhFull: '空格键 (SPACE)', spaceLabelZhPure: '空格键', spaceLabelEn: '空格键 (SPACE)',
    newKeysPrefix: '本课新增：', weakKeysPrefix: '特训键：', allKeysReviewZh: '全 41 键综合练习',
    allKeysReviewEn: '综合随机练习', lessonHudPrefix: '第 ', lessonHudSuffix: ' 课',
    groupPrefix: '第 ', groupSuffix: ' 组', weakHud: '弱点特训', reportsHud: '学习报告', optionsHud: '设置',
    poolCountPrefix: '当前词库：', poolCountUnit: '词', bannerDismiss: '知道了',
    repTotalKeys: '累计总击键数', repAvgSpeed: '历史平均速度', repAvgAcc: '历史平均准确率',
    repHeatTitle: '🗺️ 41 键盲打熟练度热图', repHeatDesc: '一眼看懂每颗按键的熟练度（悬停或点击查看详情）。',
    repHeatMastered: '已熟练 {n} / 41 键', repHeatLegNone: '未练习', repHeatLegGood: '熟练 (≥95%)',
    repHeatLegMid: '加强中 (85–94%)', repHeatLegWeak: '待加强 (<85%)',
    repHeatHint: '鼠标移到或点击上方任意按键查看统计。',
    repHeatDetail: '{key} — 准确率 {acc}%（正确 {hits} 次 / 错误 {errs} 次）', repHeatDetailNone: '{key} — 尚未练习此按键',
    repWeakTitle: '最常按错按键（弱点分析）', repWeakDesc: '自动记录易错键位，一键展开特训。',
    repWeakBtn: '🎯 针对弱点按键特训', repWeakEmpty: '暂无按错记录。', repTimesUnit: '次',
    repHistoryTitle: '最近练习记录', repColTime: '时间', repColMode: '模式 / 课程', repColSpeed: '速度',
    repColAcc: '准确率', repColKeys: '击键数', repHistoryEmpty: '暂无练习记录',
    optTitle: '练习设置 (Options)', optKbLabel: '练习键盘', optUiLangLabel: '界面语言（可与键盘不同）',
    optThemeTitle: '护眼与无障碍配色', optThemeDesc: '挑选最舒适的色彩风格。',
    optSoundTitle: '音效反馈', optSoundDesc: '语音、琴键音阶或敲击音。', optSoundTest: '🔊 测试',
    optEnLegendsTitle: '显示英文键位', optEnLegendsDesc: '关闭可进行纯盲打。',
    optZhEnTitle: '显示英文释义', optZhEnDesc: '在词汇下方显示简短英文意思。',
    optEnZhTitle: '显示中文释义', optEnZhDesc: '在英文单词下方显示简短中文意思。',
    optHandsTitle: '显示浮动双手与指法引导', optHandsDesc: '半透明双手停驻在基准键上。',
    optStrictTitle: '严格模式（按错不前进）', optStrictDesc: '必须按对才能前进。',
    optUnlockAllTitle: '解锁全部课程', optUnlockAllDesc: '开放全部 41 键练习。',
    optGamifyTitle: '游戏化激励模式', optGamifyDesc: '连击、星等、等级与徽章（默认关闭）。',
    optFingerTitle: '个人惯用指法设置', optFingerDesc: '兼容小手与大手习惯。',
    optFingerResetAll: '↺ 恢复标准指法', optFingerCommon: '常见微调', optFingerLarge: '大手微调',
    optFingerMiniTitle: '自由自定义任意键位', optFingerMiniAllStd: '目前皆为标准指法',
    optFingerMiniCustomCnt: '已自定义 {n} 键', optFingerMiniPrompt: '点击上方迷你键盘指定手指',
    optFingerMiniResetKey: '恢复此键标准', optFingerStdTag: '（标准）', optFingerCustomTag: '（已自定义）',
    optFingerCurrent: '当前选取：', optFingerAssign: '当前指法：',
    optResetTitle: '重置所有学习进度', optResetDesc: '清除当前账号的历史记录与进度。', optResetBtn: '重置进度',
    optResetConfirmText: '确定清除当前账号的所有学习记录吗？', optResetCancel: '取消', optResetConfirmBtn: '确定清除',
    optReplayGuideTitle: '重看 15 秒 F / J 盲打新手引导', optReplayGuideDesc: '随时重新体验基准键定位引导。',
    optReplayGuideBtn: '👋 重看引导',
    obTitle: '👋 欢迎来到盲打第一课（15 秒上手）', obSubtitle: '从第一天起，试着“眼睛看屏幕、不低头看键盘”：',
    obStepText: '请用左手食指和右手食指，摸出实体键盘中间 F 与 J 上面的“小凸起横线”，然后各按一下！',
    obLeftHint: '左手食指', obRightHint: '右手食指', obWaiting: '请按下键盘上的 F 与 J',
    obDone: '🎉 太棒了！其他手指自然放在旁边（A S D F / J K L ;），开始练习吧！', obSkip: '跳过引导',
    accTitle: '本地多账号管理', accSubtitle: '每位用户独立保存进度与偏好。',
    accPlaceholder: '输入新账号名称', accCreateBtn: '＋ 创建并登录', accListTitle: '选择本地账号',
    accActiveBadge: '当前登录', accRenameBtn: '改名', accDeleteBtn: '删除', accDeleteConfirm: '确定删除？',
    accExportBtn: '⬇ 导出备份 (.json)', accImportBtn: '⬆ 导入备份', defaultUserName: '默认用户',
    bannerLessonNext: '恭喜完成本课！{extra} 已进入“{title}”', bannerDrillDone: '完成 5 回合练习！{extra}（{speed} {unit} · {acc}%）',
    bannerSwitchedProfile: '已切换至“{name}”（已解锁第 {lesson} 课）',
    histWords: '词汇实战', histWeak: '弱点特训',
    accMsgEnterName: '请输入账号名称。', accMsgRenameHint: '请在上方修改“{name}”的新名称后再点改名。',
    accMsgRenamed: '已更名为“{name}”！', accMsgDeleted: '已删除账号“{name}”。',
    accMsgExported: '已导出“{name}”的备份！', accMsgImported: '已导入并登录“{name}”！',
    accMsgImportFail: '导入失败，请检查 .json 文件。', impMsgEmpty: '请先粘贴词汇或选择文件。',
    impMsgNoValid: '未检测到有效词汇。', impMsgReplaced: '已切换为自定义词库（{n} 词）！',
    impMsgMerged: '已加入 {added} 个新词（共 {total} 词）！', impMsgLoadedFile: '已加载：{name}',
    impMsgRestored: '已恢复内置词库（{n} 词）。',
    impTitle: '导入自定义词库', impHelpHtml: '格式：<code class="px-1 rounded bg-slate-400/15">你好,nihao,hello</code>',
    impPlaceholder: '你好,nihao,hello\n学校,xuexiao,school', impChooseFile: '📂 选择 .txt / .csv',
    impMergeBtn: '加入词库', impReplaceBtn: '仅练此份', impResetBtn: '恢复内置',
    optCustomThemeTitle: '🎨 自定义个人配色', optCustomThemeDesc: '自由调配颜色并实时检测 WCAG 阅读对比度。',
    optColorBg: '背景色', optColorCard: '卡片底色', optColorFg: '文字色', optColorAccent: '高亮色',
    optCustomApply: '应用配色', optCustomReset: '恢复默认', contrastLabel: '对比度 {r}:1 · {grade}',
    fingers: { lp: '左手小指', lr: '左手无名指', lm: '左手中指', li: '左手食指', ri: '右手食指', rm: '右手中指', rr: '右手无名指', rp: '右手小指', thumb: '双手大拇指', lthumb: '左手大拇指', rthumb: '右手大拇指' }
  }
});

// ==================== 8. 🇮🇩 印尼語 (Bahasa Indonesia QWERTY) ====================
GLOBAL_PACKS.push({
  layoutId: 'id_qwerty',
  uiLang: 'id',
  langPrefix: 'id',
  flag: '🇮🇩',
  nativeName: 'Bahasa Indonesia',
  shortUi: 'ID',
  kbNative: 'Indonesia',
  kbShort: '🇮🇩 ID',
  ttsLang: 'id-ID',
  mode: 'direct',
  keyOverrides: {},
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (A S D F J K L ;)', titleEn: 'Lesson 1: Home Row (A S D F J K L ;)', titleLocal: 'Pelajaran 1: Baris Utama (A S D F J K L ;)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (G H R T Y U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Y U)', titleLocal: 'Pelajaran 2: Tengah & Atas (G H R T Y U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (Q W E I O P)', titleEn: 'Lesson 3: Top Row Outer (Q W E I O P)', titleLocal: 'Pelajaran 3: Baris Atas (Q W E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (Z X C V B N)', titleEn: 'Lesson 4: Bottom Left (Z X C V B N)', titleLocal: 'Pelajaran 4: Baris Bawah Kiri (Z X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (M , . /)', titleEn: 'Lesson 5: Bottom Right (M , . /)', titleLocal: 'Pelajaran 5: Baris Bawah Kanan (M , . /)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：26 字母綜合複習', titleEn: 'Lesson 6: All 26 Letters Review', titleLocal: 'Pelajaran 6: Ulasan 26 Huruf', newKeys: [] },
    { id: 7, title: '第 7 課：數字排左半 (1–5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'Pelajaran 7: Angka Kiri (1–5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6–0)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'Pelajaran 8: Angka Kanan (6–0)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', titleLocal: 'Pelajaran 9: Tantangan 41 Tombol', newKeys: [] }
  ],
  decks: [
    {
      id: 'id_basic',
      label: '🇮🇩 Kosakata Dasar (Pemula)',
      words: [
        ['halo', 980, 'hello'], ['terima', 960, 'receive'], ['kasih', 965, 'thanks / love'], ['rumah', 960, 'house'],
        ['air', 955, 'water'], ['api', 920, 'fire'], ['angin', 915, 'wind'], ['tanah', 920, 'earth'],
        ['matahari', 935, 'sun'], ['bulan', 940, 'moon / month'], ['bintang', 925, 'star'], ['langit', 930, 'sky'],
        ['laut', 935, 'sea'], ['gunung', 930, 'mountain'], ['sungai', 920, 'river'], ['hutan', 915, 'forest'],
        ['bunga', 925, 'flower'], ['pohon', 920, 'tree'], ['hujan', 935, 'rain'], ['awan', 910, 'cloud'],
        ['pagi', 960, 'morning'], ['siang', 945, 'noon'], ['sore', 940, 'afternoon'], ['malam', 950, 'night'],
        ['hari', 965, 'day'], ['minggu', 940, 'week'], ['tahun', 955, 'year'], ['waktu', 960, 'time'],
        ['teman', 960, 'friend'], ['keluarga', 955, 'family'], ['ibu', 955, 'mother'], ['ayah', 950, 'father'],
        ['kakak', 930, 'older sibling'], ['adik', 930, 'younger sibling'], ['anak', 950, 'child'], ['orang', 960, 'person'],
        ['kucing', 940, 'cat'], ['anjing', 930, 'dog'], ['burung', 915, 'bird'], ['ikan', 930, 'fish'],
        ['merah', 925, 'red'], ['biru', 925, 'blue'], ['hijau', 920, 'green'], ['putih', 925, 'white'],
        ['hitam', 920, 'black'], ['kuning', 915, 'yellow'], ['satu', 950, 'one'], ['dua', 945, 'two'],
        ['tiga', 940, 'three'], ['empat', 930, 'four'], ['lima', 930, 'five'], ['enam', 920, 'six'],
        ['tujuh', 920, 'seven'], ['delapan', 915, 'eight'], ['sembilan', 910, 'nine'], ['sepuluh', 925, 'ten'],
        ['nasi', 950, 'rice'], ['roti', 925, 'bread'], ['susu', 925, 'milk'], ['kopi', 940, 'coffee'],
        ['teh', 935, 'tea'], ['buah', 925, 'fruit'], ['apel', 920, 'apple'], ['pisang', 920, 'banana'],
        ['meja', 930, 'table'], ['kursi', 925, 'chair'], ['pintu', 925, 'door'], ['jendela', 915, 'window'],
        ['buku', 950, 'book'], ['kertas', 920, 'paper'], ['pensil', 920, 'pencil'], ['tas', 925, 'bag'],
        ['baik', 960, 'good'], ['besar', 945, 'big'], ['kecil', 940, 'small'], ['baru', 945, 'new'],
        ['lama', 930, 'old / long'], ['senang', 945, 'happy'], ['cepat', 935, 'fast'], ['indah', 925, 'beautiful']
      ]
    },
    {
      id: 'id_daily',
      label: '🏫 Sekolah & Kehidupan Sehari-hari',
      words: [
        ['sekolah', 965, 'school'], ['guru', 955, 'teacher'], ['murid', 940, 'student'], ['siswa', 945, 'student'],
        ['kelas', 950, 'class'], ['tugas', 940, 'homework'], ['ujian', 930, 'exam'], ['perpustakaan', 915, 'library'],
        ['belajar', 965, 'learn / study'], ['membaca', 945, 'read'], ['menulis', 945, 'write'], ['mengetik', 955, 'type'],
        ['latihan', 955, 'practice'], ['komputer', 945, 'computer'], ['layar', 935, 'screen'], ['internet', 945, 'internet'],
        ['pesan', 930, 'message'], ['bahasa', 945, 'language'], ['kata', 950, 'word'], ['huruf', 930, 'letter'],
        ['matematika', 925, 'math'], ['sains', 920, 'science'], ['sejarah', 925, 'history'], ['musik', 935, 'music'],
        ['olahraga', 930, 'sport'], ['kota', 950, 'city'], ['jalan', 950, 'street'], ['taman', 935, 'park'],
        ['pasar', 930, 'market'], ['toko', 935, 'shop'], ['rumah', 950, 'house'], ['bank', 920, 'bank'],
        ['kereta', 930, 'train'], ['bus', 930, 'bus'], ['mobil', 940, 'car'], ['sepeda', 925, 'bicycle'],
        ['pesawat', 925, 'airplane'], ['perjalanan', 930, 'travel'], ['makanan', 945, 'food'], ['minuman', 930, 'drink'],
        ['kerja', 955, 'work'], ['kantor', 930, 'office'], ['tim', 930, 'team'], ['proyek', 925, 'project'],
        ['sehat', 940, 'healthy'], ['aman', 935, 'safe'], ['damai', 920, 'peaceful'], ['harapan', 925, 'hope'],
        ['usaha', 930, 'effort'], ['tujuan', 930, 'goal'], ['sukses', 935, 'success'], ['senyum', 935, 'smile'],
        ['makan', 955, 'eat'], ['minum', 945, 'drink'], ['tidur', 940, 'sleep'], ['bangun', 935, 'wake up'],
        ['pergi', 955, 'go'], ['datang', 945, 'come'], ['pulang', 940, 'go home'], ['bantu', 940, 'help']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — Belajar Mengetik 10 Jari Gratis & 100% Offline',
    appTitle: 'Typing Studio',
    navLessons: 'Pelajaran', navWords: 'Kosakata', navReports: 'Laporan', navOptions: 'Pengaturan',
    hoverHint: 'Arahkan kursor ke atas untuk pengaturan',
    speedLabel: 'Kecepatan', speedUnit: 'KPM', accuracyLabel: 'Akurasi', progressLabel: 'Progres',
    unlockedPrefix: 'Terbuka', fullscreenEnter: '⛶ Layar Penuh', fullscreenExit: '✕ Keluar',
    pinIdle: '📌 Sematkan', pinActive: '📌 Disematkan', lessonLabel: 'Pelajaran:', deckLabel: 'Daftar Kata:',
    freqZipf: '📊 Frekuensi Asli', freqUniform: '🎲 Acak Merata', freqRare: 'Kata Lanjutan',
    freqModeLabel: 'Mode:', weakBadge: 'Latihan Tombol Sulit',
    customImportBtn: '＋ Impor Kata', toggleHands: 'Panduan Tangan', toggleZhEn: 'Arti EN',
    toggleSound: 'Suara', soundVoice: 'Suara (TTS)', soundPiano: 'Piano', soundClick: 'Klik',
    toggleProjector: 'Teks Besar', toggleGamification: 'Mode Motivasi', newLineBtn: 'Baris Baru',
    footerHintEn: '💡 Tatap layar dan letakkan jari pada baris utama (A S D F / J K L ;)',
    nextKeyPrefix: 'Tombol berikutnya: ', useFingerPrefix: '→ Gunakan "', useFingerSuffix: '"',
    lessonHudPrefix: 'Pelajaran ', lessonHudSuffix: '', groupPrefix: 'Set ', groupSuffix: '',
    weakHud: 'Tombol Sulit', reportsHud: 'Laporan', optionsHud: 'Pengaturan',
    repTotalKeys: 'Total Ketikan', repAvgSpeed: 'Kecepatan Rata-rata', repAvgAcc: 'Akurasi Rata-rata',
    repHeatTitle: '🗺️ Peta Kemahiran 41 Tombol', repHeatDesc: 'Lihat tombol yang sudah mahir (hijau) dan perlu dilatih (merah).',
    repHeatMastered: 'Mahir {n} / 41 tombol', repHeatLegNone: 'Belum', repHeatLegGood: 'Mahir (≥95%)',
    repHeatLegMid: 'Berkembang', repHeatLegWeak: 'Perlu Latihan',
    repWeakBtn: '🎯 Latih Tombol Sulit', optTitle: 'Pengaturan', optKbLabel: 'Keyboard Latihan',
    optUiLangLabel: 'Bahasa Tampilan', optThemeTitle: 'Tema Warna Nyaman Mata',
    obTitle: '👋 Langkah Pertama Mengetik 10 Jari (15 Detik)', obSubtitle: 'Mulai hari ini, tatap layar tanpa melihat keyboard:',
    obStepText: 'Gunakan jari telunjuk kiri & kanan untuk meraba tonjolan kecil di tombol F dan J, lalu tekan masing-masing sekali!',
    obLeftHint: 'Telunjuk Kiri', obRightHint: 'Telunjuk Kanan', obWaiting: 'Tekan tombol F dan J',
    obDone: '🎉 Hebat! Letakkan jari lain di sebelahnya (A S D F / J K L ;) dan mulai!', obSkip: 'Lewati',
    defaultUserName: 'Tamu',
    fingers: { lp: 'Kelingking Kiri', lr: 'Jari Manis Kiri', lm: 'Jari Tengah Kiri', li: 'Telunjuk Kiri', ri: 'Telunjuk Kanan', rm: 'Jari Tengah Kanan', rr: 'Jari Manis Kanan', rp: 'Kelingking Kanan', thumb: 'Ibu Jari', lthumb: 'Ibu Jari Kiri', rthumb: 'Ibu Jari Kanan' }
  }
});

// ==================== 9. 🇻🇳 越南語 (Telex 拼音輸入) ====================
GLOBAL_PACKS.push({
  layoutId: 'vi_telex',
  uiLang: 'vi',
  langPrefix: 'vi',
  flag: '🇻🇳',
  nativeName: 'Tiếng Việt',
  shortUi: 'VI',
  kbNative: 'Tiếng Việt (Telex)',
  kbShort: '🇻🇳 Telex',
  ttsLang: 'vi-VN',
  mode: 'phonetic',
  keyOverrides: {},
  lessons: [
    { id: 1, title: '第 1 課：基準排指法 (A S D F J K L ;)', titleEn: 'Lesson 1: Home Row (A S D F J K L ;)', titleLocal: 'Bài 1: Hàng phím cơ sở (A S D F J K L ;)', newKeys: ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'] },
    { id: 2, title: '第 2 課：中段與上排食指 (G H R T Y U)', titleEn: 'Lesson 2: Center & Top Index (G H R T Y U)', titleLocal: 'Bài 2: Phím giữa & hàng trên (G H R T Y U)', newKeys: ['KeyG', 'KeyH', 'KeyR', 'KeyT', 'KeyY', 'KeyU'] },
    { id: 3, title: '第 3 課：上排左右翼 (Q W E I O P)', titleEn: 'Lesson 3: Top Row Outer (Q W E I O P)', titleLocal: 'Bài 3: Hàng trên ngoài (Q W E I O P)', newKeys: ['KeyQ', 'KeyW', 'KeyE', 'KeyI', 'KeyO', 'KeyP'] },
    { id: 4, title: '第 4 課：下排左半與中段 (Z X C V B N)', titleEn: 'Lesson 4: Bottom Left (Z X C V B N)', titleLocal: 'Bài 4: Hàng dưới trái (Z X C V B N)', newKeys: ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN'] },
    { id: 5, title: '第 5 課：下排右半 (M , . /)', titleEn: 'Lesson 5: Bottom Right (M , . /)', titleLocal: 'Bài 5: Hàng dưới phải (M , . /)', newKeys: ['KeyM', 'Comma', 'Period', 'Slash'] },
    { id: 6, title: '第 6 課：Telex 26 字母綜合複習', titleEn: 'Lesson 6: All 26 Telex Letters', titleLocal: 'Bài 6: Ôn tập 26 chữ cái Telex', newKeys: [] },
    { id: 7, title: '第 7 課：數字排左半 (1–5)', titleEn: 'Lesson 7: Numbers Left (1–5)', titleLocal: 'Bài 7: Hàng số trái (1–5)', newKeys: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'] },
    { id: 8, title: '第 8 課：數字排右半 (6–0)', titleEn: 'Lesson 8: Numbers Right (6–0)', titleLocal: 'Bài 8: Hàng số phải (6–0)', newKeys: ['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'] },
    { id: 9, title: '第 9 課：全鍵位綜合挑戰 (41 鍵)', titleEn: 'Lesson 9: All 41 Keys Challenge', titleLocal: 'Bài 9: Thử thách toàn bộ 41 phím', newKeys: [] }
  ],
  decks: [
    {
      id: 'vi_basic',
      label: '🇻🇳 Từ vựng cơ bản (Telex)',
      words: [
        ['chào', 'chaof', 980, 'hello'], ['cảm', 'camr', 965, 'feel / thank'], ['ơn', 'own', 965, 'gratitude'],
        ['nhà', 'nhaf', 960, 'house'], ['nước', 'nuowcs', 960, 'water / country'], ['trời', 'trowif', 945, 'sky'],
        ['biển', 'bieenr', 940, 'sea'], ['núi', 'nuis', 935, 'mountain'], ['sông', 'soong', 930, 'river'],
        ['hoa', 'hoa', 940, 'flower'], ['cây', 'caay', 935, 'tree'], ['mưa', 'muwa', 935, 'rain'],
        ['nắng', 'nawngs', 930, 'sunshine'], ['gió', 'gios', 925, 'wind'], ['mây', 'maay', 920, 'cloud'],
        ['sáng', 'sangs', 950, 'morning'], ['trưa', 'truwa', 935, 'noon'], ['chiều', 'chieeuf', 940, 'afternoon'],
        ['tối', 'toois', 945, 'evening'], ['ngày', 'ngayf', 965, 'day'], ['tuần', 'tuaanf', 940, 'week'],
        ['tháng', 'thangs', 945, 'month'], ['năm', 'nawm', 955, 'year'], ['hôm', 'hoom', 950, 'today'],
        ['mai', 'mai', 945, 'tomorrow'], ['bạn', 'banj', 965, 'friend'], ['gia', 'gia', 945, 'family'],
        ['đình', 'ddinhf', 945, 'family'], ['mẹ', 'mej', 955, 'mother'], ['bố', 'boos', 950, 'father'],
        ['anh', 'anh', 950, 'older brother'], ['chị', 'chij', 945, 'older sister'], ['em', 'em', 955, 'younger sibling'],
        ['mèo', 'meof', 935, 'cat'], ['chó', 'chos', 935, 'dog'], ['cá', 'cas', 930, 'fish'],
        ['chim', 'chim', 920, 'bird'], ['đỏ', 'ddor', 925, 'red'], ['xanh', 'xanh', 930, 'blue / green'],
        ['trắng', 'trawngs', 925, 'white'], ['đen', 'dden', 925, 'black'], ['vàng', 'vangf', 920, 'yellow'],
        ['một', 'mootj', 955, 'one'], ['hai', 'hai', 950, 'two'], ['ba', 'ba', 945, 'three'],
        ['bốn', 'boons', 935, 'four'], ['sáu', 'saus', 925, 'six'], ['bảy', 'bayr', 925, 'seven'],
        ['tám', 'tams', 920, 'eight'], ['chín', 'chins', 920, 'nine'], ['mười', 'muwowif', 930, 'ten'],
        ['cơm', 'cowm', 950, 'rice'], ['phở', 'phowr', 945, 'pho'], ['trà', 'traf', 935, 'tea'],
        ['sữa', 'suwax', 930, 'milk'], ['bánh', 'banhs', 935, 'cake / bread'], ['táo', 'taos', 920, 'apple'],
        ['sách', 'sachs', 950, 'book'], ['bút', 'buts', 930, 'pen'], ['bàn', 'banf', 935, 'table'],
        ['ghế', 'ghees', 925, 'chair'], ['cửa', 'cuwar', 930, 'door'], ['vui', 'vui', 950, 'happy'],
        ['đẹp', 'ddepj', 945, 'beautiful'], ['tốt', 'toots', 955, 'good'], ['mới', 'mowis', 945, 'new']
      ]
    },
    {
      id: 'vi_daily',
      label: '🏫 Trường học & Đời sống',
      words: [
        ['trường', 'truwowngf', 965, 'school'], ['học', 'hocj', 970, 'study'], ['thầy', 'thaayf', 950, 'teacher (m.)'],
        ['cô', 'coo', 950, 'teacher (f.)'], ['sinh', 'sinh', 945, 'student'], ['lớp', 'lowps', 950, 'class'],
        ['bài', 'baif', 950, 'lesson'], ['tập', 'taapj', 945, 'practice'], ['thi', 'thi', 935, 'exam'],
        ['thư', 'thuw', 930, 'letter / library'], ['viện', 'vieenj', 930, 'institute'], ['vở', 'vowr', 930, 'notebook'],
        ['toán', 'toans', 935, 'math'], ['văn', 'vawn', 930, 'literature'], ['khoa', 'khoa', 930, 'science'],
        ['nhạc', 'nhacj', 935, 'music'], ['máy', 'mays', 950, 'machine / PC'], ['tính', 'tinhs', 945, 'compute'],
        ['phím', 'phims', 945, 'key'], ['gõ', 'gox', 940, 'type'], ['chữ', 'chuwx', 945, 'letter / word'],
        ['tiếng', 'tieengs', 955, 'language / sound'], ['việt', 'vieetj', 960, 'Vietnamese'], ['thành', 'thanhf', 945, 'city'],
        ['phố', 'phoos', 945, 'street / city'], ['đường', 'dduwowngf', 945, 'road'], ['chợ', 'chowj', 930, 'market'],
        ['xe', 'xe', 950, 'vehicle'], ['tàu', 'tauf', 930, 'train / ship'], ['bay', 'bay', 930, 'fly'],
        ['đi', 'ddi', 965, 'go'], ['đến', 'ddeens', 955, 'arrive'], ['về', 'veef', 950, 'return'],
        ['ăn', 'awn', 960, 'eat'], ['uống', 'uoongs', 950, 'drink'], ['ngủ', 'ngur', 945, 'sleep'],
        ['đọc', 'ddocj', 950, 'read'], ['viết', 'vieets', 950, 'write'], ['nói', 'nois', 955, 'speak'],
        ['nghe', 'nghe', 950, 'listen'], ['xem', 'xem', 955, 'watch'], ['làm', 'lamf', 960, 'do / work'],
        ['việc', 'vieecj', 955, 'work'], ['giúp', 'giups', 945, 'help'], ['cười', 'cuwowif', 940, 'smile'],
        ['khỏe', 'khoer', 945, 'healthy'], ['tương', 'tuwowng', 935, 'future'], ['lai', 'lai', 935, 'future']
      ]
    }
  ],
  i18n: {
    docTitle: 'Typing Studio — Luyện gõ 10 ngón miễn phí, không quảng cáo & 100% offline',
    appTitle: 'Typing Studio',
    navLessons: 'Bài học', navWords: 'Từ vựng', navReports: 'Báo cáo', navOptions: 'Cài đặt',
    hoverHint: 'Di chuột lên trên để mở cài đặt',
    speedLabel: 'Tốc độ', speedUnit: 'KPM', accuracyLabel: 'Chính xác', progressLabel: 'Tiến độ',
    unlockedPrefix: 'Đã mở', fullscreenEnter: '⛶ Toàn màn hình', fullscreenExit: '✕ Thoát',
    pinIdle: '📌 Ghim', pinActive: '📌 Đã ghim', lessonLabel: 'Bài học:', deckLabel: 'Bộ từ:',
    customImportBtn: '＋ Nhập từ', toggleHands: 'Bàn tay ảo', toggleZhEn: 'Nghĩa EN',
    toggleSound: 'Âm thanh', soundVoice: 'Giọng đọc', soundPiano: 'Piano', soundClick: 'Gõ phím',
    toggleProjector: 'Chữ lớn', toggleGamification: 'Chế độ thưởng', newLineBtn: 'Dòng mới',
    footerHintEn: '💡 Nhìn màn hình và đặt ngón tay lên hàng phím cơ sở (A S D F / J K L ;)',
    nextKeyPrefix: 'Phím tiếp theo: ', useFingerPrefix: '→ Dùng "', useFingerSuffix: '"',
    lessonHudPrefix: 'Bài ', lessonHudSuffix: '', groupPrefix: 'Lượt ', groupSuffix: '',
    weakHud: 'Luyện phím yếu', reportsHud: 'Báo cáo', optionsHud: 'Cài đặt',
    repTotalKeys: 'Tổng số phím', repAvgSpeed: 'Tốc độ TB', repAvgAcc: 'Độ chính xác TB',
    repHeatTitle: '🗺️ Bản đồ nhiệt 41 phím', repHeatDesc: 'Xem nhanh phím đã thành thạo (xanh) và phím cần luyện thêm (đỏ).',
    repHeatMastered: 'Thành thạo {n} / 41 phím', repHeatLegNone: 'Chưa luyện', repHeatLegGood: 'Thành thạo (≥95%)',
    repHeatLegMid: 'Đang tiến bộ', repHeatLegWeak: 'Cần luyện',
    repWeakBtn: '🎯 Luyện phím yếu', optTitle: 'Cài đặt', optKbLabel: 'Bàn phím luyện tập',
    optUiLangLabel: 'Ngôn ngữ giao diện', optThemeTitle: 'Màu sắc bảo vệ mắt',
    obTitle: '👋 Bước đầu gõ 10 ngón (15 giây)', obSubtitle: 'Từ hôm nay, hãy nhìn màn hình và không nhìn bàn phím:',
    obStepText: 'Dùng hai ngón trỏ chạm vào hai gờ nổi nhỏ trên phím F và J, sau đó nhấn mỗi phím một lần!',
    obLeftHint: 'Ngón trỏ trái', obRightHint: 'Ngón trỏ phải', obWaiting: 'Hãy nhấn phím F và J',
    obDone: '🎉 Tuyệt vời! Đặt các ngón còn lại bên cạnh (A S D F / J K L ;) và bắt đầu nhé!', obSkip: 'Bỏ qua',
    defaultUserName: 'Khách',
    fingers: { lp: 'Ngón út trái', lr: 'Áp út trái', lm: 'Ngón giữa trái', li: 'Ngón trỏ trái', ri: 'Ngón trỏ phải', rm: 'Ngón giữa phải', rr: 'Áp út phải', rp: 'Ngón út phải', thumb: 'Ngón cái', lthumb: 'Ngón cái trái', rthumb: 'Ngón cái phải' }
  }
});
