// =============================================================================
// 17x17 跨語言詞彙釋義矩陣 (Cross-Language Word Gloss Matrix)
// 透過英文概念樞紐，即時將任一練習鍵盤的詞彙對應到 17 種目標釋義語言。
// 開放語料來源：專案自建核心詞庫 + Facebook Research MUSE Bilingual Dictionaries (CC BY-NC 4.0)
// =============================================================================

const GLOSS_TARGET_LANGS = ["zh-TW","zh-CN","ja","ko","es","pt","id","vi","de","it","fr","tr","ru","ar","hi","th"];

const GLOSS_MATRIX_RAW = `you	你	你	あなた	너	tu	tu	anda	các	ihr	te	vous	sen	тебя	انت	आपको	เจ้า
the	這個/那				el	os	the	the	die	il	le			ال		เดอะ
to	到/向															
it	它															
and	和	而且	そして	그리고	y		dan	và	sowie	e	et	ve	и	وال	और	และ
that	那個	那個			eso	essa	itu	thế	dass	che	que	bu	это	هذا	उस	นั้น
of	的															
in	在裡面															
what	什麼				qué		apa	gì	welche	cosa	quoi	ne	что	ما	क्या	อะไร
we	我們															
me	我															
this	這個	這	この	이거	este	este	ini	này	dieser	questo	ceci	bu	это	هذا	ये	นี้
he	他															
for	為了		for		para	por	untuk	cho	für	per	pour	icin	для	لاجل	लिये	สำหรับ
my	我的															
on	在上面															
have	有				tener	tenha	telah	có	haben	hanno	avoir		иметь	عندي		มี
your	你的	你的			tus	seu	your	của	ihre		votre	sizin	твоя	تك	आपकी	
do	做														करना	ทำ
no	不/沒有		いいえ													
not	不		not	아님	no	não	bukan	không	nicht	non	non	olmaz	не	ليس	नही	ไม่
be	是/成為															
know	知道				conozca	conheça	tau	biết	weiß	know	connaitre	bil	знай	اعلم	जानिये	รู้
can	可以		can		pueden	pode	dapat		kann	possono	peuvent	can	может	يستطيع		สามารถ
with	和/用			함께	con	com	dengan	với	mit	con	avec	ile	с	مع	साथ	ด้วย
but	但是	但	でも	그런데	sino	mas	tapi	nhưng	doch	ma	mais	ama	но	لكن	परन्तु	แต่
all	全部	全部	すべて	모두	todas	todas	aii	hết	alle	tutto	toute	hepsini	всем	كلهم	सभी	ทั้งหมด
so	所以															
just	只是/剛剛	只是	ちょうど	단지	solo	só	cuma	chỉ	gerade	solo	simplement	sadece	просто	مجرد	सिर्फ	แค่
there	那裡		そこ	거기	allí	ai	ada	kia	dort	lì	là	orada	там	هناك	वहाँ	มี
here	這裡	這裡	ここ	여기	aquí	aqui	disini	đây	hierher	qui	ici	burada	здесь	هنا	यहां	
they	他們	她們		그들이	ellos	eles	mereka	quất	sie	loro	elles	onlar	они	هم	उन्होंने	
like	喜歡/像	讚	すき		gustar	curta	suka	như	mögen	come	comme	beğen	нравится	مثل	जैसे	ชอบ
get	得到	獲取	ゲット	받기	conseguir	apanha	dapatkan	lấy	holen	ottenere	obtenez	al	получить	احصل	पाएँ	รับ
she	她	她	彼女	그녀	ella	ela	she	cổ	sie	lei	elle		она	انها	वो	หล่อน
go	去		行く	가다											जाना	ไป
if	如果															
right	對/右邊	右		오른쪽	derecho	certo	kanan	phải	rechte	destro	droite	doğru	правильно	صح	सही	ขวา
out	出去	出局	アウト	아웃	fuera	fora	keluar	ra	aus	fuori	sortir	dışarı	аут	اخرج	बाहर	ออก
about	關於	關於	について	소개	acerca	sobre	tentang	khoảng	über	circa		hakkında	о	حول	परिचय	เรื่อง
up	向上															
at	在															
him	他		him	그를	él	ele	nya		er	lui	lui	onu	его	له	उससे	เขา
now	現在	現在	いま	지금	ahora	agora	sekarang	giờ	nun	adesso	désormais	şimdi	сейчас	الان	अब	
come	來		来る	오다	ven	vem	datang	đến	komme	vieni	viens	gelin	приходите	تعالي	आना	มา
well	很好		まあ		pues	bem	nah	chà	nun	bene	bien		ну	حسنا	कुआँ	เอ้อ
her	她的	她的		그녀	ella	dela	nya	cổ	ihr	her	her	onun	ее	لها	उसे	
how	如何	如何	how	어떻게	cómo	como	bagaimana	bao	wie	come	comment	nasil	как	ازاي	केसे	วิธี
yeah	是				si	sim	ya		ja	sì	ouais	evet	ага	اجل	हाँ	ใช่
will	意志	將	ウィル		voluntad	vontade	akan	sẽ	werden	testamento	volonté	will	воля	ويل	करेंगे	พิน
want	想要	想要	欲しい		quieres	quer	ingin	muon	will	vuoi	veulent	istiyorum	хотеть	اريد		อยาก
think	想/認為		考える	생각하기	piensen	pense	berpikir	nghĩ	denk	pensare	pense	düşün	думайте	فكر	सोचना	คิด
as	作為/像															
see	看見	見	見る	보다	véase	veja	lihat	xem	sehen	vedere	consultez	gör	видишь	شاهد	देखना	เห็น
good	好的		良い	좋다	bueno	boa	bagus	tốt	guten	buona	bons	güzel	хорош	خير	अच्छा	ดี
who	誰	誰	who	who	oms	oms	siapa	ai	wem	chi	qui	kimler	кто	من	जिसने	ผู้
why	為什麼	為何	なぜ		porqué	porque	kenapa	sao	weswegen	perchè	pourquoi	neden	зачем	ليش	क्यूँ	ทำไม
from	從	來自	から	출신	de	do	dari	khỏi	vom	dal	du	from	от	من	से	จาก
let	讓	讓	レット		dejemos	deixe	biarkan	để	lassen	let	let		пусть	فل		
his	他的	他的	his	그의	sus	seu	nya	ngành	seinem	suo	sa	onunki	его	ده	उसकी	
yes	是的		はい	예스	si	sim	ya	vâng	jawohl	si	oui	evet	да	حاضر	हां	ใช่
when	何時	當	いつ	언제쯤	cuándo	quando	kapan	khi	wenn	quando	lorsque		когда	حين	कब	เมื่อไร
time	時間	時光	時間	시간	hora	hora	kali	gian	zeit	tempo	temps	zaman	время	وقت	समय	เวลา
an	一															
okay	好		大丈夫	알겠습니다	okey	ok	okey	ok	ok	ok	ok	tamam	ок	حسن	ठीक	โอเค
back	回來/背	背	戻る	다시	volver	costas	kembali		zurück	schiena	dos	geri	назад	الظهر	पीछे	กลับ
look	看		ルック	표정	mirad	olhe	lihat	xem	schau	guarda	regardez	bak	посмотри	نظرة	देखो	ดู
us	我們															
them	他們			그들	ellas	eles	mereka	cói	ihnen	loro	eux	onlar	их	هم	उनसे	
where	哪裡		どこ	어디서	donde	aonde	mana	đâu	wo	dove	oú	nereye	где	اين	कहाँ	ที่ไหน
take	拿/帶		take	take	tomar	pega	ambil	lấy	nehmen	prendi	prend	al	возьми	خذ	लें	เอา
then	然後	那	それから	그렇다면	luego	então	lalu	rồi	dann	allora	ensuite	öyleyse	тогда	اذن	फिर	งั้น
or	或者															
our	我們的			우리의	nuestra	nossa	our	plr	unser		notre	bizim	наши		हमारा	
tell	告訴				decir	conte	beritahu	nói	sag	racconta		söyle	рассказать	اخبر	बताओ	บอก
really	實際上		本当に	정말로	realmente	realmente	sungguh	thực	echt	veramente	vraiment	gercekten	реально	حقا	सचमुच	จริงๆ
man	男人	人	男性	남자	hombre	pá	pria	người	mensch	uomo	mec	insan	чел	رجل	आदमी	มนุษย์
some	一些	一些	いくつか	일부	algunas	alguns	beberapa	cầy	einige	alcune	certains	bazı	некоторых	البعض	कुछ	บาง
say	說	說	セイ	say	dí	dizer	katakan	nói	sagen	dite	dites	söyle	скажи	قل	कहें	กล่าว
by	藉由															
need	需要	需求	ニーズ		necesitar	preciso	membutuhkan	cần	bedarf	bisogno	nécessité	ihtiyaç	нужно	حاجة		ต้องการ
something	某事			무엇인가	algo	algo	sesuatu		sowas	qualcosa	quelquechose	birşeyler		شيء	कुछ	
too	也	太	too		también	também	terlalu	quá	zu	troppo	trop		слишком	ايضا	भी	
more	更多	多	もっと	기타	más	mais	selengkapnya	thêm	weiteres	altro	davantage	daha	более	المزيد	ज्यादा	อื่นๆ
way	路		ウェイ	웨이팅	manera	maneira	way	đường	weise	modo	façon	şekilde	путь	طريقه	तरीका	ทาง
down	向下的	往下	ダウン	다운	abajo	down	turun	xuống	hinunter	giù	descendre	aşağıya	вниз	اسفل	नीचे	ลง
make	製作		作る	만들다	hacer	faça	buat	pha	mache	make	faites	yap	сделать	جعل	बनाओ	ทำให้
very	真正的	非常		아주	muy	muito	sangat	cực	sehr	molto	très	cok	очень	جدا	बहुत	มาก
never	從不	從未		절대	nunca	nunca	pernah	bao	niemals	mai	jamais	asla	никогда	ابدا		
only	唯一的	只	のみ	단발	únicamente	só	saja	chỉ	einzige	solo	seul	yalnızca	только	فقط	केवल	เท่านั้น
people	人	人	ピープル	국민	pueblo	pessoas	rakyat	người	leute	gente	gens	halk	народ	اشخاص	लोग	ประชาชน
over	結束		オーバー		over	over	over	qua	vorbei	oltre		üzeri	над			จบ
because	因為	因為	なぜなら	왜냐면	porque	porque	karena	vì	weil	perchè	parce	cünkü		لان	क्योंकि	เพราะ
little	一點點	小	リトル	리틀	poco	pequeno	kecil	nhỏ	kleiner	piccolo	petit	minik	маленький	الصغير	छोटे	
please	請	請		부탁합니다	favor		harap	xin	bitte		veuillez	lütfen	пожалуйста	ارجوكم	प्लीज	
love	愛	戀愛	ラヴ	사랑	amor	amor	rpp	yêu	lieben	amore	aime	ask	любить	العشق	प्रेम	รัก
mean	低劣的		平均	평균	mean	média	maksud		mittlere					يعني	मतलब	
sorry	抱歉			미안	perdon	desculpa	maaf		entschuldige	scusate	désolé	üzgünüm	прости	اسف		เสียใจ
give	彈性		与える	give	dar	dê	memberi	đưa	geben	dare	donner	ver	отдать	اعطاء	दे	ให้
off	關著的	關	オフ	끄기	apagado	off	nonaktif	tắt	ab	spento	hors	izin	офф	قبالة	बन्द	ปิด
am	be的單數第一															
thank	感謝				gracias	agradecer	thank	thank	danke		remercier	teşekkür		شكر		ขอบคุณ
any	任何的	任何	any		cualquier	qualquer	setiap	any	jedes	qualsiasi		herhangi	любой	اي	कोई	ใดๆ
even	平坦的	甚至	偶数	심지어	hasta		genap	chính	überhaupt	perfino	meme	bile	даже	حتى	सम	แม้น
much	大量			많이	mucho	muito	banyak	nhiều	vieles	molto	beaucoup	çok	многое	ماتش		มากมาย
sure	確信		シュア		claro	claro	pasti		klar	certo	sûre	tabi	уверен	طبعا	पक्का	
thing	事物				cosa	coisa	hal	điều	ding	thing	truc	şey	вещь	الشيء	बात	
these	這些	這些	これらの		éstas	estes		những	diesen	queste	ces	bunlar	эти	هؤلاء	ये	
help	幫忙	幫助	ヘルプ	돕다	ayuda	socorro	bantu	cứu	helfen	aiutare	aidez	yardım	помогите	المساعدة	मदद	ช่วย
first	首先	首先	ファースト	우선	primera	primeira	pertama	trước	erste	primi	première	öncelikle	первый	اول	प्रथम	ก่อน
into	進入...之內				into	into	into	thấu		into		içine				
anything	任何事		何でも	무엇이든			apapun		irgendetwas							
still	蒸餾室	仍然	スティル	아직도	todavia	ainda	masih	côn	noch	ancora	encore	hala		لسه	स्टिल	ยัง
find	發現	找到	find	찾기	encontrar	encontrar	temukan	tìm	findet	trovate	trouver	bulmak	найдите	جد	ढूंढें	หา
life	生活	生命	生活	생명	vida	vida	kehidupan	đời	leben	vita	vie	hayat	жизнь	الحياة	जीवन	ชีวิต
nothing	無			아무것도	nada	nada	noth		nix	nulla	rien	hiçbirşey	ничего	لاشيء		
sir	先生	先生	サー	선생님	senor	senhor	pak	sếp	herr	signore	messire	efendim	сэр	سير	श्रीमान	เซอร์
day	天	日	一日	하루	día	dia	siang	ngày	tage	giornata	journée	gündüz	день	اليوم	दिन	วัน
work	工作	工作	仕事	퇴근	trabajo	trabalhos	pekerjaan		arbeiten	lavoro	travaux	çalış	работа	العمل	काम	งาน
their	他們的			그들의	sus	suas		nhị	ihre	loro	leur	onların	их		उनकी	
again	再一次	再次	再び	다시	nuevamente	novamente	lagi	lại	wieder	ancora	encore	yine	опять	مجددا		อีก
maybe	也許	或許	たぶん	아마도	quizas	talvez	mungkin		möglicherweise	forse		belki	может	لربما	शायद	บางที
must	必須	必須			deben	mosto	harus	phải	muss	devono	doit		должен	لازم	जरूर	ต้อง
before	在...之前	以前	以前	이전	antes	antes	sebelum	trước	zuvor	prima	auparavant	önceki	до	قبل	पहले	ก่อน
other	其他的	其他	その他	기타	otras	outro	lain	khác	sonstiges	altro	autre	diğer	другой	اخرى	अन्य	อื่นๆ
wait	等待	等待	待つ	기다린다	espere	espera	tunggu	khoan	warte	aspetta	attendre	bekleyin		الانتظار	रुको	รอ
stop	停止	停止	停止	중지	parada	parar	berhenti	dừng	stopp	fermo	arrêt	dur	остановить	وقف	रोकें	หยุด
call	呼叫	致電	通話	통화	llamada	chamada	telepon	gọi	aufruf	chiamare	appeler	ara	звоните	اتصل	काल	โทร
after	在...之後	後	アフター		despues	após	sesudah	theo	danach	dopo	apres	sonrası	после	بعدما	बाद	หลัง
talk	談話	聊	トーク	talk	hablar	conversar	bicaralah	nói	vortrag	parlare	parler	konuş	поговорить	كلام	बात	คุย
away	離去		アウェイ		lejos	away	jauh	xa	weg	via	loin	uzakta	подальше	بعيدا	दूर	ห่าง
than	比		より		than	than	daripada	hơn		than			чем			กว่า
thought	想法	思想	思考	생각	pensamiento	pensei	pikir	nghĩ	gedanken	pensavi	réfléchi	düşünce	мысль	اعتقدت	विचार	คิด
home	家	首頁	自宅	집	hogar	casa	rumah	nhà	startseite	casa	maison	yuva	дом	المنزل	मुखपृष्ठ	บ้าน
night	夜	夜晚	よる	밤에	nocturno	noite	malam	đêm	übernachtung	notte	soirée	gece	ночи	ليلا	रात	กลางคืน
put	放		put		pon	colocar	menempatkan	chua	setzen	metti	mis	koy	поставить	ضع		วาง
great	大的	棒	グレート		grandioso	ótima	besar	tuyệt	toll	bravissimo	super	harika	здорово	عظيم	महान	เยี่ยม
those	那些	那些	それら		esas	essas		những		quelli	ceux	bunlar	те	هؤلاء		
last	最後的	上次	最終	마지막	último	último	terakhir	cuối	letzte	ultima	dernier	sonuncusu	последние	الاخيرة	अंतिम	สุดท้าย
better	較好的	更好	ベター		mejores	melhor	better		besser	migliore	meilleures		лучше	احسن	बेहतर	
everything	每件事物	一切都	すべて		todo	tudo	semuanya	hết	alles	tutto	tout	herşey	все		सबकुछ	
new	新的	新	あたらしい		nuevo	novo	baru	mới	neuer	novità	nouveau	yeni	новые	جديد	नया	ใหม่
always	總是	始終	常に	항상	siempre	sempre	selalu	luôn	stets	sempre	tjrs	daima	всегда	دايما	हमेशा	มัก
keep	生計		キープ	유지	mantener	mantenha	keep	giữ	bewahren	tieni	maintenir	devam		احتفظ	रखें	เก็บ
long	長的	久	ながい		largos	longa	lama	lâu	lang	lungo	longues	uzun	длинный	لونغ	लंबी	ยาว
leave	許可	休假	離れる	떠나	dejar	deixe	tinggalkan	bỏ	verlassen	lasciare	congés	terk	оставьте	غادر	छोड़ें	ทิ้ง
money	金錢	金錢	お金	머니	dinero	dinheiro	uang	tiền	geld	denaro	monnaie	para	деньги	فلوس	पैसा	เงิน
around	包圍	圍繞著		주위	alrededor		seputar	khoảng	um	intorno	autour	çevresinde	вокруг	حو		รอบๆ
name	名字	名字	名前	이름	nombre	nome	nama	tên	namen	denominazione	nommer	adınız	имя	اسم	नाम	ชื่อ
place	地方	地方	場所	장소	lugar	lugar	tempatkan	nơi	ort	posto	endroit	yer	место	مكان	जगह	
ever	曾經		ever		ever	nunca	pernah	từng	jemals	ever	jamais	hic			कभी	เคย
feel	感覺	感受	感じる	기분	sentir	sentir	merasa		fühlen	sentire	sentir	hissediyorum	чувствовать	تحس	महसूस	รู้สึก
father	父親	父親	父親	아버지	padre	pai	ayah	cha	vater	padre	pére	baba	отче	الاب	पिता	พ่อ
guy	家夥	guy	ガイ		guy	guy	cowok	khứa	kerl	guy	mec	adam	гай	غاي		กาย
old	以前	老	ふるい	늙은	viejo	antiga	tua	cũ	alten	antico	ancienne	eski	старая	قديمه	पुराना	เก่า
which	哪一個			어느	cuáles	qual		mà	welches	che	lesquels	hangi	которое	ايهما	जिससे	ซึ่ง
big	大的	大	おおきい		grande	grande	besar	lớn	großen	grosso	gros	buyuk	большая	الكبير	बड़ा	ใหญ่
lot	運氣		ロット		lote	lote	lot	lot	viel	lotto	lot	lut	лота	لوط		
hello	你好	你好	こんにちは	안녕	hola	olá	hallo	alo	hallo	ciao	bonjour	merhaba	привет	الو	नमस्ते	สวัสดี
nice	美好的	很好	ナイス	나이스	agradable	boa	nice	đẹp	hübsche	bello	sympa	guzel	приятно	حلو	नाइस	สวย
believe	相信		信じる	믿기	creer	acredita	percaya	tin	glaube	credete	croyez	inan	поверить	اصدق	विश्वास	เชื่อ
girl	女孩	女生	ガール	소녀	niña	menina	cewe	gái	mädchen	ragazza	fille	kız	девочка	فتاة	लडकी	สาว
someone	有人	某人	誰か	누군가	alguien	alguém	seseorang		irgendjemand	qualcuno	someone	biri		شخص	किसी	
fine	罰款			미세먼지	bien		halus	ổn	geldstrafe	bene	amende	iyi		الغرامة	जुर्माना	สบาย
kind	種類	善良	親切	친절한	amable	gentil	jenis		freundlich	gentili	aimable	kibar	добрая	نوع	प्रकार	ชนิด
house	房子	屋	ハウス	하우스	casa	casa	rumah	ốc	haus	casa	maison	ev	дом	المنزل	घर	บ้าน
every	每一	每個		꼴찌	cada	cada	setiap	mỗi	jedes	ogni	chaque	her	каждая		हर	ทุกๆ
ok	好															
through	穿越	透過	スルー	통해	mediante	através	melalui	qua	durch	attraverso	via	aracılığıyla	сквозь	عبر		ผ่าน
being	存在	蜂	being	벌벌	estar	sendo	menjadi	ong	wesen	essendo	etre	olmak	пчела	كونك	होने	การ
course	課程	課程	コース	코스	rumbo	curso	kursus	hải	natürlich	corso	cours	rota	курс		पाठ्यक्रम	หลักสูตร
stay	停留	留	滞在	머무르지	quédate	ficar	tetap	stay	aufenthalt	soggiorno	reste	kalın	остаться	ابقي	रहें	อยู่
left	左邊的	左側	左側	좌파	izquierda	esquerdo	kiri	trái	linke	sinistro	gauche	soldaki	левой	اليسار	बायां	ซ้าย
enough	充足		十分	충분해	suficiente	suficiente	cukup	đủ	reicht	abbastanza	suffisamment	yeter	хватит	كفاية	काफी	พอ
may	五月	梅	メイ		mayo	maio	mei	may	mai	maggio	mai	mayis	мая	قد	मई	พฤษภาคม
mother	母親	母后	おかあさん	엄마	madre	mãe	ibu	mẹ	muttertag	madre	mère	anne	мать	ام	माँ	แม่
wrong	錯誤的	錯誤		잘못된	equivocado	errado	salah	sai	falschen	errata	faux	yanlis	неправильный	الخطا	गलत	ธรรม
world	世界	世界	せかい	월드	mundial	mundo	dunia	giới	welt	mondo	monde	dünya	мир	عالم	दुनिया	เวิลด์
bad	壞的	壞	バッド	나쁜	malas	ruim	buruk	xấu	böse	cattiva	méchant	kötü	плохо	سيئة	खराब	แย่
today	今天	今日	きょう	오늘	hoy	hj	today	nay	heutige	oggi	hui	bugün	сегодня	اليوم	आज	วันนี้
listen	聽	聽著	聞く	듣다	escuchen	ouça	mendengarkan		hört	ascoltate	ecouter	dinle	слушайте	اسمع	सुनना	ฟัง
another	另外的			또다른	otro	outro	another	khác		another	another		другой	اخر		
understand	理解			이해	entienda	entende	pahamilah	hiểu	verstehen	capire	comprenez	anlıyor	пойми	افهم	समझना	เข้าใจ
hear	聽到			듣기	escuche	ouvir	mendengar	thuộc	hört	udire	entendez	duyuyor	слышать	يسمع	सुन	ได้ยิน
remember	記得	記住	remember	기억해	recuerdas	lembrar	ingat	nhớ	merken	ricordate	mémoriser	unutma	помним	اتذكر	याद	จำ
ask	問	問	尋ねる		preguntar	pergunte	tanya	bảo	frag	chiedi	demander	sor	спроси	اسال	पूछें	ถาม
own	自己的		own	소유	propio	própria	sendiri	chính	eigenes	propria	propres	kendi	собственная	امتلك	अपनी	
same	相同的	相同	同じ	같은	mismo	mesma	same	cùng	gleiche	stesso	pareil	aynısından		نفس	समान	เดียวกัน
show	顯示	展示	ショー	표시	espectáculo	mostra	tunjukkan	xem	zeigen	spettacolo	afficher	şov	показывать	اظهار	दिखाओ	โชว์
else	別的		else				else		anderes			başka				
found	建立	找到		찾았다	encontrada	encontrada	menemukan		gefunden	trovata	trouvée	bulunmuş	найдена	وجد	मिली	พบ
next	下一個	下一步	next	다음	proxima	seguinte	selanjutnya	kế	nächstes	prossimo	prochain	sonraki	далее	التالية	अगला	
care	小心	護理	ケア	케어	cuidados	cuidados	peduli	care	betreuung	cura	soins	bakım	ухода	اهتم	केयर	แคร์
car	汽車	車	くるま	자동차	coche	carro	mobil	xe	mietwagen	auto	voitures	araba	машину	السيارة	गाड़ी	รถ
son	兒子	兒子	息子	아들	hijo	filho	nak	trai	sohn	figlio	fils	oğul	сынок	ابن	बेटा	ลูก
try	嘗試	嘗試	試す		pruebe	tenta	coba	thử	probieren	provate	essaie	deneyin	попробуй	حاول	कोशिश	ลอง
woman	女人	女人	女性	여인	mujer	mulher	wanita	nữ	weib	donna	femme	kadin	женщину	امراة	औरत	หญิง
many	多數	許多	多数	많은	muchas	muitos	banyak	nhiều	viele	molte	nombreux	birçok	многих	كثير	कई	หลาย
mind	思想	頭腦	マインド	마음	mente	mente	pikiran	phiền	verstand	mente	esprit	zihin	разум	البال	मन	มายด์
friend	朋友	朋友	友達	친구	amigo	amigo	teman	bạn	freundin	amica	ami	arkadaşım	друг	صديق	दोस्त	เพื่อน
best	最好的	最好	最高	최고	mejores	melhor	terbaik	nhất	besten	migliore	meilleure	best	лучшие	اطيب	बेस्ट	
morning	早晨	早晨	あさ	아침	mañana	manhã	pagi	sáng	vormittags	mattinata	matin	sabah	утро	الصباح	सुबह	เช้า
boy	男孩	男孩	男の子	소년	muchacho	garoto	bocah	trai	jungen	maschietto	garçon	çocuk	мальчик	ولد	छोरा	บอย
together	一起	在一起	together	함께	juntos	juntos	bareng		zusammen	insieme	ensemble	beraber	вместе	سويا	साथ	
yourself	你自己						diri		selber			kendiniz	себя	بنفسك		
job	工作	工作	職業	직업	empleo	emprego	tugas	nghề	job	giobbe		eyüp	работа	الوظيفة	नौकरी	งาน
saw	鋸子	鋸		쏘우	vi	viu	gergaji	cưa	säge	sega	scie	testere	пила	راى	देखा	เห็น
family	家庭	家人	家族	가족	familia	família	keluarga	đình	familien	familiari	familiale	ailesi	семья	عائلي	परिवार	ครอบครัว
real	真的	真實	本物	진짜	reales	verdadeiro	nyata	thực	echte	reali	réel	gercek	настоящий	ريال	असली	จริง
without	沒有		なし	without	sin	sem	tanpa		ohne	senza	sans	olmadan	без	بدون	बिना	
baby	嬰孩	嬰兒	ベイビー	베이비	bebe	nenê	sayang	bé	schatz	piccola	bébé	yavrum	ребёнок	حبيبي		ทารก
room	房間	房間	へや		cuarto	sala	ruang	phòng	raum	camera	salle	oda	комната	غرفة	कमरा	ห้อง
already	已經	已經	すでに	이미	ya	já	sudah	đã	schon	già	déja	çoktan	уже			
move	移動	動	ムーブ	움직여	moverse	mover	pindah	dời	bewegen	sposta	déménagement	hareket	двигаться	التحرك	चाल	เลื่อน
most	最多	最多		대부분의	most	most	kebanyakan		meist	most	most	çoğu	большинство	معظم	अधिकांश	ที่สุด
live	活的	活	ライブ	생방송	viva	viva	jalani	sống	leben	vivi	vivant	yaşa	живи	تعيش	लाइव	สด
miss	失誤	小姐	ミス	그리워	señorita	saudades	nona	nhớ	vermisse	manca	mademoiselle	hanım	мисс	مشتاق	मिस	คิดถึง
both	兩者的		両方	둘다	ambos	ambos	berdua		sowohl	entrambi	both	ikisi	оба	كلاهما	दोनों	ทั้ง
once	一次	一次	一度	한번	once	outrora	sekali		einst	once	jadis		однажды	مرة	एकबार	
ready	預備好的狀態			준비	listos	pronto	siap		bereit	pronto	prête	hazır	готово	مستعد	तैयार	พร้อม
head	頭	頭	ヘッド	헤드	cabezal	cabeça	kepala	đầu	kopf	testa	tête	baş	головка	راسي	सिर	หัว
used	使用過的	使用	使う	사용함	utilizada	utilizada	digunakan	phơi	gebraucht	utilizzata	utilisées	kullanılan	используется	استعمل	प्रयुक्त	ใช้
idea	主意		アイデア	아이디어	idea	idéia	gagasan		idee	idea	idée	fikri	идея	فكره	आईडिया	
hold	把握		ホールド		aguanta	segure	tahan	giữ	halten	hold	tenir	tutun	держать		पकड़ो	ถือ
happy	快樂	開心	うれしい	해피	feliz	feliz	senang	phúc	gerne	contento	heureuses	mutluluklar	счастливый	يسعد	खुश	สุขใจ
door	門	門	ドア	문	puerta	porta	pintu	cửa	tür	porta	porte	kapı	двери	باب	दरवाजा	ประตู
such	如此的				tal	tal	such		solches		tels		такие		ऐसी	
brother	兄弟	弟弟	兄弟	오빠	hermano	irmão	bâ	huynh	bruders	fratello	frangin	kardeş	братец	اخي	भाई	น้อง
also	也	還	また	또한	igualmente	igualmente	juga	cũng	ausserdem	inoltre	également	ayrica	также	ايضا	भी	ยัง
pretty	漂亮的	漂亮	可愛い	예뻐	bonita	bonito	cantik	xinh	ziemlich	carina	joli	güzel	довольно		सुन्दर	สวยๆ
bit	少量	bit	ビット	비트	mordió	bits	digigit	cắn	bisschen	bit	bits	bit	бит	عض	बिट	บิต
yet	還	然而	yet	아직	aún		yet	chưa	noch	eppure	pourtant	henüz		بعد		
whole	全部		全体		entera	inteiras	keseluruhan	toàn	ganzes	intero	entiers	bütün	целая		पूरी	
start	驚起		開始	시작	empezar	comece	mulai	khởi	starten	inizia	démarrer	başlayın	начинайте	بداية	आरंभ	เริ่ม
use	使用	利用	使う	이용하기	uso	uso	menggunakan	dùng	verwendung	uso	utilisation	kullanın	используйте	استعمل	उपयोग	ใช้
while	一會兒		while	동안	mientras	enquanto	sambil	phiêu	während	mentre				بينما	जबकी	ขณะ
since	自...以後		以来	언제부터	desde	desde	semenjak		seitdem		depuis			منذ	जबसे	ตั้งแต่
wife	妻子	妻子		마누라	esposa	mulher	isteri	vợ	ehefrau	moglie	épouse	eş	жене	الزوجة	पत्नी	ภริยา
guess	猜測	猜猜	推測	추측	conjetura	adivinha	tebak	đoán	vermutung	indovinate	suppose	tahmin	угадай	خمن	अंदाज़ा	เดา
tomorrow	明天	明天	あした	내일	manana	amanha	besok	mai	morgen	domani	demain	yarin	завтра	الغد	कल	พรุ่งนี้
matter	事件		物質	물질	materia	matéria	materi		angelegenheit			madde	материя	مسالة	पदार्थ	สำคัญ
meet	會		会う	만나	conozca	conheçam	bertemu	gặp	treffen		rencontrez	tanış	познакомиться	قابل	मिलना	พบ
bring	帶來	帶	持ち込み		trae	trazer	bawa	mang	mitbringen	portate	amener	getir	принести	احضار	लाओ	นำ
tonight	今晚	今夜	今夜	오늘밤	tonight	tonight	tonight		tonight	stanotte	tonight		вечером	الليلة		
everyone	每個人	大家	みんな	모두	todos	todos	semuanya		jeder	tutti		herkeze	всем	الجميع		
run	跑	跑	ラン	달려	corran	executar	lari	chạy	lauf	corri	courir	kaç	запустить	اهرب	चला	วิ่ง
hard	堅硬的	難	一生懸命	열심히	duro	duro	susah	cứng	harten	duro	difficiles	zor	жестко	بجد	हार्ड	แรง
alone	孤獨的			홀로	solo	sozinha	sendirian	độc	allein	alone	seul	yalnız	одна	لوحدي	अकेला	ลำพัง
myself	我自己	自己	自分				diri		selbst			kendime	себя	نفسي	खुद	
school	學校	學校	学校	학교	escuela	escola	sekolah	trường	schule	scuola	ecole	okula	школе	مدرسه	विद्यालय	โรงเรียน
end	結束	終結	終了	종료	fin	final	akhiri	kết	beenden	fine	fin	bitir	конце	نهاية	अंत	ยุติ
phone	電話	電話	電話	휴대폰	teléfono	fone	ponsel	đt	telefonisch	telefono	téléphone	telefon	телефон	هاتف	फ़ोन	โทรศัพท์
play	遊戲	玩	遊ぶ	놀이	juegue	jogar	mainkan	chơi	spiel	giocare	jouer	oyun	играть	تلعب	खेलना	เล่น
problem	問題	問題	問題	문제	problemas	problemas	masalah	đề	problemstellung	problema	problème	sorun	проблемы	مشكلة	समस्या	ปัญหา
few	很少的		少数	몇몇	pocos	poucas		vài	paar	pochi	peu	birkaç	немногим	قليلون		
ago	以前		ago	ago	ago	atrás	silam			fà					पहले	
open	公開	開	オープン	오픈	abrir	abre	buka	download	offene	aprite	ouverte	açık	открыть	مفتوح	खुला	เปิด
anyone	任何人	任何人		아무나	alguien	alguém	siapapun	ai	jemand	chiunque	quiconque	kimse	любой			
hope	希望	希望	希望	희망	esperanza	esperança	harapan	mong	hoffen	speranze	espère	umut	надеюсь	الامل	आशा	โฮป
face	臉	臉	フェイス	얼굴	cara	cara	muka	mặt	gesicht	faccia	visage	yüzün	лицом	وجه	चेहरे	ใบหน้า
until	直到	直到	まで		hasta	ate	hingga		bis	fino			до	حتى	तक	จนถึง
police	警察	警方	警察官	경찰	policía	polícia	polisi	cảnh	polizeistation	polizia	policière	polis	полицейские	شرطه	पुलिस	ตำรวจ
excuse	原諒		言い訳		disculpe				ausrede		excusez	bahane		العذر	बहाना	
turn	轉彎	轉	ターン	턴제	turno	vire	gilirannya	quay	drehen	turn	tourne	dön	очередь		मोड़ना	เลี้ยว
business	生意	企業	営業	업체	empresa	negócios	bisnis		geschäft	affari	affaires	işletme	бизнес	العمل	व्यवसाय	ธุรกิจ
case	情形	案例	ケース	대소문자	caso	caso	kasus	case	rechtssache	caso	cas	vaka	случае	القضية	केस	กรณี
true	真實的	真實	トゥルー		cierto	verdadeiro	benar	thật	stimmt	vero	vrais	doğru	правда	حقيقي	सच	ทรู
heart	心	心	心臓	하트	corazon	coração	hati	tim	herz	cuore	cœur	kalp	сердце	القلب	दिल	ใจ
soon	不久	不久	まもなく		pronto	logo	segera	sớm	bald	presto	bientôt	yakinda	вскоре	قريبا	जल्द	
each	每個	每個	それぞれ	각각	cada	cada	setiap	mỗi	jedes	ciascuno	chacune	herbiri	каждая		प्रत्येक	แต่ละ
worry	擔心		心配	걱정	preocuparse	preocupe	cemas	lo	sorgen	preoccupati	inquiétude	endişe		تقلق	चिंता	กังวล
later	以後	後來	後で	나중에	posteriormente	depois	kemudian	sau	späteren	dopo	ultérieur	sonradan	позднее	لاحقا	बाद	ทีหลัง
year	年	年度	イヤー	연도	año	ano	tahun	năm	jahr	anno	annee	yıl	год	عام	साल	ปี
watch	觀察	觀看	時計	시계	mirar	assista	menonton	xem	armbanduhr	orologio	regardez	izle	смотрите	شاهد	देखिये	นาฬิกา
music	音樂	音樂	音楽	음악	música	música	musik	nhạc	musik	musiche	musiques	müzik	музыка	موسيقى	संगीत	ดนตรี
hand	手	手	ハンド	손	mano	mão	tangan	tay	hand	mano	main	el	рука	اليد	हाथ	มือ
probably	大概		おそらく	아마도	probablemente	provavelmente	mungkin	chu	vermutlich	probabilmente	surement	muhtemelen	возможно		संभवतः	
beautiful	美麗的	漂亮	美しい	아름다운	hermoso	linda	cantiknya	đẹp	wunderschön	belli	beau	guzel	красавица	جميلة	सुंदर	สวย
doctor	醫生	醫師	医師	닥터	medico	doutor	doktor		arzt	dottore	médecin	doktor	доктор	الدكتور	डाक्टर	ดอกเตอร์
sit	坐		座る	앉아	sentarse	senta	duduk	ngồi	sitzen	sit	asseoir	otur	сидеть	اجلس	बैठ	นั่ง
eat	喫	吃	食べる	먹다	coma	coma	makan	ăn	essen	mangiare	manger	ye	ешь	كلوا	खाओ	กิน
young	年輕的	年輕	若い	영영	jóven	jovem	muda	trẻ	jung	giovani	jeunes	genç	янг	شاب	युवा	ยัง
second	秒	第二	番目	둘째	segundos	segunda	detik	giây	sekunde	seconda	deuxième	ikinci	секунда	ثانيا	दूसरा	วินาที
water	水	飲水	みず	물	agua	águas	air	nước	wasser	acqua	eaux	su	вода	الماء	पानी	น้ำ
person	人		ひと	사람	persona	pessoa	orang	người	person	persona	personne	kişi	человек	شخص	व्यक्ति	คน
part	部分		パート	부분	parte	parte	bagian	saga	teilweise	parte	partie	kısım	часть	جزء	हिस्से	ภาค
late	遲的	晚	遅い	늦은	tarde	tarde	terlambat	sen	späte	ritardo	tardive	gec	опаздывает	اواخر	देरी	ดึก
under	在...之下				debajo	sob	dibawah	dưới	unter	sotto	sous	altında	под	تحت	तहत	ใต้
minute	分	分鐘			minuto	minuto	menit	phút	minute	minuto	minute	dakika	минута	الدقيقة	मिनिट	นาที
pay	薪資	付費	支払う	지불	pagar	pagar	bayar	trả	bezahlung	pagare	paye	ödeme	оплатить	الدفع	अदा	จ่าย
forget	忘記	忘記	forget	잊어	olvide	esqueça	lupakan	quên	vergessen	dimenticati	oubli	unut	забыть	انسي		ลืม
everybody	每個人	每個人		다들	todos	todos			jeder	tutti		herkese	всем			
kid	小山羊	小孩	キッド	키드	chaval	garoto	kid	nhóc	kind	ragazzo	gamin	çocuk	парень		किड	
change	變化	改變	チェンジ	바뀌기	cambios	mudar	berubah	đổi	ändern	cambiare	modifier	değişim	перемены	التغير	परिवर्तन	เปลี่ยนแปลง
happen	發生					acontecem		muỗng	geschehen							
drink	飲料	喝	飲む	마시다	bebe	bebe	minuman	uống	getränk	bevanda	boisson	içki	пей	شرب	पीना	ดื่ม
far	遠的	遠	遠く	멀다	lejano	longe	jauh	xa	weit	lontano	loin	uzakta	далеко	بعيد	दूर	ไกล
its	它的		its		sus	seu	menta	its	ihre		sa				इसका	มัน
whatever	無論什麼			무엇이든지			apalah		egal			herneyse				
shut	關閉			shut	cállate	cala	shut		klappe							
hit	打擊	命中	ヒット	히트	golpeó	atingido	ramaikan	trúng	schlag	colpisci	touché	vur	ударил	ضرب	हिट	ตี
easy	容易的	容易	イージー	쉽게	facil	facil	gampang	nhẹ	leichter	facile	facile	yavaş	полегче	السهل	आसान	ง่าย
check	檢查	檢查	確認	체크	comprobación	verificar	memeriksa	tra	scheck	controlla	cocher	kontrol	проверьте	تحقق	जाँचें	เช็ค
deal	交易	交易	ディール	거래	reparte	deal	penawaran	thuận	abmachung	deal	aubaine	anlaştık	сделку	التعامل	डील	
different	不同的	不同	異なる	달라	distinta	diferente	beda	khác	verschieden	differenti	différentes	farklı	разные	مختلف	भिन्न	ต่าง
means	方法		手段	평균	medios	meios	berarti		meint	mezzi	moyens	anlamı	означает	الوسائل	यानि	
point	點	角	ポイント	지점	punta	ponto	poin	beat	punkt	punto	point	puan	точка	نقطة	बिंदु	ชี้
inside	內部	內在	インサイド	인사이드	dentro	dentro	didalam		innen	dentro	interieur	içi	внутри	داخل	अन्दर	ภายใน
somebody	了不起的人			누군가	alguien	alguém	seseorang	somebody	irgendjemand	qualcuno		biri				
mine	礦	礦山	鉱山	광산	míos	meu	ranjau	mỏ	meiner	miniera	miens	benim	мое	لي	मेरा	เหมือง
body	身體	屍體	本文	시체	cuerpo	corpo	bodi	thân	körper	corpo	organisme	ceset	тела	الجسد	जिस्म	ร่าง
afraid	害怕的	怕				medo	takut	sợ	ängstlich	paura	peur	korkuyor	боится		डर	กลัว
sleep	睡眠	睡	睡眠	수면	duerma	dormir	tidur	ngủ	schlaf	dormi	sommeil	uyku	сон	نوم	सोना	นอน
chance	機會	機會	チャンス	기회	casualidad	oportunidade	peluang	hội	gelegenheit	possibilità	hasard	şans	шанс	فرصة	चांस	กาศ
dear	親愛的人	dear	ディア		querido	querido	sayang	hon	lieben	carissimi	chère	sevgili	дорогая	الغالي	डियर	ถึง
quite	相當			상당히					ganz			oldukça			काफी	
anyway	無論如何	總之	とにかく	어쨌든			pokoknya		jedenfalls	comunque		herneyse			वैसे	
close	結束	關閉	閉じる	닫기	cierra	fecha	dekat	đóng	nahe	chiudi	fermer	yakın	закрыть	قريب	करीब	ใกล้
party	宴會	黨	パーティ	파티	parte	partido	berpesta	đảng	feiern	partito	partie	parti	сторона	حفلة	दल	พรรค
fun	樂趣	好玩	たのしい	재미	divertida	diversão	asyik	ké	spass	divertimento	plaisir	eğlenceli	кайф	ممتع	मज़ा	สนุก
against	反對		反対		contra	contra	menentang	dũng	gegen	contrari	contre	karsi	против	ضد	खिलाफ	ต่อ
word	話	詞	ワード	워드	palabra	palavra	kata	lời	wortes	parola	mot	kelime	слово	كلمة	शब्द	คำ
important	重要的	重要	大切	중요	importante	importante	jga	trọng	wichtig	importante	importante	önemlidir	важная	هام	महत्वपूर्ण	สำคัญ
set	日落	設	集合	집합	conjunto	conjunto	tetapkan	đặt	festgelegt	imposta	définir	seti	комплект	ضبط	सेट	กำหนด
shall	將						shall		soll							
story	故事	動態	記事	이야기	historia	história	cerita	truyện	erzählung	storia	récit	hikâye	новость	ستوري	कहानी	เรื่อง
number	數	數字	番号	숫자	número	número	angka	số	nummer	numero	nombre	rakam	число	عدد	संख्या	จำนวน
daughter	女兒	女兒		딸이	hija	filha	putri	gái	tochter	figlia	fille	kızı	дочь	الابنة	बेटी	ลูกสาว
least	最少			최소			sedikitnya		wenigsten				наименьшее		तनिक	
hurt	傷害	傷害			lastimado	ferido	disakiti	đau	verletzen	ferito	blessé	zarar	больно	تؤذي	चोट	ทำร้าย
wish	希望	願望	ウィッシュ	소원	desea	deseje	berharap	ước	wünschen	augurio	souhait	dilek	желание	اتمنى	काश	หวัง
moment	片刻	時刻	瞬間	순간	momento	momento	momen	lát	augenblick	momento	instant	anı	момент	اللحظة	क्षण	
week	星期	星期	週間	주일	semana	semana	minggu	tuần	wochen	settimana	semaine	haftalık	недели	اسبوعا	सप्ताह	อาทิตย์
husband	丈夫	丈夫	ダンナ	남편	marido	marido	suamiku	chồng	gatte	marito	époux	kocası	муж	الزوج	पति	ผัว
rest	休息	休息	安静	쉬어	resto	repouso	istirahat	nghỉ	ruhe	riposo	repos	dinlenme	отдохнуть	ارتاح	आराम	พัก
married	已婚的	已婚	既婚	결혼	casadas	casou	menikah	cưới	verheiratet	sposato	mariées	evli	женился	متزوجة	विवाहित	แต่งงาน
fire	火	消防	火事	불	incendio	fogueira	api	lửa	feuer	fuoco	feu	ateşle	пожар	النار	आग	ไฟ
game	比賽	比賽	ゲーム	게임	juego	jogo	permainan	chơi	spiel	gioco	gibier	oyun	игра	لعبة	गेम	เกม
nobody	小人物			아무도	nadie	ninguém			keinem	nessuno	personne	kimse	никому			
side	旁邊	一面	サイド	측면	lateral	lateral	sisi	bên	seite	laterale	latéraux	taraf	сторона	جانب	पार्श्व	ด้าน
stand	站立	站立	スタンド	스탠드	stand	stand	berdiri	đứng	messestand	stand	stand	ayağa	стенд	الوقوف	स्टैंड	ยืน
read	讀	讀	読む	읽다	leído	lidos	bacalah	đọc	lies	leggere	lecture	okuma	читайте	قرا	पढ़ना	อ่าน
though	然而	雖然	だけれども		aunque	embora	meskipun		obwohl	sebbene		gerçi	хотя		यद्यपि	แม้ว่า
cut	切口	切	カット	잘라	corta	corta	potong	cắt	ausschneiden	tagliata	couper	kesim	сократить	قطع	कट	กรีด
sister	姐妹	妹妹	姉妹	여동생	hermana	irmã	saudari	chị	schwägerin	sorella	soeur	abla	сестра	اخت	बहन	น้อง
between	在...之間				entre	entre	antara	giữa	zwischen	tra	entre	arasında	между	بين		ระหว่าง
child	孩子	兒童	子供	아이유	niño	criança	ank	con	kind	bambino	enfant	çocuk	дитя	الطفلة	बच्चा	เด็ก
speak	說		話す	말하다	hablar	falem	berbicara	nói	sprich	parla	parlez	konuş	говорите		बोलना	พูด
behind	在後地	背後	後ろ	뒤에	detrás	atrás	dibelakang		hinter	dietro	derrière	arkasında	позади	خلف	पीछे	
almost	幾乎	幾乎	ほとんど	거의	casi	quase	hampir	sắp	beinahe	quasi	presque	nerdeyse	практически	تقريبا	लगभग	เกือบ
truth	事實	真理	真実	진실	verdad	verdade	kebenaran	thật	wahrheit	verità	verite	hakikat	истина	الحقيقة	सच	
able	能乾的				capaz	capaz	mampu		fähig		capable	kadir	способный	قادر	समर्थ	
lady	淑女		レディ	숙녀	señora	moça	nona	đầm	herrin	dama	madame	hanım	дама	السيدة	लेडी	เลดี้
reason	理由	理由	理由	이유	razón	razão	alasannya	chi	grund	ragione	raisons	sebep	причина	سبب	कारण	เหตุ
trouble	煩惱	麻煩	トラブル		problemas	problemas	solat	rối	ärger	guai	perturbation	sıkıntı	неприятности	مشاكل	मुसीबत	ปัญหา
break	休息	中斷	休憩	브레이크	descanso	quebrar	istirahat	phá	auszeit	rompere	pause	kır	сломать	تكسر	ब्रेक	พัก
city	城市	城市	シティ	도시	ciudad	cidade	kota	phố	stadt	città	ville	sehir	город	المدينه	शहर	เมือง
walk	走	步行	散歩	산책	caminar	caminhada	berjalan		gehen	camminare	marche	yürü	ходить	مشي	चलना	เดิน
town	城鎮	城鎮	まち	시내	pueblo	vila	kotamadya	phố	stadt	città	ville	kasaba	город	تاون	बस्ती	ทาวน์
trust	信任	信任	トラスト	신뢰	confianza	confiar	percayai	tin	trauen	fiducia	fiducie	güven	доверие	الثقة	भरोसा	ไว้ใจ
office	辦公室	辦公	事務局	사무소	oficina	estância	perkantoran		niederlassung	ufficio	bureaux	büro	кабинет	المكتب	कार्यालय	สำนักงาน
question	問題	問題	質問	질문	pregunta	questão	pertanyaan		anfrage	domanda	question	soru	вопрос	سؤال	सवाल	คำถาม
yours	你的	你的			tuya	seu	milikmu	của	deine		vôtre	seninki	твоя	ملكك	तुम्हारा	
welcome	歡迎	歡迎	ようこそ	환영	bienvenida		welcome		begrüßung	benvenuto	bienvenues	hoşgeldiniz	welcome	نرحب	स्वागत	ต้อนรับ
high	高度	高	ハイ	높음	alto	alto	tinggi	cao	hohe	alto	élevée	yükseklerde	высокий	عال	हाई	สูง
couple	對	夫妻	カップル	커플	pareja	casal	couple	cặp	paar	coppia	couple	çifti	пара	زوجين	जोड़ा	คู่
half	一半	一半	半分	절반	mitad	metade	separuh	nửa	hälfte	mezzo	moitié	yarı	половины	نصف	हाफ़	ครึ่ง
cool	涼爽	酷	クール		genial	fixe	sejuk	ngầu	coole	figo	cool	serin	круто		मस्त	เท่ห์
free	自由的	自由	フリー	무료	libres	livre	bebas	rảnh	frei	libera	gratuit	bedava	свободно	مجانا	निशुल्क	ฟรี
either	任一的	要麼						thà	entweder		soit		либо	فاما		
power	力	電力	権力	파워	potencia	potência	tenaga	sục	macht	potere	puissance	güç	власть	قوة	पावर	อำนาจ
buy	買	購買	買う	사기	compra	compra	beli	mua	kaufen	acquistare	acheter	satın	купить	اشتري	खरीदें	ซื้อ
honey	蜂蜜	蜂蜜	ハニー	여보	miel	mel	sayang	thuế	liebling	miele	chéri	tatlım	мед	العسل	हनी	ที่รัก
front	前面	前面	フロント		fachada	fachada	depan		vorderseite	fronte	avant	öne	передние	واجهة	अग्र	หน้า
team	隊	團隊	チーム	team	equipo	equipa	tim	tạo	mannschaft	squadra	équipe	ekip	команда	الفريق	टीम	ทีม
answer	答案	回答	答え	대답	respuesta	responde	jawab	tời	antworte	rispondi	réponse	cevap	отвечайте	اجابة	जवाब	คำตอบ
line	列	線	直線	라인	línea	linha	baris	dòng	linien	riga	ligne	çizgi	линии	سطر	लाइन	เส้น
send	發送	送出	送信	송금	enviar	manda	kirim	gửi	schicken	inviate	envoie	gönderin	послать	ارسل	भेजें	ส่ง
news	新聞	新聞	あたらしい	뉴스	nuevo	novidades	berita	tin	aktuell	novità	nouveautés	haberler	новость	اخبار	खबर	ข่าว
bed	牀	床	ベッド	침대	cama	cama	ranjang	giường	bettwäsche	lettino	lit	yatak	кровати	الفراش	बिस्तर	เตียง
hurry	匆忙		急ぐ		prisa				beeilen		dépêche	çabuk	спешите	عجل		
full	全部	飽	いっぱい	가득	lleno	cheia	kenyang	say	voll	piena	complète	tam	полный	الكامل	फुल	เต็ม
save	救球		セーブ	저장하기	ahorrar	salvar	simp	lưu	speichern	salvate	économiser	kaydet	спасти	حفظ	सहेजें	บันทึก
sometimes	有時	有時候	時々	때로는	aveces		terkadang	đôi	manchmal	talvolta	quelquefois	bazen	иногда	احيانا		
become	變成	成為			convertirse		menjadi		werden	diventano	devenez	haline	стать	تصير		
along	平行地	沿			junto		sepanjang		entlang						साथ	
food	食物	糧食	食べ物	음식	comida	alimentação	makanan	mat	lebensmittel	cibo	alimentaire	yiyecek	питание	طعام	खाना	อาหาร
outside	外面	外部		밖에서	fuera	fora	luar	ngoài	außerhalb	fuori	extérieur	dışarıya	снаружи	الخارج	बाहर	นอก
light	光	光線	軽い	빛	luz	luz	cahaya	châm	leichter	luce	lumiere	işık	свет	خفيف	रोशनी	สว่าง
dog	狗	竇	いぬ	개그	perro	cão	anjing	chó	hund	cane	chiens	köpek	собака	الكلب	कुत्ता	หมา
country	國家	國家	国名	나라	pais	pais	negara	quốc	land	nazione	pays	ülke	страна	بلد	देश	ประเทศ
clear	清楚的	清除	クリア	지우기	claro	limpo	bersihkan	xoã	klare	limpida	limpide	açık	очистить	واضح	साफ	เคลียร์
order	次序	訂單	オーダー	순서	orden	ordem	pesanan		bestellungen	ordinazione	ordre	düzen	орден	امر	क्रम	ลำดับ
fact	事實		事実	팩트	hecho	fato	kenyataan		tatsache	fatto		gerçek	факт	حقيقة	तथ्य	
hot	熱的	熱	あつい	덥다	caliente	quente	panas	nóng	heiß	caldo	chaud	ateşli	горячие	حار	गरम	ร้อน
funny	好笑的	搞笑	面白い		gracioso	engraçado	lucu	hài	lustiges	divertenti	drole	komik	смешная	مضحكة	हास्यास्पद	ขัน
black	黑色	黑	くろ	검은색	negro	preta	hitam	đen	schwarzer	neri	noire	siyah	чёрное	الاسود	काला	ดำ
alive	活著的	活著	アライブ	alive	viva	viva	hidup	sống	lebendig	vivi	vivante	hayatta	живой	حيا	जिन्दा	
pick	精選	挑	ピック		elegir	palheta	pick	chọn	auswählen	scegli	pick	seç	выберите		पिक	เลือก
feeling	摸	感受	気持ち	느낌이	sensación	sentimento	merasa		gefühle	sentimento	sensation	hissediyorum	ощущение	شعور	अनुभूति	รู้สึก
cause	原因	原因	原因	원인	causa	causa	penyebab	chi	verursachen		cause	sebebi	причиной	السبب	ध्येय	สาเหตุ
ahead	領先的			ahead			depan		voraus			ileri	впереди			
lose	遺失	輸	失う	lose	perder	perder	kalah	thua	verlieren	perdere	perdez	kaybetmek	проиграть	تخسر	खोना	แพ้
king	國王	國王	国王		rey	rei	raja	guy	königs	re	roi	kral	король	ملك	राजा	กษัตริย์
plan	計畫	計劃	計画	플랜	plano	plano	rencana	plan	planen	pianifica	planifier	plân	план	الخطة	प्लान	แพ็คเกจ
dinner	晚餐	晚飯	晩ご飯	저녁식사	cena	janta	dinner	tối	abendessen	cena	dîner	yemek	обед	عشاء	डिनर	ดินเนอร์
sort	種類	排序	ソート	정렬		ordenar	urut	xếp	sortiert	ordina	tri	sıralama	сортировка	نوع		เรียง
boss	老板	老大	ボス	사장님	jefa	patroa	bos	sếp	chef	capo	patron	patron	босс	رئيس		
promise	諾言	承諾	約束	약속	prometido	promete	berjanji	hứa	versprochen	promessa	promesses	soz	обещаю	عدني	वादा	สัญญา
safe	保險箱	安全	セーフ	안전한	seguro	seguros	aman	an	tresor	cassaforte	sécuritaire	güvenlidir	безопасно	امان	सुरक्षित	เซฟ
book	書	圖書	ほん	책	libro	livro	kitab	sách	buch	prenota	livre	kitap	книга	الكتاب	किताब	หนังสือ
white	白色	白	しろ	하얀	blanco	brancos	putih	trắng	weiß	bianca	blanche	beyaz	белые	بيضاء	सफेद	ขาว
hour	小時	時辰	時間	시간	hora	hora	jam	tiếng	uhrzeit		heure	saat	час	ساعه	घंटा	ชั่วโมง
anybody	任何人				cualquiera				jemand	chiunque						
small	小的	小型	ちいさい	작아	pequeño	pequenos	kecil	nhỏ	kleines	piccole	petit	ufak	маленькая	صغيره	छोटा	เล็ก
perfect	完成時	完美	パーフェクト	완벽	perfectos	perfeito	sempurna	hảo	perfekt	perfetti	parfaits	kusursuz	идеальная	مثالي	परफेक्ट	
special	專輯	特別	スペシャル	특수	especiales	especial	istimewa	cống	besonderes	speciali	spéciales	ozel	особая	الخاص	ख़ास	พิเศษ
himself	他自己		独学				dirinya					kendisinin		نفسه	खुद	
perhaps	也許	或許		아마도	quizas	talvez	mungkin		möglicherweise	forse		belki	возможно		शायद	บางที
serious	嚴肅的	認真	深刻	심각한	serios	sério	serius	bách	ernst	serietà	sérieux	ciddi	серьезная	جاد	गंभीर	จริงจัง
sick	病人	病	病気	아파	enfermo	enjoado	sakit	bệnh	kranke	malati	malades	hasta	больная	مريض	बीमार	ป่วย
company	公司	公司	会社	회사	compañia	empresa	perusahaan	ty	firma	società	compagnie	şirket	компания	شركه	कंपनी	บริษัท
scared	害怕的	害怕	怖がる	무서워	asustados	assustado	takut	sợ	angst	spaventati	peur	korkmak	испугался	خائفة	भयभीत	กลัว
uncle	叔父	舅舅	叔父	삼촌	tio	titio	paman	chú	onkel	zio	tonton	amca	дядя	عمو	अंकल	ลุง
poor	貧窮的	窮	かわいそう	불쌍한	pobrecito	coitado	kasihan	nghèo	schlecht	povere	pauvre	fakir	бедные	مسكين	बेचारी	คนจน
red	紅的	紅	あか	붉은	rojo	vermelhas	merah	đỏ	rotwein	rosso	rouges	kırmızı	красные	حمراء	लाल	แดง
past	過去	過往	過去	과거	pasadas	passadas	past	qua	vergangenheit	passati	passées	geçmiş	прошлое	الماضى	अतीत	อดีต
earth	地球	地球	地球	대지	tierra	terra	bumi	đất	erde	terra	terre	toprak	земля	الارض	धरती	ดิน
possible	可能的	可能	可能性	가능한	posible	possivel	mungkin		möglichen	possibili	possibles	muhtemel	возможная	ممكن	संभव	
touch	觸覺	摸	タッチ	터치	toques	toques	sentuhan	ống	berührung	tocchi	toucher	dokunuş	прикоснуться	تلمس	स्पर्श	แตะ
sound	聲音	聲音	サウンド	소리	sonido	som	suara		geräusche	suoni	sonore	sesi	звук	الصوت	ध्वनि	เสียง
top	頂部	頂	上部	인기	arriba	topo	puncak	nắp	spitze	top	haut	üst	сверху	القمة	उपर	ท็อป
win	贏得	贏了	勝利	승리	triunfo	ganhe	menang	thang	gewinnen	vinci	victoire	kazanın	победить	فوز	विन	ชนะ
glad	高興的				contento		senang		froh		content		рада	مسرور	प्रसन्न	ดีใจ
control	控製	控制權	コントロール	통제	controlar	controle	kendali		steuerung	controllo	contrôler	kontrol	контроля	التحكم	नियंत्रण	ควบคุม
human	人	人類	ヒト	인간	humano	humano	manusiawi	human	mensch	umane	humaine	insani	человеческое	انسان	मनुष्य	มนุษย์
drive	駕車	開車	ドライブ	드라이브	conduzca	conduzir	kandar	chạy	fahren	drive	lecteur	sür	водить		ड्राइव	ไดรฟ์
hair	頭髮	頭髮	ヘアー	머리카락	pelo	cabelos	rambut	tóc	haar	capelli	cheveu	sac	волосы	الشعر	बालों	ขน
luck	運氣	運氣			suerte	sorte	keberuntungan		glück	fortuna	chance	şans	удача	حظ	भाग्य	โชค
air	空氣	空中	空気	항공	aire	ar	udara	khí	luft	aria	aérien	hava	воздух	هواء	वायु	แอร์
finally	最後	終於	ついに	마침내	finalmente	enfim	akhirnya		endlich	infine	enfin	nihayet	наконец	واخيرا	आखिरकार	สุดท้าย
fast	快速的	快速	速い	빠르다	rapidez	rápido	cepat	mau	rasch	veloci	rapide	hızlı	быстрый	سريعة	तेज	เร็ว
cold	感冒	冷冷	さむい	춥다	frio	frio	kedinginan	lạnh	kalte	fredda	rhume	soğuk	холодная	البرد	ठंडा	หนาว
seem	象是								scheinen							
hospital	醫院	醫院	病院	병원	hospital	hospitalares	rs	viện	krankenhäuser	ospedale	hopital	hastane	больница	المشفى	अस्पताल	โรงพยาบาล
street	街道	街頭	ストリート	거리가	calle	rua	jalanan	phố	strassen	strada	rues	sokak	улица	ستريت	सड़क	ถนน
hang	懸掛		ハング		cuelga	enforcar	menggantung	treo	aufhängen	hang	pendre	as	повесить	شنق	हैंग	แขวน
dance	跳舞	舞蹈	ダンス	춤	baile	dança	dansa	điệu	tanzen	danze	danse	dans	танцуй	قص	नाच	เต้นรำ
meeting	會議	會議	会議	모임	reunión	encontro	rapat	họp	treffen	riunione	rencontre	buluşmak	собрание	اجتماع	मीटिंग	พบปะ
till	直到		まで		asta		till		till						तक	จนกว่า
catch	捕捉	接住	キャッチ	캐치	captura	apanha	menangkap	bắt	fangen	cattura	attrape	yakala	поймать	التقاط	कैच	จับ
follow	跟隨	跟著	フォロー	팔로우	sigue	siga	mengikuti	theo	folge	segui	suivre	takip	подписаться	متابعه		ติดตาม
sense	感應	感	センス	센스	sentido	sentido	akal		sinn	senso	sens			الاحساس	भाव	
lie	謊言	謊言		거짓말	mentira	mentira	kebohongan		liegen	mentire	mentir	yalan	ложь	كذبة	झूट	โกหก
evening	傍晚	晚間	夕方	저녁	tardes	noite	petang	tối	feierabend	serata	soirée	aksam	вечер	المساء	शाम	เย็น
master	主人	主人	マスター	마스터스	maestro	mestre	guru	thầy	meister	maestro	maitre	hocam	мастер	معلمي	मास्टर	อาจารย์
dream	夢	夢	ドリーム	드림	sueña	sonhar	impian	mơ	träume	sogno	reve	rüya	сон	الحلم	सपना	ความฝัน
write	書寫	撰寫	書く	쓰기	escribe	escreve	tulis	viết	schreiben	scriva	écrivez	yazma	напиши	كتابة	लिखना	เขียน
million	百萬	百萬	ミリオン	백만명	millones	milhões	juta	triệu	millionen		millions	milyon	миллионов	مليون	मिलियन	ล้าน
voice	聲音	語音	こえ	목소리	voz	voz	suara	giọng	stimme	voce	voix	sesi	голос	الصوت	आवाज	เสียง
rather	寧可		むしろ				agak	thà	vielmehr	piuttosto	plutôt			بالاحرى	बजाय	
sweet	甜蜜	甜蜜	スウィート	달콤한	dulces	meiga	manis	ngọt	süße	dolci	doux	tatlı	сладкий	حلو	मीठा	หวานๆ
sign	符號	簽名	サイン	기호	señal	assine	tanda	vẽ	zeichen	firma	signer	tabela	подписать	علامة	चिह्न	ป้าย
lucky	幸運的	幸運	ラッキー	럭키	afortunados	sortuda	beruntung	may	glücklich	fortunati	chanceux	şans	счастливая	محظوظة	लकी	ลัคกี้
somewhere	到某處	某處	どこか	어딘가		algures			irgendwohin						कहीं	
quiet	安靜		静けさ	조용히	silencio	calado	sepi		ruhige	silenzioso	silencieuse	sessizlik	тишина	هادئ	शांत	เงียบ
less	較少	少	少ない		menos	menos	kurang	bớt	weniger	meno	moins	az	меньше	اقل	कम	น้อย
pull	拉	拉	引っ張る	뽑기	tiren	puxa	tarik	rút	zieh	tirate	tirer	çek		اسحب	खींचे	ดึง
beat	心跳	節拍	ビート	이겨	beat	batida	mengalahkan	đánh	schlag	battere	battez	alt	бит	تغلب	बीट	จังหวะ
careful	小心的		注意深い		cuidadoso	cuidado			vorsicht	attento	prudent	dikkat	осторожно	حذرا		
coffee	咖啡	咖啡	コーヒー	커피	cafetera	cafezinho	kopi	phê	kaffee	caffé	café	kahve	кофе	البن		กาแฟ
return	回來	返回	リターン	반납	retorno	devolução	kembali		zurück	rientro	retourner	dönüş	возвращения	العودة	रिटर्न	กลับ
secret	祕密	秘密	秘密	시크릿	secreta	segredo	rahasia	mật	geheim	segreto	secrets	sır	тайна	سر	गोपनीय	ลับ
date	日期	日期	デート	날짜	cita	data	tanggal	ngày	zeitpunkt	data	date	tarihi	свидание	موعد	तारीख	เดท
fall	落下	秋季	落ちる	떨어지지	otoño	outono	jatuh	sáp	falle	cadere	tomber	düşme	осень	سقوط	गिरा	ล้ม
fault	過錯	斷層	断層	단층		falha	patahan		schuld	guasto	faute	fay			कसूर	
straight	直線	直直	まっすぐ	똑바로	recto	hetero	lurus	thẳng	gerade	etero	hétéro	düz	прямая	مباشرة	सीधी	ตรง
song	歌	歌曲	歌曲	노래	canto	canção	lagu	song	gesang	canto	chant	sarki	песня	سونغ	गीत	เพลง
future	未來	今後	未来	미래	futuro	futuro	future	lai	künftige	futuro	futures	gelecek	будущее	مستقبل	भविष्य	อนาคต
road	路	公路	みち	길	camino	rodoviário	jalan	đường	strasse	strada	routier	karayolu	дорога	الطريق	सड़क	ถนน
calm	平穩	平靜		차분한	tranquilo	calmo	kalem		beruhigen	calmo	calme	sakin	спокойная		शांत	สงบ
wonderful	令人驚奇的		素晴らしい	멋진	maravilloso	maravilhosas	indah		herrlich	meravigliosi	merveilleuse	harika	замечательно		अद्भुत	วิเศษ
mad	瘋狂的		マッド	mad	loca	louco	marah	giận	wütend	matto	furieux	deli	безумная	ماد		โมโห
drop	滴	滴	ドロップ	방울	gota	gota	jatuhkan	giọt	fallenlassen	goccia	goutte	damla	капля	قطرة	छोडें	หย่อน
learn	學習	學習	学習	배우다	aprenda	aprenda	pelajari	ngộ	erfahren	impara	apprenez	öğrenin	учиться	يتعلم	सीखना	
step	步驟	台階	ステップ	스텝	escalón	passo	langkah	bước	stufe	passo	étape	basamak	шаг	خطوة	चरण	ขั้น
early	早的	提早	アーリー	초기	primeros	cedo	dini	sớm	früh	presto	précoce	erken	раннее	المبكر	जल्दी	ต้น
explain	解釋	解釋	説明	설명	explicar	expliquem	jelaskan		erkläre	spiegare	expliquez	açıklayın	объясните	شرح	समझाने	อธิบาย
clean	乾淨的	乾淨	クリーン	청소	limpio	limpo	bersihkan	cai	aufräumen	pulita	propre	tertemiz	чистые	نظيف	साफ	ล้าง
piece	塊		ピース	piece	pieza	pedaço	sepotong	mảnh	stück	pezzo	morceau	parça	кусочек	القطعة	पीस	ชิ้น
yesterday	昨天	昨天	きのう	어제	ayer	ontem	kemaren		gestrigen	ieri	hier	dünkü	вчера	امس	कल	เมื่อวาน
throw	投	擲	投げる	던지기	tirar	atira	melempar	thảy	wirf	butta	jeter	at	бросить	ارم		ขว้าง
picture	圖畫	照片	画像	사진	foto	foto	gambar	ảnh	bild	immagine	photo	fotoğraf	картинка	صورة	तस्वीर	รูป
land	陸地	陸地	ランド	육지	terrenos	terrenos	daratan	đáp	grundstück	terreni	terre	toprak	земли	ارض	भूमि	แลนด์
wonder	奇跡		ワンダー	원더	maravilla	maravilha	heran	wonder	wunder	meraviglia	émerveillement	merak	чудо	عجب	ताज्जुब	สงสัย
worth	價值			가치	worth	valendo	layak	giá	lohnt	worth	worth	değer	стоит	يستحق	लायक	มูลค่า
president	總統	總統	大統領	회장	presidenta	presidente	presiden		präsidenten	presidenti	présidente	başkan	президент	رئيس	प्रदेशाध्यक्ष	ประธาน
eye	眼睛	眼			ojo	olho	mata	mắt	augen	occhio	oculaire	göz	глаз	عين	आँख	ตา
quick	快的	快速	クイック	빠른	rapidez	rápido	ngakak	mau	schneller	veloci	rapide	hızlı	быстрый	سريعة	त्वरित	รวดเร็ว
figure	數字	圖	フィギュア	그림	figura	figura	figur		abbildung	figura	chiffre	figür	фигура	الشكل	आकृति	คิด
state	州	國家	都道府県	상태	estado	estaduais	negara	bang	staat	stato	etat	eyalet	штат	الولاية	अवस्था	สภาพ
strong	強壯的	強大	強い	강한	fuerte	forte	tegar	mạnh	starke	forte	forte	güçlü	сильный	قوى	मजबूत	เข้ม
none	一點也不	無	なし	없음	ninguna	nenhum			keine	nessuna	aucun	hiçbiri				
act	行動	act	アクト	act	ley	agir	bertindak	act	handeln	atto	agir		акт	التصرف	एक्ट	ทำท่า
law	法律	法律	法律	법칙	derecho	lei	hukum	luật	gesetze	legge	loi	yasa	закон	القانون	कानून	กฎหมาย
report	報告	報告	レポート	신고	reporte	relatório	lapor	cáo	bericht	relazione	signaler	şikayet	пожаловаться	الابلاغ	रिपोर्ट	รายงาน
goodbye	再見		さようなら	굿바이	adiós	adeus	goodbye		wiedersehen	arrivederci	adieu	elveda	прощайте	وداعا	अलविदा	อำลา
choice	選擇	選擇	選択	선택	elección	escolha	pilihan		wahlmöglichkeit	scelta	choix	seçim	выбор	خيار	पसंद	
chief	領袖	首席	チーフ	과장	jefa	chefe	ketua	sếp	chef	capo	chef	şef	шеф	رئيس	प्रधान	หัวหน้า
wedding	婚禮	婚禮	ウェディング	결혼식	boda	boda	pernikahan	cưới	heirat	matrimonio	mariage	düğün	свадьбу	العرس	शादी	แต่ง
strange	奇怪的	奇怪		이상한	extraña	estranha	aneh	lạ	merkwürdig	strani	étrange	tuhaf	странная	غريب	अजीब	แปลกๆ
general	一般		全般	장군	generalidades	generalidades	umum	tướng	allgemeines	generali	généraux	genel	общие	عام	जनरल	ทั่วไป
pain	痛苦	痛	痛み	통증	dolores	dor	sakit	đau	schmerz	dolori	souffrance	acı	боли	الالم	दर्द	ปวด
pass	經過	傳球	パス	패스	pase	passe	oper	qua	bestanden	passo	passer	pas	пропуск	مرر	दर्रा	ผ่าน
tired	疲累的	累了	タイヤ	피곤한	cansada	cansada	lelah	trau	erschöpft	stanchi	fatigué	yorgunluk	устал	تعبت	थका	เหนื่อย
class	班級	階級	授業	수업	clase	turma	angkatan	hạng	klasse	classe	classe	sınıf	класс	الطبقة	कक्षा	ห้องเรียน
officer	軍官	官	役員	책임자	oficial	oficial	opsir	quan	polizist	agente	officier	memur	офицер	الضابط	अधिकारी	
wake	叫醒			깨워	velatorio	velório	wake	thức	wecken	veglia	veillée	uyan			वेक	ปลุก
worse	更壞的事			악화	peores	piores	buruk		schlechter	peggiore	pire		хуже	اسوء	बदतर	
busy	忙碌的	忙	忙しい	바쁜	ocupada	ocupados	sibuk	bận	fleißig	impegnata	occupé	meşgul	занято	مشغولا	व्यस्त	ยุ่งๆ
mistake	錯誤	錯誤	間違い	실수	equivocación	engano	kekeliruan		fehler	errore	erreur	hata	ошибка	الخطا	गलती	
court	法院	法庭	法廷	법정	juzgado	tribunal	sidang	triều	hofe	corte	tribunal	saray	корт	محكمة	कोर्ट	ศาล
building	建築物	大樓	建物	건물	edificio	construção	membangun		bauwesen	costruire	batiment	inşaat	строительство	البناء	बिल्डिंग	ตึก
finish	完成	完成	終了	완료	acabar	acabamento	selesaikan		beenden	finire	finis	bitir	закончить	انهاء	खतम	เสร็จ
during	在...的時候	dur		dur	durante	durante	selama	dûr	während	durante	durant	esnasında	дур	اثناء	दौरान	ระหว่าง
age	年齡	年紀	年齢	연령	edad	idade	usia	tuổi	alter	età	ère	yaş	возраст	السن	उम्र	อายุ
ship	船	船	ふね	선박	barco	nave	kapal	tàu	schiff	nave	navire	gemi	судно	السفينة	जहाज	เรือ
marry	與...結婚	嫁		결혼	casarme	casar	nikahi	cưới	heiraten	sposare	marier	evlen	жениться	تزوج	निकाह	
sell	賣	賣	売る	판매하기	venda	vender	jual	bán	verkaufe	vendi	vends	satmak	продавать	بيع	बेचें	ขาย
dark	黑暗	黑	ダーク	어둡게	oscuro	escura	gelap	tối	dunkle	scuro	noir	koyu	тёмный	ظلام	गहरा	มืด
system	係統	系統	システム	체계	sistema	sistema	sistem	hệ	system	sistema	système	sistem	система	نظام	तंत्र	ระบบ
suppose	推想				suponga	suponha	misalkan			supponiamo	supposer	varsayalım	предположим	افترض		
movie	電影	電影	映画	영화	pelicula	filme	bioskop	phim	kino	film	film	film	фильм	الفيلم	चलचित्र	หนัง
ride	騎馬	乘車	乗る		cabalgata	cavalgada	tumpangan	cưỡi	reiten	cavalca	chevaucher	yolculuk	ездить	ركوب	राइड	ขี่
mouth	嘴	嘴巴		입	boca	boquinha	mulut	miệng	mund	bocca	bouche	ağzını	рот	فم	मुख	ปาก
tv	電視															
forgive	原諒		許す	용서	perdona	perdoe	maafkan		vergeben	perdona	pardonnez	bağışla	простить	اغفر		อภัย
born	天生的	生於		출생	nacidos	nascido	lahir	sinh	geboren	nati	naître	doğan	родилась	ولد	जन्म	เกิด
imagine	想像	想象	イマジン	상상	imagínate	imagina	bayangkanlah		vorstellen	immaginate	imaginez	hayal		تخيلي		จินตนาการ
instead	作為替代			대신			sebaliknya		anstelle	invece		yerine	вместо		बजाय	แทน
film	軟片	電影	映画	필름	pelicula	película	film	phim	spielfilm	pellicola	film	filim	фильм	الفيلم	फ़िल्म	ภาพยนตร์
month	月	月	月間		mes	mês	bulan	tháng	monat	mese	mois	ay	месяц	شهرا	महीना	เดือน
unless	除非	除非					kecuali							مالم	जबतक	
train	火車	火車	電車	기차	tren	treinar	kereta		trainieren	treno	train	trenle	поезд	قطار	ट्रेन	รถไฟ
wear	穿著	戴	着る	착용	desgaste	veste	pakailah	mặc	verschleiß	indossate	usure	giy	надеть	ارتدي	पहनें	สวม
clothes	衣服	服裝	ぬの	옷이	ropa	roupas	baju	vải	bekleidung	abbigliamento	vêtements	kıyafet	одежда	ملابس	कपड़े	เสื้อผ้า
hotel	旅館	飯店	ホテル	호텔	hotel	hotel	hotel	hotel	hotelzimmer	albergo	hôtel	otelde	отель	الفندق	होटल	โรงแรม
round	圓	圓	ラウンド	라운드	redonda	redonda	ronde	hiệp	runden	tondo	arrondi	yuvarlak	круглая	مستديرة	दौर	กลม
expect	預期		expect	기대			harapkan		rechnen				ожидать	اتوقع		
sing	唱	唱	歌う	노래	cante	cante	nyanyi	ca	singt	canta	chantons		пой	غن	गा	สิงห์
terrible	可怕的		ひどい	끔찍한	terribles	terrivel	mengerikan		furchtbar	terribili	affreux	berbat	ужасно	فظيع	भयानक	สาหัส
bag	袋子	包包	かばん	가방	bolso	saco	tas	túi	handtasche	sacca	sac	poşet	пакет	الكيس	बैग	กระเป๋า
history	歷史	歷史	れきし	역사	historia	historia	riwayat		vergangenheit	storia	histoire	tarihi	истории	التاريخ	इतिहास	ประวัติศาสตร์
blue	藍色	藍	あお	파란색	azul	azul	biru	xanh	blaue	blu	bleu	mavi	синий	بلو	नीला	น้ำเงิน
near	近的	近	付近	근처	cerca	perto	dekat	gần	nah	vicino	proche	yakın	вблизи	بالقرب	निकट	ใกล้
station	車站	站	えき	역시	estacion	estação	stasiun	trạm	bahnhof	stazione	gare	karakol	станция	المحطة	स्टेशन	สถานี
except	除	除了		빼고	excepto	excepto	kecuali	trừ	außer	eccetto	sauf	hariç	кроме	عدا	मगर	ยกเว้น
message	消息	留言	メッセージ	메시지	mensaje	recado	pesan		botschaft	messaggio	message	ileti	сообщение	رساله	सन्देश	ข้อความ
entire	整個		全体		enteras				gesamte	intero		tamamı	целые		सम्पूर्ण	
table	桌子	表	テーブル	탁자	mesa	tabela	meja	bảng	tisch	tabella	tableau	tablo	стол	الجدول	मेज	โต๊ะ
across	越過			건너편			seberang	across	quer			karşısı			आरपार	
rock	巖石	岩	ロック	바위	rocas	rochedo	batuan	đá	rockmusik	rocce	rocheux	taş	скала	الصخرة	शैल	ร็อค
lovely	可愛的	可愛	素敵	사랑스러운	precioso	encantador	indah		schönen	adorabile	belle	sevimli	прелесть	جميلة	प्यारी	
handle	柄	處理	ハンドル	손잡이	manija	alça	handel		handhaben	impugnatura	manipuler	başa	справиться	مقبض	सम्हाल	รับมือ
middle	中央	中間	真ん中	중간	middle	meados	pertengahan	trung	mittlere	medio	milieu	ortası	средняя	الاوسط	मध्य	กลาง
protect	防衛	保護	プロテクト	보호하기	proteja	proteja	melindungi	vệ	schützen	proteggere	protège	koru	защищать	حماية	रक्षा	ป้องกัน
floor	地板	下限	フロア	바닥	planta	chão	lantai	tầng	fußboden	pavimento	etage	zemin	пол	ارضية	फर्श	พื้น
spend	花費	花費		지출	gastar	gasto	pembelanjaan		ausgeben	spendere	dépenser	geçirmek	провести	قضاء	खर्च	
ring	環	響鈴	リング	링링	anillo	ringue	cincin	nhẫn	läuten	anello	bague	yüzük	ринг	الخاتم	अंगूठी	แหวน
anywhere	無論何處			어디든	dondequiera		dimanapun		überall	dovunque	partout					
dangerous	危險的	危險	危険	위험한	peligroso	perigosa	berbahaya		gefährlicher	pericolosi	dangereux	tehlikeli	опасные	خطير	खतरनाक	อันตราย
bill	帳單	法案	ビル	윌리엄	factura	bill	tagihan	bill	rechnung	bill	facture	fatura	билл	بيل	बिल	บิล
army	軍隊	集團軍	アーミー	육군	armada	exército	tentara	quân	heer	armata	armée	ordu	армии	الجيش	आर्मी	ทัพ
lead	鉛	鉛	リード	리드	liderar	chumbo	memimpin	dẫn	vorsprung	piombo	plomb	kurşun	свинца	الرصاص	लीड	ตะกั่ว
fair	展覽會	公平	フェア	공정	feria	justo	adil	fair	gerecht	equo	foire	fuar	справедливый	عادل	मेले	แฟร์
letter	信	信	てがみ	편지	letra	letra	surat	chữ	schreiben	lettera	lettre	harf	буква	حرف	लेटर	จดหมาย
sun	太陽	太陽	太陽	해	sol	sol	mentari	nắng	sonne	sole	dim	güneşe	солнце	صن	सूरज	อาทิตย์
attention	注意	注意	注目	관심	atención	atençao	perhatian		aufgepasst	attenzione	attention	dikkat	вниманию	الاهتمام	ध्यान	ใส่ใจ
club	俱樂部	幫會	クラブ	클럽	garrote	clube	klub	clb	klub	club	club	klüp	клуб	النادي	क्लब	คลับ
simple	簡單的	簡單	シンプル	단순	sencilla	simples	simpel		einfaches	semplici	simples	basit	простой	بسيطه	सिंपल	ง่ายๆ
interesting	有趣的	有趣	興味深い	흥미롭다	interesante	interessante	menarik	vốn	interessanten	interessanti	intéressante	ilginç	интересное	للاهتمام	रोचक	
space	位置	太空	スペース	스페이스	espaciales	espaço	ruang		raum	spazi	espace	boşluk	пространство	مساحة	अंतरिक्ष	พื้นที่
test	測試	測試	テスト	테스트	probar	testar	ujian	thử	testen	prova	essai	deneme	испытания	الاختبار	परीक्षा	สอบ
box	盒子	箱	ボックス	상자	caja	caixa	boks	hộp	schachtel	casella	coffret	kutu	ящик	صندوق	डिब्बा	กล่อง
group	團體	群組	集団	그룹	grupo	grupo	kelompokkan	nhóm	gruppe	gruppo	groupe	gurup	группа	مجموعة	ग्रुप	กลุ่ม
single	單身的	單一	シングル	싱글	soltero	solteira	lajang	đơn	einzel	singolo	célibataire	tekli	сингл	عزباء	एकल	โสด
marriage	婚姻	結婚	結婚	혼인	casamiento	casamento	perkawinan		heirat	matrimonio	mariage	evlilik	брак	الزواج	मैरिज	
join	參加	加入	参加	참여하기	unir	participe	bergabung		mitmachen	partecipa	joindre	katılın	присоединиться	انضموا	जुड़ें	
fear	恐怖	恐懼	恐怖	공포	temor	temer	takut		angst	timore	peur	korku	страх	خو	ख़ौफ़	กลัว
peace	和平	平安	平和	평화	paz	paz	damai	hòa	friede	pace	paix	huzur	мира	سلام	शांति	สันติภาพ
force	力量	武力	フォース	강제	fuerza	força	memaksa	buộc	erzwingen	forza	forcer	zorla	усилие	قوة	बल	บังคับ
short	短的	簡短	みじかい	짧게	corta	curto	singkat	bài	kurze	corti	courte	kisa	короткая	قصيرة	छोटी	สั้น
present	現在	現任	現在	현재	presente	presentes	sajikan		vorliegenden	presenti	actuel	hediye	настоящее	هدية	मौजूद	ปัจจุบัน
enjoy	享受	享受	楽しむ	즐길	disfrute	aproveite	nikmati		genießen	divertiti	profite	keyif	приятного	استمتع	आनंद	เพลิดเพลิน
horse	馬	馬	うま		caballo	cavalos	kuda	ngựa	pferde	cavallo	chevaux	at	лошадь	حصان	घोड़ा	ม้า
ground	土地	地面	地面	그라운드	terreno	terreno	tanah	đất	gemahlen	ground	moulu	zemin	основание		ग्राउंड	พื้น
count	計算	數	カウント	카운트	conde	conde	hitunglah	đếm	zählung	conte	compter	sayar	граф	كونت	गणना	จำนวนนับ
area	區域	面積	面積	구역	superficie	área	daerah	loạt	gebiet	zona	région	bölge	область	مساحة	क्षेत्र	บริเวณ
charge	指控	電荷	チャージ	청구	cargos	cobrar	tagihan	sạc	gebühr	addebito	charge	hücum	обвинение	التهمة	प्रभार	ประจุ
lunch	午餐	午餐	昼ご飯	점심	almuerzo	almoçar		trưa	mittag	pranzo	déjeuner	öğle	ланч	غداء	लंच	เที่ยง
radio	無線電	電台	ラジオ	라디오방송	radios	rádio	radio	đài	radiosender	radio	radiophonique	radyo	радио	المذياع	रेडियो	วิทยุ
ball	球	球	ボール	공	bola	bola	bola	bóng	kugel	pallone	boule	balo	бал	كرة	गेंद	ลูกบอล
surprise	驚奇	驚喜	驚き	서프라이즈	sorpresa	surpresa	kejutan		überrascht	sorpresa	surprenant	sürpriz	удивление		सरप्राइज़	เซอร์ไพรส์
paper	紙	紙	用紙	종이	papel	papel	koran	giấy	papierindustrie	carta	papier	kâğıt	бумага	الورقة	कागज	กระดาษ
key	鑰匙	鑰匙	キー	키키	llaves	chave	kunci	khóa	taste	chiave	touche	anahtar	ключ	المفتاح	चाबी	กุญแจ
boat	船	船	ボート	보트	barco	barco	kapal	tàu	boote	barca	bateau	kayık	лодке	المركب	नौका	เรือ
gold	黃金	金	ゴールド	골드	oro	ouro	emas	vàng	goldene	oro	doré	altınlar	золотой	ذهبي	सोने	ทอง
fish	魚	魚類	さかな	물고기	pez	peixes	ikan	cá	meeresfrüchte	pesci	poissons	balık	рыбка	مكه	मछली	ปลา
mark	標志	標記	マーク	표시	marcar	marcar	markus	mác	markieren	segna	marquer	işaretle	марк	العلامة	मार्क	เครื่องหมาย
accident	意外事件	意外	アクシデント	교통사고	accidente	acidente	kecelakaan	nạn	unfall	incidente	accident	kaza	авария	حادث	दुर्घटना	อุบัติเหตุ
government	政府	政府	政府	정부	gobierno	governo	pemerintah	phủ	regierungen	governo	gouvernement	devlet	правительство	الحكومة	सरकार	ราชการ
cover	蓋子	覆蓋	表紙	커버	cubierta	cobertura	sampul	bìa	umschlag	copertura	couvercle	koru	обложки	غطاء	आवरण	ปก
certain	確定的			특정	ciertos	certas	tertentu		bestimmten	certi	certaine	belli			निश्चित	
interested	感興趣的	興趣	利子	관심사	interesados	interessada	tertarik	vốn	interessiert	interessata	intéressée	ilgilenen	заинтересованных	المهتمة	रुचि	สนใจ
deep	深的	深	ディープ	깊은	profundo	profunda	sedalam	sâu	tiefe	profonda	profond	derine	глубокую	عميقا	दीप	ลึก
star	星	星星	ほし	별	estrella	estrela	bintang	star	sternchen	stella	étoile	yıldız	звезда	نجمة	तारा	ดาว
sea	海	大海	うみ	바다	mar	mar	laut	biển	meer	mare	mer	deniz	моря	البحر	समुद्र	ทะเล
agree	同意	同意	賛成	동의	coincidir	concordar	setuju		zustimmen	concordare	convenir	kabul	согласен	اتفق	सहमत	ยินยอม
major	主修課	少校	少佐	전공	comandante	major	mayor		großen	maggiore	commandant	binbaşı	основных	رائد	मेजर	เมเจอร์
stick	棍	棍子	スティック	막대기	palo	pau	tongkat	lòi	bleib	bastone	bâton	sopa	держаться	العود	छड़ी	ติด
offer	給予	優惠	オファー	쿠폰	ofrezcan	ofereça	promo		bieten	offerta	offrir	teklifi	предложение	العرض	प्रस्ताव	เสนอ
difficult	困難的	困難	難しい	어려운	dificil	dificil	susah	khó	schwierig	difficile	difficiles	zor	трудно	صعب	कठिन	ยาก
smart	聰明的	聰明	賢い	스마트	listo	esperta	cerdas	minh	schlau	intelligenti	intelligente	zeki	умная	ذكي	स्मार्ट	ฉลาด
personal	私人的	個人	パーソナル	개인적	personales	pessoal	pribadi		persönlichen	personali	personnel	şahsi	личная	شخصيه	पर्सनल	
record	記錄	唱片	レコード	레코드	registro	registro	rekor	album	datensatz	registrare	enregistre	plak	запись	سجل	रेकार्ड	สถิติ
hide	獸皮	隱藏	ヒデ	숨기기	ocultar	esconder	menyembunyikan	giấu	ausblenden	nascondersi	masquer	gizle	скрывать	اخفاء	छुपाएँ	ซ่อน
whether	是否								ob					سواء		
bank	銀行	銀行	銀行	은행	banco	banco	bank	ngân	banken	banca	banques	banka	банк	مصرف	बैंक	ธนาคาร
trip	旅行	旅行	旅行	여행	viaje	viagem	perjalanan	lượt	reise	viaggio	voyage	gezi	поездка	الرحلة	यात्रा	ทริป
public	公衆	公眾	公衆	공공	público	público	publik	công	öffentlicher	pubblica	publics	kamu	общественность	الجمهور	सार्वजनिक	สาธารณชน
list	目錄	名單	リスト	리스트	lista	lista	daftar	kê	liste	lista	liste	liste	перечень	قائمة	सूची	รายการ
afternoon	午後	下午	午後	오후	tarde	tarde	sore	chiều	nachmittags	pomeriggio		öğleden	днем	مساء	दोपहर	บ่าย
brain	腦	腦子		두뇌	cerebro	cérebro	otak	óc	hirn	cervello	cerveaux	beyin	мозг	الدماغ	दिमाग़	สมอง
fix	使固定	修復	フィックス	고쳐	arreglar	corrigir	memperbaiki	fix	korrigieren	fix	correctif	tamir	исправить	اصلاح	फिक्स	แก้
proud	驕傲的	自豪	誇らしい	자랑	orgullosa	orgulhoso	bangga		stolzer	fiero	fier	gururlu	горжусь	فخور	गर्व	ภูมิใจ
service	服務	服務	サービス	서비스	servicio	serviço	jasa		dienstleistung	servizio	service	servis	услуга	الخدمة	सेवा	บริการ
tea	茶	茶葉	おちゃ	홍차	té	chá	teh	trà	tee	tè	thés	cay	чаю	شاي	चाय	ชา
forward	向前的	向前	進む	전진	adelante	encaminhar	maju		vorwärts	inoltra	forward	ileri	вперед	للامام	आगे	
angry	生氣的	生氣	怒り	앵그리	enfadado	zangada	marah	angry	wütend	arrabbiati	énervé	sinirli	злой	غاضبة	गुस्सा	โกรธ
park	公園	樸	公園	공원	parque	parque	taman	viên	freizeitpark	parco	parc	park	парк	حديقة	उद्यान	จอด
soul	靈魂	靈魂	ソウル	영혼	alma	alma	jiwa	hồn	seelen	anima	âmes	ruhu	душу	الروح	आत्मा	วิญญาณ
rich	富裕的	富人	金持ち	부자	rico	ricas	kaya	vương	reiches	ricco	riches	zengin	богат	ثريا	रिच	ริช
blow	吹	吹	ブロウ		soplar	sopra	tiup	hỉ	schlag	soffia	souffler	darbe	удар		उड़ा	เป่า
dress	服裝	裙	ドレス	드레스	vestimenta	vestir	baju	váy	kleidung	vestito	robe	elbise	платье	فستان	परिधान	ชุด
scene	場	場景	現場	장면	escena	cena	adegan	cảnh	tatort	scena	scène	sahne	сцена	مشهد	दृश्य	ฉาก
respect	尊敬	尊敬	尊敬	존경	respeten	respeitar	respek	bai	respekt	rispetti	respecter	saygı	респект	ترا	इज्जत	เคารพ
ice	冰	冰塊		빙빙	hielo	gelo	es	băng	eis	ghiaccio	verglas	buz	лед	ثلج	बर्फ़	ไอซ์
sad	憂愁的	悲哀	悲しい	슬픔	triste	dau	sedih	buồn	traurig	tristi	tristes	hüzün	грустная	حزن	दुखी	เศร้าๆ
cell	單元	細胞	セル	셀프	celda	célula	sel	cell	zelle	cellula	cellules	hücre	ячейка	زنزانة	कक्ष	เซลล์
share	部分	共用	共有	공유해	compartan	compartilhem	bagikan	chia	teile	condividi	partage	paylaşım	доля	مشاركة		แชร์
camera	照相機	鏡頭	カメラ	사진기	cámaras	câmara	kamera	camera	digitalkamera	fotocamera	appareil	kamera	камера	الكاميرا	कैमरा	กล้อง
within	內部								binnen			içinde		ضمن	भीतर	ภายใน
card	卡片	卡	カード	카드	tarjeta	cartão	kartu	bài	visitenkarte	card		kartı	карта	بطاقة	कार्ड	ไพ่
fly	蒼蠅	飛	ハエ	날아라	vuela	voe	terbang	ruồi	fliege	vola	vole	uç	муха	ذبابة	उड़ना	ฟลาย
laugh	笑	笑	笑い	웃어라	ríe	risada	ketawa	cười	lach	risata	rigole	gülün	смех	اضحك	लाफ	หัวเราะ
smell	味道	味道	匂い	냄새	olor	cheiro	penciuman	mùi	geruch	olfatto	odeurs	kokusu	запах	شم	सूंघ	กลิ่น
honest	誠實的	誠實	正直	정직한	sincero	sincero	jujur		ehrlich	sinceri	honnête	dürüst	честным	صادقة	इमानदार	ซื่อสัตย์
often	時常	時常	頻繁	자주	menudo	freqüentemente	seringkali		häufig	spesso	souvent	sıklıkla	нередко	غالبا	अकसर	บ่อย
third	第三	第三	番目	세번째	tercera	terceira	sepertiga		dritter	terzo	troisieme	üçüncüsü	третье	ثالثا	तृतीय	
visit	拜訪	參觀	訪問	방문	visite	visite	kunjungi	khách	besuch	visita	visite	ziyaret	посетить	زور	विज़िट	
judge	法官	法官	ジャッジ	판단	juez	juíz	menghakimi		richter	giudica	magistrat	yargıç	судья	قاضي	जज	ตัดสิน
window	窗戶	窗戶	まど	창문	ventana	janela	jendela	sổ	schaufenster	finestra	hublot	pencere	окна	نافذة	खिड़की	หน้าต่าง
hungry	飢餓的	餓	空腹	배고픈	hambrienta	faminto	lapar	đói	hungernden	affamato	faim	aç	голодные	جائع	भूखे	หิว
relationship	關係	戀愛	リレーションシップ	연애	parentesco	relacionamentos	hubungan		beziehungen	relazione	relation	ilişki	взаимосвязь	علاقة	रिश्ता	สัมพันธ์
prove	證明		証明	증명	probar	provar	buktikan		beweis	dimostrare	prouvez	ispat	доказать			พิสูจน์
private	私人的	隱私	非公開	비공개	privados	privada	swasta	tư	privater	privati	privée	özele	частное	الخاص	प्राइवेट	
wall	牆	壁	ウォール		muralla	parede	tembok	tường	pinnwand	parete	paroi	duvar	стена	حائط	दीवार	กำแพง
seat	座	座位	座席	좌석	asiento	assento	kursi		sitzplatz	sedile	banquette	koltuk	сиденья	مقعد	सीट	
position	位置	職位	位置	직위	posicion	posição	posisi		stellung	posizione	position	konum	позиция	موقف	पद	จุดยืน
realize	了解					realize	sadar		realisieren		réalise			ادرك	एहसास	ตระหนัก
especially	尤其	尤其	特に	특히	especialmente	especialmente	khususnya		besonders	sopratutto	particulièrement	özellikle	особенно	وخاصة	विशेषकर	
machine	機器	機械	マシン	머신	máquina	maquinas	mesin	máy	maschine	macchina	machine	makine	машина	الة	मशीन	เครื่องจักร
art	藝術	美術	アート	미술	arte	arte	seni	art	kunstwerke	arte	artistique	sanat	арт	الفن	कला	ศิลปะ
pleasure	快樂		快感	즐거움	placer	prazer	kesenangan		vergnügen	piacere	plaisir	memnuniyet	удовольствие	سرور	ख़ुशी	
college	學院	學院	カレッジ	대학교	colegio	faculdade	kuliah		kollegium	college	collège	üniversite	коллегия	كلية		วิทยาลัย
cry	叫聲	哭	クライ	울음	llorar	choro	menangis	khốc	schrei	piangi	pleurer	ağlamak	плакать	ابكي	रोता	ร้องไห้
neither	皆不				tampoco	nem		củ	weder		ni		ни			
accept	接受	接受	受け入れ	수락	aceptan	aceitamos	menerima		annehmen	accetti	accepte	kabul	принимаю	نقبل		ยอมรับ
queen	王後	女王	女王	여왕	reina	rainha	ratu	hậu	königin	regina	reine	kraliçe	королева	ملكة	रानी	ควีน
teacher	教師	老師	先生	선생님	maestro	professora	guru	thầy	lehrer	insegnante	professeur	hocam	учитель	استاذ	शिक्षक	ครู
carry	進位	攜帶	運ぶ		llevar		carry	khiêng	tragen	riporto		taşımak	нести	تحمل		พก
teach	教	教		가르쳐	enseñe	ensina	mengajar	dạy	lehren	insegna	enseigner		преподавать		सिखा	สอน
apartment	房間	公寓	アパート	아파트	apartamento		apartement	hộ	ferienwohnungen	appartamento	appartement	daire	квартира	شقة	अपार्टमेंट	
upset	弄翻的		動揺	화나	disgustado	perturbado	kecewa		bestürzt	sconvolto	bouleversé	üzgün	расстроился	مستاء	परेशान	หงุดหงิด
green	綠色	綠色	みどり	녹색	verde	verde	hijau	lục	grün	verde	verte	yeşile	зелёные	اخضر	हरा	เขียว
cute	可愛的	可愛	キュート	귀여워	linda	fofo	lucu	ngoan	süss	carina	mignons	şirin	милые	لطيف	क्यूट	
contact	聯係	接觸	コンタクト	접촉	contacto	contacto	hubungi	lạc	kontaktaufnahme	contatto	contacter	irtibat	контакт	للاتصال	संपर्क	ติดต่อ
joke	笑話	笑話	ジョーク	농담	broma	brincadeira	lelucon	đùa	scherz	battuta	blague	şaka	шутка	مزحة	जोक	มุข
cop	警官	cop	cop	경찰	policía	cop	polisi	cớm	polizist	sbirro	flic	polis	коп	الشرطي		
huge	極大的	巨大	巨大	거대	inmensa	enormes		huge	gewaltig	enormi	énormes	kocaman	огромная	ضخم	विशाल	ใหญ่
store	商店	店	店舗	매장	almacén	conservar	simpan	tùng	geschäft	conservare	stocker	mağazası	магазин	مخزن	स्टोर	
lawyer	律師	律師	弁護士	변호사	letrado	jurista	pengacara		rechtsanwalt	avvocati	avocat	avukat	адвокат	المحامية	वकील	ทนายความ
doubt	懷疑	疑問	疑念	의심	duda	duvido	meragukan	reo	bezweifeln	dubitare	doute	şüphe	сомнения	الشك	संदेह	
continue	繼續		続行	계속	continúe	continuem	lanjutkan		weitermachen	continuare	continuer	devam	продолжить	مواصلة		ต่อ
appreciate	賞識	欣賞			aprecia	agradeço	hargai			apprezzare	apprécier	kıymet	ценю	نقدر	सराहना	ซาบซึ้ง
cat	貓	貓咪	ねこ	고양이	gato	gato	kucing	mèo	katze	gatta	chats	kedi	кэт	القط	बिल्ली	แมว
shop	商店	購物	ショップ	상점	tienda	loja	ruko	shop	geschäft	negozio	boutique	alışveriş	магазин	محل	दुकान	ร้านค้า
village	村莊	村	村落	빌리지	pueblo	vila	kampung	làng	dorf	villaggio	village	köyü	деревне	قرية	गाँव	หมู่บ้าน
field	領域	欄位	フィールド	필드	campo	campo	bidang	trường	feld	campo	champ	alanı	поля	الميدان	फील्ड	สนาม
decision	決定	決定	決断	의사결정	decisión	decisão	keputusan		beschluss	decisione	décision	karar	решение	المقرر	फैसला	
south	南方	南	サウス	남부	sur	sul	selatan	nam	süd	sud	méridional	güney	южная	جنوبي	दक्षिणी	ใต้
slow	慢的	緩慢	遅い	느린	despacito	lento	perlahan	chậm	langsamer	lento	ralentir	yavaş	медленные	بطيء	धीमे	ช้า
island	島	海島			isla	ilha	pulau	đảo	insel	isola	île	adası	острова	الجزيرة	आइलैंड	เกาะ
glass	玻璃	玻璃	グラス	잔다	cristal	vidro	gelas	cốc	glas	vetro	vitre	bardak	стакан	زجاجي	काँच	กระจก
cash	現金	現金	現金	캐시	efectivo	dinheiro	kas	cash	bargeld	contanti	argent	nakit	кэш	النقدية	नकद	แคช
hundred	百	百			cien	cem	seratus	trăm	einhundert	cento	centaine	yüzlük	сотня	مائة	सौ	ร้อย
whose	誰的				cuya	cujo			wessen			kimin	чьи		जिनके	
difference	不同	差額	差異	차이	diferencia	diferenca	bedanya		unterschied	differenze	différence	farkı	отличие	الفرق	भिन्नता	
plane	平面	平面	飛行機	평면	avión	avião	pesawat		flugzeug	aereo	avion	uçak	плоскость	الطائرة	समतल	
push	推	推	プッシュ	밀어	empujar	empurra	mendorong	đẩy	schieben	spingere	poussez	it	толчок	ادفع	पुश	เบ่ง
north	北方	北方	ノース	북부	norte	norte	utara	bắc	nordsee	nord	nord	kuzey	северный	نورث	उत्तर	อุดร
tree	樹	樹	き	나무	árboles	árvore	pohon	cây	baum	albero	sapin	ağaç	дерево	الشجرة	पेड़	ต้นไม้
gift	禮物	禮物	ギフト	선물	obsequio	dádiva	hadiah	tặng	verschenken	dono	cadeau	hediye	подарок	هدية	उपहार	พรสวรรค์
truck	卡車	貨車	トラック	트럭	camiones	camião	truk	trailer	lkw	autocarro	camionnette	kamyonet	грузовик	شاحنة	ट्रक	
bear	熊	熊	くま	베어	oso	ursinho	beruang	gấu	bären	orso	ours	ayı	мишка	الدب	भालू	แบก
board	木板	董事會	ボード	보드	pizarra	tabuleiro	papan	bảng	verwaltungsrat	lavagna	planche	kurulu	доска	لوح	बोर्ड	กระดาน
magic	魔術	魔神	魔法	마술	mágica	mágica	sihir	thuật	magie	magie	magie	sihirli	волшебство	السحر	मैजिक	เวทมนตร์
support	支持	支援	サポート	지원	apoyo	apoio	dukungan		förderung	supporto	soutien	destekle	поддержки	دعم	समर्थन	สนับสนุน
partner	合夥人	伴侶	パートナー	파트너	compañero	sócio	mitra		gesellschafter	socio	associé	ortak	партнер	شريك	साथी	คู่หู
reach	伸出	觸及	リーチ	도달	alcance	alcance	jangkau		reichweite	copertura	portée	erişim	охват	الوصول	पहुँच	
wind	風	風	かぜ	바람	viento	vento	angin	gió	windenergie	vento	vent	rüzgar	ветер	الرياح	हवा	ลม
thousand	千	千			mil	milhares	seribu	nghìn	eintausend	mille	millier	bin	тысячи	الف	हज़ार	พัน
experience	經歷	體驗	エクスペリエンス	경험	experiencia	experiência	pengalaman		erleben	esperienze	expériences	deneyimi	опыт	خبرة	अनुभव	ประสบการณ์
upon	在...之上						upon					üzerine				
computer	電腦	計算機	コンピューター	컴퓨터	computadora	computador	komputer		informatik	computer	ordinateurs	bilgisayar	компьютер	كمبيوتر	कंप्यूटर	คอมพิวเตอร์
planet	行星	行星	惑星	행성	planeta	planeta	planet	tinh	planeten	pianeta	planete	gezegen	планете	كوكب	ग्रहों	
bus	公共汽車	公車	バス	버스	autobus	autocarro	bis	bus	busbahnhof	autobus	autobus	otobüsle	автобус	حافلة	बस	รถเมล์
dirty	骯髒的	髒	汚い	더러운	sucia	sacanagem	kotor	bẩn	schmutzigen	sporco	cochonne	terbiyesiz	грязно	قذرة	गन्दा	สกปรก
search	搜尋	搜尋	検索	찾기	busqueda	procurar	mencari	tìm	durchsuchen	ricerca	chercher	ara	поиск	ابحث	खोजें	ค้นหา
usually	通常	通常	通常	보통	habitualmente	geralmente	biasanya	thuồng	normalerweise		habituellement	genellikle	обычно	عادة	प्रायः	
jump	跳躍	跳	ジャンプ	점프	salto	salto	melompat	nhảy	spring	salto	sauter	atlama	прыгать	القفزة	कूद	โดด
knock	敲	敲	ノック	노크	toc	knock	knock	cốc	klopft	toc		tak	стучать	طق	दस्तक	เคาะ
grow	種植	成長		자라	crecen	crescer	tumbuhkan	trồng	anbauen	crescere	grandir	büyümek	расти	ينمو		เติบโต
worst	最壞	最糟糕	最悪	최악의	peores	piores	terburuk		schlechtesten	peggiori	pire		худшая			
aunt	阿姨	姑姑	叔母	숙모	tía	tia	bibi	dì	tante	zia	tatie	hala	тетя	عمة	चाची	ป้า
river	河	河	かわ	강	rio	rio	sungai	sông	fluss	fiume	fleuve	nehri	ривер	ريفر	नदी	แม่น้ำ
patient	病人	病患	患者	환자	paciente	pacientes	sabar	nhân	geduldig	pazienti	patiente	hasta	пациентка	المريض	मरीज	คนไข้
kitchen	廚房	廚房	キッチン	부엌	cocina	cozinha	dapur	bếp	küchen	cucina	cuisine	mutfak	кухне	مطبخ	रसोई	ทำครัว
final	期末考試	決賽	最終	기말고사	finales	finais	final	final	endgültig	finale	définitif	final	окончательный	النهائي	फ़ाइनल	
escape	逃亡	越獄	エスケープ	탈출	escapada	escapar	kabur	thoát	fliehen	fuga	échapper	kaçmak	побег	هروب	एस्केप	หนี
moon	月亮	月球	つき	달	luna	lua	rembulan	nen	mond	luna	lunaire	ay	мун	قمر	चाँद	จันทร์
address	住址	地址	アドレス	주소	dirección	morada	alamat		anschrift	indirizzo	allocution	adresiniz	адреса	العنوان	पता	
match	比賽	匹配	マッチ	일치하기	coincidir	match	korek	thủ	spiel	corrispondenza	correspondance	eşleşme	матч	ماتش	माचिस	แมตช์
grand	莊重的	grand	グランド	그랜드	gran	grandioso	grand	grand	riesen	grand	grandiose	binlik	гран	جراند	ग्रैंड	
nervous	神經緊張的	緊張	緊張	긴장감	nerviosa	nervoso	gugup	kìm	nervös	nervoso	nerveux	sinirli	нервный	عصبي	घबरा	ประสาท
choose	選擇	選擇	選択	선택하기	elija	escolhe	pilih	chọn	auswählen	scegliete	choisissez	seç	выберите	الاختيار	चुनें	เลือก
themselves	他們自己											kendileri				
decide	決定		決める	결정하기	decidir	decidir	memutuskan		beschließen	decidete	décider		решите	تقرر		
mate	配偶	交配	マテ	짝꿍	mate	companheiro	mate	mate	kamerad	amico	mate		приятель		मेट	
press	壓		プレス	프레스	prensa	imprensa	tekan	nhấn	pressemitteilungen	stampa	appuyez	basın	печати	اضغط	प्रेस	สื่อ
bother	煩擾					incomodo	repot		belästigen			rahatsız			परेशान	
foot	腳	腳	フィート	발	pié	pé	kaki	bộ	fuß	piede	pied	ayak	фут	القدم	पैर	เท้า
blame	過失	責怪	責め	비난	culpa	culpe	menyalahkan	trách	schuld	colpa	blâme	suçla	винить	لوم	दोष	ตำหนิ
type	類型	型態	種類	형식	escribe	digite	jenis	kiểu	art	digita	taper	tipi	тип	النوع	क़िस्म	พิมพ์
heaven	天堂	天國	天国	하늘	cielo	paraíso	sorga		himmel	cielo	paradis	cennet	рай	النعيم	स्वर्ग	สวรรค์
race	種族	比賽	人種	레이스	carrera	raça	balapan	đua	wettrennen	regata	course	irk	гонки	السباق	दौड़	แข่ง
further	更遠的	進一步	さらに						weitere	ulteriori		devamı	далее			
action	行動	動作	アクション	행동	acción	acção	tindakan		aktion	azione	action	eylem	меры	اكشن	क्रिया	
price	價格	價	プライス	가격	precios	preço	harga	giá	preisliste	prezzo	prix	fiyat	прайс	الثمن	कीमत	ราคา
fit	適宜	適合	フィット	fit	apto	apto	fit	hợp	passt	adatta	ajuster	uygun	подходит	صالح	फ़िट	พอดี
favor	好意				favor	favor			bevorzugen		faveur	iyilik	услуга		उपकार	เอาใจ
notice	注意	通知	告示	공지	aviso	aviso	pemberitahuan	chuông	hinweis	bando	remarque	fark	уведомление	الاشعار	नोटिस	สังเกต
smile	微笑	笑	笑顔	미소	sonrisa	sorrir	senyum	cười	lächeln	sorriso	sourire	gülümse	улыбнись	ابتسامة	मुस्कुराहट	ยิ้ม
director	主管	主任	監督	디렉터	directora	directora	sutradara	trương	direktor	regista	directeur	direktör	режиссер	مديرة	निर्देशक	
guard	守衛者	守衛	ガード		guardia	guarda	pengawal	gác	bewachung	guardia	gardes	muhafız	гвардия	الحرس	गार्ड	องครักษ์
begin	開始		始まる	시작	comenzar	começar	mulai		beginnen	inizia	commencez	başlayın	начать		शुरू	เริ่ม
spot	污點	斑點	スポット	스팟	spot	spot	spot	điểm	spot	spot	spot	nokta	место	بقعة		จุด
surprised	感到驚訝的	驚訝	驚き	서프라이즈	sorprendidos	surpreendida	kaget		überrascht	sorpreso	surprise	şaşırdım	удивлена	مندهش	अचंभित	
herself	她自己		自身									kendisi				
ourselves	我們自己											kendimiz				
allow	允許	允許	許可	허용	permitir	permitir	izinkan		erlauben	permetti	permettent		разрешить	السماح		อนุญาต
department	部門	部門	部署	부서	departamento	departamento	departemen	sở	hauptabteilung	reparto	département	bölümü	департамент	القسم	विभाग	แผนก
duty	責任	職責	義務	듀티	deber	dever	kewajiban		pflicht	dazio	devoir	vazife	долг	الواجب	कर्तव्य	หน้าที่
suit	套裝	西裝	スーツ	슈트	traje	naipe	setelan	dress	anzug	tuta	costard		костюм	بذلة	सूट	สูท
bell	鈴	鐘	ベル		campana	campainha	lonceng	chuông	glocke	campana	cloche	çan	колокольчик	بيل	बेल	ระฆัง
west	西方	西邊	ウエスト	서쪽	occidental	ocidente	maghrib	tây	westen	occidentale	occidentale	batıya	запад	ويست	पश्चिम	เวสต์
hero	英雄	英雄	ヒーロー	히어로	heroe	herói	pahlawan	hùng	held	eroe	héro	kahramanlık	герой	بطل	हीरो	วีรบุรุษ
stage	階段	舞台	舞台	스테이지	etapa	palco	pentas	stage	stufe	tappa	étape	sahne	ступень	المنصة	स्टेज	เวที
chicken	小雞	雞肉	鶏肉	치킨	pollito	frango	ayam	gà	hühner	polli	poulet	tavuk	курица	دجاجة	मुर्गी	ไก่
low	低點	低低	低い	낮은	baja	baixa	rendah	thấp	niedrige	basso	basses	alçak	низко	منخفض	निम्न	โลว์
admit	承認		認める	인정	admitir	admitir	mengakui		gestehe	ammette	admettre		признать			ยอมรับ
upstairs	樓上的	樓上	二階	윗층	arriba			lầu	oben			yukarıda	наверх			
arm	手臂	手臂	arm	팔이	brazo	braço	lengan	tay	arm	braccio	bras	kolu	рука	ذراع	भुजा	แขน
kick	踢	踢	キック		patear	pontapé	menendang	đá	treten	calci	botter	tekme	удар	ركلة	किक	ถีบ
twice	兩次	兩次	二度	두번			twice	twice	doppelt				дважды	مرتين		
cross	十字架	十字架	十字架	교차	cruz	cruz	salib	chinh	überqueren	croce	croisée	karşıya	кросс	كروس	क्रास	ข้าม
indeed	的確				ciertamente		memang	inde	tatsächlich	infatti	effectivement	hakikaten	воистину		बेशक	แท้จริง
energy	精力	能量	エネルギー	에너지	energías	energia	tenaga	lượng	energieversorgung	energia	énergie	enerji	энергия	طاقة	ऊर्जा	พลังงาน
waste	浪費	廢棄物		낭비	desperdicio	resíduos	limbah		abfall	spreco	déchets	boşa	отходы	النفايات	बरबाद	เปลือง
favorite	喜歡的事物	最愛	お気に入り	즐겨	favoritos	favorita	kesukaan		lieblings	favorito	préféré	favori	любимая	مفضلة	पसंदीदा	ขวัญใจ
taste	味道	味道	味見		degustar	gosto	rame	nếm	probieren	gusti	goûter	lezzet	вкус	تذوق	स्वाद	รส
prince	王子	王子	プリンス	프린스	principe	principe	pangeran	hoàng	fürst	principe	prince	prens	принц	برنس	राजकुमार	
form	形狀	形式	形式	형식	forma	formar	formulir	mẫu	formular	forma	forme	formu	форме	شكل	प्रपत्र	ฟอร์ม
silly	愚蠢的	傻			tonto	bobo	konyol	silly	dumm	sciocca		şapşal	глупая	سخيف	नादान	โง่
mention	提到	提及	言及	언급	mención	mencionar	menyebutkan		erwähnung	menzionare	mentionner		упомянуть		उल्लेख	
build	建立	建	構築	빌드	construya	construir	membangun		bauen	costruisci	bâtir	inşa	строить	بناء	बिल्ड	สร้าง
throat	咽喉	喉	咽喉	목구멍	garganta	garganta	tenggorokan	họng	kehle	gola	gorge	boğaz	горла	حنجرة	गला	คอ
hole	孔	孔洞	ホール	구멍	agujero	buraco	lubang	lỗ	loch	foro	trou	delik	дыру	ثقب	होल	หลุม
track	軌跡	追蹤	トラック	트랙	pista	trilha	lacak	vết	track	pista	piste	pist	трек	مسار	ट्रैक	แทร็ก
leg	腿	腿		다리	pata	perna	kaki	chân	bein	gamba	patte	bacak	гэн	الساق	टांग	ขา
above	在上方	上方	上の		arriba	acima	diatas	trên	oben	sopra		yukarıdaki	выше	اعلاه	अरदास	เหนือ
breakfast	早餐	早餐	朝ご飯	아침밥	desayuno		sarapan	sáng	frühstück	colazioni	déjeuner	kahvaltı	завтрак	فطور	नाश्ता	
engine	引擎	引擎	エンジン	엔진	motores	motor	mesin	tơ	maschine	motore	moteur	motoru	мотор	المحرك	इंजन	เครื่องยนต์
complete	完全的	完整	コンプリート	완료	completado	completa	melengkapi		komplette	completa	complète	tam	полный	كامل	पूर्ण	สมบูรณ์
video	影像	視訊	ビデオ	동영상	vídeo	vídeo	vidio	video	videospiele	video	vidéo	görüntülü	видео	بالفيديو	विडियो	วีดีโอ
however	然而	然而	しかしながら	그러나			namun		dennoch	tuttavia	toutefois	ancak	однако			
pressure	壓	壓力	気圧	압력	presión	pressões	tekanan		druck	pressioni	pression	basınç	давление	ضغط	दाब	กดดัน
fresh	新鮮的	新鮮	フレッシュ	신선	frescas	frescas	segar	tươi	frischer	freschi	frais	taze	свежее	طازج	फ्रेश	สดๆ
sky	天空	天空	そら	하늘	cielo	ceu	langit	trời	himmel	cielo	ciels	gökyüzü	скай	السما	आकाश	ฟ้า
study	學習	研究	勉強	공부	estudio	estudo	kajian	học	studium	studio	etude	çalış	изучение	دراسة	अध्ययन	เรียน
burn	燒	燒錄	焼き	굽기	arde	queime	terbakar	đốt	brenn	bruciare	brûlure	yansın	ожог	حرق	लिखें	ไหม้
crowd	羣衆	人群	群衆	군중	muchedumbre	multidão	kerumunan		menschenmenge	folla	foule	kalabalık	толпы	الحشد	भीड़	
treat	宴請	對待	トリート		tratarlo	tratem	perlakukan	đãi	behandeln	trattare	traitez		угощение	تعامل	इलाज	ปฏิบัติ
roll	卷	捲			rollo	rola	gulung	cuộn	rollen	rotolare	rouler	rulo	ролл	لفة	रोल	กลิ้ง
double	兩倍	雙	ダブル	더블	dobles	duplicar	ganda	đôi	doppelzimmer	doppio	doubler	ikili	двойная	دبل	दोहरा	ดับเบิล
spirit	精神	精神	精神	스피릿	espíritu	espírito	semangat		geist	spirito	esprit	ruh	дух	الروح	आत्माओं	สปิริต
danger	危險	危險	危険	위험	peligro	perigos	bahaya	nguy	gefahren	pericoli	danger	tehlike	опасности	الخطر	खतरा	อันตราย
cost	代價	費用	費用	비용	coste	custo	biaya	tốn	kosten	costo	coût	maliyeti	цена	الكلفة	लागत	ต้นทุน
empty	空的	空白	空っぽ	비어	vacías	vazios	hampa	rỗng	leere	svuota	vides	bos	пусто	فارغ	रिक्त	ว่างๆ
level	水準	層次	レベル	레벨	nivel	nivel	aras	mức	ebene	livello	niveau	düzey	уровень	مستوى	स्तर	ระดับ
memory	記憶	記憶力	メモリ	추억	recuerdos	memória	kenangan	ức	erinnerungen	memoria	souvenir	bellek	память	الذاكرة	स्मृति	
itself	它本身			자체					selbst		soi					
interest	興趣	興趣	利子	이자	interes	juros	minat	vốn	zinssatz	interessi	intérêts	faizi	проценты	المصلحة	रूचि	ดอกเบี้ย
nose	鼻子	鼻		코	nariz	nariz	hidung	mũi	nasen	naso	nez	burnunu	нос	الانف	नाक	จมูก
following	下列各項	跟著	フォロー	팔로우	siguiente	seguindo	sbb	theo	folgenden	segui	suivantes	takip	подписаться	متابعه		ติดตาม
bathroom	浴室	廁所	風呂	욕실	baño	banheiro		do	badezimmer	bagno		banyo	ванная	حمام	बाथरूम	ห้องน้ำ
band	帶子	樂團	バンド	밴드	banda	banda	band	ban	band	banda	groupe	grup	band	فرقة	बैंड	วง
excited	興奮的	興奮	わくわく	흥분	emocionada	animado	menggairahkan	excite	erregt	emozionata	excité	heyecanla	возбуждают	متحمسة	उत्तेजित	
flight	飛行	班機	フライト	항공편	vuelo	voo	penerbangan	bay	flug	volo	vol	uçuş	полёт	الرحلة	फ्लाइट	
nature	自然	大自然	自然	자연	naturaleza	natureza	alam		natur	natura	nature	tabiat	характер	طبيعة	प्रकृति	สันดาน
raise	上升	加註		올리기	aumento	levantar	angkat	nâng	anheben		élever	zam	поднять		उठाएँ	เลี้ยง
pop	砰然聲	流行	ポップ	pop	pop	estouro	pop	tía	popmusik	pop	pop	pop	поп	البوب		ป็อป
neck	脖子	脖子	ネック		cuello	pescoço	leher	họng	hals	collo	nuque	boynu	шею	الرقبة	गर्दन	คอร์
warm	暖和的	溫暖	あったかい	따뜻하다	cálido	quentes	hangat	ấm	warmen	caldo	chaud	ilık	тепло	دافئة	गरम	อบอุ่น
extra	額外的事物	額外	エクストラ	연장	extra	figurante	kelebihan	cục	zusätzliches	extra	supplémentaires	fazladan	дополнительные	اضافي	अतिरिक्त	พิเศษ
bottle	瓶子	瓶子	ボトル		frasco	frasco	botolnya	chai	flaschen	biberon	bouteille	şişe	бутылка	الزجاجة	बोतल	ขวด
heavy	重的	重	重い	무겁게	pesado	pesado	berat	nặng	schwerer	pesanti	lourde	ağır	тяжелых	ثقيل	भारी	หนักๆ
wild	荒野	狂野	ワイルド	와일드	silvestre	selvagem	liar	hoang	wildnis	selvaggi	sauvage	vahşi	дикий	البرية	जंगली	ดุดัน
simply	簡單地		単に	간단히	sencillamente	simplesmente	sederhananya		einfach	semplicemente	simplement	basitçe		ببساطة	बस	เพียง
animal	動物	動物	アニマル	애니멀	animales	animais	hewan	vật	tier	animale	animale	hayvan	животное	حيوانية	जानवर	สัตว์
camp	露營	露營	キャンプ	캠프	campamentos	acampamento	kemah	trại	lager	accampamento	campement	kampı	кэмп	كامب	कैम्प	ค่าย
medical	醫生	醫療	医学	의학	medico	médica	kedokteran		medizinische	medico	médicaux	sağlık	медицинская	الطبي	चिकित्सीय	
shame	羞恥	羞		부끄러운	verguenza	vergonha	aurat	nhục	schande	vergogna	dommage	utanç	стыд	عيب	शर्म	ละอาย
whom	誰								wem			kimi			जीस	
bird	鳥	伯德	とり	조류	ave	ave	burung	chim	vogelarten	uccello	oiseau	kuş	птичка	الطائر	पक्षी	นก
famous	出名的	著名		유명한	famosa	famosa	terkenal	nổi	berühmter	famosi	fameux	meşhur	известная	شهيرة	मशहूर	ดัง
asleep	睡著的				dormido	dormindo	tidur		eingeschlafen	addormentati	endormie	uykuda	спит	نائم		หลับ
beauty	美	美容	美容	아름다움	belleza	beleza	keindahan		schönheit	bellezza	beauté	güzellik	красота	جمال	ब्यूटी	งาม
driver	駕駛員	駕駛	運転手	드라이버	controlador	condutor	supir	xế	treiber	autista	pilote	sürücüsü	драйвер	سائقا	ड्राईवर	ไดรเวอร์
rain	雨	雨	あめ	비	lluvia	chuva	hujan	mưa	regen	pioggia	pluies	yağmur	дожди	مطر	बारिश	ฝน
large	大的	大型	大きい	대형	grande	grande	besar	lớn	großen	grande	grands	geniş	большой	كبيرة	बड़े	ใหญ่
local	地方性的	當地	ローカル	로컬	locales	locais	lokal		lokale	locale	locale	yerli	местная	محلي	स्थानीय	
stone	石頭	石	ストーン	스톤	gema	pedra	batu	đá	steine	pietre	pierre	taş	камень	ستون	पत्थर	หิน
consider	考慮	考慮		고려해	consideren	considerem	mempertimbangkan		überlegen	consideri	envisager		рассмотрим	اعتبر		พิจารณา
weekend	周末	週末	週末	주말	finde		weekend	weekend	wochenende	weekend	weekend	haftasonu	выходные		वीकएंड	
lay	放置			lay	laicos	leigos	lay	nằm	legen	laici	lay	lay	заложить			
willing	樂意的	將	ウィル		dispuesto	disposto	rela	sẽ	willens	testamento	volonté	istekli	воля	راغب		เต็มใจ
pants	褲子	褲	ズボン	바지	pantalones	calças	celana	quần	hose	pantalone	pantalon	pantolon	брюки	بنطال	पैंट	กางเกง
skin	皮膚	肌膚	スキン	스킨	piel	pele	kulit	da	haut	cute	peau	derisi	кожи	الجلد	चमड़ी	ผิวหนัง
excellent	優良的		優れた	훌륭한	excelente	excelente		đan	exzellente	ottime	excellents	mükemmel	превосходно	ممتازة	उत्कृष्ट	เลิศ
beach	海灘	沙灘	ビーチ	바닷가	playas	praia	pantai	biển	sandstrand	spiagge	plage	sahilde	пляж	شاطئ	समुद्रतट	ชายหาด
beg	乞求	乞求	ベグ	beg	ruego	mendigar	mengemis		bitten	supplica	supplier	yalvarma	умолять	توسل	बेग	
responsible	有責任的	負責		책임	responsable	responsável	bertanggungjawab		verantwortlich	responsabili	responsable	sorumlusu	ответственное	مسؤول	ज़िम्मेदार	
military	軍隊	軍方	軍事	군사	ejército	militares	militer		militärische	militari	armée	askeriye	военный	عسكرية	मिलिट्री	กองทัพ
common	通常的	常見	共通		comunes	comum	common	chung	gemeinsamen	comune	commune	yaygın	общих	شائعة	सामान्य	สามัญ
bottom	底部	下方	ボトム	아래쪽	inferior	fundo	bawah	dưới	unterer	bottom	fond	altta	низ	القاع	तल	ล่าง
whoever	任何人				quienquiera		barangsiapa									
cook	廚子	做飯	コック	요리사	cocinero	cozinhar	masak	nấu	kochen	cucinare	cuisiner	çook	приготовить	الطباخ	कुक	ปรุง
justice	正義	正義	正義	정의	justicia	justiça	keadilan		gerechtigkeit	giustizia	justice	adalet	правосудия	العدل	न्याय	
hall	門廳	廳	ホール		vestíbulo	salão	balai	vắng	halle	padiglione	hall	salon	зал	القاعة		ฮอล
main	主要部分	主要	メイン	메인	principales	principais	utama	chính	wichtigsten	principali	principal	ana	основная	رئيسية	मुख्य	หลัก
necessary	必要的	必要			necesaria	necessários	diperlukan		notwendige	necessario	nécessaires	gerekli	необходимо	ضروري	जरुरी	จำเป็น
although	雖然	儘管		비록	aunque	embora	meskipun		zwar	sebbene	quoique	gerçi	хотя	بالرغم	हालाँकि	แม้ว่า
princess	公主	王妃	王女	공주	infanta	princesa	puteri		fürstin	principesse	princesse	prenses	принцессы	الاميرة	राजकुमारी	
rose	玫瑰	玫瑰	ローズ	장미	rosa	rosa	mawar	ngợi	stieg	rosa	rosé	gülüm	роуз	روز	गुलाब	กุหลาบ
hat	帽子	帽	ハット	모자	gorro	chapéu	topi	mũ	hut	cappello	casquette	şapka	шапка	القبعة	हैट	หมวก
corner	角落	角落	コーナー	구석	rincón	canto	pojok	góc	eck	angolo	coin	köşeye	углу	الركن	कोना	มุม
note	筆記		メモ	노트	nota	nota	catatan	note	anmerkung	nota	remarque	not	нота	ملاحظة	व्याख्या	หมายเหตุ
due	應得的東西	到期	締切		debido	devido	due		fällig	dovuta	dus	vadesi		المستحقة		
correct	正確的		正解	정답	correcto	corrija	betulkan	đúng	berichtigen	corretta	exact	doğru	правильно	صحح	सही	
language	語言	語言	言語	언어	idioma	língua	bahasa	ngữ	amtssprache	linguaggio	langue	dil	язык	لغة	भाषा	ภาษา
fellow	男人						sesama		bursche					زميل		
several	幾個的			여러개	varios	vários	beberapa		mehrere	diversi	plusieurs	birkaç	несколько	عدة	अनेक	หลาย
leader	領導者	領導人	リーダー	리더	dirigente	lider	pemimpin	leader	leiter	leader	meneur	önder	руководитель	زعيم	नेता	ผู้นำ
restaurant	餐館	飯店	レストラン	식당	restaurante	restaurante	restoran		gaststätte	ristorante	gastronomie	restoran	ресторан	المطعم	भोजनालय	
east	東方	東	イースト	동부	este	oriente	timur	đông	östlich	orientale	orientale	doğuya	восточная	شرقي	पूर्वी	
blind	蒙蔽物	瞎子	ブラインド	블라인드	ciegos	cega	buta	mù	blinder	cieca	aveugle	kör	слепая	عمياء	ब्लाइंड	บอด
cup	杯子	盃	カップ	cup	taza	xícara	gelas	cốc	pokal	tazza	gobelet	kupa	чашка	كوب	कप	คัพ
conversation	會話	對話	会話	대화하기	conversación	conversação	percakapan		konversation	conversazioni	conversation	muhabbet	переписку	المحادثة	वार्तालाप	สนทนา
nor	也不				ni	nem	nor		noch	nor	nor			ولا		
speed	速率	速度	速度	속력	rapidez	rapidez	kecepatan	spe	geschwindigkeit	velocità	vitesses	hızlı	скорость	سبيد	रफ्तार	ความเร็ว
health	健康	健康	健康	건강	salud	saude	kesehatan	khỏe	gesundheit	sanità	sante	sağlıkla	здоровья	الصحة	स्वास्थ्य	สุขภาพ
advice	忠告	建議	助言	충고	consejos	assessoria	nasihat	khuyên	beratung	consulenza	conseil	öğüt	советы	المشورة	सलाह	
beyond	超過	超越	ビヨンド	비욘드	beyond	além	melampaui		hinaus	aldilà	beyond	ötesinde	помимо		परे	
rule	規則	細則	ルール	법칙	regla	regra	kaidah	luật	vorschrift	regola	règle	kural	правило	القاعدة	शासन	ปกครอง
hardly	剛剛				apenas	dificilmente			kaum	difficilmente			едва			
cousin	堂兄弟姊妹	表姐	従姉妹	사촌	primo	primo	sepupu		vetter	cugino	cousine	kuzen	кузина			ญาติ
trial	審判	審訊	公判	재판	juicio	julgamento	sidang		testversion	processo	essai	duruşma		محاكمة	मुकदमा	
account	報告	帳號	口座	계좌	cuenta	conta	rekening		rechnung	conto	compte	hesap	счёт	الحساب	खाता	บัญชี
file	檔案	文件	ファイル	파일	fichero	arquivo	berkas	tệp	datei	file	dossier	dosya	файл	ملف	फाइल	แฟ้ม
tape	帶子	帶子	テープ	테이프	cinta	fita	pita	băng	band	cassetta	ruban	bant	кассета	الشريط	टेप	เทป
milk	奶	乳	ミルク	우유	leche	leite	susu	sữa	milchprodukte	latte	lait	süt	молочный	لبن	दूध	นม
powerful	有力的	強大	パワフル	강력	poderosas	poderosas	ampuh		mächtig	potente	puissant	güçlü	могущественный	قوى	शक्तिशाली	
manager	經理	管理者	店長	관리자	gerente	gerenciador	manajer		geschäftsführer	gestore	gestionnaire	yöneticisi	менеджер	المدير	प्रबंधक	
practice	實踐	實踐	練習	연습	practica	praticar	praktek		üben	pratica	pratiquer	antrenman	практике	التدريب	अभ्यास	ฝึก
pardon	原諒		恩赦		perdon	perdão	grasi		vergebung		pardonnez		пардон			
vote	投票	表決	投票	투표	voto	votação	suara	vote	abstimmung	vota	votez	oylar	голосования	التصويت	वोट	โหวต
national	國家的	國家	国民	국립	nacionales	nacionais	gimn	gạt	nationaler	nazionale	nationaux	millî	национальные	الوطنية	राष्टीय	ชาติ
super	跑龍套角色	超	スーパー	슈퍼	súper	super	super	siêu	super	super	super	süper	супер	سوبر	सूपर	
natural	自然的	自然	自然	자연	naturalidad	naturais	alamiah	chích	natürlichen	naturali	naturel	doğal	естественные	الطبيعية	स्वाभाविक	ธรรมชาติ
copy	副本	複製	コピー	복사	copiar	copiar	menyalin	chép	abschrift	copiare	copiez	kopya	копирование	نسخة	नक़ल	สำเนา
plus	加上	加上	プラス	플러스	además	plus	ditambah	cộng	zzgl	plus	plus	artı	плюс	زايد	प्लस	บวก
cake	蛋糕	蛋糕	ケーキ	케이크	pastel	bolos	kue	bánh	torten	torta	gateau	pasta	торт	كعك	केक	เค้ก
freedom	自由	自由	自由	자유	libertad	liberdade	kebebasan	do	meinungsfreiheit	libertà	liberté	özgürlük	свободы	حرية	आज़ादी	เสรีภาพ
among	在...之中				entre					tra	parmis	arasında	среди			
challenge	挑戰	挑戰	チャレンジ	도전	impugnación	desafio	tantangan	thạch	herausforderung	sfida	gageure	meydan	задача	التحدي	चुनौती	ท้าทาย
market	市場	市場	市場	시장	mercado	mercado	pasar	chợ	markt	mercato	marché	pazarı	рынок	سوق	बाजार	ตลาด
meat	肉	肉	にく	고기	carne	carne	daging	thịt	fleisch	carne	viande	et	мясо	اللحم	गोश्त	เนื้อ
towards	向			향해	hacia					verso	vers			نحو		
student	學生	學生	生徒	학생	alumno	aluno	pelajar	bmi	schüler	studenti	étudiant	öğrenci	студентка	الطالب	छात्र	นักเรียน
size	大小	大小	サイズ	사이즈	talla	tamanho	ukuran	cỡ	größe	taglia	taille	boyut	размеры	المقاس	आकार	ขนาด
color	顏色	色	カラー	색상	color	cores	warna	nhuộm	farbe	colori	couleur	renk	цвет	لون	रंग	สี
loud	大聲的	大聲			ruidoso	alto	nyaring	loud	lauten	rumoroso	bruyant	gürültülü	громко	عال	जोर	ดังๆ
photo	相片	像片	写真	사진	fotografía	foto	foto	foto	foto	foto	photo	fotograf	фотография	صورة	फोटो	ภาพถ่าย
nearly	幾乎		ほぼ		casi	quase	hampir		beinahe	quasi	presque	nerdeyse	почти			
sight	景觀	視力	光景	광경			penglihatan		anblick				зрение	البصر		สายตา
bridge	橋	橋	はし	다리	puente	ponte	anjungan	cầu	brücken	ponte	pont	briç	мостик	بريدج	ब्रिज	สะพาน
serve	可作...用	服務	サーブ		servir	sirva	sajikan		aufschlag	servite	servir	hizmet	подавать	يخدم		เสิร์ฟ
center	中心	中心	センター	중앙	centrar	centralizar	tengah	tâm	zentrum	centra	centrer	merkezi	центр	سنتر	केन्द्र	กึ่งกลาง
pack	包裹	包	パック		envase	pacote	paket	gói	rucksack	confezione	pack	paketle	стаи	حزمة	पैक	แพ็ค
doc	通信部	doc	ドク	doc	doc	doutora	mbah	doc	dok	doc	toubib	doktor	док		दस्तावेज़	หมอ
project	計畫	項目	プロジェクト	프로젝트	proyecto	projeto	proyek		projekt	progetto	projet	proje	проекта	مشروع	परियोजना	โครงการ
example	例子	範例		예제	ejemplo	exemplo	contoh	dụ	beispiel	esempio	exemple	örneği	пример	مثال	उदाहरण	ตัวอย่าง
trick	詭計	戲法	トリック	속임수	truco	truque	trik	bịp	tricks	trucco	astuce	numara	фокус	تريك	तरकीब	ทริค
science	科學	科學	理科	과학	ciencia	ciências	ilmu	khoa	naturwissenschaften	scienze	scientifique	fen	наука	العلوم	विज्ञान	วิทยาศาสตร์
travel	旅行	旅行	旅行	여행	viajar	viajar	perjalanan	du	reise	viaggi	voyage	yolculuk	поездки	سفر	सफर	
character	個性	字元	文字	성격	carácter	carácter	tokoh		figur	carattere	caractère	karakteri	характер	الشخصية	कैरेक्टर	
survive	比...活得長			생존	sobrevive	sobreviver			überleben	sopravvivere	survivent		выжить		जीवित	รอด
target	目標	目標	ターゲット	타깃	objetivo	alvo	menargetkan	đo	ziel	bersaglio	cibles	hedef	мишень	هدف	टार्गेट	เป้า
feed	飼料	動態	フィード	피드	alimentación	feed	pakan	feed	füttern	mangimi	nourrir	akış	ленте	تغذية	फ़ीड	ฟีด
nurse	護士	護士	ナース	간호사	enfermera	enfermeira	perawat		krankenpfleger	infermiere	infirmier	hemşire	сестра	الممرضة	नर्स	พยาบาล
oil	油	油	石油	오일	aceite	azeite	oli	nhớt	heizöl	olio	huiles	petrol	нефти	النفط	तेल	น้ำมัน
belong	屬於		属する		perteneces	pertencem	milik		gehöre	appartenere	appartiennent	ait	принадлежать	تنتمي		
discuss	討論	討論	話し合う	토론하기	discuta	discuta	membahas		diskutieren	discutere	discuter	tartışmak	обсудить	تناقش		อภิปราย
view	視野	檢視	表示	조회	vistas	vista	melihat	xem	aussicht	vista	afficher	gör	посмотреть	عرض	देखें	ดู
chair	椅子	椅	いす	의자	silla	cadeira	ketua	ghế	stühle	sedia	chaise	koltuk	председатель	الكرسي	कुर्सी	เก้าอี้
strike	罷工	罷工	ストライキ	파업	huelga	greve	mogok	đâm	streik	sciopero	frappe	grev	забастовку	اضراب	हड़ताल	
fill	裝滿	填寫	埋める	채워	rellena	preenche	mengisi	tô	füllung	riempimento	remplissage	doldur	заполнить	ملء	भरें	กรอก
condition	情況	條件	状態	조건	condicion	condição	syarat	tiêm	bedingung	condizione	état	durum	условие	حالة	हालत	เงื่อนไข
mountain	山	山	やま	산	montaña	montanha	gunung	núi	berge	montagna	montagne	dağ	горы	ماونتن	पहाड़	ภูเขา
brown	褐色	棕	褐色	갈색	moreno	marrom	coklat	nâu	braune	marrone	marron	kumral	браун	اسمر	ब्राउन	
society	社會	社會	社会	사회	sociedad	sociedade	masyarakat		gesellschaft	società	société	topluluk	общество	مجتمع	समाज	สังคม
shirt	襯衫	襯衣	シャツ	셔츠	camiseta	camiseta	baju	áo	hemden	camicia	chemisier	gömlek	рубашка	قميص	कमीज	เสื้อ
comfortable	舒服的	舒服	快適		cómodo	confortável	nyaman		komfortable	confortevole	confortables	konforlu	удобный	مريح	सहज	สะดวก
meaning	意義	含義	意味	의미	significado	significando	arti		sinn	significato	signification	anlam	значение	بمعنى	अर्थ	
guest	客人	賓客	ゲスト	게스트로	invitada	convidado	tamu	khách	gästezimmer	ospiti	invité	konuk	гость	ضيف	मेहमान	แขก
dry	乾的	乾燥	辛口	건조	secos	seca	mengeringkan	lau	trocknen	asciutto	sèche	kuru	сухая	الجافة	सूखा	แห้ง
female	女性	女	女性	암컷	mujer	mulher	permpuan	nữ	weiblich	femmina	femelle	kadın	женское	الانثى	स्त्री	หญิง
universe	宇宙	宇宙	宇宙	우주	universo	universo	semesta		universums	universo	univers	kainat	вселенная	الكون	ब्रह्माण्ड	ภพ
prepare	準備		準備	준비하기	preparación	preparar	mempersiapkan		bereiten	preparare	prépare		приготовиться		तैयारी	เตรียม
opinion	意見	意見	意見	의견	dictamen	opinião	opini		gutachten	parere	avis		мнение	الراي	राय	
soldier	軍人	戰士	兵士	군인	soldados	soldado	tentara	lính	soldaten	soldati	soldat	asker	солдат	جندي	सैनिक	ทหาร
wash	洗	洗洗	洗う	씻기	lavar	lavagem	cuci	rửa	waschen	lavaggio	lavage	yıkama	мыть	غسل	धुलाई	ล้าง
program	節目	方案	プログラム	프로그램	programar	programar	program	trắc	programm	programma	programme	programı	программа	البرنامج	प्रोग्राम	โปรแกรม
heat	熱	熱	ヒート	더위	calor	calor	panasnya	nhiệt	wärme	calore	chaleur	sıcaklık	тепло	الحراره	गर्मी	ร้อน
usual	平常的	平時		평상시	habitual	habitual	biasa		übliche	soliti	habituel	olağan		المعتاد		ปกติ
ticket	票	售票	切符	티켓	pasaje	ingresso	tiket	vé	fahrkarte	biglietto	billet	bilet	билет	تذكرة	टिकट	ตั๋ว
prefer	寧可			선호	prefiera	prefere			vorziehen	preferisci	préfère		предпочитают			
male	男人	男性	男性	남성	macho	macho	jantan	buồng	männlichen	maschile	mâle	erkek	мужской	ذكرا	पुरुष	ตัวผู้
base	底部	基地	塩基	기지	base	base	dasar	base	grundlage	base	base	üs	база	القاعدة	बेस	ฐาน
lift	舉起	抬	エレベーター	상승	levantar	levantar	angkat	nâng	anheben	ascensore	soulever	kaldırın	поднять	ارفع	लिफ़्ट	ยก
command	命令	命令	指揮	커맨드	mando	comando	perintah	lệnh	kommandos	comandi	commandement	komut	команда	امر	कमांड	
cream	乳酪	奶油	クリーム	크림	cremas	nata	krim	kem	sahne	panna	crèmes	kremalı	сливки	الكريم	क्रीम	ครีม
create	創造	創建	作成	만듭니다	crear	crie	buat	tạo	erstellen	crea	créer	oluştur	создать	يخلق	बनाएं	สร้าง
total	全體的	共計	合計	총액	totales	total	total	tổng	gesamtbetrag	totale	totale	toplam	всего	مجموع	कुल	รวม
birth	出生	出生	誕生	출생	nacimientos	parto	kelahiran	sinh	geburten	nascita	naissance	doğumu	роды	ميلاد	जनम	กำเนิด
noise	噪音	噪聲	ノイズ	소음	ruidos	ruídos	bising	nhiễu	geräusche	rumore	bruits	ses	шум	ضجيج	शोर	เสียง
social	社會的	社會	ソーシャル	사회주의	sociales	sociais	sosial		soziale	sociale	sociale	toplumsal	социальное	اجتماعية	सामाजिक	สังคม
brilliant	光輝的	輝煌	ブリリアント		brillante	brilhante	brilian	brilliant	brillant	brillanti	brillant		блестяще		शानदार	
tie	帶子	領結	引き分け	넥타이	ate	empate	dasi	đính	krawatte	cravatta	cravate	beraberlik	ничья	تعادل	टाई	มัด
ours	我們的			우리의	nuestra	nossa	our	plr	unseres	nostra	nôtre	bizimkiler	наши	ملكنا		
mister	先生		ミスター	미스터	señor	senhor	mister	mister	herr	mister	monsieur	beyefendi	мистер	مستر	मिस्टर	มิสเตอร์
focus	焦點	聚焦	焦点	집중	enfoque	focar	fokus		schwerpunkt	concentrarsi	concentrer	odak	фокус	ركز	फोकस	โฟกัส
exist	存在			존재	existir	existem	eksis		existieren	esisto	existent				मौजूद	
draw	拉	繪製	引き分け	추첨	dibujar	desenhar	imbang	vẽ	zeichnen	disegna	tirage		рисовать	ارسم	खींचें	วาด
purpose	目的		目的	목적	proposito	finalidade	tujuan		zweck	scopo	objet	amaç	цель	غرض	उद्देश्य	วัตถุประสงค์
season	季節	季	季節	시즌	temporada	temporada	musim	mùa	spielzeit	stagione	saison	sezonu	сезон	موسم	मौसम	ฤดูกาล
suggest	提議		提案	제안	sugieren	sugere	sarankan		schlage	suggerisci	proposer	öner	предложите	اقتراح	सुझाएँ	แนะนำ
joy	歡喜	快樂	ジョイ	기쁨	alegria	alegria	sukacita	joy	lebensfreude	allegria	joie	sevinç	радости	فرح	खुशी	จอย
distance	距離	距離	距離	거리	distancias	distância	kejauhan		abstand	distanze	éloignement	uzaklık	расстояние	المسافة	दूरी	
whenever	每當	每當					kapanpun			ogniqualvolta				كلما		
shower	陣雨	洗澡	シャワー	샤워	ducha	chuveiro	pancuran	tắm	dusche	doccia	douches	dus	душа	استحمام	बरसात	ฝักบัว
weak	不牢固的	弱	弱い	약한	débiles	fracos	lemah	yếu	schwache	debole	faiblesse	zayıf	слабая	ضعيف	निर्बल	อ่อนแอ
lonely	孤單的	孤單	孤独	외로워	solitaria	solitária	kesepian		einsamer	solitario	solitude	yalniz	одинокая	وحيدة	लोनली	เหงา
tiny	很少的	小小	タイニー		pequeño	minúsculo	kecil	xíu	klein	minuscolo	minuscule	minik	крошечный	تايني	नन्हा	จิ๋ว
desk	書桌	書桌	つくえ	책상	escritorio	secretária	meja	bàn	schreibtisch	scrivania		masası	стол	منضدة	डेस्क	
pool	池	撞球	プール	수영장	billar	piscina	kolam		freibad	piscina	piscine	bilardo	пул	المسبح	पूल	สระ
settle	有背長椅				conformarse		menetap		begleichen					تسوية		
weight	重	重量	重量	무게	peso	peso	berat	cân	gewichtung	peso	poids	ağırlığı	вес	الوزن	भार	
bite	咬	咬	噛む	깨물어	mordedura	trinca	menggigit	bit	beißen	mordi	bouchée	isırık	укус	عضة	काटो	กัด
interview	面談	面試	面接	인터뷰	entrevista	entrevista	wawancarai	phỏng	befragung	intervista	entrevue	röportaj	собеседование	المقابلة	साक्षात्कार	สัมภาษณ์
ancient	古代的	古代	古代	고대	antiguo	antiga	kuno		alte	antico	antiquité	eskiler	древний	قديم	प्राचीन	โบราณ
handsome	英俊的	帥哥	ハンサム		guapo	bonitão	tampan		hübscher		beau	yakışıklı	красавец	وسيم	हैंडसम	หล่อ
unit	單位	股	単位	유닛	unidad	unidade	satuan		einheit	unità	unité	birlik	подразделение	وحدة	यूनिट	ยูนิต
fan	風扇	樊	ファン		abanico	ventilador	penggemar	quạt	fächer	ventilatore	ventilateur	taraftar	поклонник	نصير	फ़ैन	พัดลม
gentleman	紳士	紳士	紳士	신사	caballero	cavalheiro	gentleman		gentleman	gentiluomo	gentilhomme	beyefendi	джентльмен		सज्जन	
introduce	介紹	引入			introducir	introduzir	perkenalkan		vorstellen	introdurre	introduire					
fate	命運	命運	運命	운명	destino	destino	nasib	phạn	schicksal	sorte	fatalité	kısmet	судьбу	القدر	तकदीर	ชะตา
add	增加	加上	追加	추가하기	agregar	adicione	tambah	thêm	hinzufügen	aggiungere	ajout	ekleyin	добавить	يضاف	जोड़ें	เพิ่ม
alarm	驚恐		アラーム	알람	alarmas	alarmes	alarm		alarmanlage	allarme	alarmes	alarmı	тревога	انذار	सचेतक	
member	成員	會員	メンバ	멤버	miembro	membro	anggota		mitglieds	membro	membres	üye	участник	عضوة	सदस्य	สมาชิก
enter	進入	輸入		입력	entrar	entra	masukkan	nhập	geben	inserisci	entrer	girin	войти	ادخال	एंटर	ป้อน
garden	花園	園	庭園	가든	jardín	jardim	masya	vườn	gartenanlage	giardino	jardins	bahçe	гарден	حديقة	बगीचा	สวน
brave	勇敢的	勇者	ブレイブ	용감한	valiente	bravo	berani		tapfer	coraggiosi	braves	cesur	храбрый	شجاع	बहादुर	กล้า
model	模型	模範	モデル	모델	modelos	modelo	model	model	vorbild	modello	modele	manken	модели	الموديل		โมเดล
finger	手指	指頭	フィンガー	핑거	dedo	dedo	jari	finger	fingern	dito	doigt	parmağı	палец	اصبع	फिंगर	นิ้ว
medicine	藥	藥品	医学	의학	medicina	remédio	kedokteran	thuốc	medikament	medicina	médecine	ilaçlar	медицина	الطب	दवा	เวชศาสตร์
flat	平坦的	平面	フラット	평평한	plano		kempes	phẳng	flach		plats	daire	квартиру	مسطح	फ्लैट	แบน
weather	天氣	天氣	天気	날씨	clima	clima	cuaca		temperaturen	meteo	temps	hava	погода	الجو	मौसम	อากาศ
path	路徑	路徑	パス	경로	sendero	caminho	jalur		trasse	percorso	sentier	yolu	путь	الصراط	पथ	พาธ
soft	軟的	軟軟	やわらかい	부드러워	suave	suave	empuk	mềm	weicher	soffice	douce	yumuşak	мягкий	ناعمة	नर्म	นิ่ม
style	風格	樣式	スタイル	스타일	estilo	estilo	gaya	style	stil	stile	style	tarz	стиль	ستايل	शैली	สไตล์
nope	不				nop		nope	không	nein			yok	неа		नहींं	
speech	演講	講話	音声	연설	discurso	discurso	pidato		vortrag	discorso	discours	konusma	речь	خطبة	स्पीच	สุนทรพจน์
shake	搖動	搖晃	振る	흔들리기	sacudida	treme	berjabat	lắc	schütteln	scuotere	agiter	salla		هز	शेक	เขย่า
snow	雪	下雪	ゆき	스노우	nieve	neve	salju	tuyết	schnee	neve	neige	kar	снег	ثلج	बरफ	หิมะ
lake	湖	湖泊		호수	lagos	lago	danau	hồ	see	lago	lac	gol	озеро	ليك	झील	ทะเลสาบ
bright	明亮的	明亮	ブライト	밝아	luminoso	brilhante	terang	sáng	strahlend	luminoso	brillant	parlak	яркие	لامع	उज्ज्वल	สดใส
roof	屋頂	屋頂	屋上	옥상	azotea	telhado	atap	mái	dach	tetto	toit	çatı	крыши	السقف	छतों	หลังคา
paint	油漆	畫	ペンキ	페인트	pintar	tinta	cat	sơn	farbe	vernice	peinture	boya	краски	طلاء	पेंट	ทาสี
post	柱	張貼	ポスト	게시	poste	postar	kiriman	đăng	beitrag	post	publier	gönderi	публикация	منشور	पोस्ट	โพสต์
sugar	糖	食糖	砂糖	슈가	azucar	açúcares	gula	đường	zuckergehalt	zucchero	sucre	şeker	сахар	سكر	चीनी	น้ำตาล
damage	損害	損傷	被害	피해	daños	dano	kerusakan		schädigung	danni	dégats	zarar	ущерб	الاضرار	नुक्सान	
silence	沉默	寂靜	サイレンス	사일런스	silencio	silencio	keheningan	tiet	stille	silenzio	silences	sessizlik	молчание	السكوت	मौन	เงียบ
success	成功	成功	成功	성공	exitos	sucessos	sukses		erfolg	successi	succes	başarılar	успех	ناجحة	सफलता	ความสำเร็จ
wet	溼氣	濕	濡れ	젖은	mojados	molhado	basah	trơn	feucht	umido	humide	islak	мокрый	الرطب	भीग	เปียก
amount	總數	金額	金額	금액	monto	quantia	jumlah		betrag	ammontare	montant	miktarı	сумма	المبلغ	मात्रा	จำนวน
manage	處理	管理	管理	관리하기	administra	gerir	kelola		handhaben	gestite	gérer	yönet	управлять	ادارة	प्रबंधन	จัดการ
safety	安全		安全	안전	seguridad	segurança	keselamatan		arbeitssicherheit	sicurezza	sûreté	güvenliği	безопасность	السلامة	सुरक्षा	
block	街區	區塊	ブロック	차단	bloque	bloqueio	blok	khối	sperren	bloccare	bloquer	engelle	заблокировать	كتلة	खंड	บล็อก
contract	合約	合同	契約	계약	contractuales	contrato	kontrak		arbeitsvertrag	contratto	contrat	sözleşme	контракт	تعاقد	संविदा	สัญญา
dig	挖	挖	ディグ		excavar	escavar	menggali	đào	graben	scavo	creuser	kaz	копать	حفر	खुदाई	ขุด
trade	貿易	貿易	貿易	무역	intercambios		barter	trade	außenhandel	commercio	commerce	takas	торговли	تجارة	व्यापार	แลก
football	足球	足球	フットボール	축구	fútbol	futebol	sepakbola		fußballspiel	calcio	football	futbol	футбол		फुटबाल	ฟุตบอล
reality	實在	現實	リアリティ	리얼리티	realidad	realidade	kenyataan		realitäten	realtà	réalité	hakikat	реальность	واقع	हकीकत	เรียลลิตี้
gate	門	門	ゲート	대문	portón	portão	gerbang	cổng	tor	cancello	porte	kapısı	врата	البوابة	गेट	เกต
spread	傳播	傳播	拡散		propagación	espalhe	disebarkan	tán	verteilen	spread	propagation	yayıldı		انشر	फैला	แพร่
sudden	突然				repentino	repentino	mendadak		plötzlich	improvvisa	soudaine	aniden	внезапный		अचानक	กะทันหัน
coat	外套	外衣	コート	외투	saco	casaco	mantel	khoác	jacke	cappotto	manteau	palto	пальто	معطف	कोट	โค้ท
cheese	乳酪	乳酪	チーズ	치즈	queso	queijo	keju	cheese	käse	formaggio	fromages	peynirli	сыр	جبن	चीज़	ชีส
spring	春天	春	はる	봄	primavera	primavera	pegas	xuân	frühling	molla	printemps	ilkbahar	весна	ربيع	स्प्रिंग	สปริง
page	頁		ページ	페이지	pagina	pagina	halaman	trang	seite	pagine	pages	sayfaya	страница	صفحة	पृष्ठ	เพจ
castle	城堡	城堡	キャッスル		castillo	castelo	kastil	đài	schloss	castello	château	şato	замок	قلعة	किला	ปราสาท
storm	暴風雨	暴風	ストーム	폭풍	tormenta	tempestade	badai	bão	unwetter	tempesta	orage	fırtına	шторм	عاصفة	आंधी	พายุ
artist	藝術家	藝術家	芸術家	음악가	artista	artista	artis		maler	artista	artiste	ressam	исполнитель	فنان	कलाकार	ศิลปิน
hill	小山	希爾	ヒル	언덕	colina	colina	bukit	đồi	anhöhe	colle	colline	tepe	холм	تل	पहाड़ी	เนิน
exciting	令人興奮的		わくわく	흥분	emocionante	emocionante	menggairahkan	excite	aufregend	entusiasmante	excitant	heyecan	возбуждают	مثيرة	उत्साहजनक	
expensive	貴的	昂貴	高い	비싼	costoso	cara	mahalnya	đắt	teure	costosi	coûteux	pahalı	дорогое	غالية	महंगा	แพงๆ
forest	森林	森林	もり	숲	bosque	floresta	hutan	rừng	wald	foreste	forestier	orman	леса	الغابات	जंगल	ป่า
lesson	課	教訓	教訓	레슨	lección	lição	pelajaran		lektion	lezione	leçon	ders	урок	الدرس	पाठ	
bread	面包	麵包	パン		pan	pães	roti	mì	brot	pane	pain	ekmek	хлеба	الخبز	रोटी	ขนมปัง
subject	科目	主題	主体	주제	sujeto	sujeito	subyek		gegenstand	soggetto	objet	denek	предмет	الموضوع	विषय	หัวข้อ
legal	法律的			법률	legales	jurídica	hukum		rechtlichen	legale	juridique	yasal	юридический	قانوني	लीगल	กฎหมาย
ill	疾病	病	病気		enfermo	doente	ill	ốm	krank	ill	malade		больна		बीमार	ป่วย
mood	心情	心境	気分	기분	animo	disposição	suasana	mood	laune	umore	humeur	ruh	настроение	مزاج	मिजाज़	อารมณ์
owner	擁有者	所有者	オーナー	주인	propietario	dona	pemilik	hữu	besitzer	proprietaria	propriétaire	sahibi	хозяин	صاحب	स्वामी	เจ้าของ
loss	損失	滅失	損失	상실	pérdidas	perda	kerugian	mát	verlust	perdita	perte	kayıp	потери	خسارة	नुकसान	
secretary	祕書	秘書	秘書	비서	secretaria	secretária	sekretaris		sekretärin	segretario	secrétaire	sekreter	секретарь	سكرتيرة	सचिव	เลขา
likely	有可能的			가능성	probablemente	provavelmente	kemungkinan		voraussichtlich	probabili	probable	muhtemel	вероятно		संभावना	
rent	租金	房租	レンタル	임대료	alquiler	aluguel	disewa	thuê	mieten		loyer	kiralama	аренда	ايجار	किराए	เช่า
connection	連接		つながり	커넥션	conexion	ligação	sambungan	hã	verbindung	connessione	branchement	bağ	связь	اتصال	कनेक्शन	
painting	畫	畫畫	絵画	페인트	cuadro	pintar	melukis	tranh	lackierung	verniciatura	peinture	tablo	картина	اللوحة	चित्रकारी	จิตรกรรม
foreign	外國的	外國	外国	외국인	extranjeras	estrangeiro	asing		außenpolitik	straniera	étranger	yabancı	иностранный	اجنبي	विदेश	ต่างด้าว
century	世紀	世紀	世紀	세기	siglo	século	abad		jahrhundert	secolo	siecle	yüzyıl	век	قرن	शतक	ศตวรรษ
pair	一雙	配對	ペア		par	par	sepasang	cặp	paar	coppia	paire	çifti	пара		जोड़ी	คู่
pocket	口袋	口袋	ポケット	포켓	bolsillo	bolso	saku	giỏ	tasche	tasca	poches	cepte	карман	الجيب	जेब	
farm	農場	農場	農場	농장	granja	fazenda	perkebunan	farm	hof	fattoria	ferme	çiftlik	фермы	المزرعة	खेत	ไร่
bike	自行車	單車	バイク	자전거	bici	mota	sepeda		fahrräder	bicicletta	bicyclette	motosiklet	велосипед	الدراجة	बाइक	จักรยาน
obvious	明顯的			명백하다	obvio	óbvia			offensichtlichen	ovvia	évident	bariz	очевидные		प्रत्यक्ष	
university	大學	大學	大学	대학교	universitario	universidade	universitas		universität	università	université	üniversite	университет	جامعة	विश्वविद्यालय	มหาวิทยาลัย
square	正方形	正方形	正方形	제곱	plaza	quadrada	persegi	đc	rechteck	quadrati	carré	karesi	площадь	مربعة	वर्ग	ตาราง
grandfather	祖父	祖父	おじいさん	할아버지	abuelo	avô	kakek	nội	großvaters	nonno		dede	деда	الجد	दादाजी	ปู่
tongue	舌	舌頭			lengua	língua	lidah	lưỡi	zungen			dil	язык	لسان	जीभ	ลิ้น
cancer	癌	癌症			cáncer	câncer	kanker		krebserkrankungen	tumori	cancer	yengeç	рак	السرطان	कर्क	มะเร็ง
clock	時鐘	鐘	とけい	시계	reloj	relógio	jam		uhrzeit	orologio	horloge	saat	часы	الساعة	घड़ी	นาฬิกา
ocean	海洋	大洋	大洋	바다	océano	oceanos	samudera	biển	ozean	oceani	océan	okyanus	океан	المحيطات	महासागर	มหาสมุทร
tour	旅遊	游	ツアー	투어	recorrido	tour	tur	tour	rundgang	tour	visite	tur	тур	جولة	भ्रमण	ทัวร์
boring	煩人的	無聊	退屈	지루한	aburridas	aborrecido	membosankan	chán	langweiligen	noiosi	ennuyeuse	sıkıcı	скучно	ممل	उबाऊ	
plant	植物	廠	プラント	공장	plantas	plantar	tanaman	gieo	pflanzen	pianta	végétal	bitki	растения	نبتة	पौधे	โรงงาน
bedroom	臥室	臥室	寝室	침실	alcoba	quarto			zimmer		chambre		спальне		शयनकक्ष	
lower	低的	更低		아래쪽	bajar	inferior	turunkan	hạ	unteren	abbassa	abaisser	alt	ниже	اقل	निचला	ลด
silver	銀	銀色	シルバー	실버	plata	prateado	perak	bạc	silber	argento	argent	gümüş	серебро	فضي	चाँदी	ซิลเวอร์
toilet	廁所	馬桶	トイレ	변기	inodoro	sanita	kloset	toilet	körperpflege	wc	toilettes	tuvalet	туалет	المرحاض	शौचालय	ส้วม
event	事件	事件	イベント	이벤트	acontecimiento	acontecimento	peristiwa		ereignis	evento	évènement	etkinlik	мероприятие	مناسبة	ईवेंट	เหตุการณ์
shape	形狀	形狀	図形	형태	forma	forma	bentuk	hình	formgebung	forma	forme	şekil	форме	شكل	आकृति	
royal	王室	皇家	ロイヤル	로열	real	real	royal	royal	königliches	regio	royale	kraliyet	королевские	رويال	नवाबी	รอยัล
cheap	便宜的	廉價	安い		tacaño	barato	murah	rẻ	preiswert	economici		ucuz	дешевые	بخيل	सस्ता	ถูกๆ
downstairs	樓下	樓下	階下	아래층	abajo				unten				внизу			
invite	邀請	邀請	招待	초대	invitar	convite	undangan	mời	einladung	invita	inviter	davet	пригласить	دعوة	आमंत्रण	ชวน
avoid	避免	避免	避ける		evitar	evitar	hindari	tránh	vermeiden	evitate	éviter	kaçının	избежать	تفادي		เลี่ยง
telephone	電話	電話	電話	전화	teléfono	telefone	telepon		telefonnummern	telefono	téléphone	telefon	телефон	هاتف	टेलिफोन	โทรศัพท์
airport	飛機場	機場	空港	공항	aeropuerto	aeroporto	bandara		flugplatz	aeroporto	aéroports	havalimanı	аэропорт	مطار	एयरपोर्ट	
giant	巨人	巨人	巨人	자이언트	gigante	gigante	raksasa	toshiba	giganten	gigante	géants	dev	гигантский	عملاق	दैत्य	ยักษ์
scare	驚嚇				susto	susto	menakuti	dọa	schreck	spavento	effrayer	korkutmak	напугать			
period	時期	期間	期間	기간	periodo	periodo	periode		zeit	periodo	période	adet	период	الفترة	अवधि	
player	競賽者	球員	プレイヤー	플레이어	reproductor	reprodutor	pemain	player	spieler	riproduttore	joueurs	oyuncu	игрок	مشغل	खिलाड़ी	
repeat	重複	重復	繰り返す	반복한다	repita	repita	ulangi		wiederholen	ripeti	répéter	tekrar	повторить	كرر		
statement	陳述		ステートメント	성명서	declaración	declaração	pernyataan		anweisung	dichiarazione	énoncé	beyan	ведомость	بيان	वक्तव्य	คำแถลง
china	中國	中國	中国	중국인	porcelana	porcelana	tiongkok	china	porzellan	porcellane	chine	çin	китай	الصين	चीन	จีน
delicious	美味的	美味	おいしい	맛있는	delicioso	delicioso	sedap	ngon	lecker	buonissimo	délicieuse	enfes	вкусно	لذيذة	स्वादिष्ट	อร่อย
particular	一項			특정	particular		khususnya		besonders	particolare	particulière					
proper	適當的			적절한	propiamente	adequada			ordnungsgemäße				надлежащего		उचित	
bath	沐浴	浴	風呂	목욕탕	baños	banheira	mandi	bad	badezimmer	bagno	bains	banyo	бани	حمام	स्नान	อ่างอาบน้ำ
knowledge	知識	知識	知識	지식인	conocimiento	conhecimento	pengetahuan		kenntnisse	conoscenze	connaissances	bilgi	знания	معرفة	ज्ञान	
celebrate	慶祝	慶祝	祝う		celebrar	celebrar	merayakannya		feiert	celebra	fêter	kutlama	праздновать	احتفل		ฉลอง
map	地圖	地圖	ちず	지도	plano	mapa	peta		anfahrt	mappa	cartes	harita	карта	خريطه	नक्शा	แผนที่
glasses	眼鏡	眼鏡	めがね	안경	lentes	óculos	gelas	kính	sonnenbrillen	occhiali	lunettes	gözlükler	очки	نظارة	चश्मा	แว่น
rise	上升	升起	上昇	상승	levántate	subida	bangkit	rise	steigen	ascesa	rise	yüksel	подъем		उदय	
data	資料	資料	データ	자료	dato	dados	data	dữ	angaben	dati	données	veri	данные	البيانات	आँकड़ा	ข้อมูล
per	每一		単価		per	per	per	pr	je		per	per	пер		स्वादानुसार	ต่อ
positive	肯定的	積極	陽性	긍정	positivos	positivos	positif	dương	positiver	positivo	positives	olumlu	положительные	ايجابي	सकारात्मक	บวก
direction	方向	方向	方向	방향	dirección	direção	arah	hướng	richtung	direzione	direction	yön	направление	اتجاه	दिशा	ทิศทาง
meal	一餐	餐	食事	식사	harinas	farinha	meal		mahlzeit	farina	repas	öğün		وجبة	भोजन	มื้อ
deliver	遞送	交付	届け	배달	entrego	entrego		giao	ausliefern	consegnare	livrer		доставить		उद्धार	
regular	規則的	定期	レギュラー	정규	regulares	regulares	biasa	thường	regulär	regolare	ordinaire	düzenli	регулярный	منتظم	रेगुलर	ปรกติ
official	官員		公式	공식	oficial	oficial	resmi		beamter	funzionario	fonctionnaire	resmî	официальных	رسمي	सरकारी	ทางการ
jacket	夾克	夾克	ジャケット	자켓	chaqueta	casaco	jaket	jacket	jacke	giacca	manteau	ceket	куртку	السترة	जैकेट	
switch	開關	切換	切り替え	스위치	interruptor	alternar	beralih	chuyển	umschalten	commutatore	interrupteur	değiştir	переключатель	التبديل	स्विच	สลับ
chase	追求	追	チェイス	체이스	persecución	perseguição	pengejaran	đuổi	jagd	inseguimento	pourchasser	kovalamaca	чейз	تشيس	चेस	เชด
role	角色	作用	役割	역할	rol	papel	peran		rolle	ruolo	rôle	rolün	роль	الدور	भूमिका	บทบาท
tall	高的	高	高い		alto	alto	jangkung	cao	groß	alto	tall	uzundu	высокий	الطويل	लंबा	สูง
television	電視	電視機	テレビ	텔레비전	televisor	televisão	televisi	tv	fernseher	televisore	téléviseur	tv	телевидения	تلفاز	टेलीविजन	โทรทัศน์
shock	震動	休克	ショック	충격	conmoción	choque	kaget	sốc	schock	choc	chocs	sok	шоке	الصدمة	सदमे	ช็อค
pizza	比薩餅	披薩	ピザ	피자	pizzas	pizzas	piza	pizza	italiener	pizze	pizzas	pizza	пиццу	بيتزا	पिज्जा	พิซซ่า
image	影像	影象	画像	그림	imagen	imagem	gambar	nh	abbildung	immagine	image	görsel	имидж	صورة	छवि	ภาพ
golden	金的	黃金	ゴールデン	황금	oro	dourada	emas	vầng	goldener	dorata	dorée	altın	золотая	ذهبي	सुनहरा	โกลเด้น
wherever	無論哪裡				dondequiera		dimanapun			ovunque				حيثما		
plate	碟	板	プレート	접시	placa	placa	piring	đĩa	bleche	placca	assiette	plaka	тарелку	صفيحة	प्लेट	ทะเบียน
appear	出現			나타납니다	aparecer	aparecer	tampil		erscheinen		apparaître					ปรากฏ
chocolate	巧克力	巧克力	チョコレート	초콜릿	chocolates	chocolate	cokelat	sôcôla	schokoladen	cioccolato	chocolat	çikolata	шоколадные	شوكولا	चाकलेट	ช็อกโกแลต
clever	聰明的		賢い	영리한	listo	esperta	pintar		schlau	astuto	intelligent	zekice	умная	ذكي	चतुर	ฉลาด
trap	圈套	圈套	トラップ	트랩	trampa	cilada	jebakan	bẫy	falle	trappola	piège	tuzak	ловушку	الفخ	फंदा	ดัก
yourselves	你們自己											kendinizi				
yellow	黃色	黃色	きいろ	황색	amarillo	amarelo	kuning	vàng	gelbes	gialla	jaunes	sari	желтая	الاصفر	पीला	เหลือง
soup	湯	湯	スープ	수프	sopa	sopa	sup	súp	brühe	minestra	potage	çorba	суп	الشوربة	सूप	ซุป
wound	創傷	傷口	傷口	상처	herida	ferimento	luka		wunde	ferita	blessure	yara	ранение	جرح	जख्म	แผล
traffic	交通	交通	トラフィック	교통량	tránsito	trânsito		tê	verkehrs	traffico	trafic	trafik	пробки	المرور	ट्रैफिक	จราจร
courage	勇氣	勇氣	勇気	용기	coraje	coragem	keberanian	dũng	mut	coraggio	courage	cesaret	мужество	شجاعة	साहस	กล้า
hunt	狩獵	獵	ハント	사냥	cazar	caça	berburu	săn	jagen	caccia	pourchasser	avlanmak	охота	هنت	हंट	ล่า
rat	鼠	鼠	ラット		ratas	rato	tikus	chuột	ratten	topo	rats	fare	крысы	جرذ	चूहा	
disease	疾病	病	病気	질환	enfermedad	doenças	penyakit		krankheit	malattia	maladie	hastalıklar	болезнь	المرض	विकार	โรค
nation	國家		ネーション	네이션	nación	nação	bangsa		nationen	nazione	nation	ulus	нация	امة	राष्ट्र	เนชั่น
source	來源	來源	ソース	소스	procedencia	fonte	sumber	nguồn	informationsquelle	fonte	sources	kaynağı	источник	المصدر	स्रोत	ต้นทาง
healthy	健康的	健康	ヘルシー	건강하게	sano	saudável	menyehatkan	healthy	gesunde	sano	sain	sağlıklı	здорового	صحه	स्वास्थ्यवर्धक	สุขภาพ
victory	勝利	勝利	勝利	승리	victory	vitoria	kemenangan		sieg	vittoria	victoire	zafer	победу	نصر	विजय	ชัยชนะ
below	在下面	下方	以下	아래쪽	debajo	abaixo	dibawah	dưới	darunter	sotto	dessous	aşağıda	ниже	تحت	नीचे	
midnight	午夜	半夜	ミッドナイト	자정	medianoche	midnight	midnight		mitternacht	mezzanotte	minuit	geceyarısı	полночь		मध्यरात्रि	
mail	郵件	郵件	郵便	편지	correo	correio	surat	evolution	post	posta	courrier	postalar	почте	بريد	डाक	จดหมาย
effect	結果	特效	エフェクト	영향	efecto	efeito	efek		auswirkung	effetto	effets	efekt	эффект	الاثر	असर	
spell	符咒	拼字	呪文	철자	conjuro	soletrar	mantra	spell	zauberspruch	incantesimo	sort	büyü	заклинание	التعويذة	वर्तनी	สะกด
wood	木材	木	木材	나무	maderas	madeiras	kayu	gỗ	wald	legna	bois	odun	дерево	خشب	वुड	วูด
vacation	假期	假期	休暇	방학	vacaciones	férias	liburan	nghỉ	ferien			tatil	отдых	اجازه	छुट्टी	
grandmother	祖母	祖母	おばあさん	할머니	abuela	vovó	nenek	bà	großmutter	nonna		babaanne	бабушка	جدة	दादी	ยาย
modern	現代人	摩登	モダン	모던	moderna	moderna	modern		modernen	moderna	modernité	çağdaş	современный	حديثة	आधुनिक	
firm	公司	事務所	会社		firme	firma	firma		firma			firma	фирма	شركة	फर्म	มั่นคง
piano	鋼琴	鋼琴	ピアノ	피아노	piano	piano	piano	piano	klavier	pianoforte	piano	piyano	фортепиано	بيانو	पियानो	เปียนโน
concern	關心	關切	関心事	염려	preocupación	preocupação	kekhawatiran		bedenken	inquietudine	préoccupation	kaygı	озабоченность	شاغل	चिंता	
available	可利用的	可用			disponible	disponível	tersedia	rảnh	vorhanden	disponibile	dispo	mevcuttur	доступно	متوفر	उपलब्ध	
factory	工廠	廠	工場	공장	fábricas	fabrica	pabrik		werk	fabbrica	fabrique	fabrikası	фабрика	مصنع	फ़ैक्टरी	โรงงาน
value	價值	價值	バリュー	가치	valorar	valor	bernilai	giá	wert	valore	valeur	değeri	ценность	القيمة	मूल्य	ค่า
central	中央的	中央	中央	중부	céntrica	centrais	tengah	trung	zentrale	centrale	centrale	merkezi	центральная	مركزية	केंद्रीय	เซ็นทรัล
mirror	鏡子	鏡	ミラー	거울	espejo	espelho	cermin	gương	spiegelbild	specchio	miroir	ayna	зеркало	مراة	आईना	กระจกเงา
media	媒體	媒體	メディア	미디어	medios	mídia	media	media	medien	media	média	medya	медиа	الاعلام	मिडिया	สื่อ
taxi	計程車	計程車	タクシー	택시	taxis	táxi	taksi	taxi	taxis	taxi	taxis	taksi	такси	تاكسي	टैक्सी	แท็กซี่
iron	鐵	鋼鐵	アイロン	철쭉	plancha	ferro	besi	sắt	eiserne	ferro	fer	demir	железа	حديدي	लोहा	เหล็ก
monkey	猴子	猴	さる	원숭이	mono	macaca	monyet	khỉ	affen	scimmie	macaque	maymun	обезьяны	قرد	बंदर	ลิง
pride	驕傲	自尊	プライド	자존심	orgullo	orgulho	kebanggaan	ngạo	stolz	orgoglio	orgueil	gururu	гордыня	الكبرياء	गौरव	ศักดิ์ศรี
swim	遊泳	游泳	泳ぐ	수영	natación	nado	berenang	bơi	schwimmen	nuota	nager	yüzme	плавать	سباحة	तैर	ว่าย
ear	耳朵	耳		귀	oreja	orelha	kuping	tai	ohren	orecchie	oreille	kulak	ухо	الاذن	कान	หู
treatment	治療	治療	トリートメント	시술	tratamiento	tratamentos	pengobatan		behandlungen	trattamento	traitement	tedavi	лечение	معاملة	उपचार	
metal	金屬	金屬	メタル	메탈	metálico	metais	logam	co	metall	metalli	métal	metal	металла	المعدن	धातु	โลหะ
disappear	消失	消失	消える	사라져	desaparecer	desaparecer	menghilang		verschwinden	sparisci	disparaître	kaybol	исчезнет	تختفي	गायब	
treasure	寶物	珍寶	宝物	보물	tesoros	tesouros	harta		schätzen	tesori	trésors	hazine	сокровище	كنز	खजाना	สมบัติ
result	結果	結果	結果	결과	resultado	resultado	hasil	quả	resultat	risultato	résultat	sonuç	результат	نتيجة	रिजल्ट	ผล
text	文本	文字	テキスト	텍스트	texto	texto	sms	chữ	texte	testo	textes	yazı	текста	نصوص	टेक्स्ट	ข้อความ
remove	移動	刪除	削除	삭제	quita	remova	buang	bỏ	entfernt	rimuove	supprimer	kaldırın	убрать	ازل	निकालें	ลบ
desert	沙漠	沙漠	デザート	사막	desierto	deserto	gurun	mạc	wüsten	deserto	désert	çöl	пустыня	صحراء	रेगिस्तान	
zero	零	零	ゼロ	제로	cero	zero	nol	zero	null	zero	zéro	sıfır	ноль	صفر	शुन्य	ศูนย์
curious	好奇的	好奇	好奇心	궁금해	curioso	curiosos	penasaran	mò	neugierig	curioso	curieux	merak	любопытство	الفضول	उत्सुक	สงสัย
bone	骨頭	骨			ósea	osso	tulang	xương	knochen	osso	osseuse	kemik	кость	العظم	हड्डी	กระดูก
edge	邊緣	邊緣	エッジ	엣지	filo	borda	tepi	mép	rand	bordi	bord	kenar	край	الحافة	किनारा	ขอบ
load	負荷	負載	読み込む	로드	cargar	carregar	beban	nạp	belastung	caricate	charger	yükleyin	загрузить	حمل	लोड	โหลด
former	從前的		前者		antiguo		mantan	cựu	ehemaligen	ex	ancien		бывший	سابق	पूर्व	อดีต
holiday	假日	假期	祝日	휴일	feriado	feriado	libur	holiday	ferien		vacances	tatil	праздником	الاجازة	अवकाश	
arrive	到達	抵達		도착하다	llegan	chegar	tiba		ankunft	arrivare	arriver					
tip	頂	提示	チップ		punta	dica	tips	mẹo	tipp	mancia	pourboire	bahşiş	подсказка	نصيحة	युक्ति	ทิป
fail	失敗	失敗	失敗	실패	fracasar	falha	gagal	fail	scheitern	fallire	échec	başarısız	провал	فشل	फेल	
claim	要求	索賠	債権	주장	reclamo	reclamar	klaim	nhận	forderung	rivendicazione	réclamation	iddia	претензия	ادعاء	दावा	
friendship	友誼	友情	友情	우정	amistad	amizades	persahabatan		freundschaft	amicizia	amitié	arkadaşlık	дружбы	الصداقة	मित्रता	มิตรภาพ
flower	花	花	はな	꽃이	flor	flor	bunga	hoa	blumen	fiore	fleurs	çiçek	цветочек	الزهرة	फूल	ดอกไม้
refuse	拒絕		拒否	거절	rechazar	recusar	menolak		verweigern	rifiutare	refuser	reddetme	отказать	ارفض	इंकार	
solve	解決	解決		풀기	resolverlo	resolve	memecahkan	giải	lösen	risolvere	résoudre	çöz	решить	حل		ไข
dragon	龍	龍	ドラゴン	드래곤볼	dragones	dragão	naga	rồng	drache	drago	dragons	ejderha	дракона	تنين	ड्रैगन	มังกร
surface	面	表面	表面	표면	superficie	superficie	permukaan		fläche	superficie	surface	yüzeyi	поверхность	سطح	सतह	
false	錯誤的	虛假	虚偽	거짓	falsa	falsa	palsu	sai	falschen	falsi	faux	sahte	ложь	زائف	गलत	เท็จ
silent	沉默的	沈默	サイレント	침묵	silencio	silêncio	sunyi	thoả	stumm	silenzioso	silencieuse	sessiz	молчание	الصامت	खामोश	
egg	蛋	蛋	たまご	계란	huevo	ovo	telur	trứng	eizellen	uovo	ovule	yumurta	яйцо	البيضة	अंडा	ไข่
borrow	借	借	借りる	빌려			pinjam	mượn	ausleihen		emprunter	ödünç		اقتراض		ยืม
popular	通俗的	熱門	人気	인기가요	populares	populares	populer		beliebtes	popolare	populaires	popüler	популярная	الشعبية	लोकप्रिय	นิยม
stranger	陌生人	陌生人	よそ者	이방인	forastero	estranha	asing		fremden	straniero	étranger	yabancı	чужой		अजनबी	
tear	淚滴	眼淚		눈물	lágrima	rasga	merobek	xé	reißen	lacrima	déchirure	gözyaşı	слезоточивый	دمعة	अश्रु	ฉีก
internet	因特網	網路	インターネット	인터넷	internet	internet	internet	internet	internetseiten	internet	internet	internet	интернет	الانترنت	इंटरनेट	อินเทอร์เน็ต
therefore	因此		ゆえに	그러므로					deshalb	pertanto			поэтому		अतः	
technology	技術	技術	技術	기술	tecnologia	tecnologia	teknologi		technologie	tecnologia	technologique	teknoloji	технология	تقنية	तकनीक	วิทยาการ
toast	吐司	吐司	トースト	토스트	brindis	torrada	bersulang		anstoßen	brindisi	tartine	tost	тост	النخب	टोस्ट	ขนมปัง
wise	明智的	明智	英明	지혜로운	sabia	sábia	bijak	wise	weise	saggia	sage	akıllı	мудрый	الحكيم	बुद्धिमानी	ฉลาด
wolf	狼	狼	ウルフ	늑대	loba	loba	serigala	soi	wölfen	lupo	loup	kurtlar	вульф	الذئب	वुल्फ	หมาป่า
coast	海岸	沿海	海岸	코스트	litoral	litoral	pesisir	coast	küste		côte	sahili	береговая	الساحل		ชายฝั่ง
material	材料	物料	素材	물질	materiales	materiais	matre	nguyên	materialien	materiali	matériel	madde	материал	مادة	वस्तु	วัสดุ
uniform	製服	軍服	ユニフォーム	유니폼	uniforme	farda	seragam	uniform	uniformen	divisa	uniforme	üniformalı	форму	الموحد	यूनिफार्म	ยูนิฟอร์ม
rice	米	大米	ご飯	라이스	arroz	arroz	padi	gạo	reis	riso	riz	pirinç	рис	الارز	चावल	ข้าว
cow	母牛	牛	うし		vaca	vaca	sapi	kua	kühen	mucca	vaches	inek	коровы	بقرة	गाय	วัว
cab	計程車			택시	taxi	táxi	taksi	taxi	taxi	taxi	taxi	taksi	такси		टैक्सी	
ordinary	平常的	普通	普通	평범	ordinario	ordinário	ordinary		gewöhnlichen	ordinario	ordinaire	olağan	обычных			ธรรมดา
successful	成功的	成功	成功	성공적	exitosos	sucesso	sukses		erfolgreich	riuscita	réussi	başarılı	успешное	ناجحة	सफल	สำเร็จ
eve	前夕	夏娃	イブ	이브	eva	eva	hawa	eva	eva	eva	ève	havva	ив	عشية	संध्या	อีฟ
separate	獨立件	分離		분리	separada	separe	terpisah	skill	getrennt	separata	distinct	ayrı	отдельная	منفصل	जुदा	แยก
exact	精確的	精確			exacto	exatos	persis		exakte	esatta	exacte		точная		सटीक	
goal	目標	目標	目標	목표	meta	gol	tujuan	tiêu	ziel	gol	objectif	hedefi	цель	المرمى	लक्ष्य	เป้าหมาย
expert	專家	專家	エキスパート	전문가	experto	perito	ahli		fachmann	esperti	expert	uzman	эксперта	خبير	एक्सपर्ट	
direct	直接的	直接	ダイレクト	직접	directa	directa	langsung	trực	direkten	diretta	directe	direk	прямая	مباشرة	डायरेक्ट	โดยตรง
score	得分	分數	スコア	점수	anotar	pontuação	skor	điểm	punktzahl	punteggio	marquer	puan	счёт	النتيجة	अंक	สกอร์
row	排	划			remar	rema	dayung	hàng	reihe	fila	rangées	satır	ряд	صف	पंक्ति	แถว
receive	收到	接收	受け取る	받기	recibir	receber	menerima	nhận	empfangen	ricevi	reçois		получать	تستلم	प्राप्त	
section	區段		セクション	섹션	seccion	seção	daerah	phần	sektion	sezione	section	bölüm	секция	القسم	धारा	ส่วน
sale	出售	銷售	セール	판매	rebajas	venda	penjualan	bán	verkauf	vendita	soldes	satılık	продажи	بيع	बिक्री	จำหน่าย
cure	治療	治癒	治癒	치료	curar	curar	menyembuhkan	chữa	heilung	cura	guérir	tedavi	вылечить	علاج	इलाज़	รักษา
rare	稀罕的	稀有	レア	희귀한	raros	raros	langka	hiếm	seltener	rari	rareté	seyrek	редкие	النادر	दुर्लभ	
grade	等級	等級	学年	성적	grado	grau	grade		klasse		grade		классе		ग्रेड	เกรด
juice	汁	汁	ジュース	주스	jugos	sumo	jus	juice	orangensaft	succo	jus	suyu	сока	عصير	जूस	
wide	寬的	廣	ワイド	넓은	amplio	ampla	lebar	rộng	breiten	larghi	large	geniş	широкая	واسعا	वाइड	กว้าง
solution	解決	溶液	ソリューション	해결책	solución	solução	larutan		lösung	soluzione	solution	çözümü	раствор	حل	हल	
schedule	時間表	附表	日程	일정	programación	horário	jadwal	lịch	terminplan		horaires	programı	график	جدولة	शेड्यूल	กำหนดการ
wheel	輪子	輪	ホイール	바퀴	rueda	roda	roda	wheel	rad	ruote	roue	teker	колеса	العجلة	पहिया	ล้อ
fruit	水果	果實	果物	과일	fruta	fruto	buah		obst	frutta	fruitières	meyve	фрукты	فواكه	फल	ผลไม้
range	排	山脈	範囲	범위	alcance	cordilheira	rentang	tầm	sortiment	intervallo	gamme	mesafe	дальность	النطاق	सीमा	ช่วง
button	鈕扣	按鍵	ボタン	버튼	botón	botão	kancing	nút	taste	pulsante	boutons	düğme	кнопку	زر	बटन	กระดุม
prisoner	囚犯	俘虜	捕虜	포로	prisionera	prisioneiro	tawanan		gefangener	detenuto	prisonnière	tutuklu	заключенный	السجين	बंदी	นักโทษ
pie	餡餅	餡餅	パイ	파이	pastel	empada	pai		kuchen	crostata	tarte	turta	пирожок	الفطيرة	पाई	พาย
effort	努力		努力	노력	esfuerzo	esforços	usaha		aufwand	sforzo	effort	gayret	усилие	مجهود	प्रयास	
youth	年輕	青年	青年	청년	juventud	jovens	pemuda		jugendlichen	giovani	jeunesse	gençler	молодежи	الشباب	जवानी	
pot	盆	鍋	ポット	냄비	olla	panela	panci	nồi	topf	pentola	pot	ot	горшок	الحشيش	कलश	กระถาง
progress	進步	進步	プログレス	진행	avances	andamento	kemajuan		fortschritten	progressi	progrès	ilerleme	прогресс	التقدم	प्रगति	
reporter	記者	記者	リポーター	기자	reportero	repórter	wartawan		reporterin	cronista	journaliste	gazeteci	репортер	المراسل	रिपोर्टर	
mass	塊	質量	ミサ	미사	masas	missa	massa	nhái	masse	messa	masse	kitle	массе	الكتلة	मास	มวล
magazine	雜志	雜誌	マガジン	잡지	cargador	revista	majalah		magazin	rivista	revue	dergi	журнал	مجلة	पत्रिका	นิตยสาร
rude	粗魯無禮的	粗魯	無礼	무례한	grosera	rudes	kasar	rude	unhöflich	maleducazione	impoli	terbiyesiz	грубо	وقح	अशिष्ट	หยาบ
snake	蛇	蛇	ヘビ	뱀과	culebra	cobra	ular	rắn	schlange	serpenti	serpents	yılan	змея	افعى	सर्प	งู
actor	男演員	男主角	俳優	배우	actor	ator	aktor	diễn	schauspieler	attore	comédien	aktör	актёр	الممثل	अभिनेता	
newspaper	報紙	報紙	新聞紙	신문	periódico	jornal	koran	báo	zeitungen	quotidiano	journal	gazete	газету	الجريدة	अख़बार	หนังสือพิมพ์
sentence	句子	句子	宣告	문장	frase	frase	hukuman	câu	satz	frase	phrase	hüküm	приговор	جملة	सजा	ประโยค
friendly	友好的	友軍		친근한	amigable	amigáveis	bersahabat		freundlicher	amichevoli	amicale	dostça	дружеские	ودية	दोस्ताना	มิตร
anger	忿怒	怒	怒り	분노	rabia	fúria	murka		ärger	rabbia	colère	öfke	гнев	الغضب	गुस्से	
sharp	半升音調	尖銳	シャープ	샤프	afilada	afiada	tajam	nhọn	scharf	tagliente	tranchant	keskin	острая	حادة	शार्प	ชาร์ป
shoulder	肩	肩		어깨	hombro	ombros	pundak	vai	schultern	spalla	épaules	omuz	плечом	الكتف	कंधा	ไหล่
wave	波	揮手	波動	파도	oleada	onda	gelombang	sóng	welle	onda	vague	dalga	волна	الموجة	तरंग	คลื่น
negative	否定	負面	ネガティブ	부정적	negativa	negativa	negatif	âm	negativen	negativi	négative	olumsuz	негативных	سلبية	नकारात्मक	ติดลบ
screen	幕	螢幕	画面	화면	pantalla	tela	layar	bày	bildschirm	schermo	ecran	ekran	экран	الشاشة	परदा	หน้าจอ
bored	無聊的	無聊	退屈	보르	aburrida	aborrecido	bosan	chán	langweilen	annoiata	ennui	sıkılmış	скучно	بالملل	ऊब	เบื่อ
similar	相似的	類似		비슷함	parecido	semelhante	serupa		vergleichbar	simile	similaires	benzeri	аналогичная	مشابهة	समान	คล้าย
chain	鏈	鏈	チェイン	사슬	cadena	cadeia	rantai	xích	kette	catena	enchaîner	zincir	цепочку	سلسلة	चेन	ลูกโซ่
collect	收集	收集	徴収	수집	colecciona	cobrar	mengkoleksi	thu	abholen	raccogliere	recueillir	topla	собирать			สะสม
writer	作家	作家	作家	작가	escritora	escritora	penulis		schriftsteller	scrittore	rédacteur	yazar	писатель	كاتبة	रचनाकार	
design	設計	設計	デザイン	설계	concepción	concepção	disain		entwurf	progettazione	dessin	tasarım	конструкция	تصميم	डिजाइन	ดีไซน์
movement	運動	運動	ムーブメント	움직임	movimiento	movimentação	gerakan		bewegung	movimenti	mouvements	hareket	передвижение	الحركة	आन्दोलन	ขบวนการ
thunder	雷	雷電	サンダー	썬더	trueno	trovão	guntur	vanilla	donner	tuoni	tonnerre	yıldırım	гром	رعد	गरज	ฟ้าร้อง
object	物體	天體	オブジェクト	객체	objetar	objeto	obyek		gegenstand	oggetto	objet	cisim	предмет	الكائن	वस्तु	
pen	鋼筆	鋼筆	ペン	pen	bolígrafo	caneta	pulpen	bút	kugelschreiber	penna	stylo	kalem	перо	قلم	कलम	ปากกา
climb	攀登	爬升	登る	오르기	subida	subida	panjat		steigen	arrampicarsi	grimper	yüksel	восхождение	التسلق	चढ़ाई	ไต่
provide	提供	提供			proveer	fornecer	sediakan		liefern	fornire	fournir			توفر		
seek	尋求	尋求	シーク			procurar	seek		suchen					تسعى	प्राप्ति	แสวงหา
earn	賺得	掙	獲得	적립	gane	ganhe	ern	giành	verdiene	guadagnano	gagnez	kazan	заработать	تكسب		ขวนขวาย
trash	垃圾	垃圾	ごみ箱	쓰레기통	basura	lixo	sampah	rác	abfall	cestino	corbeille	çöp	корзина	القمامة	रद्दी	ขยะ
valley	山谷	河谷	バレー	골짜기	valle	vale	lembah	lũng	tal	valle	vallée	vadi	долине	وادي	घाटी	หุบเขา
fashion	流行	時裝	ファッション	패션	moda	moda	mode		mode	moda	mode	moda	моды	ازياء	फैशन	แฟชั่น
prize	獎賞	獎品			premiado	prémio	prize		preisgeld	premio		ödül	премия	الجائزة	ईनाम	รางวัล
debt	債務	債務	債務	채무	deudas	dívida	utang	nợ	schuld	indebitamento	endettement	borç	долг	الدين	ऋण	หนี้
wire	電線	電線	ワイヤ	와이어	alambre	arame	kawat	dây	draht	fili	fils	kablo	провод	السلك	तार	ลวด
circle	圓周	圓形	サークル	서클	circunferencia	círculo	lingkar	tròn	kreis	cerchio	cercle	daire	круг	الدائرة	सर्किल	วงกลม
approach	接近		進入	접근법	enfoque	abordagem	dekati		vorgehensweise	avvicinamento	approche	yaklaşım	подход	نهج	दृष्टिकोण	เข้าหา
tail	尾部	尾巴	尾翼	꼬리	rabo	cauda	ekor	đuôi		coda	queue	kuyruk	хвост	الذيل	पूँछ	หาง
education	教育	教育	教育	교육학	educación	educação	edukasi		ausbildung	istruzione	enseignement	eğitim	просвещение	تعليم	शिक्षा	
library	圖書館	圖書館	図書館	도서관	biblioteca	biblioteca	pustaka		bücherei	biblioteca	bibliothèque	kütüphane	библиотеки	مكتبة	लाइब्रेरी	ไลบรารี
current	湧流	電流	現在	현재	actualidad	correntes	arus		aktuell	attuali	actuel	güncel	текущий	التيار	मौजूदा	ปัจจุบัน
failure	失敗	失敗	故障	실패	fracaso	falha	gagal		scheitern	fallimento	échec	fiyasko	неудачи	فشل	असफल	ขัดข้อง
apple	蘋果	蘋果	りんご	사과	manzana	maçã	apel	táo	äpfel	mela	pommier	elma	яблоко	ابل	सेब	แอปเปิล
border	邊緣	邊界	ボーダー	국경	fronterizo	borda	batas	viền	grenze	confine	frontière	sınır	граница	حدود	सीमांत	กรอบ
rope	繩	繩	ロープ	로프	cuerda	corda	tali	dây	seile	corda	corde	ip	веревка	حبل	रस्सी	เชือก
duck	鴨子	鴨	カモ		patos	patos	bebek	vịt	enten	anatre	canards	eğil	дак	البطة	बत्तख	เป็ด
yard	碼	院子	ヤード	마당	yarda	estaleiro	yard	sân	hof	cortile		avlu	двор	يارد	यार्ड	ลาน
lack	缺乏		欠如	부족	carencia	carência	kurangnya	vitamin	fehlen	carenza	manque	eksikliği	отсутствие	الافتقار	कमी	ขาด
actual	真實的	實際		실제			aktual		tatsächlich	effettivi	réelle		фактическое	الفعلية	वास्तविक	
salt	鹽	食鹽	しお	소금	sal	sal	garam	muối	salzen	sale	salé	tuz	соли	الملح	नमक	เค็ม
highly	非常				altamente	altamente			höchst	altamente	hautement				अत्यधिक	
sand	沙	沙	砂塵	모래	arena	areia	pasir	bi	sandstrand	sabbia	sables	kum	песок	الرمال	रेत	ทราย
theater	戲院	電影院	劇場	연극	teatro	teatro	teater		kino	teatro	théatre	tiyatro	кинотеатр	المسرح	थिएटर	
slip	滑	滑	スリップ	슬립	desliz	escorregar	tergelincir	trượt	slip	scivolare	glissé	kayma	ускользнуть	زلة	स्लिप	สลิป
detail	細節	細節	ディテール	상세	detalle	detalhe	perincian		detailliert	dettaglio	détails	detay	деталь	التفصيل	विवरण	
pink	粉紅色	粉	ピンク	분홍색	rosa	rosa	pink	hồng	rosa	rosa	rose	pembe	розовая	الوردي	पिंक	ชมพู
garbage	垃圾	垃圾	ゴミ	쓰레기	basura	lixo	sampah	rác	abfall	immondizia	détritus	çöp	мусор	القمامة	कूड़ा	ขยะ
belt	帶子	腰帶	ベルト	벨트	cinto	cinto	sabuk	đai	gürtel	cinghia	courroie	kayış	ремень	حزام	बेल्ट	เข็มขัด
agreement	同意	協定	協定	동의	acuerdo	acordo	kesepakatan		abkommen	accordo	accord	sözleşme	соглашение	اتفاق	अनुबंध	
ability	能力	能力	能力	능력	capacidad	habilidade	kemampuan		fähigkeit	abilità	capacité	yetenek	умение	القدرة	क्षमता	
tiger	老虎	虎	トラ	호랑이	tigre	tigresa	harimau	cọp	tiger	tigri	tigresse	kaplan	тигр	تايجر	टाइगर	เสือ
culture	文化	文化	文化	문화	cultivo	cultura	kultur		kultur	cultura	culture	kültürü	культура	الثقافة	संस्कृति	วัฒนธรรม
task	工作	任務	タスク	작업	tarea	tarefa	tugas	task	aufgabe	task	tâche	görev	задача	المهمة	कार्य	
doll	洋娃娃	娃娃	人形	인형	muñeco	boneca	boneka	doll	puppen	bambola	poupée	bebek	куколка	دمية	गुडिया	ตุ๊กตา
ignore	不理睬	忽略	無視	무시	ignora	ignorem	abaikan		ignorieren	ignorare	ignorez	aldırma	проигнорировать	التجاهل		
useful	有用的	實用	役に立つ	유용하다	util	utilidade	berguna		nützliche	utili	utile	yararlı	полезная	المفيد	उपयोगी	
attempt	嘗試	嘗試	試み	시도	tentativa	tentativa	upaya		versuch	tentativo	tenter		покушение	المحاولة		
gather	集合	集合	集める		reunir	reunir	mengumpulkan	thu	versammelt		rassembler	topla	собрать		एकत्रित	รวบรวม
policy	政策	政策	ポリシー	정책	políticas	política	polis		politik		politiques	ilke	политика	السياسات	नीति	นโยบาย
childhood	孩童時期	童年		어릴적	niñez	infância		trãi	kindheit	infanzia	enfance	çocukluğum	детство	طفولة	बचपन	
bow	弓	弓	ボウ		moño	curvar	busur	cung	bogen	prua	arc	yay	поклон	قوس	धनुष	กราบ
online	聯機	上線	オンライン	온라인	conectados	online	daring	online	online	online	online	çevrimiçi	онлайн	الانترنت		ออนไลน์
thin	薄的	薄	薄い	얇은	delgado	fina	tipis	mỏng	dünn	sottili	maigre	zayıf	тонкий	نحيف	पतली	ผอม
identity	身份	身分	アイデンティティー	정체성	identidad	identidade	identitas	identity	selbstverständnis	identità	identité	kimliği	идентичность	هوية	पहचान	
impressive	給人深刻印象的			인상적이다	impresionantes	impressionante	mengesankan		beeindruckende	imponente	impressionnante	etkileyici	впечатляет		प्रभावशाली	
guitar	吉他	吉他	ギター	기타	guitarra	guitarra	gitar	ghita	gitarre	chitarre	guitare	gitar	гитару	الجيتار	गिटार	กีตาร์
dozen	打		ダース		docenas	dúzias	lusin	chục	dutzend	dozzine	douzaines	düzine	десятков	دزينة	दर्जन	โหล
delivery	遞送	送貨	配達	게재	entrega	entrega	pengiriman		lieferbedingungen	consegna	livraison	teslimat	поставка	التسليم	वितरण	
advance	前進	預支	事前	미리	adelanto	avanço	maju	advance	voraus	anticipo	avancée	önceden	аванс	المتقدم	एडवांस	
hunter	獵人	獵人	狩人	사냥꾼	cazador	caçador	pemburu	hunter	jäger	cacciatore	chasseur	avcı	охотник	هانتر	हंटर	
latest	最近的	最新	最新	최근	últimas	últimos	terkini		aktuellste	ultimi	dernier		latest	الاحدث	नवीनतम	ล่าสุด
swing	搖擺	鞦韆	スウィング	스윙스	balanceo	baloiço	ayunkan	vung	schaukel	altalena	balançoire	salıncak	качели	سوي	स्विंग	แกว่ง
capital	首都	資本	資本	자본	capitales	capitais	ibukota	vốn	hauptstadt	capitali	majuscule	başkent	столица	العاصمة	राजधानी	พระนคร
deny	否認	否認	拒否	거부	niegan	negue	mendustakan	chối	leugnet	nega	refuser	inkar	отрицать	ينكر	अस्वीकार	
billion	十億	億			billón	bilhão	milyar	tỷ	mrd	miliardo	milliard	milyar	миллиард	بليون	बिलियन	
production	製造	製作	製作	프로덕션	produccion	produção	produksi		fertigung	produzione	production	imalat	производство	الانتاج	उत्पादन	ผลิต
mask	面具	口罩	仮面	마스크	mascarilla	máscara	masker	nạ	maske	maschere	masques	maske	маску	قناع	मास्क	หน้ากาก
behave	舉止端正		振舞う		comportarse		berperilaku		benehmen						व्यवहार	ประพฤติ
struggle	鬥爭	鬥爭	闘争	투쟁	lucha	luta	perjuangan		kämpfen	lotta	lutte	mücadele	борьба	نضال	संघर्ष	ดิ้นรน
dish	盤子	小菜	ディッシュ	요리	platillo	prato	hidangan	món	schüssel	piatto	parabole	çanak	блюдо	صحن	डिश	จาน
channel	海峽	頻道	チャネル	채널	canal	canal	kanal	kênh	kanal	canali	canal	kanal	канал	قناة	चैनल	ช่อง
daily	每日的	每日	デイリー	일일	diarios	diariamente	harian		täglich	quotidiano	quotidien	günlük	ежедневная	اليومية	रोज	
quarter	四分之一	季度	クォーター	분기	trimestre	trimestre	triwulan	quý	quartal	trimestre	quart	çeyrek	квартал	ربع	क्वार्टर	ไตรมาส
article	文章		記事	기사	articulo	artigo	pasal		artikel	articolo	article	yazı	статья	مقالة	लेख	บทความ
guide	引導者	指南	ガイド	안내서	guía	guia	pedoman		ratgeber	guida	guide	rehberlik	проводник	مرشد	गाइड	คู่มือ
quality	品質	素質	品質	품질	calidad	qualidade	berkualitas		qualitätssicherung	qualità	qualite	kaliteli	качество	النوعية	क्वालिटी	คุณภาพ
couch	長沙發	沙發	ソファ	소파	sofa	sofá	sofa	sofa	sofa	divano	canapé	koltuk	диване			โซฟา
cheer	愉快		チアー	응원	alegría	animar	keceriaan	cheer	jubeln	tifare	cheer	tezahürat		هتاف		
shoe	鞋	鞋		신발	zapato	sapato	sepatu	giày	schuh	scarpa	chaussure	ayakkabı	обуви	حذاء	जूता	รองเท้า
title	頭銜	標題	肩書	타이틀	titulo	titulo	gelar	tựa	überschrift	titolo	titre	başlık	заголовок	اللقب	शीर्षक	ชื่อ
shy	驚跳	害羞	人見知り	부끄러워	tímida	tímida	pemalu	ngại	schüchtern	timidi	timide	çekingen	стесняется	خجولة	शर्मीली	เขิน
punishment	處罰	刑罰	処罰	징벌	castigos	punição	hukuman		pein	punizioni	punition	cezası	наказание	العقاب	दंड	ลงโทษ
fever	發燒	發燒	発熱	열이	fiebre	febre	demam	sốt	fieber	febbre	fièvre	ateşi	жар	الحمى	बुखार	ไข้
bowl	碗	碗	ボウル	사발	bol	taça	mangkuk	bát	schüssel	ciotola	gamelle	kase	чаша	وعاء	कटोरा	ชาม
sensitive	敏感的	敏感		민감한	sensible	sensíveis	peka		empfindliche	sensibile	sensible	hassas	чувствительных	الحساس	संवेदनशील	
supply	補給	供應	サプライ	공급	abastecimiento	abastecimento	pasokan		vorrat	fornitura	approvisionnement	levazım	поставки	الامداد	आपूर्ति	จัดหา
dollar	美元	元	ドル	달러	dólar	dólar	dolar		dollars	dollaro	dollars	dolar	доллар	الدولار	डालर	ดอลลาร์
tone	音調	音調	トーン		tonos	tons	nada	tần	farbton	tono	tonalité	ton	тон	نبرة	टोन	โทน
museum	博物館	博物館	美術館	박물관	museo	museus	musium		museen	museo	musées	müze	музей	المتحف	संग्रहालय	พิพิธภัณฑ์
drama	戲劇	電視劇	ドラマ	드라마	dramática	dramas	drama	kịch	spielfilm	drammi	drame	dram	драма	دراما	नौटंकी	ดราม่า
adult	成人	成人	成人	성인	adulto	adulto	dewasa		erwachsener	adulto	adulte	yetişkin	взрослая	بالغا	प्रौढ़	ผู้ใหญ่
sandwich	三明治		サンドイッチ	샌드위치	emparedado	sandes	sandwich	sandwich	sandwich	panini	sandwichs	sandviç	сэндвич	شطيرة	सैंडविच	แซนด์วิช
joint	連接處	關節	関節	관절	articulación	articulação	sendi	tham	gemeinsam	articolazione	joint	müşterek	совместных	مشتركة	संयुक्त	
package	包裹	包裝	パッケージ	소포	paquete	pacote	paket	gói	pauschale	pacchetti	paquetage	paketi	пакет	حزمة	पैकेज	แพ็คเกจ
possibility	可能性	可能性	可能性	가능성	posibilidad	possibilidade	kemungkinan		möglichkeit	possibilità	possibilité	olasılık	возможность	احتمال	सम्भावना	
baseball	棒球	棒球	野球	야구	beisbol	beisebol	bisbol	chày	baseballspieler	baseball	baseball	beysbol	бейсбол	البيسبول		เบสบอล
express	快車	快車	エクスプレス	익스프레스	expresar	expresso	ekspres	express	ausdrücken	espressi	exprès	ekspres	экспресс	اعرب	अभिव्यक्त	
lion	獅子	獅	ライオン	사자	león	leão	singa	lion	löwen	leone	lionne	aslan	лев	اسد	शेर	สิงโต
shine	光澤	閃耀	磨き	빛나	brilla	brilhe	bersinar	shine	leuchten	brillare	brillent		чистка	تالق	चमक	ประกาย
argue	提出理由	爭論			argumentar	argumentar	berdebat	cãi	argumentieren	discutono	argumenter			تجادل		เถียง
customer	消費者	客戶	カスタマー	고객	clienta	cliente	nasabah		kunden	clienti	client	müşteri	заказчик	الزبون	ग्राहक	ลูกค้า
flag	標志	旗幟	フラグ	깃발	bandera	pavilhão	bendera	cờ	flaggen	bandiere	pavillon	bayrağı	флаг	علم	झंडा	ธงชาติ
balance	平衡	平衡	残高	균형	balanza	saldo	keseimbangan		waage	bilancia	solde	denge	баланс	الرصيد	बैलेंस	สมดุล
wallet	皮夾	錢包	ウォレット	지갑	billetera	carteira	dompet	bóp	portemonnaie	portafoglio	portefeuille	cüzdan	бумажник	المحفظة	बटुआ	
shout	呼喊	喊	シャウト	소리쳐	grite	grite	berteriak	la	schrei		crier	bağır	кричать	صيحة	चिल्लाओ	ตะโกน
network	網路	網路	ネットワーク	네트워크	red	rede	jaringan	mạng	netzwerk	rete	reseau	ağ	сеть	شبكة	नेटवर्क	
diamond	鑽石	金剛石	ダイヤモンド	다이아몬드	diamante	diamante	berlian	zô	diamant	diamante	losange	elmas	бриллиант	الماس	हीरा	ไดมอนด์
singer	歌手	歌手	シンガー	가수	cantor	cantora	penyanyi		sängerin	cantante	chanteur	şarkıcı	певица	مغنية	गायक	
lane	小路	巷	レーン	레인	carril	lane	lane	làn	spur	corsia	lane	şerit	переулок		लेन	เลน
anytime	任何時候	隨時		언제든지			kapanpun		jederzeit							
orange	柑橘	橙	みかん	오렌지	naranja	laranja	jingga	cam	orangensaft	arancio	orangé	portakal	оранжевое	اورانج	संतरा	ส้ม
crisis	危機	危機	危機	위기	crisis	crise	krisis		krise	crisi	crise	kriz	кризис	الازمة	संकट	วิกฤตการณ์
term	術語	任期	用語	용어	término	termo	istilah		begriff	termine	terme	terimi	термин	المصطلح	पद	วาระ
self	自己	自我	セルフ		auto	auto	diri	tự	selbständig	self	self	self		الذاتي	स्व	ตนเอง
entrance	入口	入場	入学	입구	entrada	entrada			zufahrt	ingresso	entrée	girişi	вход	المدخل	प्रवेश	
neighbor	鄰居	鄰居	隣人	이웃	vecina	vizinha	tetangga	xóm	nachbarin	vicino	voisine	komşum	соседка	الجار	पड़ोसन	
gym	+體育館	健身房	体育館	헬스	gimnasio	ginásio	gimnasium		turnhalle	palestra	gymnase		спортзал		जिम	ยิม
stress	壓力	壓力	ストレス	스트레스	estrés	estresse	stres	toan	belastung	sollecitazioni	contrainte	stres	стресс	اجهاد	स्ट्रेस	ความเครียด
wing	翅膀	永	ウイング	날개	ala	asa	sayap	cánh	flügel	alare	escadre	kanat	крыло	وينج		ปีก
arrange	安排	安排	整列			organizar	susun		veranlassen		arranger		организовать			
mix	混合物	搭配	ミックス	섞어	mezcle	mistura	campuran	trộn	gemischt	miscelare	mélanger	karıştırın	смешать	ميكس	मिश्रण	ผสม
fox	狐狸	狐	キツネ	폭스	zorro	raposa	rubah	cáo	fuchs	volpe	renard	tilki	фокс	ثعلب	लोमड़ी	
butter	奶油	奶油	バター	버터	manteca	manteiga	mentega	bơ	butter	burro	beurre	yağ	масло	زبدة	बटर	เนย
tax	稅	納稅	租税	납세	fiscalidad	impostos	pajak	thuế	steuer	tassa	impôts	vergiler	налоговых	ضريبي	कर	ภาษี
insist	堅持				insisto	insistir	bersikeras		bestehe	insisto	insister	israr	настаивать		जिद	
classic	古典作品	經典	クラシック	클래식	clásicos	clássica	klasik	classic	klassisch	classica	classique	klasik	классические	كلاس	क्लासिक	คลาสสิค
selfish	自私的	自私	利己主義	이기적	egoísta	egoísta	egois	kỉ	egoistisch	egoista	égoïsme	bencilce	эгоистичный		स्वार्थी	
bat	蝙蝠	蝙蝠	コウモリ	박쥐	murciélago	morcego	kelelawar	dơi	fledermaus	pipistrello	batte	yarasa	бат	المضرب	बैट	ค้างคาว
print	列印	印刷	印刷	인쇄	huella	impressão	cetak	in	drucke	stampa	imprimé	izi	напечатать	بصمة	छापें	พิมพ์
throughout	到處						sepanjang									
toward	向				hacia									نحو		
describe	描述	形容		설명	describir	descrever	deskripsikan		beschreiben	descrivere	décrivez	açıklayın	описать	صف		บรรยาย
grass	草	草	grass	잔디	césped	capim	rumput	cỏ	gras	erba	pelouse	çimen	трава	العشب	घास	หญ้า
cheat	欺騙	作弊	カンニング		tramposo	enganar	curang	cheat	betrügen	barare	tricher	hile	обмануть	الغش	धोखा	โกง
attend	參加	參加		참석하기	asistir	comparecer	menghadiri		teilnehmen		assister					
homework	家庭作業	作業	宿題	숙제	tarea		pr		hausaufgaben	compiti	devoirs	ödev		واجب	होमवर्क	การบ้าน
cap	蓋子	帽	キャップ	cap	tapa	boné	kapt	cap	kappe	berretto	casquette	şapka	кэп	كاب	कैप	หมวก
servant	僕人	傭人	召使	하인	criado	serva	hamba		knecht	servitore	serviteur	hizmetli	слуга	خادم	सेवक	บ่าว
steel	鋼	鋼鐵	スチール	제철	acero	aço	baja	thép	stahlindustrie	acciaio	acier	çelik	стали	الفولاذ	इस्पात	เหล็ก
industry	勤勞	工業	業界	업계	industria	industria	industri	ngành	wirtschaft	industria	industrie	sektör	промышленности	صناعة	उद्योग	อุตสาหกรรม
sheep	羊	羊	ヒツジ	양양	ovino	ovinos	domba	cừu	schafen	pecore	moutons	koyunlar	овец	الخراف	भेड़	แกะ
brand	商標	品牌	ブランド	브랜드	marca	marca	merk		marke	marca	marque	marka	бренд	براند	ब्रांड	ยี่ห้อ
degree	程度	度	学位	학위	grado	licenciatura	gelar		grad	laurea	diplôme	derece	степень	بدرجة	डिग्री	ปริญญา
painful	痛苦的				dolorosa	dolorosa	menyakitkan	đau	schmerzhafte	dolorosa	douloureuse	acılı	болезненно	مؤلمة	दर्दनाक	
influence	影響力	影響力	影響力	영향력	influencia	influencia	pengaruhi		beeinflussung	influsso	influencer	etki	влияние	النفوذ		อิทธิพล
drawing	圖畫	畫畫	図面	그림	dibujar	desenho	gambar	vẽ	zeichnen	disegnare	dessin	çizim	рисование	ارسم	रेखाचित्र	
rabbit	兔子	野兔	うさぎ	토끼	conejo	coelho	kelinci	thỏ	häschen	coniglio	lièvre	tavşan	заяц	رابيت	खरगोश	กระต่าย
exercise	行使	練習	運動	운동	ejercicios	exercicio	latihan		bewegung	esercizio	exercices	alıştırma	упражнение	التمرين	व्यायाम	
plain	平原	平原	無地	평원	llanura	planície	polos	plain	schlicht	pianura	plaine	sade	plain		सादा	ธรรมดา
recent	最近的	最近	最近	최근	recientes	recentes	terkini		kürzlich	recente	récents	yakınlardaki	недавние	حديثة	हालिया	ล่าสุด
robot	機械人		ロボット	로봇	robot	robô	robot	robot	roboter	robot	robots	robot	робот	روبوت	रोबोट	
mile	英裡	mile	マイル	마일	milla	milha	mil	dặm	meilen	miglio	mile	mil	мили	ميل	माइल	ไมล์
division	分	組織	師団	사단	división	divisão	divisi	division	abteilung	divisione	circonscription	bölüm	деление	شعبة	विभाजन	ดิวิชั่น
ending	終止	結局	エンディング	엔딩	terminando	encerrando	berakhiran	kết	endet	finale	finissant	bitiş	окончание	المنتهي	समाप्ति	
valuable	有價值的	寶貴			valiosas	valiosas	berharga		wertvoller		précieux	degerli	ценное	قيمة	मूल्यवान	คุณค่า
distant	遠的	遙遠	遠い		lejano	distante	jauh		ferne	lontano	distante	mesafeli	отдаленных	البعيد	दूर	ไกล
motion	移動	動議	モーション	모션	movimiento	moção	gerakan	motion	antrag	motion	mouvement	hareket	ходатайство	الحركة	गति	เคลื่อนไหว
standard	標準	標準	基準	스탠더드	estándar	estandarte	standar	chuẩn	serienmäßig	standard	norme	standart	стандартные	قياسي	मानक	มาตรฐาน
gentle	溫和的	溫和	穏やか		suave	gentil	lembut		sanfte	gentile	doux	kibar	нежная		कोमल	
exit	出口	退出	終了	종료	salir	saida	keluar	thoát	ausfahrt	esci	quitter	çık	выход	خروج	निकास	ทางออก
cancel	取消	取消	取り消し	취소	anular	cancelar	batalkan	thôi	abbrechen	cancella	annuler	iptal	отменить	الغاء	निरस्त	
argument	爭論	論證	論証	논증	argumento	argumento	argumen		argumente	argomentazione	argumentation	tartışma	аргументы	حجة	तर्क	
principal	校長	校長	校長	교장	principal	principal			schulleiter	preside	commettant	müdire	директор		प्रधानाचार्य	
toy	玩具	玩具	おもちゃ	장난감	juguetes	brinquedo	mainan		spielzeuge	giocattolo	jouet	oyuncak	игрушка		खिलौना	
generous	慷慨的	大方		관대	generoso	generoso	pemurah		großzügiger	generose	généreuse	cömert	щедрый	سخية	दयालु	
gain	增益	增益	利得	이득	ganancia	ganho	keuntungan		gewinnen	guadagno	gain	kazanç		مكسب	गेन	
link	環	連結	リンク	링크	enlazar	ligação	pranala	link	verbindung	collegamento	lien	bağ	линк	الرابط	लिंक	ลิงก์
underground	地下	地下	地下	지하	subterránea	subterrâneo	underground		unterirdisch	sotterranei	souterraine	yeraltı	подполье		भूमिगत	ใต้ดิน
temperature	溫度	氣溫	気温	기온	temperatura	temperatura	temperatur	nhiệt	temperaturen	temperatura	température	sıcaklık	температуры	الحرارة	तापमान	อุณหภูมิ
equal	對手	平等	等しい	평등	iguales	iguais	sama		gleich	uguale	égales	eşit	равная	متساوية	बराबर	เท่ากับ
bug	錯誤	臭蟲	バグ	벌레	bicho	bicho	kutu	lỗi	fehler	insetto	punaise	hata	жук	باغ	बग	บั๊ก
nerve	精神	神經	神経	신경	nervio	nervo	saraf		frechheit	nervo	nerveuses		нерв	عصب	तंत्रिका	ประสาท
port	港口	埠	港湾	항구	puerto	porto	pelabuhan	cảng	seehafen	porto	port	iskele	порт	ميناء	पोर्ट	พอร์ต
nephew	侄子	外甥		조카	sobrino	sobrinho	keponakan	cháu	neffen	nipote	neveu	yeğen	племянник		भांजा	
foolish	愚蠢的		愚か	어리석은	tonta	tola			dumm	stolto		aptalca	глупо			
pet	寵物	寵物	ペット	애완동물	mascota	bichinho	peliharaan	nuôi	haustier	pet	animal	evcil	pet		पालतू	
cage	籠	籠	ケージ	새장	jaula	jaula	sangkar	lồng	käfige	gabbie	cage	kafese	клетка	قفص	पिंजरे	กรง
pattern	模範	圖案	パターン	패턴	patrón	padrão	pola	mẫu	muster	schema	motif	desen	шаблон	نمط	प्रतिकृति	
aim	目標		aim	조준	apuntar	pontaria	bidik	ngắm	zielen	mirare	viser	nişan		التصويب	उद्देश्य	เล็ง
thick	厚的	厚	厚い	두껍게	espeso	espesso	tebal	dầy	dicken	spesse	épaisse	kalin	толстый	سميك	मोटी	หนา
sport	運動	體育	スポーツ	스포츠	deporte	desporto	olahraga	sport	sportarten	sport	sportif	spor	спорт	رياضة	खेल	กีฬา
basic	基本原理	基本	基本	기본	básica	básicas	dasar		grundlegenden	basic	basiques	temel	базовые	اساسي	मूल	
electric	電的	電氣	エレクトリック	전기	electrico	elétricos	listrik	điện	elektrischen	elettrico	électrique	elektrikli	электрический	كهربائي	विद्युत	รถไฟฟ้า
pleasant	愉快的				agradable	agradável	menyenangkan	pleasant	angenehmen	piacevoli	agréable	keyifli	приятный		सुहाना	
nail	釘子	釘	ネイル	손톱	uña	prego	paku	móng	fingernägel	unghia	ongles	tırnak	гвоздь	مسمار	नेल	เล็บ
environment	環境	環境	環境	환경	medioambiente	ambiente	lingkungan		umwelt	ambiente	environnement	çevre	окружение	البيئة	वातावरण	
western	西方人	西方	ウェスタン	웨스턴	occidental	ocidental	barat	tây	westlich	occidentale	occidentale	batılı	западная	غربي	पश्चिमी	
average	平均	平均	平均	평균	promedio	médio			durchschnitt	media	moyen	ortalama	средняя	متوسط	औसत	เฉลี่ย
ease	安樂		やす		facilidad	facilidade	kemudahan		erleichtern	facilità	aisance	kolaylık	легкость	سهولة	आसानी	
forth	往前								forth	forth				يابا		
complex	綜合體	複雜	コンプレックス	콤플렉스	complejas	complexas	komplek	complex	komplexer	complessità	complexe	karışık	комплекс	مجمع	परिसर	ปม
festival	節日的	節	祭り	축제	festivales	festival	festival	festival	volksfest	festival	fête	festivali	фестиваль	المهرجان	त्यौहार	เทศกาล
tradition	傳說	傳統	伝統	전통	tradición	tradições	tradisi		überlieferung	tradizione	traditions	gelenektir	традиция	التقاليد	परम्परा	ประเพณี
beside	在旁邊							cạnh	neben			yanında				ข้างๆ
nearby	附近的	周邊		근처	cercano	imediações	terdekat		nahe	vicino	proximité	yakındaki	неподалеку	قريب	निकटवर्ती	
thus	如此	週四	thu		thu	assim	thu	thu	somit	gio	ainsi	böylece	чт	خميس	यूँ	
pipe	管	管	パイプ	파이프	tubo	tubo	pipa	ống	rohre	tubo	tuyau	boru	трубы	الانبوب	पाइप	ท่อ
gray	灰色	灰色	灰色	회색	gris	cinzento	kelabu	xám	grau	grigio	gris	gri	серая	رمادية	ग्रे	เทา
salad	色拉	沙拉	サラダ	샐러드	ensalada	saladas	salad	salad	salate	insalata	salades	salata	салат	سلطة	सलाद	สลัด
mouse	老鼠	滑鼠	ねずみ	생쥐	raton	rato	tetikus	chuột	maustaste	topolino	souris	fare	мышка	الفارة	माउस	เมาส์
organization	組織	組織	団体	조직	organizacion	organização	organisasi		organisation	organizzazione	organisation	organizasyon	организации	منظمة	संगठन	องค์กร
exam	考試	考試	試験	시험	examen	exame	ujian	thi	examen	esami	examen	sınav	экзамен	الامتحان	परीक्षा	สอบ
activity	活動	動態	アクティビティ	활동	actividad	atividades	kegiatan		tätigkeit	attività	activité	etkinlik	активность	النشاط	गतिविधि	กิจกรรม
habit	習慣	習慣	習慣	버릇	hábito	hábito	kebiasaan	trù	gewohnheit	abitudine	habitude	alışkanlık	привычка	عاده	आदत	นิสัย
flow	流程	流	フロー	플로	caudal	caudal	mengalir	luồng	fluss	fluire	flux	akış	поток	تدفق	प्रवाह	ไหล
lend	借	借	貸す	빌려	prestan	emprestar	meminjamkan		leih		prêter					ยืม
sample	樣品	樣品	サンプリング	표본	muestra	amostra	sampel	mẫu	stichproben	campione	échantillon	numune	образец	العينة	नमूना	ตัวอย่าง
produce	生產品		プロデュース	프로듀스	producen	produza	menghasilkan	produce	produzieren		produire	üretme			उपज	ผลิต
judgment	裁判	判斷	判断	판결	sentencia	juízo	penghakiman		urteil	sentenza	jugement	muhakeme	суждение	الحكم	निर्णय	
existence	存在	存在	存在	존재	existencia	existência	keberadaan		existieren	esistenza	existence	varoluş	существование	الوجود	वजूद	
actress	女演員	女主角	女優	배우	actriz	atriz	aktris		schauspielerin	attrici	comédienne	artist	актриса	ممثله	अदाकारा	
individual	人	個人	個人	개별	individuo	indivíduo	individu		individuelle	individuo	individuelle	bireysel	индивидуальные	فرد	व्यक्तिगत	
confident	有信心的	信心	自信	자신감	confiados	confiantes	yakin		selbstbewusst	fiduciosa	confiant	emin	уверен	واثقة	आत्मविश्वास	มั่นใจ
limit	界限	限制	制限	한계	limite	limite	batasi	hạn	begrenzung	limite	limite	limiti	лимит	الحد	सीमा	จำกัด
policeman	警察			경찰관	policía	policia			polizist	poliziotto	gendarme	polis	полицейский		पुलिसकर्मी	
personality	個性	人格	個性	성격	personalidad	personalidade	kepribadian		persönlichkeit	personalità	personnalité	kişiliği	личности	شخصيه	व्यक्तित्व	บุคลิกลักษณะ
worker	工人	勞動者		노동자	trabajadora	trabalhador	pekerja		arbeitnehmer	lavoratore	travailleur	işçi	работник	العامل	कार्यकर्त्ता	
host	主人	主持人	ホスト	주최	anfitrión	organizador	penyelenggara	máy	gastgeber	host	hôte	konak	принимающих	المضيف	मेज़बान	โฮสต์
mud	泥	泥巴	マッド	머드	fango	lama	lumpur	bùn	dreck	fango	boue	çamur	грязь	طين	पंक	โคลน
cloud	雲	雲	くも	구름	nube	nuvens	awan	sky	wolken	nubi	nuage	bulut	облако	السحاب	मेघ	เมฆ
hers	她的	她的		그녀의	ella	dela	miliknya	cổ	ihres	her	her	onunki	ее	لها		
smooth	平滑的	光滑	スムーズ	부드럽게	suave	suave	lancar	mịn	glatten	lisci	lisser	yumuşak	гладко	سلسة	चिकनी	เรียบ
noon	正午	正午	正午	정오	mediodía		siang	trưa	mittag	mezzogiorno	midi	öğle	полдень	الظهيرة	नून	บ่าย
apply	塗	適用	応募	적용	aplicar	aplicar	terapkan		beantragen	applica	postuler	geçerli	применяются	تطبيق	लागू	สมัคร
discover	發現	發現	発見	찾기	descubrir	descubra	temukan		entdecken	scoprire	découvrez	keşfetmek	обнаружить	اكتشف	खोज	สำรวจ
photograph	相片	像片	写真		fotografía	fotografa	foto		fotografieren	fotografare	photographie	fotoğraf	сфотографировать		फोटोग्राफ	ภาพถ่าย
deaf	聾的	聾人		청각	sorda	surdo	tuli	điếc	taub	sordi	sourde	sağırlar	глухие	صم	बहरे	
minor	未成年人	未成年	マイナー		menor	menores	kecil	nhỏ	minderjährigen	minore	mineures		незначительные	قاصر	लघु	
math	數學	數學	算数	수학	mates	matemática	matematika	toán	mathematik	matematica	maths	hesap	математика	رياضيات	गणित	คณิตศาสตร์
angle	角	角度	角度	각도	ángulo	ângulo	sudut	góc	blickwinkel	angolo	angle	açısı	угол	الزاوية	कोण	มุม
respond	以...回答		応答	응답	responde	responde	tanggapi		antworte	rispondi	répondez					โต้ตอบ
stretch	伸展	延伸	ストレッチ		estirar	alongar	peregangan	duỗi	dehnen	tratto	tronçon	gerilme		تمدد	खिंचाव	
increase	增加	增加	増加	증가	incremento	aumente	naikkan	tăng	zunahme	aumento	augmenter	artış	увеличить	زيادة	बढ़ेगी	เพิ่ม
commercial	商業的	商用	コマーシャル	상용	anuncio	comerciais	komersial		kommerziellen	commerciale	commerciaux	ticari	коммерческие	التجاري	वाणिज्यिक	พาณิชย์
hop	單腳跳		ホップ	힙합	salto	lúpulo	hop	hop	hüpfen	luppolo	houblon	atla	хоп			ฮ็อป
furniture	家具	家俱	家具	가구	mobiliario	mobiliário	perabotan		möbeln	mobili	ameublement	mobilya	мебель	اثاث	फ़र्नीचर	เฟอร์นิเจอร์
engineer	工程師	工程師	エンジニア	기술자	maquinista	engenheira	teknisi	hoạ	techniker	ingegnere	ingénieur	mühendis	инженер	المهندس	इंजीनियर	วิศวกร
shark	鯊魚	鯊	サメ	상어	tiburones	tubarões	hiu	carcharhinus	hai	squalo	requins	köpekbalığı	акула	قرش	शार्क	ฉลาม
population	人口	人口	人口	인구순	población	população	penduduk		bevölkerung	popolazione	populations	nüfusu	населения	السكان	जनसंख्या	ประชากร
succeed	成功				triunfar		sukses		gelingen		réussir		преуспеть	انجح	सफल	
shell	貝殼	貝殼	シェル	껍질	concha	concha	tempurung	vảy	muschel	conchiglia	coquillage	kabuğu	оболочка	شيل	शेल	เปลือก
instance	建議		インスタンス	인스턴스	instancia	instância	contoh		instanz						इंस्टैंस	
pin	大頭針	別針	ピン	고정	alfiler	fixar	sematkan	ghim	fixieren	spilla	broche	iğne	пин	الدبوس	पिन	
necklace	項鏈	項鏈	ネックレス	목걸이	collar	colar	kalung	chuyền	halsband	collana	collier	kolye	цепочка	قلادة	हार	
southern	南方人	南方	サザン	남부	sureña	sulistas	selatan		süden	meridionale	méridional	güney	южные	جنوبي	दक्षिणी	ใต้
liver	肝髒	肝臟	レバー	간간	hígados	fígado	hati	gan	leber	fegato	hépatique	karaciğer	печени	كب	यकृत	ตับ
typical	典型的	典型		전형적	típico	típico	khas		typisches	tipici	typiques	tipik	типично	نموذجية	ठेठ	ทั่วไป
obey	服從	服從	従う	복종	obedezca	obedeça	taat		befolgen	obbedire	obéir	itaat	повиноваться	طاعة		
dancer	舞蹈演員		ダンサー	댄서	bailarina	bailarina	penari	dancer	tänzerinnen	ballerina	danseuse	dansçı	танцор	راقصة	डांसर	
parent	父母	家長		부모	progenitor	pais	orangtua		muttergesellschaft	genitore	parents	ebeveyn	родитель		अभिभावक	
album	粘貼簿	相簿	アルバム	앨범	álbum	álbum	album	album	fotoalbum	album	album	albüm	альбом	الالبوم	एलबम	อัลบั้ม
helpful	有幫助的		役立つ		servicial	útil	menolong		hilfreiche	utile	serviable	yararlı	полезное	مفيدة	सहायक	
supper	晚餐	晚餐	夜食	만찬	cena	ceia	perjamuan		abendbrot	cena	souper		ужин		भोजन	
highway	公路	高速公路	ハイウェイ	고속도로	autovía	rodovia	highway		autobahn	autostrada	route	otoban	шоссе		हाईवे	ทางด่วน
diet	日常飲食	飲食	ダイエット	다이어트	dieta	dietas	diet	diêt	futter	dieta	diète	rejim	рацион	حمية	आहार	
thirsty	口渴的	渴了		목마른	sedientos	sede	kehausan	khát	durst	sete	assoiffé	susamış	жажда	عطشان	प्यास	คอแห้ง
active	活躍的	積極	アクティブ	활성화	activos	ativo	aktif		aktive	attivo	actif	aktif	активная	نشطة	सक्रिय	
headache	頭痛	頭疼	頭痛	두통	cefalea	cefaleias	pusing		kopfschmerzen	emicrania	migraine	başağrısı		صداع	सिरदर्द	
knee	膝	膝	ひざ	무릎	rodilla	joelho	lutut	gối	knie	ginocchio	genoux	dizim	колено	الركبة	घुटने	เข่า
novel	小說	小說	小説	소설	novela	romance	novel		novelle	romanzo		roman	роман	رواية	उपन्यास	นิยาย
internal	內在的	內部	内部	내부	interno	internas	internal	nội	interner	interni	internes	dahili	внутренние	الداخلية	आंतरिक	ภายใน
peaceful	平靜的		平和	평화로운	pacífico	pacífico	damai		friedlichen	pacifici	pacifique	huzur	мирная	السلمية	शांतिपूर्ण	สันติ
aid	幫助	援助	扶助	원조	ayuda	ajudas	aid	aid	hilfe	aiuti	aides			المعونات	सहायता	
elephant	象	象	ゾウ	코끼리	elefante	elefante	gajah	voi	elefanten	elefante	éléphants	file	слона	فيل	हाथी	ช้าง
jam	果醬	果醬	ジャム		mermeladas	geleia	macet	mứt	marmelade	marmellata	confiture	reçel	джем	مربى	जैम	แยม
goat	山羊	山羊	ヤギ	염소자리	cabra	cabra	kambing	dê	ziegen	capra	chèvre	keçi	коза	عنزة	मेमना	แพะ
brief	摘要	簡短			breves	breves	ringkas		kurze	breve	bref	kısa	кратко	موجزة	संक्षिप्त	
punish	處罰		処罰	처벌	castigar	punir	menghukum		bestrafung	punire	punir	azap	наказать		सजा	
naughty	頑皮的	淘氣		장난꾸러기	traviesa	safada	nakal	hư	frech	monello	coquine	yaramaz		شقي	शरारती	ซน
soap	肥皁	香皂	石けん	비누	jabón	sabonetes	sabun	xà	seifen	sapone	savon	sabun	мыло	صابون	सोप	สบู่
development	發展	發展	発達	개발	desarrollo	desenvolvimento	pengembangan		entwicklungspolitik	sviluppo	developpement	kalkınma	развитие	التنمية	विकास	พัฒนาการ
string	線	弦樂	ストリング	문자열	cadena	string	untaian	chuỗi	zeichenkette	spago	chaîne	telli	строка	سلسلة	वाक्यांश	
corn	玉蜀黍	玉米	コーン	옥수수	maíz	milho	jagung	ngô	korn	granturco	maïs	mısır	кукурузу	ذرة	मक्की	ข้าวโพด
propose	計畫		プロポーズ		proponga	proponho	usulkan		vorschlagen	proponete	proposer		предложить			
survival	生存	存活	サバイバル	생존	supervivencia	sobrevivência	survival	survival	überleben	sopravvivenza	survie		выживания	نجاة	अस्तित्व	
bend	變彎曲	彎曲	曲げる		curva	dobre	tekuk	cúi	biegen	piegare	plier	bend		بيند	बेंड	ย่อ
review	檢討	審查	レビュー	검토	revisar	resenha	tinjauan	review	rezension	revisione	revue	inceleme	обзор	المراجعة	समीक्षा	วิจารณ์
elder	年長者	前輩	長老		anciano	ancião	sesepuh	elder	ältere	anziano	ancien	yaşlı	старшая	الدر		
beard	胡須	鬍子	ひげ	수염	barba	barba	janggut	râu	bart	barba	barbe	sakal	борода	اللحية	दाड़ी	เครา
maintain	維持	維持			mantener	manter	pertahankan		beibehalten	mantenere	maintenir					
wealth	財富	財富		재산	riquezas	riquezas	harta		vermögen	ricchezza	richesses	zenginlik	богатства	الثراء	दौलत	ทรัพย์สิน
upper	上面的			윗쪽	upper	superior	atas	upper	oberen	superiore	supérieure	üst	верхний	علوي	ऊपरी	
tale	故事				cuento	conto	dongeng			racconto	récit	masalı	сказка	الحكاية	टेल	
shore	海岸	岸上		해안	orilla	shore	shore	bờ	ufer	shore	rive	kıyıya	берегу	شور		ฝั่ง
net	網	淨	ネット	net	neto	líquido	bersih	web	netz	netti	filets	ağ	нетто	الشبكة	नेट	ตาข่าย
lemon	檸檬	檸檬	レモン	레몬	limon	limão	lemon	chanh	zitrone	limoni	citrons	limon	лимон	الليمون	नींबू	เลมอน
praise	贊美	表揚	賞賛	칭찬	elogio	elogio	pujian	khen	lob	elogio	louanges	övgü	хвала	الثناء	तारीफ	
branch	樹枝	分行	支店	지점	ramal	ramo	cabang	cành	zweig	succursale	succursale	dal	сектор	الفرع	शाखा	สาขา
management	經營	管理	経営	경영	gerencia	gerência	manajemen		geschäftsleitung	gestione	gestion	yönetim	менеджмент	ادارة	प्रबन्धन	
symbol	符號	象徵	シンボル	기호	símbolo	símbolo	simbol		symbol	simboli	symboles	simge	символ	رمز	संकेत	สัญลักษณ์
soda	蘇打	汽水	ソーダ	소다	refresco	refrigerante	soda	soda	limo	bibita	soude	gazoz		الصودا	सोडा	โซดา
steak	牛排	牛排	ステーキ	스테이크	bistec	bife	bistik	tết	steaks	bistecca	steak	biftek		ستيك	स्टीक	สเต็ก
tube	管	管	チューブ	튜브	tubo	tubo	tabung	ống	schlauch	tubo	tube	boru	трубку	الانبوب	नलिका	หลอด
pan	平鍋	潘	パン	냄비	cacerola	panela	pan	pan	pfanne	padella	casserole	tava	пан	بان	पैन	แพน
expression	表達	表達	表現	표현	expresión	expressão	expresi		ausdrücken	espressione	expression	ifade	выражение	تعبير	एक्सप्रेशन	สำนวน
bee	蜜蜂	蜂	ビー	벌벌	abeja	abelha	lebah	ong	bienenzucht	ape	abeille	arı	пчела	النحلة	मधुमक्खी	บี
tooth	牙齒	牙		치아	muela	dente	gigi	răng	zähne	dente	dents	diş	зуб	السن	दाँत	ฟัน
poetry	詩	詩		문학	poesía	poesias	puisi	thơ	dichtung	poesie	poésie	şiir	стихи	الشعر	कविता	กลอน
goddess	女神	女神	女神	여신	diosa	deusa	dewi		göttin	dea	déesses	tanrıça	богиня	الهة	देवी	ธิดา
basketball	籃球	籃球	バスケ	농구	básquetbol	basquete	basket		basketballspieler	pallacanestro	basket	basketbol	баскетбол		बास्केट	บาสเกตบอล
appearance	出現	外觀	出演	외모	aspecto	aparição	penampilan	nhê	erscheinen	aspetto	apparence	görünüşü	появление	الظهور	प्रकटन	ลักษณะ
musical	音樂片	音樂	ミュージカル	뮤지컬	musicales	musicais	musik	nhạc	musikalisch	musicale	musicale	müzikal	музыкальные	موسيقي	संगीतमय	มิวสิค
slide	滑	滑	滑り台	슬라이드	deslizar	deslizar	geser	trượt	folie	scivola	glisser	slayt	слайд	انزلق	स्लाइड	สไลด์
payment	付款	付款	支払	송금	pagos	pagamento	pembayaran		bezahlung	pagamenti	payement	ödeme	оплата	الدفع	भुगतान	
lazy	懶惰的	懶惰	だらだら		perezoso	preguiça	pemalas	lat	faule	pigro	paresseuse	tembellik	ленивый	كسول	आलसी	
burden	負擔	重擔	重荷	부담		ónus	beban		bürde	fardello	fardeau	yük	бремя	عبء	बोझ	ภาระ
manner	樣子			태도												
pound	磅	鎊	パウンド	파운드	libra	libra	pon	bảng	pfund	libbra	dièse	sterlin	фунт	رطل	पाउण्ड	ปอนด์
fridge	電冰箱	冰箱	冷蔵庫	냉장고	frigorífico	frigorífico	kulkas		kühlschrank	frigorifero	frigidaire	dolap	холодильник	ثلاجة	फ्रिज	
lap	膝蓋			무릎	regazo	colo	pangkuan	lap	schoss	grembo	giron		круг	اللفة	गोद	ตัก
brush	刷子	刷刷	ブラシ	브러시	pincel	pincel	kuas	lĩnh	bürste	spazzola	broussailles	fırça	кисть	فرشاة	ब्रुश	แปรง
delay	耽擱	推遲	ディレイ	지연	demora	demora	penundaan	hoãn	verspätung	ritardo	retarder	erteleme	задержки		विलंब	ล่าช้า
rub	摩擦	摩擦			frotar	esfrega	gosok	rub	reiben	strofinare	frotte	ov	руб	فرك		ถู
soil	土壤	泥土	土壌	토양	suelos	solo	tanah	đất	erde	suoli	terre	toprak	почва	تربة	मृदा	ดิน
sail	帆	航行	船出	항해	navegar	navegar	berlayar	buồm	segeln	vele	voiles	yelkenli	парус	الابحار	पाल	
description	描述	說明	説明	설명	descripción	descrição	uraian	tả	bezeichnung	descrizione	descriptif	tanım	описание	الوصف	वर्णन	
measure	尺寸	測量	計測	측정	mide	medir	ukur	đo	maßnahme	misurare	mesurer	ölçüm	измерить	القياس	अन्दाज़	วัด
hip	臀部	臀	股関節	엉덩이	cadera	quadril	pinggul	hông	hüften	anca	hanches	kalça	хип	ورك	कूल्हे	ฮิป
function	官能	功能	機能	함수	función	função	fungsi	hàm	funktion	funzioni	fonctions	işlevi	функция	الوظيفة	फंक्शन	ฟังก์ชัน
waiter	侍者	侍者	ウェイター	종업원	camarero	garçon	pelayan	bồi	bedienung	cameriere	garçon	garsonluk	официант	نادل	वेटर	บ๋อย
poem	詩	詩			poema	poema	puisi	thơ	gedicht	poema	poème	şiir	стих	القصيدة	कविता	กวี
eagle	鷹	鷹	ワシ	독수리	águila	águia	elang	bàng	adler	aquila	aigle	kartal	игл	النسر	चील	อินทรี
chapter	章		チャプター	챕터	capitulo	capitulo	pasal	chương	kapitel	capitolo	chapitre	bölüm	глава	الفصل	सूरा	บท
farmer	農夫	農民	農家	농부	agricultores	lavrador	petani	quê	landwirt	contadino	agriculteur	çiftçi	фермер	فارمر	किसान	เกษตรกร
effective	有效的	有效	実効	효과적	eficaz	efectivo	efektif		wirksam	efficace	efficace	etkili	эффективное	فعالة	प्रभावी	ประสิทธิ์
lamb	小羊	羔羊	子羊	양고기	cordero	cordeiro	domba	liệt	lämmer	agnello	agneaux	kuzu		لامب	मेमने	
basis	基礎	基礎	基底	기초	basi	base	basis		grundlage	base	base		основа	اساس	आधार	
recover	重新獲得		回復	복구	recuperar	recuperar	memulihkan	recover	erholen	recupera	récupèrent		восстановить	استرداد	रिकवर	กู้
item	項目	項目	アイテム	항목	elemento	item	barang	tố	gegenstand		élément	ürün	пункт	العنصر	आइटम	
affect	影響				afectan	afetar	pengaruhi		betreffen		affecter					
rocky	巖石的	洛基	ロッキー	록키	rocoso	rochoso	rocky	rocky	rocky	roccioso	rocheux	taşlı	рокки	روكي		
cowboy	牛仔	牛仔	カウボーイ	카우보이	vaquero	vaqueiro	koboi	cowboy	cowboys	cowboys	cowboys	kovboy	ковбой		चरवाहे	คาวบอย
discovery	發現	發現	ディスカバリー	디스커버리	descubrimientos	descobertas	temuan	discovery	entdecken	scoperta	découverte	keşfi	открытие	الاكتشاف	डिस्कवरी	
cookie	餅乾	餅乾	クッキー	쿠키	galleta	bolacha	kuki	cookie	keks	biscotto	biscuit	çerez	печенье	كوكي	कुकी	คุกกี้
coin	硬幣	硬幣	硬貨	동전	monedas	moeda	koin	xấp	münzen	monete	pièce	sikke	монету	عملة	सिक्का	เหรียญ
require	需要		require		requiere	requerer	membutuhkan		benötigen		requiert	gerektirir	требовать		आवश्यकता	
abroad	往國外	國外	海外	해외로	extranjero				ausland	estero	etranger	yurtdışı			विदेश	
employee	職員	僱員	社員	직원	empleada	funcionário	karyawan		arbeitnehmer	dipendente	salarié	işçi	работник	موظف	कर्मचारी	ลูกจ้าง
height	高度	身高	身長	높이	estatura	altura	tinggi		körpergröße	altezza	taille	boy	высота	الطول	ऊंचाई	
chemical	化學藥品	化學	化学	화학물질	químico	químico	kimiawi	hóa	chemische	chimico	chimique	kimyasal	химического	كيميائية	रसायन	เคมีภัณฑ์
region	區域	區域	リージョン	지방	comarca	região	daerah	loạt	gebiet	regione	région	bölge	область	الاقليم	प्रदेश	แคว้น
discussion	討論		話し合い	토론	discusiones	discussão	diskusi		diskussion	discussioni	discussions	tartışma	обсуждение	النقاش	परिचर्चा	อภิปราย
operate	操作				operar	operar	beroperasi	mổ	operieren	operare	opérer					
blanket	毛毯	被子	毛布	담요	cobija	cobertor	selimut	chăn	decke	coperta	couverture	battaniye	покрывало	بطانية	कम्बल	ผ้าห่ม
nut	堅果	堅果	ナッツ	땅콩	nuez	noz	kacang	nứt	nüsse	dado	écrou	ceviz	орех	بندق	नट	
niece	侄女	外甥女	めい	조카	sobrina	sobrinha	keponakan		nichte	nipote	nièce	yeğen	племянница		भतीजी	
tennis	網球	網球	テニス	테니스	tenis	ténis	tenis	tennis	tennisplätze	tennis	tennis	tenis	теннис	تنس	टेनिस	เทนนิส
needle	針	針	ニードル	주사	aguja	agulha	jarum		kanüle	ago	aiguille	iğne	иглу	الابرة	सुई	เข็ม
traditional	傳統的	傳統		전통적	tradicionales	tradicional	tradisional		traditionellen	tradizionale	traditionnelles	geleneksel	традиционный	التقليدي	पारम्परिक	ดั้งเดิม
independent	獨立自主者	獨立	独立	독립	independiente	independentes	independen	lập	selbständig	indipendente	indépendant	bağımsız	независимый	المستقل	स्वतंत्र	อิสระ
repair	修理	修復	修理	수리	reparación	conserto	perbaikan		reparaturen	riparazione	réparer	tamir	ремонт	اصلاح	मरम्मत	ซ่อม
method	方法	法	方法	방법	método	método	metoda		methode	metodo	méthode	yöntemi	способ	المنهج	विधि	
tool	工具	工具	ツール	공구	herramienta	ferramenta	perkakas		werkzeug	strumento	outil	alet	инструмент	الاداة	उपकरण	
towel	手巾	浴巾	タオル	타월	toalla	toalha	handuk	khăn	handtücher	asciugamano	serviettes	havlu	полотенце	منشفة	तौलिया	ผ้าเช็ดตัว
northern	北方人	北方	ノーザン	북부	norte	norte	utara	bắc	nordeuropa	settentrionale	septentrionale	kuzey	северный	الشمالية	उत्तरी	เหนือ
spider	蜘蛛	蜘蛛	スパイダー	거미	araña	aranha	laba	nhện	spinne	ragno	araignée	örümcek	паук	عنكبوت	स्पाइडर	แมงมุม
zoo	動物園	動物園	動物園	동물원	zoológico	zoológico	zoo	thú	tiergarten	zoo	zoos	hayvanat	зоопарк		चिड़ियाघर	
cellphone	蜂窩式便攜無線				celular				handy						सेलफोन	
backwards	向後	落後	後ろ向き	뒤로	atrasada	recuar	kebelakang	ngược	rückwärts	indietro	arriéré	tersten	назад	الوراء	पीछे	
skill	技術	技藝	スキル	능력	habilidades	habilidade	keahlian		fertigkeiten	abilità	compétence	yetenek	умение	مهارة	निपुणता	ทักษะ
diary	日記	日記	日記	일기장	diario	diário	diary		veranstaltungskalender	diario	journal	günlük	дневник	يوميات	डायरी	ไดอารี่
menu	菜單	選單	メニュー	메뉴	menú	ementa	menu	menu	menü	menù	menu	menü	меню	قائمة	मेन्यू	เมนู
click	咔噠聲		クリック	클릭	clic	clica	klik	nhấn	klickt	clicca	cliquer	tıklama	щелчок	اضغط	क्लिक	คลิก
burst	破裂	爆裂	バースト		estallido		pecah	mỡ	platzen	raffica	éclater	patlamış	лопнул		फट	
sunny	陽光充足的	晴	晴れ	써니	soleado	ensolarado	cerah	nắng	sonnig	soleggiato	ensoleillées	güneşli	солнечно	مشمس	सनी	
polite	有禮貌的		丁寧	예의	educado	educado	sopan		höflich	educato	polis	kibar	вежливым	مؤدب	विनम्र	สุภาพ
swallow	燕子	燕	飲み込む	삼킬	golondrina	engole	menelan	nuốt	schlucken	rondine	avaler		проглотить	ابتلع	निगल	กลืน
sheet	牀單		シート	시트	hoja	planilha	lembaran	tờ	bleche	lenzuolo	feuille	levha	лист	الورقة	शीट	
potato	馬鈴薯	土豆	じゃがいも	감자	patatas	batata	kentang	khoai	kartoffeln	patate	patate	patates	картошка	بطاطا	आलू	
tire	輪胎	輪胎	タイヤ	타이어	neumático	pneu	ban	lốp	reifen	pneumatico	pneu	lastik	шина		टायर	ยาง
soccer	英式足球	足球	サッカー	축구	fútbol	futebol	sepakbola		fußballspiel	calcio	football	futbol	футбол			ฟุตบอล
root	根	根	ルート	루트	raíz	raízes	akar	chủ	wurzel	radici	racines	kök	рут	روت	जड़	ราก
conflict	戰鬥	衝突	競合	갈등	conflicto	conflito	konflik	xung	konflikten	conflitto	conflits	ihtilaf	конфликт	تنازع	विरोध	
sore	悲傷的			아픔	llaga		pegal		wunden	dolorante	douloureux		болит	التهاب	पीड़ादायक	ระบม
fee	費用	費用	手数料	요금	cuota	taxa	biaya	phí	gebühren	canone	honoraires	ücret	плату	رسوم	फी	
ideal	理想	理想	理想	아이디얼	ideales	ideais	ideal		idealen	ideali	idéale	ideal	идеальная	المثالي	आदर्श	อุดมคติ
turtle	海龜	海龜	かめ	거북이	tortuga	tartaruga	penyu	rùa	schildkröte	tartarughe	tortue	kaplumbağa	черепахи	تورتل	कछुआ	เต่า
develop	發展				desarrolle	desenvolver	kembangkan		weiterentwickeln	sviluppare	développez		развить			พัฒนา
pm	出納員															
drawer	抽屜	抽屜	引き出し	서랍	cajones	gaveta	laci		schublade	cassetto	dessinateur	çekmece	ящик	درج	दराज	
pillow	枕頭	枕頭		베개	almohada	travesseiro	bantal	gối	kissen	cuscini	oreiller	yastık	подушка	الوسادة	तकिया	หมอน
clothing	衣服	服裝	ぬの	의류	indumentaria	roupas	pakaian	vải	bekleidung	indumenti	habillement	giysi	одежда	ملابس	पहनावा	เสื้อผ้า
alike	相似的					parecidos										
relative	親戚	親戚	相対	상대	relativa	parente	relatif		relativ	parente	relatif	akrabalar	родственник	النسبي	संबंधी	สัมพันธ์
burger	漢堡包	漢堡	バーガー	햄버거	hamburguesa	hambúrguer	burger	burger	burger	hamburger	hamburger	hamburger	бургер	برجر	बर्गर	
inch	英寸	寸	インチ	인치	centímetro	centímetro	inci	inch	zoll	centimetro	pouce	santim	дюйм	بوصة	इंच	
arrival	到達	抵達	到着	입국	llegada	chegada	kedatangan	đến	ankunft	arrivo	arrivée	varış	прибытия	وصول	आगमन	
basket	籃	籃	バスケット	바스켓	canasta	cesto	keranjang	giỏ	warenkorb	carrello	panier	sepet	корзина	السلة	टोकरी	ตะกร้า
instant	立即	即時	インスタント	즉석	instantáneo	instante	instan	tức	augenblick	istantanea	instantané	anlık	мгновение	فورية	तत्काल	ทันใจ
humble	低下的	謙卑	謙虚	겸손	humildes	humildes	humble	nhục	bescheiden	umile	humblement	alçakgönüllü	скромная	المتواضع	विनम्र	เจียม
tissue	薄的織物	組織	ティッシュ	조직	tejidos	tecidos	jaringan	mô	gewebes	tessuto		mendil	ткань	انسجة	ऊतक	เนื้อเยื่อ
excitement	刺激	興奮	興奮	흥분	emoción	excitação	keseruan		begeisterung	eccitazione	excitation	heyecan	волнения	الاثارة	उत्तेजना	
broad	寬廣的	廣義	広い	넓은	amplias	vasto	luas	rộng	breiten	ampio	large	geniş	широкая	واسعة	व्यापक	กว้าง
puppy	小狗	小狗	パピー	강아지	perrito	cachorrinho	puppy	puppy	welpen	cucciolo	chiot	yavru	щенка	جرو	पिल्ला	
include	包括	包括	含める	포함	incluye	inclua	termasuk		einschließen	includere	incluent	dahil	включить	تشمل	शामिल	รวม
lamp	燈	燈	ランプ	램프	lampara	lâmpada	lampu	đèn	lampe	lampada	lampe	lamba	светильник	المصباح	बत्ती	
rubber	橡皮	橡膠	ラバー	고무	goma	borracha	karet		gummi	gomma	caoutchouc	kauçuk	резиновые	المطاط	रबड़	ยาง
purple	紫色	紫色	パープル	보라색	morado	roxo	ungu	tím	violett	porpora	violette	mor	фиолетовый	البنفسجي	बैंगनी	ม่วง
poet	詩人	詩人	詩人	시인	poeta	poeta	penyair	thơ	dichter	poeta	poète	şair	поэт	الشاعر	कवि	กวี
arrow	箭	箭頭	矢印	화살	flecha	flecha	panah	arrow	pfeile	freccia	flèches	ok	стрелы	سهم	बाणों	
operator	操作員	經營者	オペレーター	작용소	operador	operador	operator		betreiber	esercente	exploitant	santral	оператор	مشغل	आपरेटर	
eastern	東方人	東方	東部	동부	orientales	orientais	timur		osten	orientale	orientale	doğulu	восточные	شرقي	पूर्वी	
lip	脣	嘴唇		입술	labio	lábio	bibir	môi	lippen	labbra	lèvre	dudak	лип	ليب	लिप	ลิป
error	錯誤	錯誤	エラー	오류	errores	erro	galat	sai	fehler	errori	erreur	hata	ошибка	الخطا	त्रुटि	
visitor	參觀者	訪客	ビジター	방문자	visitante	visitante	pengunjung	khách	besuch	visitatori	visiteur	ziyaretçi	посетитель	الزائر	आगंतुक	
banana	香蕉	香蕉	バナナ	바나나	plátano	bananas	pisang	chuối	banane	banane	banane	muz	банан	موزة	केला	กล้วย
emotion	情緒	情感	感情	정서	emoción	emoção	emosi		gefühl	emozione	émotions	duygu	эмоции	عاطفة	भावना	อารมณ์
debate	辯論	辯論	ディベート	토론	debatir	debate	perdebatan		aussprache	dibattito	débat	münazara	прений	النقاش	बहस	โต้วาที
liquid	液體	液體	液体	액체	liquido	liquido	cairan	lỏng	flüssige	liquido	liquide	sıvı	жидкость	سائلة	तरल	ของเหลว
bench	長椅子	長椅	ベンチ	벤치	banca	banco	bangku	ghế	bänke	panca	banquette	bank	скамейке	مقعد	बेंच	
aircraft	航空器	飛機	航空機	항공기	avión	avião	pesawat		luftfahrzeuge	aeromobili	aéronefs	uçaklar	авиация	طائرات	विमान	อากาศยาน
pale	柵欄	淡	青白い	창백한	pálido	pálido	pucat		bleichen	pallida	pâles	soluk	бледный	شاحب	पाले	ซีด
display	顯示	顯示	ディスプレイ	표시	pantalla	visualização	tampilkan		bildschirm	visualizzazione	afficher	ekran	отображения	عرض	प्रदर्शन	แสดง
speaker	說話人	揚聲器	スピーカー	스피커	altavoz	orador	pembicara	loa	referenten	altoparlante	orateur	hoparlör	выступающий	متكلم	वक्ता	ลำโพง
compare	比較	比較	比較	비교하기	comparar	comparar	bandingkan		vergleich	confrontare	comparez	karşılaştırma	сравнить	مقارنة		เทียบ
envelope	信封	信封	封筒	봉투	sobre	envelope	amplop	bì	umschlag	busta	enveloppe	zarf	конверт	ظرف	लिफाफा	ซอง
belief	信念	信仰	信仰	신념	creencias	crenças	kepercayaan		glaube	credenza	croire	inanç	вера	المعتقد	मान्यता	
folk	人們	民謠	フォーク	포크	folk	folk	kaum		leute	folk	folk	folk			लोक	
chess	國際象棋	象棋	チェス	체스	ajedrez	xadrez	catur	chiếu	schach	scacchiera	échecs	satranç	шахматы	الشطرنج	शतरंज	
primary	最主要者	初級	メイン		primario	primária	primer	chính	primäre	primario	primaire	birincil	начального	الابتدائي	प्राथमिक	หลัก
drum	鼓	鼓	ドラム	드럼	tambor	tambor	genderang	trống	schlagzeug	tamburo	batterie	davul	барабан	طبل	ड्रम	กลอง
motorcycle	摩托車	摩托車	バイク	오토바이	motocicleta	mota	motor		motorräder	motocicletta	motocyclette	motorsiklet	мотоциклов		मोटरसाइकल	มอเตอร์ไซค์
dull	鈍的		鈍い			aborrecido	tumpul	lụt	stumpf	noioso	terne	sönük			नीरस	
skirt	裙子	裙	スカート	치마	falda	saia	rok	váy	röcke	gonna	jupe	etek	юбка	التنورة	स्कर्ट	กระโปรง
frog	青蛙	蛙	カエル	개구리목	sapo	sapo	katak	nhái	frösche	rana	grenouille	kurbağa	лягушка	الضفدع	मेंढक	กบ
improve	改良	改進	向上	개선하기	mejore	melhorar	tingkatkan		verbessern	migliorare	améliorez	geliştirmek	улучшать	تحسين		ปรับปรุง
whale	鯨	鯨魚	クジラ	고래	ballenas	baleias	paus		wale	balena	baleines	balina	кит	الحوت	व्हेल	วาฬ
dial	刻度盤	撥號	ダイアル		marcar		dial		wählen		cadran	çevir	набрать		डायल	
coal	煤	煤礦	石炭	석탄	hulla	carvão	batubara	than	steinkohle	carboni	houille	kömür	уголь	الفحم	कोयला	ถ่าน
comic	連環漫畫	漫畫	コミック	만화	cómico	quadrinhos	komik	comic	comics	comico	comique	karikatür	комик	الهزلية		การ์ตูน
narrow	狹窄部分	狹義	狭い	좁은	angosto	estreito	sempit	hẹp	schmalen	stretta	étroite	dar	узких	ضيق	संकीर्ण	แคบ
cycle	周期	週期	サイクル	주기	ciclo	ciclo	daur		zyklus	ciclo	cycle	döngüsü	цикла	الدورة	चक्र	วัฏจักร
goose	鵝	雁	ガチョウ		oca	ganso	angsa	ngỗng	gans	oca	oie	kaz	гусь	غوس	हंस	ห่าน
importance	重要	重要		중요성	importancia	importancia	pentingnya		wichtigkeit	importanza	importance	önem	важность	الاهمية	अहमियत	
sweep	掃除	橫掃			barrido	varrer	menyapu	quét	fegen	spazzare	balayage				स्वीप	กวาด
blank	空格	空白	空欄	비어	blanco		kosong	trống	leere	vuoto	vide	boş	пусто	فارغ	खाली	ว่าง
addition	加法		加算	덧셈	adición	adição	tambahan		zugabe	aggiunta	ajout	ilave			अलावा	
fry	油炸食物	油炸	フライ	프라이	fry	fritar	gorengan	rán	fry	friggere	frire	kızartma	фрай	فراي	फ्राई	ทอด
ceiling	天花板	天花板	天井	천장		tecto	ceil		decke	soffitto	plafond	tavan	потолок	السقف	छत	เพดาน
somewhat	某物			다소		razoavelmente	agak		einigermaßen			kısmen	несколько			
electrical	電的	電氣		전기	electricidad	elétricos	kelistrikan	điện	elektrotechnik	elettrico	électrique	elektrikli	электрический	كهربائي	इलेक्ट्रिकल	ไฟฟ้า
depend	靠				depender	depender	bergantung		abhängen		dépend				निर्भर	
principle	原則	原則	原理	원칙	principio	princípio	prinsip		grundsatz	principio	principe	ilke	принцип	المبدا		
appetite	食欲	胃口	食欲	식욕	apetito	apetite	nafsu		appetit	appetito	appétit	iştahı	аппетита	شهية	भूख	
formal	正式的	正規	フォーマル		formales	formais	formal		formell	formale	formels	resmi	формальный	رسمي	औपचारिक	ทางการ
deer	鹿	鹿	シカ	사슴	ciervos	veados	kijang	hươu	wild	cervi	cerf	geyik	олень	غزال	हिरन	กวาง
sailor	水手	水兵	船員	세일러	marinero	marujo	pelaut		seefahrer	marinaio	marin	denizci	моряк	بحار	नाविक	
picnic	野餐	野餐	ピクニック	피크닉	picnic	piquenique	piknik	picnic	picknick	picnic	nique	piknik	пикник	نزهة	पिकनिक	ปิกนิก
strict	嚴厲的	嚴格	厳重	엄격한	estrictas	rigoroso	ketat	chuỗi	streng	rigoroso	rigoureuse	katı	строгого	صارم	स्क्रिप्ट्स	
clerk	辦事員	辦事員	事務員	사무원	escribano	escrivão			angestellter	impiegato	clerc	katip	клерк		क्लर्क	เสมียน
cafe	咖啡館	咖啡廳	カフェ	카페	cafetería	café	minang	café	kaffee	caffetteria	café	kafeterya	кафе	المقهى	कैफ़े	คาเฟ่
arrangement	排列	安排	配置	편곡	acuerdo	arranjos	pengaturan		vereinbarung		arrangement	ayarlama	договоренность	ترتيب	व्यवस्था	
sweater	毛衣	毛衣	セーター	스웨터	suéter	suéter	sweater		pullover	maglione	pull	kazak	свитер	سترة	स्वेटर	
examine	檢查				examinar	examinar		khám	untersuchen	esaminare	examiner				जांच	
candle	蠟燭	燭	ろうそく	양초	vela	vela	lilin	nến	kerze	candele	bougie	mum	свечу	شمعة	कैंडल	เทียน
stream	水流	流	ストリーム	스트리밍	arroyo	fluxo	aliran	luồng	stream	flusso	flux	akış	ручей	تيار	स्ट्रीम	ลำธาร
organ	風琴	器官	臓器	장기	órganos	órgão	organ	organ	orgel	organo	orgue	org	орган	العضو	अंग	อวัยวะ
balloon	氣球	氣球	風船	풍선	globo	balão	balon		ballons	palloncino	ballons	balonu	шар	بالون	गुब्बारा	บอลลูน
subway	捷運	地鐵	地下鉄	지하철	metro	metrô	subway		subway	metropolitana	métro	metroya	метро		सबवे	
absence	缺席	缺席	欠席	부재	ausencia	ausência	ketidakhadiran		abwesenheit	assenza	absence	yokluğu	отсутствие	الغياب	अभाव	
airplane	飛機	飛機	飛行機	비행기	avión	avião	pesawat		flugzeug	aeroplano	avion	uçak	самолет	الطائرة	वायुयान	เครื่องบิน
puzzle	難題	拼圖	パズル	퍼즐	rompecabezas	enigma	puzzle	đố	rätsel	rompicapo	énigme	bilmece	головоломки	اللغز	पहेली	ปริศนา
disagree	不一致				discrepar	discordar			ablehnen	disaccordo	désaccord	katılmıyorum	несогласие	نختلف	असहमत	
convenient	方便的	方便	便利	편리하다	convenientes	convenientes	nyaman		bequeme	conveniente	commodes	elverişli	удобный		सुविधाजनक	สะดวก
income	收入	收入	収入	소득	ingresos	renda	pendapatan		erträge	redditi	revenu	gelir	доход	ايرادات	आमदनी	
curtain	帳	窗簾	カーテン	커튼	telón	cortina	tirai	màn	gardinen	tenda	rideau	perde	занавес	الستارة	पर्दा	ม่าน
author	作家	作者	作家	작가	autor	autor	pengarang		autor	autrice	auteure	yazar	автор	مؤلف	रचयिता	
rainbow	彩虹	彩虹	レインボー	레인보우	arcoiris	rainbow	pelangi	rainbow	regenbogen	arcobaleno	arc	gökkuşağı	радуга		इंद्रधनुष	สายรุ้ง
seed	種子	種子	見る	보다	semilla	semente	biji	xem	nachkommen	seme	graine	tohum	семя	البذور	बीज	เมล็ด
mature	成熟的	成熟		성숙	maduras	maduros	dewasa	mature	reif	matura	maturité	olgun	зрелый	ناضجة	परिपक्व	ผู้ใหญ่
platform	站台	站台	プラットフォーム	플랫폼	andén	plataforma	platform		bahnsteig	piattaforme	plate	platformu	платформу	المنصة	मंच	แพลตฟอร์ม
length	長度	長度		길이	eslora	comprimento	panjang		längen	lunghezza	longueur	uzunluğu	длину	طول	लम्बाई	ยาว
dentist	牙科醫生	牙醫	歯科医	치과	dentistas	dentistas		nha	zahnarzt	dentisti	dentiste	dişçi	дантист		डेंटिस्ट	ทันตแพทย์
password	密碼	密碼	パスワード	비밀번호	contraseñas	senha	sandi		kennwort	password		şifre	пароль		कूटशब्द	
sleepy	困乏的	困	眠い	졸려	dormilón	dorminhoco	ngantuk		verschlafen	sonno	sommeil	uykusu	сонной	نعسان		ง่วง
phrase	慣用語	片語	フレーズ	어구	frase	frase	frase		satz	frase	phrase	deyim	фраза	جملة		วลี
snack	小喫	點心	スナック	과자	refrigerio	lanche	camilan		imbiss	spuntino	goûter	çerez			स्नैक	ขนม
domestic	家庭的	家用	国内	국내	doméstica	doméstica	prt		inland	domestico	domestiques	yerli	внутренние		घरेलू	
waitress	女侍者		ウェイトレス	웨이트리스	mesera	empregada	waitress		bedienung	cameriera	serveuses	garsonluk	официантка	نادلة	वेट्रेस	
reply	答複	回覆	返信	답장	contestar	responde	balas		erwiderung	rispondi	réponse	cevap	ответ	الرد	जवाब	
toe	足趾	腳趾	爪先	발가락		dedão	toe	tâ	zeh	alluce	tep		палец	اصبع	टो	
growth	生長	成長	成長	성장	crecimiento	crescimento	pertumbuhan	gai	wachstumsrate	crescita	croissance	büyüme	роста	النمو	वृद्धि	
theirs	他們的			그들의	sus	suas		nhị	deren	loro	leur	onların	их			
greet	問候		挨拶		saludar	cumprimentar	greet		begrüßen		saluer				अभिवादन	
email	電子信函	電子郵件	メール	이메일로	correo	email	surel	email	emailadresse	email	courriel		email	الايميل	ईमेल	อีเมล
worm	蟲	蠕蟲		벌레	gusanos	verme	cacing	giun	würmer	verme	ver	solucan	червь	دودة	इल्ली	หนอน
butterfly	蝴蝶	蝴蝶	チョウ	나비	mariposa	borboleta	sampek	bướm	schmetterling	farfalle	papillons	kelebek	бабочка	الفراشة	तितली	ผีเสื้อ
dialogue	對話	對話	台詞		diálogo	diálogo	dialog	thoại	dialoge	dialogo	dialogues	diyalog	диалог	حوار	संवाद	
journal	日記	日誌	ジャーナル	학술	diario	jornal	jurnal		fachzeitschrift	journal	revue	günlük	дневник	يوميات	दैनिकी	วารสาร
climate	氣候	氣候	気候	기후학	clima	clima	iklim		klima	clima	climat	iklim	климат	المناخ	जलवायु	
ink	墨水	墨	インク	잉크	tinta	tinta	tinta	mực	tinte	inchiostro	encres	mürekkep	чернил	الحبر	स्याही	หมึก
jeans	工裝褲	牛仔褲	ジーンズ	청바지	pantalones	jeans	jins	jeans	jeans	jeans	jeans	kot	джинсы	جينز	जींस	
fries	炸薯條	薯條	フライ	프라이	papas	fritar	gorengan	rán	pommes	patatine	frites	kızartma	картошку	فراي	फ्राइज़	
instrument	工具	儀器	計器	악기	instrumento	instrumento	instrumen		urkunde	strumento	instrument	enstrüman	инструмент	الة	यंत्र	
bicycle	自行車	單車	自転車	자전거	bicicleta	bicicleta	sepeda		fahrräder	bicicletta	bicyclettes	bisiklet	велосипед	الدراجة	साइकिल	จักรยาน
wooden	木製的	木質	木造		madera				hölzernen	legno		ahşap	деревянные	خشبية	लकड़ी	ไม้
cloth	布料	布	ぬの		tela	tecido	kain	vải	tuch	panno	tissu	bez	ткань	قماش		ผ้า
pond	池塘	池	いけ	연못	estanque		kolam	ao	teich	laghetto	étang	pond	пруд	بركة	तालाब	บ่อ
glove	手套	手套	手袋	글러브	guante	luva	sarung		handschuh	guanto	gants	eldiven	перчатку	قفاز	दस्ताने	ถุงมือ
fog	霧	大霧		안개	niebla	névoa	kabut		nebel	nebbia	brume	sis	туман	الضباب	धुंध	หมอก
flu	流感	感冒	インフルエンザ	감기	gripe	gripe	flu	cúm	erkältung	influenza	grippe	grip	грипп	الانفلونزا	फ्लू	
contain	包含				contener	contenha	mengandung	chứa	enthalten	contengono	contiennent	içeriyor	сдержать	احتواء		
leaf	葉	葉	葉っぱ	나뭇잎	hoja	folhas	daun	lá	blatt	foglia	feuille	yaprak	лист	ورقة	पत्ता	ใบไม้
businessman	商人	商人	ビジネスマン	사업가	empresario	empresário	pebisnis		geschäftsmann	imprenditore		işadamı	бизнесмен		व्यापारी	
leadership	領導能力	領導	リーダーシップ	지도력	liderazgo	liderança	kepemimpinan		führungskraft	leadership	leadership	liderlik	руководство	القيادات	नेतृत्व	ผู้นำ
bean	豆子	豆	ビーン		frijol	feijão	kacang	đậu	bohnen	fagiolo	haricot	fasulye	фасоль	الفول	सेम	ถั่ว
ankle	踝	腳踝	足首	발목	tobillo	tornozelo			knöchel	caviglia	cheville	bilek	лодыжку	الكاحل	टखने	
factor	因素	因子	ファクター	팩터	factor	fator	faktor		faktor	fattore	facteur	etken	коэффициент	العامل	कारक	ตัวประกอบ
pencil	鉛筆	鉛筆	鉛筆	연필	lápiz	lápis	pensil	chì	bleistift	matita	stylo	kalem	карандаш		पेन्सिल	ดินสอ
umbrella	傘	傘	かさ	우산	paraguas	umbrella	payung	umbrella	schirm	ombrellone	parapluie	şemsiye	зонтик	المظلة	छाता	ร่ม
independence	獨立	獨立	独立	독립	autonomía	independência	merdeka		selbstständigkeit	indipendenza	indépendance	bağımsızlığı	независимости	استقلال	स्वतन्त्रता	อิสรภาพ
medium	媒體	介質	ミディアム	미디엄	medianas	mídia	sedang	vừa	mittlere	media	moyen	medyum	средняя	متوسط	मध्यम	กลาง
spoon	匙	匙	スプーン	숟가락	cuchara	colher	sendok	muỗng	löffel	cucchiaio	cuillère	kaşık	ложки	ملعقة	चम्मच	ช้อน
earthquake	地震	地震	地震	지진	terremoto	terremoto	gempa		erdbeben	terremoto	tremblement	depremi	землетрясение	زلزال	भूकम्प	
indicate	顯示			나타냅니다	indique	indique	mengindikasikan		angeben	indicare	indiquez					
depth	深度	深	深度	깊이	profundidad	profundidade	kedalaman		tiefe	profondità	profondeur	derinliği	глубины	عمق	गहराई	
occur	發生					ocorrer			auftreten		survenir					
stamp	印	蓋章	切手	우표	sellos	selo	stempel	tem	stempel	timbro	cachet	pul	марка	الطابع	स्टैम्प	
teenager	十三歲到十九歲		ティーンエイジャー	십대	adolescente	adolescente	remaja		jugend	adolescente	ado	genç	подросток	المراهق	किशोरावस्था	
settlement	安頓	定居	決済		asentamiento	liquidação	penyelesaian		abwicklung			yerleşim	урегулирование	مستوطنة	अधिवास	
dot	點	點	ドット	dot	punto	ponto	dot	chấm	punkt	puntini	dot	nokta	точка	نقطة	बिन्दु	ดอท
hobby	嗜好	嗜好	趣味	취미	pasatiempos	passatempo	hobi		hobbys	hobby	loisir	hobi	хобби	هواية	शौक	
pose	姿勢	姿勢	ポーズ	포즈	poses	posar	berpose		stellen	posare	poser	pozu	создают	وضعية	मुद्रा	โพส
musician	音樂家		音楽家	음악가	músico	músico	pemusik		musikerin	musicista	musicienne	müzisyen	музыкант	موسيقي	संगीतकार	
cent	分		セント	센트	céntimos	cêntimo	cent	cent	cent	cent	cent	sent	цент			
calendar	日歷	日曆	カレンダー	달력	calendario	calendário	kalender	lịch	kalenders	calendario	calendriers	takvimi	календарь	تقويم	कैलेंडर	ปฏิทิน
balcony	陽台	露台	バルコニー	발코니	balcón	sacada	balkon		balkon	balcone	balcon	balkon	балкон	الشرفة	छज्जे	ระเบียง
regard	關心														संबंध	
suitable	適當的	適合		어울리는	adecuados	adequado			geeignete	adatta	approprié	uygundur	подходящих	مناسبة	उपयुक्त	
melody	曲子	旋律	メロディ	멜로디	melodía	melodia	melodi	giai	melodien	melodia	mélodie	melodi	мелоди	ميلودي	राग	
barbecue	烤肉	燒烤	バーベキュー	바비큐	parrillada	churrasqueira	barbekyu	bbq	grillen	grigliate	grillades	mangal	барбекю	شواء	बारबेक्यू	บาร์บีคิว
cultural	文化的				culturales	culturais	kebudayaan		kultureller	culturale	culturels	kültürel	культурный	الثقافي	सांस्कृतिक	วัฒนธรรม
shorts	短褲	短褲	みじかい	반바지	short	short	celana	bài	unterhose	corti	short	şort	шорты	شورت		
pudding	布丁	布丁	プディング	푸딩	budín	pudim	puding	pudding	nachtisch	budino	boudin	muhallebi	пудинг	بودنغ	खीर	พุดดิ้ง
haircut	理發	理髮	散髪	헤어스타일					haarschnitt	taglio	coupe		стрижка			ตัดผม
sofa	沙發	沙發	ソファ	소파	sofá	sofá	sofa	sofa	couch	sofà	canapé	koltuk	диван			โซฟา
glue	膠	膠		접착제	pegamento	cola	lem	keo	klebstoff	colla	colles	tutkal	клей	الصمغ	गोंद	
salesman	售貨員	推銷員	セールスマン		vendedor	vendedor	penjual	salesman	handelsvertreter	venditore	vendeur	satıcı	продавец	بائع	विक्रेता	
weigh	稱...重量			무게	pesa	pesar	timbang		wägen	pesare	pèse	ağır	взвесить	يزن	तौल	ชั่ง
topic	主題	題目	話題	주제	tópico	tópicos	topik	topic	themenbereich	argomento	thème	konu	тема	الموضوع	विषय	หัวข้อ
slim	瘦的	苗條	スリム	슬림	delgado	slim	langsing	gầy	schmalen	magra	mince	sıska	слим	سليم	पतला	
altogether	完全地															
encourage	鼓勵	鼓勵	すすめる		animar	incentivar	anjurkan		ermutigen	incoraggiare	encourager	teşvik	поощрять	نشجع	प्रोत्साहित	
expense	費用		費用	비용	gasto	gastos	pengeluaran		kosten	spesa	dépense	harcamalar			व्यय	
classical	古典的	古典	クラシカル	클래식	clásicos	clássica	klasik		klassisch	classica	classique	klasik	классические	الكلاسيكي	शास्त्रीय	คลาสสิค
mug	有柄大杯		マグカップ		taza	caneca	mug	mug	becher	tazza	chope	kupa	кружка	قدح	मग	เหยือก
crow	啼叫	烏鴉	カラス	까마귀	cuervos	corvo	gagak	quạ	krähen	corvo	corneille	karga	ворон	غراب	कौआ	อีกา
railroad	鐵路	鐵路	鉄道	철도	ferrocarril	ferrovia	rel		eisenbahn	ferrovia	ferroviaire	demiryolu	railroad		रेलमार्ग	
fork	叉子	叉	フォーク	포크	bifurcación	forquilha	garpu	nĩa	gabelstapler	forca	fourchette	çatal	вилку	شوكة	काँटा	ส้อม
difficulty	困難	困難	困難	난이도	dificultad	dificuldade	kesukaran		schwierigkeit	difficoltà	difficulté	güçlük	трудности	الصعوبات	कठिनाई	
railway	鐵路	鐵路	鉄道	철도	ferrocarril	ferrovia	railway		eisenbahnen	ferrovia	ferroviaire	demiryolu	железнодорожных		रेलवे	
custom	習慣	定制	風習	커스텀	personalizado	personalizadas	suai		gewohnheit	personalizzata	personnalisé	özel	индивидуально	العرف	अनुकूलित	
feature	面孔的一部分	功能	機能	기능	característica	característica	fitur		funktion	caratteristica	fonctionnalité	özelliği	особенность	الميزة	सुविधा	คุณสมบัติ
divide	分開	分裂	分ける	나누기	divida	dividir	membagi	chia	kluft	dividere	fossé	böl	разделить	انقسام		แบ่ง
whisper	耳語	耳語	囁き	속삭임	susurros	sussurro	berbisik	whisper	flüstern	sussurra	murmure	fısıltı		همس	कानाफूसी	กระซิบ
grain	谷粒	糧食	穀物	곡식	cereales	grão	gandum	lúa	korn	grani	grains	tahıl	зерна	الحبوب	अनाज	ธัญพืช
origin	起源	出處	原点	출처	procedencia	origem	asal	vạn	herkunftsort	origine	origine	köken	происхождение	الاصل	उद्गम	ที่มา
chart	圖表	圖表	チャート	차트	gráfico	tabela	grafik	chart	diagramm	grafico	graphique	grafik	диаграмма	المخطط	चार्ट	แผนภูมิ
shelf	架子	架子		선반	repisa	prateleira	rak	kệ	regal	mensola	étagère	raf	полка	رف	शेल्फ	
historical	歷史的			역사	históricas	históricas	historis		historisches	storici	historique	tarihi	исторических	تاريخي	ऐतिहासिक	
sour	酸的	酸味	酸っぱい	사워	amargo	azedo	sour	chua	sauer	aspro	aigre	ekşi	кислый	حامض	खट्टा	เปรี้ยว
peak	山峯	峰	山頂	피크	pico	pico	puncak	peak	höhepunkt	apice	apogée	doruk	пик	قمة	पीक	พีค
protective	給予保護的			보호	protecciones	protector	protektif		schützende	protettivo	protecteur	koruyucu	защитное	واقي	सुरक्षात्मक	
pumpkin	南瓜	南瓜	カボチャ	호박	calabaza	abóbora	labu	pumpkin	kürbis	zucca	potiron	kabak		القرعة	कद्दू	ฟักทอง
tomato	番茄	番茄	とまと	토마토	tomate	tomate	tomat		tomate	pomodori	tomates	domates	томатный	الطماطم	टमाटर	
examination	考試	考試	審査	시험	examen	exame	pemeriksaan		untersuchung	esame	examen	inceleme	экзамен		परिक्षा	
participate	參加				participe	participe	berpartisipasi		mitmachen	partecipa	participez	katılmak	участвовать			
bark	樹皮	吠	バーク	나무껍질	corteza	casca	kulit	sủa	bellt	corteccia	écorce	bark	кора	bark	छाल	เห่า
violin	小提琴	小提琴	ヴァイオリン	바이올린	violín	violino	biola	violin	geige	violini	violon	keman	скрипка	الكمان	वायलिन	ไวโอลิน
popcorn	爆米花	爆米花	ポップコーン	팝콘	palomitas	pipocas	popcorn		popcorn	popcorn	popcorn					
relation	關係	關係	関係	관계	relación	relação	hubungan		relation		relation	ilişki			सम्बन्ध	
bake	烘焙	烘	焼く	구워	hornear	assar		nướng	backen		cuire	pişir	печь		बेक	อบต
countryside	鄉下地方	鄉村	田舎	시골	campiña		pedesaan	quê	umland	campagna	campagne	kırsal	деревне	الريف		ชนบท
notebook	筆記本	筆記本	ノート	공책	cuaderno	caderno	notebook	quyển	notizbuch	taccuino	carnet	defter	тетрадь		नोटबुक	สมุด
sock	短襪	襪子	靴下	양말	calcetín	meia	sock	sock	socke	calzino	chaussette	çorap	носок	جورب		ถุงเท้า
childish	天真的	幼稚			infantil	infantil	kekanakan		kindisch	infantili	puéril	çocuksu		طفولي		
meter	米	公尺	メーター	미터	medidor	medidor	meteran	mét	zähler	contatore	compteur	metre	счетчик	عداد	मीटर	มิเตอร์
satisfy	使滿意				satisfacer	satisfazer	memuaskan	satisfy	zufriedenstellen	soddisfare	satisfont		удовлетворять			
surf	海浪	衝浪	サーフィン	서프	olas	surfar	ombak	surf	surfen	surf	surf	sörf	surf		सर्फ	
noisy	嘈雜的				ruidosa	barulhentos	bawel	noisy	lautes	rumorosa	bruyantes	gürültülü	шумно			
waist	腰部	腰	ウエスト	허리	cintura	cintura	pinggang	eo	taille	vita	taille	beli	талия	الخصر	कमर	เอว
define	定義	界定	定義	정의하기	definir	definir	definisikan		bestimmen	definire	définit	tanımla	определить	عرف		นิยาม
reject	被拒之人		拒否	거부	rechazo	rejeitar	menolak	huỷ	abweisen	respingere	refuser	reddetmek	отклонить		अस्वीकृत	ปฏิเสธ
supermarket	超級市場		スーパー	슈퍼마켓	supermercado	supermercado	supermarket		supermarkt	supermercato	supermarché	süpermarket	супермаркет	ماركت	सुपरमार्केट	ซุปเปอร์มาร์เก็ต
keeper	監護人		キーパー		guardián	guardião	penjaga		hüter	custode	gardien	gardiyan	хранитель		कीपर	
lid	蓋子		ふた	뚜껑	tapa	tampa		lừa	deckel	coperchio	couvercle	kapağı	крышкой		ढक्कन	ฝา
boil	煮沸	煮沸	沸騰	종기	hierve	ferver	mendidih	sôi		bollire	bouillir				फोड़ा	ต้ม
rapid	迅速的		快速	급속	rapid	rapid	rapid	rapid	rasche	rapido	rapide		быстрое		द्रुत	รถไฟฟ้า
garlic	大蒜	大蒜	にんにく	마늘	ajos	alho	bawang	tỏi	knoblauch	aglio	ail	sarımsak	чеснок	الثوم	लहसुन	กระเทียม
hike	徒步旅行	遠足	ハイキング	하이킹	caminata		kenaikan		wanderung			yürüyüş	поход			
clap	拍手	拍手	拍手	박수	gonorrea	aplaude	tepuk	vỗ	klatschen		applaudis	alkış				แปะ
peach	桃子	桃	ピーチ	복숭아	durazno	pêssego	persik	đào	pfirsich	pesca	pêcher	şeftali	персик	خوخ	आड़ू	ท้อ
selection	選擇	挑選	選考	선택	selección	seleção	seleksi	chọn	selektion	selezione	choix	seçim	выбор	انتقاء	चयन	
tidy	椅子的背罩	整潔	tidy	정돈		arrumada	rapi		aufräumen	ordinata	tidy	düzenli				ระเบียบ
refrigerator	電冰箱	冰箱	冷蔵庫	냉장고	frigorífico	refrigerador	kulkas		kühlschrank	frigorifero	frigidaire	buzdolabı	холодильник	ثلاجة		
backpack	遠足用的背包	背包	リュックサック	배낭	mochila	mochila	ransel	balô	rucksack	zaino			рюкзак			เป้
edition	版本	版	エディション	에디션	edición	edição	edisi	edition	ausgabe	edizione	édition	baskı	издание	الطبعة	संस्करण	ฉบับ
ant	螞蟻	蟻	アリ	개미	hormiga	formiga	semut	kiến	ameisen	formiche	fourmi	karınca	муравей	نمل	चींटी	มด
employment	僱用	就業	雇用	고용	empleo	emprego	ketenagakerjaan		beschäftigung	occupazione	emploi	istihdam	трудоустройство	العمالة	रोज़गार	
vegetable	蔬菜	蔬菜	野菜	채소	verdura	vegetal	sayuran	rau	pflanzlichen	ortaggio	végétal	sebze	овощи	الخضار	सब्जी	ผัก
ape	無尾猿	猩猩		유인원	simio	macaco	kera	khỉ	affen	scimmia	singe	maymun	обезьяна		कपि	ลิง
camel	駱駝	駱駝	キャメル	낙타	camellos	camelos	unta	camel	kamele	cammelli	chameau	deve	верблюда	الجمل	ऊंट	อูฐ
runner	跑步者		ランナー	달리기	corredor	corredor	pelari	runner	läufer	corridore	coureur	kaçak	бегун	عداء	रनर	
lone	孤單的				lone	lone	ione	lone	alleinstehende	lone	lone				लोन	โลน
barber	理發師	理髮師	理容師	이발	peluquería	barbeiro	cukur	barber	friseur	barbiere	coiffeur	berber	парикмахер	باربر	नाई	
rooster	公雞	公雞	雄鶏	수탉	gallito	galo	rooster	rooster	hahn	gallo	coq	horoz	петух		मुर्गा	
dove	鴿子	鳩		비둘기	paloma	pomba	merpati	dove	taube	colomba	colombe	güvercin	голубь	دوف		พิราบ
comb	頭梳	梳			peinar	pente	sisir	lược	kamm	pettine	peigne	tarak	гребень	مشط	कंघी	หวี
select	挑選出來的	選取	選択	선택하기	seleccione	selecionar	pilih	chọn	selektieren	selezionare	choisissez	seç	выберите	حدد	चुनें	เลือก
lens	透鏡	鏡頭	レンズ	렌즈	cristalino	lente	lensa	lens	linse	lente	objectif	objektif	линзы	عدسة	लेंस	เลนส์
ruler	統治者	尺子	ルーラー	통치자	regla	governante	penguasa	thước	herrscher	righello	règle	hükümdar	правитель	حاكم	रूलर	ไม้บรรทัด
relate	講					relacionar									सुनाना	
triangle	三角形	三角形	トライアングル	삼각형	triángulo	triângulo	segitiga		dreiecks	triangolo	triangulaire	üçgen	треугольник	المثلث	त्रिकोण	สามเหลี่ยม
strawberry	草莓	草莓	いちご	딸기	fresa	morango	stroberi	dâu	erdbeeren	fragola	fraises	çilek		فراولة		
gardener	園丁	園丁	庭師	정원사	jardinero	jardineiro		gartner	gärtner	giardiniere	jardinier	bahçıvan	садовник	بستاني	माली	คนสวน
metro	捷運	捷運	地下鉄	메트로	metro	metropolitano	metro	metro	metrostation	metropolitana	métro	metro	метро	مترو	मेट्रो	เมโทร
hen	母雞	母雞		암탉	gallina	galinha	hen	gà	henne	gallina	poule				मुर्गी	
cereal	谷類食品	麥片	シリアル	곡물	cereales	cereais	sereal		getreidearten	cereale	céréale	gevrek	хлопья		खाद्यान्न	
playground	運動場	操場	遊び場	운동장		recreio	playground		spielfeld				площадка	ملعب		
cartoon	卡通畫	漫畫	カートゥーン	만화	caricatura	cartoon	kartun	cartoon	cartoons	vignetta	cartoon	karikatür	мультик	كرتون	कार्टून	การ์ตูน
scooter	小型摩托車	機車	スクーター	스쿠터	scooter	scooter	skuter	scooter	moped	scooter	scooters	scooter	скутер	سكوتر	स्कूटर	
foreigner	外國人	外國人		외국인	extranjeros	estrangeira			ausländer	straniera	étranger	yabancı	иностранцы	اجنبي		
employer	僱主	僱主	事業主	직장	empleadores	empregadores	perusahaan		arbeitgeber		employeur	işveren	заказчик		नियोक्ता	นายจ้าง
fisherman	漁夫	漁民	漁師	어부	pescadores	pescadores	nelayan		fischer	pescatore	pêcheur	balıkçı	рыбак		मछुआरे	
mat	墊	墊子	マット	매트	tapete	esteira	tikar	mat	matte	zerbino	paillasson	mat	коврик	حصيرة		พรม
introduction	介紹		紹介	소개	introducción	introdução	perkenalan		vorstellung	introduzione	introduction	giriş	введение	مقدمة	प्रस्तावना	บทนำ
panda	大熊貓	熊貓	パンダ	팬더	panda	panda	panda	trúc	panda	panda	pandas	panda	панда	باندا	पांडा	แพนด้า
insect	昆蟲	昆蟲	むし	곤충	insectos	insecto	serangga		insekt	insetto	insectes	böcek	насекомых	حشرة	कीट	
absent	缺席的	缺席	不在	결석	ausente	ausente	absen	vắng	abwesenheit	assenti	absents		отсутствует	غائبة	अनुपस्थित	
carrot	胡蘿卜	胡蘿蔔	ニンジン	당근	zanahoria	cenoura	wortel	carrot	karotte	carota	carotte	havuç	морковь	جزر	गाजर	แครอท
toothbrush	牙刷	牙刷	歯ブラシ	칫솔	cepillo	escova			zahnbürste	spazzolini					टूथब्रश	แปรงสีฟัน
improvement	進步	改進	改善	향상	mejoras	melhoramento	perbaikan		besserung	miglioramento	amélioration	geliştirme	совершенствование	التحسين	सुधार	ปรับปรุง
bakery	面包店	麵包店	ベーカリー	베이커리	panadería	confeitaria	bakery	bakery	konditorei	panificio	boulangeries	fırın		المخبز	बेकरी	
essay	隨筆	作文	随筆	세이	ensayo	redação	esai		abhandlung	saggio	essai	kompozisyon	эссе	مقال	निबंध	
wool	羊毛	羊毛	ウール	양모	lana	lã	wol	len	woll	lana	laine	yün	шерсть	الصوف	ऊन	ฝอย
cabbage	卷心菜	捲心菜	キャベツ	양배추	coles	repolho	kubis	bắp	kraut	cavoli	chou	lahana	капуста	ملفوف	गोभी	
quiz	考查	測驗	クイズ	퀴즈	cuestionario	questionário	kuis	quiz	quiz	quiz	questionnaire	sınav	тест	الاختبار	प्रश्नोत्तरी	สอบ
pajamas	睡衣	睡衣	パジャマ	파자마	pijamas	pijamas	piyama	pyjama	pyjama	pigiama	pyjamas	pijama			पजामा	
secondary	中級的			중등	secundaria	secundárias	sekunder		sekundär	secondaria	secondaires	ikincil	среднее	الثانوية	माध्यमिक	
bun	小面包	饅頭	バンズ		bollo		bun	bún	brötchen	bun	brioche	poğaça	бан		बन	ขนมปัง
liberal	自由主義者	自由主義	リベラル		liberales	liberais	liberal		liberale	liberali	libéral	liberal	либеральной	الليبرالية	लिबरल	เสรีนิยม
firewoman	女消隊防員															
workbook	輔助練習冊		ワークブック													
judgement	審判	判斷	判断	심판	sentencia	julgamento	penghakiman		urteilsvermögen	giudizio	jugement	hüküm	суждение		निर्णय	ตัดสิน
skilled	熟練的	熟練	スキル	숙련	cualificados	habilidoso	terampil		geübt	abili	qualifiés	yetenekli	квалифицированный	المهرة		
kite	風箏	風箏	カイト	연이	cometa	papagaio	layangan	diều	drachen	aquilone	kite	uçurtma	кайт	ورقية	पतंग	ว่าว
ketchup	蕃茄醬	番茄醬	ケチャップ	케첩	ketchup	ketchup	kecap		ketchup	ketchup	ketchup	ketçap			केचप	
biscuit	餅乾	餅乾	ビスケット	비스킷	bizcocho	bolacha	biskuit	quy	kekse	biscotto	biscuit	bisküvi			बिस्किट	
hamburger	漢堡		ハンバーガー	햄버거	hamburguesa	hambúrguer	hamburger	hamburger	hamburger	hamburger	hamburgers	hamburger	гамбургер		हैमबर्गर	แฮมเบอร์เกอร์
download	卸載	下載	ダウンロード	다운로드	descarga	baixar	unduhan	download	runterladen	scarica	télécharge	indirin	загрузка	حمل	डाउनलोड	ดาวน์โหลด
postcard	明信片	明信片	はがき	엽서	postal	postal		thiếp	postkarten	cartolina		kartpostal	открытка		पोस्टकार्ड	โปสการ์ด
mathematics	數學	數學	数学	수학	matemático	matemática	matematika	toán	mathematik	matematica	mathématique	matematik	математика	رياضيات	गणित	คณิตศาสตร์
mop	拖把	拖把	モップ		rp	esfregão	pel				serpillière					
employ	僱用		雇う	고용	emplear	empregar	mempekerjakan		beschäftigen		emploient					จ้าง
pupil	學生	瞳孔	生徒	눈동자	alumna	aluno	pupil		schüler	pupilla	élève		ученик	التلميذ		ศิษย์
hostess	女主人		ホステス	승무원	anfitriona	anfitriã			gastgeberin	hostess	hôtesses	hostes	хозяйка	مضيفة	होस्टेस	
mixture	混合	混合物	混合物	혼합물	mezcla	mistura	campuran		mischungen	mescolanza	mélange	karışım	смесь	الخليط	मिश्रण	
salty	有鹽分的	鹹	塩辛い		salado	salgadas	asin	mặn	salzig	salato	salé	tuzlu	соленое	مالح	नमकीन	เค็ม
bathe	沐浴	沐浴	入浴	목욕	bañarse	banhar					baigner		купаться			อาบ
sidewalk	人行道	人行道	歩道	보도	acera	calçada	trotoar		bürgersteig	marciapiedi	trottoir	kaldırım		رصيف	पैदल	ทางเท้า
rainy	下雨的				lluviosa	chuvosa			regnerischen		pluvieux	yağmurlu	дождей	الامطار	बरसात	
cocoa	可可粉	可可	ココア	코코아	cacao	cacau	kakao	cacao	kakao	cacao	cacao	kakao	какао	الكاكاو		โกโก้
nod	點頭	點頭			asiente	acenar	mengangguk	nod		cenno		nod			आज्ञा	
membership	會員的資格		会員	멤버십	membresía	filiação	keanggotaan		mitglieder		membres	üyelik	членство	العضوية	सदस्यता	สมาชิก
chalk	粉筆	粉筆	チョーク		tiza	giz	kapur	phấn	kreide	gesso	craie	tebeşir	мел	الطباشير	चाक	ชอล์ค
lantern	燈籠	燈籠	ランタン	랜턴	linterna	lanterna	lentera	toulouse	laterne	lanterna	lanterne	fener	фонарь	الفانوس	लालटेन	
combine	聯合	結合	組み合わせ	결합	combinan	combinar	gabungkan		kombiniert	combina	combiner	birleştir	объединять			
noodle	面條	麵條	麺類	국수	fideos		bakmi	mì	nudel	noodle	nouilles	erişte	лапша		नूडल	ก๋วยเตี๋ยว
restroom	洗手間		洗面所	화장실			toilet		toiletten			tuvalet				
dictionary	字典	詞典	辞書	사전	diccionario	dicionário	kamus	điển	wörterbuch	dizionario	dictionnaire	sözlük	словарь	قاموس	शब्दकोश	พจนานุกรม
spelling	拼	拼字	つづり	철자	ortografía	ortografia	mengeja	spell	rechtschreibung	ortografia	orthographe	heceleme	написание	التهجئة	स्पेलिंग	สะกด
riches	財富	財富	金持ち	재물	riquezas	riquezas	kekayaan	riches	reichtums	ricchezze	richesse	zenginlik	богатства	ثروات	अमीरी	
dryer	乾衣機		乾燥機	드라이어	secador	secador	pengering	sấy	föhn		séchoir	kurutma		مجفف	ड्रायर	
fireman	救火隊員	消防隊員		소방관	bombero	bombeiro		fireman	feuerwehrmann	pompiere	pompier	itfaiyeciler	пожарный		फायरमैन	
housewife	主婦	主婦	主婦	가정주부					hausfrau	casalinga	ménagère		домохозяйка		गृहिणी	
paste	面團			붙이기	pasta	pasta	tempelkan	dán	einfügen	pasta	coller	yapıştır	вставить	لصق		วาง
user	使用者	使用者	ユーザー	사용자	usuarios	usuários	pemakai	dùng	verwender	utenti	utilisateur	kullanıcı	пользователь	مستخدم	यूजर	
grape	葡萄	葡萄	ぶどう	포도	uva	uva	anggur	nho	rebsorte	uva	raisin	üzümlü	виноград	عنب	अंगूर	องุ่น
seldom	不常的			드뭅니다	raramente	raramente	jarang		selten	raramente	rarement	nadiren	редко			
printer	印刷工	印表機	プリンタ	프린터	impresora	impressoras	percetakan	viết	druckereien	stampanti	imprimante	yazıcı	принтер	الطابعة	प्रिंटर	เครื่องพิมพ์
instruction	指令	教學	指示	명령어	instrucción	instruções	instruksi		anleitung	istruzioni	instruction	talimat	инструкция	تعليمات	निर्देश	
teens	十三歲到十九歲	青少年	青少年	십대	adolescentes	adolescentes	remaja	teens	jugendlichen	adolescenti	adolescents	gençler	подросткам	المراهقين	किशोरों	
conclude	結束			결론	concluir	concluir	menyimpulkan			concludere	conclure		заключить			
windy	多風的			바람	viento		berangin	gió	windig	brezza		rüzgarlı		عاصف		
classmate	同班同學	同學	クラスメイト	동창					klassenkameraden				одноклассник	زميل	सहपाठी	
basics	最簡單但最重要	基本	基本	기본	básicos	básicas	dasar		grundlagen	basic	fondamentaux	temel	основы	اساسيات	आधारभूत	
minority	少數	少數人	少数	소수	minoritarios	minorias	minoritas		minderheiten	minoranza	minoritaires	azınlık	меньшинства	الاقليات	अल्पसंख्यक	
jog	輕推	跑步	ジョギング				jogging		joggen		jogging	koşu			जोग	
earring	耳環	耳環	イヤリング	귀걸이	pendiente	brinco	anting	earring	ohrring	orecchino		küpe	серьги	القرط		
cockroach	蟑螂	蟑螂	ゴキブリ	바퀴벌레	cucarachas	barata	kecoa	gián	kakerlaken	scarafaggi	cafards	hamamböceği	таракан	الصرصور		แมลงสาบ
backward	向後地	落後	後方	뒤로	atrasada	recuar	kebelakang	ngược	rückwärts	indietro	arriéré	geri	назад	متخلفة	पिछड़ा	
bookstore	書店	書店	本屋	서점	librería	livraria			buchladen	libreria	librairie	kitapçı	книжном			
mango	芒果	芒果	マンゴ	망고	mangos	manga	mangga	xoài	mango	mango	mangues	mango	манго	المانجو	आम	มะม่วง
seafood	海味	海鮮	魚介類	해산물	mariscos	marisco	seafood		meeresfrüchte	pesce			морепродукты			
quantity	量	數量	数量	수량	cantidad	quantidades	kuantitas		mengen	quantitativo	quantités	miktar	количество	الكمية	मात्रा	ปริมาณ
watermelon	西瓜	西瓜	すいか	수박	sandías	melancia	semangka		melone	anguria	pastèque	karpuz	арбуз	البطيخ	तरबूज़	แตงโม
tofu	豆腐	豆腐	豆腐	두부	tofu	tofu	tahu		tofu	tofu	tofu	tofu	тофу	التوفو	टोफू	เต้าหู้
zebra	斑馬	斑馬	シマウマ	얼룩말	cebra	zebras	zebra		zebra	zebra	zèbres	zebra	зебра		जेब्रा	ม้าลาย
gram	克		グラム	그램	gramo	grama	gram	gam	gramm	grammo	mamy	gram	грамм	جرام	ग्राम	กรัม
textbook	教科書	課本	教科書	교과서					lehrbücher				учебник			ตำรา
cola	結腸		コーラ	콜라	cola	cola	kola	cola	cola	cola	cola	kola	кола	الكولا	कोला	
anyplace	在任何地方															
aloud	出聲地				aloud			aloud					вслух			
cloudy	多雲的	陰天		구름	nublado	nublado	berawan	mây	trübe	nuvoloso	nuageux	bulutlu	облачно	غائم		เมฆ
pear	梨子	梨	ナシ	pear	pera	pêra	pir	lê	birne	pera	poires	armut	груша	كمثرى	पेर	
giraffe	長頸鹿	長頸鹿	キリン	기린	jirafa	girafa	jerapah	giraffe	giraffe	giraffa	girafe	zürafa	жираф	الزرافة	जिराफ़	
snail	蝸牛	蝸牛	カタツムリ	달팽이	caracol	caracol	bekicot	ốc	schnecken	lumache	escargot	salyangoz	улитка	الحلزون	घोंघा	
upload	上裝			업로드	subida	carregar	unggah		hochladen	caricare		yükleyin	загрузите	تحميل	अपलोड	อัพโหลด
govern	統治				gobernar	governar			regiert	governare	régissent					
brow	眉毛			이마	ceja	sobrancelha	brow	trán	stirn	sopracciglio	front		лоб		माथे	คิ้ว
forwards	向前	向前	進む	전진	delanteras	avante	forward		forward	inoltra	transmet	ileri	вперед	للامام	आगे	
latter	後者的		後者						letzteren							
listener	收聽者	聽眾	聞き手		oyente	ouvinte	pendengar		hörer	ascoltatore	auditeur	dinleyen	слушатель	مستمع	श्रोता	
disagreement	不合	分歧	不一致		desacuerdo	desentendimento	ketidaksetujuan		meinungsverschiedenheiten	disaccordi	désaccord	anlaşmazlık	несогласие	خلاف	असहमति	
roach	斜齒鯿		ローチ		cucaracha	roach	kecoa	roach	roach	scarafaggio	cafard	hamamböceği	роуч	روش	रोच	
snowy	多雪的	白雪			nevado		snowy	snowy	snowy	snowy		karlı	снежок	سنوي		
beginner	初學者	新手	初心者	초보	principiante	principiante	pemula	beginner	einsteiger	principiante	débutante	acemi	начинающий	مبتدئ	शुरुआती	
typhoon	台風	颱風	台風	태풍	tifón	tufão	taufan	bão	taifun	tifone	typhon	tayfun	тайфун	اعصار	तूफ़ान	ไต้ฝุ่น
swimsuit	遊泳衣	泳衣	水着	수영복	bañador		swimsuit					mayo			स्विमसूट	
requirement	需求	要求	要件	요구사항	requisito	exigência	persyaratan		anforderung	requisito	exigence	gereksinim	требование	مطلب	जरुरत	
enjoyment	享樂	享受	楽しみ	즐거움	disfrute	curtição	kenikmatan		geniessen	godimento	jouissance	zevk	наслаждение	الاستمتاع		เพลิดเพลิน
raincoat	雨衣	雨衣	レインコート		gabardina		rajang			impermeabile	imperméable	yağmurluk				
excite	刺激		エキサイト	흥분	excitar	excitar	menggairahkan	excite	erregt	eccitare	exciter		возбуждают	تثير	हैरत	
slipper	拖鞋	拖鞋	スリッパ	슬리퍼	zapatilla	chinelo	sandal	dép	schuh	scarpetta	chaussons	terlik	тапочки			รองเท้า
hippo	河馬	河馬	カバ	하마	hipopótamo	hipopótamo	hippo	hippo	nilpferd	ippopotamo	hippopotame	hippo	бегемот		हिप्पो	
eyebrow	眉毛	眉	眉毛	눈썹	ceja	sobrancelha	alis		brauen	sopracciglio	sourcil	kaş	брови	الحاجب		คิ้ว
width	寬度	寬度		너비	anchura	largura	lebar	rộng	breiten	ampiezza	largeur	genişlik	ширина	العرض	चौड़ाई	
yam	山藥		ヤム		yam		ubi	yam	garn			yam	ям	يام	यम	เทศน์
measurement	尺寸	測量	測定	측정	medición	medições	pengukuran		vermessung	misurazione	mesures	ölçüm	измерение	القياس	मूल्यांकन	
toothache	牙痛		歯痛						zahnschmerzen							
emphasize	強調	強調			enfatizar	enfatizar	tekankan		hervorheben	enfatizzare	souligner		подчеркнуть			
teapot	茶壺	茶壺	急須		tetera	bule	teko		kanne	teiera	théière	çaydanlık	чайник		चायदानी	
blackboard	黑板	黑板	黒板	칠판	pizarra				tafel	lavagna		karatahta	доска	السبورة	श्यामपट	
shopkeeper	零售商	店主			tendero	lojista			ladenbesitzer	negoziante					दुकानदार	
gymnasium	健身房	體育館	体育館	김나지움	gimnasio	ginásio	gimnasium		turnhalle	palestra	gymnase		гимназии			
papaya	番木瓜樹	木瓜	パパイヤ		papaya	papaia	pepaya		papaya	papaya	papaye	papaya		البابايا	पपीता	
eraser	擦子	橡皮擦	イレイザー	지우개	borrador	borracha	penghapus	tẩy		gomma	gomme	silgi			रबर	ยางลบ
stomachache	胃痛															
gradual	逐漸的	漸進			graduales	gradual	berangsur		allmähliche	progressiva	progressif	kademeli	постепенного	تدريجية	क्रमिक	
badminton	羽毛球運動	羽毛球	バドミントン	배드민턴	bádminton	badminton	tangkis		badminton	badminton	badminton	badminton	бадминтон		बैडमिंटन	
stair	梯級		階段	계단	escalera				treppen		escalier	merdiven			चढ़ते	
ladybug	瓢蟲	瓢蟲			mariquita	joaninha	kumbang	ladybug	marienkäfer	coccinella	coccinelle					
crayon	蠟筆	蠟筆	クレヨン	크레용	crayón		krayon			pastelli						
centimeter	釐米	公分	センチメートル	센티미터	centímetro	centímetro	sentimeter		zentimeter	centimetro	centimètre	santimetre	сантиметр	سنتيمتر		เซนติเมตร
hippopotamus	河馬	河馬	カバ	하마	hipopótamo	hipopótamo		hippo		ippopotamo						
guava	番石榴	番石榴			guayaba	goiaba	jambu	ổi		guava		guava		الجوافة	अमरूद	ฝรั่ง
taxicab	計程車		タクシー	택시			taksi			taxi		taksi				
weekday	周日	平日	平日	평일			weekday		werktag							
kilogram	千克	千克	キログラム	킬로미터	kilogramo	quilograma	kilogram	kilogram	kilogramm	chilogrammi	kilogramme	kilogram	килограмм	كيلوغرام	किलोग्राम	กิโลกรัม
seesaw	蹺蹺板		シーソー	시소	balancín	gangorra		seesaw	wippe			tahterevalli				
soybean	大豆	大豆	大豆	대두	soya	soja	kedelai		sojabohnen	soia	soya	soya	сои		सोयाबीन	
salesperson	售貨員	售貨員				vendedor	penjual								पत्रिका	
saleswoman	女售貨員					vendedora										
chopstick	筷子	筷子		젓가락			sumpit									ตะเกียบ
stuff	原料			물건	cosas		hal	đồ	sachen		trucs	şeyler	вещи	اشياء	सामान	สิ่งของ
lord	統治者	主		주님	señor	senhor	tuhan	huân	fürst	signore	seigneur	rab	господь	ربي	भगवान	
captain	船長	機長	隊長	캡틴	capitana	capitã	kapten	trưởng	kapitän	capitano	capitaine	yüzbaşı	капитан	نقيب	कैप्टन	กัปตัน
darling	親愛的		ダーリン		cariño	querido	sayang		liebling	tesoro	chéri	sevgilim	дорогой			
missing	不見的	缺少	ミス	실종	desaparecido	ausente	hilang	thiếu	fehlt	manca	manquants	eksik	отсутствует	مفقودين	अनुपलब्ध	หาย
evidence	根據	證據	証拠	증거	evidencia	evidências	bukti		beweismittel	prove	preuve	kanıt	доказательств	الادلة	साक्ष्य	
information	消息	資訊	情報	정보	información	informações	informasi		informationen	informazioni	informations	bilgi	информация	الاعلام	सुचना	ข้อมูล
security	安全		セキュリティ	안보	seguridad	seguranças	satpam	ninh	sicherheits	sicurezza	securité	güvenlik	безопасность	الامن	मिलावट	รปภ
broke	一文不名的		壊れた	생김	rompió	quebrou	pecah		brach	rotto	brisé	meteliksiz	сломалась	كسرت		แตก
forever	永遠	永遠	フォーエバー	영원	forever	eternamente	selamanya	mải	ewig	forever	forever	sonsuza	навеки	للابد		
frank	坦白的		フランク	프랑크	franco	frank	frank	frank	franck	franca	franck	frank	франк	فرانك	फ्रैंक	
swear	發誓				jure	jure	bersumpahlah	thề	schwört	giuri	jure	yemin		اقسم	कसम	สาบาน
situation	情形	情況	状況	상황	situacion	situação	pgn		lage	situazione	situation	durum	ситуация	الوضع	परिस्थिति	สถานการณ์
normal	常態	常態	普通	정규	normales	normais	biasa	chuẩn	normaler	normale	normale	normal	нормальный	طبيعي	सामान्य	ปรกติ
mike	偷懶	mike	マイク	마이크	miguel	mike	mike	mike	mike	mike	mike	mike	майк	مايك	माइक	ไมค์
honor	榮譽	名譽	名誉	영광	honra	honra	kehormatan	vinh	ehren	onore	honneur	onur	честь	الشرف	सम्मान	เกียรติ
detective	偵探	警探	刑事	형사	detective	detetive	detektif		detektive	investigatore	inspectrice	detektif	детектив	المحقق	जासूस	
relax	放鬆		リラックス		relajarse	relaxar	rileks		entspannen	rilassati	relaxer		расслабиться	ارتاح	रिलैक्स	
agent	代理商	代理商	エージェント	에이전트	agente	agente	agen		agenten	agente	mandataire	ajan	агент	عميل	एजेंट	ตัวแทน
mess	食堂	亂	混乱	엉망	lío	bagunça	mess	nhác	unordnung		désordre	karışıklık	беспорядок		पंगा	เลอะเทอะ
tough	惡棍	艱難	タフ	힘든	duro	duro		mẫn	schwer	duro	dur	sert	крутой	صعب	मुश्किल	โหด
dare	挑戰	敢	あえて		atreves	ousar	berani	dám	wage	osare	oser	cesaret		تجرؤ	हिम्मत	ท้า
besides	除...之外	況且					selain	vả	außerdem			ayrıca		بجانب		
sake	目的		日本酒		sake	sake	sake	ngừa	sake	sakè	saké	sake			खातिर	
professor	教授	教授	教授	교수	profesor	professora	profesor		professorin	professoressa	professeur	profesör	профессор	استاذ	प्रोफ़ेसर	ศาสตราจารย์
quit	離開	退出	辞める	종료	renunciar	desistir	keluar	thoát	beenden		quitter	istifa	бросить	استقال	छोड़ो	เลิก
laughter	笑	笑聲	笑い	웃음	risa	risos	tawa	laughter	heiterkeit	risata	rire	gülüş	смех	الضحك	हंसी	หัวเราะ
grab	抓握		グラブ		agarra	agarra	ambil	grip	greifen	afferra	attrape	kap	схватить		पकड़ें	คว้า
rid	免除					livrar		rid	entledigen	rid	rid					
owe	虧欠	欠		신세			berhutang	nợ	schuldet			borçlu		ادين		
arms	武器	軍火	アームス	무기	brazo	braços	gendongan	tay	armen	braccia	bras	silahlar	оружие	الاسلحة	शस्त्र	แขน
mission	任務	任務	ミッション	미션	mision	missão	misi		leitbild	missione	mission	misyon	миссии	المهمة	मिशन	ภารกิจ
risk	冒險	風險	リスク	위험	riesgo	risco	resiko	liều	risiken	rischio	risques	riski	риска	المخاطرة	जोखिम	เสี่ยง
learned	有學問的	學習	学習	배우다	aprendí	aprendi	dipelajari	ngộ	lernte	imparata	appris	öğrendim	научилась	تعلمت	सीखा	
otherwise	否則	否則	さもなければ				sebaliknya	kẻo	ansonsten	altrimenti	autrement	yoksa	иначе	والا	वरना	
innocent	無罪的	無辜	無実	무죄	inocentes	inocentes	polos	tội	unschuldige	innocenti	innocents	masum	невинная	الابرياء	मासूम	บริสุทธิ์
guilty	犯罪的	有罪	有罪	유죄	culpable	culpada	bersalah	huệ	schuldigen	colpevole	coupable	suçluyum	виновны	مذنب	दोषी	
apart	成零碎		apart		aparte	apart			auseinander			ayrı			अलावा	
bunch	串					cambada	bunch	đám	haufen	mucchio		demet	кучка	باقة	गुच्छा	พวง
witness	證人	見證	証人	목격자	testigo	testemunha	saksi	chứng	zeuge	testimone	témoins	tanık	свидетель	شاهد	गवाह	พยาน
gas	氣體	氣	気体	가스	gasolina	gás	gas	xăng	erdgas	gas	gaz	benzin	газа	الغاز	गैस	แก๊ส
lock	鎖	鎖定	ロック	잠금	bloqueo	fechadura	mengunci	khoá	schloss	lucchetto	écluse	kilitli	заблокировать	قفل	ताला	ล็อก
ray	光線	雷	レイ	레이	rayo	raia	sinar	ray	strahl	raggio	raie	işın	рэй	راي	रे	เรย์
client	客戶	客戶	クライアント	클라이언트	clienta	cliente	klien		klienten	cliente	client	müşteri	клиента	عميل	क्लाइंट	ลูกค้า
suspect	被懷疑者	嫌犯		용의자	sospechar	suspeita	tersangka	nghi	verdächtige	sospetto	suspecte	zanlı	подозреваемый	المشتبه		
van	貨車	貨車	バン		camioneta	carrinha	van	trù	van	furgone	camionnette	minibüs	ван	الفان	वान	แวน
awful	可怕的				terrible	horrível	mengerikan		furchtbar	orribile	affreux	berbat	ужасно		भयंकर	
deserve	該得到				merezco	merecemos			verdiene	meritate	méritent	hak	заслуживает		काबिल	สมควร
grace	優雅	恩典	恩寵	그레이스	gracia	graça	rahmat	ân	anmut	grazia	grâces	zarafet	благодать	جريس	कृपा	พระคุณ
plenty	充分			넉넉한	abundancia	fartura			reichlich			bolca			काफी	
faith	信心	信仰	信仰	믿음	fe	fé	iman		glaube	fede	foi	iman	вере	ايمانا	ईमान	ศรัทธา
opportunity	機會	機遇	好機	기회	oportunidad	oportunidade	peluang		möglichkeit	opportunità	opportunités	fırsatlar	возможность	فرصة	अवसर	โอกาส
commander	司令官	指揮官	司令官	지휘관	comandante	comandante	komandan		befehlshaber	comandante	commandeur	kumandan	командор	قائد	कमांडर	
code	代碼	密碼	コード	코드	códigos	codigo	kode	mã	kodex	codice	code	kodu	код	شفرة	संहिता	รหัส
apologize	道歉		謝る	사과	disculparme				entschuldigt	scusarsi			извиниться		माफी	
tight	緊的	緊	きつい	타이트	apretado	apertado	ketat	chật	knapp	stretta	serrée	sımsıkı	крепко	ضيقة	कड़ा	แน่น
inspector	檢查員	督察	検査官	경감	inspectora	inspetor	inspektur		prüfer	ispettore	inspectrice	müfettiş	инспектор	مفتش	दरोगा	
emergency	緊急狀況		緊急	응급	urgencias	emergência	darurat		soforthilfe	emergenza	urgence	acil	чрезвычайной	طوارئ	आपातकालीन	ฉุกเฉิน
somehow	不知何故		なんとなく	어떻게든					irgendwie							
angel	天使	天使	エンジェル	천사	angelito	anjinho	bidadari	angel	engels	angelo	ange	meleğim	анхель	الملاك	परी	เทวดา
career	事業	職業	経歴	경력	carrera	carreira	karir	nghiệp	laufbahn	carriera	carrière	kariyeri	карьера	مسير	कैरियर	อาชีพ
minister	部長	大臣	公使	장관	ministro	ministro	menteri		ministerin	ministro	ministre	bakan	министр	وزير	मंत्री	
breath	呼吸	呼氣	ブレス	호흡	aliento	hálito	napas	thở	atem	respiro	souffle	nefes	вдох		सांसे	
operation	操作	手術	運行	작동	operación	funcionamento	operasi	thao	betrieb	operazione	fonctionnement	ameliyat	эксплуатация	العملية	संचालन	
crew	全體人員	船員	クルー	크루	tripulantes	tripulação	kru		besatzung	equipaggio	équipage	mürettebat	экипаж	الطاقم	क्रू	
strength	力量	力氣	体力	체력	fortaleza	dosagem	kekuatan		kraft	forza	résistance	kuvvet	сила	قوة	ताकत	
breathe	呼吸		呼吸	호흡	respiro	respirar	bernapas	thở	durchatmen	respirare	respire	nefes	дышать	تنفس	साँस	หายใจ
monster	怪物	妖怪	怪物	괴물	monstruos	monstro	rakasa	monster	monstern	mostro	monstrueuse	canavar	монстр	الوحش	राक्षस	
horrible	可怕的		恐ろしい		horribles	horrível	ngeri		furchtbar	orribile	affreux	korkunç	ужасный	فظيع	भयंकर	
coach	四輪大馬車	教練	コーチ	코치	entrenador	treinador	pelatih	hlv	trainer	carrozza	entraineur	antrenör	тренер	كوتش	कोच	โค๊ช
fantastic	奇妙的			판타스틱	fantásticas	fantásticas	fantastis		phantastische	fantastici	fantastiques	şahane	фантастический			
nonsense	無意義的事		ナンセンス		tonterías	tolice			blödsinn	stupidaggini	bêtises	saçma	чепуха		बकवास	สาระ
incredible	難以置信的			놀라운	increíbles	incrivel	incredible		unglaublichen	incredibili	incroyable	inanılmaz	невероятное		अतुल्य	
fake	假貨	假的	フェイク	허위	falsa	falsa	palsu	giả	gefälscht	falsa	faux	sahte	фальшивый	وهمية	नकली	แกล้ง
remain	保持				permanezca	permanecer			bleiben	rimangono	demeurer					
original	最初的	原文	オリジナル	원본	originales	originais	asli	gốc	ursprünglich	originale	originale	orijinal	оригинальная	الاصلي	मौलिक	ต้นฉบับ
onto	在...之上															
credit	信用	信用	信用	크레딧	crédito	crédito	kredit	gmail	guthaben	credito	crédit	kredi	кредитная	ائتمان	श्रेय	เครดิต
research	研究	研究	研究	조사	investigaciones	investigação	riset	bê	forschungen	ricerche	recherches	araştırma	исследований	بحوث	अनुसंधान	ค้นคว้า
recognize	認出			인식	reconocen	reconhecem	kenali		erkenne	riconosci	reconnaître		признать	التعرف		จำ
audience	聽衆	觀眾	観客	타겟	público	público	pemirsa		publikum	pubblico	auditoires	izleyici	аудитории	جمهور	दर्शक	
jealous	嫉妒的	妒忌	嫉妬	질투	celosos	ciumes	cemburu	ghen	neidisch	gelosa	jalouse	kıskançlık	ревнует	غيور	जलन	อิจฉา
pretend	假裝	假裝			fingir	fingir	anggap		vorgeben	fingere	prétendre		притворяться	التظاهر		
release	釋放	釋出	釈放	출시	liberación	libertação	rilis	nhả	freigeben	rilascio	libération	sürüm	освободить	الافراج	रिलीज़	ปล่อย
aware	知道的				consciente	consciente	menyadari	aware	bewusst	consapevole	consciente	farkında		مدرك	जागरूक	
lab	實驗室	實驗室	研究室	연구실	laboratorio	laboratório	laboratorium		labor	laboratorio	laboratoire	laboratuar	лаборатория	المختبر	लैब	แล็ป
proof	證據	證據	証明	증명	comprobante	prova	buktinya		beweis	prove	justificatif	kanıt	доказательство	برهان	सबूत	
afford	買得起								leisten	permettersi						
bullet	子彈	子彈	弾丸	총알	balazo	bala	peluru	viên	kugel	proiettile	balle	kursun	пуля	رصاصة	बुलेट	ลูกปืน
lately	近來	最近	最近	최근	últimamente	ultimamente	belakangan	lately		ultimamente	dernièrement			مؤخرا		
issue	發行		発行	이슈	cuestión	questão	masalah		heft			sorun	вопрос	المسالة	मुद्दा	
process	程式		過程	프로세스	procesos	processo	proses		vorgang	processo	processus	süreç	процесса	العملية	प्रक्रिया	กระบวนการ
property	財產	地產	プロパティ	자산	propiedad	propriedade	properti		grundstück	proprietà	biens	mülk	собственности	ملكية	संपत्ति	ทรัพย์
gang	隊	幫	ギャング		pandilla	gangue	geng	manh	syndikat	gang	bande	çete	банда	العصابة	गैंग	แก๊ง
surgery	外科	手術	手術	수술	cirugía	cirurgia	operasi		operationen	chirurgia	chirurgie	ameliyat	хирургия	الجراحة	सर्जरी	ศัลยกรรม
mayor	市長	市長	町長	시장	alcalde	prefeito	walikota		bürgermeister	sindaco	bourgmestre		мэр	عمدة	मेयर	เทศมนตรี
staff	全體人員		スタッフ	직원	personal	pessoal	staf		personal	personale	personnel	kadro	персонал	الموظفون	स्टाफ़	พนักงาน
split	劈開	分裂	分ける	스플리트	dividir	dividir	belah	tách	teilen	spalato	diviser	bölünmüş	сплит	انقسام	विभाजित	แยก
access	通路	存取	アクセス	접속	acceda	acessar	akses		zufahrt	accesso	accès	erişim	доступа	النفاذ	एक्सेस	
screw	螺旋	螺絲	スクリュー		tornillos	parafuso	sekrup	screw	schrauben	vite	vis	vida			पेंच	
harm	傷害	危害	害する		daño		merugikan	hại	schaden	nuocere	harm	zarar	вред		नुक़सान	
community	社區		コミュニティ	커뮤니티	comunidad	comunidade	komunitas		gemeinschaften	comunità	communaute	topluluk	община	مجتمع	समुदाय	ชุมชน
signal	信號	訊號	シグナル	신호	señal	sinal	sinyal		signal	segnale	signaux	sinyal	сигнал	الاشارة	सिग्नल	สัญญาณ
spare	剩餘		スペア		sobra	poupe	serep	chừa	ersparen		rechange	yedek	запасных		अतिरिक्त	
loose	發射	鬆散	ゆるい		suelto	solto	longgar	giải	losen			gevşek		طليق	ढीला	หลุด
remind	提醒	提醒			recordarle	relembrar	mengingatkan	nhắc	erinnere			hatırlatma	напомнить			ตอกย้ำ
pal	朋友	pal	パル	pal	pal	pal	pal	pal	kumpel	pal	pote		приятель		पाल	
fancy	想象力	看中	ファンシー			chique	mewah	fancy	schicken		fantaisiste	süslü	модные	الهوى	फैंसी	หรู
chest	胸	胸		흉부	tórax	peito	dada	ngực	kommode	torace	poitrine	sandık	груди	صدر	सीने	อก
journey	旅程	旅途	旅行	여행	travesía	viagem	journey	tý	reise	viaggio	voyage	yolculuk	путешествие	الرحلة	सफ़र	
stomach	胃	胃	お腹	위장	estómagos	estomago	perutnya	bụng	bauch	pancia	ventre	mide	живот	معدة	पेट	ท้อง
divorce	離婚	離婚	離婚	이혼	divorcio	divorcio	perceraian		scheiden	divorzio	divorcer	boşanmak	развод	الطلاق	तलाक़	หย่า
theory	理論	理論	セオリー	이론	teoría	teorias	teori	thuyết	theorie	teoria	théories	teorisi	теория	نظرية	सिद्धांत	ทฤษฎี
permission	許可	允許	許可	권한	permiso	permissão	ijin	phép	berechtigung	permesso	autorisation	izni	разрешите	تصريح	इजाजत	อนุญาต
barely	幾乎不	勉強	辛うじて	간신히	apenas	mal	nyaris	khan	kaum				еле		मुश्किल	
regret	遺憾	後悔	後悔	후회	pesar	arrependimentos	penyesalan		bedauern	rimpianto	regrette	pişmanlık	сожаление	الندم	अफसोस	เสียดาย
assistant	助手	助手	助手	조교	auxiliar	assistente	pembantu		assistentin	assistente	adjointe	yardımcı	ассистент	مساعد	सहायक	
rush	匆促	急	ラッシュ	러쉬	rush	rush	rush	rush	eile	fretta	ruée	acele	раш	راش	होड़	รัช
rough	粗糙的東西	毛坯	ラフ		duro	áspero	kasar	rough	grob	rude	rude	sert	жесть	الخام	रफ	ขรุขระ
professional	專業人才	專業	プロフェッショナル	프로페셔널	profesional	profissionais	profesional		fachmann	professionale	professionnels	mesleki	профессиональное	مهنية	पेशेवर	วิชาชีพ
genius	天才	天才	天才	천재	genio	gênio	jenius	genius	genie	genio	génie	dahi	гении	عبقرية	प्रतिभा	อัจฉริยะ
ruin	毀滅		廃墟	파멸	arruinar	ruína	kehancuran		ruine	rovinare	ruiner	harabe	руины	الخراب		
liar	說謊者		ライアー		mentirosa	mentirosa	pembohong		lügner	bugiardo	menteuse	yalancı	лжец	كذاب	झूठे	
including	包含	包括	含む	포함	incluyendo	incluindo	termasuk	gồm	einschließlich	incluso	incluant	dahil	включая	تشمل	सहित	
competition	競爭	競爭	競技	경쟁	concurso	concurso	kompetisi		wettkampf	concorso	compétition	yarışma	конкуренция	المنافسة	प्रतिस्पर्धा	
bless	祝福	保佑	ブレス		bendecir	abençoe	berkati		segnen	benedici	bénis	korusun	благослови	بارك		พร
crash	譁啦聲	崩潰	クラッシュ	추락사고	choque	acidente	tabrakan	crash	unfall	schianto	plantage	çökme	авария	تحطم	क्रेश	คว่ำ
defense	防衛	辯護	ディフェンス	방위	defensas	defesa	pembela		verteidigung	difesa	défense	defans	защита	دفاع	रक्षा	ป้องกัน
romantic	浪漫的	浪漫	ロマンチック	낭만	romántico	romântico	romantis		romantischen	romantico	romantisme	romantik	романтический	رومانسية	रोमांटिक	
fortune	財富	財富	フォーチュン	포춘	fortuna	fortuna	keberuntungan	lường	vermögen	fortuna	fortune	servet		ثروة	सौभाग्य	วาสนา
familiar	熟悉的	熟悉	おなじみ	익숙한	familiarizado	familiarizado	akrab	quen	vertrauten	familiarità	familières	tanıdık	знакомы		परिचित	คุ้นๆ
insurance	保險	保險費	保険	보험	aseguradoras	seguros	asuransi		versicherung	assicurazione	assurances	sigortası	страховка	التامين	बीमा	ประกัน
political	政治的	政治		정치	político	politico	politik		politischen	politico		siyasi	политических	السياسي	राजनीतिक	การเมือง
site	位置	網站	サイト	사이트	sitio	sítio	situs	website	website	sito	site	sitede	сайт		साइटें	ไซต์
horn	角	牛角	クラクション		bocina		terompet	sừng	horn		trompette	boynuz	хорн	هورن	सींग	แตร
pity	遺憾	可惜	哀れみ		lastima	piedade	kasihan		erbarmen	peccato	pitié	yazık	жаль	شفقة	दया	สงสาร
ashamed	慚愧的		恥ずかしい	부끄러워	avergonzado	envergonhada	malu		schämen		honteuse	utanç	стыдно		शर्मिंदा	อาย
assume	假定				asumir	assumam	berasumsi		annehmen		présumer	farz		نفترض		
request	請求	請求	請求	요청	petición	pedir	minta		antrag	richiedi	demander	talep	запросить	طلب	अनुरोध	ขอ
location	位置	所在地	所在地	위치	lugar	localização	lokasi		lage	ubicazione	localisation	yer	местоположение	موقع	लोकेशन	ตำแหน่งที่ตั้ง
saving	存款	節省	保存	절약	ahorrar	salvando	menyimpan	lưu	ersparnis	salvataggio	sauver	tasarruf	спасение	الادخار	छायांकन	ออม
scary	容易受驚的	可怕	怖い	무서운	miedo	assustadora	menakutkan		unheimlich	spaventosa	effrayante	korkutucu	пугает	مخيف	डरावना	สยอง
odd	奇數的	單數	オッド	odd	impar	ímpares	aneh	lẻ	sonderbar	dispari	etrange	tuhaf	странно		विषम	แปลก
badly	嚴重地			심하게		mal	parah	badly	schlecht	malamente						
suffer	遭受	受苦	苦しむ	고통받고	sufren	sofrer	menderita	chịu	erleiden	soffrire	souffrent		страдают	تعاني		ทรมาน
mercy	仁慈	慈悲	慈悲	자비	clemencia	piedade	rahmat	mercy	erbarmen	misericordia	pitié	rahmet	милосердия	رحمة	मेहरबानी	เมตตา
bang	重擊				bang	estrondo	bang	đục	knall	bang	bang	bang		بانغ	बैंग	ปัง
mystery	祕密	神秘	ミステリー	미스테리	misteriosa	mistério	misteri	mystery	geheimnisse	misteri	mystérieux	gizemli	тайна	الغموض	रहस्य	ลึกลับ
council	會議	安理會		협의회	concilio	concílio	majelis		rat	concilio	conseil	konsey	совет	مجلس	मंत्रिपरिषद	สภา
appointment	約會	任用	選任	약속	cita	nomeação	janji	hẹn	termin	appuntamento	nomination	randevu	назначение	تعيين	मुलाकात	นัด
crack	裂縫	破解	ひび割れ		grieta	craque	retak	đê	knacken	crepa	fissure	çatlak	трещина	صدع	दरार	ร่อง
physical	身體的	物理	フィジカル	물리적	física	física	jasmani		körperlich	fisico	physique	fiziki	физическая	جسدية	भौतिक	กายภาพ
palace	宮	皇宮	宮殿	궁궐	palacio	palácio	puput		schloss	palazzo	palais	saray	дворец	قصر	महल	วัง
neighborhood	附近	鄰里	近所	동네	vecindario	bairro	lingkungan		gegend	quartiere	voisinage	semt	окрестности	حي	पड़ोस	
march	三月	三月	マーチ	행진	marcha	marchar	maret	march	marsch	marzo	marche	mart	марш	المسيرة	मार्च	มีนาคม
advantage	優點	優點	利点	혜택	provecho	vantagem	keuntungan		vorteil	vantaggio	avantage	avantajı	преимущества	الميزة	फायदा	
pure	純的	純潔	ピュア	순수한	puras	puras	murni	sạch	pur	puri	pures	saf	чистая	خالص	शुद्ध	บริสุทธิ์
aside	小聲說的話				aparte		samping		beiseite					جانبا		
dawn	破曉	拂曉	明け方	새벽	alba	alvorada	fajar		morgengrauen	alba	aube	şafak	рассвете	داون	भोर	รุ่งอรุณ
awake	醒著的			깨어	despiertos	desperta	terbangun	haaa	wach	sveglia	éveillée	uyanık	проснулась		जागे	ตื่น
prime	最佳部分		素数	소수	prime	prime	perdana	prime	premierminister	prime	prime	asal	прайм		प्राइम	
talent	天才	才幹	タレント	재능	talentos	talentos	bakat	tài	talente	talenti	talents	yetenek	талант	الموهبة	हुनर	พรสวรรค์
license	執照	執照	免許	라이선스	licencias	licença	lisensi		führerschein	patente	permis	ehliyet	лицензия	الرخصة	लाइसेंस	
union	聯盟	聯盟	ユニオン	동맹	unión	união	uni	hợp	gewerkschaft	unione	syndicat	sendika	союз	النقابة	यूनियन	สหพันธ์
studio	工作室	錄音室	スタジオ	스튜디오	estudio	estudio	studio	studio	atelier	monolocale	studio	stüdyo	студии	الاستديو	स्टूडियो	
desire	欲望	願望	欲望	욕망	deseo	desejo	keinginan		begehren	desiderio	désir	arzu	желание	رغب	इच्छा	ปรารถนา
miracle	奇跡	奇蹟	ミラクル	기적	milagro	milagre	mukjizat	diệu	wunder	miracoli	miracles	mucize	чудо	المعجزة	चमत्कार	
hook	鉤	勾勾	フック		gancho	gancho	kait	móc	haken	gancio	hameçon	kroşe	крючок	الخطاف	हुक	
protection	保護	保護	保護	보호	proteccion	proteção	perlindungan		schutzmaßnahmen	protezione	protection	koruma	защита	الحماية	संरक्षण	ป้องกัน
grateful	感謝的	感恩	感謝		agradecida	agradecida	bersyukur		dankbar	riconoscente	reconnaissant	müteşekkir	благодарна	ممنون	आभारी	กตัญญู
rescue	援救	營救	救助	구출	rescate	salvamento	penyelamatan	cứu	rettungs	salvataggio	secours	kurtarma	спасатели	الانقاذ	बचाव	กู้ภัย
capable	有能力的				capaces	capaz	mampu		fähige	capace	capables		способные	قادر	सक्षम	
governor	州長	省長	知事	주지사	gobernadora	governadora	gubernur	đốc	statthalter	governatori	gouverneure	vali	губернатор	حاكم	गवर्नर	
performance	施行	績效	パフォーマンス	공연	rendimiento	atuação	kinerja	suất	leistung	prestazione	performances	gösteri	исполнение	الاداء	निष्पादन	ประสิทธิภาพ
rate	比率	速率	レート	평가	calificar	taxa	tarif		zinssatz	tasso	taux	oranı	ставка	المعدل	दर	อัตรา
scream	尖叫聲	尖叫	叫び		grito	grite	berteriak	quát	schrei	urla	crier	çığlığı	крик	صرخة	चीख	กรี๊ด
vehicle	交通工具	車輛	車両	차량	vehículo	veículo	kendaraan	xe	fahrzeug	veicoli	véhicule	araç	автомобиль	العربة	वाहन	พาหนะ
sue	控告	蘇	スー	고소	demandar	sue	sue	kiện	verklagt	sue	sue	dava	сью	سو	सू	ซู
bride	新娘	新娘	花嫁	신부	novia	noiva	pengantin	bride	braut	sposa	épouse	gelin	невеста	العروس	दुल्हन	
penny	便士	便士	ペニー	페니	centavo	centavo	penny	penny	pfennig	penny	penny	sent	пенни	بيني	पैनी	เพนนี
desperate	不顧一切的	絕望	必死	절실한	desesperados	desesperados		desperate	verzweifelte	disperato	désespérée	çaresiz	отчаяние	يائسة	बेकरार	
dramatic	戲劇性的	戲劇性	ドラマチック	극적	dramática	dramática	dramatis	kịch	dramatische	drammatiche	spectaculaire	dramatik		درامي	नाटकीय	
theme	主題	專題	テーマ	테마	temática	temática	temanya	thái	themenbereich	tema	thème	tema	тема	السمة	प्रसंग	ธีม
mostly	大概	大多		주로	principalmente	principalmente	kebanyakan		meistens	principalmente	principalement	çoğunlukla	преимущественно	غالبا	अधिकांशतः	
cast	演員陣容	石膏	出演	깁스	reparto	gesso	cor	cast	gegossen	cast	jeté	alçı	бросили		कास्ट	เฝือก
junior	年少者	初級	ジュニア	주니어	júnior	júnior	yunior	nhỏ	junioren	juniores	juniors	ufaklık	младшие	جونيور	जूनियर	เยาวชน
punch	打洞器		パンチ	펀치	ponche	soco	coblos	đấm	schlag	pugno	poinçon	yumruk	удар	لكمة	पंच	หมัด
intelligence	智力	智慧	知能	지능	inteligencia	inteligência	kecerdasan	pet	intelligenz	intelligenza	renseignement	zekâ	интеллект	استخبارات	बुद्धि	ปัญญา
warn	警告			경고	avisar	avisar	peringatkan		warnen	avvisa	avertir	uyarın	предупредить			เตือน
dust	灰塵	塵土	ダスト	먼지	polvo	pó	debu	bụi	stäube	polveri	poussière	toz	пыль	غبار	धूल	ฝุ่น
someday	有一天		いつか	언젠가					irgendwann			birgün				
presence	出席	存在		존재	presencia	presença	kehadirannya		vorhandensein	presenza	présence	varlığı	присутствие	التواجد	मौजूदगी	
precious	寶貴的	珍貴	尊い	소중한	precioso	precioso	berharga	quý	kostbar	pregiati	précieux	degerli	прелесть	الثمينة	अनमोल	ล้ำค่า
exchange	交換	兌換	交換	교환	canje	troca	tukar		austausch	scambio	échange	takas	биржа	تبادل	विनिमय	แลก
convince	說服	說服		설득	convencer	convence	yakinkan		überzeugen	convincere	convaincre	ikna	убедить	اقنع	मनाना	
beast	野獸	野獸	野獣	짐승	bestia	fera	binatang	tã	biest	bestia	bête	canavar	чудовище	الوحش	जानवर	อสูร
drag	拖	阻力	ドラッグ	끌기	arrastra	arrasto	seret	lôi	schleppen	trascinare	traîner	sürükle		اسحب	खीचें	ลาก
creature	人	生物	生き物	생명체	criatura	criatura	makhluk		kreatur	creatura	créature	yaratık	тварь	مخلوق	प्राणी	
shift	變化	輪班	シフト	쉬프트	turno	turno	pergeseran	ca	schicht	spostamento	maj	vardiya	сдвиг	مناوبة	शिफ्ट	กะ
pilot	飛行員	試點	パイロット	조종사	piloto	piloto	pilot		piloten	pilota	pilote	kılavuz	пилот	الطيار	पाइलट	นักบิน
armed	有扶手的	武裝	arm	무장	armada	armada	dipersenjatai	tay	bewaffnete	armata	armés	silahlı	вооруженный	المسلحة	सशस्त्र	
tower	塔	塔	タワー	타워	torre	torre	menara	tháp	fernsehturm	torre	tour	kule	башня	البرج	बुर्जों	หอคอย
explosion	爆發	爆炸	爆発	폭발	explosión	explosão	ledakan	nổ	explosionen	esplosione	explosions	patlama	взрыв	الانفجار	विस्फोटक	ระเบิด
sacrifice	犧牲	犧牲	犠牲	희생	sacrificio	sacrificio	kurban		opfern	sacrificio	sacrifices	fedakârlık	жертвоприношения	التضحية	बलिदान	บวงสรวง
garage	車庫	車庫	ガレージ	차고	garaje	garagem	garasi	gara	werkstatt	garage	garages	garaj	гараж	الجراج	गैराज	อู่
ambulance	救護車	救護車	救急車	구급차	ambulancia	ambulância	ambulans		ambulanz	ambulanza	ambulancier	ambulans	скорую	اسعاف	एंबुलेंस	
county	縣	郡	カウンティ		condado	condado	kabupaten	quận	landkreis	contea	comté	şehristanı	графство	مقاطعة	लैन	มณฑล
campaign	戰役		キャンペーン	캠페인	campaña	campanha	kampanye		kampagne	campagna	campagne	kampanya	кампании	حملة	अभियान	แคมเปญ
vision	視覺	視覺	ヴィジョン	비전	visión	visão	penglihatan	vision	visionen	visione	vision	görme	зрение	رؤية	दर्शन	นิมิตร
equipment	裝備	裝備	道具	장비	equipamientos	equipamentos	perlengkapan		ausstattung	attrezzature	équipements	donatım	снаряжение	المعدات	उपकरण	อุปกรณ์
route	路徑	路線	経路	노선	ruta	rota	rute		streckenführung	itinerario	itinéraire	rota	маршрут		मार्ग	
defend	防護	捍衛	擁護		defender	defender	pertahankan	cọc	verteidige	difendere	défendons	savunmak	защищать		बचाव	
trace	痕跡		トレース	추적	trazas	traço	lacak	vết	spur	traccia	tracé		отследить	اثر	ट्रेस	
dump	垃圾場		ダンプ	dump	basurero	lixeira	dump	đổ	abladen	discarica	dépotoir	terk	бросить	تفريغ	डम्प	ทิ้ง
clue	線索	線索	手がかり		pista	pista		clue	hinweis	indizio	indice	ipucu	подсказка		सुराग	เงื่อนงำ
merry	快樂的		メリー		alegre	merry	merry	merry	heiter	merry	joyeux	neşeli	счастливого	ميري	मैरी	
zone	地帶	區	ゾーン	지대	zona	zona	zona	múi	gebiet	zona	zone	bölge	зона	منطقة	मण्डल	เขต
senior	年長者	資深	先輩		senior	seniores	senior	sr	senioren	senior	seniors	kıdemli	старших	كبار	वरिष्ठ	อาวุโส
freeze	凍結	冷凍	フリーズ	냉동	congelar	congelar	membeku		stehenbleiben	congelare	geler		заморозить	تجمد	फ्रीज	
emperor	皇帝	皇帝	エンペラー	황제	emperador	imperador	kaisar		imperator	imperatori	empereur	imparator	император	الامبراطور	सम्राट	จักรพรรดิ
incident	事件	事變			incidentes	incidente	insiden		ereignis	incidente	incidents	olay	инцидента	واقعة	घटना	เหตุการณ์
lily	百合	百合	ユリ	릴리	lirio	lilly	lily	lily	lily	giglio	lys	zambak	лилия	ليلي	लिली	ลิลลี่
learning	學問	學習	学習	배우다	aprender	aprender	pembelajaran	học	erlernen	apprendere	apprendre	öğreniyor	обучения	تعلم	सीख	
spy	間諜	諜	スパイ	스파이	espías	espia	spy	điệp	spion	spia	espion	casusluk	шпион	تجسس	जासूस	สปาย
shadow	陰影	影	シャドー	섀도우	sombras	sombras	bayangan	bóng	schatten	ombra	ombre	gölge	тени	الظل	परछाई	เงา
elevator	電梯	升降機	エレベーター	엘레베이터	ascensor	elevador	lift	kháng	fahrstuhl	ascensore	ascenseurs	asansör	лифт	المصعد	लिफ्ट	ลิฟท์
kingdom	王國	王國	王国	왕국	reino	reino	kerajaan		königreich	regno	royaume	krallık	царство	مملكة	हुकूमत	อาณาจักร
sometime	以前的		いつか				terkadang		irgendwann							บ้าง
attitude	態度	態度	姿勢	태도	actitud	atitude	sikapnya		haltung	atteggiamento	attitude	tutum	позиция	موقف	तेवर	ท่าที
bull	公牛	牛	ブル	황소	toro	touro	banteng	ngưu	bulle	toro	taureau	boğa	бык	الثور	बैल	กระทิง
passion	激情	熱情	パッション	열정	pasión	paixão	semangat		leidenschaft	passioni	passions	tutku	страсти	شغف	जुनून	กิเลส
empire	帝國	帝國	帝国	엠파이어	imperio	império	imperium	empire	kaiserreich	impero	empire	imparatorluk	империи	الامبراطورية	साम्राज्य	
hire	租金	雇用	雇う	고용	alquiler	contratar	upah	tuyển	verleih	noleggio	engager		нанять			จ้าง
device	裝置	裝置	デバイス	기기	dispositivos	aparelho	perangkat		vorrichtung	dispositivo	appareil	cihaz	устройство	جهاز	डिवाइस	อุปกรณ์
hug	緊抱	擁抱	ハグ	포옹	abrazo	abraço	peluk	ôm	umarmung	abbraccio	câlin	sarılma	объятия	حضن	हग	กอด
politics	政治	政治學	政治	정치	políticos	politica	politik		politik	politica	politiques	politika	политики	السياسات	राजनीति	การเมือง
despite	輕視		にもかかわらず	불구하고	apesar	apesar			trotz	nonostante	malgré	rağmen				
conference	會議	會議	カンファレンス	회담	conferencia	conferencia	konferensi	thảo	konferenzraum	convegno	conférences	konferans	конференция	مؤتمر	सम्मेलन	ประชุม
percent	百分比	百分比	割合	퍼센트	%	porcentagem	persen		prozentuale	percentuale	pourcent	yüzde			प्रतिशत	เปอร์เซ็นต์
tank	槽	坦克	戦車	탱크	tanques	tanques	tangki	tăng	behälter	serbatoio	réservoir	tankı	танк	تانك	टैंक	แท็งค์
authority	權力	權威	権威	권위	autoridad	autoridade	otoritas		behörde	autorità	autorité	yetkili	авторитет	السلطة	प्राधिकरण	อำนาจ
nightmare	夢魘	惡夢	ナイトメア	악몽	pesadilla	pesadelos	nightmare	mộng	alptraum	incubo	cauchemars	kâbus	кошмар	الكابوس	दुःस्वप्न	
glory	光榮	榮耀	グローリー	영광	gloria	glórias	kemuliaan	vinh	herrlichkeit	gloria	glorieux	ihtişam	славу	المجد	महिमा	รุ่งโรจน์
agency	代理機構	代理商	エージェンシー	에이전시	agencia	agencia	agen		agentur	agenzia	agence	ajansı	учреждение	الوكالة	एजेंसी	
reputation	名譽	名譽	評判	평판	fama	reputação	reputasi	đồn	bekanntheit	reputazione	renommée	şöhret	репутацию	سمعة	प्रतिष्ठा	
confidence	信心	信心	自信	신뢰	confianza	confiança	keyakinan		selbstvertrauen	fiducia	confiance	güven	уверенность	الثقة	आत्मविश्वास	มั่นใจ
mental	心智的	心智	メンタル	멘탈	mentales	mentais	mental		mentale	mentale	mentale	zihinsel	психического	العقلية	मानसिक	จิต
flesh	肉	血肉	肉体	육체		carne	kedagingan	thịt	fleisch	carne	chair		плоть			เนื้อ
secure	無慮的	安全	セキュア	보안	seguro	seguro	amankan		sichern		sécurisée	güvenli	обезопасить		सुरक्षित	ปลอดภัย
emotional	情緒的	情感		감정	emocional	emocional	emosional	bênh	emotionalen	emotiva	émotif	duygusal	эмоциональные	عاطفية	भावुक	อารมณ์
reward	報酬	獎勵	報酬	보상	recompensa	recompensar	hadiah	thưởng	lohn	ricompense	récompenser	ödül	вознаграждение	ثواب	पुरस्कार	รางวัล
commit	委托		コミット	커밋	cometer	cometer	berkomitmen		verpflichten	commit	commettre		совершить	ارتكاب	कमिट	ก่อ
opposite	相對的	對面	反対	반대편	opuestos	oposta	kebalikan	ngược	entgegengesetzt	opposto	opposé	karşıt	противоположное		विपरीत	
chat	閒談	聊	チャット	채팅	chatear	papo	obrolan	chát	chatten	chattare	discuter	muhabbet	чата	شات	चैट	แชต
bay	海灣	灣		베이	bahía	baia	teluk	vịnh	bucht	baia	baie	koyu	бей	خليج	बे	อ่าว
alert	警覺的	提醒	アラート	경보	alerta	alerta	siaga		alarm	allarme	alerter	alarm	тревога	انذار	सतर्क	แจง
background	背景		背景	배경색	trasfondo	antecedentes	latar	nền	hintergründe	antecedenti	fond	geçmişi	фон	الخلفية	पृष्ठभूमि	
panic	恐慌	恐慌	パニック	패닉	pánico	pânico	panik	panic	panik	panico	paniques	paniğe	паники	الفزع	दहशत	
solid	固體	固體	固体	단색	sólidos	sólidos	padat	đặc	fest	solidi	solides	katı	твердое	صلبة	ठोस	ทึบ
intend	計畫						niat		beabsichtigen			niyetinde				
district	區域	區	地区		distrito	distrito	distrik	huyện	landkreis	distretto	district	ilçesi	округ	المنطقة	जिला	อำเภอ
guarantee	擔保	保障	保証	보증	garantía	garantia	jaminan		bürgschaft	garanzie	garantie	garanti	гарантии	الضمانة	गारंटी	รับรอง
maid	少女	女傭	メイド	하녀	sirvienta	camareira	pembantu	maid	putzfrau	cameriera	servante	hizmetçi	служанка	خادمة	नौकरानी	คนใช้
disaster	災禍	災害	災害	재난	catástrofe	catástrofe	bencana	họa	katastrophen	catastrofe	sinistre	facia	катастрофа	الكوارث	आपदा	หายนะ
revolution	革命	革命	革命	레볼루션	revolución	revolução	revolusi		revolutionen	rivoluzione	révolution	devrim	революция	ثورة	क्रांति	ปฏิวัติ
perform	進行			수행	realizar	realizar	perform	trùm	durchführen		effectuer					
terrific	非常好的								grandios			müthiş				
crown	王冠	冠	クラウン	왕관	corona	coroa	mahkota	vương	kronen	chioma	couronnes	tacı	короны	تاج	ताज	มงกุฎ
potential	潛在性	潛力	ポテンシャル	잠재력	potencial	potencialidades	potensi		mögliche	potenziale	potentialités	potansiyel	потенциал	امكانية	सामर्थ्य	ศักยภาพ
committee	委員會			위원회	comisión	comitê	komite		ausschuss	comitato	comité	kurul	комитет	اللجنة	समिति	
dirt	污垢	泥土	ダート	먼지	suciedad	sujidade	kotoran		schmutz	sporcizia	saleté	kir	грязь	التراب	मैल	ลูกรัง
whistle	口哨	吹口哨	ホイッスル	휘파람	silbato	assobio	bersiul	còi	pfeifen	fischia	siffle	islık	свисток	صافرة	सीटी	หวีด
urgent	緊急的	緊急	緊急	긴급한	urge	urgência	mendesak		dringend	urgenti	urgents	acil	срочно	عاجل	अत्यावश्यक	ด่วน
behavior	行為	行為	行動	행동	comportamiento	comportamentos	tingkah		benehmen	comportamenti	comportement	davranışı	поведение	السلوك	बर्ताव	พฤติกรรม
assure	保證								versichern			temin	заверить			
explanation	解釋	解釋	説明	설명	explicación	explicações	penjelasan		erläuterungen	spiegazioni	explication	açıklama	пояснения	الشرح	स्पष्टीकरण	
unique	獨一無二的	獨特	ユニーク	고유	únicos	únicos	keunikan	unique	einmalig	unici	uniques	benzersiz	уникальная	فريدون	अनोखा	เอกลักษณ์
cruel	殘酷的	殘酷	残酷	잔혹한	crueles	crueldade	kejam		grausam	crudele	cruels	zalimce	жестокие	قاسي	क्रूर	
bury	埋葬	埋	埋める	묻어	entierro	enterra	mengubur	chôn	vergraben	seppellire	enterrer	gömün	похоронить		दफ़न	ฝัง
species	種	魚種		종족	especies	espécies	spesies	loài	tierarten	specie	espèces	tür	видов	الانواع	प्रजातियां	
loan	貸款	借款	ローン	융자	préstamos	empréstimo	pinjaman	vay	kredit	prestito	emprunt	borç	заем	قرض	ऋण	
basement	地下室	基底	地下	지하	sótano	porão	basemen	hầm	erdgeschoss	cantina	cave	bodrum	подвал	قبو	तहखाने	ใต้ถุน
navy	海軍	海軍	海軍	해군	marina	marinha	navy		marine		marine	donanma	флот	البحرية	नौसेना	
transfer	遷移	轉帳	移転	전송	transferencia	transferência	mentransfer	chuyển	übertragung	trasferimento	virement	aktarım	перенос	التحويل	ट्रांसफर	โอน
closet	壁櫥	衣櫃		옷장	armario	armário	lemari	tủ	kleiderschrank	armadio	placard	dolap	шкаф	الدولاب	कोठरी	
coward	懦弱的人	懦夫	臆病者	겁쟁이	cobardes	cobarde	pengecut	hèn	feige	vigliacco	lache	korkak	трус	الجبان	कायर	
flash	閃光	閃光	フラッシュ	플래시	destello	clarão	flash	nháy	blitz	flash	instantané	flaş	флеш	الوميض	फ़्लैश	แฟลช
confess	承認	坦白		고백	confiesa	confesso	pengakuan		gestehe	confesso	avouer	itiraf	признаться		कबूल	สารภาพ
demand	要求	需求	需要		exigencia	procura	menuntut	đòi	bedarf		exiger	talep	потребовать	مطلب	मांग	อุปสงค์
suspicious	可疑的	可疑	不審	의심	sospechoso	desconfiado	curiga		verdächtig	sospette	suspect	şüphe	подозрительные	مريب	संदिग्ध	
steady	穩定的	穩		꾸준히	constante	firme	mantap		ruhig	steady	stable	sabit	устойчивый	ثابت	स्थिर	คงที่
civil	市民的	民事			civil	civis	sipil	civil	zivilrecht	civili	civile	sivil	гражданская	مدنية	दीवानी	แพ่ง
miserable	悲慘的	悲慘	惨め	비참한	miserables	miserável	sengsara	khổ	unglücklich	miserabile	misérables	perişan	несчастным	بائس	दुखी	ทุกข์
trail	蹤跡	軌跡	トレイル	흔적	sendero	rasto	setapak	trail	strecke	sentiero	sentier		след	اثر	ट्रेल	
option	選擇權	選項	オプション	옵션	opcion	opção	opsi		möglichkeit	opzione	option	seçeneği	опция	خيار	विकल्प	
recall	回憶	召回	リコール	리콜	recordar	recordar	recall		rückruf		rappeler		вспомнить	استدعاء		
mighty	有勢力的人				poderosa	poderosa	perkasa	lỉnh	mächtig	fortissimi		kudretli	могущественный	الجبار		
collection	收集	收集	コレクション	콜렉션	colección	recolha	koleksi		sammlung	collezione	ramassage	koleksiyon	коллекция	مجموعة	संग्रह	
accent	重音	口音	アクセント	말투	acento	pronúncia	logat		akzent	accento	accentué	aksan	акцент	لهجة	लहजा	สำเนียง
mobile	移動的		モバイル	모바일	movil	móvel	seluler	mobil	mobilfunk	mobili	portable	hareketli	мобильные	جوال	मोबाइल	
charity	慈悲	慈善	チャリティー	자선단체	beneficencia	caridade	sedekah		wohltätigkeit	carità	bienfaisance	sadaka	благотворительность	الصدقة	चैरिटी	ทำบุญ
nuclear	核子的	核	原子力		nucleares	nucleares	nuklir		kernkraft	nucleari	nucléaires	nükleer	ядерная	نووية	परमाणु	นิวเคลียร์
impression	印象	印象	インプレッション	인상	impresión	impressão	tayangan		eindruck	impressioni	impression	izlenim	впечатления	الانطباع	छाप	
reaction	反應	反應	反応	반응	reacción	reacção	reaksi		reaktion	reazioni	réaction	tepki	реакция	تفاعل	अभिक्रिया	ปฏิกิริยา
concert	音樂會	音樂會	コンサート	연주회	concierto	concerto	konser	concert	konzert	concerto	concert	konser	концерт	حفل		คอนเสิร์ต
gear	齒輪	裝備	歯車	기어	engranajes	engrenagem	gear	ten	fahrwerk	attrezzo	engrenage	vites	снаряжение	العتاد	गियर	เฟือง
defeat	敗北	敗	敗北	패배	derrotas	derrotas	mengalahkan	đảnh	niederlage	disfatta	défaite	mağlup	поражение	الهزيمة	शिकस्त	ปราบ
specific	特效藥	具體	特定	구체적	específicas	específicas	spesifik		spezifisch	specifica	spécifiques	spesifik	конкретных	محدد	विशिष्ट	เจาะจง
plastic	塑料	塑料	ビニール	플라스틱	plástica	plásticos	plastik	nhựa	kunststoff	plastica	plastique	naylon	пластик	البلاستيك	प्लास्टिक	พลาสติก
bud	芽	芽	バド	버드	brote	bud	kuncup	nghị	bud	bud	bourgeons	bud	бад	باد	कली	บัด
mysterious	神祕的	神秘		신비	misteriosos	misteriosos	misterius		geheimnisvoll	misteriose	mystérieuses	gizemli	загадочная	غامض	रहस्यमय	ลึกลับ
tunnel	隧道	地道	トンネル	터널	túnel	túnel	terowongan		tunneln	tunnel	tunnel	tüneli	тоннель	نفق	सुरंग	อุโมงค์
aboard	在船上			탑승	abordo				bord						सवार	
sweat	汗	出汗			sudor	suar	keringat		schwitzen	sudore	transpirer	ter	пот	العرق	पसीने	เหงื่อ
afterwards	然後	事後					sesudahnya		danach			sonrasında				
comfort	舒適	安慰	慰め	위안	confort	comodidade	kenyamanan	comfort	bequemlichkeit	confort	confort	teselli	утешение	الراحة	सुकून	สบายใจ
surrender	交出	投降	降伏	항복	rendirse	rendição	menyerah	nhường	hingabe	resa	capitulation	teslim	сдаться	استسلام	आत्मसमर्पण	
crush	壓碎	暗戀	クラッシュ	크러쉬	aplastar	esmagar	hancurkan	đê	zerkleinern	cotta	écraser	aşık	раздавить	اعجاب	क्रश	ปิ๊ง
cave	洞	山洞	洞窟	케이브	gruta	gruta	gua	hang	höhlen	grotta	caverne	mağarası	пещера	كهف	गुफ़ा	ถ้ำ
noble	貴族	高尚	尊い	귀족	nobles	nobres	mulia		edel	nobile	nobles	asil	благородные	نبيل	नोबल	
launch	下水	發射	打ち上げ	출시	lanzamiento	lançar	peluncuran	phóng	start	lancio	lancement	fırlatma	запуск	الانطلاق	लांच	
legend	傳說	傳說	伝説	전설	leyenda	lenda	legenda	legend	legenden	leggende	légendes	efsane	легенды	الاسطورة	लीजेंड	ตำนาน
golf	高爾夫球	高爾夫球	ゴルフ	골프	golf	golfe	golf	gôn	golfplatz		golf	golf	гольф	الغولف	गोल्फ	กอล์ฟ
imagination	想像	想象力	イマジネーション	상상력	imaginación	imaginação	imajinasi		einbildung	immaginazione	imagination	hayal	воображение	الخيال	कल्पना	จินตนาการ
champion	冠軍	冠軍	チャンピオン	챔피언십	campeón	campeão	juara	cọc	meister	campione	championne	şampiyon	чемпион	بطل	चैम्पियन	แชมป์
lifetime	一生	終生	生涯	평생		vitalício	lifetime		laufzeit			toplam		العمر	लाइफ़टाइम	
sauce	醬油	醬	ソース	소스	salsa	molho	saus	ngao	soße	salsa	sauce	sos	соус	صلصة		ซอส
experiment	實驗	試驗	実験	실험	experimentar	experimentação	percobaan		experimentiert	esperimento	expérimenter	deney	эксперимент	التجربة	प्रयोग	ทดลอง
wipe	擦拭		拭く				lap	lau	wischen		essuyer		стереть	مسحة		เช็ด
generation	一代	一代	世代	세대	generación	geração	generasi		generierung	generazione	génération	nesil	поколение	توليد	पीढ़ी	รุ่น
cabin	小屋	船艙	キャビン	객실	cabaña	cabine	pondok	chòi	kabine	baita	cabine	kulübe	домик	الكوخ	केबिन	กระท่อม
financial	財政的	財務		재무	financiero	financeiro	keuangan		finanziell	finanziaria	financière	finans	финансовых	مالي	वित्तीय	
bond	捆綁物	保證金	結合	채권	bonos	vínculo	ikatan	bond	bindung	obbligazione	cautionnement	senet	бонд	السند	बंधन	พันธบัตร
deck	甲板	甲板	甲板	갑판	mazo	convés	dek	boong	kartenspiel	ponte	pont	güverte	палубу		डेक	
fuel	燃料	燃料	燃料	연료	combustible	combustível	bbm		heizöl	combustibili	combustible	yakıt	горючее	وقود	ईंधन	น้ำมัน
attractive	吸引人的	吸引力			atractiva	atrativo	atraktif		attraktiven	attraenti	attractif	cazip	привлекательна	جذاب	आकर्षक	
virus	病毒	病毒	ウィルス	바이러스	virus	vírus	virus	virut	viren	virus	virus	virüs	вирус	الفيروس	वाइरस	ไวรัส
confirm	證實	確認	確認	확인하기	confirmar	confirmar	mengonfirmasi		bestätigung	confermare	confirmez	onayla	подтвердите	تاكيد		ยืนยัน
scratch	抓痕	刮		스크래치	arañazo	coça	goresan	gãi	kratzer	grattare	griffe	çizik	нуля	خدش	खरोंच	
contest	競賽	比賽	コンテスト	콘테스트	concurso	concurso	kontes		wettkampf	concorso	concours	yarışma	конкурс	مسابقه	प्रतियोगिता	ประกวด
electricity	電	電力	電力	전력	electricidad	eletricidade	kelistrikan	điện	strom	elettricità	electricité	elektrik	электричество	الكهرباء	बिजली	ไฟฟ้า
seal	印章	封	アザラシ	물개	sella	foca	segel	seal	versiegeln	foca	phoque	mühür	печать	الختم	सील	ผนึก
inform	通知					informa	informasikan		informieren	informa	informer		информировать			แจ้ง
status	狀態	狀況	近況	상태	estatus	estatuto	status	status	zustand	stato	état	durum	статус	الوضع	स्टेटस	สถานะ
purse	錢包	錢包	財布	지갑	bolso	bolsa	dompet	túi	geldbeutel	borsa			кошелёк	المحفظة	पर्स	
construction	建築	施工	建設	공사	construcción	construção	konstruksi		konstruktion	costruzioni	construction	inşaat	конструкция	البناء	निर्माण	ก่อสร้าง
response	反應	答復	応答	대응	repuesta	resposta	respon		reaktion	risposta	réponse	cevap	реагирование	الاستجابة	प्रतिक्रिया	
clinic	診所	門診	クリニック	클리닉	clinica	clinica	klinik	clinic	ambulanz	clinica	clinique	klinik	клиника	العيادة	क्लीनिक	คลินิก
jungle	叢林	叢林	ジャングル	정글	jungla	selva	rimba	rừng	dschungel	giungla	jungle	orman	джунгли	الادغال	जंगल	ป่า
product	產品	商品	製品	제품	producto	produto	produk		produkt	prodotto	produit	ürün	произведение	المنتج	उत्पाद	สินค้า
identify	識別		識別	식별	identifique	identifique	identifikasi		ermitteln	identifica	identifier	tanımla	идентифицировать	التعرف	पहचानें	ระบุ
chip	屑片	晶片	チップ		chip	chip	chip	chip	chipkarten	patatina	jeton	çip	чип	تشيب	चिप	ชิพ
routine	常規	常規	ルーチン	루틴	rutina	rotina	rutin		routinemäßige	routine	routine	rutin	рутина	روتيني	रूटीन	กิจวัตร
tribe	宗族	部族	部族	부족	tribu	tribo	suku		sippe	tribù	tribu	kabile	племя	قبيلة	कबीले	เผ่า
headquarters	總部	總部	本社	본부	sede	sede	markas		hauptsitz		siège	merkez	штаб	المقر	मुख्यालय	
chill	寒冷		チル	갈래	chill		chill	chill	chill		froid	sakin	остыть	البرد	चिल	ชิล
spit	唾液	吐			asador	cospe	ludah	nhổ	spieß	sputato	crache	tükürük	плевать	بصق	थूक	คาย
makeup	組成	化妝	メイク	화장	maquillaje	maquiagem	rias	makeup	make	trucco	maquillage	makyaj	грим	مكياج	श्रृंगार	
proceed	繼續進行		続行	진행하기	procedan	prossigam			fortfahren	procedete	procéder					
patience	耐性	耐心	我慢	인내심	paciencia	paciência	sabar	kiên	geduldig	pazienza	patience	sabır	терпения	الصبر	धैर्य	อดทน
costume	裝束	服裝	コスチューム	의상	disfraces	figurino	kostum	costume	kostüm	costumi	déguisements	kostüm	костюм	الزي	वेशभूषा	ชุด
awkward	笨拙的	尷尬	気まずい	어색한	incomodo	embaraçoso	janggal	awkward	peinlich	imbarazzante	gênant	garip	неловко	حرج	अजीब	อึดอัด
concentrate	濃縮			농축	concentrado	concentrado	konsentrasi		konzentrieren	concentrato	concentré	konsantre	сконцентрироваться			สมาธิ
cliff	懸崖	懸崖	クリフ	클리프	acantilados	penhasco	tebing	vuốt	klippe	scogliera	falaises	uçurum	клифф	كليف	चट्टान	หน้าผา
interrupt	中斷	中斷	割り込み	인터럽트	interrumpir	interrupção	mengganggu	ngắt	unterbrechen		interrompre		прервать		प्रविष्ट	
anniversary	周年紀念	週年紀念		기념일	aniversario	aniversário	anniversary	khắc	jubiläum	anniversario	anniversaire	yıldönümü	годовщина	ذكرى	वर्षगाँठ	
election	選舉	選舉	選任	선거	elección	eleição	pemilu		wahl	elezione	élection	seçim	выборы	انتخاب	चुनाव	
fetch	取得		フェッチ	가져오기		buscar	ambil		holen			getir		جلب	लाएँ	
replace	代替	替代	置換	교체	sustituya	substituir	ganti		ersetzt	sostituisci	remplacez	değiştirme	заменить	يستعاض	बदलें	แทนที่
skip	跳躍	跳過	スキップ	스킵	omitir	ignorar	lewati	skip	überspringen	salti	saut	geç	пропустить	تخطى	छोड़	ข้าม
guilt	罪行	罪惡感		죄책감	culpable	culpa			schuld	colpa	culpabilité	suçluluk	вина	الذنب		
tune	歌曲	調	メロディ		afinar	melodia	simak	tune	einschalten	melodia	tune	ezgi	мелодия	اللحن	धुन	
conscience	良心	良知	良心	양심	consciencia	consciência	nurani		bewusstsein	coscienza	consciences	vicdan	совести	ضمير	विवेक	สำนึก
pour	流出		注ぐ	부어	verter	pour	tuang	rót	pour	versare	verser	doldur	залить	صب	डालना	เท
wrap	外套	包裝	ラッピング	포장	envolver		bungkus	bọc	umlauf	avvolgere	enrouler	paketle			रैप	ห่อ
reasonable	合理的	合理		합리적	razonable	razoável	beralasan		angemessenen	ragionevoli	raisonnable	makul	разумная	المعقول	युक्तियुक्त	
trunk	樹乾	樹幹	トランク	트렁크	tronco	tronco	bagasi	cốp	kofferraum	bagagliaio	malle	bagaj	сундук	الصندوق	ट्रंक	ลำต้น
dealer	經銷商	莊家	ディーラー	딜러	distribuidor	traficante	pengedar	buôn	händler	commerciante	concessionnaire	satıcı	дилер	تاجر	डीलर	ค้า
benefit	利益	受益	給付	혜택	provecho	benefícios	manfaatnya		benefit		bénéfice	fayda	пособие	الاستحقاق	लाभ	ประโยชน์
adventure	冒險	探險	アドベンチャー	어드벤처	aventura	aventura	bertualang		abenteuer	avventure	aventures	macera	приключения	المغامرة	एडवेंचर	
territory	領土	領地	縄張り	영토	territorio	territórios	wilayah		gebiet	territorio	territoire	bölge	территория	الاقليم		อาณาเขต
apology	道歉		謝罪	사과	disculpa	desculpas			entschuldigt	scuse	excuses	özür	извинение	اعتذار		
clay	泥土	黏土	クレイ	클레이	arcilla	argila	clay	clay	lehm	argilla	argileux	çamur	клей	طين	मिट्टी	เคลย์
goods	貨物	商品	商品	상품	bueno	bens	barangnya	tốt	waren	merci	marchandises	ürünler	товары	البضاعة		สินค้า
loyal	忠誠的	忠心		충성	fieles	leais	setia		treue	fedele	fidèle	sadık	верные	مخلص	वफ़ादार	ภักดี
atmosphere	大氣	氣氛	大気	대기	atmosfera	atmosfera	atmosfer	atmosphere	erdatmosphäre	atmosfera	atmosphère	atmosfer	атмосфера	الجو	वायुमण्डल	บรรยากาศ
downtown	市中心區	市區	下町	다운타운	centro	downtown	downtown		innenstadt	downtown	downtown				शहर	เมือง
pit	深坑	坑	ピット		foso	pit	lubang	hố	grube	fossa	fosse	çukur	яма	حفرة	गड्ढा	หลุม
rotten	腐爛的	爛		썩어	podrida	podre	busuk	thúi	verdorben	marce	pourris	çürük	rotten		सड़े	เน่า
paradise	天堂	天堂	パラダイス	파라다이스	paraiso	paraiso	firdaus	thiên	paradies	paradiso	paradis	cennet	рай	جنة	जन्नत	พาราไดซ์
fairy	仙女	神仙	フェアリー	페어리	hada	fada	peri	fee	feen	fata	féerique	peri	феи	جنية	परी	
comment	注解	評論	コメント	댓글	comentar	comentem	komen	luận	kommentieren	commento	commentaire	yorumda	комментировать	التعليق	टिप्पणी	หมายเหตุ
frame	框	幀	フレーム	액자	bastidor	moldura	bingkai	khung	rahmen	fotogramma	ossature	çerçevesi	рамку	الاطار	फ्रेम	เฟรม
knight	騎士	騎士	騎士	기사	caballero	cavaleiro	ksatria		springer	cavaliere	chevalier	şövalye	найт	فارس	नाईट	ไนท์
shelter	庇護所	避難所	シェルター	쉼터	refugios	abrigo	penampungan	shelter	unterschlupf	riparo	abris	barınak	укрытие		आश्रय	ที่พัก
prevent	預防	防止		방지	previene	evitar	mencegah	ngăn	verhüten	prevenire	empêcher	önlemek	предотвращать	منع		ป้องกัน
monk	修道士	僧侶	モンク	몽크	monje	monge	biksu	monk	mönch	monaco	moine	keşiş	монах	الراهب	भिक्षु	บวช
laundry	洗衣店	洗衣	洗濯	빨래	colada	lavandaria	binatu	giặt	wäsche	lavanderia	buanderie	çamaşır	прачечная	مغسلة		ซักรีด
lousy	污穢的				pésimo	péssimo				schifosi					भद्दा	
fence	圍牆	籬笆	フェンス	담장	valla	vedação	pagar	rào	zaun	staccionata	clôtures	çit	забор	السياج	बाड़	รั้ว
sink	藏垢的場所	水槽	流し	싱크로	fregadero	pia	muara	cạn	waschbecken	affondare	évier	batar	раковине	حوض	सिंक	อ่างล้างหน้า
reveal	露出	揭露			revelar	revelar	pengungkapan	lộ	zeigen	rivelare	dévoiler	ortaya		تكشف	प्रकट	เผย
intelligent	聰明的		知能	지능형	inteligentes	inteligentes	cerdas		intelligente	intelligenti	intelligente	zeki	умный	ذكي	समझदार	
impact	衝擊	撞擊	インパクト	영향	repercusión	impacte	berdampak		auswirkung	impatto	incidence	çarpışma	эффект	الاثر	प्रभाव	
relief	減輕	救濟	レリーフ		socorro	alívio	lega		erleichterung	sollievo	soulagé	rahatlık	облегчение	الاغاثة	रिलीफ	บรรเทา
circus	馬戲團	馬戲團	サーカス	서커스	circo	circo	sirkus	xiếc	zirkus	circo	cirque	sirk	цирк	السيرك	सर्कस	
occasion	場合	場合		행사	ocasión	ocasião	kesempatan	dịp	anlass	occasione	occasion	fırsat		مناسبة	अवसर	
ad	廣告															
signature	籤字	簽名	署名	서명	firma	assinatura	tandatangan	ký	signatur	firma	signature	imza	подпись	توقيع	हस्ताक्षर	
complain	抱怨	抱怨		불평	quejarme	reclamar	mengeluh	than	beschwerde	lamentati	plaindre		жаловаться		शिकायत	บ่น
monitor	監督器	監視器	モニター	모니터	monitorear	monitorar	pantau		bildschirm	monitorare	moniteurs	ekran	монитор	الشاشة		จอภาพ
pat	輕拍	pat	パット		pat	pat	tepuk	vỗ	pat	pat	pat	pat	пэт	بات	पैट	แพท
yell	叫喊	喊	エール	yell	gritar	grita	teriak		schrei			bağır			चिल्लाते	ตะโกน
resist	抵抗	抵制		저항	resiste	resiste		cưỡng	widerstand	resistere	résistent	direnme	сопротивляться			ขัดขืน
fantasy	幻想	幻想	ファンタジー	판타지	fantasia	fantasia	fantasi	fantasy	fantasien	fantasia	imaginaire	fantazi	фантазия	الخيال	काल्पनिक	จินตนาการ
passport	護照	護照	パスポート	여권	pasaporte	passaporte	paspor		pässe	passaporti	passeport	pasaportu	паспорт	الجواز	पासपोर्ट	หนังสือเดินทาง
pitch	程度	投	ピッチ	피치	brea	arremesso	lapangan	pitch	spielfeld	piazzola	lancer	atış	подача	الملعب	पिच	
hammer	錘	錘	ハンマー	망치	martillo	martelo	palu	búa	hammer	martello	marteaux	çekiç	молоток	هامر	हथौड़ा	ค้อน
charm	吸引力	魅力	チャーム	매력	encanto	charme	pesona	charm	charme	charme	charme	cazibesi	шарм		आकर्षण	เสน่ห์
helicopter	直升機	直升機	ヘリコプター	헬리콥터	helicóptero	helicóptero	helikopter	thăng	helikopter	elicottero	hélico	helikopter	вертолет	المروحية	हेलीकाप्टर	เฮลิคอปเตอร์
spin	旋轉	旋轉	スピン	스핀	girar	girar	berputar	quay	spin	spin	vrille	döndürme	вращение	سبين	स्पिन	หมุน
previous	早先的	先前		이전	anterior	anterior	sebelumnya	trước	frühere	precedente	précédentes	önceki	предыдущие	سابق	पिछले	
kit	裝備	kit	キット	키트	kit	estojo	kit	kit	kit	kit	kits	kiti	комплект	طقم	किट	คิคิ
beneath	在...下方								darunter			altında				
farewell	辭別	告別	別れ	작별	adiós	adeus	perpisahan		adieu	addio	adieu	elveda	прощание	وداع	विदाई	อำลา
represent	表現				representar	representem	mewakili		repräsentieren	rappresentare	représenter	temsil	представлять			
offense	犯罪		違反		ofensa	ofensa			beleidigung	offesa	offense	hücum			ठोकर	รุก
citizen	市民	市民	市民	시민	ciudadanas	cidadã	warga		bürger	cittadino	citoyenne	yurttaş	гражданин	مواطن	नागरिक	พลเมือง
clown	小醜	小丑	道化師	광대	payasos	palhaço	badut	hề	clowns	pagliaccio	guignol	palyaço	клоун	المهرج	जोकर	
snap	使突然中斷	折斷	スナップ	스냅	snap	snap	jepret	đứt	schnapp	snap	claquement	snap	snap	سناب	स्नैप	
humanity	人性	人性	人類	인류	humanidad	humanidade	kemanusiaan		menschlichkeit	umanità	humanité	insanlığı	человечество	الانسانية	इंसानियत	มนุษยชาติ
producer	生產者	製片人	プロデューサー	프로듀서	productores	produtora	produsen		produzent	produttore	producteur	üretici	производитель	المنتج	उत्पादक	
extreme	極端	極端	エクストリーム	극단	extrema	extremos	ekstrem	extreme	extrem	estrema	extrême	aşırı	крайней	المتطرف	चरम	สุดขีด
oxygen	氧	氧氣	酸素	산소	oxigeno	oxigénio	oksigen	ôxi	sauerstoff	ossigeno	oxygène	oksijen	кислорода	الاكسجين	आक्सीजन	ออกซิเจน
gene	基因	基因	遺伝子	유전자	gen	genes	jeni	gien	gen	gene	gènes	gen	ген	الجين	जीन	ยีน
scientific	科學的	科學		과학	científicas	científico	ilmiah		wissenschaftliche	scientifico	scientifiques	bilimsel	научный	علمية	वैज्ञानिक	วิทยาศาสตร์
rocket	火箭	火箭	ロケット	로켓	cohete	foguetão	roket	tiễn	rakete	razzi	roquettes	roketi	ракета	صاروخ	प्रक्षेपास्त्र	จรวด
stubborn	頑固的	頑固	頑固	고집	testarudo	teimoso			stur	testarda	borné	inatçı	упрямый	عنيدة	जिद्दी	ดื้อ
intense	非常的	激烈	激しい	강렬하게	intensos	intensa	intens		intensive	intensa	intenses	şiddetli	интенсивных	مكثفة	तीव्र	
invitation	邀請	邀請	招聘	초대	invitación	convite	undangan	mời	ausschreibung	invito	invitation	davet	приглашение	دعوة	निमंत्रण	เชิญ
procedure	程式		プロシージャ	절차	procedimiento	procedimento	prosedur		vorgehensweise	procedura	procédure	prosedür	процедура	الاجراء	कार्यविधि	กระบวนการ
absolute	絕對的	絕對		절대	absolutas	absoluta	mutlak		absolut	assoluta	absolue	mutlak	абсолютной	المطلق	निरपेक्ष	ค่าสัมบูรณ์
investigate	調查	調查			investigar	investigar	menyelidiki		ermitteln	investigare	enquêter		расследовать			สืบสวน
tragedy	悲劇	慘案	悲劇	비극	tragedia	tragédia	tragedi		tragödien	tragedie	tragédies	trajedi	трагедии		त्रासदी	โศกนาฏกรรม
stable	馬房	穩定	安定	안정화	estables	estável	stabil		stabil	stabili	stabilité	istikrarlı	стабильно	مستقر		เสถียรภาพ
capture	抓取	擷取	キャプチャー	캡쳐	capturan	capturar	tangkap	bắt	erfassung	cattura	capturer	yakala	захват	اسر	कैप्चर	
bush	矮樹叢	布希	ブッシュ	부시	arbusto	mato	semak	bush	gebüsch	cespuglio	brousse	çalı	буш	بوش	बुश	บุช
meanwhile	其時	與此同時	その間		entretanto	entretanto			unterdessen	intanto	entretemps					
chop	肋條肉		チョップ	chop	chuleta	chop	chop	bửa	hopp	chop	chop	chop	чоп		काटना	สับ
engagement	諾言	互動	婚約	약혼	interacción	noivado	keterlibatan		interaktion	interazioni	fiançailles	nişan	вовлечение	الارتباط	सहभागिता	
scale	刻度	比例尺	スケール	스케일	balanza	balança	timbang	phóng	waage	scala	echelle	ölçeği	масштаб	مقياس	पैमाना	
transport	運輸	運輸	輸送	교통수단	transportes	transportes	transportasi		transportwesen	trasporti	transports	taşıt	транспорт	المواصلات	परिवहन	ขนส่ง
lightning	閃電	閃電	ライトニング	라이트닝	relámpago	relâmpago	kilat	sét	blitze	lampo	éclairs	yıldırım	молния	برق	बिजली	ฟ้าผ่า
chamber	室				recámara	câmara	kamar	vẹn	saal			oda	камера		चैंबर	
romance	冒險故事	浪漫	ロマンス	연애	romanticismo	romance	percintaan	romance	romantisches	romanticismo	romantisme	romantizm	романтика	رومانسية	रोमांस	
drill	鑽孔機	演習	ドリル	드릴	taladro	perfurar	bor	khoan	bohrer	trapano	foreuse	matkap			ड्रिल	สว่าน
loyalty	忠貞	忠心		충성	fidelidad	fidelidade	loyalitas		treue	lealtà	fidélisation	sadakati	верность	الاخلاص	वफादारी	
junk	垃圾		ジャンク	쓰레기	basura	tralha	sampah	phế	schrott	cianfrusaglie		döküntü	хлам	خردة	जंक	ขยะ
surgeon	外科醫生		外科医	외과의사	cirujana	cirurgião			chirurg	chirurgo	chirurgien	cerrah	хирург	جراح	सर्जन	ศัลยแพทย์
jazz	爵士樂	爵士樂	ジャズ	재즈	jazz	jazz	jazz	jazz	jazz	jazz	jazz	caz	джаз	جاز	जैज़	แจ๊ซ
remote	遙遠的	偏遠	リモート	리모콘	remota	remota	remot		ferne	remota	distants	kumanda	дистанционное	بعيد	दूरस्थ	รีโมท
strategy	戰略		戦略	전략	estrategia	estratégia	strategi		strategie	strategia	stratégie	strateji	стратегия	استراتيجية	कार्यनीति	ยุทธศาสตร์
powder	粉	粉	粉末	가루	pólvora	pó	bubuk	bột	puder	polveri	poudre	toz	порошок	بودرة	पाउडर	แป้ง
fort	堡壘	堡	フォート	포트	fortaleza	forte	benteng	fort	festung	fortezza	fort	kale	форт	حصن	फोर्ट	
alley	小路	小巷	裏通り	골목길	callejón	beco	gang	ngõ	seitenstraße	vicolo	allée	sokak	переулке	الزقاق		ซอย
pole	波蘭人	竿			polo	pólo	kutub	cực	stange	palo	pôle	direk	столб	قطب	ध्रुव	เสา
scientist	科學家	科學家		과학자	científico	cientista	ilmuwan		informatiker	scienziato	scientifique	bilimadamı	учёный	عالم	वैज्ञानिक	
fighter	鬥士	拳手	ファイター	전투기	peleador	lutador	petarung		kämpfer	combattente	chasseur	savaşçı	боец	مقاتلة	लड़ाकू	
blade	葉片	刀鋒	刃物	블레이드	hoja	lâmina	blade	blade	klinge	lama	lame	bıçak	лезвие	بليد	ब्लेड	
jet	噴射流	噴射	ジェット機	제트	chorro	jato	jie	jet	jet	getto	jet	jet	jet	جيت	जेट	เจ็ต
liberty	自由	自由	リバティ	리버티	libertad	liberdade	kebebasan	liberty	freiheit	libertà	liberté	özgürlük	свобода		लिबर्टी	เสรีภาพ
moral	道德	道義		도덕	moraleja	morais	akhlak	đạo	moralischer	morale	morale	manevi	моральная	اخلاقي	नैतिक	คุณธรรม
award	獎品	授予	受賞		laudo	prémio	penghargaan		ausgezeichnet	aggiudicazione	récompense	ödül	премия	الجائزة	अवार्ड	รางวัล
grief	傷心	悲痛	悲しみ	슬픔	pena	desgosto	kesedihan		kummer		deuil	keder	скорбь	الحزن	रंज	
intention	意圖	意圖			intencion	intenções	niat	intention	absicht	intenzione	intention	niyet	намерение	نية	इरादा	
divine	神的				divino	divino	ilahi	liêng	göttlichen	divino	divin	ilahi	божественная	الالهي	दिव्य	
opera	歌劇	歌劇	オペラ	오페라	ópera	ópera	opera	opera	oper	opera	opéra	opera	опера	اوبرا	ओपेरा	เปร่า
objection	異議	反對	異議		protesto	protesto	keberatan		einwände	obiezione	récusation	itiraz	протестую	الاعتراض	आपत्ति	ค้าน
resistance	抵抗力	阻力	抵抗	저항운동	resistencias	resistências	perlawanan	vây	widerstände	resistenza	résistance	direnç	сопротивления	مقاومة	प्रतिरोध	
tend	走向			경향	tienden		cenderung		tendenziell	tendono	tendent			تميل		
tap	輕打		蛇口	누르세요	toca	toca	ketuk	nhấn	tippen	tocca	appuyez	musluk		اضغط		แท็ป
global	通用的	全球	グローバル	글로벌	mundial	globais	global		globalen	globali	mondiale	evrensel	глобальные	عالمي	वैश्विक	โกลบอล
bitter	苦的	苦苦	苦い		amargado	amargo	pahit	đắng	bittere	amaro	amertume	acıdır	горько	مرارة	कड़वी	ขื่นขม
tent	帳篷	帳篷	テント	텐트	tienda	barraca	tenda	lều	zelte	tenda	tente	çadır	палатку	الخيمة	तम्बू	เต็นท์
connect	連接	連線	コネクト	연결	conecta	conecte	sambung		verbindung	connect	connecter	bağla	связать	ربط	कनेक्ट	
salary	薪水	薪水	給料	급여	sueldos	salário	gaji	lương	lohn	retribuzione	salaire	ücret	оклады	مرتبات	वेतन	
disturb	擾亂				molestar	perturbar	ganggu		stören	disturbare	déranger		беспокоить			รบกวน
possession	擁有	持有	占有	소지	posesión	posse	kerasukan		besitzes	possessione	possession	bulundurma	хранение	حيازة	कब्जे	
profit	利潤	盈利	営利	이익	ganancia	lucro	laba		gewinne	guadagno	bénéfice	kâr	прибыль	ارباح	लाभ	กำไร
colleague	同事	同事	同僚	동료	colega	colega	kolega		kollegin	collega	confrère	meslektaş	коллега	زميل	सहयोगी	
insult	侮辱	污辱	侮蔑	모욕을	insulto	insulto	penghinaan	xúc	beleidigung	insulto	insulter	hakaret	оскорбление	الاهانة	अपमान	ดูถูก
heal	痊愈	治癒	治る	낫다	sanar	curar	menyembuhkan		heilung	guarire	guérir		исцелить	شفاء	चंगा	เยียวยา
honeymoon	蜜月	蜜月	新婚旅行	신혼여행			honeymoon	honeymoon	flitterwochen			balayı	медовый		हनीमून	
appeal	懇求	上訴	アピール	항소	llamamiento	contestação	banding		berufung	appello	pourvoi	temyize	обжаловать	النداء	अपील	อุทธรณ์
critical	批評的	危急	クリティカル	크리티컬	crítico	críticas	kritis		kritischen	critiche	critique	kritik	критическая	حرجة	आलोचनात्मक	วิกฤติ
crane	鶴	起重機	クレーン	두루미	grúa	guindaste	bangau	hạc	kräne	gru	grue	turna	крейн	الرافعة	सारस	เครน
enormous	巨大的			어마어마한	enormes	enormes			gewaltig	enormi	énormes	devasa	огромные		प्रचुर	
raw	擦傷處	原始	raw	raw	crudos	crua	mentah	thô	roh	crudo	cru	çiğ	сырой	الخام	कच्चा	ดิบ
muscle	肌肉	肌	マッスル	근육	músculo	músculos	berotot	muscle	muskel	muscoli	musculaire	kas	мускулы	العضلات	पेशी	กล้าม
tense	緊張的		緊張		tensa	tensa	tegang		angespannt	tesa	tendu	gergin	напряженной	متوترة	काल	
assignment	分配	委派	譲渡	할당	asignación	cessão	penetapan		abtretung	incarico	affectation	atama	задание	الانتداب	असाइनमेंट	
comedy	喜劇	喜劇	喜劇	코미디	comedia	comédia	komedi	hài	komödie	commedia	comédie	komedi	комедии	الكوميديا	हास्य	ตลก
stroke	筆劃	中風	ストローク	뇌졸중	golpe	derrame	sapuan	cú	takt	ictus	attaque	felç	инсульт	سكتة	स्ट्रोक	
facility	容易	設施	施設	시설		facilidade	fasilitas				facilité	tesis		منشاة	सुविधा	สถาน
appropriate	適當的	適當			apropiada	adequado			angemessene	appropriato	approprié	uygun	соответствующих		उपयुक्त	
remarkable	不平常的		著しい		notable	notável			bemerkenswerten	notevole	remarquables	fevkalade	замечательный		उल्लेखनीय	
motor	馬達	馬達	モーター	모터	motora	motor	motor	motor	kraftfahrzeuge	motore	moteur	motor	мотор	المحرك	मोटर	มอเตอร์
ambassador	大使		大使	대사	embajadora	embaixadora	duta	sứ	botschafter	ambasciatore	ambassadeur	büyükelçi	посла	السفيرة	राजदूत	ทูต
pile	堆	堆	パイル		pila	pilha	tumpukan	đống	ablage	pila	tas	yığın	кучу	الكومة		กอง
magnificent	華麗的	華麗	雄大		magnifica	magníficos	megah		herrliche	magnifica	magnifique		великолепный		भव्य	
superior	長者	優越			superiores	superiores	unggul		vorgesetzter	superiori	supérieurs	üstünlük	высшего	متفوق	सुपीरियर	อธิการ
wicked	壞的	邪惡	ウィック	사악한	perversa	perversa	fasik	ác	böse	malvagio	méchant	kötü	злой	شرير	दुष्ट	
native	本地人	原生	ネイティブ	네이티브	nativas	nativas	native	native	muttersprache	nativi	indigènes	yerli	родной		नेटिव	
multiple	倍數	多重	倍数	다중	múltiple	múltiplas	kelipatan	nhiều	vielfachen	multipli	multiples	çoklu	несколько	المتعددة	मल्टीपल	หลายๆ
cable	電纜	有線	電線	케이블	telegrama	cabo	kabel	cáp	kabel	cavo	câbles	kablo	кабельное	كيبل	केबल	เคเบิล
shortly	不久		まもなく													
buzz	嗡嗡聲		バズ		buzz	buzz	buzz	buzz	buzz	brusio	bourdonnement	buzz	кайф	بز	अफ़वाह	บัซ
chin	下巴	下巴	あご		barbilla	queixo	dagu	cằm	kinn	mento	menton	çene	подбородок	الذقن	चिन	ชิน
anxious	憂慮的	焦急	不安		ansiosa	ansiosas	cemas		ängstlich	ansioso	angoissé	endişeli	тревожный		चिंतित	กระวนกระวาย
structure	結構	結構	構造	구조물	estructura	estrutura	struktur		strukturen	struttura	structure	yapısı	структура	الهيكل	संरचना	โครงสร้าง
squeeze	緊握	擠	スクイーズ	짜장면	exprimir	aperte	remas	vắt	abdrücken	strizza	serrer	sık			निचोड़	บีบ
magical	魔術的	神奇	マジカル	마법	mágicos	mágicos	ajaib		magischen	magici	magiques	sihirli	волшебный	سحري	जादुई	ขลัง
admire	贊美		賞賛		admiro	admiro	kagumi		bewundere	ammirate	admirer		восхищаться			ชื่นชม
entry	登錄	入境	エントリー	항목	entrada	entrada	entri	mục	eintragung	ingresso	entrée	giriş	въезд	الدخول	एन्ट्री	รายการ
injury	傷害	損傷	怪我	부상	lesión	lesões	cedera		verletzte	lesione	préjudice	sakatlık	ранение	الاصابة	चोट	
battery	電池	電池	電池	전지현	pila	pilha	baterai	pháo	batterie	batterie	batterie	batarya	аккумулятор	البطارية	बैटरी	แบตเตอรี่
dessert	餐後甜點	甜點	デザート	후식	postres	sobremesa	dessert		nachtisch	dolce	dessert	tatlı	десерт	الحلوى	मिठाई	
motel	汽車旅館	汽車旅館	モーテル	모텔	moteles	motel	motel		motel	motel	motel	otel	мотель	موتيل	मोटल	
cinema	電影院	電影院	映画	시네마	cine	cinemas	bioskop		kino	cinema	cinémas	sinema	кинотеатр	سينما	सिनेमा	
fond	喜歡的								gern					مولعة	शौकीन	
reception	接待	接待	レセプション	접수	recibimiento	recepção	penerimaan		empfang	ricezione	réception	karşılama	прием	استقبال	अभिनंदन	
statue	以雕像裝飾	雕像	彫像	동상	estatua	estátua	patung	tượng	denkmal	statua	statue	heykel	статуя	تمثال	प्रतिमा	อนุสาวรีย์
brick	磚塊	磚頭	レンガ	벽돌	ladrillos	tijolo	bata	gạch	ziegel	mattone	briques	tuğla	кирпич	طوب	ईंट	
abandon	放棄				abandone	abandone			aufgeben	abbandonate	abandonner	terk	бросить		लापरवाही	สละ
concept	觀念	構想	概念	컨셉	concepto	conceito	konsep	concept	konzeption	nozione	concept	kavram	понятие	المفهوم	अवधारणा	แนวคิด
pill	藥丸	藥片	錠剤	알약	píldora	comprimido	pil	pil	pille	pillola	pilules	hap	таблетки	الحبة	गोली	เม็ด
mall	林蔭路	商場	モール	쇼핑몰	mall	shopping	mal	mall	einkaufszentrum	mall	mall	avm	mall	مول		มอลล์
complaint	訴苦	投訴	苦情	불만	queja	reclamação	pengaduan		beschwerde	reclamo	réclamation	şikâyet	жалоба	الشكوى	शिकायत	
bucket	桶	水桶	バケット	버킷	cubo	balde	ember	xô	schaufel	secchio	godet	kova	ведро	دلو	बाल्टी	ถัง
foundation	基礎	基金會	財団	파운데이션	fundación	fundações	fondasi	quỹ	gründung	fondazione	fondement	temel	фонд	الاساس	फाउंडेशन	รากฐาน
labor	勞動	勞動	分娩	노동	parto	labor	buruh		wehen	travaglio		emekçi	труда	المخاض	श्रमिक	แรงงาน
log	記錄	日誌	ログ	로그	troncos	log	log	log	protokoll	registro	bûche	kütük	журнал	سجل		
polish	波蘭的			폴란드어	polaca	polonês	semir	polish	polnisch	polacca	polonaise	polonyalı	польская	البولندية	पालिश	โปแลนด์
satellite	人造衛星	衛星	サテライト	인공위성	satélite	satélite	satelit		satellit	satellitare	satellite	uydu	спутниковых	ساتل	उपग्रहों	ดาวเทียม
privacy	隱私	隱私	プライバシー	프라이버시	privacidad	privacidade	privasi		privatsphäre	riservatezza	intimité	gizlilik	конфиденциальности	خصوصية	गोपनीयता	
barn	谷倉	穀倉	バーン	헛간	granero	celeiro	gudang	thóc	scheune	fienile	grange	ambar	сарае	حظيرة	खलिहान	ยุ้ง
wisdom	智慧	智慧	知恵	지혜	sabiduria	sabedoria	hikmat	wisdom	klugheit	saggezza	sagesse	hikmet	мудрости	الحكمة	अकल	ภูมิปัญญา
budget	預算	預算	予算	예산	presupuestos	orçamento	anggaran		haushalt	bilancio	budgétaire	bütçe	бюджет	ميزانية	बजट	งบ
temporary	暫時的			임시	temporales	temporários	temporer		temporäre	temporaneamente	provisoire	geçici	временный	مؤقتا	अस्थायी	ชั่วคราว
plot	小塊土地	密謀	プロット	플롯	trama	trama	alur		grundstück	trama	complot	komplo	заговор	مؤامرة	प्लाट	พล็อต
proposal	提議	提議	提案	제안	propuesta	proposta	usul		vorschlag	proposta	proposition	öneri	предложение	الاقتراح	प्रस्ताव	
blessing	祝福	祝福	祝福	축복	bendición	bênção	berkah	blessing	segnen	benedizione	bénédiction	lütuf	благословение	نعمة	वरदान	อวยพร
rage	憤怒	怒	レイジ	분노	rabia	fúria	kemarahan		wütend	rabbia	fureur	öfke	гнев		क्रोध	
twist	一扭	扭	ひねり	트위스트	giro	torção	twist	xoắn	drehung	twist	torsion	twist	твист	تويست	मरोड़	บิด
leak	漏洞	漏	漏れ	누출	filtración	vazamento	bocor	lens	austreten	perdita	fuite	sızıntı	утечка	التسريب	रिसाव	รั่ว
inner	內部的	內心	内側	내부	interior	interior	batin	nội	inneres	interno		içsel	внутренней	الداخلية	भीतरी	ภายใน
humor	幽默	幽默	ユーモア	유머	humor	humor	humor	hài	laune	umorismo	humour	espri	юмор	الفكاهة	ह्यूमर	ขัน
creative	有創造力的	創作	クリエイティブ	크리에이티브	creativa	criativo	kreatif		kreativ	creativi	créatifs	yaratıcı	творческих	الابداعية	क्रिएटिव	
various	不同的				varios	vários	bermacam		verschieden	varie	divers	çeşitli	различных	شتى	विभिन्न	
dive	潛水	俯衝	潜る	다이빙	picado	mergulhar	menyelam	lặn	eintauchen	tuffo	plonger	dal	погружение	الغوص	गोता	
radar	雷達	雷達	レーダー	레이더	radares	radares	radar	rađa	radar	radar	radars	radar	радар	رادار	रडार	เรดาร์
vast	巨大的	遼闊			vasto	vasto			riesig	vasta	vastes	engin		الواسعة	विशाल	
pump	抽水機	泵	ポンプ	펌프	bomba	bomba	pompa	bơm	pumpe	pompa	pompe	pompa	насос	المضخة	पम्प	ปั๊ม
counter	計算器	櫃台	カウンタ	카운터	contrarrestar	balcão	loket		schalter	contatore	compteur	tezgah	счетчик	العداد	काउंटर	เคาน์เตอร์
sack	麻布袋	麻袋		자루	saco	saco	karung	bao	plünderung	sacca	sack	çuval	мешок	كيس	बोरी	กระสอบ
achieve	完成	實現		달성	lograr	alcançar	raih	đạt	erzielen		réaliser	başarmak	достигнуть	تحقيقه		บรรลุ
nest	巢	窩		둥지	nido	ninho	sarang	tổ	nest	nidi	nids	yuva	гнездо	عش	घोसला	รัง
palm	手掌	棕櫚	手のひら	손바닥	palmera	palma	tuak	sên	palme	palmo	palme	palmiye	палм	النخيل	हथेली	ฝ่ามือ
constant	常數	常數	定数	상수	constante	constante	konstanta	hằng	konstante	costante	constante	sabit	постоянная		स्थिरांक	คงที่
analysis	分析	分析	分析	해석학	analisis	analise	analisa		analytik	analisi	analyses	analizi	анализа	التحليل	विश्लेषण	วิเคราะห์
solar	太陽的	太陽	ソーラー	태양광	solares	solares	surya	solar	solarenergie	solare	solaires	güneş	солнечной	شمسية	सौर	สุริยะ
advanced	在前的	先進	上級	고급	avanzado	avançados	maju	thiệp	erweitert	avanzato	avancés	ilerlemiş	расширенный	متقدم	विस्तृत	ก้าวหน้า
fund	基金	基金	ファンド	기금	fondos	fundo	dana	quỹ	fonds	fondo	fonds	fon	фонд	صندوق	फंड	กองทุน
web	網	網	ウェブ	웹툰	telaraña	teia	web	web	netz	web	enchaînement	ağ	веб	الشبكة	वेब	เว็บ
editor	編者	編輯	エディタ	편집기	redactor	editora	penyunting		editoren	editore	rédacteur	editör	редактора	محرر	संपादक	
whip	鞭子	鞭		채찍	látigo	chicote	cambuk	roi	peitsche	frusta	fouet	kırbaç	кнут	السوط	कोड़ा	แส้
temper	硬度	脾氣	気性	성질	temperamento	temperamento	marah		gemüt	tempra	tempérament	öfke	нрав			
horror	驚駭	恐怖	ホラー	공포	espanto	terror	horor		grauen	orrore	horreur	korku	ужас	الرعب	डरावना	
contrary	相反的				contrariamente	contrário	berlawanan		gegenteil	contrariamente	contrairement	tersine				
tragic	悲慘的	悲劇	悲惨	비극적	trágica	trágica	tragis		tragischer	tragica	tragique	trajik	трагический			สลด
delicate	細致優雅的	細膩		섬세한	delicadas	delicadas			zerbrechlich	delicata	délicate	narin			नाजुक	บอบบาง
regarding	關於															
permit	許可證	許可	許可証	허가	permitir	permitir	izin		erlauben	permesso	permis		разрешить	اسمح	परमिट	
nowadays	現在								heutzutage	oggigiorno		şimdilerde			आजकल	
technique	技巧	技術	テクニック	기법	tecnica	técnica	teknik		techniken	tecnica	technique	tekniği	техника	تقنية	तकनीक	เทคนิค
wagon	四輪馬車		ワゴン	마차	vagón	vagão	gerobak		kombi	carri	chariot	vagon	вагон		वैगन	
promotion	晉級	推廣	プロモーション	홍보	ascensos	promoção	promosi		beförderung	promozioni	promotion	tanıtımı	поощрения	الترويج	प्रचार	โปรโมท
permanent	永久的	永久	パーマネント	영구적	permanente	permanente	permanen		permanente	permanente	permanente	daimi	постоянная	دائم	स्थायी	ถาวร
interfere	妨礙				interfiere	interferir			beeinträchtigen	interferire	interfèrent		вмешиваться			
avenue	大街	大街	アベニュー	애비뉴	avenida	avenida	avenue	avenue	allee	viale	avenue	bulvarı	проспект		एवेन्यू	
investment	投資	投資	投資	투자	inversion	investimento	investasi		kapitalanlagen	investimento	investissement	yatırım	капиталовложения	للاستثمار	निवेश	ลงทุน
tag	標籤	標記	タグ	태그	etiqueta	marcar	tanda	thẻ	markieren	tag	étiquette	etiketle	метки	تاغ	टैग	แท็ก
ash	灰	灰	ash		cenizas	cinza	asy	tro	asche	cenere	frêne	kül	аш	الرماد	ऐश	แอช
leather	皮革	皮革	レザー	가죽	cuero	couros	kulit	da	lederwaren	cuoio	cuir	deri	кожа	الجلود	चमड़ा	หนัง
guardian	看守者	守護神	ガーディアン	수호	guardiana	guardiã	wali	guardian	hüter	custode	tuteur	muhafız	страж	الوصي	गार्जियन	
parade	遊行	遊行	パレード	퍼레이드	desfilar	parada	parade		umzug	parata	défilé		парад	موكب	परेड	แห่
halt	停止		停止	중지	alto				aufhalten	alt	halte			وقف		
steam	蒸汽	蒸氣	スチーム	증기	vapor	vapor	uap	lết	dampf	vapore	vapeur	buhar	пар	البخار	भाप	
pearl	珍珠	明珠	真珠	진주	perla	pérola	mutiara	trân	perlen	perle	perle	inci	жемчуг	اللؤلؤ	मोती	
priority	優先權	優先權		우선순위	prelación	prioridade	prioritas	ưu	prioritäten	priorità	priorité	öncelikli	приоритет	اولويات	प्राथमिकता	
boot	長靴	靴	ブート	부트	bota	bota	boot	boot	kofferraum	stivale	démarrer	bot			बूट	บูต
cherry	櫻桃	櫻桃	サクランボ	체리	cerezas	cereja	sakura	cherry	kirschen	ciliegio	cerisier	kiraz	черри	كرز	चेरी	
celebration	慶祝	慶典	祝賀会	축하	celebraciones	celebração	perayaan	lễ	feierlichkeiten	festeggiamenti	célébrations	kutlama	праздник	احتفال	उत्सव	ฉลอง
cattle	牛	牛	ウシ	가축	ganado	gado	sapi	bò	vieh	bovini	bovins	sığır	скот	ماش	ढोरों	ปศุสัตว์
fairly	美觀地				bastante			khá	ziemlich		équitablement		справедливо			
register	寄存器	註冊	原簿	레지스터	inscribirse	regista	daftarkan		registrieren	registrati	enregistrer	kayıt	зарегистрироваться	سجل	रजिस्टर	
spoil	戰利品	寵壞			estropear	mimar	memanjakan	tua	verderben	rovinare	gâte		испортить			เฉลย
candidate	候選人	候選人	候補者	후보	candidata	candidata	calon		kandidaten	candidati	candidats	aday	кандидат	المرشحة	उम्मीदवार	
explode	爆炸				explote	explodir	meledak	nổ	explodieren	esplodono	exploser		взорваться			
immediate	立即的	即時	即時	즉각	inmediato	imediatas	immediate	tức	sofort	immediati	immédiates		немедленно	الفوري	तात्कालिक	
hunger	飢餓	飢餓	飢え	굶주림	hambre	fome	kelaparan	đói	hungersnot	fame	faim	açlık	голод	الجوع	भूख	
combination	組合	組合	組み合わせ	조합	combinación	combinação	kombinasi		kombi	combinazione	combinaison	kombine	комбинации	مزيج	संयोजन	
severe	嚴格的	嚴重	重度		severas	severo	parah	nặng	schwer	severo	sévères	şiddetli	суровое		कठोर	รุนแรง
splendid	光亮的				espléndido	esplêndida			prächtig	splendido	splendide					
vital	生命的				vitales	vitais	vital	vital	lebenswichtige	vitale	vitales	yaşamsal	жизненно	حيوي		สำคัญ
retreat	休息寓所	退	退却	후퇴	retiro	retiro	retret		rückzug	ritirata	retraite		отступить	التراجع	रिट्रीट	
cart	二輪運貨馬車	手推車	カート	카트	carreta	carroça	keranjang		warenkorb	carretto	chariot	araba	корзину	العربة	कार्ट	เกวียน
nap	小睡	午睡	昼寝	낮잠	siesta	soneca			nap	pisolino	sieste	kestirmek		قيلولة	झपकी	งีบ
announce	宣布		アナウンス		anunciar	anunciar	mengumumkan		verkünden	annunciare	annoncent	anons	объявить	يعلن		
jewelry	珠寶	珠寶	ジュエリー	보석	joyería	joalharia	perhiasan	sỉ	schmuck	bigiotteria	bijouterie	takı	украшения	المجوهرات	आभूषण	อัญมณี
luggage	行李	行李	荷物	수하물	equipajes	bagagem	bagasi		gepäck	bagagli	bagages	bagaj	багаж		सामान	สัมภาระ
groom	馬夫	新郎	花婿	신랑	novio	noivo			bräutigam	sposo	groom	damat	жених	العريس	दूल्हा	
drown	淹死	淹死		익사	ahogar	afogar	tenggelamkan	đuối	ertränken	affogare	noyer	boğulmak	утонуть		डुबो	
wreck	失事	殘骸			naufragio	naufrágio			wrack	relitto	épave	enkaza	крушение		रेक	ซาก
approve	贊同	核准	承認	승인	apruebe	aprovar	setujui		genehmigt	approva	approuve	onayla	утвердить		स्वीकृति	อนุมัติ
spiritual	精神上的	靈性	スピリチュアル	정신적	espirituales	espiritual	rohani	linh	spirituellen	spirituali	spirituelle	manevi	духовные	روحاني	आध्यात्मिक	
electronic	電子的	電子	エレクトロニック	전자	electrónicos	electrónico	elektronika		elektronischen	elettronico	électroniques	elektron	электронная	الالكتروني	इलेक्ट्रानिक	อิเล็กทรอนิกส์
overnight	前一天晚上	通宵	一泊	하룻밤			semalaman	overnight	übernachtung	pernottamento						
republic	共和國	共和國	共和制	공화국	republica	república	republik		republik	repubblica	république	cumhuriyet	республика	الجمهورية	गणराज्य	สาธารณรัฐ
bait	餌	魚餌	ベイト	미끼	cebo	isco	umpan	mồi	köder	esca	appâts	yem	приманку	طعم	चारा	
dignity	尊嚴	尊嚴	威厳	위엄	dignidad	dignidade	bermartabat		menschenwürde	dignità	dignité	asalet	достоинства	كرامة	गरिमा	ศักดิ์ศรี
lean	瘦肉	瘦			magra	magra	bersandar	gầy	schlanke	snello	maigre	zayıf			दुबला	เพรียว
gossip	閒聊	流言	ゴシップ		chismosa	fofocas	gosip	gossip	gerede	pettegolezzi	ragots	dedikoducu	слухи	ثرثرة	गपशप	
economy	經濟	經濟	経済	경제	economia	economia	perekonomian		wirtschaft	economia	économie	ekonomisi	экономия	اقتصاد	अर्थव्यवस्था	เศรษฐกิจ
impress	印象	打動	impress	감동	impresionar	impressionar	terkesan		beeindrucken	impressionare	épater	etkilemek			प्रभावित	
bump	撞擊		バンプ	bump	bache		benjolan	bump	beule		bosse	bump	шишка	عثرة		ตุ่ม
mankind	人類		人類	인류		humanidade			menschheit	umanità		insanlık	человечество	البشرية		
vessel	船	船隻	船舶	선박	recipiente	recipiente	kapal		gefäß	nave	récipient	gemi	судно	وعاء	पोत	ภาชนะ
stare	注視	凝視	凝視				tatapan		starren		stare		взгляд	التحديق	फटी	จ้อง
hut	小屋		小屋		cabaña	cabana	pondok	lều	baracke	capanna	cabane	kulübe	хижине	الكوخ	झोपड़ी	
announcement	公告	公告	告知	발표	anuncio	anuncio	pengumuman		bekanntmachung	annuncio	annonce	duyuru	объявление	الاعلان	घोषणा	ประกาศ
mob	暴民	暴徒	暴徒		mafia	turba	mafia	mafia	mafia	mafia	mafia	mafya	мафия	الغوغاء		มาเฟีย
cotton	棉花	棉花	木綿		algodón	algodão	katun	bông	baumwolle	cotone	coton	pamuklu	хлопок	قطن	सूत	สายไหม
deposit	存款	保證金	預金	보증금	deposito	deposito	deposito	deposit	ablagerung	deposito	dépôt	yatır		وديعة	जमा	มัดจำ
advise	勸告		助言	충고	asesorar	aconselhar		khuyên	beraten	consigliare	conseillez		консультировать		सलाह	
lecture	演講	講課	講義	강의	conferencia	palestras	kuliah		vortrag		conférence	konferans	лекции	المحاضرة	व्याख्यान	บรรยาย
skinny	似皮的	瘦	スキニー		flaca	magra	kurus	mỏng	dünn	smilzo	maigre	cılız	тощий	نحيف	पतले	ผอม
assistance	協助	協助	援助	원조	asistencia	assistência	bantuan		hilfeleistung	assistenza	assistance	yardım	помощь	المساعدات	सहायता	
determine	決定				determinar	determinar	menentukan		bestimmen	determinano	déterminer		определить			
elsewhere	在別處								anderweitig	altrove	ailleurs					
practical	實際的	實用		실무	práctico	prática	praktis		praktisches	pratici	pratique	pratik	практических	العملي	व्यावहारिक	ปฏิบัติ
beam	橫梁	梁	ビーム		haz	feixe	balok	beam	strahl	fascio	poutre	işın	луч	شعاع	बीम	คาน
carpet	地毯	地毯	カーペット	카펫	alfombra	carpete	permadani	chăn	teppich	tappeti	moquette	halı	ковёр	السجاد	कारपेट	พรม
rely	信賴						andalkan						полагаться			พึ่งพา
shave	修面	刮鬍子		면도	afeitado	raspa	mencukur	cạo	rasiert	rasatura	rasage	tıraş		يحلق	शेव	โกน
toss	投擲	擲						toss	werfen							โยน
acid	酸	酸			ácidos	ácidos	asam	axit	säuren	acidi	acide	asit	кислота	حمض	अम्ल	กรด
inn	旅館	客棧	宿屋	여관	posada	estalagem	penginapan	inn	gasthof	locanda	inn	inn	инн	نزل	सराय	
react	起反應	反應	リアクション	공감	reacciona	reagir	reaksi		reaktion	reagire	réagis	tepki	реагировать	تتفاعل	प्रतिक्रिया	โต้ตอบ
protest	抗議	抗議	抗議	시위	protestas	protesto	protes		protestiere	proteste	protestation	protesto	протеста	احتجاج	विरोध	ประท้วง
misery	痛苦	苦難		misery	miseria	miséria	kesengsaraan	khổ	unglück	miseria	malheur	sefalet	страданий	البؤس	कष्ट	
harsh	粗糙的	苛刻	厳しい		áspero	dura		phũ	harten	duro	dure	sert	суровый	قاسية	हर्ष	
communicate	顯露	溝通	コミュニケーション	소통	comunicarse	comuniquem	berkomunikasi		kommunizieren	comunica	communiquer		общаться	التواصل		สื่อสาร
faithful	忠實的	忠誠	忠実		fieles	fieis	setia		treue	fedele	fidèle	sadık	верующие	مخلص	ईमानवालों	ศรัทธา
flame	火焰	火焰		불꽃	llamas	chama	nyala	lửa	flamme	fiamma	flamme	alev	пламя	لهب	लौ	ไฟ
medal	獎牌	獎章	メダル	메달	medalla	medalha	medali		medaille	medaglia	médaille	madalya	медаль	وسام	मैडल	
photographer	攝影師	攝影師		사진사	fotógrafa	fotógrafa	fotografer		fotografin	fotografo	photographe	fotoğrafçı	фотограф	المصور	फोटोग्राफर	
silk	絲	蠶絲	シルク	명주	seda	seda	sutera	lụa	seide	seta	soie	ipek	шелк	سيلك	सिल्क	
bin	容器	斌	bin		bin	bin	bin	bin	bin	bidone	poubelle	bin	бин	بن	बिन	บิน
gum	樹膠	膠	歯茎	잇몸	chicles	pastilha	gusi	gum	kaugummi	gomma	gomme	sakız		العلكة	गम	ฝรั่ง
content	內容	內容	コンテンツ	콘텐츠	contenido	conteúdos	isi	dung	inhalt	contenuti	contenu	içeriğe	содержимое	محتوى	विषयवस्तु	เนื้อหา
era	時代		時代	시대		eei	zaman	era	ära	era	eer	çağ	эпоха	عصر		ศักราช
ton	噸	噸	トン		tonelada	tonelada	ton	tấn	tonne	tonnellata	tonne	ton	тонну	طن		ตัน
swell	增大		うねり		oleaje	inchar	membengkak	swell	prima		houle					บวม
feast	宴會	宴會	ごちそう		banquete	festim	pesta	tiệc	fest	banchetto	festin	ziyafet	праздник	وليمة		ฉลอง
application	應用	申請	出願	애플리케이션	aplicacion	aplicativo	lamaran		bewerbung	applicazione	candidature	uygulama	применения	الطلب	एप्लिकेशन	แอพพลิเคชัน
profession	職業	職業	職業	직업	profesión	profissão	profesi	nghề	berufe	professione	métier	meslek	профессия	المهنة	वृत्ति	อาชีพ
scout	守候	童軍	スカウト	스카웃	explorador	escoteiro	pramuka	scout	späher	esploratore	éclaireur	izci	скаут	كشاف	स्काउट	
keen	鋒利的		キーン		keen	keen	keen		eifrig	keen	keen	keen	кин			คีน
aggressive	侵略的	咄咄逼人		공격적	agresivos	agressiva	agresif		aggressiver	aggressivo	agressif	agresif	агрессивные	عدواني	आक्रामक	ก้าวร้าว
significant	重要的				significativos	significativos	signifikan		bedeutende	significative	significative	önemli	существенное			สำคัญ
visual	視覺的	視覺	ビジュアル	시각	visuales	visuais	visual	visual	visueller	visivo	visuelle	görsel	визуальный	بصري	दृष्टि	
embassy	大使館	大使館	大使館	대사관	embajada	embaixada	kbri		botschaften	ambasciata	ambassade	büyükelçiliği	посольства	سفارة	दूतावास	
cabinet	櫥櫃	內閣	内閣	내각	armario	armário	lemari	tủ	schrank	armadietto	armoire	kabine	кабинет	الوزارة	मंत्रिमंडल	ตู้
fame	名望	名望	名声	명성	fama	fama	ketenaran	fame	bekanntheit	fama	célébrité	şöhret	известность	الشهرة	प्रसिद्धि	เกียรติยศ
twin	雙胞胎中一人	孿生	ツイン	쌍둥이	gemela	gémeo	kembaran	song	doppelzimmer	gemelli	jumelle	ikizi	близнец	توام	जुड़वां	ฝาแฝด
sorrow	悲傷		悲しみ	슬픔	tristeza	tristeza	kesedihan		kummer	dolore	tristesse	keder	печали	الحزن	ग़म	
quote	引用	報價	引用	따옴표	citar	citar	kutipan	quote	kostenvoranschlag	citazione	cotation	alıntı	цитирую	اقتبس	उद्धरण	อ้างอิง
bargain	交易	討價還價	バーゲン		ganga	pechincha	tawar		schnäppchen		aubaine	pazarlık	торговаться	صفقة	तिजारत	
penalty	處罰	罰	ペナルティ	페널티	penal	penalidade	penalti	phạt	todesstrafe	rigore	pénalités	penaltı	наказание	الجزاء	पेनल्टी	
pepper	胡椒粉	辣椒	ペッパー	후추	pimiento	pimenta	merica	tiêu	pfeffer	pepe	poivron	biber	перец	بيبر		พริก
helmet	鋼盔	頭盔	ヘルメット	헬멧	casco	capacete	helm	mũ	helm	elmetto	casques	miğfer	шлем	الخوذة	हेलमेट	
oven	烤箱	爐	オーブン	오븐	horno	forno	oven	lò	ofen	forno	four	fırın	духовке	فرن	चूल्हा	เตา
collar	衣領	領	首輪	칼라	cuello	colarinho	kerah	collar	kragen	colletto	collier	yaka	ошейник	الطوق		ปลอกคอ
mere	小湖				mera	mera	mere	mere	bloße	mero						
rusty	生鏽的	生鏽	ラスティ	rusty	oxidada	enferrujado	berkarat	rusty	rusty	arrugginita	rouillée	paslı	расти	راستي		สนิม
sum	總數	總和	合計	합계	suma	soma	jumlah	sum	summe	somma	somme	toplam	сумма	المبلغ	योग	ซำ
ladder	梯	梯子	ラダー	사다리	escalera	escada	tangga	thang	leitern	scala	echelle	merdiven	лестнице	سلم	सीढ़ी	บันได
alternative	兩者擇一		オルタナティブ	대안	alternativo	alternativo	alternatif	alternative	alternativen	alternativo	alternatif	alternatifi	альтернатива	البديل	वैकल्पिक	
rhythm	旋律	韻律	リズム	리듬	ritmo	ritmo	ritme		rhythmen	ritmo	rythmique	ritmi	ритм	ايقاع	लय	จังหวะ
barrel	桶	槍管	バレル	배럴	cañón	barril	barel	thùng	fass	canna	canon	namlu	ствол	برميل	बैरल	อวย
cargo	貨物	貨運	貨物	화물	cargamento	carga	kargo		luftfracht	carichi	cargaison	kargo	груз	حمولة	कार्गो	สินค้า
teenage	十三歲到十九歲			십대	adolescente			teenage	teenager	adolescente		ergen	подростковой	مراهق		
cooperate	合作	合作		협조	cooperar	coopera	bekerjasama		zusammenarbeiten	collabora	coopèrent		сотрудничать	تعاون		
rumor	謠言	謠傳		소문	rumor	rumores	gosip	rumor	gerüchte		rumeur	dedikodu	слух	شائعة	अफवाह	
perfume	香水	香水	香水	향수	perfumes	perfumes	parfum	perfume	parfum	profumo	parfums	parfüm	духи	العطور	इत्र	น้ำหอม
association	協會	結社	社団	협회	asociación	associação	asosiasi		verein	associazione	association	dernek	ассоциация	جمعية	सम्बद्धता	สมาคม
gallery	走廊	畫廊	ギャラリー	화랑	galería	galeria	galeri	gallery	galerie	galleria	galerie	galeri	галерея	المعرض	गैलरी	
ginger	姜	姜	ショウガ	생강	jengibre	ruivo	jahe	gừng	ingwer	zenzero	gingembre	kızıl	рыжий	جينجر	अदरक	ขิง
fist	拳頭	拳	こぶし	주먹	puño	punho	kepalan	bó	fäuste	pugno	poing	yumruk	кулак	قبضة	मुट्ठी	กำปั้น
creation	創造	創作	創造	생성	creación	criação	pembuatan	tạo	schaffung	creazione	création	yaratılış	создание	خلق	रचना	
infection	傳染	傳染	伝染病	감염증	infecciones	infecções	infeksi		infektionen	infezione	infections	enfeksiyon	инфекция	عدوى	संक्रमण	
tension	緊張	張力	緊張	긴장감	tensión	tensão	ketegangan		spannungen	tensioni	tensions	gerilim	напряжение	توتر	टेंशन	ตึงเครียด
bold	大膽的	大膽	太字	굵게	atrevido	arrojado	berani	đậm	frech	audaci	audacieuse	cüretkar	смелый	جريء	बोल्ड	หนา
envy	羨慕	羨慕	羨望		envidia	inveja	iri	envy	neidisch	invidia	envier	kıskançlık	зависть	حسد	ईर्ष्या	ริษยา
lung	肺	肺		허파	pulmones	pulmão	paru	phổi	lunge	polmone	poumon	akciğer	лёгкие	الرئة	फेफड़ों	ปอด
congress	國會	國會			congreso	congresso	kongres		kongresses	congressi	congrès	kongre	съезд	الكونغرس	कांग्रेस	รัฐสภา
faint	昏厥	暈倒	気絶		desmayarse	desmaio	pingsan	xỉu	schwache	svenire			обморок			
recovery	恢複	回收	回復	복구	recuperación	recuperação	pemulihan	recovery	verwertung	ricupero	rétablissement	iyileşme	оздоровление	استرداد	वसूली	
volunteer	志願者	志願者	ボランティア	자원봉사자	voluntario	voluntário	relawan	nguyện	ehrenamtlich	volontariato	volontaires	gönüllü	добровольцы	تطوع	स्वयंसेवक	อาสา
forbid	禁止		禁じる	금지	prohibir	proibir			verbiete	proibire						
neat	整潔的	整潔	ストレート	깔끔하게		puro	rapi		gepflegtes	liscio	soigné	sek	аккуратно			ประณีต
observe	覺察到	觀察			observar	observem	amati		beobachte	osservi	observez		наблюдать			
conclusion	結論		結論	결론	conclusión	conclusão	kesimpulannya		fazit	conclusione	conclusion	sonuç	заключение	الخلاصة	निष्कर्ष	สรุป
designer	設計者	設計師	デザイナー	디자이너는	diseñadora	desenhador	perancang	designer	konstrukteur	disegnatore	styliste	tasarım	дизайнер	مصمم	डिज़ाइनर	
glorious	光榮的	光榮	栄光	영광	gloriosa	gloriosa	mulia		glorreichen	gloriosa	glorieux	görkemli	славный	المجيد	गौरवपूर्ण	รุ่งโรจน์
tender	嫩的	招標	テンダー	부드러운	tierno	concurso	tender	tender	ausschreibung	teneri	tendres	ihale	нежный	العطاء	टेंडर	นุ่ม
tub	桶	浴盆		욕조	bañera	banheira	bak		wanne			küvet		حوض	टब	อ่าง
slight	輕蔑	輕微	わずか		ligera	ligeiro			leichte	lieve	légère		незначительные	طفيفة	अल्प	
campus	校園	校區	キャンパス	캠퍼스	campus	campus	kampus	trượng	campus	campus	campus	kampüs	кампуса		कैंपस	วิทยาเขต
graduate	畢業生	畢業		졸업	postgrado	licenciatura	pascasarjana		absolvent	diplomato	diplômés	mezun	выпускник	التخرج	स्नातक	บัณฑิต
genuine	真正的		本物	정품	genuina	genuíno	asli		echte	genuina	authentiques	hakiki	подлинные	اصيلة	वास्तविक	
compete	競爭	競爭		경쟁	compite	competir	bersaing		konkurrieren	competere	rivaliser		соревноваться			แข่งขัน
democracy	民主政治	民主	民主主義	민주주의	democracia	democracia	demokrasi		demokratie	democrazia	démocratie	demokrasi	демократии	الديمقراطية	लोकतंत्र	ประชาธิปไตย
technical	技術上的	技術	テクニカル	테크니컬	tecnica	técnicos	teknis		technischer	tecnica	technique	teknik	технические	تقنية	तकनीकी	เทคนิค
shepherd	牧羊人	牧羊人	シェパード	양치기	pastor	pastor	gembala	shepherd	hirten	pastore	berger	çoban	шепард	الراعي	शेफर्ड	
vain	無價值的	虛榮			vanos	vaidosa	sia		umsonst	vana	vains			عبثا	व्यर्थ	
retire	隱居		引退	은퇴	retirarse	aposentar			ruhestand						रिटायर	เกษียณ
inspiration	靈感	激勵	インスピレーション	영감	inspiración	inspiração	inspirasi	inspiration	anregungen	ispirazioni	inspiration	ilham	вдохновение	الهام	प्रेरणा	
overcome	戰勝	克服	克服	극복	superar	superado	mengatasi		überwältigt	superare	surmonter	üstesinden	преодолеть	التغلب		เอาชนะ
suggestion	提議	建議	提案	제안	sugestión	sugestão	usul		anregungen	suggestione	suggestion	önerisi	предложение	الاقتراح	सुझाव	
idol	偶像	偶像	アイドル	아이돌이	ídolo	ídolo	idola	idol	götzen	idolo	idole	idol	идол	معبود	मूर्ति	
rank	等級	排名	ランク	계급	rango	patente	peringkat	rang	rang	rango	grade	sıralama	ранг	الرتبة	दर्जा	อันดับ
formula	客套語	公式	公式	공식	fórmula	fórmula	rumus		formel	formula	formule	mama	формулы	المعادلة	सूत्र	นมผง
bare	赤裸的	裸				nuas	bertelanjang		bloßen	spoglio	nue	yalın	голой	العارية		โล่ง
ministry	部				ministerios	ministério	kementrian		bildungsministerium	ministero	ministère	bakanlığı	министерство	وزارة	मंत्रालय	กระทรวง
locate	找出	定位			localice	localize			finden	localizzare	trouvez					
passage	通道	通道	通路		pasaje	passagem			durchgang	passaggio	passage		проход	مرور	ड्योढ़ी	
outer	外部的		外側			exterior	outer	ngoài	äußere	esterno		dış	внешняя		बाहरी	
luxury	奢侈	奢侈品	贅沢	명품	lujo	luxo	kemewahan	luxury	luxuriöse	lusso	luxe	lüks	люкс	الترف	लक्ज़री	ฟุ่มเฟือย
tomb	墳墓	墳墓		무덤	tumba	tumba	makam	mộ	mausoleum	sepolcro	tombes	mezar	могила	مقبرة	मज़ार	สุสาน
engineering	工程學	工程	工学	공학	ingenieros	engenharia	teknik	hoạ	ingenieurwissenschaften	ingegneria	ingénierie	mühendisliği	инженерии	الهندسة	इंजीनियरी	วิศวกรรมศาสตร์
element	元件	元素	要素	요소	elemento	elementos	unsur		element	elemento	élément	öğe	элемент	العنصر	अवयव	ธาตุ
broadcast	廣播	廣播	放送	방송	transmisión	difusão	siarkan	phát	übertragung	trasmissione	diffusion	yayın	трансляция	بث	प्रसारण	
spray	水沫	噴霧	スプレー	스프레이	rociar	pulverizador	semprot	phun	sprühen	spruzzo	pulvérisation	sprey	спрей	رش	फुहार	
handy	便利的				práctico	útil	berguna	handy	praktische	pratico	maniable	kullanışlı	удобно	مفيد	सुलभ	
crawl	爬行	爬行	クロール	크롤	arrastrarse	rasteja	merayap	nở	kriecht	strisciare	rampe	sürün		الزحف		คลาน
slice	薄的切片	切片	スライス	조각	tajada	fatia	irisan	lát	scheibe	fetta	tranche	dilim		شريحة	स्लाइस	เฉือน
pace	速度		ペース	속도	ritmo	ritmo	pace		geschwindigkeit	ritmo	rythme	tempo	темп	وتيرة		
stiff	堅硬的	僵硬		뻣뻣한	fiambre			đơ	steifen	rigido	raide					แข็ง
lick	舔	舔			lamer	lambe	menjilat	liếm	lecken	lecchi	lèche	yala		لعق	लिक	เลีย
concrete	凝結物	具體	コンクリート	콘크리트	hormigón	concreto	beton	tông	konkret	cemento	concret	somut	конкретные	ملموسة	कंक्रीट	คอนกรีต
sausage	香腸	香腸	ソーセージ	소시지	salchicha	salsichas	sosis		würstchen	salsiccia	saucisse	sosis	сосиски	السجق		ไส้กรอก
marvelous	令人驚異的		マーベラス	경이	maravilloso		mengagumkan			meraviglioso	merveilleux	fevkalade	изумительно			
creep	爬		クリープ		asqueroso		merayap	rệp	ekel		fluage	sürüngen		زحف		
plug	塞子	插頭	プラグ	플러그	enchufe	plug	steker	cắm	anschließen	spina	plug	eklenti	plug	سدادة	प्लग	ปลั๊ก
kidney	腎	腎臟	腎臓	콩팥	riñones	rim	ginjal	thận	nierenerkrankung	reni	rein	böbrek	почка	الكلى	किडनी	ไต
invasion	侵犯	入侵	侵略	침략	invasiones	invasões	invasi		einmarsch	invasioni	envahir	işgal	вторжения	اجتياح	आक्रमण	
discipline	訓練	紀律		규율	disciplina	disciplina	disiplin		fachrichtung	disciplina	discipliné	disiplin	дисциплины	انضباط	अनुशासन	วินัย
philosophy	哲學	哲學	哲学	철학	filosofía	filosofia	filsafat		philosophie	filosofia	philosophique	felsefe	философия	الفلسفة	दर्शनशास्त्र	ปรัชญา
privilege	特權	特權	特権	특권	privilegios	privilégios	keistimewaan		privilegien	privilegio	privilège	ayrıcalığı	привилегия	امتياز	विशेषाधिकार	เอกสิทธิ์
anyhow	無論如何						bagaimanapun		ohnehin							
wizard	男巫	巫師	魔法使い	마법사	mago	mágico	penyihir	wizard	assistenten	mago	assistant	sihirbazı	мастер	الساحر	विज़ार्ड	
breeze	微風	微風	そよ風		brisa	brisa	angin		brise	brezza	brise	meltem	бриз	النسيم	झोंका	สายลม
hush	肅靜		hush		silencio	silêncio	hus	hush	still	silenzio	chut	sus	тише			
instinct	本能	本能	本能	본능이	instintos	instintos	naluri		instinkt	istinti	instinctivement	içgüdü	инстинкт	غريزة		สัญชาตญาณ
wrist	手腕	腕	手首	손목	muñeca	pulso	pergelangan		handgelenk	polso	poignet	bilek	запястья	رسغ	कलाई	
drain	排水溝	流失		배수	desagüe	ralo	menguras	drain	abfluss	drenaggio	drainer		дренаж	استنزاف	नाली	ระบาย
furious	狂怒的		激怒		furiosa	furiosos	furious	furious	wütend	furiosa	furieux	öfkeli	ярости		क्रोधित	
physics	物理學	物理學		물리학	física	física	fisika		physiker	fisica	physique	fiziği	физика	فيزياء	भौतिकी	
accurate	正確的	準確		정확한	exacto	exato	akurat		zutreffend	accurato	exacte	doğru	точные	دقيقا	सटीक	แม่นยำ
thumb	拇指	拇指	親指	엄지손가락	pulgar	dedão	jempol	thumb	daumen	pollice	pouce	parmak	палец	الابهام	अंगूठा	
bald	禿頭的	禿頭	ハゲ	대머리	calva	careca	botak	trọc	kahl	calvo	calvitie	kel	лысый		गंजे	โล้น
suspicion	懷疑	懷疑	疑惑	의심	sospechas	suspeita	kecurigaan		verdacht	sospetto	soupçon	şüphe	подозрение	الاشتباه		
lobby	大廳	大廳	ロビー	로비	vestíbulo	saguão	lobi	sảnh	foyer	lobby	hall	lobi	лобби	الردهة		ล็อบบี้
recipe	食譜	食譜	作り方	레시피	receta	receita	resep	thức	rezepte	ricetta	recette	tarif	рецепт	الوصفة	रेसिपी	สูตร
declare	宣布	宣告	申告	선포	declarar	declarar	menyatakan		erkläre	dichiara	déclarer		объявить	تعلن	घोषित	
missile	發射物	導彈	ミサイル	유도탄	misiles	mísseis	rudal		rakete	missili	missiles	füze	ракета	صاروخ	मिसाइल	ขีปนาวุธ
ensure	確定	確保				assegurar	pastikan		gewährleistung	accertarsi	assurez		обеспечить			
tricky	狡猾的	棘手	トリッキー	까다로운	complicado	complicado	rumit		heikel	complicato	délicate					
bubble	泡沫	泡泡	バブル	거품	burbujas	bolha	gelembung	bubble	blase	bolle	bulle	kabarcık	пузырь	فقاعة	बुलबुला	ฟอง
maximum	極點	最大值	最大	최대	máximo	máximo	maksimum		maximale	massimo	maximale	maksimum	максимальный	الاقصى	अधिकतम	สูงสุด
carriage	馬車	馬車		마차	carruaje	carruagem			kutsche	carrozza	calèche	vagon	перевозка	العربة		
associate	同伴	協理			asociado	associada	mempersekutukan		assoziierte	associata	associé		ассоциированных	معاون	एसोसिएट	
honesty	誠實	誠信	正直	정직	honradez	honestidade	kejujuran		aufrichtigkeit	onesta	honnêteté	dürüstlük	честность	الصدق	ईमानदारी	
deed	行為	地契	証書		dee	escritura	akta	dee	tat	dee	acte	tapu	ди	صك	पुन्य	โฉนด
retirement	退休	退休	退職	은퇴	jubilación	aposentadoria	pensiun		rente	pensionamento	retraite	emekli		تقاعد	संन्यास	เกษียน
mill	壓榨機	磨坊	ミル		molino	serração	penggilingan	mill	mühlen	frantoio	moulin	değirmen	милл	الطاحونة	मिल	
fatal	致命的	致命		치명적	fatales	fatais	fatal	fatal	tödlich	fatale	fatale	ölümcül	смертельно			
copper	銅	銅礦		구리	cobre	cobre	tembaga	đồng	kupfer	rame	cuivre	bakır	меди	النحاس	ताँबा	ทองแดง
roast	烤肉	烤	ロースト		asar	assar	panggang	nướng	geröstet	arrosto	torréfié		жаркое	المشوي	रोस्ट	ย่าง
website	網站	網站	ウェブサイト	웹사이트	web	site	website	website	internetseite		site	site	вебсайт		वेबसाइट	เว็บไซต์
flood	洪水	洪水	洪水	대홍수	inundación	enchente	banjir	lụt	überschwemmung	allagamento	inonder	selin	наводнение	الفيضان	बाढ़	
harbor	港	海港		항구	harbor		pelabuhan	cảng	hafen	harbor	harbor	liman	харбор		तट	
negotiate	商議	談判		협상	negocian	negociar	bernegosiasi		verhandelt	negoziare	négocier	pazarlık		التفاوض		เจรจา
donkey	驢子	驢	ロバ	당나귀	asno	asno	keledai	lừa	esel	asino	ânes	eşek	осел	الحمار	गधा	ลา
dizzy	暈眩的	暈	目眩	현기증	mareado	tontura	pusing			capogiro	étourdi	dizzy	головокружение	دوار	चक्कर	
reference	參考	參考	リファレンス	참조	referencia	referência	acuan		verweis	riferimento	référence	referans	ссылка	المرجع	संदर्भ	อ้างอิง
collapse	崩潰	折疊	崩壊	붕괴	colapso	colapso	roboh	sập	einsturz	collasso	effondrement	çökme	свернуть	ينهار	पतन	ถล่ม
minimum	最小的	最少	最低限	최소	mínima	mínimos	minimal		mindestens	minima	minimales	asgari	минимальный	الادنى	न्यूनतम	
civilization	文明	文明	文明	문명	civilización	civilização	peradaban		zivilisationen	civilizzazione	civilisation	medeniyet	цивилизация	حضارة	सभ्यता	อารยธรรม
wealthy	富有的	富裕		부자	adinerado	ricos			wohlhabende	ricco	riches	varlıklı	богатых		धनवान	ร่ำรวย
depression	不景氣	蕭條	うつ病	우울증	depresión	depressão	depresi	depression	depressionen	depressione	dépressions	bunalım	депрессия	الكابة	डिप्रेशन	หดหู่
tide	潮	潮流		조수	marea	maré	tide		gezeiten	marea	marée	gelgit	прилив	المد		
rot	腐爛	腐爛			podredumbre	apodrecer	membusuk	rữa	verrotten	putrefazione	pourrir	çürümeye		تتعفن	दुर्गन्ध	เน่า
spill	溢出	灑	こぼす		derramar	derramar	tumpah	đổ	vergießen	fuoriuscita	déversement	sızıntı	разлива			
approval	贊成	核准	承認	승인	homologación	homologação	persetujuan		genehmigung	omologazione	approbation	onaylama	одобрение	الموافقة	अनुमोदन	อนุมัติ
fur	毛皮	皮草	毛皮	모피	pieles	peles	bulu	lông	fellen	pelliccia	fourrure	kürk	шерсть	الفرو	फर	ขน
cheek	頰	臉頰			mejilla	bochecha	pipi	má	wange	guancia	fesse	yanak	щеке	الخد	गाल	แก้ม
ditch	溝渠	溝			zanja	valeta	selokan	mương	graben	fossato	fossé	hendek		خندق	खाई	
dime	10分硬幣		ダイム						cent		centime		цент			
bore	令人討厭的人							chán	langweilen		ennuyer	sıkıcı				
spite	惡意				rencor	despeito	kedengkian	nghênh	trotz	dispetto	malgré	inat	назло	الرغم		
rebel	叛徒	叛亂分子		반란군	rebeldes	rebeldes	pemberontak	rebel	rebell	ribelle	rebelles	asi	повстанцев	المتمردين	विद्रोही	
fortunate	幸運的	幸			afortunada	afortunado	beruntung			fortunati	chanceux				सौभाग्यशाली	
disappoint	使失望				decepcionar	decepcionar	mengecewakan		enttäuschen	deludere	décevoir		разочаровать			
expose	使暴露	曝光			exponer	exponha	ungkap		enthüllen	esporre	démasquer	teşhir	разоблачить	فضح		เปิดโปง
orbit	軌道	軌道	軌道	궤도	órbita	órbita	orbit		umlaufbahn	orbita	orbite	yörünge	орбиты	مدار	कक्षा	
sympathy	同情	同情	同情	동정	compasión	simpatia	simpati		mitgefühl	simpatia	compassion	sempati	симпатии	التعاطف	हमदर्दी	เห็นใจ
encounter	相會	邂逅	遭遇	조우	encuentro	encontro			begegnung	incontro	rencontre	karşılaşma		لقاء	मुठभेड़	
passenger	乘客	乘客	乗客	여객	pasajera	passageira	penumpang		passagier	passeggero	passager	yolcu	пассажирских	المسافر	यात्री	
accompany	陪伴	伴隨		동행	acompañan	acompanhe	menemani		begleiten	accompagni	accompagner		сопровождать	تصاحب		
column	專欄	柱	カラム	칼럼	columna	colunas	kolom	khe	kolumne	colonna	colonne	köşe	колонна	العمود	स्तंभ	คอลัมน์
sigh	嘆息	嘆氣	ため息	한숨	suspiro	suspiro	mendesah	sigh	seufzer	sospiro	soupire	iç	вздох		आह	
economic	經濟上的	經濟		경제	económicas	econômico	perekonomian		wirtschaftlichen		économique	ekonomik	экономические	اقتصادية	आर्थिक	เศรษฐกิจ
hallway	門廳	走廊	廊下	복도	vestíbulo	corredor	lorong		flur	corridoio	couloir	koridoru	коридор	المدخل	दालान	
bowling	保齡球戲	保齡球	ボウリング	볼링	bolos	boliche	boling	bowling	bowling	bowling	quilles	bovling	боулинг	البولينغ	गेंदबाज़ी	โบว์ลิ่ง
confusion	混亂	混淆	混同	혼란	confusión	confusão	kebingungan		verwechslung	confusioni	désarroi	karışıklık	путаница	الخلط	भ्रम	สับสน
brass	黃銅	黃銅	真鍮	브라스	bronce	latão	kuningan		messing	ottone	cuivre	pirinç	брасс	براس	ब्रास	เหลือง
shrink	收縮	收縮	縮小	축소	psiquiatra	psiquiatra	mengecilkan		schrumpft		rétrécir	psikiyatrist	уменьшить	تقلص		จิตแพทย์
tasty	好喫的	美味	美味しい	맛있는	sabrosa	saboroso	gurih	ngon	lecker	gustoso	savoureuses	lezzetli	вкусно		स्वादिष्ट	อร่อย
chemistry	化學	化學	化学	화학	quimica	química	kimia	hóa	chemie	chimica	chimie	kimya	химия	كيمياء	रसायन	เคมี
label	標籤	標籤	ラベル	레이블	etiqueta	rótulo	label	thẻ	kennzeichnung	etichetta	libellé	etiketi	ярлык	تسمية	लेबल	ป้าย
companion	朋友	伴侶	コンパニオン	동반자	acompañante	companheiro	pendamping		gefährten	accompagnatore	compagnon		товарищ		साथी	สหาย
publicity	名聲	宣傳	広報		publicidad	publicidade	publikasi		öffentlichkeitsarbeit	pubblicità	publicité		публичности	الدعاية		ประชาสัมพันธ์
tremendous	巨大的		凄まじい		tremendos	tremendo			enorm						जबरदस्त	
establish	建立				establecer	estabeleçam	mendirikan			stabiliscono	établir				स्थापित	ดำรง
intimate	親密的	親密			íntimos	íntimos	intim		intim	intima	intimiste	mahrem	интимные	حميمية	अंतरंग	
eager	熱心的	渴望		열망	ansioso	ávido			eifrig	desiderosi	impatient	istekli				กระตือรือร้น
presentation	贈與	介紹	プレゼン	프레젠테이션	presentación	apresentação	presentasi		vortrag	presentazione	présentation	sunum	презентации	التقديم	प्रस्तुति	
logic	邏輯	邏輯	論理	논리학	lógico	lógico	logika	luận	logisch	logica	logique	mantıksal	логика	منطق	तर्क	ตรรก
gratitude	感激之情	感恩	感謝	감사	agradecimiento	gratidão	syukur		dankbarkeit	riconoscenza	gratitude	minnet	благодарность	الامتنان		กตัญญู
exception	例外	例外	例外	예외	excepción	exceções	pengecualian		ausnahme	eccezioni	exception	istisna	исключение	استثناء	अपवाद	
majority	多數	多數	過半数	다수	mayoría	maioria	mayoritas		mehrzahl	maggioranza	majorité	çoğunluğu	большинство	الاغلبية	बहुमत	
dock	碼頭	船塢	ドッキング		muelle	doca	dok	neo	dock	molo	ponton	rıhtım	док	المرسى		ท่าเรือ
essential	要素			필수	imprescindible	essencial	esensial		wesentliche	essenziale	essentiel	gerekli		اساسي	अनिवार्य	สำคัญ
lawn	草地	草地	芝生	잔디	césped	relvado	rumput	lawn	wiese	prato	pelouse	çimen	лужайке	المرج	घास	
precise	精確的	精確			precisos	precisos			präziser	precisi	précises		точная			แม่นยำ
capacity	容量	容量	定員	용량	capacidad	capacidade	kapasitas		fassungsvermögen	capienza	capacité	kapasite	вместимость	القدرة	क्षमता	
minus	負號	減	マイナス		menos	menos	dikurangi	trừ	abzüglich	meno	moins	eksi	минус	ناقص	ऋण	
convention	大會		コンベンション	조약	convención	convenção	konvensi		abkommen	convenzione	convention	kongre	конвенция	الاتفاقية	कन्वेंशन	
messenger	報信者	信使	メッセンジャー	메신저	mensajero	mensageiro	messenger	messenger	gesandten	messaggero	messager	haberci	посланник	رسول	मैसेंजर	
explore	探險	探索	探検	탐험	explorar	explorar	jelajahi		entdecken	esplora	découvrir	keşfetmek	изучить	استكشف		สำรวจ
survivor	生還者	生還者	サバイバー	생존자	sobrevivientes	sobrevivente	survivor	survivor	überlebenden	superstite	survivante	kurtulan	выживший	ناج	उत्तरजीवी	
cough	咳嗽	咳嗽		기침	tos	tossir	batuk	khạc	husten	tossire	toux	öksürük	кашель	السعال	खाँसी	ไอ
disguise	假面目	偽裝	変装	변장	disfraz	disfarça	menyamar		verschleiern	travestimento	déguiser	kılık	маскировка	التنكر	भेस	
pregnancy	懷孕	懷孕	妊娠	임신	embarazo	gravidez	kehamilan	thai	schwangerschaften	gravidanza	grossesses	gebelik	беременности	حمل	गर्भावस्था	ครรภ์
innocence	無罪	純真	無垢	무죄	inocencia	inocência	kepolosan		unschuldig	innocenza	innocence	masumiyet	невинность	براء		
painter	畫家	畫師	画家	화가	pintora	pintora	pelukis		maler	pittore	peintre	ressam	художник	الرسام	पेंटर	จิตรกร
assist	幫助	協助	アシスト		asista		assist		assistieren	assist						
civilian	平民		文官	민간	civil	civil	sipil		zivil	civili	civil	sivil	гражданская	مدنية		พลเรือน
shrimp	蝦	蝦	エビ	새우	camarón	camarão	udang	tôm	krabben	gambero	crevette	karides	креветки	الجمبري	श्रिम्प	กุ้ง
championship	冠軍身份	錦標賽	チャンピオンシップ	챔피언십	campeonato	campeonato	kejuaraan		meisterschaft	campionato	championnat	şampiyonası	чемпионат	البطولة	चैम्पियनशिप	
household	一家人	家用	世帯	집안	hogar				haushalt	casalinghi	ménages	hane	домохозяйств			
float	漂流物	漂浮	フロート		flotante	flutua	mengapung	nổi	schweben	fluttuare	flotteurs	yüzen	плавать	تطفو	फ्लोट	ลอยตัว
ballet	芭蕾舞	芭蕾	バレエ	발레	ballet	balé	balet	balê	ballett	balletti	ballet	bale	балет	الباليه	बैले	
curiosity	好奇心	好奇心	好奇心	호기심	curiosidad	curiosidade	penasaran		neugierig	curiosità	curiosité	merak	любопытство	الفضول	जिज्ञासा	
withdraw	撤回	撤回	引き出す	인출	retira	retire	withdraw	rút	zurücknehmen	ritirarsi	retirer		отозвать			ถอน
greedy	貪婪的	貪	欲張り	욕심쟁이	codicioso	gananciosos	tamak		gierig	avido	gourmande	açgözlü	жадный	جشع	लालची	โลภ
reservation	保留	預訂	留保	예약	reservación	reserva	reservasi		buchung	prenotazioni	réserve	rezervasyon	оговорка	حجز	आरक्षण	จอง
hint	暗示	提示	ヒント	힌트	pista	dica	petunjuk	hint	andeuten	suggerimento	indice	ipucu	намёк	تلميح	संकेत	ใบ้
peanut	花生	花生	ピーナッツ	땅콩	cacahuete	amendoim	kacang	peanut	erdnüsse	arachidi	arachides	fıstık	арахис	فستق	मूँगफली	
bracelet	手鐲	手鐲	ブレスレット	팔찌	brazalete	bracelete	gelang		armbänder	bracciali	bracelet	bileklik	браслет	سوار	ब्रेसलेट	
gesture	手勢	手勢	身振り	몸짓	gesto	gesto	gestur		gesten	gesti	geste	jest	жест	بادرة	भाव	น้ำใจ
receipt	收據	收據	レシート	영수증	recibo	recebimento	kuitansi		quittung	ricevuta	réception	fatura	получения	تسلم	रसीद	
homeland	本國	故鄉	家路	조국	patria	pátria	nusa	homeland	vaterland	patria	patrie	vatan	родину	وطن	मातृभूमि	มาตุภูมิ
leap	跳躍	躍	飛躍			salto	lompatan	leap	sprung	balzo	bondir		скачок	قفزة	लीप	
jar	廣口瓶	罐	jar	항아리	frasco	frasco	guci	lọ	glas	barattolo	pot	kavanoz	банку	الجرة	जार	กระปุก
bounce	跳	彈跳	バウンス	바운스	rebote		bounce	nảy	bounce	rimbalzare	rebondir		bounce	الارتداد	बाउंस	เด้ง
cleaner	清潔工人		クリーナー	청소기	limpiador	limpador	pembersih	cleaner	reinigungsmittel	pulitore	nettoyant	temizlikçi	чище	منظف	क्लीनर	สะอาด
colony	殖民地	殖民地		식민지	colonia	colônia	koloni	khu	kolonie	colonia	colonie	koloni	колония	المستعمرة	उपनिवेशों	อาณานิคม
volume	冊	體積	音量	볼륨	volumen	volumes	borongan	volume	lautstärke	volume	volume	sesi	объём	الحجم	वाल्यूम	ปริมาตร
engage	答應		交戦			envolver	terlibat		interagieren		engager		вовлечь	اشراك		
mutual	相互的	相互	相互	상호	mutuos	mútua	bersama	chung	gegenseitiger	mutua	mutuelle	karşılıklı	взаимный	متبادل	पारस्परिक	
violet	堇菜	紫羅蘭	バイオレット	바이올렛	violeta	violeta	violet	violet	violett	violetta	violette	menekşe	вайолет	فيوليت	बैंगनी	ไวโอเล็ต
offensive	令人不快的	攻勢			ofensivo	ofensivos	ofensif		offensiv	offensiva	offensif	hücum	оскорбительно	هجومية	आपत्तिजनक	
harvest	收獲	收成	収穫	수확	cosechar	colheita	panen		ernten	raccolto	moisson	hasat	урожай	حصاد	खेती	
buffalo	水牛	水牛城		버팔로	búfalos	búfalos	kerbau	trâu	büffel	bufalo	buffle	bufalo	буффало	بافالو	भैंस	ควาย
poverty	貧窮	貧窮	貧困	가난	pobreza	pobreza	kemiskinan	nghèo	armut	indigenza	pauvreté	sefalet	бедность	الفقر	निर्धनता	
ambition	野心	抱負	野心	야망	ambiciones	ambições	ambisi		ambitionen	ambizione	ambitions	hırs	амбиции	الطموح	महत्वाकांक्षा	
melt	熔化	熔化	溶ける	녹음	fundido	derrete	meleleh	chảy	schmelzen	sciogliere	fondu	erime		تذوب		ละลาย
draft	氣流	草稿	ドラフト	초안	borrador	rascunho	draf	nháp	entwurf	bozza	brouillons	taslağı	черновик	المسودة	प्रारूप	ร่าง
portrait	肖像	畫像	肖像	초상화	retrato	retrato	potret		porträts	ritratto	portrait	portre	портрет	بورتريه	पोर्ट्रेट	
reserve	儲備品	準備金	リザーブ		reserva	reserva	reservasi		naturschutzgebiet	riserva	réserve	rezerv	резерв	الاحتياطي	आरक्षित	สำรอง
auto	汽車	自動	自動	자동	automático	automático	otomotif	auto	automatik	auto	automatique	otomobil	авто	اوتو	स्वतः	อัตโนมัติ
chew	咀嚼	嚼	かむ		mastica	mastigar	mengunyah	nhai	kauen	mastica	mâche	çiğneme			चबा	เคี้ยว
logical	合乎邏輯的	邏輯	論理	논리적	lógicos	lógico	logis		logisch	logiche	logique	mantıksal	логическое	منطقي	तार्किक	ตรรก
eliminate	除去	消除			eliminar	eliminem	menghilangkan		beseitigen	eliminare	élimine	ortadan	ликвидировать			ขจัด
messy	散亂的	亂			desordenada	bagunça	berantakan	messy	chaotisch	incasinato	désordre	pasaklı	грязно	فوضوي		วุ่นวาย
memorial	紀念物	紀念館	追悼	메모리얼	conmemorativo	memorial	memorial	memorial	gedenkstätte	memoriale	commémoration	anıt	мемориал	التذكاري	मेमोरियल	อนุสรณ์
cooperation	合作	合作	協力	협력	cooperación	cooperação	kerjasama		mitarbeit	cooperazione	coopération	işbirliği	сотрудничество	التعاون	सहयोग	
involve	包括				involucrar	envolva	libatkan		einbinden	coinvolgere	impliquer			راك		
reliable	可靠的	可靠		신뢰성	confiables	fiáveis			zuverlässiger	affidabili	fiable	güvenilir	надежные	موثوق	विश्वसनीय	
echo	回聲	回聲	反響		eco	eco	menggema	echo	echo	eco	écho	eko	эко	صدى	इको	ก้อง
elegant	優雅的	優雅	エレガント	우아	elegantes	elegantes	anggun		eleganten	eleganti	élégantes	zarif	элегантный		मनमोहक	หรูหรา
manual	手冊	手冊	手動	수동	manuales	manuais	manual		anleitung	manuali	manuel	manuel	вручную	دليل	मैनुअल	คู่มือ
pursue	追趕			추구	perseguir		kejar			perseguire	poursuivre					
tribal	部落的	部落			tribales	tribais	suku	tribal	stammes	tribali	tribaux	kabile	племен	القبلية	आदिवासी	
annual	年刊		年次		anualmente	anuais	tahunan		jährliche	annuali	annuelle	yıllık	ежегодная	السنوي	वार्षिक	
fulfill	實踐	履行			cumpla	cumprir	penuhi		erfüllen	adempiere	accomplir	vefa		الوفاء		
reunion	團圓	團聚	同窓会	동창회	reunión	reunião	reuni	reunion	wiedersehen	riunione	réunion	birleşme	воссоединение		रवि	
literature	文學	文獻	文学	문학	literatura	literatura	sastra		fachliteratur	letteratura	littérature	edebiyatı	литература	الادب	साहित्य	วรรณกรรม
panel	嵌板	小組	パネル	패널	panel	painel	panel	tấm	verkleidung	pannello	panneau	paneli	панели		पैनल	
anxiety	焦慮	焦慮	不安	불안	ansiedad	ansiedade	kecemasan		angst	inquietudine	angoisse	kaygı	тревога	القلق	चिंता	วิตก
congratulate	祝賀				felicitar	parabenizar			gratulieren		féliciter	tebrik	поздравить			
tolerate	寬容				tolerar	tolerar	toleransi		toleriert	tollera	tolérer		терпеть		सहे	
welfare	福利	福利	福祉	복지	bienestar		kesejahteraan		wohlfahrt	welfare		refah	благополучие	رفاه		สวัสดิการ
orphan	孤兒	孤兒	孤児	고아	huérfanos	órfão		côi	waisen	orfano	orphelin	yetim	сирот	اليتيم	अनाथ	กำพร้า
nickname	綽號	暱稱	愛称	닉네임	apodo	apelido	julukan	nickname	spitznamen	soprannome	surnom	takma	прозвище	لقب	उपनाम	ฉายา
lipstick	口紅	唇膏	口紅	립스틱	labial	batom	lipstik	son	lippenstift	rossetto		ruj			लिपस्टिक	ลิปสติก
courtesy	禮貌	禮貌	礼儀	예의	cortesía	cortesia	kesopanan	courtesy	höflichkeit	cortesia	courtoisie	nezaket	вежливость	مجاملة	सौजन्य	มารยาท
hatch	孵化	艙門	ハッチ	해치	escotilla	escotilha	menetas	hatch	schlüpfen	botola	trappe	kapak	люк	هاتش	हैच	
hesitate	猶豫	猶豫	ためらう		dudes	hesitam	ragu		zögert	esitare	hésiter	tereddüt		يتردد	संकोच	ลังเล
fragile	易碎的	脆弱		취약	fragilidad	frágeis	rapuh	sệt	zerbrechlich	fragili	fragilité	kırılgan	хрупкий	هشة	नाजुक	บอบบาง
fiction	小說	虛構	フィクション	소설	ficción	ficção	fiksi	fiction	erfindung	fantascienza	fictions	roman		الخيال		นวนิยาย
persuade	勸	勸說	説得	설득	convencer	persuadir	bujuk		überzeugen	convincere	persuader		убедить	اقنع	राजी	
industrial	工業的	工業	工業	공업	industriales	industriais	industri		industrieanlagen	industriali	industrielle	endüstriyel	промышленный	صناعي	औद्योगिक	อุตสาหกรรม
fold	折層	折疊		접어	doblar	dobre	melipat	gấp	falten	piegare	plier	katla		اضعاف	गुना	พับ
scholarship	學問	獎學金		장학금	becas	bolsa	beasiswa		stipendiaten		bourse	bursu	стипендия		छात्रवृत्ति	ทุน
translation	翻譯	翻譯	翻訳	번역기	traducción	traduções	terjemahan	dịch	übersetzung	traduzioni	traduction	çevirisi	перевод	ترجمة	अनुवाद	
cricket	蟋蟀	蟋蟀	クリケット	크리켓	críquet	grilo	jangkrik	dế	cricket	grillo	criquets	çekirge	крикет	الكريكت	क्रिकेट	
initial	字首	初始	イニシャル	초기	iniciales	inicial	inisial		anfängliche	iniziale	initiale		первоначальные	الاولي	प्रारंभिक	
laboratory	實驗室	實驗室	研究室	실험실	laboratorio	laboratório	laboratorium		laboruntersuchungen	laboratori	laboratoire	laboratuar	лаборатории	المختبر	प्रयोगशाला	แล็ป
crab	螃蟹	蟹	カニ	크랩	cangrejo	caranguejo	kepiting	cua	krabbe	granchi	crabes	yengeç	краб	كراب	केकड़ा	ปู
cottage	小屋	山寨	コテージ	오두막	casita	chalé	pondok	cottage	häuschen	cottage	chalet	süzme	коттедж	الكوخ	कुटिया	กระท่อม
amateur	業餘愛好者	業餘	アマチュア	아마추어	aficionada	amadora	amatiran	amateur	amateure	dilettante	amateurs	amatörler	любитель	هاو	शौकिया	
shiny	有光澤的	閃亮	ピカピカ	윤기	brillante	brilhante	berkilau	shiny	glänzend	lucidi	brillant	parlak	блестящие	اللامعة	चमकदार	
hawk	鷹	鷹	ホーク	호크	halcón	gavião	elang	hawk	falken	falco	faucon	şahin	ястреб	الصقر		เหยี่ยว
dip	浸	浸	dip		chapuzón		mencelupkan	dip	eintauchen	tuffo	tremper	sos	соус			
flush	流溢	沖洗	流す	플러시		descarga	menyiram		spülen	sciacquone	flush		смыть		फ्लश	
magician	魔術家	魔法師		마법사	maga	mágico	penyihir		magier	illusionista	magiciens	sihirbaz	чародей	الساحر	जादूगर	มายากล
conquer	克服	征服	征服	정복	conquistar	conquistar	taklukkan		erobern	conquistano	vaincre	ele	завоевать	قهر	जीतें	พิชิต
jealousy	妒忌	醋意	嫉妬	질투	celos	ciúmes	cemburu	jealousy	eifersucht	gelosia	jalousie	kıskançlık	зависть	الغيرة	ईर्ष्या	อิจฉา
bloom	花	盛開	ブルーム	블룸	floración	florescer	mekar	blooms	blütezeit	fioritura	fleurir	bloom	блум	بلوم	ब्लूम	บลูม
disorder	雜亂	失調	無秩序	장애	trastorno	perturbação	gangguan		erkrankung	disturbo	désordre	düzensizlik	расстройство	الاضطراب	विकार	
cease	停止				cesa	cessar		ngừng	aufhören	cessare	cesse		прекратить			
sensible	有感覺的		分別		sensato	sensato			sinnvoll	ragionevole	raisonnable		разумным	معقولة		
graduation	畢業	畢業	卒業	졸업식	graduación	formatura	wisuda		schulabschluss	graduazione		mezun	выпускной	التخرج	स्नातक	
software	軟體	軟體	ソフトウエア	소프트웨어	software	software	software		softwareentwicklung	software	logiciel	yazılım	software	برمجيات	साफ्टवेयर	ซอฟต์แวร์
oak	橡樹	橡樹	オーク		roble	carvalho	ek	sồi	eichen	rovere	chênes	meşe	дуба	البلوط	ओक	โอ๊ค
conscious	有意識的	自覺	意識		consciente	consciente	sadar	conscious	bewusst	conscio	consciente	bilinçli	сознании	واعي	सचेत	
starve	餓死			굶어			kelaparan		verhungern						तारा	อด
landscape	風景	風景	横長	조경	paisaje	paisagens	lansekap		landschaft	paesaggio	paysager	yatay	ландшафт		परिदृश्य	
straw	稻草	稻草	ストロー		paja	palha	jerami	rơm	strohhalm	cannuccia	paille	kamış	соломы	قش	तिनके	ฟาง
dam	水壩	壩	ダム		presa	barragem	waduk	đập	talsperre	diga	barrage	baraj	дам	دام	बाँध	เขื่อน
accuse	指責				acusar	acusa	menuduh		beschuldigen	accuso	accusez	itham	обвинять			
sincere	誠實的	真誠		성실	sincero	sincero	ikhlas	túc	aufrichtige	sincero	sincère	candan	искренние	خالص	निरे	จริงใจ
pad	填補	墊	パッド	패드	pad	pad	pad	pad	pad	pad	pad	pad	pad			ผัด
cue	提示	提示					cue	cue	stichwort	stecca			реплика			คิว
sketch	素描	素描	スケッチ	스케치	boceto	esboço	sketsa	sketch	zeichnung	identikit	croquis	çizim	скетч	رسم	स्केच	
wax	蠟	蠟		왁스	cera	cera	lilin	sáp	wachs	cera	cire	cila	воск	شمع	मोम	
pursuit	追蹤	追求	追跡	추구	persecución	perseguição	pengejaran		streben	inseguimento	poursuite	takibe	погоня	السعي		
herd	獸羣		群れ		rebaño	rebanho	kawanan		herde	branco	troupeau	sürü	стада	القطيع	झुंड	
scissors	剪刀	剪刀	ハサミ	가위	tijeras	tesoura	gunting	kéo	scheren	forbici	ciseaux	makas	ножницы	المقص	कैंची	ฉุบ
invention	發明	發明	発明	발명	invento	invento	penemuan		erfindung	invenzione	invention	icat	изобретение	الاختراع	आविष्कार	
replacement	歸還	替換	置換	교체	reemplazo	substituto	pengganti		ersetzung	sostituzione	remplacements	değiştirme	замену	الاستبدال	प्रतिस्थापन	ทดแทน
dash	衝撞	dash	ダッシュ	대시	dash	traço	dash	dash	gedankenstrich	cruscotto	tirets	dash	дэш	داش	डैश	แดช
flee	逃避				huye				flüchten	fuggite	fuir	kaçmak		الفرار	भागो	
promising	有希望的	承諾	約束	약속	prometedores	promissor	menjanjikan	hứa	hoffnungsvoll	promettenti	promettant	soz	перспективный	واعدة	होनहार	
objective	目的	目標	目的	목적	objetivas	objectivo	obyektif		ziel	obiettivo	objectif	amaç	цель	موضوعية	उद्देश्य	วัตถุประสงค์
attract	吸引	吸引			atraen	atraia			anziehen	attraggono	attirent		привлечения	جذب	आकर्षित	ดึงดูด
puppet	傀儡	傀儡	パペット	꼭두각시	títeres	fantoche	boneka	rối	marionette	pupazzo	pantin	kukla	кукла	الدمية	कठपुतली	
restore	回複	還原	復元	복구	restablecer	restauro	kembalikan		wiederherzustellen	ripristino	restaurer		восстанавливать	اعادة		
embarrass	使困窘				avergonzar	envergonhar	mempermalukan		blamieren		embarrasser		смущать			
database	數據庫	資料庫	データベース	데이터베이스			database		datenbank	database		veritabanı			डाटाबेस	
relevant	有關聯的	相關	関連	관련	pertinente	pertinente	relevan		relevanten	pertinente	pertinente	ilgili	актуально		प्रासंगिक	เกี่ยวข้อง
identical	同一的	相同	同一	동일한	idéntica	idênticas	identik		identische	identico	identique		идентичны	مماثل	एकसमान	
consistent	一致的	始終如一	一貫性		coherente	consistentes	konsisten		konsistente	coerenti	cohérents	istikrarlı	последовательная	متسق	सतत	สอดคล้อง
clip	修剪	片段	クリップ	클립	clip	clipe	klip	clip	clip	clip	pince	klibi	зажим	كليب	क्लिप	คลิป
resign	辭職	辭職	辞任	사임	dimisión	renunciar	mengundurkan		zurücktreten	dimettersi	démissionner	istifa		الاستقالة	इस्तीफा	
organic	器官的	有機	有機	유기적	orgánica	orgânicas	organik	organic	organischen	organica	bio	organik	органические	العضوية	कार्बनिक	
seize	抓住				aprovecha		merebut	grip	ergreifen	cogli	saisir			اغتنم		คร่า
fountain	水源	噴泉	噴水	분수	fuente	fonte	pancuran	fountain	springbrunnen	fontana	fontaines	çeşme	фонтан	النافورة	फव्वारे	น้ำพุ
observation	觀察	觀察	傍聴	관찰	observación	observação	observasi		beobachtung	osservazione	observation	gözlem	замечание	ملاحظة	अवलोकन	
sting	叮	刺針	スティング	스팅	aguijón	ferrão	sengatan	sting	stich	puntura	piquer	sokar	стинг	لدغ	स्टिंग	ต่อย
digital	數字顯示的	數碼	デジタル	디지털	digitales	digitais	digital	digital	digitalkamera	digitali	numérique	sayısal	цифровая	رقمية	डिजीटल	ดิจิตอล
harmony	協調	和睦	ハーモニー	하모니	armonía	harmonia	keharmonisan	harmony	harmonie	armonia	harmonie	ahenk	гармонию	يام	सद्भाव	ปรองดอง
brake	剎車	煞車	ブレーキ	브레이크	freno	freio	rem	phanh	bremse	frenatura	frein	fren	тормоза	الفرامل	ब्रेक	เบรก
photography	攝影	攝影	撮影	사진	fotografía	fotografia	fotografi		fotografie	fotografia	photographie	fotoğrafçılık	фотографии	التصوير	फोटोग्राफी	ภาพถ่าย
endure	忍受		耐える		aguantar	suportar			aushalten	sopportare	endurer	durdukça	терпеть		सहन	ยืนยง
substance	物質	實質	物質	물질	sustancia	substância	zat	chất	stoff	sostanza	substance	madde	вещество	مادة	पदार्थ	สาร
thread	線	線	スレッド	스레드	hilos	fio	benang	chuỗi	gewinde	filo	filetage	iplik	нитки	خيط	थ्रेड	ด้าย
gap	縫隙	間隙	ギャップ	간격	brecha	lacuna	kesenjangan	gap	abstand	divario	fossé	boşluk	разрыв	الثغرة	अंतर	
scarf	圍巾	圍巾	スカーフ	스카프	bufanda	cachecol	berjilbab		schal	sciarpa	écharpe	eşarp	шарф	وشاح		
possess	持有				poseer	possuir	merasuki		besitze	possedere	posséder					
poster	海報	海報	ポスター	포스터	afiche	cartaz	poster	poster	plakate	locandina	affiches	afiş	плакат	الملصق	पोस्टर	โปสเตอร์
cope	競爭		コープ		cope	cope	mengatasinya	cope	bewältigen	cope	cope		справиться			
delightful	令人愉快的			즐거운	encantador				reizend	deliziosa	délicieuse				रमणीय	รื่นรมย์
reduce	減少	減少	減らす	축소	reduzca	reduzir	kurangi	giảm	reduzierung	ridurre	réduire	azaltmak	уменьшить	تقليل		ลด
accountant	會計人員	會計	会計士	회계사	contable	contadora	akuntan		buchhalter	commercialista	comptable	muhasebe	бухгалтер	المحاسب	लेखाकार	
automatic	自動手槍	自動	自動	자동	automática	automáticos	otomatis	động	automatischen	automatici	automatiques	otomatik	автоматические	اليا	स्वचलित	อัตโนมัติ
stadium	露天大型運動場	體育館	スタジアム	경기장	estadio	estádio	stadion		stadion	stadio	stade	stadyumu	стадион	استاد	स्टेडियम	สนาม
jeep	吉普車	吉普車	ジープ	지프	jeep	jipe	jip	jeep	geländewagen	jeep	jeep	cip	джип	الجيب	जीप	
visible	看得見的	可見	可視	표시	visibles	visíveis	kelihatan	bien	erkennbar	visibili	visibles	görünür	видна	مرئي	दृष्टिगोचर	
ignorant	無知識的	無知	無知		ignorante	ignorante	dungu	dốt	unwissend	ignorante	ignorante	cahil		جاهل	अज्ञानी	งมงาย
discount	折扣	折扣	割引	할인	descuentos	descontos	diskon		ermäßigung	sconto	escompte	indirimi	скидка	تخفيض	डिस्काउंट	ส่วนลด
modest	謙遜的	謙虛			modesta	modestas	pns		bescheidene	modesta	modestes	alçakgönüllü	скромная	متواضعة		
variety	多樣		品種	다양체	variedad	variedade	keberagaman		vielfalt	varietà	variété	çeşitlilik	разнообразие	متنوعة	किस्में	
cord	繩索	臍帶			cordón	cordão	cord	cord	schnur		cordon	kordon	шнур			
explosive	炸藥	爆炸性		폭발물	explosiva	explosiva	peledak		sprengstoff	esplosivo	explosif	patlayıcı	взрывчатка	متفجر	विस्फोटक	
erase	抹去		消去	지우	borrar	apagar	hapus	xóa	löschen	cancella	efface	sil	стереть	محو	मिटा	
ski	滑雪橇	滑雪	スキー	스키	esquiar	esqui	ski	ski	skischule	sciare	skier	kayak	ски	تزلج	स्की	สกี
flavor	滋味				sabor	sabor	rasa		aroma	sapore	saveur	lezzet	вкус	نكهة	फ्लेवर	รสชาติ
lobster	龍蝦	龍蝦		바닷가재	langostas	lagostas	lobster		hummer	aragosta	homard	istakoz	омар	الكركند	झींगा	
shade	蔭	陰影	シェイド	그늘	sombra	sombra	bayang	râm	farbton	ombra	ombre	gölge	тени	الظل	छाया	
ambitious	有野心的	野心	野心		ambicioso	ambiciosas	ambisius		anspruchsvoll	ambiziosa	ambitieuses	hırslı	амбициозных	طموح	महत्वाकांक्षी	ทะเยอทะยาน
orchestra	管弦樂隊	管弦樂隊	オーケストラ	오케스트라	orquesta	orquestra	orkestra		orchester	orchestra	orchestre	orkestra	оркестр	الاوركسترا		
guidance	指導	指導	指導	복음	orientación	orientações	bimbingan		anleitung			hidayet	руководство	توجيه	मार्गदर्शन	แนวทาง
wander	遊蕩	漫步	さまよう	방황	vagar	vagar	mengembara	wander	wander	vagare	errer	dolaşıp	скитаться		भटकते	เร่ร่อน
craft	技藝	工藝	工芸	공예	artesanía	artesanal	kerajinan	craft	handwerk	artigianato				الحرفية	क्राफ्ट	
triumph	凱旋	凱旋	トライアンフ	트라이엄프	triunfo	triunfo	kejayaan	triumph	triumph	trionfi	triomphe	zafer	триумф	انتصار		
frequency	頻率	頻率	周波数	주파수	frecuencias	periodicidade	frekuensinya		häufigkeit	frequenza	répétition	sıklık	частотность	التردد	फ़्रीक्वेंसी	ความถี่
nun	修女	尼姑	尼僧	수녀	monja	freira	biarawati		nonnen	monaca	nonne	rahibe	монахиня	الراهبة	नन	นูน
satisfaction	滿足	滿意	満足	만족도	satisfacción	satisfação	kepuasan		zufriedenheit	soddisfazioni	satisfaction	memnuniyet	удовлетворение	الرضا	संतुष्टि	
spark	火花	火花	スパーク		chispa	centelha	percikan	bugi	funken	scintilla	étincelles	kıvılcım	искра	شرارة	चिंगारी	
globe	球	全球	グローブ	글로브	globo	globo	globe	globe	globus	globo	globe	küre	глобус		भूगोल	ลูกโลก
fierce	兇猛的	激烈	激しい		fiero	feroz	sengit		heftigen	feroci	féroce	vahşi	жестокой	شرسة		ดุร้าย
hollow	洞	空洞	中空		hueco	oca	hampa	rỗng	hohl	hollow	creuse	oyuk		جوف	खोखला	โพรง
invest	投資	投資		투자	invierte	investe	berinvestasi		investition	investire	investir		инвестировать	استثمر		ลงทุน
breed	種類	品種	品種	품종	raza	raça	biak	breed	züchtung	razza	race	cins	породы	سلالة	नस्ल	พันธุ์
pasta	意大利面食	麵食	パスタ	파스타	pastas	macarrão	pasta	mì	teigwaren	pasta	pâtes	makarna	макароны	باستا	पास्ता	
preserve	保護	保全		보존	conservar	preservar	melestarikan		bewahren	preservare	conserver	koru	сохранять		बचाना	
dose	劑量	劑量	線量		dosis	dosagem	dosis	liều	dosierung	dosaggio	doses	doz	дозу	الجرعة	खुराक	
stove	火爐	爐	コンロ		estufa	fogão	tungku	lò	backofen	fornelli	poêles	fırın	плита	موقد	स्टोव	เตา
autograph	親筆			싸인	autógrafo	autógrafo			autogramm	autografi	autographes	imza	автограф			
assembly	與會者		アセンブリ		ensamblaje	montagem	perakitan		montage	assemblea	assemblée	montaj	сборка	جمعية	असेम्बली	สมัชชา
magnetic	有磁性的	磁			magnéticas	magnéticas			magnet	magnetico	magnétiques	mıknatıs	магнитные	المغناطيسية	चुम्बकीय	
outstanding	傑出的	傑出			pendiente	pendentes			ausstehende	eccezionale	remarquables	olağanüstü	выдающийся		बकाया	ค้าง
handful	少數	屈指可數			puñado	punhado	segelintir		handvoll	manciata	poignée	avuç		حفنة		กำ
thankful	感謝的	感恩	感謝		agradecida	gratos	bersyukur		dankbar	riconoscente	reconnaissant	müteşekkir	благодарна	شاكر	आभारी	กตัญญู
urge	衝動	敦促	衝動		instar		dorongan		drängen	urge	exhorter		призываем			
additional	附加的	附加			adicional	adicional	tambahan		zusätzliches	addizionale	supplémentaire	ilave	дополнительные		अतिरिक्त	
razor	剃刀	刮刀		면도날	navaja	navalha	silet		rasiermesser	rasoio	rasoir	ustura	бритва	ريزر	रेज़र	มีดโกน
canyon	峽谷	峽谷	峡谷	협곡	cañón	desfiladeiro	tebing	hẻm	schlucht	canyon	canyon	kanyon	каньон	الوادي		
casual	偶然的	休閒	カジュアル	캐쥬얼	informal	informal	kasual	casual	lässig	occasionale	occasionnel	gündelik	случайный		कैज़ुअल	สบายๆ
adjust	調整	調整	調整	조정	ajustar	ajustar	setel	chỉnh	anpassen	regolare	ajuster		скорректировать	ضبط	समायोजन	ปรับ
decade	十年	十年			decenio	década	dekade		jahrzehnt	decennio	décennie		десятилетие		दशक	ทศวรรษ
pine	鬆樹	松樹	マツ	소나무	pinus	pinheiro	pinus	thông	kiefern	pino	pin	çam	пайн	الصنوبر	चीड़	ต้นสน
pigeon	鴿子	鴿	ピジョン	피죤	palomo	pomba	merpati	dua	tauben	piccioni	pigeons	güvercin	голуби	زاجل	अरहर	พิราบ
finance	財政	財務	財務	재무	financiación	finanças	keuangan		finanzierungen	finanza	financement	finansman	финансы	تمويل	वित्त	ไฟแนนซ์
respectable	值得尊重的				respetables	respeitável			seriös	rispettabile	respectables	saygıdeğer		محترمة	आदरणीय	
stir	騷動	攪拌	攪拌		revuelo	mexer	aduk	khuấy	rühren	mescolare	agiter	karıştırın			हलचल	ผัด
inspection	檢驗	視察	検査	점검	inspecciones	inspeções	inspeksi		inspektionen	ispezioni	inspections	denetleme	проверка	التفتيش	निरीक्षण	
tourist	觀光客	遊客	ツーリスト	관광객	turístico	turistas	wisatawan		touristische	turistico	touriste	turistik	туристических	السياحية	पर्यटक	
jelly	果凍	果凍	ゼリー	젤리	gelatina	geleia	jeli	thạch	marmelade	marmellata	confiture	reçel	желе	جيلي	जेली	
choke	窒息	噎	チョーク	질식	ahogar	sufocar	tersedak	tàn	erwürgen	soffocare	étouffer		задушить		चोक	สำลัก
rug	小塊地毯	地毯	ラグ	융단	alfombra	tapete	permadani	thảm	teppich	tappeto	tapis	halı	ковёр	بساط	गलीचा	พรม
jaw	顎	顎	あご	턱시도	quijada	maxilar	rahang	hàm	kiefer	mandibola	mâchoire	çene	челюсть	الفك	जबड़ों	กราม
enforcement	執行	強制執行				execução	penegakan		vollstreckung	esecuzione					प्रवर्तन	
refer	提交				referir	remeter	rujuk		verweisen							พาดพิง
efficient	有效率的	高效	効率	효율적	eficiente	eficiente	efisien		effizient	efficienti	efficace	verimli	эффективное		कुशल	
gracious	親切的					gracioso	pemurah		gnädig		gracieuse					
vest	背心	馬甲	ベスト	조끼	chaleco	colete	rompi	vest	weste	giubbotto	gilet	yelek	жилет	صدرية	बनियान	
mechanic	機械工	技工	メカニック	수리공	mecánico	mecânico	mekanik		mechaniker	meccanico	mécano	mekanik	механика	ميكانيكي	मैकेनिक	
resolve	決定	解決	解決	해결	resolver	resolver	tekad		auflösen	risolvi	résoudre	çözüm	решимость	حسم	निराकरण	
fare	費用	票價	料金	운임			ongkos		tarif		tarif			الاجرة	किराया	
mechanical	機械的	機械		기계	mecánico	mecânico	mekanik		mechanisch	meccanico	mécanique	mekanik	механические	ميكانيكي	यांत्रिक	เชิงกล
chorus	合唱隊	合唱團	コーラス	합창	estribillo	refrão	chorus	chorus	chor	coro	chœurs	korosu	хор	الجوقة	कोरस	
extend	擴充	延伸	延長	연장	extender	estender	memperpanjang		verlängern	estendere	étendre	uzatmak	продлить			ขยาย
artificial	人造的	人工	人工	인조	artificiales	artificiais	artifisial		künstlich	artificiale	artificiels	suni	искусственный	اصطناعية	कृत्रिम	เทียม
accomplish	完成								vollbringen		accomplir					
gown	睡衣	禮服	ガウン	가운	bata		gaun	gown	robe	camice		elbise	халат		गाउन	
swan	天鵝	天鵝	白鳥	백조	cisne	cisne	angsa		schwan	cigno	cygne	kuğu	лебедь	البجعة		
adopt	採用	領養		입양	adoptar	adotar	adopsi		adoptieren	adottare	adopter		усыновить		अपनाना	
frost	霜	霜	フロスト	프로스트	escarcha	geada	beku	frost	frost	gelate	gelées	buz	фрост	فروست	तुषार	ฟรอสท์
registration	登記	註冊	登録	등록	inscripción	inscrição	pendaftaran		anmeldung	registrazione	inscription	ruhsat	регистрация	تسجيل	रजिस्ट्रेशन	
constitution	構成	憲法	体質	헌법	constitución	constituição	konstitusi		verfassung	costituzione	constitution	anayasaya	конституция	الدستور	संविधान	รัฐธรรมนูญ
consult	商討	諮詢		상담	consultar	consultar	konsultasi		beraten	consultate	consultez		консультация	استشارة		ปรึกษา
nevertheless	然而						namun		dennoch		néanmoins	yinede				
tray	托盤	托盤	トレイ	쟁반	bandeja	tabuleiro	nampan	thùng	schacht	vassoio	plateau	tepsi	поднос	الصينية	ट्रे	ถาด
barrier	障礙	屏障	バリア	장벽	barrera	barreira	pembatas	barrier	absperrung	barriera	barrière	bariyer	барьер	حاجز	अवरोध	กั้น
thoughtful	深思的				considerado	atenciosa			aufmerksam	premuroso	attentionné	düşünceli	заботливо	مدروس	विचारशील	
entertain	娛樂	娛樂			entretener	entreter			unterhalten	intrattenere	divertir	eğlendirmek	развлекать			บันเทิง
politician	政客	政客	政治家	정치인	político	político	politisi		politikerin	politici	politicien	siyasetçi	политик	سياسية	राजनीतिज्ञ	
violation	違反	違反	違反	위반	infracción	violação	pelanggaran		übertretung	violazioni	infraction	ihlal	нарушение	انتهاك	उल्लंघन	
universal	全世界的	環球	ユニバーサル		universales	universais	universal	chung	universell	universali	universels	evrensel	универсальные	عالمية	यूनिवर्सल	สากล
owl	貓頭鷹	貓頭鷹	フクロウ	올빼미	lechuza	coruja	owl	cú	eule	gufo	chouettes	baykuş	сова	بومة	उल्लू	ฮูก
cane	手杖	拐杖		지팡이	bastón	bengala	tebu	hèo	rohrzucker	canna	canne	baston	трость	قصب		เฆี่ยน
tease	揶揄	挑逗	からかう		provocadora	provocadora	penggoda	ghẹo	ärgern	stuzzicare	taquiner	alay	дразнить			
outcome	結果	成果		결과	desenlace	desfecho			ergebnis	esito	aboutissement		итоги	الحصيلة	निष्कर्ष	ผลลัพธ์
extent	範圍					extensão	luasnya		ausmaß		étendue	ölçüde		مدى		
wheat	小麥	小麥	小麦		trigo	trigo	gandum		weizen	frumento	froment	buğday	пшеницы	القمح	गेहूँ	
departure	離開	出境	出発	출발	partida	partida	pemberangkatan		aufbruch	partenza	départ	gidiş	выезд	رحيل	प्रस्थान	
frighten	使驚嚇				asustar		menakuti				effrayer		напугать			
spaghetti	意大利面條		スパゲティ	스파게티	espaguetis	espaguete	spageti	spaghetti	spaghetti	spaghetti	spaghettis	makarna	спагетти	السباغيتي	स्पघेटी	
shallow	水淺的地方	淺	浅い	얕은	superficial	raso	dangkal	cạn	oberflächlich	superficiale	superficielle	yüzeysel	мелко	الضحلة	उथले	ตื้นๆ
feather	羽毛	羽	フェザー	깃털	pluma	penas	bulu	lông	federn	piuma	plumes	tüy	перо	ريشة	पंख	ขน
hay	乾草	乾草	干し草		heno	feno	hay	hay	heu	fieno	foin	saman	хэй	قش		ฟาง
continent	大陸	大洲	大陸	대륙	continente	continente	benua		kontinent	continente	continent	kıta	континенте	القارة	महाद्वीप	ทวีป
organize	組織				organice	organizar	kelola		organisieren	organizzare	organisent		организовать	تنظيم	व्यवस्थित	
horizon	地平線	地平線	地平線	지평선	horizonte	horizonte	cakrawala	horizon	zeithorizont	orizzonte	horizons	ufuk	горизонте	الافق	क्षैतिज	
reflection	反映	反射	反射	반영	reflejo	reflexão	refleksi		reflexion	riflessioni	reflet	yansıma	отражение	انعكاس	परावर्तन	
merchant	商人	商人	マーチャント	상인	comerciante	comerciante	pedagang	buôn	kaufmann	commerciante	commerçant	tüccar	торгового	تاجر	मर्चेंट	พ่อค้า
robe	寬鬆長袍	長袍	ローブ	가운	albornoz	túnica	jubah	gậy	gewand	accappatoio	peignoir	kaftan	халат			
voyage	航行	航程	航海	항해	travesía		pelayaran	voyage	reise	viaggio			путешествие			
overseas	海外的	海外	海外	해외로	ultramar	ultramarinos	perantauan		überseeischen	oltreoceano	outremer	denizaşırı	зарубежные		विदेशी	
deadline	最後期限	限期	締切	마감	plazo	prazo	dandi	deadline	frist	scadenza	échéance		срок		डेडलाइन	
occupation	職業	職業	占領	점령	ocupación	ocupação	penjajahan		belegung	occupazione	profession	işgal	оккупация	احتلال		อาชีพ
exhibit	顯示	展覽	展示	전시	exponer	exibição	pameran		ausstellung	reperto	exposer	sergi	выставка	المعرض	प्रदर्शनी	นิทรรศการ
facial	美顏	面部		안면	faciales	faciais	facial		gesicht	facciale	faciale	yüz	лицевой		आनन	
hurricane	颶風	颶風	ハリケーン	허리케인	huracanes	furacão	badai	bão	hurrikan	uragano	ouragans	kasırga	ураган	اعصار		
heel	腳後跟	腳跟	かかと		talón	calcanhar	tumit		absatz	tallone	talon	topuk		كعب	हील	ส้น
publish	出版	刊登	公開	게시	publico	publicar	publikasikan	đăng	veröffentlichen	pubblica	publier	yayınla	публиковать	نشر	प्रकाशित	
predict	預知		予測	예측	predecir	prever	prediksi		vorhersagen	predire	prévoir		предсказать		भविष्यवाणी	ทำนาย
farther	更遠的														दूर	
coconut	椰子	椰	ココナツ	코코넛	coco	coco	kelapa	dừa	kokosnuss	cocco	coco	hindistancevizi	кокосовое		नारियल	มะพร้าว
sip	啜飲	sip	sip		sorbo	gole	sip	sip	schluck	sorso	gorgée	yudum	глоток		एसआईपी	จิบ
grocery	食品雜貨店	雜貨		식료품	comestibles	mercearia	grosir		lebensmittel	alimentari	épicerie	bakkal	продуктовый	بقالة	किराना	ของชำ
fade	褪色	淡		페이드	desvanecerse	desaparecer	memudar	phai	ausblenden	dissolvenza	fondu	solmaz	fade	يتلاشى	फीका	จาง
exhibition	表現	展覽	展示	전람회	exposiciones	exibição	pameran		ausstellung	mostra	expositions	fuar	выставки	المعرض	प्रदर्शनी	นิทรรศการ
psychology	心理學	心理		심리학	psicologia	psicologia	psikologi		psychologe	psicologia	psychologie	psikolojisi	психология		मनोविज्ञान	จิตวิทยา
exposure	暴露	暴露	照射	노출	exposición	exposição	pencahayaan		exposition	esposizione	exposition	teşhir	воздействия	التعرض	एक्सपोज़र	
physician	醫師	內科醫生	医師	의사	medico	médico	dokter		mediziner	medico	médecin	hekim	врач		चिकित्सक	แพทย์
glow	赤熱	光芒	輝き	글로	brilla	brilho	bersinar	ngời	leuchten	bagliore	lueur	parıltı	светятся	وهج		
submarine	潛水艇	潛水艇	潜水艦	잠수함	submarino	submarino	selam			sottomarino		denizaltı		غواصة	पनडुब्बी	
hose	水管		ホース	호스	manguera	mangueira	selang		schläuche		tuyau	hortum	шланг	خرطوم	नली	วรรณ
partnership	合夥		パートナーシップ	파트너십	sociedad	parceria	kerjasama		partnerschaften	partenariato	partenariats	ortaklık	партнерства	الشراكة	भागीदारी	
kneel	跪下	下跪	ひざまずく				berlutut	quỳ	knien	inginocchiati	agenouiller				झुकते	
clumsy	笨拙的	笨拙		어설픈	torpe	desajeitada	kikuk	vụng	ungeschickt	goffo	maladroite	beceriksiz	неуклюжий	خرقاء		
definition	定義	定義	定義	정의	definición	definição	definisinya		begriffsbestimmungen	definizione	définition	tanımı	определение	التعريف	परिभाषा	นิยาม
detect	發現	偵測	検知	탐지	detectar	detectar	deteksi		entdecken	rilevare	détecter	tespit	обнаружение			
handwriting	筆跡	筆跡	筆跡	글씨	letra	caligrafia			handschrift	grafia	ecriture		почерк		लिखावट	ลายมือ
virtue	德行	美德	美徳		virtud	virtudes	kebaikan		tugend	virtù	vertu	fazilet	добродетель	الفضيلة	सदाचार	คุณธรรม
attraction	吸引	景點	アトラクション		atracción	atracção	atraksi		sehenswürdigkeit	attrazione	attraits	çekim	влечение	الجذب	आकर्षण	แรงดึงดูด
peel	皮		ピール	껍질	pelar	casca	kupas	peel	abziehen	buccia	éplucher		пил	قشر	पील	ปลอก
expand	使膨脹	擴張		확장	ampliar	expandir	perluas	bung	erweitern	espandere	étendre	genişlet	расширения	التوسع	विस्तार	ขยาย
democratic	民主的		民主主義	민주당	democrática	democrata	demokratik		demokratische	democratiche	démocratique	demokratik	демократический	ديمقراطي	लोकतांत्रिक	ประชาธิปไตย
grasp	把握		把握		agarre		genggaman		begreifen	afferrare						
translate	翻譯	翻譯	翻訳	번역하기	traducir	traduza	menerjemahkan	dịch	übersetzung	traduci	traduire	tercüme	переводить	ترجم	अनुवाद	แปล
quarrel	吵架	爭吵	けんか	싸움			bertengkar	cãi	streiten		querelle		ссора		झगड़ा	ทะเลาะ
lively	活潑的	活潑			animado	animada	lively	lively	lebhaft	vivaci	animé	canlı	живая		जीवंत	
sticky	粘的	黏黏			pegajoso	pegajoso	lekat	dính	klebrig	appiccicoso	collants	yapışkan		لزجة	चिपचिपा	หนึบ
primitive	原始人	原始	プリミティブ	원시	primitivo	primitivo	primitif		primitiv	primitivo	primitives	ilkel	примитивные		आदिम	
peculiar	奇特的			특이	peculiares	peculiares			sonderbar	peculiare						
freezer	冰庫	冷凍庫	冷凍庫	냉동	congelador	congelador	freezer			congelatore	congélateur	dondurucu	холодильнике	ثلاجة	फ्रीजर	
jewel	珠寶	寶石	ジュエル	보석	joya	joia	permata	ngọc	juwel	gioiello	joyau	mücevher		جوهرة	ज्वेल	พลอย
recognition	贊譽	承認	認識	인식	reconocimientos	reconhecimento	pengakuan		erkennung	riconoscimento	reconnaissance	tanıma	признание	الاعتراف	मान्यता	
shovel	鏟	鏟	シャベル		pala	pá	sekop	xẻng	schaufeln	pala	pelle	kürek	лопату	مجرفة	फावड़ा	พลั่ว
artistic	藝術的	藝術		예술적	artísticas	artística	artistik	nghệ	künstlerische	artistico	artistiques	sanatsal	художественная	فنية	कलात्मक	
ferry	渡船	渡船	フェリー	페리	transbordador	balsa	feri	đò	fähren	traghetti	traversier	feribot	паром	فيري	फेरी	
atomic	原子的	原子	アトミック	원자	atómicos	atômica	atomic		atome	atomico	atomiques	atomik	атомной	الذرية	परमाणु	อะตอม
defensive	防衛的	防禦			defensiva	defensiva	defensif		verteidigung	difensivo	défensives	savunma	оборонительные	دفاعية	रक्षात्मक	
urban	都市的		アーバン	도시	urbanas	urbano	perkotaan		stadtplanung	urbano	urbain	şehirli	городское	الحضر	अर्बन	
delight	高興	喜悅	喜び	delight	delicia	delicia	kenikmatan	delight	wonne	delizie	délices		восторг			พอใจ
thorough	十分的	徹底		철저	minucioso		menyeluruh		gründlich		minutieux	eksiksiz	тщательного			ละเอียด
reflect	反射	反映	反映	반영	reflexiona	reflita	mencerminkan		widerspiegeln	riflettere	reflètent		отражать		ग़ौर	ไตร่ตรอง
sleeve	袖子	袖子		소매	manga	manga	lengan		ärmel	manica	manchon	kollu	рукав	الكم	आस्तीन	
millionaire	百萬富翁	百萬富翁	ミリオネア	백만장자	millonario	milionária	jutawan		millionär	miliardario	millionnaire	milyoner	миллионер	المليونير	करोड़पति	เศรษฐี
cheerful	快活的	開朗	陽気		alegres	alegre			heiter	allegra	gaie	neşeli	веселые		हंसमुख	ร่าเริง
acceptable	可接受的				aceptable	aceitáveis	diterima		akzeptabel	accettabili	acceptables		приемлемые		स्वीकार्य	
realistic	現實的			현실적	realista	realista	realistis	tế	realismus	realistica	réaliste	gerçekçi	реалистичный	واقعي	यथार्थवादी	สมจริง
sufficient	充分的		足りる		suficiente	suficiente	kecukupan		hinreichend	sufficienti	suffisantes	yeterli	достаточное			
intellectual	有知識者	智力	知識人		intelectuales	intelectual	intelektual		intellektueller	intellettuali	intellectuelle	entelektüel	интеллектуальной	الفكرية	बौद्धिक	ปัญญา
warmth	溫暖	溫暖			calidez	cordialidade	hangatnya	ấm	wärme	calore	chaleur	sıcaklık	тепло	الدفء	ऊष्मा	
offend	犯罪				ofender	ofender	menyinggung		gekränkt	offendere	offenser	rencide	обидеть			
instructor	教員	教員	講師	강사	instructora	instrutor	instruktur		lehrer	istruttore	moniteur	eğitmen	инструктора	مدرب	प्रशिक्षक	
drift	漂流物	漂移	ドリフト	드리프트	deriva	deriva	melayang	trôi	treiben	deriva	dériver	drift	дрифт	الانجراف	बिखर	
demonstrate	示範				demuestre	demonstrar	menunjukkan		nachweisen	dimostrare	démontrer		демонстрировать			สาธิต
beggar	乞丐	乞丐	乞食		mendigo	mendigo	pengemis	beggar	bettler	mendicante	mendiant	dilenci	нищий	المتسول	भिखारी	ขอทาน
roar	吼	吼吼			rugir	rugir	mengaum	gầm	brüllen	ruggito	rugissement	roar			दहाड़	คำราม
resignation	辭職	辭職	辞表	사직	dimisión	resignação	pengunduran		kündigung	rassegnazione	résignation	istifa	отставку	استقالة	त्यागपत्र	
blink	眨眼	眨	点滅	깜빡	parpadeo	piscar	berkedip	nháy	blinken	batter	clin	blink				กะพริบ
reform	改革	改革	改革	개혁개방	reformar	reformar	reformasi		reformieren	riforma	reforme	reformu	реформирование	اصلاح	सुधार	ปฏิรูป
formation	形成	編隊	フォーメーション	형성	formación	formação	pembentukan		gründung	formazione		düzen	формирования	التشكيل	गठन	
dodge	避開		ダッジ	닷지	esquivar	esquivar	menghindar	dodge	ausweichen	dodge	esquive	dodge	додж	دودج	मोड	
unite	聯合			단결하라	unir	unir	bersatu		vereinen	unitevi	unir	araya	объединить	توحيد	एकजुट	
mule	騾	騾子	ラバ		mula	mula	bagal	mule	maultier	mulo	mulet	katır	мул	بغل	खच्चर	ล่อ
phenomenon	現象	現象	現象	현상	fenómeno	fenómeno	fenomena		erscheinung	fenomeno	phénomène	fenomen	явление	ظاهرة	घटना	
pronounce	發音	發音	発音	발음	pronuncia	pronuncia			aussprechen		prononcer	telaffuz	произнести	نطق		
hometown	故鄉	家鄉		출신지		naturalidade		quê	heimatort			memleket		مسقط	गृहनगर	
concerning	關於	關切	に関して	염려	preocupación	preocupação	kekhawatiran		bedenken	inquietudine	concernant	kaygı	озабоченность	شاغل		
squirrel	鬆鼠	松鼠	リス	다람쥐과	ardilla	esquilo	tupai	sóc	eichhörnchen	scoiattolo	écureuil	sincap	белка	السنجاب	गिलहरी	กระรอก
semester	學期	學期	学期	학기	semestre	semestre	semester	ky	halbjahr	semestre	semestre	sömestr	семестр		सेमेस्टर	เทอม
perfection	完美	完美	完璧	완벽	perfección	perfeição	kesempurnaan		perfektion	perfezione	perfection	mükemmellik	совершенство	كمال	उत्कृष्टता	
enthusiasm	巨大的熱情	熱心	熱意	열정	entusiasmo	entusiasmo	antusias		begeisterung	entusiasmo	enthousiasme	heves	энтузиазм	الحماس		
hardware	硬體	硬體	金物	하드웨어	ferretería	ferragens	hardware		hardware	ferramenta	quincaillerie	donanım	оборудование	العتاد	हार्डवेयर	ฮาร์ดแวร์
audio	音頻的	音訊	音声	오디오	audio	áudio	audio		audiodateien	audio	acoustique	ses	звук	الصوت	आडियो	เสียง
parrot	鸚鵡	鸚鵡	オウム	앵무새	loro	papagaio	bayan	vẹt	papagei	pappagallo	perroquet	papağan	попугай	الببغاء	तोता	
pause	暫停	停頓	休止		pausa	pausar	jeda		anhalten	pausa	interrompre	durdur	приостановить	وقفة	ठहरें	
acquaintance	認識	相識	知り合い		conocido	familiaridade	kenalan		bekanntschaft	conoscente	connaissance	tanıdık	знакомство	التعارف	परिचितों	
dinosaur	恐龍	恐龍	恐竜	공룡	dinosaurios	dinossauros	dinosaurus		dinosaurier	dinosauri	dinosaures	dinozor	динозавр	ديناصور	डायनासोर	ไดโนเสาร์
container	容器	容器	容器	용기	recipiente	recipiente	kontainer	container	behälter	contenitore	récipient	konteyner	контейнер	حاوية	कंटेनर	
bacteria	細菌	細菌	細菌	세균	bacterias	bactérias	bakteri		bakterien	batteri	bactériennes	bakteri	бактерии	بكتيريا	जीवाणु	แบคทีเรีย
banker	銀行家	莊	銀行員	은행원	banqueros	banqueiro	bankir		bankiers	banchiere	banquier	bankacı	банкир	المصرفي	बैंकर	
cupboard	食櫥	櫃子			armario	armário	lemari	tủ	schrank	credenza	armoire	dolap	шкаф	الدولاب	अलमारी	ตู้
elderly	過了中年的	長者		노인	ancianos	idosas	manula		ältere	anziani	âgées	yaşlılık	пожилые	مسن	बुजुर्ग	
crop	農作物	莊稼	トリミング	잘라내기	cosechas	safra	tanaman	cắt	pflanze	coltura	récolte	kırpma	урожай	محصول	फसल	พืช
separation	分離	分離	別居	분리	separación	separação	pemisahan		trennen	separazione	séparation	ayrılma	разделение	الانفصال	जुदाई	
carrier	運送者	航空母艦	キャリア	항공사	portaaviones	operadora	operator		netzbetreiber	portaerei	porteur	taşıyıcı	перевозчика	الناقل	वाहक	พาหะ
onion	洋蔥	洋蔥	オニオン	양파	cebolla	cebolas	bawang	hành	zwiebeln	cipolla	oignons	soğan	луком	بصل	प्याज़	หอม
thirst	口渴	渴	渇き	갈증	sed	sede	kehausan	khát	durst	sete	soif	susuzluk	жажда	العطش	प्यास	
spice	香料	香料	香辛料		especia	tempero	rempah	spice	gewürze	spezie	épices	baharat	специй	التوابل	स्पाइस	
cunning	狡猾的	狡詐	ずるい		astuta	astúcia	licik		gerissen	astuzia	rusé	kurnazlık	хитрость			
knot	結	結	結び目	매듭	nudo	nó	simpul	gút	knoten	nodo	noeud	düğüm	узел	عقدة	गांठ	เงื่อน
competitive	競爭的	競爭力		경쟁	competitivas	competitivas	bersaing		wettbewerbsfähig	competitivi	compétitif	rekabetçi	конкурсных	تنافسية	प्रतिस्पर्धात्मक	แข่งขัน
invent	發明	發明		발명	inventar	inventar		invent	erfinden	inventi	invente		изобрести	اخترع	इफ़तेरा	ประดิษฐ์
nursery	托兒所	幼兒園	保育園		guardería	viveiro	pembibitan		kindergarten	vivaio	pépinière	anaokulu	детской	حضانة	नर्सरी	
protein	蛋白質	蛋白質	タンパク質	단백질	proteína	proteína	protein	protein	proteinen	proteine	protéines	protein	белок	بروتين	प्रोटीन	โปรตีน
elbow	手肘	肘	ひじ	팔꿈치	codo	cotovelo	siku	elbow	ellbogen	gomito	coude	dirsek	локоть	مرفق	कोहनी	ข้อศอก
weep	哭				llora	chorar			weint	piangi	pleurez	ağla	плачь		रोते	ร่ำไห้
immigration	移民	移民	入国	이민	inmigración	imigração	imigrasi		einwanderung	immigrazione	immigration	göçmen	иммиграция	هجرة	आव्रजन	
blossom	花				flor	flor	mekar	blossom	blühen		fleurir	çiçeği		زهر	खिलना	
elementary	初步的	初等	小学校	초등	elementales	elementar	sd	tiểu	elementar	elementari	primaire	ilkokul	начальной	ابتدائية		ประถม
definite	明確的				definitivo			definite	definitive				определенный			
scrub	用力擦洗				matorrales	esfrega	gosok	scrub		scrub	broussailles			فرك	स्क्रब	ขัด
aspect	外觀		アスペクト		aspecto	aspecto	aspek		aspekt	aspetto	aspect	yönü	аспект	جانب	पहलु	สัดส่วน
lemonade	檸檬水	檸檬汁	レモネード	레모네이드	limonada	limonada	limun		limo	limonata	limonade	limonata				
flour	面粉	麵粉	粉末	밀가루	harinas	farinha	tepung	bột	mehl	farine	farine	un	мука	الطحين	आटा	แป้ง
biology	生物學	生物		생물학	biología	biologia	biologi		biologie	biologia	biologie	biyoloji	биология		जीवविज्ञान	ชีววิทยา
dusty	灰塵多的	dusty	ダスティ	더스티	dusty	dusty	berdebu	dusty	dusty	dusty	poussiéreux	tozlu	дасти	داستي		
fundamental	基本原理				fundamentales	fundamentais	mendasar		grundlegenden	fondamentali	fondamentale		фундаментальные		मूलभूत	
splash	飛濺	splash	スプラッシュ	스플래시	splash	splash	cipratan	splash	splash	splash	éclaboussures	sıçrama	всплеск	رش	छप	สาด
aspirin	阿斯匹林	阿司匹林	アスピリン	아스피린	aspirina	aspirina	aspirin	aspirin	aspirin	aspirina	aspirine	aspirin	аспирин	الاسبرين	एस्पिरिन	แอสไพริน
authentic	可靠的	正宗		정통	auténtica	autêntico	autentik	thực	authentischen	autentici	authentiques	otantik	подлинная	الاصيل	प्रमाणिक	
summit	頂點	峰會	サミット	정상회담	cumbre	cume	ktt	summit	gipfel	vertice	sommet	zirve	саммит	قمة	समिट	
swift	褐雨燕	swift	スイフト	스위프트	veloz	swift	swift	yến	schneller	celere	swift	swift	свифт	سويفت	स्विफ्ट	
poisonous	有毒的	有毒			venenosa	venenosa	beracun		giftige	velenoso	venimeux	zehirli	ядовитые	سامة	जहरीली	
scoop	鏟子		スクープ	숟가락	primicia	furo	sendok	múc	knüller	scoop	scoop	kepçe	сенсация		स्कूप	
transform	使轉換	轉換	変換	변환	transformarse	transforme	transformasi	biến	verwandeln	trasforma	transformer	dönüşümü	преобразовать	تحويل	रूपांतरण	
survey	縱覽	調查	調査	설문조사	encuesta	inquérito	survei	survey	erhebung	indagine	enquête	anket	обследование	استبيان	सर्वेक्षण	สำรวจ
microphone	擴音器	麥克風		마이크로	micrófono	microfone	mikrofon	micro	mikro	microfono	micro	mikrofon	микрофон	الميكروفون	माइक्रोफ़ोन	ไมโครโฟน
spear	矛	長矛		스피어	lanza	lança	tombak	xiên	speer	lancia	lance	mızrak	копье	الرمح	भाला	หอน
baggage	行李	行李	荷物	수화물	equipaje	bagagem	bagasi		gepäck	bagagli	bagages	bagaj	багаж	متاع		สัมภาระ
claw	爪	爪			garra	garra	mencakar	claw	klaue	artigli	griffes	pençe	коготь	مخلب	पंजों	
misfortune	不幸		不運	불행	desgracia	infortúnio	musibah		unglück	disgrazie	malheurs	şanssızlık	несчастье		दुर्भाग्य	
gifted	有天才的	禮物	ギフト	선물	dotados	talentosa	berbakat	tặng	talentiert	dotato	doués	yetenekli	одаренных	هدية		พรสวรรค์
loosen	放鬆		緩め		aflojar	afrouxar	melonggarkan	cởi	lockern	allentare	desserrer					คลาย
involvement	卷入	參與	関与	개입	implicación	participação	keterlibatan		beteiligung	coinvolgimento	implication		вовлечение		भागीदारी	
vanish	消失				desaparecer	desaparecer	lenyap			svanire		kaybol				
weekly	周刊	每星期	毎週	주간	semanal	semanal	mingguan		wochen	settimanale	hebdo	haftalık	еженедельно	اسبوعيا	साप्ताहिक	
obtain	獲得				obtener	obter				ottenere	obtenir					
mild	溫和的	輕度	軽度	가벼운	suave	ligeiro	mild	nhẹ	leichte	lieve	doux	hafif	мягкой			อ่อน
blend	混合	混合	ブレンド	혼합	mezcla	mistura	berbaur		mischung	sfumatura	mélanger	karışımı	смесь	مزج	मिश्रण	กลมกลืน
dynasty	朝代	朝代	王朝	왕조	dinastía	dinastia	wangsa		dynastie	dinastia	dynastie	hanedanı	династии	سلالة	वंश	ราชวงศ์
roughly	概略地		おおよそ	대충	aproximadamente			khoảng	grob		grossièrement	kabaca	приблизительно			คร่าวๆ
pint	品脫		パイント		pinta		pint	panh		pinta	pinte		пинту			ไพนต์
context	上下文		コンテクスト	맥락	contexto	contexto	konteks		zusammenhang	contesto	contexte	içerik	контексте	سياق	सन्दर्भ	บริบท
fax	傳真	傳真	ファックス	팩스	faxes	fax	faks	fax	faxen	fax	télécopie	faks	факс	فاكس	फैक्स	โทรสาร
partial	部分的	局部		부분적	parciales	parcial	parsial		teilweiser	parziali	partiel	kısmi	частичный	جزئي	आंशिक	
gaze	注視	凝視	視線		mirada	olhar			blicke	sguardo	regard		взгляд			
relieve	減輕			해소	aliviar	aliviar	meringankan		entlasten		soulager					
vegetarian	素食者	吃素	ベジタリアン	채식주의	vegetarianos	vegetariana	vegetarian		vegetarische	vegetariani	végétariens	vejetaryen	вегетарианец	نباتية	शाकाहार	มังสวิรัติ
gasoline	汽油	汽油	ガソリン	가솔린	gasolina	gasolina	bensin	xăng	benzin	benzina	essence	benzin	бензин	البنزين	पेट्रोल	เบนซิน
athlete	運動員	運動員	アスリート	운동선수	deportista	atleta	atlet		athleten	atleta	athlètes	sporcu	спортсмен	رياضي	एथलीट	นักกีฬา
robber	強盜		強盗	강도	asaltante	ladrão	perampok		räuber	rapinatore	braqueur	soyguncusu	грабитель		डाकू	
conservative	保守的	保守派	保守	보수주의	conservadora	conservadora	konservatif		konservativ	conservatori	conservatisme	tutucu	консервативные	محافظ	रूढ़िवादी	อนุรักษนิยม
dismiss	解散	駁回	閉じる	무시	desestimación	rejeitar	memberhentikan		abweisen		rejeter	görevden	отклонить		छोड़ें	ยกเลิก
hum	嗡嗡聲				zumbido	zumbido	hum	hum	summen	ronzio	hum	hum	гум		हम	ฮัม
trumpet	喇叭		トランペット	트럼펫	trompeta	trombeta	terompet	trompet	trompeter	tromba	trompette	trompet	труба	بوق	तुरही	ทรัมเปต
housekeeper	主婦	管家		가정부		governanta			haushälterin	governante	gouvernante	temizlikçi	домработница			
imaginary	想像的			상상	imaginaria	imaginária	imajiner		imaginäre	immaginari	imaginaire	hayali	воображаемый	خيالي	काल्पनिक	จินตนาการ
portion	部分				porción	porção	porsi			porzione	portion	pay	порция			
await	等候								abwarten							
telescope	望遠鏡	望遠鏡	望遠鏡	망원경	telescopio	telescópio	teleskop	telescope	teleskop	telescopio	télescope	teleskop	телескопа	تلسكوب	दूरदर्शी	
verse	詩	詩句		구절	verso	verso	ayat	verse	strophe	versetto	verset	ayet	стих	الاية	आयत	ท่อน
wit	機智	機智	機知		ingenio		wit	wit	witz		wit	zekâ	остроумие			
recorder	記錄員	錄音機	レコーダー	레코더	grabador	gravador	perekam		recorder	registratore	enregistreur		диктофон			
psychologist	心理學家			심리학자	psicólogo	psicólogo	psikolog		psychologin	psicologi	psychologues	psikolog	психолог		मनोवैज्ञानिक	
estimate	估計	估計	見積もり	추정치	estimaciones	estimar	perkirakan		kostenvoranschlag	preventivo	estimation	tahmini	смета	تقديرات	एस्टीमेट	
tutor	家庭教師	家教	家庭教師	가정교사	tutora	tutor	pengajar	latin	lehrer	tutore	tuteur		репетитор		ट्यूटर	ติวเตอร์
penguin	企鵝	企鵝	ペンギン	펭귄	pingüino	pinguim	pinguin		pinguine	pinguino	manchot	penguen	пингвин	البطريق	पेंगुइन	
sew	縫紉	縫	縫う	바느질	coser	coser		khâu	nähen	cucire	coudre	dik	шить			เย็บ
rag	碎布	抹布	ラグ	rag	trapo	trapo	rag	rag	fetzen	pezza	chiffon			الخرقة		
marble	大理石	大理石	大理石	대리석	mármol	mármore	marmer		marmor	marmi	bille	mermer	мрамор	الرخام	संगमर्मर	
confuse	使混亂	混淆		혼동	confunda	confunda		confuse	verwechseln	confondono	confondre		запутать			สับสน
tow	拖	拖	けん引	견인	remolque	rebocar	tow	tow	schleppen	traino	remorquage	çekici				พ่วง
wage	工資	工資	賃金	임금	salario	salário	upah		lohn		salaire		зарплата	الاجر	मजदूरी	ค่าแรง
bankrupt	破產者	破產	破産	파산		falidos	bangkrut		bankrott	bancarotta	faillite	iflas	банкротом	افلاس	दिवालिया	
slippery	滑的	光滑			escurridizo	escorregadia	licin	trơn		scivoloso	glissante	kaypak		زلق	फिसल	ลื่น
gulf	海灣	海灣	ガルフ		golfo	golfo	teluk	vịnh	kluft	golfo	golfe	körfez	залив	خليج	खाड़ी	อ่าว
foam	泡沫	泡沫		거품	espuma	espuma	busa	xốp	schaum	schiuma	mousses	köpüklü	пены	رغوة	फोम	โฟม
numerous	很多的		多数		numerosos	numerosos			zahlreiche	numerosi	nombreux		многочисленные			
flock	獸羣	羊群	群れ		rebaño	bando	kawanan	flock	herde	stormo	troupeau	sürü	стая	قطيع	झुण्ड	
glimpse	一瞥	一瞥	ちらっと			vislumbrar		thoáng	einblick	scorcio					झलक	
kettle	茶壺	壺	やかん	주전자	tetera	chaleira	ketel	kettle	wasserkocher	bollitore	bouilloire	kettle	чайник	كيتل	केतली	
cafeteria	自助餐廳	食堂	カフェテリア	카페테리아	cafetería	lanchonete	kantin		kantine	caffetteria	cafétéria	kafeterya			कैफेटेरिया	
stitch	一針	縫針	スティッチ	스티치	stitch	stitch	jahitan	khâu	nähen		suture	dikiş	шов	غرزة	सिलाई	
dislike	嫌惡		嫌い		disgusta	antipatia			abgeneigt	antipatia	déteste	nefret	неприязнь		नापसंद	
achievement	完成	成就	功績	업적	logro	conquista	pencapaian		verwirklichung		accomplissement	başarı	достижение	الانجاز	उपलब्धियाँ	
ignorance	無知	無知	無知	무지	desconocimiento	ignorância	ketidakpedulian		unwissenheit	ignoranza	méconnaissance	cahillik	невежество	التجاهل	अज्ञानता	งมงาย
creator	上帝		クリエーター	창조주	creadora	criador	pembuat		schöpfer	creatore	créatrice	yaratıcı	творец	الخالق	निर्माता	
dynamic	動態的	動態	ダイナミック	동적	dinámicos	dinâmico	dinamis	động	dynamischen	dinamica	dynamisme	dinamik	динамические	ديناميكية	गतिशील	
distribution	分配	分布	分布	분포	reparto	repartição	distribusi		vertrieb	distribuzione	répartition	dağıtımı	распространение	توزيع	वितरण	
carpenter	木匠	木匠	大工	목수	carpintero	carpinteiro	carpenter	mộc	schreiner	falegname	charpentier	marangoz	карпентер	النجار	बढ़ई	ช่างไม้
stereo	鉛版	音響	ステレオ	스테레오	estéreo	aparelhagem	stereo	stereo	stereoanlage	autoradio	stéréo	stereo	стерео	المسجل	स्टीरियो	
juicy	多汁液的	多汁		juicy	jugosa	suculenta	berair	nhô	saftig		juteuse	sulu	сочные	جوسي	सरस	ฉ่ำ
troop	軍隊		部隊		tropa	tropa	pasukan		truppe	truppa	troupe		войска			
apparent	清晰可見的			겉보기	aparentes	aparentes			offensichtlich	apparenti	apparente		очевидной	ظاهر		
microwave	微波	微波		전자레인지	microondas	microondas	microwave		mikrowelle	microonde		mikrodalga		المايكرويف	माइक्रोवेव	ไมโครเวฟ
preparation	準備	籌備	準備	준비	preparativos	preparo	persiapan		vorbereitungen	preparazione	préparation	hazırlık	подготовка	اعداد	तैयारी	
flute	笛	笛	フルート	플룻	flauta	flauta	suling	sáo	flöte	flauto	flûte	flüt	флейта	الفلوت	बाँसुरी	
consultant	顧問	顧問	コンサルタント	컨설턴트	consultor	consultora	konsultan		beraterin	consulente	conseiller	danışmanı	консультант	مستشار	परामर्शदाता	
contribution	捐助	繳款	寄与		aportación	contributo	kontribusi		beitrag	contributo	cotisation	katkı	взнос	الاسهام	योगदान	
advisor	顧問		アドバイザー		consejera	conselheiro	penasihat		ratgeber	consigliere	conseiller	danışmanı	советник	مستشار	सलाहकार	
plumber	水管工人				plomero	encanador			klempner	idraulico	plombier	tesisatçı		السباك	प्लम्बर	
broom	掃帚	掃帚	ほうき	빗자루	escoba	vassoura	sapu	chổi	besen	scopa	balais	süpürge		بروم	झाड़ू	ไม้กวาด
curve	曲線	曲線	カーブ	곡선	curva	curva	kurva	cong	kurven	curva	courbe	eğri	кривой	منحنى	वक्र	โค้ง
ox	牛															
vase	花瓶	花瓶	花瓶	꽃병	jarrón	jarra	vas	bình	vasen	vaso	vase	vazo	вазу	الزهرية	गुलदान	แจกัน
glance	一瞥				vistazo	relance	melirik	glance	blick							
appreciation	感激	升值	鑑賞		agradecimiento	apreço	penghargaan	appreciation	anerkennung	apprezzamento	appréciation	beğeni	признательность	التقدير	सराहना	
historic	歷史上著名的			사적	historico	histórico	bersejarah		historische	storico	historique		исторические	تاريخي	ऐतिहासिक	
promote	促進	推廣	宣伝	홍보	promocionar	promover	mempromosikannya		werben	promuovere	promouvoir	tanıtımı	продвигать	الترويج	प्रचार	โปรโมต
machinery	機器	機械	機械	기계	maquinarias	maquinaria	mesin		maschinen	macchine	machinerie	makinalar	механизм	الالات	मशीनों	เครื่องจักร
scholar	學者	學人	学者	학자	erudito	erudito	cendekia		gelehrten	studioso	érudit	alim	учёный	الباحث	विद्वान	บัณฑิต
handkerchief	手帕	手絹	ハンカチ	손수건	pañuelo	lenço	saputangan		taschentuch	fazzoletto	mouchoir	mendil	платок		रूमाल	ผ้าเช็ดหน้า
translator	翻譯者		翻訳	번역기	traductor	tradutor	penerjemah	dịch	übersetzerin	traduttore	traducteurs	tercüman	переводчик	مترجم	अनुवादक	ล่าม
academic	學院的	學術	アカデミック	학문	académicos	acadêmica	akademik		akademiker	accademico	académiques	akademik	академических	اكاديمية	शैक्षिक	วิชาการ
category	種類	類別	カテゴリー	카테고리	categoria	categoria	kategori	loại	kategorien	categoria	catégorie	kategori	категория	الفئة	श्रेणी	
comparison	比較	對比		비교	comparación	comparação	perbandingan		vergleich	raffronto	comparatif	karşılaştırma	сопоставление	مقارنة	तुलना	เทียบ
freshman	新手		一年生	신입생		calouro	freshman	freshman	freshman	matricola		çömez				
admission	準許進入	接納	入場	입장료	admisión	admissão	pengakuan		aufnahme	ammissione	admission		допуск	القبول	दाखिले	
tropical	熱帶的	熱帶	トロピカル	열대	trópico	tropical	tropis	tropical	tropen	tropicali	tropiques	tropikal	тропических	الاستوائية	उष्ण	
grind	磨	磨	グラインドコア		moler	moagem	menggiling	xay	mahlen	macinare	broyer	eziyet			पीसने	บด
dine	用正餐				cenar	jante									खाने	
limb	四肢	肢			miembro			lem	glied	arto		uzuv	конечности	طرف		
considerable	相當的				considerables	consideráveis			beträchtliche	notevole	considérable					
inspire	使感動	激發	鼓舞		inspirar	inspirar	menginspirasi		inspiriert	ispirare	inspirez	ilham		الهم		
ripe	成熟的	成熟			maduras	madura	masak	chín	reif	maturo	mûres	olgun	спелые		पके	สุก
gigantic	巨人般的				gigantesca	gigantesca	raksasa		riesig	gigantesca	gigantesques	devasa	гигантская			
chilly	寒冷的		肌寒い					chilly	kalt	freddo		soğuk	прохладно			หนาว
feedback	反饋	回饋	フィードバック	피드백	comentarios	opiniões	masukan		rückmeldung	commenti	commentaires	görüşler	отклики	ملاحظات	फीडबैक	
pickle	鹽滷	泡菜	ピクルス	피클	pepinillo	picles	acar		gurke	sottaceti	cornichon	turşu	огурец	المخلل	अचार	ดอง
monthly	月刊	月刊	毎月	월간	mensualmente	mensal	perbulan		monatlich	mensilmente	mensuel	aylık	месячные	الشهري	मासिक	
tickle	胳肢				cosquillas	cócegas	menggelitik			solletico	chatouille	gidi			गुदगुदी	
convenience	方便		便宜	편의	conveniencia	conveniência	kenyamanan		komfort	praticità	commodités	kolaylık	удобства			
flashlight	手電筒			플레시	linterna	lanterna	senter		taschenlampe	torcia	torche	fener	фонарь	المصباح		ไฟฉาย
greeting	祝賀	問候	あいさつ	인사	saludo	cumprimento	greet		begrüßung	saluto	salutation	karşılama	приветствие	تحية	ग्रीटिंग	
experimental	實驗的	實驗		실험	experimentación	experimentais	percobaan		experimenteller	sperimentale	expérimental	deneysel	экспериментальных	تجريبية	प्रयोगात्मक	ทดลอง
keyboard	鍵盤	鍵盤	キーボード	키보드	teclado	teclado	keyboard		tastatur	tastiera	clavier	klavye	клавиатуры		कीबोर्ड	แป้นพิมพ์
cherish	珍愛	珍惜	チェリッシュ	소중히		valorize	hargai		schätzen	cherish	chéris				दुलारे	ทะนุถนอม
unity	一致	統一	統一	통일	unidad	unidade	bhinneka	unity	einigkeit	unità	unité	birlik	единства	وحدة	एकता	สามัคคี
allowance	津貼	津貼	手当		subsidio	mesada	tunjangan		zulage		allocation	harçlık	пособие	بدل	भत्ता	
idle	懶惰的	閒置	アイドル		ociosos	inativo	menganggur		leerlauf	inattività	inactif	aylak		عاطل	निष्क्रिय	
riddle	謎	謎語	なぞなぞ	수수께끼	acertijo	enigma			rätsel	indovinello	énigme	bilmece	загадка	لغز		ปริศนา
publisher	出版者	出版社	出版	출판사	editor	editor	penerbit		verlage	editore	éditeur	yayıncı	издательство	الناشر	प्रकाशक	
marathon	馬拉鬆	馬拉松	マラソン	마라톤	maratón	maratona	maraton	marathon	marathon	maratona	marathon	maratonu	марафон	ماراثون	मैराथन	มาราธอน
burglar	竊賊				ladrón	assaltante	pencuri		einbrecher	ladro	cambrioleur	hırsız	грабитель			
infant	嬰兒	嬰兒	幼児	영아	infante	infante	bayi		kind	neonato	nourrisson		младенческой	الرضيع	शिशु	ทารก
hydrogen	氫	氫氣	水素	수소	hidrógeno	hidrogénio	hidrogen	hidro	wasserstoff	idrogeno	hydrogène	hidrojen	водорода	الهيدروجين	हाइड्रोजन	ไฮโดรเจน
kindergarten	幼稚園	幼兒園	幼稚園		guardería	infantário	tk		vorschule	asilo	maternelle	anaokulu	садик	روضة	किंडरगार्टन	อนุบาล
adapt	使適應	適應	適応	적응	adaptarse	adaptar	adaptasi		anpassen	adattati	adapter		адаптироваться	التكيف		
isolation	隔絕	隔絕	隔離	격리	aislamiento	isolamento	isolasi		isolieren	isolamento	isolement	izole	изоляция	عزلة	अलगाव	
ribbon	緞帶	絲帶	リボン	리본	listón	fita	pita	ribbon	band	nastro	ruban	kurdele	лента	الشريط	फीता	โบว์
chimney	煙囪	煙囪	煙突	굴뚝	chimenea	chaminé	cerobong	chimney	kamin	camino	cheminée	baca	дымоход	المدخنة	चिमनी	
tailor	裁縫	裁縫	仕立て屋	양복점	sastre	alfaiate	penjahit		schneider	sarto	tailleur	terzi	портной	خياط	दर्जी	
blouse	寬鬆的上衣	上衣	ブラウス	블라우스	blusa	blusa	blus		bluse	camicia	chemisier	bluz			ब्लाउज	เสื้อ
rhyme	韻	韻律			rima	rima	sajak	rim	reim	rime	rime	kafiyeli	рифма	قافية	छंद	คล้อง
marker	作記號的人	標記	マーカー	마커	marcador	marcador	spidol	marker	marker	marcatore	marqueur	işaret	маркер		मार्कर	
courageous	勇敢的				valeroso	corajoso	berani	courageous	mutigen	coraggiosi	courageux	cesaretli	смелые		साहसी	
heap	堆	堆堆	ヒープ				tumpukan	đống	heap		tas	yığın	кучи			
moreover	而且											üstelik				
airline	航線	航空公司		항공	aerolínea		maskapai		fluggesellschaften			havayolları	авиакомпании		एयरलाइन	
surround	包圍	包圍			rodean	cercar	mengelilingi		umzingelt	circondano	encercler	etrafını	окружают	تحيط	घेर	ล้อม
fright	驚駭				susto	susto	ketakutan			spavento	frayeur		страха			
berry	漿果	漿果	ベリー	베리베리	baya	baga	berry	berry	beeren	bacche	baie	berry	берри	بيري	बेरी	
contribute	有助於				contribuya	contribua	menyumbangkan	góp	beitragen	contribuisce	cotiser	katkıda			योगदान	
disk	圓盤	碟片	ディスク	디스크	disco	disquete	diska	đĩa	scheibe	dischetto	disque	disk	диск	قرص	डिस्क	ดิสก์
obstacle	障礙	障礙		장애물	obstáculo	obstáculo	kendala		hürde	ostacolo	obstacle	engel	препятствием	عائق	बाधा	อุปสรรค
disgust	厭惡	厭惡	嫌悪	혐오	asco	nojo	jijik		abscheu	disgusto	dégoût	iğrenme	отвращения	الاشمئزاز		
arise	站立				levántate	surgir			entstehen	sorgono		yüksel	возникнуть	تنشا	उठता	
conductor	領導者	指揮	車掌		revisor	maestro	kondektur	conductor	dirigenten	conduttore	conducteur	iletken	дирижёр	موصل	कंडक्टर	
gender	性	性別	性別	성별	género	género	gender		geschlecht	sesso	sexe	cinsiyeti	пол	الجنسانية	लिंग	เพศ
dispute	爭論	爭端	申し立て	분쟁	contencioso	litígio	sengketa		anfechten	vertenza	contestation	itiraz	спор	نزاع	विवाद	
bind	綁	裝訂	製本		obligar	vincular	mengikat	đính	binden	impegnare	lier	bağlamak	связать	الزام		เชื่อม
bundle	捆	叢		번들	paquete	pacote	bundel	gói	bündeln	fascio	paquet	demet	bundle	الحزمة	बंडल	
shameful	可恥的				vergonzosa	vergonhoso	memalukan		beschämend	vergognosa	honteuse		стыдно		शर्मनाक	
atom	原子	原子	原子	원자	átomo	átomo	atom	nguyên	atome	atomo	atome	atom	атом	ذرة	अणु	อะตอม
regional	地方的				regionales	regionais	regional		regionalen	regionali	régionales	bölgesel	региональные	اقليمية	क्षेत्रीय	ภูมิภาค
stool	凳子	凳子		대변	taburete	fezes	bangku		stuhl	sgabello	tabouret				स्टूल	อุจจาระ
postpone	延遲	推遲	延期		posponer	adiar	menunda		vertagen	rinviare	différer	ertelemek	отложить	تاجيل		
optimistic	樂觀的	樂觀			optimista	optimista	optimis		optimistischen	ottimismo	optimiste	iyimser	оптимизм	متفائل	आशावादी	
skate	溜冰	滑冰	スケート	스케이트	patinar	skate	berseluncur		skate	pattini	patinage	paten	скейт		स्केट	
beetle	甲蟲	甲蟲	ビートル		escarabajo	besouro	kumbang	bọ	käfer	scarabeo	coccinelle	böcek	жук	الخنفساء	भृंग	ด้วง
fireplace	壁爐	壁爐	暖炉		chimenea	lareira	perapian		kamin	caminetto	cheminée	şömine	камин	الموقد	अंगीठी	ผิง
shampoo	洗頭		シャンプー	샴푸	champú	shampoo	sampo		shampoo	shampoo	shampoing	şampuan		شامبو	शैम्पू	แชมพู
motivation	動機	動機	モチベーション	동기	motivación	motivação	motivasi		motivieren	motivazione	motivations	motivasyon	мотивации	دافع	हौसला	
mist	霧	迷霧		안개	bruma	névoa	kabut	mist	nebel	nebbia	brumes	sis	туман	الضباب	धुंध	หมอก
sculpture	雕刻	雕塑	彫刻	조각상	escultura	esculturas	patung		skulptur	scultura	sculptures	heykel	скульптуры	النحت	मूर्तिकला	ประติมากรรม
merit	優點		メリット		méritos	méritos	merit		verdienen	merito	mérites		заслуги	الجدارة	मेरिट	
sway	搖擺	搖擺	sway		influencia	sway	goyangan	sway		sway	influencer	sway				แกว่ง
arch	拱門	拱	アーチ	아치	arco	arcos	lengkungan	vòm	bogen	arco	voûte	kemer	arch	قوس	चाप	อาร์ช
stem	莖	莖		줄기	tallo	caule	batang	cuống	stammzellen	fusto	tige		стволовых	جذعية	तना	ก้าน
disc	圓盤	碟片	ディスク	디스크	disco	disco	diska	đĩa	scheibe	dischi	disque	disk	диск	قرص	डिस्क	แผ่น
percentage	百分比	百分比	割合	퍼센트	porcentaje	porcentagem	persentase		prozent	percentuale	pourcentages	yüzde	проценты		प्रतिशत	เปอร์เซนต์
bravery	勇敢	英勇	勇気	용기	valentía	coragem	keberanian		mut	coraggio	courage	cesaret	храбрость		बहादुरी	
cradle	搖籃	搖籃			cuna	berço	buaian	nôi	wiege	culla	berceau	beşik	колыбели	مهد	पालना	เปล
leopard	豹	豹	ヒョウ	레오파르트	leopardo	leopardo	leopard	leopard	leopard	leopardo	léopard	leopar	леопард	الفهد	चीता	
magnet	磁鐵	磁鐵	磁石	자석	imán	imã	magnet	magnet	magneten	magnete	aimant	mıknatıs	магнит	المغناطيس	चुम्बक	
shady	蔭涼的		いかがわしい		turbio	shady	teduh	shady	shady	losco	louche	shady	shady	شادي	छायादार	
resolution	解析	決議	解像度	해상도	resolución	resolução	resolusi	vụn	auflösung	risoluzione	résolution	çözünürlük	разрешение	قرار	समाधान	
scenery	風景	風景	風景	경치	paisaje	paisagens	pemandangan		kulisse	scenografia	paysage	sahneler	пейзажи		नजारा	ทัศนียภาพ
wink	眨眼	眨眼	ウインク	윙크	guiño	wink	kedip	wink	wink	occhiolino	clin	wink		ينك		
buffet	自助餐	自助餐	ビュッフェ	뷔페	bufé	buffet	prasmanan	buffet	buffet	buffet	buffet	büfe	буфет	بوفيه	बुफे	บุฟเฟ่ต์
dense	密集的	稠密	濃密		densa	densa	padat		dichtes	densa	denses	yoğun	плотный	كثيف	सघन	
bulb	球莖	燈泡	球根	전구	bombilla	lâmpada	bohlam		birne	lampadina	ampoule	ampul	лампочка		बल्ब	
philosopher	哲學家	哲學家		철학자	filósofo	filósofo	filsuf		philosoph	filosofo	philosophes	filozof	философ	الفيلسوف	दार्शनिक	ปรัชญา
drip	水滴	滴水	点滴		goteo	gota	menetes	drip	tropfen	goccia	goutte	damla	кап		ड्रिप	หยด
ongoing	前進的			진행중			berlangsung		laufende				текущих	جارية	जारी	
flatter	奉承								flacher	lusinga	flatte				खुशामद	ยกยอ
indication	指示				indicación	indicação	indikasi		angabe	indicazione	indication	belirti				
lace	飾帶	蕾絲	レース	레이스	encaje	rendas	renda	ren	spitzen	pizzo	lacets	dantelli	кружева	الرباط	फीता	
dolphin	海豚	海豚	ドルフィン	돌고래	delfín	golfinho	dolphin	dolphin	delfin	delfino	dauphins	yunus	дельфин	دولفين		
depart	離開		出発	출발	partir	partir			abfahren				отходить		निकलें	
monument	紀念碑	碑	モニュメント	기념탑	monumento	monumento	tugu		sehenswürdigkeit	monumento	monument	anıt	памятник	النصب	मकबरा	อนุสาวรีย์
invade	侵入			침략	invadir	invadir			invasion	invadere	envahir	istila				
assemble	集合		集まる	조립	reunir		merakit		zusammenstellen	assemblare	assembler		собрать		इकट्ठे	
amusement	興味		アミューズメント	놀이	diversiones		hiburan		amüsieren	divertimento	amusement				मनोरंजन	
generosity	慷慨	慷慨	寛大		generosidad	generosidade	kemurahan		großzügigkeit	generosità	générosité	cömertlik	щедрости	الكرم	उदारता	
analyze	分析		分析	분석	analizar	analisa	analisa		analyse	analizza	analysent		анализировать	تحليل		วิเคราะห์
parachute	降落傘	降落傘	パラシュート	낙하산	paracaídas	paraquedas	parasut	dù	fallschirm	paracadute	parachutisme	paraşütle	парашют	المظلة	पैराशूट	ชูชีพ
frustration	挫折	沮喪		좌절	frustración	frustração	frustasi		frustriert	frustrazioni	frustré	hüsran	расстройство	الاحباط	हताशा	
significance	重要性				importancia	significância	makna		signifikanz	significato	signification	önemi	значимость	دلالة		
intuition	直覺	直覺	直観	직감	intuición	intuição	intuisi		gespür	intuizioni	intuitions	önsezi	интуиции	حدس	अंतर्ज्ञान	สัญชาตญาณ
consequence	結果	後果	帰結		consecuencia	conseqüência	konsekuensi		konsequenz	conseguenza	conséquence	sonucu	следствием			
peep	一瞥	窺視	覗き		peep	peep	mengintip	chíp	peep	peep	peep	dikiz	пип			
ache	疼痛								ache					وجع		
emerge	浮現		emerge		emerger	emergir	emerge	emerge		emergere	émergent					
sympathetic	有同情心的				simpático		simpatik	sympathetic	verständnisvoll		compatissant	sempatik		متعاطف	सहानुभूतिपूर्ण	
mineral	礦物	礦物質	鉱物	미네랄	minerales	minerais	mineral	khoáng	mineralische	minerale	minéral	maden	минеральных	معادن	खनिज	แร่
oppose	反對				oponerse	opor	menentang		widersetzen	opporsi	opposer		противостоять			
bamboo	竹子	竹		대나무	bambú	bambu	bambu	tre	bambus	bambù	bambou	bambu	бамбук	الخيزران	बांस	ไผ่
electronics	電子學	電子	エレクトロニクス	일렉트로닉스	electrónicos	eletrônica	elektronika		elektrotechnik	elettronica	electronique	elektronik	электроники	الالكترونيات		อิเล็กทรอนิกส์
meaningful	意味深長的	有意義		의미있는	significativo	significativo	berarti		sinnvoll	significativo	significative	anlamlı	значимых		सार्थक	
cruelty	殘酷	殘酷			crueldad	crueldade	kekejaman	cruelty	grausam	crudeltà	cruauté	zulüm	жестокость	قسوة	क्रूरता	
headline	大標題	頭條	見出し	헤드라인	titulares	cabeçalho	judul		schlagzeilen		manchette	başlık	заголовок		शीर्षक	หัวข้อ
tablet	平板	牌匾	タブレット	태블릿	tabletas	tábua	tablet	tablet	tablette	compressa	tablette	tablet	планшет	لوح	टेबलेट	
founder	創立者	創辦人	創始者	설립자	fundadores	fundador	pendiri		gründer	fondatore	fondateur	kurucu	основатель	مؤسس	संस्थापक	
occasional	偶然的	偶而			ocasionales	ocasionalmente	sesekali		gelegentliche	occasionale	occasionnels			عرضية		
tame	馴服的	馴服			domesticado	domar	jinak	tame	zähmen	addomesticato	apprivoiser	evcil	приручить	ترويض		เชื่อง
criticism	批評	批評	批評	평론	críticas	críticas	kritik		kritikpunkte	critiche	critique	eleştiri	критика	الانتقاد	आलोचना	วิจารณ์
mend	改進	修補				remendar			bessern							
athletic	運動的		アスレチック	애슬레틱	atlética	atlética	atletik	athletic	sportliche	atletico	athlétique	atletik	спортивный	رياضي	एथलेटिक	นักกีฬา
evaluation	評估	評價	評価	평가	evaluación	avaliação	evaluasi		bewertung	valutazione	évaluation	değerlendirme	оценка	تقييم	मूल्यांकन	
cube	立方體	立方	立方体	정육면체	cubo	cubo	kubus	rubik	würfel	cubo	cubique	küp	кубик	المكعب	घन	ลูกบาศก์
dye	顏料	染色	染める	염색	tintura	tintura	pewarna	nhuộm	farbstoff	tintura	colorant	boya	краситель	صبغة	डाई	
damp	潮溼	潮濕	湿気			húmido	lembab		feucht	umido	humide	nemli	сырости		नम	
remedy	藥物	補救	救済		remedio	remédio			rechtsmittel	rimedio	remède	çare		الانتصاف	उपाय	
oral	口試	口頭	口頭	구강	orales	orais	lisan		orale	orale	orale	ağız	устный	شفوية	मौखिक	
apron	圍裙	停機坪	エプロン		delantal	avental	celemek		vorfeld	grembiule	tablier	önlük	фартук		एप्रन	
dim	暗淡的	昏暗	薄暗い	어둡게	dim	dim	redup	dim	dim	dim	dim	loş	дим	ديم	डिम	
steep	浸漬	陡			empinada	íngreme	curam	dốc	steile	ripido	raide	sarp	крутых			
automobile	汽車		自動車	자동차	automóviles	automóvel	mobil		automobil	automobile	automobile	otomobil	автомобиль			รถยนต์
accidental	意外的				accidentales	acidentais	disengaja		unbeabsichtigt	accidentale	accidentels	kazara	случайное		आकस्मिक	
convey	傳達					transmita	menyampaikan		vermitteln							
mushroom	蘑菇形物	香菇	キノコ	버섯	hongo	cogumelos	jamur	nấm	pilzen	fungo	champignons	mantarlı	гриб	فطر	मशरूम	เห็ด
annoy	使惱怒				molestar	irritar			ärgern	infastidire	agacer		раздражать			รำคาญ
loaf	一條面包						roti	loaf	brot	pagnotta				رغيف		
plum	李子	李子	スモモ	자두	ciruelas	ameixa	prem	mận	pflaumen	prugna	prune	erik		بلم	प्लम	
distinct	清楚的		distinct	뚜렷한		distinta		reel		distinti	distinctes	belirgin		متميز	पृथक	
furthermore	此外											dahası				
circulation	流通	環流	循環	순환	circulación	circulação	sirkulasi		umlauf	circolazione	circulation	dolaşım	тираж	تداول	परिसंचरण	
receiver	接收器			수신자	receptor	receptor	penerima	receiver	empfängers	ricevente	récepteur	alıcı	получатель			ผู้รับ
necessity	需要	必要性	必要性		necesidad	necessidade	kebutuhan		bedürfnis	necessità	nécessité	ihtiyaç	нужда	ضرورة		
scold	好罵街的人				regañar	repreender	marahi	chửi			gronder		ругать			
brunch	早午餐		ブランチ	브런치	almuerzo		brunch		brunch	brunch	brunch		бранч			
conventional	傳統的				convencionales	convencionais	konvensional	conventional	konventionellen	convenzionale	conventionnelle		обычных	التقليدية		
countable	能算的					contável	countable			numerabile			счётное		गणनीय	
prosperity	繁榮	繁榮	繁栄	번영	prosperidad	prosperidade	kemakmuran	vượng	wohlfahrt	prosperità	prospérité	refah	благосостояние	الرخاء	समृद्धि	
literary	文學的	文學		문학	literaria	literária	sastra		literarische	letterari	littéraire	edebi	литературных	ادبي	साहित्यिक	วรรณคดี
install	安裝	安裝	インストール	설치하기	instalación	instala	pasang		installation	installazione	installer	kurulum	установка	تثبيت	स्थापना	
dependent	依賴他人者	依賴	依存	종속	dependientes	dependentes	bergantung		abhängig	dipendente	dépendant	bağımlı			आश्रित	
bandage	繃帶	紗布	包帯	붕대	vendaje	curativo	perban		verband	cerotto	pansement	bandaj	бинт	ضمادة		
litter	垃圾		ごみ		camada	ninhada	tandu	kiệu	wurf	lettiera	détritus					กระบะ
probable	很可能的				probables	prováveis			vermutlich	probabili	probables	muhtemel		المحتمل		
expansion	擴充	膨脹	膨張	팽창	ampliación	expansão	perluasan		ausweitung	espansione	agrandissement	genişleme	расширение	التوسع	विस्तार	
haste	匆忙				prisa	pressa			eile	fretta	hâte		спешке		जल्दबाजी	
input	輸入	投入	入力	입력	aportación	entrada	masukkan	nhập	eingang	immissione		giriş	вклад	ادخال	इनपुट	
exaggerate	誇大		誇張	과장	exagera	exagerar			übertreiben	esagerare	exagérer					
pineapple	鳳梨	鳳梨	パイナップル	파인애플	piña	abacaxi	nanas	dứa	ananas	ananas	ananas	ananas	ананас		अनानास	สับปะรด
workout	試驗	鍛鍊			entrenamiento	malhar	latihan	workout	trainieren	allenamento	entrainement	idman	тренировки	التمرين	कसरत	
vacant	空的	出缺			vacante	vago			frei	vacante	vacants		вакантные	شاغر		ว่างๆ
hasty	匆匆的				apresurada	precipitada	gesa	hasty	eilig	affrettata	hâtive	aceleci	поспешных			
colorful	華美的	色彩繽紛	カラフル	화려하다	coloridas	coloridas	berwarna		bunten	colorati	coloré	rengarenk	разноцветные	ملون	रंगीन	สีสัน
acquire	獲得			습득	adquiera	adquira	memperoleh		erwerben	acquisire	acquérir	elde	приобретать	اكتساب		
occupy	佔領	佔據			ocupen	ocupam	menempati	chiếm	besetzen	occupare	occupent		занимают	احتلال		
critic	批評家	評論家	評論家	평론	crítico	crítico	kritikus		kritiker	critica	critique	eleştiri	критик	ناقد	आलोचक	
greasy	油膩的					gorduroso	berminyak	nhờn	fettig	unto	grasse	yağlı	жирные	دهني	चिकनी	เลี่ยน
fossil	化石	化石	化石	화석	fósil	fóssil	fosil	fossil	fossilen	fossile	fossile	fosil	ископаемых		जीवाश्म	ดึกดำบรรพ์
educational	教育的	教育		교육	educativo	educacionais	edukasi		bildungs		éducatif	eğitici		التعليمية	शैक्षणिक	
rejection	拒絕	拒絕	拒絶	거부	rechazo	rejeição	penolakan		absage	rifiuto	rejet	ret	отказ	الرفض	अस्वीकृति	
lighthouse	燈塔	燈塔	灯台	등대	faro	farol	mercusuar		leuchtturm	faro	phare	fener	маяк	منارة		ประภาคาร
wed	與...結婚		水曜日	수요일		qua	mengawinkan	wed	verheiratet	mer		izdivaç	ср		बुध	วิวาห์
ingredient	成分	成分	材料	재료	ingrediente	ingrediente	bahan		bestandteil	ingrediente	ingrédient	içindekiler	ингредиент	المكون	संघटक	
clarify	澄清				clarificar	clarificar	perjelas		klären	chiarisce	clarifier	açıklayın	уточнить			ชี้แจง
dairy	牛奶公司	乳製品	酪農	낙농	lecheras	lacticínios	susu	dairy	milchprodukte	latticini	laiterie	süt	молочных	الالبان	डेरी	นม
attach	附上	附上	添付	첨부	adjuntar	anexar	lampirkan		anhängen	allega	joindre	ekle	приложить		संलग्न	แนบ
slope	傾斜	坡	スロープ	경사	pendiente	ladeira	kemiringan	dốc	gefälle	pendenza	pente	slope	склоне	المنحدر	ढाल	
impose	徵		課す		imponer	imponha	memaksakan		aufzwingen	imporre	imposer		навязать	فرض	थोपने	
frequent	時常發生的	頻繁	頻繁	잦은	frecuente	frequentes	sering		häufig	frequenti	fréquentes		частое	متكرر	बारंबार	บ่อย
calculate	計算	計算	計算	계산하기	calcula	calcula	hitung	tính	kalkulation	calcola	calculer	hesapla	вычислить	احسب	गणना	คำนวณ
mischief	損害	惡作劇	いたずら		travesuras	travessuras	kenakalan		unfug		malice	bozgunculuk		ايذاء	बिगाड़	วิปริต
flexible	易曲的	靈活	フレキシブル	융통성	flexibles	flexíveis	fleksibel	dẻo	flexibel	flessibilità	souple	esnek	гибкость	مرنة	लचीले	ยืดหยุ่น
icy	冰的				helada	gelada		icy	eisigen		glacée	buzlu	ледяной			
composition	作文		合成	합성	composición	composição	komposisi		zusammensetzung	composizione	composition	kompozisyon	композиция	التشكيل	संरचना	
napkin	餐巾	餐巾	ナプキン		servilleta	guardanapos	serbet			tovagliolo	serviette	peçete			नैपकिन	
muddy	泥濘的	泥濘			muddy	muddy	berlumpur		muddy	muddy	boueux	çamurlu	мадди			
mosquito	蚊子	蚊		모기	mosquitos	mosquitos	nyamuk	muỗi	mücken	zanzara	moustiques	sivrisinek		البعوض	मच्छर	ยุง
meadow	草地	草地	草地	초원	prado	campina			wiese	prato	prairies	çayır	луг	المرج	मर्ग	
needy	貧窮的				necesitada	carente			bedürftige	bisognosa	nécessiteux	muhtaç	нуждающимся	محتاج	जरूरतमंद	
prominent	卓越的				prominentes	proeminente			prominenten			tanınmış	видных	بارزة		
hairdresser	美發師	理髮師	美容師	미용사	peluquera	cabeleireiro			friseur	parrucchiere	coiffeur	berber	парикмахер	مصفف		
paw	爪	爪			pata	pata	cakar	paw	pfote	zampa	patte	pati	лапу		पं	ตีน
carve	雕刻	雕刻	刻む		tallar	esculpir	ukir	khắc	schnitzen		sculpter	oymak				แล่
commerce	商業	商務	商業	상거래	comercio	comércio	perdagangan		geschäfte	commercio	commerce	ticaret	коммерции	تجارة	वाणिज्य	พาณิชย์
pea	豌豆	豌豆	エンドウ	완두콩	guisante	ervilha	pea		erbse	piselli	pois	bezelye	горошек		मटर	
admirable	可欽佩的				admirables	admirável	mengagumkan		bewundernswert	ammirevole	admirables	takdire			सराहनीय	
parcel	包裹	包裹	包み	소포	paquete	parcela		parcel	parzellen	pacco	parcelle	paket	посылка	طرد	पार्सल	พัสดุ
isolate	使隔離	孤立		고립어	aislada	isolar	mengisolasi		isolieren	isolare	isole	izole	изолировать	عزل		
tighten	勒緊	收緊			apriete	apertar			enger	stringere	serrer		ужесточить			
lettuce	萵苣	生菜	レタス	양상추	lechuga	alface	selada	diếp	salate	lattuga	laitues	marul		الخس	सलाद	
inferior	次等的	劣等			inferiores	inferiores		inferior	unterlegen	inferiori	inférieurs	kalitesiz			अवर	ด้อย
tolerance	寬容	容忍	許容	관용	tolerancia	tolerância	toleransi		toleranz	tolleranza	tolérance	tolerans	допуск	التسامح	सहिष्णुता	
zipper	拉鏈	拉鏈	ジッパー		cremallera	fecho	resleting	zipper	reißverschluss	cerniera	braguette	fermuar	молния	سحاب	जिपर	ซิบ
acceptance	接受	驗收	承諾	합격	aceptación	aceitação	kepasrahan		abnahme	accettazione	acceptation	kabul	принятие	القبول	स्वीकृति	
traveler	旅行者		トラベラー	트래블러	viajero	viajante	pengembara		reisender	viaggiatore	voyageur	yolcu	путешественник	المسافر	मुसाफ़िर	
hopeful	有希望之人			희망	esperanzador	esperançoso	berharap		hoffnungsvoll			umutlu	надежда		उम्मीद	
efficiency	效率	效率	効率	효율성	eficiencia	eficiência	efisiensi		wirkungsgrad	efficienza	efficacité	verimlilik	эффективность	كفاءة	कार्यकुशलता	ประสิทธิภาพ
consume	消耗				consumir	consumir	mengkonsumsi		konsum	consuma	consommer		потребляют	تستهلك		
pancake	薄烤餅	煎餅	ホットケーキ	팬케이크	panqueques	panqueca	panekuk		pfannkuchen	frittella	crêpe	krep			पैनकेक	
contrast	差別	對比	コントラスト	콘트라스트	contrastes	contrastes	kontras		gegensatz	contrasto	contrastes	kontrast	контраст	التباين	कंट्रास्ट	
distribute	分配			배포	distribuya	distribui	mendistribusikan		vertreiben	distribuire	distribue	dağıtmak	распределять	توزع	वितरित	
flea	跳蚤	跳蚤	ノミ	플리즈	pulgas	pulgas	loak	flea	floh	pulci	puces	pire		فلي	पिस्सू	
cone	圓錐體	錐	円錐	원뿔	cono	cone	kerucut	nón	kegel	cono	cône	koni	конус	المخروط	शंकु	กรวย
equality	平等	平等	平等	평등	igualdad	igualdade	persamaan		gleichberechtigung	parità	égalité	eşitlik	равенство	المساواة	समानता	
insert	插入物	插入	挿入	삽입	inserte	insira	masukkan	chèn	einfügen	inserire	insérer	ekle	вставка	تدرج	प्रविष्ट	แทรก
inspect	檢查			점검	inspeccionar	inspecionar	inspeksi		inspizieren	ispezionare	inspecter					
bulletin	公告		掲示		boletín	boletim	buletin	bulletin	bulletin	bollettino	bulletin	bülteni	бюллетень	نشرة	बुलेटिन	
knob	把手	旋鈕	ノブ	손잡이	perilla	maçaneta	kenop	knob		manopola				مقبض	साँकल	
melon	瓜	瓜	メロン	멜론	melón	melão	melon		melone	meloni	melons	karpuz		ميلون		แตงโม
profitable	有利潤的	有利可圖			rentables	rentáveis	menguntungkan		profitabel	redditizia	rentable	karlı	выгодно	مربحة	लाभप्रद	กำไร
productive	能生產的			생산적	productivo	produtivas	produktif		produktiver	produttivi	productives	verimli	производственного	منتجة	उत्पादक	ประสิทธิ์
leisure	空閒	休閒	レジャー	레저	esparcimiento	lazer			freizeitgestaltung		loisirs		досуг		फुरसत	สันทนาการ
vitamin	維生素	維生素	ビタミン	비타민	vitaminas	vitaminas	vitamin	vitamin	vitamine	vitamine	vitamine	vitamini	витамины	فيتامين	विटामिन	วิตามิน
absorb	吸收	吸收		흡수	absorber	absorvem	menyerap		aufnehmen	assorbire	absorber	absorbe	поглотить		अवशोषित	ซึมซับ
influential	有影響的				influyentes	influente	berpengaruh		einflussreichen	influente	influente	etkili	влиятельный	مؤثر		
ownership	所有權	所有權			titularidad	apropriação	kepemilikan		eigentumsrecht	proprietà	appropriation	mülkiyet	владение	ملكية	स्वामित्व	กรรมสิทธิ์
racial	人種的				raciales	raciais	rasial		rassen	razziale	raciale	irksal	расовая	عرقية	जातिगत	
economics	經濟學	經濟學		경제학	económico	economia	ekonomi		wirtschaftswissenschaften	economia	économie	ekonomi	экономика	اقتصاد	अर्थशास्त्र	เศรษฐศาสตร์
tremble	戰栗				tiemblan	tremer	gemetar			tremare	tremblent					
remark	評論			발언		observação			bemerkungen		remarque		замечание			หมายเหตุ
popularity	名聲	人氣	人気	인기	popularidad	popularidade	popularitas		beliebtheit	popolarità	popularité	popülerlik	популярность	شعبية	लोकप्रियता	
portable	可攜帶的		ポータブル	포터블	portátil	portátil	portabel		tragbaren	portatili	portatifs	portatif	переносных	محمولة	पोर्टेबल	
hesitation	猶豫	猶豫		망설임	vacilación	hesitação			zögert	esitazioni	hésitation	tereddüt	колебаний		हिचकिचाहट	
telegraph	電報	電報	電報	텔레그래프	telégrafo	telégrafo	telegraf	telegraph	telegraph	telegrafo	télégraphe	telgraf	телеграф	التلغراف	टेलीग्राफ	โทรเลข
respectful	表示尊敬的				respetuoso	respeitador			respektvoll	rispettosi	respectueux	saygılı			सादर	
doughnut	油炸圈餅		ドーナッツ	도넛	dona	donut	donat			ciambella	donut	donut	пончик	دونات		
surroundings	環境	周邊	周辺	둘러싸인	alrededores	envolvente	sekitarnya	quây	umfeld	dintorni	environs	çevre	окружение	المحيطة	परिवेश	
cooperative	合作的			협동조합	cooperativo	cooperativo	koperasi		genossenschaft	cooperativa	coopératifs	işbirlikçi	кооператив	تعاونية	सहकारी	
diploma	文憑	文憑	ディプロマ	디플로마	diplomado	diploma	ijazah		diplomarbeit	diploma	diplôme	diploma	дипломы	دبلوم	डिप्लोमा	ประกาศนียบัตร
rural	鄉下的	農村			rurales	rurais	pedesaan	rural	ländlichen	rurale	rurales	kırsal	сельское	ريفية	ग्रामीण	ชนบท
pollution	污染	污染	公害	오염	polución	poluição	pencemaran		verschmutzung	inquinamento	pollution	kirliliği	загрязнение	التلوث	प्रदूषक	
holder	持有人		ホルダー		poseedor	detentor	pemegang		inhaber	conduttore	titulaire	tutucu	держатель	حائز	होल्डर	
tendency	趨向	傾向	傾向	경향	tendencia	tendência	kecenderungan		trend	tendenza	tendance	eğilim	тенденция			
intensive	加強的	密集			intensivos	intensivos	intensif		intensives	intensiva	intensives	yoğun	интенсивные	مكثف		
circumstance	環境		状況	상황	circunstancia	circunstâncias			umstände	circostanza	circonstances		обстоятельства	الظروف	परिस्थिति	
geography	地理學	地理學	地理	지리학	geografía	geografia	geografi		geographie	geografia	géographie	coğrafi	географии	الجغرافيا	भूगोल	ภูมิศาสตร์
interpret	解釋	詮釋			interpreta	interprete	menafsirkan		interpretieren	interpreta	interpréter	yorumla	толковать	تفسير		
dread	恐懼			드레드		pavor	ngeri	dread	furcht		effroi					
heater	加熱器	加熱器	ヒーター	히터	calentador	aquecedor	pemanas	heater	heizung		radiateur			سخان	हीटर	
agriculture	農業	農業	農業	농업	agricultura	agricultura	pertanian		landwirtschaft	agricoltura	agriculture	tarım		الزراعة	कृषि	การเกษตร
creativity	創造力	創造性	創造性	창의력	creatividad	criatividade	kreativitas		kreativ	creatività	créativité	yaratıcılık	творчество	ابداع	सृजन	
dominant	佔優勢的			지배	dominante	dominante	dominan		dominante	dominante	dominante	baskın	доминирующей	المهيمنة	प्रबल	
mathematical	數學的	數學		수학	matemático	matemático	matematis		mathematisch	matematico	mathématique	matematiksel	математические	رياضية	गणितीय	คณิตศาสตร์
ancestor	祖先	祖先	先祖	조상	antepasados	antepassado	leluhur		vorfahren	antenati	ancêtre	atam	предок		पूर्वज	บรรพบุรุษ
vivid	生動的	生動	鮮やか	생생	vívido	vívida		vivid	lebendige	vivida	vifs		яркие			สดใส
dishonest	不誠實的				deshonestos	desonesta			unehrlich	disonesto	malhonnêtes	namussuz	нечестно		बेईमान	
moth	蛾害	飛蛾			polilla	mariposa	ngengat	moth	motte	falena	papillon	güve	моли	عثة	शलभ	เม่า
fertile	可繁殖的	肥沃			fértil	fértil	subur		fruchtbare	fertili	fertiles	bereketli	плодородных	خصبة		
technician	技師	技師		기술자	técnico	técnico	teknisi		techniker	tecnici	technicien	teknisyeni	техник	تقني	तकनीशियन	
memorable	值得紀念的	難忘			inolvidable	memorável	berkesan		unvergesslich	memorabile	mémorable	unutulmaz	запоминающимся		स्मरणीय	
continuous	連續的	持續	連続	지속	continuo	contínua	berkelanjutan		kontinuierlich	continua	continue	devamlı	непрерывный	مستمر	निरंतर	
linen	亞麻布	亞麻	リネン		lino	linho	linen	lanh	wäsche	lino	lin	çarşaf	белье		लिनेन	ลินิน
pest	令人討厭之物	害蟲	ペスト	해충	peste	peste	hama	pest	plage	pest	ravageurs	haşere	вредителей	بيست		
decorate	裝飾		デコレーション	꾸미기	decorar	decorar	hias		schmücken	decorare	décorer	dekore	украсить	تزين	सजाने	ตกแต่ง
reluctant	不情願的				reacios	relutante	enggan		widerwillig	riluttanti	hésitant	gönülsüz				
retain	保持				retener	reter	mempertahankan		beibehalten	conservano	conserver			الابقاء		
educate	教育				educar	educar	mengedukasi		erziehen	educare	éduquer	eğitmek		تثقيف		
tug	用力拉	拖船		tug	remolcador	rebocador		tug	schlepper	rimorchiatore	remorqueur	tug	таг	شد		ชัก
clash	衝突	碰撞			enfrentamiento	confronto	bentrokan	đốp	kampf	scontro	affrontement	çarpışma	столкновение	صدام	टकराव	
criticize	批評	批評		비판	critican	critica	mengkritik		kritisieren	criticare	critiquer	eleştirmek	критиковать	انتقد		
workplace	工作場所	workplace	職場	직장		workplace	workplace	workplace	arbeitsstelle			işyeri		workplace	कार्यक्षेत्र	
slogan	吶喊聲	口號	スローガン		consigna	slogan	slogan	slogan	schlagwort	slogan	slogan	slogan	слоган	شعار	नारा	สโลแกน
composer	作曲家	作曲家	作曲家	작곡가	compositor	compositor	komposer		komponistin	compositore	compositeur	besteci	композитор	الملحن		
ivory	象牙	象牙	象牙		marfil	marfim	gading	ngà	elfenbein	avorio	ivoire	fildişi	айвори	العاجي	आइवरी	งาช้าง
trend	趨勢	趨勢	トレンド	추세	tendencias	tendência	tren	trend	tendenz	tendenza	tendance	eğilim	тенденция	اتجاه	रुझान	
neglect	疏忽	忽略		방치	abandono	negligência	kelalaian		nachlässigkeit	trascurare	négligence	ihmal	пренебрежение	الاهمال	उपेक्षा	หลงลืม
appoint	任命					nomear	menunjuk		ernennen		nommer				नियुक्त	
memorize	記住		覚える	외워	memorizar	memorizar	menghafal		merken	memorizzare	mémoriser		запомнить			ท่องจำ
waterfall	瀑布	瀑布		폭포	catarata	cachoeira	waterfall	thác	wasserfälle	cascate	cascade	şelale	водопад	شلالات	झरने	น้ำตก
edit	編輯	編輯	編集	편집	edición	edita	sunting	sửa	bearbeitung	modifica	modifier	düzenle	правка	حرر	संपादन	แก้ไข
timber	木材	木材	材木		maderas		kayu	timber	holzindustrie	legname	bois	kereste	древесина	خشب		
intensity	強烈	強度	輝度	강도	intensidad	intensidade	intensitas		lichtstärke	intensità	intensités	yoğunluk	интенсивность	الشدة	तीव्रता	
rust	鏽	鐵鏽	サビ		óxido	ferrugem	berkarat	gỉ	rost	ruggine	rouille	pas	ржавчины		चढ़	สนิม
paragraph	段落		段落	문단	párrafo	parágrafo	paragraf	đoạn	absatz	paragrafo	paragraphe	paragraf	параграф	الفقرة	पैराग्राफ	ย่อหน้า
amuse	消遣		アミューズ		divertir	divertir			amüsieren		amuser		развлечь			
dominate	支配	主宰			dominar	domine	mendominasi		dominieren	dominare	domine		доминировать	تهيمن		
assign	分配	指派	割り当てる	할당	asignar	atribua	tetapkan	gán	zuweisen	assegnare	attribuer	atama	назначить	تعيين		กำหนด
scatter	消散	散布	散布		dispersión	dispersar	menyebar		zerstreuen		dispersion		разброс			กระจาย
violate	違犯				violan	viole	melanggar		verletzen	violare	enfreindre	ihlal	нарушают	تنتهك		ละเมิด
strengthen	加強	加強	強化		reforzar	reforçar	memperkuat		stärken	rinforzare	renforcer	güçlendirme	усилить	تقوية		
hive	蜂房	蜂巢			panal	colméia	sarang	hive	bienenstock	alveare	ruche		улей	خلية	छत्ता	
dew	露珠	露水		이슬	rocio	orvalho	embun	sương	tau	rugiada	rosée	dew	роса	الندى	ओस	น้ำค้าง
outdoor	戶外的	室外	アウトドア	실외	exteriores		outdoor		außenbereich	outdoor	extérieurs		открытый	خارجية	आउटडोर	
margin	頁邊的空白	比值	マージン		margen	margem	marjin	lề	spielraum	margini	marge		разницы	هامش	हाशिया	ขอบ
sincerity	誠實	誠意	誠意		sinceridad	sinceridade	ketulusan		ernsthaftigkeit	sincerità	sincérité	samimiyet	искренность		ईमानदारी	
digest	文摘	消化	消化器	소화	compendio	digerir	mencerna		verdauen	digerire	digérer	özet	дайджест	هضم	डाइजेस्ट	สรุป
weave	編法	織			tejer	tecer	menenun	cửi	weben	tessere	tissage	dokuma		نسج	बुनते	
indoors	在戶內	室內	屋内	실내			indoor	indoor	drinnen	indoor	intérieure		крытый			
awaken	喚醒	覺醒			despertar	acordem		awaken	wecken	risvegliare	éveiller	uyan	пробудить		जगाने	
consumer	消費者	消費者	消費者	소비	consumidores	consumidores	konsumen		endverbraucher	consumatore	consommateurs	tüketici	потребители	المستهلك	उपभोक्ता	
exhaust	排氣	用盡		배기가스	agotar	exaustão	knalpot	xả	abgas	scarico	échappement	egzoz	выхлопных	استنفاد		
consequent	隨後發生的事情				consiguiente	consequente			konsequente	conseguente						
defensible	可防衛的				defendible	defensável			vertretbar	difendibile	défendable	savunulabilir				
earphone	耳機	耳機		이어폰			earphone					kulaklık				
grammatical	語法的			문법	gramaticales	gramaticais		grammatical	grammatikalische	grammaticali	grammaticales				व्याकरणिक	
horrify	使恐懼															
immigrate	使移居入境			이민		imigrar			einwandern							
fearful	可怕的				temeroso				ängstlich		peureux					
saucer	茶碟			접시	platillo	pires	cawan	đĩa	untertasse		soucoupe		блюдце	الصحن	तश्तरी	
spade	鏟子		スペード	스페이드	pala	spade	spade	bích	spade	picche	spade	maça			हुकम	
largely	大量地								weitgehend							
troublesome	麻煩的		面倒	골치	problemáticos	problemático	merepotkan		lästig							
admiration	贊賞	欽佩	感嘆		admiración	admiração	kekaguman		bewunderung	ammirazione	admiration	hayranlıkla	восхищение	الاعجاب		ชื่นชม
competitor	競爭者		競合	경쟁자	competidora	concorrente	kompetitor		konkurrent	concorrente	concurrent	yarışmacı	конкурент	منافس	प्रतिस्पर्धी	
refund	償還	退款	払戻し	환불	restitución	restituição			rückerstattung	rimborsi	rembourser	iade	возврат			
resemble	相似				parecerse		menyerupai	resemble	ähnelt		ressembler					
outdoors	戶外	室外	アウトドア	실외	exteriores		outdoor	ngại	außenbereich	outdoor	extérieurs		открытый	النزهات	बाहर	
pavement	路面	人行道	舗装	도로	pavimento	pavimentação	aspal		pflaster	pavimentazione	trottoir	kaldırım	асфальте	رصيف		ทางเท้า
modesty	謙遜	謙虛			pudor	modéstia	kesopanan		bescheidenheit	pudore	modestie	tevazu	скромность		शील	
librarian	圖書館員		司書		bibliotecaria	bibliotecária	pustakawan		bibliothekar	bibliotecaria	libraire	kütüphaneci	библиотекарь		लाइब्रेरियन	บรรณารักษ์
capitalism	資本主義	資本主義	資本主義	자본주의	capitalismo	capitalismo	kapitalisme		kapitalismus	capitalismo	capitalisme	kapitalizm	капитализм	الراسمالية	पूंजीवादी	ทุนนิยม
differ	不一致				difieren	diferem	berbeda		unterscheiden	differiscono	diffèrent					
forecast	預想	預估	予報		previsiones	previsão	prakiraan		vorhersage	previsione	prévisions	tahmin	прогноз	توقعات	पूर्वानुमान	พยากรณ์
pioneer	先鋒	先鋒	パイオニア	파이어니어	pionera	pioneiros	pelopor	pioneer	wegbereiter	pioniere	pionnier	öncü	пионер	رائدا	अग्रगामी	
alphabet	字母	字母	アルファベット	알파벳	alfabeto	alfabeto	alfabet		schrift	alfabeto	alphabet	alfabesi	алфавит	الابجدية	लिपि	อักษร
scarce	難得的	稀少			escasas	escasso	langka		knapp	scarso			скудные	الشحيحة		ขาดแคลน
import	進口貨	進口	輸入	가져오기	importación	importação	impor	nhập	einfuhren	importa	importation	ithalat	импортировать	الواردات	आयात	
fasten	拴緊		ファスナー			apertem										
giggle	喫喫地笑	傻笑														
joyful	歡喜的				alegres	alegre	riang		fröhlich	gioioso	joyeuse	neşeli	радостная	بهيج	हर्षित	เริงร่า
stale	尿				rancio		apek				rassis	bayat			बासी	
obedient	服從的		従順	순종	obediente	obediente	taat	obedient	gehorsam	obbediente	obéissant	itaatkar	послушным		आज्ञाकारी	
regulation	規則	條例	規制	규제	reglamentación		peraturan		regulierung	regolamento	réglementation		регламент	التنظيم	नियमन	ระเบียบ
construct	構造	構造			construir	construir	membangun		bauen	costruisci	construire	inşa	построить	التركيب		
satisfactory	滿意的				satisfactorio	satisfatória	memuaskan		zufriedenstellend	soddisfacenti	satisfaisants		удовлетворительным		संतोषजनक	
adjustment	調整	調整	調整	조정	ajuste	adaptação	penyesuaian		berichtigung	adeguamento	ajustements	ayarlama	корректировки	التكيف	समायोजन	
greenhouse	溫室	溫室	温室	온실	invernadero	estufa			gewächshaus	serre	serre	sera	парниковых	الدفيئة	ग्रीनहाउस	
canoe	獨木舟	獨木舟	カヌー	카누	canoa	canoa	kano	kano	kanu	canoa	canoë	kano	каноэ	الزورق	कैनो	
microscope	顯微鏡	顯微鏡	顕微鏡	현미경	microscopio	microscópios	mikroskop	phức	mikroskop	microscopio	microscopie	mikroskop	микроскоп	المجهر	सूक्ष्मदर्शी	
hardship	艱難	困苦			penuria		kesukaran	nhọc	mühsal	avversità	sujétion	zorluklar	тяготы	عسر		
fashionable	時髦的		オシャレ				modis		modische			modaya	модно	عصري	फैशनेबल	แฟชั่น
devote	投入於				dedicar	dedicar	mengabdikan		widmen	dedicano	consacrer		посвятить			
inventor	發明家			발명가	inventores	inventor	penemu		erfinder	inventore	inventeur	mucit	изобретатель	مخترع	आविष्कारक	ประดิษฐ์
adequate	適當的				adecuada	adequado	memadai		angemessener	adeguato	adéquate	yeterli	адекватных		पर्याप्त	
playful	愛打趣的		陽気	장난꾸러기	juguetón	brincalhão			verspielt	giocoso	ludique	şakacı		لعوب	चंचल	
trader	商人		トレーダー		comerciante	mercador	pedagang	buôn	unternehmer	commerciante	négociant	tüccar	трейдер	تاجر	व्यापारी	
drugstore	藥房	藥店	ドラッグストア	약국		drogaria	apotek		apotheke		drugstore	eczane	аптека			
overlook	俯瞰		見下ろす					overlook	übersehen					نغفل		
cushion	墊子	墊子	クッション	쿠션	cojín	almofada	bantal	cushion	kissen	cuscino	coussins	yastık	подушка	الوسادة		
controller	控製器	控制器	コントローラ	컨트롤러	controlador	controle	pengontrol		regler	controllore	manette	kumanda	контролер	متحكم	नियंत्रक	
poll	投票	投票	アンケート	설문	encuesta	enquete	angket		meinungsumfrage	sondaggi	sondages	anketler	опрос	استطلاع	पोल	โพล
truthful	說真話的				veraz				wahrheitsgemäß	veritieri	véridiques		правдивые			
moist	潮溼的	濕潤	しっとり	촉촉한	húmedo	úmida	lembab		feucht	umido	humide	nemli	влажные	رطبة	नम	ชื้น
orientation	定方位	方向	方向	오리엔테이션	orientación	orientação	orientasi	hướng	ausrichtung	orientamento	orientation	oryantasyon	ориентация	توجيه	अभिविन्यास	ปฐมนิเทศ
abstract	抽象的	摘要	抽象	추상화	abstracto	abstrato	abstrak		zusammenfassung	astratta	abstraite	soyut		مجردة	सार	นามธรรม
functional	功能的	功能		함수형	funcionales	funcional	fungsional		funktional	funzionale	fonctionnels	işlevsel	функциональные	وظيفية	कार्यात्मक	
obedience	服從	服從	服従	순종	obediencia	obediência	kepatuhan	obedience	gehorsam	obbedienza	obéissance	itaat	повиноваться	طاعة	आज्ञाकारिता	
physicist	物理學家			물리학자	físico	físico	fisikawan		physiker	fisico	physicien	fizikçi	физик	الفيزيائي		
grin	露齒笑		ニヤニヤ				menyeringai	grin	grinsen	ghigno			grin		मुस्कराहट	
energetic	精力充沛的	高能	エネルギッシュ	활기	energética	energético	energik	energetic	energische	energetico	énergiques	enerjik	энергичные		ऊर्जावान	
decoration	裝飾	裝飾	装飾	장식	decoración	decoração	hiasan		dekoration	decorazione	décorations	süsleme	декорации	ديكور	सजावट	
resource	資源	資源	リソース	자원	recursos	recursos	sumberdaya		ressource	risorsa	ressource	kaynak	ресурс	المورد	संसाधन	ทรัพยากร
kangaroo	袋鼠	袋鼠	カンガルー	캥거루	canguros	canguru	kangguru	dipodomys	känguru	canguri	kangourou	kanguru	кенгуру	الكنغر	कंगारू	จิงโจ้
aquarium	水族館	水族	アクアリウム	수족관	acuario	aquário	akuarium	aquarium	aquarium	acquario	aquarium	akvaryum	аквариум		एक्वेरियम	
graceful	優美的	優雅		우아		gracioso	anggun		anmutig	graziosa	gracieux	zarif		رشيقة		
basin	盆	盆地	盆地	분지	cuenca	bacia	cekungan		waschbecken	bacino	bassine	havzası	бассейн	حوض	बेसिन	
spinach	菠菜	菠菜	ほうれん草	시금치	espinacas	espinafre	bayam	spinach	spinat	spinaci	épinards	ispanak	шпинат	السبانخ	पालक	
historian	歷史學家	歷史學家			historiador	historiador	sejarawan		historiker	storico	historien	tarihçi	историк	المؤرخ	इतिहासकार	
diplomat	外交官	外交官	外交官	외교관	diplomática	diplomata	diplomat		diplomaten	diplomatico	diplomates	diplomat	дипломата	الدبلوماسي	राजनयिक	ฑูต
peer	同等的人	同行	ピア	피어	pares	peer	rekan	per	peer	pari	pair	akran	коллегиального	نظير	पीर	
renew	使更新			갱신	renueve	renovar	memperbarui	renew	erneuern	rinnovo	renouvelle			تجدد	नवीनीकृत	
grammar	語法學	文法	文法	문법	gramática	gramática	grammar		grammatik	grammatica	grammaire	dilbilgisi	грамматика	القواعد	व्याकरण	ไวยากรณ์
distinguish	區別				distinguir	distinguem	membedakan		unterscheiden	distinguere	distinguer			يميز	फर्क	
strive	努力				esforzarse		berjihad		streben	sforzarsi		uğraş	стремиться		नीयत	
accuracy	精確	準確性	正確性	정확도	precisión	exactidão	keakuratan		genauigkeit	accuratezza	exactitude	doğruluğu	точности	الدقة	परिशुद्धता	แม่นยำ
circular	圓形的	環形	円形	순환	circulares	circulares	melingkar		runden	circolare	circulaire	yuvarlak	циркуляр	التعميم	परिपत्र	วงกลม
manufacture	產品	製造業	製造業	제조	manufactura	fabrico	memproduksi		fertigung	fabbricazione	fabrication	imalat	производство	الصنع		ผลิต
multiply	繁殖	倍增	乗算	곱셈	multiplicado	multiplicar	perkalian	nhân	multiplikation	moltiplica	multiplication		умножить		गुणा	ทวีคูณ
youthful	年輕的	青春		젊음			muda		jugendlicher	giovanile						
lawful	法律許可的	合法			lícitas	lícito	halal		rechtmäßig	lecito	licite	helal	законных	مشروعة		อนุมัติ
curl	拳曲	curl	カール	왜곡	rizo	curl	curl	curl	curl	curl	enrouler	curl			कर्ल	
manufacturer	製造業者	製造商	製造業者	제조업체	fabricante	fabricante	manufaktur		hersteller	produttore	constructeur	üretici	изготовитель	الصانع	उत्पादक	
harmful	有害的	有害			dañino	nocivos	membahayakan		schädlichen	dannoso	nuisibles	zararlı	вредные	الضارة	हानिकारक	
ethnic	人種的	族裔	民族		étnico	étnico	etnis		ethnisch	etnica	ethnique	etnik	этнических	عرقية	जातीय	ชาติพันธุ์
stingy	小氣的	吝嗇	けち		tacaño	mesquinho			geizig	avaro	avare	cimri	скупой		कंजूस	
attachment	連接	附件	差押え	첨부	adjunto	anexo	lampiran		befestigung	attaccamento	fixation	eklenti	вложение	التعلق	अटैचमेंट	
crispy	卷曲的	酥脆	サクサク		crujientes	crocante	renyah	giòn		croccanti	croustillant	gevrek			कुरकुरे	กรอบ
persuasive	有說服力的		説得	설득력	persuasivo	persuasivo	persuasif		überzeugende	persuasivo	convaincante		убедительным			
volleyball	排球	排球	バレーボール	배구	voleibol	vôlei	volley		volleyball	volley	volley	voleybol	волейбол			วอลเล่ย์
enjoyable	可從中得到樂趣		楽しい	즐거움			menyenangkan		angenehm	piacevole	agréable	keyifli			सुखद	เพลิดเพลิน
voluntary	自動的	自願	任意	자발적	voluntario	voluntário	sukarela		freiwillige	volontariato	volontaire	gönüllü	добровольный	طوعي	स्वैच्छिक	
disability	無力	殘疾	障害	장애	discapacidad	deficiência	cacat		behinderung	inabilità	handicap	sakatlık	инвалидность	الاعاقة	अक्षमता	พิการ
pottery	陶器	陶器	陶芸	도자기	cerámica	cerâmica	tembikar	gốm	keramik	ceramiche	poterie	çömlek	керамика	الفخار		เครื่องปั้นดินเผา
diversity	差異	多元化		다양성	diversidad	diversidades	keragaman		vielfalt	diversità	diversité	çeşitlilik	разнообразие	التنوع	विविधता	
interact	互相影響	互動		교류	interactuar	interagir	interaksi		interaktion	interagire	interagissent		взаимодействовать	تتفاعل		โต้ตอบ
stocking	長襪	絲襪	ストッキング	스타킹	medias	estoque	stoking	tất	lagerhaltung	calza	stock	çorap	чулок	المخزونات	मोज़ा	
stormy	暴風雨的		ストーミー		tormentoso	stormy	badai	bão	stürmischen	stormy	orageux	fırtınalı				
excellence	優秀	卓越		우수	excelencia	excelência	keunggulan		exzellenz	eccellenza	excellence	mükemmellik	совершенство	التفوق		
overthrow	推翻		転覆		derrocamiento	derrubar	gulingkan		sturz	rovesciamento	renverser	devirme	свергнуть	الاطاحة	फेकने	
miner	礦工	礦工		마이너	minero	mineiro	penambang		bergleute	minatori	mineur	madenci	майнер		खनिक	
interaction	交互作用	互動	相互作用	상호작용	interacción	interação	interaksi		wechselwirkung	interazioni	interactions	etkileşimi	взаимодействия	تفاعل	बातचीत	กิริยา
prosper	繁榮				prosperar	prosperar	makmur	prosper	gedeihen	prospero	prospérer	kurtuluşa	процветать	تزدهر	सफल	
export	輸出品	出口	輸出	내보내기	exportación	exporta	ekspor	xuất	ausfuhren	esporta	exportations	ihraç	экспорт	التصدير	निर्यात	
vocabulary	詞匯	詞彙	語彙	어휘	vocabulario	vocabulário	kosakata		wörterbuch	lessico	vocabulaire	sözlük	словарь	المفردات	शब्दावली	ศัพท์
enable	使能夠	啟用		활성화	activar	ativar	mengaktifkan	bật	aktivieren	abilitare	activer		включить	مكن		
capitalist	資本家	資本主義		자본주의	capitalistas	capitalistas	kapitalis		kapitalistischen	capitalista	capitaliste	kapitalist	капиталистической		पूंजीवादी	นายทุน
advertise	做廣告				publicidad	anunciar	mengiklankan		werben	pubblicità	annoncer		рекламировать	الاعلان	विज्ञापन	โฆษณา
homesick	思家的	思鄉	ホームシック		nostalgia				heimweh	nostalgia	nostalgique	hasreti				
afterward	然後						sesudahnya		danach							
expectation	期待	期望	期待	기대	expectativa	expectativa	ekspektasi		erwartungen	aspettative	attentes	beklentiler	ожидание	التوقع	अपेक्षा	
inflation	脹大	通貨膨脹	インフレーション	인플레이션	inflación	inflação	inflasi		inflationsrate	inflazione	inflation	enflasyon	инфляция	التضخم	मुद्रास्फीति	เงินเฟ้อ
passive	消極的	被動	パッシブ	수동적	pasiva	passivos	pasif	passive	passiv	passivi	passif	pasif	пассивной	السلبي		
hateful	憎恨的				odioso	odioso	kebencian			odioso	haineux			البغيضة	घृणित	
reduction	減少	減少			reducción	redução	pengurangan		verringerung	riduzione	réduction	azalma	уменьшение	التخفيض	कटौती	
enforce	強迫					impor	tegakkan		erzwingen		appliquer			فرض		
imply	暗示			암시	insinuar	implicam	menyiratkan	ro	bedeuten	implicano	impliquer					
adviser	顧問	顧問	顧問	충고	consejera	conselheiro	penasihat		ratgeber	consigliere	conseiller	danışmanı	советника	مستشار		
desirable	令人想望的		望ましい	바람직	deseable	desejável			wünschenswerte	desiderabile	désirable		желательно	المرغوب	वांछनीय	
imitation	模仿	仿	模倣	모방	imitación	imitação	imitasi		nachahmungen	imitazione	imitations	taklit	имитация		नकल	
prediction	預言	預估	予言	예측	predicción	previsão	prediksi		vorhersage	previsione	prédiction	tahmini	прогноз	توقع	पूर्वानुमान	
interruption	打擾		中断	인터럽트	interrupción	interrupção	interupsi		unterbrechungen	interruzione	interruptions	kesinti	прерывание	انقطاع		
knit	編織		ニット		tejer		merajut		stricken		tricot	ör			सदभाव	ถัก
frown	皺眉				ceño		cemberut								तेवर	
catalogue	目錄	編目	カタログ	카탈로그	catálogo	catálogo	katalog	catalogue	produktkatalog	catalogo	catalogue	katalog	каталог	فهرس	सूचीपत्र	
prosperous	成功的	繁榮	栄え	번영	próspera	prósperas	makmur		wohlhabende	prospero	prospères	müreffeh		مزدهرة		รุ่งเรือง
publication	出版物	出版物	出版物	출판물	publicación	publicação	publikasi		veröffentlichung	pubblicazione	publication	yayınlama	публикация	النشر	प्रकाशन	
luxurious	豪華的	奢華		호화	lujosa	luxuosa	mewah	sang	luxuriösen	lussuoso	luxueuses	lüks	роскошные	الفاخرة		หรูหรา
moisture	溼氣	水分	水分	습기	humedad	humidade	kelembaban		feuchtigkeit	umidità	hydratation	nem	влажность	الرطوبة	नमी	ความชื้น
instruct	教				instruir	instruir		dịnh		incaricare						
researcher	研究人員	研究者	研究者	연구자	investigadora	pesquisador	peneliti		wissenschaftler	ricercatore	chercheuse	araştırmacı	исследователь	الباحث	शोधकर्ता	
timid	膽小的	膽小	臆病	소심한	tímida	tímida	pemalu		schüchtern	timido	timide	ürkek	робкий			
costly	昂貴的				costosa	dispendioso	mahal		kostspielige	costosi	coûteux		дорогостоящим			
imitate	模仿	模仿	真似	흉내	imita	imitar	meniru		imitieren	imitare	imiter	taklit	подражать	يقلد		
doubtful	可疑的		疑わしい	의심스럽다	dudosa	duvidoso	meragukan	nghi	fraglich	dubbia	douteux	şüpheliyim	сомнительной	اشك	पड़े	
evident	顯然的				evidentes	evidentes			offenkundig	evidente	évident					
outline	大綱	提綱	アウトライン	윤곽	esquema	esboço			gliederung	contorno	esquisse	taslağı	наброски		आउटलाइन	ย่อ
tortoise	龜	烏龜			tortuga	tartaruga		rùa	schildkröte	tartaruga	tortue	kaplumbağa	черепаха	سلحفاة	कछुआ	เต่า
boast	吹牛	自誇	自慢	자랑	alarde		membanggakan		rühmen	vantano	vanter		похвастаться			โม้
porcelain	瓷器	瓷	磁器	도자기	porcelana	porcelana	keramik	sứ	porzellan	porcellane	porcelaine	porselen	фарфор	الخزف		
scarcely	簡直不								kaum							
gallon	加侖	加侖	ガロン	갤런	galón	galão	galon	gallon	gallone	gallone	gallons	galon		غالون	गैलन	แกลลอน
almond	杏仁	扁桃	アーモンド	아몬드	almendra	amêndoa	almond	almond	mandeln	mandorla	amande	badem	миндаля	اللوز	बादाम	
tourism	觀光業	旅遊	観光	관광	turismo	turismo	pariwisata		fremdenverkehr	turismo	tourisme	turizm	туризм	للسياحة	पर्यटन	
lollipop	棒棒糖	棒棒糖		롤리팝	piruleta	pirulito	lolipop	lollipop	lollipop	lollipop	sucette	lolipop		مصاصة		อมยิ้ม
oval	橢圓形	橢圓形			oval	ovais	oval	oval	ovale	ovale	ovale	oval	овал	البيضاوي	ओवल	
refusal	拒絕		拒否	거절	negativa	recusa			weigerung	rifiuto	refus	reddetme	отказ			
foggy	霧深的	霧		포기		foggy	berkabut	foggy		foggy	foggy	sisli		ضبابي	धुंध	ลาง
elect	當選人				electo	eleito				eleggere	élire		избрать			
evaluate	評估			평가	evalúe	avalie	evaluasi	unplugged	bewerten	valutare	évaluer	değerlendirmek	оценить			ประเมิน
assurance	保證								zusicherung			güvence			परख	
agreeable	令人愉快的						setuju		annehmbar							
maturity	成熟	成熟	満期	성숙	vencimientos	vencimento	kedewasaan		reife	maturità	maturité	olgun	зрелость	الاستحقاق	परिपक्वता	
bridegroom	新郎	新郎	花婿	신랑		noivo	mempelai	bridegroom	bräutigam	sposo		damat	жених			
tumble	跌倒											takla				
youngster	小孩		若者						youngster							
twig	小枝				ramita	galho	ranting	thơm	zweig	ramoscello	brindille	dal		غصن	टहनी	
compose	組成	作曲		작성	compone	compor	tulis	soạn	komponieren	comporre	composer	beste			लिखें	
amaze	使喫驚					surpreender			erstaunen	stupire	étonner		удивлять		विस्मित	
complicate	弄複雜				complica	complica			erschweren	complicare	compliquent		усложнить	يعقد		
lifeguard	衛兵	救生員			salvavidas				rettungsschwimmer	bagnino	sauveteur	cankurtaran	спасатель			
earnest	定金			본격			earnest								बिनती	
endanger	危及								gefährden							
summary	摘要		概説	요약	resumen	síntese	rangkuman		zusammenfassung	riassunto	sommaire	özeti	резюме	الموجز	सारांश	สรุป
recreation	娛樂	娛樂	レクリエーション	레크리에이션	esparcimiento	recriação	rekreasi		erholung	ricreazione	loisirs	dinlenme	досуг	الترفيه	मनोरंजन	นันทนาการ
weaken	削弱	減弱	弱める	약화	debilitan	enfraquecem	melemahkan		schwächen	indebolire	affaiblir		ослабить	يضعف		
diverse	不同的		多様		variado	diverso	beragam		verschieden		varié		различных		विविध	
novelist	小說家			소설가	novelista	romancista	novelis		schriftsteller		romancier	romancı	писатель	الروائي	उपन्यासकार	
disadvantage	缺點	劣勢	不利益		desventaja	desvantagens	kerugian		nachteil	svantaggi	désavantages	dezavantaj	недостаток			
indoor	戶內的	室內	室内	실내			indoor	indoor	innenraum	indoor	intérieure		крытый		इंडोर	
emphasis	強調		強調	강조	hincapié	ênfase	penekanan		schwerpunkt	enfasi	emphase	vurgu	упор	التشديد	जोर	
moderate	適度的	中等	中道	적당히	moderado	moderar	moderasi	vừa	mäßig	moderato	modéré	ilımlı	умеренных	معتدل		
namely	即						yaitu		nämlich							
persuasion	說服	勸說	説得	설득	persuasión	persuasão	bujukan		überzeugungskraft	persuasione	persuasion	ikna	убеждение	اقناع	अनुनय	
singular	單數	單數		특이	singulares	singulares	tunggal	singular	einzigartig	singolare	singulière	tekil		مفردة	एकवचन	เอกพจน์
relaxation	鬆弛		くつろぎ	휴식	relajo	relaxamento	relaksasi		erholung	rilassamento	détente	rahatlık	релаксации	الاسترخاء	विश्राम	
landmark	陸標			랜드마크	hito		landmark	mốc	sehenswürdigkeit		repère		ориентир		लैंडमार्क	
constructive	建設性的				constructiva	construtivo	konstruktif		konstruktiv	costruttive	constructifs	yapıcı	конструктивные	بناء		
socket	窩	插座	ソケット	소켓	zócalo	tomada	soket	cắm	buchse	socket	socket	soket	socket			
biography	傳記	傳記	伝記		biografías	biografia	biografi		biographie	biografia	biographie	biyografi	биография	سيرة	जीवनी	ชีวประวัติ
murmur	低語	雜音		잡음	soplo	murmúrio	berbisik		murmeln	soffio	murmure					
underlying	在下面的				subyacente	subjacentes	mendasari		zugrundeliegenden	sottostanti						
humidity	溼氣	濕度	湿度	습도	humedad	humidade	kelembaban		feuchtigkeit	umidità	humidité	nem	влажность	الرطوبة	आर्द्रता	ความชื้น
grasshopper	蚱蜢	蚱蜢	バッタ	메뚜기	saltamontes	gafanhoto	belalang	grasshopper	grashüpfer	cavalletta	sauterelle	çekirge	кузнечик	الجندب	टिड्डे	
faucet	龍頭	水龍頭	蛇口		grifo	torneira		vòi	wasserhahn	rubinetto	robinet	musluk	кран	الحنفية		
sprinkle	灑			뿌려			taburi		streuen	spolverata	saupoudrer					โรย
talkative	喜歡說話的	健談		수다	hablador	falador				loquace	bavarde	konuşkan		ثرثار	बातूनी	
sightseeing	觀光	觀光	観光	관광	atracciones		tamasya		sehenswürdigkeiten		vacance	gezinti	достопримечательности			
timetable	時間表		時刻表	시간표	calendario	calendário	jadwal		öffnungszeiten	orari	horaires		график			
calculation	計算	計算	計算	계산법	calculo	cálculos	kalkulasi		kalkulation	calcolo	calculs	hesaplama	расчеты	الحساب	गणना	
housework	家事	家務			quehaceres				hausarbeit						कामकाज	
follower	從者	追隨者	フォロワー		seguidor	seguidor	pengikut		follower	seguace	adepte	takipçi		متابع	अनुसरणकर्ता	
humankind	人類								menschheit				человечество			
lag	落後		ラグ		gal	gal	lag	lag	verzögerung	gal	décalage	gecikme	отставание			ชักช้า
diagram	圖表	圖表	ダイアグラム	다이어그램	diagrama	diagrama	diagram		diagramm	diagramma	schéma	diyagramı	диаграмма	التخطيط	आरेख	แผนภาพ
fluent	流利的	流利			fluido	fluente	fasih		fließend	fluente	couramment	akıcı	свободно	بطلاقة	धाराप्रवाह	คล่อง
slender	苗條的	苗條	スレンダー		delgado	magra	ramping		schlank	snello	mince	narin	стройная	مرهف		
preservation	保存	保全	保存	보존	conservación	conservação	pelestarian		erhaltung	preservazione	préservation	muhafaza	сохранения	الحفظ	संरक्षण	
crunchy	發嘎吱嘎吱聲的				crujientes	crocante	garing	giòn		croccanti	croustillant	çıtır				
decrease	減少	減少	減らす	줄이기	descenso	diminuição	kurangi	giảm	verringerung	diminuzione	diminution	düşüş	уменьшить	تخفيض	घटा	ลด
bead	珠子		ビーズ					bread	perle	perline	perle	boncuk		خرزة	बून्द	ลูกปัด
favorable	有利的	有利			favorables	favoráveis	menguntungkan		günstig	favorevole	propice		благоприятное	مواتية	अनुकूल	
tolerant	寬容的		寛容		tolerante	tolerantes	toleran		tolerant	tolleranti	tolérant	hoşgörülü		متسامح	सहिष्णु	
dumpling	面團布丁	餃子	団子	만두	dumpling	bolinho	pangsit			raviolo	boulette			زلابية	पकौड़ी	เกี๊ยว
vary	改變				varía	variam	bervariasi		variieren	variare	varient		варьироваться	تختلف		
quilt	棉被	被子	キルト		edredón	colcha		chăn	quilt		couette	yorgan	одеяло	اللحاف	रजाई	
elastic	鬆緊帶	鬆緊		탄성	elástica	elástica	elastis		elastisch	elastica	élastique	lastik	эластичный	المطاطي		
prompt	激勵		プロンプト		pronta		sigap	nhắc	umgehend	prompt	invite	dakik	оперативного		संकेत	
discourage	使氣餒	勸阻			desalentar	desencorajar			entmutigt	scoraggiare	dissuader			تثبيط		
recycle	使再循環	回收	リサイクル	재활용	reciclado	reciclagem	recycle		wiederverwertung	riciclare	recyclage					
nationality	國籍	國籍	国籍	국적은	nacionalidad	nacionalidade	kewarganegaraan		staatsbürgerschaft	nazionalità	nationalité	milliyet	гражданство	الجنسية	राष्ट्रीयता	สัญชาติ
comma	逗點	逗號	コンマ	쉼표	coma	vírgula	koma	phết	komma	virgola	virgule	virgül	запятой	فاصلة	अल्पविराम	จุลภาค
motivate	給與動機				motivar	motivar	memotivasi		motivieren	motivare	motive		мотивировать			จูงใจ
diligence	勤奮	勤奮		근면	diligencia	diligência	ketekunan		sorgfalt	diligenza	assiduité	çalışkanlık	усердие	الحرص	परिश्रम	
vacancy	空	出缺	欠員		vacante	vaga	lowongan						вакансия	الشغور	रिक्ति	
yawn	哈欠	打哈欠	あくび		bostezo	bocejo	menguap	ngáp	gähnen	sbadiglio				التثاؤب	उबासी	หาว
imaginative	想像的				imaginativo	imaginativo	imajinatif				imaginatif				कल्पनाशील	
prevention	阻止	預防	予防	방지	prevención	prevenção	pencegahan		prophylaxe	prevenzione	prévention	önleme	предотвращение	المنع	निवारण	
coarse	粗糙的	粗糙			gruesa	grosseiros	kasar	coarse	grob	grossolano	grossier	kaba	грубый			หยาบ
shorten	弄短	縮短		단축	acortar	encurtar	mempersingkat		verkürzung	accorciare	raccourcir		сократить			
germ	細菌	病菌			germen	gérmen	nutfah		keime	germe	germe	mikrop			रोगाणु	
hanger	掛鉤	衣架	ハンガー		percha	cabide	gantungan		bügel	gruccia	cintre	askı	вешалка		पिछलग्गू	
stripe	斑紋	條紋	ストライプ		franja	risca	stripe	stripe	streifen	striscia	rayé	şerit	полоса			
raisin	葡萄乾	葡萄乾	レーズン	건포도			kismis		rosine	uvetta	raisins		изюм		किशमिश	
cooker	炊事用具	炊具				panela	cooker		kocher	fornello	cuisinière	fırın	плита	طنجرة	कूकर	
overcoat	外套大衣		オーバー	외투	abrigo				mantel	cappotto	pardessus	palto	пальто			
diligent	勤勉的	勤奮	勤勉		diligente	diligente	rajin	siêng	fleißig	diligente	diligente	çalışkan				ขยัน
nutritious	滋養的				nutritivos	nutritivo	bergizi			nutrienti	nourrissant	besleyici	питательной	مغذية	पौष्टिक	
injure	傷害			다치		ferir	mencederai				blesser					
mislead	誤導						menyesatkan			fuorviare					गुमराह	
similarity	類似	相似		닮음	parecido	semelhança	kesamaan		ähnlichkeiten	similitudine	similitude	benzerlikler	сходства	التشابه	समानता	
revise	校訂					revisar	merevisi		überarbeiten		réviser		пересмотреть			ทบทวน
graph	曲線圖	圖表	グラフ	그래프	gráfica	gráfico	grafik	thị	diagramm	grafico	graphique	grafik	граф		ग्राफ़	กราฟ
humorous	富幽默感的		ユーモア		humorística		humoris	hài	humorvoll		humoristique					ขบขัน
circulate	流通	流通			circula	circula	beredar		zirkulieren		circulent	dolaş		يعمم		
suburb	市郊住宅區	郊區	郊外	교외	suburbio	subúrbio	kelurahan	suburb	vorstadt	sobborgo	faubourg	banliyö	пригороде	ضاحية	उपनगरीय	ชานเมือง
humid	潮溼的	濕潤	湿度	습작	húmedo	húmido	lembab		feucht	umido	humide	nemli			आर्द्र	ชื้น
widen	弄寬	加寬							erweitern		élargir	genişletmek	расширить			
lecturer	演講者	講師	講師	강사	conferenciante	docente	dosen		privatdozent	docente	conférencier	okutman	преподаватель	محاضر	व्याख्याता	
regulate	管理			규제	reglamentar	regular			regulieren	regolamentare	réguler		регулировать		विनियमित	
ambiguous	不明確的	曖昧	曖昧	애매하다	ambiguo	ambígua	ambigu	ambiguous	zweideutig	ambiguità	ambiguïté	belirsiz			अस्पष्ट	คลุมเครือ
devise	設計							devise		ideare				استنباط	मक्कारी	
repetition	重複		反復	반복	repeticiones	repetição			wiederholungen	ripetizione	répétition	tekrarı	повторение	التكرار		
dragonfly	蜻蜓	蜻蜓	とんぼ	드래곤플라이	libélula	libélula	capung	dragonfly	libelle	libellula	libellule	yusufçuk	стрекоза	اليعسوب		แมลงปอ
correspond	符合	對應			corresponden	correspondem			entsprechen	corrispondere	correspondent					
pessimistic	悲觀的	悲觀			pesimistas	pessimistas	pesimis		pessimismus	pessimista	pessimisme	karamsar				
kilometer	千米		キロメートル	킬로미터	kilómetro	quilómetro	kilometer			chilometro	kilomètre	kilometre	километр	الكيلومتر		กิโลเมตร
voter	選民	選民	有権者		votante	eleitor	pemilih		wähler	elettore	électeur	seçmen	избирателей		वोटर	
converse	相反的事物		コンバース		conversar	converse	converse	converse	unterhalten	conversare	converser					
koala	袋熊		コアラ	코알라	koala	coala	koala	koala	koala	koala	koala	koala		كوالا	कोआला	
usage	用法	用法	使い方	사용법	uso	uso	penggunaan		verwendung	utilizzo	utilisation	kullanımı	использование	الاستعمال	प्रयोग	
skillful	熟練的				hábil		terampil		geschickte	abile	habile					ช่ำชอง
fulfillment	履行	成就感		물류	plenitud	cumprimento	pemenuhan		erfüllung		accomplissement			وفاء	पूर्ति	
portray	描繪				retratar	retratar	menggambarkan		darzustellen		dépeindre		изобразить			
hasten	催促								eilt		hâter					
constitute	構成					constituam			darstellen					تشكل		
necktie	領帶	領帶	ネクタイ	넥타이	corbata	gravata	dasi		krawatte	cravatta	cravate	kravat	галстук			
enlarge	擴大		拡大	확대	ampliar	ampliar	perbesar		vergrößerung	ingrandire	agrandissement	büyütmek	увеличить			
yearly	每年的	每年		매년	anualmente	anualmente	tahunan		jährliche	annuale	annuelle	yıllık	ежегодно	سنوي	वार्षिक	
illustrate	舉例說明				ilustrar	ilustrar			illustrieren	illustrano	illustrer		проиллюстрировать			
systematic	有係統的			체계적	sistemático	sistemático	sistematis		systematisch	sistematico	systématique	sistemli	систематический	منهجي	व्यवस्थित	
hourly	每小時的	每小時	毎時	시간마다					stündliche			saatlik				
rainfall	降雨	降雨量	降雨量		lluvias	chuvas			niederschläge	precipitazioni	précipitations	yağış	осадки		वर्षा	
economical	節儉的					econômico	ekonomis		preiswert		économique	ekonomik		اقتصادي	किफायती	
furnish	供給								ausstatten							
tangerine	柑橘		ミカン		mandarina	tangerina	jeruk	quýt	mandarine	mandarino	mandarine	mandalina	мандарин	اليوسفي		ส้ม
plentiful	許多的				abundante	abundante	berlimpah		reichlich	abbondante	abondante					
skyscraper	摩天樓	摩天大樓	摩天楼		rascacielos	arranha	skyscraper		wolkenkratzer	grattacielo	gratte	gökdelen	небоскреб	ناطحة		ตึกระฟ้า
revision	校訂	修訂	改正	리비전	revisión	revisão	revisi		überarbeitung	revisione	révisions	sürüm	пересмотр	المراجعة	संशोधन	
syllable	音節	音節	音節	음절	sílaba	sílaba			silbe	sillaba	syllabe	hece	слог		अक्षर	
informative	提供消息的				informativo	informativo	informatif		informativen	informativa	instructif	bilgilendirici	информативный		सूचनात्मक	
consist	組成				consisten	consistir	terdiri			consistono						
yolk	蛋黃	蛋黃	卵黄	노른자	yema	gema	yolk		eigelb	tuorlo		sarısı	желток	الصفار		
quotation	引用語	報價	引用	따옴표	cita	citação			kostenvoranschlag	citazione	cotation	alıntı		اقتباس		
expressive	表達的				expresivo	expressiva	ekspresif		ausdrucksstark	espressivo	expressif		выразительные	معبرة	अर्थपूर्ण	เริงร่า
restrict	限製			제한	restringir	restringir	batasi		einschränken	limitare	restreindre	kısıtlamak	ограничить		प्रतिबंधित	จำกัด
drowsy	昏昏欲睡的	昏昏		졸려		sonolento	mengantuk		benommenheit				сонливость			
leisurely	悠閒的	悠閒														
pave	鋪設				allanar				ebnen	pave				يمهد		ใบเบิก
postage	郵資	郵費		우표	estampillas		prangko	bưu	porto		affranchissement	posta				แสตมป์
economist	經濟學者	經濟學家	エコノミスト	경제학자	economistas	economista	ekonom		ökonom	economisti	économiste	ekonomist	экономист	اقتصادي	अर्थशास्त्री	
classify	分類	分類			clasificar	classificar	menggolongkan		einstufung	classificare	classer	sınıflandırmak	классифицировать			จำแนก
summarize	概述				resumir	resumir			zusammenfassen	riassumere	résumer	özetle	резюмировать			
durable	持久的	耐用			duradera	duradouros	awet	bền	dauerhaft	resistente	durables	dayanıklı	прочного	دائم	टिकाऊ	ทนทาน
subtract	減去		引く	빼기	restar	subtrair	kurangi	trừ	subtrahieren	sottrarre	soustraction	çıkar	вычесть	طرح	घटाना	
applicant	申請者	申請者	申請者	지원자	solicitante	candidato	pemohon		kläger	richiedente	requérant	aday	заявитель		आवेदक	
bookcase	書架	書櫃	本棚		estantería	estante			bücherregal	libreria		kitaplık				
restriction	限製	限制	制限	제한	restricción	restrições	pembatasan		begrenzung	restrizioni	restriction	kısıtlama	ограничение	القيد	प्रतिबंध	
clothe	給...穿衣															
amazement	驚愕					espanto	takjub		verwunderung	stupore		şaşkınlık			विस्मय	
tolerable	可容忍的				tolerable	tolerável	ditoleransi		erträglich	tollerabile	tolérable		допустимых			
grassy	草綠色的								grassy	erbosa	herbeux					
statistic	統計量			통계	estadística	estatística	statistik		statistiken	statistica		istatistik		احصائية		สถิติ
pollute	污染				contaminar	poluir	mencemari		verschmutzen	inquinare	polluer					
firework	煙火具	煙花	花火	불꽃놀이				firework	feuerwerk			havai	фейерверк			พลุ
contentment	滿足		満足	만족		contentamento			zufriedenheit			memnuniyet		قناعة	संतोष	
illustration	例證		イラスト	일러스트	ilustración	ilustração	ilustrasi		abbildung	illustrazioni	illustration	illüstrasyon	иллюстрации	التوضيح	चित्रण	
habitual	習慣的	慣性		습관	habituales	habitual			gewöhnlichen	abituale	habituelle					
eventual	最後的				eventual	eventual										
limitation	限製	限制			limitación	prescrição	keterbatasan		begrenzung	limitazione	limitation	kısıtlama	ограничение			
continual	持續不斷的				continuas			continual			continuel					
intermediate	中間物	中間	中間	중간	intermedios	intermediário	perantara		mittlere	intermedio	intermédiaire		промежуточный	وسيطة	इंटरमीडिएट	กลาง
calorie	卡路裡	卡路里	カロリー	칼로리	calorías	calorias	kalori	calo	kalorien	calorie	calories	kalori	калорий		कैलोरी	แคลอรี่
waken	喚醒															
mountainous	多山的	山地	山地		montañoso	montanhosa			gebirgig		montagneuse	dağlık		الجبلية		
rectangle	長方形	矩形	四角形	사각형	rectángulo	retangular	segiempat		rechteck	rettangolo	rectangle		прямоугольник	مستطيل	चतुर्भुज	สี่เหลี่ยม
enlargement	擴大	擴大	引き伸ばし		ampliación	alargamento	pembesaran		erweiterung	ampliamento	agrandissement	genişleme	расширение	التوسيع		
omit	省略	省略	省略	생략	omitir	omitir			auslassen	omettere	omettre					ละเว้น
postponement	延遲	推遲	延期		aplazamiento	adiamento			verschiebung	rinvio	report	erteleme	отсрочка	تاجيل		
equip	裝備				equipar	equipar	equip		auszustatten		équiper	donatmak				
enclose	圍繞			동봉				enclose	beifügen							
lengthen	加長				alargar		memperpanjang			allungare						
deepen	深化	加深			profundizar	aprofundar	memperdalam		vertieft	approfondire	approfondir	derinleştirmek	углубление	تعميق		กระชับ
frustrate	挫敗				frustrar	frustrar			vereiteln	vanificare						
settler	移民者				colonos	colono	pemukim		siedler				поселенцев	مستوطن		
idiom	習語	熟語	熟語				idiom		redewendung	idioma		deyim	идиома		मुहावरा	
measurable	可測量的				mensurables	mensuráveis	terukur		messbare	misurabile	quantifiable	ölçülebilir				
weird	怪異的	怪		이상한	extraño	esquisito	aneh	rar	merkwürdig	strani	étrange	acayip	странная	غربة	अजीब	แปลกๆ
lieutenant	中尉	中尉	警部補		teniente	tenente	letnan	trung	lt	sottotenente	lieutenant	teğmen	лейтенант	ملازم	लेफ्टिनेंट	หมวด
madam	女士	夫人	マダム	부인	señora	senhora	nyonya	phu	madame	signora	madame	hanımefendi	мадам	مدام	महोदया	มาดาม
awesome	引起敬畏的		すごい	대박	asombroso	incrível	hebat	awesome	geil	fantastica	impressionnant	harika	круто		अदभुत	เยี่ยม
narrator	講述者	旁白	語り手		narrador	narrador	narator	narrator	erzähler	narratore	narrateur		рассказчик	راوي		
gay	歡快的	同性戀	ゲイ	게이	gays	gays	gay	gay	homosexuell	gay	homosexualité	gey	гей	شاذ	गे	เกย์
sergeant	警察小隊長		軍曹	경사	sargento	sargento	sersan		feldwebel	sergente	sergent	çavuş	сержант	عريف	सार्जेंट	จ่า
applause	鼓掌	掌聲	拍手	박수	aplauso	aplauso	applause		beifall	applausi	applaudis	alkışlar	аплодисменты	تصفيق	ताली	
ridiculous	荒謬的	可笑			ridículas	ridiculo	konyol	bịch	lächerliche	ridicole	ridicules	saçma	нелепо	سخافة	हास्यास्पद	สาระ
majesty	最高權威				majestad	magestade	mulia		majestät	maestà	majesté	majeste	величество			
nowhere	無處	無處					nowhere		nirgends				нигде			
sheriff	郡治安官		シェリフ	보안관	alguacil	xerife	serif	sheriff	sheriffs	sceriffo	shériff	şerif	шериф	شريف	शेरिफ	
chef	廚師	主廚	シェフ	주방장	cocinero	cozinheiro	koki	quầy	küchenchef	cuoco	cuisinier	aşçı	шеф	شيف	शेफ़	เชฟ
jury	陪審團	陪審團	陪審制	배심원	jurado	jurado	juri		geschworenen	giurati	juré	jüri	жюри		जूरी	ลูกขุน
attorney	代理人			변호사	abogada	advogada	pengacara		rechtsanwalt	avvocato	avocat	avukat	адвокат	محام		
grant	授予	grant	付与	그랜트	subvención	subvenção	kabulkan	grant	gewähren	sovvenzione	subvention	hibe	грант	منح	ग्रांट	
boom	繁榮	繁榮	ブーム		auge	bum	bum	hụt	ausleger	boom	boum	güm	бум	بووم	बूम	ตูม
decent	有分寸的	體面			decentes	decentes		decent	anständige	decoroso	décentes	terbiyeli	достойной		सभ्य	
series	串聯	系列	シリーズ	시리즈	serie	série	deret	series	reihe	serie	série	serisi	серия	مسلسل	श्रेणी	ซีรี่ส์
destiny	命運	天命	運命	운명	destino	destino	takdir	destiny	schicksals	destino	destinée	kader	судьбу	القدر	नियति	
victor	勝利者	victor	ヴィクター	빅토르	vencedor	vítor	victor	victor	wiktor	vittorio	viktor	galip	виктор	فيكتور	विक्टर	
alien	外國人	異形	エイリアン	에이리언	extraterrestre	extraterrestre	alien	alien	ausländer	alieni	étranger	uzaylı	пришелец	اجنبي	एलियन	
nasty	污穢的			더러운	desagradable	desagradável	nasty	nasty	böse	antipatica	méchant	iğrenç	противно	شرير		
warrant	授權		令状	영장		mandado			beschluss	mandato	mandat		ордер	تفويض	वारंट	หมาย
squad	班	班長	分隊	분대	pelotón	pelotão	skuad	đội	kader	plotone	escouade	kadro	спасатели	فرقة	दस्ता	หน่วย
gorgeous	華麗的	華麗	豪華	화려하다	preciosa		cantik		wunderschön	stupende	superbe	şahane	красавица	فاتنة	अतिसुन्दर	งดงาม
estate	不動產	產業	不動産	부동산	patrimonio		perkebunan		anwesen	tenuta		emlak	поместье	حوزة	एस्टेट	คฤหาสน์
episode	插曲	插曲	エピソード	에피소드	episodio	episódios	episode	tập	folge	episodio	épisode	bölüm	серия	حلقة	प्रकरण	ตอน
stock	樹乾	股票	株式	주식	caldo	estoque	bursa	kho	vorrat	stock	stock	hisse	акции	المخزونات	स्टाक	สต๊อก
beloved	心愛的		最愛		amada	amada	tercinta	belov	geliebten	amata	aimée	sevgili	любимая	الحبيب		
federal	聯邦的	聯邦		연방	federales	federais	federal		bundes	federale	fédéral	federal	федеральное	فيدرالي	संघीय	
setting	環境	設定	セッティング	설정	sette	configuração	menata	sette	einstellen	impostazione	paramètre	ayarlama			सेटिंग	
senator	參議員	參議員	議員	상원	senador	senador	senator		senatorin	senatrice	sénateur	senatör	сенатора	سيناتور	सीनेटर	
saint	聖徒	聖人	セイント	세인트	santo	santo	santo	thánh	heiligen	santa	sainte	aziz	святой	سانت	संत	นักบุญ
custody	監護	保管		양육	custodia	custódia	tahanan		gewahrsam	custodia	garde	velayet	стражей	حضانة	हिरासत	
coincidence	巧合	巧合	偶然	우연	casualidad	coincidências	kebetulan		zufall	coincidenze	hasard	tesadüf	совпадение	مصادفة	संयोग	บังเอิญ
massive	大而重的	大規模			masivo	enorme	besaran	massive	massiven	massiccia	massifs	devasa	массовые		विशाल	
pathetic	悲哀的	可悲		한심한	patética	patética	menyedihkan		erbärmlich	patetiche	pathétique	acınası	жалкий		दयनीय	
bound	躍		束縛	바운드	obligado	vinculado	terikat	chủa	gebundene	vincolato	lié	bağlanmış	связаны		बाध्य	ผูกพัน
version	一種描述	版	バージョン	버전	versión	versão	versi	phiên	fassung	versione	version	sürüm	версии	النسخة	वर्जन	เวอร์ชัน
blast	一陣風	爆炸		폭발	explosión	explosão	ledakan	nổ	sprengen	esplosione	explosion	patlama	взрыв	الانفجار	ब्लास्ट	
ceremony	典禮	儀式	セレモニー	의식	ceremonia	cerimónia	upacara	lễ	zeremonie	cerimonia	cérémonie	tören	церемония	مراسم	समारोह	พิธีการ
league	同盟	聯盟	リーグ	동맹	liga	liga	liga	league	liga	lega	ligue	birlik	лиги	الدوري	लीग	สันนิบาต
offering	提供	優惠	供物	쿠폰	ofrenda	oferecendo	menawarkan		bieten	offerta	offrir	adak	предлагая	العرض		เสนอ
rip	裂痕	安息吧	リッピング	찢어	dep	pir	rip	xé	rippen	rip	rip	rip	разорвать	ريب	चीर	ฉีก
comrade	同志	同志	同志	동지	camarada	camarada	kamerad		kamerad	camerata	camarade	yoldaş	товарищ	الرفيق		
gross	總數	毛	グロス		asqueroso	bruta	kotor	ghê	brutto	lordi	dégoûtant	iğrenç	брутто	اجمالي	सकल	
skull	頭蓋骨	骷髏	髑髏	두개골	calavera	caveira	tengkorak	sọ	schädel	cranio	crâne	kafatası	череп	جمجمة	खोपड़ी	กะโหลก
therapy	治療	治療	治療	치료법	terapia	terapêutica	terapi		therapien	terapia	thérapie	tedavi	терапии	العلاج	चिकित्सकों	บำบัด
script	手跡	劇本	脚本	문자	guion	guião	skrip	script	skripts	copione	scénario	senaryo	сценарий	سيناريو	स्क्रिप्ट	
crystal	水晶	水晶	結晶	크리스털	cristal	cristal	kristal	crystal	kristalle	cristalli	cristal	kristal	кристал	كريستال	क्रिस्टल	ใส
lad	青年				muchacho		lad		knabe		lad	delikanlı			बालक	
confession	承認	懺悔	懺悔	고백	confesión	confissão	pengakuan	confession	bekenntnis	confessioni	aveux	itiraf	исповедь	اعتراف	अपराध	สารภาพ
trigger	觸發器	扳機	引き金	트리거	gatillo	gatilho	pemicu	cò	auslöser	grilletto	gâchette	tetik	курок	الزناد	ट्रिगर	ไก
vice	惡習		バイス		vicepresidente	vício	vice	phó	vize	vizio	mœurs	ahlak	порок		वाइस	รอง
mistress	主婦	情婦	愛人		ama	amante	nyonya	mistress	herrin	amante	maitresse	metres	хозяйка	عشيقة	मालकिन	
surveillance	監視	監督	監視	감시	vigilancia	vigilância	surveilans		überwachung	sorveglianza	surveillance	gözetim	наблюдение	المراقبة	निगरानी	
underneath	在下面				debajo	embaixo			darunter			altta				
deputy	副手			부관	adjunto	delegada	deputi	phó	stellvertretende	vice	adjoint	vekil	заместитель	النائب	डिप्टी	ปลัด
reckon	計算															
stake	樁	木樁			estaca	estaca	pancang		pfahl	paletto	enjeu	kazığı	кол		हिस्सेदारी	ลิ่ม
traitor	叛逆者	叛徒	裏切り者	배신자	traidora	traidora	penghianat	bội	verräter	traditore	traitre	hain	предатель		गद्दार	
outfit	用具	裝備	服装		traje	roupa	pakaian	outfit	kostüm	outfit	tenues	giysi	наряд		पहनावा	ชุด
beep	短而尖的聲音	嘟嘟	ビープ		pitido	apitar	bip	bíp	piep	bip	bip	bip		بيب	बीप	
hail	冰雹	冰雹	ひょう	우박	granizo	granizo	hail		hagel	ave	grêle		град			ลูกเห็บ
booth	亭	攤位	ブース	부스	cabina	cabine		booth	kabine	stand	banquette	kabin	бут	بوث	बूथ	
behalf	利益														निमित्त	
motive	動機	動機	動機	동기	motivo	motivo	motif		motiv	movente	motif	sebep	мотив	دافع		
defendant	被告	被告人	被告人	피고	demandado	acusado	terdakwa		beklagte	convenuto	accusé	davalı	обвиняемый	متهم	प्रतिवादी	จำเลย
meantime	間隔時間					entretanto			mittlerweile	frattempo						
foster	收養的	寄養	フォスター	포스터	foster	foster	foster	foster	fördern	affido	foster	foster	фостер	يتبنى	फोस्टर	
ward	病房	病房	ウォード	워드	pabellón	ward	bangsal	phường	ward	ward	pupille	koğuşu	уорд	عنبر	वार्ड	วอร์ด
chairman	主席	主席	会長	회장님	presidenta	presidente	ketua		vorsitzende	presidente	président	başkan	председателю	الرئيس	चेयरमैन	ประธาน
odds	可能性	幾率	確率	확률	probabilidades	chances	aneh	odds	quoten	probabilità	probabilités	tuhaf	шансы	الاحتمالات	हालात	
patrol	巡邏	巡邏隊	斥候	순찰	patrullar	patrulha	patroli		patrouillen	pattuglia	patrouilles	devriye	патруль	الدورية	गश्ती	
pulse	脈衝	脈搏	パルス	맥박	pulso	pulsação	pulsa	nhịp	impuls	battito	pouls	nabzı	пульс	نبض	नाड़ी	ชีพจร
slap	摑	扇耳光	平手打ち		bofetada	tapa	tampar	tát	schlag	schiaffo	baffe	tokat	ударить	صفعة	थप्पड़	ตบ
profile	側面		プロフィール	프로파일	perfil	perfil	profil	sơ	profil	profilo	profil	profil	профиль	التشكيلة	रूपरेखा	โปรไฟล์
shed	車棚	棚	彼女	그녀	cobertizo	galpão	gudang	liền	schuppen	capannone	cabanon		сарае	تسليط	शेड	หลั่ง
chaos	大混亂	混沌	カオス	혼란	caos	caos	kekacauan	chaos	unordnung	caos	anarchie	kaos	хаос	فوضى	अव्यवस्था	วุ่นวาย
session	期間		セッション	세션	sesión	sessão	sesi	phiên	sitzungsperiode	sessione	séance	oturumu	заседание	الدورة	सत्र	เซสชั่น
escort	護送者	陪同	エスコート	호위	escolta	escolta	mengawal		begleiten	accompagnatore	accompagnateur	eşlik	сопровождение	المرافقة	अनुरक्षण	
worthy	傑出人物	值得			digno	digno	layak	worthy	würdige	degni	dignes	değerli	достойные	تستاهل		คู่ควร
academy	學院	學院	アカデミー	아카데미아	academia	academia	akademi		akademie	accademia	académie	akademi	академии	اكاديمية	अकादमी	สถาบัน
sneak	鬼鬼祟祟做事	偷偷	こっそり	몰래	escondidas	sneak	menyelinap	lẻn	schleichen			gizlice	тайком		चुपके	แอบ
testify	證明	作證	証言	증언	testificar	testemunhar	bersaksi		bezeugen	testimoniare	témoigne	tanıklık		يشهد	गवाही	
serving	服務	serv	給仕		servir	servindo	melayani	serv	servieren	servire	servant	hizmet	служение	تخدم	सेवारत	
rubbish	垃圾	垃圾	ごみ	쓰레기	basuras	lixo	sampah		blödsinn	immondizia	détritus	çöp	мусор			
widow	寡婦	遺孀	未亡人		viuda	viúva	janda	widow	witwe	vedova	veuves	dul	вдовы	الارملة	विधवा	แม่หม้าย
random	隨意	隨機	ランダム	무작위	azar	aleatoriamente	acak	cuốc	zufällig	casuale	hasard	rastgele	случайный	عشوائية	बेतरतीब	มั่ว
trauma	外傷	創傷	トラウマ	트라우마	traumatismo	traumatismo	trauma	tổn	trauma	traumi	traumatisme	travma	травмы	الصدمة	आघात	
core	核心	核心	コア	핵심	núcleo	núcleo	inti	lõi	kern	nucleo	cœur	çekirdek	ядро	النواة	कोर	แกน
serial	分期連載作品	串列	シリアル	직렬	serie	seriado	berantai	serial	serielle	seriali	série	seri	серийный	متسلسلة	धारावाहिक	
dressing	調味品	裙	ドレッシング	드레싱	aderezo	vestir	sandang	dressing	kleiden	condimento	vinaigrette	giyinme	одеваться	اللبس	ड्रेसिंग	
eternal	永恆的	永恆		영원	eterna	eterna	eternal	mải	ewig	eterna	eternel	ebedi	вечное	الابدي	सनातन	
fabulous	傳說的				fabulosas	fabulosa	feby	diệu	fabelhafte	favolosi	fabuleuse	şahane	сказочный		विस्मयकारी	
locker	抽屜		ロッカー	사물함	casillero	vestiário	loker	tủ	schließfach	armadietto	casier	dolap		خزانة		
admiral	艦隊司令			제독	almirante	almirante	laksamana		admiral	ammiraglio	amiral	amiral	адмирал	الادميرال		
warehouse	倉庫	倉庫	倉庫	창고	almacén	armazém	gudang	kho	lager	magazzino	entrepôt	depo	склад	مخزن	गोदाम	โกดัง
commission	委任狀	委員會	手数料	위원회	comisión	comissão	komisi		kommission	commissione	commission	komisyonu	комиссия	اللجنة	कमीशन	
fraud	欺騙	舞弊	詐欺	사기꾼	fraude	fraude	penipuan		betrügereien	truffa	fraude	sahtekarlık	мошенничества	الاحتيال	ठगी	ฉ้อโกง
blonde	亞麻色的	金髮	金髪	금발이	rubios	loiras	pirang	blonde	blonden	biondi	blondes	sarı	блондинка	الاشقر	सुनहरे	
deadly	致命的	致命		치명적이다	mortífero	mortífero	mematikan		tödlicher	mortale	mortels	ölümcül	смертельный	مميت	घातक	มรณะ
throne	王座	王座	玉座	왕좌	trono	trono	tahta		thron	trono	trône	taht	трон	عرش	अर्श	บัลลังก์
ultimate	終極	終極	アルティメット	얼티밋	ultimate	derradeira	ultimate	ultimate	ultimative	ultimate	ultimes	nihai	конечная		परम	
mount	乘騎用馬	山	マウント	마운트	monte	monte	gunung	núi	besteigen	monte	monter	dağı	горы	جبل	आरोह	ภูเขา
recommend	推薦	推薦	おすすめ	추천합니다	recomendamos	recomendo	disarankan		empfehle	raccomandare	recommander	tavsiye	рекомендуют	توصية	अनुशंसा	แนะนำ
badge	徽章	徽章	バッジ	위젯	placa	atalho	lencana		abzeichen	distintivo	insigne	rozet	значок	الشارة	बिल्ला	ตรา
combat	爭鬥	作戰	戦闘	전투	combatir	combate	pertempuran	combat	bekämpfen	combattimento	combattre	savaş	боевая			
flip	擲	翻轉	反転	뒤집기	voltear	inverter	balikkan	lật	umdrehen	ribalta	retournement	takla	флип	فليب		พลิก
patch	片	修補	パッチ	패치	parche	remendo	menambal	patch	flicken	cerotto	correctif	yama	патч	الرقعة	पैच	
betray	出賣			배신	traicionar	trair	menghianati		verraten	tradire	trahir	hainlik	предать			
marine	艦隊	海事	マリン	마린	marinos	marinha	marinir	marine	meeres	marino	marin	deniz	морские		मरीन	นาวิก
bid	出價	投標	入札	입찰	puja	lance	penawaran	thầu	geboten		enchère	teklif	ставка	العطاء	बोली	ประมูล
medication	藥物治療	藥品		약물	medicamentos	medicação	pengobatan		medikament	farmaci	médication		лекарства	دواء	दवा	
gravity	地心引力	地心引力	グラビティ	중력	gravedad	gravidade	gravitasi		schwerkraft	gravità	gravitation	yerçekimi	гравитация	الجاذبية	गुरुत्वाकर्षण	
suitcase	手提箱	手提箱	スーツケース		maletín	maleta	koper	vali	koffer	valigia	valise	çanta	чемодан	حقيبة	सूटकेस	
phase	時期	階段	フェーズ		etapa	fase	fase		phase	fase	phase	faz	этапе	الطور		เฟส
fleet	艦隊	艦隊	艦隊	함대	flota	frotas	armada	fleet	fuhrpark	flotta	flotte	filosu	флота	الاسطول	बेड़े	
smash	打碎	砸	スマッシュ		aplastar	esmagar	smash	smash	zerschlagen	smash	smash	smash	разбить	تحطيم	तोड़	ทุบ
crossing	橫越	跨越	クロッシング	건널	cruzando	cruzando	menyeberang	chinh	kreuzung	traversata	croisement	geçmek	пересечения	العبور	क्रासिंग	ข้าม
sober	未醉的	清醒			sobria	sóbrio	sadar	cai	trocken	sobria	sobres	ayık		صاحي	शांत	สร่าง
executive	執行部門		エグゼクティブ		ejecutiva	executivo	eksekutif		exekutive	esecutivi	exécutif	yürütme	исполнительная	التنفيذي	कार्यकारी	
petty	瑣碎的			페티	mezquino	mesquinhos	petty	petty	petty	meschini	mesquine		мелкой	تافه	क्षुद्र	
massage	按摩	按摩	マッサージ	안마	masajista	massagens	pijatan	massage	massagen	massaggi	massages	masaj	массаж	التدليك	मसाज	นวด
conduct	行為	行為			conducta	conduta	perilaku		verhalten	conduzione			поведение	السلوك		
reverse	相反	逆	リバース		reversa	inverter	kebalikan	ngược	umgekehrt	inverso	inverse	ters	вспять	عكس	उल्टा	
absurd	荒謬的				absurdo	absurdo	absurd		absurden	assurdi	absurde	saçma	абсурдно		बेतुका	
ranch	大牧場	牧場	牧場	목장	rancho	rancho	peternakan	nông	ranch	ranch	ranch	çiftlik	ранчо			
conspiracy	同謀	共謀	陰謀	음모론	conspiración	conspiração	persekongkolan		verschwörung	complotto	complot	komplo	заговор	مؤامرة	षड्यन्त्र	
radiation	輻射	放射	放射線	방사능	irradiación	radiação	radiasi	xạ	bestrahlung	radiazione	rayonnement	radyasyon	радиации	الاشعاع	विकिरण	การแผ่รังสี
gut	劇情	內臟			tripas	tripa	usus	gut	bauch		intestin				आंत	พุง
vulnerable	易受傷害的	脆弱		취약	vulnerables	vulneráveis	rapuh	cửi	gefährdet	vulnerabili	vulnérables	korunmasız	уязвимые			
bureau	局	主席團			oficina	bureau	biro	cục	präsidium	bureau		bürosu	президиум	المكتب	ब्यूरो	สำนัก
galaxy	銀河	銀河	銀河	은하	galaxia	galáxia	galaksi	galaxy	galaxien	galassia	galaxie	galaksi	галактика	غالاكسي	गैलेक्सी	
alliance	聯盟	聯盟	アライアンス	동맹	alianza	aliança	persekutuan		bündnis	alleanze	alliances	ittifak	альянс	الحلف	गठबंधन	พันธมิตร
dough	生面團	麵團	生地	반죽을	masa	massa	adonan	bột	teig	impasto	oseille	hamur	тесто	عجينة	आटा	แป้ง
scandal	醜聞	醜聞	スキャンダル	스캔들	escándalo	escândalo	skandal	scandal	skandal	scandali	scandales	skandal	скандал	فضيحة	घोटाला	ฉาว
stink	臭味		悪臭		hedor	fedor	bau	hôi	gestank	fetore	puanteur				बदबू	เหม็น
shield	盾	盾牌	シールド	방패	escudo	escudo	perisai	khiên	abschirmung	scudo	bouclier	kalkan	щит	شيلد	शील्ड	
rehearsal	預演	排練	リハーサル	리허설	ensayo		latihan	rehearsal	proben	prove	répétitions	prova	репетиции	بروفة	पूर्वाभ्यास	ซ้อม
scan	審視	掃描	スキャン	스캔	escaneado	varredura	memindai	quét	scannen	scansione	numérisation	tarama	сканирование	مسح	स्कैन	สแกน
counsel	商議			변호사	letrado		penasihat		rechtsbeistand				советник	المستشار		
supreme	至高	最高	supreme	슈프림	supremo	supremo	agung	supreme	höchster	supremo	suprême	yüce	верховный	العليا	सुप्रीम	
document	文件		ドキュメント	문서로	documentar	documentar	dokumen	liệu	schriftstück	documentare	document	belge	документ	الوثيقة	दस्तावेज	เอกสาร
foul	污穢的	犯規	ファウル	파울		falta	busuk	foul	foul		faute	faul	фол		फ़ाउल	ฟาวล์
coffin	棺材	棺材			ataúd	caixão		rương	sarg	bara	cercueil	tabut	гроб	التابوت	ताबूत	โลง
oath	誓約	宣誓	宣誓		juramento	juramento	sumpah		schwur	giuramento	serment	ant	присягой		शपथ	
solo	獨奏	獨唱	ソロ	솔로	solo	solo	solo	solo	alleine	assolo	soliste	solo	соло	سولو	सोलो	เดี่ยว
suite	隨員	套房	スイート	스위트	suite	suíte	suite	suite	suiten	suite	suite	süit	люкс	الجناح	सुइट	
personnel	人員	人員	人材		personal	pessoal	personil		personal	personale	personnel	personelin	персонал	الموظفين	कार्मिक	บุคลากร
counselor	顧問	參贊	カウンセラー		consejera	conselheiro	konselor		beraterin		conseillère	avukat	советник		परामर्शदाता	
journalist	新聞記者	記者	ジャーナリスト	기자	periodista	jornalista	jurnalis		journalisten	giornalisti	journaliste	gazeteci	журналист	الصحفي	पत्रकार	
anonymous	姓氏不詳的	匿名	アノニマス	익명	anónimo	anónimo	anonim	anonymous	anonymität	anonimo	anonyme	anonim	анонимные	مجهول	गुमनाम	
commitment	委托	承諾	コミットメント	헌신	compromiso	empenho	komitmen		engagement	impegno	engagement	taahhüt	обязательства	الالتزام	प्रतिबद्धता	
embrace	擁抱	擁抱	抱擁	포옹	abrazar	abrace	merangkul	nhẩn	umarmt	abbraccio	étreinte		объятия	اعتناق	कबूल	
theft	盜竊	失竊	盗難	도난	robo	roubos	mencuri	trộm	diebstahls	furto	vol	hırsızlığı	воровство	سرقة	चोरी	โจรกรรม
cemetery	墓地	墓園	墓地	묘지	cementerio	cemitério	pemakaman		friedhof	cimitero	cimetière	mezarlık	кладбище	مقبرة	कब्रिस्तान	ป่าช้า
rear	後面	後方		후방	trasero	retaguarda	belakang	rear	rückseite	retroguardia	arrière	arka	задняя		पश्च	หลัง
rap	輕敲	饒舌	ラップ	랩핑	rap	rap	rap	rap	rap	rap	rappeur	rap	рэп	الراب	रैप	แร็พ
scar	疤痕	疤痕	傷跡	흉터	cicatriz	cicatriz	parut	thẹo	narbe	cicatrice	cicatrice	yara	шрам	ندبة		
fuss	大驚小怪		大騒ぎ		alboroto		rewel					yaygara	суеты			เอะอะ
tin	錫	錫	スズ		hojalata	lata	timah	thiếc	zinn	stagno	étain	teneke	тин	تين	टिन	ทิน
storage	存儲器	儲存	ストレージ	저장소	almacén	armazenagem	penyimpanan		lagerraum	immagazzinamento	stockage	depo	хранение	مخزن	भंडारण	
raid	襲擊	突襲	raid	습격	redada	raid	rahmatullah	raid	überfall	incursione	raids	baskın	рейд	الغارة	रेड	
corporate	社團的	公司		기업인	corporativas	corporativo	korporasi		konzern	corporate		şirket	корпоративной	الشركة		องค์กร
cruise	巡航	巡航	クルーズ	크루즈	cruceros	cruzeiro	pelayaran	cruise	kreuzfahrt	crociera	croisière	cruise	круз	كروز	क्रूज	
shove	推							đứt	schieb		fourrer				भगाओ	
ally	同盟者	盟友	アライ	앨리	aliado	aliado	sekutu	ally	verbündeten	alleati	allié	müttefik	элли	حليف		พันธมิตร
grip	緊握		グリップ	그립	empuñadura	aderência	genggaman	grep	greifen	impugnatura	poigne	kavrama	хватка	قبضة	पकड़	
certificate	證書	憑證	証明書	인증서	certificado	certidão	sertifikat		zeugnis	certificato	certificats	belgesi	сертификат	الشهادة	प्रमाणपत्र	
martial	戰爭的	武術			marcial	marcial	martial	martial	kampfkunst	marziali	martiaux					
imperial	帝王的	帝王	インペリアル	임페리얼	imperiales	imperiais	imperial	imperial	kaiserlichen	imperiale	impérial	imparatorluk	imperial	الامبراطورية	इंपीरियल	
villa	別墅	別墅	ヴィッラ	빌라	villa	villa	vila	villa	landhaus	villa	villa	villa	вилла	الفيلا	विला	คฤหาสน์
perspective	遠景	透視	遠近	관점	perspectiva	perspectiva	perspektif		perspektiven	prospettive	perspective	perspektif	перспективы	المنظور	पर्सपेक्टिव	
psychic	靈魂的	靈媒			médium	psíquicos	cenayang	psychic	psychische	psichico	voyante	psişik	экстрасенс		मानसिक	กายสิทธิ์
risky	危險的				arriesgado	arriscada	beresiko		riskante	rischiosa	risqués	riskli	рискованно	مجازفة		เสี่ยง
ritual	儀式	儀式	儀式	의식	rituales	rituais	ritual		rituelle	rito	rituels	tören	ритуал	طقوس	अनुष्ठान	พิธีกรรม
prey	被掠食者	獵物	捕食	먹이	presas	presas	mangsanya	capture	beute	preda	proies	av	добыча	فريسة	शिकार	
gathering	聚集	聚集	集める	수집	reunión	reunindo	mengumpulkan	gom	versammlung	raduno	rassemblement	toplanma	собрание	جمع	सभा	
institute	學會	研究所	研究所	연구소	instituto	instituto	institut	viện	institut	istituto	institut	enstitüsü	институт	المعهد	इंस्टीट्यूट	สถาบัน
therapist	治療學家		セラピスト	치료사	terapeuta	terapeuta	terapis		therapeutin	terapeuta	thérapeute	terapist	психотерапевт	معالج	चिकित्सक	
compliment	稱贊	稱贊	賛辞	칭찬	cumplido	elogio	pujian	khen	komplimente	complimento	compliments	iltifat	комплимент	مجاملة		
worship	崇拜	崇拜	崇拝	예배	adoración	adorar	sembah		dient	adorazione	adoration	ibadet	поклоняться	عبادة	पुजा	บูชา
residence	住宅	居住	住居	거주지	residencia	residência	kediaman		wohnsitz	residenza	résidence	ikamet	резиденция	الاقامة	आवास	ที่พัก
myth	神話	神話	神話	신화	mito	mito	mitos	myth	mythen	mito	mythes	efsane	миф	الاسطورة	मिथक	ตำนาน
rod	竿	杖	ロッド	로드	vara	vara	rod	rod	stab	rod	baguette	olta	стержень	رود	लाठी	
destination	目的地	目的地	行き先	목적지는	destino	destino	tujuan	đích	ziel	destinazione	destination	varış		الاتجاه	मंज़िल	
bass	低沉的聲音	低音	バス	베이스	bajos	baixo	kakap	bass	bassisten	basso	contrebasse	levrek	бас	الباس	बास	แบส
butcher	屠夫	屠夫	肉屋	정육점	carnicero	açougueiro	penjagal	butcher	metzger	macellaio	boucher	kasap	мясник	الجزار	कसाई	
prior	更重要的				previo	prior	sebelum		vorherige	priore	prieur			مسبق		
eternity	永遠	永恆	永遠	영원	eternidad	eternidade	kekekalan		ewigkeit	eternità	éternité	sonsuzluk	вечность	الخلود	शाश्वत	
genetic	創始的	遺傳	遺伝	유전자	genéticas	genética	genetik	di	genetische	genetico	génétique	genetik	генетических	وراثي	जेनेटिक	พันธุกรรม
scheme	方案		スキーム	스킴	esquema	esquema	skema	scheme	schema	regime		entrika	схема	المخطط	स्कीम	
affection	影響	親情	愛着	애정	afecto	afecto			zuneigung	affetto	affection	şefkat	привязанность	المودة	स्नेह	
verdict	裁決	裁決	評決	판결	veredicto	veredito	vonis		urteil	verdetto	verdict	karar	вердикт			
scent	氣味	氣味	香り	향기	fragancia	cheiro	bau		geruch	profumo	odeur	kokusu	запах	رائحة	खुशबू	
naive	天真的	幼稚			ingenuos	ingénua	naif		naiv	ingenui	naïf	saf	наивный	ساذجة	भोले	ซื่อๆ
jolly	愉快的		陽気	졸리	jolly	alegre	riang	jolly	fröhlicher	jolly	jolly	neşeli	веселый		प्रसन्न	รื่นเริง
consent	同意		同意	승낙	consentir	consentir	persetujuan		einverständnis	consenso	consentement	rıza	согласия	الموافقة	सहमति	ยินยอม
celebrity	名聲	名流	セレブリティ	연예인	celebridades	celebridade	selebritis	nổi	prominenten	celebrità	célébrités	şöhret	знаменитости	المشاهير	हस्ती	ดัง
plague	瘟疫	鼠疫	疫病	전염병	peste	peste	wabah		plage	peste	peste	veba	чума	الطاعون	प्लेग	
bonus	獎金	獎金	ボーナス	보너스	bonos	bônus	bonusnya	thưởng	zuschlag	bonus	prime	ikramiye	бонус	علاوة	बोनस	โบนัส
porter	大樓管理員		ポーター	포터	portero	carregador	porter	toang	portier	facchino	porteur	kapıcı	портер	بورتر	पोर्टर	
sector	扇形	部門	セクター	섹터	sectorial	setor	sektor		sektor	settore	secteur	sektörü	сектор	قطاع	सेक्टर	ภาค
laser	雷射	雷射	レーザー	레이저	láser	lasers	laser	laze	laser	laser	lasers	lazer	лазер	الليزر	लेसर	เลเซอร์
boxing	拳擊	拳擊	ボクシング	복싱	boxeo	boxe	tinju	giải	boxen	boxe	boxe	boks	бокс	الملاكمة	मुक्केबाजी	มวย
hockey	冰球	曲棍球	ホッケー	하키	hockey	hóquei	hoki	hockey	eishockey	hockey	hockey	hokey	хоккей	الهوكي		ฮอกกี้
mortal	生物	凡人			mortales	mortais	fana		sterblich	mortale	mortels	fani	смертный		नश्वर	
pirate	海盜	海盜	海賊		pirata	pirata	pirate		piraten	pirata	pirates	korsan	пират	القرصان		
illusion	幻影	幻想	幻想	착각	ilusión	ilusão	ilusi		illusionen	illusione	illusoire	yanılsama	иллюзии	الوهم	भ्रम	ภาพลวงตา
prosecution	執行		訴追	기소	enjuiciamiento	acusação	penuntutan		staatsanwaltschaft		accusation	savcılık	преследование	المقاضاة	अभियोजन	โจทก์
heir	繼承人	繼承人	相続	상속인	heredera	herdeiro	pewaris	ngai	erbin	erede	héritier	mirasçı	наследник	الوريث	उत्तराधिकारी	ทายาท
enterprise	企業	企業	エンタープライズ	엔터프라이즈	empresa	empreendimento	enterprise	enterprise	enterprise	enterprise	entreprise	girişim	предприятие	المؤسسة	उद्यम	
lesbian	女同性戀的	女同志	レズビアン	레즈비언	lesbiana	lésbica	lesbian	lesbian	lesben	lesbo	lesbienne	lezbiyen	лесбиянка		लेस्बियन	
tournament	比賽	錦標賽	トーナメント	토너먼트	torneo	torneio	turnamen		turnier	torneo	tournois	turnuvası	турнир	البطولة	टूर्नामेंट	
mansion	大廈		マンション	맨션	mansión	mansão	mansion	mansion	anwesen		manoir	konak	особняк			แมนชั่น
auction	拍賣	拍賣	競売	경매	subasta	leilões	pelelangan		auktion	asta	enchères	müzayede	аукцион	مزاد	नीलामी	ประมูล
bachelor	單身漢	學士	独身	총각	licenciatura	bacharel	bujangan	bachelor	junggeselle	scapolo	célibataire	bekar	холостяк	البكالوريوس	स्नातक	
bully	欺凌弱小者	惡霸	いじめ		matón	valentão	bully	bully	tyrann	prepotente	tyran	kabadayı	хулиган	الفتوة	बुली	รังแก
disgrace	恥辱	恥辱	恥辱		deshonra	desgraça	kehinaan		schande	disonore	disgrâce	rezalet	позор	خزي	ज़िल्लत	
exclusive	排外的	排他性	独占	독점	exclusividad	exclusivo	ekslusif		exklusiver	esclusiva	exclusives	ayrıcalıklı	эксклюзивный	الحصري	एक्सक्लूसिव	พิเศษ
dreadful	可怕的				espantoso	terrível	mengerikan		furchtbar		affreux					
ego	自我	自負	エゴ	자아	ego	ego	egonya	ego	ego	ego	égo	egosu	эго	الانا	अहंकार	อัตตา
tan	黃褐色	譚	タン		bronceado	bronzeado	tan	tân	tan	abbronzatura	bronzage	tan	тан	تان	टैन	ตาล
allergic	對...過敏的	過敏		알레르기	alérgicas	alergia	alergi		allergische	allergico	allergiques	alerji	аллергия			ภูมิแพ้
repay	償還		支払う			reembolsar			zurückzahlen	ripagare						ตอบแทน
compromise	妥協	妥協	妥協	타협	compromiso	compromisso	berkompromi		kompromiss	compromesso	compromis	taviz	компромисс	تسوية	समझौता	ประนีประนอม
passionate	熱情的	激情		열정적인	apasionado	apaixonada	bergairah	hâm	leidenschaftlichen	passione	passionnément	tutkulu	страстный			
via	經由	通過	via	비아	vía	via	melalui	qua	über	via	via	aracılığıyla	виа	عبر		ผ่าน
resort	度假勝地	度假勝地	リゾート	휴양지	resort	estância	resor	resort	ferienort	resort		resort	курорт	منتجع		รีสอร์ท
opponent	對手	對手	相手	상대	oponente	adversário	lawan		gegner	avversario	opposant	rakip	соперник	خصم	प्रतिद्वंद्वी	
versus	對...				versus	contra		vs	gegen		versus				बनाम	
customs	海關	海關	風習	관세	aduana	costumes	pabean		zollbehörde	dogana	coutumes	gümrük	таможня	الجمارك	कस्टम	ศุลกากร
vicious	邪惡的	惡性			vicioso	vicioso	ganas	vicious	bösartig	vizioso	vicieux	hırçın	порочный		शातिर	
arrogant	自大的	傲慢	傲慢	거만	arrogantes	arrogantes	sombong	ngạo	arroganz	arroganti	arrogants	küstah	высокомерный	متكبر	अभिमानी	หยิ่ง
whatsoever	無論什麼															
savage	未開化的	野人	サベージ		salvajes	selvagem	buas	savage	wilden	selvaggia	sauvage	vahşi	дикарь	سافج	वहशी	เถื่อน
ivy	常春藤	常春藤	ツタ	아이비	hiedra	hera	ivy	ivy	ivy	edera	ivy	sarmaşık	иви		आइवी	
kidnap	綁架		拉致	납치	secuestro	sequestro	menculik		entführung	rapire	kidnapper	kaçırma	похитить	الخطف		
creek	小溪	溪	クリーク	크리크	riachuelo	riacho		lạch	creek	torrente	crique	dere	крик	كريك	क्रीक	รีก
pony	矮種馬		ポニー	포니	poni	pónei	poni	ngựa	pony	pony	poney	midilli	пони	مهر	टट्टू	
beware	小心				cuídate	cuidado	waspadalah		vorsicht						खबरदार	
cape	岬	角	ケープ	케이프	cabo	cabo	tanjung	cape	kap	mantello	cap	pelerin	плащ	العباءة	केप	แหลม
triple	三倍數	三重	トリプル	트리플	triples	tripla	triple	ba	dreifach	triplice	triples	üçlü	тройной	الثلاثي	ट्रिपल	
gasp	喘氣				suspiro			gasp		gasp			вздох			
villain	壞人	反派	悪役	악당	villano	vilã	penjahat		schurke	furfante	méchant	cani	злодей	الشرير	विलन	ร้าย
carbon	碳	碳	炭素	탄소	carbono	carbono	karbon	cacbon	kohlenstoff	carbonio	carbone	karbon	углерода	الكربون	कार्बन	คาร์บอน
quest	探索	追求	クエスト	퀘스트	quest	demanda	quest	tr	streben	quest	quête	arayış	квест	سعي	क्वेस्ट	
spectacular	公開展示的	壯觀	壮観		espectaculares	espetaculares	spektakuler		spektakulär	spettacolare	spectaculaire					งดงาม
swamp	沼澤	沼澤	沼地		ciénaga	pântano	rawa	lầy	sumpf	palude	marécage	bataklık	болота	مستنقع	मग्न	บึง
compound	混合物	復合	化合物	화합물	compuesto	composto	senyawa	compound	verbindung	composto	composé	bileşik	комплекса	مجمع	यौगिक	สารประกอบ
crucial	決定性的				cruciales	cruciais	krusial		entscheidend	cruciale	cruciale		важнейший		निर्णायक	
torch	火把	火把	トーチ	토치	antorcha	tocha	obor	đuốc	taschenlampe	torcia	torche	meşale	факел	الشعلة	मशाल	
stall	廄		出店			empata	kios	stall	hinhalten	stallo	décrochage		задержать	المماطلة	स्टाल	
legacy	祖先傳下來之物	傳承		레거시	legado	legado	pewaris		erbschaft	lascito	héritage	miras	наследие	تراث	विरासत	มรดก
riot	暴動	暴動	暴動	폭동	motín	tumulto	kerusuhan	loạn	unruhen	rivolte	émeutes	ayaklanma	бунт	الشغب		จลาจล
whereabouts	下落	行蹤		행방	paradero	paradeiro	keberadaan		verbleib			nerelerde				
transmission	傳輸	傳送	伝送	변속기	transmisión	transmissão	transmisi		übertragung	trasmissione	transmissions	iletim	передачи	الارسال	संचरण	
sequence	序列	序列	シーケンス	순서	secuencia	seqüência	urutan		sequenz	sequenza	séquences	sıralı	последовательности	متتالية	अनुक्रम	อนุกรม
sole	腳掌			발바닥	suela	linguado	sole	sole	einzige	suola	semelle				एकमात्र	
mode	模態	模式	モード	모드	modalidad	modalidade	moda		modus	modalità	mode	modu	режим	مود	मोड	โหมด
circuit	電路	迴路	サーキット	서킷	circuito	circuito	sirkuit	mạch	schaltungen	circuiti	circuit	devre	цепь	الدائرة	सर्किट	วงจร
scenario	劇本提綱	情景	シナリオ	시나리오	escenario	cenário	skenario		szenario	scenari	scénario	senaryo	сценарий	سيناريو	कथानक	
choir	唱詩班	合唱團	合唱		coro	coral	choir		chor	coro	chœur	korosu	хор	الجوقة	कोरस	
evolution	進化	演化	進化	에볼루션	evolución	evolução	evolusi		entwicklungen	evoluzione	évolution	evrim	эволюция	التطور	एवोल्यूशन	วิวัฒนาการ
salute	行禮	敬禮	敬礼	경례	saludar	continência	hormat		gruß	saluto	salue		приветствие	تحية	सलाम	
fluid	液體	液體	流体	수분	fluido	fluido	cairan		flüssig	liquido	fluides	sıvı	жидкость	السوائل	द्रव	ของเหลว
shuttle	穿梭	太空梭	シャトル	셔틀	lanzadera	vaivém	shuttle	shuttle	pendelverkehr	navetta	navette	mekik	шаттл	مكوك	शटल	
landlord	房東	地主	地主	집주인	propietario	senhorio			vermieter				домовладелец			
hostile	敵人的	敵對			hostil	hostil	bermusuhan	địch	feindlich	ostili	hostilité	saldırgan	враждебность	معاد	प्रतिकूल	
update	更新	更新	アップデート	갱신	actualizar	atualizar	pembaruan	update	aktualisierung	aggiorna	actualisation	güncelleme	обновления	التحديث	अपडेट	อัพเดต
backyard	後院		裏庭		patio	quintal			hinterhof				двор			
despair	絕望	絕望	絶望	절망	desesperación	desespero	keputusasaan	rờn	verzweiflung	disperazione	désespoir	umutsuzluk	отчаяние	الياس		
rash	輕率的	疹	発疹	발진	erupción	erupções	ruam	rash	hautausschlag	rash	éruption	döküntü	сыпь	طفح	दानों	ผื่น
honorable	值得尊敬的	可敬			honorables	honrada	terhormat		ehrenwerten		honorables	onurlu	благородный	شريف	माननीय	
distress	苦惱	危難	遭難		angustia	angústia	marabahaya	nod	not	angoscia	désarroi		бедствие		तकलीफ	
trophy	戰利品	戰利品	トロフィー	트로피	trofeo	troféu	piala	cúp	pokal	trofeo	trophée	kupa	трофей	الكاس		ถ้วย
toxic	有毒的	有毒	毒性	독성	tóxicos	tóxicos	beracun	độc	toxische	tossiche	toxique	zehirli	токсичных	سامة	विषाक्त	พิษ
rally	重振旗鼓	集結	ラリー	집회	mitin	comício	reli	rally	kundgebung	raduno	rallyes	miting	ралли	تجمع	रैली	
corporation	公司		コーポレーション	코퍼레이션	corporación	corporação	perusahaan		körperschaft	corporazione	corporation	corporation	корпорация		कारपोरेशन	คอร์ปอเรชั่น
specialist	專門醫師	專家	スペシャリスト	전문가	especialista	especializado	spesialis	chuyên	fachmann	specialisti	spécialiste	uzman	специалиста	اخصائي	विशेषज्ञ	
bribe	賄賂	行賄	賄賂		soborno	suborno	suap		bestochen	mazzetta	soudoyer	rüşvet	взятки	رشوة	रिश्वत	สินบน
prescription	處方	藥方	処方箋	처방	receta	prescrição	resep	prescription	verschreibung	ricetta	ordonnances	reçete	рецепт	وصفة	नुस्खा	
regardless	不管				independientemente	independentemente	terlepas		egal							
lodge	小屋		ロッジ		logia	lodge	pondok	lodge	loge	lodge	lodge	loca	лодж	لودج	आवास	
awhile	片刻															
olive	橄欖	橄欖	オリーブ	올리브	aceituna	oliveira	zaitun	ôliu	olivenöl	olivo	olives	zeytin	оливковое	الزيتون	जैतून	มะกอก
agenda	議程		議事		temario	agenda	agenda		arbeitsplan	agenda	agenda	gündemi		اجندة	कार्यसूची	กำหนดการ
biological	生物學的	生物	生物	생물학	biológica	biológica	biologi		biologischer	biologici	biologiques	biyolojik	биологические	البيولوجية		ชีวภาพ
parliament	國會	國會	議会	국회	parlamento	parlamento	parlemen		parlament	parlamento	parlement	meclis	парламент	البرلمان	संसद	รัฐสภา
loop	環	環	ループ	루프	bucle	laço	loop	lặp	schleife	loop	boucles	döngüsü	цикл	حلقة	पाश	ลูป
blond	金發的		金髪	금발	rubios	louro	pirang		blonde	biondi	blonde	sarışın	блондинка	الاشقر		
plead	辯護	懇求			alegar	alegar			flehen		plaider					
salmon	鮭魚	鮭魚	サケ	연어	salmón	salmão	salmon	salmon	lachs	salmoni	saumons	alabalık	лосося	السلمون	सामन	
bizarre	奇異的		ビザール		bizarro	bizarro	aneh	bizarre	bizarre	bizzarra	étrange	acayip			अनोखी	
wig	假發	假髮	ウィッグ		pelucas	peruca	wig	wig	perücke	parrucca	perruque	peruk	парик		विग	วิก
confidential	機密的	機密	機密	기밀	confidenciales	confidenciais	rahasia		vertraulich	riservato	confidentielle	gizlidir	конфиденциально	سري	गोपनीय	
integrity	正直	誠信	整合性	무결성	integridad	integridade	integritas		rechtschaffenheit	integrità	intégrité	dürüstlük	целостности	نزاهة	अखंडता	
gangster	流氓	黑幫	ギャング	깡패	gángster	gângster	gangster	gangster	gangster	gangster	gangsters	gangster	гангстер		गैंगस्टर	นักเลง
briefcase	公事包	公事包			portafolio	maleta	koper		aktentasche	valigetta	mallette		портфель	حقيبة	अटैची	
corridor	走廊	走廊	回廊	코리더	corredor	corredor	koridor	lang	flur	corridoio	couloir	koridoru	коридор	الممر		
intact	尚未被人碰過的		無傷		intactas	intactas	utuh		unversehrt	intatto	intacts	bozulmamış			बरकरार	
straighten	弄直				enderezar	endireita	meluruskan			raddrizza		düzelt				ยืด
legitimate	合法的				legítimas	legítimas			legitime	legittimo	légitimes	meşru	законных	مشروعة		
jade	玉	玉	ヒスイ	제이드	jade	jade	giok	ngọc	jade	giada	jade	yeşim	джейд	جايد	जेड	หยก
expedition	遠徵	探險	探検	탐험	expedición	expedição	ekspedisi		expeditionen	spedizione	expédition		экспедиция	بعثة		
attic	閣樓	閣樓	屋根裏	다락방	desván	sótão	loteng	gác	dachboden	mansarda	grenier		чердак	العلية	अटारी	
sentimental	感傷的	多愁善感	センチメンタル	센티멘탈	sentimentales	sentimentais	sentimentil		sentimental	sentimentale	sentimentale	duygusal		عاطفية	भावुक	
plea	懇求	抗辯			motivo		tolo	plea	gesuch	supplica	plaidoyer			التماس	दलील	
vacuum	真空	真空	バキューム	진공	vacío	aspirador	vakum		staubsauger	sottovuoto	vide	vakum	вакуум	فراغ	शून्यता	
corrupt	腐敗的	腐敗		부패	corromper	corrupta	korup		korrupte	corrotti	corrompue	yozlaşmış		الفاسدة	भ्रष्ट	ทุจริต
investigator	調查者			탐정	investigadora	investigadora	penyelidik		ermittler	investigatore	enquêteur	araştırmacı	следователь		अन्वेषक	
institution	機構	體制	制度	기관	institución	instituição	institusi	sở	träger	istituzione	institution	enstitü	учреждение	مؤسسة	संस्था	สถาบัน
chapel	小教堂	禮拜堂	チャペル	채플	ermita	capela	kapel	chapel	kapelle	cappella	chapelle	chapel	часовне	شابل	चैपल	โบสถ์
fabric	織物	布料	布地		tela	tecidos	kain	vải	stoff	tessuto	tissu	kumaş	ткань	النسيج	कपड़ा	ผ้า
pension	養老金	退休金	年金	연금	pensión	pensão	pensiun		rentenversicherung	pensione	retraite	pansiyon	пенсии		पेंशन	บำนาญ
tumor	腫大	瘤	腫瘍	종양	tumor	tumor	tumor	bướu	tumor	tumori	tumeur	tümör	опухоли		ट्यूमर	
pledge	諾言	質押	誓約		prenda	promessa	ikrar		versprechen	pegno	promesse		залог	التعهد	प्रतिज्ञा	
wheelchair	輪椅	輪椅	車椅子	휠체어					rollstuhlfahrer	carrozzina	fauteuil		коляске		व्हीलचेयर	
maintenance	維護	維護	メンテナンス	유지보수	manutención	manutenção	pemeliharaan		wartung	mantenimento	entretien	bakım	поддержание	النفقة	रखरखाव	
yoga	瑜珈	瑜伽	ヨガ		yoga	ioga	yoga	yoga	yoga	yoga	yoga	yoga	йога	اليوغا	योगा	โยคะ
subtle	敏銳的	微妙	微妙	미묘	sutil	sutil	halus	môn	raffiniert	sottile	subtilement	ince	тонко		सूक्ष्म	
corruption	腐敗	腐敗	汚職	부정부패	corrupción	corrupção	korupsi	nhũng	korruptionsbekämpfung	corruzione	corruption	yolsuzluk	коррупция	الفساد	भ्रष्टाचार	บ่อน
shutter	百葉窗	快門	シャッター	셔터	obturación	obturador	rana	shutter	blende	otturatore	volet		затвора	مصراع	शटर	
vet	獸醫	獸醫	獣医		fp	efp	vet	vet	tierarzt	veterinario	véto	veteriner	ветеринар	بيطري	जाँचना	สัตวแพทย์
housing	遮蓋	住房	住居	주택	casa	moradia	perumahan	nhà	gehäuse	casa	maison	konut	жилье	الاسكان	हाउसिंग	
canal	運河	運河	運河	운하	canal	canal	kanal		kanal	canale	canal	kanal	канал	قناة	नहर	คลอง
hence	因此		したがって			daí			deshalb							
inevitable	不可避免的	無可避免	やむを得ない	불가피한	inevitables	inevitáveis			unausweichlich	inevitabile	inévitable	kaçınılmaz	неизбежное	حتمية	अपरिहार्य	
tick	滴答聲	蜱	ダニ	눈금	tic	assinalar	centang	tắc	ankreuzen	spunta	cocher	tik	тик	تيك	टिक	
rival	對手	對手	ライバル	라이벌	rivales	rival	saingan		rivalen	rivali	rivale	rakip	соперник	منافس	प्रतिद्वंद्वी	
purchase	購買	購買	購入	구매	compra	compra	pembelian	mua	kaufen	acquisto	achats	alışveriş	покупки	شراء	खरीद	ซื้อ
submit	使服從	提交	送信	제출합니다	presentar	submeter	ajukan	gửi	vorzulegen	invia	soumettre	gönderin		تقديم		ส่ง
supervisor	管理者	主管			supervisora	supervisora	pengawas		aufsicht	supervisore	superviseur		руководитель	مشرف	निरीक्षक	
resident	居民		住民	주민	residente	residente	penduduk	resident	ansässig	residenti	résidente	yerleşik	резидент	مقيمة	निवासी	
stew	燉	燉	シチュー	스튜	guiso	estufado	rebus	hầm	eintopf	stufato	ragoût	yahni	рагу		स्टू	
resume	重新開始	履歷	再開	재개	curriculum	currículo	lanjutkan	cv	fortsetzen	riprende	reprenez	özgeçmiş	возобновить	استئناف	पुनरारंभ	ต่อ
distract	轉移				distraiga	distrai			ablenken	distrarre	distraire		отвлечь			
presume	假定					presumir				presumere	présume					
radical	激進分子	激進		급진주의	radicales	radicais	radikal		radikal	radicali	radicaux	radikal	радикально	جذري	रेडिकल	
adore	崇拜	愛慕	adore		adorar	adore	dipuja	adore	anbeten	adorare	adorer		обожаю			
architect	建築師	建築師		건축가	arquitecto	arquitecto	arsitek		architekten	architetto	architecte	mimar	архитектор	معماري	वास्तुकला	สถาปนิก
haul	用力拖拉				botín	lanço	haul		hol		butin	vurgun	улов			ลาก
orphanage	孤兒院	孤兒院		고아원	orfanato	orfanato			waisenhaus	orfanotrofio	orphelinat	yetimhane	приют		अनाथालय	
bolt	門閂	螺栓	ボルト	볼트	cerrojo	bolt	baut	bolt	bolzen	bullone	boulon	sürgülü	вольт	bolt	बोल्ट	โบลท์
essence	實質	實質	エッセンス	본질	esencia	essência	esensi	essence	essenz	essenza	essence	özü	сущность	جوهر		
wardrobe	衣櫥	衣櫃		옷장	armario		lemari		garderobe	armadio	armoire	gardırop	шкаф	خزانة	अलमारी	
anchor	錨	錨	アンカー	앵커	anclaje	pivô	jangkar	neo	verankern		ancrage	çapa	якорь	مرساة	एंकर	สมอ
interior	內部	內政	内部	인테리어	interiores	interiores	interior		inneneinrichtung	interiore	interieur	içişleri	внутренних	الداخلية	आंतरिक	
strain	緊張	株	変形		cepa	estirpe	strain		dehnung	ceppo	déformation		штамм	السلالة		
compassion	同情	慈悲	思いやり	동정	compasión	compaixão			erbarmen	compassione	compatissant	şefkat	сочувствие	شفقة	करूणा	
intent	意圖	意圖			intenciones	intenções	niat		absichten	intenti	intention	niyeti	намерение	القصد		เจตนา
ridge	脊	山脊	尾根		cresta	cume	perbukitan	đèo	grat	dorsale	dorsale	sırtı	хребет		रिज	
reckless	不介意的	魯莽	無謀		temeraria	imprudente	nekat	reckless	leichtfertig	incosciente	imprudente	pervasız			लापरवाह	สะเพร่า
whereas	然而						padahal					oysa				
maiden	年輕未婚女子		処女	처녀	doncella	donzela	maiden	maiden	jungfrau	nubile	demoiselle	bakire	дева			
congressman	國會議員	議員			congresista	deputado	kongres		abgeordneten	deputato	député	milletvekili	конгрессмен		कांग्रेसी	
rack	架		ラック		potro	rack	rak	rack	gestell	rack	chevalet	rack	стойка	رف	रैक	
realm	王國	王國	レルム	왕국		reino			reich	reame	royaume		царство	مملكة	फ्रेम	อาณาจักร
tuck	縫褶		タック		tuck	tuck	tuck	tuck	tuck	tuck	tuck	tuck	тук		टक	ทัค
tuna	金槍魚		マグロ	참치	atunes	atum	tuna	tuna	thunfisch	tonno	thon	tuna	тунца	التونة	टूना	ทูน่า
cardinal	紅衣主教		基数		cardenal	cardeal	kardinal	cận	kardinal	cardinale	cardinal	kardinal	кардинал	الكاردينال	कार्डिनल	
conviction	定罪	判罪			convicción	convicção			verurteilung	condanna	condamnation	mahkumiyet	убеждение	قناعة		
lounge	閒逛	休息室	ラウンジ	라운지	salón	salão	lounge	lounge	wohnzimmer	salone	salon	salon	lounge	صالة	लाउंज	
thrill	震顫		スリル	스릴	emoción	emoção	sensasi	thrill	nervenkitzel	brivido	frisson	heyecan	трепет		रोमांच	
dimension	尺寸		ディメンション	차원	dimensión	dimensão	dimensi	chiều	abmessungen	dimensione	dimension	boyut	измерение	البعد	आयाम	มิติ
bodyguard	保鏢	保鏢	ボディーガード	보디가드	guardaespaldas		pengawal		leibwächter	bodyguard		koruma	телохранитель		अंगरक्षक	
documentary	記錄片	紀錄片	ドキュメンタリー	다큐멘터리	documentales	documentário	dokumenter		dokumentation	documentari	documentaire	belgesel	документальных	الوثائقي	वृत्तचित्र	สารคดี
donor	捐贈人		ドナー		donantes	doadora	penyumbang		spender	donatore	donateur	verici	донор	متبرع	दाता	
mortgage	抵押	抵押		모기지	hipoteca	hipoteca	hipotek	vay	hypothek	ipoteche	hypothèques	ipotek	ипотечных	رهن	बंधक	จำนอง
outrageous	暴虐的				escandaloso	ultrajante	keterlaluan	outrageous	unerhört	scandalosa	scandaleux					ฝ่าฝืน
legendary	傳說的	傳奇	伝説	전설	legendario	legendário	legendaris		legendäre	leggendario	légendaire	efsanevi	легендарный	الاسطوري		ตำนาน
saddle	鞍	馬鞍	サドル	안장	montura	selim	sadel	sale	sattel	sella	selle	eyer	седло	السرج	काठी	อาน
burial	埋葬	喪葬	埋葬	매장	sepultura	enterro	pemakaman	táng	begraben	sepoltura	enfouissement	defin	похороны	الدفن	दफ़न	ฝัง
detention	阻止	拘留所	拘禁		detención	detenção	hukuman		gefangenschaft	detenzione	détention	cezaya	задержание	الاحتجاز	नजरबंदी	
vow	誓約	誓		맹세			sumpah	thề	schwören		vœu	ant	клятва		प्रण	
breakdown	崩潰	明細	内訳	분석	desglose	repartição	perincian		aufgliederung	ripartizione	répartition	çöküş	разбивка	انهيار	विश्लेषण	
layer	層	層		계층	capa	camada	lapis	lớp	ebene	livello	couche	tabaka	слоя	طبقة	लेयर	
lethal	致命的	致命		치명적	letales	letais		lethal	tödlicher	letale	fatal	ölümcül	смертельная			
transplant	使移居	移植	移植	이식	trasplantes	transplante	transplantasi	ghép	transplantation	trapianto	transplantation	nakli	трансплантации	زراعة	प्रत्यारोपण	
prophet	預言者	先知		예언자	profeta	profeta	nabi	tri	propheten	profeta	prophète	peygamber	пророк	النبي	पैगंबर	ศาสดา
volcano	火山	火山	火山	화산	volcán	vulcão	berapi		vulkan	vulcano	volcan	yanardağ	вулкан	البركان	ज्वालामुखी	ภูเขาไฟ
blunt	鈍的	鈍		블런트	contundente	blunt	tumpul	cùn	stumpf	blunt	blunt	küt	блант	بلانت	कुंद	ทื่อๆ
carnival	嘉年華會	狂歡節	カーニバル	사육제	carnavales	carnaval	karnaval	carnival	karneval	carnevale	carnaval	karnaval	карнавал	المهرجان	कार्निवाल	
supposedly	想象上				supuestamente	pretensamente		supposedly	angeblich	presumibilmente	supposé	güya	предположительно		माना	
disposal	丟掉	處置	処分		eliminación	cessão	pembuangan		veräußerung	smaltimento	élimination			التخلص	निपटान	
hunch	肉峯				corazonada	palpite	firasat		ahnung	intuizione	intuition	önsezi	догадка			
yacht	快艇	遊艇	ヨット	요트	yate	iate	yacht	du	segelboot	yacht	yacht	yat	яхты	اليخت	नौका	
stain	污染	染色	しみ	얼룩	mancha	mancha	noda		fleck	macchie	teinté	leke	пятно	بقعة	दाग	คราบ
syndrome	並發症狀	症候群	症候群	증후군	síndrome	síndrome	sindrom		syndrom	sindrome	syndrome	sendromu	синдром	متلازمة	सिंड्रोम	
lease	租約	租借	賃貸	임대	arriendo	arrendamento	sewa	thuê	mietvertrag	leasing	bail		аренды		लीज	เช่า
lure	餌	引誘	ルアー		cebo	atrair		nhử	anlocken	attirare	appât		заманить		प्रलोभन	ล่อ
notion	概念	概念		개념	noción	noção	gagasan	notion		nozione	notion	kavram	понятие		ख़्याल	
slam	砰然聲	灌籃	スラム	슬램	slam	slam	banting	slam	slam	slam	slam	slam	slam		स्लैम	
exotic	異國的	異國	エキゾチック		exótica	exótica	eksotis	exotic	exotischen	esotico	exotiques	egzotik	экзотических			
stack	堆疊	堆疊	スタック	스택	pila	pilha	tumpukan	stack	schornstein	pila	empiler	yığın	стек	الكومة	स्टैक	ซ้อน
kin	親戚			친족			kin	kin	sippe		kin		родня			ญาติ
chili	乾辣椒		チリ	칠리	chile	chili	sambal	ớt	chili	chili	chili	chili	чили			พริก
generator	產生器	產生器	ジェネレータ	생성기	generadores	gerador	generator		generatoren	generatore	génératrice	jeneratör	генератор	مولد	जेनरेटर	
twilight	暮光	曙光	トワイライト	트와일라잇	penumbra	crepúsculo	senja	twilight	dämmerung	crepuscolo	pénombre	alacakaranlık	сумерки	الشفق	गोधूलि	
venture	冒險			벤처	venture	empreendimento	usaha		risikokapital	venture	venture	girişim				
curry	咖哩粉	咖哩	カレー	커리	curry	caril	kari	curry	curry	curry	curry	köri	карри	الكاري		กะหรี่
grill	烤架	燒烤	グリル	그릴	asador	grelhados	panggang	nướng	grillen	griglia	gril	izgara	гриль		ग्रिल	ย่าง
mattress	牀墊	床墊	マットレス	매트리스	colchones	colchões	kasur	nệm	matratze	materassi	matelas	yatak		الفراش	गद्दा	ที่นอน
pinch	捏		ピンチ		pizca	beliscar	cubit	chụm	prise	pizzica	pincée	çimdik			चुटकी	
destined	預定的	destin			destinado	destinado	ditakdirkan	destin	bestimmt	destin	destiné	kaderinde		مقدر		
evacuate	疏散	疏散	避難	대피	evacuar	evacuar	mengevakuasi		evakuierung	evacuare	évacuer	tahliye	эвакуировать			อพยพ
confront	使面對				enfrentarse	confrontar			konfrontieren		confronter		противостоять			
ironic	冷嘲的	諷刺	皮肉	아이러니	irónica	irônico	ironis		ironisch	ironico	ironie	ironik	иронично	ساخر		
acknowledge	承認				reconozcan	reconhecer	mengakui		bestätige	riconoscere	reconnaissez	onayla	признать	نعترف		
terminal	終端機	終點站	端末	터미널	terminales	terminais	terminal	trạm	terminals	terminali	terminaux	terminal	терминал	طرفية	टर्मिनल	
pier	碼頭	碼頭	桟橋	부두	muelle	píer	dermaga	pier	pier	pontile	jetée	iskelede	пирс	رصيف	पियर	ท่าเรือ
collector	收集家		コレクター	컬렉터	coleccionista	coleccionador	kolektor		sammler	collettore	collecteur	koleksiyoncu	коллекционер	جامع	कलेक्टर	สะสม
opposition	反對	反對	野党		oposiciones	oposição	oposisi		widerstand	opposizione	opposition	muhalefet	оппозиции	المعارضون	विपक्ष	ค้าน
astronaut	太空旅行者			우주비행사	astronauta	astronautas	astronot		astronauten	astronauti	astronaute	astronot	астронавт			
porch	門廊	門廊	ポーチ	현관	pórtico	alpendre	serambi	hiên	veranda	veranda	véranda	veranda	крыльце	الشرفة	बरामदे	ระเบียง
justify	替...辯護			정당화	justificar	justificar	membenarkan		rechtfertigt	giustificare	justifier		обосновать	تبرر		
notify	通知		通知		notificar	notificar	beritahu		benachrichtigen	notificare	aviser	bildir	уведомлять		सूचित	แจ้ง
greed	貪欲	貪	gree	욕심	avaricia	avareza	tamak		gier	avidità	avidité	hırs	жадность	جشع	लालच	
treaty	條約	條約	条約	조약	tratado	tratado	perjanjian		vertrags	trattato	traité	antlaşması	договор	المعاهدة	संधि	
spine	背骨	脊椎	脊柱	척추	espina	espinha			wirbelsäule		épine	omurga	позвоночника			
mock	嘲笑	嘲笑	モック	모의	maqueta	gozar	ejek	mock	spott	beffa	moquer	alay		تسخر	परिहास	
salon	大會客室	沙龍	サロン	미용실	salón	salão	salon	salon	salon	salone	salon	salon	салон	الصالون	सैलून	
lawsuit	訴訟	訴訟	訴訟	소송	demanda		gugatan		gerichtsverfahren		poursuites	dava	иск		मुकदमा	
mustache	髭	鬍子	口髭		bigotes	bigode	kumis		schnurrbart	baffi	moustache	bıyık	усы	الشارب	मूंछ	หนวด
asset	資產	資產	アセット	자산	activos	activo	aset		vermögenswerte	risorsa	atout	varlık	активы	اصول	एसेट	สินทรัพย์
petrol	汽油	汽油	ガソリン	가솔린	gasolina	gasolina	bensin	xăng	tankstellen	benzina	essence	benzin	бензин	البنزين	पेट्रोल	น้ำมัน
workshop	工場	研討會	ワークショップ	워크샵	talleres	oficina	lokakarya	xưởng	werkstatt	officina	atelier	atölye	практикум	الورشة	कार्यशाला	
jingle	叮當聲		ジングル		jingle	jingle	jingle	jingle	klingel	jingle	jingle	jingle		جلجل	झंकार	
alongside	在旁邊															
fury	憤怒		激怒	퓨리	furia	fúria	kemarahan	fury	zorn	furia	fureur	gazap	фьюри		फ़्यूरी	
reign	為王	統治		통치	reinar	reinar			herrschen	regno	règne	saltanatı		عهد	शासनकाल	
unlock	開...的鎖			잠금	desbloqueo	desbloquear	unlock	unlock	entsperren	sblocca	débloquer		разблокировать			
mint	薄荷	薄荷	ミント	민트	menta	menta	mint	mint	minze	menta	menthe	naneli	мята	نعناع	पुदीना	
fuse	保險絲	保險絲	ヒューズ	퓨즈	mecha	pavio	sekering		sicherung	fusibile	fusible	fitil	предохранитель	فتيل	फ्यूज	ฟิวส์
sensation	感覺		感覚	감각	sensación	sensação	sensasi		empfindungen	sensazione	sensations		ощущение	الاحساس	सनसनी	
caution	小心	謹慎	注意	경고	prudencia	precaução			vorsicht	cautela	prudence		осторожность	الحذر	सावधानी	
obligation	義務	義務	義務	의무	obligación	obrigação	kewajiban		pflicht	obblighi	obligation	yükümlülük	обязанность	الالتزام	दायित्व	
clearance	清除		クリアランス		aclaramiento	apuramento	clearance		freigabe	clearance	clairance		разминированию	الترخيص	निकासी	
comet	彗星	彗星	彗星	혜성	cometa	cometa	komet	comet	komet	cometa	comètes	kuyruklu	комета	المذنب	धूमकेतुओं	ดาวหาง
ruthless	無情的	無情			despiadada	impiedoso	kejam		skrupellos	spietati	impitoyable	insafsız	безжалостным		निष्ठुर	เหี้ยม
doom	厄運		ドゥーム		fatalidad	perdição	azab	doom	verderben	destino	doom	azap	погибель	الهلاك	अज़ाब	
aisle	走廊	走道	通路	통로	pasillo	corredor				corridoio	allée	koridor	проход		गलियारे	
heroic	英勇的			영웅	heroico	heróica	heroik		heldenhaft	eroico	héroïque	kahramanca	героический	البطولية	वीर	พระเอก
poke	刺	戳	あいさつ		poke	cutucar	colek	chọc		poke	poke	dürt				
spicy	香的	辣		매운	picante	picante	pedas	cay	scharf	piccanti	piquant	acılı	остро		मसालेदार	เผ็ด
swap	以貨易貨	交換	スワップ	바꾸기	canje	troca	swap		tausch	scambia	échange	takas	осп	تبادل	स्वैप	สลับ
sheer	絕對的				pura		sheer		reine			saf			सरासर	
spaceship	宇宙飛船	太空船	宇宙船			espaçonave			raumschiff	astronave	vaisseau				स्पेसशिप	
steer	引導					orientar	mengarahkan		lenken							
injection	注射	注射	インジェクション	주사	inyección	injeção	suntik	tiêm	injektionen	iniezione	injections	iğne	инъекции	حقن	इंजेक्शन	ฉีด
inquiry	質詢	查詢	探究	문의	investigación	inquérito	penyelidikan	inquiry	untersuchung	inchiesta	enquête	soruşturma	расследование	التحقيق	पूछताछ	สอบถาม
striking	醒目的	罷工	ストライキ	파업	llamativo	marcantes	mencolok	striking	auffällig	sciopero	frappante	grev	поражает	اضراب		
antique	古董	古董	アンティーク	골동품	antiguo	antiguidade	antik	antique	antiker	antico	antiquités	antik		عتيق	पुरातन	โบราณ
convict	囚犯		受刑者		convicto	condenado	terpidana		sträfling	condannato	condamner	hükümlü	осужденный	المدان		
discreet	小心的				discreto	discretas			diskreten	discrete	discret	ihtiyatlı			सावधान	
sponsor	保證人	贊助	スポンサー	스폰서	patrocinio	patrocinador	sponsor		förderer	sponsor	commanditaire	sponsoru	спонсор	الراعي	प्रायोजक	
probe	探索	探測	プローブ	탐사	sonda	sonda	probe		sonde	sonda	sonde	sonda	зонд	مسبار	जांच	
grease	脂肪	油脂	グリース	그리스	grasa	graxa	grease	mỡ	fett	grasso	graisses	yağ	жир	الشحوم	ग्रीस	กรีส
rebellion	謀反	叛亂	反乱	반란	rebelión	revolta	pemberontakan	loạn	auflehnung	ribellione	révolte	isyan	бунт	التمرد	विद्रोह	กบฏ
stray	走失的家畜	流浪	迷子			vadio	tersesat			randagio	errants	başıboş		الضالة		หลง
dental	牙齒的	牙科	歯科	치과	dentales	dentários	gigi	nha	zahnmedizin	dentale	dentaires	diş	стоматологические		डेंटल	ฟัน
infinite	無限	無盡	インフィニット	인피니트	infinita	infinitos	infinite	vá	unbegrenzt	infiniti	infinie	sonsuz	бесконечной		अनगिनत	อนันต์
veil	面紗	面紗	ベール	베일	velo	véu	cadar	mờ	schleier	velo	veil	perde	завесу	الحجاب	ओट	ปกคลุม
mentor	指導者	導師		멘토	mentores	mentores	pembimbing	mentor	mentoren	mentore	mentor		наставник			
arena	角鬥場	舞台	アレーナ	아레나	estadio	arena	gelanggang	arena	arena	arena	aréna	arena	арена	الساحة	एरिना	สังเวียน
initiative	主動行動	倡議	イニシアチブ	이니셔티브	iniciativa	iniciativa	inisiatif	initiative	eigeninitiative	iniziativa	initiative	girişim	инициатива	مبادرة	पहल	ริเริ่ม
distraction	娛樂		気晴らし		distracciones	distração	selingan		ablenkung	distrazione	distraction		отвлечься	الهاء	व्याकुलता	
rail	橫杆	鐵路		레일	ferrocarril	ferroviário	rel		eisenbahn	rotaia	ferroviaire	demiryolu	железнодорожные		रेल	
surgical	外科的			외과	quirúrgicos	cirúrgica	pembedahan		chirurgie	chirurgico	chirurgical	cerrahi	хирургические	جراحي	सर्जिकल	ผ่าตัด
temptation	誘惑	誘惑	誘惑		tentaciones	tentação	pencobaan	temptation	versuchung	tentazioni	tentations	günaha	соблазн	اغراء	प्रलोभन	
profound	極深的				profundo	profundo			tiefgreifende	profonda	profond		глубокую			
scrap	碎片	廢料	スクラップ		chatarra	sucata	rongsokan	phế	schrott	rottame	débris	hurda	лома	الخردة	स्क्रैप	
sloppy	泥濘的	馬虎	ずさん		descuidado	descuidado	ceroboh		schlampig		bâclé	özensiz	небрежно		मैला	สะเพร่า
lizard	蜥蜴	蜥蜴	トカゲ	도마뱀과	lagartija	lagarto	kadal	lằn	eidechse	lucertola	lézards	kertenkele	ящерица	سحلية	छिपकली	
peasant	農夫	農民	農民	농민	campesina	camponesa	petani		bauer	contadino	paysan	köylü	крестьян	الفلاح		ชาวไร่
norm	基準	規範		규범	norma	norma	norma	norm	regel	norma	norme	norm	норм	معيار		
superb	極度的		絶品		soberbia	soberba	hebat	superb	hervorragende	superbo	superbe	süper	превосходная		शानदार	
refuge	避難所	避難所	避難		refugio	refugio	perlindungan		zufluchtsort	rifugio	refuge		убежище		शरण	
pickup	拾起		ピックアップ	픽업	recogida	pickup	penjemputan	pickup	abholen	ritiro	ramassage	pikap	пикап		पिकअप	กระบะ
specialty	專業	專長	特製	전문	especialidades	especialidade	spesialisasi		spezialitäten	specialità	spécialité	uzmanlık	специальность	التخصص		
visa	籤證	簽證	ビザ	비자	visados	visto	visa	visa	visum	visti	visas	vize	визы		वीजा	วีซ่า
rational	理性的	理性	rational	합리적	racional	racionais	rasional		rationalen	razionali	rationnels	akılcı	рациональное	عقلاني	परिक्रमण	ตรรก
herb	藥草	藥草	ハーブ	허브	hierba	ervas	herbal	herb	kräutern	erbe	herbes	bitki	герб	هيرب	औषधि	สมุนไพร
immune	免疫的	免疫	免疫	면역	inmunitario	imune	kebal		immunsystems	immuni	immunitaires	bağışıklık	иммунной	مناعة	प्रतिरक्षा	ภูมิคุ้มกัน
mustard	芥末	芥菜	マスタード	겨자	mostaza	mostarda	sawi	tạt	senf	senape	moutarde	hardal	горчица	الخردل	सरसों	มัสตาร์ด
terrace	階地	露台	テラス	테라스	terraza	esplanada	teras		terrasse	terrazza	terrasse	teras	терраса	شرفة	छत	ระเบียง
alter	改變		alter		alterar	alter	alter		ändern	alterare	altérer					
interference	衝突	干擾	干渉	간섭	interferencia	ingerência	interferensi		eingriffe	interferenze	interférence	parazit	вмешательство	التدخل	इंटरफेस	
janitor	守衛		守衛	수위	portero	zelador	jajal	cư	hausmeister	inserviente	concierge	hizmetli	уборщик	بواب	द्वारपाल	ภารโรง
reminder	提醒的人	提醒	お知らせ	알림	recordatorio	lembrete	pengingat		mahnung	promemoria	rappels	hatırlatma	напоминания	التذكير	अनुस्मारक	
jasmine	茉莉		ジャスミン	자스민	jazmín	jasmim	melati	jasmine	jasmin	gelsomino	jasmin	yasemin	жасмин	الياسمين	चमेली	มะลิ
injustice	不公平	不公			injusticia	injustiça	ketidakadilan		unrecht	ingiustizia	injustices	adaletsizlik	несправедливость	ظلم	अन्याय	
fracture	破碎	骨折	骨折	골절	fractura	fratura	patah	gãy	bruch	frattura	cassure	kırığı	трещина	كسر	फ्रैक्चर	แตกหัก
agony	極大的痛苦		苦悩	고통	agonía	agonia	penderitaan		qual	agonia	agonie	istırap	агонии			
utter	全然的							utter	völlige							
discharge	卸下		退院	방전		descarga	pengosongan	tit	entlassung	discarico	décharge	boşaltma		التفريغ	स्राव	
substitute	代理	替代品			suplente	substituir	pengganti		stellvertreter	supplente	remplaçant		заменить	بديل	स्थानापन्न	ทดแทน
exile	放逐	流亡	流罪	망명	exiliado	exílio	pengasingan	exile	exil	esilio	exilé	sürgüne	изгнании	المنفى	वनवास	เนรเทศ
province	省	省			provincia	província	propinsi	tỉnh	bundesland	provincia	province	il	область	مقاطعة	प्रान्त	จังหวัด
token	表徵			토큰	identificador	token	token	mã	token	gettone	jeton	jeton	маркер		टोकन	
diagnosis	診斷	診斷	診断	진단	diagnósticos	diagnóstico	diagnosa		diagnose	diagnosi	diagnostiquer	teşhis	диагностика	التشخيص	निदान	วินิจฉัย
retrieve	取回	檢索	取得		recuperar	recuperar		retrieve	abrufen	recupera	récupérer			استرجاع		
extension	延長	延伸	延長	확장	ampliación	prolongamento	ekstensi		ausweitung	estensione	prolongement	uzatma	продление	تمديد	एक्सटेंशन	
lining	襯裡	林	裏地	라인	revestimiento	forro	lin	lining	futter	fodera	doublure	astar	накладки	بطانة	अस्तर	
hospitality	款待		おもてなし	대접	hospitalidad	hospitalidade	keramahan	hiếu	gastfreundschaft	ospitalità	hospitalité	konukseverlik	гостеприимство	ضيافة	आतिथ्य	
cozy	舒適的	舒適	コージー		acogedor	acolhedor	nyaman		gemütlich	accogliente	douillet	konforlu	уютный	مريح	आरामदायक	อบอุ่น
skeleton	骨骼	骷髏	スケルトン	뼈대	esqueleto	esqueleto	rangka		skelett	scheletri	ossature	iskelet	скелет		कंकाल	โครง
toll	通行費				peaje	portagens	tol	toll	tribut	pedaggi	péage				टोल	
petition	請願	請願書	請願		peticion	petição	petisi		petitionen	petizione	pétition	dilekçe	петиции	الالتماس	याचक	คำร้อง
tribute	貢物	悼念	朝貢		tributo	tributo	upeti		ehrung	omaggio	hommage	övgü	дань	تكريم	श्रद्धांजलि	ส่วย
donation	捐贈物	捐	募金	기부	donativo	donativo	donasi		schenkung	donazione	dons	bağışta	пожертвование	تبرع	दान	บริจาค
boxer	拳師	拳手	ボクサー		boxeador	boxeador	petinju	boxer	boxer	pugile	boxeur	boksör	боксёр	ملاكم		
elaborate	精細的			정교	elaborado	elaborado	menguraikan		ausarbeiten	elaborato	élaboré	ayrıntılı			जटिल	
summon	召喚	召喚	召喚		convocar	invocar			beschwörung	evocare	invoquer	çağır	вызвать			เรียก
solitary	獨居者					solitária	soliter		einzelgänger	solitari	solitaires			الانفرادي	एकान्त	สันโดษ
wilderness	荒野	荒野		황무지	selva		belantara	dã	wildnis		sauvage			البرية		รกร้าง
mechanism	機械	機制	機構	메커니즘	mecanismo	mecanismo	mekanisme		mechanismus	meccanismo	mécanisme	mekanizması	механизм	الالية	यांत्रिकी	กลไก
undo	解開	撤銷	取り消し	취소	deshacer	anular	batalkan		zurücknehmen	annulla	annuler		отменить			
dome	圓頂	穹	ドーム		cúpula	cúpula	kubah	vòm	kuppel	cupola	dôme	kubbe	купол	قبة	डोम	โดม
gorilla	大猩猩	猩猩	ゴリラ	고릴라	gorilas	gorila	gorila	gorilla	gorilla	gorilla	gorille	goril	горилла	الغوريلا	गोरिल्ला	
dwarf	矮子	矮人	ドワーフ	난쟁이	enanos	anã	kerdil	lùn	zwerg	nani	nain	cüce	карлик	قزما	बौना	แคระ
lump	塊		しこり		bulto	caroço	benjolan	đốm	klumpen			yumru	глыба			ก้อน
diplomatic	外交的	外交			diplomática	diplomática	diplomatis		diplomatischer	diplomatica	diplomates	diplomatik	дипломатические	الدبلوماسي	राजनयिक	
boost	推進		宣伝	홍보	promocionar	impulsionar	promosikan		auftrieb		stimuler	öne	повысить	دفعة	बूस्ट	กระตุ้น
donate	捐贈	捐獻	募金	기부	dona	doa	sumbang		schenkung	donare	donner	bağışta	пожертвование	تبرع	दान	บริจาค
neutral	中立者	中性	中性	중성	neutro	neutro	netral		leerlauf	neutralità	neutre	tarafsız	нейтральный	محايد	निष्पक्ष	ฉนวน
presidential	總統製的				presidenciales	presidenciais	kepresidenan		präsidentschaftswahl	presidenziali	présidentielle	başkanlık	президентских	رئاسية	अध्यक्षीय	
rental	租費	租賃	レンタル	렌트	alquiler	aluguel	sewa	thuê	mieten	noleggio	location	kiralama	аренда	ايجار		เช่า
dorm	宿舍	宿舍		기숙사	dormitorio	dormitório	asrama	dorm	wohnheim	dormitorio	dortoir	yurt	общежитии	المسكن	छात्रावास	หอพัก
parallel	平行	並行	パラレル	평행	paralelo	paralelo	paralel		breitengrad	parallelo	parallèlement	paralel	параллельное	مواز	समानांतर	ขนาน
coverage	覆蓋的範圍				coberturas	cobertura	liputan		erfassung	copertura	couverture	kapsama	охват	الشمول	कवरेज	
pyramid	角錐	金字塔	ピラミッド	피라미드	pirámide	pirâmide	piramida	pyramid	pyramide	piramide	pyramide	piramit	пирамида	هرم	पिरामिड	พีระมิด
overall	全部的		全体	전반적으로	globalmente		keseluruhan		gesamt	complessivamente	globale	genel		اجمالا		
cement	水泥	水泥	セメント	시멘트	cemento	cimento	semen		zement	cemento	ciments	çimento	цемент	الاسمنت	सीमेंट	ปูน
debris	碎片	廢棄物	破片	먼지	escombros	escombros	puing		trümmer	detriti	déblais	enkaz	мусора	الانقاض	खंडहर	
comedian	喜劇演員		コメディアン	희극인	cómico	humorista	pelawak	comedian	komiker	comico	comique	komedyen	комик	كوميدي	हास्य	
harassment	困擾	騷擾	嫌がらせ	괴롭힘	acoso	perseguição	pelecehan		belästigung	molestie	harcèlement	taciz	преследование	تحرش	छल	ก่อกวน
inventory	詳細目錄	存貨	在庫	인벤토리	inventarios	estoque	inventaris		bestände	inventario	inventaire	envanter	кадастр	المخزونات		
zoom	急速上升	放大	ズーム	축소	ampliar	ampliação	perbesar	zoom	vergrößerung	ingrandimento	agrandir	zum	масштаб	تكبير	ज़ूम	ซูม
exceptional	例外的				excepcionales	excecional			außergewöhnlichen	eccezionale	exceptionnel	olağanüstü	исключительных	استثنائية	असाधारण	
irony	反語	諷刺	皮肉		irónico	ironia	ironi		ironisch	ironia	ironique	ironi	ирония		विडम्बना	
despise	輕視	鄙視	軽蔑	경멸	desprecio	despreza			verachtet	disprezzare	mépriser	hor				
impulse	衝動	衝動	インパルス	충동	impulsos	impulso	impuls	xung	impuls	impulso	impulsif	dürtü	импульс	الاندفاع	आवेग	
nickel	鎳	鎳	ニッケル	니켈	níquel	níquel	nikel	niken	nickel	nichelino	nickel	nikel	никель	النيكل	निकेल	นิกเกิล
masterpiece	傑作	傑作	名作	걸작			mahakarya	phẩm	meisterwerk	capolavoro		şaheser	шедевр	تحفة	कृति	
seduce	唆使	引誘			seducir	seduz	merayu		verführt	sedurre	séduire		соблазнить		आरज़ू	ล่อลวง
contempt	輕視	輕蔑	軽蔑	경멸	desacato	desdém	penghinaan		verachtung	disprezzo	outrage	küçümseme	презрение	ازدراء	अवमानना	ดูถูก
regime	政權	政權	政権		régimen	regime	rezim		regelung	regime	régime	rejim	режим		शासन	
batch	一次所烘的面包	批次	バッチ	배치	lotes	lote	batch	đợt	charge	lotto	lot	toplu	партия	دفعة	बैच	
tackle	工具		タックル		aparejos				anpacken	affrontare	plaquer				निपटने	
merchandise	商品	商品	商品	상품	mercancías	mercadorias	dagangan		ware	mercanzia	marchandise		товары	البضاعة		สินค้า
fiance	未婚夫		フィアンセ	약혼자	prometido	noivo	bertunangan		verlobten	fidanzato	fiancé	nişanlı	жених	خطيبي	मंगेतर	
compensation	補償	補償	補てん	보상	compensaciones	compensações	kompensasi	bù	entschädigung	compensazioni	dédommagement	tazminat	компенсация	التعويضات	मुआवज़ा	
stroll	閒逛	漫步	散策		pasear	passeio			bummeln		promenade		прогулка			
currency	貨幣	貨幣	通貨	통화	divisa	divisa			bargeld	valuta	monnaie	döviz	валюта	العملة	करेंसी	
radius	半徑	半徑	半径	반지름		raio	radius		umkreis	raggio	rayon	yarıçap	радиус		त्रिज्या	รัศมี
peek	偷看	偷看			vistazo	espreitar	mengintip	peek	peek	sbirciare	peek	peek	заглянуть		पीक	
souvenir	紀念品	紀念品	土産物	기념품	recuerdo	lembrança	suvenir		andenken	souvenir	souvenir	hediyelik	сувенир	تذكار	स्मारिका	
compass	指南針	指南針	コンパス	나침반	compás	compasso	kompas		zirkel	bussola	boussole	pusula	компас	البوصلة	कम्पास	ทิศ
rib	肋骨	肋骨	肋骨	갈비	costilla	costela	rusuk	rib	rippen	costola	côte	kaburga	ребра	ضلع	पसली	ซี่โครง
ban	禁令	禁止		금지	prohibición	banimento	larang	cấm	sperren	proibizione	bannir	yasaklama	запретить	بحظر	बैन	แบน
brace	支柱	支架	ブレース		brace		kurung		stütze	busto	accolade					รั้ง
thrust	插	推力	推力	추진력	empuje	impulso	dorong		schub	spinta	poussée	itme	толчок	الاندفاع		ผลัก
recruit	新兵	招募	リクルート	모집	recluta	recruta	rekrutmen		rekrutieren	recluta	recrue	acemi			भर्ती	
grim	冷酷的	嚴峻			lúgubre	grim	suram	grim	düster		sinistre		мрачной	غريم		
medieval	中古的		中世		medieval	medievais		medieval	mittelalter	medioevo	médiévale	ortaçağ	средневековой		मध्यकालीन	
rehearse	預演	排練		리허설	ensayar	ensaiar							репетировать			
denial	否認	拒絕	否定	거부	negación	negação	penyangkalan		leugnen	negazione	négation	inkar	отказ	الحرمان		
juvenile	少年	少年		청소년	juvenil	juvenil			jugendlicher		juvéniles	çocukça	несовершеннолетних		किशोर	เยาวชน
canvas	帆布	畫布	キャンバス	캔버스	lona	tela	kanvas	canvas	leinwand	tela	canevas	kanvas	холст	اللوحة	कैनवस	ผ้าใบ
driveway	車道	車道	車道						zufahrt	vialetto	allée					
deceive	欺騙		欺く		engañar	iludir	menipu		täuschen	ingannare	tromper		обмануть		फ़रेब	
architecture	建築學	結構	アーキテクチャ	아키텍처	arquitectura	arquitetura	arsitektur		architektur	architettura	architecture	mimarlık	архитектура	عمارة	आर्किटेक्चर	สถาปัตยกรรม
devotion	熱愛	奉獻	献身	헌신	dedicación	devoção	pengabdian		hingabe	dedizione	dévotion	bağlılık	преданность	اخلاص	निष्ठा	
collective	集體的	集體		집단	colectivas	coletiva	kolektif		kollektives	collettivo	collectifs		коллектив	جماعية	सामूहिक	
heritage	遺產	遺產	遺産	문화유산	patrimonio	património	warisan		kulturerbe	eredità	héritage	miras	наследие	تراث	धरोहर	มรดก
preliminary	初步做法	初步		예비	anteproyecto	preliminar	pendahuluan		vorläufige	preliminare	préliminaires			تمهيدي	प्राथमिक	
server	服伺者	伺服器	サーバ	서버	servidor	servidor	server	phục	webserver	server	serveur	sunucusu	сервер	خادم	सर्वर	
valid	有確實根據的	有效	有効	유효합니다	valido	válidos	sah	lệ	gültige	valide	valables	geçerli	действительный	سارية	वैध	
puff	一陣噴煙	泡芙	パフ	쉐프	puff	puff	engah	kéo	puff	puff	bouffée	puff		نفخة	कश	
intervention	插入	干預		간섭	intervenciones	intervenções	intervensi		eingriffe	intervento	intervention	müdahele	вмешательство	التدخلات	हस्तक्षेप	แทรกแซง
accounting	會計學	會計	経理	회계	contable	contabilidade	akunting		buchführung	contabilità	comptables	muhasebe	учета	المحاسبة	लेखा	บัญชี
expertise	專家意見	專長	専門	전문성	pericia	especialização	keahlian		sachkenntnis	competenze	compétences	uzmanlık		الخبرات	विशेषज्ञता	ชำนาญ
strap	帶	皮帶			correa	alça	tali	strap	riemen	cinturino	courroie	kayış	ремень		डोरी	
vanilla	香草	香草	バニラ	바닐라	vainilla	baunilha	vanili	vani	vanille	vaniglia	vanille	vanilya		الفانيلا	वैनिला	
lighten	照亮	減輕		가볍게	aligerar		meringankan			alleggerire	alléger				हल्का	
polar	兩極的	極		극성	polares	polar	kutub	cực	polar	polari	polaires	kutup	полярных	القطبية	ध्रुवीय	
brotherhood	手足情誼	義氣		브라더후드	fraternidad	fraternidade	persaudaraan	brotherhood	bruderschaft	fratellanza	confrérie	kardeşliği	братства	الاخوة	भाईचारा	ภราดรภาพ
banner	旗幟	旗幟	バナー	배너	pancarta	bandeira	panji	banner	fahne	striscione	bannières	afiş	знамя	الراية	बैनर	แบนเนอร์
predator	食肉動物		捕食	프레데터	depredador	predador	pemangsa	predator	raubtier	predatore	prédateurs	yırtıcı	хищник	المفترس	परभक्षी	
syrup	糖漿	糖漿	シロップ	시럽	jarabe	calda	sirup		sirup	sciroppo	sirop	şerbet	сироп		सिरप	
suspension	懸掛	停職	休止	서스펜션	suspensiones	suspensão	suspensi		fahrwerk	sospensioni	sursis	uzaklaştırma	приостановление		निलंबन	
transition	轉變	過渡	変遷	전이	transición	transição	peralihan	dốc	übergänge	transizione	transition	geçiş	переход	انتقال	संक्रमण	
cautious	謹慎的				prudente	prudente	bertakwa		zurückhaltend	prudente	prudente	ihtiyatlı	осторожный			
banquet	宴會	宴會	宴会	연회장	banquete	banquete	perjamuan	yến	bankett	banchetto	banquet	ziyafet	банкет		भोज	
haunt	常到的地方	困擾			persiguen	assombrar	menghantui	tien	verfolgen	haunt	hanter	musallat		تطارد		หลอน
snatch	搶奪	搶奪		날치기	arrebatar		merebut		schnappen			kapıp		انتزاع		
pharmacy	藥房	藥房	薬学	약국	farmacias	farmácias	apotek	dược	apotheke	farmacie	pharmacie	eczacılık	аптека	الصيدلية	फार्मेसी	
altitude	高度	海拔	高度	고도	altitud	altitude	ketinggian		höhen	altitudine	altitude	irtifa	высота	الارتفاع	ऊँचाई	
mute	啞子	啞巴	ミュート		silenciar	muda	diamkan	câm	stumm	muti	muet	dilsiz	немой	كتم	म्यूट	
sniff	以鼻吸氣				oler	cheirar	mengendus			annusare	sniff			شم		ดม
breakthrough	突破	突破性		획기적인	avance	avanço	terobosan		durchbruch		percée	atılım	прорыв		भेदन	
priceless	無價的	無價			invaluable	inestimável				inestimabile	inestimable	biçilmez	бесценный		अमूल्य	ล้ำค่า
intruder	侵入者			침입자	intruso	intruso	penyusup		einbrecher	intrusi	intrus	davetsiz	нарушитель	دخيل	घुसपैठिया	
feminine	女性的				femenina	feminino	feminim	feminine	weibliche	femminili	féminine	dişi	женская			
partly	部分地			부분적으로	parcialmente	parcialmente	sebagian		teils	parzialmente	partiellement		частично			
vague	含糊的	含糊	曖昧	애매하다	vago	vago	samar	vague	ungenau	vago	vague	belirsiz			अस्पष्ट	คลุมเครือ
insight	察看	洞察力		통찰력	perspicacia	perspicácia	wawasan	insight	einsichten	insight	perspicacité	anlayış	insight	بصيرة	इनसाइट	
decline	衰退	拒絕	辞退	거절	decadencia	recusar	tolak		abnahme	declino	refuser	düşüş	отклонить	انخفاض	मनाही	ปฏิเสธ
inherit	繼承	繼承			heredar	herdar	wariskan		erben	ereditare	hériter		наследовать		विरासत	สืบทอด
yield	生產量	當量	出来上がり	수익	ceder	rendimento	hasil		ertrag	resa	rendements		доходность	العائد	उपज	ยอม
belongings	財產			소지품	pertenencias	pertences	milik		anzugehören	appartenenza	appartenance	ait	принадлежащих	الانتماء		
manipulate	操縱	操縱		조작	manipular	manipular	memanipulasi		manipulieren	manipolare	manipuler	manipüle	манипулировать		हेरफेर	
sly	狡猾的				astuta	manhoso	sly	sly	sly	sly	sournoise		хитрый	ماكر		
motto	箴言	座右銘	標語	좌우명	lema	mote	moto		devise	motto	devise	sloganı	девиз	شعار		คติพจน์
midst	中間							midst	inmitten							
curfew	晚鐘	宵禁	門限	통행금지					ausgangssperre	coprifuoco					कर्फ्यू	เคอร์ฟิว
equivalent	同等物	等效	同等		equivalentes	equivalentes	setara		gleichwertig	equivalenti	équivalentes	eşdeğer	эквивалент	مكافئ	समतुल्य	
notorious	聲名狼藉的	聲名狼藉	汚名		notorio	notória	terkenal	notorious	berüchtigten		notoire		notorious		बदनाम	ฉาวโฉ่
fin	鰭	鰭	フィン	지느러미	aleta	barbatana	sirip	vây	fin	pinne	nageoire	fin	фин	fin	जोडे	
propaganda	宣傳	宣傳	プロパガンダ	선전	propaganda	propaganda	propaganda		propaganda	propaganda	propagande	propaganda	пропаганды	الدعاية	प्रचार	โฆษณาชวนเชื่อ
cripple	跛者	瘸子			lisiados	aleijado	pincang	què	krüppel	storpio	infirme	sakat	калека	تشل		ง่อย
errand	任務			심부름	recado								поручение			
cathedral	大教堂	大教堂		성당	catedral	catedral	katedral		dom	duomo	cathédrale	katedral	собор	كاتدرائية	गिरजाघर	
strangle	勒死				estrangular	estrangular	mencekik		erwürgen	strangolare	étrangler	boğmak	задушить			
mainland	大陸	內地	本土	본토	continente	continente	mainland	liền	festland	terraferma	continentale		материке		मेनलैंड	
slot	水溝	槽	スロット	슬롯	tragamonedas	ranhura	slot	khe	spielautomaten	slot	fente	slot	слот	الفتحة		ล็อต
mermaid	美人魚	美人魚	マーメイド		sirena	sereia	mermaid		meerjungfrau	sirenetta	sirène	denizkızı	русалка	حورية	मरमेड	เงือก
torment	使人痛苦的東西				tormento	tormento	azab		pein	tormenti	tourments	işkence	мучения	العذاب	यातना	
roam	漫遊	漫遊			vagar	vaguear		roam		vagare	errer		бродить		फिरो	
extract	榨出物	提取	エキス	추출	extraer	extrair	ekstrak		extrahieren	estrarre	extraire	özü	извлечение	الاستخراج	निकालें	คลาย
sponge	海綿	海綿	スポンジ	스폰지	esponja	esponja	spons	sponge	schwamm	spugne	éponges	sünger	губка	الاسفنج	स्पंज	ฟองน้ำ
forge	熔爐		フォージ		forja	forja	menempa	forge	schmiede	fucina	forger	forge				
homosexual	同性戀的			동성애자	homosexuales	homossexuais	homoseksual		homosexuell	omosessuale	homosexuels	eşcinsel	гомосексуальные			
resent	憤恨					reenviado							возмущает			
likewise	同樣地	同樣	同じく	마찬가지로	igualmente				ebenso	analogamente	pareillement	aynen	аналогично			
humiliate	使丟臉				humillar	humilhar	mempermalukan		demütigen	umiliare	humilier		унизить			
scope	範圍		範囲	범위	alcance	escopo	cakupan		anwendungsbereich	scope	portée	kapsamı	охват	النطاق	स्कोप	ขอบเขต
vocal	嗓音的	聲樂	ボーカル	보컬	vocales	vocais	vokal	thanh	gesang	vocale	vocaux	vokal	голосовые		मुखर	
metaphor	隱喻	隱喻	比喩		metáfora	metáfora	metafora		metapher	metafora	métaphore	mecaz	метафора	استعارة	रूपक	
frontier	邊界	邊疆	フロンティア	프런티어	fronterizo	fronteira	perbatasan		grenze	frontiera	frontière		граница	الحدود		
spotlight	照明燈	聚光燈	スポットライト	스포트라이트	foco	destaque	sorot	spotlight	rampenlicht	riflettori	projecteur	spot				
vanity	虛榮心	虛榮	うぬぼれ	허영	vanidad	vaidade	kesombongan	vanity	eitel	vanità	coiffeuse	kibir	суета	غرور	वैनिटी	
yogurt	酸乳酪	酸奶	ヨーグルト	요구르트	yogur	iogurte	yoghurt	yogurt	joghurt	yogurt	yaourts	yoğurt	йогурт	لبن	दही	
packet	小包	封包	パケット	패킷		pacote	paket		packung	pacchetto			пакет		पैकेट	
equation	相等	方程	方程式	방정식	ecuación	equação	persamaan		gleichungen	equazione	équation	eşitlik	уравнения	المعادلة	समीकरण	สมการ
catastrophe	大災難	災難		재난	catástrofe	catástrofe	bencana		katastrophen	catastrofe	catastrophe	facia	катастрофа	الكارثة	प्रलय	เซียน
bronze	青銅	青銅	青銅	청동기	bronce	bronze	perunggu	đồng	bronzemedaille	bronzo	bronze	bronz	бронза	البرونز	कांस्य	สัมฤทธิ์
consolation	安慰		慰め		consolación	consolação	penghiburan	consolation	trost	consolazione	consolation	teselli	утешение	عزاء	सांत्वना	
coral	珊瑚	珊瑚	サンゴ	산호	corales	corais	karang		korallen	corallo	coraux	mercan	коралловых	المرجانية	मूंगा	ปะการัง
capsule	膠囊	膠囊	カプセル	캡슐	cápsulas	cápsulas	kapsul	khoang	kapseln	capsula	gélules	kapsülü	капсула	كبسولة	कैप्सूल	
convert	皈依者	轉換	変換	변환	convertir	conversão	mengkonversi		konvertierung	convertite	convertir	dönüştür	преобразовать	تحويل	रूपांतरित	แปลง
reef	暗礁	礁		암초	arrecife	recife	karang	reef	riff	scogliera	récifs	resif	рифов		रीफ	ปะการัง
treasury	國庫	國庫	国庫	재무부	tesorería	tesouro	perbendaharaan		schatzamt	tesoreria	trésorerie	maliye	казначейство	خزينة	राजकोष	คลัง
strategic	戰略的			전략적	estratégico	estratégico	strategis		strategisch	strategica	stratégique	stratejik	стратегическое	الاستراتيجي	सामरिक	
immense	極廣大的				inmensos	imensa			immensen	immenso	immenses		огромные			
teller	敘述者	teller	テラー	텔러	cajero	teller	teller		teller	cassiere	teller	teller	теллер			
thesis	論題	命題	テーゼ		tesis	tese	skripsi	thesis	these	tesi	thèses	tez	диссертации	اطروحة	लेख	วิทยานิพนธ์
weary	疲倦的				cansado	cansado			überdrüssig			bitkin				
provoke	激怒				provocar	provocar	memprovokasi		provoziert	provocare	provoquer	tahrik	спровоцировать			
extensive	廣的	廣泛			extensa	extensa	ekstensif		umfangreichen		extensive	kapsamlı	обширная			
lotus	蓮	蓮花	ハス	로터스	loto	lótus	teratai	lotus	lotus	loto	lotus	nilüfer	lotus	اللوتس	कमल	โลตัส
sneaky	鬼祟的		ずるい		furtivo		licik		raffiniert	furtivo	sournois	sinsice	подлый		डरपोक	
liberation	釋放	解放	解放	해방	liberación	libertação	pembebasan		befreiung	liberazione	libération	kurtuluş	освобождения	التحرر	मुक्ति	
disturbance	擾亂	擾動	擾乱	소란	perturbación	perturbação	gangguan	xáo	störung	perturbazioni	perturbations	rahatsızlık				
overhead	經常開支	頭頂	頭上	오버헤드			overhead		gemeinkosten				накладных		ओवरहेड	
crocodile	鱷魚	鰐	クロコダイル	악어	cocodrilo	crocodilo	buaya		krokodile	coccodrillo	crocodiles	timsah	крокодил	تمساح	मगरमच्छ	จระเข้
contractor	立契約的人	承包商	請負人		contratante	contratante	kontraktor		auftragnehmer	appaltatore	entrepreneur	müteahhit	подрядчик	مقاول	ठेकेदार	
velvet	天鵝絨	天鵝絨	ベルベット	벨벳	terciopelo	veludo	beludru	nhung	samt	velluto	velours	kadife	бархат		मखमल	กำมะหยี่
filter	濾波器	篩選	フィルタ	필터링	filtro	filtro	penyaring	lọc	filtern	filtro	filtres	filtre	фильтр	فلتر	फ़िल्टर	กรอง
diaper	尿布	尿布	おむつ	기저귀	pañal	fraldas	popok	bỉm	windel	pannolino	couche	bez			डायपर	
morality	道德	道德觀	道徳	도덕성	moralidad	moral	moral		moral	morale	morale	erdem	морали	الاخلاق	नैतिकता	
aggression	侵犯	侵略	侵略	공격성	agresión	agressividade	agresi	aggression	aggressionen	aggressione	agression	saldırganlık	агрессии	عدوان	आक्रामकता	ก้าวร้าว
vaccine	牛痘苗	疫苗	ワクチン	백신	vacunas	vacinas	vaksin	vaccine	impfstoffen	vaccini	vaccins	aşısı	вакцины	اللقاحات	वैक्सीन	วัคซีน
assessment	評估	評估	査定		valoración	apreciação	penilaian		würdigung	valutazione	évaluation	değerlendirme	оценка	تقييم	मूल्यांकन	ประเมิน
contagious	觸染性的	傳染性		전염성	contagiosa	contagiosas	menular		ansteckende	contagiosa	contagieuse	bulaşıcı		معدي	संक्रामक	
operational	操作的				operacional	operacional	operasional		operationellen	operativa	opérationnelles	operasyonel	оперативный			
perception	知覺	感知	知覚	지각	percepción	percepção	persepsi		erkenntnis	percezione	perceptions	algılama	восприятие	ادراك	बोध	
pending	未決定的				pendiente	pendentes	ditunda		ausstehende		pend	bekleniyor		معلقة	विचाराधीन	
veteran	老手	老兵	退役軍人	베테랑	veterano	veterano	veteran	hanh	veteranen	veterano	vétéran	gazi	ветеран	المخضرم	दिग्गज	ทหารผ่านศึก
liable	有義務的								haftbar							
manuscript	手稿	手稿	原稿	사본	manuscrito	manuscrito	manuskrip		handschrift	manoscritti	manuscrit		рукопись	المخطوطة	पाण्डुलिपि	
clone	無性係			클론	clon	clones	kloning	clone	klon	clonare	clonage	klon	клон	استنساخ	क्लोन	โคลนนิ่ง
perish	毀滅	滅亡	滅びる		perecer	perecer	binasa		sterben	perire	périr		погибнуть			พินาศ
limp	跛行	跛	ぐったり		cojera		pincang		schlapp	limp	molle	topal	хромой		लिम्प	
closure	關閉		閉包	닫힘	cierre	fechamento	penutup		abschluss	chiusura	bouclage	kapatılması	закрытие	الاغلاق		
descent	降落	世系	降下		descenso	ascendência	keturunan	descent	abstammung	discesa	ascendance	iniş	спуск	النسب		
excessive	過度的	過度			excesivos	excessiva	berlebihan		übermäßiges	eccessiva	excessif	aşırı	чрезмерно	مفرط		
wildlife	野生動植物	野生動物	野生動物	야생동물	fauna	wildlife	margasatwa	wildlife	tierwelt		faune		дикой		वन्यजीव	
hazard	冒險	危害			peligro	perigos	bahaya	hazard	risiko	pericolo	danger		опасности		जोखिम	
preach	傳道	鼓吹	説教	설교	predicar	pregar	berkhotbah		predigen	predicare	prêcher	öğüt	проповедовать	الوعظ	उपदेश	เทศนา
specimen	樣品	標本	標本	견본	espécimen	espécimes	spesimen		probe		spécimens	numune	образец	العينة	नमूना	
advocate	提倡者	鼓吹					advokat	advocate	generalanwalt			avukat	адвокат		अधिवक्ता	
asthma	哮喘	哮喘	ぜんそく	천식	asma	asma	asma	hen	asthma	asma	asthme	astım	астма	ربو	दमा	หอบ
hypocrite	僞君子	偽君子	偽善		hipócrita	hipócrita	munafik		heuchler	ipocrita	hypocrite	ikiyüzlü		المنافق	पाखंडी	
radioactive	放射性的	放射			radiactivo	radioactivos	radioaktif	radioactive	radioaktiv	radioattivi	radioactifs	radyoaktif	радиоактивный	مشع	रेडियोसक्रिय	
apprentice	學徒	學徒	見習い		aprendices	aprendizes	magang		auszubildende	apprendista	apprenti	çırak	ученик		प्रशिक्षु	ศิษย์
siege	包圍	包圍		포위전	asedio	cerco	pengepungan		belagert	assedio	siège	kuşatma	осада	الحصار	घेराबंदी	
rattle	使嘎嘎響		ガラガラ		sonajero	chocalho		rattle	rattle	sonaglio	hochet	çıngırak		خرخاشة		
trim	整齊	修剪	整える	다듬기	recortar	aparar	langsing	tỉa	kürzen	trim	garnitures	trim	отделкой	تقليم		
declaration	宣告	宣言	布告	선언	declaración	declaração	deklarasi		deklaration	dichiarazione	déclaration	ilanı	декларация	اعلان	डिक्लेरेशन	
virtual	實際上起作用的	虛擬	バーチャル	가상	virtuales	virtuais	maya	ảo	virtuellen	virtuali	virtuel	sanal	виртуальная	الافتراضي	आभासी	เสมือน
bypass	旁路	繞道	バイパス	바이패스	derivación	bypass	bypass	gom	umgehen	tangenziale	contourner	baypas	обойти		बायपास	
pneumonia	肺炎	肺炎	肺炎	폐렴	neumonía	pneumonia	pneumonia		lungenentzündung	polmonite	pneumonie	zatürre	пневмония		निमोनिया	ปอดบวม
groan	呻吟				gemido		erangan		stöhnen				стон		फ़रियाद	
pitcher	有把的大罐	投手	ピッチャー	투수	lanzador	lançador	pelempar		kanne	brocca	carafe	atıcı	питчер	الرامي	पिचर	เหยือก
substantial	重要材料				sustancial	substancial	substansial		erhebliche	sostanziali	substantielle		существенная			
courtyard	庭院	院子	中庭		patio	pátio			hof	cortile	cour	avlu	двор	الفناء	आंगन	ลาน
royalty	皇室	皇室	王族		realeza	realeza	royalti		königliches		redevance	kraliyet	роялти			ราชวงศ์
spontaneous	自然的	自發			espontáneos	espontâneos	spontan		spontane	spontanee	spontané	kendiliğinden	спонтанно	عفوية		
attendant	隨從		係員	승무원		atendente					préposé	görevli			सेवक	
crude	天然的	原油			crudos	bruto		thô	roh	rozzo	brut		сырой			หยาบ
particle	顆粒	顆粒	粒子	입자	partícula	partícula	partikel	hạt	partikel	particella	particule	parçacık	частиц	جسيمات	कण	อนุภาค
relay	驛馬	中繼	リレー	릴레이	relevo	revezamento	estafet	relay	staffel	staffetta	relayer	röle	реле	التتابع	रिले	ถ่ายทอด
octopus	章魚	章魚	オクトパス	낙지	pulpo	polvo	gurita	octopus	tintenfisch	piovra	pieuvre	ahtapot	осьминог	الاخطبوط	अष्टभुज	ปลาหมึก
collision	碰撞	相撞	衝突	충돌	colisión	colisão	tabrakan	collision	aufprall	urto	collisions	çarpışma	столкновение	اصطدام	टक्कर	
faculty	才能		学部	학부	profesores	faculdade	fani	khoa	fakultäten	facoltà	professeurs	fakülte	преподаватели	كلية	संकाय	คณาจารย์
operative	動作的				operativa	operativo			operativer	operativa				منطوق		
ounce	盎司	盎司	オンス	온스	onza	onças	ons	lạng	unze	oncia	once					ออนซ์
console	安慰		コンソール	콘솔	consola	consola	konsol		konsole	consolle	pupitre	teselli	консоли		कंसोल	คอนโซล
defy	藐視				desafiar				trotzen	sfidare	défier					
external	外部		外部	외부	externa	externas	eksternal		externe	esterno	externe	harici	внешнее	الخارجية	बाह्य	ภายนอก
squash	擠壓		スカッシュ	호박	squash	abóbora	labu		kürbis	squash	courge	kabak	сквош	الاسكواش	स्क्वैश	
tuition	學費	學費		학비	matrícula		kuliah		schulgeld			harç			ट्यूशन	
clinical	臨牀的	臨床		임상	clínico	clínico	klinis		klinischen	clinica	clinique	klinik	клинических	السريرية	नैदानिक	คลินิก
lonesome	寂寞的				solitario	solitário	kesepian	lonesome	einsam	solitario						
exploit	功績	剝削			explota		mengeksploitasi		ausbeutung	sfruttate	exploiter		эксплуатировать	استغلال		
curb	抑製	抑制	縁石		frenar				eindämmung	marciapiede	trottoir	kaldırım		كبح	कोर	ทางเท้า
seminar	研究班	討論會	セミナー	세미나	seminario	seminário	seminar		seminaren	seminario	séminaire	seminer	семинар	ندوة	संगोष्ठी	สัมมนา
morale	士氣	士氣	士気		moral	moral	moral		moral	morale	moral	morali		معنويات	मनोबल	
worthwhile	值得花時間的								lohnend				стоящая			
precision	精密	精度	精度	정밀도	precisión	precisão	ketepatan		genauigkeit	precisione	précision	hassasiyeti	точности	الدقة	परिशुद्धता	
revelation	揭露	啓示	啓示	계시	revelación	revelações	wahyu	khải	offenbarung	rivelazione	révélation	vahiy	откровения	الكشف	श्रुति	
tenant	承租人	租戶	テナント		inquilino	inquilino	penyewa	tenant	pächter	inquilino	locataire	kiracı	арендаторов		किरायेदार	
diabetes	糖尿病	糖尿病	糖尿病	당뇨	diabetes	diabetes	diabetes		diabetiker	diabetici	diabétique	diyabet	диабет	السكري	डायबिटीज	
alternate	交替的	候補	交互	대체	alternativo	alternativo	alternative		alternative	supplente	suppléant	alternatif	альтернативных	البديل	वैकल्पिक	
diversion	轉移	轉送	流用		distracción	desvio	pengalihan		umleitung	diversivo	détournement		утечки	انحراف		
dedication	奉獻	奉獻	献身	헌신	dedicación	dedicação	dedikasi	dedication	widmung	dedizione	dédicace	ithaf	самоотверженность	تكريس	लगन	
batter	連續猛打	面糊	バッター	타자	bateador	batedor	adonan		teig	battitore	batteur	vurucu	тесто		बैटर	แรงๆ
prospect	景色	前景	見通し	전망	prospecto	perspectiva	prospek	prospect	anwärter		perspective	prospect	перспектива			ฝึกงาน
accusation	控告		告発	고소	acusación	acusação	tuduhan		anklage	accusa	accusations	itham	обвинение	الاتهام		
outsider	外人	外人	アウトサイダー		forastero				außenseiter	estraneo			аутсайдера			คนนอก
thigh	大腿	大腿	太もも	허벅지	muslo	coxa	paha	đùi	oberschenkel	cosce	cuisses	uyluk	бедра	فخذ	जांघ	
woe	悲哀				desdichado		woe		wehe	guai	malheur		горе	الويل		
vein	血管	血管	静脈	정맥	vena	veia	urat		vene	vene	veine	damar	вена	وريد	रग	เส้นเลือด
cub	幼獸		カブ			filhote		cub	cub		cub			شبل	शावक	
dispose	處理	處置			disponer				entsorgen	smaltire	disposez					
pastry	油酥點心	糕點	洋菓子	페이스트리	pastelería	pastelaria		pastry	konditorei	pasticcini	pâtisseries	pasta		معجنات	पेस्ट्री	ขนมอบ
successor	繼承者	繼任者		후임	sucesora	sucessor	penerus		nachfolgerin	successore	successeur	halefi	преемник	خليفة		
prototype	原型	原型	プロトタイプ	프로토타입	prototipo	protótipo	prototipe		prototypen	prototipo	prototypes	prototip	прототип		प्रोटोटाइप	ต้นแบบ
jockey	賽馬騎師	騎師	騎手		jinete	jóquei	joki	jockey	jockey	fantino	jockey	jokey	жокей			
mourn	哀悼				llorar		meratapi		trauern							ไว้อาลัย
gospel	福音	福音	ゴスペル	복음	evangelio	evangelho	injil		evangelium	vangeli	évangile	incili	евангелие	انجيل	इंजील	
presumably	推測上				presumiblemente	presumivelmente	agaknya		vermutlich	presumibilmente	vraisemblablement	tahminen	предположительно			
assumption	假定	假設	想定	승천	suposición	suposição	asumsi	assumption	himmelfahrt	assunta	assomption	varsayım	предположения	الافتراض		สันนิษฐาน
freeway	高速公路	高速公路		고속도로	autopista			freeway	autobahn	superstrada		otoyol	шоссе		फ्रीवे	ทางด่วน
cowardly	怯懦的		臆病		cobarde	covardia		nhát	feige	vigliacco		korkak	трусливый			
tornado	旋風	龍捲風	トルネード	토네이도	tornados	tornado	tornado	tornado	wirbelsturm	tornado	tornades	hortum	торнадо	اعصار	बवंडर	
moody	心情不穩的		ムーディ	무디	malhumorado	moody	murung	moody	moody	lunatico	lunatique	karamsar	муди	مودي	मूडी	หงุดหงิด
harness	馬具	駕馭	馬具		aprovechar	arnês	harness		nutzen	imbracatura	harnais	koşum		تسخير	दोहन	
orderly	有秩序的	有序	従卒		ordenada	ordenada	tertib		geordnete	inserviente	ordonnée		упорядоченного			
certainty	確定				certeza	certeza	kepastian		bestimmtheit	certezze	certitudes	kesinlik	уверенность	يقين		
patron	贊助人		パトロン	수호	patrón	patrono	pelindung		patron	patrono	mécène		патрон		संरक्षक	
trek	牛拉貨車	跋涉	トレック	트렉	trek	caminhada	trek	trek	wanderung	trek	trek	trek			ट्रेक	
upright	正直的	直立						vững	aufrecht			dimdik	ханифа		कतरा	
dwell	居住			체류	morar	habitam				dimorare					सहा	
squat	蹲	蹲		스쿼트	cuclillas		berjongkok	squat	hocken		squat				फूहड़	
scrape	刮			스크랩	raspar	raspar	pengurangan	cạo	kratzen		gratter	kazı		كشط		ขูด
transaction	交易	交易	取引	거래	transacciones	transação	transaksi		geschäft	transazione	opération	aktarım	сделка	معاملة	लेनदेन	ธุรกรรม
epidemic	傳染病	流行病	伝染病		epidemia	epidemia	epidemi		epidemie	epidemie	épidémie	salgın	эпидемия	وباء	महामारी	
destructive	毀滅性的	破壞性		파괴	destructivas	destrutivos	destruktif		zerstörerische	distruttiva	destructeur	yıkıcı	разрушительные			
solitude	孤獨		孤独		soledad	solidão	kesendirian	solitude	einsamkeit	solitudine	solitude	yalnızlık	одиночество	عزلة	एकांत	
liability	責任	責任	責任	책임	responsabilidad	passivo			steuerschuld	responsabilità	passif	yükümlülük	ответственности	المسؤولية	देयता	
trout	鮭魚	鱒魚	マス	송어	trucha	trutas	trout	trout	forelle	trote	truites	alabalık	форель		ट्राउट	
excess	過度	過剩	超過	초과	exceso	excesso	kelebihan	thụ	übersteigen	eccessi	excès	fazlalık	избыток	فائض		
unemployment	失業	失業	失業	실업	paro	desemprego	pengangguran		arbeitslosengeld	disoccupazione	chômage	işsizlik	безработицы	بطالة	बेरोज़गारी	
hacker	計算機竊賊	駭客	ハッカー	해커	pirata	hackers	peretas	hacker	hacker	hacker	pirate	korsan	хакер	هاكر	हैकर	แฮกเกอร์
abnormal	反常的	異常	異常	비정상적인	anormales	anormais	abnormal	abnormal		anormale	anormale	anormal			असामान्य	
generate	產生	生成	生成	생성하기	generar	gerar	buat	tạo	generierung	generano	génère	oluştur	генерировать	تولد		สร้าง
extinct	熄滅的	滅絕	絶滅	사멸	extinguido	extinta	musnah		erloschen	estinto	éteinte		вымерли	انقرضت	विलुप्त	
cynical	憤世嫉俗的	憤世嫉俗			cínico	cinismo	sinis		zynismus	cinica	cynique	alaycı				
recite	背誦	背誦	朗読		recitar	recitar			vortragen	recite	réciter					ท่อง
slash	猛砍	斜線	スラッシュ	슬래시	slash	slash	tebas	chém	slash	slash	slash	slash	тире		स्लैश	เฉือน
breakup	分裂	失戀		해체	ruptura	rompimento	putus		trennung	rottura	rupture	ayrılık	разрыв	انفصال	ब्रेकअप	
purity	純淨	純度	純度	순수	pureza	pureza	kesucian		reinheit	purezza	pureté	saflık	чистоту	النقاء	पवित्रता	
boulevard	林蔭大道	大道	大通り		bulevar	avenida	boulevard		boulevard	boulevard	boulevard	bulvarı	бульвар			
dedicate	獻出				dedicar	dedicar	mendedikasikan		widmen	dedica	dédie	ithaf	посвятить			
debut	初次登台		デビュー	데뷔해	debut	estréia	debutnya	debut	debüt	debutto	débuts		дебют		डेब्यू	
clarity	清楚	清晰度		명확성	claridad	clareza	kejelasan	clarity	übersichtlichkeit	chiarezza	clarté	açıklık	ясность	الوضوح	स्पष्टता	
sermon	說教	佈道	説教	설교	sermón	sermão	khotbah		predigten	sermone	sermon	vaaz	проповедь		उपदेश	
prejudice	偏見	偏見	害する	편견	prejuicio	preconceito	prasangka	prejudice	vorurteilen	pregiudizi	préjudice	önyargı	предубеждения	المساس	पूर्वाग्रह	อคติ
premiere	初次公演	首映	初演	시사회	estreno	estréia	premier	premiere	uraufführung	première	première	gala	премьеру		प्रीमियर	ปฐมทัศน์
glamorous	富有魅力的		華やか	매력	glamoroso		glamor	glamorous		glamour	glamour				ग्लैमरस	
referee	仲裁人	裁判	審判員	심판	árbitro	árbitro	wasit		schiedsrichter	arbitro	arbitres	hakem	судья	حكم	रेफरी	กรรมการ
sensor	傳感器	感應器	センサ	센서	sensores	sensores	sensor		sensoren	sensori	détecteur	algılayıcı	датчик	الاستشعار	सेंसर	เซ็นเซอร์
threshold	門檻	門檻			umbral	limiar	ambang	ngưỡng	schwellenwert	soglia	seuil	eşiği	порог	العتبة	पठार	เกณฑ์
soak	浸	浸泡			remojo		rendam	ngâm	abkühlung		tremper					แช่
gloomy	抑沉的	憂鬱			sombrío	sombrias	pemurung		düster	tetro	lugubre	kasvetli	мрачные	كئيب		
chronic	慢性的	慢性	慢性	만성적인	crónico	crónicas	kronik		chronischen	cronica	chroniques	kronik	хроническая	مزمن	दीर्घकालिक	เรื้อรัง
sustain	承受		サステイン		sostener	sustentar			aufrechtzuerhalten							ค้ำจุน
condemn	判刑	譴責			condene	condenam	mengutuk		verdammen	condannare	condamner		осудить	ندين	निंदा	
resemblance	相似處	相似			parecido	semelhança	kemiripan		ähnlichkeiten	somiglianza	ressemblance	benzerliği	сходство	التشابه	साम्य	
paddle	槳	槳	パドル		paleta	rema	dayung	chèo	paddel	pagaia	raquette	kürek	весло	مجداف	चप्पू	
itch	癢	癢			pique	comichão	gatal	ngứa	juckt	prurito	prurit	kaşıntı	зуд	حكة	खुजली	คัน
considerate	體貼的				considerada	atencioso				premuroso		düşünceli				
sovereign	元首	君主	主権	주권	soberano	soberano	berdaulat		souverän	sovrana	souveraines	egemen	суверенного			อภิสิทธิ์
spectacle	引人羨慕的東西	奇觀	スペクタクル		espectáculo	espetáculo	tontonan		schauspiel	spettacolo			спектакль			ปรากฏการณ์
eclipse	日食	日蝕	eclipse	일식	eclipse	eclipse	gerhana	eclipse	sonnenfinsternis	eclissi	éclipse	tutulma	затмение	الكسوف	ग्रहण	
revenue	收入	收益	収益	수익	ingresos	receita	pendapatan		ertrag	entrate	revenus	gelir	поступлений	ايرادات	राजस्व	รายรับ
cracker	餅乾		クラッカー	크래커	galleta	bolacha	kerupuk	cracker	cracker	cracker	cracker				पटाखा	
undoubtedly	無疑				indudablemente	indubitavelmente			unzweifelhaft		indubitablement	kuşkusuz				
spiral	螺旋形之物	螺旋	スパイラル	나선	espiral	espiral	spiral	spiral	spirale	spirale	spirale	sarmal	спирали	دوامة	सर्पिल	เกลียว
chubby	圓胖的				gordita	gordinho	chubby	chubby	chubby	chubby	chubby	tombul				
manifest	載貨單				manifiesto	manifesto	manifest		offenkundige	manifesto	manifeste		манифест			
symphony	交響樂	交響曲	交響曲	교향곡	sinfonía	sinfonia	simfoni		sinfonie	sinfonia	symphonique	senfoni	симфония	سيمفونية	सिंफनी	
negotiation	談判	談判	ネゴシエーション	협상	negociaciones	negociação	negoisasi		beitrittsverhandlungen	negoziazione	négociations	pazarlık	переговоры	التفاوض		
spacecraft	航天飛船	太空船		우주선		espaçonave		spacecraft	raumschiff		vaisseau					
bruise	青腫	瘀傷				hematoma	lebam	bầm		lividi	hématome	çürük	синяк	كدمة		ช้ำ
persistent	固執的				persistente	persistente	persisten		hartnäckig	persistente	persistant	inatçı	стойкие			ตื้อ
stepfather	繼父	繼父	継父		padrastro	padrasto		dượng	stiefvater	patrigno			отчим			
outrage	暴行		アウトレイジ		ultraje	ultraje	kemarahan		entrüstung	indignazione	indignation		возмущение		आक्रोश	
captive	俘虜	俘虜		포로	cautivos	cativo	tawan		gefangenschaft	prigioniero	captif	esir	плену	الاسير	खिलाते	
credibility	可信用	可信度		신뢰성	credibilidad	credibilidade	kredibilitas		glaubwürdig	credibilità	crédible	güvenilirliğini	авторитет	المصداقية	विश्वसनीयता	
enthusiastic	狂熱的	熱心		열정	entusiasmado	entusiasmado	antusias		begeisterung	entusiasmo	enthousiaste	hevesli	энтузиазм		उत्साही	กระตือรือร้น
acute	尖銳的	急性	急性	급성	aguda	aguda	akut	viêm	akuter	acuto	aiguë	akut	острая		अधि	เฉียบพลัน
caretaker	照顧者				cuidador	zelador	penunggu	caretaker	hausmeister	custode		bakıcı			कार्यवाहक	
poetic	詩的	詩意			poético	poético	puitis		poetisch	poetica	poétique	şiirsel		شاعري	काव्यात्मक	
initiate	入會				iniciar	iniciar	mengawali		einzuleiten		initier		инициировать			
flaw	缺點	瑕疵	欠陥	결함	defecto	falha	kecacatan		makel	pecca	faille	eksiklik			दोष	
indulge	縱情於	放縱					memanjakan		hingeben	indulgere						
doorway	門口	門口	戸口	출입구					tür				дверях			
solemn	嚴肅的	莊嚴			solemne	solenes			feierliche	solenni	solennel		торжественно	الرسمي		
fragrance	芬芳	芳香	香り	향수	fragancia	fragrância	parfum		düfte	fragranze	arôme	koku	аромат		महक	
dilemma	困境	困境	ジレンマ	딜레마	dilema	dilema	dilema	dilemma	dilemma	dilemma	dilemme	ikilem	дилемма	معضلة	दुविधा	
examiner	檢查人	考官			examinador	examinador	pemeriksa	examiner		esaminatore	examinateur					
imminent	即將來臨的				inminentes	iminentes			bevorstehende	imminenti	imminentes		неминуемой		निकट	
intimacy	親密	親密關係			intimidad	intimidade	keintiman		vertrautheit	intimità	intimité	yakınlık	близость	المودة		
qualify	取得資格				calificar	qualificar			qualifizieren	qualificarsi	qualifier		квалифицировать			
bulk	大小	大宗	バルク	일괄	grueso	granel	borongan	gộp	lose		vrac	toptan	навалом	جملة	बल्क	
diesel	內燃機	柴油	ディーゼル	디젤	diésel	gasóleo	diesel	diesel	dieselkraftstoff	diesel	gazole	dizel	дизель	الديزل	डीजल	ดีเซล
meditation	沉思	冥想	瞑想	명상	meditar	meditação	meditasi	thiền	besinnung	meditazione	méditer	meditasyon	медитации	تامل	चिंतन	
prosecute	告發				enjuiciar		mengadili		strafverfolgung	perseguire	poursuivre					
default	違約	違約	デフォルト	기본값	omisión	padrão	baku		vorgabe	predefinita	défaut	öntanımlı	умолчанию	الافتراضي	मूलभूत	ปริยาย
brink	邊緣						brink		brink	orlo	précipice	brink				
hybrid	混血兒	雜交	ハイブリッド	하이브리드	híbrida	híbrida	hibrida	hybrid	hybride	ibrida	hybrides	melez	смешанной	هجين	हाइब्रिड	ลูกผสม
chunk	大塊				pedazo	pedaço	bongkahan	chunk	chunk	ciccio		parça				ท่อน
precaution	預防	防範			precaución	precaução	pencegahan		vorsichtsmaßnahmen	precauzione	précaution	tedbir	предосторожности			
transcript	抄本		謄本		transcripciones	transcrição	transkrip	transcript	protokoll	trascrizione	transcription		стенограмма		प्रतिलेख	
conceal	隱藏			감추기		dissimular			verschleiern		dissimuler				छिपाते	
sentiment	感情				sentimiento	sentimento	sentimen		empfindung	sentimento	sentiment	duygu			भावनाएं	
trivial	瑣碎的	瑣碎			triviales	triviais	sepele		trivial	banali	insignifiant				तुच्छ	
scroll	卷軸	捲軸	巻物	스크롤	desplazar	pergaminho	gulir	cuộn	schriftrolle	pergamena	manuscrit	parşömen	свиток	تمرير		เลื่อน
imprisonment	監禁	監禁	禁錮	감금	encarcelamiento	encarceramento			freiheitsstrafe	incarcerazione	incarcération	hapis			कारावास	
deliberate	深思熟慮的		故意		deliberados	deliberada	disengaja		absichtlich	deliberata	délibérée	kasıtlı	преднамеренное			
venue	犯罪地點	地點	会場	장소	lugar	local			veranstaltungsort		lieu	mekanı		المكان	स्थल	
revolt	叛亂	叛亂	反乱	반란	rebelión	revolta	pemberontakan		aufstand	rivolta	révolte	ayaklanma	бунт		विद्रोह	
lunar	陰歷的	月球		음력	lunares	lunares	lunar	lunar	lunar	lunare	lunaire		лунный		चंद्र	
marvel	奇異事物		マーベル	마블	maravilla	maravilha	marvel	marvel	bewundern	meraviglia	émerveillement	marvel	чудо		आश्चर्य	
monstrous	巨大的				monstruosa	monstruosa			monströse	mostruosa	monstrueuse		чудовищно			
offspring	子孫	後代	子孫		descendientes	prole	keturunan		nachkommen	prole	descendance		потомство	الذرية	संतति	
intervene	插入	干預		개입	intervenir	intervém			einschreiten	intervenire	intervenir		вмешаться			
penetrate	穿透		貫通	침투	penetrar	penetrar	menembus		vordringen	penetra	pénètrent		проникнуть		घुस	
patriot	愛國者	愛國者	パトリオット	애국자	patriotas	patriotas	patriot	patriot	patrioten	patrioti	patriote	vatansever	патриот	الوطني		
boredom	厭煩		退屈		aburrimiento	aborrecimento	kebosanan		langeweile	noia	ennui	sıkıntı	скуки	الملل	बोरियत	
cashier	出納員	出納			cajero	caixa	kasir		kassierer	cassa	caissière	kasiyer	кассир	الصراف	कैशियर	แคชเชียร์
vertical	垂直的	垂直		수직	verticalmente	verticais	tegak	dọc	senkrecht	verticali	verticales	dikey	вертикальные	الراسي	अनुलंब	
freight	船貨	運費	貨物	화물	fletes	frete	pengangkutan		luftfracht	merci	marchandises	kargo	грузовых		भाड़ा	
eccentric	怪人		エキセントリック		excéntrico	excêntrica	eksentrik	eccentric	exzentrisch	eccentrica	excentrique	eksantrik	эксцентричный			
formidable	巨大的				formidables	formidável		formidable	gewaltig	formidabili	redoutable					
accessory	附件	配件	アクセサリー	악세사리	accesorio	acessório	aksesoris		zubehör	accessori	accessoire	aksesuar	соучастие			
crater	火山口		クレーター	충돌구	cráter	cratera	kawah	hố	mondkrater	cratere	cratère	krater	кратер	فوهة		
stability	安定	穩定	安定	안정성	estabilidad	estabilidade	stabilitas		stabilität	stabilità	stabilité	istikrar	стабильность	استقرار	स्थिरता	เสถียรภาพ
peacock	孔雀	孔雀	クジャク	피콕	peacock	pavão	merak	peacock	peacock	pavone	paon	peacock	павлин	طاووس	मोर	
surge	巨湧	激增	サージ		oleada		lonjakan	surge	welle	impennata		dalgası	всплеск	اندفاع		
pedal	踏板	踏板	ペダル	페달	pedal	pedalar	pedal		pedal	pedalare	pédale	pedal	педали	دواسة	पैदल	
premature	早產的	早產		조산	prematura	prematura	dini		vorzeitig	prematura	prématurées		преждевременно		असामयिक	
sparrow	麻雀	麻雀		참새	gorrión	pardal	jalak	passer	spatz	passero	moineau	serçe	воробей	سبارو	गौरैया	
performer	表演者		パフォーマー	연기자	artista		penampil			esecutore	interprète		исполнитель	المؤدي	यजमान	
preview	事先查看		プレビュー	미리보기	previa	antevisão	pratinjau		vorschau	anteprima	aperçu	önizleme		المعاينة	पूर्वावलोकन	ตัวอย่าง
procession	隊伍	遊行	行進	행진	procesión	procissão	prosesi	rước	prozession	corteo	cortège	alayı	шествие	الموكب	शोभायात्रा	
tempt	誘惑				tentar				verleiten	tentare	tenter		соблазнить			
domain	領域	藩	ドメイン	도메인	dominios	domínio	ranah	miền	domäne	domini	domaine	alan	домен	النطاق	डोमेन	โดเมน
dresser	化妝台		ドレッサー	드레서	tocador	cômoda			kommode		commode			الخزانة	ड्रेसर	
patent	專利權	專利權	特許	특허	patente	patente	paten	patent	patentieren	brevetto	brevets	patent	патент		पेटेंट	
salvage	海上救助	救助	残存		salvamento	salvamento			bergung		récupération				निस्तारण	
goodwill	友好	親善	親善	친선	goodwill	goodwill	goodwill		wohlwollen	avviamento	bienveillance	goodwill			साख	
compensate	償還		補正		compensa	compensar	kompensasi		kompensieren	compensare	indemniser	telafi	компенсировать			
outbreak	爆發	暴發	アウトブレイク	확산	brote	surto	wabah	bùng	ausbrechen	epidemia	épidémie	salgın	вспышка	اندلاع		
sow	母豬	母豬			puerca	semear	tabur	gieo	säen	scrofa	truie		сеять			
wrestle	摔跤	摔跤	レスリング	레슬링			bergulat		ringen		lutter	güreş	бороться	تصارع		ปล้ำ
premier	總理	總理	プレミア	프리미어	premier	premier	premier	premier	premierminister	premier	premier	başbakan	премьера		प्रीमियर	พรีเมียร์
sphere	球	球體	球体	스피어	esfera	esfera	bola	cầu	sphäre	sfera	sphère	küre	сфера	المجال	गोला	กลม
chant	聖歌	誦經	チャント		canto	cântico	chant	chant	singen		chant			انشودة		
outlaw	被剝奪法律保護			outlaw	forajido		bandit			bandito		haydut			अवैध	
surname	姓	姓		성씨	apellidos	apelidos	marga		nachname	cognome	nom	soyadı	фамилия	اللقب	बेनाम	สกุล
shortage	不足	短缺	不足	부족	escasez	penúria	kekurangan		knappheit	carenza	pénurie	sıkıntısı	нехватка			ขาดแคลน
logo	連合活字	標誌	ロゴ	로고	logotipo	logótipo	logo	logo	logos	loghi	logos	logosu	логотип	شعار	लोगो	โลโก้
competent	能乾的		主務		competentes	competentes	kompeten		kompetent	competente	compétent		компетентный	مختصة		
conquest	戰勝	征服	征服	정복	conquistas	conquista	penaklukan	conquest	eroberung	conquista	conquête	fetih	завоевания	الفتح		ชัยชนะ
contestant	競爭者	參賽者		참가자	concursante	concorrente	kontestan	tap	teilnehmers	concorrente	participante	yarışmacı	участница	المتسابق	प्रतियोगी	
texture	密度	紋理	テクスチャー	텍스처	textura	textura	tekstur		textur	consistenza	textures	dokusu	текстура	النسيج	बनावट	
momentum	動力	勢頭	運動量		ímpetu	ímpeto	momentum	momentum	schwung	slancio	élan	momentum	импульс	زخم	संवेग	
foe	仇敵				enemigo	inimigo	musuh	thù	feind	nemico	ennemi	düşman		عدو	दुश्मन	
nag	老馬		nag		nag	nag	nag		nag	nag	nag	dırdır	пилить		नाग	จี้
stepmother	繼母	繼母	継母		madrastra	madrasta			stiefmutter	matrigna	marâtre		мачеха			
revive	使蘇醒				revivir	reviver			wiederzubeleben	rianimare	raviver		возродить	انعاش		
cluster	串	集群	クラスタ	클러스터	cúmulo	agregado	kluster	cụm	schwarm	ammasso	amas	küme	кассетных	العنقودية	गुच्छ	คลัสเตอร์
slay	殺害	殺戮			matar	matar	membunuh	giết	tötet	uccidete	assassiner	öldürün	убейте		क़त्ल	สังหาร
vinegar	醋	醋		식초	vinagre	vinagre	cuka	giấm	essig	aceto	vinaigre	sirke	уксус	خل	सिरका	
stance	準備擊球姿勢		スタンス		postura	postura		stance	haltung			duruş				
blur	使模糊	模糊	ぼかし	블러	borroso	borrão	kabur	mờ	verwischen	sfocatura	flous		пятно	البقعة	धुंधला	เบลอ
clam	蛤	蛤蜊	ハマグリ	조개	almeja	molusco	kerang	nghêu	muschel	vongole	palourde	midye				หอย
descend	下降		下りる	강림	desciende	descer			absteigen		descendre	iner				
inject	注射	注射			inyectar	injetar	menyuntikkan	tiêm	injektion	iniettare	injecte	enjekte			इंजेक्ट	ฉีด
melancholy	憂鬱	憂鬱		우울	melancolía	melancólico	melankolis	sầu	melancholie	malinconico	mélancolique	hüzün	меланхолия		वेदना	
awe	敬畏	敬畏	awe		asombro	temor	kagum	awe	furcht	soggezione	crainte	korku	страх	رهبة	डरते	เกรง
grieve	使悲傷						berduka		trauern					تحزن		
hostel	青年招待所	宿舍	ホステル		hostal		asrama	hostel	jugendherberge	ostello	auberge	pansiyon	хостел		होस्टल	
chemist	化學家			화학자	químico	químico			chemiker	chimico	chimiste	kimyager	химик	كيميائي	केमिस्ट	
contemporary	同時代的人	當代	現代	현대	contemporáneo	contemporâneo	kontemporer	contemporary	zeitgemäße	contemporaneo	contemporains	çağdaş	современный	المعاصر	समकालीन	
underway	航行中的															
cardboard	薄紙板	硬紙板	段ボール		cartón	papelão	karton	bìa	kartons	cartone	carton	karton	картон	كرتون	गत्ता	
layout	布局	版面	レイアウト	배치	disposición	disposição	layout	layout	lageplan	impaginazione	disposition	düzen	макет	التصميم	ख़ाका	แผนผัง
usher	引座員				usher	usher	usher	usher	usher	usciere	usher	usher	ашер			
rejoice	使歡喜	歡欣鼓舞			regocijo	regozijo	bersuka		froh	rallegrarsi	réjouir	sevinirler	радуются		मग्न	
journalism	新聞業		ジャーナリズム	저널리즘	periodismo	jornalismo	jurnalisme		journalismus	giornalismo	journalisme	gazetecilik	журналистики	صحافة	पत्रकारिता	วารสารศาสตร์
merge	使合並	合併	マージ	병합	fusionar	fusão	gabung	trộn	verschmelzen	fondere	fusionner	birleştirmek	слияние	الدمج	मिलाएं	
miraculous	奇跡的		奇跡	기적	milagrosa	milagrosa	ajaib	miraculous	wundersame	miracoloso	miraculeux	mucizevi	чудесное		चमत्कारी	
consumption	消費	消費	消費	소비	consumos	consumo	konsumsi		verbrauch	consumi	consommation	tüketim	потребления	استهلاك	उपभोग	บริโภค
junction	連接				empalme	junção	persimpangan	junction	abzweigung	raccordo	jonction	junction	перекрестка	ملتقى	जंक्शन	ชุม
blaze	火焰		ブレイズ	블레이즈	blaze	blaze	blaze	blaze	blaze	blaze	brasier	blaze	пламени		जहन्नुम	
offshore	海面的	海外	オフショア		offshore	offshore		offshore	offshore	offshore	offshore	offshore	офшорных			
fiber	纖維	纖維	繊維	섬유	fibra	fibra	serat	sợi	fasern	fibre	fibre	lif	волокна	الياف	फाइबर	ไฟเบอร์
bosom	胸部					seio	payudara		busen			göğsünü				วงศา
shred	碎布條	shred	shred		shr	pingo				briciolo	once					
duration	持續時間	期限	期間	기간	duración	duração	durasi		zeitraum	durata	duree	süresi	длительность	مدة	अवधि	
ordeal	嚴酷考驗	磨難		시련	calvario	provação	cobaan	ordeal	tortur	calvario	épreuve	çile		محنة		
graphic	生動的	圖形	グラフィック	그래픽	gráficos	gráfica	grafis	graphic	grafik	grafico	graphiques	grafik	графический	تصويري	ग्राफ़िक	กราฟิก
upgrade	上坡	升級		업그레이드	actualizar	atualizar	mutakhirkan		aktualisierung	aggiornamento	améliorer	yükseltme	обновить	ترقية	उन्नयन	อัพเกรด
transit	經過	過境	トランジット	트랜싯	tránsito	trânsito	angkutan		durchfuhr	transito	transit	geçiş	транзит	العبور	ट्रांज़िट	การขนส่งมวลชน
abide	停留				acatar											
rim	邊	rim	リム	rim	llanta	jante	rim	rim	felgen	cerchio	rebord	rim		ريم	रिम	ขอบ
decisive	決定性的				decisivo	decisivo	menentukan		entschlossen	decisivo	déterminant	belirleyici	решающий	حاسم	निर्णायक	
symbolic	象徵的	象徵		심볼릭	simbólica	simbólica	simbolik	symbolic	symbolischer	simbolico	symboliques	sembolik	символическое	رمزية	प्रतीकात्मक	สัญลักษณ์
alligator	短吻鱷		アリゲーター	악어	caimán	crocodilo	aligator	alligator	krokodil	alligatori	alligators	timsah	аллигатор	تمساح		จระเข้
barren	不育的	貧瘠	不妊		estériles	estéreis	mandul	barren	unfruchtbar	sterile	aride	çorak		القاحلة	बाँझ	หมัน
uncover	揭露	揭開					ungkap		aufzudecken			ortaya	раскрыть		ख़ोज	
index	索引	索引	索引	색인	indice	indice	indeks	index	inhaltsverzeichnis	indice	indice	işaret	индекс	فهرس	निर्देशिका	ดัชนี
blush	臉紅	臉紅	ブラッシュ		rubor	corar	tersipu	blush	rouge	arrossire	rougir	allık		بلاش		
twinkle	閃爍	閃爍		반짝이는	brilla	brilha	binar	twinkle			brille		мерцание		ट्विंकल	
cuisine	烹調風格	飲食	料理		cocina	culinária	masakan		kochen	cucina	gastronomie	mutfağı	кухня	مطبخ	व्यंजन	อาหาร
evolve	進展	演化		진화	evolucionar	evoluir	berevolusi	evolve	weiterentwickeln	evolvere	évoluer	evrim	развиваться			พัฒนา
array	排列	陣列	配列	어레이	matriz	matriz	larik	mảng	arrays	array		dizi	массив	المصفوفة	ऐरे	อาร์เรย์
beforehand	預先	事前	あらかじめ													
synthetic	合成物質	合成	合成	합성	sintética	sintética	sintetis		synthetischer	sintetico	synthétiques	sentetik	синтетических	صناعي	सिंथेटिक	สังเคราะห์
attendance	出席		出席	출석	asistencia	atendimento	kehadiran		teilnahme	presenze	fréquentation	katılım	посещаемости	الحضور	उपस्थिति	
maple	楓	楓	メープル	메이플	arce	maple	maple	maple	ahorn	acero	érable	akçaağaç	кленовый	القيقب	मेपल	
moan	呻吟	呻吟				gemer	mengerang		stöhnen		gémir					คราง
defect	缺點	缺陷	瑕疵	결함	defecto	defeito		defect	defekt	difetto	défaut	iltica	дефект			บกพร่อง
ethical	倫理的	倫理		윤리	ética	ética	beretika		ethik	etico	éthiques	etik	этических	اخلاقي	नैतिक	จริยธรรม
patriotic	愛國的	愛國		애국	patriótico	patriótico	patriotik		patriot	patriottica	patriotisme	vatanseverlik	отечественной	وطنية		
distinction	區別	區分	区別	구별	distinción	distinção	perbedaan		auszeichnung	distinguo	distinguer	ayrım	разграничение	التمييز	भेद	
spectrum	光譜	光譜	スペクトル	스펙트럼	espectro	espectro	spektrum	spectrum	frequenzen	spettro	spectre	spektrum	спектр	الطيف	स्पेक्ट्रम	สเปกตรัม
exploration	探險	勘探	探検	탐험	prospección	exploração	penjelajahan		erkundung	esplorazioni	prospection	keşif	разведку	الاستكشاف	अन्वेषण	
screwdriver	螺絲起子	螺絲刀			destornillador		obeng	vít	schraubenzieher	cacciavite	tournevis	tornavida		مفك	पेंचकस	ไขควง
boundary	邊界	邊界	境界	경계	límite	fronteira	batas		grenze	confine		sınırlama	граница			
drought	乾旱	乾旱	旱魃	가뭄	sequías	seca	kekeringan	lau	dürren	siccità	sécheresses	kıtlık	засухи	جفاف	सूखा	แล้ง
hypothesis	假設	假設	仮説	가설	hipótesis	hipóteses	hipotesis		hypothese	ipotesi	hypothèses	hipotez	гипотеза	فرضية	परिकल्पना	สมมติฐาน
relentless	無情的				implacable	incansável		truy	unaufhaltsam	implacabile	implacable	insafsız			अथक	
viable	能養活的				viables	viáveis			lebensfähig		viables		жизнеспособность		सुगठित	
continental	大陸的	大陸	コンチネンタル	콘티넨탈	continentales	continentais	kontinental	continental	kontinentale	continentale	continentale	kıta	континентального	القاري	महाद्वीपीय	ทวีป
clause	子句	條款	条項	조항	cláusula	cláusula	klausul	clause	klausel	clausola	clause	madde		بند		
applaud	拍手喝彩			박수	aplaudo	aplaudir			beifall	applaudire	applaudis				करतल	
comply	順從		従う	준수	cumpla	obedecer	mematuhi							امتثال		
sparkle	閃耀	閃亮		반짝	chispa	brilho	kilau		sparkle	scintilla	étincelle	sparkle	блеск			แวว
deploy	展開	部署	配備	배포	desplegado	implantar	menyebarkan		einsetzen	schierare	déploiement		развернуть		तैनात	
howl	嗥叫		ハウル		howl	uivar	lolongan	hú	heulen	urlo	hurlement	howl	вой	هول		
rotation	旋轉	輪值	回転	회전	rotación	rodízio	rotasi	xoay	drehung	rotazione	rotation	döndürme	вращения	الدوران	घुमाव	
decay	衰退	衰敗	崩壊	붕괴	desintegración	decaimento	pembusukan		verfallen	decadenza	décomposition	çürüme	разложение	الانحطاط	क्षय	
miniature	縮圖	微型	ミニチュア	미니어처	miniatura	miniatura	miniatur	miniature	minigolf	miniatura	miniatures	minyatür	миниатюра	مصغر		
span	指距	跨度	スパン				rentang	span	spanne			span			स्पैन	
windshield	擋風玻璃		フロントガラス		parabrisas				windschutzscheibe	parabrezza						
plantation	種植園	種植園	プランテーション	플랜테이션	plantación	plantação	perkebunan		plantagen	piantagione	plantations		плантации		वृक्षारोपण	ไร่
superficial	表面	膚淺			superficiales	superficiais	dangkal		oberflächlich	superficiale	superficiels	yüzeysel	поверхностные	السطحية	सतही	
supervision	監督	監督	監督		supervisión	supervisão			betreuung	vigilanza	surveillance	gözetim	надзор	الاشراف	पर्यवेक्षण	
vine	藤本植物	藤	つる		viña	videira	anggur	vine	rebsorte	vite	vigne	asma	вайн		बेल	
lotion	洗液	乳液	ローション		loción	loção	losion			lozione	lotion	losyon		مرطب	लोशन	โลชั่น
transmit	傳輸		転送		transmita	transmita			übermitteln	trasmetta	transmettre				संचारित	
removal	移動		除去	제거	remoción	afastamento	penghilangan		umzug	rimozione	déménagement	kaldırma	удаление	ازالة	हटाना	
sensitivity	敏感	靈敏度	感度	감도	sensibilidad	sensibilidade	kepekaan	nhạy	empfindlich	sensibilità	sensibilité	hassasiyet	чувствительность	حساسية	संवेदनशीलता	
navigation	航行	航行	航法	탐색	navegación	navegação	navigasi		schiffahrt	navigazione	navigation	navigasyon	судоходства	الملاحة	नेविगेशन	
anthem	聖歌	國歌		anthem	himno	hino		ca	hymne	inno	hymne	marşı	гимн	النشيد	गान	
fertility	肥沃	生育率			fertilidad	fertilidade	kesuburan	fertility	fertilität	fecondità	fertilité	doğurganlık	рождаемости	الخصوبة	प्रजनन	
superstition	迷信	迷信	迷信		supersticiones	superstições	takhayul		aberglaube	superstizione	superstitions	batıl	суеверие	الخرافات	अंधविश्वास	ไสยศาสตร์
casualty	意外事故	傷員			bajas	casualidade			unfall		victime	zayiat				
proportion	比例	比重	比率	비율	proporción	proporção	proporsi		proportionen	proporzione	proportions		доля	النسبة		
fraction	小部分	分數	分数	분수	fracción	fracção	pecahan		bruchteil	frazione	fraction	kesri	фракции		अंश	เศษส่วน
landlady	女房東			집주인	casera	senhoria			vermieterin							
dusk	薄暮	黃昏	夕暮れ	황혼	anochecer	anoitecer	senja		dämmerung	crepuscolo	crépuscule	alacakaranlık	заката	الغسق	संध्या	
eligible	有資格當選的			자격	elegible	elegíveis			berechtigt	ammissibili	admissible	uygun		مؤهل	योग्य	
transparent	透明的	透明	透明	투명	transparentes	transparentes	transparan		transparenz	trasparente	transparence	şeffaf	прозрачность	شفافية	पारदर्शी	โปร่งแสง
solidarity	團結	聲援	連帯	연대	solidaria	solidária	solidaritas		solidarisch	solidarietà	solidarités	dayanışma	солидарности	تضامن	एकजुटता	สามัคคี
cling	粘緊	cle	cling		aferrarse	cle	cling	cle	cle	aggrapparsi	cle	cle			चिपकी	
sneeze	噴嚏	噴嚏	くしゃみ	재채기	estornudar	espirrar	bersin	nyse	niesen	starnutire	éternuer				छींक	จาม
oyster	牡蠣	牡蠣	牡蠣		ostra	ostra	tiram	hàu	austern	ostriche	huîtres	istiridye		المحار	सीप	
relic	遺物	遺跡			reliquia	relíquia	peninggalan	relic	reliquien	relitto	relique	kalıntı	реликвия			
climax	高潮	高潮	クライマックス	클라이맥스	clímax	clímax	klimaks	climax	höhepunkt	climax	apogée	doruk	кульминации	ذروة	चरमोत्कर्ष	
smuggle	偷運	走私	密輸			contrabandear	penyelundupan		schmuggeln	contrabbandare						
progressive	改革論者	漸進	プログレッシブ	진보주의	progresivo	progressista	progresif	progressive	progressiv	progressista	progressiste	yenilikçi	прогрессивное	التدريجي	प्रगतिशील	ก้าวหน้า
pillar	柱子	柱		기둥	pilar	pilares	pilar		pfeiler	pilastri	piliers	sütun		الدعامة		
ratio	比	比率	比率	비율	coeficiente	rácio	rasio		relation	proporzione	ratio	oranı	соотношение	النسبة	अनुपात	อัตราส่วน
obscure	模糊的				oscuro	obscuro			obskuren	oscuro	obscures				अस्पष्ट	
prevail	獲勝				prevalece	prevaleça			überwiegen	prevalere	prévaloir		преобладать	الغلبة	जीतना	
colonial	殖民的	殖民			coloniales	coloniais	kolonial	colonial	kolonialen	coloniali	coloniales		колониальным	الاستعمارية	औपनिवेशिक	
disciple	弟子	門徒	弟子		discípulos	discípulos	murid		jünger	discepolo	disciple		ученик		शिष्य	สาวก
hedge	樹籬		垣根		seto		hedge	hedge	absichern	siepi	haies				बचाव	
suppress	鎮壓	打壓			reprimir	suprimir	menekan	suppress	unterdrückt	sopprimere	réprimer	bastırma	пресечения	قمع	दबाएँ	
witty	富於機智的	機智			ingeniosa	espirituoso			witzige	spiritoso		esprili	остроумный			ติดตลก
habitat	棲息地			서식지	hábitats	habitats	habitatnya		lebensräume	habitat	habitats			الموائل	आवास	
renowned	有名的	聲望			renombrada	renomado	terkenal	renown	berühmt	rinomata	renommée	tanınmış	известный		प्रसिद्ध	
isle	小島	島	アイル		isle	ilha	isle		insel	isle	isle	adası			आइल	
intersection	交集	交集	交差点	교차	intersección	intersecção	perempatan		kreuzung	incrocio	croisement	kavşak	пересечения	تقاطع	चौराहे	
shuffle	拖著腳走	洗牌	シャッフル		baraja	baralhar	acak	shuffle	mische	mischia	mélanger	karıştırma	shuffle		फेरबदल	สุ่ม
distinctive	有特色的				distintiva	distinta			unverwechselbaren		distinctif	belirgin	отличительные			
glitter	燦爛	閃光	キラキラ		brillo	glitter	berkilauan			lustrini	paillettes	sim	блеск	بريق		
suspend	懸	暫停	サスペンド		suspender	suspender	suspensi	ngưng	ruhezustand	sospende	suspendre	askıya	приостановить		निलम्बित	
fragment	碎片	片段	フラグメント		fragmento	fragmento	fragmen		fragment	frammento	fragments		фрагмент		टुकड़ा	
analyst	分析者		アナリスト	분석가	analistas	analista	analis		analytiker	analisti	analyste	analist	аналитик	محلل	विश्लेषक	
assess	估定				evalúa	avalie			beurteilen		évaluer		оценить			ประเมิน
credible	可信的	可信			creíbles	credíveis	kredibel		glaubwürdige	credibilità	crédible	inandırıcı				
eyesight	視力	視力	視力	시력					augenlicht				зрение	بصر		
jug	水壺	壺		주전자	jarra	jarro	kendi		kanne	brocca	cruche	sürahi	кувшин		जुग	เหยือก
plunge	鑽進						terjun	plunge	stürzen	tuffo						
retail	零售	零售	小売	소매	minoristas	varejo	ritel		einzelhandel	retail	détail	perakende	розничной	تجزئة	रिटेल	ปลีก
growl	吠聲	咆哮		으르렁	gruñido		growl				grognement					
livestock	家畜	牲畜	家畜	가축	ganado	gado	peternakan		vieh	bestiame	cheptel		скот	المواشي	पशुधन	ปศุสัตว์
dictate	聽寫				dictan	ditar	mendikte		diktieren	dettare	dicte	dikte	диктовать			
organism	生物	有機體	生物	생물	organismo	organismo	organisme		organismus	organismo	organisme	organizma	организм	الكائن	जीव	
interpreter	直譯程式	口譯員	インタプリタ	통역	interprete	interprete	penerjemah		dolmetscher	interprete	interprète	tercüman	переводчик	مترجم	इंटरप्रेटर	ล่าม
nomination	提名	提名	指名		candidatura	nomeação	nominasi		benennung	nomination	nomination	adaylığı	назначение	ترشيح	नामांकन	
allergy	變應性	過敏症	アレルギー	알레르기	alergia	alergia	alergi		allergische	allergie	allergie	alerji	аллергия	حساسية	एलर्जी	ภูมิแพ้
thrive	繁榮				prosperar	prosperar	berkembang		gedeihen	prosperare	prospérer		процветать	تزدهر		
accordingly	相應地						sesuai		demzufolge				соответственно		तदनुसार	
anticipate	預期				anticipar	antecipar	mengantisipasi		vorhersehen	anticipa	anticiper		предвидеть			
dictator	命令者	獨裁者		독재자	dictador	ditador	diktator		diktator	dittatore	dictateur	diktatör	диктатора	الدكتاتور	तानाशाही	เผด็จการ
tactic	一項戰術	戰術	戦術	전술	táctica	táctica	taktik		taktik	tattica	tactique	taktik	тактика	التكتيك		
observer	觀察者	觀察員	オブザーバー	옵저버	observador	observador	pengamat	observer	beobachter	osservatore	observateurs	gözcü	наблюдателя	مراقب	सर्वर	
output	輸出	輸出	アウトプット	출력	producción	saída	keluaran	xuất	ausgang	output	sortie	çıktılar	вывод	ناتج	आउटपुट	
spouse	配偶	配偶		배우자	cónyuge	cônjuge	pasangan		ehegatten	coniuge	conjoint	eş	супруг		जीवनसाथी	
coordinate	同等的人	協調	座標	좌표	coordinar	coordenada	koordinat		koordinierung	coordinata	coordonner	koordinat	координировать	نسق	निर्देशांक	ประสาน
pipeline	管道	管道	パイプライン	파이프라인	gasoducto	gasoduto		ống	pipelines	gasdotto	gazoduc		трубопровода		पाइपलाइन	
drastic	激烈的				drástica	drásticas	drastis		drastisch	drastiche	drastique					
intrude	闖入			침범												
minimal	最小的		最小限	최소	mínimos	mínimo	minim		minimaler	minima	minime	minimum	минимальные			น้อย
comprehend	理解				comprenda				verstehen			idrak				
verbal	用言辭的	口頭			verbales	verbais	lisan		verbale	verbale	verbale	sözlü	устные	اللفظي	मौखिक	วาจา
presidency	總統職權		総裁	대통령	presidencia	presidência	kepresidenan		präsidium	presidenza	présidence	başkanlık	председательство	الرئاسة	प्रेसीडेंसी	
aluminum	鋁	鋁	アルミ	알루미늄	aluminio	alumínio	aluminium	nhôm	aluminium	alluminio	aluminium	alüminyum	алюминия	الالمنيوم	एल्यूमिनियम	
commonwealth	共和國		コモンウェルス	연방	mancomunidad	comunidade	persemakmuran	commonwealth	commonwealth	commonwealth	commonwealth	cumhuriyet	содружества	كومنولث	राष्ट्रमंडल	เครือจักรภพ
cucumber	黃瓜	黃瓜	きゅうり		pepinos	pepinos	timun		gurken	cetriolo	concombre	hıyar	огурец	خيار	खीरा	แตงกวา
forum	論壇	論壇	フォーラム	포럼	foro	fórum	forum		diskussionsforum	foro	forum	forumu	форум	منتدى	फोरम	
bleach	漂白	漂白	ブリーチ	블리치	lejía	lixívia	pemutih	tẩy	bleichmittel	candeggina	javel			المبيض	ब्लीच	ฟอก
disastrous	損失慘重的				desastroso	desastroso		lường	katastrophalen	disastrosa	désastreuse		катастрофические		विनाशकारी	
glamour	魅力	魅力		매력	glamour	glamour	glamor	glamour	glanz	glamour	glamour	cazibe			ग्लैमर	
highlight	加亮區	突顯	ハイライト	하이라이트	resaltado	destaque	menyorot	highlight	höhepunkt	evidenziazione	souligner	vurgulama	выделить	ابراز	हाइलाइट	ไฮไลท์
imperative	命令				imperativa	imperativa		imperative	unerlässlich	imperativi	impérative	zorunlu		حتمية		
envious	嫉妒的					invejoso	iri		neidisch	invidioso	envieux	kıskanç			ईर्ष्या	อิจฉา
icon	畫像	圖示		아이콘	icono	ícone	ikon	icon	ikone	icone	icônes	simge	значок	رمز	आइकन	คอน
segment	片段		セグメント	세그먼트	segmentos	segmento	segmen	đoạn	segmente	segmenti	segment		сегмент	الجزء	सेगमेंट	
commentator	評論員				comentarista	comentador	komentator		kommentator	commentatore	commentateur	yorumcusu	комментатор	المعلق	कमेंटेटर	
cavity	洞	腔	虫歯		cavidad	cavidade	rongga		hohlraum	cavità	cavité		полость	تجويف	गुहा	โหว่
monopoly	壟斷	壟斷	独占	독점	monopolio	monopólios	monopoli	monopoly	monopole	monopolio	monopolistique	monopoly	монополии	الاحتكار	एकाधिकार	เศรษฐี
caffeine	咖啡因	咖啡因	カフェイン	카페인	cafeína	cafeína	kafein	caffeine	koffein	caffeina	caféine	kafein	кофеина	كافيين	कैफे	
franchise	公民權	專營	フランチャイズ	프랜차이즈	franquicias	franquia	waralaba		franchise	franchigia	franchises	imtiyaz	франшиза	امتياز	फ़्रैंचाईज़ी	
entity	實體	實體	エンティティ		entidad	entidade	entitas		körperschaft	entità	entité	taraf	образований	كيان	एंटिटी	
hygiene	衛生保健	衛生	衛生	위생	higiene	higiene	higienis		hygiene	igiene	hygiène	hijyen	гигиена	نظافة		อนามัย
cramp	痙攣	抽筋	けいれん		calambres	cãibras	kram		krampf	crampi	crampes	kramp				ตะคริว
missionary	傳教士	傳教士	宣教師	선교사	misioneros	missionário	misionaris		missionare	missionario	missionnaire	misyoner	миссионер	التبشيرية	मिशनरी	
component	元件	元件	コンポーネント	컴포넌트	componente	componente	komponen		komponente	componente	composante	bileşeni	компонент	العنصر	घटक	
gauge	標準度量	儀表	ゲージ	궤간	gálibo	gabarito	pengukur	gauge	spurweite	sagoma	gabarit			مقياس	गेज	
lifelong	終身的		生涯						lebenslangen							
pianist	鋼琴家	鋼琴家	ピアニスト	피아니스트	pianista	pianista	pianis		pianistin	pianista	pianiste	piyanist	пианист			
render	回報		レンダリング	렌더링		renderização	pencitraan	vẽ		render	rendre				प्रतिपादन	
outlet	出口		コンセント	아울렛	salida		outlet	outlet	austritt	outlet		outlet	выходе		आउटलेट	
lest	以免															
accountable	負有責任的								verantwortlich							
charitable	大慈大悲的	慈善		자선	beneficencia		amal		wohltätigkeit	caritatevole	bienfaisance		благотворительность	الخيرية		
fatigue	疲乏	疲勞	疲労	피로	fatiga	fadiga	kelelahan		ermüdung	stanchezza	lassitude	yorgunluk	усталости	التعب	थकान	เหน็ดเหนื่อย
metropolitan	大都市居民			메트로폴리탄	metropolitana	metropolitanas	metropolitan	metropolitan	metropolen	metropolitan	métropolitain	metropolitan	метрополитен		महानगर	มหานคร
resentment	怨恨	怨恨	恨み		resentimientos	ressentimento		điềm	unmut	risentimento	ressentiment		возмущение			
lullaby	搖籃曲	搖籃曲		lullaby		lullaby	lullaby	ru		ninnananna	berceuse	ninni	колыбельная		लोरी	
oasis	綠洲	綠洲	オアシス	오아시스	oasis	oásis	oase	oasis	oase	oasi	oasis	oasis	оазис	الواحة	नखलिस्तान	
indifferent	漠不關心的	漠不關心	無関心	무관심	indiferentes	indiferentes	acuh		gleichgültig	indifferente	indifférents	kayıtsız				
archive	把...存檔	檔案	書庫	아카이브	archivar	arquivo	arsipkan		archivierung	archivia	archivage	arşivi	архив	ارشيف	अभिलेखागार	
muse	沉思		ムーサ	뮤즈	musa	musa	muse	muse	muse	musa	muse	ilham	муза		चिंतन	
prestige	聲望	威信	プレステージ	프레스티지	prestigio	prestígio	prestise		prestige	prestigio	prestige	itibar	престиж	هيبة	प्रतिष्ठा	บารมี
astray	迷途地				extraviado				irre	sviato	égarés		заблуждение		भटक	
intimidate	威脅				intimidar	intimidar	mengintimidasi		einschüchtern	intimidire	intimider		запугать			
oriental	東方人	東方	オリエンタル	동양	orientales	orientais	oriental		orientalischen	orientale	orientale	doğulu	восточной	شرقي	प्राच्य	
tile	磚瓦	瓷磚	タイル	타일	baldosas	telha	ubin	lát	fliesen	piastrelle	carreaux	fayans	плитки	البلاط	टाइल	กระเบื้อง
coalition	結合體	聯盟			coalición	coligação	koalisi		bündnis	coalizione	coalition	koalisyonu	коалиция	ائتلاف	गठबन्धन	
dialect	方言	話	方言	방언	dialecto	dialeto	dialek		dialekt	dialetto	dialecte	lehçe	диалект	اللهجة		
agricultural	農業的	農業	農業	농업	agricultura	agrícola	pertanian		landwirtschaftlich		agricole	tarım	сельскохозяйственные	زراعية		เกษตรกรรม
scramble	攀緣		スクランブル		revuelto		perebutan			scramble	scramble			التدافع	हाथापाई	
starvation	飢餓	飢餓	飢餓	굶주림	inanición				hungersnot		famine	açlık	голода	المجاعة	भुखमरी	
disclose	揭露				divulgar	divulgar			enthüllen	divulgare	divulguer		раскрывать		ज़ाहिर	
masculine	陽性				masculinas	masculino	maskulin		männlich	maschile	masculins	erkeksi	мужской	المذكر		
prehistoric	歷史以前的	史前		선사시대	prehistoria		prasejarah		prähistorischen	preistorica	préhistoire	tarihöncesi	доисторическая		प्रागैतिहासिक	
suspense	懸疑	懸念	サスペンス	서스펜스	suspenso	suspense	ketegangan		spannung	suspense	suspens	gerilim	напряжении		सस्पेंस	
stylish	現代風格的	時尚	オシャレ		elegante	estiloso	bergaya	stylish	stilvoll		élégant	şık	стильный		स्टाइलिश	
enhance	提高			보정	potenciar	aprimorar	tingkatkan		verbessern	valorizzare	rehausser	geliştirmek	усилить		बढ़ाने	
enlighten	教育				iluminar	ilumine	mencerahkan		aufklären	illumini				تنور		
majestic	宏偉的	雄偉	マジェスティック	마제스틱	majestuosa	majestosa	megah	majestic	majestic	maestoso	majestueuse	heybetli	величественный	مهيب	राजसी	
accommodate	使適應				acomodar	acomodar	mengakomodasi		unterbringen							
intellect	智力		知能		intelecto	intelecto	intelek		intellekt	intelletto	intellect		интеллект			
posture	姿勢	態勢	姿勢	자세	postura	postura	postur		haltung	postura	postures	duruş	поза			
iceberg	冰山	冰山	氷山		iceberg	iceberg		iceberg	eisbergs	iceberg	icebergs	buzdağı	айсберга		हिमशैल	ภูเขาน้ำแข็ง
cellular	細胞的			셀룰러	celulares	celular	seluler	cellular	zelluläre		cellulaire	hücresel	клеточном	خلوي	सेलुलर	
stumble	絆倒				tropiezo	tropeçar	tersandung		stolpern	inciampare	trébucher					สะดุด
disconnect	使分離		切断		desconexión	desligar	putus		trennen	disconnessione	déconnecter		отключить		डिस्कनेक्ट	
flourish	繁榮				florecer	florescer		flourish	gedeihen		prospérer		процветать	تزدهر	पनपने	งอกงาม
perceive	感覺	感知	知覚		percibir				wahrnehmen	percepire	percevoir		воспринимают			
mingle	混合				mezclarse	conviver	berbaur			socializzare	mêler	arasına			मिलाना	
pilgrim	旅行者			순례자	peregrinos	peregrinos	peziarah	pilgrim	pilger	pellegrini	pèlerins	hacı	пилигрим			
divert	轉移				desviar	desviar			umleiten	deviare	détourner		отвлечь			ผัน
mainstream	主流	主流	主流			mainstream	mainstream		mainstream	mainstream					मुख्यधारा	กระแส
uprising	起義	起義	蜂起	폭동	sublevación	revolta	pemberontakan		aufstand	rivolta	révolte	isyan	восстание	الانتفاضة		
navigate	航行	導航	ナビゲート	탐색		navegar	menavigasi		navigieren	naviga	naviguer	yön	ориентироваться			
dissolve	溶解	溶解	溶かす	용해	disolver	dissolver	membubarkan		auflösen	dissolvenza	dissoudre		распустить		भंग	ละลาย
exterior	外部	外部	外側	외부	exteriores	exteriores	eksterior		außenbereich	esterno	extérieurs		внешние	الخارجي		ภายนอก
portfolio	皮包		ポートフォリオ	포트폴리오	portafolio	portfólio	portofolio		produktpalette	portafoglio	portefeuille	portföy	портфолио	الحافظة	पोर्टफोलियो	
turmoil	騷動	動蕩			agitación	tumulto	gejolak		unruhen	tumulto	tourmente			الاضطراب		
chord	弦	和弦	和音		acorde	acorde	akord	chord	akkord	corda	accord	akor	аккорд		कार्ड	คอร์ด
oblige	強製						mewajibkan		verpflichten		obliger					
anticipation	預期				anticipación	antecipação	antisipasi	anticipation	erwartung	anticipazione	anticiper	beklenti	ожидание	توقعا	पुट	
radiant	發光的		晴れやか		radiante	radiante	berseri	mãnh	strahlend	radioso	radieuse				रौशन	
delegation	代表團	代表團	委任	위임	delegación	delegação	delegasi		übertragung	delegazione	délégation	heyeti	делегирование	الوفد	प्रतिनिधिमंडल	
edible	食品	食用		식용	comestibles	comestível	dimakan			commestibili	comestibles	yenilebilir	съедобные		खाद्य	
trifle	瑣事						sepele		kleinigkeit							
restrain	抑製								zurückhalten							
sophomore	二年級生								sophomore							
peril	危險				peligro		bahaya	peril		pericolo	périls					
accord	一致				accord		accord	accord			accord					
brook	小溪		小川	브룩	arroyo	ribeiro	brook	brook	bach	ruscello	ruisseau	brook	брук		ब्रुक	ลำธาร
bodily	身體的								körperlicher			bedensel	телесных			
civic	市的	公民	シビック	시민	cívicas	cívico	sipil	civic	bürgerbeteiligung	civica	civisme	civic	гражданская	مدنية	नागरिक	พลเมือง
hostility	敵意	敵對	敵意		hostilidad	hostilidade	permusuhan		feindselig	ostilità	hostilité	düşmanlık	враждебность	العداوة	दुश्मनी	
premium	額外補貼	溢價	プレミアム	프리미엄	prima	prémio	premi	premium	prämie	premio	prime	premium	премиум	قسط	प्रीमियम	พรีเมียม
monarch	帝王	君主	君主	군주	monarca	monarca	monarki	symposiachrus	monarchen	monarca	monarque	hükümdar	монарх			
narrative	敘述	敘事	ストーリー		narrativa	narrativa	narasi		erzählungen	narrativa	récit	anlatım	повествование	السرد	कथा	
controversy	論爭	爭論	論争	논란	polémica	controvérsias	kontroversi		polemik	controversia	controverse		споры	خلاف	विवाद	
dictatorship	獨裁者之職位	獨裁政權			dictadura	ditadura	kediktatoran		militärdiktatur	dittatura	dictatures	diktatörlük	диктатуры	الدكتاتورية	तानाशाही	เผด็จการ
tilt	傾斜	傾斜	ティルト	틸트	inclinar	inclinar	memiringkan	nghiêng	neigen	inclinazione	incliner	eğik	tilt	الميل	झुकाव	เอียง
overdo	做得過分							overdrive	übertreiben							
shabby	衣衫襤褸的	寒酸					lusuh								जर्जर	
whine	哀叫聲					choramingar	merengek	whine	jammern		pleurnicher					
orchard	果園	果園		과수원	huerto	pomar	kebun	orchard	orchard	frutteto	verger	orchard		البستان	बाग़	สวน
reservoir	貯水池	水庫	貯水池	저수지	embalse	reservatório	waduk	reservoir	talsperre	serbatoio	réservoir	rezervuar	водохранилище	الخزان	टंकी	
trillion	大量				trillones	trilhões	triliun		billionen	trilioni	billion	trilyon	трлн	تريليون	खरब	
refresh	使清新		リフレッシュ	새로고침	actualizar	atualizar	penyegaran		erneuern	aggiorna	rafraîchir	yenile	обновить	التحديث	रिफ्रेश	
compatible	能共處的	相容		호환	compatibles	compatível	kompatibel		kompatible	compatibile	compatibles	uyumlu	совместим	متوافق	संगत	
reassure	使...安心				tranquilizar	sossegar			beruhigen	tranquillizzare	rassurer		заверить			
oatmeal	燕麥片	燕麥	オートミール		avena	aveia	oatmeal		haferflocken		gruau	yulaf	овсянка	الشوفان		โอ๊ต
upwards	以上				ascendente	ascendente	upward	nét	aufwärts							
inland	內陸的	內地	内陸				pedalaman		binnenschifffahrt	entroterra	intérieure		внутреннего		अंतर्देशीय	
cholesterol	膽固醇	膽固醇	コレステロール	콜레스테롤	colesterol	colesterol	kolesterol	cholesterol	cholesterin	colesterolo	cholestérol	kolesterol	холестерина	الكوليسترول		
broth	原汁清湯		ブイヨン	육수	caldo	caldo	kaldu	canh	brühe	brodo	bouillon		бульон	مرق	शोरबा	
devour	吞食	吞食			devorar	devorar	melahap		verschlingen	divorare	dévorer					
restraint	抑製	克制	拘束	자제	restricción	contenção			zurückhaltung	moderazione	retenue		сдержанность		संयम	
mentality	精神力	心態			mentalidad	mentalidade	mentalitas		mentalität	mentalità	mentalité	zihniyeti	менталитет	العقلية	मानसिकता	
strand	股	strand			strand	vertente	strand	strand	teilbereich	strand	volet	strand	strand			
tedious	沉悶的				tedioso	entediante					fastidieux					
disciplinary	訓練的			징계	disciplinario	disciplinares			disziplinarverfahren	disciplinare	disciplinaire	disiplin	дисциплинарных		अनुशासनात्मक	
handicap	障礙	殘障	ハンディ		desventaja	deficiência	cacat	tật	behinderung	svantaggio	handicapé	engelli		عائق		
conceive	構思	受孕			concibe	conceber			empfängnis	concepire	concevoir					
projection	發射	投射	投影	프로젝션	proyección	projeção	proyeksi		projektion	proiezioni	saillie	projeksiyon	проекция	الاسقاط	प्रक्षेप	ทิพย์
editorial	社論	社論	社説		editoriales	editorial	redaksi		redaktionelle	editoriale	éditorial	editör	редакционного	افتتاحية	संपादकीय	บรรณาธิการ
urgency	緊急		急速		urgencia	urgência			dringlich	urgenza	urgent			الحاح		
provincial	外地人	省級			provinciales	provinciais	kampungan		provinz	provinciali	provinciales	taşra	провинциальные		प्रांतीय	
tempo	速度	節奏	テンポ	템포	tempo	ritmo	tempo	gear	geschwindigkeit		tempo	tempo	темп			จังหวะ
harass	使困擾		嫌がらせ		acosar	assediar	melecehkan		belästigen	molestare	harceler		преследовать			
oppression	壓抑	壓迫	弾圧	박해	opresión	opressão	penindasan		unterdrückung	oppressione	oppression	zulüm	угнетения	القمع	दमन	
shatter	碎片				añicos					frantumi	briser	paramparça				
affectionate	深情的		愛着		afectuoso	carinhoso	pengasih		liebevoll	affettuosi	affectueuse	sevecen		حنون	स्नेही	
precedent	先例	先例	先例	선례	precedentes	precedentes	preseden		präzedenzfall	precedente	précédent	emsal	прецедент	سابقة	यही	
carefree	無憂無慮的	無憂無慮	気まま		despreocupado	despreocupado	riang		sorglos	spensierato	insouciante	kaygısız				
statute	法令	章程			estatutos	estatutos			satzung	statuto	statuts		статут			
endurance	忍耐	耐力	持久力		aguante		keteguhan		ausdauer	resistenza	endurance	dayanıklılık	выносливость	التحمل	धीरज	
vineyard	葡萄園		葡萄園	포도밭	viñedo	vinha			weinbau	vigna	vignobles	vineyard	виноградник			
barbarian	野蠻人		野蛮		bárbaro	bárbaro	barbar	barbarians	barbar	barbaro	barbare	barbar	варвар	البربري		
disrupt	分裂的				perturbar				stören		perturber		нарушить			
unanimous	意見一致的				unánime	unânimes			einmütig	unanime	unanime	oybirliğiyle	единогласное	اجماع	सर्वसम्मत	เอกฉันท์
restoration	恢複	修復	修復		restablecimiento	restauro	restorasi		restauration	ripristino	restauration	restorasyon	восстановление	الاستعادة	जीर्णोद्धार	ฟื้นฟู
reap	收割				cosechar	colhe	menuai		ernten		faucher	biçer				
mound	土墩				montículo		gundukan	gò	mound		monticule	höyüğü				เนิน
peninsula	半島	半島	半島	반도	península	península	semenanjung		halbinsel	penisola	péninsule	yarımadası	полуострове		प्रायद्वीप	คาบสมุทร
stun	使昏迷	眩暈			aturdir	atordoar	setrum	choáng	betäuben	stordimento	paralysant			الصعق		
theoretical	理論的				teórica	teórica	teoritis	huấn	theoretischen	teorica	théoriques	teorik	теоретические	نظري	सैद्धांतिक	
rigid	堅硬的	僵化			rígida	rígida			starren	rigide	rigide	katı	жесткие	جامدة		
undermine	在...下面挖				minar	minar	melemahkan		untergräbt	minare	saper		подорвать	تقويض		
potent	有力的				potente	potente			kraftvoll	potente						
suburban	郊外的	郊區	郊外	교외	suburbana	suburbano	suburban	suburban	vorort		banlieue	banliyö	пригородных	الضواحي		ชานเมือง
conception	觀念	受孕			concepción	conceição	konsepsi		konzeption	concepimento	conception	gebelik	зачатия		धारणा	
municipal	市政的	市政		시영	municipales	municipal	kotamadya		stadtverwaltung	municipale	municipales	belediye	муниципальный	البلدية	नगरपालिका	
innovation	改革	革新	革新	혁신	innovación	inovações	inovasi		innovationen	innovare	innovation	yenilik	инноваций	ابداع	नवाचार	นวัตกรรม
paradox	似非而是的論點	矛盾	パラドックス	역설	paradoja	paradoxo	paradoks		widerspruch	paradosso	paradoxale	paradoks	парадокс	المفارقة	विरोधाभास	
prone	俯伏的				propenso	propensas	tengkurap		neigen	inclini	enclin	eğilimli	подверженных	ميال		
conversion	轉變	轉換	変換	변환	reconversión	conversão	konversi		umwandlung	conversioni	reconversion	dönüştürme	преобразование	تحويل	रूपांतरण	
glacier	冰川	冰川	氷河		glaciar	geleira	gletser	glacier	gletscher	ghiacciai	glaciers	buzul	ледник		हिमनद	
muscular	強壯的	肌肉		근육	musculoso	musculoso	otot		muskulös	muscolare	musculaire	kaslı	мускулистый			กล้าม
garment	衣服	成衣	衣類		prenda				kleidungsstück	indumento	vêtement	giysi	швейной		परिधान	อาภรณ์
inquire	詢問		尋ねる		pregunte		menanyakan			informarsi				للاستفسار		
preference	偏愛	偏好	好み	선호	preferencia	preferência	preferensi		vorlieben	preferenza	préférence	tercih	предпочтения	تفضيل	वरीयता	
backbone	脊椎	主幹	バックボーン					backbone	rückgrat	dorsale	dorsale	omurga			रीढ़	
cosmetics	裝飾品	化妝品		화장품	cosmética	cosmética	kosmetik		kosmetische	cosmetica	cosmétique	kozmetik	косметика	التجميلية		
friction	摩擦	摩擦力	摩擦	마찰	fricciones	atrito	gesekan	friction	reibung	attriti	frictions	sürtünme	трения	الاحتكاك	घर्षण	
outskirts	近郊	郊外	郊外	교외	afueras	periferia			stadtrand	periferia	périphérie			ضواحي		
sob	啜泣	抽泣	sob				tersedu	sob	sob	strappalacrime	sob	acıklı	соб			
rotate	輻狀的	旋轉	回転	회전	rotar	rodar	memutar	xoay	drehung	rotazione	rotation	döndürme	вращение	تناوب	घूर्णन	หมุน
ballot	投票	選票			boleta	escrutínio			wahlgang		scrutin			الاقتراع	बैलट	
complexion	膚色		顔色	피부색	complexión				hautfarbe	carnagione	teint	tenli				
calcium	鈣	鈣	カルシウム	칼슘	calcio	cálcio	kalsium	canxi	kalzium	calcio	calcium	kalsiyum	кальция	كالسيوم	कैल्सियम	แคลเซียม
discomfort	困苦	不適		불편함	molestias	desconforto	ketidaknyamanan		unwohlsein	disagio	gêne	rahatsızlık	дискомфорт		तकलीफ	
legislation	立法	立法	立法	입법	legislación	legislação	legislasi		gesetzgebung	legislazione	législation		законодательство	التشريعات	विधान	
entrepreneur	企業家	創業者	起業	사업가	emprendedor	empreendedor	pengusaha		unternehmer	imprenditore	entrepreneurs	girişimci	предприниматель	مقاول	उद्यमी	
placement	放置	安置	配置	배치	colocación	posicionamento	peletakan		arbeitsvermittlung	collocamento	placement	yerleştirme	размещения	موضع	प्लेसमेंट	
quota	配額	配額	quota		contingente	cota	kuota		quote	contingente	contingent	kota	квот	الحصة	कोटा	จัดสรร
hormone	荷爾蒙	激素	ホルモン	호르몬	hormonas	hormônio	hormon	hormon	hormonen	ormone	hormonaux	hormon	гормоны	هرمون	हार्मोन	ฮอร์โมน
beverage	飲料	飲料	飲み物	음료	bebidas	bebida			getränk	bevanda	boisson	içecek	напитки		पेय	
genre	類型	類型	ジャンル	장르	género	género	genre		genres	generi	genres	tür	жанр	النوع	घराना	แนว
socialism	社會主義	社會主義		사회주의	socialismo	socialismo	sosialisme		sozialismus	socialismo	socialisme	sosyalizm	социализм	الاشتراكية	समाजवाद	สังคมนิยม
symptom	症狀	症狀		증상	síntoma	sintoma	gejala		symptome	sintomi	symptôme	belirti	симптом		लक्षण	อาการ
detain	扣留	扣留	拘留		detienen	detenha			festhalten			gözaltına	задерживать			
suffocate	使窒息				sofocar	sufocar				soffocare	étouffer					
optimism	樂觀主義	樂觀			optimismo	otimismo	optimisme		optimismus	ottimismo	optimiste	iyimserlik	оптимизма	التفاؤل	आशावाद	
judicial	法庭的		司法	사법	judiciales	judiciário	yudisial	judicial	justiz	giudiziario	judiciaire	yargı		قضائية	न्यायिक	ตุลาการ
swarm	羣				enjambre	enxame	kawanan		schwarm	sciame	essaims	sürü	рой	سرب	पड़ेंगे	
density	密度	密度	密度	밀도	densidad	densidade	kepadatan		bevölkerungsdichte	densità	densités	yoğunluk	плотность	كثافة	घनत्व	
customary	習慣的			관습	consuetudinario	habitual	adat		üblich		coutumier		обычного	العرفي	प्रथागत	
definitive	限定詞				definitiva	definitiva	definitif	bum	endgültige	definitivi	définitive		окончательного		निर्णायक	
simplicity	單純	簡潔	シンプル	단순	simplicidad	simplicidade	kesederhanaan		einfache	semplicità	simplicité	sadelik	простота	البساطة	सादगी	
setback	挫折	挫折			revés	revés	kemunduran		rückschlag	contrattempo	revers	gerileme	неудача	نكسة		
disable	使失去能力		無効	비활성화	deshabilitar	desactivar	nonaktifkan	tắt	abschalten	disabilitare	désactivation	etkisiz	отключить	عطل	निष्क्रिय	
reproduce	繁殖			재현	reproducirse	reproduzir	mereproduksi		reproduzieren	riprodursi	reproduire		воспроизвести			
geometry	幾何學	幾何	ジオメトリ	지오메트리	geometría	geometria	geometri		geometrie	geometria	géométrique	geometri	геометрия	الهندسة	ज्यामिती	เรขาคณิต
horizontal	水準線	橫向	水平	수평	horizontales	horizontais	horisontal	ngang	horizontaler	orizzontali	horizontales	yatay	горизонтальные	افقي	आड़ा	
fertilizer	肥料	施肥	肥料	비료	fertilizantes	fertilizantes	pupuk	phân	düngemittel	concime	fertilisants	gübre	удобрений	السماد	उर्वरक	ปุ๋ย
implement	工具			구현	implementar	implementar	terapkan		implementierung	implementare	implémenter	uygulamaya				
supervise	監督				supervisa	supervisionar			beaufsichtigen	supervisionare	superviser					
feeble	微弱的															
rugged	高低不平的	崎嶇			accidentado		kasar		robust	robusti	accidenté	haşin		الوعرة	खुरदरा	
activist	激進主義分子				activista	activista	aktivis	activist	aktivisten	attivisti	militant	eylemci	активист	ناشط		
joyous	快樂的						menggembirakan		freudig	gioioso			радостный			
residential	住宅的	住宅	住宅		residencial	residencial	pemukiman		wohn	residenziali	résidentiel	konut	жилых	سكني	आवासीय	
brochure	小冊子	小冊子	パンフレット	소책자	folleto	folheto	brosur	brochure	prospekt	opuscolo	plaquette	broşür	брошюра	كتيب	ब्रोशर	
coupon	息票		クーポン	쿠폰	cupón	cupom	kupon		gutschein	cedola	coupons	kupon	купон	قسيمة	कूपन	
snore	鼾聲	打鼾	いびき		ronca	ronco	mendengkur	ngáy	schnarchen	russare						
utility	功用	實用	効用	유틸리티	utilidad	utilidade	utilitas		nutzen	utilità	utilitaire		полезность	المنفعة	उपयोगिता	อรรถประโยชน์
installation	安裝	安裝	設置	설치	instalación	montagem	pemasangan		einbau	installazione	montage	kurulum	установка	التركيب	संस्थापन	
prescribe	規定		処方	처방	prescribir	prescrever			vorschreiben	prescrivono	prescrire					
incentive	動機	激勵	インセンティブ	인센티브	incentivo	incentivo	insentif		ansporn	incentivi	incitatif	teşvik	стимулы	الحوافز	प्रोत्साहन	
outing	郊遊	出遊	お出かけ	떴다	fuera	fora	tamasya	outing	ausflug	fuori	sortie	gezmesi	аут	نزهة		
audit	審計	審計	監査		auditoría	auditoria	audit		rechnungsprüfung	audit	vérification	denetleme	аудит	المراجعة		
frantic	狂亂的		frantic		frenética	frenético				frenetico	frénétique			المحموم		
abundance	豐富			풍성한	abundancia	fartura	berlimpah		fülle	abbondanza	abondance	bolluk	изобилие	وفرة	बहुतायत	
literal	逐字的	字面	リテラル		literales	literal	harafiah	literal	wortwörtlich	letterale	littérale		буквально	حرفية	शाब्दिक	
chestnut	栗子	栗			castaño	castanha	chestnut	chestnut	kastanien	castagno	châtaignes	kestane	каштан	الكستناء	शाहबलूत	เกาลัด
criteria	標準	標準	基準	기준	criterios	critérios	kriteria		auswahlkriterien	criteri	critère	kriterleri	критерии	معايير	मापदंड	เกณฑ์
defiance	蔑視	藐視	デファイアンス		desafío	desafio	defiance	defiance	auflehnung	defiance	défiance	defiance	неповиновение			
invaluable	無價的				inestimable	inestimável			wertvolle	inestimabile	inestimables		неоценимую			
lucrative	有利益的				lucrativa	lucrativa			lukrativen	redditizio	lucratif	kârlı				
accordance	一致								übereinstimmung							
mow	草堆		mow				lumbung	mow	mähen	falciare	tondre					
vendor	小販	廠商	ベンダー	벤더	vendedor	vendedor	vendor	nhã	lieferant	venditore	fournisseur	satıcı	продавец	بائع	विक्रेता	
diplomacy	外交	外交	外交	외교	diplomacia	diplomacia	diplomasi		diplomatische	diplomazia	diplomatie	diplomasi	дипломатия	دبلوماسية	कूटनीति	
caterpillar	毛蟲	毛蟲	ケムシ		oruga	lagarta	ulat	caterpillar	raupe	bruco	chenille	tırtıl	гусеница	يرقة	इल्ली	
ideology	思想體係		イデオロギー	이데올로기	ideología	ideologia	ideologi		ideologien	ideologia	idéologie	ideoloji	идеология	ايديولوجية	विचारधारा	อุดมการณ์
skeptical	懷疑論的				escéptica	céptica	skeptis		skeptisch	scettici	sceptiques	şüpheci	скептически			
succession	連續	繼承	承継		sucesiones	sucessão	suksesi		abfolge	successione	successions		наследование	خلافة	उत्तराधिकार	
administer	管理				administre	administrar	kelola		verabreichen	amministrare	administrer					
stride	大步			걸음	stride	stride	stride	stride	schreiten	stride	foulée	stride				
structural	結構的	結構			estructurales	estrutural	struktur		strukturell	strutturale	structurelle	yapısal	структурная	هيكلي	संरचनात्मक	
undergo	遭受						menjalani				subissent					
beneficial	有益的		有益		beneficiosos	benéfica	menguntungkan		vorteilhaft	vantaggiosi	bénéfique				लाभदायक	
mortality	必死的命運	死亡率		사망률	mortalidad	mortalidade			sterblichkeit	mortalità	mortalité		смертность	الوفيات	मृत्यु	
soften	變柔軟	軟化			suavizar	suavizar	melunak			ammorbidire	adoucir		смягчить		मुलायम	
astronomy	天文學	天文	天文学	천문학	astronomía	astronomia	astronomi	astronomy	astronomie	astronomia	astronomie	astronomi	астрономии	فلك	खगोलशास्त्र	ดาราศาสตร์
fascination	令人著迷的事物				fascinación	fascínio		fascination	faszination	fascino	fascination		очарование			
diameter	直徑	直徑	直径	직경	diámetro	diâmetro	diameter		durchmesser	diametro	diamètre	çapı	диаметр	القطر	व्यास	
hearty	誠懇的										copieux		сердечно			
photographic	照相的				fotográfico	fotográfico	fotografi	photographic	fotografischen	fotografica	photographiques		фотографические		फ़ोटोग्राफ़िक	
electrician	電學家	電工			electricista	electricista			elektriker	elettricista	électricien	elektrikçi	электрик	كهربائي	इलेक्ट्रीशियन	
commentary	注釋		解説		comentario	comentário	komentari	commentary	kommentare	commento	commentaire	yorum	комментарий	التعليق		
plow	犁	犁			arar	arado	bajak	cày	pflug	aratro	charrue	saban	плуг	حرث	हल	ไถ
consultation	請教	協商	諮問	협의	consulta	consulta	konsultasi		konsultationen	consultazioni	consultation	danışma	консультация	المشاورات	परामर्श	
liberate	解放				liberar	libertar	memerdekakan		befreien	liberare			освободить			
capability	能力	能力		능력	capacidad	capacidade	kapabilitas	capability	fähigkeit	capacità	capacité			القدرة	काबलियत	
speculate	深思				especula	especular	berspekulasi		spekulieren	speculare	spéculer	spekülasyon	предполагать			
stabilize	使安定			안정화	estabilizado	estabilizar	menstabilkan		stabilisieren	stabilizzare	stabiliser	stabilize	стабилизировать			
harmonica	口琴	口琴	ハーモニカ	하모니카	armónica	harmónica	harmonika	harmonica	mundharmonika	armonica	harmonica	mızıka	гармошка	الهارمونيكا	हार्मोनिका	
rivalry	競爭	競爭			rivalidades	rivalidade	persaingan	rivalry	rivalität	rivalità	rivalité	rekabet	соперничество	التنافس	फंसने	
intake	入口	招收	摂取	섭취	ingesta	ingestão	asupan	intake	einnahme		apport				सेवन	
infectious	有傳染性的	傳染性		전염성	infecciosas	infeccioso	menular		infektiöse	infettive	infectieux	bulaşıcı	инфекционных	معدية	संक्रामक	
recession	後退	衰退		침체	recesión	recessão	resesi	recession	krise	recessione	récession	durgunluk	рецессии	الكساد	मंदी	
linger	逗留				persisten				verweilen	indugiare			задерживаться		पंक्तियाँ	
mar	損毀	mar	mar	mar	mar	mar	mar	mar	mar	mar	mar	mar	мар	مار	मार्च	มาร์
accelerate	加速	加速		가속화	acelere	acelere	akselerasi		beschleunigen	accelera	accélérer	hızlan	ускорить	تسريع		
hemisphere	半球	半球	半球	반구	hemisferio	hemisfério	belahan		hemisphäre	emisfero	hémisphère	yarımküre	полушария		गोलार्ध	
wary	謹慎的				cautelosa	cauteloso			misstrauisch	diffidente		temkinli				
genetics	遺傳學	遺傳學	遺伝	유전자	genética	genética	genetik	genetics	genetik	genetica	génétique	genetik	генетики	الوراثة	आनुवंशिकी	กรรมพันธุ์
odor	氣味		におい	냄새	olor	odor	bau		geruch	odore	odeurs				गंध	
esteem	尊敬				estima	estima			wertschätzung		estime					
amidst	在...當中								inmitten							
indigenous	本土的	土著	先住民	토착	autóctono	indígenas	pribumi		heimisch	indigeni	indigènes	yerli	коренное		स्वदेशी	
ample	大量的				amplia	amplas			reichlich	abbondante	amplement					
serene	寧靜的		穏やか		sereno	sereno	tenteram	serene	heiter	sereno	sereine				निर्मल	
citizenship	國籍	公民權	市民	시민	ciudadanía	cidadania	kewarganegaraan		bürgerrechte	cittadinanza	nationalité	vatandaşlık	гражданство	مواطنة	नागरिकता	พลเมือง
lash	鞭子				lash	chicote	cambukan	lash	lash	frustate	fouet	kırbaç		السوط		
punctual	準時的	準時			puntual	pontualidade			pünktlich	puntuale	ponctuel	dakik				
entitle	給...權利								berechtigen							
fluency	流暢	流利			fluidez	fluência	kefasihan		fließend	scioltezza	fluidité	akıcılık		الطلاقة		
guideline	指導路線	準則	指針	가이드라인	directriz	directriz			richtlinie							
lawmaker	立法者						legislator									
lush	蒼翠繁茂的		ラッシュ		exuberante	exuberante	subur	husky	üppige	lussureggiante	luxuriante	bereketli	пышные	خصبة	आलीशान	สดชื่น
soar	高揚	翱翔					melambung	soar	soar	soar	soar		парить			ทะยาน
infect	傳染				infecta	infectar	menginfeksi		anstecken	infettare	infecter	enfekte	заразить			
compact	緊湊的	協約	コンパクト	컴팩트	compactos	compactos	kompak	nén	kompakte	compatta	compresser	kompakt	компакт	الاتفاق	सघन	
disposable	可任意處理的		使い捨て	일회용	desechables	descartáveis		disposable	verfügbares	monouso	jetables				डिस्पोजेबल	
sturdy	強健的				resistente	robusta	kokoh	sturdy	stabile	robusti	robustes	dayanıklı	крепкая			
pharmacist	藥師	藥劑師	薬剤師	약사	farmacéutico	farmacêutico	apoteker		apotheker	farmacista	pharmacien	eczacı	фармацевт	صيدلي	फार्मासिस्ट	
bias	偏見	偏差	バイアス	편견	parcialidad	viés	bias	bias	verzerrung	pregiudizi	biais		предвзятости	الانحياز	पूर्वाग्रह	อคติ
widower	鰥夫	鰥夫	やもめ		viudo	viúvo	duda		witwer	vedovo	veuf	dul	вдовец		विधुर	หม้าย
authorize	授權	授權	認可	승인	autorizar	autorizar	otorisasi		zulassen	autorizzo	autoriser		разрешить			
carton	硬紙盒	紙箱	カートン		estuche		karton	carton	kartons	cartone	carton	karton	картон	كارتون		
reconcile	使和解	調和			reconciliar	reconciliar	mendamaikan		versöhnung	conciliare	concilier		примирить			
captivity	囚禁				cautiverio	cativeiro	penangkaran		gefangenschaft	cattività	captivité	tutsak	плен			
commodity	農產品		商品	물품	mercancía	mercadoria	komoditi		rohstoff			meta	товар	السلعة	कमोडिटी	
outgoing	外出	卸任	送信	송신	saliente	cessante			ausgehende	uscente	sortant	giden	исходящие	صادرة		
prohibition	禁令	禁止	禁酒	금주법	prohibición	proibições	pelarangan		verbote	divieti	interdiction	yasağı	запрещении	الحظر	निषेध	
aviation	航空	航空	航空	항공	aviación	aviação	penerbangan	aviation	flugverkehr	aviazione	aéronautique	havacılık	авиация	طيران	विमानों	
algebra	代數學	代數		대수	álgebra	álgebra	aljabar		algebra	algebra	algèbre	cebir	алгебра	الجبر	बीजगणित	พีชคณิต
celery	芹菜	芹菜	セロリ		apio	aipo	seledri		sellerie	sedano	céleri	kereviz		الكرفس	अजवाइन	
slum	貧民窟	貧民窟	スラム		tugurios	favela	kumuh		slum	bassifondi	taudis		трущоб			สลัม
trademark	商標	商標	商標	상표권	marca				marke	marchio	marque	marka			ट्रेडमार्क	เครื่องหมายการค้า
orthodox	正統的	東正教			ortodoxo	ortodoxo	ortodoks		orthodoxe	ortodossi	orthodoxe	ortodoks	православной		सनातनी	
thereby	因此								dadurch							
acre	英畝	英畝	エーカー	에이커	hectárea	acre	acre	acre	hektar	acri	hectare		акров	فدان	एकड़	เอเคอร์
dwelling	住處	住宅	住居	거주	vivienda	habitam	hunian			dimorare			жилище			
shiver	顫抖	顫抖	震え		escalofrío	arrepios	menggigil		zittern	brivido	frisson		дрожь			
sympathize	同情				simpatizar		bersimpati		sympathisieren							
delegate	代表	代表			delegada	delegar	delegasi	delegate	delegierten	delegata	délégués	delege	делегат	مندوب	प्रतिनिधि	ตัวแทน
directive	指導的	指令	ディレクティブ	지시	directiva	directiva	direktif		direktive	direttiva	directive	yönergesi	директива	توجيه		
thermometer	溫度計	溫度計		온도계	termómetro	termómetro	termometer		thermometer	termometro	thermomètre	termometre	термометр		थर्मामीटर	เทอร์โมมิเตอร์
walnut	胡桃	核桃	くるみ	호두	nogal	nogueira	kenari		walnuss	noce	noyer	ceviz	орех	الجوز	अखरोट	
adolescent	青春期的	青少年		사춘기	adolescente	adolescente			jugendlicher	adolescente	adolescent	ergen	подросток	المراهق		
spokesman	發言人	發言人	スポークスマン	대변인	vocero		jurubicara	spokesman	sprechers	portavoce		sözcüsü			प्रवक्ता	โฆษก
unfold	展開								entfaltet				разворачиваться	تتكشف		
apt	有...傾向的		apt	apt	apto	apto	apt	apt	apt	apt	apt	apt	apt		अपार्टमेंट	
deprive	剝奪			박탈	privar	privar			berauben	privare	priver		лишить	تحرم		กีดกัน
ragged	衣衫襤褸的							ragged	ragged	ragged	ragged	düzensiz				
surplus	剩餘	剩餘		잉여	excedente	excedente	surplus		überschüssige	avanzo	excédentaires	fazlası	избыток	فائض		
accessible	易接近的			접근	accesibles	acessível	diakses		zugänglich	accessibile	accessibles	ulaşılabilir	доступный			
doctrine	教條	原則	教義	교리	doctrina	doutrina	doktrin		lehre	dottrina	doctrine	doktrini	доктрина	المبدا		ลัทธิ
oversee	向下看				supervisar	supervisionar			beaufsichtigen	supervisionare	superviser	nezaret				
stimulate	刺激	刺激			estimula	estimular	menstimulasi		stimulieren	stimolare	stimuler		стимулировать	تحفيز		
nucleus	核心	核	原子核		núcleos	núcleo	inti		kern	nucleo	noyau	çekirdek	ядро	النواة	केंद्रक	
upward	向上的				ascendente	ascendente	upward	nét	aufwärts							
predecessor	前任	前身	前身		predecesor	antecessora	pendahulu		vorgänger	predecessore	prédécesseur		предшественника	السلف	पूर्ववर्ती	
mischievous	淘氣的	淘氣	いたずら	장난꾸러기	traviesa	malicioso	nakal		boshaft	malizioso	espiègle	haylaz	озорной		शरारती	
disclosure	揭發	披露	開示		revelación	divulgação	pengungkapan		offenlegung	divulgazione	divulgation	ifşa	раскрытие	الكشف	प्रकटीकरण	
spur	馬刺		拍車				memacu	spur	spur	sperone						กระตุ้น
reptile	爬行動物	爬蟲類	爬虫類	파충류	reptiles	réptil	reptil		reptil	rettili	reptiles	sürüngenler	рептилия	الزواحف		
copyright	版權	版權		저작권자	derechos	copyright	copyright		urheberrechte	copyright	copyright	telif	copyright		स्वत्वाधिकार	ลิขสิทธิ์
glide	滑動	滑翔	グライド	글라이드	planeo	planar	meluncur		gleiten	planare	glisse					
migration	移民	移徙	移行		migración	migração	migrasi		wanderung	migrazione	émigration	göç	миграции	هجرة	प्रवास	
orient	東方	東方	オリエント	오리엔트	oriente	oriente	orient	orient	orient	oriente	orienter	doğu	orient	الشرق	प्राची	
innovative	革新的	創新	革新		innovadora	inovadores	inovatif		innovativ	innovativa	novatrices	yenilikçi	новаторский	مبتكر	नवीन	
imposing	令人難忘的		課す		imponente	impondo	memaksakan		imposanten	imponente	imposer	heybetli	навязать	فرض		
meditate	想	打坐	瞑想	명상	meditar	meditar	renungkan		meditieren	meditare	méditer					สมาธิ
viewer	觀察者		ビューア	시청자	espectador	visualizador	penampil		zuschauer	visore	afficheur	gösterici		المشاهد	दर्शक	
consensus	合意	共識	合意		consenso	consenso	konsensus	consensus	einvernehmen	consensi	consensus	uzlaşma	консенсус	الاجماع	सर्वसम्मति	
widespread	充分伸展的	廣泛		광범위한	extendido	difundido			verbreitete	diffuse		yaygın			फैली	
contradict	反駁				contradice	contradizer	bertentangan		widersprechen	contraddice	contredit		противоречить		खण्डन	
quake	顫抖			퀘이크	temblor		gempa		beben		tremblement	deprem			भूकंप	
auditorium	聽衆席	禮堂	講堂	오디토리움	auditorio	auditório	auditorium		saal	auditorium	auditorium		аудитория			
intrigue	陰謀				intriga	intriga	intrik		intrigen	intrigo	intrigues	entrika	интриги		रचने	
sibling	兄弟			형제자매			saudara		geschwister	parentela	frère	kardeş	брата	الشقيق	सहोदर	
concession	特許	特許		양보	concesiones	concessão	konsesi		zugeständnis	concessione	concession	taviz	концессии	امتياز	रियायत	
dormitory	宿舍	寢室	学寮	기숙사	dormitorio	dormitório	asrama		wohnheim	camerata	dortoirs	yurt	общежитие	مهجع	शयनागार	หอพัก
honorary	榮譽的	名譽		명예	honorario	honorário			ehrenmitglied	onorario	honoraire	fahri	почетный	فخري	मानद	
nutrition	營養	營養	栄養	영양	nutrición	alimentação	nutrisi		nahrung	nutrizione	alimentation	beslenme	питания	تغذية	पोषण	โภชนาการ
proclaim	宣布				proclaman	proclamar			verkünden	proclamare	proclamer			نعلن		
endorsement	支持	背書	裏書	지지	aval		dukungan		billigung				одобрение		समर्थन	
complexity	複雜	複雜		복잡도	complejidad	complexidade	kerumitan		komplexität	complessità	complexité	karmaşıklık	сложности	التعقيد	जटिलता	
tiresome	累人的				tedioso	cansativa	melelahkan		ermüdend		fatiguant	yorucu				
indifference	不重視	冷漠	無関心	무관심	indiferencia	indiferença	ketidakpedulian		gleichgültigkeit	indifferenza	indifférence	kayıtsızlık	безразличие	اللامبالاة	उदासीनता	
resistant	抵抗者			내수	resistente	resistente			resistent	resistente	résistante	dirençli				ดื้อยา
slang	俚語	俗語	俗語		jerga	gíria	slang	lóng	umgangssprachlich	slang	argot	argo	сленг	العامية	कठबोली	สแลง
airway	空中航線	呼吸道			airways		airway	airway	atemwege	airways		havayolu				
checkup	審查				chequeo		pemeriksaan									
endeavor	努力				empeño			tr	bemühung					المسعى		
inflict	施以				infligir	infligir			zufügen	infliggere	infliger					
mandate	命令		委任	위임통치령	mandato	mandato	mandat		mandat	mandato	mandat		мандат	الولاية	आदेश	อาณัติ
cram	塞滿		詰め込み		cram	enfiar		cram	cram	cram	cram	cram	крам	حشر		
conservation	保護	養護	保全	보존	conservación	conservação	konservasi		erhaltung	conservazione	préservation	koruma	сохранение	الحفظ	संरक्षण	อนุรักษ์
outlook	觀點	展望	outlook	전망	perspectivas	perspectivas	outlook	outlook	perspektiven	prospettive	perspectives	görünüm	перспективы	توقعات	आउटलुक	
veto	否決權	否決權		거부권	vetar	vetar	veto		vetorecht	veto	véto	veto	вето	النقض	वीटो	
downward	向下的			아래로	descendente				rückläufige							
outright	率直的															
stature	身材				estatura	estatura			körpergröße	statura	stature					
vibration	振動	振動	振動	진동	vibraciones	vibração	getaran	rung	schwingungen	vibrazioni	vibrations	titreşim	вибрации	الاهتزاز	कंपन	
equity	公平	股權	エクイティ		equidad	equidade	ekuitas	equity	gerechtigkeit	equità	égalité	sermaye	равенство	الانصاف	इक्विटी	
sculptor	雕刻家		彫刻	조각가	escultor	escultor	pematung		bildhauer	scultore	sculpteur	heykeltıraş	скульптор	النحات		
sharpen	使尖銳			선명하게	afilar	nitidez	ketajaman		schärfe	affilare	netteté		заточить	شحذ	सुस्पष्ट	
cosmetic	化妝品	化妝品		화장품	cosmética	cosmética	kosmetik		kosmetischen	cosmetica	cosmétique	estetik	косметических	التجميلية		
induce	引誘	誘發			inducir	induzir	menginduksi		hervorrufen	indurre	induire		побудить			
analogy	相似	類比	類推		analogía	analogia	analogi		analog	analogia	analogie	benzetme	аналогии		सादृश्य	
nominee	被提名者		ノミネート		nominado	nomeada			nominierung		nominée					
concede	承認								einräumen		concède					
grapefruit	葡萄軸	柚子	グレープフルーツ		pomelo	toranja	jeruk	bưởi	grapefruit	pompelmo	pamplemousses	greyfurt			अंगूरी	
hierarchy	等級製度	等級	ヒエラルキー	계층	jerarquías	hierarquia	hierarki		hierarchie	gerarchie	hiérarchie	hiyerarşi	иерархии		पदानुक्रम	
trait	特徵	特質	形質		rasgo	traço	sifat		merkmal		trait					
undertake	試圖					empreender				intraprendono						
variation	變更	變更	バリエーション	변동	variación	variação	variasi		variation	variazione	variations	varyasyon	вариации	التباين	विभिन्नता	แปรผัน
latitude	緯度	緯度	緯度	위도	latitud	latitude	lintang		breitengrad	latitudine	latitudes	enlem	широты		शर	
attain	達到															
dubious	可疑的				dudosa	duvidoso	meragukan		zweifelhaft	dubbia	douteux		сомнительно		संदिग्ध	
mammal	哺乳動物	哺乳動物	哺乳類		mamífero	mamífero	mamalia		säugetiere	mammifero	mammifère	memeli	млекопитающих	ثديي	स्तनधारी	
explicit	詳述的	明示	明示	명시	explícita	explícita	eksplisit	dâm	expliziten	esplicite	explicite			صريح	सुस्पष्ट	
dual	雙重的	雙重	デュアル	듀얼	dual	dupla	dual	kép	doppelte	dual	double		двойного		डुअल	
exclude	除外	排除	除外	제외	excluir	excluir	dikecualikan		ausschluss	esclude	exclure	hariç	исключить	استثناء		
consecutive	連續的	連續		연속	consecutivas	consecutivas	berturut		aufeinanderfolgende	consecutivo	consécutifs	ardışık	последовательно	متتالية	लगातार	
wither	使凋謝				marchitarse		layu			appassire				تذبل		
wholesale	批發	批發	卸売	도매	mayorista	atacado	grosir	sỉ	großhandel	ingrosso	gros	toptan	оптом	جملة	थोक	ขายส่ง
vocation	職業				vocación	vocação			berufung	vocazione	vocations	meslek	призвание			
wharf	碼頭	碼頭	埠頭	선착장	muelle	cais	dermaga		wharf	pontile	quai	wharf				
complication	複雜化	併發症	合併症	합병증	complicación	complicações	komplikasi		komplikation	complicazione	complications	komplikasyon	осложнения	التعقيد		
recipient	領受的	收件人	宛先	수신자	beneficiario	beneficiário	penerima		begünstigte	beneficiario	destinataire	alıcı	получатель	المتلقي	प्राप्तकर्ता	ผู้รับ
forthcoming	即將來臨的								bevorstehende				предстоящей			
seagull	鷗	海鷗	かもめ	갈매기	gaviota	gaivota		mòng	möwe	gabbiano	mouette	martı	чайка	النورس	सीगल	นางนวล
erect	直立的				erecto	erguer			aufrecht	erigere	ériger		воздвигнуть	منتصب	फक़त	
persist	堅持				persisten	persistir			fortbestehen	persistere	persister				अड़	
startle	驚愕							startle								
faction	小派係	派系	派閥		facción	facção	faksi		gruppierung	fazione	faction		фракции	فصيل	गुट	
fragrant	芬香的	芬芳			fragante	cheirosa	harum	thơm	duftenden	profumata	parfumées	kokulu	ароматные	معطر	सुगंधित	
aesthetic	美學的	美學		미학	estético	estético	estetika	aesthetic	ästhetik	estetica	esthétique	estetik	эстетических	الجمالية		
directory	目錄		ディレクトリ	디렉토리	directorio	pasta	direktori	directory	verzeichnis	cartella	annuaire	dizin	каталог	دليل	निर्देशिका	
wrinkle	皺紋	皺		주름	arruga	rugas	kerut	nhăn		rughe	ride			التجاعيد		
compel	強迫				obligue				erzwingen		contraindre					
commute	交換		通勤	통근					pendeln				добираться		भ्रमण	
revival	複興	復興	リバイバル		renacimiento	renascimento	kebangkitan	revival	belebung	rinascita	renouveau	diriliş	оживление		पुनरुद्धार	ฟื้นฟู
specialize	使特殊化						mengkhususkan		spezialisieren		spécialiser		специализируются			
proverb	諺語	諺語	ことわざ	속담	proverbio	provérbio	peribahasa		sprichwort	proverbio	proverbe	atasözü	пословица	المثل	कहावत	สุภาษิต
contemplate	注視				contemplar	contemplar	merenungkan		betrachten	contemplare	contempler					พิจารณา
outward	向外的	外向	外側					outward	abflüsse			dışa				
cognitive	認知的	認知	認知	인지	cognitiva	cognitiva	kognitif	cognitive	kognitiven	cognitiva	cognitifs	bilişsel	когнитивные	المعرفية	संज्ञानात्मक	
gloom	憂鬱				penumbra		murung	gloom	finsternis	malinconia			мрак			
yearn	渴望				anhelan	anseiam										
flake	小薄片	flake			flake	flake	flake		flake	fiocchi	flocon	flake			फ्लेक	
acquisition	獲得	購置	買収	습득	adquisición	aquisição	akuisisi		übernahme	acquisizioni	acquisition	edinme	приобретения	اكتساب	अधिग्रहण	
veterinarian	獸醫	獸醫	獣医		veterinaria	veterinária			tierarzt	veterinario	vétérinaire	veteriner	ветеринар	بيطري		สัตวแพทย์
likelihood	可能	可能性			probabilidad	probabilidade			wahrscheinlichkeit	probabilità	vraisemblance		вероятность			
coastline	海岸線	海岸線	海岸線		litoral	litoral		coastline	küste		côte		береговая		तटरेखा	
glare	閃耀光		グレア	섬광	resplandor		silau		blendung	bagliore	éblouissement		блики		चकाचौंध	
ornament	裝飾	裝飾品		장식	adorno	enfeite	hiasan	ornament	ornament	ornamento	ornement		украшение	حلية		
scrutiny	細看		精査		escrutinio	escrutínio								تدقيق		
arouse	喚醒								erregen							
abundant	豐富的	豐富	豊富	풍부한	abundante	abundante	berlimpah		reichlich	abbondante	abondance			وفرة		
nurture	養育	培育			crianza	nutri	pelihara		pflegen							
landslide	山崩	山崩	地すべり		aplastante	deslizamento	longsor		erdrutsch	frana	écrasante		оползней		भूस्खलन	
superiority	優越	優越感		우월한	superioridad	superioridade	keunggulan		überlegenheit	superiorità	supériorité	üstünlük	превосходство	التفوق	श्रेष्ठता	
hover	盤旋	盤旋		호버	flotar	pairar	melayang		schweben	hover	hover	hover		تحوم	होवर	
cultivate	培養	培育	耕す		cultivar	cultivar	memupuk		pflegen	coltiva	cultiver		культивировать			ฝึกฝน
forsake	放棄															
deficit	赤字	赤字	赤字		déficit	déficit	defisit		defizit	disavanzo	déficitaire	açığı	дефицит	العجز		
stimulation	刺激	刺激		자극	estímulo	estímulo	rangsangan		belebung	stimoli	stimulation		стимуляции	التحفيز	उत्तेजनाओं	
liter	公升	公升	リットル	리터	litro	litro	liter	lít	litern	litro	litre	litre	литр	لتر	लीनियर	ลิตร
realization	實現	實現	実現	깨달음	realización	realização	direalisasikan		verwirklichung	realizzazione	réalisation	idrak	реализация			ตระหนัก
exceed	超過		上回る		exceda	excedem	melebihi		übertreffen	superare	dépassent		превышать			
modify	修正	變更	編集	수정	modificar	modificar	modifikasi		ändern	modifica	modifiez	modifiye	изменить	تعديل	सुधारें	แก้ไข
psychiatry	精神病學			정신의학	psiquiatría	psiquiatria	psikiatri		psychiatrie	psichiatria	psychiatrie	psikiyatri	психиатрии			จิตเวชศาสตร์
adaptation	適應	適應	適応	적응	adaptación	adaptação	adaptasi	adaptation	anpassung	adeguamento	adaptation	adaptasyon	адаптация	التكيف	अनुकूलन	ดัดแปลง
robust	健康的	強健			robusta	robusta			robustheit	robusti	robustesse	sağlam			सुदृढ़	
pebble	小圓石	鵝卵石	小石				kerikil	pebble	pebble	sassolino	cailloux	çakıl		حصاة	कंकड़	กรวด
reside	住				residir	residem				risiedono	résider		проживать	يقيمون		
novice	新手		初心者	초보	principiante	novato	pemula	novice	neuling	novizio	novices	acemi			नौसिखिया	สามเณร
pedestrian	行人	行人		보행자	peatones	pedestres	pedestrian		fußgängerzone	pedoni	piéton	yaya	пешеходов		पैदल	
bureaucracy	官僚	官僚		관료제	burocracia	burocracia	birokrasi		bürokratische	burocrazia	bureaucratie	bürokrasi	бюрократии	بيروقراطية	अफसरशाही	
nominate	提名			지명	designar	indico	mencalonkan		benennen		désigner		назначить		मनोनीत	
wholesome	有益健康的								gesunde			erdemli				
overtake	趕上		追い越し		adelantar	ultrapasse	menyalip		überholen	sorpasso						คร่า
continuity	連續性	持續性	連続	연속성	continuidad	continuidade	kontinuitas	continuity	kontinuität	continuità	continuité	devamlılık	непрерывность	استمرارية	निरंतरता	
soothe	緩和				calmar					lenire						
liner	班機		ライナー	라이너		forro	liner		liner		doublure		лайнер		लाइनर	
scorn	輕蔑	鄙視			desprecio	escárnio	cemoohan		verachten	disprezzo	mépris		презрение	ازدراء		
staple	主要產物	裝訂	主食		grapas	descontínuas	staples		heften	fiocco	discontinues				स्टेपल	
articulate	發音清晰的				articulado	articular	mengartikulasikan		artikulieren	articolare	articuler		сформулировать			
molecule	分子	分子	分子	분자	molécula	molécula	molekul		moleküle	molecola	molécule	molekül	молекулы	جزيء	परमाणु	โมเลกุล
stutter	口喫	口吃			tartamudeo		gagap		stottern	balbettare	bégaiement					
prospective	預期的				prospectiva				potenziellen		prospectif	müstakbel	перспективный	المرتقب		
disapprove	不贊成				desaprueba	desaprova					désapprouve					
remainder	剩餘物		剰余	나머지		restante	sisa		restliche	rimanente			остаток		शेष	
sanitation	衛生	衛生		위생	saneamiento	saneamento	sanitasi		abwasserentsorgung		hygiène		санитарии		स्वच्छता	สุขาภิบาล
dazzle	眼花				deslumbrar	deslumbrar		blend	blenden	dazzle	éblouir				चकाचौंध	
endorse	支持	背書		지지하기			dukung						одобрить			
subsequent	後來的			후속	posterior	subsequentes			nachträgliche	successivi			последующие			
thriller	使人激動的東西		スリラー	스릴러	thriller	suspense	thriller	thriller	krimi	thriller	suspense	gerilim	триллер		थ्रिलर	
occurrence	發生		発生	발생	ocurrencia	ocorrência	kejadian		ereignis	occorrenza	occurrence			الحدوث		
airtight	氣密的				hermético	hermético			wasserdicht	inattaccabile	hermétique		железное			
calculator	計算者		電卓	계산기	calculadora	calculadora	kalkulator		rechner	calcolatore	calculatrice		калькулятор	حاسبة	गणक	
chirp	喳喳聲	chirp					kicauan									
discard	丟棄	丟棄	破棄	삭제	descarte	rejeitar		bỏ	entsorgen	scarta	jeter		сбросить	اهمل	छोड़ें	ละทิ้ง
hijack	搶劫	劫持	ハイジャック	납치			membajak		entführen	dirottamento	détournement		угнать			
heterosexual	異性的	異性	異性愛者		heterosexuales	heterossexual	heteroseksual	heterosexual	heterosexuellen	eterosessuale	hétéro	heteroseksüel	гетеросексуальных			
irritate	激怒				irritar	irritar			reizen	irritare	irriter					
format	開本	格式	フォーマット	형식	formato	formato	format	format	formatieren	formato	formater	biçim	формат	نسق	फार्मेट	ฟอร์แมต
minimize	將...減到最		最小限	최소화하기	minimización	minimizar	meminimalkan		minimierung	minimizzare	réduire	minimize	минимизировать	تقليل		ย่อ
astronomer	天文學家	天文學家		천문학자	astrónomo	astrónomo	astronom		astronom	astronomo	astronome	astronom	астроном	الفلكي		ดาราศาสตร์
selective	選擇的				selectivas	selectivo	selektif	selective	selektiven	selettivi	sélectif	seçici	избирательный	انتقائي	चयनात्मक	
incorporate	合並的				incorporar	incorporar				incorporare	incorporer				चरितार्थ	
ascend	上升				ascender	ascender			aufsteigen	ascendere		yükselirler				
ecosystem	生態係統		生態系	생태계	ecosistemas	ecossistema	ekosistem		ökosysteme	ecosistema	écosystèmes	ekosistem	экосистем			
mimic	模仿的		真似	흉내	imitar	imitar		mimic	imitieren	imitare	imiter		имитировать			
reinforce	加強		補強		reforzar	reforçar			verstärken	rinforzare	renforce	takviye	усилить			
ozone	新鮮的空氣	臭氧	オゾン		ozono	ozono	ozon	ozone	ozon	ozono	ozone	ozon	озона	الاوزون	ओजोन	
amid	在其間								inmitten							
dispense	分發				prescindir				verzichten							
loudspeaker	擴音器	揚聲器	スピーカー	스피커	altavoz		loudspeaker		lautsprecher	altoparlante	enceintes	hoparlör	громкоговоритель		लाउडस्पीकर	
arithmetic	算術	算術	算術	산술	aritmética	aritmética	aritmetik		arithmetik	aritmetica	arithmétique	aritmetik	арифметика	الحساب	गणित	คณิต
interval	間隔	區間	間隔	구간	intervalo	intervalo	interval		abstand	intervallo	intervalle	aralık	интервал		अंतराल	
subscription	捐獻	認購	引受け	구독	suscripciones	subscrição	berlangganan		abonnement	abbonamento	souscription	üyelik	подписка	الاشتراك	सब्सक्रिप्शन	
conserve	蜜餞			아껴	conservar	conservar			bewahren	conserva						ถนอม
motherhood	母道	母性	母性		maternidad	maternidade	keibuan		mutterschaft	maternità	maternité	annelik	материнство	الامومة	मातृत्व	
perch	棲木		パーチ		perca	poleiro	bertengger	perch	barsch	trespolo	perches		окунь	بيرش	पर्च	
curriculum	課程	課程	カリキュラム	커리큘럼	currículo	currículo	kurikulum		lehrplan	curricolo		müfredat		منهج		หลักสูตร
plural	複數	多元	複数	복수형	plural	plural	jamak		mehrzahl	plurale	pluriel	çoğul	множественное	جمع	बहुवचन	พหูพจน์
petroleum	石油	石油			petroleo	petróleo	petroleum		erdöl	petrolio	pétrole	petrol	нефти	النفط	पेट्रोलियम	
spacious	廣大的	寬敞		넓은	amplias	espaçosas	luas		geräumig	spaziosa	spacieux	ferah	просторные	فسيح		
confine	限製							confine			confiner					
exaggeration	誇張	誇張	誇張	과장	exageración	exagero	berlebihan		übertrieben	esagerazione	exagération	abartma	преувеличение	مبالغة		
graze	喫草	放牧	放牧		pastar	pastar	merumput			pascolare	paître				खाए	ถาก
overhear	無意中聽到															
ripple	漣波	漣漪	リップル	리플		ondulação	riak	ripple	ripple	ripple	ripple	dalgalanma	рябь	موجي	तरंग	สะท้าน
boycott	聯合抵製	抵制	ボイコット	보이콧	boicot	boicotar	boikot		boykott	boicottaggio	boycottage	boykot	бойкот	مقاطعة	बहिष्कार	
obstinate	倔強的				obstinada	obstinada			stur	ostinata	obstiné	inatçı				
premise	前提	前提		전제	premisa	premissa	premis		voraussetzung	premessa	prémisse	öncül			आधार	
inning	一局	客棧	イニング	여관	posada	estalagem	inning	inn	inning	inning	inn	inn	инн	نزل		
irritable	易怒的			과민성	irritable	irritável			gereizt	irritabilità	irritable					
encyclopedia	百科全書	百科全書		대백과사전	enciclopedia	enciclopédia	ensiklopedi		lexikon	enciclopedia	encyclopédie	ansiklopedi	энциклопедия	موسوعة	ज्ञानकोष	สารานุกรม
stationary	不動的	文具	停滞		inmóvil	estacionário		stationary	stationäre		stationnaires		стационарных			
compute	計算			계산	calcula	calcular		tính	errechnen	calcola	calculer	hesapla	вычислить	احسب		
stereotype	鉛版				estereotipo	estereótipo	stereotip		stereotypen	stereotipi	stéréotype	basmakalıp	стереотип	نمطية		
sustainable	足可支撐的				sostenible	sustentável	berkelanjutan		nachhaltig	sostenibile	durable	sürdürülebilir	устойчивый	مستدامة	चिरस्थायी	ยั่งยืน
spectator	觀衆				espectador	espectador	penonton	spectator	zuschauer	spettatore	spectateur	seyirci			दर्शक	
thereafter	其後															
supplement	補充物	補充		보충제	suplementos	suplementos	tambahan		nachtrag	supplemento	suppléments	takviyesi	дополнение	الملحق	अनुपूरक	เสริม
withhold	使停止				retener	reter			zurückzuhalten							
aspire	渴望	嚮往			aspiran	aspirar	aspire	aspire	streben	aspirare	aspirent		стремимся	تطمح		
chore	零工										corvées	angarya				
monetary	貨幣的	貨幣			monetario	monetários	moneter		geldpolitik	monetaria	monétaire	parasal	денежная		मौद्रिक	
waterproof	防水材料	防水	防水	방수	impermeables		waterproof		wasserdicht	impermeabile	imperméable					
ponder	沉思				reflexionar	ponderar	renungkan		nachdenken	rifletti						ไตร่ตรอง
gallop	疾馳		ギャロップ	질주	galope	galope	gajih		galopp	galoppo	galop	dörtnala	галопом			
prolong	延長				prolongar	prolongar			verlängern	prolungare	prolonger		продлить			
fahrenheit	華氏溫度計的	華氏	華氏	화씨	fahrenheit	fahrenheit	fahrenheit	fahrenheit	fahrenheit	fahrenheit	fahrenheit	fahrenheit		فهرنهايت	फ़ारेनहाइट	ฟาเรนไฮต์
variable	易變的事物	變數	変数	변광성	variables	variável	variabel	biến	variabler	variabile	variables	değişken	переменная	المتغير	चर	ตัวแปร
abrupt	突然的			갑작스러운	abrupta	abrupta			abrupte	brusca	abrupte		резкое			
celsius	攝氏的	攝氏	摂氏	섭씨	centígrados	celsius	celcius	celsius	celsius	celsius	celsius	celsius	цельсия		सेल्सियस	
cater	提供飲食及服務				atender			cater								
contend	奮鬥															
excel	勝過	excel	エクセル	엑셀	sobresalir	excel	excel	excel	übertreffen	excel	excelle	excel	excel	excel		
facilitate	使容易				facilitan	facilitem	memfasilitasi		erleichtert	facilitare	faciliter	kolaylaştırmak		تيسر	सुकर	
vigorous	精力充沛的				vigorosa	vigorosa		vigorous	kraftvoll	vigorosa	vigoureux		энергичные			
folklore	民俗學	民俗	伝承	민속	folclore	folclore		folklore	volksmusik	folclore	folklorique	folklor	фольклор	الفولكلور	लोकगीत	
courteous	彬彬有禮			예의	cortés	cortês	sopan		höflichkeit	cortese	courtois					
detergent	清潔劑	洗滌劑	洗剤	세제	detergentes	detergentes	deterjen		reinigungsmittel	detersivo	détergent	deterjan		منظف	डिटर्जेंट	
chimpanzee	黑猩猩	黑猩猩	チンパンジー	침팬지	chimpancé	chimpanzés	simpanse		schimpansen	scimpanzé	chimpanzés	şempanze	шимпанзе	الشمبانزي	चिंपैंजी	
ethic	道德規範						etika	ethic	ethik							
integration	綜合	融合	統合	통합	integración	integração	integrasi		eingliederung	integrazione	intégration	bütünleşme	интеграции	الاندماج	एकीकरण	
refreshment	點心				refresco	refresco	penyegaran			rinfresco	rafraîchissement			المرطبات	जलपान	
exert	發揮						mengerahkan									
purify	變純淨	純化	浄化	정화	purificar	purificar	memurnikan		reinigen	purificare	purifier			تنقية	निखार	ขัดเกลา
vibrate	振動			진동	vibrar	vibrar	getar	rung	vibrieren	vibrare	vibrer	titreşim	вибрацию		हिलना	สั่น
lofty	高的	崇高						lofty							बुलंद	
crutch	拐杖	拐杖	松葉杖		muleta	muleta		nạng	krücke	stampella	béquilles		костыль	عكاز		
rigorous	嚴厲的	嚴格		엄격한	rigurosas	rigorosa			rigoros	rigore	rigoureuse		строгого		कठोर	
symmetry	對稱	對稱	対称	대칭	simetría	simetria	simetri		symmetrie	simmetria	symétrique	simetri	симметрия	التناسق	सममिति	สมมาตร
hurdle	障礙				obstáculo	obstáculo			hürde	ostacolo						
align	排列	對齊		정렬	alinearse	alinhar	ratakan	dóng	ausrichtung	allinea	aligner	hizaya	выравнивание	مواءمة	पंक्तिबद्ध	
subordinate	屬下	從屬			subordinado	subordinado	bawahan	subordinate	untergebenen	subordinazione	subalterne		нижестоящих	تابعة	अधीनस्थ	
archaeology	考古學	考古學	考古学	고고학	arqueología	arqueologia	arkeologi		archäologie	archeologia	archéologie	arkeoloji	археологии		पुरातत्व	โบราณคดี
compulsory	被強製的	強制	強制		obligatoriedad	obrigatório	wajib		obligatorische	obbligatori	obligatoire	zorunlu	обязательное	الالزامية	अनिवार्य	
vapor	汽	蒸氣	蒸気	증기	vapores	vapor	uap		dampf	vapore	vapeurs	buhar	пар	بخار	वाष्प	
lavish	大方的				lujosa				aufwendige	sontuoso	somptueux	savurgan		الفخمة		
sovereignty	主權	主權	主権	주권	soberanía	soberania	kedaulatan		souveränität	sovranità	souveraineté	egemenlik	суверенитет	السيادة	संप्रभुता	
assert	主張	斷言	assert		afirmar	afirmar	menegaskan		durchsetzen	affermare	affirmer					
splendor	光輝	風采			esplendor	esplendor	kemegahan	splendor	pracht	splendore	splendeur		великолепие			
fiscal	財政的	財政			fiscal	fiscal	fiskal		steuer	fiscale		mali			फिस्कल	
census	戶口普查	人口普查	国勢調査	인구조사	censo	recenseamento	sensus	census	zensus	censimento	recensements		переписи	التعداد	जनगणना	
shriek	尖銳的響聲		悲鳴			berro	jeritan						вопль			
rhetoric	修辭	言論		수사학	retórica	retórica	retorika		rhetorik	retorica	rhétorique	söylem	риторики		बयानबाजी	
mobilize	動員	動員			movilizar	mobilizar	memobilisasi		mobilisierung	mobilitare	mobiliser		мобилизовать			
framework	結構	框架		프레임워크	framework	enquadramento	kerangka	framework	rahmenprogramm	framework	cadre	çerçeve	рамки	اطار	फ्रेमवर्क	
respective	分別的				respectivo	respectivo			jeweilige	rispettiva	respectifs				संबंधित	
pickpocket	扒手	扒手	スリ	소매치기	carterista		pencopet	móc	taschendieb	borseggiatore	pickpocket	yankesici				
realism	寫實主義	現實主義	リアリズム	현실주의	realismo	realismo	realisme	realism	realismus	realismo	réaliste	gerçekçilik	реализм	الواقعية	यथार्थवाद	
textile	紡織品	紡織	繊維	직물	textil	têxteis	tekstil	dệt	textil	tessili	textiles	tekstil	текстильной	النسيج	वस्त्र	
recreational	消遣的			레크리에이션	recreativas	recreativas	rekreasi			ricreativo	récréatif			الترويحية		นันทนาการ
deem	認為															
poultry	家禽	禽		가금류	aves	aves	unggas		geflügel	pollame	volailles	kümes		الدواجن	मुर्गीपालन	
provision	錢和設備		支給		provisión	disposição	rezeki		vorschrift	accantonamento	disposition	rızık			रोज़ी	ชีพ
theology	神學	神學	神学	신학	teología	teologia	teologi		theologische	teologia	théologique	teoloji	теологии	اللاهوت	धर्मशास्त्र	
nourishment	滋養品	營養								nutrimento						
hamper	食籃				cesto				behindern							
provisional	暫時的				provisionales	provisório			vorläufiger	provvisorio	provisoire	geçici		مؤقتا	अस्थायी	
tangle	纏結		タングル		maraña	emaranhado	kusut		gewirr	groviglio	enchevêtrement			تشابك		
pastime	消遣		余暇		pasatiempo				zeitvertreib	passatempo					तमाशा	
diagnose	診斷			진단	diagnosticar	diagnosticar	mendiagnosis		diagnostizieren	diagnosticare	diagnostiquer		диагностировать			วินิจฉัย
noticeable	顯而易見的				perceptible	perceptível			spürbar		notable		заметно	ملحوظ		
firecracker	爆竹	鞭炮	爆竹	폭죽	petardo	bombinha	petasan		kracher	petardo	pétard		фейерверк		पटाखा	ประทัด
digestion	消化力	消化	消化	소화	digestión	digestão	pencernaan		verdauung	digestione	digestion	sindirim	пищеварение	الهضم	पाचन	
slump	暴跌		スランプ	슬럼프			merosot		einbruch			düşüş	спад			ตกต่ำ
overflow	溢值	溢位		오버플로	desbordamiento	estouro	meluap	tràn	überlaufen	esubero	débordement	taşması	переполнение	فيض	अतिप्रवाह	ล้น
pimple	丘疹						jerawat	mụn				sivilce			मुंहासे	สิว
deduct	扣除	扣除			deducir	deduzir	dikurangi		abziehen		déduire		вычесть			
radish	小蘿卜	蘿蔔	大根		rábanos	rabanete	lobak		radieschen	ravanello	radis	turp		الفجل	मूली	
violinist	小提琴演奏者		ヴァイオリン	바이올리니스트	violinista	violinista		violinist	geiger	violinista	violoniste	keman	скрипач			
optional	可選擇的		オプション		opcionales	facultativa	opsional		optionale	opzionale	optionnelles	optional	необязательно	اختيارية	वैकल्पिक	
productivity	生產力	生產力		생산성	productividad	produtividade	produktivitas		arbeitsproduktivität	produttività	productivité	verimlilik	продуктивность	انتاجية	उत्पादकता	ประสิทธิผล
eloquent	雄辯的	雄辯	雄弁		elocuente	eloquente	fasih		eloquent	eloquenti	éloquente			بليغ		
subjective	主觀的	主觀			subjetiva	subjectiva	subyektif		subjektive	soggettivo	subjectif	öznel	субъективных	ذاتية		
longevity	長命	壽命	長寿	장수	longevidad	longevidade			lebenserwartung	longevità	longévité		долголетия		दीर्घायु	
ceramic	陶瓷的	陶瓷	セラミック	세라믹	cerámica	cerâmica	keramik	gốm	keramische	ceramica	céramique	seramik	керамические		सिरेमिक	เซรามิค
warranty	正當理由	擔保	担保	보증	garantía	garantia	garansi		gewährleistung	garanzie	garantie	garanti	гарантия	الضمان	वारंटी	ประกัน
scenic	風景好的				pintoresco	cênica		scenic	malerischen		panoramique	manzaralı	живописный		दर्शनीय	
stationery	文具	文具	文房具	문방구	papelería	papelaria			schreibwaren	cancelleria	papeterie	kırtasiye		القرطاسية	स्टेशनरी	
lengthy	冗長的		長文					lengthy					длительных	مطولة		
trustee	受托人				fiduciario				treuhänder	fiduciario	mandataire		попечитель	وصيا	ट्रस्टी	
inherent	固有的	固有			inherentes	inerente				intrinseca	inhérente				अंतर्निहित	
attribute	屬性	屬性	属性	속성	atributo	atributo	atribut		eigenschaft	attributo	attribuer	öznitelik	атрибут	صفة	गुण	คุณลักษณะ
playwright	劇作家	劇作家	劇作家	극작가	dramaturgo	dramaturgo	dramawan		dramatiker	drammaturgo	dramaturge		драматург		नाटककार	
erupt	爆發						meletus		ausbrechen	eruttare						
skim	撇取浮沫	脫脂				desnatado	skim			scremato	écrémé	yağsız				
expire	期滿	到期		만료	expirar	expiram	kedaluwarsa		abgelaufen	scadere	expirer		истекает			
hospitable	好客的				hospitalaria	hospitaleiro			gastfreundlich	ospitale		misafirperver				
sociable	好交際的	交際	社交	사교	sociable	sociável			gesellig	socievole	sociable	sosyal		اجتماعي		
compliance	遵從		コンプライアンス	준수	cumplimiento	cumprimento	kepatuhan		erfüllung	ottemperanza	respect	uyumu	соблюдение	الامتثال	अनुपालन	
flexibility	彈性	靈活	柔軟	유연성	flexibilidad	flexibilidade	fleksibilitas		flexibel	flessibilità	flexibilité	esneklik	гибкость	المرونة	लचीलापन	
adolescence	青春期	青春期		사춘기	adolescencia	adolescência	remaja		pubertät	adolescenza	adolescence	ergenlik		المراهقة	किशोरावस्था	
persistence	固執				persistencia	persistência	kegigihan	persistence	persistenz	persistere	persévérance	sebat	стойкости	اصرار	हठ	
surpass	超越				sobrepasar				übertreffen		surpasser		превзойти			
elevate	舉起				elevar	elevar			erheben	elevare	élever		поднять		प्रोन्नत	
specify	詳列	指明	指定	지정하기	especifica	especifica	nyatakan		spezifizieren	specifica	précisez	belirtin	указать	تحديد	बताएँ	ระบุ
adverse	不利的				adversas	adverso		adverse	negativ	avversa	néfastes		неблагоприятных		प्रतिकूल	
longitude	經度	經度	経度	경도	longitud	longitude	bujur		breitengrad	longitudine	longitude	boylam	долготы		देशांतर	
comparable	可比較的	可比			comparables	comparável	sebanding		vergleichbar	comparabile	comparables	karşılaştırılabilir	сопоставимых			
milestone	裡程碑	里程碑		마일스톤	hito		tonggak	mốc	meilenstein	traguardo	jalon	milestone	вехой		माइलस्टोन	
diminish	減少								vermindern	sminuire						
enroll	登記	報名		입학하기	inscribirse	inscrever	daftarkan		einschreiben		inscrire		записаться			สมัคร
expiration	終止	到期	失効	만료	caducidad	validade	kedaluwarsa		ablauf	scadenza	expiration		истечении		समाप्ति	
versatile	多才多藝的	多才多藝			versátil	versátil	serbaguna		vielseitige	versatile	polyvalente	yönlü	разносторонний		बहुमुखी	
referendum	全民公決			국민투표	referéndum	referendo	referendum		volksabstimmung	referendum	référendum	referandum	референдум	استفتاء		ประชามติ
vitality	活力	活力	活力		vitalidad	vitalidade	vitalitas		lebenskraft	vitalità	vitalité	canlılık	жизнеспособность	الحيوية		
complement	補足物	補充		보완	complemento	complemento	melengkapi	supplement	komplementär	complemento	compléter	kompleman	дополнить	تكملة	पूरक	
spokesperson	發言人	發言人		대변인	vocero			spokesperson	sprechers	portavoce		sözcüsü			प्रवक्ता	โฆษก
statistical	統計的			통계학	estadística	estatístico			statistische	statistica	statistique	istatistiksel		احصائي	सांख्यिकीय	
acne	痤瘡	粉刺	ニキビ	여드름	acné	acne	ajeng	mụn	akne	acne	acné	akne			मुँहासे	สิว
smog	煙霧	煙霧	スモッグ	스모그	smog	smog	smog		smog	smog	smog		смог			
flunk	失敗															
imprison	使下獄		禁錮		encarcelar	aprisionar	memenjarakan		einsperren	imprigionare	emprisonner		заточить			
overlap	重疊	重疊	重複	겹치기	superposición	sobreposição	overlap		überschneidungen	sovrapposizione	chevaucher	çakışma	наложение	التداخل	ओवरलैप	
inhabit	居住於				habitar	habitar	menghuni	bebo	bewohnen				населяют			
implication	牽連				implicación	implicações	implikasi		folgerung	implicazione	implication					นัย
participant	參加者			참가자	participante	participante	peserta		teilnehmers	partecipante	participante	katılımcı	участник	مشارك	भागीदार	
conform	使一致				conformarse	conformar			konform		conformer					สอดคล้อง
overwhelm	淹沒			압도	abrumar				überwältigen	sopraffare	submerger					
blot	污點	blot			blot	blot	blot	blot	blot	blot	blot	blot				
wag	搖擺				wag		wag		wag	wag	wag	wag				
calligraphy	筆跡	書法	書道		caligrafía	caligrafia	kaligrafi		kalligraphie	calligrafia	calligraphie	kaligrafi	каллиграфии		सुलेखन	
subscribe	捐獻	訂閱	購読	구독	suscribirse	subscrever	berlangganan		anmelden	abbonati	souscrire	abone	подписка	اشترك		ติดตาม
appliance	器械	電器		어플	aparato		peralatan		apparatur		appareil	aleti				
draught	氣流				calado				tiefgang	pescaggio		cereyan	осадки			
clasp	扣子				broche		gesper		verschluss	fibbia	fermoir	tokası				
illuminate	照明				ilumina	iluminar	menerangi		beleuchten	illuminare	illuminer	aydınlatmak		تنير		
workforce	勞動力	勞動力							arbeitskräfte	manodopera	effectifs	işgücü				
fowl	鳥	禽					unggas		geflügel							
coherent	互相耦合的	連貫	coherent		coherentes	coerentes	koheren		schlüssig	coerenti	cohérents	tutarlı	согласованной	متماسك	सुसंगत	
layman	俗人	外行			laico	leigos		layman	laien	profano	profane					
socialize	使社會化	社交			socializar	socializar	bersosialisasi			socializzare	socialiser					
integrate	綜合			통합	integrarse	integrar	mengintegrasikan		integrieren	integrare	intégrer	entegre	интегрировать			
abolish	廢止				abolir	abolir			abschaffung	abolire	abolir		упразднить			
antibiotic	抗生素	抗生素		항생제	antibiótico	antibiótico	antibiotik		antibiotika	antibiotici	antibiotique	antibiyotik	антибиотик			
approximate	大約的	大致	おおよそ	대략적인	aproximado	aproximado	perkiraan		ungefähr	approssimativo	approximative	yaklaşık	приблизительно	التقريبي	सन्निकट	ประมาณ
utilize	利用															
simplify	單一化	簡化		단순화	simplificación	simplificar	permudah		vereinfachung	semplificare	simplifier	basitleştirmek	упростить	تبسيط		
abbreviate	縮寫						abdi	abbreviate				açkılı				
accustom	使習慣於															
administrate	管理															
allege	宣稱				alegar	alegar										
antonym	反義詞		対義語			antônimo										
attainment	達到								erreichung							
beautify	美化	美化			embellecer		memperindah		verschönern	abbellire		güzelleştirmek				
broil	烤															
civilize	使開化				civilizar	civilizar				civilizzare						
colloquial	會話的				coloquial	coloquial	colloquial		umgangssprachlich	colloquiale						
computerize	用電腦處理															
consonant	輔音	音	子音	닿소리	consonante	consoante	konsonan		konsonanten	consonante	consonne		согласные		अनुरूप	พยัญชนะ
deafen	使聾															
deplete	耗盡															
dispensable	不是必要的															
emigrant	移民				emigrante			emigrant	emigranten		émigrant		эмигрантов			
equalize	使相等				igualar	equalizar	menyamakan		ausgleichen		égaliser					
examinee	受試人														परीक्षार्थी	
excerpt	摘錄	節錄	抜粋	발췌	fragmento	excerto			ausschnitt	estratto	extrait	alıntı	выдержка	مقتطفات		
fishery	漁業	漁業	漁業		pesquería	pescaria	perikanan	fishery	fischerei		pêcherie	balıkçılık				ประมง
handicraft	手工藝	手工藝	手芸	공예	artesanía	artesanato	kerajinan		handarbeit	artigianato	artisanat		ремесел		हस्तशिल्प	หัตถกรรม
headphone	戴在頭上的收話	耳機	ヘッドホン	헤드폰	auriculares		headphone	headphone	kopfhörer	cuffie	casque	kulaklık		سماعة	हेडफोन	
healthful	有益健康的															
hospitalize	送...進醫院															
intonation	朗誦		イントネーション	억양	entonación	entonação			intonation		intonation	tonlama	интонации			
legislator	立法者				legisladores	legisladores	legislator		gesetzgeber	legislatore	législateur		законодатели	المشرع	विधायक	
privatize	私有化				privatizar				privatisieren		privatiser					
ratify	批準				ratificar	ratificar			ratifizierung	ratificare	ratifier		ратифицировать			
shortcoming	缺點															
spokeswoman	女發言人								sprecherin			sözcüsü				
sportswoman	女運動員															
stepchild	前夫所生子女		継子													
synonym	同義詞	同義詞	同義語		sinónimo	sinônimo	sinonim	synonym	synonyme	sinonimi	synonyme		синоним	مرادف	समानार्थी	
viewpoint	觀點				mirador				sicht							
avert	轉開								abzuwenden							
mumble	喃喃而語						bergumam	mumble		mumble	mumble				दबे	
prose	散文	散文	散文		prosa	prosa	prosa		prosa	prosa	prose		проза	النثر	गद्य	
exempt	免稅者			면제	eximir	isentas			befreit	esonerato	exonéré	muaf		معفاة		
shareholder	股東	股東	株主	주주	accionistas	acionistas			aktionär	azionista	actionnaire	hissedar	акционеров			
accumulate	積聚	累積	貯める		acumular	acumular	akumulasi			accumula	accumuler		накапливаться	تتراكم		
advisory	顧問的		勧告	경보	asesoría	assessoria	penasihat		beratung		consultatif	danışma	консультативная		सलाहकार	
ecological	生態學的	生態	生態学	생태	ecológica	ecológica	ekologi		ökologisches	ecologico	écologiques	ekolojik	экологическое	الايكولوجية		
organizer	組織者		主催		organizador	organizador	penyelenggara		organisator	organizzatore	organisateur	düzenleyen	организатор	منظم	आयोजक	จัด
contention	爭論							contention			contention	contention				
bureaucrat	官僚作風的人	官僚	官僚	관료	burócrata	burocratas	birokrat		bürokrat	burocrate	bureaucrates	bürokrat	бюрократ	البيروقراطي	नौकरशाह	
harden	使變硬	harden		하든	endurecer	endurecer	mengeras	harden	harden	harden	durcir	harden	харден	هاردين		
voucher	證人	憑證			vales	voucher	voucher	voucher	gutscheine	buono		kupon		قسيمة	वाउचर	
feasible	能實行的	可行			factibles	exequível			realisierbar	realizzabile	faisable					
mastery	徵服	掌握			maestría		penguasaan	mastery	meisterschaft	maestria	maîtrise	ustalığı	мастерство	اتقان	क़ाबू	
escalator	電動扶梯	扶梯	エスカレーター	에스컬레이터			eskalator		rolltreppe		escalator		эскалатор			
gull	鷗	海鷗		갈매기	gaviota	gaivota	camar		gull	gabbiano	mouette	martı	чайка	النورس		
dictation	聽寫	口述	口述		dictado	ditado	dikte		diktieren	dettato	dictée				श्रुतलेखन	
lessen	減少								vermindern							
sociology	社會學	社會學			sociología	sociologia	sosiologi		soziologie	sociologia	sociologie	sosyoloji	социологии		समाजशास्त्र	สังคมวิทยา
stimulus	刺激	刺激	刺激	자극	estímulo	estímulo	stimulus	stimulus	anregung	stimoli	stimulation		стимулы	التحفيز		
cite	引用				citar	citar	cite		zitieren	cita	citer			استشهد		
simultaneous	同時的		同時	동시	simultáneo	simultâneas	serentak	simultaneous	gleichzeitiger	simultaneo	simultané	eşzamanlı	одновременное	متزامن	भाषांतरण	
amend	修改	修正			enmendar	alterar			abändern		amender					
contaminate	弄污				contaminar	contaminar				contaminare	contaminer					
legislative	立法機構			입법	legislativo	legislativos	legislatif		gesetzgebung	legislativo	législative		законодательная	تشريعي	विधान	นิติบัญญัติ
notable	著名人士				notables	notável			bemerkenswert	notevole	notables		заметный	ملحوظ		
bulky	龐大的	笨重			voluminosos	volumoso			sperrige	ingombranti	volumineux	hantal				
commonplace	尋常事							commonplace	alltäglich		banale					
exclaim	大叫				exclamar		berseru			esclamare	exclaim					
strait	海峽	海峽	海峡	해협	estrecho	estreito	selat	vịnh	straße	stretto	détroit	boğaz	пролива	مضيق	जलसन्धि	ช่องแคบ
discourse	談話	話語	談話	담화	discurso	discurso	wacana	discourse	diskurs	discorso					प्रवचन	
athletics	體育運動	田徑	アスレチックス	육상	atletismo	atletismo	atletik	athletics	leichtathletik	atletica	athlétisme	atletizm	атлетика	رياضي	एथलेटिक्स	กรีฑา
disbelief	不信			불신	incredulidad	incredulidade	kekafiran		unglauben		incrédulité	inkarı	неверие		अधर्म	
deter	製止				disuadir	dissuadir			abschreckung	scoraggiare	dissuader	caydırmak				
sportsman	運動員	運動員	スポーツマン	스포츠맨	deportista	desportista	olahragawan	sportsman	sportler			sporcu	спортсмен			
finite	有限的	有限	有限		finito	finitos		finite	endlich	finito	finie	sonlu	конечное		परिमित	
revolve	旋轉				giran											
broaden	變寬			넓히기					erweitern		élargir		расширить			
reflective	反射的	反射			reflectante	reflexivo	reflektif		reflektierende	riflettente	réfléchissant	yansıtıcı	отражает		परावर्तक	
fable	寓言	寓言	寓話	우화	fábula	fábula	fabel		fabel	favola	fable		fable	الخرافة		
falter	支吾地說				vacilar	vacilar	goyah		falter	vacillare					कोताही	
unveil	揭開				desvelar				enthüllen		dévoile					
autonomy	自治	自主	自治		autonomía	autonomia	otonomi		autonomie	autonomie	autonomie	özerklik	автономии	الاستقلالية	स्वायत्तता	
insistence	堅持				insistencia	insistência	desakan		beharren	insistenza	insistance	israr				
correlation	相互關係	關聯		상관	correlación	correlação	korelasi		korrelationen	correlazioni	corrélation		корреляции	ترابط	सहसंबंध	
overturn	傾覆	推翻								rovesciamento						
depict	描述					retratam			darstellen		dépeindre		изображают			
terrify	使恐懼					aterrorizar				terrorizzano						
caption	說明	標題	キャプション	자막		legenda	keterangan	caption	überschrift	didascalia	légende	başlık	подпись	شرح	कैप्शन	
unification	統一	統一	統一	통일	unificación	unificação	unifikasi		einigung	unificazione	réunification	birleşme	объединение	التوحيد		
familiarity	熟悉				familiaridad	familiaridade	keakraban		vertrautheit	familiarità	familiarité		знакомство		अपनेपन	
sponsorship	發起	贊助	スポンサー	스폰서	patrocinio	patrocínios	sponsor		trägerschaft	sponsorizzazione	mécénat	sponsorluk		الرعاية	प्रायोजन	
competence	勝任			능력	competencia	competência	kompetensi		zuständigkeit	competenze	compétence	yeterlilik	компетентность	الاختصاص		
hoarse	沙啞的	沙啞				rouco	serak		heiser	rauco						
detach	使分離		切り離す	분리			copot		abtrennen	staccare	détacher	ayır	отделить			ปลด
outnumber	數目超過															
sorrowful	悲傷的				afligido					addolorato		kederli				
sandal	涼鞋	涼鞋	サンダル		sandalia	sandália	sandal	sandal	sandale	sandalo	sandale	sandal		صندل	चंदन	
goalkeeper	守門員	守門員	ゴールキーパー	골키퍼	portero	goleiro	kiper		torhüter	portiere	gardien	kaleci	вратарь		गोलकीपर	
quiver	震動				carcaj	aljava			köcher	faretra	carquois		колчан		तरकश	
columnist	專欄作家	專欄作家	コラムニスト	칼럼니스트	columnista	colunista	columnist		kolumnist		chroniqueur		обозреватель			
geographical	地理學的				geográficos	geográfico	geografis		geografischen	geografico	géographique	coğrafi	географический	جغرافي	भौगोलिक	ภูมิศาสตร์
counterpart	副本	對口			homólogo	contraparte			gegenstück	controparte	contrepartie	mevkidaşı	коллегой	النظير	बंटवारा	
grumble	怨言					resmungão										
instinctive	本能的			본능	instintiva	instintivo	naluriah		instinktiv	istintivo	instinctivement	içgüdüsel				
tiptoe	腳尖				puntillas											เขย่ง
invariably	不變化地				invariablemente	invariavelmente			unweigerlich	invariabilmente	invariablement	istisnasız	неизменно			
originality	創意	原創	オリジナル	독창	originalidad	originalidade	orisinalitas		originalität	originalità	originalité	orijinallik	оригинальность	الاصالة	मौलिकता	
persevere	堅持				perseverar	persistir			durchhalten	perseverare	persévérer					
obsess	迷住	走火入魔		집착	obsesionarse		terobsesi									
dissent	異議				disidencia	dissidência		dissent	widerspruch	dissenso	dissidence	muhalefet	инакомыслие			
vigor	精力			활력	vigor	vigor		vigor	lebenskraft	vigore	vigueur					
gleam	光束													نورى		
nourish	滋養				nutrir				nähren	nutrire					पोषित	
convene	集合	召集			convocar				einberufen		convoque		созвать			
affirm	斷言	申明			afirmo	afirmar	tegaskan		bekräftigen		affirmer					
downwards	向下			아래쪽	descendente				abwärts							
practitioner	從業者	從業人員			practicante	praticante	praktisi		praktiker		praticien	pratisyen	практикующего	الممارس		
torrent	奔流	torrent	torrent	토렌트	torrente	torrente	torrent	torrent	torrent	torrente	torrents	torrent	торрент	السيل		
enrich	使富足				enriquece	enriquecer	memperkaya		bereicherung	arricchire	enrichir		обогатить	اثراء		
envision	想象															
eyelid	眼皮	眼皮	まぶた	눈꺼풀	párpados	pálpebra		mí	augenlid	palpebra	paupière		веко		पलक	
ecology	生態學	生態學	エコロジー	생태주의	ecología	ecologia	ekologi		ökologie	ecologia	écologie	ekoloji	экологии		पारिस्थितिकी	นิเวศวิทยา
enhancement	提高	加強		향상			peningkatan		verstärkung				улучшение	تعزيز		
opt	選擇		opt	opt	opte	opte		opt	opt	optare	opter		опт			
refinement	精致	精煉			refinamiento	requinte	pemurnian		verfeinerung	raffinatezza	raffinement		доработка	صقل		
stagger	蹣跚	交錯			tambalearse		sempoyongan									
shrug	聳肩				encogimiento								плечами		जल	
statesman	政治家				estadista	estadista	negarawan		staatsmann	statista	statesman					
woodpecker	啄木鳥	啄木鳥	キツツキ	딱따구리			pelatuk		specht	picchio		ağaçkakan	дятел	نقار	कठफोड़वा	
browse	瀏覽	瀏覽	閲覧	탐색	navegar	navegar	jelajahi	duyệt	stöbern	sfoglia	naviguer	göz	просмотреть	تصفح	ब्राउज़	
exclusion	排除	排除	除外	제외	exclusión	exclusões	pengecualian		ausschluss	esclusione	exclusion	dışlanma	исключение	الاقصاء		
doze	打瞌睡				doze	doze					doze				डोज़	
outset	著手															
refute	反駁	反駁		반박	refutar	refutar			widerlegen	confutare	réfuter		опровергнуть	دحض	डिगा	
depress	使沮喪									deprimere	déprimer				गुमसुम	
prohibit	禁止			금지	prohíba	proibir	melarang		untersagen	vietare	interdire		запретить			
symbolize	符號化				simbolizan	simbolizar	melambangkan		symbolisieren	simboleggiare	symbolise	sembolize	символизируют	ترمز		
paralyze	使癱瘓	癱瘓			paralizar	paralisar			lähmen	paralisi	paralyser		парализовать			
booklet	小冊子	小冊子	冊子	소책자	folleto	folheto	buklet	booklet	heft	opuscolo	livret	kitapçığı	брошюра	كتيب	पुस्तिका	
dismay	沮喪		落胆		consternación	consternação			betroffenheit	sgomento	désarroi					
amplify	增強				amplificar	amplificar	memperkuat		verstärken	amplificare	amplifier	yükseltip		تضخيم		
expenditure	開支	支出	支出		gastos	despesa	pengeluaran		ausgaben	spese	dépenses	harcamalar	расходы	النفقات	व्यय	
comparative	比較的	比較			comparativo	comparativos	perbandingan		vergleichende	comparato	comparatif	karşılaştırmalı	сравнительные	مقارنة	तुलनात्मक	
marginal	邊緣的	邊際			marginales	marginais	marjinal		grenzkosten	marginali	marginales	marjinal	маргинальных	هامشية	सीमांत	
nostril	鼻孔	鼻孔	鼻孔	콧구멍		narina		mũi	nasenloch	narice	narines					
aboriginal	原始的				aborígenes	aborígene	aborigin		aborigines	aborigeni	aborigène	aborjin	аборигенов			
migrant	候鳥		出稼ぎ	난민	migrante	migrante	imigran		migranten	migranti	migrants	göçmen	мигрантов	المهاجر		ต่างด้าว
annoyance	煩惱		迷惑		molestias	aborrecimento	jengkel		belästigung	fastidio			раздражение			
eyelash	睫毛	睫毛	まつげ		pestaña	pestana			wimpern	ciglia	cils	kirpik	ресниц	رمش		ขนตา
clockwise	順時針方向的	順時針		시계방향으로					uhrzeigersinn							
evoke	喚起				evocar	evocar	menimbulkan		hervorrufen	evocare	évoquer					
tropic	回歸線		tropic		trópico	trópico	tropic		tropic	tropico	tropiques	tropik				
sneaker	鬼鬼祟祟做事的	sneaker	スニーカー		zapatilla	sapatilhas		sneaker	sneaker	sneaker						
emigrate	移居				emigrar	emigrar	berhijrah		auswandern	emigrare	émigrer		эмигрировать			
nationalism	民族主義		ナショナリズム	내셔널리즘	nacionalismo	nacionalismo	nasionalisme	nationalism	nationalismus	nazionalismo	nationalisme	milliyetçilik	национализм	قومية	राष्ट्रवाद	ชาตินิยม
mournful	悲慟的															
narrate	說故事				narrar	narrar			erzählen	narrano						
breadth	寬度	寬度		너비	amplitud	amplitude	breadth		breite		largeur		ширина	الاتساع	विशालता	
analytical	分析的	分析		해석학	analítico	analítico	analytical		analytik	analitica	analytiques	analitik	аналитический	تحليلي	विश्लेषणात्मक	
endowment	捐助		寄附		dotación	dotação	endowment	endowment	stiftung	dotazione	dotation					
derive	得自				derivan	derivam			ableiten	derivare						
evergreen	常綠樹	常綠	エバーグリーン		perenne	evergreen	evergreen	evergreen	evergreen	evergreen	evergreen	evergreen			सदाबहार	
emission	發射	排放	排出	방출	emisiones	emissão	emisi		emissionen	emissione	émission	emisyon	выбросы	الانبعاثات	उत्सर्जन	
compile	編譯	編譯	コンパイル	컴파일	compilar	compilar	kompilasi		kompilieren	compilazione	compilation	derleme	компиляции		कम्पाइल	
infer	推論出				inferir	inferir			folgern	dedurre	déduire					
magnify	放大			확대	magnificar	ampliar	perbesar		vergrößern	ingrandire					आवर्धित	
reminiscent	回憶的							reminiscent					напоминает			
tentative	試驗				tentativa		tentatif		vorläufige		hésitante		предварительные		अंतरिम	
mediate	居間的	調停			mediar	mediar	menengahi		vermitteln	mediare				التوسط		
originate	創始								stammen		proviennent					
propel	推進				impulsar						propulser					
formulate	用公式表示				formular	formular	merumuskan		formulieren	formulare	formuler		формулировать			
accumulation	積聚	累積	集積	축적	acumulación	acúmulo	akumulasi		anhäufung	accumulazione	cumul		накопление	التراكم		
incur	招致		被る		incurrir	incorrer				incorrere						
certify	證明	認證	署名		certificar	certificar	sertifikasi		bescheinigen	certificare	certifier	onayla				
refine	精煉	精煉	絞り込む	세분화	refinar	refinar	perbaiki		verfeinerung	perfezionare	affiner		совершенствовать	صقل		
characterize	描繪...的特		特徴付ける		caracteriza	caracterizam			charakterisieren	caratterizzare	caractériser	karakterize	характеризуют			
bilateral	有兩邊的	雙邊			bilaterales	bilaterais	bilateral		bilateraler	bilaterale	bilatéral		двустороннее	ثنائية	द्विपक्षीय	
alienate	使疏遠					alienar	mengasingkan		entfremden	alienare	aliéner					
commuter	乘公共車輛上下		通勤	통근			komuter	commuter	pendler	pendolare			пригородных			
literacy	讀寫能力	掃盲	識字		alfabetización	literacia	melek		analphabetismus	alfabetizzazione	littératie	okuryazarlık	грамотность		साक्षरता	
ambiguity	不明確	含糊	曖昧		ambigüedades	ambiguidade	ambiguitas	ambiguity	unklarheiten	ambiguità	ambiguïté	belirsizlik	двусмысленности			
vowel	元音	母音	母音	모음	vocal	vogal	vokal		vokal	vocale	voyelles	sesli	подъёма	مصوت	स्वर	
inclusive	包含的	包容			integrador	inclusiva	inklusif		inbegriffen		inclusif		всеобъемлющего	شاملة	समावेशी	
oppress	壓迫		弾圧		oprimir	oprimir				opprimere	opprimer					
redundancy	過多		冗長		redundancia	redundância	redundansi		redundanz	esubero	redondant				अतिरेक	
reliant	依賴的		リライアント		reliant	reliant		reliant	reliant	reliant	reliant	reliant				
concise	簡潔的	簡潔	簡潔	간결	concisa	concisa			präzise	concisa	concis	özlü	краткое	موجزة	संक्षिप्त	กระชับ
abound	大量存在				abundan	abundam	berlimpah			abbondano	abondent		изобилуют			
literate	學者	識字			alfabetizados	alfabetizados	terpelajar	literate					грамотных		साक्षर	
shaver	修面的人			면도기	shaver	shaver	shaver	shaver	shaver		rasoir			شيفر		
rehabilitate	恢複原狀				rehabilitar	reabilitar	merehabilitasi		rehabilitieren	riabilitare	réhabiliter	rehabilite				
unify	統一				unificar	unificar			vereinheitlichen	unificare	unifier					
fascinate	令人入神								faszinieren	affascinano	fascinent				आकर्षिक	
preside	統轄					presidir				presiedere			председательствует			
successive	繼承的	先後	歴代		sucesivas	sucessivas	berturut	successive	nacheinander		successifs	ardışık				
radiate	放射			발산		irradiam			ausstrahlen	irradiare	rayonner		излучать			
outwards	向外地	外向	外側	바깥쪽으로				outward	abflüsse			dışa	наружу			
monotony	單調				monotonía	monotonia			monotonie	monotonia	monotonie			الرتابة	नीरसता	
applicable	合適的	適用			aplicable	aplicável	berlaku		anwendbar	applicabile	applicables	geçerli	применимо	ينطبق	लागू	
subsidy	補助金	補貼		보조금	subvención	subsídio	subsidi		subvention	sussidio	subvention	sübvansiyon	субсидии		सब्सिडी	
fortify	設要塞於	加固			fortificar	fortificar	membentengi		befestigen	fortificare	fortifier					
astonishment	驚異					espanto	keheranan		verwunderung	stupore	étonnement	şaşkınlık	удивлением			
indignant	憤怒的				indignados	indignado			empört	indignato	indigné					
brassiere	奶罩	胸罩			sostén	soutien						sütyen				
vocational	職業的				vocacional				berufsbildung			meslek			व्यावसायिक	
emigration	移民	移民	移住		emigración	emigração	emigrasi		auswanderer	emigrazione	émigration	göç	эмиграции	الهجرة	करणों	
nonprofit	非贏利的						nirlaba		gemeinnützige	onlus			некоммерческой			
incline	傾斜		インクライン		inclinación	inclinação		incline	steigung		incliné			الزخرف		
innumerable	無數的				innumerables	inúmeros			unzählige	innumerevoli	innombrables	sayısız	бесчисленные			
overwork	過度操勞的工作		過労								surmenage					
acclaim	喝彩				aclamación	aclamação			acclaim	acclaim	acclaim					
diversify	使多樣化	多元化			diversificar	diversificar			diversifizierung	diversificazione	diversifier		диверсификации	تنويع		
intensify	加強				intensificar	intensificar	mengintensifkan		intensivieren	intensificarsi	intensifier		активизировать	تكثيف		
kindle	點燃	kindle	kindle	킨들	kindle	kindle	kindle	kindle	kindle	kindle	kindle	kindle	kindle	كيندل		
permissible	可允許的	容許	許容		permisible	admissível			zulässigen		admissible		допустимой	جائز		
chairwoman	女主席				presidenta				vorsitzende	presidentessa	présidente					
underline	在...下面劃		下線	밑줄	subrayado	sublinhar	digarisbawahi		hervorheben	evidenziare	souligne		подчеркнуть		रेखांकित	
enrollment	登記	招生			inscripción	inscrição			einschreibung					الالتحاق	नामांकन	
acquaint	使認識															
equate	使相等				equiparar	equiparar			gleichzusetzen	equiparare			приравнять			
shortsighted	近視的	短視			miope				kurzsichtig	miope						
astonish	使驚訝						mencengangkan									
paperback	平裝本	平裝		페이퍼백	rústica	paperback	paperback		taschenbuch	tascabile	broché	ciltsiz	paperback		पेपरबैक	
dividend	被除數	紅利	配当	배당	dividendo	dividendo	dividen		ausschüttung	dividendi	dividendes	temettü	дивиденды		लाभांश	ปันผล
implicit	暗示的	隱含	暗黙		implícitos	implícita	implisit	ngầm	implizit	implicito	implicite	örtülü	подразумевается	الضمنية	निहित	นัย
reliance	信任	依賴					reliance	reliance					опора		रिलायंस	
shrub	矮樹	灌木	低木		arbusto	arbusto	perdu	shrub	strauch	arbusto	arbuste	çalı	кустарник		झाड़ी	
nutrient	營養的	養分	栄養素	영양소	nutrientes	nutrientes	gizi		nährstoffe	nutrienti	nutritif	besleyici		المغذيات		
affiliate	使緊密聯係	附屬	アフィリエイト	제휴	afiliados	afiliados	afiliasi	affiliate	partner	affiliati	affilié	ortaklık	филиал	المنتسبة	संबद्ध	
fireproof	耐火的								feuerfeste			yanmaz	огнеупорный			
pessimism	悲觀	悲觀			pesimismo	pessimismo	pesimisme		pessimismus	pessimismo	pessimisme	kötümserlik	пессимизм	التشاؤم	निराशावाद	
animate	使有生氣		アニメイト	애니메이트	animar	animar	animasi	hoạt	belebte	animare	animé			تحريك	एनिमेट	เคลื่อนไหว
underpass	地道						underpass		unterführung	sottopassaggio						
utensil	器皿				utensilio											
publicize	宣傳					divulgar	publikasikan									
preventive	預防的	預防	予防	예방	preventivo	preventivo			vorbeugende		préventives	önleyici		وقائية	निवारक	
allocate	分派		充てる	할당	asignar		mengalokasikan		zuweisen		alloue	tahsis				จัดสรร
heighten	增高															
proficiency	精通					proficiência	kecakapan					yeterlilik				
crackdown	製裁	鎮壓		단속	represión	repressão	penumpasan		niederschlagung	repressione	répression		разгона			
enrichment	豐富	濃縮			enriquecimiento	enriquecimento	pengayaan		anreicherung	arricchimento	enrichissement	zenginleştirme	обогащения	تخصيب	संवर्धन	
criterion	標準	標準		기준	criterio	critério	kriteria	criterion	kriterium	criterio	critère	furkan	критерий	معيار	मानदंड	
nearsighted	近視的					míope	rabun					miyop				
populate	使人口聚居在.				poblar	povoar			bevölkern		peuplent				आबाद	
descriptive	描述的	敘述			descriptiva	descritiva	deskriptif		beschreibenden	descrittivo	descriptif	açıklayıcı	описательный	وصفية	वर्णनात्मक	
subsidize	補助				subvencionar	subsidiar	mensubsidi			sovvenzionare	subventionner					
retort	反駁		レトルト		réplica										फेंक	
precede	在...之前				preceden	precedem	mendahului		vorausgehen	precedere	précèdent		предшествовать	تسبق		
condense	使濃縮				condensar	condensar	mengembun		kondensieren	condensare		yoğunlaşmasını				
constraint	強製	約束	制約	제약	restricción	restrição	batasan	constraint	bedingung	vincolo	contrainte	kısıtlama		القيد		
comprise	包含						terdiri		umfassen							
cumulative	累積的	累積	累積	누적	acumulativo	cumulativo	kumulatif		kumulative	cumulato	cumulée	kümülatif	совокупный	التراكمي	संचयी	
inhabitant	居民				habitante	habitante			einwohner	abitante	habitant		житель			
respondent	回答的				demandado	requerido	responden		befragten	rispondente	répondant	davalı	ответчик		प्रतिवादी	
abstraction	抽象化	抽象		추상화	abstractos	abstração	abstraksi	abstraction	abstrakt	astrazione	abstrait	soyutlama	абстракции	تجريد		นามธรรม
modernize	現代化	現代化			modernizar	modernizar	memodernisasi		modernisieren	modernizzare	moderniser					
chairperson	主席	主席	会長		presidenta			chairperson	vorsitzende		présidente		председатель	الرئيسة		
fume	臭氣				humos			fume	rauch	fumi	fumées		вытяжной			
trying	難受的	嘗試	試す		intentando	tentar	nyoba	cố	versuchen	provando	essayant	denemek	стараюсь	المحاولة		พยายาม
actually	事實上	實際上		사실			sebenarnya	thực	eigentlich			aslinda		بالحقيقة	दरअसल	
haven	港		ヘイヴン	헤이븐	haven	haven	haven	haven	haven	haven	haven	haven			हेवन	
thinking	思考	思維	考える	생각	pensamiento	pensamento	memikirkan	nghĩ	denkweise	pensare	réfléchir	düşünerek	думаю	افكر	सोच	คิด
working	工作	工作	仕事	일하기	trabajo	trabalhando	berfungsi		arbeiten	lavorare	travaillant	çalışıyorum	работа	يعمل		ทำงาน
kids	小山羊	小孩	子供	키즈	ninos	crianças	kid	nhóc	kinder	ragazzi	enfants	çocuklar	детки	الاولاد	किड्स	เด็กๆ
minutes	會議記錄	分鐘			actas	acta	menit	phút	minuten	minuti	minutes	dakikalar	минуты	الدقائق	मिनट	นาที
making	製造	麥	作る	만들다	hacer	fazendo	making	making	machen	making	mak	yapmak	изготовление	جعل	बनाने	
children	孩子	兒童	子供	아동	niñez	crianças	anak		kinder	bimbi	enfants	çocuk	детей	الاطفال		ลูกๆ
telling	有效的				diciendo	conte	beritahu	nói	sag	racconta		söyle	рассказать	اخبر		
parents	父母	父母親	両親	부모	progenitores	pais	orangtua	song	eltern	genitori	parents	aileler	родители	الاهل	अभिभावक	
words	言語	言語	言葉	단어	palabra	palavras	kata	lời	worte	parole	mots	kelimeler	слов	الكلمات	शब्दों	ลมปาก
felt	毛毯		フェルト		fieltro	sentiram	merasa		fühlten	feltri	sentis	hissettim	чувствовала	شعرت	लगा	รู้สึก
absolutely	完全地	絕對	絶対に		absolutamente	absolutamente			absolut	assolutamente	absolument	kesinlikle	абсолютно		एकदम	
feet	腳	英尺	フィート	발발	pies	pés	kaki	chân	füsse	piedini	pieds	ayakları	ноги	الاقدام	पैरों	ฟุต
questions	問題	問題	質問	질문	pregunta	questões	pertanyaan		fragen	interrogazioni	questions	sorularınız	вопросы	الاسئلة	प्रश्न	คำถาม
speaking	談話		話す	말하다	hablando	falando	berbicara	nói	sprechen	parlando	parlant	konuşan	выступая		बोलना	
amazing	令人驚異的	驚人	素晴らしい	놀라운	asombroso	incrível	menakjubkan	amazing	erstaunliche	fantastico	incroyable	harika	удивительно	مدهش	अदभुत	
definitely	明確無疑地			확실히	definitivamente	definitivamente	pasti	kĩ	unbedingt	decisamente	assurément	kesinlikle	определённо			
seriously	嚴肅地	認真	マジ	진심	seriamente	seriamente	serius	hen	ernst	seriamente	sérieux	cidden	серьезно	بجد		จริงจัง
buddy	好朋友		バディ	버디	buddy	amigo	sobat	buddy	kumpel	buddy	pote	kanka	приятель	بودي	बड्डी	บัดดี้
york	約克郡	約克	ヨーク	요크	york	iorque	york	york	york	york	york	york	йорк	يورك		ยอร์ก
miles	英裡	萬里	マイル	마일스	millas	quilómetros	mil	phít	meilen	chilometri	milles	kilometrelerce	майлс	ميل	मील	ไมลส์
fell	擊倒				cayeron	caiu		rớt	gefallen	caduta	tombé	düştü	упал	سقطت	गिरी	เผลอ
problems	問題	問題	問題	문제	problemas	problemas	masalah	đề	probleme	problemi	problèmes	problemler	проблемы	مشاكل	समस्याएँ	ปัญหา
standing	起立	站立	スタンディング	스탠딩	parados	stand	berdiri	đứng	stehen	standing	standing	ayakta	стоя	واقف	खड़ी	ยืน
girlfriend	女朋友	女友	ガールフレンド	여자친구	novia	namorada	pacar	bồ	freundin	fidanzata	copine		девушка	صديقة	गर्लफ्रेंड	แฟน
starting	開端		開始	시작	empezando	começando	mulai	khởi	starten	inizia	démarrer	başlamak	начало	بدء		เริ่ม
walking	步行	步行	散歩	산책	caminar	caminhada	berjalan	walke	spaziergänge	camminare	marche	yürüyen	прогулки	مشي	चलना	เดิน
french	法國人	法文	フレンチ	프랑스	francés	franceses	prancis	pháp	französisch	francesi	francais	fransızlar	французский	فرنسيا	फ़्रेंच	ฝรั่งเศส
involved	難懂的				implicado	implicado	melibatkan		beteiligte	coinvolta	impliqué		вовлечены	راك	शामिल	เกี่ยวข้อง
driving	趕	駕駛	運転	드라이빙	conduciendo	conduzir	menyetir	chạy	fahren	drive	conduire	sürüş	вождение	قيادة	ड्राइविंग	ขับ
sleeping	睡眠	睡	睡眠	수면	durmiendo	dormindo	tidur	ngủ	schlaf	sonno	sommeil	uyku	спит	نوم		นอน
beginning	開始				comienzo	começando	permulaan		anfang	inizio	commencement	başlangıcı	начало	بداية	शुरुआत	
rules	規則	規則	規則	규칙	normas	regras	peraturan	luật	regelungen	regole	règles	kural	правил	قواعد	नियम	กฏ
colonel	陸軍上校		大佐	대령	coronel	cel	kolonel	đại	oberstleutnant	colonnello	colonel	albay	полковник	عقيد	कर्नल	
shoes	鞋子	皮鞋	くつ	신발	zapatillas	sapatos	sepatu	giày	schuh	calzature	chaussure	ayakkabılar	ботинки	احذية	जूते	รองเท้า
harry	掠奪	哈利	ハリー	해리	enrique	henrique	harry	harry	harry	enrico	harry	harry	харри	هارى	हैरी	
drinking	喝	飲酒	飲む	마시다	beber	beber	minum	nhậu	saufen	bere	boire	içki	питьевой	الشرب	पीने	
books	書評	圖書	ほん	책	libro	livros	pembukuan	sách	buch	libri	ouvrages	kitapları	книг	كتب	पुस्तकें	หนังสือ
pictures	電影院	圖片	画像	사진	imagenes	fotografias	gambar	ảnh	abbildungen	immagini	images	resimler	рисунки	الصور	छवियाँ	แม่ค้า
places	地點	地方	場所	음식점	sitios	locais	tempat	plac	plätze	luoghi	endroits	mekanlar	места	اماكن	स्थान	
writing	書寫	書寫	書く	쓰기	redacción	escrevendo	penulisan	viết	schreiben	scrittura	ecrire	yazarlık	пишу	الكتابه	लिखकर	เขียน
brothers	哥們兒	弟弟	兄弟	형제	hermano	irmãos	saudara	huynh	brüdern	fratelli	freres	kardeşlerim	братья	اخواني	ब्रदर्स	
reading	閱讀	閱讀	読む	독서	leyendo	ler	pembacaan	truyện	lektüre	leggere	lecture	okuyorum	читаем	القراءة	पढना	อ่าน
acting	演戲	演戲	演技	연기	actuar	deliberando	bertindak	diễn	schauspielerei	recitazione	agissant	oyunculuk	исполняющий	التمثيل	अभिनय	ทำตัว
animals	動物	動物	動物	동물들	animales	animais	hewan	vật	tieren	animali	animaux	hayvanlar	животные	حيوانات	जानवरों	สัตว์
flowers	花	花	はな	꽃이	flor	flores	bunganya	hoa	blüten	fiori	fleurs	çiçekler	цветы	الزهور	पुष्प	ดอกไม้
keys	關鍵幀	按鍵	キー	키키	teclas	chaves	kunci	phím	schlüssel	tasti	clés	anahtar	ключи	كيز	कुंजी	กุญแจ
german	德國人	德文	ドイツ語	독일	alemanes	alemã	jerman	đức	deutschen	tedeschi	allemand	alman	немецкая	الالمانية	जर्मन	เยอรมัน
papers	文件	論文	書類	종이	papel	papéis	makalah	giấy	zeitungen	carta	papiers	kağıtlar	бумаги	الاوراق		เอกสาร
lights	家畜的肺髒	燈	ライト	빛	luz	luzes	lampu	đèn	scheinwerfer	luci	lumières	işık	свет	اضواء	प्रकाश	แสง
hearing	聽	聽證會	聴聞	청각	audición	audiência	pendengaran	thính	anhörung	udienza	audition	duyma	слух	سماع	सुनवाई	
states	美國	國家	stat	상태	estados	estados	negara	kỳ	staaten	stati	etats	devletler	государства	دول	राज्यों	
planning	計畫的製訂	規劃	計画	플래닝	planificación	planejamento	merencanakan		planen	pianificazione	planifier	planlama	планирование	التخطيط	नियोजन	วางแผน
ideas	工業設計優秀獎	想法	アイデア	아이디어	idea	ideias	gagasan		vorstellungen	idee	idées	fikirler	идеи	افكار	विचारों	แนวคิด
united	聯合的	股	ユナイテッド	유나이티드	unidos	unidas	bersatu	hoa	vereinigten	uniti	unie	birleşik	объединенные	متحدين	यूनाइटेड	ยูไนเต็ด
teeth	牙齒	牙		이빨	muelas	dentes	gigi	răng	zähnen	denti	dentition	dişli	зубов	اسنان	दांत	ฟัน
records	記錄	紀錄	レコード	레코드	actas	registos	catatan	records	platten	record	enregistrements	rekorlar	рекорды	السجلات		
breathing	呼吸	呼氣	呼吸	호흡	respiro	respirar	pernapasan	thở	atem	respiro	respiration	nefes	дышит	يتنفس	श्वास	
concerned	關心的	關切	関心事	염려	preocupada	preocupada	khawatir		beunruhigt	preoccupato	préoccupé	endişeli	озабоченность	المعنية	चिंतित	
turning	旋轉	轉	ターン	턴제	convirtiendo	virando	turning	turning	verwandeln	tornitura	tournant	dönüm	переходя			
finding	發現	找到	find	찾기	encontrar	encontrar	menemukan	finding	finden	trovate	trouver	bulmak	найдите	العثور	ढूंढना	
cards	一副紙牌	卡	カード	카드	cartas	cartões	kartu	bài	karten	schede	cartes	kartlar	карты	البطاقات	ताश	บัตร
movies	電影	電影	映画	영화	peliculas	filmes	bioskop	phim	kino	filmati	films	filmler	фильмы	الافلام	फिल्में	ภาพยนต์
france	法國	法國	フランス	프랑스	francia	franca	prancis	pháp	frankreich	francia	france	fransa	франции	وفرنسا	फ्रांस	ฝรั่งเศส
british	英國的			브리티시	británico	britânico	britania	british	britischen	britannico	britanniques	britanya	британское	بريطاني	ब्रिटिश	บริติช
nuts	狂熱的	堅果	ナッツ	땅콩	nueces	nozes	kacang	bi	nüsse	noci	écrous	deli	орехи	بندق		ถั่ว
birds	鳥類	鳥類	とり	새들	ave	pássaros	burung	chim	vogelarten	uccelli	oiseaux	kuşlar	птички	الطيور	पंछी	นก
opening	開始	開局	開く	오프닝	abriendo	abertura	pembukaan	mở	öffnungszeiten	inaugurazione	vernissage	açılan	открытие	الفتح	ओपनिंग	
horses	馬	馬	うま	말들	caballo	cavalos	kuda	ngựa	pferde	cavalli	chevaux	atlar	коней	خيول	घोड़ों	ม้า
recently	最近	最近	最近	최근	recientemente	recentemente			kürzlich	recentemente	récent	geçenlerde	недавно	مؤخرا		ล่าสุด
spanish	西班牙人	西班牙文		스페인어	español	castelhano	spanyol		spanisch	spagnolo	espagnol	ispanyollar	испанская	الاسبانية	स्पैनिश	สเปน
fingers	梳狀剔除器	手指	フィンガー	손가락	dedos	dedos	fingers	ngón	fingern	dita	doigts	parmak	пальцы	الاصابع	उंगलियां	นิ้ว
heading	標題	頭	見出し	헤드	rumbo	cabeçalho	tajuk	đầu	position	rubrica	rubrique	istikamet	заголовок	راسي		
doors	大門	門	ドア	문	puerta	portas	pintu	cửa	tür	porte	portes	kapılar	двери	ابواب	दरवाजे	
drinks	飲料	飲料	飲む	마시다	bebe	bebidas	minuman	uống	getränke	bibite	boisson	içki	напитки	مشروبات	पेय	
details	詳細資料	細節	詳細	세부사항	detalles	pormenores	perincian	tiết	einzelheiten	dettaglio	détails	detay	детали	تفاصيل	विवरण	
thoughts	思想	想法	考え	생각	pensamiento	pensamentos	pemikiran	suy	gedanken	pensieri	réflexions	düşünceler	мысли	افكار	विचार	
tickets	票	票	切符	티켓	entradas	passagens	tiket	vé	karten	biglietti	billets	bilet	билеты	تذاكر	टिकटें	ตั๋ว
reasons	理由	理由	理由	이유	motivos	motivos	alasan	chi	gründe	motivi	raisons	sebepleri	причины	دواعي	कारणों	เหตุผล
trees	樹木	樹	き	나무	arboles	árvores	pepohonan	cây	bäumen	alberi	arbres	ağaçlar	деревья	اشجار	वृक्ष	ต้นไม้
doctors	醫生	醫師	医師	의사	doctores	medicos	dokter		ärzten	medici	docteurs	doktorları	доктора	الاطباء	चिकित्सकों	
bones	骨骼	骨			huesos	ossos	tulangku	xương	gebeine	ossa	os	kemik	костей	العظام	अस्थियों	โบนส์
results	結果	成果	結果	결과	resultados	resultados	hasilnya	quả	resultate	risultati	résultats	sonuçlar	результаты	النتائج	परिणामों	ผล
complicated	複雜的	複雜	複雑	복잡한	complicados	complicados	ribet		kompliziert	complicate	compliqué	karışık	сложная	معقدة	जटिल	
higher	上揚	較高			superior	superior	tinggi		höhere	superiore	supérieur	yüksek	выше	اعلى	उच्चतर	
burning	燃燒的	燃燒	燃える	불타는	ardiendo	queimando	terbakar	cháy	brenn	masterizzazione	brûlant	yanan	горит	يحترق		
jobs	工作	工作	ジョブ	작업	trabajos	emprego	pekerjaan	jobs	arbeitsplätze	giobbe	emploi	işler	вакансии	الوظائف	नौकरियां	งาน
woods	森林	林子	ウッズ	우즈	maderas	floresta	hutan	rừng	wald	boschi	woods	orman	лесу	الغابات	वुड्स	ป่า
photos	照片	像片	写真	사진	fotos	fotografias	foto	ảnh	bildergalerie	fotografie	photographies	resimler	фотографии	الصور	तस्वीरें	รูปภาพ
humans	人類	人類	ヒト	인간들	humanos	humanos	manusia	human	mensch	umani	humains	insanlar	люди	البشر	मनुष्यों	
guests	客人	賓客	ゲスト	손님	huéspedes	hóspedes	tamu	khách	gästen	invitati	invités	misafirler	гостей	الضيوف	गेस्ट	แขก
eventually	最後	最終			eventualmente	eventualmente	akhirnya		schließlich		éventuellement				अंततः	
fixed	固定的	固定	固定	고정	corregido	fixo	diperbaiki	fix	feste	riparato	corrigé	tamir	стационарных	اصلاح	तय	ตายตัว
pounds	磅	磅	ポンド	파운드	kilos	quilos	pound	pound	pfund	sterline	dièse	sterlin	фунтов	جنيه	पाउंड	ปอน
families	家族	家庭	家族	가족	familia	familias	keluarga	gia	familien	famiglie	familles	aileler	семей	العائلات	परिवारों	
walls	牆壁	牆壁	ウォール	성벽	murallas	paredes	tembok	tường	wände	mura	murs	duvarları	стены	اسوار	दीवारों	ผนัง
useless	無用的	無用	役立たず	쓸모없는	inútiles	inútil		useless	sinnlos	inutile	inutile	gereksiz	бесполезна		बेकार	
patients	病人	病患	患者	환자	pacientes	doentes	pasien	nhân	patientinnen	pazienti	patientes	hasta	пациенты	مرضى	रोगियों	
committed	獻身於某種事業		コミット		comprometido	cometeu	berkomitmen		verpflichtet	commessi	engagée	işledi	совершено	ملتزم	प्रतिबद्ध	
charges	費用	收費	チャージ	청구	cargos	encargos	tagihan	sạc	gebühren	addebiti	charges	suçlamalar	обвинения	التهم	आरोप	
terms	條件	用語	規約	약관	términos	termos	klu		geschäftsbedingungen	termini	termes	şartları	термины	المصطلحات	शर्तों	เงื่อนไข
shopping	買東西	買東西	買い物	쇼핑	tiendas	compras	berbelanja	sắm	einkaufen	shopping	achats	alışverişe	покупки	للتسوق	खरीदारी	ชอปปิ้ง
touched	精神不太正常的	觸及	さわる	터치	tocados	tocados	tersentuh	ống	angefasst	toccata	touché	dokundu	трогал	لمست	छुआ	สัมผัส
cooking	烹飪	做飯	料理	요리	cocción	culinária	masak	nấu	kochen	cucinare	cuisiner	aşçılık	приготовление	طبخ	कुकिंग	
pills	丸劑	丸	錠剤	알약	pastillas	comprimidos	pil	thuốc	pillen	pillole	comprimés	hap	таблетки	اقراص	गोलियां	
literally	逐字地	字面上	文字通り	말그대로	literalmente	literalmente	harafiah		buchstäblich	letteralmente	littéralement		буквально	حرفيا	वस्तुतः	
becoming	合適的	成為			convirtiéndose		menjadi		werden	divenire	devenant	olmak	становясь	تصير	बनने	
stronger	強勁的			stronger			kuat	mạnh	stärkere			güçlü	крепче	اقوي		
illegal	違法的	非法	違法	불법	ilegales	ilegais	ilegal		illegalen	illegali	illégaux	yasadışı	незаконной			
dean	院長	dean	ディーン		decano	reitor	dekan	dean	dekan	preside	doyen	dekan	декан	دين	डीन	ดีน
issues	議題		問題	쟁점	asuntos	problemas	masalah		probleme	questioni	problèmes	sorunları	вопросы	المسائل	मुद्दे	
hunting	狩獵	獵	狩り	사냥	cazar	caça	berburu	săn	jagen	caccia	chasser	avlanma	охота	الصيد	शिकार	
germany	德國	德國	ドイツ	독일	alemania	alemanha	jerman	đức	deutschland	germania	allemagne	almanya	германия	المانيا	जर्मनी	เยอรมนี
africa	非洲	非洲	アフリカ	아프리카	áfrica	áfrica	afrika	phi	südafrika	africa	afrique	afrika	африка	افريقيا	अफ़्रीका	แอฟริกา
convinced	確信的	深信		설득	convencidos	convencidos	meyakinkan		überzeugte	convinto	persuadé	ikna	убежден	اقتنع	कायल	
announcer	節目報告員	播音員	アナウンサー		locutor	locutor	penyiar		kommentator	annunciatore			диктор	مذيع	उद्घोषक	
notes	票據		注記	노트	apuntes	anotações	catatan	không	notizen	note	remarques	not	отмечает	الملاحظات	नोट्स	โน้ต
steps	台階	步驟	歩数	스텝	peldaños	degraus	langkah	bước	treppe	gradini	marches	adımları	этапы	الخطوات	कदम	
cleaning	清潔	打掃	クリーニング	청소	limpieza	limpeza	kebersihan	cai	reinigungsmittel	pulitura	ménage	temizlik	чистка	تنظيف	सफाई	
marks	標記	標記	マークス	마르크	marcas	marcas	tanda	marks	marks	marchi	marques	izler	маркс	علامات		เครื่องหมาย
reports	報表	報告	レポート	보고서	informes	relatórios	laporan	cáo	berichte	relazioni	rapports	raporları	отчеты	تقارير	रपट	รายงาน
parking	停車	停車位	公園	공원	parque	estacionamento	parkiran	đỗ	parkplatz	parcheggio	stationnement	otopark	стоянка	حديقة	पार्किंग	จอด
unusual	不尋常的	異常	珍しい	특이한	inusuales	invulgar			ungewöhnliche	insolita	inhabituelle	sıradışı	необычный		असामान्य	
rocks	巖石	岩	岩石	바위	rocas	rochedos	batuan	đá	rockt	rocce	roches	kayalar	камни	الصخور	चट्टानें	หิน
leading	領導	領先	リード	리드	liderando	conduzindo	memimpin	dẫn	führend	piombo	plomb	liderlik	ведущая	الرصاص	अग्रणी	
spending	經費	花費	出費	지출	gasto	gastar	pembelanjaan		ausgaben	spendere	dépenser	harcamalar	провести	انفاق	बिता	
fishing	釣魚	釣魚	さかな	물고기	pez	pescaria	perikanan	cá	fischerei	pescare	peche	balık	рыболовство	الصيد	फ़िशिंग	ประมง
customers	客戶	客戶	カスタマー	고객	clientes	clientes	pelanggan		kunden	clienti	clients	müşteri	посетители	زبائن	ग्राहक	ลูกค้า
clients	客戶端	客戶	クライアント	클라이언트	clientes	clientes	klien		klienten	clienti	clients	müşteriler	клиентов	زبائن	क्लाइंट	ลูกค้า
sports	運動會	體育	スポーツ	스포츠	deporte	desporto	olahraga	sport	freizeit	sport	sport	spor	спортивные	رياضة	क्रीड़ा	สปอร์ต
normally	正規地	通常	通常	일반적으로	normalmente	normalmente	normalnya		normalerweise	normalmente	normalement	normalde	обычно		सामान्यतः	
skills	技術	技能	スキル	스킬	habilidades	habilidades	keahlian		fertigkeiten	competenze	aptitudes	becerileri	навыков	مهارات	कौशल	ทักษะ
parties	當事人	黨	当事者	파티	fiestas	festas	pesta	đảng	vertragsparteien	feste	parties	partiler	стороны	حفلات	पार्टियाँ	ปาร์ตี้
abandoned	被拋棄的	廢棄	放棄された	버림	abandonadas	abandonadas	terbengkalai	thác	aufgegeben	abbandonati	abandonnés	terkedilmiş	оставленные	مهجور		ร้าง
cutting	切斷	切割	裁断		cortar	cortando	pemotongan	cắt	schnitt	tagliare	couper	kesme		القطع	कटिंग	ตัด
teaching	教學	教書		교육	docencia	ensinando	mengajarkan	dạy	lehre	didattica	enseignement	öğretme	обучение	تدريس	पढ़ाने	สอน
hits	擊打	命中	ヒット	조회수	aciertos	sucessos	hantaman	trúng	aufrufe	hit	frappe	vuruyor	hits	الضربات	हिट्स	ฮิต
subtitles	說明字幕	字幕	サブタイトル	부제	subtitulos	legendas	subjudul		untertitel	sottotitoli		altyazılar	субтитры	ترجمات	उपशीर्षक	
approaching	進場	臨近	進入	접근법	acercándose	aproximando	mendekati		nähert	avvicinamento	approchant	yaklaşıyor	приближение	يقترب		
boots	擦靴的僕役	靴	ブーツ	장화	botas	botas	boot	giày	schuhe	scarponi	bottines	çizmeler	ботинки	احذية	जूते	บูต
terribly	可怕地				terriblemente	terrivelmente				terribilmente	terriblement					
italy	意大利	義大利	イタリア	이탈리아	italia	itália	italia	italy	italien	italia	italie	italya	италия	ايطاليا	इटली	อิตาลี
favour	好感				favor	favor	nikmat		begünstigen		faveur	iyilik			पक्ष	โปรดปราน
conditions	形勢	條件	条件	조건	condiciones	condições	ketentuan	tiêm	geschäftsbedingungen	condizioni	conditions	koşul	условия	الاحوال	शर्तें	เงื่อนไข
commissioner	委員				comisaria	comissária	komisioner		kommissarin	commissario	commissaire	komiser	комиссара	مفوضة	आयुक्त	
costs	費用	費用	費用	비용	coste	custos	biaya	tốn	kosten	costi	coûts	maliyeti	затраты	التكاليف	खर्चा	ต้นทุน
bust	半身像	胸圍	バスト		busto	busto	bust		büste	busto	buste		бюст		बस्ट	หน้าอก
mason	泥瓦匠	梅森	メイソン	메이슨	albañil	pedreiro	mason	mason	maurer	mason	maçon	mason	мейсон	ماسون	मेसन	
practically	幾乎				prácticamente	praticamente	praktisnya		praktisch	praticamente	pratiquement	pratikte	практически	عمليا		
scientists	科學家	科學家		과학자	científicos	cientistas	ilmuwan		wissenschaftlerinnen	scienziati	scientifiques	bilimadamları	ученые	علماء	वैज्ञानिकों	
touching	動人的	感人	感動	터치	conmovedor	comovente	mengharukan	ống	rührend	commovente	touchant	dokunmak	трогательно	اللمس	छु	ซึ้ง
buck	元	降壓	バック	벅스	buck	buck	kudaan	buck	buck	buck	buck	buck	бак	بوك		
teams	團隊	團隊	チーム	team	equipo	equipas	tim	tạo	mannschaften	squadre	équipes	ekipler	команды	الفرق	टीमों	ทีม
systems	體製	系統	システム	체계	sistemas	sistemas	sistem	hệ	systemen	sistemi	systèmes	sistemleri	системы	نظم	सिस्टम	ระบบ
ken	視野範圍	肯	ケン		ken	ken	ken	ken	ken	ken	ken	ken	кен	كين	केन	เคน
related	講述的	相關	関連	관련	relacionada	relacionados	berhubungan	related	verwandten	correlati	connexe	bağlantılı	связанные		सम्बन्धित	เกี่ยวข้อง
landing	登陸	降落	着陸	착륙	desembarco	desembarque	pendaratan	đáp	landen	atterrare	atterrissage	iniş	посадка	الهبوط	लैंडिंग	
recording	記錄的	錄音	記録	녹음	grabando	gravando	merekam	album	aufzeichnen	registrazione	enregistrement	kaydı	запись	تسجيل	रिकार्डिंग	
spain	西班牙	西班牙	スペイン	스페인인	españa	espanha	spanyol		spanien	spagna	espagne	ispanya	испанию	اسبانيا	स्पेन	สเปน
seats	座椅	席位	座席	좌석	escaños	assentos	kursi		plätze	sedili	sièges	koltuklar	места	مقاعد	सीटें	
filthy	污穢的		汚い	더러운	cochino	imunda	kotor		schmutzigen	sporco	crasseux	pis	грязные		नापाक	สกปรก
affairs	事務	外遇	事務		asuntos	assuntos	yudha	affairs	angelegenheiten					الشؤون	अफेयर्स	กิจการ
documents	文檔		ドキュメント	문서	documentación	documentos	dokumen	liệu	dokumenten	documenti	documents	evraklar	документы	الوثائق	दस्तावेज	เอกสาร
stones	小石頭	石	ストーンズ	스톤	piedras	pedras	batu	stones	steine	pietre	pierres	taş	камни	الاحجار	पत्थरों	
actions	動作	行動	アクション	행동	acciones	acções	tindakan	hành	handlungen	azioni	actions	eylemler	действия	الاجراءات	कार्रवाइयों	
machines	機器	機器	機械	머신	maquinaria	máquinas	mesin	machin	maschinen	macchine	machines	makinalar	аппараты	الالات	मशीनें	เครื่องจักร
berlin	柏林	柏林	ベルリン	베를린	berlín	berlim	berlin	berlin	berlin	berlino	berlin	berlin	берлин	برلين	बर्लिन	เบอร์ลิน
packed	充滿...的	包	パック		lleno	embalado	dikemas	gói	abgefüllt	confezionati	emballé	paketlenmiş	стаи	حزمة		แพ็ค
effects	財物	特效	エフェクト	영향	efectos	efeitos	efek		wirkungen	effetti	effets	etkileri	последствия	التاثيرات	प्रभाव	
figures	圖形	數字	フィギュア	수치	figuras	figuras	figur		kennzahlen	cifre	chiffres	sayılar	фигуры	الاشكال	आंकड़े	ตัวเลข
slightly	些微地	稍微	あまり	약간	levemente	levemente		hơi	geringfügig	leggermente	légèrement	hafifçe	немного		थोड़े	
annoying	惱人的	煩人	迷惑		molestas	chata	menyebalkan		nervig	irritante	ennuyeuse	gıcık	раздражает	مزعج		รำคาญ
belly	腹部	肚子			tripa	barriga	perut	bụng	bauch	pancia	ventre	göbek	живот	بطن	बेली	สะดือ
plants	植物	植物	植物	식물	plantas	plantas	tanaman	cây	anlagen	impianti	plantes	bitkiler	растения	نباتات	पौधे	พืช
traveling	旅行的	旅行	旅行	여행	viajando	viajando	bepergian	du	reisen	viaggiare	voyager	seyahatte	путешествует	سفر		
lessons	功課	教訓	レッスン	강습	enseñanzas	ensinamentos	pelajaran		unterricht	lezioni	leçons	dersleri	уроки	الدروس		
options	選擇	選項	オプション	옵션	opciones	opções	opsi		optionen	opzioni	options	seçenekler	опции	خيارات	फंक्शन्स	
britain	英國	不列顛		브리튼	britania		britania	britain	großbritannien			britanya	британия	بريطانيا	ब्रिटेन	อังกฤษ
countries	國家	國家	国々	나라	paises	países	negara	quốc	länder	paesi	pays	ülkeler	стран	بلدان	देशो	ประเทศ
companies	公司	公司	会社	회사	compañias	companhias	perusahaan	ty	unternehmen	aziende	compagnies	firmalar	компаниям	الشركات	कंपनियों	บริษัท
dishes	餐具	菜	ディッシュ	접시	platillos	louças	piring	món	gerichte	piatti	vaisselle	yemekler	посуда	صحون	बर्तन	จาน
sales	銷售的	銷售	販売	매출	rebajas	vendas	penjualan	bán	vertrieb	vendite	soldes	satış	продажа	المبيعات	विक्रय	
informed	見多識廣的				informada	informada	diinformasikan	informe	informierte	informate	informée	bilgili	информировать		सूचित	แจ้ง
attacks	攻擊	攻擊	攻撃	공격	ataca	ataca	menyerang	công	angriffe	attacca	attaques	saldırıları	атаки	الهجمات	हमलों	
wheels	旋轉	輪	ホイール	바퀴	ruedas	rodas	roda	hoành	rädern	ruote	roulettes	tekerlekler	колеса	عجلات	पहिये	ล้อ
shocked	震撼的	震驚	ショック	충격	impactado	chocado	kaget	sốc	geschockt	scioccata	choqué	sok	шокирован	صدمت	हैरान	ช็อก
beats	音樂節拍	節拍	ビーツ	비트	late	batidas	mengalahkan	hê	schlägt	picchia	bat	yener	бьется	ينبض	धड़कता	จังหวะ
studies	研究	研究	勉強	공부	estudios	estudos	studi	học	studien	studi	etudes	çalışmalar	исследований	الدراسات	अध्ययन	ศึกษา
fascinating	迷人的			매혹적인	fascinantes	fascinantes			faszinierenden	affascinanti	passionnant	etkileyici	увлекательно			
groups	羣組	群組	グループ	그룹	grupos	grupos	grup	nhóm	arbeitsgruppen	gruppi	groupes	gruplar	группы	الجماعات	समूहों	กลุ่ม
exhausted	耗盡的	精疲力竭		배기가스	agotados	esgotado	lelah	xả	erschöpft	esaurita	épuisé	bitkin	исчерпаны	استنفدت	बेहाल	เหนื่อย
experienced	富有經驗的	體驗	経験	경험	experimentado	experiente	mengalami		erfahrene	sperimentato	expérimentées	deneyimli	опытные	خبرة	अनुभवी	ประสบ
blocks	積木	區塊	ブロック	차단	bloques	blocos	blok	chặn	blöcke	blocchi	blocages	engeller	блоки	كتل	अवरोध	บล็อก
sandy	沙的	sandy	サンディ	샌디	sandy	sandy	berpasir	sandy	sandstrand	cinzia	sable	kumlu	сэнди	ساندي	सैंडी	
choices	選擇	選擇	選択肢	선택	elección	escolhas	pilihan		auswahlmöglichkeiten	scelte	choix	seçenekler	выбор	اختيارات	चुनाव	
tools	工具	工具	ツール	도구	instrumentos	ferramentas	perkakas	cụ	hilfsmittel	utensili	outillage	araçlar	инструменты	ادوات	औज़ार	
invisible	看不見的	隱身	不可視		invisibles	invisível			unsichtbar	invisibile	invisibles	görünmeyen	невидимый	خفي	अदृश्य	ล่องหน
talented	天資高的	才華	才能	재능있는	talentosa	talentosa	bertalenta	tài	talentiert	talentuosa	talentueux	yetenekli	талантливых	موهوبة	प्रतिभाशाली	
attached	附加的	附上	添付	첨부	adjunto	anexada	lampirkan		beigefügten	allegata	attachée	bağlanmış	придает		संलग्न	แนบ
forms	窗體	表格	フォーム	양식	formas	formas	formulir	đơn	formen	formulari	formes	formlar	бланки	الاشكال		
constantly	不變地		常時	끊임없이	constantemente	constantemente			laufend	costantemente	constamment	sürekli	постоянно			
areas	區域	地區	面積	영역	áreas	áreas	area	loạt	bereiche	aree	domaines	alanlar	районы	المجالات	एटलस	บริเวณ
visitors	訪問者	遊客	ビジター	방문자	visitantes	visitantes	pengunjung	khách	besuch	visitatori	visiteur	ziyaretçi	посетители	زوار	विज़िटर	
cities	城市	城市	都市	도시	ciudad	cidades	kota	phố	städte	città	villes	kentler	города	المدن	शहरों	นคร
scotland	蘇格蘭	蘇格蘭	スコットランド	스코틀랜드	escocia	escócia	skotlandia	scotland	schottland	scozia	écosse	iskoçya	шотландия	اسكتلندا		สกอตแลนด์
testimony	證言	證言	証言	증언	testimonios	testemunhos	testimoni		zeugnis	testimonianza	témoignage	ifade	свидетельство	الشهادة	गवाही	
pages	頁數	頁	ページ	페이지	páginas	páginas	halaman	trang	seiten	pagine	pages	sayfaları	страницы	صفحات	पेज	เพจ
catching	易傳染的	接住	キャッチ	캐치	captura	apanha	menangkap	bắt	aufholen	cattura	attraper	yakalamak	поймать	التقاط		
buildings	建築物	建築	建物	건물	edificaciones	edifícios	bangunan		gebäuden	edifici	bâtiments	binalar	зданий	المباني	भवनों	อาคาร
employees	員工	僱員	社員	직원	asalariados	trabalhadores	karyawan		beschäftigte	impiegati	employés	çalışanları	работников	العاملون	कर्मचारियों	ลูกจ้าง
checks	支票	支票	確認	체크	controles	verificações	cek	tra	überprüfungen	controlli	vérifications	çekler	чеки	الشيكات		
levels	色階調整	關卡	レベル	레벨	niveles	níveis	aras	cấp	niveau	livelli	niveaux	seviyeleri	уровни	المستويات	स्तर	
toys	玩具	玩具	おもちゃ	장난감	juguetes	brinquedos	mainan		spielsachen	giocattoli	jouet	oyuncaklar	игрушки	العاب	खिलौने	
currently	現在	目前	現在	현재	actualmente	actualmente			aktuell	attualmente	actuellement			حاليا	फिलहाल	
depressed	沮喪的	抑鬱		우울	depresivo	depressivo	depresi		depressionen	depressi	dépressif	depresyonda	подавлен		उदास	หดหู่
resources	資源	資源	リソース	자원	recursos	recursos	sumberdaya		betriebsmittel	risorse	ressources	kaynakları	ресурсы	الموارد	प्रसाधन	ทรัพยากร
obsessed	著迷的	痴迷	執着	집착	obsesionada	obcecado	terobsesi		besessen	ossessionato	obsédé	takıntılı	одержим			หมกมุ่น
colleagues	同事	同事	同僚	동료들	colegas	colegas	kolega		arbeitskollegen	colleghi	collègues	meslektaş	коллеги	الزملاء	साथियों	
clan	氏族	氏族	氏族	클랜	clan	clã	klan	tộc	sippe	clan	clan	klanı	клан	عشيرة	गोत्र	ตระกูล
sydney	悉尼	雪梨	シドニー	시드니	sídney	sidney	sydney	sydney	sydney	sydney	sydney	sidney	сидни	سيدنى	सिडनी	ซิดนีย์
provided	倘若	提供			proporcionada	fornecidas	asalkan		bereitgestellt	fornito	fournies	sağladı		شريطة		
washing	洗滌	洗滌	洗濯	씻기	lavar	lavagem	cuci	rửa	waschen	lavaggio	lavage	yıkama	мытья	غسل	धुलाई	ล้าง
causes	原因	起因	原因	원인	causa	causa	penyebabnya	chi	verursachen	cause	cause	nedenler	причины	اسباب	कल्याणकारी	สาเหตุ
rising	上升	上升	ライジング	라이징	subiendo	rising	bangkit	rising	steigende	rising	hausse	yükselen	растущая	ارتفاع	उठती	
lame	跛足的	跛腳	ラメ		cojo	coxo	lumpuh	què	lahm	zoppo	naze	sakat	отстой		लंगड़ा	
sunshine	陽光	陽光	サンシャイン	햇살이	sol	sol	mentari	nắng	sonnenschein	sole	soleil	güneş	солнышко		धूप	แดด
computers	計算機	電子計算機	コンピューター	컴퓨터	computadora	computadores	komputer		datenverarbeitung	calcolatori	informatique	bilgisayar	компьютеры	حواسيب	कंप्यूटर	คอมพิวเตอร์
chicks	雛雞		ひよこ	병아리	polluelos	miúdas	anakan	chicks	küken	pupe	poussins	yavrular		الفراخ	चूजों	
daisy	雛菊	菊花	デイジー	데이지	margarita	margarida	daeng	daisy	daisy	margherita	marguerite	papatya	дэйзи	ديزي	डेज़ी	
passengers	乘客	乘客	乗客	승객	pasajeros	passageiros	penumpang		passagier	passeggeri	voyageurs	yolcular	пассажиров	المسافرون	यात्रियों	
shining	光亮的	閃耀	シャイニング	빛나고	resplandor	brilhando	bersinar	shining	glänzend	splendente	shining	parlayan	сияние	مشرقة	चमकता	
audition	聽	試鏡	オーディション	오디션	audición	audição	audisi	audition	vorsprechen	audizioni	audition	seçmelere	прослушивания			
unfair	不公平的	不公	不公平	불공평한	injusto	injusto			ungerechte	sleale	inéquitable	haksız	несправедливость	ظالم	अनुचित	
newspapers	報紙	報章	新聞紙	신문	diarios	jornal	koran	báo	zeitungen	giornali	journaux	gazete	газет	الصحف	अखबारों	
ford	淺灘	福特	フォード	포드	ford	ford	ford	ford	ford	guado	gué	ford	форд	فورد	फोर्ड	
yen	日元	日圓			yenes	iene	yen	yen	¥	yen	yens	yen	иен	ين	येन	เยน
immunity	免疫	豁免權	免疫	면책	inmunidad	imunidade	kekebalan		immunität	immunità	immunités	bağışıklık	неприкосновенность	مناعة	प्रतिरक्षण	ภูมิคุ้มกัน
adults	成年人	成人	大人	성인	adultos	adultos	dewasa		erwachsener	adulti	adultes	yetişkin	взрослых	البالغين	वयस्कों	ผู้ใหญ่
unconscious	未意識到的	潛意識	無意識	무의식	inconsciente	inconsciente	sadar		unbewusst	inconscio	inconscient	baygın			बेहोश	
wade	跋涉	wade			wade	wade	wade	wade	wade	wade	wade	wade	уэйд	ويد	वेड	เวด
types	打字	類型	種類	유형	tipos	tipos	jenis	loại	arten	tipi	types	çeşitleri	типы	انواع	प्रकार	ประเภท
photographs	照片	照片	写真	사진들	fotografias	fotografias	foto		fotografien	fotografie	photographies	fotoğraflar	фотографии		छायाचित्र	ภาพถ่าย
physically	按自然規律				físicamente	fisicamente	fisik		physisch	fisicamente	physiquement		физически	بدنيا		ร่างกาย
stations	車站	站	えき	스테이션	estaciones	estações	stasiun	trạm	tankstellen	stazioni	gares	istasyonlar	станций	محطات	स्टेशन	สถานี
elements	原理	元素	要素	원소	elementos	elementos	unsur		elementen	elementi	éléments	unsurlar	элементы	عناصر	तत्वों	ธาตุ
relieved	寬慰的			해소	aliviada	aliviada	lega		erleichtert	sollevata	soulagés	rahatlamış	облегчение	مرتاح	सुकून	
remaining	剩餘的	剩餘	残り	남음	restante	remanescente	sisa		übrig	rimanente	restantes	kaldı	оставшийся	المتبقية	बाकी	เหลือ
roommate	住在同室的人	室友		룸메이트	compañera		sekamar		mitbewohnerin	coinquilina	coloc		соседка		रूममेट	
dated	有日期的	dat	dat	dat	fechado	datada	tertanggal	dat	ausgegangen	datati	datés	tarihli	dat	dat	दिनाँक	
clubs	梅花	俱樂部	クラブ	클럽	palos	discotecas	klub	clb	diskotheken	club	discothèques	kulüpler	клубы	نوادي	चिड़ी	สโมสร
defence	防衛	國防	ディフェンス	방위	defensa	defesa	pembela		verteidigungspolitik	difesa	défense	defans	защита	دفاع	रक्षा	
vault	拱頂	金庫		볼트	bóveda	cofre	kubah	hầm	tresorraum	caveau	voûte	kasa	хранилище	قبو		
african	非洲人	非洲	アフリカ	아프리카	africana	africana	afrika		afrikanischen	africana	africains	afrika	африканский	افريقية	अफ्रीकी	แอฟริกา
dedicated	專注的	奉獻	専用	헌신	dedicada	dedicada	didedikasikan	viet	engagiert	dedicati	dédiée	adanmış	посвященный	مكرسة	समर्पित	ทุ่มเท
dining	正餐	餐飲	ダイニング	식당	cenar	jantar	bersantap	din	speisen	din	vacarme	yemek	обеденный		डाइनिंग	
duties	關稅	職責	義務	의무	deberes	deveres	kewajiban		zölle	doveri	fonctions	görevleri	пошлины	الواجبات	कर्तव्य	หน้าที่
cannon	大炮	大炮	大砲	대포	cañón	canhões	meriam		kanone	cannoni	canon	toplar	пушки	المدفع	तोपें	
tables	桌子	表	テーブル	테이블	mesa	tabelas	meja	bảng	tabelle	tavole	tableaux	masalar	таблицы	الجداول	टेबल	ตาราง
risks	風險	風險	リスク	위험	riesgos	riscos	risiko	liều	risiken	rischi	risques	riskleri	риски	الاخطار		
items	項目	項目	アイテム	상품	ítems	itens	item	mục	artikel	oggetti	élément	eşyalar	пункты	الاصناف	वस्तुएँ	รายการ
relations	交往	關係	リレーション	관계	relaciones	relações	hubungan		beziehungen	relazioni	relations	ilişkiler	отношений	علاقات	सम्बन्ध	สัมพันธ์
instrumental	儀器的				instrumentales	instrumental	instrumental		instrumental	strumentali	instrumentale	enstrümantal	инструментальной		वाद्य	
spike	長釘	spike	スパイク	스파이크	espiga	espigão	spiegel	spike	spike	spike	spike	spike	спайк	مسمار	स्पाइक	
activities	活動	活動	アクティビティ	활동	actividades	atividades	kegiatan		tätigkeiten	attività	activités	faaliyetler	мероприятия	النشاطات	उपक्रम	กิจกรรม
threats	威脅	威脅	脅威	협박	amenaza	ameaças	ancaman	mối	drohungen	minacce	menaces	tehdit	угрозы	التهديدات	ख़तरे	
affected	假裝的			영향받음	afectados	afetado	terpengaruh		betroffene	colpite	affectée	etkilendi	затронутые	المتضررة	प्रभावित	
candles	蠟燭	蠟燭	ろうそく	양초	velas	velas	lilin	nến	kerzen	candele	bougies	mum	свечей	شموع	मोमबत्तियाँ	เทียน
positions	定位	職位	ポジション	직위	puestos	posições	posisi		standpunkte	posizioni	positions	pozisyon	должности	المناصب	स्थितियाँ	ตำแหน่ง
pierce	刺穿	pierce	ピアス	피어스	pierce	pierce	pierce	pierce	pierce	pierce	pearce	pierce	пирс		पियर्स	เพียซ
handling	處理	處理	ハンドリング	처리	manejo	manuseamento	penanganan	handl	umgang	movimentazione	maniabilité	başa	обработка	التعامل	हैंडलिंग	
accidentally	偶然地			우연히	accidentalmente	acidentalmente			unbeabsichtigt	accidentalmente	accidentellement	kazara	нечаянно			บังเอิญ
blackmail	勒索	敲詐勒索	脅迫	협박	chantaje	chantagear	memeras		erpressung	ricatto	chantage	şantaj	шантаж	ابتزاز	ब्लैकमेल	แบล็คเมล์
warden	典獄官				alcaide	carcereiro	wasalam		wärter	direttore		müdür	начальник		वार्डन	
helpless	無助的	無奈	無力	무기력	indefensa	indefeso	berdaya		hilflos	indifesi	impuissante	çaresiz		عاجزة	असहाय	
trains	火車	火車	電車	기차	tren	comboios	kereta		bahnen	treni	trains	trenler	поезда	قطارات	ट्रेनों	รถไฟ
strings	附帶條件	弦樂	ストリング	문자열	cuerdas	cordas	senar	chuỗi	saiten	corde	chaînes	ipleri	строки	سلسلة	स्ट्रिंग्स	
sunset	日落	夕陽	夕焼け	선셋	ocaso	sunset	senja		sonnenuntergang	tramonto	crépuscule	günbatımı	закат	غروب	सूर्यास्त	
spinning	紡紗	紡	紡績	빙글빙글	hilado	girando	berputar	spinner	spinnerei	filatura	filature	döner		غزل	घूम	
protocol	草案		議定書	프로토콜	protocolos	protocolos	protokol		protokoll	protocollo	protocole	protokolü	протокол	بروتوكول	प्रोटोकाल	
muscles	肌肉	肌肉	筋肉	근육	músculos	músculos	otot	muscle	muskeln	muscoli	muscles	kaslı	мускулы	العضلات	मांसपेशियों	กล้าม
products	產品	商品	プロダクト	상품	productos	produtos	produk		produkten	prodotti	produits	ürün	товары	منتجات	उत्पाद	ผลิตภัณฑ์
endless	不停的	無盡		끝없는	interminable	infinito	endless	endless	endlos	infinite	infinie	bitmez	бесконечные		असीम	
reed	蘆葦	簧片	リード	리드	caña	palheta		reed	reed	reed	roseaux	kamış	рид	ري	रीड	รีด
stores	百貨商店	店	店舗	매장	almacenes	lojas	toko	stor	läden	stor	magasins	mağazaları	магазинах	متاجر	दुकानें	
farmers	農民	農民	農家	농부	agricultores	agricultores	petani	nông	landwirt	agricoltori	fermiers	çiftçiler	фермеров	المزارعين	कृषक	กสิกร
rascal	流氓			스컬	bribón	malandro		rascal		mascalzone	coquin		негодяй			
entitled	有資格的				titulado	intitulado	berjudul		berechtigt				озаглавленный	معنون	हकदार	
originally	本來	原本		원래	originalmente	originalmente	aslinya		ursprünglich	originariamente	initialement	aslen	изначально	اصلا		เดิมที
is	是															
was	曾經是		was		fue	estava	euy	aw	war	era	fut		был	كانت	था	
are	是		are		están	são	adalah	re	sind	sono	sont		являются		हैं	กำลัง
one	一	一	いち	하나	uno	um	satu	xả	einen	una	un	biri	одна	احد	एक	หนึ่ง
got	get的過去式		got	got	tengo	got	punya		habe	got	got		есть	حصلت	मिला	โดน
did	do的過去式		did		hizo	fiz			tat		did		сделал		किया	ทำ
going	去		行く	가다	va	indo	goe	goe	gehe	andando	aller	gitmek	едем	ذهاب		
would	將					iria	akan	tòng	würden		serait		бы		होता	จะ
were	be的過去式		were		eran	estavam	were		wurden	erano	étaient		были		यहूद	
had	have的過去		had		tenía	tive		nan	hatten	aveva	avait	vardı	имел		था	
been	be的過去分詞				sido	sido	been	lơn							महरूम	ถูก
could	可以				podrían	poderiam			könnte	potrebbe	pourrais		может	يمكن		สามารถ
has	have的第三		has		tiene	tem	telah	đã	verfügt	ha			имеет		रै	ทรง
should	應該	應該			debería	deveria	harus	nên	sollte	dovrebbe	devrait		должен	ينبغي	चाहिए	ควร
said	上述的			말했다	dijo	disse	berkata	nói	sagten	detto	dit	dedi	саид	قالت	कहा	
two	二	兩	に	둘	dos	duas	dua	hai	zweit	due	deux	iki	два	اثنين	दो	สอง
doing	行為	doe	ドウ	doe	haciendo	fazendo	melakukan	làm	tun	facendo	faisant	yapıyor	делаю	دو		
told	tell的過去				contada	contada			sagte		racontée		рассказал	اخبرت	बताया	
things	所有物	事情	モノ	것들	cosas	coisas	hal	điều	sachen	cose	choses	seyler	вещи	اشياء	बातों	สิ่งของ
years	年代	歲月	年数	수년	año	anos	tahun	chèo	jahren	anni	années	yıllarca	годы	السنين	सालों	ปี
does	做	doe	ドウ	doe	hace	faz	doe	hind	doe	fa	biche	doe	делает	دو	करता	
guys	各位	guy	みんな		muchachos	galera	guys	guys	jungs	ragazzi	mecs	erkekler	ребят	شباب	दोस्तों	พวก
made	人工製成的		made	만든	hecha	feitos	dibuat	chế	hergestellt	fatto	fait	yapılmış	сделанные	صنعت	बनाया	ทำให้
done	完成了的	完成		완료	hecho	feito	selesai	lam	erledigt	fatto	fait	bitti	сделано	معمول	सम्पन्न	จบ
thanks	謝謝			고마워	gracias	obg	trims	thank	danke	grazie	merci	tesekkurler	спасибо	شكر	धन्यबाद	ขอบคุณ
wanted	被通緝的	通緝	求む		buscado	procurada	buronan	wanted	erwünscht	cercasi	recherchés	aranıyor	разыскивается	مطلوب	चाही	ต้องการ
coming	來臨	com	来る	오다	viene	vindo	datang	đến	komme	arrivo	venir	geliyor	иду	ات		ที่มา
dad	爸爸			아빠	papá	pai	ayah	bố	vater	papà	papa	baba	пап	ابى	पिताजी	พ่อ
happened	發生				ocurrió	aconteceu	terjadi	muỗng	passiert	accadde			случилось	حدث		
came	come的過去				vinieron	vieram	came		gekommen		vint		пришла	جيت	आया	
might	力量								könnte	potrebbe	pourrait					อาจ
three	三	三	さん	셋	tres	tres	tiga	tre	drei	tre	trois	üç	три	ثلاثة	तीन	สาม
talking	說話的	聊	トーキング	talk	hablando	falando	berbicara	nói	reden	parlare	parler	konuşuyor	разговоры	كلام		
getting	採煤				recibiendo	obtendo	mendapatkan		bekommen		obtenir	gittikçe	получаю	الحصول		
looking	有…相貌的	尋找	ルック	표정	mirando	olhando	mencari	tìm	schau	guardando	regardant	bakıyor	смотрю	ابحث		
went	go的過去式								gingen	andò	allé		пошла	رحت	गए	
hi	喂															
mom	媽媽		ママ	엄마	mamá	mãe	bu	mẹ	mama	mamma	mère	anne	мам	امي	माँ	แม่
seen	see的過去分			읽음	visto	visto	dilihat	thấy	gesehen	visto	vu	görüldü	видел	شوهد	देखी	
heard	hear的過去				escuchado	ouviu	mendengar	nghe	gehört	sentito	entendu	duydum	слышали	سمعت	सुना	
called	被呼叫的	致電	通話	통화	llamados	chamou	disebut	goi	aufgerufen	chiamato	appelée	aradı	называется	دعا	बुलाया	
knew	know的過去				sabían	sabia		tú	wussten	sapeva	saviez		знали	عرفت		
took	take的過去				tomaron	levou	took		nahm		pris	aldı	забрала	اخذت		
men	man的複數	男性	男性	멘트	hombres	homens	pria	hãm	männer	uomini	masculins	erkekler	мужчин	الرجال	पुरुषों	ผู้ชาย
days	一生	日子	日数	데이즈	días	dias	hari	ngày	tage	giorni	jours	günler	дни	الايام	दिनों	วัน
gone	離去的			gone	ido	ido	gone		gegangen	andato	partis	gitti	ушёл	رحلت	गए	
saying	敘述	說	セイ	say	diciendo	dizendo	berkata	nói	sagen	dicendo	disant	söyle	скажи	قول		
looks	美貌	看起來	ルック	표정	miradas	parece	lihat	trông	aussieht	sembra	looks	görünüyor	выглядит	نظرات		หน้าตา
friends	老友記	朋友	友達	친구	amigo	amigos	teman	bè	freundeskreis	amiche	amies	dostlar	друзей	اصدقاء	मित्रो	เพื่อนๆ
lost	失去的	失	ロスト	분실	perdido	perdido	kalah	mất	verlor	perduto	perdu	kaybolmuş	потерянный	خسرت	खोई	เสีย
wants	需求	想要	欲しい		quiere	quer	ingin	muon	will	vuole	veut	istiyor	хочет	يريد		
says	說	說	セイ	say	dice	diz	berkata	nói	sagt	dice	dit	diyor	говорит	تقول		
having	財產		having		teniendo	ter	hav	hav	haben	avendo	ayant		имея	عندي		
exactly	確切地			정확히	exactamente	exatamente	tepat		genau	esattamente	exactement	aynen	точно	بالضبط		เป๊ะ
gave	give的過去				dio	dei		tặng	gab	dato		vermiş	дала	اعطى	दी	
five	五	五	ご	다섯	cinco	cinco	lima	năm	fünfmal	cinque	cinq	beş	пятеро	خمسة	पाँच	ห้า
knows	知道				sabe	conheça	tau	biết	weiß	sa	sait	bilir	знает	يعرف		
eyes	眼睛	眼神	アイズ	눈빛	ojo	olhos	mata	mắt	blicke	occhi	yeux	göz	глаз	اعين	निगाहों	นัยน์ตา
taking	取得	德	tak	take	tomando	levando	tahlil	taking	tak	prendendo	prendre	alıyor	взяв	اخذ	लेने	การพา
times	時代	時代	時間	시간	tiempos	vezes	kali	lần	zeiten	tempi	fois	kez	времена	تايمز	बार	ไทม์
hands	擁有	手	両手	손	mano	mãos	tangan	tay	händen	mani	mains	eller	руки	اليدين	हाथों	มือ
makes	做	麥	作る	만들다	hace	faz	mak	mak	macht	rende	rend	yapar	делает	يصنع		ทำให้
asked	賣方要價	問	尋ねる		pregunté	pediu	ditanyakan	bảo	gebeten	chiesto	demandé	sordu	спрашивает	سالت	पुछा	ถาม
four	四	四個	よん	넷	cuatro	quatro	empat	bốn	vier	quattro	quatre	dört	четверо	اربع	चार	สี่
comes	來自	com	来る	오다	viene	com	comes	com	kommt	viene	vient	com	приходит	ياتي	आता	
waiting	等候	等候	待ち	기다림	esperándote	esperando	menunggu	đợi	warte	aspettare	attente	beklemek	ожидание	الانتظار	प्रतीक्षारत	รอ
girls	女孩	女孩	ガールズ	소녀	niña	miúdas	cewek	gái	mädchen	ragazze	filles	kızlar	девчонки	بنات	लड़कियां	สาวๆ
started	出發		開始	시작	comenzó	iniciado	dimulai	khởi	begonnen	iniziato	commencé	başladık	начали	بدات	प्रारंभ	เริ่ม
supposed	想象上的				supuesta	supunha	misalkan		vermeintlichen	suppone	supposés	varsayalım	предположим	المفروض		
goes	前進		行く	가다	goes	goes	goes	goe	geht	goes	goes	gider	гэ			
hours	小時	小時	時間	영업시간	horarios	horário	jam	tiếng	öffnungszeiten	ore	horaires	saatleri	часов	الساعات	घंटे	ชั่วโมง
women	女人	婦女	女性	여자들	mujer	mulheres	wanita		frauen	donne	femmes	kadınları	женщины	نساء	औरतों	สตรี
anymore	再也不						anymore	nưa								
playing	遊戲	玩	遊ぶ	놀이	jugando	jogar	memainkan	thấm	abspielen	giocare	jouer	oynuyor	играю	اللعب		เล่น
gets	政府電子貿易服	獲取	ゲット	받기	obtiene	apanha	gets	lấy	kriegt	ottiene	obtient	döndürür	получает	احصل		
met	meet的過去	遇見	met		met	conheceu	bertemu	trúng	getroffen	met	rencontrée	buluştu	встретили	قابلت	मिले	
brought	bring的過				traído	trouxeram	dibawa		gebracht	portato	apporté	getirilmiş	принес	جلبت		
wow	哇	哇哇	wow	우와	guau	uau	wah	chà	boah	caspita	waw	vay	вау	واو	वाह	
died	死亡		死ぬ	죽는다	murió	morreu	meninggal	chết	verstorben	morì	morte	öldü	умер	اموت		
seems	好像				parece	parece	tampaknya		scheint	sembra	semble		кажется	يبدو		
bye	再會	拜拜	バイ		adiós	adeus	dah	bye	wiedersehen	ciao	bye	hoşçakalın	пока	باى	बाय	บาย
tried	試驗過的	嘗試	試す	트라이	intenté	tentaram	mencoba	thử	versuchte	provò	essayé	denedi	пытался	حاولت	आजमाया	พยายาม
boys	男孩子們	男生	男の子	소년	muchachos	rapazes	boys	boys	jungs	ragazzi	garçons	oğlanlar	парни	اولاد	लड़के	หนุ่มๆ
months	月份	月	ヶ月	개월	mes	meses	bulan	tháng	monate	mesi	mois	ay	месяца	الاشهر	महीनों	เดือน
needs	必須地	需求	ニーズ	필요	necesidades	precisa	kebutuhan	nhu	bedarf	bisogni	besoins	ihtiyaç	потребностей	احتياجات		
six	六	六	ろく	여섯	seis	seis	enam	sáu	sechs	sei	six	alti	шесть	ستة	छह	หก
living	生活	生活	リビング	생활	vivir	vivos	liv	sống	lebendigen	vivente	vivante	yaşamak	живущие	المعيشة	सजीव	
sighs	嘆息	嘆息	ため息	한숨	suspiros	suspiros	mendesah	sigh	seufzer	sospiri	soupire	iç	вздох			
leaving	離開	休假	去る	떠나	abandonando	saindo	meninggalkan	bỏ	verlässt	lasciando	quitter	gitmek	оставляя	الرحيل		
running	賽跑	奔跑	走る	달리기	ejecutando	executando	berjalan	chạy	läuft	running	courir	koşarak	бег	تشغيل	दौड़ना	
taken	take的過去				tomado	tirada	dibawa	bắt	getroffen	scattata	prises	alınmış	принято	اخذ	लिया	ถ่าย
sent	send的過去			보냄	enviada	enviada	dikirim		verschickt	inviato	envoyés	gönderildi	отправил	ارسلت	भेजी	ส่ง
lives	life的複數	liv	リヴ	생명	vive	mora	nyawa	lives	lebt	vive	vies	yaşar	живёт	حيوات	जीवनदान	
john	盥洗室	john	ジョン		juan	joão	yohanes	gioan	johannes	gianni	jean	yahya	джон	جون		จอร์น
sounds	音效	聲音	サウンド	소리	suena	soa	suara		töne	suoni	sons	sesleri	звучит	اصوات	आवाजें	เสียง
laughs	笑聲	笑	笑い	웃음	ríe	gargalhadas	tertawa	cười	lachen	risata	rit	gülüyor	смеется	يضحك	हंसते	
cannot	無法															
asking	請求	問	たずねる		preguntado	pedindo	menanyakan	bảo	frag	chiedendo	demandant	sormak	спроси	اسال	पूछे	ถาม
jack	插座	jack	ジャック	젝스키스	jota	valete	jek	bồi	jack	fante	valet	vale	джэк	جاك	जैक	แจ๊ค
happens	發生			발생	pasa	acontece		muỗng	passiert	succede		olur	случается			
ten	十	十	じゅう	열	diez	dez	sepuluh	mười	zehn	dieci	rte	on	десять	العشرة	दस	สิบ
daddy	爸爸		ダディ		papá	papá	ayah	bố	vater	papino	papa	baba	папочка		बाबू	
chuckles	輕聲地笑						tawa		lacht							
laughing	一笑置之的	笑	笑い	웃음	riendo	rir	tertawa	cười	lachen	ridendo	rire	gülmek	смех	يضحك	हँसते	หัวเราะ
others	其他人	其他	他の	기타	otras	outros	lain	khác	sonstiges	altre	autres	diger	другие	اخرون	अन्य	อื่นๆ
known	已知的	已知		알려진	conocidas	conhecida	dikenal	quen	bekannter	conosciuto	connues	bilinir	известные	المعروفة	ज्ञात	
longer	比較久								länger				дольше	اطول		
calling	職業	呼叫	コーリング	calling	vocación	vocação	menelepon	gọi	berufung	chiamando	appeler	arıyor	звонить	اتصل		
worked	work的過去	工作	仕事	퇴근	trabajo	trabalhou	pekerjaan		gearbeitet	lavorato	fonctionné	çalışmış	работал	عملت		
looked	看		ルック	표정	miré	parecia	lihat	xem	geschaut	guardò	regardez	görünüyordu	посмотрел	نظرت	देखा	
weeks	威克斯	星期	週間	주일	semana	semanas	minggu	tuần	wochen	settimane	semaines	hafta	недели	الاسابيع	हफ्ते	สัปดาห์
seeing	視覺	見	見る	보다	viendo	vendo	melihat	xem	sehen	vedere	consultez	görmek	видеть	شاهد	देखकर	
given	贈予的		与えられた	주어진	dado	dada	diberikan		gegeben	dato	donné	verildi	учитывая	نظرا	दिया	
takes	取走	德	tak	take	toma	leva	tak	tak	nimmt	prende	prend	alır	возьми	ياخذ		
gentlemen	出身高貴的人			신사	caballeros	cavalheiros	gentlemen		herrschaften	signori	messieurs	baylar	господа	السادة	सज्जनों	
loved	熱愛	戀愛	lov	사랑	amé	amei	dicintai	yêu	lieben	amata	adoré	sevdiğini	любил	حبيت		รัก
changed	變化的	張	変更された	변경되었습니다	cambiado	mudado	diubah	chang	änderte	cambiata	changé	değiştim	изменились	تغيرت	परिवर्तित	เปลี่ยน
turned	變質的	轉	ターン	턴제	giró	virei	gilirannya	tráng	gewendet	trasformato	tourné	dön	повернул			
ladies	公共女廁所		婦人	숙녀	señoras	senhoritas	wanita	quý	damen	signore	mesdemoiselles	hanımlar	леди	سيدات	महिलाएँ	
dude	<美國	花花公子			compa	cara	sobat	khứa	alter	ciccio	mec	dostum	чувак		यार	
giving	禮物		与える	give	dándole	dar	memberikan	giv	geben	donando	donnant	vermek	даю	العطاء		
moving	動人的	搬家	引越し	이사	moviendo	movendo	memindahkan	mov	bewegen	trasloco	déménagement	taşınma	переезд	انتقال	चलती	
sam	安全性帳戶管理	山姆	サム		sam	sam	sam	sam	sams	sam	sam	şam	сэм	سام	सैम	แซม
ones	刻錄軟體	一	いち	하나	uno	um	ones	xả	einen	una	un	biri	одна	احد		
works	工程	工程	仕事	웍스	trabajo	funciona	karya		funktioniert	funziona	travaux	çalışır	работает	يعمل		ทำงาน
needed	需要的	需要	ニーズ	필요함	necesitó	precisei	diperlukan	thiết	gebraucht	necessari	nécessaires	ihtiyaç	требуется	مطلوب		ต้องการ
worried	擔心的	擔憂	心配	걱정	preocupada	preocupada	cemas	lo	beunruhigt	preoccupata	inquiet	endişeli	обеспокоен	تقلق	चिंतित	ห่วง
happening	事件		ハプニング		sucediendo	acontecendo		muỗng	geschehen	succedendo		gerçekleşiyor	происходит	يحدث		
kidding	開玩笑	kidd	冗談	농담	broma	kidd	bercanda	đùa	scherz	scherzando	plaisante	kidd	шутка			
decided	確定的		決める	결심	decidió	decidida	memutuskan	quyết	beschlossen	deciso	décidée	karar	решило	قررت		
kept	keep的過去				mantenido	manteve	dipertahankan		behielt	tenuto	gardé				रखा	เก็บ
caught	catch的過	抓到			atrapados	apanhada	tertangkap	caught	ertappt	catturato	attrapée	yakalandı	попалась	اشتعلت		
meant	mean的過去				significaba	significava			bedeutete	significava	signifiait					
watching	觀看	觀看	時計	시계	mirando	observando	nonton	xem	anschauen	guardando	regardant	izlerken	наблюдаю	يراقب		
completely	完全地	完全		완전히	totalmente	totalmente	seutuhnya		vollständig	totalmente	complètement	tamamiyle	полностью			สมบูรณ์
totally	完全地	完全		완전히	totalmente	totalmente			absolut	totalmente	carrément	tamamıyla	совершенно			สุดๆ
birthday	生日	生日	生年月日	생일	cumpleaños	aniversário			geburtsdatum	compleanno	anniversaire	doğumgünü			बर्थडे	
certainly	確定地			확실히	ciertamente	certamente			gewiss	certamente	assurément				कतई	
lying	說謊	鹼液		거짓말	acostado	mentir	berbohong	xạo	liegen	mentire	mentir	yalan	ложь	الكذب		
seven	七	七七	なな	일곱	siete	sete	tujuh	bảy	sieben	sette	sept	yedi	семь	سبع	सात	เจ็ด
michael	邁克爾	麥可	ミヒャエル	마이클	miguel	miguel	mikail	michael	michael	michele	alain	michael	майкл	مايكل	माइकल	ไมเคิ้ล
christmas	聖誕節	聖誕	クリスマス	크리스마스	navidad	natal	natal	christmas	weihnachten	natale	noël	yılbaşı	рождество	الكريسماس	क्रिसमस	คริสต์มาส
george	喬治	喬治	ジョージ	조지	jordi	jorge	george	george	coco	giorgio	georges	yorgo	георг	جورج	जार्ज	จอร์จ
david	大衛	大衛	デイヴィッド	데이비드	jose	davi	daud	david	heiko	davide	alain	davud	дэвид	ديفيد	डेविड	เดวิด
thinks	想		考える	생각하기	piensa	pense	qii	nghĩ	meint	pensa	pense	düşünüyor	думает	يظن		
joe	喬	丈	ジョー		joe	joe	joe	joe	joe	joe	joe	joe	джо	جو	जोए	โจ
talked	講話	聊	トーク	talk	hablado	falou	bicaralah	nói	redeten	parlare	parlé	konuştu	поговорил	كلام		
paid	受僱的	付費	有料	유료	pagó	pagas	berbayar		zahlte	pagato	rémunéré	ödendi	заплатил	دفعت	सशुल्क	
using	使用	使用	使う	사용하기	usando	utilizar	menggunakan	dùng	mit	usando	utiliser	kullanıyor	использование	باستعمال		
ran	run的過去式				corrió	correu	berlari		gelaufen	ran	couru	koştu	побежал	ركض	दौड़ा	
bought	買來的			샀다	compró	comprei	dibeli	mua	gekauft	comprata	achetées		купили	اشتريت	खरीदी	ซื้อ
finished	完成的	完成	終了	완료	acabados	terminei	selesai	xong	abgeschlossen	finito	fini	bitmiş	закончили	منتهي	समाप्त	
sitting	入席			앉은	sentado	sentando		ngồi	sitzt	seduto	assise	oturan	сидя	قاعد	बैठा	นั่ง
forgot	forget的			깜빡	olvidado	esqueci	lupa	quên	vergessen	dimenticata	oublié	unuttun	забыли	نسيت		ลืม
charlie	通訊中用以代表	查理		찰리	carlos	charlie	charlie	vc	charlie	charlie	charlie	charlie	чарли	تشارلى	चार्ली	
american	美國人	美式	アメリカン	아메리칸	americano	americano	amerika	mỹ	amerikanische	americano	américaine	amerikalı	американский	امريكية	अमेरिकन	อเมริกัน
quickly	很快地			빠르게	rápido	rápido	cepat	nhanh	rasch	velocemente	rapidement	çabuk	быстро		जल्दी	
tom	雄性動物	tom		탐라	tomás	tom	tom	tom	tom	tom	tom	tom	том	توم		ทอม
wearing	穿用的	穿著	着る	입고	vistiendo	vestindo	mengenakan	mặc	tragen	indossando	portant	giymek	ношение	ترتدي		ใส่
crying	叫喊的	哭了	泣く	울음	llanto	choro	menangis	khóc	heulen	piangere	pleurer	ağlıyorum	плакать	ابكي	रोना	ร้องไห้
eight	八	八個	はち	여덟	ocho	oito	delapan	tám	acht	otto	huit	sekiz	восемь	ثمان	आठ	แปด
stopped	停止			중단됨	parado	parou	dihentikan		aufgehört	fermato	stoppé	durmuş	перестал	توقفت	रोका	
america	美洲	美洲	アメリカ	아메리카	américa	américa	amerika	châu	amerika	america	amerique	amerika	америка	امريكا	अमरीका	อเมริกา
screaming	發出尖叫聲的	尖叫	叫び	질러	gritos	gritos	berteriak	hét	schreie	urlando	crier	çığlıklar	крик	يصرخ		
peter	逐漸消失	彼得	ペーター	베드로	pedro	pedro	petrus	phêrô	petrus	pietro	pierre	peter	петр	بيتر	पीटर	
paul	保羅	保羅	ポール	파울로스	pablo	paulo	paulus	paul	paulus	paolo	paul	paul	павел	باول	पाल	พอล
mary	瑪麗	瑪麗	メアリ	메리	maría	maria	maria	mary	maria	maria	marie	meryem	маша	مريم	मरियम	แมรี่
missed	投偏	錯過	ミス	놓쳤다	perdido	errou	terlewatkan	lỡ	verfehlt	mancato	loupé	cevapsız	пропустил	غاب	छूटा	พลาด
saved	已保存的	sav	セーブ	저장하기	salvados	salvo	tersimpan	lưu	gerettet	salvato	enregistré	kaydedilen	спас	حفظ		
mm	毫米															
feels	覺得	感覺	感じ	느낌	siente	sente	terasa	giác	spürt	sentire	ressent	hissediyorum	чувствует	يشعر		รู้สึก
ben	內室	本	ベン		ben	ben	ben	crack	ben	ben	ben	ben	бэн	بين	बेन	เบน
broken	壞掉的	破碎	壊れた	깨짐	rota	quebrada	patah	gãy	zerbrochen	rotto	brisé	kırıldı	сломан	مكسور	टूटी	พัง
mum	菊花				mamá	mãe	mum	mẹ	mama	mamma	maman	anne	мама			
calls	調用	致電	通話	통화	llamadas	chamadas	panggilan	gọi	aufrufe	chiamate	appels	aramalar	звонки	اتصالات	काल्स	
spent	用盡的	花費		지출	gastados	gasto	pembelanjaan		verbracht	speso	dépensé	harcanan	потратил	قضيت	खर्च	
english	英語		英語	영어	inglés	ingles	inggris		englisch	inglese	anglaise	ingiliz	английский	الانجليزية	अंग्रेज	อังกฤษ
mama	媽媽		mama		mamá	mamãe	mama	mama	mama	mamma	maman	anam	мама		मामा	
moved	移動	感動	mov	감동	movida	movida	dipindahkan	mov	verschoben	spostato	déplacé	taşınmış	переехал	انتقلت	स्थानांतरित	
lt	LT線上末端															
became	become的								wurden	divenne	devenus		стала	صارت		
lived	有生命的	liv	リヴ	살았던	vivido	viveu	liv	kiêng	lebten	vissuti	vécue	yaşamış	прожил	عشت	जिया	
impossible	不可能的		インポッシブル	불가능하다	imposible	impossíveis	mustahil		unmöglich	impossibili	impossibles	imkansız	невозможное	المستحيل	असंभव	
obviously	顯而易見地			명백히	obviamente	obviamente	jelas		offenbar	ovviamente	manifestement	besbelli	очевидно			
boyfriend	男朋友	男朋友	彼氏	보이프렌드	novio	namorado	pacar	boyfriend	freundes	fidanzato	copain		бойфренд	خليل	प्रेमी	แฟน
cops	堆	cop	cop	경찰	polis	tiras	polisi	cớm	polizisten	sbirri	flics	polisleri	полицейские	الشرطي	पुलिसवाले	
loves	愛	戀愛	lov	사랑	ama	ama	kyk	yêu	lieben	ama	aime	aşklar	любит	يحب		
liked	喜歡	讚	すき	좋아한	gustado	gostou	suka	khoái	gemocht	piaciuti	apprécié	beğendi	понравилось	مثل		ถูกใจ
likes	愛好的事物	讚	すき		gusta	curtidas	suka	thích	mögen	piace	aime	seviyor	лайки	يحب	पसंद	ถูกใจ
wrote	write的過				escribí	escreveu	tulis	viết	schrieben	scritto	écrivit	yazdı	писал	كتبت	लिखा	เขียน
james	詹姆斯	詹姆士	ジェームス	제임스	santiago	jaime	yakobus	james	jakob	giacomo	james	james	джеймс	جيمس	जेम्स	เจมส์
continues	繼續		続行	계속	continúa	continua	berlanjut		weiter	prosegue	poursuit	devam	продолжаются	يستمر		
mmm	毫微米	mmm		mmm	mmm	mmm	mmm	mmm	mmm	mmm	mmm	hımm	ммм			
singing	歌唱	歌聲	歌う	노래	canto	cantando	menyanyi	hát	gesang	canto	chant	şarkı	поет	غناء	गाना	ร้อง
eating	喫	吃	食べる	먹다	comiendo	comendo	makan	ăn	fressen	mangiare	manger	yiyor	ем	ياكل	खाने	กิน
putting	投擲	推桿			poniendo	colocando	put	khều	putten	putt	putt	koymak				
stuck	stick的過				atascado	presa	terjebak	dính	geklebt	bloccato	coincée	sıkışıp	застрял	عالقا		ติด
grunts	作呼嚕聲		イサキ		gruñidos	grunhidos					grogne					
max	最大	最多	マックス	맥스	máx	máx	maks	đa	maximal	massimo	maxi	maksimum	макс	ماكس	अधिकतम	แม็กซ์
seconds	次級品	秒	番目	둘째	segundos	segundos	detik	giây	sekunde	secondi	secondes	saniye	секунды	ثواني	सेकेण्ड	วินาที
gives	付出		与える	give	da	confere	giv	cung	gibt	dona	giv	verir	даёт	يعطي	देता	
cheers	乾杯	歡呼聲	チアー	힘내	salud	felicidades	bersulang	zô	prost	tifare	tchin	eyvallah		هتاف	चियर्स	เชียร์
promised	承諾	允諾	約束	약속	prometida	prometido	dijanjikan	hứa	versprochen	promise	promise	soz	обещал	وعدت		
henry	亨利	亨利	ヘンリー	헨리	enrique	henrique	henry	henry	heinrich	enrico	henri	henry	генрих	هنرى	हेनरी	
staying	剛性結合	留	滞在	머무르지	quedarse	permanecendo	tetap	stay	bleiben	soggiorno	rester	kalıyorum	остаюсь	ابقي	रहने	
dreams	夢想	夢	ドリーム	드림	sueños	sonha	mimpi	mơ	träumt	sogni	reves	hayaller	сны	احلام	सपने	ฝัน
holding	把持	持有	持株		aguantando	segurando	menahan	lay	betrieb	holding	holding	holding	держится		पकड़कर	อุ้ม
suddenly	突然		突然	갑작스럽게	repentinamente	subitamente			plötzlich	improvvisamente	subitement	birden	неожиданно	فجاة	एकाएक	ทันใด
lots	大量		ロット	많이	lotes	lotes	lot	lot	viele	lotti	lots	lut	много	الكثير	लोट	
aah	裝甲榴彈炮				aah	aah	aah		ahh	aah	aah	aah			आह	
passed	已被傳遞的	傳球	合格	패스	pasó	passou	berlalu	tan	weitergegeben	superato	passer	geçmiş	прошли	مرت		ผ่าน
summer	夏季	夏日	なつ	여름	verano	verão	summer	hè	sommerferien	estate	eté	yaza	лето	صيفي	ग्रीष्म	ซัมเมอร์
bob	剪短	bob	ボブ		bob	beto	bob	bob	bob	bob	bob	bob	боб	بوب		บ็อบ
listening	聽	聆聽	聞く	듣다	escuchando	escutar	mendengarkan	nghe	hört	ascolto	ecouter	dinliyor	слушаю	يستمع	सुनना	
everywhere	各處			어디서나	dondequiera		kemanapun		überall	dovunque	partout	heryerde	всюду			
turns	轉彎	轉	ターン	턴제	giros	transforma	bergantian	farges	verwandelt	trasforma	virages	dön	поворачивается			
ow	啊唷															
gasps	喘氣				suspiros	suspiros	terengah	gasp		gasp			вздох			
rings	吊環	環	リング	반지	anillos	argolas	cincin	nhẫn	ringe	anelli	bagues	halkalar	кольца	الحلقات	छल्ले	วงแหวน
named	被指名的	南	named	nam	nombrada	nomeada	bernama	nam	genannt	nam	nommée	adında	назвал	سميت	नामित	
picked	精選的	挑	ピック		elegir	palheta	dipetik	chọn	ausgesucht	scegli	pick	seç	выбрала		उठाई	
paris	巴黎	巴黎	パリス	파리	parís	paris	paris	paris	paris	parigi	paris	paris	париже	باريس	पैरिस	ปารีส
danny	丹尼	danny	ダニー	대니	dany	danni	dimas	danny	danny	danny	dany	danny	дэнни	داني	डैनी	
allowed	允許	允許	許可	허용	permitida	permitido	diizinkan	phép	erlaubte	permesso	autorisé		разрешены	مسموح	अनुमति	อนุญาต
orders	牧師職	命令	命令	주문	encargos	ordens	perintah	lệnh	bestellungen	ordinanze	ordonnances	siparişler	заказы	الطلبات	आदेश	
arrived	抵達	抵達		도착했다	llegaron	chegou	tiba	đến	eingetroffen	arrivato	arrivés	vardım	прибыл	وصل		
nick	刻痕		ニック		nick	nick	nick	nick	nick	nick	nick	nick	ника	نيك	निक	นิค
played	玩耍	玩	遊ぶ	놀이	jugaron	jogado	diputar	chơi	spielte	suonato	joués	oynadı	играли	لعبت	निभाई	เล่น
london	倫敦	倫敦	ロンドン	런던	londres	londres	banjarmasin	đôn	london	londra	londres	londra	лондоне	لندن	लंदन	ลอนดอน
feelings	感情	感受	気持ち	감정	sentimientos	sensações	perasaan		gefühle	sentimento	sentiments	duygularını	чувства	المشاعر	भावनाएँ	
alex	開放網路檔案係		アレックス	알렉스	alex	alex	alex	alex	alex	alex	alex	alex	алекс	اليكس	अलेक्स	
dollars	美元	美元	ドル	달러	dolares	dolares	dollar	đôla	dollar	dollari	dollars	dolar	доллары	الدولارات		ดอลลาร์
nine	九	九	きゅう	아홉	nueve	nove	sembilan	chín	neun	nove	neuf	dokuzu	девять	تسع	नौ	เก้า
earlier	早的	早先		아까	anterior		sebelumnya		zuvor				ранее		पहले	
jim	吉姆	jim	ジム	다짐	jim	jim	jim	jim	jim	gianni	jim	jim	джим	جيم	जिम	จิม
legs	木頭支架	腿		다리	patas	pernas	kaki	chân	beine	zampe	cuisses	bacak	ножки	ارجل	टाँगे	ขา
according	相符的				segun		menurut	accord	entsprechend		accord			وفقا		
bigger	更大的	更大				maiores			größer				крупнее	اكبر	बडे	
grunting	呼嚕的		イサキ		gruñidos	grunhidos					grognement			الشخير		
helping	幫助	幫助	ヘルプ	돕다	ayudando	ajudando	menolong	cứu	helfen	aiutare	aidant	yardım	помогаю	المساعدة		
closed	關閉的	clos	閉店	비공개	cerrada	fechou	ditutup	đóng	abgeschlossen	chiusi	fermée	kapalı	закрыта	مغلقة	बंद	ปิด
names	名字	人名	名前	이름	nombres	nomes	nama	tên	namen	nomi	noms	isimler	названия	اسماء		ชื่อ
jimmy	鐵撬	jimmy		지미	jaime	jimmy	jimmy	jimmy	jimmy	jimmy	jimmy	jimmy	джимми	جيمى	जिमी	
ways	方法		ウェイ	방법	formas	maneiras	cara	cách	wege	modi	façons	yolları	способы	السبل	तरीके	วิถี
keeping	保管		キープ	유지	mantener	mantendo	menjaga	giữ	halten	tieni	maintenir	tutmak		احتفظ		
helped	幫助	幫助	ヘルプ	돕다	ayudó	ajudei	terbantu	cứu	geholfen	aiutato	aidé	yardım	помогло	ساعدت		
fired	因禍得福	消防	fir	불	despedidos	disparado	ditembakkan	thải	entlassen	licenziata	virée	kovulmuş	уволили	النار		
tony	高貴的	tony	トニー	토니	toni	tony	tony	tony	tony	tony	tony	tony	тони	توني	टोनी	โท
locked	上鎖的	鎖定	ロック	잠겨	cerrada	trancado	terkunci	khóa	abgeschlossen	bloccato	verrouillé	kilitli	заблокирован	مقفل	तालाबंद	ล็อค
adam	亞當	亞當	アダム	아담	adán	adão	adam	adam	adam	adamo	adam	adem	адам	ادم	एडम	อดัม
starts	開創		開始	시작	inicia	inicia	mulai	khởi	startet	comincia	débute	başlar	начинается	يبدا		
sold	sell的過去	賣	落札	팔렸다	vendida	vendida	terjual	bán	verkauft	venduti	vendues	satılmış	продается	تباع	बेची	ขาย
figured	有形狀的	圖	フィギュア	그림	figura	figura	figur		abbildung	figura	chiffre	figür	подумал	احسب		
ringing	響亮的	響鈴	耳鳴り	울림	sonando	ringue	dering	reo	läuten	anello	sonner	çalıyor	звон	ترن	बज	
hiding	隱匿	隱藏	hid	hid	escondiendo	esconder	menyembunyikan	trốn	ausblenden	nascondersi	cachette	saklanan	скрывает	اخفاء	छुपाना	ซ่อน
steve	史蒂夫	steve	スティーブ	스티브	steve	steve	steve	steve	steve	stefano	steve	steve	стива	ستيف	स्टीव	
seemed	裝作				pareció	parecia			schien	sembrava	sembla		казалось	بدت	लगा	
written	書面的	書寫	筆記	서면	escrito	escrito	tertulis		schriftlich	scritti	ecrit	yazılmış	написано	كتب	लिखी	เขียน
stole	女用披肩		ストール	훔쳤다	robó	roubaram	mencuri		stahlen	rubati	volée	çaldı	украли	سرقت	चुराया	
plans	計畫	計劃	計画	플랜	planos	planos	rencana	plan	pläne	piani	plans	planlar	планы	الخطط	योजनाएँ	แผน
built	build的過	建			construidos	construída	membangun		aufgebaut	costruite	construite	inşa	построенный	بنيت	बनवाया	สร้าง
closer	關閉者	更近	近い	가까워			closer	closer	enger			yakına	ближе	اقرب	करीब	ใกล้ๆ
sarah	薩拉	sarah	サラ	사라	sara	sara	dedy	sarah	ulrike	francesca	sarah	sarah	сара	ساره	सारा	
groans	呻吟				gemidos		erangan		stöhnen		gémissements		стоны			
apparently	表面上		どうやら		aparentemente	aparentemente	rupanya		anscheinend	apparentemente	apparemment	anlaşılan	очевидно		जाहिर	เห็นๆ
richard	理查德	理查	リチャード	리차드	ricardo	ricardo	richard	richard	richard	riccardo	richard	richard	ричард	ريتشارد	रिचर्ड	
losing	損失的	輸	los	lose	perder	perder	kalah	thua	verlieren	perdere	perdant	kaybetmek	проиграть	لوس	खोने	
mommy	媽咪		マミー		mami	mãezinha	mamah	mẹ	mami	mammina	maman	anne	мамочка		मम्मी	
dogs	瘦狗類	犬	いぬ	개들	perro	cães	anjing	chó	hunden	cani	chiens	köpek	собак	كلاب	कुत्ते	สุนัข
lee	背風處	李	リー		lee	lee	lee	lee	lee	lee	lee	lee	ли	ليي	ली	ลี
showed	show的過去	展示	ショー	표시	mostré	mostrei	tunjukkan	xem	zeigte	mostrò	montré	gösterdi	показал	اظهرت	दिखाया	
billy	警棍	billy	ビリー	빌리	billy	billy	billy	billy	billy	billy	billy	billy	билли	بيلي	बिली	
keeps	罐籠座		キープ	유지	mantiene	mantém	keep	giữ	bewahren	tiene	maintenir	tutar	держит	يبقي		
hoping	希望	希望	希望	희망	esperanza	esperando	berharap	mong	hoffen	sperando	espérant	umarak	хоп	الامل	उम्मीद	หวัง
jane	簡	簡	ジェーン	제인	juana	joana	yeni	jane	jane	jane	jeanne	jane	джейн	جاين	जेन	เจน
wondering	覺得奇怪的		ワンダー	궁금해	preguntándose	imaginando	heran	wonder	wunder	meraviglia	émerveillement	merak	чудо	عجب		
sweetheart	心上人		恋人	연인	corazoncito	amorzinho	sayang		liebling	dolcezza	chérie	birtanem	солнышко		जानेमन	
fuckin	該死的						fuckin									
cheering	歡呼		応援	응원	animar	torcendo	bersorak	cheer	jubeln	tifo	acclamations	tezahürat	аплодисменты	الهتاف	जयकार	
walked	走路	步行	散歩	산책	caminó	andei	berjalan	walke	gelaufen	camminato	marchaient	yürüdüm	ходил	مشت		
flying	飛的	飛	飛ぶ	플라잉	volando	voando	terbang	bay	fliegende	volare	volants	uçan	полёт	طيران	उड़न	ฟลาย
knowing	博學的	明知			sabiendo	conhecendo	mengetahui	biết	wissend	sapiente	sachant	bilmek	зная	اعلم		
clearly	清楚地			명확하게	claramente	claramente	jelas		eindeutig	chiaramente	manifestement	açıkça	явно	بوضوح		ชัด
agreed	同意的	議定	同意	합의	acordado	acordado	setuju		stimmte	concordato	accepté	kabul	согласился	اتفق	सहमति	
johnny	男人	johnny	ジョニー	조니	johnny	johnny	johnny	johnny	johnny	johnny	johnny	johnny	джонни	جوني		
tommy	配給面包		トミー	토미	tommy	tommy	tommy	tommy	tommy	tommy	tommy	tommy	томми	تومي		
stars	明星類	星星	ほし	별	estrellas	estrelas	bintang	stars	sternen	stelle	etoiles	yıldız	звёзды	النجوم	तारों	ดวงดาว
faster	加快								rascher			hızlı	быстрее		तेज़	
cars	中美洲研究站	車	くるま	자동차	coche	automóveis	mobil	oto	autos	automobili	voitures	araba	автомобили	السيارات	कार	รถยนต์
folks	人們	鄉親	フォーク	포크	folk	folk	engga	folks	leute	folk	folk	ahali				
grandma	奶奶	奶奶		할머니	abuela	vó	nenek	ngoại	großmutter	nonna	mémé	babaanne	бабушка	الجدة	दादी	ยาย
shows	秀場	顯示	ショー	표시	espectáculos	mostra	memperlihatkan	khoe	zeigt	spettacoli	spectacles	gösteriyor	показывает	عروض		แสดง
leaves	樹葉	樹葉	葉っぱ	나뭇잎	hojas	folhas	dedaunan	lá	laub	foglie	feuilles	yapraklar	листья	يترك	पत्तो	ใบไม้
shouting	呼喊	喊	シャウト	소리쳐	gritando	gritando	berteriak	la	schreie		crier	bağırmak	крики	الصياح	चिल्लाना	ตะโกน
gotten	get的過去分								bekam							
tells	告訴				decir	conte	beritahu	nói	sagt	racconta	raconte	anlatıyor	рассказывает	يحكي		
lies	躺臥	謊言		거짓말	mentiras	mentiras	kebohongan	nằm	liegt	bugie	mensonge	yalanlar	ложь	الاكاذيب	झूठ	
pulled	牽引的	拉	引っ張る	뽑기	tiren	puxado	ditarik	rút	gezogen	tirata	tirer	çekti	вытащил	سحبت	खींचा	
hanging	絞死	絞刑	絞首刑		colgado	forca	menggantung	vởn	aufhängen	appeso	suspendus	asılı	висит	الشنق	फांसी	ห้อย
stories	故事	故事	記事	이야기	historias	histórias	cerita	truyện	geschichten	storie	histoires	hikâyeler	истории	احداث	कहानियाँ	
held	hold的過去		開催		celebrada	realizada	dipegang	chức	abgehalten	tenuta	tenu	tutulan	провел	عقدت	आयोजित	
possibly	可能				posiblemente	possivelmente			möglicherweise	possibilmente	éventuellement	muhtemelen	возможно		संभवतः	
ought	應該															
eddie	埃迪		エディー	에디	eddie	eddy	eddie	eddie	eddie	eddie	eddy	eddie	эдди	ايدي	एडी	
spoke	輪輻		スポーク		hablé	falou			sprach	parlò		konuştu	говорил			
understood	underst	理解		이해	entendí	percebido	mengerti	hiểu	verstanden	capito	compris	anlaşıldı	поняли	يفهم	समझा	
weapons	武裝切換	武器	武器	무기	armamento	armamento	senjata	khí	waffe	armi	armements	silahları	оружие	اسلحة	हथियार	อาวุธ
jake	滿意的	jake		제이크	jake	jake	jake	jake	jake	jake	jake	jake	джейка	جيك	जेक	
taught	teach的過				enseñado	ensinei	diajarkan	dạy	beigebracht	insegnata	enseignée	öğretti	научил		सिखाया	สอน
robert	警察	羅伯特	ロベルト	로버트	roberto	roberto	robert	robert	robert	roberto	thierry	robert	роберт	روبرت	राबर्ट	
biggest	最大的					maiores	terbesar		größter					الاكبر		
plays	戲劇集	播放	遊ぶ	놀이	obras	joga	memainkan	chơi	stücke	giocare	joue	oynuyor	играет	المسرحيات		
dancing	舞蹈	舞蹈	ダンス	춤	baile	dança	menari	điệu	tänze	ballare	danse	dans	танцуют	يرقص	नाचना	เต้น
martin	馬丁	馬丁	マーティン	마르틴	martín	martín	martinus	martin	martin	martino	martín	martin	мартин	مارتن	मार्टिन	
chris	克裡斯	chris		크리스	cris	cris	chris	chris	chris	chris	christophe	chris	крис	كرس	क्रिस	
bringing	帶來	帶	持ち込み		trayendo	trazendo	membawa	mang	mitbringen	portando	apportant	getiriyor	принести	احضار		การนำ
dropped	拋踢球得分的			떨어짐		caiu	dijatuhkan		fiel		chuté		уронил	اسقطت		
lied	歌曲	謊言		거짓말	mentido	menti	berbohong		belogen	mentito	menti	yalan	солгал	كذبة		
aw	哦！噢！															
greatest	最大的				greatest	greatest	terbesar		größte	greatest			величайших	اعظم	महानतम	
games	體操課	遊戲	ゲーム	게임	juegos	jogos	permainan	gam	spiel	giochi	jeux	oyun	игры	المباريات	गेम्स	เกมส์
dressed	穿好衣服的	裙	ドレス	드레스	vestida	vestida	berpakaian	váy	gekleidet	vestita	habillé	giyinmiş	одеты	فستان	वेश	
arrested	被捕的	被捕	逮捕	체포	detenida	detido	ditahan		inhaftiert	arrestati	arrêtés	tutuklanmış	арестованных	اعتقل	गिरफ्तार	
checked	有格子圖案的	檢查	確認	체크	comprobado	verificados	diperiksa	tra	überprüft	controllato	vérifiés	kontrol	проверил	تحقق		
breaking	斷開	突破	速報	깨짐	rompiendo	quebrando	breaking	phá	zerbrechen	rompere	brisant	kırılma	взлом	تكسر	तोड़ने	
noticed	注意	通知	告示	공지	notado	notada	diperhatikan	chuông	bemerkte	notati	remarquée	fark	заметил	لاحظت		สังเกต
screams	尖叫 ~發出尖	尖叫	叫び声		gritos	gritos	pekikan	hét	schreie	grida	hurlements	çığlıkları	крики	صيحات	चिल्लाती	
older	年長的	年長		이전	mayores				ältere		âgées	yaşlı	старше	الاقدم	पुराने	
soldiers	士兵	士兵	兵士	군인	soldados	soldados	tentara	binh	soldaten	soldati	soldats	askerler	солдаты	جنود	सैनिकों	ทหาร
training	訓練	培訓	電車	기차	tren	formação	berlatih	luyện	ausbildung	formazione	formation	antrenman	подготовка	التدريب	प्रशिक्षण	
prepared	準備好的		準備	준비하기	preparado	preparada	dipersiapkan		zubereitet	preparati	préparés	hazırlandı	подготовленный	استعداد		
grandpa	爺爺	爺爺	おじいちゃん	할아버지	abuelito	avô	kakek	nội	großvaters	nonno	pépé	dedem	деда	جدي	दादाजी	ปู่
paying	支付的	付費	支払う	지불	pagar	pagar	membayar	trả	bezahlen	pagare	payant	ödemek	платит	الدفع		
charles	查爾斯	charles	シャルル	샤를	carlos	carlos	charles	charles	karl	carlo	charles	charles	шарль	شارل	चार्ल्स	ชารลส์
chinese	中文	中文	中国語	중국인	chinos	chineses	tionghoa		chinesischer	cinese	chinois	çinliler	китайская	الصينيون	चाइनीज	จีน
truly	真實地				realmente	verdadeiramente	sesungguhnya		wahrhaft	veramente	vraiment	gerçekten	воистину			
honestly	真誠地		正直	솔직히	sinceramente	sinceramente	sejujurnya		ehrlich	onestamente	honnêtement	dürüstçe	честно	بصراحة		
bro	兄弟		bro		hermano	mano	bro	bro	bruder	fratello	frangin	kanka	бро	اخي	भाई	
bobby	警察		ボビー	바비	bobby	bobby	bobby	bobby	bobby	bobby	bobby	bobby	бобби	بوبي		
sweetie	情人				cariño	amorzinho	sweetie		süßer	tesoro		tatlım			स्वीटी	
numbers	數字	數字	数字	숫자	numeros	numeros	bilangan	số	telefonnummern	numeri	numéros	numaralar	цифры	الارقام	संख्याएँ	หมายเลข
whoo						whoo		hú								
perfectly	完全地			완벽하게	perfectamente	perfeitamente			perfekt	perfettamente	parfaitement		идеально			
amy	艾米	amy	エミー	에이미	amy	amy	adinda	amy	amy	amy	amy	amy	эми	ايمى	एमी	
forgotten	forget的	遺忘		잊혀진	olvidado	esquecida	dilupakan	quên	vergessen	dimenticata	oubliés	unutuldu	забыл	نسيت		ลืม
papa	爸爸				papá	papá	papa	papa	papa	papà	papa		папа		पापा	
invited	邀請	邀請	招待	초대	invita	convidou	mengundang	mời	eingeladene	invitati	invité	davetli	приглашен	دعا	आमंत्रित	เชิญ
easier	更簡單								leichter				проще	اسهل		
hurts	痛癢	傷害	痛む	아파	duele	magoa	sakit	đau	schmerzt	ferisce	blesse	acıyor	болит	يضر		เจ็บ
roger	對!		ロジェ		roger	rogério	roger	rõ	rogers	ruggero	reçu	roger	роджер	روجر	रोजर	
kim	金姆	金	キム		kim	kim	kim	kim	kim	kim	kim	kim	ким	كيم	किम	คิม
heads	正面朝上的	頭	ヘッズ	원수	cabezas	cabeças	kepala	đầu	köpfen	testa	tête	tura	орёл	رؤوس		หัว
pieces	匹頭		ピース	조각	trozos	pedaços	potongan	rách	stück	pezzi	morceaux	parçaları	куски	القطع	टुकड़ो	ชิ้น
letting	租金		lett		lett		membiarkan		lassen		lett		lett			
began	begin的過				empezó	começou			begonnen	cominciò	commencé		началось			
aye	贊成票				aye		aye	aye	aye	aye	aye				बल्कि	
jeff	傑夫	jeff	ジェフ	제프	jeff	jeff	jeff	jeff	jeff	jeff	jeff	jeff	джеф	جيف	जेफ	เจฟ
balls	胡說八道	丸子	ボール	공		tomates	bola	bi	kugeln	palline	boules	toplar	шарики	الكرات	गेंदों	ลูกบอล
destroyed	被毀	消滅	破壊された	파괴됨	destruida	destruídos	dihancurkan	hỏng	vernichteten	distrutta	détruite	imha	уничтожен	دمر	नष्ट	ทำลาย
ended	結束的	終結	終了	종료되었습니다	terminó	terminou	berakhir	kết	beendet	fine	fin	bitir	закончилось	نهاية		
stolen	steal的過			도난	robada	roubadas	dicuri	chôm	gestohlene	rubate	volée	çalınmış	украли	سرقت	चोरी	
surely	的確地			확실히	seguramente	certamente			gewiss	sicuramente	sûrement				बेशक	
matters	事項		事項	물질	materia	matéria	penting		angelegenheit			madde	материя	مسائل		
selling	賣的	銷售	販売	판매	vendiendo	vender	jual	bán	verkaufe	vendere	vendre	satıyor	продажа	بيع		ขาย
believed	相信		信じる	믿기	creyó	acreditou	diyakini	tin	glaubten	creduto	croyait	inan	верила	اصدق		
sunday	星期日	星期日	日曜日	일요일	domingo	domingos	minggu		sonntag	domenica	dimanches	pazar	воскресенье	الاحد	रविवार	อาทิตย์
threw	throw的過				tiró	deitou		thảy	warf			attı	бросил	رمى	फेंका	โยน
created	創造的	創建	作成	생성	creó	criadas	tercipta	tạo	geschaffen	creato	créée	yaratılmış	созданные	خلق	बनाए	สร้าง
realized	實現的		実現	실현		percebido	sadar		realisiert	realizzata	réalisé			ادرك	एहसास	ตระหนัก
students	學生	學生	生徒	학생	alumno	alunos	pelajar	bmi	schüler	studenti	étudiants	öğrenciler	учащиеся	طلاب	छात्रों	นักศึกษา
bodies	正文	屍體	本文	시체	órganos	corpos	badan	thân	karosserien	corpi	organes	bedenler	тел	الاجسام	लाशें	ร่างกาย
opened	打開	開	オープン	개설	inaugurado	aberta	dibuka	download	eröffnet	aperto	ouvert	açıldı	открыл	فتحت	खोला	
bucks	雄鹿隊	降壓	バックス	벅스	bucks	bucks	dolar	buck	mäuse	bucks	buck	buck	баксов	بوك		
kevin	凱文	kevin	ケヴィン	케빈	kevin	kevin	kevin	kevin	kevin	kevin	kévin	kevin	кевин	كيفن	केविन	
ryan	賴安	瑞安	ライアン	라이언	ryan	ryan	ryan	ryan	ryan	ryan	ryan	ryan	райан	راين	रयान	
dan	段	丹	ダン		dan	dan	dan	dan	dan	dan	dan	dan	дан	دان	दन	แดน
opens	打開	開	開く	열립니다	abre	abre	dibuka	download	eröffnet	apre	ouvre	açar	откроется	يفتح		
followed	跟隨的	跟著	フォロー	팔로우	seguido	seguido	diikuti	theo	gefolgt	seguito	suivis	takip	последовало	تبعت		ตาม
england	英格蘭	英國	イギリス	잉글랜드	inglaterra	inglaterra	inggris		grossbritannien	inghilterra	angleterre	ingiltere	англии	انجلترا	इंग्लैंड	อังกฤษ
letters	字母	信	てがみ	편지	letra	cartas	huruf	thư	buchstaben	lettere	lettres	mektuplar	буквы	الاحرف	अक्षर	
daniel	丹尼爾	丹尼爾	ダニエル	다니엘	daniel	daniel	daniel	daniel	daniel	daniele	daniel	daniel	дэниэл	دانيال	डैनियल	
anna	安娜	安娜	アナ	안나	ana	ana	anna	anna	anna	anna	anna	anna	анна	انا	अन्ना	
stayed	停留	留	滞在	머무르지	permanecieron	fiquei	tetap	stay	blieben	soggiornato	resté	kaldım	остались	بقيت	रुके	
falling	落下的	墜落	落下	떨어지고	cayendo	caindo	berjatuhan	rơi	fallende	caduta	tomber	düşmek	падение	سقوط	गिरने	
ends	目的	末端	終了	종료	finaliza	pontas	berakhir	kết	endet	finisce	extrémités	bitiyor	концы	ينتهي		
thousands	數千	數千		수천만	mil	milhares	ribuan	nghìn	tausender	migliaia	milliers	binlerce	тысячи	الاف	हज़ारो	พัน
happiness	快樂	幸福	ハピネス	행복	felicidad	felicidade	kebahagiaan		zufriedenheit	felicità	bonheur	mutluluklar	счастья	سعادة	सुख	สุข
eric	科教資源資訊中	eric		에리크	erick	eric	eric	eric	éric	erik	éric	eric	эрик	ايريك		
forced	被迫的	被迫	フォース	강제	obligado	forçadas	dipaksakan	buộc	erzwungene	forzato	forcé	zorla	принудительный	اجبرت	मजबूर	บังคับ
indistinct	不清楚的				indistinto					indistinto			невнятно			
received	被一般承認的	接收	受け取り	받았습니다	recibidas	recebida	diterima	nhận	erhaltene	ricevuta	reçu	alındı	получено	استقبل	प्राप्त	
friday	星期五	星期五	金曜日	금요일	viernes	sexta	jumat		freitag	venerdì	vendredi	cuma	пятницу	الجمعه	शुक्रवार	ศุกร์
expecting	懷孕的		expect	기대	esperando	esperando	menduga		erwartet	aspettarsi			ожидаю	اتوقع		
babe	小孩		ベイブ	자기	nena		babe	babe	baby	piccola	bébé	bebeğim	детка	حبيبتي	बेबे	
thomas	多馬	托馬斯	トマス	토머스	tomás	tomé	thomas	thomas	thomas	tommaso	thomas	thomas	томас	توماس	थामस	โธมัส
saturday	星期六	星期六	土曜日	토요일	sábados	sábados	sabtu		samstag	sabato	samedi	cumartesi	суббота	سبت	शनिवार	เสาร์
lines	台詞	線條	直線	라인	líneas	linhas	baris	dòng	linien	linee	lignes	hatlar	строк	السطور	पंक्तियां	บรรทัด
expected	預期的	預計	期待	예상	esperaban	esperava	diduga		erwartete	attese	attendus	bekleniyor	ожидалось	المتوقع	प्रत्याशित	คาด
ordered	安排好的	訂購	オーダー	순서	ordenados	ordenados	terurut		bestellten	ordinata	commandés	düzen	заказали	امرت		สั่ง
slowly	慢慢地	慢慢地	ゆっくり	천천히	despacito	devagarinho	perlahan		langsam	lentamente	lentement	yavaş	медленно	ببطء	धीरे	ค่อยๆ
slept	sleep的過				dormido	dormi			schliefen	dormito	dormi	uyumuş	спала	نمت		
signed	有符號的	簽名	サイン	기호	firmado	assinado	menandatangani	ký	signiert	firmato	signées	imzaladı	подпись	موقعة	हस्ताक्षरित	เซ็น
brings	帶來	帶	持ち込み		trae	traz	bawa	mang	bringt	portate	apporte	getiren	приносит	يجلب		
failed	已失敗的	失敗	失敗	실패	fracasado	falhado	gagal	mài	gescheitert	fallita	échec	başarısız	провал	فشل	विफल	
easily	容易地		楽々	쉽게	fácilmente	facilmente			leicht	facilmente	facilement	kolaylıkla	легко			ง่ายดาย
discovered	發現	發現	発見	발견됨	descubierto	descobriram	ditemukan		entdeckte	scoperti	découvert	keşfetmiş	обнаружен	اكتشفت	खोजा	
based	立基於	基於	塩基	기반	basada	baseado	didasarkan	dựa	basiert	basato	basée	temelli	основано	قائم	आधारित	
cares	中心諮詢服務	車	くるま	자동차	coche	carro	peduli	xe	interessiert	auto	voitures	araba	заботится	يهتم	परवाह	สน
san	存儲區域網	san	サン		san	san	san	san	san	san	san	san	сан	سان	सान	ซาน
scott	斯科特	scott	スコット	스콧	scott	scott	scott	scott	scott	scott	scott	scott	скотт	سكوت		สก็อตต์
sees	擴展企業應用套	見	見る	보다	véase	veja	lihat	xem	sieht	vede	voit	görür	видит	بصير		
basically	基本上	基本上		기본적으로	básicamente	basicamente			grundsätzlich	fondamentalmente	essentiellement	temelde		اساسا	मूलतः	
al	算法語言															
covered	隱蔽著的	覆蓋	表紙	커버	cubierta	coberto	tertutupi	bìa	erfaßt	coperti	couvert	kaplı	охватывает	غطى		ครอบคลุม
russian	俄國人	俄語	ロシア	러시아인	rusia	russa	rusia	nga	russisch	russi	russes	rus	русская	روسي	रूसी	รัสเซีย
ohh	噢												ооо			
sending	發送	送出	送信	보내기	enviando	envio	mengirim	gửi	schicken	invio	envoyant	gönderiliyor	отправка	ارسال		ส่ง
streets	街道	街道	ストリート	거리	calle	ruas	jalanan	phố	strassen	strade	rues	sokak	улицы	شوارع	सड़कें	
pete	皮特		ピート	피터	pete	pete	pete	pete	pete	pietro	pete	pete	пита	بيت	पीट	พีท
ed	電子設備															
members	成員	成員	メンバー	멤버	diputados	sócios	anggota		mitgliedern	membri	membres	üye	членов	الاعضاء	सदस्यों	สมาชิก
kate	凱特	kate	ケイト	케이트	kate	kate	kate	kate	katja	kate	kate	kate	кейт	كيت	केट	เคท
returned	被送回的	返回	リターン	반납	regresó	retornado	dikembalikan		kehrte	restituita	retourné	dönüş	вернулся	عاد	लौटाया	
harder	更難的								härter				сложнее			
fbi	美國聯邦調查局	fbi	fbi	fbi	fbi	fbi	fbi	cục	fbi	fbi	fbi		фбр		एफबीआई	
showing	顯示	顯示	ショー	표시	mostrando	mostrando	memperlihatkan	xem	zeigen	mostrando	montrant	gösteriyor	отображение	اظهار	प्रर्दशित	
dave	戴夫	dave	デーヴ	데이브	dave	dave	dave	dave	dave	dave	dave	dave	дэйв	دايف	डेव	เดฟ
buried	埋葬的	埋	埋葬	묻어	sepultado	sepultado	dimakamkan	chôn	vergraben	sepolte	enfoui	gömülmüş	похоронили	دفنت	दफन	ฝัง
brian	布萊恩	brian	ブライアン	브라이언	brian	brian	brian	brian	brian	brian	brian	brain	брайан	براين	ब्रायन	
changes	變化	變更	変更	변화	modificaciones	mudanças	perubahan	chang	änderung	modifiche	modifications	değişiklikler	изменения	تغيرات	परिवर्तन	เปลี่ยนแปลง
maria	瑪麗亞	瑪利亞	マリア	마리아	maría	maria	maria	chư	marija	maria	maría	maria	мария	ماريا	मारिया	
gosh	唉						gosh	ơi	mensch							
ruined	毀滅的		廃墟	파멸	arruinada	arruinada	hancur	hỏng	ruiniert	rovinata	ruinés	mahvolmuş	разрушена	خرب		
william	威廉	威廉		윌리엄	guillermo	willian	william	william	wilhelm	guglielmo	guillaume	william	уильям	ويليام	विलियम	
japanese	日本人	日本人	国語	일본어	japonesas	japonesa	jepang	nhật	japanische	giapponesi	japonais	japonlar	японские	ياباني	जापानी	ญี่ปุ่น
sooner	搶先佔有土地者								eher					عاجلا		
larry	拉裡	larry	ラリー	래리	larry	larry	larry	lary	larry	larry	larry	larry	лари	لارى	लैरी	
ears	電聲額定係統	耳		귀	orejas	orelhas	telinga	tai	ohren	orecchi	oreilles	kulaklar	уши	الاذان	कानों	หู
simon	西蒙	西蒙	シモン	시몬	simón	simão	simon	simon	simon	simone	simon	simon	симон	سايمون	साइमन	
hidden	隱藏的	隱藏	隠し	숨김	ocultas	ocultado	tersembunyi	phone	verborgene	nascosto	masquée	gizlenmiş	скрытая	مخفي	छुपा	ซ่อน
cos	餘弦		cos	cos	cos	cos	cos	cos			cos			كوس		
personally	親自地	親自		개인적으로	personalmente	pessoalmente	pribadi		persönlich	personalmente	personnellement	şahsen	лично	شخصيا		
jerry	草率的	jerry	ジェリー	제리	jerry	jerry	jerry	jerry	jerry	jerry	jerry	jerry	джерри	جيري	जेरी	
eggs	雞蛋	蛋	たまご	계란	huevo	ovos	telur	trứng	eier	uova	œufs	yumurta	яйца	البيض	अंडे	ไข่
goin	全球觀測資訊網						goin						goin			
andy	安迪	安迪	アンディ	앤디	andy	andy	andy	andy	andy	andy	andy	andy	энди	اندي	एंडी	
growing	成長的	生長	栽培	성장	crecer	crescendo	berkembang	trồng	wachsenden	crescente	grandir	büyüyen	растет	المتزايد		โต
jason	詹森	jason		제이슨	jasón	jason	jason	phúc	jason	giasone	jason	jason	джейсон	جاسون	जेसन	
caused	引起	原因	原因	원인	causado	causado	penyebab	chi	verursachte	causato	causée	sebebi	причиной	سببت		
beeping	嘟嘟響	嘟嘟	ビープ		pitido	apitar	berbunyi	bíp	piep	bip	bips	bip		التصفير		
points	轉軌器	點數	ポイント	점수	puntos	pontos	titik	điểm	punkten	punti	points	puan	точек	النقاط	बिंदु	แต้ม
dating	記日期的	約會	デート	연애	citas	namoro	kencan	dating	partnersuche	appuntamenti	rencontres	çıkmaya	свидания	تواعد	डेटिंग	
santa	聖誕老人	聖誕老人	サンタ	산타	santa	santa	sinterklas	trã	weihnachtsmann	babbo	santa	santa	санту	سانتا	संता	ต้า
yelling	叫喊	喊	エール	yell	gritos	gritando	berteriak		schreien	urlando	hurlements	bağırmak	крики	الصراخ	किलकारी	
nights	每夜	夜晚	よる	밤에	noches	noites	nights	đêm	nächte	notti	nuitées	geceler	ночи	الليالي	रातें	ค่ำคืน
runs	順串	跑	ジョギング	달리기	carreras	runs	lari	gân	rennt	corre	courir	koşar	бежит	يدير	रन	
matt	表面暗淡的		マット	매트	mate	matt	matt	matt	matt	matt	matthieu	mat	мэт	مات	मैट	แม็ท
ate	eat的過去式				comi	comeu		ăn	gefressen	mangiato	bouffé	yedim	ел		एट	กิน
grew	grow的過去				creció	cresceram			wuchs	crebbe		büyümüş	рос	نما		
tim	蒂姆	添	ティム	tim	tim	tim	tim	tim	tim	tim	tim	tim	тим	تيم	टिम	ทิม
goodness	仁慈				bondad	bondade	kebaikan		güte	bontà	bonté	iyilik			अच्छाई	
parts	零件	部件	パーツ	부품	repuestos	peças	bagian	phần	einzelteile	parti	pièces	parçalar	запчасти	اجزاء	पार्ट्स	อะไหล่
alan	艾倫	alan	アラン	앨런	alan	alan	alan	alan	alan	alan	alain	alan	алан	الن	एलन	
europe	歐洲	歐洲	欧州	유럽	europa	europa	eropa	âu	europa	europa	europe	avrupa	европу	اوروبا	यूरोप	ยุโรป
cases	案例	案例	事例	케이스	estuches	casos	kasusnya	cas	fälle	casi	cas	vakalar	случаи	الحالات	मामलों	กรณี
winter	冬季	冬	ふゆ	겨울	invierno	inverno	winter	winter	wintersaison	inverno	hiver	kış	зимняя	الشتاء	सर्दियों	
memories	回憶	記憶	思い出	추억	recuerdos	lembranças	memori	ức	erinnerungen	memorie	mémoires	hatıralar	воспоминания	الذكريات	यादें	
buying	買氣	購買	買う	구매	compra	comprando	pembelian	mua	kaufen	acquisto	achat	satın	покупка	شراء	क्रय	ซื้อ
dna	脫氧核糖核酸	dna	dna	dna	adn	adn	dna	adn	dns	dna	adn	dna	днк	dna	डीएनए	ดีเอ็นเอ
bleep	嗶嗶聲					bleep										
lisa	麗莎	lisa	リサ	리사	lisa	lisa	lisa	lisa	lisa	lisa	lisa	lisa	лиза	ليسا	लीज़ा	ซ่า
rights	正當權利	權利	権利	권리	derechos	direitos	hak	quyền	rechte	diritti	droits	hakları	права	حقوق	अधिकार	สิทธิ
smith	鐵匠	史密斯	スミス	스미스	herrero	silva	smith	smith	schmied	fabbro	forgeron	demirci	смит	سميث	स्मिथ	สมิทธ์
planned	計畫了的		予定	예정된	planeado	planeado	merencanakan		geplant	pianificate	prévu	planlı	планируемые	المخطط	नियोजित	วางแผน
emily	埃米莉		エミリー	에밀리	emilia	emily	emily	emily	emily	emily	émilie	emily	эмили	اميلي	एमिली	
victims	受害者	受害人		희생자	victimas	vitimas	korban		opfern	vittime	victimes	kurbanlar	пострадавшие	الضحايا	पीड़ित	
mentioned	提到	提及	言及	언급	mencionado	mencionado	disebut	liễu	erwähnte	menzionato	mentionnée	bahsedilen	упомянутых	ذكرت	उल्लेखित	
warning	警告	警告	警報	경고	aviso	aviso	peringatan	cảnh	warnungen	avviso	alerte	uyarı	предупреждения	التحذير	चेतावनी	เตือน
knocking	爆震內燃機	敲	ノック	노크	golpeando	batendo	mengetuk	cốc	klopft	bussare	frapper	tak	стук	طق		เคาะ
groaning	呻吟				gemido		rintihan		stöhnen		gémissements		стон			
madame	夫人		マダム		señora	madame	madame	madame	mme	madame	madame	madam	мадам	مدام	मेडम	มาดาม
tears	眼淚	淚水		눈물이	lágrimas	lágrimas	tears	lăn	tränen	lacrime	larmes	gözyaşları	слёзы	دموع	आँसू	น้ำตา
reached	到達	已達到	リーチ	도달	alcanzada	atingido	dijangkau	đa	erreicht	raggiunti	atteints	ulaştı	достигнуто	الوصول	पहुंचा	
filled	加滿的	填寫	埋める	채워진	lleno	preenchida	terisi	tô	gefüllt	riempita	remplies	dolmuş	заполнена	ملا	भरे	
kelly	凱利	kelly	ケリー	켈리	kelly	kelly	kelly	kelly	kelly	kelly	kelly	kelly	келли	كيلي	केली	
alice	應用語言接口轉	愛麗絲	アリス	앨리스	alicia	alice	alice	alice	alice	alice	alice	alice	элис	الس	अनीता	
grown	長大的				crecido	crescido	tumbuh		erwachsene	cresciuti		yetişkin	вырос	كبرت		โต
walter	沃爾特		ヴァルター	월터	walter	walter	walter	walter	walther	walter	walter	walter	уолтер	والتر	वाल्टर	
rachel	雷切爾	rachel	レイチェル	레이첼	raquel	raquel	rahel	rachel	rachel	rachele	rachel	rachel	рэйчел	راتشيل	रेचल	
pleased	高興的	懇求		부탁합니다	contento	satisfeito	harap	xin	erfreut	lieto	veuillez	memnun	довольна	يسر	प्रसन्न	ปลื้ม
stops	站點	停止	停車駅	정류장	paradas	paradas	berhenti	dừng	stoppt	fermate	arrêts	durak	остановки	وقف		
secrets	祕密	秘密	秘密	비밀	secretos	segredos	rahasia	secrets	geheimnisse	segreti	secrets	sırlar	тайны	اسرار	रहस्य	
laura	勞拉	laura	ローラ		laura	laura	laura	laura	laura	laura	laure	laura	лора	لورا	लौरा	
finds	發現	找到	find	찾기	hallazgos	achados	temuan	xạo	findet	ritrovamenti	trouve	bulur	находит	يجد	पाता	
younger	年紀較小者		若い	어려		younger	muda	younger	jünger			genç	младшая	اصغر		
rome	羅馬	羅馬	ローマ	로마	roma	roma	romawi	phòng	rom	roma	rome	roma	рим	روم	रोम	โรม
belongs	屬於		属する		pertenece	pertence	milik	thuộc	gehört	appartiene	appartient	aittir	принадлежит	ينتمي		
attacked	攻擊	攻擊	襲撃	습격	atacado	atacado	menyerang	công	attackiert	attaccati	attaqués	saldırdılar	атаковали	هجوم		ทำร้าย
hired	租用	受雇	hir	고용	contrató	contratados	dipekerjakan	hir	angeheuert	assunta	engagée		нанят		नियुक्त	จ้าง
led	lead的過去	led	led	led	liderado	liderado		led	führte	led	led	led	led	قاد		นำพา
powers	權勢	權力	パワーズ	권력	poderes	potências	powers	sục	befugnisse	potenze	pouvoirs	güçleri	полномочия	سلطات	शक्तियों	พลัง
officers	軍官	官	役員	장교	agentes	oficiais	pejabat	quan	beamte	ufficiali	officiers	subay	офицеры	ضباط	अधिकारीयों	
carefully	小心地				cuidadosamente	cuidadosamente		kỹ	vorsichtig	attentamente	prudemment	dikkatle	тщательно			
depends	依賴				depende	depende	bergantung	tùy	hängt	dipende	dépend	bağlı	зависит	يعتمد		
waited	等候	等待	待つ	기다린다	esperado	esperaram	tunggu	khoan	gewartet	aspetta	attendre	beklemiş	подождал	انتظرت		
doin	人名						doin									
forces	勢力	武力	フォース	강제	fuerzas	forcas	memaksa	buộc	streitkräfte	forze	forces	güçler	силы	قوة	बलों	
speaks	講		話す	말하다	habla	fala	berbicara	nói	spricht	parla	parle	konuşuyor	говорит		बोलती	
fought	fight的過				lucharon	lutado			gekämpft	combattuto	combattu	dövüştü	сражались	قاتلت	लड़ा	
answers	答案	答案	答え	대답	respuesta	respostas	jawaban	tời	antworten	risposte	réponses	cevap	ответы	الاجابات	उत्तर	
changing	交換	改變	チャン	바뀌기	cambiar	mudando	mengubah	chang	ändern	cambiando	changeant	değişiyor	меняется	تشانغ	बदलना	
millions	數百萬	百萬	ミリオン	수백만	millones	milhões	jutaan	triệu	million	milioni	millions	milyonlar	миллионов	الملايين	लाखों	ล้าน
offered	提供	優惠	オファー	쿠폰	ofrecido	ofereceu	ditawarkan		angebotene	offerti	offerts	teklifi	предложил	عرضت		เสนอ
carrying	運載	攜帶	運ぶ		portando	transportando	membawa	khiêng	tragen	riporto		taşıma	ношение	تحمل		
faces	臉面	臉	fac	얼굴	cara	caras	muka	mặt	gesicht	volti	visages	yüzleri	лица	الوجوه	चेहरों	ใบหน้า
becomes	變為	成為			convertirse		menjadi		wird	diventa	devient	haline	становится	يصبح		
closes	關	clos	閉じる	닫기	cierra	fecha	menutup	đóng	schliesst	chiude	clos	kapanıyor	закрывает	يغلق		
confused	困惑的	混淆	混乱	혼란	confundidos	confusa	kebingungan	confuse	verwirrt	confusa	perplexe	karıştı	запутался	مشوش	भ्रमित	งง
raised	凸起的	rais		길러	levantado	criado	dibesarkan	vung	angehoben	cresciuto	élevé	büyüttü	подняли	رفعت	उठी	
panting	氣促		パント		pantalón	ofegante	pant	pant		pantalone	haletant	pantolon				หอบ
clears	變明朗	清除	クリア	지우기	aclara	limpo	bersihkan	xoã	klare	limpida	limpide	temizler	очистить	واضح		
watched	注視	觀看	時計	시계	observados	assisti	ditonton	xem	gesehen	sorvegliato	surveillés	izledi	посмотрел	شاهدت	देखा	
arthur	亞瑟	阿瑟	アーサー	아서	arturo	artur	arthur	arthur	artus	artù	arthur	arthur	артур	ارثر	आर्थर	
shots	炮彈	鏡頭	ショット		tomas	tiros	tembakan	phát	schüsse	colpi	coups	atışlar	выстрелы	طلقات	गोले	นัด
lucy	露西	露西	ルーシー	루시	lucía	lúcia	lucy	lucy	lucy	lucia	lucie	lucy	люси	لوسى	लूसी	
dealing	經營行為	交易	ディール	거래	reparte	deal	berurusan	thuận	umgang	deal	aubaine	anlaştık	сделку	التعامل		
phil	哲學	phil	フィル		phil	phil	phil	phill	phil	phil	phil	phil	фила		फिल	ฟิลล์
drove	畜羣				condujo	conduzi		tông	fuhr		conduisait		ехал			
headed	列有標題的	頭	ヘッド	헤드	cabezal	cabeça	menuju	đầu	geleitet	testa	tête	baş	возглавлял	راسي		
babies	嬰兒	嬰兒	赤ちゃん	영아	bebes	bebés	bayi	bé	babys	bimbi	bébés	bebekler	малыши	الرضع	शिशुओं	ทารก
picking	掘	採摘	ピック		recogiendo	colhendo	memetik	chọn	pflücken	scegli	cueillette	seç	выберите			
sat	飽和度	週六	sat	sat	senté	sab	sab	ngồi	sa	sat	assise	oturdum	сидел	جلس	शनि	นั่ง
indian	印度人			인도인	indios	indianos	india		indischen	indiani	indienne	yerli	индийская	هندية	भारतीय	อินเดีย
italian	意大利人	義大利文	イタリアン	이탈리아	italiana	italiana	italia		italiener	italiani	italiennes	italyanca	итальянское	ايطالي	इतालवी	
emma	艾瑪	艾瑪	エマ	엠마	emma	ema	emma	emma	emma	emma	emma	emma	эмма	ايما	एमा	เอ็มม่า
checking	檢查的	檢查	確認	체크	comprobación	verificando	mengecek	tra	überprüfen	controlla	cocher	kontrol	проверяем	تدقيق		
managed	與中央化計畫及	管理	管理	관리하기	administrado	geridos	dikelola		gelungen	gestito	gérée	yönetilen	управляемый	ادارة	कामयाब	
winner	勝利者	勝者	勝者	승리자	ganador	vencedor	pemenang	thang	sieger	vincitore	vainqueur	kazanan	победитель	فائز	विजेता	
monday	星期一	週一	月曜日	월요일부터	lunes	segunda	senin		montag	lunedi	lundi	pazartesi	понедельник	الاثنين	सोमवार	จันทร์
jenny	紡紗機	珍妮	ジェニー	제니	jenny	jenny	jenny	jenny	jenny	jenny	jenny	jenny	дженни	جينى	जेनी	
chose	動產				eligió	escolheu			auserwählt		choisit	seçti	выбрали			
carl	卡爾				carlos	carlos	carl	carl	carl	carlo	carl	carl	карл	كارل	कार्ल	คาร์ลอ
rick	草堆		リック		rick	rick	rick	rick	rick	rick	rick	rick	рик	ريك	रिक	ริค
stood	stand的過							sto	stand				стояли	وقفت		
kicked	踢	踢	キック		pateado	chutou	menendang	đá	trat	calci	botté	tekme	удар	ركلة		
annie	安妮	annie	アニー	애니	anita	annie	annie	annie	anni	annie	annie	annie	анни	اني	एनी	
disgusting	令人厭惡的	惡心	嫌悪	혐오	asqueroso	nojo	menjijikan	ghê	ekelhaft	disgustoso	dégoûtant	iğrenç	противно	الاشمئزاز	घृणास्पद	ขยะแขยง
lips	嘴脣	嘴唇		입술이	labios	lábios	bibir	môi	lippen	labbra	bouche	dudak	губки	الشفاه	होंठ	ปาก
india	印度	印度	インド	인디아	india	índia	india		indien	india	inde	hindistan	индию	انديا	भारत	อินเดีย
screwed	以螺絲擰緊的	螺絲	スクリュー		jodido	parafuso	sekrup	screw	verarscht	fregata	foutu	vida				
enemies	仇敵	仇人		적들	enemigos	inimigos	musuh	địch	gegner	nemici	ennemies	düşman	враги	الاعداء	शत्रु	ศัตรู
gary	蓋理	加里	ゲーリー		gary	gary	gary	gary	gary	gary	gary	gary	гэри	غاري	गैरी	
chuckling	輕聲地笑				riéndose											
leo	獅子	獅子座	レオ	리오	león	léo	leo	leo	löwe	leone	léon	aslan	лео	ليو	सिंह	สิงห์
luke	盧克	路加	ルカ	루가	lucas	lucas	lukas	luke	lukas	luca	luc	luke	люка	لوقا	ल्यूक	ลุค
heh	嗨！						heh					heh	хех			
honour	榮譽	名譽	名誉	명예	honor	honra	kehormatan		ehren	onore	honneur	onur	честь		इज्ज़त	เกียรติ
moves	移動	動作	moves	움직임	movimientos	movimentos	moves	moves	bewegt	mosse	mov	taşınır	движется	حركات	चालें	
gods	上帝們	神	ゴッド	하느님	dioses	deuses	dewa	thần	götter	divinità	dieux	tanrılar	боги	الهة	देवताओं	
dies	死亡		死ぬ	죽는다	muere	morre	die	chết	sterben	muore	meurt	ölür	умирает	اموت	मरता	
hearts	心	心	ハーツ	하트	corazon	corações	hati	nhép	herzens	cuori	coeurs	gönüller	сердца	القلوب	दिलों	หัวใจ
claire	克萊兒	claire	クレア	클레어	claire	claire	claire	claire	claire	claire	claire	claire	клэр	كلير	क्लेयर	
fred	佛瑞德	fre	フレッド	프레드	fred	fred	fred	hòa	fred	fred	fred	fred	фред	فرد	फ्रेड	เฟร็ด
songs	歌曲	歌曲	ソング	노래	cantos	músicas	lagu	song	liedern	brani	chanson	şarkı	песни	اغان	गाने	เพลง
washington	華盛頓	華盛頓	ワシントン	워싱턴	washington	washington	washington	washington	washington	washington	washington	washington	вашингтон	واشنطن	वाशिंगटन	วอชิงตัน
burned	burn的過去	燒錄	焼き	불태웠다	quemada	queimado	terbakar	táng	niedergebrannt	bruciato	brulé	yandı	сжег	احرقت		เผา
smells	臭味	氣味	匂い	냄새	olores	odores	penciuman	mùi	riecht	odori	odeurs	kokular	пахнет	الروائح	खुश्बू	กลิ่น
joking	戲謔的	笑話	冗談	농담	broma	brincando	lelucon	đùa	scherz	scherzando	plaisante	şaka	шутка	مزحة		
beating	打	毆打	鼓動	뛰고	latiendo	batendo	mengalahkan	đánh	prügeln	percosse	battant	dayak	избиение	تغلب	धड़कन	
carter	運貨馬車夫	卡特	カーター	카터	carter	cárter	carter	carter	carter	carter	carter	carter	картер	كارتر	कार्टर	
extremely	極端地	極度	きわめて	극도로	extremadamente	extremamente	sangat		extrem	estremamente	extrêmement		чрезвычайно		बेहद	
passing	通過	傳球	合格	지나가다	pasando	passando	oper	qua	ableben	passo	passer	geçen	прохождение	عابر	गुजर	
chatter	饒舌				charla		obrolan		gerede	chiacchiere	bavardages	gevezelik	болтовня	ثرثرة		
suffering	苦難	受苦	苦しみ	고통	sufrimientos	sofrendo	penderitaan	khổ	leiden	sofferente	souffrance	istırap	страдания	المعاناة	पीड़ित	ทรมาน
sisters	姐妹們	姐妹	姉妹	시스터스	hermana	manas	saudara	ruột	schwestern	suore	soeurs	kız	сёстры	الاخوات	बहनें	สองพี่น้อง
laid	lay的過去式							hệ	legte	posato	pondu		заложена		रखी	
guards	禁衛軍	守衛	衛兵		guardas	guardas	penjaga	gác	wärter	guardie	gardes	muhafızlar	стража	حراس	गार्ड	ยาม
louis	路易斯	路易	ルイス	루이스	luis	luiz	louis	louis	ludwig	luigi	louis	louis	людовик		लुई	หลุยส์
deeply	深刻地			깊게	profundamente	profundamente	mendalam		zutiefst	profondamente	profondément	derinden	глубоко			ลึก
pulling	拉單晶的	拉	引っ張る	당기	tirando	puxar	tarik	rút	ziehen	tirando	tirant	çek	тянет	اسحب		
throwing	投擲	擲	投げる	던지기	tirando	atira	lempar	ném	schmeißen	butta	jeter	atmak	бросать	ارم	फेंकने	
josh	戲弄	josh	ジョシュ		josh	josh	josh	josh	josh	josh	josh	josh	джош	جوش	जोश	จอช
ted	翻曬	ted	テッド	테드	ted	ted	ted	ted	ted	ted	ted	ted	тэд	تيد	टेड	เทด
sean	肖恩				sean	sean	sean	sean	sean	sean	sean	sean	шон			ฌอน
candy	糖果	糖果	キャンディ	캔디	dulces	bombom	permen	kẹo	bonbon	caramelle	bonbon	şeker	кэнди	الحلوى	कैंडी	ลูกอม
tied	係	捆綁	引き分け	묶여	atados	empatado	terikat	chủa	gebundene	legato	liées	bağlanmış	привязана	تعادل		มัด
susan	蘇珊	susan	スーザン	수잔	susana	susana	susan	susan	susanne	susan	sylvie	susan	сюзан	سوزان	सुसान	
ahh	芳基烴羥化酶				ahh	ahh	ahh	ahh	ahh	ahh	ahh	ahh	ааа		आह	
mountains	山脈	山	やま	산	montaña	montanhas	gunung	núi	berge	montagne	montagnes	dağları	горы	جبال		ภูเขา
riding	騎	騎馬	乗馬	승마	cabalgando	equitação	berkuda	rid	reiten	equitazione	équitation	binme	езда	الركوب	सवारी	ขี่
scoffs	嘲笑				burla		mencemooh						насмехается	يسخر		
hundreds	數百	成百上千		수백명이	cien	centenas	ratusan	trăm	hunderter	centinaia	centaines	yüzlük	сотнями	مئات	सैकड़ों	
bags	許多	包包	かばん	가방	bolsos	bolsas	kantung	túi	gepäck	borse	sachets	çanta	пакеты	الاكياس	बैग	ถุง
stealing	偷竊	偷竊	窃盗	도둑질	robar	roubo	mencuri	bóc	klauen	furto	voler	hırsızlık	воровство	يسرق	चोरी	ขโมย
appears	出現			나타납니다	aparece	aparece	muncul		erscheint	compare	semble	görünüyor	появляется	يظهر		ปรากฏ
remains	剩餘物				restos	permanece			überreste	resti	restes	kalıntıları	останки			ซาก
loving	親愛的	戀愛	愛する	사랑	cariñosa	amando	mencintai	yêu	liebevoll	amare	aimant	sevmek	любить	المحبة	प्यार	
properly	適當地				apropiadamente	corretamente			ordnungsgemäß		correctement					
chuck	撫弄	chuck	チャック	척척	chuck	chuck	chuck	chuck	chuck	chuck	chuck	chuck	чака	تشاك	चक	ชัค
directly	徑直地	直接	直接		directamente	diretamente	langsung		unmittelbar	direttamente	directement	direk	напрямую	مباشرة	सीधे	โดยตรง
thou	汝							thou								
woke	wake的過去				desperté				wachte	svegliato		uyandırdı				
winning	勝利	winn	優勝	우승	ganar	vencendo	memenangkan	thắng	gewinnen	vincendo	gagnante	kazanma	выигрыш	الفوز	जीतना	
falls	瀑布	瀑布	落ちる	폭포	caídas	cai	terjun	ngã	wasserfall	cascate	chutes	düşer	фоллс	الشلالات	प्रपात	ฟอลส์
escaped	避開	越獄	エスケープ	탈출	escapó	escapou	lolos	thoát	geflüchtet	sfuggito	échappée	kaçmış	сбежал	هربت	फरार	
kyle	狹海峽	kyle	カイル	카일	kyle	kyle	kyle	kyle	kyle	kyle	kyle	kyle	кайл	كايل	काइल	ไค
fallen	墮落的			타락	caído	caído	jatuh	ngã	fiel	caduta	tombés	düştü	упал		गिरे	
monsieur	先生		ムッシュ		monsieur	monsieur	monsieur		monsieur	monsieur		mösyö	месье			
tires	輪胎	輪胎	タイヤ	타이어	neumáticos	pneus	ban	lốp	reifen	gomme	pneumatiques	lastikler	шины	الاطارات	टायर	ยาง
clark	克拉克	clark	クラーク	클라크	clark	clark	clark	clark	clark	clark	clark	clark	кларк	كلارك	क्लार्क	คล๊าก
americans	美國人	美式	アメリカン	미국인	americanas	americanos	amerika	mỹ	amerikaner	americani	américains	amerikalılar	американцы	الاميركيين	अमेरिकी	อเมริกัน
hank	一束		ハンク	행크	hank	hank	hank	hank	hank	hank	hank	hank	хэнка	هانك	हांक	แฮง
ls	目錄顯示命令															
april	四月	四月	四月	에이프릴	abril	abril	april		april	aprile	avril	nişan	эйприл	ابريل	अप्रैल	เมษายน
rooms	空間	客房	へや	객실	habitación	salas	ruangan	phòng	hotelzimmer	stanze	salles	odalar	комнаты	الغرف	कमरे	ห้อง
treated	對待	對待	トリート		tratadas	tratada	dirawat	đãi	behandelt	trattata	traitée		угощение	تعامل		
released	已發布	獲釋	釈放	발매	liberados	lançado	dilepaskan	nhả	freigelassen	rilasciati	publié	serbest	выпущено	الافراج		
hated	憎恨	帽	ハット	모자	odiado	odiado	membenci	mũ	gehasst	odiato	détestait	nefret	ненавидел	كرهت		เกลียด
considered	考慮過的	考慮		고려해	considerada	considerada	dianggap		berücksichtigt	considerati	considérée		рассмотрел	نظر	समझी	พิจารณา
blake	布萊克		ブレイク	블레이크	blake	blake	blake	blake	blake	blake	blake	blake	блейк	بليك	ब्लेक	เบลค
files	檔案	文件	ファイル	파일	archivos	arquivos	berkas	tệp	akten	file	fichiers	dosyalar	файлы	ملفات	फ़ाइलें	แฟ้ม
signs	標志	跡象	サイン	기호	letreros	sinalização	tanda	vẽ	zeichen	cartelli	signes	işaretler	знаки	العلامات	लक्षण	
hung	hang的過去	洪	ハング		colgado	enforcado	hung	hưng	aufgehängt	impiccato	accroché	hung	повесили	هونغ	लटका	แขวน
carried	入神的	攜帶	運ぶ	캐리	llevado	carrie	carry	bế	durchgeführt	trasportato	carrie	taşıdı	нести	تحمل		
mistakes	錯誤	錯誤	間違い	실수	errores	enganos	kesalahan		fehler	errori	fautes	hatalar	ошибки	الاخطاء	गलतियां	
houses	住宅	房屋	家屋	주택	casa	casas	rumah	nhà	landhäuser	casa	maisons	evleri	дома	البيوت	मकानों	
chattering	顫振				charlando		mengobrol		gerede	chiacchiere	bavardages	gevezelik	болтовня	ثرثرة		
brains	智力	腦子	脳みそ	두뇌	sesos	cérebros	otak	óc	hirn	cervelli	cerveaux	beyin	мозг	عقول	दिमाग	สมอง
japan	日本	日本	にほん	재팬	japon	japao	jepang	japan	japan	giappone	japon	japonya	японии	اليابان	जापान	ญี่ปุ่น
fourth	第四	第四		넷째	cuarto	quarta	keempat	mùng	vierter	quarta	quatrième	dördüncüsü	четвертой	الرابعة	चौथा	
california	加利福尼亞	加利福尼亞	カリフォルニア	캘리포니아	california	califórnia	california	california	kalifornien	california	californie	kaliforniya	калифорния	كالفورنيا	कैलिफोर्निया	แคลิฟอร์เนีย
lf	換行															
elizabeth	伊麗莎白	elizabeth	エリザベス	엘리자베스	isabel	isabel	elizabeth	elizabeth	elisabeth	elisabetta	élisabeth	elizabeth	елизавета	اليزابيث	एलिजाबेथ	
chicago	芝加哥	芝加哥	シカゴ	시카고	chicago	chicago	chicago	chicago	chicago	chicago	chicago	şikago	чикаго	شيكاغو	शिकागो	ชิคาโก
karen	凱倫	karen	カレン	카렌	karina	karen	karen	karen	karen	karen	karen	karen	карен	كارين	करेन	
served	招待	serv	serv		servida	servi	dilayani	serv	serviert	servito	servi	hizmet	служил	خدمت	परोसा	เสิร์ฟ
twenty	二十	二十		스물	veintiuno	vinte	duapuluh		zwanzig	venti	vingt	yirmi	двадцать	عشرون	बीस	ยี่สิบ
jackson	傑克遜	傑克遜	ジャクソン	잭슨	jackson	jackson	jackson	jackson	jackson	jackson	jackson	jackson	джексон	جاكسون	जैक्सन	แจ็กสัน
darkness	黑暗	黑暗	暗闇	어둠	tinieblas	trevas	kegelapan	darkness	finsternis	tenebre	noirceur	karanlık	тьму	ظلام	उजाला	
thy	你的							thy								
spoken	口頭講的	口語			hablado	falados			sprach	parlato	parlé	konuşulan	говорил		बोला	
helen	海倫	海倫	エレーヌ	헬렌	helena	helena	helen	helen	helena	elena	hélène	helen	элен	هيلين	हेलेन	
julie	朱莉	julie	ジュリー		julie	julie	julie	julie	heiko	giulia	julie	julie	джули	جولى	जूली	
blew	blow的過去				sopló	soprou	meniup		geblasen				взорвал			
talks	會談	會談	トーク	회담	conversaciones	palestras	perundingan	nói	gespräche	parlare	pourparlers	konuşuyor	поговорить	محادثات	वार्ता	
eaten	eat的過去分				comido	comido	dimakan		verzehrt	mangiati	mangée	yemiş	съели	توكل	खाया	
taylor	泰勒	taylor	テイラー	테일러	taylor	taylor	taylor	taylor	taylor	taylor	taylor	taylor	тэйлор	تايلور	टेलर	
knees	膝	膝	ひざ	무릎	rodillas	joelhos	lutut	gối	knien	ginocchia	genoux	dizleri	колени	الركب	अदब	เข่า
staring	凝視的	星星	ほし	별	estrella	encarando	menatap	star	starren	fissando	étoile	yıldız	звезда	تحدق		จ้อง
chances	機會	機會	チャンス	기회	chances	hipóteses	peluang	hội	chancen	possibilità	chances	şans	шансы	فرص	संभावना	
gordon	哥爾丹		ゴードン	고든	gordon	gordon	gordon	gordon	gordon	gordon	gordon	gordon	гордон	جوردون		
stairs	樓梯	樓梯	階段	계단	escaleras	degraus	tangga	dục	treppenhaus	scale	escalier	merdiven	ступеньки	الدرج	सीढ़ियों	บันได
moments	片刻	瞬間	モーメント	순간	momentos	momentos	moment	moments	augenblicke	momenti	instants	dakikalar	мгновения	اللحظات	लम्हे	
joey	幼獸	joey	ジョーイ	조이	joey	joey	joey	joey	joey	joey	joey	joey	джои	جوي		
trapped	陷入困境的	trapp		갇힌	atrapada	encurralado	terjebak	lửng	eingeklemmt	intrappolata	coincé	kapana	ловушке	محاصرة	फंस	
helps	高端雷射列印解	幫助	ヘルプ	돕다	ayuda	socorro	membantu	cứu	hilft	aiuta	aidez	yardım	помогает	يساعد		
tests	測驗	測試	テスト	테스트	ensayos	exames	pengujian	thử	prüfungen	test	essais	test	тесты	اختبارات	जाँच	ทดสอบ
searching	搜索的	搜尋	検索	검색	buscando	procurando	mencari	ve	suchen	ricerca	recherchant	arayış	поиск	ابحث		ค้นหา
connected	連接的	連線	コネクト	연결됨	conectada	ligada	terhubung		verbunden	connesso	connectée	bağlantılı	связаны	متصلة	कनेक्टेड	
amen	阿門		アーメン	아멘	amén	amém	aamiin	amen	amen	amen	amen	âmin	аминь	يارب	आमीन	สาธุ
pushed	拮據的	推	プッシュ	밀어	empujado	empurrada	didorong	đẩy	geschoben	spinse	poussé	itti	толкнул	ادفع	धकेल	
closing	結束	閉幕	閉会	닫기	cierre	fechamento	penutupan	đóng	schliessen	chiusura	fermer	kapanıyor	закрытие	الاغلاق		
mexico	墨西哥	墨西哥	メキシコ	멕시코	méjico	méxico	meksiko	mexico	mexiko	messico	mexique	meksika	мексику	المكسيك	मेक्सिको	เม็กซิโก
greg	格雷格		グレッグ	그레그	greg	greg	greg	greg	greg	greg	greg	greg	грег	غريغ	ग्रेग	
jones	瓊斯	jones	ジョーンズ	존스	jones	jones	jones	jones	jones	jones	jones	jones	джонс	جونز	जोन्स	
chosen	choose的			선정	escogidos	escolhido	dipilih		auserwählt	scelto	choisi	seçilmiş	выбранный	مختار	चुनी	
engaged	忙碌的	訂婚	婚約	약혼	comprometido	noiva	terlibat		verlobt	fidanzata	fiancé	nişanlı	помолвлен	مخطوبة	सगाई	หมั้น
julia	朱莉婭	julia	ジュリア	율리아	julia	júlia	yulia	julia	ulrike	giulia	julia	julia	юлия	جوليا	जूलिया	
charming	迷人的	迷人	チャーム	매력적인	encantador	encantador	menawan	duyên	charmant	affascinanti	charmante	etkileyici	очаровательный	ساحر	आकर्षक	
ricky	裡基	ricky	リッキー		ricky	ricky	ricky	ricky	ricky	ricky	ricky	ricky	рикки	ريكي	रिकी	
jamie	傑米	jamie		제이미	jaime	jamie	jamie	jamie	jamie	jaime	jamie	jamie	джейми	جايمي	जेमी	
amanda	阿曼達		アマンダ	아만다	amanda	amanda	amanda	tô	amanda	amanda	amanda	amanda	аманда	اماندا	अमांडा	
highness	高				alteza	alteza			hoheit		altesse		высочество	سمو		
kinds	種類	善良	種類	친절한	amable	gentil	jenis		freundlich	gentili	aimable	kibar	добрая	نوع		
workers	工人	勞動者		노동자	trabajadores	trabalhadores	pekerja		arbeitskräfte	operai	ouvriers	işçi	трудящиеся	العمال	कार्यकर्ताओं	
cameras	照相機	照相機	カメラ	카메라	camara	câmeras	kamera	camera	digitalkameras	telecamere	appareils	kameralar	камеры	كاميرات	कैमरे	กล้อง
beeps	嗶嗶聲	嘟嘟	ビープ		pitidos	apitar	beep	bip	piep	bip	bips	bip		بيب		
gasping	痙攣的				suspiro	ofegante		gasp		gasp	haletant		вздох			
fully	十分地	充分			plenamente	plenamente	sepenuhnya		voll	pienamente	complètement	tamamen	полностью			ครบ
robin	旅鶇	robin	ロビン	로빈과	robin	robin	robin	robin	robin	robin	robin	robin	робин	روبين	रोबिन	
morgan	摩根馬	morgan	モルガン	모건	morgana	morgana	morgan	morgan	morgan	morgana	morgane	morgan	морган	مورجان		
puts	賣出選擇權		put		pone	colocar	menempatkan	chua	setzen	mette	mis	koyar	ставит	يضع		
leads	領導者	鉛	リード	리드	pistas	cadastros	prospek	dẫn	führt	piombo	prospects	kurşun	ведет	الرصاص	लीड	
blows	吹	吹	吹く		golpes	golpes	berhembus	hỉ	weht	soffia	coups	darbeler	удары	الضربات		พัด
sons	兒子們	兒子	息子	아들들	hijos	filhos	sons	trai	söhnen	figli	fils	oğullar	сыны	ابناء	बेटे	
maggie	馬吉	maggie	マギー	매기	maggie	maggie	maggie	maggie	maggie	maggie	maggie	maggie	мегги	ماغي	मैगी	
gunshot	槍彈		銃声	총상	disparo	tiro	tembakan		schuß				выстрел			
troops	軍隊	部隊	部隊	군대	tropas	tropas	pasukan		soldaten	truppe	troupes	birlikler	войска	قوات	सैनिकों	
sobbing	嗚咽	泣					tersedu				sanglots					
marty	馬蒂	marty	マーティ	마티	marty	marty	marty	marty	marty	marty	marty	marty	марти	مارتي	मार्टी	
witnesses	目擊者	證人	証人	증인	testigos	testemunhas	saksi	chứng	zeuge	testimoni	témoins	tanık	свидетели	شهود	गवाहों	
howard	霍華德		ハワード	하워드	howard	howard	howard	phuong	howard	howard	howard	howard	ховард	هوارد	हावर्ड	
previously	先	先前			anteriormente	anteriormente			zuvor	precedentemente	auparavant	önceden	ранее	سابقا		
wanting	欠缺的	想要	欲しい		querer	querer	menginginkan	muon	wollen	volere	vouloir	istiyorum	хотеть	اريد		
wishes	祝願	願望	願いごと	소망	desea	desejos	berharap	muôn	wünschen	augura	voeux	dilekler	пожелания	رغبات	बधाइयां	ประสงค์
thee	你							thee								
facts	設備管理控製與	事實	事実	팩트	hechos	fatos	fakta	sự	fakten	fatti	faits	gerçekler	факты	الوقائع	तथ्य	
remembered	記得	記住	remember	기억해	recordada	lembrou	teringat	nhớ	erinnerten	ricordato	mémoriser	hatırladım	вспомнил	تذكرت		จดจำ
joined	加入	加入	参加	가입했습니다	unir	aderiram	bergabung		angeschlossen	partecipa	rejoints	katılmış	присоединилась	انضمت		
bravo	亡命徒	bravo		브라보	bravo	bravo	bravo	bravo	bravo	bravissimi	bravo	bravo	браво	برافو	ब्रावो	
wings	舞台兩側	翅膀	ウイングス	윙스	alas	alas	sayap	cánh	schwingen	ali	ailes	kanat	крылья	اجنحة	पंखों	ปีก
growling	咆哮的	咆哮		으르렁	gruñido		menggeram				grognement			الهدر		
thrown	throw的過				arrojado	atirado	dilempar	ném	weggeworfen	gettati	jetés	atılmış		القيت		โยน
exhales	呼出				exhala				ausatmen		expirer		выдох	الزفير		
hitting	壓縮	hitt			golpeando	acertando	memukul			colpendo		vurmak	бить			
knocked	敲	敲	ノック	노크	golpeó	knock	knock	cốc	klopfte	bussato	frappé	tak	стучать	طرقت	खटखटाया	
studying	學習	學習	勉強	공부	estudiar	estudando	belajar	học	studieren	studiando	étudier	çalışmak	изучения	الدراسه	अध्ययन	เรียน
barry	巴裡	barry		배리	barry	barry	barry	barry	barry	barry	barry	barry	барри	باري	बैरी	
films	電影	影片	映画	필름	peliculas	filmes	film	phim	filmen	pellicole	films	filmleri	фильмы	الافلام		ภาพยนตร์
anne	安妮	anne	アン		ana	ana	anne	anne	anna	anna	anne		энн	ان	ऐनी	
nothin	人名								nichts							
services	服務	服務業	サービス	서비스	servicios	serviços	servis		serviceleistungen	servizi	services	hizmetler	услуг	خدمات	सेवाएँ	บริการ
hates	憎恨	帽	憎悪	모자	odia	odeia	membenci	mũ	hasst	odia	déteste	şapka	ненавидит	يكره		
fed	feed的過去			fed	alimentado	alimentado	fed	fed	gefüttert	nutriti	nourri	federal	фрс		खिलाया	
johnson	約翰遜	約翰遜	ジョンソン	존슨	johnson	johnson	johnson	johnson	johnson	johnson	johnson	johnson	джонсон	جونسن		
patrick	帕特裡克	patrick	パトリック	파트리크	patricio	nuno	patrick	patrick	patrik	patrizia	patrick	patrick	патрика	باتريك	पैट्रिक	
entirely	完全				enteramente	inteiramente	sepenuhnya			interamente	entièrement					
ships	艦船	船隻	ふね	선박	barcos	navios	kapal	tàu	schiffen	navi	navires	gemiler	суда	السفن	जहाजों	
stands	看台	看台	スタンド	스탠드	stands	bancas	stand	đứng	stände	stand	gradins	duruyor	стоящая	يقف	स्टैंड	
terry	毛圈	特里	テリー	테리	rizo	terry	terry	terry	jutta	terry	terry	terry	терри	تيري	टेरी	
events	事件	事件	イベント	이벤트	eventos	eventos	peristiwa		veranstaltungen	manifestazioni	évènements	etkinlikler	события	احداث	घटनाएँ	เหตุการณ์
mummy	木乃伊	木乃伊	ミイラ	미라	mami	múmia	mumi	mummy	mumie	mummia	momie	anne	мамочка		मम्मी	
settled	固定的	定居		정착	conformarse	liquidada	diselesaikan	kĩ	besiedelt		réglés		урегулирован	تسوية		
begins	開始		始まる	시작	inicia	começa	dimulai		fängt	comincia	débute	başlar	начинается	يبدا		
andrew	安德魯	andrew	アンドリュー	앤드류	andres	andré	andreas	andrew	andreas	andrea	andré	andrew	эндрю	اندرو	एंड्रयू	
fellas	夥計們						sobat		jungs							
accepted	公認的	接受	受け入れ	수락	aceptadas	aceitos	diterima		angenommen	accettata	acceptées	kabul	принят	قبلت	स्वीकृत	
minds	思想	頭腦	マインド	마인드	mente	mentes	fikiran	phiền	verstand	menti	esprits	zihin	умы	عقول		จิตใจ
blowing	吹製	吹	ブロウ		soplando	soprando	bertiup	hỉ	bläst	soffiare	souffler	esen	дует	تهب	तूफानी	ฟุ้ง
hollywood	好萊塢	好萊塢	ハリウッド	헐리우드	hollywood	hollywood	hollywood	hollywood	hollywood	hollywood	hollywood	hollywood	голливуд	هوليوود		ฮอลลีวู้ด
jackie	傑基	成龍	ジャッキー	재키	jackie	jackie	jackie	jackie	jackie	jackie	jackie	jackie	джеки	جاكي	जैकी	
pushing	有精力的	推	プッシュ	밀어	empujando	empurrando	mendorong	dồn	schieben	spingere	pousser	itmeye	толчок	ادفع		
whispering	低語	悄悄話	囁き	속삭임	susurrando	sussurrando	berbisik	whisper	flüstern	sussurrare	murmurer	fısıldayan		همس		กระซิบ
jesse	耶西	jesse	ジェシー	제시	jesse	jesse	jesse	jesse	jesse	jesse	jesse	jesse	джесси	جيسي	जेसी	
gee	馬			gee	caramba	gee		gee	gee	gee	gee					
naturally	自然地	自然		자연스럽게	naturalmente	naturalmente	alami		naturgemäß	naturalmente	naturellement		естественно	طبيعيا		
kissed	吻	吻	キス	키스	besó	beijou	dicium	hôn	küsste	baciati	embrassée	öptü	поцеловал	قبله	चूमा	
barking	去皮	吠	吠える	나무껍질	ladrar	casca	menggonggong	sủa	bellt	abbaiare	aboyer	havlayan	лай	bark	भौंकने	เห่า
wasting	造成浪費的	消瘦		낭비	desperdiciando	desperdiçando	limbah	phí	vergeuden	sprecare	gaspiller	israf	тратить	تهدر	बर्बाद	
chick	小雞		ひよこ	병아리	pollito	miúda	pisan	chick	küken	pulcino	poussin	hatun		فرخ	लड़की	เจี๊ยบ
sara	薩拉族	sara	sara	사라	sara	sara	sara	sara	sara	sara	sara	sara	сара		सारा	
heavily	很重地				fuertemente	pesadamente				pesantemente	fortement					
mac	防水膠布	mac	マック	mac	mac	mac	meggy	mac	mac	mac	mac	maç	мак	ماك	मैक	แมค
windows	微軟公司生產的	窗	まど	창문	ventana	janelas	jendela	windows	schaufenster	finestre	vitres	pencereler	окна	النوافذ	विंडोज़	
quietly	安靜地	悄悄地			silenciosamente	calmamente			leise	silenziosamente	discrètement	sessizce	тихонько		चुपचाप	
stan	斯坦	stan	スタン	스탄	stan	stan	stan	stan	stan	stan	stan	stan	стэн	ستان	स्टेन	
hurting	弄痛	傷害			lastimar	magoar	menyakiti	đau	weh	ferito	blesser	zarar	больно	ايذاء		ทำร้าย
counting	計算	數	カウント	카운트	contando	contagem	menghitung	lit	zählung	conteggio	comptage	sayarak	подсчет	العد	गिनती	
drew	draw的過去	drew	ドリュー	드류	drew	desenhou	drew	lê	zeichnete	drew	drew	çizdim	дрю	درو	खींचा	ดรูว์
marie	瑪麗	marie	マリー	마리야	maría	maria	marie	marie	marie	maria	marie	marie	мари		मारी	
doug	道格		ダグ	덕이	doug	doug	doug	doug	doug	doug	doug	doug	дага	دوج	डग	
threatened	受到威脅的			위협	amenazadas	ameaçou	mengancam	tiềm	bedrohte	minacciata	menacés	tehdit	угрожал	هدد		
molly	懦夫	茉莉	モリー	몰리	molly	molly	molly	molly	molly	molly	molly	molly	молли	مولي		
mixed	混合的	混合	ミックス	엇갈린다	mixtas	mista	bercampur	võ	gemischte	mista	mélangé	karışık	смешанных	مختلط	मिश्रित	ผสม
stays	停留	留	滞在	머무르지	estancias	estadias	tetap	stay	aufenthalte	soggiorni	séjours	kalır	остаётся	يبقى		
wins	視窗網際網路名	贏了	勝利	승리	victorias	vitórias	menang	thắng	gewinnt	vince	gagne	galibiyet	выигрывает	فوز	जीता	ชนะ
chasing	周鏤	追	チャス	체이스	persiguiendo	perseguindo	mengejar	chas	jagen	inseguire	chas	kovalamak	чез	تشيس		
duke	公爵	公爵	公爵	공작	duque	duque	adipati	duke	herzog	duchi	duc	dük	герцог	ديوك	ड्यूक	ดุ๊ค
agents	間諜	代理商	エージェント	에이전트	agentes	agentes	agen		agenten	agenti	mandataires	ajanlar	агентов	عملاء	एजेंटों	
carol	頌歌		キャロル	캐럴	carol	carol	carol	carol	carol	carol	carole	carol	кэрол	كارول	कैरल	
lets	地方交易係統	讓	レット		dejemos	deixe	lets	để	lässt	let	let		позволяет	فل		
sally	突擊	莎莉	サリー	샐리	sally	sally	sally	sally	sally	sally	sally	sally	салли	سالي	सैली	
jo	喬															
trusted	可信的	信任	信頼	신뢰	confiaba	confiáveis	dipercaya	tin	traute	fidato	confiance	güvenilir	доверяли	وثقت	विश्वसनीय	ไว้ใจ
jumped	跳躍	跳	ジャンプ	점프	saltado	pulou	melompat	nhảy	gesprungen	saltati	sauté	atlamış	прыгнул	قفزت	कूद	
firing	燒毀	消防	fir	불	disparando	disparar	menembakkan	bắn	schießen	abete	sapin	ateşle	увольнение	النار	फायरिंग	
abby	艾比	abby	アビー	애비	abby	abby	abby	abby	abby	abby	abby	abby	эбби			
stopping	停止			멈추기	deteniendo	parar	menghentikan		anhalten			durdurmak	остановка			
asks	可用座位公裡	問	尋ねる	물어본다	preguntar		tanya	bảo	bittet	chiede	demander	soruyor	спрашивает	اسال		
jean	牛仔褲	讓	ジャン		jean	jean	jean	jean	jean	jean	jean	jean	жан		जाँ	ฌอง
swimming	遊泳	游泳	水泳	수영	nadando	natação	berenang	bơi	schwimmen	nuoto	nager	yüzme	плавание	للسباحة	स्विमिंग	
linda	琳達	linda	リンダ	린다	linda		linda	linda	linda	linda	linda	linda	линда	ليندا	लिंडा	
erm	ermine		erm	erm	mtc	mtc	erm	erm	ähm	aec	mce					
accused	被告	被告	被告人	피고	acusado	acusado	dituduh		beschuldigte	accusati	accusés	suçlanan	обвиняемые	المتهمين	आरोपी	
guts	飛碟遊戲	內臟	ガッツ		tripas	entranhas	nyali	guts	mut	budella	boyaux	cesaret	кишки		गुस्ताखी	ไส้
fella	小夥子						fella		kerl							
roman	羅馬人	roman	ローマン	로만	romana	romana	romawi	đế	römischen	romana	romain	romalı	римская	روماني	रोमन	โรมัน
greater	大的					maiores	greater		größer					اعظم	वृहद	
vegas	維加斯	賭城	ベガス	베가스	vegas	vegas	vegas	vegas	vegas	vegas	vegas	vegas	вегасе	فيجاس	वेगास	
los	月球軌道航天器		los			los	los	los	los	los	los	los	лос	لوس		
clicks	點擊數		クリック	클릭	clics	cliques	unk	nhấn	klickt	clic	clics	tıklama	клики	النقرات	क्लिक	
impressed	外加的	深刻印象	感動	감동	impresionado	impressionada	kagum		beeindruckt	impressionata	impressionné	etkilenmiş	впечатлен	معجب	प्रभावित	
bruce	布魯斯	bruce			bruno	bruce	bruce	bruce	bruce	bruce	bruce	bruce	брюс	بروس	ब्रूस	บรูซ
siren	女海妖	警笛	サイレン	사이렌	sirena	sereia	sirine	siren	sirenen	sirena	sirènes	siren	сирена		सायरन	ไซเรน
prisoners	囚徒	囚犯	囚人	죄수	reclusos	prisioneiras	tahanan		gefangener	prigionieri	prisonnières	mahkumlar	заключенных	سجناء	कैदियों	เชลย
sides	邊	sid	両側	측면	lados	laterais	sisi	sid	seiten	lati	côtés	taraflar	стороны	جوانب	पहलू	ข้าง
katie	卡蒂	katie	ケイティ	케이티	katie	katie	katie	katie	katie	katie	katie	katie	кейти	كايتي	केटी	
hopefully	有希望地				ojala	espero	mudahan		hoffentlich	speriamo	espérons	inşallah	надеемся			หวัง
rolling	旋轉的	滾動	ローリング	굴러	laminado	rolando	bergulir	lướt	walzen	laminazione	laminage	yuvarlanan	rolling	المتداول	रोलिंग	
roy	羅伊	roy	ロイ		roy	roy	roy	roy	roy	roy	roy	roy	рой	روي	राय	รอย
voices	聲音	語音	こえ	목소리	voz	vozes	suara	giọng	stimmig	voci	voix	sesleri	голоса	اصوات	आवाज़ें	เสียง
cheating	行騙	作弊	カンニング	부정행위	trampa	trapaça	selingkuh	cheat	betrügt	imbrogli	tricherie	hile	измена	غش	धोखा	นอกใจ
unknown	不知道的	未知	不明		desconocida	desconhecida	bruk		unbekanntes	sconosciuto	inconnue	bilinmiyor	неизвестное	مجهول	अज्ञात	
todd	托德	todd	トッド		todd	todd		todd	todd	todd	todd	todd	тодд	تود		
frightened	受驚嚇的				asustados	assustado	ketakutan		verängstigt	spaventati	effrayés	korkmuş	напугать			
warned	已警告的			경고	advertido	avisada	memperingatkan	warne	warnte	avvisati	prévenu	uyardı	предупреждал	حذرت	डराया	
kills	殺戮	殺	kill	킬링	mata	mata	membunuh	giết	tötet	uccide	tue	öldürür	убивает	يقتل	मारता	
crossed	十字的	十字架	十字架	교차	cruzó	atravessou	salib	dấu	durchquert	attraversato	traversé	karşıya	пересек	عبرت		ข้าม
lou	盧	婁	ルー	루키	lou	lou	lom	lou	lou	lou	lou	lou	лу	لو	लू	ลู
laws	法律	法律	法律	법률	leyes	leis	hukum	luật	gesetze	leggi	lois	kanunlar	законов	قوانين	कानून	กฎหมาย
trained	訓練過的	火車	電車	기차	tren	treinou	dilatih		trainiert	addestrati	formés	eğitilmiş	поезд	قطار	प्रशिक्षित	ฝึก
thursday	星期四	週四	木曜日	목요일	jueves	quinta	kamis		donnerstag	giovedi	jeudi	perşembe	четверг	الخميس	गुरूवार	พฤหัส
albert	艾伯特		アルベルト	알베르트	alberto	alberto	albert	albert	albrecht	alberto	albert	albert	альберт	البرت	अल्बर्ट	อัลเบิร์
june	六月	六月份	六月		junio	junho	juni	june	juni	giugno	juin	haziran	июнь	حزيران	जून	จูน
germans	德國人	德文	ドイツ語	독일인	alemanes	alemães	jerman	đức	deutschen	tedeschi	allemands	alman	немцы	الالمان		เยอรมัน
tuesday	星期二	星期二	火曜日	화보	martes	terça	selasa		dienstag	martedì	mardi	salı	вторник	الثلاثاء	मंगलवार	อังคาร
parker	停放車輛的人		パーカー	파커	parker	parker	parker	parker	parker	parker	parker	parker	паркер	باركر	पार्कर	
joseph	約瑟夫	約瑟夫	ヨセフ	조셉	josé	josé	yusuf	giuse	yusuf	giuseppe	joseph	yusuf	джозеф	جوزيف	जोसफ	
refused	遭拒絕的		拒否された	거절	rechazado	recusou	ditolak		verweigert	rifiutato	refusées	reddetti	отказались	رفض		
hong	行	虹	ホン	홍대	hong	hong	hong	hồng	hong	hong	hong	hong	хун	هونج	हांग	ฮอง
jokes	笑話	笑話	ジョーク	농담	chistes	piadas	candaan	đùa	witz	barzellette	blagues	şaka	шутки	نكات	जोक्स	มุก
breaks	地形突變	中斷	休憩	브레이크	roturas	quebras	istirahat	thoái	brüche	discontinuità	ruptures	kırıklar	перерывы	يكسر	ब्रेक	
oliver	腳踏鐵錘	oliver	オリヴァー	올리버	oliver	oliver	oliver	oliver	oliver	oliver	olivier	oliver	оливер	اوليفر	ओलिवर	
wilson	威爾遜	wilson	ウィルソン	윌슨	wilson	wilson	wilson	wilson	wilson	wilson	wilson	wilson	уилсон	ويلسن	विल्सन	
believes	信仰		信じる	믿기	cree	crê	percaya	tin	glaubt	crede	croit	inanıyor	верит	يؤمن	मानता	
decisions	決斷	決定	決定	결정	decisiones	decisões	keputusan		entscheidungen	decisioni	décisions	kararları	решения	القرارات	फैसले	
sec	秒	秒	sec	sec	seg	sec	detik	giây	sekunde	sec	sec	saniye	сек	sec	सेक	วินาที
donna	女士	donna		도나	doña	donna	donna	donna	donna	donna	donna	donna	донна	دونا	डोना	
protecting	保護	保護	保護	보호하기	proteger	proteger	melindungi	vệ	schützen	proteggere	protéger	koruyor	защита	حماية		
kidnapped	歷劫孤星		誘拐	납치	secuestrada	raptou	diculik	cóc	entführt	rapito	kidnappée	kaçırılmış	похищена	اختطف		
creatures	生物	生物	生き物	생명체	criaturas	criaturas	makhluk		lebewesen	creature	créatures	canlılar	существа	المخلوقات	जीव	
vincent	文森特	vincent	ヴィンセント	빈센트	vicente	vicente	vincent	vincent	vincent	vincenzo	vincent	vincent	винсент	فنسنت	विन्सेंट	
entered	進入的	輸入		입력	entrado	entraram	dimasukkan	nhập	eingetragen	inserito	entré	girdi	вступил	دخلت	डाला	ป้อน
angela	安吉拉	angela	アンジェラ	안젤라	ángela	ângela	angela	angela	angela	angela	angela	angela	энджела	انجيلا	एंजेला	
jay	鳥	傑	ジェイ	제이	jay	jay	jay	bum	jay	jay	jay	jay	джей	جاي	जय	เจย์
degrees	角度	學位	学位	도도	grados	graus	derajat	độ	grade	lauree	degrés	derece	градусов	درجات	डिग्री	องศา
jessica	傑西卡	jessica	ジェシカ	제시카	jessica	jéssica	jessica	jessica	jessica	jessica	jessica	jessica	джессика	جيسيكا	जेसिका	
steven	史蒂文	steven	スティーヴン	스티븐스	alberto	steven	steven	steven	jörg	stefano	stéphane	steven	стивен		स्टीवन	
wounded	受傷的	負傷	負傷	부상당한	heridos	ferido	terluka	thương	verletzte	ferito	blessé	yaralandı	раненый	مجروح		
partners	合作夥伴	夥伴	パートナー	파트너는	asociados	parceiras	rekanan		partner	partner	partenaires	ortak	партнёры	الشركاء	शरीक	
ages	晚期糖基化終末	年齡	年齢	연령	envejece	idades	usia	tuổi	zeitalter	età	âges	yaşlar	возраст	اعمار	आयु	ยุค
charlotte	水果奶油布丁	charlotte	シャルロット	샬럿	carlota	carlota	charlotte	charlotte	charlotte	carlotta	charlotte	charlotte	шарлотта	شارلوت	शेर्लोट	ชาร์ล็อตต์
bars	馬齒齦	酒吧	バー		barras	barras	batangan	thanh	stäbe	bar	barres	barlar	бары	حانات	बार	บาร์
fifth	第五	第五	フィフス	다섯번째	quinto	quinto	kelima	fifth	fünften	quinto	cinquième	beşinci	пятый	خامس	पंचम	
suffered	受痛苦	受苦	苦しむ	고통받고	sufrido	sofreram	menderita	led	gelitten	sofferto	subie		страдал	عانت		ทรมาน
reported	報告的	報告	レポート	신고	denunciado	denunciado	dilaporkan	cáo	gemeldeten	segnalato	signalé	şikayet	сообщалось	الابلاغ		
messed	弄髒	亂	混乱	엉망	metido	bagunça	mess	nhác	unordnung	messe	désordre	karışıklık	беспорядок			
designed	故意的	設計	デザイン	설계	diseñadas	concebidos	dirancang		gestaltet	progettato	conçu	tasarlanmış	разработан	صمم		ออกแบบ
justin	賈斯廷	justin	ジャスティン	저스틴	justin	justin	justin	justin	justin	justin	justin	justin	джастин	جاستين	जस्टिन	
ghosts	鬼	鬼魂	ゴースト	귀신	fantasmas	fantasmas	hantu	ma	gespenster	fantasmi	fantômes	hayalet	привидения	اشباح	भूत	ผี
crimes	犯罪	罪行	犯罪	범죄	crímenes	crimes	kejahatan		straftaten	reati	crimes	suçları	преступления	جرائم	अपराधों	อาชญากรรม
deserves	應受				merece	merece	layak		verdient	merita	mérite	hak	заслуживает		हकदार	
dreaming	有夢想的	做夢	ドリーム	꿈꾸고	soñando	sonhando	memimpikan	mơ	geträumt	sognando	rêvant	rüya	мечтаю	يحلم		ฝัน
teddy	連衫襯褲	teddy	テディ	테디	osito	pelúcia	teddy	teddy	teddy	teddy	nounours	ayıcık	тэдди	تيدي	टेडी	
kong	含錫礫石下的無	孔	コング		confucio	kong	kong	kông	kan	kong	kong	kong	конг	كونغ	कोंग	ฮ่องกง
messages	資訊	訊息	メッセージ	메시지	mensaje	mensagens	pesan		botschaften	messaggi	messages	mesajları	сообщения	رسائل	संदेश	ข้อความ
enjoying	享有	享受	楽しむ	즐기기	disfrutando	aproveitando	menikmati		genießt	godersi	appréciant	keyif	наслаждается	الاستمتاع		เพลิน
kitty	小貓	kitty	キティ	키티	gatita	gatinha	kitty	kitty	katze	gattino	minou	pisi	китти	كيتي	किटी	
arranged	安排的	安排	編曲		arreglado	arranjado	diatur	kịch	angeordnet		arrangée	ayarlandı	организовал			
suits	西服	西裝	スーツ	양복	trajes	ternos	setelan	dress	anzüge	tute	costumes	takımlar	костюмы	البدلات	सूट	
pee	便士	小便		오줌	orinar	xixi	kencing	tè	urin	pipì	pisser		моча	تبول	पेशाब	ฉี่
jordan	約旦	約旦	ヨルダン	조던	jordán	jordânia	yordania	jordan	jordanien	giordano	jordanie	ürdün	иордания	الاردن	जोर्डन	จอร์แดน
tricks	技巧	技巧	トリック	트릭	trucos	truques	tipuan	tricks	tricks	trucchetti	astuces	hile	фокусы	حيل	गुर	เทคนิค
betty	貝蒂	betty	ベティ	베티	betty	betty	betty	betty	betty	betty	betty	betty	бетти	بيتى	बेट्टी	
kissing	接吻的	接吻	キス	키스	besarse	beijando	berciuman	hôn	küssen	bacio	baisers	öpüşme	целовать	التقبيل	चुंबन	จูบ
edward	愛德華	edward	エドワード	에드워드	eduardo	eduardo	edward	edward	eduard	edoardo	édouard	edward	эдвард	ادوارد	एडवर्ड	
texas	德克薩斯	德州	テキサス	텍사스	tejas	texas	texas	texas	texas	texas	texas	teksas	техас	تكساس	टेक्सास	เทกซัส
marcus	馬庫斯	marcus	マルクス	마커스	marco	marcus	marcus	marcus	markus	marco	marcus	marcus	маркуса	ماركوس	मार्कस	มาร์คัส
frankie	弗蘭基	frankie	フランキー	프랑키	frankie	frankie	frankie	frankie	frankie	frankie	frankie	frankie	фрэнки	فرانكي	फ्रेंकी	
shown	show的過去			표시됨	mostrada	mostrados	ditampilkan		gezeigte	mostrati	montré	gösterilmiştir	показаны		दिखाया	
survived	幸存			생존	sobrevivieron	sobreviveram			überlebte	sopravvissuto	survécu		выжили	نجا	बच	
bills	賬單	賬單	紙幣	지폐	facturas	contas	tagihan	bill	wechsel	fatture	factures	banknotlar	купюры	فواتير	बिल्स	
nathan	南森		ネイサン		nathan	nathan	nathan	nathan	nathan	nathan	nathan	nathan	нейтан	ناثان	नाथन	ธาน
margaret	瑪格利特	margaret	マーガレット	마거릿	margarita	margarida	margaret	margaret	margarethe	margherita	marguerite	margaret	маргарет	مارغريت	मार्गरेट	
ross	羅絲	ross	ロス	로스	ross	ross	ross	ross	ross	ross	ross	ross	росс	روس		รอส
lewis	吊楔	lewis	ルイス	루이스	lewis	lewis	lewis	lewis	lewis	lewis	lewis	lewis	льюис		लेविस	
betrayed	對…不忠			배신	traicionado	traiu	dikhianati	phản	verriet	tradita	trahis	ihanete	предан	خنت	विश्वासघात	ทรยศ
tyler	泰勒		タイラー	타일러	tyler	tyler	tyler	tyler	tyler	tyler	tyler	tyler	тайлер	تايلر	टायलर	
catherine	輪圈外緣裝有倒	catherine	キャサリン	캐서린	caterina	catarina	katarina	catarina	katharina	caterina	catherine	catherine	кэтрин	كاثرين	कैथरीन	
burns	絡腮胡子	燒傷	バーンズ	번스	quemaduras	queimaduras	membakar	cháy	brennt	ustioni	brûlure	yanar	бёрнс	حروق		เบิร์น
beaten	被打敗了的				golpeados	espancado	dipukuli		geschlagen	battuti	vaincu	dövülmüş	избили		पीटा	
fans	風扇	粉絲	ファン	팬들	admiradores	fãs	penggemar	fan	fächer	ventilatori	ventilateurs	taraftar	поклонники	المعجبين	प्रशंसकों	แฟนๆ
coughing	咳嗽	咳嗽		기침	tos	tossir	batuk		husten	tossire	toux	öksürük	кашель	السعال	खाँसी	ไอ
cats	高級電視研究中	貓	ねこ	고양이	gato	gatos	kucing	mèo	katze	gatti	chats	kediler	кошек	القطط	बिल्लियां	แมว
stephen	斯蒂芬	stephen	スティーヴン	스테파노	esteban	marcelo	stephen	stephen	stephan	stefano	stéphane	stephen	стефан	ستيفن	स्टीफन	
realise	實現								realisieren							
blessed	神聖的	祝福	祝福	축복	bendecido	abençoado	diberkati	phước	selig	beata	bénie	kutsanmış	благословен	مبارك	धन्य	เป็นสุข
rebecca	麗貝卡	rebecca	レベッカ	리베카	rebeca	rebeca	rebecca	rebecca	rebecca	rebecca	rebecca	rebecca	ребекка	ربيكا	रेबेका	
barbara	芭芭拉	barbara	バーバラ	바바라	bárbara	bárbara	barbara	barbara	barbara	barbara	barbara	barbara	барбара	باربرا	बारबरा	
footsteps	步距	腳步聲	足音	발자국	pisadas	pegadas			fußstapfen	orme		ayak	стопам	خطوات	क़दम	ฝีเท้า
removed	離開的	刪除	削除	삭제됨	eliminada	removida	dibuang	bỏ	entfernt	rimosso	retirée	çıkarıldı	удален	ازيلت		
pretending	假裝	假裝			simulando	fingindo	menyamar		vorzugeben	fingere	prétendant		притворяться	التظاهر		
wasted	浪費的	浪費		낭비	desperdiciado	desperdiçados	terbuang		vertan	sprecato	gâché	harcanmış	впустую	النفايات		
goodnight	晚安	晚安	goodnight	굿나잇	goodnight	goodnight	goodnight	goodnight	goodnight	buonanotte	bonsoir					
reminds	使想起	提醒			recordarle	relembrar	mengingatkan	nhắc	erinnert			hatırlatıyor	напоминает			
walks	搭板	步行	散歩	산책	caminatas	caminha	berjalan		spaziergänge	passeggiate	promenades	yürür	ходит	مشي	चलता	
russia	俄國	俄	ロシア	러시아	rusia	rússia	rusia	nga	rußland	russia	russie	rusya	россия	روسيا	रुस	รัสเซีย
dumped	廢棄的		ダンプ	dump	arrojado	largado	dicampakkan	đổ	abladen	discarica	largué	atılmış	бросил	تفريغ		
centre	中心	中心	中央	중앙	centro	centrar	tengah	centre	zentrum	centro	centre	merkezi	центр	المركز	केंद्र	ศูนย์กลาง
tina	蒂娜	tina	ティナ	티나	tina	tina	tina	tina	tina	tina	tina	tina	тина	تينا	टीना	
jeremy	傑裡米			제레미	jeremy	jeremy	jeremy	jeremy	jeremy	jeremy	jérémie	jeremy	джереми	جيريمي	जेरेमी	
ellen	埃倫	ellen		엘런	elena	ellen	ellen	ellen	eilen	ellen	hélène	ellen	эллен	ايلين	एलेन	
wore	wear的過去				llevaba	vestiu	mengenakan		trugen	indossava	portaient	giydi	носил		पहना	
surrounded	被…環繞著的	包圍			rodeada	cercados	dikelilingi		umzingelt	circondata	entourés	çevrili	окружен	محاط	घिरी	ล้อม
struck	受罷工影響的					golpeado	melanda		getroffen		frappé		ударил			
prints	列印	印刷	印刷	인쇄	impresiones	estampas	cetakan	in	drucke	stampe	empreintes	izi	отпечатки	يطبع		
players	隊員	球員	選手	플레이어	jugadores	jogadores	pemain	player	akteure	giocatori	joueurs	oyuncular	игроки	اللاعبين	खिलाडी	
charged	充滿強烈感情的	電荷	チャージ	청구	cargada	cobrado	ditagih	sạc	angeklagt	addebitato	débité	şarj	взимается	مشحونة	चार्ज	
begging	乞討	乞求	物乞い		rogar	implorando	mengemis		betteln	begg	mendiant		умоляю	التسول	माँगना	
delivered	業已交貨	交付	届け	배달	entregada	entregou	dikirimkan	nộp	lieferte	consegnato	livrés	teslim	доставлена	سلمت	वितरित	
kenny	肯尼	kenny	ケニー		kenny	kenny	kenny	kenny	kenny	kenny	kenny	kenny	кенни	كيني	केनी	
nina	尼娜	nina	ニーナ		nina	nina	nina	nina	nina	nina	nina	nina	нина	نينا	नीना	
confirmed	被證實的	確認	確認	확정	confirmadas	confirmaram	terkonfirmasi		bestätigte	confermata	confirmé	doğrulandı	подтверждена	كد	पुष्टि	ยืนยัน
cells	細胞	細胞	セル	세포	células	células	sel	cell	zelle	celle	cellules	hücreler	ячейки	الخلايا	कोशिकाएं	เซลล์
frankly	坦白地				francamente	francamente		frankly		francamente	franchement	açıkçası	откровенно			
ali	異步線路接口	阿里	アリー	알리	alí	ali	ali	ali	ali	alì	ali	ali	али	الي	अली	อาลิ
turkey	火雞	土耳其	トルコ	터키	turquía	turquia	kalkun		türkei	tacchino	turquie	türkiye	индейка	تركيا	तुर्क	ตุรกี
lucas	盧卡斯		ルーカス	루카스	lucas	lucas	lucas	lucas	lukas	luca	lucas	lucas	лукас	لوكاس	लुकास	ลูคัส
greetings	問候	問候	あいさつ	인사	saludos	saudações	salam		grüsse	saluti	salutations	selamlar	приветствия	تحية	बधाई	ทักทาย
neighbors	街坊鄰裡	鄰	近所	이웃들	vecinas	vizinhos	tetangga	xóm	nachbarschaft	vicini	voisines	komşular	соседи	الجيران	पड़ोसियों	
hannah	漢娜	hannah			hannah	hannah	icha	hannah	hannah	hannah	hannah	hannah	ханна		हन्ना	
everyday	每天的	天天	日常	매일	cotidiano	quotidiana	everyday		alltag		quotidien	hergün	повседневной	يوميا	रोज़ाना	
holly	冬青樹	冬青		홀리	holly	holly	holly	holly	holly	holly	holly	holly	холли	هولي	होली	ฮอล
enjoyed	享有	享受	楽しむ	즐겼다	disfruté	curti	menikmati		genoss	goduto	apprécié	keyif	наслаждался	استمتعت		
smiling	微笑的	微笑	笑顔	미소	sonrisa	sorrindo	tersenyum	cười	lächelnd	sorridenti	sourire	gülümseyen	улыбается	تبتسم	मुस्कुराना	ยิ้ม
whispers	低聲說	悄悄話	囁き	속삭임	susurros	sussurra	berbisik	whispers	flüstern	sussurra	murmure	fısıltı		همسات		กระซิบ
presents	出品	現任	プレゼント	선물	presenta	presentes	menyajikan	quà	geschenke	regali	présente	hediye	подарки	الهدايا		
carlos	卡洛斯	卡洛斯	カルロス	카를로스	carlos	carlos	carlos	carlos	carlos	carlos	carlos	carlos	карлос	كارلوس	कार्लोस	คาร์ลอส
vampire	吸血鬼	吸血鬼	ヴァンパイア	뱀파이어	vampiros	vampira	vampir	vampire	vampiren	vampiri	vampires	vampir	вампиры		पिशाच	
uses	美國就業局	利用	使う	사용	utiliza	utilizações	penggunaan	dùng	verwendung	utilizzi	usages	kullandığı	использует	الاستخدامات	उपयोग	
michelle	米歇爾	michelle	ミシェル	미셸	michelle	michelle	michelle	michelle	bernd	michela	michèle	michelle	мишель	ميشيل	मिशेल	
waves	波	浪	wav	파도	olas	ondas	gelombang	sóng	welle	onde	ondes	dalgalar	волн	الامواج	लहरों	คลื่น
brad	角釘		ブラッド	브래드	brad	brad	brad	brad	brad	brad	brad	brad	бред	براد	ब्रैड	
sophie	索菲	sophie	ソフィー		sofía	sofia	sophie	sophie	sophie	sophie	sophie	sophie	софи	صوفى	सोफी	
phones	聽筒	電話	電話	휴대폰	teléfonos	telefones	telepon	phon	mobiltelefone	telefono	téléphones	telefonları	телефоны	هواتف	फोन	
incredibly	不能相信地				increíblemente	incrivelmente		incredibly		incredibilmente	incroyablement					
tracks	輪胎	曲目	トラック	트랙	huellas	trilhas	trek	vết	schienen	tracce	morceaux	izleri	треки	مسارات	ट्रैक्स	
oscar	奧斯卡金像獎	oscar	オスカー	오스카	óscar	óscar	oscar	oscar	oskar	oscar	oscar	oskar	оскар	اوسكار		
sounded	聽起來	聲音	サウンド	소리	sonaba	soou	dibunyikan		klang	suonava	semblait	sesi	звучало	الصوت		
spirits	情緒	魂靈	スピリッツ	스피리츠	licores	aguardentes	roh		branntwein	spiriti	spiritueux	ruhlar	духи	ارواح	स्पिरिट	
divorced	離婚的	離異	離婚	이혼	divorciada	divorciada	bercerai		geschieden	divorziato	divorcées	boşandı	развелись	مطلق	तलाकशुदा	
do not have	沒有															
this kind	這樣															
and then	然後															
to feel	覺得	感受	感じる	기분	sentir	sentir	merasa		fühlen	sentire	sentir	hissediyorum	чувствовать	تحس		
to know	知道				conozca	conheça	tau	biết	weiß	know	connaitre	bil	знай	اعلم		
relatively	比較	相對	比較的	상대적으로	relativamente	relativamente			relativ	relativamente	relativement	nispeten	относительно	نسبيا	अपेक्षाकृत	
to begin to	開始															
very much	非常															
to see	看到	見	見る	보다	ver	veja	lihat	xem	sehen	vedere	consultez	gör	видишь	شاهد		
ought to	應該															
as well as	以及															
the first	第一	首先	ファースト	우선	primera	primeira	pertama	trước	erste	primi	première	öncelikle	первый	اول		
to need	需要	需求	ニーズ		necesitar	preciso	membutuhkan	cần	bedarf	bisogno	nécessité	ihtiyaç	нужно	حاجة		
to hope	希望	希望	希望	희망	esperanza	esperança	harapan	mong	hoffen	speranze	espère	umut	надеюсь	الامل		
to discover	發現	發現	発見	찾기	descubrir	descubra	temukan		entdecken	scoprire	découvrez	keşfetmek	обнаружить	اكتشف		
straightforward	一直								unkompliziert							
separately	另外			별도	separadamente	separadamente			getrennt	separatamente	séparément		отдельно			แยก
just now	剛剛															
of course	當然															
to study	研究	研究	勉強	공부	estudiar	estudo	kajian	học	studium	studio	etude	çalış	изучение	دراسة		
to have to	必須															
a little	一點	小	リトル	리틀	poco	pequeno	kecil	nhỏ	kleiner	piccolo	petit	minik	маленький	الصغير		
to think	認為		考える	생각하기	pensar	pense	berpikir	nghĩ	denk	pensare	pense	düşün	думайте	فكر		
to like	喜歡	讚	すき		gustar	curta	suka	như	mögen	come	comme	beğen	нравится	مثل		
to happen	發生					acontecem		muỗng	geschehen							
in a short while	一下子															
to become	成為	成為			convertirse		menjadi		werden	diventano	devenez	haline	стать	تصير		
it seems…	好像															
to let others know	告訴															
to get up	起來															
as long as	只要															
to affect	影響				afectan	afetar	pengaruhi		betreffen		affecter					
to change into	變成															
other people	別人															
to bring about	造成															
parts of	部分															
unable to	無法															
course of events	過程															
to use	使用	利用	使う	이용하기	uso	uso	menggunakan	dùng	verwendung	uso	utilisation	kullanın	используйте	استعمل		
to appear	出現			나타납니다	aparecer	aparecer	tampil		erscheinen		apparaître					
to change	改變	改變	チェンジ	바뀌기	cambios	mudar	berubah	đổi	ändern	cambiare	modifier	değişim	перемены	التغير		
religion	宗教	宗教信仰	宗教	종교	religiones	religiões	agama	đạo	religionen	religioni	religieux	din	религии	الدين	मजहब	ศาสนา
merely	只是				meramente	meramente			lediglich							
to understand	了解			이해	entienda	entende	pahamilah	hiểu	verstehen	capire	comprenez	anlıyor	пойми	افهم		
at the same time	同時															
to help	幫助	幫助	ヘルプ	돕다	ayudar	socorro	bantu	cứu	helfen	aiutare	aidez	yardım	помогите	المساعدة		
to decide	決定		決める	결정하기	decidir	decidir	memutuskan		beschließen	decidete	décider		решите	تقرر		
to pass	經過	傳球	パス	패스	pase	passe	oper	qua	bestanden	passo	passer	pas	пропуск	مرر		
to advance	進行	預支	事前	미리	adelanto	avanço	maju	advance	voraus	anticipo	avancée	önceden	аванс	المتقدم		
to continue	繼續		続行	계속	continúe	continuem	lanjutkan		weitermachen	continuare	continuer	devam	продолжить	مواصلة		
to arise	產生				levántate	surgir			entstehen	sorgono		yüksel	возникнуть	تنشا		
like this	如此															
car or other vehicle	車子															
circumstances	情況		状況	상황	circunstancias	circunstancias			umstände	circostanze	circonstances		обстоятельства	ظروف	हालातों	
thereupon	於是															
to pass through	透過															
to prepare	準備		準備	준비하기	preparación	preparar	mempersiapkan		bereiten	preparare	prépare		приготовиться			
at the present time	目前															
to accept	接受	接受	受け入れ	수락	aceptan	aceitamos	menerima		annehmen	accetti	accepte	kabul	принимаю	نقبل		
to include	包括	包括	含める	포함	incluye	inclua	termasuk		einschließen	includere	incluent	dahil	включить	تشمل		
how about...?	怎麼樣															
to make great efforts	努力															
to exercise	運動	練習	運動	운동	ejercicios	exercicio	latihan		bewegung	esercizio	exercices	alıştırma	упражнение	التمرين		
to get	得到	獲取	ゲット	받기	conseguir	apanha	dapatkan	lấy	holen	ottenere	obtenez	al	получить	احصل		
to believe in	相信															
to succeed	成功				triunfar		sukses		gelingen		réussir		преуспеть	انجح		
to express	表示	快車	エクスプレス	익스프레스	expresar	expresso	ekspres	express	ausdrücken	espressi	exprès	ekspres	экспресс	اعرب		
to choose	選擇	選擇	選択	선택하기	elija	escolhe	pilih	chọn	auswählen	scegliete	choisissez	seç	выберите	الاختيار		
to receive	受到	接收	受け取る	받기	recibir	receber	menerima	nhận	empfangen	ricevi	reçois		получать	تستلم		
so-called	所謂															
to organize	組織				organice	organizar	kelola		organisieren	organizzare	organisent		организовать	تنظيم		
to face	面對	臉	フェイス	얼굴	cara	cara	muka	mặt	gesicht	faccia	visage	yüzün	лицом	وجه		
to be clear	清楚															
searched and found	找到															
by the side of	旁邊															
unceasing	不斷														अविरल	
according to	根據															
to make use of	利用															
how many	多少															
to design	設計	設計	デザイン	설계	diseñar	concepção	disain		entwurf	progettazione	dessin	tasarım	конструкция	تصميم		
it seems	似乎															
to offer	提供	優惠	オファー	쿠폰	ofrezcan	ofereça	promo		bieten	offerta	offrir	teklifi	предложение	العرض		
to solve	解決	解決		풀기	resolverlo	resolve	memecahkan	giải	lösen	risolvere	résoudre	çöz	решить	حل		
to return to	回到															
to enter	進入	輸入		입력	entrar	entra	masukkan	nhập	geben	inserisci	entrer	girin	войти	ادخال		
to raise	增加	加註		올리기	aumento	levantar	angkat	nâng	anheben		élever	zam	поднять			
international	國際	國際	インターナショナル	국제	internacional	internacional	internasional		internationalen	internazionali	internationaux	yurtdışı	международные	الدولية	अंतर्राष्ट्रीय	นานาชาติ
to leave	離開	休假	離れる	떠나	dejar	deixe	tinggalkan	bỏ	verlassen	lasciare	congés	terk	оставьте	غادر		
representative	代表	代表	代理人	대표자	representativas	representante	perwakilan		vertretung	rappresentativo	représentant	temsilcisi	представитель	تمثيلية	जनप्रतिनिधि	ตัวแทน
to handle	處理	處理	ハンドル	손잡이	manija	alça	handel		handhaben	impugnatura	manipuler	başa	справиться	مقبض		
elder sister	姊姊															
to remember	記得	記住	remember	기억해	recuerdas	lembrar	ingat	nhớ	merken	ricordate	mémoriser	unutma	помним	اتذكر		
to take care of	照顧															
to be called	叫做															
for example	例如															
the earth	地球	地球	地球	대지	tierra	terra	bumi	đất	erde	terra	terre	toprak	земля	الارض		
be willing to	願意															
due to	由於															
unexpectedly	竟然				inesperadamente	inesperadamente	mendadak		unerwartet	inaspettatamente	inopinément		неожиданно			
to worry about	擔心															
environmental protection	環保															
to claim	要求	索賠	債権	주장	reclamo	reclamar	klaim	nhận	forderung	rivendicazione	réclamation	iddia	претензия	ادعاء		
no matter	不管															
to be in favor of	支持															
to complete	完成	完整	コンプリート	완료	completado	completa	melengkapi		komplette	completa	complète	tam	полный	كامل		
to join	參加	加入	参加	참여하기	unir	participe	bergabung		mitmachen	partecipa	joindre	katılın	присоединиться	انضموا		
to treat	治療	對待	トリート		tratarlo	tratem	perlakukan	đãi	behandeln	trattare	traitez		угощение	تعامل		
this year	今年															
the populace	民眾															
at last	終於															
at night	晚上															
to mature	成長	成熟		성숙	maduras	maduros	dewasa	mature	reif	matura	maturité	olgun	зрелый	ناضجة		
to surpass	超過				sobrepasar				übertreffen		surpasser		превзойти			
natural resource	資源															
even if	即使															
to welcome	歡迎	歡迎	ようこそ	환영	bienvenida		welcome		begrüßung	benvenuto	bienvenues	hoşgeldiniz	welcome	نرحب		
not only	不但															
to discuss	討論	討論	話し合う	토론하기	discuta	discuta	membahas		diskutieren	discutere	discuter	tartışmak	обсудить	تناقش		
to have sth to do with	有關															
to reflect on	思考															
spectators	觀眾	觀眾	観客	관람객	espectadores	espectadores	penonton	spectator	zuschauer	spettatori	spectateurs	seyirciler	зрителей			
to observe	觀察	觀察			observar	observem	amati		beobachte	osservi	observez		наблюдать			
pay attention to	注意															
it looks	看起來															
to supervise	管理				supervisa	supervisionar			beaufsichtigen	supervisionare	superviser					
to reply	回答	回覆	返信	답장	contestar	responde	balas		erwiderung	rispondi	réponse	cevap	ответ	الرد		
to obtain	獲得				obtener	obter				ottenere	obtenir					
to protect	保護	保護	プロテクト	보호하기	proteja	proteja	melindungi	vệ	schützen	proteggere	protège	koru	защищать	حماية		
to come from	來自															
self-	自我															
to exist	存在			존재	existir	existem	eksis		existieren	esisto	existent					
to share	分享	共用	共有	공유해	compartan	compartilhem	bagikan	chia	teile	condividi	partage	paylaşım	доля	مشاركة		
family members	家人															
to have	擁有				tener	tenha	telah	có	haben	hanno	avoir		иметь	عندي		
need not	不用															
to react	反應	反應	リアクション	공감	reacciona	reagir	reaksi		reaktion	reagire	réagis	tepki	реагировать	تتفاعل		
immediately	馬上		直ちに	즉시	inmediatamente	imediato	segera	ngay	umgehend	immediatamente	immédiatement		немедленно	فورا	तुरन्त	ทันที
to show	表現	展示	ショー	표시	espectáculo	mostra	tunjukkan	xem	zeigen	spettacolo	afficher	şov	показывать	اظهار		
to train	訓練	火車	電車	기차	tren	treinar	kereta		trainieren	treno	train	trenle	поезд	قطار		
on the contrary	反而															
etc.	等等															
to imagine	想像	想象	イマジン	상상	imagínate	imagina	bayangkanlah		vorstellen	immaginate	imaginez	hayal		تخيلي		
at least	至少															
to serve	服務	服務	サーブ		servir	sirva	sajikan		aufschlag	servite	servir	hizmet	подавать	يخدم		
not bad	不錯															
about the same	差不多															
to establish	建立				establecer	estabeleçam	mendirikan			stabiliscono	établir					
to control	控制	控制權	コントロール	통제	controlar	controle	kendali		steuerung	controllo	contrôler	kontrol	контроля	التحكم		
to be classified as	屬於															
to mention	提到	提及	言及	언급	mención	mencionar	menyebutkan		erwähnung	menzionare	mentionner		упомянуть			
to lessen	減少								vermindern							
to produce	生產		プロデュース	프로듀스	producen	produza	menghasilkan	produce	produzieren		produire	üretme				
full of	充滿															
neatby	附近															
to introduce	介紹	引入			introducir	introduzir	perkenalkan		vorstellen	introdurre	introduire					
gradually	逐漸	逐漸	徐々に	점차	progresivamente	gradualmente	bertahap		allmählich	gradualmente	progressivement		постепенно	تدريجيا	धीरे	
that kind of	那樣															
to meet	遇到		会う	만나	conozca	conheçam	bertemu	gặp	treffen		rencontrez	tanış	познакомиться	قابل		
to participate	參與				participe	participe	berpartisipasi		mitmachen	partecipa	participez	katılmak	участвовать			
to talk	說話	聊	トーク	talk	hablar	conversar	bicaralah	nói	vortrag	parlare	parler	konuş	поговорить	كلام		
to encourage	鼓勵	鼓勵	すすめる		animar	incentivar	anjurkan		ermutigen	incoraggiare	encourager	teşvik	поощрять	نشجع		
to reach	達到	觸及	リーチ	도달	alcance	alcance	jangkau		reichweite	copertura	portée	erişim	охват	الوصول		
to manufacture	製造	製造業	製造業	제조	manufactura	fabrico	memproduksi		fertigung	fabbricazione	fabrication	imalat	производство	الصنع		
to die	死亡		死ぬ	죽는다	morir	morra	mati	chết	sterbe	morire	crève	öl	умри	اموت		
to sense	感受	感	センス	센스	sentido	sentido	akal		sinn	senso	sens			الاحساس		
investigation	調查	調查	調査	조사	investigación	investigação	investigasi		untersuchung	investigazione	enquête	soruşturma	следствие	التحقيقات	छानबीन	
elder brother	哥哥															
to grow up	長大															
to act on	作用															
along with	隨著															
from then till now	從來															
to explain	說明	解釋	説明	설명	explicar	expliquem	jelaskan		erkläre	spiegare	expliquez	açıklayın	объясните	شرح		
that's all	而已															
to analyze	分析		分析	분석	analizar	analisa	analisa		analyse	analizza	analysent		анализировать	تحليل		
to suit	適合	西裝	スーツ	슈트	traje	naipe	setelan	dress	anzug	tuta	costard		костюм	بذلة		
commonality	平常	共性							gemeinsamkeit	comunanza			общность			
the other person	對方															
approximately	大約		おおよそ	대략	aproximadamente	aproximadamente			ungefähr	approssimativamente	approximativement	yaklaşık	приблизительно		लगभग	
to attack	攻擊	攻擊	攻撃	공격	atacar	atacar	menyerang	công	angriff	attaccare	attaquez	saldırı	нападение	هجوم		
to move	感動	動	ムーブ	움직여	moverse	mover	pindah	dời	bewegen	sposta	déménagement	hareket	двигаться	التحرك		
to engage in	經營															
great amount	大量															
to persevere with	堅持															
one's conduct	作為															
to be worth	值得															
be careful	小心															
to cooperate	合作	合作		협조	cooperar	coopera	bekerjasama		zusammenarbeiten	collabora	coopèrent		сотрудничать	تعاون		
usable	使得				utilizable	utilizável			einsetzbar	utilizzabili	utilisables	kullanılabilir				
in case	一旦															
to keep	保持		キープ	유지	mantener	mantenha	keep	giữ	bewahren	tieni	maintenir	devam		احتفظ		
to become a member	加入															
the people	人民	人	ピープル	국민	pueblo	pessoas	rakyat	người	leute	gente	gens	halk	народ	اشخاص		
to lose	失去	輸	失う	lose	perder	perder	kalah	thua	verlieren	perdere	perdez	kaybetmek	проиграть	تخسر		
to provide assistance	協助															
to be responsible for	負責															
a little bit	稍微															
to give rise to	引起															
science and technology	科技															
heard that…	聽說															
what should someone do?	怎麼辦															
each other	彼此															
-ism	主義															
to make a report	報告															
to be thoughtful for	關心															
to avert	避免								abzuwenden							
to enrich	豐富				enriquece	enriquecer	memperkaya		bereicherung	arricchire	enrichir		обогатить	اثراء		
to challenge	挑戰	挑戰	チャレンジ	도전	impugnación	desafio	tantangan	thạch	herausforderung	sfida	gageure	meydan	задача	التحدي		
to recycle	回收	回收	リサイクル	재활용	reciclado	reciclagem	recycle		wiederverwertung	riciclare	recyclage					
to equal	等於	平等	等しい	평등	iguales	iguais	sama		gleich	uguale	égales	eşit	равная	متساوية		
to be grateful	感恩															
to compete	比賽	競爭		경쟁	compite	competir	bersaing		konkurrieren	competere	rivaliser		соревноваться			
to read	讀書	讀	読む	읽다	leer	lidos	bacalah	đọc	lies	leggere	lecture	okuma	читайте	قرا		
to be smart	聰明															
not so	不然															
the scene	現場	場景	現場	장면	escena	cena	adegan	cảnh	tatort	scena	scène	sahne	сцена	مشهد		
to touch	接觸	摸	タッチ	터치	toques	toques	sentuhan	ống	berührung	tocchi	toucher	dokunuş	прикоснуться	تلمس		
to renounce	放棄				renunciar	renunciar			verzichten	rinunciare	renoncer			نبذ		
a  date	日子	日期	デート	날짜	cita	data	tanggal	ngày	zeitpunkt	data	date	tarihi	свидание	موعد		
to make better	改善															
land under heaven	天下															
medical treatment	醫療															
colour	顏色	彩色	カラー	색상	color	cores	warna	màu	farbe	colore	couleur	renk	цвет	لون	रंग	สี
to fear	害怕	恐懼	恐怖	공포	temor	temer	takut		angst	timore	peur	korku	страх	خو		
to be certain	肯定															
point of view	觀點															
as for	至於															
one side	一邊															
pertaining to	關於															
to construct	建築	構造			construir	construir	membangun		bauen	costruisci	construire	inşa	построить	التركيب		
to look forward to	期待															
to graduate	畢業	畢業		졸업	postgrado	licenciatura	pascasarjana		absolvent	diplomato	diplômés	mezun	выпускник	التخرج		
considered to be	算是															
to eat	吃飯	吃	食べる	먹다	comer	coma	makan	ăn	essen	mangiare	manger	ye	ешь	كلوا		
achieved	做到	實現	達成	달성	alcanzada	alcançada	raih	hoài	erzielt	raggiunta	atteint	elde	достигнуто	حققت	हासिल	
to chat	聊天	聊	チャット	채팅	chatear	papo	obrolan	chát	chatten	chattare	discuter	muhabbet	чата	شات		
at one's side	身邊															
modern times	現代															
to create	創造	創建	作成	만듭니다	crear	crie	buat	tạo	erstellen	crea	créer	oluştur	создать	يخلق		
to comprehend	理解				comprenda				verstehen			idrak				
to treat as	當作															
to be defeated	失敗															
responsibility	責任	責任	責任	책임	responsabilidad	responsabilidade	tanggungjawab		verantwortung	responsabilità	responsabilités	sorumluluğu	ответственность	المسؤولية	उत्तरदायित्व	
have no choice but to	只好															
to emphasize	強調	強調			enfatizar	enfatizar	tekankan		hervorheben	enfatizzare	souligner		подчеркнуть			
to practice	練習	實踐	練習	연습	practicar	praticar	praktek		üben	pratica	pratiquer	antrenman	практике	التدريب		
undertaking	事業					empreendimento				intraprendono						
from childhood	從小															
to assume office of	擔任															
as much as possible	盡量															
at that time	當初															
to injure	傷害			다치		ferir	mencederai				blesser					
to remind	提醒	提醒			recordarle	relembrar	mengingatkan	nhắc	erinnere			hatırlatma	напомнить			
to pollute	污染				contaminar	poluir	mencemari		verschmutzen	inquinare	polluer					
to be serious	認真															
to dream of	夢想															
destruction	破壞	破壞	破壊	파괴	destrucción	destruição	penghancuran	điêu	zerstörung	distruzione	destructions	yıkım	разрушение	دمار	विनाश	
to interact	互動	互動		교류	interactuar	interagir	interaksi		interaktion	interagire	interagissent		взаимодействовать	تتفاعل		
important point	重點															
no matter what or how	無論															
to learn	學會	學習	学習	배우다	aprender	aprenda	pelajari	ngộ	erfahren	impara	apprenez	öğrenin	учиться	يتعلم		
younger brother	弟弟															
to oppose	反對				oponerse	opor	menentang		widersetzen	opporsi	opposer		противостоять			
field of view	視野															
t give lessons	上課															
to marry	結婚	嫁		결혼	casarme	casar	nikahi	cưới	heiraten	sposare	marier	evlen	жениться	تزوج		
wait until	等到															
to come across	碰到															
period of time	期間															
to arrange	安排	安排	整列			organizar	susun		veranlassen		arranger		организовать			
to publish	出版	刊登	公開	게시	publico	publicar	publikasikan	đăng	veröffentlichen	pubblica	publier	yayınla	публиковать	نشر		
to combine	結合	結合	組み合わせ	결합	combinan	combinar	gabungkan		kombiniert	combina	combiner	birleştir	объединять			
united nations	聯合國															
to rest	休息	休息	安静	쉬어	resto	repouso	istirahat	nghỉ	ruhe	riposo	repos	dinlenme	отдохнуть	ارتاح		
mistaken	錯誤			착각	equivocado				verwechselt							
to exploit	開發	剝削			explota		mengeksploitasi		ausbeutung	sfruttate	exploiter		эксплуатировать	استغلال		
to grasp	掌握		把握		agarre		genggaman		begreifen	afferrare						
younger sister	妹妹															
to disappear	消失	消失	消える	사라져	desaparecer	desaparecer	menghilang		verschwinden	sparisci	disparaître	kaybol	исчезнет	تختفي		
crucial point	關鍵															
in those days	當年															
to display	發揮	顯示	ディスプレイ	표시	pantalla	visualização	tampilkan		bildschirm	visualizzazione	afficher	ekran	отображения	عرض		
hard to	難以															
to lack	缺乏		欠如	부족	carencia	carência	kurangnya	vitamin	fehlen	carenza	manque	eksikliği	отсутствие	الافتقار		
american dollar	美元															
to pay	付出	付費	支払う	지불	pagar	pagar	bayar	trả	bezahlung	pagare	paye	ödeme	оплатить	الدفع		
to make	製作		作る	만들다	hacer	faça	buat	pha	mache	make	faites	yap	сделать	جعل		
eating and drinking	飲食															
to report	報導	報告	レポート	신고	reporte	relatório	lapor	cáo	bericht	relazione	signaler	şikayet	пожаловаться	الابلاغ		
to improve	進步	改進	向上	개선하기	mejore	melhorar	tingkatkan		verbessern	migliorare	améliorez	geliştirmek	улучшать	تحسين		
to be born	出生															
to value	重視	價值	バリュー	가치	valorar	valor	bernilai	giá	wert	valore	valeur	değeri	ценность	القيمة		
to put out	做出															
vegetables	蔬菜	蔬菜	野菜	채소	verdura	legumes	sayuran	rau	gemüse	ortaggi	légumes	sebze	овощи	الخضار	सब्जियों	ผัก
unexpected	意外				inesperada	inesperada			unerwarteten	inattesa	inattendue	beklenmeyen	неожиданное		अप्रत्याशित	
to be used for	用來															
to face sth	面臨															
to go for	從事															
to experience for	體驗															
to agree with	同意															
way of handling or	做法															
reader	讀者	讀者	読者	리더	lector	leitora	pembaca	reader	leser	lettore	lecteur	okuyucu	читатель	القارئ	पाठक	
consciousness	意識	知覺	意識	의식	consciencia	consciência	kesadaran	consciousness	bewusstsein	coscienza	conscience	bilinç	сознание	وعي	चेतना	จิตสำนึก
feel well	舒服															
to enjoy	享受	享受	楽しむ	즐길	disfrute	aproveite	nikmati		genießen	divertiti	profite	keyif	приятного	استمتع		
head of a household	家長															
agricultural chemical	農藥															
to grow	生長	成長		자라	crecen	crescer	tumbuhkan	trồng	anbauen	crescere	grandir	büyümek	расти	ينمو		
to seek	尋找	尋求	シーク			procurar	seek		suchen					تسعى		
to visit	訪問	參觀	訪問	방문	visite	visite	kunjungi	khách	besuch	visita	visite	ziyaret	посетить	زور		
to reduce	降低	減少	減らす	축소	reduzca	reduzir	kurangi	giảm	reduzierung	ridurre	réduire	azaltmak	уменьшить	تقليل		
to pursue  stubbornly	追求															
to adopt or carry out	採取															
military affairs	軍事															
to threaten	威脅				amenazan	ameaçar	ancam	true	drohen	minacciare	menacer	tehdit	угрожать			
won't do	不行															
last year	去年															
elementary school	小學															
to expound buddhist	說法															
to stop	停止	停止	停止	중지	parada	parar	berhenti	dừng	stopp	fermo	arrêt	dur	остановить	وقف		
had better	最好															
to think over	考慮															
to reinstate	恢復										réintégrer					
to attract	吸引	吸引			atraen	atraia			anziehen	attraggono	attirent		привлечения	جذب		
an ideal	理想	理想	理想	아이디얼	ideales	ideais	ideal		idealen	ideali	idéale	ideal	идеальная	المثالي		
all one's life	一生															
to satisfy	滿足				satisfacer	satisfazer	memuaskan	satisfy	zufriedenstellen	soddisfare	satisfont		удовлетворять			
to remain	剩下				permanezca	permanecer			bleiben	rimangono	demeurer					
to doubt	懷疑	疑問	疑念	의심	duda	duvido	meragukan	reo	bezweifeln	dubitare	doute	şüphe	сомнения	الشك		
to waste	浪費	廢棄物		낭비	desperdicio	resíduos	limbah		abfall	spreco	déchets	boşa	отходы	النفايات		
to provoke	刺激				provocar	provocar	memprovokasi		provoziert	provocare	provoquer	tahrik	спровоцировать			
to describe	描述	形容		설명	describir	descrever	deskripsikan		beschreiben	descrivere	décrivez	açıklayın	описать	صف		
knife	刀子	刀	ナイフ	나이프	cuchillo	faca	pisau	đao	dolch	coltello	couteau	bıçak	нож	السكين	चाकू	มีด
at any time	隨時															
a copy of a film	影片															
in front of	面前															
after all	究竟															
to sleep	睡覺	睡	睡眠	수면	duerma	dormir	tidur	ngủ	schlaf	dormi	sommeil	uyku	сон	نوم		
to retire	退休		引退	은퇴	retirarse	aposentar			ruhestand							
to approach	接近		進入	접근법	enfoque	abordagem	dekati		vorgehensweise	avvicinamento	approche	yaklaşım	подход	نهج		
to push	推動	推	プッシュ	밀어	empujar	empurra	mendorong	đẩy	schieben	spingere	poussez	it	толчок	ادفع		
to advertise	廣告				publicidad	anunciar	mengiklankan		werben	pubblicità	annoncer		рекламировать	الاعلان		
accomplishment	成就	成就		업적	logro		pencapaian		leistung		accomplissement		достижение	الانجاز		
once more	再度															
to implement	執行			구현	implementar	implementar	terapkan		implementierung	implementare	implémenter	uygulamaya				
school assignment	作業															
to leave for	前往															
to acquire	取得			습득	adquiera	adquira	memperoleh		erwerben	acquisire	acquérir	elde	приобретать	اكتساب		
to esteem	尊重				estima	estima			wertschätzung		estime					
get sick	生病															
individuality	個性	個性	個性	개성	individualidad	individualidade	individualitas		individualität	individualità	individualité	bireysellik	индивидуальность	الفردية		
in the future	將來															
to cultivate	培養	培育	耕す		cultivar	cultivar	memupuk		pflegen	coltiva	cultiver		культивировать			
to refuse	拒絕		拒否	거절	rechazar	recusar	menolak		verweigern	rifiutare	refuser	reddetme	отказать	ارفض		
cordial	熱情				cordiales	cordiais			herzlich	cordiali	cordiale	candan	сердечные			
to blaze new trails	創新															
to issue	發出		発行	이슈	cuestión	questão	masalah		heft			sorun	вопрос	المسالة		
didn't expect	沒想到															
from now on	從此															
husband and wife	夫妻															
to restrict	限制			제한	restringir	restringir	batasi		einschränken	limitare	restreindre	kısıtlamak	ограничить			
autumn	秋天	秋季	あき	가을	otoño	outono	autumn		herbst	autunnale	automne	sonbaharda	осенний	خريف	पतझड़	
to forget	忘記	忘記	forget	잊어	olvide	esqueça	lupakan	quên	vergessen	dimenticati	oubli	unut	забыть	انسي		
smoothly	順利								reibungslos							
to be frightened	恐懼															
to take in	收入															
to try	嘗試	嘗試	試す		pruebe	tenta	coba	thử	probieren	provate	essaie	deneyin	попробуй	حاول		
matching	配合	配對	マッチング	매칭	coincidir	correspondentes	pencocokan	khớp	passender	abbinamento	appariement	eşleşen	сопоставления	مطابقة	मैचिंग	
classroom	教室	課室	教室	교실	aula				unterricht		classe	sınıf			कक्षा	ห้องเรียน
to lead to	引發															
matrimony	婚姻					matrimônio						evlilik				
to be simple and easy	輕鬆															
to sustain injuries	受傷															
inquisitive	好奇											meraklı				
to unfold	展開								entfaltet				разворачиваться	تتكشف		
a speech	講話	講話	音声	연설	discurso	discurso	pidato		vortrag	discorso	discours	konusma	речь	خطبة		
numeral	數字					numeral	bilangan		ziffer			rakam				
don't tell me ...	難道															
to declare	宣布	宣告	申告	선포	declarar	declarar	menyatakan		erkläre	dichiara	déclarer		объявить	تعلن		
on the one hand	一方面															
it's ok. that’s fine.	沒關係															
to sell	行銷	賣	売る	판매하기	venda	vender	jual	bán	verkaufe	vendi	vends	satmak	продавать	بيع		
to plan	打算	計劃	計画	플랜	plano	plano	rencana	plan	planen	pianifica	planifier	plân	план	الخطة		
to fix	固定	修復	フィックス	고쳐	arreglar	corrigir	memperbaiki	fix	korrigieren	fix	correctif	tamir	исправить	اصلاح		
a decade of a century	年代															
brand name	品牌															
to accumulate	累積	累積	貯める		acumular	acumular	akumulasi			accumula	accumuler		накапливаться	تتراكم		
statistics	統計	統計數字	統計	통계	estadística	estatísticas	statistika		statistiken	statistiche	statistiques	istatistikleri	статистика	احصاءات	आँकड़े	สถิติ
to go a step further	進一步															
day-to-day	日常															
to infect	感染				infecta	infectar	menginfeksi		anstecken	infettare	infecter	enfekte	заразить			
to extend	推廣	延伸	延長	연장	extender	estender	memperpanjang		verlängern	estendere	étendre	uzatmak	продлить			
to travel	旅行	旅行	旅行	여행	viajar	viajar	perjalanan	du	reise	viaggi	voyage	yolculuk	поездки	سفر		
to breathe	呼吸		呼吸	호흡	respiro	respirar	bernapas	thở	durchatmen	respirare	respire	nefes	дышать	تنفس		
before one's eyes	眼前															
to judge	判斷	法官	ジャッジ	판단	juez	juíz	menghakimi		richter	giudica	magistrat	yargıç	судья	قاضي		
to be familiar with	熟悉															
outer appearance	形式															
to record	記錄	唱片	レコード	레코드	registro	registro	rekor	album	datensatz	registrare	enregistre	plak	запись	سجل		
to take the initiative	主動															
foodstuff	糧食		食材	식품					nahrungsmittel	alimentare						
to wait	等待	等待	待つ	기다린다	espere	espera	tunggu	khoan	warte	aspetta	attendre	bekleyin		الانتظار		
to adjust	調整	調整	調整	조정	ajustar	ajustar	setel	chỉnh	anpassen	regolare	ajuster		скорректировать	ضبط		
to be in contact	相處															
insufficient	不足	不足		부족함	insuficiente	insuficiente			unzulängliche	insufficienti	insuffisante	yetersiz	недостаточная		अपर्याप्त	
buddhism	佛教	佛教	仏教	불교	budismo	budismo	buddhisme		buddhismus	buddhismo	bouddhisme	budizm	буддизм	البوذية		
to accompany	陪伴	伴隨		동행	acompañar	acompanhe	menemani		begleiten	accompagni	accompagner		сопровождать	تصاحب		
to stipulate	規定				estipular	estipular					stipuler					
to hold	舉行		ホールド		aguanta	segure	tahan	giữ	halten	hold	tenir	tutun	держать			
to adapt	適應	適應	適応	적응	adaptarse	adaptar	adaptasi		anpassen	adattati	adapter		адаптироваться	التكيف		
to rise	上升	升起	上昇	상승	levántate	subida	bangkit	rise	steigen	ascesa	rise	yüksel	подъем			
not equal to	不如															
characteristic	特色	特性	特徴	특성	característicos	característicos	karakteristik		merkmal	caratteristica	caractéristique	karakteristik	характеристика			
to achieve	實現	實現		달성	lograr	alcançar	raih	đạt	erzielen		réaliser	başarmak	достигнуть	تحقيقه		
in keeping with	符合															
for a while	一會															
to recall	想起	召回	リコール	리콜	recordar	recordar	recall		rückruf		rappeler		вспомнить	استدعاء		
to cheer someone up	加油															
to invent	發明	發明		발명	inventar	inventar		invent	erfinden	inventi	invente		изобрести	اخترع		
to play the role of	扮演															
to admit	承認		認める	인정	admitir	admitir	mengakui		gestehe	ammette	admettre		признать			
to part	分別		パート	부분	parte	parte	bagian	saga	teilweise	parte	partie	kısım	часть	جزء		
to trust	信任	信任	トラスト	신뢰	confianza	confiar	percayai	tin	trauen	fiducia	fiducie	güven	доверие	الثقة		
the masses	大眾	質量	ミサ	덩어리	masas	massas	massa	nhái	masse	masse	messes	kitleler	масс	الكتلة		
it is a pity	可惜															
human body	人體															
leading role	主角															
in charge	主管															
to absorb	吸收	吸收		흡수	absorber	absorvem	menyerap		aufnehmen	assorbire	absorber	absorbe	поглотить			
to go out	出門															
incessant	不停				incesante	incessante	gencarnya			incessante	incessante				अनवरत	
to set off	出發															
to invite	邀請	邀請	招待	초대	invitar	convite	undangan	mời	einladung	invita	inviter	davet	пригласить	دعوة		
to instruct	教導				instruir	instruir		dịnh		incaricare						
to cycle	循環	週期	サイクル	주기	ciclo	ciclo	daur		zyklus	ciclo	cycle	döngüsü	цикла	الدورة		
may i ask......?	請問															
number of people	人數															
coastal	海岸	沿海		연안	litoral	litoral	pesisir		küste	costiera	côtières	kıyı	прибрежных	الساحلي	तटीय	ชายฝั่ง
another person	他人															
to bloom	開放	盛開	ブルーム	블룸	floración	florescer	mekar	blooms	blütezeit	fioritura	fleurir	bloom	блум	بلوم		
synthetic resin	塑膠															
to answer	答應	回答	答え	대답	respuesta	responde	jawab	tời	antworte	rispondi	réponse	cevap	отвечайте	اجابة		
unpeaceful	不安															
to contribute	貢獻				contribuya	contribua	menyumbangkan	góp	beitragen	contribuisce	cotiser	katkıda				
an association	協會	結社	社団	협회	asociación	associação	asosiasi		verein	associazione	association	dernek	ассоциация	جمعية		
to go to work	上班															
to appreciate	欣賞	欣賞			aprecia	agradeço	hargai			apprezzare	apprécier	kıymet	ценю	نقدر		
to bear	負擔	熊	くま	베어	oso	ursinho	beruang	gấu	bären	orso	ours	ayı	мишка	الدب		
blessings	祝福	祝福	祝福	축복	bendiciones	bênçãos	keberkahan	blessing	segnen	benedizioni	bénédictions	bereket	благословение	النعم	आशीर्वाद	พร
to lay down	放下															
god	上帝	神	ゴッド	하느님	dios	deus	tuhan		allah	dio	dieu	allahım	боже	اللهم	अल्लाह	อัลลอฮ์
to write down	記載															
polite term for old	老人家															
to view as	視為															
to rule	統治	細則	ルール	법칙	regla	regra	kaidah	luật	vorschrift	regola	règle	kural	правило	القاعدة		
just right	正好															
occasionally	偶爾	偶而	時折	가끔씩	ocasionalmente	ocasionalmente	sesekali		gelegentlich	occasionalmente	occasionnellement		изредка			
to criticize	批評	批評		비판	critican	critica	mengkritik		kritisieren	criticare	critiquer	eleştirmek	критиковать	انتقد		
to pay attention to	關注															
to approve of	認同															
to penetrate deeply	深入															
to walk	走路	步行	散歩	산책	caminar	caminhada	berjalan		gehen	camminare	marche	yürü	ходить	مشي		
go to school	上學															
plaything	玩具	玩物								giocattolo			игрушкой			
to concentrate	集中			농축	concentrado	concentrado	konsentrasi		konzentrieren	concentrato	concentré	konsantre	сконцентрироваться			
amazed	驚訝				sorprendido	espantada	kagum		erstaunt	stupito	stupéfait	hayret	поражен	مندهش	चकित	
armed forces	軍隊															
enemy	敵人	敵軍			enemigo	inimigo	musuh	địch	gegner	nemico	ennemies	düşman	враг	العدو	शत्रु	ข้าศึก
fortunately	還好			다행히	afortunadamente	felizmente	untungnya		glücklicherweise	fortunatamente	heureusement	neyseki			सौभाग्य	
to consider as	當成															
among the people	民間															
to conserve	保存			아껴	conservar	conservar			bewahren	conserva						
to realize	體會					realize	sadar		realisieren		réalise			ادرك		
pitiful	可憐				penoso	lamentável	menyedihkan		erbärmlich	pietoso	pitoyable	acınacak				
small number	少數															
long table	案子															
civilized	文明				civilizado	civilizado	beradab		zivilisierte	civilizzato	civilisées	medeni	цивилизованного	متحضر		เจริญ
limited	有限	有限	限定	한정	limitados	limitado	terbatas	hạn	beschränkt	limitato	limitée	sınırlı	ограниченные	المحدود	सीमित	จำกัด
to treasure	珍惜	珍寶	宝物	보물	tesoros	tesouros	harta		schätzen	tesori	trésors	hazine	сокровище	كنز		
to immigrate	移民			이민		imigrar			einwandern							
fingertip	手指頭															
ten million	千萬															
to repeat	重複	重復	繰り返す	반복한다	repita	repita	ulangi		wiederholen	ripeti	répéter	tekrar	повторить	كرر		
to evaluate	評估			평가	evalúe	avalie	evaluasi	unplugged	bewerten	valutare	évaluer	değerlendirmek	оценить			
to advocate	主張	鼓吹					advokat	advocate	generalanwalt			avukat	адвокат			
to respond	回應		応答	응답	responde	responde	tanggapi		antworte	rispondi	répondez					
cannot but	不得不															
large and small	大小															
to contain	包含				contener	contenha	mengandung	chứa	enthalten	contengono	contiennent	içeriyor	сдержать	احتواء		
the reason why n p	之所以															
to reside	居住				residir	residem				risiedono	résider		проживать	يقيمون		
from beginning to end	始終															
to forecast	預測	預估	予報		previsiones	previsão	prakiraan		vorhersage	previsione	prévisions	tahmin	прогноз	توقعات		
to prevent	預防	防止		방지	previene	evitar	mencegah	ngăn	verhüten	prevenire	empêcher	önlemek	предотвращать	منع		
to adopt	採用	領養		입양	adoptar	adotar	adopsi		adoptieren	adottare	adopter		усыновить			
christian era	西元															
to break out	爆發															
to make out	看出															
cell phone	手機															
to be worried	煩惱															
a period of time	一時															
one after another	紛紛															
to replace	取代	替代	置換	교체	sustituya	substituir	ganti		ersetzt	sostituisci	remplacez	değiştirme	заменить	يستعاض		
senior high school	高中															
deliberately	故意		わざと		deliberadamente	deliberadamente	sengaja		bewusst	volutamente	délibérément	bilerek	умышленно			
to protest	抗議	抗議	抗議	시위	protestas	protesto	protes		protestiere	proteste	protestation	protesto	протеста	احتجاج		
to expand	擴大	擴張		확장	ampliar	expandir	perluas	bung	erweitern	espandere	étendre	genişlet	расширения	التوسع		
self-confidence	自信															
to earn money	賺錢															
footstep	腳步															
to rain	下雨	雨	あめ	비	lluvia	chuva	hujan	mưa	regen	pioggia	pluies	yağmur	дожди	مطر		
to conduct	舉辦	行為			conducta	conduta	perilaku		verhalten	conduzione			поведение	السلوك		
as one wishes	隨便															
human relationships	人際															
to put to use	應用															
to be sad	難過															
determination	決心	決心	裁決		determinación	determinação	tekad		feststellung	determinazione	détermination	kararlılık	определение	العزيمة		
to guide	指導	指南	ガイド	안내서	guía	guia	pedoman		ratgeber	guida	guide	rehberlik	проводник	مرشد		
rural area	農村															
to hear	聽見			듣기	escuche	ouvir	mendengar	thuộc	hört	udire	entendez	duyuyor	слышать	يسمع		
to interview	採訪	面試	面接	인터뷰	entrevista	entrevista	wawancarai	phỏng	befragung	intervista	entrevue	röportaj	собеседование	المقابلة		
empress	皇后	皇后	皇后		emperatriz	imperatriz	permaisuri	empress	kaiserin	imperatrice	impératrice	imparatoriçe	императрица	الامبراطورة	सम्राज्ञी	
daytime	白天	日間	昼間		diurna	diurna	siang		tageszeit	diurna	diurne	gündüz	дневное	نهارا	दिन	
northern part	北部															
to go forward	前進															
to complain	抱怨	抱怨		불평	quejarme	reclamar	mengeluh	than	beschwerde	lamentati	plaindre		жаловаться			
satisfied	滿意	滿意	満足	만족	satisfecha	satisfeito	puas	satisfy	befriedigt	soddisfatti	satisfait	memnun	удовлетворены	راضي	संतुष्ट	พอใจ
to ask for guidance	請教															
to withstand	對抗						menahan		widerstehen				выдерживать			
to gather	收集	集合	集める		reunir	reunir	mengumpulkan	thu	versammelt		rassembler	topla	собрать			
to act	演出	act	アクト	act	ley	agir	bertindak	act	handeln	atto	agir		акт	التصرف		
probability	機率	概率	確率	확률	probabilidades	probabilidade	probabilitas		wahrscheinlichkeit	probabilità	probabilités	olasılık	вероятность	احتمالية	संभाव्यता	
the human world	人間															
the outside world	外界															
to relax	放鬆		リラックス		relajarse	relaxar	rileks		entspannen	rilassati	relaxer		расслабиться	ارتاح		
to reinforce	加強		補強		reforzar	reforçar			verstärken	rinforzare	renforce	takviye	усилить			
ethnic group	族群															
to speak out	說出															
to take a photograph	攝影															
to investigate	探討	調查			investigar	investigar	menyelidiki		ermitteln	investigare	enquêter		расследовать			
indigenous peoples	原住民															
to run	跑步	跑	ラン	달려	correr	executar	lari	chạy	lauf	corri	courir	kaç	запустить	اهرب		
to unify	統一				unificar	unificar			vereinheitlichen	unificare	unifier					
to assemble	組合		集まる	조립	reunir		merakit		zusammenstellen	assemblare	assembler		собрать			
to work	操作	工作	仕事	퇴근	trabajo	trabalhos	pekerjaan		arbeiten	lavoro	travaux	çalış	работа	العمل		
sufficient to...	足以															
to be close to	靠近															
to have expectations	期望															
whole entity	整體															
to decline	下降	拒絕	辞退	거절	decadencia	recusar	tolak		abnahme	declino	refuser	düşüş	отклонить	انخفاض		
commonly seen	常見															
to dislike	討厭		嫌い		disgusta	antipatia			abgeneigt	antipatia	déteste	nefret	неприязнь			
church	教堂	教會	チャーチ	교회	iglesia	igrejas	gereja	thờ	kirchen	chiesa	église	kiliseye	церковь	كنيسه	चर्च	ศาสนจักร
to tour	觀光	游	ツアー	투어	recorrido	tour	tur	tour	rundgang	tour	visite	tur	тур	جولة		
to start	發動		開始	시작	empezar	comece	mulai	khởi	starten	inizia	démarrer	başlayın	начинайте	بداية		
to perplex	困擾															
to concentrate on	專心															
great master	大師															
environs	周圍		environ		afueras			environ	umland			çevresi				
nook	角落							nook					уголок		नुक्कड़	
to focus	專注	聚焦	焦点	집중	enfoque	focar	fokus		schwerpunkt	concentrarsi	concentrer	odak	фокус	ركز		
ancestors	祖先	祖先	先祖	조상	antepasados	ancestrais	leluhur		vorfahren	antenati	ancêtres	atalarımız	предки	الاجداد	पूर्वजों	บรรพบุรุษ
chopsticks	筷子	筷子		젓가락	palitos	pauzinhos	sumpit	đũa	stäbchen	bacchette	baguettes		палочки	عيدان		ตะเกียบ
to feel relieved	放心															
to translate	翻譯	翻譯	翻訳	번역하기	traducir	traduza	menerjemahkan	dịch	übersetzung	traduci	traduire	tercüme	переводить	ترجم		
to purchase	購買	購買	購入	구매	compra	compra	pembelian	mua	kaufen	acquisto	achats	alışveriş	покупки	شراء		
it is said that	據說															
tranquil	平靜					tranquilo	tenteram		ruhige							
to rebuild	重建	重建	再建	재구성	reconstruir	reconstruir		tái	wiederaufbau	ricostruire	rebâtir	yeniden	восстановить			
topography	地形	地形	地形	지형학	topografía	topografia	topografi		topographie	topografia	topographie	topografya	топографии		स्थलाकृति	ภูมิประเทศ
strategic decision	決策															
predicament	困境	困境	苦境				kesulitan									
just in case	萬一															
to count	計算	數	カウント	카운트	conde	conde	hitunglah	đếm	zählung	conte	compter	sayar	граф	كونت		
only if	除非															
to test	考驗	測試	テスト	테스트	probar	testar	ujian	thử	testen	prova	essai	deneme	испытания	الاختبار		
to drive	開車	開車	ドライブ	드라이브	conduzca	conduzir	kandar	chạy	fahren	drive	lecteur	sür	водить			
to look around	參觀															
to pay a visit	拜訪															
to reach adulthood	成人															
to hit	打擊	命中	ヒット	히트	golpeó	atingido	ramaikan	trúng	schlag	colpisci	touché	vur	ударил	ضرب		
astonishing	驚人					assombroso	mencengangkan	astonishing	erstaunlichen	sorprendente	étonnant					
to break through	突破															
to elect	選舉				electo	eleito				eleggere	élire		избрать			
meaningful glance	眼神															
recent year	近年															
new taiwan dollar	新台幣															
the same day	當天															
a  couple	夫婦	夫妻	カップル	커플	pareja	casal	couple	cặp	paar	coppia	couple	çifti	пара	زوجين		
ancient times	古代															
to turn round	回頭															
husband's mother	婆婆															
clear-cut	明確															
to take out	拿出															
detailed	詳細	詳細	詳細	자세히	detallada	detalhado	terperinci		detaillierte	dettagliata	détaillées	ayrıntılı	подробные	مفصلة	विस्तृत	ละเอียด
to comfort	安慰	安慰	慰め	위안	confort	comodidade	kenyamanan	comfort	bequemlichkeit	confort	confort	teselli	утешение	الراحة		
to replenish	補充				reponer	reabastecer			auffüllen				пополнения			
to set up	設立															
as before	依舊															
to exert oneself	用力															
research institute	研究所															
to write	寫作	撰寫	書く	쓰기	escribir	escreve	tulis	viết	schreiben	scriva	écrivez	yazma	напиши	كتابة		
to pack	包裝	包	パック		envase	pacote	paket	gói	rucksack	confezione	pack	paketle	стаи	حزمة		
to classify	分類	分類			clasificar	classificar	menggolongkan		einstufung	classificare	classer	sınıflandırmak	классифицировать			
to supply	供應	供應	サプライ	공급	abastecimiento	abastecimento	pasokan		vorrat	fornitura	approvisionnement	levazım	поставки	الامداد		
bacterium	細菌			박테리아	bacteria	bactéria	bakteri	bacterium	bakterium	batterio	bactérie	bakteri				
to depend on	依賴															
junior high school	國中															
hurriedly	趕緊				apresuradamente				hastig		précipitamment		поспешно			
to neglect	忽略	忽略		방치	abandono	negligência	kelalaian		nachlässigkeit	trascurare	négligence	ihmal	пренебрежение	الاهمال		
early youth	少年															
motive power	動力															
to build	建設	建	構築	빌드	construya	construir	membangun		bauen	costruisci	bâtir	inşa	строить	بناء		
as the time draws near	臨時															
to grab hold of	抓住															
foreign country	外國															
to exchange	交換	兌換	交換	교환	canje	troca	tukar		austausch	scambio	échange	takas	биржа	تبادل		
disappointed	失望	失望	がっかり	실망	decepcionados	desapontado	kecewa		enttäuschen	deluso	déçu		разочарован	خاب	निराश	
please!	拜託															
nationals	國民	國民	国民	내셔널스	nacionales	nacionais	gimn	open	inländer	nazionale	nationaux	millî	граждане	الرعايا	नागरिकों	
focal point	焦點															
countless	無數	無數			sinnúmero	inúmeros			unzählige	innumerevoli	innombrables	sayısız	бесчисленные		अनगिनत	
to develop	研發				desarrolle	desenvolver	kembangkan		weiterentwickeln	sviluppare	développez		развить			
can't say for sure	說不定															
all over the place	四處															
banking	金融	銀行	銀行	은행	banco	banca	perbankan	ngân	banken	banche	banques	bankacılık	банковской	مصرفية	बैंकिंग	ธนาคาร
calamity	災害				calamidades	calamidade	malapetaka	calamity	katastrophe	calamità	calamité	calamity	бедствие			
chinese language	中文															
consequences	後果	後果	帰結		consecuencias	conseqüências	konsekwensi		folgerungen	conseguenze	conséquences	sonuçlar	последствия	النتائج		
repeatedly	一再	反復		반복적으로	repetidamente	repetidamente			mehrfach	ripetutamente			многократно	مرارا		
at ease	安心															
contradiction	矛盾	矛盾	矛盾	모순	contradicción	contradições	kontradiksi		widersprüche	contraddizioni	contradictoire	çelişki	противоречие	تناقض		
to push out	推出															
safe and sound	平安															
meteorological feature	氣象															
to expose	露出	曝光			exponer	exponha	ungkap		enthüllen	esporre	démasquer	teşhir	разоблачить	فضح		
popular feeling	人心															
body and mind	身心															
physiology	生理	生理	生理学	생리학	fisiología	fisiologia	fisiologi		physiologie	fisiologia	physiologie	fizyolojisi	физиологии	الفيزيولوجيا		สรีระ
itinerary	路線	行程	旅程		itinerario	itinerário			route	itinerario	itinéraire		маршрут			
to apply for sth	申請															
tint	色彩	tint	色合い	색조	tinte		pewarnaan	nhuốm	farbton	tinta	teinte			صبغة	टिंट	
to rest with	在乎															
to estimate	估計	估計	見積もり	추정치	estimaciones	estimar	perkirakan		kostenvoranschlag	preventivo	estimation	tahmini	смета	تقديرات		
in silence	默默															
to defend	維護	捍衛	擁護		defender	defender	pertahankan	cọc	verteidige	difendere	défendons	savunmak	защищать			
grandson	孫子	孫子		손자	nieto	neto	cucu		enkel	nipotino		torunu	внук	حفيد	पोता	หลาน
body weight	體重															
christian church	教會															
to warn	警告			경고	avisar	avisar	peringatkan		warnen	avvisa	avertir	uyarın	предупредить			
to possess	具備				poseer	possuir	merasuki		besitze	possedere	posséder					
daughter-in-law	媳婦															
to pay one's respects	拜拜															
to direct	導演	直接	ダイレクト	직접	directa	directa	langsung	trực	direkten	diretta	directe	direk	прямая	مباشرة		
physical strength	體力															
to come through	傳來															
to be patient	耐心															
all around	四周															
to prohibit	禁止			금지	prohíba	proibir	melarang		untersagen	vietare	interdire		запретить			
to confirm	確認	確認	確認	확인하기	confirmar	confirmar	mengonfirmasi		bestätigung	confermare	confirmez	onayla	подтвердите	تاكيد		
up and down	上下															
to persuade	說服	勸說	説得	설득	convencer	persuadir	bujuk		überzeugen	convincere	persuader		убедить	اقنع		
committee member	委員															
we or us  spoken to)	咱們															
to meet with	遭遇															
to feel embarrassed	不好意思															
to transform	改造	轉換	変換	변환	transformarse	transforme	transformasi	biến	verwandeln	trasforma	transformer	dönüşümü	преобразовать	تحويل		
family member	家屬															
human nature	人性															
moisture content	水分															
to consume	消費				consumir	consumir	mengkonsumsi		konsum	consuma	consommer		потребляют	تستهلك		
to care about	在意															
in a word	總之															
to quarrel	吵架	爭吵	けんか	싸움			bertengkar	cãi	streiten		querelle		ссора			
to recommend	推薦	推薦	おすすめ	추천합니다	recomendamos	recomendo	disarankan		empfehle	raccomandare	recommander	tavsiye	рекомендуют	توصية		
to expect	預期		expect	기대			harapkan		rechnen				ожидать	اتوقع		
to become aware	發覺															
to pilot	駕駛	試點	パイロット	조종사	piloto	piloto	pilot		piloten	pilota	pilote	kılavuz	пилот	الطيار		
used for 師傅|师傅	師父															
blood	血液	血液	血液	피피	sangre	sangue	darah	máu	blut	sangue	sang	kan	кровь	دماء	खून	โลหิต
raw material	原料															
to fight for	爭取															
it's too late	來不及															
a relative	親戚	親戚	相対	상대	relativa	parente	relatif		relativ	parente	relatif	akrabalar	родственник	النسبي		
to commemorate	紀念				conmemora				gedenken	commemorare	commémorer					
taciturn	沉默				taciturno	taciturno	tabur				taciturne					
to disseminate	傳播				difundir	disseminar			verbreiten	diffondere						
to find out	得知															
unlimited	無限	無限	無制限	무제한	ilimitada	ilimitada	unlimited		unbegrenzt	illimitata	illimitées	sınırsız	неограниченный		अनलिमिटेड	
funds	資金	基金	資金	기금	fondos	fundos	dana	quỹ	fonds	fondi	fonds	fonlar	фонды	صندوق	निधि	กองทุน
to divorce	離婚	離婚	離婚	이혼	divorcio	divorcio	perceraian		scheiden	divorzio	divorcer	boşanmak	развод	الطلاق		
to promise	承諾	承諾	約束	약속	prometido	promete	berjanji	hứa	versprochen	promessa	promesses	soz	обещаю	عدني		
to apologize	道歉		謝る	사과	disculparme				entschuldigt	scusarsi			извиниться			
to resist	反抗	抵制		저항	resiste	resiste		cưỡng	widerstand	resistere	résistent	direnme	сопротивляться			
to give guidance	輔導															
handwork	手工															
living room	客廳															
middle age	中年															
sweet potato	地瓜															
to consider	考量	考慮		고려해	consideren	considerem	mempertimbangkan		überlegen	consideri	envisager		рассмотрим	اعتبر		
to demonstrate	示範				demuestre	demonstrar	menunjukkan		nachweisen	dimostrare	démontrer		демонстрировать			
to guard	守護	守衛	ガード		guardia	guarda	pengawal	gác	bewachung	guardia	gardes	muhafız	гвардия	الحرس		
to break away from	脫離															
to permit	允許	許可	許可証	허가	permitir	permitir	izin		erlauben	permesso	permis		разрешить	اسمح		
to admire	讚美		賞賛		admiro	admiro	kagumi		bewundere	ammirate	admirer		восхищаться			
well-known	知名															
to sing a song	唱歌															
formerly	從前		以前		anteriormente	anteriormente			zuvor	precedentemente	anciennement		ранее			
to work a temporary or	打工															
in the sky	空中															
no wonder	難怪															
a man	男子	人	男性	남자	hombre	pá	pria	người	mensch	uomo	mec	insan	чел	رجل		
to break	打破	中斷	休憩	브레이크	descanso	quebrar	istirahat	phá	auszeit	rompere	pause	kır	сломать	تكسر		
to do with difficulty	勉強															
to imitate	模仿	模仿	真似	흉내	imita	imitar	meniru		imitieren	imitare	imiter	taklit	подражать	يقلد		
aforementioned	上述															
vegetarian food	素食															
not necessarily	不見得															
a while	一陣子		while	동안	mientras	enquanto	sambil	phiêu	während	mentre				بينما		
the tropics	熱帶	熱帶	熱帯	열대	trópico	trópicos	tropis	tropics	tropen	tropici	tropiques	tropik	тропиках			
pacific ocean	太平洋															
a succession of	一連串															
in the past	以往															
actor or actress	演員															
super-	超級															
to grieve	傷心						berduka		trauern					تحزن		
to be born of	出身															
to set about	動手															
to question oneself	反省															
to harvest	收穫	收成	収穫	수확	cosechar	colheita	panen		ernten	raccolto	moisson	hasat	урожай	حصاد		
gentle and soft	溫柔															
the truth about sth	真相															
to respect	尊敬	尊敬	尊敬	존경	respeten	respeitar	respek	bai	respekt	rispetti	respecter	saygı	респект	ترا		
to catch cold	感冒															
to play a joke	開玩笑															
to get in touch with	聯絡															
to mirror	反映	鏡	ミラー	거울	espejo	espelho	cermin	gương	spiegelbild	specchio	miroir	ayna	зеркало	مراة		
to disturb	干擾				molestar	perturbar	ganggu		stören	disturbare	déranger		беспокоить			
to inherit	繼承	繼承			heredar	herdar	wariskan		erben	ereditare	hériter		наследовать			
in turn	陸續															
to give an order	下令															
to deal with	應付															
to embrace	擁抱	擁抱	抱擁	포옹	abrazar	abrace	merangkul	nhẩn	umarmt	abbraccio	étreinte		объятия	اعتناق		
one's elders	長輩															
ordinarily	平時										ordinairement	normalde			साधारणतया	
slow-witted	木頭															
treasured object	寶貝															
the north pole	北極															
to start a major task	創業															
to constitute	構成					constituam			darstellen					تشكل		
camera lens	鏡頭															
to take	拍攝		take	take	tomar	pega	ambil	lấy	nehmen	prendi	prend	al	возьми	خذ		
all-around	全面															
middle school	中學															
air temperature	氣溫															
to nod	點頭	點頭			asiente	acenar	mengangguk	nod		cenno		nod				
weak point	缺點															
texture of timber	材質															
attire	穿著	裝束	服装	복장	atuendo		pakaian		kleidung						पहनावा	
general assembly	大會															
candid	乾脆	坦率	率直				candid	túc	offen			samimi	откровенный		निष्कपट	
public square	廣場															
sullen	憂鬱				hosco		pemurung				maussade					
too bad	糟糕															
to struggle	掙扎	鬥爭	闘争	투쟁	lucha	luta	perjuangan		kämpfen	lotta	lutte	mücadele	борьба	نضال		
to follow a trail	追蹤															
to spend the lunar new	過年															
to import	進口	進口	輸入	가져오기	importación	importação	impor	nhập	einfuhren	importa	importation	ithalat	импортировать	الواردات		
serviceman	軍人												военнослужащий			
to ensure	確保	確保				assegurar	pastikan		gewährleistung	accertarsi	assurez		обеспечить			
for many generations	世代															
to lead	率領	鉛	リード	리드	liderar	chumbo	memimpin	dẫn	vorsprung	piombo	plomb	kurşun	свинца	الرصاص		
filial	孝順	孝			filial		berbakti	hiếu								
to inquire	詢問		尋ねる		pregunte		menanyakan			informarsi				للاستفسار		
to take charge of	主持															
to take a bath	洗澡															
one's close relatives	親人															
resentful	不滿				resentido	ressentido			nachtragend	risentito	ressentiment					
tubing	管道	浴盆	チューブ	튜브	bañera	tubagem	bak	ống	schläuche	tubo	tube	küvet	трубки	حوض		หลอด
old age	老大															
to strengthen	強化	加強	強化		reforzar	reforçar	memperkuat		stärken	rinforzare	renforcer	güçlendirme	усилить	تقوية		
parent and child	親子															
early morning	清晨															
to blend into	融入															
oversensitive	過敏															
to edit	編輯	編輯	編集	편집	edición	edita	sunting	sửa	bearbeitung	modifica	modifier	düzenle	правка	حرر		
the next day	隔天															
to announce	公布		アナウンス		anunciar	anunciar	mengumumkan		verkünden	annunciare	annoncent	anons	объявить	يعلن		
share certificate	股票															
old fellow	老頭															
to take risks	冒險															
to set	設定	設	集合	집합	conjunto	conjunto	tetapkan	đặt	festgelegt	imposta	définir	seti	комплект	ضبط		
in advance	事先															
to diagnose	診斷			진단	diagnosticar	diagnosticar	mendiagnosis		diagnostizieren	diagnosticare	diagnostiquer		диагностировать			
apart from this	除此之外															
to pair up	搭配															
poly-	多元															
staunch	堅強														कट्टर	
to get a job	就業															
to flow	流動	流	フロー	플로	caudal	caudal	mengalir	luồng	fluss	fluire	flux	akış	поток	تدفق		
fellow countryman	鄉親															
to dance	跳舞	舞蹈	ダンス	춤	baile	dança	dansa	điệu	tanzen	danze	danse	dans	танцуй	قص		
to have a meeting	開會															
light ray	光線															
to sympathize with	同情															
stockpile	儲存				arsenales				vorrat							
to move emotionally	激動															
to inspect	檢驗			점검	inspeccionar	inspecionar	inspeksi		inspizieren	ispezionare	inspecter					
to have an operation	開刀															
to request	請求	請求	請求	요청	petición	pedir	minta		antrag	richiedi	demander	talep	запросить	طلب		
january	一月	一月		일월	enero	janeiro	januari		jänner	gennaio	janvier	ocak	январь	يناير	जनवरी	มกราคม
to swim	游泳	游泳	泳ぐ	수영	natación	nado	berenang	bơi	schwimmen	nuota	nager	yüzme	плавать	سباحة		
unbearable	受不了		耐え難い		insoportables	insuportável	tertahankan		unerträglichen	insopportabile	insoutenable	çekilmez	невыносимо		असहनीय	
conveniently	順便				convenientemente	convenientemente			bequem	convenientemente	commodément					
to be bound to	必定															
inconceivable	不可思議				inconcebible	inconcebível			unfassbar	inconcepibile	inconcevable		немыслимо			
well-developed	發達															
to process	加工		過程	프로세스	procesos	processo	proses		vorgang	processo	processus	süreç	процесса	العملية		
to deal	交易	交易	ディール	거래	reparte	deal	penawaran	thuận	abmachung	deal	aubaine	anlaştık	сделку	التعامل		
dry land	陸地															
to escape	逃避	越獄	エスケープ	탈출	escapada	escapar	kabur	thoát	fliehen	fuga	échapper	kaçmak	побег	هروب		
a drama	戲劇	電視劇	ドラマ	드라마	dramática	dramas	drama	kịch	spielfilm	drammi	drame	dram	драма	دراما		
to win	贏得	贏了	勝利	승리	triunfo	ganhe	menang	thang	gewinnen	vinci	victoire	kazanın	победить	فوز		
local bus	公車															
all kinds and sorts	各式各樣															
to notify	通知		通知		notificar	notificar	beritahu		benachrichtigen	notificare	aviser	bildir	уведомлять			
publishing house	出版社															
to worsen	惡化				empeoran	piorar			verschlechtern		aggraver					
to distribute	分配			배포	distribuya	distribui	mendistribusikan		vertreiben	distribuire	distribue	dağıtmak	распределять	توزع		
crazy	瘋狂	瘋狂	クレイジー	미쳐	loca	doida	gila	khùng	verrückte	pazzesco	dingue	deli	сумасшедшая	جنون	पागल	บ้า
to regret	後悔	後悔	後悔	후회	pesar	arrependimentos	penyesalan		bedauern	rimpianto	regrette	pişmanlık	сожаление	الندم		
ethnic chinese person	華人															
to ignite	燃燒				encender	incendiar		châm	entzünden		enflamme	ateşle	разжечь			
a mixture	融合	混合物	混合物	혼합물	mezcla	mistura	campuran		mischungen	mescolanza	mélange	karışım	смесь	الخليط		
to search	搜尋	搜尋	検索	찾기	busqueda	procurar	mencari	tìm	durchsuchen	ricerca	chercher	ara	поиск	ابحث		
to raise one's head	抬頭															
chauffeur	司機	司機	運転手	운전사	chófer	chofer	sopir		fahrer	autista	chauffeur	şoför	шофер			
university student	大學生															
annoyed	頭痛	煩惱	迷惑		molesto	irritada	sebal		genervt	infastidita	agacé	rahatsız	раздражает	منزعج	खिन्न	รำคาญ
politeness	禮貌						kesopanan		höflichkeit		politesse	kibarlık	вежливость			
us dollar	美金															
to excuse	原諒		言い訳		disculpe				ausrede		excusez	bahane		العذر		
vestige	痕跡				vestigios						vestige					
pregnant	懷孕	懷孕	妊娠	임신	embarazadas	grávida	hamil	thai	schwangeren	incinta	enceinte	hamile	беременная	الحوامل	गर्भवती	ท้อง
to pass away	去世															
natural disaster	天災															
to stop over	停留															
to digest	消化	消化	消化器	소화	compendio	digerir	mencerna		verdauen	digerire	digérer	özet	дайджест	هضم		
nuclear energy	核能															
harmonious	和諧				armoniosa	harmoniosa	senada		harmonischen	armonico	harmonieuses		гармоничного		समन्वयात्मक	
to speed up	加速															
system of values	價值觀															
to lighten	減輕	減輕		가볍게	aligerar		meringankan			alleggerire	alléger					
to untie	解開				desatar	desatar					délier	çöz				
bard	詩人			음유시인	bardo	bardo	penyair	bard	bard	bardo	barde	bard	бард			กวี
stealthily	偷偷											sinsice				
incorporeal	無形															
administration	行政			행정학	administración	administração	administrasi		verwaltung	somministrazione	administration	idare	администрация	الادارة	प्रशासन	
to shock	震驚	休克	ショック	충격	conmoción	choque	kaget	sốc	schock	choc	chocs	sok	шоке	الصدمة		
how long	多久															
business person	商人															
wedding ceremony	婚禮															
to celebrate	慶祝	慶祝	祝う		celebrar	celebrar	merayakannya		feiert	celebra	fêter	kutlama	праздновать	احتفل		
to be in hospital	住院															
lighting	燈光	照明	照明	빛	luz	iluminação	pencahayaan	lighting	leuchten	illuminazione	éclairage	işık	освещения	الاضاءة		
ranks	隊伍	排名	階級	계급	rangos	fileiras	peringkat	ranks	ränge	ranghi	grades	sıralama	звания	الرتب	बाँधने	
to make headway	進展															
firewood	木柴	柴火			leña	lenha		củi	brennholz	legna		odun	дрова	الحطب	ईधन	
hard to avoid	難免															
to maintain	認定	維持			mantener	manter	pertahankan		beibehalten	mantenere	maintenir					
silhouette	身影	背影	シルエット	실루엣	silueta	silhueta	siluet	silhouette	umrisse	sagoma	silhouette	silüet	силуэт			
to hide	隱藏	隱藏	ヒデ	숨기기	ocultar	esconder	menyembunyikan	giấu	ausblenden	nascondersi	masquer	gizle	скрывать	اخفاء		
to install	裝置	安裝	インストール	설치하기	instalación	instala	pasang		installation	installazione	installer	kurulum	установка	تثبيت		
to obstruct	阻礙				obstruir	obstruir	menghalangi				entraver			عرقلة		
noun	名詞	名詞	名詞		sustantivo	substantivo			substantiv		noun	isim	существительное		संज्ञा	นาม
to pass on	傳達															
of short duration	短暫															
to provide guidance	教訓															
to remove	解除	刪除	削除	삭제	quita	remova	buang	bỏ	entfernt	rimuove	supprimer	kaldırın	убрать	ازل		
script for play	劇本															
to love ardently	熱愛															
good and honest	善良															
specially	特地			특별히	especialmente	especialmente	khususnya		besonders	appositamente	spécialement	özellikle	специально	خصوصا	विशेषकर	
to vote	投票	表決	投票	투표	voto	votação	suara	vote	abstimmung	vota	votez	oylar	голосования	التصويت		
to revise	修正					revisar	merevisi		überarbeiten		réviser		пересмотреть			
to suffer	遭受	受苦	苦しむ	고통받고	sufren	sofrer	menderita	chịu	erleiden	soffrire	souffrent		страдают	تعاني		
bento	便當	便當	お弁当		bento	bento	bento	bento	bento	bento	bento	bento	бенту			
to go abroad	出國															
family matters	家事															
apartment building	公寓															
high speed	高速															
next door	隔壁															
to have an urge	衝動															
light bulb	燈泡															
the ancients	古人	古人	古代	고대	antiguos	antiga	kuno		antiker	antichi	antiquité	eskiler	древние	القدماء		
excessively	過於				excesivamente	excessivamente			übertrieben	eccessivamente	excessivement		чрезмерно			
descendant	後代	後裔	子孫		descendientes	descendente	turunannya		nachkommen	discendente	descendant	soyundan	потомок		वंशज	
to despair	絕望	絕望	絶望	절망	desesperación	desespero	keputusasaan	rờn	verzweiflung	disperazione	désespoir	umutsuzluk	отчаяние	الياس		
to spread	流傳	傳播	拡散		propagación	espalhe	disebarkan	tán	verteilen	spread	propagation	yayıldı		انشر		
to hate to do sth	捨不得															
good-bye	再見															
amiable	親切		愛想		afable				liebenswürdig							ไมตรี
walking path	步道															
the present age	當代															
at set dates	定期															
to be related	關聯															
to spare no effort	盡力															
to exaggerate	誇張		誇張	과장	exagera	exagerar			übertreiben	esagerare	exagérer					
to comment on	評論															
to compel	強迫				obligue				erzwingen		contraindre					
to surrender	投降	投降	降伏	항복	rendirse	rendição	menyerah	nhường	hingabe	resa	capitulation	teslim	сдаться	استسلام		
young man	小伙子															
mental and physical	心力															
in order to avoid	以免															
battlefield	戰場	戰地	戦場	배틀필드			battlefield	battlefield	schlachtfeld						रणभूमि	สนามรบ
to separate	分開	分離		분리	separada	separe	terpisah	skill	getrennt	separata	distinct	ayrı	отдельная	منفصل		
to hint	暗示	提示	ヒント	힌트	pista	dica	petunjuk	hint	andeuten	suggerimento	indice	ipucu	намёк	تلميح		
there is no harm in	不妨															
disparity	差距	差距		차이	disparidad	disparidade	disparitas		ungleichheit	disparità	disparités			التفاوت		
sense of achievement	成就感															
to transfer	交代	轉帳	移転	전송	transferencia	transferência	mentransfer	chuyển	übertragung	trasferimento	virement	aktarım	перенос	التحويل		
to eliminate	排除	消除			eliminar	eliminem	menghilangkan		beseitigen	eliminare	élimine	ortadan	ликвидировать			
frequently	頻繁	常常	頻繁	자주	frecuentemente	freqüentemente	sering		häufig	spesso	fréquent	sıklıkla	часто		अक्सर	บ่อยๆ
outer space	太空															
ahead of schedule	提早															
to unite	團結			단결하라	unir	unir	bersatu		vereinen	unitevi	unir	araya	объединить	توحيد		
heredity	遺傳		遺伝			hereditariedade	hereditas	heredity					наследственности		आनुवंशिकता	
to have a mind to	有心															
to hesitate	猶豫	猶豫	ためらう		dudes	hesitam	ragu		zögert	esitare	hésiter	tereddüt		يتردد		
rumble	噪音	火爆		럼블	rumble	rumble	gemuruh	rumble	rumble	rumble	baston	rumble	rumble	رمبل		
to point out	指示															
next year	明年		来年													
dining table	餐桌															
to feign	假裝															
to worship	崇拜	崇拜	崇拝	예배	adoración	adorar	sembah		dient	adorazione	adoration	ibadet	поклоняться	عبادة		
the latter	後者		後者						letzteren							
to save energy	節能															
to link	連接	連結	リンク	링크	enlazar	ligação	pranala	link	verbindung	collegamento	lien	bağ	линк	الرابط		
to drift about	流浪															
to fall behind	落後															
at the minimum	起碼															
to clear up	清理															
clear-headed	清醒															
whatever the case	無論如何															
companionship	友誼				compañerismo	companheirismo										มิตรภาพ
to approve	贊成	核准	承認	승인	apruebe	aprovar	setujui		genehmigt	approva	approuve	onayla	утвердить			
toilet paper	衛生紙															
to take a walk	散步															
interjection of wonder	哎呀															
state of an illness	病情															
in the evening	傍晚															
to tumble	跌倒											takla				
to split up	分裂															
to deny	否認	否認	拒否	거부	niegan	negue	mendustakan	chối	leugnet	nega	refuser	inkar	отрицать	ينكر		
difficult problem	難題															
unrelated	無關								unabhängige			alakasız				
to draw up	制定															
to comply with	遵守															
to be sorry	抱歉															
to take down	筆記															
a person's preferences	口味															
to dismiss students at	放學															
hare	兔子	野兔		토끼	liebre	lebre	kelinci	lepus	hase	lepre	lièvre	tavşan	заяц	هير	हरे	
to surround	包圍	包圍			rodean	cercar	mengelilingi		umzingelt	circondano	encercler	etrafını	окружают	تحيط		
unfavorable	不利				desfavorable	desfavorável			ungünstigen		défavorables		неблагоприятных		प्रतिकूल	
financial affairs	財務															
to worry	擔憂		心配	걱정	preocuparse	preocupe	cemas	lo	sorgen	preoccupati	inquiétude	endişe		تقلق		
to close	關閉	關閉	閉じる	닫기	cierra	fecha	dekat	đóng	nahe	chiudi	fermer	yakın	закрыть	قريب		
to fantasize	幻想				fantasear	fantasiar	berfantasi			fantasticare	fantasmer					
technical ability	技能															
to use as an excuse	藉口															
to go to school	就讀															
profits	利潤	利潤	営利	이익	utilidades	lucro	profit		profite	profitti	bénéfices	kâr	прибыль	ارباح		กำไร
human rights	人權															
to reveal	展示	揭露			revelar	revelar	pengungkapan	lộ	zeigen	rivelare	dévoiler	ortaya		تكشف		
spoken english	英語															
whole family	全家															
television station	電視台															
hastily	急忙	草草			apresuradamente	apressadamente			hastig	frettolosamente	précipitamment		поспешно			
to cherish	愛護	珍惜	チェリッシュ	소중히		valorize	hargai		schätzen	cherish	chéris					
to send troops	出兵															
vile	惡劣				viles	vil	keji		scheußlich	ignobile	infâme					
to fly	飛行	飛	ハエ	날아라	vuela	voe	terbang	ruồi	fliege	vola	vole	uç	муха	ذبابة		
efficacy	功效	功效	効能		eficacia	eficácia	kemanjuran		effektivität	efficacia	efficacité		эффективность	فعالية		
let alone	何況															
to examine or inspect	檢討															
to cancel	取消	取消	取り消し	취소	anular	cancelar	batalkan	thôi	abbrechen	cancella	annuler	iptal	отменить	الغاء		
catholicism	天主教	天主教	カトリシズム	가톨릭교회	catolicismo	catolicismo	katolik		katholizismus	cattolicesimo	catholicisme	katoliklik	католицизм	الكاثوليكية		
to carry	攜帶	攜帶	運ぶ		llevar		carry	khiêng	tragen	riporto		taşımak	нести	تحمل		
to envy	羨慕	羨慕	羨望		envidia	inveja	iri	envy	neidisch	invidia	envier	kıskançlık	зависть	حسد		
to put an end to	消滅															
to rely on sth	依靠															
young child	幼兒															
to entertain	娛樂	娛樂			entretener	entreter			unterhalten	intrattenere	divertir	eğlendirmek	развлекать			
to be present	在場															
to capture	佔領	擷取	キャプチャー	캡쳐	capturan	capturar	tangkap	bắt	erfassung	cattura	capturer	yakala	захват	اسر		
center of gravity	重心															
to consult	商量	諮詢		상담	consultar	consultar	konsultasi		beraten	consultate	consultez		консультация	استشارة		
to cook	煮飯	做飯	コック	요리사	cocinero	cozinhar	masak	nấu	kochen	cucinare	cuisiner	çook	приготовить	الطباخ		
the throat	喉嚨	喉	咽喉	목구멍	garganta	garganta	tenggorokan	họng	kehle	gola	gorge	boğaz	горла	حنجرة		
one's native country	本土															
long time	長久															
to penalize	處罰				penalizar	penalizar				penalizzare	pénaliser					
a loan	貸款	借款	ローン	융자	préstamos	empréstimo	pinjaman	vay	kredit	prestito	emprunt	borç	заем	قرض		
authorities	當局	當局	当局	당국	autoridades	autoridades	otoritas	bang	behörden	autorità	autorités	makamlar	власти	سلطات	प्राधिकार	ทางการ
to distinguish	分辨				distinguir	distinguem	membedakan		unterscheiden	distinguere	distinguer			يميز		
to follow	跟隨	跟著	フォロー	팔로우	sigue	siga	mengikuti	theo	folge	segui	suivre	takip	подписаться	متابعه		
tastefully chosen	講究															
native place	老家															
prospects	前途	前景	見通し	전망	perspectivas	perspectivas	prospek	prospect	perspektiven	prospettive	perspectives	prospect	перспективы	افاق	संभावनाएं	
dealings	往來						berurusan		umgang					التعاملات		
curing	養生	固化	硬化	경화	curar	curando	menyembuhkan	chữa	heilung	cura	cur	tedavi	вылечить	علاج		บ่ม
qualifications	資格	資歷	資格	자격	calificaciones	qualificações	kualifikasi		qualifizierung	qualifiche	qualifications	elemeleri	квалификации	المؤهلات	योग्यता	คุณวุฒิ
at long last	總算															
the right-hand side	右邊															
to finish work	下班															
fat	肥胖	肥	脂肪	뚱뚱한	gordos	gordura	gemuk	béo	fetten	grasso	grasse	yağ	толстый	السمين	वसा	อ้วน
number of times	次數															
brazen	大膽	厚顏無恥			descarada	descarada		brazen	unverschämt	sfacciato	effronté		наглый			
to arrest	逮捕	逮捕	逮捕	체포	detención	prisão	penangkapan		verhaften	arresti	arrestation	tutuklanma	арестовать	القبض		
to originate	發起								stammen		proviennent					
individually	個別	個別	個別	개별	individual	individualmente	individual		individuell	singolarmente	individuellement		индивидуально	فرادى		
to draw	繪畫	繪製	引き分け	추첨	dibujar	desenhar	imbang	vẽ	zeichnen	disegna	tirage		рисовать	ارسم		
to mix	混合	搭配	ミックス	섞어	mezcle	mistura	campuran	trộn	gemischt	miscelare	mélanger	karıştırın	смешать	ميكس		
to be jealous of	嫉妒															
violent	劇烈	暴力		폭력적인	violento	violento	kekerasan		gewalttätigen	violento	violentes	şiddet	насильственные	عنيف	हिंसक	รุนแรง
incidentally	偶然		因みに						übrigens		incidemment	tesadüfen			संयोगवश	
to be applicable	適用															
to collect	收藏	收集	徴収	수집	colecciona	cobrar	mengkoleksi	thu	abholen	raccogliere	recueillir	topla	собирать			
aspiration	意願				aspiración	aspiração	aspirasi		aspiration	aspirazioni	aspirations	aspirasyon	стремление			
advantageous	有利				ventajosa	vantajoso			vorteilhafte	vantaggiosa	avantageux	avantajlı	выгодным		लाभदायक	
to have priority	優先															
comprehensive	綜合			포괄적	exhaustivo	abrangente	komprehensif	lược	umfassender			kapsamlı	всеобъемлющий	شاملة	व्यापक	ครอบคลุม
after class	下課															
summer vacation	暑假															
socks	襪子	襪	ソックス	양말	medias	meias	mukena	vớ	socke	calze	chaussettes	çorap	носки	الجوارب	मोजे	ถุงเท้า
to do business	做生意															
ordinary day	平日															
to congratulate	恭喜				felicitar	parabenizar			gratulieren		féliciter	tebrik	поздравить			
cipher	密碼		暗号	암호	cifrado	cifra	sandi		inschrift	cifrario	chiffrement		шифр		साइफर	
to open up	張開															
a modal particle	罷了															
gaiety	歡樂									gaiety	gaieté	gaiety			प्रसन्नता	
christianity	基督教	基督教	キリスト教	기독교	cristiandad	cristianismo	kekristenan		christentum	cristianità	chrétienté	hıristiyanlık	христианство	المسيحية		
nice surprise	驚喜															
to suffer damage	受害															
early or late	先後															
to compare	相比	比較	比較	비교하기	comparar	comparar	bandingkan		vergleich	confrontare	comparez	karşılaştırma	сравнить	مقارنة		
to model	造型	模範	モデル	모델	modelos	modelo	model	model	vorbild	modello	modele	manken	модели	الموديل		
to cut short	中斷															
black tea	紅茶															
to line up	排隊															
to lower one’s head	低頭															
to grow to adulthood	成年															
to become inflamed	發炎															
let it be	算了															
grassland	草原	草地		초원	praderas	prados		grassland	weideland	prateria	herbages			المراعي	घासभूमि	
to attend	出席	參加		참석하기	asistir	comparecer	menghadiri		teilnehmen		assister					
court of law	法院															
to watch	觀看	觀看	時計	시계	mirar	assista	menonton	xem	armbanduhr	orologio	regardez	izle	смотрите	شاهد		
vast or extensive	廣大															
to be just like	好比															
to compose	合成	作曲		작성	compone	compor	tulis	soạn	komponieren	comporre	composer	beste				
to associate	交往	協理			asociado	associada	mempersekutukan		assoziierte	associata	associé		ассоциированных	معاون		
inseparably close	緊密															
temperament	氣質	音律	気質	기질	temperamento	temperamento	temperamen		temperament	temperamento	tempérament	mizaç	темперамент			
to wash	清洗	洗洗	洗う	씻기	lavar	lavagem	cuci	rửa	waschen	lavaggio	lavage	yıkama	мыть	غسل		
to hit the market	上市															
time and place	時空															
to lie	說謊	謊言		거짓말	mentira	mentira	kebohongan		liegen	mentire	mentir	yalan	ложь	كذبة		
pitiless	無情															
modernization	現代化	現代化			modernización	modernização	modernisasi		modernisieren	ammodernamento	moderniser	modernleştirme	модернизации			
in one's eyes	心目中															
to amend	修改	修正			enmendar	alterar			abändern		amender					
to rotate	旋轉	旋轉	回転	회전	rotar	rodar	memutar	xoay	drehung	rotazione	rotation	döndürme	вращение	تناوب		
main stream	主流															
to shift	轉移	輪班	シフト	쉬프트	turno	turno	pergeseran	ca	schicht	spostamento	maj	vardiya	сдвиг	مناوبة		
father's father	祖父															
to repair	修理	修復	修理	수리	reparación	conserto	perbaikan		reparaturen	riparazione	réparer	tamir	ремонт	اصلاح		
to give an example	舉例															
to make a round trip	來回															
to eat a meal	用餐															
in spite of	不顧															
to call	稱呼	致電	通話	통화	llamada	chamada	telepon	gọi	aufruf	chiamare	appeler	ara	звоните	اتصل		
to induce	促使	誘發			inducir	induzir	menginduksi		hervorrufen	indurre	induire		побудить			
at the scene	當場															
proud of oneself	得意															
electric-powered	電動															
to be mindful	留意															
friends and relatives	親友															
to substitute for	替代															
to overthrow	推翻		転覆		derrocamiento	derrubar	gulingkan		sturz	rovesciamento	renverser	devirme	свергнуть	الاطاحة		
pitfall	陷阱															
to shake one's head	搖頭															
to turn sth around	轉動															
to have free time	有空															
mother's mother	外婆															
to clean	打掃	乾淨	クリーン	청소	limpio	limpo	bersihkan	cai	aufräumen	pulita	propre	tertemiz	чистые	نظيف		
to put on display	展覽															
to give prior notice	打招呼															
soy sauce	醬油															
culinary delicacy	美食															
unsuitable	不當				inadecuados	inadequado			unpassend	inadatti	inadapté					
inevitably	不免	無可避免	必然		inevitablemente	inevitavelmente			unweigerlich	inevitabilmente	inévitablement		неизбежно			
rustic	鄉村	質樸			rústica	rústica	pedesaan		rustikalen	rustico	rustique		сельский	ريفي	देहाती	ชนบท
to satirize	諷刺				satirizar	satirizar										
classification	類別	分類	分類	분류법	clasificación	classificação	klasifikasi		einstufung	classificazione	classement	sınıflandırma	классификации	تصنيف	वर्गीकरण	
promptly	連忙					prontamente		gta		prontamente	promptement				फौरन	
chamber pot	馬桶															
the rest	其餘	休息	安静	쉬어	resto	repouso	istirahat	nghỉ	ruhe	riposo	repos	dinlenme	отдохнуть	ارتاح		
to put in order	收拾															
to leak out	透露															
inadvertent	無意					inadvertida	blak		unbeabsichtigten	involontario	inadvertance					
exactly the same	一模一樣															
to intend	有意						niat		beabsichtigen			niyetinde				
traditional chinese	中醫															
to pursue	追尋			추구	perseguir		kejar			perseguire	poursuivre					
to dream	作夢	夢	ドリーム	드림	soñar	sonhar	impian	mơ	träume	sogno	reve	rüya	сон	الحلم		
to avoid	避開	避免	避ける		evitar	evitar	hindari	tránh	vermeiden	evitate	éviter	kaçının	избежать	تفادي		
identification	辨識	識別	同定	증명	identificación	identificação	identifikasi		identifizierung	identificazione	identification	kimlik	идентификация	التعرف	पहचान	
more or less	大致															
in a low voice	低聲															
power switch	開關															
to alternate	輪流	候補	交互	대체	alternativo	alternativo	alternative		alternative	supplente	suppléant	alternatif	альтернативных	البديل		
list of names	名單															
to reject	排斥		拒否	거부	rechazo	rejeitar	menolak	huỷ	abweisen	respingere	refuser	reddetmek	отклонить			
to endure	忍耐		耐える		aguantar	suportar			aushalten	sopportare	endurer	durdukça	терпеть			
life span	壽命															
to market	推銷	市場	市場	시장	mercado	mercado	pasar	chợ	markt	mercato	marché	pazarı	рынок	سوق		
martial art	武功															
what one has learned	心得															
to quote	引用	報價	引用	따옴표	citar	citar	kutipan	quote	kostenvoranschlag	citazione	cotation	alıntı	цитирую	اقتبس		
musical instrument	樂器															
father's sister	姑姑															
to teach	教書	教		가르쳐	enseñar	ensina	mengajar	dạy	lehren	insegna	enseigner		преподавать			
pocket money	零用錢															
academic degree	學位															
unconsciously	不知不覺		無意識	무의식	inconscientemente	inconscientemente			unbewusst	inconsciamente	inconsciemment	bilinçsizce	бессознательно		अनायास	
to praise	稱讚	表揚	賞賛	칭찬	elogio	elogio	pujian	khen	lob	elogio	louanges	övgü	хвала	الثناء		
to interrupt	打斷	中斷	割り込み	인터럽트	interrumpir	interrupção	mengganggu	ngắt	unterbrechen		interrompre		прервать			
historical sites	古跡															
stock market	股市															
serious fire	火災															
etiquette	禮儀	禮儀	礼儀	예의	etiqueta	etiqueta	etika		etikette		étiquette	görgü	этикет	اداب	शिष्टाचार	มารยาท
to arrange in order	排列															
short period of time	片刻															
a tide of people	人潮															
to rise to power	上台															
privately	私底下		非公開	비공개			swasta		privat	privatamente			конфиденциально			
to withdraw	退出	撤回	引き出す	인출	retira	retire	withdraw	rút	zurücknehmen	ritirarsi	retirer		отозвать			
to transport	運送	運輸	輸送	교통수단	transportes	transportes	transportasi		transportwesen	trasporti	transports	taşıt	транспорт	المواصلات		
to promote	增進	推廣	宣伝	홍보	promocionar	promover	mempromosikannya		werben	promuovere	promouvoir	tanıtımı	продвигать	الترويج		
to argue	爭論	爭論			argumentar	argumentar	berdebat	cãi	argumentieren	discutono	argumenter			تجادل		
progressively	逐步				progresivamente	progressivamente				progressivamente	progressivement					
air conditioner	冷氣															
not clear	不明															
superhuman	超人				sobrehumana				übermenschliche	sovrumana	surhumaine	insanüstü				
to miss	錯過	小姐	ミス	그리워	extrañar	saudades	nona	nhớ	vermisse	manca	mademoiselle	hanım	мисс	مشتاق		
to defeat	打敗	敗	敗北	패배	derrotas	derrotas	mengalahkan	đảnh	niederlage	disfatta	défaite	mağlup	поражение	الهزيمة		
superfluous	多餘	多餘			superfluo	supérflua			überflüssige	superflue	superflue	gereksiz	лишнее			
to visit and discuss	訪談															
to negate	否定								negieren							
married woman	婦人															
to duplicate	複製	重複	重複	복사	duplicado	duplicado	duplikat	trùng	doppelte	duplicato	double	mükerrer	дублировать	مكرر		
cadre	幹部	幹部		간부		cadre	kader		kader	cadre				كادر	संवर्ग	
high-rise	高層															
to conceive	構想	受孕			concibe	conceber			empfängnis	concepire	concevoir					
rays of light	光芒															
to reward	獎勵	獎勵	報酬	보상	recompensa	recompensar	hadiah	thưởng	lohn	ricompense	récompenser	ödül	вознаграждение	ثواب		
peasant family	農家															
with one's own eyes	親眼															
hillside	山坡	山坡			ladera	hillside		hillside	hügel			hillside				เนิน
tree leaves	樹葉															
to misunderstand	誤解									fraintendere						
believer	信徒			신자	creyente	crente	beriman	believer	gläubiger	credente	croyant	inançlı	верующий	المؤمن	आस्तिक	
self-respect	自尊															
the day after tomorrow	後天															
to make clear	表明															
inconvenient	不便	不便	不便	불편	inconvenientes	inconvenientes			unbequem	scomodo		uygunsuz			असुविधाजनक	
to pray	禱告	祈禱	祈り	기도	orar	orar	berdoalah	be	betet	pregare	priez	dua	помолиться	صلي		
to err	犯錯		err		errar	errar	err	err	err					err		
to think of	懷念															
indirect	間接	間接	間接	간접	indirecto	indiretas			mittelbar	indiretta	indirectes	dolaylı	косвенной		अप्रत्यक्ष	
it can clearly be seen	可見															
inevitable and right	理所當然															
day and night	日夜															
to be missing	失蹤															
digit	數位		ディジット	숫자	dígito	dígito	digit		ziffer	cifre	chiffre	rakam	цифра		अंकीय	หลัก
parts of the country	外地															
embryonic period	先天															
to prolong	延長				prolongar	prolongar			verlängern	prolungare	prolonger		продлить			
to perform on a	演奏															
washing machine	洗衣機															
hey	哎喲	嘿	ヘイ	헤이	oye	ei	hei	nè	he		salut		эй	هيه	अरे	เฮ้
on time	準時															
tuition fee	學費															
traffic accident	車禍															
to decorate	打扮		デコレーション	꾸미기	decorar	decorar	hias		schmücken	decorare	décorer	dekore	украсить	تزين		
generally speaking	一般來說															
running water	自來水															
to guess	猜想	猜猜	推測	추측	conjetura	adivinha	tebak	đoán	vermutung	indovinate	suppose	tahmin	угадай	خمن		
more than half	大半															
to ride as a passenger	搭乘															
senior official	大夫															
to let go one's hold	放手															
to scatter	分散	散布	散布		dispersión	dispersar	menyebar		zerstreuen		dispersion		разброс			
to inform	告知					informa	informasikan		informieren	informa	informer		информировать			
husband's father	公公															
rate of progress	進度															
to weep	哭泣				llora	chorar			weint	piangi	pleurez	ağla	плачь			
teardrop	淚水				lágrima	lágrima	teardrop	teardrop	teardrop	lacrima		gözyaşı				
caricature	漫畫		カリカチュア		caricatura	caricatura	karikatur	caricature	karikatur	caricatura	caricature	karikatür	карикатура	الكاريكاتير	कैरीकेचर	
to send	派遣	送出	送信	송금	enviar	manda	kirim	gửi	schicken	inviate	envoie	gönderin	послать	ارسل		
starting point	起點															
to bully	欺負	惡霸	いじめ		matón	valentão	bully	bully	tyrann	prepotente	tyran	kabadayı	хулиган	الفتوة		
day by day	日益															
to melt	融化	熔化	溶ける	녹음	fundido	derrete	meleleh	chảy	schmelzen	sciogliere	fondu	erime		تذوب		
far-reaching	深遠															
city resident	市民															
to  on one's person	隨身															
communications	通訊	通訊	通信	커뮤니케이션	comunicacion	comunicações	komunikasi		kommunikation	comunicazioni	communications	haberleşme	связь	الاتصالات	आयतों	สื่อสาร
expression of opinion	言論															
many years ago	早年															
to call out to	招呼															
to suffer a paralyzing	中風															
to have a holiday or	放假															
humidity level	溼度															
to go on holidays	度假															
preferably	寧可				preferiblemente	preferencialmente			vorzugsweise	preferibilmente		tercihen	предпочтительно	يفضل		
to be startled	吃驚															
to lose one's temper	發脾氣															
to be amazed	驚奇															
to initiate	開創				iniciar	iniciar	mengawali		einzuleiten		initier		инициировать			
tone of voice	口氣															
to be ready to do sth	樂意															
outer surface	面子															
to seek knowledge	求學															
choice of person	人選															
line of sight	視線															
master's degree	碩士															
speculation	推測	投機	投機		especulaciones	especulações	spekulasi		spekulieren	speculazione	spéculations	spekülasyon	спекуляции	المضاربة	अटकलें	
to play	玩耍	玩	遊ぶ	놀이	jugar	jogar	mainkan	chơi	spiel	giocare	jouer	oyun	играть	تلعب		
to march	遊行	三月	マーチ	행진	marcha	marchar	maret	march	marsch	marzo	marche	mart	марш	المسيرة		
to call oneself	自稱															
to be late	遲到															
to cough	咳嗽	咳嗽		기침	tos	tossir	batuk	khạc	husten	tossire	toux	öksürük	кашель	السعال		
father's mother	祖母															
buying and selling	買賣															
sports team	球隊															
song lyric	歌詞															
would rather ...	寧願															
source material	本事															
natural instincts	本性															
depot	倉庫						depo	depot	depot		dépôt		депо		डिपो	
to tell	吩咐				decir	conte	beritahu	nói	sag	racconta		söyle	рассказать	اخبر		
general mood	風氣															
laborer	工夫	勞動者												عامل		กรรมกร
there is no need	何必															
to hug	懷抱	擁抱	ハグ	포옹	abrazo	abraço	peluk	ôm	umarmung	abbraccio	câlin	sarılma	объятия	حضن		
married woman's	娘家															
to abandon	拋棄				abandone	abandone			aufgeben	abbandonate	abandonner	terk	бросить			
to sample	品嚐	樣品	サンプリング	표본	muestra	amostra	sampel	mẫu	stichproben	campione	échantillon	numune	образец	العينة		
ingenious	巧妙				ingeniosa	engenhoso	cerdik		genial	ingegnoso	ingénieux	dahice	гениально	مبدع		
to suffer hardship	受苦															
reasoning	推理	推理	理由	이유	razonamiento	raciocínio	penalaran	chi	begründung	ragionamenti	raisonnement	muhakeme	рассуждения	تعليل	तर्क	
past events	往事															
to revolve around	圍繞															
blood pressure	血壓															
to oppress	壓迫		弾圧		oprimir	oprimir				opprimere	opprimer					
to rock	搖晃	岩	ロック	바위	rocas	rochedo	batuan	đá	rockmusik	rocce	rocheux	taş	скала	الصخرة		
to dispute	爭執	爭端	申し立て	분쟁	contencioso	litígio	sengketa		anfechten	vertenza	contestation	itiraz	спор	نزاع		
to govern	治理				gobernar	governar			regiert	governare	régissent					
the end	終點	終結	終了	종료	fin	final	akhiri	kết	beenden	fine	fin	bitir	конце	نهاية		
to be poisoned	中毒															
to look attentively at	注視															
taiwan southern min	台語															
old lady	老太太															
to sign	簽名	簽名	サイン	기호	señal	assine	tanda	vẽ	zeichen	firma	signer	tabela	подписать	علامة		
to fight	打架	打架	ファイト	싸워라	pelea	luta	bertarung		bekämpfen	combattimento	lutte	kavga	бой	شجار		
hereafter	今後			내세					nachstehend					الاخرة	आख़िरत	
to recognize	認得			인식	reconocen	reconhecem	kenali		erkenne	riconosci	reconnaître		признать	التعرف		
to shake hands	握手															
to procure	採購								beschaffen	procurarsi						
to go hunting	打獵															
at most	頂多															
to vow	發誓	誓		맹세			sumpah	thề	schwören		vœu	ant	клятва			
high-level	高等															
lover	情人	愛人	恋人	연인	amante	amante	pencinta	lover	geliebter	amante	amoureux	aşık	возлюбленный	حبيب	प्रेमी	
subordinates	手下	下屬	部下	부하	subordinados	subordinados	bawahan	subordinate	untergebenen	subordinati	subordonnés		подчиненных	تابعة		
sense of hearing	聽覺															
one's later years	晚年															
to be indifferent	無所謂															
to be surprised	訝異															
essential factor	要素															
nighttime	夜間	夜間	夜間						nacht				ночное			
to originate from	源自															
to agree on sth	約定															
slip of paper	紙條															
republic of china	中華民國															
to be diligent	用功															
the lunar calendar	農曆															
unforgettable	難忘	難忘			inolvidables	inesquecível			unvergessliche	indimenticabile	inoubliable	unutulmaz	незабываемые		अविस्मरणीय	
to write a play	編劇															
slight illness	病痛															
medical prescription	處方															
enmity	敵意				enemistad	inimizade	permusuhan		feindschaft	inimicizia	inimitié	düşmanlık	вражду	العداوة		
to contrast	對比	對比	コントラスト	콘트라스트	contrastes	contrastes	kontras		gegensatz	contrasto	contrastes	kontrast	контраст	التباين		
waste water	廢水															
feng shui	風水															
to obey	服從	服從	従う	복종	obedezca	obedeça	taat		befolgen	obbedire	obéir	itaat	повиноваться	طاعة		
existing	既有	現存	既存	존재	existente	existindo	eksis	existe	vorhandenen	esistente	existantes	mevcut	существующие	موجود	मौजूदा	
teaching material	教材															
rugosa rose	玫瑰															
to be destroyed	滅亡															
to give a name to	命名															
to bring into	納入															
to hope for	盼望															
periodical	期刊	定期			periódico	periódico		periodical	periodisch	periodici	périodique	periyodik				
to deceive	欺騙		欺く		engañar	iludir	menipu		täuschen	ingannare	tromper		обмануть			
renminbi	人民幣	人民幣	人民元			renminbi	renminbi		renminbi	renminbi			юаня			
water pipe	水管															
the same year	同年															
to predict	預言		予測	예측	predecir	prever	prediksi		vorhersagen	predire	prévoir		предсказать			
eldest son	長子															
to convene	召集	召集			convocar				einberufen		convoque		созвать			
to subdue	制服				someter	subjugar	menundukkan		überwältigen	sottomettere						
to chase	追逐	追	チェイス	체이스	persecución	perseguição	pengejaran	đuổi	jagd	inseguimento	pourchasser	kovalamaca	чейз	تشيس		
to go to bed	上床															
mother's father	外公															
to study abroad	留學															
sales counter	櫃檯															
hot pepper	辣椒															
to wrap up	包裹															
very late at night	深夜															
over and over again	再三															
incessantly	不止				incesantemente	incessantemente					incessamment					
after this	此後															
to resign	辭職	辭職	辞任	사임	dimisión	renunciar	mengundurkan		zurücktreten	dimettersi	démissionner	istifa		الاستقالة		
to make a speech	發言															
high level	高階															
wages	工資	工資	賃金	임금	sueldos	ordenados	upah		lohn	salario	salaire	maaş	заработная	اجور	मजदूरी	ค่าแรง
sea wave	海浪															
to screech	尖叫				screech	screech	memekik			screech	screech			صياح		
tourist attraction	景點															
sense of beauty	美感															
to mistreat	虐待					maltratar										
as one wants	如意															
airy	通風			에어리	airy	arejado	airy	thoáng		airy	aéré	havadar			ऐरी	ถ่ายเท
to bend	彎曲	彎曲	曲げる		curva	dobre	tekuk	cúi	biegen	piegare	plier	bend		بيند		
school of thought	學派															
to loathe	厭惡						benci			detesto						
everlasting	永久		everlast		eterna	eterno			ewige	eterna	eternel	everlast	вечная	الابدي		
signboard	招牌	招牌	看板	간판												
main part	主體															
female owner or male	老闆娘															
to have a date	約會															
to heat	加熱	熱	ヒート	더위	calor	calor	panasnya	nhiệt	wärme	calore	chaleur	sıcaklık	тепло	الحراره		
ice cube	冰塊															
to see a doctor	看病															
to move house	搬家															
schoolbag	書包															
new year	新年															
to go hiking	爬山															
soy milk	豆漿															
to sweat	流汗	出汗			sudor	suar	keringat		schwitzen	sudore	transpirer	ter	пот	العرق		
department store	百貨公司															
a new semester starts	開學															
steamed bun	饅頭															
night market	夜市															
post office	郵局		郵便局													
ice cream	冰淇淋															
parking lot	停車場															
hot spring	溫泉		温泉													
bookshelf	書架	書架			estantería	estante			bücherregal	libreria	étagère	kitaplık				
granddaughter	孫女	孫女	孫娘	손녀	nieta	neta	cucu		enkelin	nipote		torunun	внучка		पोती	
taiwanese	臺灣人	臺灣		타이완어	taiwán	taiwan	taiwan		taiwanischen	taiwan	taiwanais		тайваня		ताइवानी	ไต้หวัน
credit card	信用卡															
swimming pool	游泳池															
slippers	拖鞋	拖鞋	スリッパ	슬리퍼	zapatillas	chinelos	sandal	dép	schuh	ciabatte	chaussons	terlik	тапочки	خف	चप्पल	
reply letter	回信															
cost of living	生活費															
the year before last	前年															
to jog	慢跑	跑步	ジョギング				jogging		joggen		jogging	koşu				
to snow	下雪	下雪	ゆき	스노우	nieve	neve	salju	tuyết	schnee	neve	neige	kar	снег	ثلج		
to go shopping	逛街															
upper outer garment	上衣															
good night	晚安		おやすみ													
chinese new year	春節															
native language	母語															
the day before yesterday	前天															
teahouse	茶館	茶館	喫茶店				teahouse		teehaus							
chinese character	漢字															
mailbox	信箱	信箱	メールボックス	사서함	buzón				briefkasten							ตู้จดหมาย
to work overtime	加班															
the rent for a room or	房租															
tennis ball	網球															
alarm clock	鬧鐘															
leather shoes	皮鞋															
good morning	早安		おはよう													
convenience store	超商		コンビニ													
phonetic transcription	拼音															
to be in the same class	同班															
spoken japanese	日語															
crossroads	十字路口	十字路口	十字路	크로스로드	encrucijada	encruzilhada	perempatan	lô	kreuzungen	bivio	carrefour	crossroads	перекрестке			
oolong tea	烏龍茶															
winter vacation	寒假															
somebody’s treat	請客															
toothpaste	牙膏	牙膏	歯磨き	치약			odol		zahnpasta	dentifricio	dentifrice	macunu			टूथपेस्ट	ยาสีฟัน
milk tea	奶茶															
to picnic	野餐	野餐	ピクニック	피크닉	picnic	piquenique	piknik	picnic	picknick	picnic	nique	piknik	пикник	نزهة		
instant noodle	泡麵															
fast food	速食															
lunar new year’s eve	除夕															
steamed stuffed bun	包子															
dining room	飯廳															
sunny day	晴天															
to pay by credit card	刷卡															
set meal	套餐															
coat hanger	衣架															
cloudy day	陰天															
chinese style	中式															
hot dog	熱狗															
to book a seat	訂位															
fully occupied	客滿															
number of runs or	班次															
nasal mucus	鼻水															
santa claus	聖誕老人															
time difference	時差															
shower gel	沐浴乳															
spring break	春假															
residence certificate	居留證															
the year after next year	後年															
student id card	學生證															
to form	形成	形式	形式	형식	forma	formar	formulir	mẫu	formular	forma	forme	formu	форме	شكل		
equivalent to either 是	乃是															
to throw into	投入															
to seem	彷彿								scheinen							
one who has mastered	法師															
to target	針對	目標	ターゲット	타깃	objetivo	alvo	menargetkan	đo	ziel	bersaglio	cibles	hedef	мишень	هدف		
ordinary people	老百姓															
the classics	經典	經典	古典	클래식	clásicas	clássicos	klasik	classics	klassiker	classici	classiques	klasik	классика	الكلاسيكية		
to be located at	位於															
to plant	種植	廠	プラント	공장	plantas	plantar	tanaman	gieo	pflanzen	pianta	végétal	bitki	растения	نبتة		
by means of	藉由															
to draw up a plan	規劃															
the whole journey	一路															
topic of discussion	議題															
cognition	認知			인식	cognición	cognição	kognisi		kognition	cognizione	cognition	idrak			संज्ञान	
refugee	難民	難民	難民	난민	refugiadas	refugiados	pengungsi		flüchtlinge	profughi	réfugiés	mülteci	беженцы	لاجئ	शरणार्थी	
to operate	運作				operar	operar	beroperasi	mổ	operieren	operare	opérer					
on the eve of	即將															
chancellor	大臣		宰相		canciller	chanceler	kanselir		bundeskanzlerin	cancelliere	chancelier	şansölye	ректор		चांसलर	
to sink into	陷入															
to suppose	假設				suponga	suponha	misalkan			supponiamo	supposer	varsayalım	предположим	افترض		
in the capacity of	身為															
humanities	人文	人文	人類	인문학	humanidades	humanidades	kemanusiaan		geisteswissenschaften	umanistiche	humanité	insanlığı	гуманитарные	الانسانية	मानविकी	
carbon dioxide co2	二氧化碳															
to give	給予		与える	give	dar	dê	memberi	đưa	geben	dare	donner	ver	отдать	اعطاء		
in addition	加以															
to emerge	展現		emerge		emerger	emergir	emerge	emerge		emergere	émergent					
tsunami	海嘯	海嘯	津波		tsunamis	maremoto	tsunami		tsunami	tsunami	tsunamis	tsunami	цунами	تسونامي	सुनामी	
civil war	內戰															
and so on	之類															
able to	得以															
emblem	象徵	國徽	エンブレム	엠블렘	emblema	emblema	lambang		wappen	emblema	armoiries	amblemi	герб	شعار		
bodhisattva	菩薩	菩薩	菩薩		bodhisattva	bodhisattva	bodhisattva		bodhisattva	bodhisattva	bodhisattva	bodhisattva	бодхисаттва		बोधिसत्व	
to open one's mouth	開口															
to repent	懺悔	懺悔		회개	arrepentirse	arrepender	bertaubat		bereue	pentirsi	repentir	tövbe		التوبة		
to explore	探索	探索	探検	탐험	explorar	explorar	jelajahi		entdecken	esplora	découvrir	keşfetmek	изучить	استكشف		
individual case	個案															
the emperor	皇上	皇帝	エンペラー	황제	emperador	imperador	kaisar		imperator	imperatori	empereur	imparator	император	الامبراطور		
to arrive	抵達	抵達		도착하다	llegan	chegar	tiba		ankunft	arrivare	arriver					
to till	耕種		まで		asta		till		till							
farming	耕作	農耕	農業	농업	agricultura	agricultura	bertani	farm	landwirtschaft	fattoria	ferme	tarım	земледелия	الزراعة	खेती	การเกษตร
to attempt	試圖	嘗試	試み	시도	tentativa	tentativa	upaya		versuch	tentativo	tenter		покушение	المحاولة		
to sacrifice	犧牲	犧牲	犠牲	희생	sacrificio	sacrificio	kurban		opfern	sacrificio	sacrifices	fedakârlık	жертвоприношения	التضحية		
to thirst for	渴望															
each and every	凡是															
to undertake	承擔					empreender				intraprendono						
buddhist monk	和尚															
to save	救援		セーブ	저장하기	ahorrar	salvar	simp	lưu	speichern	salvate	économiser	kaydet	спасти	حفظ		
to enlighten	啟發				iluminar	ilumine	mencerahkan		aufklären	illumini				تنور		
crown prince	太子															
to be in	處於															
surrounding	周遭	周邊		둘러싸인	rodeando	circundante	sekitarnya	quây	umliegenden	circondano	entourant	çevresi	окружающие	المحيطة		
to look upon	看待															
deluge	洪水			대홍수	diluvio	dilúvio		deluge	überschwemmung	diluvio	déluge	tufan	потоп		विह्वल	
to interpret	詮釋	詮釋			interpreta	interprete	menafsirkan		interpretieren	interpreta	interpréter	yorumla	толковать	تفسير		
to negotiate	談判	談判		협상	negocian	negociar	bernegosiasi		verhandelt	negoziare	négocier	pazarlık		التفاوض		
can't help	不禁															
to repay a favor	回饋															
dispirited	沮喪					desanimada										
qing dynasty	清朝															
to spur	帶動		拍車				memacu	spur	spur	sperone						
chaplain	牧師				capellán	capelão			kaplan	cappellano	aumônier		капеллан			
to call on	呼籲															
to break new ground	開拓															
empress dowager	太后															
rivers	河川	河流	かわ	강	rios	rios	sungai	sông	flüsse	fiumi	fleuves	nehirler	реки	الانهار	नहरें	ลำน้ำ
benevolent	慈善				benevolente	benevolente			wohlwollenden	benevolo	bienveillant	yardımsever	доброжелательный		दयालु	
to farm	種田	農場	農場	농장	granja	fazenda	perkebunan	farm	hof	fattoria	ferme	çiftlik	фермы	المزرعة		
to educate	教養				educar	educar	mengedukasi		erziehen	educare	éduquer	eğitmek		تثقيف		
heaven and earth	天地															
intentionally	刻意		故意		intencionadamente	intencionalmente	sengaja		absichtlich	intenzionalmente	intentionnellement	kasten	умышленно			
to experience	歷經	體驗	エクスペリエンス	경험	experiencia	experiência	pengalaman		erleben	esperienze	expériences	deneyimi	опыт	خبرة		
to be like sth	有如															
childcare	保育		育児	육아					kinderbetreuung		puériculture					
procedures	程序		手続	절차	procedimientos	procedimentos	prosedur		prozeduren	procedure	procédures	prosedürleri	процедуры	الاجراءات	प्रक्रियाओं	
to ferment	發酵		発酵		fermento		fermentasi			fermento	ferment					
facilities	設施	設施	施設	시설	facilidades	facilidades	fasilitas		anlagen		équipements	tesisler	объекты	المرافق	सुविधाएं	
water source	水源															
to listen attentively	傾聽															
to adapt to	因應															
to relate	敘述					relacionar										
footprint	足跡	足跡	足跡	발자국	huella	pegada			fußabdruck	impronta	empreinte		след		पदचिह्न	
to resolve	分解	解決	解決	해결	resolver	resolver	tekad		auflösen	risolvi	résoudre	çözüm	решимость	حسم		
so that	以便															
because of	基於															
to open	開啟	開	オープン	오픈	abrir	abre	buka	download	offene	aprite	ouverte	açık	открыть	مفتوح		
to inhibit	抑制				inhibe	inibir			hemmen	inibire	inhiber					
to call into question	質疑															
to be witness to	見證															
to release	釋放	釋出	釈放	출시	liberación	libertação	rilis	nhả	freigeben	rilascio	libération	sürüm	освободить	الافراج		
weeds	雜草	雜草	雑草		maleza	ervas	gulma	weeds	unkraut	erbacce	beuh	otlar	сорняки	الحشيش		วัชพืช
to conform	整合				conformarse	conformar			konform		conformer					
to prevent and cure	防治															
from time to time	不時															
to orientate	定位															
to detect	檢測	偵測	検知	탐지	detectar	detectar	deteksi		entdecken	rilevare	détecter	tespit	обнаружение			
in an instant	瞬間															
to have no alternative	無奈															
to provide	發放	提供			proveer	fornecer	sediakan		liefern	fornire	fournir			توفر		
to breed	繁殖	品種	品種	품종	raza	raça	biak	breed	züchtung	razza	race	cins	породы	سلالة		
common understanding	共識															
to coordinate	協調	協調	座標	좌표	coordinar	coordenada	koordinat		koordinierung	coordinata	coordonner	koordinat	координировать	نسق		
to be reborn	再生															
to transmit	傳遞		転送		transmita	transmita			übermitteln	trasmetta	transmettre					
villager	村民	村民			aldeano	aldeão			dorfbewohner	paesano	villageois	köylü		قروي		
a big margin	大幅															
social class	階層															
endlessly	不已					infinitamente			endlos		indéfiniment		бесконечно			
impoverished	貧困				empobrecido	empobrecido			verarmten		appauvri	yoksul				
to use up	消耗															
oppressive	壓抑		弾圧		opresivo	opressivo	menindas		repressiven	oppressivo	oppression	baskıcı	угнетения	القمعية	दमनकारी	
to evolve	演化	演化		진화	evolucionar	evoluir	berevolusi	evolve	weiterentwickeln	evolvere	évoluer	evrim	развиваться			
to irrigate	灌溉	灌溉			irrigar	irrigar	mengairi		bewässern	irrigare	irriguer					
incomparable	無比				incomparable	incomparável	bandingannya		unvergleichliche	ineguagliabile	incomparables	kıyaslanamaz				
to start out on a task	著手															
to intervene	介入	干預		개입	intervenir	intervém			einschreiten	intervenire	intervenir		вмешаться			
down to	以致															
to awaken	覺醒	覺醒			despertar	acordem		awaken	wecken	risvegliare	éveiller	uyan	пробудить			
human sympathy	人道															
soon after	隨後															
disastrous situation	災情															
to strive	奮鬥				esforzarse		berjihad		streben	sforzarsi		uğraş	стремиться			
admittedly	固然					reconhecidamente			zugegebenermaßen							
to listen	聆聽	聽著	聞く	듣다	escuchar	ouça	mendengarkan		hört	ascoltate	ecouter	dinle	слушайте	اسمع		
to invade	入侵			침략	invadir	invadir			invasion	invadere	envahir	istila				
mountain range	山脈															
tomorrow morning	明朝															
finances	財政	財務	財務	재정	finanzas	finanças	keuangan		finanziell	finanza	finance	finansman	финансы	مالية		
a struggle	鬥爭	鬥爭	闘争	투쟁	lucha	luta	perjuangan		kämpfen	lotta	lutte	mücadele	борьба	نضال		
timely	及時	及時	タイムリー		oportunas	atempada			pünktlich	tempestivo	opportun		своевременное		सामयिक	
to shake	震撼	搖晃	振る	흔들리기	sacudida	treme	berjabat	lắc	schütteln	scuotere	agiter	salla		هز		
in the end	終究															
the mind	腦海	頭腦	マインド	마음	mente	mente	pikiran	phiền	verstand	mente	esprit	zihin	разум	البال		
upper reaches	上游															
a bit	絲毫	bit	ビット	비트	mordió	bits	digigit	cắn	bisschen	bit	bits	bit	бит	عض		
to think deeply	思索															
hectare	公頃	公頃	ヘクタール		hectárea	hectare	hektar		hektar	ettaro	hectare		гектар	الهكتار	हेक्टेयर	
draft of a document	稿子															
neighboring	鄰近	鄰居	隣人	이웃	vecina	vizinha	tetangga	xóm	benachbarten	vicino	voisine	komşum	соседних	مجاور		
outward appearance	外觀															
to restore	修復	還原	復元	복구	restablecer	restauro	kembalikan		wiederherzustellen	ripristino	restaurer		восстанавливать	اعادة		
to prop up	支撐															
to authenticate	認證				autentificación	autenticar	otentikasi		authentifizierung	autenticazione	authentifier	tasdik	аутентификации			
to discard	廢棄	丟棄	破棄	삭제	descarte	rejeitar		bỏ	entsorgen	scarta	jeter		сбросить	اهمل		
to cover	覆蓋	覆蓋	表紙	커버	cubierta	cobertura	sampul	bìa	umschlag	copertura	couvercle	koru	обложки	غطاء		
activation	活化			활성화	activación	ativação	aktivasi	activation	aktivierung	attivazione	activation	aktivasyon	активации	تنشيط	सक्रियण	
bewildered	困惑				desconcertado				verwirrt	sconcertato	perplexe					
ethics	倫理	倫理		윤리학	ética	ética	etika	ethic	ethik	etico	déontologie	ahlak	этика	اخلاقيات	आचार	จริยธรรม
pious	虔誠		敬虔		piadoso	piedoso	bertakwa	pious	fromme		pieux			تقي	परहेज़गारों	
life or death	生死															
to jeopardize	危害										compromettre					
to be dedicated	執著															
on the edge of	瀕臨															
layer upon layer	重重															
in general	大體															
follow-up	後續															
to arouse	激發								erregen							
very long	漫長															
to rescue	搶救	營救	救助	구출	rescate	salvamento	penyelamatan	cứu	rettungs	salvataggio	secours	kurtarma	спасатели	الانقاذ		
sweden	瑞典	瑞典	スウェーデン	스웨덴	suecia	suécia	swedia		schweden	svezia	suède	isveç	швеции	للسويد	स्वीडिश	สวีเดน
to put into effect	推行															
tang dynasty	唐朝															
to pardon	包容		恩赦		perdon	perdão	grasi		vergebung		pardonnez		пардон			
the author	筆者	作者	作家	작가	autor	autor	pengarang		autor	autrice	auteure	yazar	автор	مؤلف		
ambience	氛圍	氛圍	雰囲気		ambiente		suasana		ambiente		ambiance				माहौल	
to offer respectfully	奉獻															
to be good at	擅長															
powerless	無力	無力			impotentes	impotentes	berdaya		machtlos	impotenti	impuissante	güçsüz	бессилен			
to torment	折磨				tormento	tormento	azab		pein	tormenti	tourments	işkence	мучения	العذاب		
to work for	致力															
torrential rain	暴雨															
material benefit	福利															
to discipline	管教	紀律		규율	disciplina	disciplina	disiplin		fachrichtung	disciplina	discipliné	disiplin	дисциплины	انضباط		
constable	警官							constable	wachtmeister		gendarme		констебль		कांस्टेबल	
nobleman	君子				noble		bangsawan		edelmann				дворянин			
treatise	論述				tratado		treatise		abhandlung	trattato	traité		трактат			
to bury	埋葬	埋	埋める	묻어	entierro	enterra	mengubur	chôn	vergraben	seppellire	enterrer	gömün	похоронить			
hand and foot	手腳															
to assert	宣稱	斷言	assert		afirmar	afirmar	menegaskan		durchsetzen	affermare	affirmer					
the surface	地表	表面	表面	표면	superficie	superficie	permukaan		fläche	superficie	surface	yüzeyi	поверхность	سطح		
dharma	佛法	達摩	ダーマ		dharma	dharma	dharma	dharma	dharma	dharma	dharma	dharma	дхарма		धर्म	ธรรมะ
sea area	海域															
court eunuch	太監															
vagrant	遊民				vagabundo		gelandangan			vagabondo	vagabond		бродяга			
cannot bear	不堪															
to look back	回顧															
to wash away	流失															
martial arts chivalry	武俠															
for a time	一度															
to transition	轉型	過渡	変遷	전이	transición	transição	peralihan	dốc	übergänge	transizione	transition	geçiş	переход	انتقال		
ruins	遺址	廢墟	廃墟	폐허	ruinas	ruínas	reruntuhan		burgruine	rovine	ruines	kalıntılar	руины	الخراب	तबाह	
to subsidize	補助				subvencionar	subsidiar	mensubsidi			sovvenzionare	subventionner					
to assign	賦予	指派	割り当てる	할당	asignar	atribua	tetapkan	gán	zuweisen	assegnare	attribuer	atama	назначить	تعيين		
height above sea level	海拔															
river basin	流域															
unfortunately	偏偏			불행히도	desafortunadamente	infelizmente	sayangnya		bedauerlicherweise	purtroppo	hélas	maalesef		للاسف	दुर्भाग्यवश	
stretching	伸展	延伸	ストレッチ		estirar	alongamentos	peregangan	duỗi	dehnen	stretching	étirer	uzanan		التمدد		
to violate	違反				violan	viole	melanggar		verletzen	violare	enfreindre	ihlal	нарушают	تنتهك		
royal family	皇室															
capital of a country	京城															
energetically	大力				enérgicamente	energicamente			energisch		énergiquement		энергично			
plowing and weeding	耕耘															
public good	公益															
high-ranking military	將領															
to purify	淨化	純化	浄化	정화	purificar	purificar	memurnikan		reinigen	purificare	purifier			تنقية		
to step across	跨越															
people's livelihood	民生															
meaningful content	內涵															
historical material or	史料															
to rely on	仰賴															
wholeheartedly	一心															
karma	因果	報應	カルマ	카르마	karma	carma	karma	karma	karma	karma	karma	karma	карма	عاقبة	कर्मा	กรรม
to enlarge	放大		拡大	확대	ampliar	ampliar	perbesar		vergrößerung	ingrandire	agrandissement	büyütmek	увеличить			
plateau	高原	高原	台地		meseta	planalto	plateau		hochebene	altopiano	plateau	yaylası	плато	هضبة	पठार	ที่ราบสูง
resolutely	狠狠				resueltamente	resolutamente					résolument					
to decipher	解讀		解読		descifrar	decifrar	menguraikan		entziffern	decifrare	déchiffrer	deşifre	расшифровать			
to twist	扭曲	扭	ひねり	트위스트	giro	torção	twist	xoắn	drehung	twist	torsion	twist	твист	تويست		
spring water	泉水															
the confucian classics	聖經															
to state	聲明	國家	都道府県	상태	estado	estaduais	negara	bang	staat	stato	etat	eyalet	штат	الولاية		
to suffer from insomnia	失眠															
cherished desire	心願															
perseverance	毅力	持之以恆		인내	constancia	perseverança	kegigihan	perseverance	ausdauer	perseveranza	persévérance	sebat	упорство	مثابرة	दृढ़ता	
to entice	誘惑															
house door	家門															
to spread manure	施肥															
to destroy	摧毀	消滅	破壊	파괴	destruyan	destruam	menghancurkan		zerstöre	distruggete	détruisez		уничтожать	دمر		
to filter	過濾	篩選	フィルタ	필터링	filtro	filtro	penyaring	lọc	filtern	filtro	filtres	filtre	фильтр	فلتر		
to dissolve	化解	溶解	溶かす	용해	disolver	dissolver	membubarkan		auflösen	dissolvenza	dissoudre		распустить			
war of resistance	抗戰															
to complement	彌補	補充		보완	complemento	complemento	melengkapi	supplement	komplementär	complemento	compléter	kompleman	дополнить	تكملة		
to feel about	摸索															
to move up and down	起伏															
to pray for	祈求															
confucian school	儒家															
to house	收容	屋	ハウス	하우스	casa	casa	rumah	ốc	haus	casa	maison	ev	дом	المنزل		
to add	添加	加上	追加	추가하기	agregar	adicione	tambah	thêm	hinzufügen	aggiungere	ajout	ekleyin	добавить	يضاف		
to execute	行事	執行	実行	처형	ejecuta	executar	mengeksekusi		hinrichten	esegui	exécuter	çalıştır	выполнить	نفذ		
to submerge	淹沒				sumerge	submergir	tenggelamkan				submerger					
a skill	一手	技藝	スキル	능력	habilidades	habilidade	keahlian		fertigkeiten	abilità	compétence	yetenek	умение	مهارة		
to hold power	執政															
to foreordain	注定															
to conduct oneself	做人															
to shuttle	穿梭	太空梭	シャトル	셔틀	lanzadera	vaivém	shuttle	shuttle	pendelverkehr	navetta	navette	mekik	шаттл	مكوك		
to punish	制裁		処罰	처벌	castigar	punir	menghukum		bestrafung	punire	punir	azap	наказать			
to indicate	標示			나타냅니다	indique	indique	mengindikasikan		angeben	indicare	indiquez					
perpendicular	垂直	垂直	垂直	수직	perpendicular	perpendicular			senkrecht	perpendicolare	perpendiculairement		перпендикулярно	عمودي	लम्बवत	
to flare up	發作															
to come into view	浮現															
to condense	凝聚				condensar	condensar	mengembun		kondensieren	condensare		yoğunlaşmasını				
to rank	排名	排名	ランク	계급	rango	patente	peringkat	rang	rang	rango	grade	sıralama	ранг	الرتبة		
to recover completely	痊癒															
wooded mountain	山林															
to take office	上任															
to involve	涉及				involucrar	envolva	libatkan		einbinden	coinvolgere	impliquer			راك		
the marketplace	市面	市場	マーケット		mercado	mercado			markt	mercato	marketplace		рынок	سوق		
lower reaches	下游															
precipice	懸崖				precipicio	precipício			abgrund	precipizio	précipice	uçurumun	пропасти			
to inspect and verify	驗證															
to shudder	顫抖	不寒而慄				estremecer				rabbrividire						
to conquer	征服	征服	征服	정복	conquistar	conquistar	taklukkan		erobern	conquistano	vaincre	ele	завоевать	قهر		
prime minister	宰相															
to become deformed	變形															
all the year round	長年															
to appear personally	出面															
a series of books	叢書															
to correspond	對應	對應			corresponden	correspondem			entsprechen	corrispondere	correspondent					
to secrete	分泌			분비	secretan	secretam				secernono	sécrètent					
to come and go	過往															
all over	渾身															
to liberate	解放				liberar	libertar	memerdekakan		befreien	liberare			освободить			
to spread extensively	普及															
thoroughfare	通路								durchgangsstraße							
to consult with	協商															
military campaign	戰役															
to work hard	打拚															
to withdraw from	撤離															
to pile up	堆積															
to shoot	發射	拍攝	シュート	촬영	disparar	atire	menembak	bắn	schießt	spara	tirer	çekim	стреляй			
country's territory	國土															
to weigh	衡量			무게	pesa	pesar	timbang		wägen	pesare	pèse	ağır	взвесить	يزن		
later generation	後人															
none lacking	無不															
sinister	邪惡				siniestra	sinistros		sinister	finster		sinistre	fesat	зловещий			
to love dearly	心疼															
doctors and nurses	醫護															
your majesty	閣下															
yamen	衙門						yamen				yamen				यामेन	
to placate	安撫				aplacar											
health protection	保健															
to glitter	燦爛	閃光	キラキラ		brillo	glitter	berkilauan			lustrini	paillettes	sim	блеск	بريق		
to emit light	發光															
but on the contrary	反倒															
equivalent to 就可以	即可															
to slow down	減緩															
entirely different	截然不同															
sum of money	金額															
to witness	目睹	見證	証人	목격자	testigo	testemunha	saksi	chứng	zeuge	testimone	témoins	tanık	свидетель	شاهد		
to clear away	清除															
casualties	傷亡	傷亡		사상자	bajas	baixas	korban		verluste	vittime	pertes	zayiat	пострадавшие	الاصابات	हताहत	
to finish	完畢	完成	終了	완료	acabar	acabamento	selesaikan		beenden	finire	finis	bitir	закончить	انهاء		
cautious and solemn	小心翼翼															
to dare to	勇於															
similar to	猶如															
to occupy	佔據	佔據			ocupen	ocupam	menempati	chiếm	besetzen	occupare	occupent		занимают	احتلال		
coup d'état	政變															
to pour into	注入															
specific topic	專題															
earl	伯爵	earl	アール		conde	conde	earl	lô	earls	conte	comte	reis	эрл		अर्ल	
to be discharged from	退伍															
to find a place for	安置															
islam	伊斯蘭教	伊斯蘭	イスラム教	이슬람교	islamismo	islã	islam	islam	islamischen	islam	islam	islam	ислам	الاسلام	इस्लाम	อิสลาม
romance of the three	三國演義															
involuntary	自然而然				involuntarios	involuntário			unfreiwillige	involontario	involontaire	istemsiz				
unique and unmatched	獨一無二															
baffling	莫名其妙				desconcertante	desconcertante	baffle			sconcertante	déconcertant					
closely bound up	息息相關															
from start to finish	從頭到尾															
impatient	迫不及待	不耐煩	せっかち		impaciente	impaciente			ungeduldig	impazienti	impatients	sabırsız			अधीर	
bit by bit	一點一滴															
since the beginning of	有史以來															
chaotic	亂七八糟		混沌		caótico	caótico	kacau		chaotisch	caotica	chaotique	kaotik				โกลาหล
to have a surprise	大吃一驚															
to stand out from the	與眾不同															
since ancient times	自古以來															
unprecedented	前所未有	前所未有	前例						beispiellose			görülmemiş	беспрецедентное			
not knowing what to do	不知所措															
each and every family	家家戶戶															
have no way out	無可奈何															
to object	不以為然	天體	オブジェクト	객체	objetar	objeto	obyek		gegenstand	oggetto	objet	cisim	предмет	الكائن		
over time	久而久之															
to arise abruptly	突如其來															
to talk to oneself	自言自語															
untold numbers	成千上萬															
to suddenly realize	恍然大悟															
completely ignorant	一無所知															
to practice what one	身體力行															
all day long	一天到晚															
impotent	無能為力				impotentes	impotentes	impoten			impotenti	impuissante	iktidarsız			कमज़ोर	
metabolism	新陳代謝	代謝	代謝		metabolismo	metabolismo	metabolisme		metabolisierung	metabolismo	métabolique	metabolizma	метаболизм	الايض	चयापचय	
free and easy	自由自在															
to do at all costs	全力以赴															
lit. to have one's	束手無策															
in all directions	四面八方															
one's conduct and deeds	所作所為															
negligible	微不足道				insignificante	insignificante			unbedeutend	trascurabile	négligeables		незначительным			
middle class	中產階級															
densely packed	密密麻麻															
beyond expectation	出乎意料															
hard to believe	難以置信															
with rapt attention	全神貫注															
the renaissance	文藝復興	復興	ルネサンス	르네상스	renacimiento	renascença	renaisans		renaissance	rinascimentale	renaissance	rönesans	возрождения	النهضة		
to attract attention	引人注目															
hesitancy	猶豫不決			주저												
to sympathize	感同身受				simpatizar		bersimpati		sympathisieren							
as the name implies	顧名思義															
fig. right and proper	天經地義															
proficiency in a	一技之長															
trembling with fear	戰戰兢兢															
everywhere in the city	大街小巷															
every trade	各行各業															
dumbstruck	目瞪口呆															
delighted to	心甘情願															
single-minded	一心一意															
on one's own initiative	自動自發															
more and more emerge	層出不窮															
tangled and complicated	錯綜複雜															
successfully	大功告成			성공적	satisfactoriamente		sukses		erfolgreich			başarıyla	успешно	بنجاح	सफलतापूर्वक	
locally born and bred	土生土長															
like-minded	志同道合															
to be very clear about	一清二楚															
unrealistic	不切實際					irrealistas	realistis		unrealistisch	irrealistico	irréalistes					
to come to the end of	告一段落															
it is obvious that...	可想而知															
inextricably linked	密不可分															
to mumble to oneself	喃喃自語															
to put to good use	派上用場															
with difficulty	千辛萬苦															
looking pensive	若有所思															
unceasing torrent	滔滔不絕															
omnipresent	無所不在				omnipresente	omnipresente			allgegenwärtig	onnipresente	omniprésence					
absent-minded	心不在焉															
perfectly contented	心滿意足															
happy and excited	興高采烈															
every movement	一舉一動															
utterly lacking	一無所有															
to be awfully	不可開交															
to be unable to move a	動彈不得															
to develop and promote	發揚光大															
set up on high	高高在上															
impossible to get rid of	揮之不去															
to have one's feet	腳踏實地															
a bright idea suddenly	靈機一動															
rare and precious	難能可貴															
to influence secretly	潛移默化															
to chisel away at sth	鍥而不捨															
day after day	日復一日															
to pull together	同心協力															
to complement one	相輔相成															
to change shape in a	搖身一變															
deeply worried and	憂心忡忡															
one day	有朝一日															
tiny hints	蛛絲馬跡															
to form a long queue	大排長龍															
myriad	五花八門				innumerables	miríade	segudang		unzählige	miriade	myriade	sayısız			करोड़ों	
multicolored	五顏六色				multicolor	multicoloridas	multicolor			multicolor						
all  of them	不約而同															
to make a fuss about	大驚小怪															
intermittent	斷斷續續	間歇			intermitente	intermitente		intermittent	periodisch	intermittente	intermittente	aralıklı		متقطعة		
to talk rubbish	胡說八道															
to turn a blind eye to	視而不見															
to do as one pleases	隨心所欲															
to blurt out	脫口而出															
homeless	無家可歸	無家可歸	ホームレス	노숙자	desamparados	desabrigados	tunawisma	homeless	obdachlose	senzatetto	sdf	evsizler	бездомных	متشرد	बेघर	จร
at no time	無時無刻															
to have nothing to do	無所事事															
to go from house to	挨家挨戶															
to settle down and	安身立命															
to do one's utmost	不遺餘力															
long and difficult trek	長途跋涉															
dejected	垂頭喪氣															
caught unprepared	措手不及															
top priority job	當務之急															
to treat sth lightly	掉以輕心															
what's frequently	耳熟能詳															
favorable weather	風調雨順															
inharmonious	格格不入															
imminent danger	岌岌可危															
to lose one's head out	驚慌失措															
to devour ravenously	狼吞虎嚥															
continuously	絡繹不絕			지속적으로	continuamente	continuamente			laufend	continuamente	continuellement		постоянно		लगातार	
natural calamities and	天災人禍															
to step forward bravely	挺身而出															
hysteria	歇斯底里	歇斯底里	ヒステリー	히스테리	histeria	histeria	histeria	hysteria	hysterie	isteria	hystérie	histeri	истерии	الهستيريا	हिस्टीरिया	ฮิสทีเรีย
to summon up courage	硬著頭皮															
to excel	出人頭地	excel	エクセル	엑셀	sobresalir	excel	excel	excel	übertreffen	excel	excelle	excel	excel	excel		
a mountain of	堆積如山															
to indulge in flights	胡思亂想															
with keen interest	津津有味															
to keep in mind	念念不忘															
to set an example	以身作則															
to be opinionated	自以為是															
to follow the	按部就班															
to take great pains	不厭其煩															
immortality	長生不老	不朽	不老不死		inmortalidad	imortalidade	keabadian		unsterblichkeit	immortalità	immortalité	ölümsüzlük	бессмертие	الخلود	अमरता	อมตะ
to look anxious	愁眉苦臉															
to stagger along	跌跌撞撞															
without demur	二話不說															
to boss people around	發號施令															
deep-rooted	根深蒂固															
grandiose	浩浩蕩蕩				grandioso	grandiosos			grandiosen	grandiosi	grandioses		грандиозное		वैभवशाली	
interlocked	環環相扣								verriegelung	intreccia						
to remain fresh in	記憶猶新															
simple home-style meal	家常便飯															
understood by everyone	家喻戶曉															
to rack one's brains	絞盡腦汁															
to speak frankly with	侃侃而談															
causes and effects	來龍去脈															
to leave one's homeplace	離鄉背井															
just and forceful	理直氣壯															
in great detail	淋漓盡致															
careless	漫不經心	粗心		부주의	descuidado	descuidado	ceroboh		sorglos	imprudente	imprudente	dikkatsizce	небрежно	مهمل	लापरवाह	ประมาท
to have one's hair	毛骨悚然															
to steadily deteriorate	每況愈下															
without end	沒完沒了															
to rise from the dead	起死回生															
from distant parts	千里迢迢															
cannot refrain from	情不自禁															
to downplay	輕描淡寫															
mature reflection	深思熟慮															
to grow and multiply	生生不息															
unprecedented in history	史無前例															
to gasp in amazement	嘆為觀止															
to be very scared and	提心吊膽															
like a heavenly steed	天馬行空															
to work to no avail	徒勞無功															
to reveal one's talent	脫穎而出															
civil and military	文武百官															
aloof	無動於衷															
to place on a par with	相提並論															
all kinds of	形形色色															
to gnash one's teeth	咬牙切齒															
immutable	一成不變				inmutable	imutável			unveränderlich	immutabile	immuable	değişmez	неизменной		अपरिवर्तनीय	
to treat everyone	一視同仁															
as far as the eye can	一望無際															
to enchant	引人入勝		enchant		encantar	encantar			verzaubert	incantare	enchanter					
to advance bravely	勇往直前															
as everyone knows	眾所周知															
to volunteer for	自告奮勇															
complete and beautiful	十全十美															
half doubting	半信半疑															
a hundred percent	不折不扣															
brow beaded with sweat	滿頭大汗															
to gaze steadily	目不轉睛															
it's just perfect	恰到好處															
anger 憤怒|愤怒	喜怒哀樂															
different mouths	異口同聲															
lit. count by fives	一五一十															
to live in peace and	安居樂業															
to give up halfway	半途而廢															
to run counter to	背道而馳															
can be found everywhere	比比皆是															
to become more intense	變本加厲															
to agree without prior	不謀而合															
unyielding	不屈不撓	不屈				inflexível			unnachgiebig		inflexible					
too numerous to	不勝枚舉															
by fair means or foul	不擇手段															
to snort disdainfully	嗤之以鼻															
to carry on one's	傳宗接代															
repeating continuously	此起彼落															
to be furious	大發雷霆															
joyfully satisfied	得意洋洋															
lit. to prescribe the	對症下藥															
overbearing	咄咄逼人	霸道							anmaßenden	prepotente						
unimaginable	匪夷所思				inimaginables	inimaginável	terbayangkan		unvorstellbar	inimmaginabile	inimaginables					
to sweat profusely	汗流浹背															
to merge together	合而為一															
what course to follow	何去何從															
to split hairs	斤斤計較															
to discuss sth	津津樂道															
conscientious	兢兢業業				concienzudo	consciencioso		conscientious	gewissenhaft	coscienzioso	consciencieux	vicdani	добросовестные		धर्मात्मा	
for years	經年累月															
neat and tidy	井然有序															
heart-stopping	驚心動魄															
to concentrate one's	聚精會神															
indescribably painful	苦不堪言															
unrelenting	馬不停蹄				implacable	implacável			unerbittlichen	inesorabile	implacable	amansız				
to yearn for sth even	夢寐以求															
not just in name only	名副其實															
to rank among the best	名列前茅															
thought-provoking	耐人尋味															
to act in a way that	南轅北轍															
spitting anger	怒氣沖沖															
lit. thousand ways	千方百計															
to accumulate over a	日積月累															
daily renewal	日新月異															
exotic delicacies	山珍海味															
pleasing	賞心悅目	懇求		부탁합니다	motivos	agradar	harap	xin	erfreulich	piacevole	plaire	lütfen	радует	النداءات		
very few	少之又少															
to put oneself in sb	設身處地															
to bear the brunt	首當其衝															
one of the very best	數一數二															
surreptitious	偷偷摸摸															
to add momentum	推波助瀾															
born again daoist	脫胎換骨															
to do whatever one	為所欲為															
listless	無精打采						lesu		lustlos							
to disappear without	無影無蹤															
no cause	無緣無故															
accustomed to	習以為常															
interdependent	相依為命				interdependiente	interdependentes				interdipendenti	interdépendants					
lit. heart untroubled	心曠神怡															
tranquil and	心平氣和															
to become exhilarated	興致勃勃															
vivid and lifelike	栩栩如生															
dying	奄奄一息	垂死	瀕死	염색	morir	morrendo	sekarat	nhuộm	stirbt	morente	mourante	ölüyorum	умирают	يموت	मरना	
in deadly earnest	一本正經															
one stumble	一蹶不振															
to discuss spiritedly	議論紛紛															
different tunes played	異曲同工															
no surrender	義無反顧															
one's own wishful	一廂情願															
reluctant to part	依依不捨															
to be intensely proud	引以為傲															
to blame the gods and	怨天尤人															
direct and plainspoken	直截了當															
loyal and devoted	忠心耿耿															
to be at an impasse	走投無路															
to act with confusion	手忙腳亂															
thoroughly	一乾二淨						menyeluruh		gründlich		minutieusement		тщательно			
virtually the same	大同小異															
to glance around	東張西望															
reasonable and fair	合情合理															
lively discussion with	七嘴八舌															
countless changes	千變萬化															
more than one can bear	忍無可忍															
calmly	若無其事			차분히	tranquilamente	calmamente					calmement	sakince				
to haggle over price	討價還價															
sweet words	甜言蜜語															
thank heavens!	謝天謝地															
plain sailing	一帆風順															
to be a total failure	一事無成															
in an awful condition	一塌糊塗															
refined and courteous	彬彬有禮															
to fly into a rage	勃然大怒															
the one and only way	不二法門															
lit. not cold	不寒而慄															
fig. countless	不計其數															
to remain unmoved	不為所動															
equally matched	不相上下															
lit. isn't that a joy?	不亦樂乎															
to be a cinch	不在話下															
not at all surprising	不足為奇															
fig. miserable	慘不忍睹															
just a while before	曾幾何時															
lit. from head to tail	徹頭徹尾															
making up a group	成群結隊															
to persevere	持之以恆				perseverar	persistir			durchhalten	perseverare	persévérer					
to catch sb off guard	出其不意															
unending flow	川流不息															
to begin to stir	蠢蠢欲動															
to turn pale with fright	大驚失色															
greatly disappointed	大失所望															
the way one treats	待人接物															
to obliterate completely	蕩然無存															
lit. what the heart	得心應手															
to sway	東倒西歪	搖擺	sway		influencia	sway	goyangan	sway		sway	influencer	sway				
to assume personal	獨當一面															
a pleasant change	耳目一新															
extremely important	非同小可															
to surge like a	風起雲湧															
to change considerably	改頭換面															
brooding	耿耿於懷				brood	ninhada	merenung	brood	grübeln	pensieroso	couvée					
to have a whole new	刮目相看															
shocking	駭人聽聞	震驚	ショッキング	충격	impactantes	chocantes	mengejutkan	sốc	schockierend	scioccante	choquante	sok	шок	الصدمة	सन्न	ตกใจ
to wail	嚎啕大哭						meratap									
illustrious	赫赫有名				ilustre	ilustre			berühmter	illustre	illustre					
playboy	花花公子	花花公子	プレイボーイ	플레이보이	playboy	playboy	playboy	playboy	playboy	playboy	playboy	çapkın	playboy			เพลย์บอย
graceful words	花言巧語															
to look completely new	煥然一新															
to get really angry	火冒三丈															
suddenly opens up to a	豁然開朗															
goose pimples	雞皮疙瘩															
body weary	筋疲力盡															
to be close at hand	近在咫尺															
world-shaking	驚天動地															
to declare at the outset	開宗明義															
to weep endlessly	哭哭啼啼															
appealing to the masses	膾炙人口															
to enjoy sth and never	樂此不疲															
cheeks streaming with	淚流滿面															
less capable than	力不從心															
lit. set up a pole and	立竿見影															
fig. a dazzling lineup	琳瑯滿目															
to look at each other	面面相覷															
equivocal	模稜兩可				equívoca	equívoca				equivoco	équivoque					
over the years	年復一年															
to walk quietly on	躡手躡腳															
terribly busy	疲於奔命															
to abuse roundly	破口大罵															
to whisper	竊竊私語	耳語	囁き	속삭임	susurros	sussurro	berbisik	whisper	flüstern	sussurra	murmure	fısıltı		همس		
to act blindly without	輕舉妄動															
a downpour	傾盆大雨		豪雨	폭우	aguacero					acquazzone		sağanak	ливень			
a remote and desolate	窮鄉僻壤															
total defeat of an army	全軍覆沒															
extremely moved	熱淚盈眶															
everyone is anxious	人心惶惶															
face glowing	容光煥發															
to be no different	如出一轍															
as if relieved from a	如釋重負															
to explain a	深入淺出															
to believe firmly	深信不疑															
lit. to seek truth	實事求是															
to count as number one	首屈一指															
fig. to dance about	手舞足蹈															
as the water recedes	水落石出															
to let nature take its	順其自然															
in an instant a myriad	瞬息萬變															
déjà vu	似曾相識															
unbridled	肆無忌憚				desenfrenada	desenfreada				sfrenato	effrénée					
to drift with the	隨波逐流															
easier said than done	談何容易															
restless	忐忑不安		そわそわ		inquietos	inquieto	gelisah		unruhig	inquieto	agitée	huzursuz			बेचैन	
fantasy story	天方夜譚															
to advance by leaps	突飛猛進															
a tiny bit	微乎其微															
lit. before it rains	未雨綢繆															
no complaints	無怨無悔															
to create something	無中生有															
to be pleased beyond	喜出望外															
to live together in	相安無事															
inseparable	相親相愛				inseparables	inseparáveis	terpisahkan		unzertrennlich	inseparabili	indissociable	ayrılmaz			अविभाज्य	
to be wild with joy	欣喜若狂															
carried away by a whim	心血來潮															
to be well aware	心知肚明															
huge waves	軒然大波															
in sequence	循序漸進															
tottering	搖搖欲墜									totter					जीर्णशीर्ण	
in the dead of night	夜深人靜															
to be confused	一頭霧水															
to fall in love at	一見鍾情															
to flow smoothly	一氣呵成															
not one thread loose	一絲不苟															
not one good point	一無是處															
to indulge in fantasy	異想天開															
willful	一意孤行	任性									obstinée		умышленное		ज़िद्दी	
lit. to draw blood on	一針見血															
fig. easily solved	迎刃而解															
to emerge to meet a	應運而生															
arising involuntarily	油然而生															
regular and thorough	有條不紊															
lit. after rain	雨後春筍															
to increase steadily	與日俱增															
to be cut off from the	與世隔絕															
meaningful and	語重心長															
to praise without cease	讚不絕口															
to be astonished	嘖嘖稱奇															
unhesitating	斬釘截鐵															
to reveal outstanding	嶄露頭角															
outdoing one another	爭先恐後															
scattered and smashed	支離破碎															
to put on an act	裝模作樣															
to abandon oneself to	自暴自棄															
implied meaning	字裡行間															
multitude	人山人海			다중	multitud				vielzahl	moltitudine	multitude					
contact lens	隱形眼鏡															
to have all one needs	應有盡有															
to be gravely mistaken	大錯特錯															
in a few words	三言兩語															
life imprisonment	無期徒刑															
varying from person to	因人而異															
in a dilemma	左右為難															
to like sth so much	愛不釋手															
to bide one's time	按兵不動															
lit. to invert root	本末倒置															
changeable	變化多端	多變			cambiante	mutável			wechselhaft	mutevole	changeant	değişebilir			परिवर्तनीय	
to hit on sth new	別出心裁															
not a word or movement	不動聲色															
to harbor evil designs	不懷好意															
unthinkable	不堪設想				impensable	impensável	terpikirkan		undenkbar	inimmaginabile	impensable		немыслимо		अकल्पनीय	
to be unable to	不堪一擊															
to consider oneself	不可一世															
even-handed	不偏不倚															
to be unintelligible	不知所云															
stupefied	瞠目結舌															
to excel the common	出類拔萃															
to plot actively	處心積慮															
a slight effort	吹灰之力															
fig. to be fastidious	吹毛求疵															
enough and to spare	綽綽有餘															
to be at a loss	大惑不解															
grand reputation	大名鼎鼎															
to carry out large	大興土木															
to strut	大搖大擺	支撐			puntal		strut	strut	strebe	strut		çalım				
to make prompt decisions	當機立斷															
lit. to return to	東山再起															
multitalented	多才多藝															
melancholy and moody	多愁善感															
to give sincere advice	耳提面命															
to toss and turn	翻來覆去															
to skip one's sleep	廢寢忘食															
fig. to part ways	分道揚鑣															
fig. to die horribly	粉身碎骨															
to be cynical	憤世嫉俗															
lit. grass stirring in	風吹草動															
lit. breeze is still	風平浪靜															
the man  of the moment	風雲人物															
sumptuous	富麗堂皇				suntuoso	sumptuoso			kostspielig	sontuoso	somptueuses					
a cut above others	高人一等															
to harangue	高談闊論				arenga	arenga					harangue					
as thin as a match	骨瘦如柴															
high-sounding	冠冕堂皇															
affable	和藹可親	和藹可親			afable	afável				affabile	affable					
to cause a sensation	轟動一時															
to eye covetously	虎視眈眈															
babbling nonsense	胡言亂語															
to run amok	胡作非為															
elated and excited	歡欣鼓舞															
vested interest	既得利益															
ruined and orphaned	家破人亡															
fig. a dazzling sight	金碧輝煌															
spirit weary	精疲力竭															
in high spirits	精神抖擻															
perilous situation	驚濤駭浪															
widely different	迥然不同															
one and only	絕無僅有															
lit. to open the door	開門見山															
the first and the last	空前絕後															
a common occurrence	屢見不鮮															
to flee in defeat	落荒而逃															
unhurried	慢條斯理															
eyes laughing	眉開眼笑															
flushed with anger	面紅耳赤															
brazenly	明目張膽				descaradamente		sombongnya			sfacciatamente			нагло			
to keep silent	默不作聲															
to fly into a rage out	惱羞成怒															
to grin and bear it	逆來順受															
earth-shattering	排山倒海															
utterly discomfited	氣急敗壞															
thousand articles	千篇一律															
cause and effects	前因後果															
absolutely true	千真萬確															
the rights and wrongs	青紅皂白															
to follow the herd	人云亦云															
to master the subject	融會貫通															
lit. to follow the	如法炮製															
like wildfire	如火如荼															
lit. as if enumerating	如數家珍															
to have one's wish	如願以償															
in glowing spirits	神采奕奕															
to live frugally	省吃儉用															
full of vitality	生氣勃勃															
half the work	事半功倍															
overwhelmed by favor	受寵若驚															
lit. where water flows	水到渠成															
to suffer terribly	死去活來															
specious	似是而非								fadenscheinige		spécieux	yanıltıcı				
to feel deep	肅然起敬															
pragmatic	隨機應變	務實			pragmático	pragmático	pragmatis	pragmatic	pragmatischen	pragmatico	pragmatique	pragmatik				
what one hears and sees	所見所聞															
to make one's getaway	逃之夭夭															
to be unconventional	特立獨行															
sky and the earth	天翻地覆															
opposite extremes	天壤之別															
fig. flawless	天衣無縫															
to be so in pain as to	痛不欲生															
weeping bitter tears	痛哭流涕															
dizzy and eyes dimmed	頭昏眼花															
clear and logical	頭頭是道															
to hum and haw	吞吞吐吐															
to procrastinate	拖拖拉拉															
to forget favors and	忘恩負義															
already too late	為時已晚															
to continue in one's	我行我素															
boundless	無邊無際								grenzenlose	sconfinato						
a garish display	五彩繽紛															
maverick	無法無天		マベリック	매버릭	maverick	maverick	maverick	maverick	maverick	maverick	maverick	maverick	скиталец		अपरंपरागत	
of rich variety	五光十色															
at one's wit's end	無計可施															
to no avail	無濟於事															
complete nonsense	無稽之談															
free and unconstrained	無拘無束															
incurable	無可救藥				incurable	incurável			unheilbar	incurabile	incurable		неизлечимо		लाइलाज	
to go astray	誤入歧途															
without speaking	無聲無息															
in every possible way	無微不至															
impossible to fault	無懈可擊															
insignificant	無足輕重				insignificante	insignificante			unbedeutend	insignificanti	insignifiants	önemsiz	незначительным			
to lie low	銷聲匿跡															
to have a clear	心安理得															
lit. heart distracted	心煩意亂															
to feel ill at ease	心神不寧															
to make a solemn vow	信誓旦旦															
to take sth to be true	信以為真															
schadenfreude	幸災樂禍								schadenfreude							
to have a well thought	胸有成竹															
to watch with folded	袖手旁觀															
left speechless	啞口無言															
absolute silence	鴉雀無聲															
to bite the bullet	咬緊牙關															
to be at wits' end	一籌莫展															
obvious at a glance	一目了然															
easy as a hand's turn	易如反掌															
ample scope for	用武之地															
to go on a scenic tour	遊山玩水															
to be unavoidable	在所難免															
to be duty bound	責無旁貸															
immeasurably	沾沾自喜												неизмеримо			
upright gentleman	正人君子															
becoming more	蒸蒸日上															
armchair strategist	紙上談兵															
to pay no heed to	置之不理															
to find amusement in	自得其樂															
to deceive others and	自欺欺人															
to be full of remorse	自怨自艾															
knowing oneself	自知之明															
a wild goose chase	鑽牛角尖															
one move	一舉兩得															
old and gray-haired	白髮蒼蒼															
to stamp with fury	暴跳如雷															
the hardships of	篳路藍縷															
to run neck and neck	並駕齊驅															
fig. beyond cure	病入膏肓															
to advance gradually	步步為營															
outmoded	不合時宜								veraltet		démodé	demode				
impervious to reason	不可理喻															
to disdain as beneath	不屑一顧															
to lose consciousness	不省人事															
to weigh up sb's words	察言觀色															
empty hand	赤手空拳															
lit. to unwind the	抽絲剝繭															
to come as a surprise	出人意表															
public place with	大庭廣眾															
fig. to give up	打退堂鼓															
sanctimonious	道貌岸然	道貌岸然									moralisateur					
the gains do not make	得不償失															
so pleased as to lose	得意忘形															
homeless and miserable	顛沛流離															
to chatter or jabber	喋喋不休															
unstable	反覆無常		unstable	불안정	inestables	instável			instabil	instabilità	instable	kararsız	нестабильной		अस्थिर	
undaunted by dangers	奮不顧身															
to feel indignant	憤憤不平															
one's contributions	功不可沒															
to win success and	功成名就															
lit. to ruin the	功虧一簣															
to struggle on whilst	苟延殘喘															
the full light of day	光天化日															
to feel very apologetic	過意不去															
to stand still without	裹足不前															
to love ease and	好逸惡勞															
amiable manner	和顏悅色															
to barge through	橫衝直撞															
the whole room roaring	哄堂大笑															
to paint a dragon and	畫龍點睛															
to go up in smoke	化為烏有															
living spirit	活靈活現															
shortsighted vision	急功近利															
dramatic change	急轉直下															
lit. an easy drive on	駕輕就熟															
to add interest	加油添醋															
to everyone's delight	皆大歡喜															
to come one after the	接踵而來															
constantly improving	精益求精															
to discuss sth on its	就事論事															
lit. to be in a high	居高臨下															
world-famous	舉世聞名															
not a soul in sight	空無一人															
to keep on saying	口口聲聲															
to persuade patiently	苦口婆心															
lit. not to know	哭笑不得															
an old observation	老生常談															
to mock and ridicule	冷嘲熱諷															
vivid in one's mind	歷歷在目															
in great abundance	林林總總															
up to the neck in work	埋頭苦幹															
to ask oneself honestly	捫心自問															
extremely difficult	難上加難															
huge monster	龐然大物															
ordinary and mediocre	平淡無奇															
easygoing	平易近人															
to waste all one's	前功盡棄															
imminent peril	千鈞一髮															
one falls	前仆後繼															
fantastic oddities of	千奇百怪															
thousands of words	千言萬語															
lit. thunderclap from	晴天霹靂															
lit. seek but fail to	求之不得															
lit. to punch and kick	拳打腳踢															
to suffer in silence	忍氣吞聲															
to follow relentlessly	如影隨形															
to detest bitterly	深惡痛絕															
to bear and raise	生兒育女															
lit. lively dragon and	生龍活虎															
to shout oneself hoarse	聲嘶力竭															
to produce the	適得其反															
to know when to stop	適可而止															
unforeseen	始料未及				imprevisto	imprevisto			unvorhergesehene	imprevisto	imprévues		непредвиденных			
unswerving from start	始終如一															
tight-lipped	守口如瓶															
to die of old age	壽終正寢															
disunity	四分五裂				desunión	desunião										
mortal danger	死裡逃生															
dead atmosphere	死氣沉沉															
to be invincible	所向無敵															
cool and collected	泰然自若															
flash in the pan	曇花一現															
to murmur endearments	談情說愛															
hype	天花亂墜	炒作		과장	bombo	hype	hype	hype	hype	hype	battage	hype		الضجيج		โฆษณาชวนเชื่อ
distant places	天南地北															
the sky spins	天旋地轉															
the ends of the earth	天涯海角															
to take a risk out of	鋌而走險															
fig. badly bruised	頭破血流															
to innovate	推陳出新	革新			innovar	inovar	berinovasi		innovationen	innovare	innove		инновациям			
malefactor	為非作歹															
ashamed and unable to	無地自容															
to adulate sb	五體投地															
to be successful in	無往不利															
full of joy	喜氣洋洋															
foresight	先見之明	遠見			previsión	prospectiva	kejelian	foresight	voraussicht	lungimiranza	prospective			الاستبصار		
lit. heart alarmed	心驚肉跳															
to swagger off	揚長而去															
lit. defeated	一敗塗地															
to blindly follow suit	亦步亦趨															
spotless	一塵不染					impecável		spotless	makellos	immacolata	impeccable	tertemiz			बेदाग	
righteous indignation	義憤填膺															
an overnight celebrity	一鳴驚人															
to hit it off	一拍即合															
high-spirited	意氣風發															
it's all greek to me	一竅不通															
to sweep clean	一掃而空															
to suspect everyone	疑神疑鬼															
lit. to catch	一網打盡															
to gain nothing	一無所獲															
every word and action	一言一行															
to drain the cup in	一飲而盡															
to swarm around	一擁而上															
dilettante	一知半解					diletante					dilettante					
indecisive	優柔寡斷				indeciso	indeciso				indecisa	indécis	kararsız			अनिर्णय	
talking and laughing	有說有笑															
unhelpful	於事無補														अनुपयोगी	
incoherent speech	語無倫次															
not an iota changed	原封不動															
disordered and in a mess	雜亂無章															
to bare fangs and	張牙舞爪															
to accept without	照單全收															
ear-splitting	震耳欲聾															
to speak forcefully	振振有詞															
to gesticulate	指指點點															
to hem and haw	支支吾吾															
to contradict oneself	自相矛盾															
assiduous	孜孜不倦									assidua						
to think for oneself	自作主張															
criminal ringleader	罪魁禍首															
limited term of	有期徒刑															
not mutually exclusive	並行不悖															
unquestionable	不容置疑				incuestionable	inquestionável				indiscutibile	incontestable				निर्विवाद	
with all sincerity	誠心誠意															
to turn a deaf ear	充耳不聞															
to tremble with fear	膽戰心驚															
common people	凡夫俗子															
to make public	公諸於世															
to equivocate	拐彎抹角															
to give it your all	渾身解數															
fig. trivial	雞毛蒜皮															
to be well accustomed	見怪不怪															
lit. add flowers to	錦上添花															
unimaginably far away	九霄雲外															
as empty as anything	空空如也															
battered and exhausted	狼狽不堪															
overjoyed	樂不可支								überglücklich	felicissimo						
just a very few	寥寥無幾															
to treat differently	另當別論															
extremely rare	千載難逢															
career etc	如日中天															
to make a show of	煞有介事															
to lose one's standing	身敗名裂															
like a hot knife	勢如破竹															
heard from time to time	時有所聞															
things turn out	事與願違															
lit. the first person	始作俑者															
overt	堂而皇之									palese				علنية		
to trust to luck	聽天由命															
to have a dizzy spell	頭暈目眩															
to be far inferior	望塵莫及															
smiling wholeheartedly	笑容可掬															
to burst with joy	心花怒放															
discouraged	心灰意冷	氣餒			desalentado	desencorajado		nản	entmutigt	scoraggiato	découragés			تثبيط	हतोत्साहित	ท้อแท้
to be both mentally	心力交瘁															
to submit cheerfully	心悅誠服															
to have a tacit	心照不宣															
devastating decline	一落千丈															
worthless	一文不值					inútil			wertlos	inutile		değersiz	бесполезный		अयोग्य	
to quit	一走了之	退出	辞める	종료	renunciar	desistir	keluar	thoát	beenden		quitter	istifa	бросить	استقال		
having sound and color	有聲有色															
to follow sb's example	有樣學樣															
to go far	遠走高飛															
confused and disoriented	暈頭轉向															
self-important	自命不凡															
to make a story or	自圓其說															
to ponder	左思右想				reflexionar	ponderar	renungkan		nachdenken	rifletti						
tip of the iceberg	冰山一角															
talented and	才貌雙全															
rivers pour away by	江河日下															
binoculars	望遠鏡	望遠鏡	双眼鏡		binoculares	binóculos	teropong	nhòm	fernglas	binocolo	jumelles	dürbün	бинокль	منظار	दूरबीन	
to take extra lessons	補習															
adhesive tape	膠帶															
fiddle	小提琴	小提琴	フィドル	바이올린	violín	violino	biola	fiddle	geige			keman			चलाऊ	
to fish	釣魚	魚類	さかな	물고기	pez	peixes	ikan	cá	meeresfrüchte	pesci	poissons	balık	рыбка	مكه		
firecrackers	鞭炮	鞭炮	爆竹	폭죽	petardos	bombinhas	petasan	pháo	kracher	petardi	pétards		фейерверк			ประทัด
high speed rail	高鐵															
bonus payment	紅包															
to sweep the floor	掃地															
jigsaw puzzle	拼圖															
exam paper	考卷															
toy building blocks	積木															
sunrise	日出		日の出	일출	amanecer	amanhecer	sunrise		sonnenaufgang	alba	lever	gündoğumu	восход	الشروق	सूर्योदय	
sports competition	運動會															
animation	動畫		アニメーション	애니메이션	animaciones	animação	animasi		belebung	animazione	animations	canlandırma	анимации	المتحركة	एनीमेशन	
boiled or deep-fried	湯圓															
glutinous rice and	粽子															
spring festival couplet	春聯															
to camp out	露營															
smoke and fire	煙火															
milky way	銀河															
starry sky	星空															
ballpoint pen	原子筆															
mooncake	月餅															
meteor	流星	隕石	流星群		meteoro	meteoro	meteor	meteor	meteoriten	meteorite	météorite	göktaşı	метеор	نيزك	उल्का	
high in the clouds	雲端															
money given to	壓歲錢															
to prepare a lesson	預習															
ice skating	溜冰															
this morning			けさ													
sushi	壽司	壽司	すし	스시	sushi	sushi	sushi	sushi	sushi	sushi	sushis	suşi	суши	السوشي	सुशी	ซูชิ
seaweed	海帶	海帶	のり	미역	algas	algas	pariwisata	seaweed	algen	alghe	algues	yosun	водоросли			สาหร่าย
i / me			わたし	나												
rice / meal	米	大米	ごはん	밥	arroz	arroz	padi	gạo	reis	riso	riz	pirinç	рис	الارز		
miso	miso	miso	みそ		miso	miso	miso	miso		miso	miso	miso		ميسو		
udon			うどん	우동	udon	udon	udon	udon	udon	udon	udon				उदोन	อุดร
soba			そば	소바	soba	soba	soba	soba	soba	soba	soba			سوبا		
good evening			こんばんは													
thank you			ありがとう		gracias										धन्यवाद	ขอบคุณ
excuse me			すみません													
see you			またね													
fast / early	快速的	快速	はやい	빠르다	rapidez	rápido	cepat	mau	rasch	veloci	rapide	hızlı	быстрый	سريعة		
high / tall	高度	高	たかい	높음	alto	alto	tinggi	cao	hohe	alto	élevée	yükseklerde	высокий	عال		
social studies			社会													
pe			体育	체육												
arts & crafts			図工													
school lunch			給食													
pc			パソコン													
typing	類型	打字	タイピング	타자	tipificación	digitando	mengetikkan	gõ	eingabe	digitando	dactylographie	daktilo	набрав	الطباعة	टाइपिंग	
every day			毎日	매일												
this week			今週													
bullet train			新幹線													
ramen	拉麵	拉麵	ラーメン	라면	ramen	ramen	ramen	ramen	ramen	ramen	ramen	erişte		رامن	रेमन	
tokyo	東京	東京	東京	도쿄	tokio	tóquio	tokyo	tokyo	tokio	tokio	tokyo	tokyo	токио	طوكيو	टोक्यो	โตเกียว
osaka	大阪	大阪	大阪	오사카	osaka	osaka	osaka	osaka	ōsaka	osaka	osaka	osaka	осаке	اوساكا	ओसाका	
kyoto	京都	京都	京都	교토	kioto	quioto	kyoto	kyoto	kyōto	kyoto	kyoto	kyoto	киото	كيوتو	क्योटो	
hokkaido	北海道	北海道	北海道	홋카이도	hokkaido	hokkaido	hokkaido	hokkaidō	hokkaido	hokkaido	hokkaido	hokkaido	хоккайдо	هوكايدو	होक्काइदो	ฮอกไกโด
okinawa	沖繩	沖繩	沖縄	오키나와	okinawa	okinawa	okinawa	okinawa	okinawa	okinawa	okinawa	okinawa	окинаве	اوكيناوا	ओकिनावा	
mt. fuji			富士山													
cherry blossom			桜													
autumn leaves			紅葉													
healthy / energetic	健康的	健康	元気	건강하게	sano	saudável	menyehatkan	healthy	gesunde	sano	sain	sağlıklı	здорового	صحه		
do one's best			頑張る													
return home			帰る													
search / check	搜尋	搜尋	調べる	찾기	busqueda	procurar	mencari	tìm	durchsuchen	ricerca	chercher	ara	поиск	ابحث		
snow / eye	雪	下雪	ゆき	눈	nieve	neve	salju	tuyết	schnee	neve	neige	kar	снег	ثلج		
kimchi	泡菜	泡菜	キムチ	김치	kimchi	kimchi	kimchi	kimchi	kimchi	kimchi	kimchi				किमची	
older sister				언니												
older brother				형												
younger sibling				동생												น้อง
korea	韓國	韓國	朝鮮	한국	corea	coréia	korea	hàn	südkorea	corea	corée	kore	корея	كوريا	कोरिया	เกาหลี
hangul			ハングル	한글	hangul	hangul	hangul	han		hangul	hangul		хангыль			
seoul	漢城	漢城	ソウル	서울	seúl	seul	seoul	hé	südkorea	seul	séoul	seul	сеуле	سيول	सियोल	โซล
busan	釜山	釜山		부산	busan	busan	busan	busan	busan	busan	busan	busan	пусане	بوسان	बुसान	
jeju			済州	제주	jeju	jeju	jeju	jeju	jeju	jeju	jeju	jeju	чеджу	جيجو		
gimbap				김밥												
bibimbap				비빔밥												
bulgogi				불고기												
korean	韓國	韓國		국어	coreanos	coreana	korea	hàn	koreanische	coreani	coréens	kore	корейском	كوري	कोरियाई	เกาหลี
heart / mind	心	心	心臓	마음	corazon	coração	hati	tim	herz	cuore	cœur	kalp	сердце	القلب		
boy / child	男孩	男孩	男の子	소년	niño	garoto	bocah	trai	jungen	maschietto	garçon	çocuk	мальчик	ولد		
morning / tomorrow	早晨	早晨	あさ	아침	mañana	manhã	pagi	sáng	vormittags	mattinata	matin	sabah	утро	الصباح		
dream / sleep	夢	夢	ドリーム	드림	sueño	sonhar	impian	mơ	träume	sogno	reve	rüya	сон	الحلم		
sir / mr.	先生	先生	サー	선생님	señor	senhor	pak	sếp	herr	signore	messire	efendim	сэр	سير		
mrs. / lady					señora											
classmate / partner	同班同學	同學	クラスメイト	동창	compañero				klassenkameraden				одноклассник	زميل		
friend (f.)	朋友	朋友	友達	친구	amiga	amigo	teman	bạn	freundin	amica	ami	arkadaşım	друг	صديق		
clock / watch	時鐘	鐘	とけい	시계	reloj	relógio	jam		uhrzeit	orologio	horloge	saat	часы	الساعة		
teacher (f.)	教師	老師	先生	선생님	maestra	professora	guru	thầy	lehrer	insegnante	professeur	hocam	учитель	استاذ		
professor / teacher	教授	教授	教授	교수	profesor	professora	profesor		professorin	professoressa	professeur	profesör	профессор	استاذ		
time / weather	時間	時光	時間	시간	tiempo	hora	kali	gian	zeit	tempo	temps	zaman	время	وقت		
trip / travel	旅行	旅行	旅行	여행	viaje	viagem	perjalanan	lượt	reise	viaggio	voyage	gezi	поездка	الرحلة		
kitchen / cooking	廚房	廚房	キッチン	부엌	cocina	cozinha	dapur	bếp	küchen	cucina	cuisine	mutfak	кухне	مطبخ		
path / way	路徑	路徑	パス	경로	camino	caminho	jalur		trasse	percorso	sentier	yolu	путь	الصراط		
to drink	飲料	喝	飲む	마시다	beber	bebe	minuman	uống	getränk	bevanda	boisson	içki	пей	شرب		
to look	看		ルック	표정	mirar	olhe	lihat	xem	schau	guarda	regardez	bak	посмотри	نظرة		
to speak	說		話す	말하다	hablar	falem	berbicara	nói	sprich	parla	parlez	konuş	говорите			
to live	活的	活	ライブ	생방송	vivir	viva	jalani	sống	leben	vivi	vivant	yaşa	живи	تعيش		
beans	豆子	豆子	ビーン	콩깍지	judías	feijão	kacang	đậu	bohnen	fagioli	fèves	fasulye	фасоль	الفاصولياء	सेम	ถั่ว
beijing	北京市	北京市	北京市	베이징	pekín	pequim	beijing	kinh	peking	pechino	pékin	pekin	пекин	بكين	बीजिंग	ปักกิ่ง
shanghai	上海市	上海市	上海市	상하이	shangai	xangai	shanghai		shanghai	shangai	shanghai	şangay	шанхай		शंघाई	เซี่ยงไฮ้
noodles	面條	麵條	ヌードル	국수	fideos	massa	bakmi	mì	nudeln	ramen	nouilles	erişte	лапша	معكرونة	नूडल्स	บะหมี่
kitten	小貓	小貓	子猫		gatita	gatinha			katze	gattino	chaton	kedicik	котята			
thanks / love	謝謝			고마워	gracias	obg	trims	thank	danke	grazie	merci	tesekkurler	спасибо	شكر		
moon / month	月亮	月球	つき	달	luna	lua	rembulan	nen	mond	luna	lunaire	ay	мун	قمر		
old / long	以前	老	ふるい	늙은	viejo	antiga	tua	cũ	alten	antico	ancienne	eski	старая	قديمه		
learn / study	學習	學習	学習	배우다	aprenda	aprenda	pelajari	ngộ	erfahren	impara	apprenez	öğrenin	учиться	يتعلم		
feel / thank	感覺	感受	感じる	기분	sentir	sentir	merasa		fühlen	sentire	sentir	hissediyorum	чувствовать	تحس		
water / country	水	飲水	みず	물	agua	águas	air	nước	wasser	acqua	eaux	su	вода	الماء		
blue / green	藍色	藍	あお	파란색	azul	azul	biru	xanh	blaue	blu	bleu	mavi	синий	بلو		
pho			フォー		pho	pho	pho	phở	pho	pho	pho	pho	пхо	فو	फ़ो	โพธิ์
cake / bread	蛋糕	蛋糕	ケーキ	케이크	pastel	bolos	kue	bánh	torten	torta	gateau	pasta	торт	كعك		
teacher (m.)	教師	老師	先生	선생님	maestro	professora	guru	thầy	lehrer	insegnante	professeur	hocam	учитель	استاذ		
letter / library	信	信	てがみ	편지	letra	letra	surat	chữ	schreiben	lettera	lettre	harf	буква	حرف		
machine / pc	機器	機械	マシン	머신	máquina	maquinas	mesin	máy	maschine	macchina	machine	makine	машина	الة		
letter / word	信	信	てがみ	편지	letra	letra	surat	chữ	schreiben	lettera	lettre	harf	буква	حرف		
language / sound	語言	語言	言語	언어	idioma	língua	bahasa	ngữ	amtssprache	linguaggio	langue	dil	язык	لغة		
vietnamese	越南	越南		베트남어	vietnamitas	vietnamitas	vietnam	vietnamese	vietnamesische	vietnamita	vietnamiens	vietnamlı	вьетнама	فيتنامية	वियतनामी	เวียดนาม
street / city	街道	街頭	ストリート	거리가	calle	rua	jalanan	phố	strassen	strada	rues	sokak	улица	ستريت		
train / ship	火車	火車	電車	기차	tren	treinar	kereta		trainieren	treno	train	trenle	поезд	قطار		
do / work	做															
eat / food	喫	吃	食べる	먹다	coma	coma	makan	ăn	essen	mangiare	manger	ye	ешь	كلوا		
make / do	製作		作る	만들다	hacer	faça	buat	pha	mache	make	faites	yap	сделать	جعل		
pen / pencil	鋼筆	鋼筆	ペン	pen	bolígrafo	caneta	pulpen	bút	kugelschreiber	penna	stylo	kalem	перо	قلم		
food / eat	食物	糧食	食べ物	음식	comida	alimentação	makanan	mat	lebensmittel	cibo	alimentaire	yiyecek	питание	طعام		
world / peace	世界	世界	せかい	월드	mundial	mundo	dunia	giới	welt	mondo	monde	dünya	мир	عالم		`;

let _glossMatrixCache = null;

function ensureGlossMatrix() {
  if (_glossMatrixCache) return _glossMatrixCache;
  const map = new Map();
  const lines = GLOSS_MATRIX_RAW.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;
    const cols = line.split('\t');
    if (cols.length >= 2) {
      map.set(cols[0], cols.slice(1));
    }
  }
  _glossMatrixCache = map;
  return map;
}

/**
 * 將英文概念鍵（如 "water"、"to go / walk"）解析為指定目標語言的簡短釋義。
 * @param {string} enConcept - 詞彙的英文概念或英文單字本身
 * @param {string} targetLang - 目標釋義語言 ID（如 'zh-TW', 'en', 'ja', 'de', 'ar'）
 * @param {string} [directFallback] - 既有直譯欄位（例如 en->zh-TW 的原始精準繁中釋義）
 * @returns {string}
 */
// =============================================================================
// 繁體中文 ↔ 简体中文 精準轉換器（100% 詞庫校對，零簡繁混雜、零一對多誤轉）
// =============================================================================
const _ZH_T2S_MAP = new Map();
const _ZH_S2T_MAP = new Map();
(function initZhScriptMaps() {
  const PAIRS = [
    '萬万','與与','專专','業业','叢丛','東东','絲丝','丟丢','兩两','嚴严','喪丧','個个','豐丰','臨临','為为','麗丽','舉举','麼么','義义','烏乌','樂乐','喬乔','習习','鄉乡','書书','買买','亂乱','爭争','於于','虧亏','雲云','亞亚','產产','畝亩','親亲','褻亵','億亿','僅仅','僕仆','從从','侖仑','倉仓','儀仪','們们','價价','眾众','優优','夥伙','會会','傘伞','偉伟','傳传','傷伤','倫伦','偽伪','體体','餘余','傭佣','僉佥','俠侠','侶侣','僥侥','偵侦','側侧','僑侨','儉俭','債债','傾倾','傴伛','償偿','儲储','兒儿','兌兑','黨党','蘭兰','關关','興兴','茲兹','養养','獸兽','內内','岡冈','冊册','寫写','軍军','農农','馮冯','決决','況况','凍冻','淨净','涼凉','減减','湊凑','凜凛','幾几','鳳凤','憑凭','凱凯','擊击','鑿凿','芻刍','劉刘','則则','剛刚','創创','刪删','別别','剗刬','剄刭','剎刹','劑剂','剝剥','劇剧','勸劝','辦办','務务','動动','勵励','勁劲','勞劳','勢势','勳勋','勻匀','匭匦','區区','醫医','華华','協协','單单','賣卖','盧卢','衛卫','卻却','廠厂','廳厅','歷历','厲厉','壓压','厭厌','廁厕','廂厢','廈厦','廚厨','縣县','參参','雙双','發发','變变','敘叙','疊叠','葉叶','號号','嘆叹','嘰叽','嚇吓','呂吕','嗎吗','噸吨','聽听','啟启','吳吴','吶呐','囈呓','嘔呕','唄呗','員员','咼呙','嗆呛','嗚呜','詠咏','囉啰','噹当','嘩哗','響响','啞哑','噠哒','噥哝','噦哕','噯嗳','噴喷','團团','園园','圍围','國国','圖图','圓圆','聖圣','場场','壞坏','塊块','堅坚','壇坛','壩坝','塢坞','墳坟','墜坠','墮堕','壘垒','墾垦','壯壮','聲声','壺壶','處处','備备','複复','夠够','頭头','誇夸','夾夹','奪夺','奮奋','獎奖','奧奥','妝妆','婦妇','媽妈','娛娱','婁娄','嬌娇','嬰婴','嬸婶','孫孙','學学','孿孪','寧宁','寶宝','實实','寵宠','審审','憲宪','寬宽','賓宾','對对','尋寻','導导','壽寿','將将','爾尔','塵尘','嘗尝','堯尧','尷尴','屍尸','盡尽','層层','屜屉','屆届','屬属','屢屡','嶼屿','歲岁','豈岂','崗岗','嶺岭','島岛','峽峡','嶽岳','巒峦','幣币','帥帅','師师','帳帐','帶带','幀帧','幫帮','幬帱','廣广','慶庆','廬庐','廢废','庫库','應应','廟庙','龐庞','開开','異异','棄弃','張张','彌弥','彎弯','彈弹','強强','歸归','當当','錄录','彥彦','徹彻','徑径','復复','徵征','憶忆','懺忏','憂忧','愾忾','懷怀','態态','慫怂','憮怃','慪怄','悵怅','愴怆','憐怜','總总','懟怼','戀恋','懇恳','惡恶','慟恸','懨恹','愷恺','惻恻','惱恼','惲恽','悅悦','愨悫','懸悬','憫悯','驚惊','懼惧','慘惨','懲惩','憊惫','愜惬','慚惭','憚惮','慣惯','憤愤','憒愦','願愿','懾慑','戲戏','戰战','戶户','拋抛','挾挟','捫扪','據据','掃扫','掄抡','掗挜','掙挣','掛挂','揀拣','揚扬','換换','揮挥','損损','搖摇','搗捣','搶抢','摯挚','摳抠','摶抟','摻掺','撈捞','撐撑','撓挠','撚捻','撥拨','撫抚','撲扑','撳揿','撻挞','撿捡','擁拥','擄掳','擇择','擋挡','擔担','擠挤','擬拟','擯摈','擰拧','擱搁','擲掷','擴扩','擷撷','擺摆','擻薮','擾扰','攏拢','攔拦','櫻樱','欄栏','權权','歡欢','歐欧','殲歼','殘残','殞陨','殤伤','殫殚','殯殡','毆殴','毀毁','畢毕','斃毙','氈毡','氣气','氫氢','氬氩','匯汇','漢汉','汙污','湯汤','洶汹','溝沟','沒没','瀝沥','淪沦','滄沧','滬沪','濘泞','淚泪','澠渑','瀧泷','滯滞','滲渗','潑泼','澤泽','潔洁','灑洒','窪洼','淺浅','澆浇','濁浊','測测','濟济','瀏浏','渾浑','滸浒','濃浓','塗涂','湧涌','濤涛','濫滥','濱滨','濺溅','濾滤','瀆渎','瀉泻','瀋沈','瀕濒','瀘泸','瀟潇','瀠潆','瀾澜','瀲潋','灣湾','燈灯','靈灵','災灾','燦灿','煬炀','爐炉','燉炖','煒炜','熗炝','點点','煉炼','熾炽','爍烁','爛烂','烴烃','燭烛','煙烟','煩烦','燒烧','燴烩','燙烫','燼尽','熱热','煥焕','燜焖','燾焘','愛爱','爺爷','牘牍','牽牵','犧牺','犢犊','狀状','獷犷','猶犹','狹狭','猙狰','獨独','獅狮','獄狱','獵猎','豬猪','貓猫','獻献','獺獭','瑪玛','環环','現现','璽玺','瑣琐','瓊琼','甕瓮','畫画','疇畴','痙痉','癢痒','癤疖','瘡疮','瘋疯','瘍疡','瘓痪','癆痨','療疗','癘厉','癟瘪','癡痴','癩癞','癬癣','癭瘿','癮瘾','癰痈','癱瘫','癲癫','皚皑','皰疱','皺皱','盃杯','盜盗','盞盏','監监','盤盘','盪荡','睜睁','睞睐','瞘眍','瞞瞒','瞼睑','矚瞩','矯矫','碼码','磚砖','磣碜','礎础','礙碍','礦矿','礪砺','礫砾','礬矾','祿禄','禍祸','禎祯','禕祎','禦御','禪禅','禮礼','禱祷','禿秃','秈籼','種种','稱称','穌酥','積积','穎颖','穩稳','穫获','窩窝','窮穷','窯窑','窺窥','竄窜','竅窍','竇窦','竊窃','豎竖','競竞','筆笔','筍笋','筧笕','箋笺','箏筝','節节','範范','築筑','篋箧','篛箬','篤笃','篩筛','篳筚','簀箦','簍篓','簑蓑','簞箪','簡简','簣篑','簫箫','簷檐','簽签','簾帘','籃篮','籌筹','籜箨','籟籁','籠笼','籤签','籬篱','籮箩','籲吁','粵粤','糝糁','糞粪','糧粮','糰团','糲粝','糴籴','糶粜','糾纠','紀纪','紂纣','約约','紅红','紆纡','紇纥','紈纨','紉纫','紋纹','納纳','紐纽','紓纾','純纯','紕纰','紗纱','紙纸','級级','紛纷','紜纭','紡纺','緊紧','紮扎','細细','紳绅','紹绍','紺绀','紼绋','組组','絆绊','終终','絃弦','結结','絕绝','絞绞','絡络','絢绚','給给','絨绒','統统','絳绛','絹绢','綁绑','綃绡','綆绠','綈绨','綏绥','經经','綜综','綠绿','綢绸','維维','綱纲','網网','繃绷','綴缀','綸纶','綺绮','綻绽','綽绰','綾绫','綿绵','緄绲','緇缁','緋绯','緒绪','緘缄','線线','緝缉','緞缎','締缔','緡缗','緣缘','編编','緩缓','緬缅','緯纬','練练','縈萦','縊缢','縑缣','縛缚','縝缜','縫缝','縞缟','纏缠','縮缩','縱纵','縲缧','纖纤','縵缦','縷缕','縹缥','績绩','繅缫','繆缪','繈襁','織织','繕缮','繚缭','繞绕','繡绣','繢绘','繩绳','繪绘','繭茧','繳缴','繼继','繽缤','繾谴','纈缬','續续','纓缨','纜缆','罰罚','罵骂','罷罢','羅罗','羆罴','羈羁','羥羟','羨羡','翹翘','翽翙','耬耧','聞闻','聯联','聰聪','聳耸','聶聂','職职','聹聍','聾聋','肅肃','脅胁','脈脉','脛胫','脫脱','脹胀','腎肾','腡脶','腦脑','腫肿','腳脚','腸肠','膃腽','膚肤','膠胶','膩腻','膽胆','膾脍','膿脓','臉脸','臍脐','臏膑','臘腊','臚胪','臟脏','臠脔','臥卧','舊旧','艙舱','艤舣','艦舰','艱艰','豔艳','藝艺','蕪芜','蘆芦','葦苇','藶苈','蘇苏','蘋苹','莖茎','荊荆','薦荐','莢荚','榮荣','葷荤','熒荧','蔭荫','藥药','萊莱','蓮莲','蕘荛','蘿萝','螢萤','營营','蕭萧','薩萨','蔥葱','蔣蒋','藍蓝','薊蓟','薔蔷','薈荟','薺荠','薌芗','薑姜','薙剃','藎荩','虜虏','虛虚','蝦虾','蝕蚀','螞蚂','螻蝼','螿螀','蟬蝉','蟯蛲','蟲虫','蟶蛏','蟻蚁','蠅蝇','蠆虿','蠍蝎','蠐蛴','蠑蝾','蠟蜡','蠣蛎','蠱蛊','蠶蚕','蠻蛮','術术','衝冲','補补','裝装','褲裤','褳裢','褸褛','襖袄','襉裥','襠裆','襤褴','襪袜','襯衬','襲袭','見见','觀观','規规','覓觅','視视','覽览','覺觉','覷觑','覲觐','覬觊','覿觌','觴觞','觸触','計计','訂订','訃讣','認认','譏讥','討讨','讓让','訕讪','訖讫','訓训','議议','訊讯','記记','講讲','諱讳','謳讴','詎讵','訝讶','許许','訛讹','論论','訟讼','諷讽','設设','訪访','訣诀','證证','評评','詛诅','識识','詐诈','訴诉','診诊','詞词','詔诏','譯译','詒诒','試试','詩诗','詰诘','詼诙','誠诚','誅诛','話话','誕诞','詬诟','詮诠','詭诡','詢询','詣诣','諍诤','該该','詳详','詫诧','諢诨','詡诩','誡诫','誣诬','語语','誤误','誥诰','誘诱','誨诲','說说','誦诵','請请','諸诸','諏诹','諾诺','讀读','誹诽','課课','誰谁','調调','諒谅','談谈','誼谊','謀谋','諜谍','謊谎','諧谐','謁谒','謂谓','諤谔','諭谕','諮咨','諳谙','諺谚','謄誊','謅诌','謎谜','謐谧','謗谤','謙谦','謝谢','謠谣','謨谟','謫谪','謬谬','謹谨','謾谩','譎谲','譙谯','譚谭','譜谱','譴谴','護护','譽誉','讒谗','讚赞','貝贝','貞贞','負负','財财','貢贡','貧贫','貨货','販贩','貪贪','貫贯','責责','貯贮','貰贳','貴贵','貶贬','貸贷','費费','貼贴','貽贻','貿贸','賀贺','賁贲','賂赂','賃赁','賄贿','資资','賈贾','賊贼','賑赈','賒赊','賕赇','賞赏','賠赔','賢贤','賤贱','賦赋','質质','賬账','賭赌','賴赖','賺赚','購购','賽赛','賾赜','贅赘','贈赠','贊赞','贍赡','贏赢','贓赃','贖赎','贛赣','趙赵','趕赶','趨趋','躍跃','跡迹','踐践','踴踊','蹌跄','蹕跸','蹣蹒','蹤踪','蹺跷','躂跶','躉趸','躊踌','躋跻','躑踯','躒跞','躓踬','躕蹰','躚跹','軀躯','車车','軋轧','軌轨','軒轩','軔轫','軛轭','軟软','軫轸','軸轴','輕轻','載载','輊轾','較较','輔辅','輛辆','輩辈','輝辉','輟辍','輥辊','輦辇','輪轮','輯辑','輸输','輻辐','輾碾','輿舆','轄辖','轅辕','轉转','轍辙','轎轿','轟轰','辭辞','辯辩','這这','連连','進进','運运','過过','達达','違违','遙遥','遜逊','遞递','遠远','適适','遲迟','遷迁','選选','遺遗','遼辽','邁迈','還还','邇迩','邊边','邏逻','鄧邓','鄭郑','鄰邻','鬱郁','醬酱','釀酿','釁衅','釋释','釐厘','針针','釘钉','釗钊','釣钓','鈣钙','鈍钝','鈔钞','鐘钟','鈉钠','鋼钢','鈞钧','鈴铃','鐵铁','鉑铂','鉚铆','鉛铅','鉤钩','銀银','銅铜','銘铭','銷销','鋁铝','鋒锋','鋅锌','銳锐','錯错','錢钱','錦锦','錫锡','錐锥','鍵键','鍋锅','鍛锻','鎖锁','鎮镇','鏡镜','鑑鉴','長长','門门','閃闪','閉闭','問问','闖闯','閏闰','閒闲','間间','悶闷','閘闸','鬧闹','閨闺','閩闽','閥阀','閣阁','閱阅','閹阉','閻阎','闡阐','闊阔','闌阑','闐阗','闢辟','隊队','陽阳','陰阴','陣阵','階阶','際际','陸陆','陳陈','險险','隨随','隱隐','隸隶','雋隽','難难','電电','霧雾','霽霁','靂雳','靄霭','靜静','頁页','頂顶','頃顷','項项','順顺','須须','頑顽','顧顾','頓顿','頒颁','頌颂','預预','領领','頗颇','頸颈','頰颊','頻频','題题','額额','顏颜','類类','顯显','風风','飄飘','飆飙','飛飞','飢饥','飯饭','飲饮','飾饰','飽饱','飼饲','餌饵','饒饶','餃饺','餅饼','餓饿','館馆','餡馅','餾馏','饅馒','饋馈','馬马','馭驭','馱驮','馳驰','馴驯','駁驳','駐驻','駒驹','駕驾','駛驶','駝驼','駭骇','駱骆','駿骏','騎骑','騙骗','騷骚','驅驱','驕骄','驗验','驛驿','驟骤','驢驴','魚鱼','魯鲁','鮮鲜','鯉鲤','鯨鲸','鳥鸟','雞鸡','鳴鸣','鴉鸦','鴨鸭','鴻鸿','鵝鹅','鵬鹏','鶴鹤','鷹鹰','麥麦','黃黄','齊齐','齋斋','齒齿','齡龄','龍龙','龜龟',
    '時时','條条','機机','數数','來来','標标','準准','韻韵','棧栈','鈕钮','暱昵','曬晒','鬥斗','錶表','鍊链','僱雇','註注','鞦秋','韆千','鬚须','麵面','髮发','後后','裡里','係系','繫系','遊游','週周','製制','劃划','醜丑','幹干','乾干','沖冲','隻只','鬆松','鬍胡','穀谷','捲卷','摺折','捨舍','採采','迴回','緻致','臺台','瞭了','癥症','濛蒙','牀床','喫吃',
    '並并','佔占','傑杰','儘尽','勝胜','執执','報报','夢梦','宮宫','幟帜','恆恒','慮虑','攜携','攝摄','敗败','敵敌','斷断','暈晕','曆历','曉晓','極极','構构','槍枪','樓楼','樣样','樹树','橋桥','橫横','檢检','檸柠','櫃柜','櫚榈','溫温','滅灭','滿满','漁渔','漸渐','漿浆','潛潜','潤润','濕湿','灘滩','無无','獲获','癒愈','確确','莊庄','蓋盖','蔔卜','誌志','蹟迹','郵邮','鑰钥','颱台','雖虽','雜杂','離离','髏髅','鯊鲨','鹹咸','鹽盐'
  ];
  const S2T_SKIP = new Set([
    '表','面','发','后','里','系','游','周','制','划','丑','干','冲','只','松','胡','谷','卷','折','舍','采','回','致','台','了','症','蒙','床','吃','注','雇','秋','千','链','准','占','志','卜'
  ]);
  for (const p of PAIRS) {
    const arr = Array.from(p);
    if (arr.length === 2 && arr[0] !== arr[1]) {
      if (!_ZH_T2S_MAP.has(arr[0])) _ZH_T2S_MAP.set(arr[0], arr[1]);
      if (!S2T_SKIP.has(arr[1]) && !_ZH_S2T_MAP.has(arr[1])) _ZH_S2T_MAP.set(arr[1], arr[0]);
    }
  }
})();

function zhToSimplified(str) {
  if (!str) return '';
  let s = String(str).replace(/鍛鍊/g, '锻炼').replace(/錶/g, '表');
  let out = '';
  for (const ch of Array.from(s)) out += _ZH_T2S_MAP.get(ch) || ch;
  return out;
}

function zhToTraditional(str) {
  if (!str) return '';
  let s = String(str)
    .replace(/面条/g, '麵條').replace(/面包/g, '麵包').replace(/面粉/g, '麵粉')
    .replace(/头发/g, '頭髮').replace(/理发/g, '理髮')
    .replace(/没关系/g, '沒關係').replace(/关系/g, '關係').replace(/联系/g, '聯繫')
    .replace(/旅游/g, '旅遊').replace(/游戏/g, '遊戲')
    .replace(/准备/g, '準備').replace(/标准/g, '標準').replace(/准确/g, '準確')
    .replace(/发现/g, '發現').replace(/发展/g, '發展').replace(/出发/g, '出發').replace(/发生/g, '發生')
    .replace(/干净/g, '乾淨').replace(/手表/g, '手錶').replace(/钟表/g, '鐘錶')
    .replace(/之后/g, '之後').replace(/以后/g, '以後').replace(/最后/g, '最後').replace(/然后/g, '然後').replace(/后来/g, '後來').replace(/后面/g, '後面')
    .replace(/里面/g, '裡面').replace(/这里/g, '這裡').replace(/那里/g, '那裡').replace(/哪里/g, '哪裡').replace(/家里/g, '家裡')
    .replace(/周末/g, '週末').replace(/轻松/g, '輕鬆').replace(/放松/g, '放鬆')
    .replace(/锻炼/g, '鍛鍊').replace(/制作/g, '製作').replace(/制造/g, '製造').replace(/复制/g, '複製');
  let out = '';
  for (const ch of Array.from(s)) out += _ZH_S2T_MAP.get(ch) || ch;
  return out;
}

function convertZhPinyinScript(str, scriptMode) {
  return scriptMode === 'trad' ? zhToTraditional(str) : zhToSimplified(str);
}

function resolveCrossGloss(enConcept, targetLang, directFallback = '') {
  if (!targetLang || targetLang === 'off') return '';
  const raw = String(enConcept || '').trim();
  const formatZh = (val) => {
    if (!val) return '';
    if (targetLang === 'zh-CN') return zhToSimplified(val);
    if (targetLang === 'zh-TW') return zhToTraditional(val);
    return val;
  };
  if (!raw) return formatZh(directFallback || '');

  // 目標是英文：直接回傳英文概念本身
  if (targetLang === 'en') return raw;

  // 若呼叫端已有專為此目標語言準備的直譯（例如英文詞庫的精準繁中釋義），優先使用
  if (directFallback) return formatZh(directFallback);

  const langIdx = GLOSS_TARGET_LANGS.indexOf(targetLang);
  if (langIdx < 0) return '';

  const map = ensureGlossMatrix();
  const k = raw.toLowerCase();

  const tryKey = (cand) => {
    const arr = map.get(cand);
    return (arr && arr[langIdx]) ? formatZh(arr[langIdx]) : '';
  };

  let hit = tryKey(k);
  if (hit) return hit;

  const noParen = k.replace(/\s*\([^)]*\)/g, '').trim();
  if (noParen !== k) {
    hit = tryKey(noParen);
    if (hit) return hit;
  }

  const firstPart = noParen.split(/[\/;,]/) [0].trim();
  if (firstPart && firstPart !== noParen) {
    hit = tryKey(firstPart);
    if (hit) return hit;
  }

  const stripped = firstPart.replace(/^(to|a|an|the)\s+/, '').trim();
  if (stripped && stripped !== firstPart) {
    hit = tryKey(stripped);
    if (hit) return hit;
  }

  return '';
}

// =============================================================================
// 15 國日常 3,000 詞動態詞庫建構（零檔案膨脹・真實 Zipf 詞頻・100% 41鍵可打・15×15釋義）
// =============================================================================
(function hydrateAll3000WordDecks() {
  if (typeof GLOSS_MATRIX_RAW !== 'string' || typeof GLOSS_TARGET_LANGS === 'undefined') return;
  const rows = GLOSS_MATRIX_RAW.trim().split(/\r?\n/);
  const TARGET_COUNT = 3000;
  const zipfFreq = (rank) => Math.max(10, Math.round(60000 / Math.pow(rank + 5, 0.88)));

  // 注音音節 → 漢語拼音（供 zh_pinyin 從現有注音語料轉換，零額外字典體積）
  const ZHUYIN_TO_PINYIN_INIT = {
    'ㄅ':'b','ㄆ':'p','ㄇ':'m','ㄈ':'f','ㄉ':'d','ㄊ':'t','ㄋ':'n','ㄌ':'l',
    'ㄍ':'g','ㄎ':'k','ㄏ':'h','ㄐ':'j','ㄑ':'q','ㄒ':'x',
    'ㄓ':'zh','ㄔ':'ch','ㄕ':'sh','ㄖ':'r','ㄗ':'z','ㄘ':'c','ㄙ':'s'
  };
  const ZHUYIN_TO_PINYIN_FIN = {
    'ㄚ':'a','ㄛ':'o','ㄜ':'e','ㄝ':'e','ㄞ':'ai','ㄟ':'ei','ㄠ':'ao','ㄡ':'ou',
    'ㄢ':'an','ㄣ':'en','ㄤ':'ang','ㄥ':'eng','ㄦ':'er',
    'ㄧ':'i','ㄧㄚ':'ia','ㄧㄛ':'io','ㄧㄝ':'ie','ㄧㄞ':'iai','ㄧㄠ':'iao','ㄧㄡ':'iu',
    'ㄧㄢ':'ian','ㄧㄣ':'in','ㄧㄤ':'iang','ㄧㄥ':'ing',
    'ㄨ':'u','ㄨㄚ':'ua','ㄨㄛ':'uo','ㄨㄞ':'uai','ㄨㄟ':'ui','ㄨㄢ':'uan','ㄨㄣ':'un','ㄨㄤ':'uang','ㄨㄥ':'ong',
    'ㄩ':'v','ㄩㄝ':'ve','ㄩㄢ':'van','ㄩㄣ':'vn','ㄩㄥ':'iong'
  };
  const ZHUYIN_STANDALONE_FIN = {
    'ㄧ':'yi','ㄧㄚ':'ya','ㄧㄛ':'yo','ㄧㄝ':'ye','ㄧㄠ':'yao','ㄧㄡ':'you','ㄧㄢ':'yan','ㄧㄣ':'yin','ㄧㄤ':'yang','ㄧㄥ':'ying',
    'ㄨ':'wu','ㄨㄚ':'wa','ㄨㄛ':'wo','ㄨㄞ':'wai','ㄨㄟ':'wei','ㄨㄢ':'wan','ㄨㄣ':'wen','ㄨㄤ':'wang','ㄨㄥ':'weng',
    'ㄩ':'yu','ㄩㄝ':'yue','ㄩㄢ':'yuan','ㄩㄣ':'yun','ㄩㄥ':'yong'
  };
  const zhuyinSylToPinyin = (rawSyl) => {
    const clean = String(rawSyl || '').replace(/[ˊˇˋ˙\s]/g, '');
    if (!clean) return '';
    const first = clean[0];
    const init = ZHUYIN_TO_PINYIN_INIT[first] || '';
    const rest = init ? clean.slice(1) : clean;
    if (!rest) {
      // 獨立聲母（ㄓ/ㄔ/ㄕ/ㄖ/ㄗ/ㄘ/ㄙ → zhi/chi/shi/ri/zi/ci/si）
      return init ? (init + 'i') : '';
    }
    if (!init) return ZHUYIN_STANDALONE_FIN[rest] || ZHUYIN_TO_PINYIN_FIN[rest] || '';
    let fin = ZHUYIN_TO_PINYIN_FIN[rest] || '';
    if (!fin) return '';
    if ((init === 'j' || init === 'q' || init === 'x') && fin.startsWith('v')) {
      fin = 'u' + fin.slice(1);
    }
    return init + fin;
  };

  // 建立「詞級」與「單字級」注音快取（僅供 zh_pinyin 轉換；優先詞級讀音以避免多音字誤判）
  const zhWordZy = new Map();
  const zhCharZy = new Map();
  if (typeof ZH_DECKS_RAW !== 'undefined') {
    for (const raw of Object.values(ZH_DECKS_RAW)) {
      for (const l of String(raw || '').trim().split(/\r?\n/)) {
        const p = l.split(',');
        const w = (p[0] || '').trim();
        const z = (p[2] || '').trim();
        if (!w || !z) continue;
        const cArr = Array.from(w);
        const sArr = z.split('|');
        if (cArr.length !== sArr.length) continue;
        if (!zhWordZy.has(w)) zhWordZy.set(w, sArr);
        for (let i = 0; i < cArr.length; i++) {
          if (!zhCharZy.has(cArr[i])) zhCharZy.set(cArr[i], sArr[i]);
        }
      }
    }
  }
  const zhWordToPinyin = (word) => {
    const exactSyls = zhWordZy.get(word);
    if (exactSyls) {
      let py = '';
      for (const zy of exactSyls) {
        const s = zhuyinSylToPinyin(zy);
        if (!s) { py = ''; break; }
        py += s;
      }
      if (/^[a-z]+$/.test(py)) return py;
    }
    let py = '';
    for (const ch of Array.from(word)) {
      const zy = zhCharZy.get(ch);
      if (!zy) return '';
      const s = zhuyinSylToPinyin(zy);
      if (!s) return '';
      py += s;
    }
    return /^[a-z]+$/.test(py) ? py : '';
  };

  // 越南文 Telex 轉換（供 vi_telex 3,000 詞動態擴充）
  const VI_TELEX_MAP = {
    'đ':'dd','á':'as','à':'af','ả':'ar','ã':'ax','ạ':'aj',
    'ă':'aw','ắ':'aws','ằ':'awf','ẳ':'awr','ẵ':'awx','ặ':'awj',
    'â':'aa','ấ':'aas','ầ':'aaf','ẩ':'aar','ẫ':'aax','ậ':'aaj',
    'é':'es','è':'ef','ẻ':'er','ẽ':'ex','ẹ':'ej',
    'ê':'ee','ế':'ees','ề':'eef','ể':'eer','ễ':'eex','ệ':'eej',
    'í':'is','ì':'if','ỉ':'ir','ĩ':'ix','ị':'ij',
    'ó':'os','ò':'of','ỏ':'or','õ':'ox','ọ':'oj',
    'ô':'oo','ố':'oos','ồ':'oof','ổ':'oor','ỗ':'oox','ộ':'ooj',
    'ơ':'ow','ớ':'ows','ờ':'owf','ở':'owr','ỡ':'owx','ợ':'owj',
    'ú':'us','ù':'uf','ủ':'ur','ũ':'ux','ụ':'uj',
    'ư':'uw','ứ':'uws','ừ':'uwf','ử':'uwr','ữ':'uwx','ự':'uwj',
    'ý':'ys','ỳ':'yf','ỷ':'yr','ỹ':'yx','ỵ':'yj'
  };
  const viWordToTelex = (word) => {
    let out = '';
    for (const ch of Array.from(String(word || '').toLowerCase())) {
      if (ch === ' ') continue;
      const mapped = VI_TELEX_MAP[ch] || ch;
      if (!/^[a-z]+$/.test(mapped)) return '';
      out += mapped;
    }
    return out;
  };

  // 1. 🇯🇵 日文羅馬字 (ja_romaji) -> 3,000 詞（真實高頻優先排序）
  if (typeof JA_RAW_DECKS !== 'undefined' && typeof JA_DECKS_META !== 'undefined' && typeof kanaToRomaji === 'function') {
    const jaCol = GLOSS_TARGET_LANGS.indexOf('ja') + 1;
    const seen = new Set();
    const list = [];
    const kanjiMap = (typeof JA_KANJI_READINGS !== 'undefined') ? JA_KANJI_READINGS : {};
    // 優先依真實高頻詞表（GLOSS_MATRIX_RAW）順序收錄
    for (let i = 0; i < rows.length && list.length < TARGET_COUNT; i++) {
      const cols = rows[i].split('\t');
      const en = (cols[0] || '').trim();
      const raw = (cols[jaCol] || '').split(/[\/,;（(]/)[0].trim();
      if (!raw || seen.has(raw)) continue;
      let kana = '';
      if (/^[\u3040-\u30ff]+$/.test(raw)) {
        kana = raw;
      } else if (kanjiMap[raw]) {
        kana = kanjiMap[raw];
      }
      if (!kana) continue;
      const rom = kanaToRomaji(kana, 'hepburn');
      if (!rom || !/^[a-z\-]+$/.test(rom)) continue;
      seen.add(raw);
      list.push([raw, kana, zipfFreq(list.length), en]);
    }
    // 不足 3,000 詞時再從內建核心／五十音詞庫補足
    for (const arr of Object.values(JA_RAW_DECKS)) {
      for (const r of arr) {
        if (list.length >= TARGET_COUNT) break;
        const w = String(r[0] || '').trim();
        if (!w || seen.has(w)) continue;
        seen.add(w);
        list.push([w, r[1], zipfFreq(list.length), r[3] || '']);
      }
    }
    JA_RAW_DECKS.ja_daily_3000 = list;
    if (!JA_DECKS_META.some(m => m.id === 'ja_daily_3000')) {
      JA_DECKS_META.unshift({
        id: 'ja_daily_3000',
        label: `🇯🇵 日常高頻 ${list.length.toLocaleString()} 詞`
      });
    }
    if (typeof selectJaDeck === 'function') selectJaDeck('ja_daily_3000', currentJaRomajiStyle || 'hepburn');
  }

  // 2. 🇰🇷 韓文 2-Set (ko_2set) -> 3,000 詞（真實高頻優先排序）
  if (typeof KO_RAW_DECKS !== 'undefined' && typeof KO_DECKS_META !== 'undefined' && typeof hangulWordToSpec === 'function') {
    const koCol = GLOSS_TARGET_LANGS.indexOf('ko') + 1;
    const seen = new Set();
    const list = [];
    for (let i = 0; i < rows.length && list.length < TARGET_COUNT; i++) {
      const cols = rows[i].split('\t');
      const en = (cols[0] || '').trim();
      const w = (cols[koCol] || '').split(/[\/,;（(]/)[0].trim();
      if (!w || w.length < 2 || seen.has(w) || !/^[\uac00-\ud7af]+$/.test(w)) continue;
      if (!hangulWordToSpec(w)) continue;
      seen.add(w);
      list.push([w, zipfFreq(list.length), en]);
    }
    for (const arr of Object.values(KO_RAW_DECKS)) {
      for (const r of arr) {
        if (list.length >= TARGET_COUNT) break;
        const w = String(r[0] || '').trim();
        if (!w || seen.has(w)) continue;
        seen.add(w);
        list.push([w, zipfFreq(list.length), r[2] || '']);
      }
    }
    KO_RAW_DECKS.ko_daily_3000 = list;
    if (!KO_DECKS_META.some(m => m.id === 'ko_daily_3000')) {
      KO_DECKS_META.unshift({
        id: 'ko_daily_3000',
        label: `🇰🇷 일상 고빈도 ${list.length.toLocaleString()}`
      });
    }
    if (typeof selectKoDeck === 'function') selectKoDeck('ko_daily_3000');
  }

  // 3. 🇪🇸 西班牙文 (es_qwerty) -> 3,000 詞（真實高頻優先排序）
  if (typeof ES_RAW_DECKS !== 'undefined' && typeof ES_DECKS_META !== 'undefined') {
    const esCol = GLOSS_TARGET_LANGS.indexOf('es') + 1;
    const seen = new Set();
    const list = [];
    for (let i = 0; i < rows.length && list.length < TARGET_COUNT; i++) {
      const cols = rows[i].split('\t');
      const en = (cols[0] || '').trim();
      const w = (cols[esCol] || '').split(/[\/,;（(]/)[0].trim();
      if (!w || w.length < 2 || seen.has(w.toLowerCase()) || !/^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]+$/.test(w)) continue;
      seen.add(w.toLowerCase());
      list.push([w, zipfFreq(list.length), en]);
    }
    for (const arr of Object.values(ES_RAW_DECKS)) {
      for (const r of arr) {
        if (list.length >= TARGET_COUNT) break;
        const w = String(r[0] || '').trim();
        if (!w || seen.has(w.toLowerCase())) continue;
        seen.add(w.toLowerCase());
        list.push([w, zipfFreq(list.length), r[2] || '']);
      }
    }
    ES_RAW_DECKS.es_daily_3000 = list;
    if (!ES_DECKS_META.some(m => m.id === 'es_daily_3000')) {
      ES_DECKS_META.unshift({
        id: 'es_daily_3000',
        label: `🇪🇸 Vocabulario ${list.length.toLocaleString()}`
      });
    }
    if (typeof selectEsDeck === 'function') selectEsDeck('es_daily_3000');
  }

  // 4. 全部 10 個 GLOBAL_PACKS -> 每國皆達 3,000 詞（真實高頻優先排序）
  if (typeof GLOBAL_PACKS !== 'undefined' && Array.isArray(GLOBAL_PACKS)) {
    for (const pack of GLOBAL_PACKS) {
      const langIdx = GLOSS_TARGET_LANGS.indexOf(pack.uiLang);
      if (langIdx < 0) continue;
      const col = langIdx + 1;
      const seen = new Set();
      const list = [];

      // 先確保 zh_pinyin 原本手選詞庫本身也統一為純繁體母本
      if (pack.layoutId === 'zh_pinyin') {
        for (const d of (pack.decks || [])) {
          for (const row of (d.words || [])) {
            const w = String(row[0] || '').trim();
            if (w) row[0] = zhToTraditional(w);
          }
        }
      }

      // 預建非拉丁語系 keyOverrides 反查表（俄文等）
      let nonLatinSet = null;
      if (pack.nonLatinKeycaps && pack.keyOverrides) {
        nonLatinSet = new Set(Object.values(pack.keyOverrides).map(v => String(v).toUpperCase()));
      }

      for (let i = 0; i < rows.length && list.length < TARGET_COUNT; i++) {
        const cols = rows[i].split('\t');
        const en = (cols[0] || '').trim();
        const w = (cols[col] || '').split(/[\/,;（(]/)[0].trim();
        if (!w || seen.has(w.toLowerCase())) continue;

        if (pack.layoutId === 'zh_pinyin') {
          if (!/^[\u4e00-\u9fff]{1,4}$/.test(w)) continue;
          const tradW = zhToTraditional(w);
          if (seen.has(tradW)) continue;
          // 嚴格僅用該詞本身的精準讀音（絕不借用同長度的不同同義詞讀音）
          const py = zhWordToPinyin(tradW);
          if (!py) continue;
          seen.add(tradW);
          list.push([tradW, py, zipfFreq(list.length), en]);
        } else if (pack.layoutId === 'vi_telex') {
          if (w.length < 2 || /\s/.test(w)) continue;
          const telex = viWordToTelex(w);
          if (!telex || telex.length < 2) continue;
          seen.add(w.toLowerCase());
          list.push([w, telex, zipfFreq(list.length), en]);
        } else {
          if (w.length < 2 || /\s/.test(w)) continue;
          let ok = true;
          for (const ch of Array.from(w)) {
            if (typeof resolveGlobalCharSpec === 'function') {
              const spec = resolveGlobalCharSpec(pack, ch);
              if (!spec || !spec.code) { ok = false; break; }
            } else if (typeof pack.charToCode === 'function') {
              if (!pack.charToCode(ch)) { ok = false; break; }
            } else if (pack.nonLatinKeycaps) {
              const up = ch.toUpperCase() === 'Ё' ? 'Е' : ch.toUpperCase();
              if (!nonLatinSet || !nonLatinSet.has(up)) { ok = false; break; }
            } else if (typeof mapLatinCharWithOverrides === 'function') {
              if (!mapLatinCharWithOverrides(ch, pack.keyOverrides)) { ok = false; break; }
            } else {
              ok = false; break;
            }
          }
          if (!ok) continue;
          if (pack.layoutId === 'ru_jcuken' && !/[\u0400-\u04ff]/.test(w)) continue;
          if (pack.layoutId === 'ar_101' && !/[\u0600-\u06ff]/.test(w)) continue;
          if (pack.layoutId === 'hi_inscript' && !/[\u0900-\u097f]/.test(w)) continue;
          if (pack.layoutId === 'th_kedmanee' && !/[\u0e00-\u0e7f]/.test(w)) continue;
          seen.add(w.toLowerCase());
          list.push([w, zipfFreq(list.length), en]);
        }
      }

      // 不足 3,000 詞時再從原本手選核心詞庫補足
      for (const d of (pack.decks || [])) {
        for (const row of (d.words || [])) {
          if (list.length >= TARGET_COUNT) break;
          const w = String(row[0] || '').trim();
          if (!w || seen.has(w.toLowerCase())) continue;
          seen.add(w.toLowerCase());
          if (pack.mode === 'phonetic') {
            list.push([w, row[1], zipfFreq(list.length), row[3] || '']);
          } else {
            list.push([w, zipfFreq(list.length), row[2] || '']);
          }
        }
      }

      // 若 zh_pinyin 嚴格過濾後尚不足 TARGET_COUNT，從 TBCL／日常詞庫補足具精準詞級注音與英文釋義的真實詞彙
      if (pack.layoutId === 'zh_pinyin' && list.length < TARGET_COUNT && typeof ZH_DECKS_RAW !== 'undefined') {
        const srcKeys = ['tbcl_3000', 'daily_5000'];
        for (const sk of srcKeys) {
          if (list.length >= TARGET_COUNT) break;
          const raw = ZH_DECKS_RAW[sk];
          if (!raw) continue;
          for (const l of String(raw).trim().split(/\r?\n/)) {
            if (list.length >= TARGET_COUNT) break;
            const p = l.split(',');
            const tw = (p[0] || '').trim();
            const en = (p[3] || '').trim();
            if (!tw || !/^[\u4e00-\u9fff]{2,4}$/.test(tw) || seen.has(tw)) continue;
            const py = zhWordToPinyin(tw);
            if (!py) continue;
            seen.add(tw);
            list.push([tw, py, zipfFreq(list.length), en]);
          }
        }
      }

      const dailyId = `${pack.layoutId}_daily_3000`;
      if (!pack.decks.some(d => d.id === dailyId)) {
        pack.decks.unshift({
          id: dailyId,
          label: `${pack.flag} ${pack.nativeName} ${list.length.toLocaleString()}`,
          words: list
        });
      }
    }
  }
})();
