/**
 * ============================================================
 * 全球生活核心 100 詞（CEFR A1 World Survival Vocabulary）
 * 17 種練習語言平行對照：人稱問答、核心動詞、飲食餐廳、交通地點、時間數字、緊急狀態
 * 100% 原創整理（MIT License），零第三方授權限制。
 * 熟練這 100 個跨語言基本概念，即可在世界各地以基本詞彙溝通生活。
 * ============================================================
 */

const WORLD_CORE_DECK_ID = 'world_core_100';
const WORLD_CORE_TOTAL_COUNT = 600;

// 欄位順序：[en, [zhTW, [zhuyin...]], [ja, kana], ko, es, [zhCN, pinyin], pt, id, vi, de, fr, it, tr, ru, ar, hi, th]
const WORLD_CORE_100_RAW = [
  // ── 1. 人稱、問答與禮貌 (18) ──
  ['hello',      ['你好', ['ㄋㄧˇ','ㄏㄠˇ']],       ['こんにちは', 'こんにちは'], '안녕',     'hola',       ['你好', 'nihao'],       'olá',       'halo',      'chào',      'hallo',     'bonjour',   'ciao',      'merhaba',   'привет',    'مرحبا',     'नमस्ते',    'สวัสดี'],
  ['thanks',     ['謝謝', ['ㄒㄧㄝˋ','ㄒㄧㄝ˙']],   ['ありがとう', 'ありがとう'], '감사',     'gracias',    ['谢谢', 'xiexie'],      'obrigado',  'terima',    'cảm ơn',    'danke',     'merci',     'grazie',    'teşekkür',  'спасибо',   'شكرا',      'धन्यवाद',   'ขอบคุณ'],
  ['sorry',      ['對不起', ['ㄉㄨㄟˋ','ㄅㄨˋ','ㄑㄧˇ']], ['すみません', 'すみません'], '미안', 'perdón',     ['对不起', 'duibuqi'],   'desculpa',  'maaf',      'xin lỗi',   'entschuldigung', 'pardon', 'scusa',   'özür',      'извини',    'آسف',       'माफ़',      'ขอโทษ'],
  ['please',     ['請問', ['ㄑㄧㄥˇ','ㄨㄣˋ']],     ['お願いします', 'おねがいします'], '제발', 'favor',    ['请问', 'qingwen'],     'favor',     'tolong',    'làm ơn',    'bitte',     'merci',     'prego',     'lütfen',    'пожалуйста','منفضلك',    'कृपया',     'กรุณา'],
  ['yes',        ['是', ['ㄕˋ']],                   ['はい', 'はい'],             '네',       'sí',         ['是', 'shi'],           'sim',       'ya',        'vâng',      'ja',        'oui',       'sì',        'evet',      'да',        'نعم',       'हाँ',       'ใช่'],
  ['no',         ['不是', ['ㄅㄨˊ','ㄕˋ']],         ['いいえ', 'いいえ'],         '아니요',   'no',         ['不是', 'bushi'],       'não',       'tidak',     'không',     'nein',      'non',       'no',        'hayır',     'нет',       'لا',        'नहीं',      'ไม่'],
  ['okay',       ['好', ['ㄏㄠˇ']],                 ['大丈夫', 'だいじょうぶ'],   '좋아',     'bien',       ['好', 'hao'],           'certo',     'baik',      'được',      'gut',       'accord',    'bene',      'tamam',     'ладно',     'حسنا',      'ठीक',       'ตกลง'],
  ['me',         ['我', ['ㄨㄛˇ']],                 ['私', 'わたし'],             '나',       'yo',         ['我', 'wo'],            'eu',        'saya',      'tôi',       'ich',       'moi',       'io',        'ben',       'я',         'أنا',       'मैं',       'ฉัน'],
  ['you',        ['你', ['ㄋㄧˇ']],                 ['あなた', 'あなた'],         '너',       'tú',         ['你', 'ni'],            'você',      'kamu',      'bạn',       'du',        'toi',       'tu',        'sen',       'ты',        'أنت',       'तुम',       'คุณ'],
  ['we',         ['我們', ['ㄨㄛˇ','ㄇㄣ˙']],       ['私たち', 'わたしたち'],     '우리',     'nosotros',   ['我们', 'women'],       'nós',       'kami',      'chúng tôi', 'wir',       'nous',      'noi',       'biz',       'мы',        'نحن',       'हम',        'พวกเรา'],
  ['he',         ['他', ['ㄊㄚ ']],                 ['彼', 'かれ'],               '그',       'él',         ['他', 'ta'],            'ele',       'dia',       'anh ấy',    'er',        'lui',       'lui',       'o',         'он',        'هو',        'वह',        'เขา'],
  ['she',        ['她', ['ㄊㄚ ']],                 ['彼女', 'かのじょ'],         '그녀',     'ella',       ['她', 'ta'],            'ela',       'ia',        'cô ấy',     'sie',       'elle',      'lei',       'kadın',     'она',       'هي',        'उसने',      'เธอ'],
  ['what',       ['什麼', ['ㄕㄣˊ','ㄇㄜ˙']],       ['何', 'なに'],               '무엇',     'qué',        ['什么', 'shenme'],      'que',       'apa',       'gì',        'was',       'quoi',      'cosa',      'ne',        'что',       'ماذا',      'क्या',      'อะไร'],
  ['who',        ['誰', ['ㄕㄟˊ']],                 ['誰', 'だれ'],               '누구',     'quién',      ['谁', 'shei'],          'quem',      'siapa',     'ai',        'wer',       'qui',       'chi',       'kim',       'кто',       'من',        'कौन',       'ใคร'],
  ['where',      ['哪裡', ['ㄋㄚˇ','ㄌㄧˇ']],       ['どこ', 'どこ'],             '어디',     'dónde',      ['哪里', 'nali'],        'onde',      'mana',      'đâu',       'wo',        'où',        'dove',      'nerede',    'где',       'أين',       'कहाँ',      'ที่ไหน'],
  ['when',       ['何時', ['ㄏㄜˊ','ㄕˊ']],         ['いつ', 'いつ'],             '언제',     'cuándo',     ['何时', 'heshi'],       'quando',    'kapan',     'khi nào',   'wann',      'quand',     'quando',    'ne zaman',  'когда',     'متى',       'कब',        'เมื่อไหร่'],
  ['why',        ['為什麼', ['ㄨㄟˋ','ㄕㄣˊ','ㄇㄜ˙']], ['なぜ', 'なぜ'],         '왜',       'porque',     ['为什么', 'weishenme'], 'porque',    'kenapa',    'tại sao',   'warum',     'pourquoi',  'perché',    'neden',     'почему',    'لماذا',     'क्यों',     'ทำไม'],
  ['how',        ['怎麼', ['ㄗㄣˇ','ㄇㄜ˙']],       ['どう', 'どう'],             '어떻게',   'cómo',       ['怎么', 'zenme'],       'como',      'bagaimana', 'thế nào',   'wie',       'comment',   'come',      'nasıl',     'как',       'كيف',       'कैसे',      'อย่างไร'],

  // ── 2. 核心生活動詞 (22) ──
  ['want',       ['想要', ['ㄒㄧㄤˇ','ㄧㄠˋ']],     ['欲しい', 'ほしい'],         '원하다',   'querer',     ['想要', 'xiangyao'],    'querer',    'mau',       'muốn',      'wollen',    'vouloir',   'volere',    'istemek',   'хотеть',    'أريد',      'चाहना',     'อยาก'],
  ['need',       ['需要', ['ㄒㄩ ','ㄧㄠˋ']],       ['必要', 'ひつよう'],         '필요',     'necesitar',  ['需要', 'xuyao'],       'precisar',  'perlu',     'cần',       'brauchen',  'besoin',    'bisogno',   'gerek',     'нужно',     'أحتاج',     'ज़रूरत',    'ต้องการ'],
  ['have',       ['有', ['ㄧㄡˇ']],                 ['ある', 'ある'],             '있다',     'tener',      ['有', 'you'],           'ter',       'punya',     'có',        'haben',     'avoir',     'avere',     'var',       'иметь',     'لدي',       'पास',       'มี'],
  ['go',         ['去', ['ㄑㄩˋ']],                 ['行く', 'いく'],             '가다',     'ir',         ['去', 'qu'],            'ir',        'pergi',     'đi',        'gehen',     'aller',     'andare',    'gitmek',    'идти',      'اذهب',      'जाना',      'ไป'],
  ['come',       ['來', ['ㄌㄞˊ']],                 ['来る', 'くる'],             '오다',     'venir',      ['来', 'lai'],           'vir',       'datang',    'đến',       'kommen',    'venir',     'venire',    'gelmek',    'прийти',    'تعال',      'आना',       'มา'],
  ['eat',        ['吃', ['ㄔ ']],                   ['食べる', 'たべる'],         '먹다',     'comer',      ['吃', 'chi'],           'comer',     'makan',     'ăn',        'essen',     'manger',    'mangiare',  'yemek',     'есть',      'أكل',       'खाना',      'กิน'],
  ['drink',      ['喝', ['ㄏㄜ ']],                 ['飲む', 'のむ'],             '마시다',   'beber',      ['喝', 'he'],            'beber',     'minum',     'uống',      'trinken',   'boire',     'bere',      'içmek',     'пить',      'شرب',       'पीना',      'ดื่ม'],
  ['buy',        ['買', ['ㄇㄞˇ']],                 ['買う', 'かう'],             '사다',     'comprar',    ['买', 'mai'],           'comprar',   'beli',      'mua',       'kaufen',    'acheter',   'comprare',  'almak',     'купить',    'شراء',      'खरीदना',    'ซื้อ'],
  ['pay',        ['付款', ['ㄈㄨˋ','ㄎㄨㄢˇ']],     ['払う', 'はらう'],           '결제',     'pagar',      ['付款', 'fukuan'],      'pagar',     'bayar',     'trả tiền',  'zahlen',    'payer',     'pagare',    'ödemek',    'платить',   'دفع',       'भुगतान',    'จ่าย'],
  ['look',       ['看', ['ㄎㄢˋ']],                 ['見る', 'みる'],             '보다',     'mirar',      ['看', 'kan'],           'olhar',     'lihat',     'xem',       'sehen',     'regarder',  'guardare',  'bakmak',    'смотреть',  'انظر',      'देखना',     'ดู'],
  ['listen',     ['聽', ['ㄊㄧㄥ ']],               ['聞く', 'きく'],             '듣다',     'escuchar',   ['听', 'ting'],          'ouvir',     'dengar',    'nghe',      'hören',     'écouter',   'ascoltare', 'dinlemek',  'слушать',   'اسمع',      'सुनना',     'ฟัง'],
  ['speak',      ['說', ['ㄕㄨㄛ ']],               ['話す', 'はなす'],           '말하다',   'hablar',     ['说', 'shuo'],          'falar',     'bicara',    'nói',       'sprechen',  'parler',    'parlare',   'konuşmak',  'говорить',  'تكلم',      'बोलना',     'พูด'],
  ['know',       ['知道', ['ㄓ ','ㄉㄠˋ']],         ['知る', 'しる'],             '알다',     'saber',      ['知道', 'zhidao'],      'saber',     'tahu',      'biết',      'wissen',    'savoir',    'sapere',    'bilmek',    'знать',     'أعرف',      'जानना',     'รู้'],
  ['understand', ['了解', ['ㄌㄧㄠˇ','ㄐㄧㄝˇ']],   ['わかる', 'わかる'],         '이해',     'entender',   ['了解', 'liaojie'],     'entender',  'mengerti',  'hiểu',      'verstehen', 'comprendre','capire',    'anlamak',   'понимать',  'أفهم',      'समझना',     'เข้าใจ'],
  ['help',       ['幫忙', ['ㄅㄤ ','ㄇㄤˊ']],       ['助ける', 'たすける'],       '도움',     'ayuda',      ['帮忙', 'bangmang'],    'ajuda',     'bantu',     'giúp',      'hilfe',     'aide',      'aiuto',     'yardım',    'помощь',    'مساعدة',    'मदद',       'ช่วย'],
  ['wait',       ['等', ['ㄉㄥˇ']],                 ['待つ', 'まつ'],             '기다리다', 'esperar',    ['等', 'deng'],          'esperar',   'tunggu',    'đợi',       'warten',    'attendre',  'aspettare', 'beklemek',  'ждать',     'انتظر',     'रुकना',     'รอ'],
  ['stop',       ['停止', ['ㄊㄧㄥˊ','ㄓˇ']],       ['止まる', 'とまる'],         '멈추다',   'parar',      ['停止', 'tingzhi'],     'parar',     'berhenti',  'dừng',      'stopp',     'arrêter',   'fermare',   'dur',       'стоп',      'توقف',      'रुकिए',     'หยุด'],
  ['open',       ['打開', ['ㄉㄚˇ','ㄎㄞ ']],       ['開ける', 'あける'],         '열다',     'abrir',      ['打开', 'dakai'],       'abrir',     'buka',      'mở',        'öffnen',    'ouvrir',    'aprire',    'açmak',     'открыть',   'افتح',      'खोलना',     'เปิด'],
  ['close',      ['關閉', ['ㄍㄨㄢ ','ㄅㄧˋ']],     ['閉める', 'しめる'],         '닫다',     'cerrar',     ['关闭', 'guanbi'],      'fechar',    'tutup',     'đóng',      'schließen', 'fermer',    'chiudere',  'kapatmak',  'закрыть',   'أغلق',      'बंद',       'ปิด'],
  ['give',       ['給', ['ㄍㄟˇ']],                 ['あげる', 'あげる'],         '주다',     'dar',        ['给', 'gei'],           'dar',       'beri',      'cho',       'geben',     'donner',    'dare',      'vermek',    'дать',      'أعطني',     'देना',      'ให้'],
  ['take',       ['拿', ['ㄋㄚˊ']],                 ['取る', 'とる'],             '받다',     'tomar',      ['拿', 'na'],            'pegar',     'ambil',     'lấy',       'nehmen',    'prendre',   'prendere',  'almak',     'взять',     'خذ',        'लेना',      'เอา'],
  ['find',       ['找', ['ㄓㄠˇ']],                 ['探す', 'さがす'],           '찾다',     'buscar',     ['找', 'zhao'],          'achar',     'cari',      'tìm',       'finden',    'trouver',   'trovare',   'bulmak',    'найти',     'ابحث',      'खोजना',     'หา'],

  // ── 3. 飲食與餐廳 (16) ──
  ['water',      ['水', ['ㄕㄨㄟˇ']],               ['水', 'みず'],               '물',       'agua',       ['水', 'shui'],          'água',      'air',       'nước',      'wasser',    'eau',       'acqua',     'su',        'вода',      'ماء',       'पानी',      'น้ำ'],
  ['food',       ['食物', ['ㄕˊ','ㄨˋ']],           ['食べ物', 'たべもの'],       '음식',     'comida',     ['食物', 'shiwu'],       'comida',    'makanan',   'đồ ăn',     'essen',     'repas',     'cibo',      'yemek',     'еда',       'طعام',      'भोजन',      'อาหาร'],
  ['rice',       ['飯', ['ㄈㄢˋ']],                 ['ご飯', 'ごはん'],           '밥',       'arroz',      ['饭', 'fan'],           'arroz',     'nasi',      'cơm',       'reis',      'riz',       'riso',      'pilav',     'рис',       'أرز',       'चावल',      'ข้าว'],
  ['bread',      ['麵包', ['ㄇㄧㄢˋ','ㄅㄠ ']],     ['パン', 'ぱん'],             '빵',       'pan',        ['面包', 'mianbao'],     'pão',       'roti',      'bánh mì',   'brot',      'pain',      'pane',      'ekmek',     'хлеб',      'خبز',       'रोटी',      'ขนมปัง'],
  ['meat',       ['肉', ['ㄖㄡˋ']],                 ['肉', 'にく'],               '고기',     'carne',      ['肉', 'rou'],           'carne',     'daging',    'thịt',      'fleisch',   'viande',    'carne',     'et',        'мясо',      'لحم',       'मांस',      'เนื้อ'],
  ['fish',       ['魚', ['ㄩˊ']],                   ['魚', 'さかな'],             '생선',     'pescado',    ['鱼', 'yu'],            'peixe',     'ikan',      'cá',        'fisch',     'poisson',   'pesce',     'balık',     'рыба',      'سمك',       'मछली',      'ปลา'],
  ['vegetable',  ['蔬菜', ['ㄕㄨ ','ㄘㄞˋ']],       ['野菜', 'やさい'],           '야채',     'verdura',    ['蔬菜', 'shucai'],      'legume',    'sayur',     'rau',       'gemüse',    'légume',    'verdura',   'sebze',     'овощи',     'خضار',      'सब्ज़ी',     'ผัก'],
  ['fruit',      ['水果', ['ㄕㄨㄟˇ','ㄍㄨㄛˇ']],   ['果物', 'くだもの'],         '과일',     'fruta',      ['水果', 'shuiguo'],     'fruta',     'buah',      'trái cây',  'obst',      'fruit',     'frutta',    'meyve',     'фрукт',     'فاكهة',     'फल',        'ผลไม้'],
  ['coffee',     ['咖啡', ['ㄎㄚ ','ㄈㄟ ']],       ['コーヒー', 'こーひー'],     '커피',     'café',       ['咖啡', 'kafei'],       'café',      'kopi',      'cà phê',    'kaffee',    'café',      'caffè',     'kahve',     'кофе',      'قهوة',      'काफ़ी',     'กาแฟ'],
  ['tea',        ['茶', ['ㄔㄚˊ']],                 ['お茶', 'おちゃ'],           '차',       'té',         ['茶', 'cha'],           'chá',       'teh',       'trà',       'tee',       'thé',       'tè',        'çay',       'чай',       'شاي',       'चाय',       'ชา'],
  ['milk',       ['牛奶', ['ㄋㄧㄡˊ','ㄋㄞˇ']],     ['牛乳', 'ぎゅうにゅう'],     '우유',     'leche',      ['牛奶', 'niunai'],      'leite',     'susu',      'sữa',       'milch',     'lait',      'latte',     'süt',       'молоко',    'حليب',      'दूध',       'นม'],
  ['hot',        ['熱', ['ㄖㄜˋ']],                 ['熱い', 'あつい'],           '뜨겁다',   'caliente',   ['热', 're'],            'quente',    'panas',     'nóng',      'heiß',      'chaud',     'caldo',     'sıcak',     'горячий',   'ساخن',      'गरम',       'ร้อน'],
  ['cold',       ['冷', ['ㄌㄥˇ']],                 ['冷たい', 'つめたい'],       '차갑다',   'frío',       ['冷', 'leng'],          'frio',      'dingin',    'lạnh',      'kalt',      'froid',     'freddo',    'soğuk',     'холодный',  'بارد',      'ठंडा',      'เย็น'],
  ['delicious',  ['好吃', ['ㄏㄠˇ','ㄔ ']],         ['美味しい', 'おいしい'],     '맛있다',   'rico',       ['好吃', 'haochi'],      'gostoso',   'enak',      'ngon',      'lecker',    'délicieux', 'buono',     'lezzetli',  'вкусно',    'لذيذ',      'स्वादिष्ट',  'อร่อย'],
  ['menu',       ['菜單', ['ㄘㄞˋ','ㄉㄢ ']],       ['メニュー', 'めにゅー'],     '메뉴',     'menú',       ['菜单', 'caidan'],      'cardápio',  'menu',      'thực đơn',  'speisekarte','menu',     'menu',      'menü',      'меню',      'قائمة',     'मेनू',      'เมนู'],
  ['bill',       ['帳單', ['ㄓㄤˋ','ㄉㄢ ']],       ['お会計', 'おかいけい'],     '계산서',   'cuenta',     ['账单', 'zhangdan'],    'conta',     'tagihan',   'hóa đơn',   'rechnung',  'addition',  'conto',     'hesap',     'счет',      'فاتورة',    'बिल',       'เช็คบิล'],

  // ── 4. 交通、方向與地點 (18) ──
  ['left',       ['左邊', ['ㄗㄨㄛˇ','ㄅㄧㄢ ']],   ['左', 'ひだり'],             '왼쪽',     'izquierda',  ['左边', 'zuobian'],     'esquerda',  'kiri',      'trái',      'links',     'gauche',    'sinistra',  'sol',       'налево',    'يسار',      'बाएँ',      'ซ้าย'],
  ['right',      ['右邊', ['ㄧㄡˋ','ㄅㄧㄢ ']],     ['右', 'みぎ'],               '오른쪽',   'derecha',    ['右边', 'youbian'],     'direita',   'kanan',     'phải',      'rechts',    'droite',    'destra',    'sağ',       'направо',   'يمين',      'दाएँ',      'ขวา'],
  ['straight',   ['直走', ['ㄓˊ','ㄗㄡˇ']],         ['まっすぐ', 'まっすぐ'],     '직진',     'recto',      ['直走', 'zhizou'],      'reto',      'lurus',     'thẳng',     'geradeaus', 'droit',     'dritto',    'düz',       'прямо',     'مستقيم',    'सीधे',      'ตรงไป'],
  ['near',       ['附近', ['ㄈㄨˋ','ㄐㄧㄣˋ']],     ['近い', 'ちかい'],           '가깝다',   'cerca',      ['附近', 'fujin'],       'perto',     'dekat',     'gần',       'nah',       'proche',    'vicino',    'yakın',     'рядом',     'قريب',      'पास',       'ใกล้'],
  ['far',        ['遠', ['ㄩㄢˇ']],                 ['遠い', 'とおい'],           '멀다',     'lejos',      ['远', 'yuan'],          'longe',     'jauh',      'xa',        'weit',      'loin',      'lontano',   'uzak',      'далеко',    'بعيد',      'दूर',       'ไกล'],
  ['here',       ['這裡', ['ㄓㄜˋ','ㄌㄧˇ']],       ['ここ', 'ここ'],             '여기',     'aquí',       ['这里', 'zheli'],       'aqui',      'sini',      'đây',       'hier',      'ici',       'qui',       'burada',    'здесь',     'هنا',       'यहाँ',      'ที่นี่'],
  ['there',      ['那裡', ['ㄋㄚˋ','ㄌㄧˇ']],       ['そこ', 'そこ'],             '거기',     'allí',       ['那里', 'nali'],        'lá',        'sana',      'đó',        'dort',      'là',        'lì',        'orada',     'там',       'هناك',      'वहाँ',      'ที่นั่น'],
  ['station',    ['車站', ['ㄔㄜ ','ㄓㄢˋ']],       ['駅', 'えき'],               '역',       'estación',   ['车站', 'chezhan'],     'estação',   'stasiun',   'ga',        'bahnhof',   'gare',      'stazione',  'istasyon',  'вокзал',    'محطة',      'स्टेशन',    'สถานี'],
  ['airport',    ['機場', ['ㄐㄧ ','ㄔㄤˇ']],       ['空港', 'くうこう'],         '공항',     'aeropuerto', ['机场', 'jichang'],     'aeroporto', 'bandara',   'sân bay',   'flughafen', 'aéroport',  'aeroporto', 'havalimanı','аэропорт',  'مطار',      'हवाईअड्डा', 'สนามบิน'],
  ['bus',        ['公車', ['ㄍㄨㄥ ','ㄔㄜ ']],     ['バス', 'ばす'],             '버스',     'autobús',    ['公交', 'gongjiao'],    'ônibus',    'bus',       'xe buýt',   'bus',       'bus',       'autobus',   'otobüs',    'автобус',   'حافلة',     'बस',        'รถเมล์'],
  ['train',      ['火車', ['ㄏㄨㄛˇ','ㄔㄜ ']],     ['電車', 'でんしゃ'],         '기차',     'tren',       ['火车', 'huoche'],      'trem',      'kereta',    'tàu',       'zug',       'train',     'treno',     'tren',      'поезд',     'قطار',      'ट्रेन',     'รถไฟ'],
  ['taxi',       ['計程車', ['ㄐㄧˋ','ㄔㄥˊ','ㄔㄜ ']], ['タクシー', 'たくしー'], '택시',     'taxi',       ['出租车', 'chuzuche'],  'táxi',      'taksi',     'taxi',      'taxi',      'taxi',      'taxi',      'taksi',     'такси',     'تاكسي',     'टैक्सी',    'แท็กซี่'],
  ['hotel',      ['飯店', ['ㄈㄢˋ','ㄉㄧㄢˋ']],     ['ホテル', 'ほてる'],         '호텔',     'hotel',      ['酒店', 'jiudian'],     'hotel',     'hotel',     'khách sạn', 'hotel',     'hôtel',     'albergo',   'otel',      'отель',     'فندق',      'होटल',      'โรงแรม'],
  ['hospital',   ['醫院', ['ㄧ ','ㄩㄢˋ']],         ['病院', 'びょういん'],       '병원',     'hospital',   ['医院', 'yiyuan'],      'hospital',  'rumah sakit','bệnh viện','krankenhaus','hôpital',  'ospedale',  'hastane',   'больница',  'مستشفى',    'अस्पताल',   'โรงพยาบาล'],
  ['toilet',     ['廁所', ['ㄘㄜˋ','ㄙㄨㄛˇ']],     ['トイレ', 'といれ'],         '화장실',   'baño',       ['厕所', 'cesuo'],       'banheiro',  'toilet',    'nhà vệ sinh','toilette', 'toilettes', 'bagno',     'tuvalet',   'туалет',    'حمام',      'शौचालय',    'ห้องน้ำ'],
  ['shop',       ['商店', ['ㄕㄤ ','ㄉㄧㄢˋ']],     ['店', 'みせ'],               '가게',     'tienda',     ['商店', 'shangdian'],   'loja',      'toko',      'cửa hàng',  'laden',     'magasin',   'negozio',   'mağaza',    'магазин',   'متجر',      'दुकान',     'ร้านค้า'],
  ['bank',       ['銀行', ['ㄧㄣˊ','ㄏㄤˊ']],       ['銀行', 'ぎんこう'],         '은행',     'banco',      ['银行', 'yinhang'],     'banco',     'bank',      'ngân hàng', 'bank',      'banque',    'banca',     'banka',     'банк',      'بنك',       'बैंक',      'ธนาคาร'],
  ['map',        ['地圖', ['ㄉㄧˋ','ㄊㄨˊ']],       ['地図', 'ちず'],             '지도',     'mapa',       ['地图', 'ditu'],        'mapa',      'peta',      'bản đồ',    'karte',     'carte',     'mappa',     'harita',    'карта',     'خريطة',     'नक्शा',     'แผนที่'],

  // ── 5. 時間、數字與購物 (14) ──
  ['today',      ['今天', ['ㄐㄧㄣ ','ㄊㄧㄢ ']],   ['今日', 'きょう'],           '오늘',     'hoy',        ['今天', 'jintian'],     'hoje',      'hari ini',  'hôm nay',   'heute',     'jour',      'oggi',      'bugün',     'сегодня',   'اليوم',     'आज',        'วันนี้'],
  ['tomorrow',   ['明天', ['ㄇㄧㄥˊ','ㄊㄧㄢ ']],   ['明日', 'あした'],           '내일',     'mañana',     ['明天', 'mingtian'],    'amanhã',    'besok',     'ngày mai',  'morgen',    'demain',    'domani',    'yarın',     'завтра',    'غدا',       'कल',        'พรุ่งนี้'],
  ['yesterday',  ['昨天', ['ㄗㄨㄛˊ','ㄊㄧㄢ ']],   ['昨日', 'きのう'],           '어제',     'ayer',       ['昨天', 'zuotian'],     'ontem',     'kemarin',   'hôm qua',   'gestern',   'hier',      'ieri',      'dün',       'вчера',     'أمس',       'बीताकल',    'เมื่อวาน'],
  ['now',        ['現在', ['ㄒㄧㄢˋ','ㄗㄞˋ']],     ['今', 'いま'],               '지금',     'ahora',      ['现在', 'xianzai'],     'agora',     'sekarang',  'bây giờ',   'jetzt',     'maintenant','adesso',    'şimdi',     'сейчас',    'الآن',      'अभी',       'ตอนนี้'],
  ['morning',    ['早上', ['ㄗㄠˇ','ㄕㄤˋ']],       ['朝', 'あさ'],               '아침',     'mañana',     ['早上', 'zaoshang'],    'manhã',     'pagi',      'buổi sáng', 'morgen',    'matin',     'mattina',   'sabah',     'утро',      'صباح',      'सुबह',      'เช้า'],
  ['night',      ['晚上', ['ㄨㄢˇ','ㄕㄤˋ']],       ['夜', 'よる'],               '밤',       'noche',      ['晚上', 'wanshang'],    'noite',     'malam',     'buổi tối',  'nacht',     'nuit',      'notte',     'gece',      'ночь',      'ليل',       'रात',       'กลางคืน'],
  ['time',       ['時間', ['ㄕˊ','ㄐㄧㄢ ']],       ['時間', 'じかん'],           '시간',     'tiempo',     ['时间', 'shijian'],     'tempo',     'waktu',     'thời gian', 'zeit',      'temps',     'tempo',     'zaman',     'время',     'وقت',       'समय',       'เวลา'],
  ['one',        ['一', ['ㄧ ']],                   ['一', 'いち'],               '하나',     'uno',        ['一', 'yi'],            'um',        'satu',      'một',       'eins',      'un',        'uno',       'bir',       'один',      'واحد',      'एक',        'หนึ่ง'],
  ['two',        ['二', ['ㄦˋ']],                   ['二', 'に'],                 '둘',       'dos',        ['二', 'er'],            'dois',      'dua',       'hai',       'zwei',      'deux',      'due',       'iki',       'два',       'اثنان',     'दो',        'สอง'],
  ['three',      ['三', ['ㄙㄢ ']],                 ['三', 'さん'],               '셋',       'tres',       ['三', 'san'],           'três',      'tiga',      'ba',        'drei',      'trois',     'tre',       'üç',        'три',       'ثلاثة',     'तीन',       'สาม'],
  ['price',      ['價格', ['ㄐㄧㄚˋ','ㄍㄜˊ']],     ['値段', 'ねだん'],           '가격',     'precio',     ['价格', 'jiage'],       'preço',     'harga',     'giá',       'preis',     'prix',      'prezzo',    'fiyat',     'цена',      'سعر',       'कीमत',      'ราคา'],
  ['cheap',      ['便宜', ['ㄆㄧㄢˊ','ㄧˊ']],       ['安い', 'やすい'],           '싸다',     'barato',     ['便宜', 'pianyi'],      'barato',    'murah',     'rẻ',        'billig',    'modique',   'economico', 'ucuz',      'дешево',    'رخيص',      'सस्ता',     'ถูก'],
  ['expensive',  ['貴', ['ㄍㄨㄟˋ']],               ['高い', 'たかい'],           '비싸다',   'caro',       ['贵', 'gui'],           'caro',      'mahal',     'đắt',       'teuer',     'cher',      'caro',      'pahalı',    'дорого',    'غالي',      'महँगा',     'แพง'],
  ['money',      ['錢', ['ㄑㄧㄢˊ']],               ['お金', 'おかね'],           '돈',       'dinero',     ['钱', 'qian'],          'dinheiro',  'uang',      'tiền',      'geld',      'argent',    'soldi',     'para',      'деньги',    'مال',       'पैसा',      'เงิน'],

  // ── 6. 狀態與緊急需求 (12) ──
  ['good',       ['好的', ['ㄏㄠˇ','ㄉㄜ˙']],       ['良い', 'よい'],             '좋다',     'bueno',      ['好的', 'haode'],       'bom',       'bagus',     'tốt',       'gut',       'bon',       'buono',     'iyi',       'хорошо',    'جيد',       'अच्छा',     'ดี'],
  ['bad',        ['不好', ['ㄅㄨˋ','ㄏㄠˇ']],       ['悪い', 'わるい'],           '나쁘다',   'malo',       ['不好', 'buhao'],       'ruim',      'buruk',     'xấu',       'schlecht',  'mauvais',   'cattivo',   'kötü',      'плохо',     'سيء',       'बुरा',      'ไม่ดี'],
  ['big',        ['大', ['ㄉㄚˋ']],                 ['大きい', 'おおきい'],       '크다',     'grande',     ['大', 'da'],            'grande',    'besar',     'lớn',       'groß',      'grand',     'grande',    'büyük',     'большой',   'كبير',      'बड़ा',      'ใหญ่'],
  ['small',      ['小', ['ㄒㄧㄠˇ']],               ['小さい', 'ちいさい'],       '작다',     'pequeño',    ['小', 'xiao'],          'pequeno',   'kecil',     'nhỏ',       'klein',     'petit',     'piccolo',   'küçük',     'маленький', 'صغير',      'छोटा',      'เล็ก'],
  ['new',        ['新', ['ㄒㄧㄣ ']],               ['新しい', 'あたらしい'],     '새롭다',   'nuevo',      ['新', 'xin'],           'novo',      'baru',      'mới',       'neu',       'nouveau',   'nuovo',     'yeni',      'новый',     'جديد',      'नया',       'ใหม่'],
  ['old',        ['舊', ['ㄐㄧㄡˋ']],               ['古い', 'ふるい'],           '오래되다', 'viejo',      ['旧', 'jiu'],           'velho',     'lama',      'cũ',        'alt',       'vieux',     'vecchio',   'eski',      'старый',    'قديم',      'पुराना',    'เก่า'],
  ['fast',       ['快', ['ㄎㄨㄞˋ']],               ['速い', 'はやい'],           '빠르다',   'rápido',     ['快', 'kuai'],          'rápido',    'cepat',     'nhanh',     'schnell',   'rapide',    'veloce',    'hızlı',     'быстро',    'سريع',      'तेज़',      'เร็ว'],
  ['slow',       ['慢', ['ㄇㄢˋ']],                 ['遅い', 'おそい'],           '느리다',   'lento',      ['慢', 'man'],           'lento',     'lambat',    'chậm',      'langsam',   'lent',      'lento',     'yavaş',     'медленно',  'بطيء',      'धीमा',      'ช้า'],
  ['safe',       ['安全', ['ㄢ ','ㄑㄩㄢˊ']],       ['安全', 'あんぜん'],         '안전',     'seguro',     ['安全', 'anquan'],      'seguro',    'aman',      'an toàn',   'sicher',    'sûr',       'sicuro',    'güvenli',   'безопасно', 'آمن',       'सुरक्षित',  'ปลอดภัย'],
  ['sick',       ['生病', ['ㄕㄥ ','ㄅㄧㄥˋ']],     ['病気', 'びょうき'],         '아프다',   'enfermo',    ['生病', 'shengbing'],   'doente',    'sakit',     'ốm',        'krank',     'malade',    'malato',    'hasta',     'больной',   'مريض',      'बीमार',     'ป่วย'],
  ['lost',       ['迷路', ['ㄇㄧˊ','ㄌㄨˋ']],       ['迷子', 'まいご'],           '길잃음',   'perdido',    ['迷路', 'milu'],        'perdido',   'tersesat',  'lạc đường', 'verloren',  'perdu',     'perso',     'kayıp',     'потерялся', 'تائه',      'खोया',      'หลงทาง'],
  ['friend',     ['朋友', ['ㄆㄥˊ','ㄧㄡˇ']],       ['友達', 'ともだち'],         '친구',     'amigo',      ['朋友', 'pengyou'],     'amigo',     'teman',     'bạn bè',    'freund',    'ami',       'amico',     'arkadaş',   'друг',      'صديق',      'दोस्त',     'เพื่อน']
];

const WORLD_CORE_LANG_COL = {
  'en': 0, 'zh-TW': 1, 'ja': 2, 'ko': 3, 'es': 4, 'zh-CN': 5,
  'pt': 6, 'id': 7, 'vi': 8, 'de': 9, 'fr': 10, 'it': 11,
  'tr': 12, 'ru': 13, 'ar': 14, 'hi': 15, 'th': 16
};

function _worldCoreWordAt(row, lang) {
  const col = WORLD_CORE_LANG_COL[lang];
  if (col === undefined) return '';
  const val = row[col];
  return Array.isArray(val) ? val[0] : String(val || '');
}

function _buildWorldCoreGlossMap(row) {
  const map = {};
  for (const lang of Object.keys(WORLD_CORE_LANG_COL)) {
    map[lang] = _worldCoreWordAt(row, lang);
  }
  return map;
}

function getWorldCoreRawAll() {
  return [
    ...WORLD_CORE_100_RAW,
    ...(typeof WORLD_CORE_LV2_RAW !== 'undefined' ? WORLD_CORE_LV2_RAW : []),
    ...(typeof WORLD_CORE_LV3_RAW !== 'undefined' ? WORLD_CORE_LV3_RAW : []),
    ...(typeof WORLD_CORE_LV4_RAW !== 'undefined' ? WORLD_CORE_LV4_RAW : []),
    ...(typeof WORLD_CORE_LV5_RAW !== 'undefined' ? WORLD_CORE_LV5_RAW : []),
    ...(typeof WORLD_CORE_LV6_RAW !== 'undefined' ? WORLD_CORE_LV6_RAW : [])
  ];
}

function getWorldCoreCategory(index0) {
  if (index0 < 100) return 'lv1';
  if (index0 < 200) return 'lv2';
  if (index0 < 300) return 'lv3';
  if (index0 < 400) return 'lv4';
  if (index0 < 500) return 'lv5';
  return 'lv6';
}

/**
 * 依據目標練習鍵盤產出 100% 鍵盤可打的「CEFR A1 全球生活核心 600 詞」詞庫
 */
function buildWorldCorePoolForLayout(layoutId, jaStyle) {
  const out = [];
  const gPack = (typeof getGlobalPackByLayout === 'function') ? getGlobalPackByLayout(layoutId) : null;
  const allRows = getWorldCoreRawAll();

  for (let i = 0; i < allRows.length; i++) {
    const row = allRows[i];
    const rank = i + 1;
    const cat = getWorldCoreCategory(i);
    const freq = 1000 - i * 8;
    const enPivot = row[0];
    const glossMap = _buildWorldCoreGlossMap(row);

    if (layoutId === 'zhuyin') {
      const [word, syls] = row[1];
      const chars = Array.from(word).map((c, idx) => ({ c, z: syls[idx] || '' }));
      if (chars.every(ch => ch.z && Array.from(ch.z).every(sym => !!ZH_TO_CODE[sym]))) {
        out.push({ word, chars, rank, cat, freq, en: enPivot, gloss: enPivot, glossMap });
      }
      continue;
    }

    if (layoutId === 'en_qwerty') {
      const word = row[0];
      if (Array.from(word).every(ch => !!EN_CHAR_TO_CODE[ch.toLowerCase()])) {
        out.push({ word, rank, cat, freq, zh: row[1][0], gloss: row[1][0], glossMap });
      }
      continue;
    }

    if (layoutId === 'ja_romaji') {
      const [word, kana] = row[2];
      const romaji = (typeof kanaToRomaji === 'function') ? kanaToRomaji(kana, jaStyle || 'hepburn') : '';
      if (romaji && Array.from(romaji).every(ch => !!EN_CHAR_TO_CODE[ch.toLowerCase()])) {
        out.push({ word, kana, romaji, rank, cat, freq, gloss: enPivot, glossMap });
      }
      continue;
    }

    if (layoutId === 'ko_2set') {
      const word = row[3];
      const chars = (typeof hangulWordToSpec === 'function') ? hangulWordToSpec(word) : null;
      if (chars && chars.length > 0) {
        out.push({ word, chars, rank, cat, freq, gloss: enPivot, glossMap });
      }
      continue;
    }

    if (layoutId === 'es_qwerty') {
      const word = row[4];
      const ok = Array.from(word).every(ch => typeof esCharToCode === 'function' && !!esCharToCode(ch));
      if (ok) {
        out.push({ word, rank, cat, freq, gloss: enPivot, glossMap });
      }
      continue;
    }

    if (gPack) {
      const nativeLang = gPack.uiLang;
      const col = WORLD_CORE_LANG_COL[nativeLang];
      if (col === undefined) continue;
      const raw = row[col];
      const activeOv = (typeof getEffectiveKeyOverrides === 'function')
        ? getEffectiveKeyOverrides(gPack)
        : (gPack.keyOverrides || {});

      if (gPack.mode === 'phonetic') {
        let word = Array.isArray(raw) ? raw[0] : String(raw || '');
        let typing = Array.isArray(raw) ? raw[1] : '';
        if (layoutId === 'vi_telex') {
          const compact = word.replace(/\s+/g, '');
          const isVni = (typeof getActiveKbVariant === 'function') && getActiveKbVariant('vi_telex') === 'vni';
          typing = isVni && typeof viWordToVni === 'function'
            ? viWordToVni(compact)
            : (typeof viCharToTelexSeq === 'function' ? Array.from(compact, viCharToTelexSeq).join('') : '');
        }
        const codes = [];
        let ok = !!typing;
        for (const ch of Array.from(typing)) {
          const c = (typeof mapLatinCharWithOverrides === 'function') ? mapLatinCharWithOverrides(ch, activeOv) : null;
          if (!c) { ok = false; break; }
          codes.push(c);
        }
        if (ok && codes.length > 0) {
          out.push({ word, typing, codes, rank, cat, freq, gloss: enPivot, glossMap });
        }
      } else {
        const word = String(raw || '').replace(/\s+/g, '');
        const codes = [];
        const shifts = [];
        let hasShift = false;
        let ok = !!word;
        for (const ch of Array.from(word)) {
          const spec = (typeof resolveGlobalCharSpec === 'function')
            ? resolveGlobalCharSpec(gPack, ch)
            : (() => {
                const c = gPack.charToCode ? gPack.charToCode(ch) : (typeof mapLatinCharWithOverrides === 'function' ? mapLatinCharWithOverrides(ch, activeOv) : null);
                return c ? { code: c, shift: false } : null;
              })();
          if (!spec || !spec.code) { ok = false; break; }
          codes.push(spec.code);
          shifts.push(!!spec.shift);
          if (spec.shift) hasShift = true;
        }
        if (ok && codes.length > 0) {
          const entry = { word, codes, rank, cat, freq, gloss: enPivot, glossMap };
          if (hasShift) entry.shifts = shifts;
          out.push(entry);
        }
      }
    }
  }
  return out;
}
