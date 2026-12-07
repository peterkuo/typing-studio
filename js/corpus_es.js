/**
 * ============================================================
 * 西班牙語 (ES-QWERTY 含 Ñ) 入門與日常基礎詞庫
 * 100% 原創整理基本詞彙，零版權風險；專注入門盲打（免死鍵重音，含 Ñ 基準鍵）
 * ============================================================
 */

const ES_DECKS_META = [
  { id: 'es_basic', label: '🇪🇸 Palabras Básicas（入門基礎）' },
  { id: 'es_daily', label: '🏫 Vida Diaria y Escuela（日常・學校）' }
];

function esCharToCode(ch) {
  const low = String(ch || '').toLowerCase();
  if (low === 'ñ') return 'Semicolon';
  const base = low.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return EN_CHAR_TO_CODE[base] || null;
}

const ES_RAW_DECKS = {
  es_basic: [
    ['hola', 980, 'hello'], ['gracias', 975, 'thank you'], ['casa', 965, 'house'], ['agua', 960, 'water'],
    ['sol', 950, 'sun'], ['luna', 940, 'moon'], ['mar', 935, 'sea'], ['flor', 925, 'flower'],
    ['pan', 930, 'bread'], ['sal', 900, 'salt'], ['luz', 915, 'light'], ['voz', 905, 'voice'],
    ['paz', 910, 'peace'], ['mes', 915, 'month'], ['vida', 955, 'life'], ['mano', 945, 'hand'],
    ['ojo', 925, 'eye'], ['boca', 915, 'mouth'], ['pelo', 905, 'hair'], ['cara', 920, 'face'],
    ['niño', 960, 'boy / child'], ['niña', 955, 'girl'], ['año', 970, 'year'], ['mañana', 965, 'morning / tomorrow'],
    ['sueño', 940, 'dream / sleep'], ['español', 960, 'Spanish'], ['pequeño', 935, 'small'], ['otoño', 920, 'autumn'],
    ['montaña', 930, 'mountain'], ['señor', 940, 'sir / Mr.'], ['señora', 935, 'Mrs. / lady'], ['baño', 915, 'bathroom'],
    ['uña', 875, 'nail'], ['piña', 895, 'pineapple'], ['leña', 870, 'firewood'], ['compañero', 910, 'classmate / partner'],
    ['amigo', 960, 'friend'], ['amiga', 950, 'friend (f.)'], ['familia', 955, 'family'], ['madre', 945, 'mother'],
    ['padre', 945, 'father'], ['hermano', 930, 'brother'], ['hermana', 925, 'sister'], ['abuelo', 900, 'grandfather'],
    ['perro', 940, 'dog'], ['gato', 945, 'cat'], ['gato', 940, 'cat'], ['ave', 890, 'bird'],
    ['pez', 895, 'fish'], ['oso', 885, 'bear'], ['toro', 880, 'bull'], ['vaca', 890, 'cow'],
    ['caballo', 905, 'horse'], ['conejo', 890, 'rabbit'], ['tigre', 885, 'tiger'], ['león', 895, 'lion'],
    ['rojo', 925, 'red'], ['azul', 930, 'blue'], ['verde', 925, 'green'], ['blanco', 920, 'white'],
    ['negro', 920, 'black'], ['amarillo', 910, 'yellow'], ['rosa', 900, 'pink'], ['gris', 890, 'gray'],
    ['uno', 950, 'one'], ['dos', 945, 'two'], ['tres', 940, 'three'], ['cuatro', 930, 'four'],
    ['cinco', 930, 'five'], ['seis', 920, 'six'], ['siete', 920, 'seven'], ['ocho', 915, 'eight'],
    ['nueve', 910, 'nine'], ['diez', 925, 'ten'], ['cien', 900, 'hundred'], ['mil', 895, 'thousand'],
    ['hoy', 965, 'today'], ['ayer', 940, 'yesterday'], ['ahora', 960, 'now'], ['siempre', 950, 'always'],
    ['nunca', 930, 'never'], ['aquí', 950, 'here'], ['todo', 955, 'everything'], ['nada', 940, 'nothing'],
    ['bueno', 950, 'good'], ['grande', 945, 'big'], ['nuevo', 940, 'new'], ['viejo', 915, 'old'],
    ['feliz', 945, 'happy'], ['triste', 910, 'sad'], ['fuerte', 920, 'strong'], ['suave', 895, 'soft'],
    ['calor', 920, 'heat'], ['frio', 915, 'cold'], ['lluvia', 920, 'rain'], ['viento', 915, 'wind'],
    ['nube', 905, 'cloud'], ['nieve', 910, 'snow'], ['cielo', 935, 'sky'], ['tierra', 935, 'earth'],
    ['mesa', 930, 'table'], ['silla', 920, 'chair'], ['puerta', 930, 'door'], ['ventana', 920, 'window'],
    ['cama', 920, 'bed'], ['libro', 945, 'book'], ['papel', 925, 'paper'], ['reloj', 910, 'clock / watch'],
    ['manzana', 925, 'apple'], ['naranja', 915, 'orange'], ['uva', 890, 'grape'], ['leche', 925, 'milk'],
    ['queso', 915, 'cheese'], ['huevo', 915, 'egg'], ['arroz', 920, 'rice'], ['sopa', 905, 'soup']
  ],
  es_daily: [
    ['escuela', 965, 'school'], ['maestro', 940, 'teacher'], ['maestra', 940, 'teacher (f.)'], ['profesor', 945, 'professor / teacher'],
    ['alumno', 930, 'student'], ['estudiante', 945, 'student'], ['clase', 950, 'class'], ['tarea', 935, 'homework'],
    ['examen', 920, 'exam'], ['biblioteca', 925, 'library'], ['cuaderno', 920, 'notebook'], ['mochila', 925, 'backpack'],
    ['pizarra', 895, 'board'], ['ciencia', 925, 'science'], ['historia', 930, 'history'], ['arte', 920, 'art'],
    ['deporte', 925, 'sport'], ['idioma', 920, 'language'], ['palabra', 940, 'word'], ['letra', 930, 'letter'],
    ['teclado', 955, 'keyboard'], ['pantalla', 940, 'screen'], ['raton', 910, 'mouse'], ['computadora', 930, 'computer'],
    ['ordenador', 925, 'computer'], ['internet', 935, 'internet'], ['correo', 920, 'mail'], ['mensaje', 930, 'message'],
    ['tiempo', 965, 'time / weather'], ['semana', 945, 'week'], ['primavera', 915, 'spring'], ['verano', 930, 'summer'],
    ['invierno', 925, 'winter'], ['ciudad', 950, 'city'], ['pueblo', 930, 'town'], ['calle', 945, 'street'],
    ['parque', 935, 'park'], ['plaza', 920, 'square'], ['puente', 910, 'bridge'], ['mercado', 925, 'market'],
    ['tienda', 935, 'shop'], ['hospital', 930, 'hospital'], ['banco', 920, 'bank'], ['hotel', 925, 'hotel'],
    ['tren', 930, 'train'], ['metro', 925, 'subway'], ['coche', 935, 'car'], ['carro', 930, 'car'],
    ['bicicleta', 920, 'bicycle'], ['barco', 910, 'boat'], ['aeropuerto', 915, 'airport'], ['viaje', 945, 'trip / travel'],
    ['comida', 950, 'food'], ['desayuno', 925, 'breakfast'], ['almuerzo', 920, 'lunch'], ['cena', 925, 'dinner'],
    ['cocina', 930, 'kitchen / cooking'], ['restaurante', 925, 'restaurant'], ['fruta', 925, 'fruit'], ['verdura', 910, 'vegetable'],
    ['trabajo', 955, 'work'], ['oficina', 920, 'office'], ['equipo', 935, 'team'], ['proyecto', 930, 'project'],
    ['salud', 940, 'health'], ['seguridad', 920, 'safety'], ['futuro', 940, 'future'], ['esperanza', 920, 'hope'],
    ['esfuerzo', 925, 'effort'], ['meta', 925, 'goal'], ['logro', 910, 'achievement'], ['sonrisa', 935, 'smile'],
    ['alegria', 925, 'joy'], ['corazon', 940, 'heart'], ['mente', 930, 'mind'], ['idea', 945, 'idea'],
    ['pregunta', 940, 'question'], ['respuesta', 935, 'answer'], ['ejemplo', 935, 'example'], ['camino', 940, 'path / way'],
    ['comer', 950, 'to eat'], ['beber', 935, 'to drink'], ['ver', 960, 'to see'], ['mirar', 945, 'to look'],
    ['hablar', 955, 'to speak'], ['escuchar', 940, 'to listen'], ['leer', 950, 'to read'], ['escribir', 950, 'to write'],
    ['aprender', 955, 'to learn'], ['estudiar', 950, 'to study'], ['practicar', 945, 'to practice'], ['jugar', 945, 'to play'],
    ['caminar', 935, 'to walk'], ['correr', 935, 'to run'], ['viajar', 940, 'to travel'], ['pensar', 945, 'to think'],
    ['sentir', 940, 'to feel'], ['vivir', 950, 'to live'], ['ayudar', 940, 'to help'], ['enseñar', 935, 'to teach'],
    ['soñar', 930, 'to dream'], ['diseñar', 920, 'to design'], ['acompañar', 915, 'to accompany'], ['extrañar', 920, 'to miss']
  ]
};

function buildEsDeckPool(deckId) {
  const raw = ES_RAW_DECKS[deckId] || ES_RAW_DECKS.es_basic;
  const seen = new Set();
  const out = [];
  raw.forEach(([word, freq, gloss]) => {
    if (seen.has(word)) return;
    seen.add(word);
    const codes = [];
    for (const ch of Array.from(word)) {
      const c = esCharToCode(ch);
      if (!c) return;
      codes.push(c);
    }
    if (codes.length > 0) {
      out.push({ word, codes, freq, rank: out.length + 1, gloss: gloss || '' });
    }
  });
  return out;
}

let currentEsDeckId = 'es_basic';
let defaultEsWordPool = buildEsDeckPool(currentEsDeckId);
let activeEsWordPool = [...defaultEsWordPool];

function selectEsDeck(deckId) {
  currentEsDeckId = ES_RAW_DECKS[deckId] ? deckId : 'es_basic';
  defaultEsWordPool = buildEsDeckPool(currentEsDeckId);
  activeEsWordPool = [...defaultEsWordPool];
  return activeEsWordPool;
}

function parseCustomEsText(rawText) {
  const lines = String(rawText || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const items = [];
  for (const line of lines) {
    const parts = line.split(/[,\t]+/).map(s => s.trim()).filter(Boolean);
    const word = parts[0];
    if (!word) continue;
    let freq = 100;
    let gloss = '';
    if (parts.length >= 3 && /^\d+$/.test(parts[1])) {
      freq = Math.max(1, Number(parts[1]));
      gloss = parts.slice(2).join(', ');
    } else if (parts.length >= 2) {
      if (/^\d+$/.test(parts[1])) freq = Math.max(1, Number(parts[1]));
      else gloss = parts.slice(1).join(', ');
    }
    const codes = [];
    let valid = true;
    for (const ch of Array.from(word)) {
      const c = esCharToCode(ch);
      if (!c) { valid = false; break; }
      codes.push(c);
    }
    if (valid && codes.length > 0) {
      items.push({ word, codes, freq, rank: items.length + 1, gloss });
    }
  }
  return items;
}
