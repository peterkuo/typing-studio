// 17 國 6 大生活情境實戰短句庫（每種鍵盤 18 句，共 306 句日常高頻整句）
const TRAVEL_PHRASES_DB = {
  zhuyin: [
    { cat: 'greet', text: '你好很高興認識你請問你叫什麼名字', en: 'Hello! Nice to meet you. What is your name?', zh: '打招呼與認識新朋友' },
    { cat: 'greet', text: '早安今天天氣真好你最近過得好嗎', en: 'Good morning! The weather is great today. How have you been?', zh: '早晨寒暄與關心近況' },
    { cat: 'greet', text: '不好意思打擾一下請問你有空嗎', en: 'Excuse me, sorry to bother you. Do you have a moment?', zh: '禮貌開場詢問' },
    { cat: 'cafe', text: '請問可以給我一杯珍珠奶茶半糖少冰嗎', en: 'Could I have a bubble tea with half sugar and less ice?', zh: '台灣飲料店點餐必備' },
    { cat: 'cafe', text: '老闆我們有兩位請問還有靠窗的位子嗎', en: 'We have a party of two. Is there a window seat available?', zh: '餐廳候位與選座' },
    { cat: 'cafe', text: '這道牛肉麵非常好吃請問可以幫我加湯嗎', en: 'This beef noodle soup is delicious. Could I get more broth?', zh: '稱讚餐點與加湯' },
    { cat: 'trip', text: '不好意思請問最近的捷運站要怎麼走', en: 'Excuse me, how do I get to the nearest MRT station?', zh: '詢問捷運站方向' },
    { cat: 'trip', text: '請問搭這班公車可以到台北車站嗎', en: 'Does this bus go to Taipei Main Station?', zh: '確認公車路線' },
    { cat: 'trip', text: '從這裡搭計程車到機場大概要多久', en: 'How long does it take to get to the airport by taxi?', zh: '詢問前往機場車程' },
    { cat: 'shop', text: '請問這件外套有大一號的尺寸嗎', en: 'Do you have this jacket in one size larger?', zh: '詢問衣物尺寸' },
    { cat: 'shop', text: '請問這裡可以刷信用卡或是行動支付嗎', en: 'Can I pay by credit card or mobile payment here?', zh: '詢問結帳付款方式' },
    { cat: 'shop', text: '謝謝你我不需要塑膠袋我有自備購物袋', en: 'Thank you, I do not need a plastic bag. I brought my own.', zh: '環保購物婉拒提袋' },
    { cat: 'hotel', text: '你好我想要辦理入住這是我的訂房編號', en: 'Hello, I would like to check in. Here is my reservation number.', zh: '飯店櫃檯辦理入住' },
    { cat: 'hotel', text: '請問飯店的早餐時間是幾點到幾點', en: 'What time is hotel breakfast served?', zh: '詢問早餐供應時間' },
    { cat: 'hotel', text: '不好意思我的手機沒電了請問哪裡可以充電', en: 'Excuse me, my phone is out of battery. Where can I charge it?', zh: '尋求充電協助' },
    { cat: 'daily', text: '今天的工作已經完成了我們明天再討論吧', en: 'Today work is finished. Let us discuss it tomorrow.', zh: '職場日常溝通' },
    { cat: 'daily', text: '每天練習打字十分鐘速度就會越來越快', en: 'Practice typing ten minutes every day and you will get faster.', zh: '自我鼓勵與學習習慣' },
    { cat: 'daily', text: '週末我們一起去公園散步喝咖啡好嗎', en: 'Shall we take a walk in the park and get coffee this weekend?', zh: '邀約週末休閒活動' }
  ],
  en_qwerty: [
    { cat: 'greet', text: 'Hello nice to meet you how is your day going today', zh: '你好，很高興認識你，你今天過得如何？', en: 'Friendly greeting' },
    { cat: 'greet', text: 'Good morning everyone thank you so much for coming today', zh: '大家早安，非常感謝大家今天前來。', en: 'Morning welcome' },
    { cat: 'greet', text: 'Long time no see it is really great to catch up with you', zh: '好久不見，真高興能和你敘敘舊。', en: 'Reconnecting with a friend' },
    { cat: 'cafe', text: 'Could I have a hot oat milk latte and a fresh croissant please', zh: '請問可以給我一杯熱燕麥奶拿鐵和一個新鮮可頌嗎？', en: 'Ordering at a cafe' },
    { cat: 'cafe', text: 'Excuse me could we see the menu and have two glasses of water', zh: '不好意思，可以看一下菜單並給我們兩杯水嗎？', en: 'Asking for menu & water' },
    { cat: 'cafe', text: 'Everything tastes amazing could we get the check when you have time', zh: '每道菜都超好吃，有空時可以幫我們結帳嗎？', en: 'Asking for the check' },
    { cat: 'trip', text: 'Excuse me how do I get to the nearest train station from here', zh: '不好意思，請問從這裡到最近的火車站怎麼走？', en: 'Asking for directions' },
    { cat: 'trip', text: 'Does this express train stop at the international airport terminal', zh: '請問這班快車有停國際機場航廈嗎？', en: 'Confirming airport train' },
    { cat: 'trip', text: 'Could you recommend a good local restaurant within walking distance', zh: '可以推薦附近走路就能到的在地好餐廳嗎？', en: 'Asking for local tips' },
    { cat: 'shop', text: 'Excuse me do you have this jacket in a medium size or blue color', zh: '不好意思，這件外套有 M 號或是藍色的嗎？', en: 'Asking for size & color' },
    { cat: 'shop', text: 'Do you accept contactless credit cards or mobile payment here', zh: '請問這裡接受感應信用卡或行動支付嗎？', en: 'Checking payment options' },
    { cat: 'shop', text: 'I am just looking around right now thank you for asking', zh: '我目前只是先看看，謝謝你的詢問。', en: 'Browsing politely' },
    { cat: 'hotel', text: 'Hello I have a reservation under my name and would like to check in', zh: '你好，我有訂房，想辦理入住手續。', en: 'Hotel check-in' },
    { cat: 'hotel', text: 'Could I leave my luggage at the front desk until my evening flight', zh: '請問可以把行李寄放在櫃檯到晚上搭機前嗎？', en: 'Storing luggage' },
    { cat: 'hotel', text: 'Excuse me could you help me connect to the hotel wireless network', zh: '不好意思，可以幫我連上飯店的無線網路嗎？', en: 'Asking for Wi-Fi help' },
    { cat: 'daily', text: 'Thank you for your quick reply I will send the updated file soon', zh: '謝謝你的快速回覆，我很快就會寄出更新的檔案。', en: 'Workplace email phrase' },
    { cat: 'daily', text: 'Practice touch typing for ten minutes every day to build real speed', zh: '每天練習盲打十分鐘，就能練出真正的打字速度。', en: 'Daily study habit' },
    { cat: 'daily', text: 'Let us meet at the library after class to review our notes together', zh: '下課後我們在圖書館碰面一起複習筆記吧。', en: 'Campus study meetup' }
  ],
  ja_romaji: [
    { cat: 'greet', text: 'こんにちは はじめまして よろしく おねがいします', zh: '你好，初次見面，請多多指教。', en: 'Hello, nice to meet you.' },
    { cat: 'greet', text: 'おはようございます きょう は いい てんき ですね', zh: '早安，今天天氣真好呢。', en: 'Good morning, nice weather today.' },
    { cat: 'greet', text: 'おひさしぶり です おげんき でしたか', zh: '好久不見，你最近好嗎？', en: 'Long time no see, how have you been?' },
    { cat: 'cafe', text: 'すみません こーひー を ひとつ ください', zh: '不好意思，請給我一杯咖啡。', en: 'Excuse me, one coffee please.' },
    { cat: 'cafe', text: 'おすすめ の めにゅー は どれ ですか', zh: '請問推薦的餐點是哪一道？', en: 'Which menu item do you recommend?' },
    { cat: 'cafe', text: 'ごちそうさま でした おかいけい を おねがいします', zh: '謝謝款待，麻煩幫我結帳。', en: 'Thank you for the meal, check please.' },
    { cat: 'trip', text: 'えき は どこ ですか ちず を みせて ください', zh: '請問車站在哪裡？可以讓我看一下地圖嗎？', en: 'Where is the station? Please show me the map.' },
    { cat: 'trip', text: 'この でんしゃ は とうきょう に とまりますか', zh: '這班電車會停東京站嗎？', en: 'Does this train stop at Tokyo?' },
    { cat: 'trip', text: 'くうこう まで どのくらい かかりますか', zh: '到機場大概要花多久時間？', en: 'How long does it take to the airport?' },
    { cat: 'shop', text: 'これ は いくら ですか みても いいですか', zh: '請問這個多少錢？我可以看一下嗎？', en: 'How much is this? May I take a look?' },
    { cat: 'shop', text: 'かーど で はらう こと は できますか', zh: '請問可以用信用卡付款嗎？', en: 'Can I pay by credit card?' },
    { cat: 'shop', text: 'ふくろ は いりません ありがとう ございます', zh: '不用袋子了，非常感謝。', en: 'No bag needed, thank you very much.' },
    { cat: 'hotel', text: 'ちぇっくいん を おねがいします よやく しました', zh: '我要辦理入住，我已經預約了。', en: 'Check-in please, I have a reservation.' },
    { cat: 'hotel', text: 'にもつ を あずけて も いいですか', zh: '請問可以寄放行李嗎？', en: 'May I leave my luggage here?' },
    { cat: 'hotel', text: 'あさごはん は なんじ から ですか', zh: '請問早餐是幾點開始？', en: 'What time does breakfast start?' },
    { cat: 'daily', text: 'まいにち すこし ずつ れんしゅう しましょう', zh: '每天一點一點持續練習吧！', en: 'Let us practice little by little every day.' },
    { cat: 'daily', text: 'きょう の しごと は おわりました おつかれさま', zh: '今天的工作結束了，辛苦了！', en: 'Work is done for today, good job!' },
    { cat: 'daily', text: 'しゅうまつ に いっしょ に えいが を みませんか', zh: '週末要不要一起去看電影？', en: 'Would you like to watch a movie this weekend?' }
  ],
  ko_2set: [
    { cat: 'greet', text: '안녕하세요 만나서 반갑습니다 오늘 기분이 좋아요', zh: '你好，很高興認識你，今天心情很好。', en: 'Hello, nice to meet you, I feel great today.' },
    { cat: 'greet', text: '좋은 아침입니다 오늘 날씨가 정말 맑네요', zh: '早安，今天天氣真的很晴朗呢。', en: 'Good morning, the weather is really clear today.' },
    { cat: 'greet', text: '오랜만이에요 그동안 어떻게 지내셨어요', zh: '好久不見，這段時間過得好嗎？', en: 'Long time no see, how have you been?' },
    { cat: 'cafe', text: '아이스 아메리카노 한 잔 주세요 감사합니다', zh: '請給我一杯冰美式咖啡，謝謝。', en: 'One iced Americano please, thank you.' },
    { cat: 'cafe', text: '여기 메뉴판 좀 보여 주실 수 있나요', zh: '請問可以給我看一下菜單嗎？', en: 'Could you please show me the menu?' },
    { cat: 'cafe', text: '음식이 정말 맛있어요 계산해 주세요', zh: '餐點真的好好吃，麻煩結帳。', en: 'The food is delicious, check please.' },
    { cat: 'trip', text: '실례지만 지하철역이 어디에 있어요', zh: '不好意思，請問地鐵站在哪裡？', en: 'Excuse me, where is the subway station?' },
    { cat: 'trip', text: '이 버스는 공항까지 가나요 알려 주세요', zh: '請問這班公車有到機場嗎？請告訴我。', en: 'Does this bus go to the airport?' },
    { cat: 'trip', text: '서울역까지 얼마나 걸리나요 감사합니다', zh: '請問到首爾站要花多久時間？謝謝。', en: 'How long does it take to Seoul Station?' },
    { cat: 'shop', text: '이 옷은 얼마인가요 다른 색깔도 있나요', zh: '這件衣服多少錢？有其他顏色嗎？', en: 'How much is this? Do you have other colors?' },
    { cat: 'shop', text: '카드로 결제할 수 있나요 영수증 주세요', zh: '可以刷卡結帳嗎？請給我收據。', en: 'Can I pay by card? Receipt please.' },
    { cat: 'shop', text: '봉투는 괜찮아요 제가 가방이 있어요', zh: '不用袋子了，我自己有帶包包。', en: 'No bag needed, I have my own bag.' },
    { cat: 'hotel', text: '체크인하고 싶어요 예약 확인해 주세요', zh: '我想辦理入住，請幫我確認預約。', en: 'I would like to check in, please check my booking.' },
    { cat: 'hotel', text: '짐을 잠깐 맡길 수 있을까요 감사합니다', zh: '請問可以暫時寄放行李嗎？謝謝。', en: 'Could I store my luggage for a while?' },
    { cat: 'hotel', text: '조식은 몇 시부터 몇 시까지인가요', zh: '請問早餐是幾點到幾點？', en: 'What are the breakfast hours?' },
    { cat: 'daily', text: '매일 십 분씩 연습하면 타자가 빨라져요', zh: '每天練習十分鐘，打字就會變快。', en: 'Practice 10 minutes daily to type faster.' },
    { cat: 'daily', text: '오늘도 정말 수고 많으셨습니다 내일 봐요', zh: '今天也真的辛苦了，明天見！', en: 'Great work today, see you tomorrow!' },
    { cat: 'daily', text: '주말에 같이 카페에서 공부할래요', zh: '週末要不要一起在咖啡廳唸書？', en: 'Want to study at a cafe this weekend?' }
  ],
  es_qwerty: [
    { cat: 'greet', text: 'Hola mucho gusto como estas hoy hace muy buen dia', zh: '你好很高興認識你，今天天氣真好。', en: 'Hello nice to meet you, what a nice day.' },
    { cat: 'greet', text: 'Buenos dias a todos muchas gracias por venir hoy', zh: '大家早安，非常感謝各位今天前來。', en: 'Good morning everyone, thank you for coming.' },
    { cat: 'greet', text: 'Cuanto tiempo sin verte me alegra mucho saludarte', zh: '好久不見，真高興能見到你。', en: 'Long time no see, so glad to see you.' },
    { cat: 'cafe', text: 'Por favor quiero un cafe con leche y una tostada', zh: '請問可以給我一杯拿鐵和一片烤吐司嗎？', en: 'A latte and toast please.' },
    { cat: 'cafe', text: 'Disculpa nos puedes traer la carta y dos aguas', zh: '不好意思，可以幫我們拿菜單和兩杯水嗎？', en: 'Could you bring the menu and two waters?' },
    { cat: 'cafe', text: 'Todo estaba delicioso nos traes la cuenta por favor', zh: '每道菜都很美味，麻煩幫我們結帳。', en: 'Everything was delicious, the check please.' },
    { cat: 'trip', text: 'Disculpa donde esta la estacion de metro mas cercana', zh: '不好意思，請問最近的地鐵站在哪裡？', en: 'Where is the nearest subway station?' },
    { cat: 'trip', text: 'Este autobus va directamente al aeropuerto internacional', zh: '這班公車直達國際機場嗎？', en: 'Does this bus go straight to the airport?' },
    { cat: 'trip', text: 'Cuanto tiempo se tarda en llegar al centro caminando', zh: '走路到市中心大概要多久？', en: 'How long is the walk to downtown?' },
    { cat: 'shop', text: 'Cuanto cuesta esta camiseta tienes una talla mas grande', zh: '這件上衣多少錢？有大一號的尺寸嗎？', en: 'How much is this shirt? Larger size?' },
    { cat: 'shop', text: 'Se puede pagar con tarjeta de credito aqui gracias', zh: '請問這裡可以刷信用卡嗎？謝謝。', en: 'Can I pay by credit card here?' },
    { cat: 'shop', text: 'No necesito bolsa gracias traigo mi propia mochila', zh: '不用袋子謝謝，我有帶自己的背包。', en: 'No bag needed, I have my own backpack.' },
    { cat: 'hotel', text: 'Hola tengo una reserva y quisiera hacer el registro', zh: '你好，我有訂房，想辦理入住。', en: 'Hello, I have a reservation and want to check in.' },
    { cat: 'hotel', text: 'Puedo dejar mi maleta en recepcion hasta la tarde', zh: '可以把行李寄放在櫃檯到下午嗎？', en: 'Can I leave my suitcase at reception?' },
    { cat: 'hotel', text: 'A que hora sirven el desayuno en el hotel', zh: '請問飯店早餐是幾點供應？', en: 'What time is breakfast served?' },
    { cat: 'daily', text: 'Practica mecanografia diez minutos cada dia para mejorar', zh: '每天練習盲打十分鐘就會持續進步。', en: 'Practice typing ten minutes every day.' },
    { cat: 'daily', text: 'Muchas gracias por tu ayuda hablamos manana temprano', zh: '非常謝謝你的幫忙，我們明天早點聊。', en: 'Thanks for your help, talk tomorrow.' },
    { cat: 'daily', text: 'Vamos a tomar un cafe despues de clases hoy', zh: '今天下課後我們一起去喝杯咖啡吧。', en: 'Let us grab a coffee after class today.' }
  ],
  pt_qwerty: [
    { cat: 'greet', text: 'Ola prazer em conhecer voce tudo bem hoje', zh: '你好很高興認識你，今天一切都好嗎？', en: 'Hello, nice to meet you, how are you?' },
    { cat: 'greet', text: 'Bom dia pessoal muito obrigado por virem hoje', zh: '大家早安，非常感謝大家今天到來。', en: 'Good morning everyone, thanks for coming.' },
    { cat: 'greet', text: 'Quanto tempo que bom encontrar voce novamente', zh: '好久不見，真高興再次遇到你。', en: 'Long time no see, great to see you again.' },
    { cat: 'cafe', text: 'Por favor quero um cafezinho e um pao de queijo', zh: '請給我一杯咖啡和一個起司麵包。', en: 'A coffee and cheese bread please.' },
    { cat: 'cafe', text: 'Com licenca pode trazer o cardapio e agua gelada', zh: '不好意思，可以拿菜單和冰水嗎？', en: 'Could you bring the menu and cold water?' },
    { cat: 'cafe', text: 'Estava uma delicia pode fechar a conta por favor', zh: '太美味了，麻煩幫我結帳。', en: 'It was delicious, the bill please.' },
    { cat: 'trip', text: 'Com licenca onde fica a estacao de trem mais proxima', zh: '不好意思，請問最近的火車站在哪裡？', en: 'Where is the nearest train station?' },
    { cat: 'trip', text: 'Este onibus passa perto do aeroporto internacional', zh: '這班公車有經過國際機場附近嗎？', en: 'Does this bus pass near the airport?' },
    { cat: 'trip', text: 'Quanto tempo leva para chegar ao centro da cidade', zh: '到市中心大概要花多久時間？', en: 'How long does it take to reach downtown?' },
    { cat: 'shop', text: 'Quanto custa esta camisa voce tem tamanho medio', zh: '這件襯衫多少錢？有中號尺寸嗎？', en: 'How much is this shirt? Medium size?' },
    { cat: 'shop', text: 'Posso pagar com cartao de credito ou aproximacao', zh: '請問可以刷信用卡或感應支付嗎？', en: 'Can I pay by credit card or tap?' },
    { cat: 'shop', text: 'Nao precisa de sacola obrigado eu tenho a minha', zh: '不用袋子謝謝，我自己有帶。', en: 'No bag needed, I have my own.' },
    { cat: 'hotel', text: 'Ola tenho uma reserva em meu nome para hoje', zh: '你好，我有預約今天的房間。', en: 'Hello, I have a reservation for today.' },
    { cat: 'hotel', text: 'Posso guardar minha mala na recepcao ate a noite', zh: '可以把行李寄放在櫃檯到晚上嗎？', en: 'Can I store my bag until tonight?' },
    { cat: 'hotel', text: 'Que horas comeca o cafe da manha do hotel', zh: '請問飯店早餐幾點開始？', en: 'What time does breakfast start?' },
    { cat: 'daily', text: 'Treine digitacao dez minutos por dia para evoluir', zh: '每天練習打字十分鐘就會進步神速。', en: 'Practice typing 10 minutes daily to improve.' },
    { cat: 'daily', text: 'Muito obrigado pela ajuda a gente se fala amanha', zh: '非常謝謝幫忙，我們明天再聊。', en: 'Thanks for the help, talk tomorrow.' },
    { cat: 'daily', text: 'Vamos estudar juntos na biblioteca depois da aula', zh: '下課後一起去圖書館唸書吧。', en: 'Let us study at the library after class.' }
  ],
  zh_pinyin: [
    { cat: 'greet', text: '你好很高兴认识你请问你叫什么名字', en: 'Hello! Nice to meet you. What is your name?', zh: '打招呼與自我介紹' },
    { cat: 'greet', text: '早上好今天天气真不错你最近怎么样', en: 'Good morning! Great weather today. How are you?', zh: '早晨寒暄問候' },
    { cat: 'greet', text: '好久不见了很高兴能再次见到你', en: 'Long time no see! So glad to see you again.', zh: '老友重逢寒暄' },
    { cat: 'cafe', text: '请问可以给我一杯冰美式咖啡吗谢谢你', en: 'May I have an iced Americano please? Thank you!', zh: '咖啡廳點單' },
    { cat: 'cafe', text: '服务员请问我们两位还有靠窗的座位吗', en: 'Excuse me, is there a window table for two?', zh: '餐廳詢問座位' },
    { cat: 'cafe', text: '菜非常好吃麻烦帮我们结一下账谢谢', en: 'The food is delicious. Check please, thank you.', zh: '用餐完畢結帳' },
    { cat: 'trip', text: '请问最近的地铁站在哪里怎么走比较快', en: 'Where is the nearest subway station?', zh: '詢問地鐵站路線' },
    { cat: 'trip', text: '请问这趟公交车可以到火车站吗', en: 'Does this bus go to the train station?', zh: '確認公車路線' },
    { cat: 'trip', text: '从这里打车去机场大概要多长时间', en: 'How long by taxi to the airport?', zh: '詢問機場車程' },
    { cat: 'shop', text: '请问这件衣服有大一码的吗我可以试试吗', en: 'Do you have a larger size? May I try it on?', zh: '購物詢問尺碼' },
    { cat: 'shop', text: '请问这里支持扫码支付或者刷卡吗', en: 'Do you accept QR payment or credit card?', zh: '詢問支付方式' },
    { cat: 'shop', text: '不用袋子谢谢我自己带了环保袋', en: 'No bag needed, I brought my reusable bag.', zh: '婉拒購物袋' },
    { cat: 'hotel', text: '你好我来办理入住这是我的预订信息', en: 'Hello, checking in. Here is my booking info.', zh: '飯店辦理入住' },
    { cat: 'hotel', text: '请问酒店的早餐是几点到几点供应', en: 'What time is hotel breakfast served?', zh: '詢問早餐時間' },
    { cat: 'hotel', text: '请问可以把行李先寄存在前台吗', en: 'May I store my luggage at the front desk?', zh: '前台寄放行李' },
    { cat: 'daily', text: '每天坚持盲打练习十分钟进步会很快', en: 'Practice touch typing 10 minutes daily to improve fast.', zh: '每日練習鼓勵' },
    { cat: 'daily', text: '谢谢你的帮助今天的工作顺利完成了', en: 'Thanks for your help, today work is done.', zh: '職場感謝用語' },
    { cat: 'daily', text: '周末我们一起去公园散步聊天吧', en: 'Let us walk and chat in the park this weekend.', zh: '週末休閒邀約' }
  ],
  id_qwerty: [
    { cat: 'greet', text: 'Halo senang bertemu dengan anda apa kabar hari ini', zh: '你好很高興認識你，今天過得如何？', en: 'Hello, nice to meet you, how are you?' },
    { cat: 'greet', text: 'Selamat pagi semuanya terima kasih sudah datang hari ini', zh: '大家早安，謝謝大家今天前來。', en: 'Good morning everyone, thanks for coming.' },
    { cat: 'greet', text: 'Lama tidak berjumpa senang sekali bisa bertemu lagi', zh: '好久不見，真高興再次見面。', en: 'Long time no see, great to meet again.' },
    { cat: 'cafe', text: 'Permisi saya mau pesan satu kopi susu dan nasi goreng', zh: '不好意思，我想點一杯拿鐵和一份炒飯。', en: 'One milk coffee and fried rice please.' },
    { cat: 'cafe', text: 'Boleh saya lihat daftar menunya dan minta air putih', zh: '可以看一下菜單並給我一杯白開水嗎？', en: 'May I see the menu and have water?' },
    { cat: 'cafe', text: 'Makanannya enak sekali boleh minta bon tagihannya', zh: '餐點太好吃了，可以給我帳單嗎？', en: 'The food is great, may I have the bill?' },
    { cat: 'trip', text: 'Permisi di mana stasiun kereta terdekat dari sini', zh: '不好意思，請問最近的火車站在哪裡？', en: 'Where is the nearest train station?' },
    { cat: 'trip', text: 'Apakah bus ini menuju ke bandara internasional', zh: '這班公車有前往國際機場嗎？', en: 'Does this bus go to the airport?' },
    { cat: 'trip', text: 'Berapa lama perjalanan ke pusat kota dari sini', zh: '從這裡到市中心要多久？', en: 'How long is the trip to downtown?' },
    { cat: 'shop', text: 'Berapa harga baju ini apakah ada ukuran lebih besar', zh: '這件衣服多少錢？有更大一號嗎？', en: 'How much is this? Any larger size?' },
    { cat: 'shop', text: 'Apakah di sini bisa bayar pakai kartu kredit', zh: '請問這裡可以刷信用卡嗎？', en: 'Can I pay by credit card here?' },
    { cat: 'shop', text: 'Tidak perlu kantong plastik terima kasih saya bawa tas', zh: '不用塑膠袋謝謝，我有自備袋子。', en: 'No plastic bag needed, I brought my bag.' },
    { cat: 'hotel', text: 'Halo saya sudah pesan kamar dan ingin masuk sekarang', zh: '你好，我有訂房，現在想辦理入住。', en: 'Hello, I booked a room and want to check in.' },
    { cat: 'hotel', text: 'Bolehkah saya titip koper di resepsionis sampai sore', zh: '可以把行李寄放在櫃檯到下午嗎？', en: 'May I leave my suitcase at reception?' },
    { cat: 'hotel', text: 'Sarapan di hotel mulai jam berapa sampai jam berapa', zh: '請問飯店早餐幾點到幾點？', en: 'What time is hotel breakfast served?' },
    { cat: 'daily', text: 'Latihan mengetik sepuluh menit setiap hari sangat membantu', zh: '每天練習打字十分鐘非常有幫助。', en: 'Practicing typing 10 minutes daily helps a lot.' },
    { cat: 'daily', text: 'Terima kasih banyak atas bantuannya sampai jumpa besok', zh: '非常感謝你的幫忙，明天見！', en: 'Thank you for your help, see you tomorrow!' },
    { cat: 'daily', text: 'Ayo kita minum kopi bersama di akhir pekan nanti', zh: '週末我們一起去喝咖啡吧！', en: 'Let us have coffee together this weekend.' }
  ],
  vi_telex: [
    { cat: 'greet', text: 'xin chào rất vui được gặp bạn hôm nay bạn khỏe không', zh: '你好很高興認識你，你今天好嗎？', en: 'Hello, nice to meet you, how are you?' },
    { cat: 'greet', text: 'chào buổi sáng mọi người cảm ơn đã đến hôm nay', zh: '大家早安，謝謝今天前來。', en: 'Good morning everyone, thanks for coming.' },
    { cat: 'greet', text: 'lâu rồi không gặp dạo này công việc thế nào', zh: '好久不見，最近工作如何？', en: 'Long time no see, how is work lately?' },
    { cat: 'cafe', text: 'cho tôi một ly cà phê sữa đá cảm ơn nhiều', zh: '請給我一杯冰煉乳咖啡，非常感謝。', en: 'One iced milk coffee please, thank you.' },
    { cat: 'cafe', text: 'làm ơn cho xem thực đơn và hai ly nước lọc', zh: '麻煩給我看菜單和兩杯白開水。', en: 'Menu and two glasses of water please.' },
    { cat: 'cafe', text: 'món ăn rất ngon làm ơn tính tiền giúp tôi', zh: '菜非常好吃，麻煩幫我結帳。', en: 'Delicious food, check please.' },
    { cat: 'trip', text: 'xin lỗi cho hỏi đường ra sân bay đi hướng nào', zh: '不好意思，請問往機場的路怎麼走？', en: 'Excuse me, which way to the airport?' },
    { cat: 'trip', text: 'xe buýt này có đi qua nhà ga trung tâm không', zh: '這班公車有經過中央車站嗎？', en: 'Does this bus pass the central station?' },
    { cat: 'trip', text: 'từ đây đến trung tâm mất khoảng bao lâu', zh: '從這裡到市中心大概要多久？', en: 'How long from here to downtown?' },
    { cat: 'shop', text: 'cái áo này bao nhiêu tiền có cỡ lớn hơn không', zh: '這件衣服多少錢？有大一點的尺碼嗎？', en: 'How much is this shirt? Larger size?' },
    { cat: 'shop', text: 'ở đây có thanh toán bằng thẻ tín dụng không', zh: '請問這裡可以刷信用卡嗎？', en: 'Can I pay by credit card here?' },
    { cat: 'shop', text: 'không cần túi ni lông cảm ơn tôi có mang túi', zh: '不用塑膠袋謝謝，我有自備袋子。', en: 'No plastic bag needed, I have my own.' },
    { cat: 'hotel', text: 'xin chào tôi đã đặt phòng và muốn nhận phòng', zh: '你好，我有訂房想辦理入住。', en: 'Hello, I booked a room to check in.' },
    { cat: 'hotel', text: 'tôi có thể gửi hành lý ở quầy lễ tân không', zh: '可以把行李寄放在櫃檯嗎？', en: 'May I store my luggage at reception?' },
    { cat: 'hotel', text: 'bữa sáng ở khách sạn phục vụ từ mấy giờ', zh: '請問飯店早餐幾點開始供應？', en: 'What time is breakfast served?' },
    { cat: 'daily', text: 'luyện gõ mười phút mỗi ngày sẽ tiến bộ rất nhanh', zh: '每天練習打字十分鐘就會進步很快。', en: 'Practice 10 minutes daily to improve fast.' },
    { cat: 'daily', text: 'cảm ơn bạn rất nhiều hẹn gặp lại vào ngày mai', zh: '非常感謝你，我們明天見！', en: 'Thank you so much, see you tomorrow!' },
    { cat: 'daily', text: 'cuối tuần này chúng ta đi uống cà phê nhé', zh: '這個週末我們一起去喝咖啡吧！', en: 'Let us get coffee this weekend.' }
  ],
  de_qwertz: [
    { cat: 'greet', text: 'Hallo freut mich dich kennenzulernen wie geht es dir heute', zh: '你好很高興認識你，今天好嗎？', en: 'Hello, nice to meet you, how are you?' },
    { cat: 'greet', text: 'Guten Morgen zusammen vielen Dank dass ihr heute da seid', zh: '大家早安，非常感謝各位今天前來。', en: 'Good morning everyone, thanks for being here.' },
    { cat: 'greet', text: 'Lange nicht gesehen ich freue mich dich wiederzusehen', zh: '好久不見，真高興再見到你。', en: 'Long time no see, glad to see you again.' },
    { cat: 'cafe', text: 'Ich möchte bitte einen Kaffee und ein frisches Brötchen', zh: '請給我一杯咖啡和一個新鮮麵包。', en: 'A coffee and fresh roll please.' },
    { cat: 'cafe', text: 'Entschuldigung könnten wir bitte die Speisekarte sehen', zh: '不好意思，可以看一下菜單嗎？', en: 'Excuse me, could we see the menu?' },
    { cat: 'cafe', text: 'Es hat wunderbar geschmeckt wir möchten bitte zahlen', zh: '非常美味，我們想要結帳。', en: 'It was wonderful, check please.' },
    { cat: 'trip', text: 'Entschuldigung wo ist der nächste Bahnhof bitte', zh: '不好意思，請問最近的火車站在哪裡？', en: 'Where is the nearest train station?' },
    { cat: 'trip', text: 'Fährt dieser Zug direkt zum Flughafen', zh: '這班火車直達機場嗎？', en: 'Does this train go direct to the airport?' },
    { cat: 'trip', text: 'Wie lange dauert es zu Fuß ins Stadtzentrum', zh: '走路到市中心需要多久？', en: 'How long is the walk to city center?' },
    { cat: 'shop', text: 'Wie viel kostet diese Jacke gibt es sie größer', zh: '這件外套多少錢？有大一號嗎？', en: 'How much is this jacket? Larger size?' },
    { cat: 'shop', text: 'Kann ich hier mit Karte bezahlen vielen Dank', zh: '請問這裡可以刷卡嗎？謝謝。', en: 'Can I pay by card here? Thanks.' },
    { cat: 'shop', text: 'Ich brauche keine Tüte danke ich habe eine Tasche', zh: '不用袋子謝謝，我有帶包包。', en: 'No bag needed, I have my own.' },
    { cat: 'hotel', text: 'Guten Tag ich habe ein Zimmer reserviert und möchte einchecken', zh: '你好，我有訂房想辦理入住。', en: 'Hello, I booked a room and want to check in.' },
    { cat: 'hotel', text: 'Kann ich mein Gepäck bis zum Abend hier lassen', zh: '可以把行李寄放到晚上嗎？', en: 'Can I leave my luggage until evening?' },
    { cat: 'hotel', text: 'Ab wann gibt es morgens Frühstück im Hotel', zh: '請問飯店早上幾點供應早餐？', en: 'When does breakfast start?' },
    { cat: 'daily', text: 'Zehn Minuten täglich üben macht das Tippen viel schneller', zh: '每天練習十分鐘就能打得快很多。', en: '10 minutes daily practice builds real speed.' },
    { cat: 'daily', text: 'Vielen Dank für deine Hilfe bis morgen früh', zh: '非常謝謝你的幫忙，明早見！', en: 'Thanks for your help, see you tomorrow.' },
    { cat: 'daily', text: 'Wollen wir am Wochenende zusammen spazieren gehen', zh: '週末我們一起去散步好嗎？', en: 'Shall we take a walk this weekend?' }
  ],
  fr_azerty: [
    { cat: 'greet', text: 'Bonjour ravi de vous rencontrer comment allez vous', zh: '你好很高興認識你，今天好嗎？', en: 'Hello, pleased to meet you, how are you?' },
    { cat: 'greet', text: 'Bonjour tout le monde merci beaucoup de venir ici', zh: '大家早安，非常感謝各位前來。', en: 'Good morning everyone, thanks for coming.' },
    { cat: 'greet', text: 'Cela fait longtemps je suis content de te revoir', zh: '好久不見，真高興再見到你。', en: 'Long time no see, glad to see you again.' },
    { cat: 'cafe', text: 'Je voudrais un café crème et un croissant merci', zh: '請給我一杯拿鐵和一個可頌，謝謝。', en: 'A coffee and croissant please, thank you.' },
    { cat: 'cafe', text: 'Excusez moi pouvons nous voir le menu et de leau', zh: '不好意思，可以看菜單並給我們水嗎？', en: 'Could we see the menu and have water?' },
    { cat: 'cafe', text: 'Tout était délicieux laddition sil vous plaît', zh: '每道菜都很美味，麻煩結帳。', en: 'Everything was delicious, the bill please.' },
    { cat: 'trip', text: 'Excusez moi où est la gare la plus proche merci', zh: '不好意思，請問最近的火車站在哪裡？', en: 'Where is the nearest train station?' },
    { cat: 'trip', text: 'Est ce que ce train va directement à laéroport', zh: '請問這班火車直達機場嗎？', en: 'Does this train go direct to the airport?' },
    { cat: 'trip', text: 'Combien de temps faut il à pied pour le centre', zh: '走路到市中心需要多久時間？', en: 'How long to walk to downtown?' },
    { cat: 'shop', text: 'Combien coûte cette veste avez vous une taille moyenne', zh: '這件外套多少錢？有中號嗎？', en: 'How much is this jacket? Medium size?' },
    { cat: 'shop', text: 'Puis je payer par carte bancaire ici merci', zh: '請問這裡可以刷銀行卡嗎？謝謝。', en: 'Can I pay by card here? Thanks.' },
    { cat: 'shop', text: 'Je nai pas besoin de sac merci jai le mien', zh: '不用袋子謝謝，我有帶自己的。', en: 'No bag needed, I have my own.' },
    { cat: 'hotel', text: 'Bonjour jai une réservation pour cette nuit merci', zh: '你好，我今晚有預訂房間。', en: 'Hello, I have a reservation for tonight.' },
    { cat: 'hotel', text: 'Puis je laisser ma valise à la réception ce soir', zh: '可以把行李寄放在櫃檯到今晚嗎？', en: 'May I leave my bag at reception?' },
    { cat: 'hotel', text: 'À quelle heure est servi le petit déjeuner ici', zh: '請問這裡早餐幾點開始供應？', en: 'What time is breakfast served?' },
    { cat: 'daily', text: 'Pratiquez dix minutes chaque jour pour taper plus vite', zh: '每天練習十分鐘就能越打越快。', en: 'Practice 10 minutes daily to type faster.' },
    { cat: 'daily', text: 'Merci beaucoup pour votre aide à demain matin', zh: '非常謝謝你的幫忙，明天早上見！', en: 'Thanks for your help, see you tomorrow.' },
    { cat: 'daily', text: 'On va prendre un café ensemble ce week end', zh: '這個週末我們一起去喝咖啡吧！', en: 'Let us get coffee together this weekend.' }
  ],
  it_qwerty: [
    { cat: 'greet', text: 'Ciao piacere di conoscerti come stai oggi tutto bene', zh: '你好很高興認識你，今天好嗎？', en: 'Hi, nice to meet you, how are you?' },
    { cat: 'greet', text: 'Buongiorno a tutti grazie mille per essere qui', zh: '大家早安，非常感謝大家前來。', en: 'Good morning everyone, thanks for being here.' },
    { cat: 'greet', text: 'Quanto tempo che bello rivederti finalmente oggi', zh: '好久不見，真高興今天再見到你。', en: 'Long time no see, great to see you.' },
    { cat: 'cafe', text: 'Vorrei un cappuccino e un cornetto caldo per favore', zh: '請給我一杯卡布奇諾和一個熱可頌。', en: 'A cappuccino and warm croissant please.' },
    { cat: 'cafe', text: 'Scusi possiamo vedere il menu e avere acqua naturale', zh: '不好意思，可以看菜單並來杯礦泉水嗎？', en: 'May we see the menu and have still water?' },
    { cat: 'cafe', text: 'Era tutto buonissimo posso avere il conto grazie', zh: '每道菜都超好吃，可以結帳嗎謝謝？', en: 'Everything was great, check please.' },
    { cat: 'trip', text: 'Mi scusi dove si trova la stazione dei treni', zh: '不好意思，請問火車站在哪裡？', en: 'Excuse me, where is the train station?' },
    { cat: 'trip', text: 'Questo treno arriva diretto in aeroporto grazie', zh: '請問這班火車直達機場嗎？謝謝。', en: 'Does this train go direct to the airport?' },
    { cat: 'trip', text: 'Quanto tempo ci vuole a piedi fino al centro', zh: '走路到市中心需要多久？', en: 'How long is the walk to downtown?' },
    { cat: 'shop', text: 'Quanto costa questa giacca avete una taglia media', zh: '這件外套多少錢？有中號尺寸嗎？', en: 'How much is this jacket? Medium size?' },
    { cat: 'shop', text: 'Posso pagare con la carta di credito qui grazie', zh: '請問這裡可以刷信用卡嗎？謝謝。', en: 'Can I pay by credit card here?' },
    { cat: 'shop', text: 'Non mi serve la busta grazie ho la mia borsa', zh: '不用袋子謝謝，我有帶自己的包。', en: 'No bag needed, I have my own.' },
    { cat: 'hotel', text: 'Salve ho una prenotazione a mio nome per oggi', zh: '你好，我有預約今天的房間。', en: 'Hello, I have a booking under my name.' },
    { cat: 'hotel', text: 'Posso lasciare la valigia alla reception fino a sera', zh: '可以把行李寄放櫃檯到晚上嗎？', en: 'Can I leave my suitcase until evening?' },
    { cat: 'hotel', text: 'A che ora viene servita la colazione in albergo', zh: '請問飯店早餐幾點開始供應？', en: 'What time is breakfast served?' },
    { cat: 'daily', text: 'Allenati dieci minuti al giorno per scrivere veloce', zh: '每天練習十分鐘就能越打越快。', en: 'Practice 10 minutes daily to type faster.' },
    { cat: 'daily', text: 'Grazie mille per il tuo aiuto ci vediamo domani', zh: '非常謝謝你的幫忙，明天見！', en: 'Thanks for your help, see you tomorrow.' },
    { cat: 'daily', text: 'Prendiamo un gelato insieme questo fine settimana', zh: '這週末一起去吃義式冰淇淋吧！', en: 'Let us get gelato this weekend.' }
  ],
  tr_q: [
    { cat: 'greet', text: 'Merhaba tanıştığımıza memnun oldum bugün nasılsın', zh: '你好很高興認識你，今天好嗎？', en: 'Hello, nice to meet you, how are you?' },
    { cat: 'greet', text: 'Günaydın arkadaşlar bugün geldiğiniz için teşekkürler', zh: '大家早安，謝謝你們今天前來。', en: 'Good morning friends, thanks for coming.' },
    { cat: 'greet', text: 'Uzun zaman oldu seni tekrar görmek çok güzel', zh: '好久不見，再次見到你真好。', en: 'Long time no see, great to see you again.' },
    { cat: 'cafe', text: 'Bir Türk kahvesi ve su alabilir miyim teşekkürler', zh: '請問可以給我一杯土耳其咖啡和水嗎？謝謝。', en: 'One Turkish coffee and water please.' },
    { cat: 'cafe', text: 'Affedersiniz menüyü görebilir miyiz lütfen', zh: '不好意思，請問我們可以看菜單嗎？', en: 'Excuse me, could we see the menu?' },
    { cat: 'cafe', text: 'Yemekler harikaydı hesabı alabilir miyiz lütfen', zh: '餐點太棒了，麻煩幫我們結帳。', en: 'The food was great, check please.' },
    { cat: 'trip', text: 'Affedersiniz en yakın metro istasyonu nerede', zh: '不好意思，請問最近的地鐵站在哪裡？', en: 'Where is the nearest metro station?' },
    { cat: 'trip', text: 'Bu otobüs havalimanına direkt gidiyor mu', zh: '這班公車直達機場嗎？', en: 'Does this bus go straight to the airport?' },
    { cat: 'trip', text: 'Buradan şehir merkezine yürümek ne kadar sürer', zh: '從這裡走到市中心需要多久？', en: 'How long to walk to city center?' },
    { cat: 'shop', text: 'Bu ceket ne kadar daha büyük bedeni var mı', zh: '這件外套多少錢？有更大尺寸嗎？', en: 'How much is this jacket? Larger size?' },
    { cat: 'shop', text: 'Burada kredi kartı ile ödeme yapabilir miyim', zh: '請問這裡可以刷信用卡嗎？', en: 'Can I pay by credit card here?' },
    { cat: 'shop', text: 'Poşet istemiyorum teşekkürler kendi çantam var', zh: '不用袋子謝謝，我有自備包包。', en: 'No bag needed, I have my own.' },
    { cat: 'hotel', text: 'Merhaba rezervasyonum var giriş yapmak istiyorum', zh: '你好，我有訂房想辦理入住。', en: 'Hello, I have a booking to check in.' },
    { cat: 'hotel', text: 'Valizimi akşama kadar resepsiyona bırakabilir miyim', zh: '可以把行李寄放櫃檯到晚上嗎？', en: 'Can I leave my suitcase until evening?' },
    { cat: 'hotel', text: 'Otelde kahvaltı saat kaçta başlıyor', zh: '請問飯店早餐幾點開始？', en: 'What time does breakfast start?' },
    { cat: 'daily', text: 'Her gün on dakika pratik yaparak çok hızlanırsın', zh: '每天練習十分鐘就能進步神速。', en: 'Practice 10 minutes daily to get faster.' },
    { cat: 'daily', text: 'Yardımın için çok teşekkür ederim yarın görüşürüz', zh: '非常謝謝你的幫忙，明天見！', en: 'Thanks for your help, see you tomorrow.' },
    { cat: 'daily', text: 'Hafta sonu birlikte çay içmeye gidelim mi', zh: '週末一起去喝茶好嗎？', en: 'Shall we go for tea this weekend?' }
  ],
  ru_jcuken: [
    { cat: 'greet', text: 'Привет очень приятно познакомиться как твои дела', zh: '你好很高興認識你，今天好嗎？', en: 'Hi, nice to meet you, how are you?' },
    { cat: 'greet', text: 'Доброе утро всем большое спасибо что пришли сегодня', zh: '大家早安，非常感謝各位今天前來。', en: 'Good morning everyone, thanks for coming.' },
    { cat: 'greet', text: 'Давно не виделись очень рад снова встретиться', zh: '好久不見，真高興再次見面。', en: 'Long time no see, glad to meet again.' },
    { cat: 'cafe', text: 'Можно пожалуйста один кофе и чай большое спасибо', zh: '請問可以給我一杯咖啡和茶嗎？非常感謝。', en: 'One coffee and tea please, thank you.' },
    { cat: 'cafe', text: 'Извините можно посмотреть меню и стакан воды', zh: '不好意思，可以看菜單並來杯水嗎？', en: 'Menu and a glass of water please.' },
    { cat: 'cafe', text: 'Всё было очень вкусно принесите пожалуйста счёт', zh: '每道菜都很美味，麻煩幫我們結帳。', en: 'Everything was delicious, check please.' },
    { cat: 'trip', text: 'Извините где находится станция метро поблизости', zh: '不好意思，請問附近的地鐵站在哪裡？', en: 'Excuse me, where is the nearest metro?' },
    { cat: 'trip', text: 'Этот автобус идёт прямо до аэропорта', zh: '請問這班公車直達機場嗎？', en: 'Does this bus go direct to the airport?' },
    { cat: 'trip', text: 'Сколько времени идти пешком до центра города', zh: '走路到市中心需要多久時間？', en: 'How long is the walk to downtown?' },
    { cat: 'shop', text: 'Сколько стоит эта куртка есть размер побольше', zh: '這件外套多少錢？有大一點的尺寸嗎？', en: 'How much is this jacket? Larger size?' },
    { cat: 'shop', text: 'Можно оплатить банковской картой здесь спасибо', zh: '請問這裡可以刷卡嗎？謝謝。', en: 'Can I pay by card here? Thanks.' },
    { cat: 'shop', text: 'Пакет не нужен спасибо у меня есть сумка', zh: '不用袋子謝謝，我有自備包包。', en: 'No bag needed, I have my own bag.' },
    { cat: 'hotel', text: 'Здравствуйте у меня бронь я хочу заселиться', zh: '你好，我有訂房想辦理入住。', en: 'Hello, I have a booking to check in.' },
    { cat: 'hotel', text: 'Можно оставить чемодан на стойке до вечера', zh: '可以把行李寄放櫃檯到晚上嗎？', en: 'May I leave my bag until evening?' },
    { cat: 'hotel', text: 'Во сколько начинается завтрак в отеле', zh: '請問飯店早餐幾點開始？', en: 'What time does breakfast start?' },
    { cat: 'daily', text: 'Тренируйся десять минут каждый день и станешь быстрее', zh: '每天練習十分鐘就會越打越快。', en: 'Practice 10 minutes daily to get faster.' },
    { cat: 'daily', text: 'Большое спасибо за помощь увидимся завтра утром', zh: '非常謝謝你的幫忙，明早見！', en: 'Thanks for your help, see you tomorrow.' },
    { cat: 'daily', text: 'Давай сходим погулять в парк на выходных', zh: '週末我們一起去公園散步吧！', en: 'Let us walk in the park this weekend.' }
  ],
  ar_101: [
    { cat: 'greet', text: 'مرحبا تشرفت بمعرفتك كيف حالك اليوم', zh: '你好很高興認識你，今天好嗎？', en: 'Hello, nice to meet you, how are you?' },
    { cat: 'greet', text: 'صباح الخير للجميع شكرا لحضوركم اليوم', zh: '大家早安，謝謝各位今天前來。', en: 'Good morning everyone, thanks for coming.' },
    { cat: 'greet', text: 'لم نلتقي منذ وقت طويل سعيد برؤيتك', zh: '好久不見，真高興見到你。', en: 'Long time no see, glad to see you.' },
    { cat: 'cafe', text: 'من فضلك أريد كوب قهوة وماء شكرا جزيلا', zh: '請給我一杯咖啡和水，非常感謝。', en: 'Coffee and water please, thank you.' },
    { cat: 'cafe', text: 'لو سمحت هل يمكنني رؤية قائمة الطعام', zh: '不好意思，可以看菜單嗎？', en: 'Excuse me, may I see the menu?' },
    { cat: 'cafe', text: 'الطعام لذيذ جدا أريد الحساب من فضلك', zh: '食物非常美味，麻煩結帳。', en: 'Food is delicious, check please.' },
    { cat: 'trip', text: 'عفوا أين محطة القطار القريبة من هنا', zh: '不好意思，請問附近的火車站在哪裡？', en: 'Where is the nearest train station?' },
    { cat: 'trip', text: 'هل هذه الحافلة تذهب إلى المطار مباشرة', zh: '這班公車直達機場嗎？', en: 'Does this bus go straight to the airport?' },
    { cat: 'trip', text: 'كم من الوقت نحتاج للوصول إلى وسط المدينة', zh: '到市中心需要多久時間？', en: 'How long to reach downtown?' },
    { cat: 'shop', text: 'بكم هذا القميص هل يوجد مقاس أكبر', zh: '這件衣服多少錢？有更大尺寸嗎？', en: 'How much is this shirt? Larger size?' },
    { cat: 'shop', text: 'هل يمكن الدفع بالبطاقة هنا شكرا لك', zh: '請問這裡可以刷卡嗎？謝謝。', en: 'Can I pay by card here? Thanks.' },
    { cat: 'shop', text: 'لا أحتاج إلى كيس شكرا لدي حقيبتي', zh: '不用袋子謝謝，我有自己的包。', en: 'No bag needed, I have my own.' },
    { cat: 'hotel', text: 'مرحبا لدي حجز وأريد تسجيل الدخول اليوم', zh: '你好，我有訂房想辦理入住。', en: 'Hello, I have a booking to check in.' },
    { cat: 'hotel', text: 'هل يمكنني ترك حقيبتي في الاستقبال حتى المساء', zh: '可以把行李寄放櫃檯到晚上嗎？', en: 'Can I leave my bag until evening?' },
    { cat: 'hotel', text: 'في أي ساعة يبدأ الإفطار في الفندق', zh: '請問飯店早餐幾點開始？', en: 'What time does breakfast start?' },
    { cat: 'daily', text: 'تدرب عشر دقائق كل يوم لتصبح أسرع في الكتابة', zh: '每天練習十分鐘就能打得更快。', en: 'Practice 10 minutes daily to type faster.' },
    { cat: 'daily', text: 'شكرا جزيلا على مساعدتك أراك غدا صباحا', zh: '非常感謝幫忙，明早見！', en: 'Thank you for your help, see you tomorrow.' },
    { cat: 'daily', text: 'هل نذهب لشرب القهوة معا في نهاية الأسبوع', zh: '週末一起去喝咖啡好嗎？', en: 'Shall we get coffee this weekend?' }
  ],
  hi_inscript: [
    { cat: 'greet', text: 'नमस्ते आपसे मिलकर खुशी हुई आप कैसे हैं', zh: '你好很高興認識你，你好嗎？', en: 'Hello, nice to meet you, how are you?' },
    { cat: 'greet', text: 'सुप्रभात आज का मौसम बहुत अच्छा है', zh: '早安，今天的天氣非常好。', en: 'Good morning, the weather is lovely today.' },
    { cat: 'greet', text: 'बहुत दिनों बाद मिले आपको देखकर अच्छा लगा', zh: '好久不見，看到你真開心。', en: 'Long time no see, glad to see you.' },
    { cat: 'cafe', text: 'कृपया मुझे एक कप चाय और पानी दीजिए धन्यवाद', zh: '請給我一杯印度奶茶和水，謝謝。', en: 'One cup of chai and water please.' },
    { cat: 'cafe', text: 'क्या मैं मेन्यू देख सकता हूँ कृपया बताइए', zh: '請問我可以看一下菜單嗎？', en: 'May I see the menu please?' },
    { cat: 'cafe', text: 'खाना बहुत स्वादिष्ट था कृपया बिल दे दीजिए', zh: '餐點非常美味，請給我帳單。', en: 'The food was delicious, check please.' },
    { cat: 'trip', text: 'माफ कीजिए सबसे पास रेलवे स्टेशन कहाँ है', zh: '不好意思，最近的火車站在哪裡？', en: 'Excuse me, where is the nearest train station?' },
    { cat: 'trip', text: 'क्या यह बस हवाई अड्डे तक जाती है', zh: '請問這班公車有到機場嗎？', en: 'Does this bus go to the airport?' },
    { cat: 'trip', text: 'यहाँ से बाजार जाने में कितना समय लगेगा', zh: '從這裡到市場需要多久？', en: 'How long does it take to the market?' },
    { cat: 'shop', text: 'इस कपड़े की कीमत क्या है क्या बड़ा साइज है', zh: '這件衣服多少錢？有大一號嗎？', en: 'How much is this? Larger size?' },
    { cat: 'shop', text: 'क्या यहाँ कार्ड से भुगतान कर सकते हैं', zh: '請問這裡可以刷卡付款嗎？', en: 'Can I pay by card here?' },
    { cat: 'shop', text: 'मुझे थैला नहीं चाहिए मेरे पास अपना बैग है', zh: '不用袋子謝謝，我有自己的包。', en: 'No bag needed, I have my own.' },
    { cat: 'hotel', text: 'नमस्ते मैंने कमरा बुक किया है चेक इन करना है', zh: '你好，我有訂房要辦理入住。', en: 'Hello, I booked a room to check in.' },
    { cat: 'hotel', text: 'क्या मैं अपना सामान शाम तक यहाँ रख सकता हूँ', zh: '可以把行李寄放到晚上嗎？', en: 'Can I leave my luggage until evening?' },
    { cat: 'hotel', text: 'होटल में नाश्ता कितने बजे शुरू होता है', zh: '請問飯店早餐幾點開始？', en: 'What time does breakfast start?' },
    { cat: 'daily', text: 'रोज दस मिनट अभ्यास करने से गति बहुत बढ़ती है', zh: '每天練習十分鐘速度會進步很快。', en: 'Practicing 10 minutes daily builds speed.' },
    { cat: 'daily', text: 'आपकी मदद के लिए बहुत धन्यवाद कल मिलते हैं', zh: '非常感謝你的幫忙，明天見！', en: 'Thanks for your help, see you tomorrow.' },
    { cat: 'daily', text: 'चलो सप्ताहांत में साथ मिलकर कॉफी पीते हैं', zh: '週末一起去喝咖啡吧！', en: 'Let us have coffee together this weekend.' }
  ],
  th_kedmanee: [
    { cat: 'greet', text: 'สวัสดี ยินดีที่ได้รู้จัก วันนี้สบายดีไหมครับ', zh: '你好很高興認識你，今天好嗎？', en: 'Hello, nice to meet you, how are you?' },
    { cat: 'greet', text: 'อรุณสวัสดิ์ครับ วันนี้อากาศดีมากเลย', zh: '早安，今天天氣真的非常好。', en: 'Good morning, the weather is great today.' },
    { cat: 'greet', text: 'ไม่ได้เจอกันนานเลย ดีใจที่ได้เจออีกครับ', zh: '好久不見，真高興再見到你。', en: 'Long time no see, glad to meet again.' },
    { cat: 'cafe', text: 'ขอกาแฟเย็นหนึ่งแก้วและน้ำเปล่าครับ ขอบคุณ', zh: '請給我一杯冰咖啡和白開水，謝謝。', en: 'One iced coffee and water please.' },
    { cat: 'cafe', text: 'ขอโทษครับ ขอดูเมนูอาหารหน่อยได้ไหมครับ', zh: '不好意思，可以看一下菜單嗎？', en: 'Excuse me, may I see the menu?' },
    { cat: 'cafe', text: 'อาหารอร่อยมากครับ ขอเก็บเงินด้วยครับ', zh: '餐點非常好吃，麻煩結帳。', en: 'The food is delicious, check please.' },
    { cat: 'trip', text: 'ขอโทษครับ สถานีรถไฟฟ้าไปสนามบินอยู่ที่ไหนครับ', zh: '不好意思，請問去機場的捷運站在哪裡？', en: 'Where is the airport train station?' },
    { cat: 'trip', text: 'รถเมล์คันนี้ไปถึงตลาดกลางคืนไหมครับ', zh: '請問這班公車有到夜市嗎？', en: 'Does this bus go to the night market?' },
    { cat: 'trip', text: 'จากที่นี่ไปสนามบินใช้เวลานานไหมครับ', zh: '從這裡到機場需要多久時間？', en: 'How long from here to the airport?' },
    { cat: 'shop', text: 'เสื้อตัวนี้ราคาเท่าไรครับ มีไซส์ใหญ่กว่านี้ไหม', zh: '這件衣服多少錢？有更大的尺寸嗎？', en: 'How much is this shirt? Larger size?' },
    { cat: 'shop', text: 'ที่นี่จ่ายด้วยบัตรเครดิตได้ไหมครับ ขอบคุณ', zh: '請問這裡可以刷信用卡嗎？謝謝。', en: 'Can I pay by credit card here?' },
    { cat: 'shop', text: 'ไม่รับถุงพลาสติกครับ ผมมีถุงผ้ามาเอง', zh: '不用塑膠袋謝謝，我有自備環保袋。', en: 'No plastic bag, I brought my own.' },
    { cat: 'hotel', text: 'สวัสดีครับ ผมจองห้องพักไว้ ขอเช็คอินครับ', zh: '你好，我有訂房要辦理入住。', en: 'Hello, I booked a room to check in.' },
    { cat: 'hotel', text: 'ขอฝากกระเป๋าไว้ที่เคาน์เตอร์ถึงตอนเย็นได้ไหมครับ', zh: '可以把行李寄放櫃檯到傍晚嗎？', en: 'Can I leave my bag until evening?' },
    { cat: 'hotel', text: 'อาหารเช้าของโรงแรมเริ่มกี่โมงครับ', zh: '請問飯店早餐幾點開始？', en: 'What time does breakfast start?' },
    { cat: 'daily', text: 'ฝึกพิมพ์สัมผัสวันละสิบนาทีจะพิมพ์ได้เร็วขึ้นมาก', zh: '每天練習盲打十分鐘就會越打越快。', en: 'Practice 10 minutes daily to type faster.' },
    { cat: 'daily', text: 'ขอบคุณมากสำหรับความช่วยเหลือครับ แล้วเจอกันพรุ่งนี้', zh: '非常感謝你的幫忙，明天見！', en: 'Thanks for your help, see you tomorrow.' },
    { cat: 'daily', text: 'สุดสัปดาห์นี้ไปเดินเล่นและดื่มกาแฟกันไหมครับ', zh: '這個週末一起去散步喝咖啡好嗎？', en: 'Shall we walk and get coffee this weekend?' }
  ]
};


// =============================================================================
// 🌍 17 國 6 大情境 × 每項 100 句高自然度實戰對話展開引擎（共 10,200 句）
// =============================================================================
const PHRASE_MATRIX_BY_KB = {
  zhuyin: {
    greet: {
      tpl: [
        ['{A}好很高興在{B}見到你', '{A}好，很高興在{B}見到你', 'Hello {A}, nice to see you at {B}.'],
        ['請問你是來自{B}的朋友嗎{A}好', '請問你是來自{B}的朋友嗎？', 'Are you from {B}?'],
        ['{A}好今天的天氣真的很適合去{B}', '{A}好，今天天氣很適合去{B}', 'Great weather to visit {B} this {A}.'],
        ['好久不見我們上次見面是在{B}吧', '好久不見，我們上次是在{B}見面吧', 'Long time no see since {B}!'],
        ['你好我想跟你介紹一下我在{B}認識的朋友', '介紹我在{B}認識的朋友', 'Meet my friend from {B}.'],
        ['{A}好謝謝你今天特地來{B}找我', '謝謝你特地來{B}找我', 'Thanks for meeting me at {B}.'],
        ['請問你平常{A}都會來{B}嗎', '請問你平常都會來{B}嗎？', 'Do you often come to {B}?'],
        ['很高興認識你下次有空一起去{B}吧', '下次有空一起去{B}吧', 'Let us visit {B} together next time!'],
        ['不好意思打擾一下請問你也在等{B}的活動嗎', '請問你也在等{B}的活動嗎？', 'Are you also waiting for the event at {B}?'],
        ['{A}好祝你今天在{B}玩得非常開心', '祝你今天在{B}玩得開心', 'Have a wonderful time at {B}!']
      ],
      A: ['早安', '午安', '晚安', '今天', '週末', '最近', '平常', '假日', '下午', '晚上'],
      B: ['台北', '台中', '高雄', '台南', '公園', '咖啡廳', '圖書館', '學校', '書店', '車站']
    },
    cafe: {
      tpl: [
        ['請問可以給我一杯{A}嗎我要{B}謝謝', '點餐：{A}（{B}）', 'One {A} with {B}, please.'],
        ['老闆麻煩幫我外帶一份{A}和{B}謝謝', '外帶：{A}與{B}', 'Takeout {A} and {B}, please.'],
        ['請問店裡的{A}可以做成{B}的嗎', '詢問{A}能否調整為{B}', 'Can I get {A} made {B}?'],
        ['我們想點兩份{A}請問有推薦搭配{B}嗎', '點兩份{A}並詢問{B}', 'Two {A} please, does it pair with {B}?'],
        ['這杯{A}喝起來很順口而且{B}剛剛好', '稱讚{A}與{B}比例完美', 'This {A} is smooth and {B} is just right.'],
        ['不好意思請問我的{A}可以改成{B}嗎', '更改餐點：{A}改{B}', 'Could I change my {A} to {B}?'],
        ['請問今天的{A}還有嗎我想要{B}', '確認{A}是否還有供應', 'Do you still have {A} today? {B} please.'],
        ['謝謝你這份{A}真的很好吃我最喜歡{B}', '稱讚{A}非常好吃', 'This {A} is delicious, I love {B}.'],
        ['請問點{A}的話可以加購{B}嗎', '詢問加購{B}', 'Can I add {B} with my {A}?'],
        ['我們要內用一份{A}另外外帶一份{B}', '內用{A}加外帶{B}', 'Dine in {A} and takeout {B}, please.']
      ],
      A: ['珍珠奶茶', '烏龍拿鐵', '冰美式咖啡', '熱卡布奇諾', '牛肉麵', '滷肉飯', '鮮奶茶', '抹茶拿鐵', '水果茶', '可頌麵包'],
      B: ['半糖少冰', '無糖去冰', '微糖溫熱', '少糖正常冰', '熱的就好', '加一份起司', '不要香菜', '加珍珠', '大杯升級', '分開包裝']
    },
    trip: {
      tpl: [
        ['不好意思請問從這裡到{A}要怎麼{B}', '問路：到{A}怎麼{B}', 'How do I {B} to {A} from here?'],
        ['請問這班車有停{A}嗎我想要{B}', '確認班車是否停靠{A}', 'Does this stop at {A}? I want to {B}.'],
        ['從{A}出發的話大概要花多久才能{B}', '詢問從{A}出發的時間', 'How long from {A} to {B}?'],
        ['請問去{A}是在這個月台{B}嗎', '確認前往{A}的月台', 'Is this the platform for {A} to {B}?'],
        ['謝謝你的指引請問走到{A}還需要{B}嗎', '確認步行至{A}細節', 'Thanks, do I need to {B} to reach {A}?'],
        ['不好意思請問{A}的出口在哪裡我要{B}', '詢問{A}出口方向', 'Where is the exit for {A}? I need to {B}.'],
        ['請問去{A}的話建議搭捷運還是{B}', '詢問前往{A}的最佳交通', 'Metro or {B} to get to {A}?'],
        ['麻煩司機先生載我到{A}附近我要{B}', '搭計程車前往{A}', 'Please take me near {A} to {B}.'],
        ['請問往{A}的末班車是幾點我怕趕不上{B}', '詢問往{A}末班車時間', 'When is the last train to {A}?'],
        ['我們第一次來{A}旅遊請問哪裡適合{B}', '詢問{A}旅遊建議', 'First time in {A}, where to {B}?']
      ],
      A: ['台北車站', '捷運站', '桃園機場', '高鐵站', '夜市', '博物館', '百貨公司', '國家公園', '老街', '市中心'],
      B: ['轉車比較快', '走路過去', '搭公車過去', '買單程票', '搭計程車', '看地圖走', '寄放行李', '順路吃飯', '拍照打卡', '找售票口']
    },
    shop: {
      tpl: [
        ['請問這件{A}有{B}嗎我可以看看嗎', '詢問{A}是否有{B}', 'Do you have this {A} in {B}?'],
        ['不好意思我想找{B}款式的{A}', '尋找{B}的{A}', 'I am looking for a {B} {A}.'],
        ['請問買這組{A}現在有{B}優惠嗎', '詢問{A}的優惠活動', 'Is there any {B} deal on this {A}?'],
        ['這個{A}質感很好請問可以幫我找{B}嗎', '詢問{A}的其他規格', 'Nice {A}, could you find {B}?'],
        ['請問這裡結帳買{A}可以{B}嗎', '詢問結帳與付款方式', 'Can I {B} when buying this {A}?'],
        ['謝謝你我決定買這個{A}麻煩幫我{B}', '決定購買{A}', 'I will take this {A}, please {B}.'],
        ['請問這個{A}如果尺寸不合可以{B}嗎', '詢問退換貨規定', 'If this {A} does not fit, can I {B}?'],
        ['不好意思請問{A}區是在這層樓的{B}嗎', '詢問商品陳列位置', 'Is the {A} section at {B}?'],
        ['我只需要一個{A}就好不用加購{B}謝謝', '確認購買數量', 'Just one {A}, no need for {B}, thanks.'],
        ['請問這款{A}有附保證書跟{B}嗎', '確認保固與配件', 'Does this {A} include warranty and {B}?']
      ],
      A: ['外套', '運動鞋', '後背包', '機械鍵盤', '保溫杯', '圍巾', '太陽眼鏡', '筆記本', '耳機', '伴手禮'],
      B: ['大一號尺寸', '深藍色的', '刷信用卡', '行動支付', '開立發票', '包裝成禮物', '試穿看看', '免稅退稅', '七天換貨', '特價折扣']
    },
    hotel: {
      tpl: [
        ['你好我想要辦理{A}請問需要{B}嗎', '櫃檯辦理{A}', 'Hello, I want to do {A}, do I need {B}?'],
        ['不好意思我房間的{A}好像有點問題可以請人{B}嗎', '反應房間{A}問題', 'Issue with room {A}, could someone {B}?'],
        ['請問飯店的{A}服務是幾點開始可以{B}嗎', '詢問飯店{A}服務時間', 'When does hotel {A} start? Can I {B}?'],
        ['謝謝你請問退房後可以把{A}寄放並{B}嗎', '退房寄放與詢問', 'After checkout can I leave {A} and {B}?'],
        ['請問櫃檯可以多借我一組{A}和{B}嗎', '向櫃檯借用備品', 'Could I borrow an extra {A} and {B}?'],
        ['不好意思請問附近哪裡有{A}可以{B}', '詢問飯店周邊設施', 'Where nearby is a {A} to {B}?'],
        ['我們明天一早要搭飛機請問可以預約{A}並{B}嗎', '預約早班接送服務', 'Early flight tomorrow, can we book {A} and {B}?'],
        ['請問房間裡有提供{A}嗎我的需要{B}', '詢問房內設施', 'Does the room provide {A}? I need to {B}.'],
        ['你好我想確認一下{A}的密碼順便問{B}', '確認無線網路與設施', 'Checking the {A} info and asking about {B}.'],
        ['非常感謝你們的照顧這趟住宿的{A}和{B}都很棒', '感謝飯店服務', 'Thank you, both {A} and {B} were wonderful!']
      ],
      A: ['入住手續', '退房手續', '寄放行李', '早餐', '無線網路', '冷氣', '吹風機', '轉接頭', '機場接駁', '牙刷毛巾'],
      B: ['出示護照', '幫忙檢查', '延遲退房', '開收據', '充電一下', '預約時間', '叫計程車', '多拿一條', '再刷房卡', '幫忙指路']
    },
    daily: {
      tpl: [
        ['今天上午我們完成了{A}下午要準備{B}', '工作進度：{A}與{B}', 'Finished {A} this morning, preparing {B} next.'],
        ['每天花十分鐘練習{A}很快就能提升{B}', '每日練習{A}提升{B}', '10 minutes of {A} daily boosts {B}.'],
        ['謝謝你幫我整理{A}這樣大家更容易理解{B}', '感謝整理{A}', 'Thanks for organizing {A} to clarify {B}.'],
        ['週末有空的話要不要一起去{A}順便聊{B}', '週末邀約{A}', 'Free this weekend for {A} and chatting about {B}?'],
        ['我已經把{A}的資料寄給你了請再確認{B}', '寄出資料確認{B}', 'Sent you {A}, please double-check {B}.'],
        ['這個月我的目標是把{A}練熟並突破{B}', '設定學習目標', 'My goal this month: master {A} and beat {B}.'],
        ['開會前我們先簡單核對一下{A}和{B}吧', '會前核對事項', 'Let us quickly check {A} and {B} before the meeting.'],
        ['剛才在圖書館讀完了{A}收穫很多關於{B}', '讀書心得分享', 'Finished reading {A} at the library about {B}.'],
        ['記得多喝水休息一下再繼續處理{A}跟{B}', '關心提醒休息', 'Take a water break before continuing {A} and {B}.'],
        ['大家今天都辛苦了明天我們一起加油完成{A}與{B}', '團隊打氣鼓勵', 'Great work today, let us finish {A} and {B} tomorrow!']
      ],
      A: ['盲打練習', '英文單字', '簡報大綱', '期末報告', '程式碼測試', '專案進度', '讀書筆記', '日文會話', '會議紀錄', '設計草圖'],
      B: ['打字速度', '正確率', '時間管理', '重點整理', '新功能', '下次旅行', '學習計畫', '明天的簡報', '團隊合作', '每日目標']
    }
  },
  en_qwerty: {
    greet: {
      tpl: [
        ['Good {A} everyone it is wonderful to see you at {B}', '{A}好各位，真高興在{B}見到大家', 'Greeting at {B}'],
        ['Hello nice to meet you did you just arrive in {B} this {A}', '你好很高興認識你，你是這{A}剛到{B}嗎？', 'Welcoming someone in {B}'],
        ['Long time no see how have you been enjoying {B} lately', '好久不見，最近在{B}過得如何？', 'Catching up'],
        ['Excuse me is this your first time visiting {B} this {A}', '請問這是你這{A}第一次來{B}嗎？', 'Starting a chat'],
        ['Thank you so much for inviting me to {B} this {A}', '非常謝謝你這{A}邀請我來{B}', 'Thanking for invite'],
        ['Have a fantastic {A} and enjoy your time around {B}', '祝你今天在{B}過得非常愉快', 'Warm wishes'],
        ['It was really great talking with you at {B} today', '今天在{B}跟你聊天真的很開心', 'Friendly farewell'],
        ['Hello my name is Alex and I work near {B}', '你好我叫 Alex，我在{B}附近工作', 'Self-introduction'],
        ['Do you come to {B} often during the {A}', '你平常{A}常來{B}嗎？', 'Small talk'],
        ['I hope we can meet again at {B} next {A}', '希望下個{A}我們能再在{B}見面', 'Looking forward']
      ],
      A: ['morning', 'afternoon', 'evening', 'weekend', 'week', 'summer', 'spring', 'Monday', 'Friday', 'holiday'],
      B: ['the cafe', 'the park', 'downtown', 'the library', 'the conference', 'the campus', 'the museum', 'the office', 'the station', 'the bookstore']
    },
    cafe: {
      tpl: [
        ['Could I please have a {A} with {B} to go', '請問可以外帶一份{A}搭配{B}嗎？', 'Takeout order'],
        ['I would like to order one {A} and {B} for here please', '我要內用一份{A}和{B}，謝謝', 'Dine-in order'],
        ['Excuse me does the {A} come with {B} today', '請問今天的{A}有附{B}嗎？', 'Menu question'],
        ['This {A} tastes amazing could we also add {B}', '這份{A}超好吃，可以再加點{B}嗎？', 'Adding an item'],
        ['Could you make my {A} with {B} instead please', '請問可以把我的{A}換成{B}嗎？', 'Customizing order'],
        ['We would love two {A} and a side of {B} thank you', '我們要兩份{A}配一份{B}，謝謝', 'Group order'],
        ['Is the {A} fresh today I would love it with {B}', '今天的{A}新鮮嗎？我想配{B}', 'Asking freshness'],
        ['Everything was delicious especially the {A} and {B}', '每道都超美味，特別是{A}和{B}', 'Complimenting meal'],
        ['Could I get a refill on {A} and check on {B}', '可以續杯{A}並確認一下{B}嗎？', 'Polite follow-up'],
        ['Thank you so much for the {A} and quick {B}', '非常謝謝這份{A}和貼心服務', 'Thanking server']
      ],
      A: ['hot latte', 'iced americano', 'matcha tea', 'cappuccino', 'fresh croissant', 'club sandwich', 'tomato pasta', 'berry smoothie', 'lemon tart', 'green tea'],
      B: ['oat milk', 'less ice', 'no sugar', 'extra shot', 'warm milk', 'sparkling water', 'fresh salad', 'toasted bread', 'honey drizzle', 'almond milk']
    },
    trip: {
      tpl: [
        ['Excuse me how do I get to {A} by {B} from here', '不好意思，從這裡怎麼{B}去{A}？', 'Asking route'],
        ['Does this route go directly to {A} or should I {B}', '這路線直達{A}還是我應該{B}？', 'Checking transfer'],
        ['How long does it usually take to reach {A} by {B}', '搭{B}去{A}通常要多久？', 'Asking duration'],
        ['Could you show me on the map where {A} is to {B}', '可以在地圖上指給我看{A}在哪嗎？', 'Map help'],
        ['Is {A} within walking distance or better to {B}', '{A}走得到還是{B}比較好？', 'Walking vs transit'],
        ['Which exit should I take for {A} when I {B}', '要去{A}該走哪個出口？', 'Exit directions'],
        ['What time does the last service leave {A} to {B}', '從{A}發出的末班車是幾點？', 'Last train time'],
        ['Thank you for helping me find {A} so I can {B}', '謝謝你幫我找到{A}', 'Thanking local'],
        ['Where can I buy a ticket to {A} before I {B}', '去{A}的票要在哪裡買？', 'Buying tickets'],
        ['Is there a scenic spot near {A} where we can {B}', '{A}附近有推薦去處嗎？', 'Sightseeing tip']
      ],
      A: ['the central station', 'the airport', 'the subway', 'the art museum', 'the city hall', 'the night market', 'the harbor', 'the old town', 'the park', 'the bus terminal'],
      B: ['train', 'express bus', 'walking', 'taxi', 'transfer', 'metro line two', 'bicycle', 'shuttle bus', 'ferry', 'streetcar']
    },
    shop: {
      tpl: [
        ['Excuse me do you have this {A} available in {B}', '不好意思，這個{A}有{B}嗎？', 'Checking stock'],
        ['How much is this {A} and does it include {B}', '這個{A}多少錢？有含{B}嗎？', 'Asking price'],
        ['I would like to buy this {A} can I pay with {B}', '我要買這個{A}，可以用{B}付款嗎？', 'Checkout'],
        ['Could I try on this {A} in {B} please', '請問可以試穿{B}的{A}嗎？', 'Trying on'],
        ['Is this {A} on sale today or eligible for {B}', '這個{A}今天有特價或{B}嗎？', 'Discount check'],
        ['Thank you I will take the {A} with {B}', '謝謝，我買這個{A}並搭配{B}', 'Confirming purchase'],
        ['Where can I find {A} with {B} in this store', '請問店裡哪裡有賣{A}？', 'Locating aisle'],
        ['Can I exchange this {A} later if I keep {B}', '保留{B}的話這個{A}可以換貨嗎？', 'Return policy'],
        ['Do you recommend this {A} for someone needing {B}', '推薦這個{A}嗎？', 'Asking advice'],
        ['No bag needed for my {A} I already have {B}', '這個{A}不用袋子，我有帶{B}', 'Eco-friendly']
      ],
      A: ['jacket', 'backpack', 'running shoes', 'keyboard', 'sweater', 'umbrella', 'notebook', 'headphones', 'water bottle', 'gift box'],
      B: ['medium size', 'navy blue', 'credit card', 'mobile pay', 'tax refund', 'gift wrap', 'the receipt', 'a warranty', 'discount code', 'my tote bag']
    },
    hotel: {
      tpl: [
        ['Hello I would like to arrange {A} and ask about {B}', '你好，我想辦理{A}並詢問{B}', 'Front desk request'],
        ['Could you help us with {A} before we use {B}', '使用{B}前可以幫我們處理{A}嗎？', 'Polite assistance'],
        ['What time is {A} available and where is {B}', '請問{A}是幾點，{B}在哪裡？', 'Hotel hours'],
        ['Excuse me could we request extra {A} and check {B}', '不好意思，可以多要{A}並確認{B}嗎？', 'Room service'],
        ['Is it possible to keep our {A} here while we {B}', '可以先寄放{A}嗎？', 'Luggage storage'],
        ['Thank you for setting up {A} and explaining {B}', '謝謝幫忙安排{A}與說明{B}', 'Appreciation'],
        ['Could you call a taxi after {A} so we reach {B}', '{A}後可以幫我們叫計程車嗎？', 'Taxi booking'],
        ['Our room needs quick help with {A} near {B}', '房間的{A}需要協助檢查', 'Maintenance'],
        ['Do you offer {A} for guests staying near {B}', '請問有提供房客{A}嗎？', 'Amenity inquiry'],
        ['We really enjoyed the {A} and friendly {B} here', '我們很喜歡這裡的{A}與服務', 'Positive feedback']
      ],
      A: ['early check in', 'late check out', 'luggage storage', 'breakfast', 'wireless internet', 'room cleaning', 'fresh towels', 'airport shuttle', 'extra pillows', 'a quiet room'],
      B: ['the front desk', 'the lobby', 'our reservation', 'the elevator', 'the morning flight', 'the key card', 'local maps', 'the fitness room', 'power adapters', 'the receipt']
    },
    daily: {
      tpl: [
        ['Today I finished {A} and now I am working on {B}', '今天完成了{A}，現在正進行{B}', 'Daily update'],
        ['Spending ten minutes on {A} every day improves {B}', '每天花十分鐘練{A}能提升{B}', 'Habit building'],
        ['Thank you for sending {A} I will review {B} soon', '謝謝寄來{A}，我很快會看{B}', 'Email reply'],
        ['Let us meet after class to practice {A} and {B}', '下課後一起練習{A}和{B}吧', 'Study group'],
        ['Before the meeting please double check {A} and {B}', '開會前請再確認一下{A}和{B}', 'Meeting prep'],
        ['My goal this week is to master {A} and boost {B}', '本週目標是練熟{A}並提升{B}', 'Weekly goal'],
        ['Could you share your notes about {A} and {B}', '可以分享你關於{A}和{B}的筆記嗎？', 'Sharing notes'],
        ['Remember to take a short break between {A} and {B}', '記得在{A}和{B}之間休息一下', 'Healthy reminder'],
        ['I learned something really useful about {A} during {B}', '在{B}時學到了關於{A}的實用技巧', 'Learning reflection'],
        ['Great job today everyone see you tomorrow for {A} and {B}', '大家今天辛苦了，明天見！', 'Team wrap-up']
      ],
      A: ['touch typing', 'new vocabulary', 'the project report', 'the presentation', 'code review', 'reading notes', 'daily practice', 'the weekly plan', 'design feedback', 'listening drills'],
      B: ['typing speed', 'accuracy', 'the next milestone', 'team discussion', 'the final draft', 'grammar skills', 'time management', 'clean code', 'tomorrow goals', 'real fluency']
    }
  }
};

// 為其餘 15 國提供結構化 6 大情境 × 10 句型 × 10 詞槽 = 100 句/類（600 句/語）
const GLOBAL_PHRASE_SEEDS = {
  ja_romaji: {
    greet: {
      t: ['{A} {B} で あえて うれしい です', '{A} きょう は {B} に いきますか', 'はじめまして {B} から きました {A}', '{A} また {B} で あいましょう', 'おげんき です か {B} は たのしい です か', '{A} {B} の てんき は いい です ね', 'よろしく おねがいします {B} が すき です', 'おひさしぶり {B} に よく きますか', '{A} {B} へ ようこそ いらっしゃいました', 'きょう は {B} に きて ありがとう {A}'],
      A: ['おはようございます', 'こんにちは', 'こんばんは', 'きょうは', 'しゅうまつは', 'らいしゅうも', 'いつも', 'まいにち', 'これから', 'きょうも'],
      B: ['とうきょう', 'おおさか', 'きょうと', 'こうえん', 'かふぇ', 'えき', 'がっこう', 'としょかん', 'ほんや', 'うみ']
    },
    cafe: {
      t: ['すみません {A} を {B} ください', '{A} と {B} を おねがいします', 'おすすめ の {A} は {B} です か', 'この {A} は とても おいしい です {B}', '{A} を もちかえり で {B} おねがいします', 'てんない で {A} と {B} を たべます', 'もう いちど {A} を {B} ください', '{A} は {B} に できますか', 'ごちそうさま {A} も {B} も さいこう', 'おかいけい おねがいします {A} と {B}'],
      A: ['こーひー', 'らて', 'まっちゃ', 'こうちゃ', 'らーめん', 'すし', 'かれー', 'ぱん', 'けーき', 'じゅーす'],
      B: ['ひとつ', 'ふたつ', 'つめたくて', 'あたたかく', 'おおもりで', 'すくなめで', 'おみずも', 'さとうなし', 'みるくいり', 'ありがとう']
    },
    trip: {
      t: ['すみません {A} は どこ ですか {B}', 'この でんしゃ は {A} に とまりますか {B}', '{A} まで {B} で どのくらい ですか', '{A} へ いく {B} を おしえて ください', '{A} の ちかく で {B} を さがしています', '{A} から {B} まで あるいて いけますか', 'つぎ の {A} は なんじ ですか {B}', 'ちず で {A} と {B} を みせて ください', '{A} の でぐち は {B} です か', 'ありがとう {A} へ {B} で いきます'],
      A: ['えき', 'くうこう', 'しんかんせん', 'ちかてつ', 'ばすてい', 'びじゅつかん', 'こうえん', 'ほてる', 'いちば', 'みなと'],
      B: ['あるいて', 'でんしゃ', 'ばす', 'たくしー', 'ちず', 'きっぷ', 'のりかえ', 'まっすぐ', 'みぎがわ', 'ひだりがわ']
    },
    shop: {
      t: ['これ は いくら ですか {A} の {B}', '{A} の {B} は あります か', '{A} を かいます {B} で はらえますか', 'すみません {A} を みても いいですか {B}', 'この {A} は {B} で とても すてき', '{A} の べつ の {B} を ください', 'ふくろ は いりません {A} と {B}', '{A} を ぷれぜんと よう に {B}', 'ありがとう {A} は {B} が ぴったり', '{A} は めんぜい に なりますか {B}'],
      A: ['しゃつ', 'かばん', 'くつ', 'ぼうし', 'おみやげ', 'ほん', 'とけい', 'かさ', 'まふらー', 'きーぼーど'],
      B: ['おおきめ', 'ちいさめ', 'かーど', 'げんきん', 'あおい', 'しろい', 'くろい', 'しんさく', 'れしーと', 'ありがとう']
    },
    hotel: {
      t: ['ちぇっくいん を おねがいします {A} と {B}', '{A} は なんじ から ですか {B}', 'にもつ を あずけたい です {A} まで {B}', 'へや の {A} を みて ください {B}', '{A} を もう ひとつ ください {B}', 'ちぇっくあうと の あと {A} を {B}', 'ちかく に {A} は あります か {B}', 'あした の {A} に {B} を よやく したい', '{A} の ぱすわーど は どれ ですか {B}', 'ありがとう とても かいてき な {A} と {B}'],
      A: ['あさごはん', 'へやのかぎ', 'たおる', 'わいふぁい', 'にもつ', 'たくしー', 'えあこん', 'どらいやー', 'しずかなへや', 'よやく'],
      B: ['おねがいします', 'ありがとう', 'ゆうがた', 'あさはやく', 'ふろんと', 'ろびー', 'りょうしゅうしょ', 'ぱすぽーと', 'ちず', 'たすかります']
    },
    daily: {
      t: ['まいにち {A} を れんしゅう して {B}', 'きょう は {A} を おわらせて {B}', 'いっしょ に {A} と {B} を べんきょう しよう', '{A} の じゅんび が できたら {B}', 'しゅうまつ は {A} で {B} を たのしむ', 'ありがとう {A} の おかげ で {B}', 'あした の {A} は {B} に しましょう', 'すこし やすんで から {A} と {B}', 'もくひょう は {A} を つづけて {B}', 'おつかれさま また あした {A} と {B}'],
      A: ['たいぴんぐ', 'にほんご', 'えいご', 'しごと', 'べんきょう', 'どくしょ', 'さんぽ', 'りょうり', 'ぷろじぇくと', 'のーと'],
      B: ['はやくなる', 'たのしい', 'がんばろう', 'すすめる', 'かくにん', 'れんしゅう', 'せいちょう', 'きゅうけい', 'たっせい', 'よろしく']
    }
  },
  ko_2set: {
    greet: {
      t: ['{A} 만나서 반갑습니다 {B}에서 왔어요', '{A} 오늘 {B} 날씨가 정말 좋네요', '오랜만이에요 요즘 {B}에서 잘 지내요', '{A} {B}에 처음 오셨나요 반가워요', '{B}에 초대해 주셔서 정말 감사해요 {A}', '오늘 {B}에서 즐거운 시간 보내세요 {A}', '안녕하세요 저는 {B} 근처에 살아요', '{A} 다음에 {B}에서 또 만나요', '{B}에서 이야기해서 정말 즐거웠어요', '{A} 오늘도 {B}에서 파이팅하세요'],
      A: ['안녕하세요', '좋은 아침이에요', '반가워요', '오늘', '주말에', '요즘', '항상', '매일', '이번 주', '내일'],
      B: ['서울', '부산', '제주', '카페', '공원', '학교', '도서관', '회사', '서점', '지하철역']
    },
    cafe: {
      t: ['{A} 한 잔 {B} 주세요 감사합니다', '여기 {A}하고 {B} 주문할게요', '추천하는 {A} 메뉴가 {B} 맞나요', '이 {A} 정말 맛있어요 {B} 최고예요', '{A} 포장해 주세요 {B} 부탁해요', '매장에서 {A}랑 {B} 먹고 갈게요', '혹시 {A}에 {B} 추가할 수 있나요', '오늘 {A} 나오나요 {B}로 주세요', '잘 먹었습니다 {A}랑 {B} 계산할게요', '죄송하지만 {A}에 {B} 좀 더 주세요'],
      A: ['아메리카노', '카페라떼', '녹차라떼', '밀크티', '비빔밥', '김치찌개', '불고기', '크루아상', '케이크', '주스'],
      B: ['아이스로', '따뜻하게', '덜 달게', '포장으로', '물 한 잔', '영수증', '시럽 빼고', '큰 사이즈', '두 개', '감사합니다']
    },
    trip: {
      t: ['실례지만 {A}에 가려면 {B} 타야 하나요', '{A}까지 {B}로 얼마나 걸리나요', '이 길로 가면 {A} 나오나요 {B}', '{A} 가는 {B} 어디서 타나요', '{A} 출구가 {B} 쪽에 있나요', '지도에서 {A}하고 {B} 위치 알려 주세요', '{A}에서 {B}까지 걸어갈 수 있어요', '막차가 {A}에서 몇 시에 있나요 {B}', '도움 주셔서 감사해요 {A}로 {B}', '처음 왔는데 {A} 근처 {B} 추천해 주세요'],
      A: ['지하철역', '공항', '서울역', '버스정류장', '박물관', '시장', '공원', '호텔', '시내', '바다'],
      B: ['지하철', '버스', '택시', '도보', '환승', '직진', '오른쪽', '왼쪽', '지도', '표']
    },
    shop: {
      t: ['이 {A} 얼마인가요 {B} 있나요', '{A} 찾고 있어요 {B} 보여 주세요', '이 {A} 살게요 {B} 결제되나요', '혹시 {A} 다른 {B}도 있나요', '이 {A} 정말 예쁘네요 {B} 입어 볼게요', '봉투는 괜찮아요 {A}만 {B} 주세요', '이 {A} 선물용으로 {B} 가능한가요', '{A} 코너가 {B} 층에 있나요', '할인되는 {A}랑 {B} 추천해 주세요', '감사합니다 이 {A} {B} 마음에 들어요'],
      A: ['자켓', '가방', '운동화', '모자', '선물', '책', '시계', '우산', '키보드', '티셔츠'],
      B: ['큰 사이즈', '중간 사이즈', '카드로', '현금으로', '파란색', '검은색', '영수증', '포장', '교환', '할인']
    },
    hotel: {
      t: ['체크인하고 싶어요 {A} 확인해 주세요 {B}', '{A} 몇 시부터 시작하나요 {B}', '짐을 잠깐 맡길 수 있나요 {A} {B}', '방에 {A} 확인 좀 부탁드려요 {B}', '{A} 하나 더 주실 수 있나요 {B}', '체크아웃 후에 {A} 이용 가능한가요 {B}', '근처에 {A} 어디에 있나요 {B}', '내일 아침 {A} 예약하고 싶어요 {B}', '{A} 비밀번호가 어떻게 되나요 {B}', '덕분에 {A}하고 {B} 편하게 쉬었어요'],
      A: ['예약', '조식', '수건', '와이파이', '짐 보관', '택시', '에어컨', '드라이기', '방 열쇠', '영수증'],
      B: ['감사합니다', '부탁해요', '오후까지', '아침 일찍', '프런트', '로비', '여권', '지도', '조용한 방', '체크아웃']
    },
    daily: {
      t: ['매일 십 분씩 {A} 연습하면 {B}', '오늘 {A} 끝내고 {B} 준비할게요', '주말에 같이 {A}하면서 {B} 이야기해요', '{A} 자료 보냈어요 {B} 확인해 주세요', '이번 주 목표는 {A}하고 {B} 완성하기', '도서관에서 {A} 공부하고 {B} 정리했어요', '잠깐 쉬고 다시 {A}랑 {B} 시작해요', '도와줘서 정말 고마워요 {A} {B}', '내일 회의 전에 {A}하고 {B} 맞춰 봐요', '오늘도 수고 많으셨어요 {A} {B}'],
      A: ['타자 연습', '영어 단어', '발표 자료', '보고서', '코딩', '독서', '산책', '한국어', '프로젝트', '노트 정리'],
      B: ['빨라져요', '정확도', '화이팅', '내일 봐요', '목표 달성', '시간 관리', '복습', '팀 회의', '새로운 시작', '감사합니다']
    }
  }
};

// 通用 13 語系母版生成器（確保西/葡/簡中/印尼/越/德/法/義/土/俄/阿/印地/泰全數各達 600 句自然實用短句）
const EXTRA_KB_SLOTS = {
  es_qwerty: {
    greet: [['Hola {A} mucho gusto verte en {B}', 'Buenos dias {A} que tal todo por {B}', 'Cuanto tiempo {A} nos vemos en {B}', 'Bienvenido a {B} que tengas buen {A}', 'Gracias por venir a {B} este {A}', 'Me alegra saludarte en {B} hoy {A}', 'Es tu primera vez en {B} este {A}', 'Que bonito dia en {B} verdad {A}', 'Hablamos pronto en {B} buen {A}', 'Un placer conocerte aqui en {B} {A}'], ['amigo', 'familia', 'equipo', 'lunes', 'viernes', 'verano', 'viaje', 'dia', 'tarde', 'semana'], ['Madrid', 'Barcelona', 'el parque', 'la oficina', 'el cafe', 'la escuela', 'la plaza', 'el museo', 'la libreria', 'la estacion']],
    cafe: [['Por favor quiero {A} con {B} gracias', 'Nos puedes traer {A} y {B} por favor', 'Esta delicioso este {A} con {B}', 'Para llevar quiero {A} y {B} gracias', 'Tienen {A} fresco con {B} hoy', 'Quisiera pedir dos {A} con {B}', 'Me encanta tomar {A} con {B}', 'Podemos agregar {A} y {B} a la mesa', 'La cuenta por favor del {A} y {B}', 'Muchas gracias por el {A} y {B}'], ['un cafe', 'un te', 'un jugo', 'un bocadillo', 'una tostada', 'una sopa', 'una ensalada', 'un pastel', 'un batido', 'agua fria'], ['leche', 'poco hielo', 'sin azucar', 'pan fresco', 'queso', 'miel', 'limon', 'canela', 'hielo', 'servilleta']],
    trip: [['Disculpa donde esta {A} para ir en {B}', 'Cuanto se tarda hasta {A} en {B}', 'Este camino lleva directo a {A} en {B}', 'Donde compro el boleto para {A} en {B}', 'Puedo llegar a {A} usando {B} hoy', 'A que hora sale el ultimo {B} a {A}', 'Me muestras {A} en el mapa para {B}', 'Cual salida tomo para {A} desde {B}', 'Gracias por guiarme hacia {A} en {B}', 'Hay un buen lugar cerca de {A} en {B}'], ['la estacion', 'el aeropuerto', 'el metro', 'el centro', 'el museo', 'la playa', 'el hotel', 'el mercado', 'el parque', 'el puerto'], ['tren', 'autobus', 'taxi', 'pie', 'metro', 'bicicleta', 'mapa', 'boleto', 'ruta', 'puerta']],
    shop: [['Cuanto cuesta este {A} en {B} gracias', 'Tienes este {A} disponible en {B}', 'Quiero llevar este {A} pagando con {B}', 'Puedo probarme este {A} de {B}', 'Este {A} tiene descuento con {B}', 'Busco un {A} bonito en {B}', 'No necesito bolsa para el {A} {B}', 'Puedo cambiar este {A} con {B}', 'Me recomiendas este {A} en {B}', 'Gracias me encanta este {A} de {B}'], ['abrigo', 'zapato', 'bolso', 'libro', 'reloj', 'regalo', 'teclado', 'camisa', 'sombrero', 'termo'], ['talla media', 'azul', 'tarjeta', 'efectivo', 'recibo', 'oferta', 'regalo', 'garantia', 'negro', 'blanco']],
    hotel: [['Hola tengo reserva para {A} con {B}', 'A que hora empieza {A} en {B}', 'Puedo dejar mi {A} en {B} hoy', 'Necesito ayuda con {A} en {B}', 'Me das extra {A} para {B} por favor', 'Cual es la clave de {A} en {B}', 'Hay algun {A} cerca de {B}', 'Quiero reservar {A} para {B} manana', 'Muchas gracias por {A} y {B}', 'Todo perfecto con {A} y {B} aqui'], ['el registro', 'el desayuno', 'la maleta', 'la toalla', 'el wifi', 'la llave', 'el taxi', 'el aire', 'la salida', 'la habitacion'], ['recepcion', 'el lobby', 'pasaporte', 'la tarde', 'la manana', 'el recibo', 'el mapa', 'el vuelo', 'silencio', 'gracias']],
    daily: [['Practico diez minutos de {A} para {B}', 'Hoy termine {A} y sigo con {B}', 'Gracias por ayudar con {A} y {B}', 'Estudiamos juntos {A} y {B} hoy', 'Antes de salir revisa {A} y {B}', 'Mi meta semanal es mejorar {A} y {B}', 'Te envio mis notas de {A} y {B}', 'Descansa un poco entre {A} y {B}', 'Aprendi mucho sobre {A} en {B}', 'Buen trabajo hoy con {A} y {B}'], ['mecanografia', 'vocabulario', 'el informe', 'la clase', 'el codigo', 'la lectura', 'el proyecto', 'el resumen', 'el idioma', 'la practica'], ['velocidad', 'precision', 'manana', 'el equipo', 'la meta', 'el examen', 'la reunion', 'fluidez', 'enfoque', 'exito']]
  },
  pt_qwerty: {
    greet: [['Ola {A} que prazer encontrar voce em {B}', 'Bom dia {A} tudo bem por {B}', 'Quanto tempo {A} nos vemos em {B}', 'Bem vindo a {B} tenha otimo {A}', 'Obrigado por vir a {B} neste {A}', 'Que alegria ver voce em {B} {A}', 'Primeira vez em {B} neste {A}', 'Dia lindo em {B} nao e {A}', 'A gente se fala em {B} bom {A}', 'Prazer conhecer voce aqui em {B} {A}'], ['amigo', 'pessoal', 'turma', 'dia', 'tarde', 'noite', 'fim de semana', 'verao', 'viagem', 'semana'], ['Sao Paulo', 'Rio', 'o parque', 'o cafe', 'a escola', 'o escritorio', 'a praca', 'o museu', 'a livraria', 'a estacao']],
    cafe: [['Por favor quero {A} com {B} obrigado', 'Pode trazer {A} e {B} por favor', 'Esta uma delicia este {A} com {B}', 'Para viagem quero {A} e {B}', 'Tem {A} fresquinho com {B} hoje', 'Queria pedir dois {A} com {B}', 'Adoro tomar {A} com {B}', 'Pode acrescentar {A} e {B} na mesa', 'A conta por favor do {A} e {B}', 'Muito obrigado pelo {A} e {B}'], ['um cafe', 'um cha', 'um suco', 'um pao', 'um bolo', 'uma sopa', 'uma salada', 'um lanche', 'agua gelada', 'um expresso'], ['leite', 'pouco gelo', 'sem acucar', 'queijo', 'mel', 'limao', 'canela', 'manteiga', 'gelo', 'guardanapo']],
    trip: [['Com licenca onde fica {A} indo de {B}', 'Quanto tempo leva ate {A} de {B}', 'Esta linha vai direto para {A} de {B}', 'Onde compro bilhete para {A} de {B}', 'Posso chegar em {A} usando {B}', 'Que horas sai o ultimo {B} para {A}', 'Mostra {A} no mapa para ir de {B}', 'Qual saida pego para {A} no {B}', 'Obrigado por indicar {A} de {B}', 'Tem lugar legal perto de {A} de {B}'], ['a estacao', 'o aeroporto', 'o metro', 'o centro', 'o museu', 'a praia', 'o hotel', 'o mercado', 'o parque', 'o porto'], ['trem', 'onibus', 'taxi', 'pe', 'metro', 'bicicleta', 'mapa', 'bilhete', 'rota', 'porta']],
    shop: [['Quanto custa este {A} em {B} obrigado', 'Voce tem este {A} no tamanho {B}', 'Quero levar este {A} pagando com {B}', 'Posso experimentar este {A} em {B}', 'Este {A} tem desconto com {B}', 'Procuro um {A} legal em {B}', 'Nao precisa de sacola para {A} {B}', 'Posso trocar este {A} com {B}', 'Voce recomenda este {A} em {B}', 'Obrigado adorei este {A} de {B}'], ['casaco', 'tenis', 'mochila', 'livro', 'relogio', 'presente', 'teclado', 'camisa', 'bone', 'garrafa'], ['medio', 'azul', 'cartao', 'dinheiro', 'recibo', 'oferta', 'presente', 'garantia', 'preto', 'branco']],
    hotel: [['Ola tenho reserva para {A} com {B}', 'Que horas comeca {A} no {B}', 'Posso deixar minha {A} na {B}', 'Preciso de ajuda com {A} no {B}', 'Pode trazer extra {A} para {B}', 'Qual e a senha do {A} no {B}', 'Tem algum {A} perto do {B}', 'Quero agendar {A} para {B} amanha', 'Muito obrigado pelo {A} e {B}', 'Tudo otimo com {A} e {B} aqui'], ['check in', 'cafe da manha', 'mala', 'toalha', 'wifi', 'chave', 'taxi', 'ar condicionado', 'check out', 'quarto'], ['recepcao', 'saguao', 'passaporte', 'a tarde', 'a manha', 'recibo', 'mapa', 'voo', 'silencio', 'obrigado']],
    daily: [['Treino dez minutos de {A} para {B}', 'Hoje terminei {A} e sigo para {B}', 'Obrigado por ajudar em {A} e {B}', 'Vamos estudar juntos {A} e {B}', 'Antes da reuniao confira {A} e {B}', 'Minha meta e melhorar {A} e {B}', 'Enviei minhas notas de {A} e {B}', 'Faca uma pausa entre {A} e {B}', 'Aprendi muito sobre {A} em {B}', 'Otimo trabalho hoje com {A} e {B}'], ['digitacao', 'vocabulario', 'relatorio', 'aula', 'codigo', 'leitura', 'projeto', 'resumo', 'idioma', 'pratica'], ['velocidade', 'precisao', 'amanha', 'equipe', 'meta', 'prova', 'reuniao', 'fluencia', 'foco', 'sucesso']]
  },
  zh_pinyin: {
    greet: [['{A}好很高兴在{B}见到你', '请问你是从{B}来的朋友吗{A}好', '{A}好今天天气真适合去{B}', '好久不见我们上次在{B}见过吧', '你好给你介绍我在{B}认识的朋友', '{A}好谢谢你特地来{B}找我', '你平时{A}都会来{B}吗', '很高兴认识你下次一起去{B}吧', '打扰一下你也在等{B}的活动吗', '{A}好祝你今天在{B}玩得开心'], ['早上', '下午', '晚上', '今天', '周末', '最近', '平时', '假日', '上午', '明天'], ['北京', '上海', '公园', '咖啡馆', '图书馆', '学校', '书店', '车站', '广场', '博物馆']],
    cafe: [['请问可以给我一杯{A}吗我要{B}', '麻烦帮我打包一份{A}和{B}谢谢', '请问店里的{A}可以做成{B}吗', '我们点两份{A}可以搭配{B}吗', '这杯{A}很好喝而且{B}刚刚好', '不好意思我的{A}可以换成{B}吗', '请问今天的{A}还有吗想要{B}', '谢谢你这份{A}真好吃喜欢{B}', '请问点{A}可以加一份{B}吗', '我们堂食一份{A}打包一份{B}'], ['冰美式', '热拿铁', '珍珠奶茶', '乌龙茶', '牛肉面', '炒饭', '抹茶拿铁', '水果茶', '可颂面包', '豆浆'], ['半糖少冰', '无糖去冰', '微糖热的', '大杯升级', '加珍珠', '不要香菜', '分开打包', '热一点', '加奶盖', '谢谢你']],
    trip: [['请问从这里去{A}怎么{B}', '请问这趟车停{A}吗我想{B}', '从{A}出发大概要多久才能{B}', '去{A}是在这个站台{B}吗', '谢谢指引走到{A}还需要{B}吗', '请问{A}出口在哪里我要{B}', '去{A}建议坐地铁还是{B}', '师傅麻烦送我到{A}附近{B}', '往{A}的末班车几点怕错过{B}', '第一次来{A}哪里适合{B}'], ['火车站', '地铁站', '机场', '高铁站', '夜市', '博物馆', '商场', '公园', '老街', '市中心'], ['换乘最快', '步行过去', '坐公交车', '买单程票', '打车过去', '看地图走', '寄存行李', '顺路吃饭', '拍照打卡', '找售票处']],
    shop: [['请问这件{A}有{B}吗我可以看看吗', '我想找{B}款式的{A}', '请问买这个{A}现在有{B}吗', '这个{A}质量很好有{B}吗', '请问这里买{A}可以{B}吗', '谢谢我买这个{A}麻烦{B}', '这个{A}尺码不合适可以{B}吗', '请问{A}区在这层楼的{B}吗', '我只要一个{A}不用{B}谢谢', '这款{A}有质保卡和{B}吗'], ['外套', '运动鞋', '双肩包', '机械键盘', '保温杯', '围巾', '墨镜', '笔记本', '耳机', '伴手礼'], ['大一码', '深蓝色', '刷卡支付', '扫码支付', '开发票', '礼品包装', '试穿一下', '退税服务', '七天退换', '折扣优惠']],
    hotel: [['你好我想办理{A}需要{B}吗', '我房间的{A}有点问题能{B}吗', '请问酒店的{A}几点开始能{B}吗', '退房后可以把{A}寄存并{B}吗', '前台能多借我一份{A}和{B}吗', '请问附近哪里有{A}可以{B}', '明天赶早班机能预约{A}并{B}吗', '房间里提供{A}吗我需要{B}', '我想确认{A}密码顺便问{B}', '非常感谢你们的{A}和{B}很棒'], ['入住手续', '退房手续', '行李寄存', '早餐', '无线网络', '空调', '吹风机', '转换插头', '机场大巴', '毛巾牙刷'], ['出示证件', '帮忙看看', '延迟退房', '开具发票', '充一下电', '预约时间', '叫出租车', '多拿一套', '补办房卡', '帮忙指路']],
    daily: [['今天上午完成了{A}下午准备{B}', '每天坚持练习{A}十分钟提升{B}', '谢谢你整理{A}大家更明白{B}', '周末有空一起去{A}聊聊{B}吧', '我已经发了{A}请再确认{B}', '这个月目标练熟{A}突破{B}', '开会前先核对一下{A}和{B}', '在图书馆读完了{A}学到{B}', '记得多喝水休息再做{A}和{B}', '大家辛苦了明天一起完成{A}和{B}'], ['盲打练习', '英语单词', '演示大纲', '期末报告', '代码测试', '项目进度', '读书笔记', '日语会话', '会议纪要', '设计草图'], ['打字速度', '准确率', '时间管理', '重点整理', '新功能', '下次旅行', '学习计划', '明天汇报', '团队协作', '每日目标']]
  },
  id_qwerty: {
    greet: [['Halo {A} senang bertemu di {B}', 'Selamat {A} apa kabar di {B}', 'Lama tidak bertemu di {B} {A}', 'Selamat datang di {B} semoga {A} menyenangkan', 'Terima kasih sudah datang ke {B} {A}', 'Senang sekali melihat anda di {B} {A}', 'Apakah baru pertama ke {B} {A}', 'Cuaca di {B} sangat cerah {A}', 'Sampai jumpa lagi di {B} {A}', 'Salam kenal saya tinggal dekat {B} {A}'], ['pagi', 'siang', 'sore', 'malam', 'teman', 'semuanya', 'akhir pekan', 'hari ini', 'besok', 'selalu'], ['Jakarta', 'Bali', 'taman', 'kafe', 'sekolah', 'kantor', 'stasiun', 'museum', 'toko buku', 'kampus']],
    cafe: [['Permisi saya pesan {A} dengan {B}', 'Boleh minta {A} dan {B} terima kasih', 'Enak sekali {A} dengan {B} ini', 'Bungkus satu {A} dan {B} ya', 'Apakah {A} tersedia dengan {B} hari ini', 'Kami pesan dua {A} serta {B}', 'Saya suka minum {A} pakai {B}', 'Boleh tambah {A} dan {B} lagi', 'Minta tagihan untuk {A} dan {B}', 'Terima kasih banyak atas {A} dan {B}'], ['kopi susu', 'teh hangat', 'nasi goreng', 'mie goreng', 'jus jeruk', 'roti bakar', 'soto ayam', 'air putih', 'kue coklat', 'es teh'], ['sedikit es', 'tanpa gula', 'panas', 'pedas sedang', 'susu oat', 'keju', 'madu', 'jeruk nipis', 'bungkus', 'sendok']],
    trip: [['Permisi di mana {A} naik {B}', 'Berapa lama ke {A} naik {B}', 'Apakah jalur ini ke {A} lewat {B}', 'Di mana beli tiket {A} untuk {B}', 'Bisa sampai ke {A} pakai {B}', 'Jam berapa {B} terakhir ke {A}', 'Tunjukkan {A} di peta untuk {B}', 'Pintu keluar ke {A} lewat {B}', 'Terima kasih petunjuk ke {A} pakai {B}', 'Ada tempat bagus dekat {A} naik {B}'], ['stasiun', 'bandara', 'halte bus', 'pusat kota', 'museum', 'pantai', 'hotel', 'pasar', 'taman', 'pelabuhan'], ['kereta', 'bus', 'taksi', 'jalan kaki', 'ojek', 'sepeda', 'peta', 'tiket', 'rute', 'pintu']],
    shop: [['Berapa harga {A} warna {B} ini', 'Apakah ada {A} ukuran {B} tersedia', 'Saya beli {A} ini bayar pakai {B}', 'Boleh coba {A} ukuran {B} ini', 'Apakah {A} ini diskon dengan {B}', 'Saya cari {A} bagus warna {B}', 'Tidak perlu kantong untuk {A} {B}', 'Bisa tukar {A} ini dengan {B}', 'Apakah {A} ini cocok untuk {B}', 'Terima kasih saya suka {A} {B}'], ['baju', 'sepatu', 'tas', 'buku', 'jam tangan', 'hadiah', 'keyboard', 'jaket', 'topi', 'botol'], ['sedang', 'biru', 'kartu', 'tunai', 'struk', 'diskon', 'kado', 'garansi', 'hitam', 'putih']],
    hotel: [['Halo saya sudah pesan {A} di {B}', 'Jam berapa mulai {A} di {B}', 'Boleh titip {A} saya di {B}', 'Tolong bantu periksa {A} di {B}', 'Boleh minta tambahan {A} untuk {B}', 'Apa kata sandi {A} di {B}', 'Apakah ada {A} dekat {B}', 'Saya mau pesan {A} untuk {B}', 'Terima kasih atas {A} dan {B}', 'Pelayanan {A} dan {B} sangat baik'], ['kamar', 'sarapan', 'koper', 'handuk', 'wifi', 'kunci', 'taksi', 'pendingin', 'check out', 'bantal'], ['resepsionis', 'lobi', 'paspor', 'sore nanti', 'besok pagi', 'struk', 'peta', 'bandara', 'tenang', 'terima kasih']],
    daily: [['Latihan sepuluh menit {A} tingkatkan {B}', 'Hari ini selesai {A} lanjut {B}', 'Terima kasih bantu {A} dan {B}', 'Ayo belajar bersama {A} dan {B}', 'Sebelum rapat cek {A} dan {B}', 'Target minggu ini kuasai {A} dan {B}', 'Saya kirim catatan {A} dan {B}', 'Istirahat sebentar antara {A} dan {B}', 'Saya belajar banyak {A} saat {B}', 'Kerja bagus hari ini {A} dan {B}'], ['mengetik', 'kosakata', 'laporan', 'presentasi', 'kode', 'membaca', 'proyek', 'ringkasan', 'bahasa', 'latihan'], ['kecepatan', 'akurasi', 'besok', 'tim', 'target', 'ujian', 'rapat', 'kelancaran', 'fokus', 'sukses']]
  },
  vi_telex: {
    greet: [['xin chào {A} rất vui gặp bạn ở {B}', 'chào {A} hôm nay ở {B} thế nào', 'lâu rồi không gặp ở {B} {A}', 'chào mừng đến {B} chúc {A} vui vẻ', 'cảm ơn đã đến {B} vào {A}', 'rất vui được trò chuyện ở {B} {A}', 'lần đầu bạn đến {B} phải không {A}', 'thời tiết ở {B} đẹp quá {A}', 'hẹn gặp lại ở {B} nhé {A}', 'tôi sống gần {B} rất vui {A}'], ['buổi sáng', 'buổi chiều', 'buổi tối', 'bạn', 'mọi người', 'cuối tuần', 'hôm nay', 'tuần này', 'bạn mới', 'ngày mới'], ['Hà Nội', 'Sài Gòn', 'công viên', 'quán cà phê', 'trường học', 'văn phòng', 'nhà ga', 'bảo tàng', 'hiệu sách', 'thư viện']],
    cafe: [['cho tôi một {A} với {B} cảm ơn', 'làm ơn mang {A} và {B} nhé', 'món {A} với {B} này ngon quá', 'cho tôi mang về {A} và {B}', 'hôm nay có {A} kèm {B} không', 'chúng tôi gọi hai {A} và {B}', 'tôi rất thích uống {A} cùng {B}', 'cho thêm một phần {A} và {B}', 'tính tiền giúp tôi {A} và {B}', 'cảm ơn nhiều vì {A} và {B}'], ['cà phê sữa', 'trà đào', 'phở bò', 'bánh mì', 'nước cam', 'trà sữa', 'cơm tấm', 'nước lọc', 'bánh ngọt', 'trà xanh'], ['ít đá', 'ít đường', 'nóng', 'mang về', 'sữa tươi', 'thêm trân châu', 'không hành', 'cỡ lớn', 'hai ly', 'cảm ơn']],
    trip: [['xin lỗi đường đi {A} bằng {B} hướng nào', 'từ đây đến {A} bằng {B} mất bao lâu', 'tuyến này có đi qua {A} bằng {B} không', 'mua vé đi {A} bằng {B} ở đâu', 'có thể đi đến {A} bằng {B} không', 'chuyến {B} cuối đi {A} mấy giờ', 'chỉ giúp tôi {A} trên bản đồ {B}', 'ra cổng nào để đến {A} bằng {B}', 'cảm ơn chỉ đường tới {A} bằng {B}', 'gần {A} có chỗ nào đi {B} đẹp không'], ['nhà ga', 'sân bay', 'bến xe', 'trung tâm', 'bảo tàng', 'bãi biển', 'khách sạn', 'chợ đêm', 'công viên', 'cầu cảng'], ['xe buýt', 'tàu điện', 'taxi', 'đi bộ', 'xe máy', 'xe đạp', 'bản đồ', 'vé', 'tuyến', 'cổng']],
    shop: [['cái {A} màu {B} này bao nhiêu tiền', 'ở đây có {A} cỡ {B} không', 'tôi mua {A} này trả bằng {B}', 'cho tôi thử {A} cỡ {B} nhé', 'món {A} này có giảm giá {B} không', 'tôi đang tìm {A} kiểu {B}', 'không cần túi cho {A} cảm ơn {B}', 'có thể đổi {A} này với {B} không', 'bạn thấy {A} màu {B} này đẹp không', 'cảm ơn tôi rất thích {A} {B}'], ['áo khoác', 'giày', 'ba lô', 'sách', 'đồng hồ', 'quà tặng', 'bàn phím', 'áo sơ mi', 'mũ', 'bình nước'], ['trung bình', 'xanh dương', 'thẻ', 'tiền mặt', 'hóa đơn', 'ưu đãi', 'gói quà', 'bảo hành', 'đen', 'trắng']],
    hotel: [['xin chào tôi đặt {A} tại {B} rồi', 'mấy giờ bắt đầu {A} ở {B}', 'tôi gửi {A} tại {B} được không', 'nhờ kiểm tra giúp {A} trong {B}', 'cho tôi xin thêm {A} ở {B}', 'mật khẩu của {A} tại {B} là gì', 'gần {B} có chỗ nào {A} không', 'ngày mai tôi muốn đặt {A} ở {B}', 'cảm ơn dịch vụ {A} và {B} rất tốt', 'mọi thứ về {A} và {B} đều tuyệt'], ['phòng', 'bữa sáng', 'hành lý', 'khăn tắm', 'wifi', 'chìa khóa', 'taxi', 'điều hòa', 'trả phòng', 'gối'], ['lễ tân', 'sảnh', 'hộ chiếu', 'buổi chiều', 'sáng mai', 'hóa đơn', 'bản đồ', 'sân bay', 'yên tĩnh', 'cảm ơn']],
    daily: [['luyện mười phút {A} mỗi ngày tăng {B}', 'hôm nay xong {A} sẽ làm {B}', 'cảm ơn bạn giúp {A} và {B}', 'cùng nhau học {A} và {B} nhé', 'trước khi họp xem lại {A} và {B}', 'mục tiêu tuần này là {A} và {B}', 'tôi đã gửi ghi chú {A} và {B}', 'nghỉ ngơi chút giữa {A} và {B}', 'học được nhiều điều về {A} từ {B}', 'hôm nay làm tốt lắm {A} và {B}'], ['gõ phím', 'từ vựng', 'báo cáo', 'bài thuyết trình', 'mã nguồn', 'đọc sách', 'dự án', 'tóm tắt', 'ngoại ngữ', 'thực hành'], ['tốc độ', 'chính xác', 'ngày mai', 'cả nhóm', 'mục tiêu', 'kỳ thi', 'cuộc họp', 'trôi chảy', 'tập trung', 'thành công']]
  },
  de_qwertz: {
    greet: [['Hallo {A} schön dich in {B} zu sehen', 'Guten {A} wie läuft es in {B}', 'Lange nicht gesehen in {B} {A}', 'Willkommen in {B} schönen {A} noch', 'Danke für deinen Besuch in {B} {A}', 'Es freut mich dich in {B} zu treffen {A}', 'Bist du zum ersten Mal in {B} {A}', 'Tolles Wetter heute in {B} {A}', 'Bis bald wieder in {B} {A}', 'Freut mich ich wohne nahe {B} {A}'], ['Morgen', 'Tag', 'Abend', 'Freund', 'zusammen', 'Wochenende', 'heute', 'Woche', 'Sommer', 'Urlaub'], ['Berlin', 'München', 'dem Park', 'dem Café', 'der Schule', 'dem Büro', 'dem Bahnhof', 'dem Museum', 'der Bibliothek', 'dem Zentrum']],
    cafe: [['Ich möchte bitte {A} mit {B} danke', 'Könnten wir {A} und {B} bestellen', 'Dieser {A} mit {B} schmeckt wunderbar', 'Zum Mitnehmen bitte {A} und {B}', 'Gibt es heute frischen {A} mit {B}', 'Wir nehmen zweimal {A} und {B}', 'Ich trinke gern {A} mit {B}', 'Dürfen wir noch {A} und {B} haben', 'Wir möchten zahlen für {A} und {B}', 'Vielen Dank für {A} und {B}'], ['Kaffee', 'Tee', 'Kuchen', 'Brötchen', 'Suppe', 'Salat', 'Saft', 'Wasser', 'Kakao', 'Keks'], ['Hafermilch', 'wenig Eis', 'ohne Zucker', 'warm', 'Käse', 'Honig', 'Zitrone', 'Zimt', 'Butter', 'Serviette']],
    trip: [['Entschuldigung wie komme ich zum {A} mit {B}', 'Wie lange dauert es zum {A} mit {B}', 'Fährt diese Linie direkt zum {A} mit {B}', 'Wo kaufe ich ein Ticket zum {A} für {B}', 'Kann man zum {A} gut mit {B} fahren', 'Wann fährt der letzte {B} zum {A}', 'Zeigen Sie mir {A} auf der Karte für {B}', 'Welcher Ausgang führt zum {A} am {B}', 'Danke für den Weg zum {A} mit {B}', 'Gibt es etwas Schönes nahe {A} mit {B}'], ['Bahnhof', 'Flughafen', 'Zentrum', 'Museum', 'Park', 'Hotel', 'Markt', 'Hafen', 'Rathaus', 'Strand'], ['Zug', 'Bus', 'Taxi', 'Fuß', 'U-Bahn', 'Fahrrad', 'Karte', 'Ticket', 'Linie', 'Ausgang']],
    shop: [['Wie viel kostet dieser {A} in {B}', 'Haben Sie diesen {A} auch in {B}', 'Ich nehme diesen {A} zahle mit {B}', 'Darf ich diesen {A} in {B} probieren', 'Ist dieser {A} im Angebot mit {B}', 'Ich suche einen schönen {A} in {B}', 'Keine Tüte nötig für {A} danke {B}', 'Kann ich diesen {A} mit {B} umtauschen', 'Empfehlen Sie diesen {A} in {B}', 'Danke mir gefällt dieser {A} in {B}'], ['Mantel', 'Schuh', 'Rucksack', 'Buch', 'Uhr', 'Geschenk', 'Tastatur', 'Hemd', 'Hut', 'Flasche'], ['Größe M', 'Blau', 'Karte', 'Bargeld', 'Quittung', 'Rabatt', 'Geschenk', 'Garantie', 'Schwarz', 'Weiß']],
    hotel: [['Guten Tag ich habe {A} reserviert am {B}', 'Ab wann gibt es {A} im {B}', 'Kann ich mein {A} am {B} lassen', 'Bitte helfen Sie uns mit {A} im {B}', 'Dürfen wir extra {A} für {B} haben', 'Wie lautet das Passwort für {A} im {B}', 'Gibt es ein {A} in der Nähe vom {B}', 'Ich möchte {A} für morgen am {B} buchen', 'Vielen Dank für {A} und {B} hier', 'Alles wunderbar mit {A} und {B}'], ['ein Zimmer', 'Frühstück', 'Gepäck', 'Handtuch', 'WLAN', 'Schlüssel', 'Taxi', 'Heizung', 'Check-out', 'Kissen'], ['Empfang', 'Lobby', 'Ausweis', 'Abend', 'Morgen', 'Rechnung', 'Karte', 'Flughafen', 'Ruhe', 'Danke']],
    daily: [['Zehn Minuten {A} täglich verbessern {B}', 'Heute schaffe ich {A} dann {B}', 'Danke für deine Hilfe bei {A} und {B}', 'Lernen wir zusammen {A} und {B}', 'Vor dem Termin prüfen wir {A} und {B}', 'Mein Ziel diese Woche ist {A} und {B}', 'Ich schicke dir Notizen zu {A} und {B}', 'Mach eine Pause zwischen {A} und {B}', 'Ich habe viel über {A} gelernt bei {B}', 'Gute Arbeit heute mit {A} und {B}'], ['Tippen', 'Vokabeln', 'Bericht', 'Vortrag', 'Code', 'Lesen', 'Projekt', 'Notizen', 'Sprache', 'Übung'], ['Tempo', 'Genauigkeit', 'morgen', 'Team', 'Ziel', 'Prüfung', 'Treffen', 'Flüssigkeit', 'Fokus', 'Erfolg']]
  },
  fr_azerty: {
    greet: [['Bonjour {A} ravi de vous voir à {B}', 'Salut {A} comment ça va à {B}', 'Ça fait longtemps à {B} {A}', 'Bienvenue à {B} passez une belle {A}', 'Merci d être venu à {B} cette {A}', 'Content de discuter à {B} {A}', 'Première visite à {B} cette {A}', 'Il fait beau à {B} aujourd hui {A}', 'À très bientôt à {B} {A}', 'Enchanté j habite près de {B} {A}'], ['matin', 'journée', 'soirée', 'ami', 'tout le monde', 'semaine', 'week-end', 'été', 'voyage', 'lundi'], ['Paris', 'Lyon', 'le parc', 'le café', 'l école', 'le bureau', 'la gare', 'le musée', 'la librairie', 'le centre']],
    cafe: [['Je voudrais {A} avec {B} merci', 'Pouvons nous commander {A} et {B}', 'Ce {A} avec {B} est délicieux', 'À emporter je prends {A} et {B}', 'Avez vous du {A} frais avec {B}', 'Nous prenons deux {A} et {B}', 'J aime beaucoup {A} avec {B}', 'Pouvons nous ajouter {A} et {B}', 'L addition sil vous plaît pour {A} et {B}', 'Merci beaucoup pour {A} et {B}'], ['un café', 'un thé', 'un croissant', 'une soupe', 'une salade', 'un jus', 'un gâteau', 'un sandwich', 'de leau', 'un chocolat'], ['du lait', 'peu de glace', 'sans sucre', 'chaud', 'du fromage', 'du miel', 'du citron', 'du beurre', 'frais', 'serviette']],
    trip: [['Excusez moi où est {A} en {B}', 'Combien de temps jusqu à {A} en {B}', 'Cette ligne va directe à {A} en {B}', 'Où acheter un billet pour {A} en {B}', 'Peut on aller à {A} en {B}', 'À quelle heure part le dernier {B} vers {A}', 'Montrez moi {A} sur la carte pour {B}', 'Quelle sortie prendre pour {A} au {B}', 'Merci pour le chemin vers {A} en {B}', 'Un joli coin près de {A} en {B}'], ['la gare', 'laéroport', 'le métro', 'le centre', 'le musée', 'la plage', 'lhôtel', 'le marché', 'le parc', 'le port'], ['train', 'bus', 'taxi', 'pied', 'métro', 'vélo', 'carte', 'billet', 'ligne', 'sortie']],
    shop: [['Combien coûte ce {A} en {B} merci', 'Avez vous ce {A} en taille {B}', 'Je prends ce {A} je paie par {B}', 'Puis je essayer ce {A} en {B}', 'Ce {A} est en solde avec {B}', 'Je cherche un joli {A} en {B}', 'Pas besoin de sac pour {A} merci {B}', 'Puis je échanger ce {A} avec {B}', 'Recommandez vous ce {A} en {B}', 'Merci jadore ce {A} en {B}'], ['manteau', 'sac', 'livre', 'montre', 'cadeau', 'clavier', 'pull', 'chapeau', 'parapluie', 'gourde'], ['moyenne', 'bleu', 'carte', 'espèces', 'reçu', 'remise', 'cadeau', 'garantie', 'noir', 'blanc']],
    hotel: [['Bonjour jai réservé {A} à {B}', 'À quelle heure commence {A} à {B}', 'Puis je laisser ma {A} à {B}', 'Besoin daide avec {A} dans {B}', 'Pouvons nous avoir extra {A} pour {B}', 'Quel est le code du {A} à {B}', 'Y a t il un {A} près de {B}', 'Je veux réserver {A} pour {B} demain', 'Merci beaucoup pour {A} et {B}', 'Tout est parfait avec {A} et {B}'], ['une chambre', 'le petit déjeuner', 'la valise', 'la serviette', 'le wifi', 'la clé', 'un taxi', 'le chauffage', 'le départ', 'un oreiller'], ['la réception', 'le hall', 'passeport', 'ce soir', 'demain matin', 'la facture', 'la carte', 'laéroport', 'calme', 'merci']],
    daily: [['Dix minutes de {A} chaque jour améliorent {B}', 'Aujourdhui jai fini {A} puis {B}', 'Merci pour ton aide sur {A} et {B}', 'Étudions ensemble {A} et {B} ici', 'Avant la réunion vérifions {A} et {B}', 'Mon objectif cette semaine est {A} et {B}', 'Je tenvoie mes notes sur {A} et {B}', 'Fais une pause entre {A} et {B}', 'Jai beaucoup appris sur {A} avec {B}', 'Bravo à tous aujourdhui pour {A} et {B}'], ['frappe', 'vocabulaire', 'rapport', 'exposé', 'code', 'lecture', 'projet', 'résumé', 'langue', 'pratique'], ['vitesse', 'précision', 'demain', 'équipe', 'objectif', 'examen', 'réunion', 'aisance', 'focus', 'succès']]
  },
  it_qwerty: {
    greet: [['Ciao {A} che piacere vederti a {B}', 'Buongiorno {A} come va a {B}', 'Quanto tempo a {B} caro {A}', 'Benvenuto a {B} buona {A} oggi', 'Grazie per essere venuto a {B} {A}', 'Felice di incontrarti a {B} {A}', 'Prima volta a {B} questa {A}', 'Che bella giornata a {B} vero {A}', 'Ci vediamo presto a {B} {A}', 'Piacere abito vicino a {B} {A}'], ['amico', 'ragazzi', 'tutti', 'giornata', 'serata', 'settimana', 'estate', 'viaggio', 'mattina', 'festa'], ['Roma', 'Milano', 'il parco', 'il bar', 'la scuola', 'lufficio', 'la stazione', 'il museo', 'la libreria', 'il centro']],
    cafe: [['Vorrei {A} con {B} per favore', 'Possiamo ordinare {A} e {B} grazie', 'Questo {A} con {B} è buonissimo', 'Da asporto prendo {A} e {B}', 'Avete {A} fresco con {B} oggi', 'Prendiamo due {A} con {B}', 'Adoro bere {A} con {B}', 'Possiamo aggiungere {A} e {B} grazie', 'Il conto per favore di {A} e {B}', 'Grazie mille per {A} e {B}'], ['un caffè', 'un cappuccino', 'un cornetto', 'una pasta', 'una pizza', 'un tè', 'un gelato', 'un succo', 'acqua', 'un panino'], ['latte', 'poco ghiaccio', 'senza zucchero', 'caldo', 'formaggio', 'miele', 'limone', 'panna', 'fresco', 'tovagliolo']],
    trip: [['Scusi dovè {A} andando in {B}', 'Quanto ci vuole fino a {A} in {B}', 'Questa linea va dritta a {A} in {B}', 'Dove compro il biglietto per {A} in {B}', 'Posso arrivare a {A} con {B}', 'A che ora parte lultimo {B} per {A}', 'Mi mostra {A} sulla mappa per {B}', 'Quale uscita prendo per {A} al {B}', 'Grazie per la strada verso {A} in {B}', 'Un bel posto vicino a {A} in {B}'], ['la stazione', 'laeroporto', 'la metro', 'il centro', 'il museo', 'la spiaggia', 'lalbergo', 'il mercato', 'il parco', 'il porto'], ['treno', 'autobus', 'taxi', 'piedi', 'metro', 'bici', 'mappa', 'biglietto', 'linea', 'uscita']],
    shop: [['Quanto costa questo {A} in {B}', 'Avete questo {A} in taglia {B}', 'Prendo questo {A} pago con {B}', 'Posso provare questo {A} in {B}', 'Questo {A} è in saldo con {B}', 'Cerco un bel {A} in {B}', 'Non serve busta per {A} grazie {B}', 'Posso cambiare questo {A} con {B}', 'Consiglia questo {A} in {B}', 'Grazie mi piace questo {A} in {B}'], ['giacca', 'scarpa', 'borsa', 'libro', 'orologio', 'regalo', 'tastiera', 'maglia', 'cappello', 'borraccia'], ['media', 'blu', 'carta', 'contanti', 'scontrino', 'sconto', 'regalo', 'garanzia', 'nero', 'bianco']],
    hotel: [['Salve ho prenotato {A} alla {B}', 'A che ora inizia {A} in {B}', 'Posso lasciare la {A} alla {B}', 'Serve aiuto con {A} nella {B}', 'Possiamo avere extra {A} per {B}', 'Qual è la password del {A} in {B}', 'Cè un {A} vicino alla {B}', 'Vorrei prenotare {A} per {B} domani', 'Grazie mille per {A} e {B}', 'Tutto perfetto con {A} e {B}'], ['una camera', 'la colazione', 'la valigia', 'lasciugamano', 'il wifi', 'la chiave', 'un taxi', 'laria', 'il check out', 'un cuscino'], ['reception', 'hall', 'passaporto', 'stasera', 'domani', 'ricevuta', 'mappa', 'aeroporto', 'silenzio', 'grazie']],
    daily: [['Dieci minuti di {A} al giorno migliorano {B}', 'Oggi ho finito {A} ora faccio {B}', 'Grazie per laiuto con {A} e {B}', 'Studiamo insieme {A} e {B} oggi', 'Prima della riunione controlla {A} e {B}', 'Il mio obiettivo è migliorare {A} e {B}', 'Ti mando gli appunti di {A} e {B}', 'Fai una pausa tra {A} e {B}', 'Ho imparato molto su {A} in {B}', 'Ottimo lavoro oggi con {A} e {B}'], ['scrittura', 'vocaboli', 'rapporto', 'lezione', 'codice', 'lettura', 'progetto', 'riassunto', 'lingua', 'pratica'], ['velocità', 'precisione', 'domani', 'squadra', 'meta', 'esame', 'riunione', 'fluidità', 'focus', 'successo']]
  },
  tr_q: {
    greet: [['Merhaba {A} seni {B} içinde görmek güzel', 'Günaydın {A} bugün {B} nasıl', 'Uzun zaman oldu {B} tarafında {A}', 'Hoş geldin {B} iyi {A} dilerim', 'Bugün {B} için geldiğin için teşekkürler {A}', 'Tanıştığımıza memnun oldum {B} {A}', 'İlk kez mi {B} ziyareti {A}', 'Bugün {B} havası çok güzel {A}', 'Yakında yine {B} içinde görüşürüz {A}', 'Ben {B} yakınında yaşıyorum {A}'], ['arkadaş', 'herkese', 'sabah', 'akşam', 'hafta sonu', 'bugün', 'yaz', 'tatil', 'gün', 'dostum'], ['İstanbul', 'Ankara', 'park', 'kafe', 'okul', 'ofis', 'istasyon', 'müze', 'kitapçı', 'merkez']],
    cafe: [['Bir {A} ve {B} alabilir miyim', 'Lütfen {A} ile {B} getirir misiniz', 'Bu {A} ile {B} gerçekten harika', 'Paket olarak {A} ve {B} istiyorum', 'Bugün taze {A} ile {B} var mı', 'İki tane {A} ve {B} rica ediyorum', 'Çok severim {A} ile {B} içmeyi', 'Masaya bir {A} ve {B} ekleyelim', 'Hesabı alabilir miyiz {A} ve {B}', 'Elinize sağlık {A} ve {B} için'], ['kahve', 'çay', 'su', 'börek', 'çorba', 'salata', 'meyve suyu', 'kek', 'tost', 'ayran'], ['az şekerli', 'şekersiz', 'sıcak', 'soğuk', 'sütlü', 'limonlu', 'peynirli', 'taze', 'paket', 'teşekkürler']],
    trip: [['Affedersiniz {A} için {B} nerede', 'Buradan {A} ne kadar sürer {B} ile', 'Bu hat direkt {A} gidiyor mu {B}', 'Nereden bilet alırım {A} için {B}', 'Gidebilir miyim {A} tarafına {B} ile', 'Son {B} saat kaçta kalkar {A} için', 'Haritada {A} ve {B} gösterir misiniz', 'Hangi çıkış {A} yönüne gider {B}', 'Teşekkürler yol tarifi için {A} {B}', 'Yakında güzel yer var mı {A} {B}'], ['metro', 'havalimanı', 'otogar', 'merkez', 'müze', 'sahil', 'otel', 'çarşı', 'park', 'iskele'], ['tren', 'otobüs', 'taksi', 'yürüyerek', 'tramvay', 'bisiklet', 'harita', 'bilet', 'hat', 'çıkış']],
    shop: [['Bu {A} ne kadar {B} var mı', 'Bunun {A} için {B} bedeni var mı', 'Bu {A} alıyorum ödeme {B} ile', 'Deneyebilir miyim bu {A} için {B}', 'Bu {A} indirimde mi {B} ile', 'Güzel bir {A} arıyorum {B} renginde', 'Poşet istemiyorum {A} için teşekkürler {B}', 'Değiştirebilir miyim bu {A} için {B}', 'Önerir misiniz bu {A} ve {B}', 'Teşekkürler çok beğendim {A} {B}'], ['ceket', 'ayakkabı', 'çanta', 'kitap', 'saat', 'hediye', 'klavye', 'gömlek', 'şapka', 'matara'], ['orta beden', 'mavi', 'kart', 'nakit', 'fiş', 'indirim', 'paket', 'garanti', 'siyah', 'beyaz']],
    hotel: [['Merhaba rezervasyonum var {A} için {B}', 'Saat kaçta başlıyor {A} burada {B}', 'Bırakabilir miyim {A} eşyamı {B}', 'Yardım gerekiyor {A} konusunda {B}', 'Fazladan {A} alabilir miyiz {B} için', 'Şifresi nedir acaba {A} için {B}', 'Yakında {A} var mı {B} çevresinde', 'Yarın için {A} ayırtmak istiyorum {B}', 'Çok teşekkürler {A} ve {B} harikaydı', 'Her şey mükemmel {A} ve {B}'], ['oda', 'kahvaltı', 'valiz', 'havlu', 'wifi', 'anahtar', 'taksi', 'klima', 'çıkış', 'yastık'], ['resepsiyon', 'lobi', 'pasaport', 'akşam', 'sabah', 'fatura', 'harita', 'uçuş', 'sessiz', 'teşekkürler']],
    daily: [['Her gün on dakika {A} artırır {B}', 'Bugün bitirdim {A} şimdi sırada {B}', 'Yardımın için teşekkürler {A} ve {B}', 'Birlikte çalışalım {A} ve {B} bugün', 'Toplantı öncesi kontrol edelim {A} ve {B}', 'Bu haftaki hedefim {A} ve {B}', 'Notlarımı gönderdim {A} ve {B} hakkında', 'Kısa mola verelim {A} ile {B} arasında', 'Çok şey öğrendim {A} hakkında {B}', 'Elinize sağlık yarın görüşürüz {A} {B}'], ['yazma', 'kelime', 'rapor', 'sunum', 'kod', 'okuma', 'proje', 'özet', 'dil', 'pratik'], ['hız', 'doğruluk', 'yarın', 'ekip', 'hedef', 'sınav', 'toplantı', 'akıcılık', 'odak', 'başarı']]
  },
  ru_jcuken: {
    greet: [['Привет {A} очень рад встрече в {B}', 'Доброе утро {A} как дела в {B}', 'Давно не виделись в {B} {A}', 'Добро пожаловать в {B} хорошего {A}', 'Спасибо что пришли в {B} в этот {A}', 'Приятно познакомиться здесь в {B} {A}', 'Впервые приехали в {B} в этот {A}', 'Отличная погода сегодня в {B} {A}', 'До скорой встречи в {B} {A}', 'Я живу рядом с {B} рад встрече {A}'], ['друг', 'коллеги', 'всем', 'день', 'вечер', 'выходные', 'лето', 'неделя', 'утро', 'праздник'], ['Москве', 'парке', 'кафе', 'школе', 'офисе', 'музее', 'центре', 'вокзале', 'библиотеке', 'городе']],
    cafe: [['Можно пожалуйста {A} и {B} спасибо', 'Принесите пожалуйста {A} с {B}', 'Очень вкусно этот {A} с {B}', 'С собой возьму {A} и {B}', 'Есть сегодня свежий {A} с {B}', 'Мы закажем два {A} и {B}', 'Я люблю пить {A} с {B}', 'Добавьте ещё {A} и {B} пожалуйста', 'Принесите счёт за {A} и {B}', 'Большое спасибо за {A} и {B}'], ['кофе', 'чай', 'суп', 'салат', 'сок', 'пирог', 'вода', 'какао', 'булочка', 'десерт'], ['молоком', 'лимоном', 'без сахара', 'тёплый', 'сыром', 'мёдом', 'льдом', 'хлебом', 'салфетка', 'спасибо']],
    trip: [['Извините где находится {A} на {B}', 'Сколько времени ехать до {A} на {B}', 'Этот маршрут идёт прямо к {A} на {B}', 'Где купить билет до {A} на {B}', 'Можно добраться до {A} на {B}', 'Во сколько последний {B} до {A}', 'Покажите {A} на карте для {B}', 'Какой выход ведёт к {A} у {B}', 'Спасибо за подсказку к {A} на {B}', 'Есть красивое место рядом с {A} на {B}'], ['вокзал', 'аэропорт', 'метро', 'центр', 'музей', 'пляж', 'отель', 'рынок', 'парк', 'порт'], ['поезд', 'автобус', 'такси', 'пешком', 'метро', 'велосипед', 'карта', 'билет', 'линия', 'выход']],
    shop: [['Сколько стоит этот {A} в {B}', 'Есть ли этот {A} размера {B}', 'Я возьму этот {A} оплата {B}', 'Можно примерить этот {A} в {B}', 'На этот {A} есть скидка по {B}', 'Я ищу хороший {A} цвета {B}', 'Пакет не нужен для {A} спасибо {B}', 'Можно обменять этот {A} с {B}', 'Вы советуете этот {A} в {B}', 'Спасибо мне нравится этот {A} {B}'], ['куртка', 'обувь', 'рюкзак', 'книга', 'часы', 'подарок', 'клавиатура', 'рубашка', 'шапка', 'термос'], ['средний', 'синий', 'картой', 'наличные', 'чек', 'скидка', 'подарок', 'гарантия', 'чёрный', 'белый']],
    hotel: [['Здравствуйте у меня бронь {A} на {B}', 'Во сколько начинается {A} в {B}', 'Можно оставить {A} на {B} до вечера', 'Помогите пожалуйста с {A} в {B}', 'Можно ещё один {A} для {B}', 'Какой пароль от {A} в {B}', 'Есть ли рядом с {B} хороший {A}', 'Хочу заказать {A} на {B} завтра', 'Большое спасибо за {A} и {B}', 'Всё отлично с {A} и {B} здесь'], ['номер', 'завтрак', 'чемодан', 'полотенце', 'вайфай', 'ключ', 'такси', 'кондиционер', 'выезд', 'подушка'], ['стойке', 'холле', 'паспорт', 'вечер', 'утро', 'счёт', 'карта', 'рейс', 'тишина', 'спасибо']],
    daily: [['Десять минут {A} каждый день улучшают {B}', 'Сегодня закончил {A} теперь делаю {B}', 'Спасибо за помощь с {A} и {B}', 'Давай вместе учить {A} и {B}', 'Перед встречей проверим {A} и {B}', 'Моя цель на неделю освоить {A} и {B}', 'Отправил тебе заметки про {A} и {B}', 'Сделай перерыв между {A} и {B}', 'Много узнал про {A} во время {B}', 'Отличная работа сегодня с {A} и {B}'], ['печать', 'слова', 'отчёт', 'доклад', 'код', 'чтение', 'проект', 'конспект', 'язык', 'практика'], ['скорость', 'точность', 'завтра', 'команда', 'цель', 'экзамен', 'встреча', 'лёгкость', 'фокус', 'успех']]
  },
  ar_101: {
    greet: [['مرحبا {A} سعيد برؤيتك في {B}', 'صباح الخير {A} كيف الحال في {B}', 'وقت طويل لم نلتقي في {B} {A}', 'أهلا بك في {B} أتمنى لك {A} سعيد', 'شكرا لحضورك إلى {B} هذا {A}', 'تشرفت بمعرفتك هنا في {B} {A}', 'هل هذه أول زيارة إلى {B} {A}', 'الطقس جميل اليوم في {B} {A}', 'أراك قريبا مرة أخرى في {B} {A}', 'أنا أعيش قرب {B} أهلا {A}'], ['صديقي', 'الجميع', 'يوم', 'مساء', 'صباح', 'أسبوع', 'صيف', 'رحلة', 'عطلة', 'أهلا'], ['القاهرة', 'دبي', 'الحديقة', 'المقهى', 'المدرسة', 'المكتب', 'المحطة', 'المتحف', 'المكتبة', 'المدينة']],
    cafe: [['من فضلك أريد {A} مع {B} شكرا', 'هل يمكننا طلب {A} و {B} لو سمحت', 'هذا {A} مع {B} لذيذ جدا', 'للسفري أريد {A} و {B} شكرا', 'هل يوجد {A} طازج مع {B} اليوم', 'نريد اثنان {A} مع {B} من فضلك', 'أحب شرب {A} مع {B} دائما', 'هل يمكن إضافة {A} و {B} للطاولة', 'أريد الحساب من فضلك لـ {A} و {B}', 'شكرا جزيلا على {A} و {B}'], ['قهوة', 'شاي', 'ماء', 'عصير', 'خبز', 'شوربة', 'سلطة', 'كعكة', 'حليب', 'فطور'], ['سكر قليل', 'بدون سكر', 'ساخن', 'بارد', 'حليب', 'ليمون', 'عسل', 'جبن', 'طازج', 'شكرا']],
    trip: [['عفوا أين تقع {A} بواسطة {B}', 'كم يستغرق الوصول إلى {A} بالـ {B}', 'هل هذا الطريق مباشر إلى {A} مع {B}', 'أين أشتري تذكرة إلى {A} للـ {B}', 'هل يمكن الذهاب إلى {A} بالـ {B}', 'متى يغادر آخر {B} إلى {A}', 'أرني {A} على الخريطة للـ {B}', 'أي مخرج يؤدي إلى {A} عند {B}', 'شكرا على المساعدة نحو {A} بالـ {B}', 'هل يوجد مكان جميل قرب {A} مع {B}'], ['المحطة', 'المطار', 'المترو', 'الوسط', 'المتحف', 'الشاطئ', 'الفندق', 'السوق', 'الحديقة', 'الميناء'], ['قطار', 'حافلة', 'تاكسي', 'مشي', 'مترو', 'دراجة', 'خريطة', 'تذكرة', 'طريق', 'مخرج']],
    shop: [['بكم هذا {A} باللون {B} شكرا', 'هل يوجد هذا {A} بمقاس {B}', 'سأشتري هذا {A} الدفع بالـ {B}', 'هل يمكنني تجربة {A} مقاس {B}', 'هل عليه خصم هذا {A} مع {B}', 'أبحث عن {A} جميل باللون {B}', 'لا أحتاج كيس للـ {A} شكرا {B}', 'هل يمكن تبديل {A} مع {B}', 'هل تنصح بهذا {A} في {B}', 'شكرا أعجبني جدا هذا {A} {B}'], ['قميص', 'حذاء', 'حقيبة', 'كتاب', 'ساعة', 'هدية', 'لوحة', 'معطف', 'قبعة', 'زجاجة'], ['متوسط', 'أزرق', 'بطاقة', 'نقد', 'فاتورة', 'خصم', 'تغليف', 'ضمان', 'أسود', 'أبيض']],
    hotel: [['مرحبا لدي حجز {A} في {B}', 'متى يبدأ {A} في {B} اليوم', 'هل يمكن ترك {A} في {B} للمساء', 'أحتاج مساعدة في {A} داخل {B}', 'هل يمكن طلب {A} إضافي للـ {B}', 'ما كلمة سر {A} في {B}', 'هل يوجد {A} قريب من {B}', 'أريد حجز {A} لغد في {B}', 'شكرا جزيلا على {A} و {B}', 'كل شيء رائع مع {A} و {B}'], ['غرفة', 'إفطار', 'حقيبة', 'منشفة', 'واي فاي', 'مفتاح', 'تاكسي', 'مكيف', 'مغادرة', 'وسادة'], ['الاستقبال', 'الردهة', 'جواز', 'المساء', 'الصباح', 'فاتورة', 'خريطة', 'المطار', 'هادئ', 'شكرا']],
    daily: [['تدريب عشر دقائق {A} يرفع {B}', 'اليوم أنهيت {A} والآن أبدأ {B}', 'شكرا لمساعدتك في {A} و {B}', 'لندرس معا {A} و {B} اليوم', 'قبل الاجتماع نراجع {A} و {B}', 'هدفي هذا الأسبوع إتقان {A} و {B}', 'أرسلت لك ملاحظات {A} و {B}', 'خذ استراحة قصيرة بين {A} و {B}', 'تعلمت الكثير عن {A} خلال {B}', 'عمل رائع اليوم في {A} و {B}'], ['الكتابة', 'المفردات', 'التقرير', 'العرض', 'البرمجة', 'القراءة', 'المشروع', 'الملخص', 'اللغة', 'التدريب'], ['السرعة', 'الدقة', 'غدا', 'الفريق', 'الهدف', 'الامتحان', 'الاجتماع', 'الطلاقة', 'التركيز', 'النجاح']]
  },
  hi_inscript: {
    greet: [['नमस्ते {A} आपसे {B} में मिलकर खुशी हुई', 'सुप्रभात {A} आज {B} में कैसा लग रहा है', 'बहुत दिनों बाद मिले {B} में {A}', 'आपका स्वागत है {B} में शुभ {A}', 'आज {B} आने के लिए धन्यवाद {A}', 'आपसे {B} में बात करके अच्छा लगा {A}', 'क्या यह आपकी पहली यात्रा है {B} की {A}', 'आज {B} का मौसम बहुत सुंदर है {A}', 'जल्द फिर मिलेंगे {B} में {A}', 'मैं {B} के पास रहता हूँ नमस्ते {A}'], ['दोस्त', 'सबको', 'सुबह', 'शाम', 'दिन', 'सप्ताह', 'छुट्टी', 'आज', 'कल', 'हमेशा'], ['दिल्ली', 'मुंबई', 'पार्क', 'कैफे', 'स्कूल', 'दफ्तर', 'स्टेशन', 'संग्रहालय', 'पुस्तकालय', 'बाजार']],
    cafe: [['कृपया मुझे एक {A} और {B} दीजिए', 'क्या हमें {A} के साथ {B} मिल सकता है', 'यह {A} और {B} बहुत स्वादिष्ट है', 'पैक करने के लिए {A} और {B} दीजिए', 'क्या आज ताजा {A} और {B} उपलब्ध है', 'हम दो {A} और {B} लेना चाहेंगे', 'मुझे {A} के साथ {B} बहुत पसंद है', 'कृपया मेज पर {A} और {B} और लाइए', 'कृपया {A} और {B} का बिल दे दीजिए', 'स्वादिष्ट {A} और {B} के लिए धन्यवाद'], ['चाय', 'कॉफी', 'पानी', 'जूस', 'रोटी', 'दाल', 'चावल', 'समोसा', 'केक', 'लस्सी'], ['कम चीनी', 'बिना चीनी', 'गरम', 'ठंडा', 'दूध', 'नींबू', 'शहद', 'पनीर', 'ताजा', 'धन्यवाद']],
    trip: [['माफ कीजिए {A} जाने के लिए {B} कहाँ है', 'यहाँ से {A} जाने में {B} से कितना समय लगेगा', 'क्या यह रास्ता सीधे {A} जाता है {B} से', 'मैं {A} के लिए {B} का टिकट कहाँ से लूँ', 'क्या हम {A} तक {B} से जा सकते हैं', 'आखिरी {B} कितने बजे जाएगी {A} के लिए', 'कृपया नक्शे पर {A} और {B} दिखाइए', 'कौन सा रास्ता {A} की ओर जाता है {B} से', 'रास्ता बताने के लिए धन्यवाद {A} {B}', 'क्या {A} के पास कोई अच्छी जगह है {B}'], ['स्टेशन', 'हवाई अड्डा', 'मेट्रो', 'बाजार', 'मंदिर', 'संग्रहालय', 'होटल', 'पार्क', 'शहर', 'बस अड्डा'], ['ट्रेन', 'बस', 'टैक्सी', 'पैदल', 'मेट्रो', 'साइकिल', 'नक्शा', 'टिकट', 'रास्ता', 'द्वार']],
    shop: [['इस {A} की कीमत क्या है {B} में', 'क्या यह {A} आपके पास {B} में है', 'मैं यह {A} लूँगा भुगतान {B} से करूँगा', 'क्या मैं यह {A} देख सकता हूँ {B} में', 'क्या इस {A} पर कोई छूट है {B} पर', 'मैं एक अच्छा {A} ढूँढ रहा हूँ {B}', 'मुझे थैला नहीं चाहिए {A} के लिए {B}', 'क्या मैं यह {A} बदल सकता हूँ {B} से', 'क्या आप यह {A} सुझाते हैं {B} के लिए', 'धन्यवाद मुझे यह {A} बहुत पसंद आया {B}'], ['कपड़ा', 'जूता', 'बैग', 'किताब', 'घड़ी', 'उपहार', 'कीबोर्ड', 'शर्ट', 'टोपी', 'बोतल'], ['बड़ा साइज', 'नीला', 'कार्ड', 'नकद', 'रसीद', 'छूट', 'पैकिंग', 'वारंटी', 'काला', 'सफेद']],
    hotel: [['नमस्ते मैंने {A} बुक किया है {B} पर', 'यहाँ {A} कितने बजे शुरू होता है {B} में', 'क्या मैं अपना {A} रख सकता हूँ {B} पर', 'कृपया कमरे में {A} की मदद कीजिए {B}', 'क्या हमें एक और {A} मिल सकता है {B}', 'इस {A} का पासवर्ड क्या है {B} में', 'क्या {B} के पास कोई {A} है', 'मैं कल के लिए {A} बुक करना चाहता हूँ {B}', 'अच्छी सेवा {A} और {B} के लिए धन्यवाद', 'यहाँ {A} और {B} सब बहुत अच्छा था'], ['कमरा', 'नाश्ता', 'सामान', 'तौलिया', 'वाईफाई', 'चाबी', 'टैक्सी', 'पंखा', 'चेक आउट', 'तकिया'], ['काउंटर', 'लॉबी', 'पहचान पत्र', 'शाम', 'सुबह', 'बिल', 'नक्शा', 'हवाई अड्डा', 'शांत', 'धन्यवाद']],
    daily: [['रोज दस मिनट {A} करने से बढ़ती है {B}', 'आज मैंने {A} पूरा किया अब {B} करूँगा', 'मदद के लिए बहुत धन्यवाद {A} और {B}', 'चलो साथ मिलकर {A} और {B} सीखते हैं', 'बैठक से पहले {A} और {B} देख लेते हैं', 'इस सप्ताह मेरा लक्ष्य है {A} और {B}', 'मैंने {A} और {B} के नोट्स भेज दिए हैं', 'थोड़ा आराम करें {A} और {B} के बीच', 'आज {A} के बारे में बहुत सीखा {B} में', 'आज बहुत अच्छा काम किया {A} और {B}'], ['टाइपिंग', 'शब्दावली', 'रिपोर्ट', 'प्रस्तुति', 'कोडिंग', 'पढ़ाई', 'परियोजना', 'नोट्स', 'भाषा', 'अभ्यास'], ['गति', 'सटीकता', 'कल', 'टीम', 'लक्ष्य', 'परीक्षा', 'बैठक', 'सहजता', 'ध्यान', 'सफलता']]
  },
  th_kedmanee: {
    greet: [['สวัสดี {A} ยินดีที่ได้เจอที่ {B} ครับ', 'อรุณสวัสดิ์ {A} วันนี้ที่ {B} สบายดีไหม', 'ไม่ได้เจอกันนานเลยที่ {B} {A}', 'ยินดีต้อนรับสู่ {B} ขอให้ {A} สนุกครับ', 'ขอบคุณที่มาหาที่ {B} ใน {A} นี้', 'ดีใจที่ได้คุยกันที่ {B} ครับ {A}', 'มาเที่ยว {B} ครั้งแรกหรือเปล่าครับ {A}', 'วันนี้อากาศที่ {B} ดีมากเลย {A}', 'ไว้เจอกันใหม่ที่ {B} นะครับ {A}', 'ผมพักอยู่ใกล้ {B} ยินดีที่ได้รู้จัก {A}'], ['ครับ', 'ทุกคน', 'ตอนเช้า', 'ตอนเย็น', 'วันนี้', 'สุดสัปดาห์', 'เพื่อน', 'วันหยุด', 'สัปดาห์นี้', 'เสมอ'], ['กรุงเทพ', 'เชียงใหม่', 'สวนสาธารณะ', 'ร้านกาแฟ', 'โรงเรียน', 'ออฟฟิศ', 'สถานีรถไฟ', 'พิพิธภัณฑ์', 'ร้านหนังสือ', 'ห้าง']],
    cafe: [['ขอสั่ง {A} แบบ {B} หนึ่งที่ครับ', 'ช่วยเอา {A} กับ {B} มาเสิร์ฟหน่อยครับ', 'ร้านนี้ {A} กับ {B} อร่อยมากเลย', 'สั่งกลับบ้านขอ {A} และ {B} ครับ', 'วันนี้มี {A} ทานคู่กับ {B} ไหมครับ', 'พวกเราขอสองที่ {A} กับ {B} ครับ', 'ผมชอบดื่ม {A} คู่กับ {B} มาก', 'ขอเพิ่ม {A} และ {B} อีกอย่างครับ', 'ขอเก็บเงินค่า {A} และ {B} ด้วยครับ', 'ขอบคุณมากครับสำหรับ {A} และ {B}'], ['กาแฟเย็น', 'ชาไทย', 'น้ำเปล่า', 'ผัดไทย', 'ข้าวผัด', 'ต้มยำ', 'ชานมไข่มุก', 'ขนมปัง', 'น้ำส้ม', 'เค้ก'], ['หวานน้อย', 'ไม่ใส่น้ำตาล', 'ร้อน', 'เย็น', 'ใส่นม', 'ไม่เผ็ด', 'พิเศษ', 'กลับบ้าน', 'แก้วใหญ่', 'ขอบคุณ']],
    trip: [['ขอโทษครับไป {A} ด้วย {B} ทางไหนครับ', 'จากที่นี่ไป {A} โดย {B} ใช้เวลานานไหม', 'สายนี้ผ่าน {A} ไหมครับผมจะไป {B}', 'ซื้อตั๋วไป {A} สำหรับ {B} ได้ที่ไหนครับ', 'ไปถึง {A} โดยใช้ {B} ได้ไหมครับ', 'เที่ยวสุดท้ายของ {B} ไป {A} กี่โมงครับ', 'ช่วยชี้ {A} ในแผนที่สำหรับ {B} หน่อยครับ', 'ต้องออกประตูไหนเพื่อไป {A} ที่ {B}', 'ขอบคุณที่บอกทางไป {A} ด้วย {B} ครับ', 'แถว {A} มีที่เที่ยวสวยไหมครับ {B}'], ['สถานีรถไฟฟ้า', 'สนามบิน', 'ตลาดกลางคืน', 'ตัวเมือง', 'พิพิธภัณฑ์', 'ทะเล', 'โรงแรม', 'วัด', 'สวน', 'ท่าเรือ'], ['รถไฟฟ้า', 'รถเมล์', 'แท็กซี่', 'เดินเท้า', 'เรือ', 'จักรยาน', 'แผนที่', 'ตั๋ว', 'สาย', 'ทางออก']],
    shop: [['ชิ้นนี้ {A} ราคาเท่าไรครับมี {B} ไหม', 'มีสินค้า {A} แบบ {B} หรือเปล่าครับ', 'ผมเอา {A} นี้ครับจ่ายด้วย {B} ได้ไหม', 'ขอลองดู {A} ขนาด {B} หน่อยได้ไหมครับ', 'สินค้า {A} นี้มีส่วนลด {B} ไหมครับ', 'กำลังมองหา {A} สวยๆ สี {B} ครับ', 'ไม่รับถุงครับสำหรับ {A} ขอบคุณ {B}', 'ถ้าไม่พอดีเปลี่ยน {A} ด้วย {B} ได้ไหม', 'แนะนำรุ่นไหนดีครับระหว่าง {A} กับ {B}', 'ขอบคุณครับชอบ {A} แบบ {B} มากเลย'], ['เสื้อ', 'รองเท้า', 'กระเป๋า', 'หนังสือ', 'นาฬิกา', 'ของฝาก', 'คีย์บอร์ด', 'กางเกง', 'หมวก', 'ขวดน้ำ'], ['ไซส์กลาง', 'สีน้ำเงิน', 'บัตรเครดิต', 'เงินสด', 'ใบเสร็จ', 'ส่วนลด', 'ห่อของขวัญ', 'รับประกัน', 'สีดำ', 'สีขาว']],
    hotel: [['สวัสดีครับจอง {A} ไว้ที่ {B} ครับ', 'บริการ {A} เริ่มกี่โมงครับที่ {B}', 'ขอฝาก {A} ไว้ที่ {B} ถึงเย็นได้ไหม', 'ช่วยดูเรื่อง {A} ในห้อง {B} หน่อยครับ', 'ขอเพิ่ม {A} อีกหนึ่งชุดสำหรับ {B} ครับ', 'รหัสผ่านของ {A} ที่ {B} คืออะไรครับ', 'แถว {B} มีร้าน {A} ใกล้ๆ ไหมครับ', 'พรุ่งนี้อยากจอง {A} ที่ {B} ครับ', 'ขอบคุณมากครับทั้ง {A} และ {B} ดีมาก', 'พักสบายมากครับประทับใจ {A} และ {B}'], ['ห้องพัก', 'อาหารเช้า', 'กระเป๋า', 'ผ้าเช็ดตัว', 'ไวไฟ', 'คีย์การ์ด', 'แท็กซี่', 'แอร์', 'เช็คเอาท์', 'หมอน'], ['เคาน์เตอร์', 'ล็อบบี้', 'พาสปอร์ต', 'ตอนเย็น', 'ตอนเช้า', 'ใบเสร็จ', 'แผนที่', 'สนามบิน', 'เงียบสงบ', 'ขอบคุณ']],
    daily: [['ฝึกวันละสิบนาทีเรื่อง {A} ช่วยเพิ่ม {B}', 'วันนี้ทำ {A} เสร็จแล้วต่อไปทำ {B}', 'ขอบคุณมากที่ช่วยเรื่อง {A} และ {B}', 'มาฝึกด้วยกันเรื่อง {A} กับ {B} ไหม', 'ก่อนประชุมเรามาตรวจ {A} และ {B} กัน', 'เป้าหมายสัปดาห์นี้คือเก่ง {A} และ {B}', 'ส่งสรุปเรื่อง {A} และ {B} ให้แล้วนะ', 'พักดื่มน้ำสักครู่ระหว่าง {A} และ {B}', 'ได้เรียนรู้เยอะมากเรื่อง {A} จาก {B}', 'วันนี้เก่งมากทุกคนพรุ่งนี้ลุย {A} และ {B}'], ['พิมพ์สัมผัส', 'คำศัพท์', 'รายงาน', 'นำเสนอ', 'เขียนโค้ด', 'อ่านหนังสือ', 'โปรเจกต์', 'สรุปงาน', 'ภาษา', 'ฝึกซ้อม'], ['ความเร็ว', 'ความแม่นยำ', 'พรุ่งนี้', 'ทีมงาน', 'เป้าหมาย', 'การสอบ', 'ประชุม', 'ความคล่อง', 'สมาธิ', 'ความสำเร็จ']]
  }
};

const _travelPhrasesCache = {};

function getTravelPhrasesForLayout(layoutId, cat) {
  const normKb = (layoutId === 'pt_br') ? 'pt_qwerty' : layoutId;
  if (!_travelPhrasesCache[normKb]) {
    const base = (TRAVEL_PHRASES_DB[normKb] || TRAVEL_PHRASES_DB.en_qwerty || []).slice();
    const cats = ['greet', 'cafe', 'trip', 'shop', 'hotel', 'daily'];
    const byCat = { greet: [], cafe: [], trip: [], shop: [], hotel: [], daily: [] };
    const seen = new Set();
    base.forEach(item => {
      if (byCat[item.cat] && !seen.has(item.text)) {
        seen.add(item.text);
        byCat[item.cat].push(item);
      }
    });

    const richSpec = PHRASE_MATRIX_BY_KB[normKb];
    const seedSpec = GLOBAL_PHRASE_SEEDS[normKb];
    const extraSpec = EXTRA_KB_SLOTS[normKb];
    const catZhMap = { greet: '打招呼與自我介紹', cafe: '咖啡廳與餐廳點餐', trip: '旅遊問路與交通', shop: '購物與結帳', hotel: '飯店與緊急求助', daily: '日常生活與校園職場' };
    const catEnMap = { greet: 'Greetings', cafe: 'Cafe & Dining', trip: 'Travel & Transit', shop: 'Shopping', hotel: 'Hotel & Help', daily: 'Daily & Work' };

    cats.forEach(c => {
      const targetList = byCat[c];
      if (richSpec && richSpec[c]) {
        const { tpl, A, B } = richSpec[c];
        for (let i = 0; i < A.length && targetList.length < 100; i++) {
          for (let j = 0; j < tpl.length && targetList.length < 100; j++) {
            const bVal = B[(i + j) % B.length];
            const aVal = A[i];
            const txt = tpl[j][0].replace(/\{A\}/g, aVal).replace(/\{B\}/g, bVal);
            if (!seen.has(txt)) {
              seen.add(txt);
              targetList.push({
                cat: c,
                text: txt,
                zh: tpl[j][1].replace(/\{A\}/g, aVal).replace(/\{B\}/g, bVal),
                en: tpl[j][2].replace(/\{A\}/g, aVal).replace(/\{B\}/g, bVal)
              });
            }
          }
        }
      } else if ((seedSpec && seedSpec[c]) || (extraSpec && extraSpec[c])) {
        const tpls = seedSpec ? seedSpec[c].t : extraSpec[c][0];
        const A = seedSpec ? seedSpec[c].A : extraSpec[c][1];
        const B = seedSpec ? seedSpec[c].B : extraSpec[c][2];
        for (let i = 0; i < A.length && targetList.length < 100; i++) {
          for (let j = 0; j < tpls.length && targetList.length < 100; j++) {
            const bVal = B[(i + j) % B.length];
            const aVal = A[i];
            const txt = tpls[j].replace(/\{A\}/g, aVal).replace(/\{B\}/g, bVal);
            if (!seen.has(txt)) {
              seen.add(txt);
              targetList.push({
                cat: c,
                text: txt,
                zh: `${catZhMap[c]} · ${aVal} / ${bVal}`,
                en: `${catEnMap[c]} · ${aVal} / ${bVal}`
              });
            }
          }
        }
      }
    });

    // 交錯合併為 all 清單，讓「全部情境」順序連打時能輪流體驗 6 大場景
    const allList = [];
    for (let k = 0; k < 100; k++) {
      cats.forEach(c => { if (byCat[c][k]) allList.push(byCat[c][k]); });
    }
    _travelPhrasesCache[normKb] = { all: allList, ...byCat };
  }
  const bucket = _travelPhrasesCache[normKb];
  return (cat && bucket[cat]) ? bucket[cat] : bucket.all;
}
