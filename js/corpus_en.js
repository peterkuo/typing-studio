/**
 * ============================================================
 * 台灣常用五大英文單字詞庫（全部附簡短繁體中文釋義 + 真實語料詞頻）
 *
 * 1. tw_junior   — 國中會考必背（台灣 108 課綱 Lv.1-2 / 全民英檢 GEPT 初級）
 * 2. tw_gsat     — 高中學測核心（台灣 108 課綱 Lv.3-4 / 全民英檢 GEPT 中級）
 * 3. tw_adv      — 進階 6000 單字（台灣 108 課綱 Lv.5-6 / GEPT 中高級）
 * 4. exam_global — 國際檢定高頻（多益／托福／雅思常用核心 1,500 詞）
 * 5. daily_3000  — 日常口語高頻 3,000 詞（OpenSubtitles 真實語料詞頻）
 * ============================================================
 */

const EN_DECKS_META = [
  { id: 'tw_junior',    label: '🎒 國中會考必背 (108課綱 Lv.1-2 / GEPT初級)' },
  { id: 'tw_gsat',      label: '🎓 高中學測核心 (108課綱 Lv.3-4 / GEPT中級)' },
  { id: 'tw_adv',       label: '🏆 進階 6000 單字 (108課綱 Lv.5-6 / 中高級)' },
  { id: 'exam_global',  label: '💼 國際檢定高頻 (多益 / 托福 / 雅思核心)' },
  { id: 'daily_3000',   label: '🗣️ 日常口語高頻 3,000 詞 (真實語料詞頻)' },
  { id: 'code_symbols', label: '💻 數字、標點與程式符號 (Code & Symbols)' }
];

// 非營利教學轉載。財團法人大學入學考試中心基金會《高中英文參考詞彙表》
// 111 學年度起適用，依字母排序，第 53–103 頁節錄。保留詞條、詞性和級別。
// 轉載請註明出處，營利使用須事先取得基金會書面同意。詳 THIRD_PARTY_LICENSES.md。
const CEEC_ENTRIES = `
a/an art. 1
abandon v. 4
abbreviate v. 6
abide v. 6
ability n. 1
able adj. 1
abnormal adj. 5
aboard prep./adv. 3
abolish v. 5
aboriginal adj./n. 6
abound v. 6
about prep./adv. 1
above prep./adv./adj. 1
abroad adv. 1
abrupt adj. 5
absence n. 2
absent adj./v. 2
absolute adj. 4
absorb v. 4
abstract adj. 4
abstraction n. 6
absurd adj. 5
abundance n. 6
abundant adj. 5
academic adj. 4
academy n. 6
accelerate v. 5
accent n. 4
accept v. 2
acceptable adj. 3
acceptance n. 4
access n./v. 4
accessible adj. 5
accessory n./adj. 6
accident n. 2
accidental adj. 4
acclaim n./v. 6
accommodate v. 5
accompany v. 4
accomplish(ment) v./(n.) 4
accord n./v. 5
accordance n. 6
accordingly adv. 6
account n./v. 2
accountable adj. 6
accountant n. 4
accounting n. 5
accumulate v. 6
accumulation n. 6
accuracy n. 4
accurate adj. 3
accusation n. 6
accuse v. 4
accustom v. 6
ache n./v. 3
achieve(ment) v./(n.) 3
acid n./adj. 4
acknowledge(ment) v./(n.) 5
acne n. 6
acquaint v. 5
acquaintance n. 4
acquire v. 4
acquisition n. 5
acre n. 6
across prep./adv. 1
act n./v. 1
action n. 1
active adj. 2
activist n. 5
activity n. 2
actor/actress n. 1
actual adj. 2
acute adj. 5
adapt v. 4
adaptation n. 6
add v. 1
addition n. 2
additional adj. 3
address v./n. 2
adequate adj. 4
adjust(ment) v./(n.) 4
administer/administrate v. 6
admirable adj. 4
admiral n. 6
admiration n. 4
admire v. 3
admission n. 4
admit v. 2
adolescence n. 6
adolescent adj./n. 5
adopt v. 4
adore v. 5
adult n./adj. 2
advance n./v. 2
advanced adj. 3
advantage n. 3
adventure n. 3
adverse adj. 5
advertise(ment)/ad v./(n.) 3
advice n. 2
advise v. 3
adviser/advisor n. 3
advisory adj. 6
advocate n./v. 5
aesthetic adj. 6
affect v. 2
affection n. 5
affectionate adj. 6
affiliate n. 6
affirm v. 6
afford v. 3
afraid adj. 1
after prep./conj./adv. 1
afternoon n. 1
afterward/afterwards adv. 3
again adv. 1
against prep. 2
age n./v. 1
agency n. 4
agenda n. 5
agent n. 4
aggression n. 5
aggressive adj. 4
ago adv. 1
agony n. 5
agree(ment) v./(n.) 1
agreeable adj. 4
agricultural adj. 5
agriculture n. 3
ahead adv. 2
aid n./v. 2
aim n./v. 2
air n. 1
aircraft n. 2
airline n. 3
airplane/plane n. 1
airport n. 1
airtight adj. 6
airway n. 6
aisle n. 5
alarm n./v. 2
album n. 2
alert adj./v./n. 4
algebra n. 6
alien adj./n. 5
alienate v. 6
align v. 6
alike adv./adj. 2
alive adj. 2
all adj./adv./pron./n. 1
allege v. 6
allergic adj. 5
allergy n. 5
alley n. 3
alliance n. 5
alligator n. 6
allocate v. 5
allow v. 1
allowance n. 4
ally n./v. 5
almond n. 3
almost adv. 1
alone adv./adj. 2
along prep./adv. 1
alongside prep./adv. 5
aloud adv. 2
alphabet n. 3
already adv. 1
also adv. 1
alter v. 5
alternate adj./v./n. 5
alternative adj./n. 4
although conj. 1
altitude n. 6
altogether adv. 2
aluminum n. 6
always adv. 1
am/a.m. adv. 1
amateur adj./n. 4
amaze(ment) v./(n.) 3
ambassador n. 3
ambiguity n. 6
ambiguous adj. 4
ambition n. 3
ambitious adj. 4
ambulance n. 3
amend v. 5
amid/amidst prep. 6
among prep. 2
amount n./v. 2
ample adj. 5
amplify v. 6
amuse(ment) v./(n.) 4
analogy n. 6
analysis n. 4
analyst n. 5
analytical adj. 6
analyze v. 4
ancestor n. 4
anchor n./v. 6
ancient adj. 2
and conj. 1
angel n. 3
anger n. 2
angle n. 2
angry adj. 1
animal n. 1
animate v./adj. 6
ankle n. 2
anniversary n. 4
announce(ment) v./(n.) 3
annoy v. 4
annoyance n. 6
annual adj. 4
anonymous adj. 5
another adj./pron. 1
answer n./v. 1
ant n. 1
anthem n. 6
antibiotic n./adj. 6
anticipate v. 5
anticipation n. 6
antique adj./n. 5
antonym n. 6
anxiety n. 4
anxious adj. 3
any pron./adj./adv. 1
anybody/anyone pron. 1
anyhow adv. 3
anything pron. 1
anytime adv. 2
anyway adv. 2
anywhere/anyplace adv. 2
apart adv. 3
apartment n. 1
ape n. 2
apologize v. 3
apology n. 4
apparent adj. 4
appeal n./v. 3
appear v. 1
appearance n. 2
appetite n. 2
applaud v. 6
applause n. 5
apple n. 1
appliance n. 5
applicable adj. 6
applicant n. 4
application n. 4
apply v. 2
appoint(ment) v./(n.) 4
appreciate v. 2
appreciation n. 4
apprentice n. 6
approach n./v. 2
appropriate adj. 4
approval n. 4
approve v. 3
approximate adj./v. 6
apron n. 3
apt adj. 5
aquarium n. 4
arch n./v. 4
archaeology n. 6
architect n. 5
architecture n. 5
archive n. 6
area n. 1
arena n. 5
argue(argument) v./(n.) 2
arise v. 4
arithmetic n./adj. 6
arm n./v. 1
armed adj. 3
arms n. 4
army n. 2
around prep./adv. 1
arouse v. 5
arrange(ment) v./(n.) 2
array n. 5
arrival n. 2
arrive v. 1
arrogant adj. 5
arrow n. 2
art n. 1
article n. 2
articulate v./adj. 5
artificial adj. 4
artist n. 2
artistic adj. 4
as conj./adv./prep. 1
ascend v. 6
ash n. 3
ashamed adj. 4
aside adv. 3
ask v. 1
asleep adj. 2
aspect n. 4
aspire v. 6
aspirin n. 4
assemble v. 4
assembly n. 4
assert v. 5
assess(ment) v./(n.) 5
asset n. 5
assign(ment) v./(n.) 4
assist v. 3
assistance n. 4
assistant n. 3
associate adj./n./v. 4
association n. 4
assume v. 3
assumption n. 5
assurance n. 4
assure v. 4
asthma n. 6
astonish(ment) v./(n.) 5
astray adv./adj. 6
astronaut n. 6
astronomer n. 6
astronomy n. 6
at prep. 1
athlete n. 3
athletic adj. 4
athletics n. 5
atmosphere n. 4
atom n. 4
atomic adj. 4
attach(ment) v./(n.) 4
attain(ment) v./(n.) 6
attempt n./v. 2
attend v. 2
attendance n. 5
attendant n. 6
attention n. 2
attic n. 5
attitude n. 3
attorney n. 5
attract v. 3
attraction n. 4
attractive adj. 3
attribute v. 5
auction n./v. 5
audience n. 3
audio adj. 4
audit n. 6
auditorium n. 6
aunt n. 1
authentic adj. 4
author n./v. 2
authority n. 4
authorize v. 5
autograph n./v. 4
automatic adj. 3
automobile/auto n. 3
autonomy n. 5
available adj. 2
avenue n. 3
average adj./n./v. 2
avert v. 6
aviation n. 6
avoid v. 2
await v. 4
awake adj./v. 3
awaken v. 3
award n./v. 3
aware adj. 3
away adv. 1
awe n./v. 5
awesome adj. 6
awful adj. 3
awhile adv. 6
awkward adj. 3
baby n. 1
bachelor n. 6
back adv./n./v./adj. 1
backbone n. 6
background n. 3
backpack n./v. 2
backward adj. 2
backward/backwards adv. 2
backyard n. 5
bacteria n. 3
bad adj. 1
badge n. 6
badly adv. 3
badminton n. 2
bag n. 1
baggage n. 3
bait n./v. 3
bake v. 2
bakery n. 2
balance n./v. 2
balcony n. 2
bald adj. 4
ball n./v. 1
ballet n. 4
balloon n. 2
ballot n./v. 5
bamboo n. 3
ban n./v. 5
banana n. 1
band n. 1
bandage n./v. 4
bang n./v./adv. 3
bank n./v. 1
banker n. 3
bankrupt adj./v./n. 4
banner n. 5
banquet n./v. 6
barbarian adj./n. 6
barbecue n./v. 2
barber n. 2
bare adj./v. 3
barely adv. 3
bargain n./v. 4
bark n./v. 2
barn n. 3
barrel n. 3
barren adj. 5
barrier n. 4
base n./v. 2
baseball n. 1
basement n. 3
basic adj. 2
basics n. 2
basin n. 4
basis n. 2
basket n. 1
basketball n. 1
bass n./adj. 6
bat n./v. 1
batch n. 5
bath n. 1
bathe v. 2
bathroom n. 1
batter n./v. 6
battery n. 4
bay n. 3
be v./aux. 1
beach n./v. 1
bead n. 3
beam n./v. 3
bean n. 1
bear v./n. 1
beard n. 2
beast n. 3
beat v./n. 2
beautiful adj. 1
beautify v. 6
beauty n. 2
because conj. 1
become v. 1
bed n. 1
bedroom n. 1
bee n. 1
beep n./v. 6
beetle n. 3
before prep./conj./adv. 1
beforehand adv. 6
beg v. 2
beggar n. 4
begin v. 1
beginner n. 2
behalf n. 5
behave v. 2
behavior n. 4
behind prep./adv. 1
being n. 2
belief n. 2
believe v. 1
bell n. 1
belong v. 1
belongings n. 5
beloved adj./n. 5
below adv./prep. 1
belt n./v. 1
bench n. 1
bend v./n. 2
beneath prep. 3
beneficial adj. 5
benefit n./v. 3
berry n. 3
beside prep. 1
besides adv./prep. 3
best adj./adv./v./n. 1
betray v. 5
better adj./adv./n./v. 2
between prep./adv. 1
beverage n. 6
beware v. 5
beyond prep./adv. 2
bias n./v. 5
bicycle/bike n. 1
bid n./v. 5
big adj. 1
bilateral adj. 6
bill n./v. 2
billion n. 2
bin n. 4
bind v. 3
biography n. 4
biological adj. 5
biology n. 4
bird n. 1
birth n. 2
biscuit n. 2
bit n. 2
bite n./v. 1
bitter adj. 3
bizarre adj. 5
black adj./n. 1
blackboard n. 2
blade n. 4
blame v./n. 2
blank adj./n. 2
blanket n./v. 2
blast n./v. 5
blaze n./v. 6
bleach n./v. 6
blend v./n. 4
bless v. 3
blessing n. 4
blind adj./v. 1
blink v./n. 4
block n./v. 1
blond/blonde n./adj. 6
bloom n./v. 4
blossom n./v. 4
blot v./n. 6
blouse n. 3
blow v. 1
blue adj./n. 1
blunt adj./v. 6
blur n./v. 5
blush n./v. 5
board n./v. 2
boast v./n. 4
boat n. 1
bodily adj./adv. 6
body n. 1
bodyguard n. 5
boil n./v. 2
bold adj. 3
bolt n./v. 5
bond n./v. 4
bone n. 2
bonus n. 5
book n./v. 1
bookcase n. 3
booklet n. 6
bookstore n. 2
boom n./v. 5
boost v./n. 5
boot n./v. 3
booth n. 5
border n./v. 2
bore v./n. 3
bored adj. 1
boredom n. 5
boring adj. 1
born adj. 1
borrow v. 1
bosom n. 6
boss n./v. 1
both pron./adv./adj. 1
bother v./n. 2
bottle n./v. 1
bottom n./adj./v. 1
boulevard n. 6
bounce v./n. 4
bound v./n. 5
boundary n. 5
bow n./v. 1
bowl n. 1
bowling n. 3
box n./v. 1
boxer n. 5
boxing n. 6
boy n. 1
boycott n./v. 6
brace n./v. 6
bracelet n. 4
brain n. 2
brake n./v. 3
branch n./v. 2
brand n. 2
brass n./adj. 3
brassiere/bra n. 6
brave adj. 1
bravery n. 3
bread n. 1
breadth n. 6
break n./v. 1
breakdown n. 6
breakfast n./v. 1
breakthrough n. 5
breakup n. 6
breath n. 3
breathe v. 3
breed n./v. 4
breeze n./v. 3
bribe n./v. 6
brick n. 3
bride n. 3
bridegroom/groom n. 4
bridge n./v. 1
brief adj./n./v. 2
briefcase n. 5
bright adj./adv. 1
brilliant adj. 2
bring v. 1
brink n. 6
broad adj. 2
broadcast n./v. 3
broaden v. 6
brochure n. 6
broil v. 6
broke adj. 4
bronze n./adj. 5
brook n. 6
broom n. 4
broth n. 6
brother n. 1
brotherhood n. 6
brown adj./v./n. 1
browse v./n. 5
bruise n./v. 5
brunch n. 3
brush n./v. 2
bubble n./v. 3
bucket n. 3
bud n./v. 3
budget n./v. 3
buffalo n. 3
buffet n. 3
bug n./v. 1
build v. 1
building n. 2
bulb n. 3
bulk n. 5
bulky adj. 6
bull n. 3
bullet n. 3
bulletin n. 4
bully n./v. 5
bump n./v. 3
bun n. 2
bunch n. 3
bundle n. 3
burden n./v. 2
bureau n. 5
bureaucracy n. 5
bureaucrat n. 6
burglar n. 4
burial n. 5
burn v./n. 2
burst n./v. 2
bury v. 3
bus n. 1
bush n. 3
business n. 1
businessman n. 2
busy adj. 1
but conj./prep./adv. 1
butcher n./v. 5
butter n./v. 1
butterfly n. 1
button n./v. 1
buy v./n. 1
buzz n./v. 3
by prep./adv. 1
bypass n./v. 6
cabbage n. 2
cabin n. 3
cabinet n. 4
cable n./v. 3
café/cafe n. 2
cafeteria n. 3
caffeine n. 6
cage n./v. 2
cake n. 1
calcium n. 5
calculate v. 4
calculation n. 4
calculator n. 6
calendar n. 2
call v./n. 1
calligraphy n. 6
calm v./adj./n 2
calorie n. 4
camel n. 2
camera n. 1
camp n./v. 1
campaign n./v. 4
campus n. 3
can aux./n./v. 1
canal n. 5
cancel v. 2
cancer n. 2
candidate n. 4
candle n. 2
cane n. 4
canoe n./v. 4
canvas n./v. 5
canyon n. 3
cap n./v. 1
capability n. 5
capable adj. 3
capacity n. 4
cape n. 6
capital n./adj. 2
capital(ism) n. 4
capitalist n. 4
capsule n. 6
captain n. 3
caption n./v. 6
captive adj./n. 6
captivity n. 6
capture v./n. 3
car n. 1
carbon n. 5
card n. 1
cardboard n. 6
cardinal n./adj. 6
care n./v. 1
career n. 3
carefree adj. 6
careful adj. 1
caretaker n. 6
cargo n. 4
carnival n. 5
carpenter n. 3
carpet n./v. 3
carriage n. 3
carrier n. 4
carrot n. 1
carry v. 1
cart n./v. 3
carton n. 6
cartoon n./v. 2
carve v. 4
case n./v. 1
cash n./v. 2
cashier n. 6
cast v./n. 3
castle n. 2
casual adj. 3
casualty n. 6
cat n. 1
catalogue n./v. 4
catastrophe n. 6
catch v./n. 1
category n. 4
cater v. 6
caterpillar n. 6
cathedral n. 5
cattle n. 3
cause n./v. 2
caution n./v. 5
cautious adj. 5
cave n./v. 3
cavity n. 6
cease v./n. 4
ceiling n. 2
celebrate v. 1
celebration n. 4
celebrity n. 5
celery n. 6
cell n. 2
cellphone n. 1
cellular adj. 6
Celsius n. 6
cement n./v. 6
cemetery n. 5
census n. 6
cent n. 1
center n. 1
centimeter n. 2
central adj. 2
century n. 2
ceramic adj./n. 6
cereal n. 2
ceremony n. 5
certain adj./pron. 1
certainty n. 5
certificate n./v. 5
certify v. 6
chain n./v. 2
chair n./v. 1
chairperson/chair/chairman/chairwoman n. 6
chalk n./v. 2
challenge n./v. 2
chamber n. 4
champion n. 3
championship n. 4
chance n./v. 1
change n./v. 1
channel n./v. 2
chant n./v. 6
chaos n. 5
chapel n. 5
chapter n. 2
character n. 2
characterize v. 5
charge n./v. 2
charitable adj. 6
charity n. 4
charm n./v. 3
chart n. 2
chase n./v. 2
chat n./v. 3
cheap adj./adv. 1
cheat v./n. 2
check v./n. 1
checkup n. 6
cheek n. 3
cheer v./n. 2
cheerful adj. 3
cheese n. 1
chef n. 5
chemical adj./n. 2
chemist n. 6
chemistry n. 4
cherish v. 4
cherry n./adj. 3
chess n. 2
chest n. 3
chestnut n./adj. 6
chew v./n. 4
chicken n. 1
chief adj./n. 2
child n. 1
childhood n. 2
childish adj. 2
chili n. 6
chill n./v./adj. 3
chilly adj. 3
chimney n. 3
chimpanzee n. 6
chin n. 3
china n. 2
chip n./v. 3
chirp n./v. 6
chocolate n. 1
choice n./adj. 1
choir n. 5
choke v./n. 4
cholesterol n. 6
choose v. 1
chop n./v. 3
chopstick(s) n. 2
chord n. 5
chore n. 5
chorus n. 4
chronic adj. 5
chubby adj. 5
chunk n. 5
cinema n. 3
circle n./v. 1
circuit n. 5
circular adj. 4
circulate v. 4
circulation n. 4
circumstance n. 4
circus n. 3
cite v. 5
citizen n. 3
citizenship n. 5
city n. 1
civic adj. 5
civil adj. 3
civilian adj./n. 4
civilization n. 4
civilize v. 6
claim n./v. 2
clam n. 6
clap v./n. 2
clarify v. 4
clarity n. 5
clash n./v. 4
clasp v./n. 6
class n./v. 1
classic adj./n. 2
classical adj. 2
classify v. 4
classmate n. 2
clause n. 5
claw n./v. 4
clay n. 3
clean adj./v./adv./n. 1
cleaner n. 3
clear adj./v./adv. 1
clearance n. 6
clerk n. 1
clever adj. 2
click v./n. 2
client n. 3
cliff n. 4
climate n. 2
climax n./v. 6
climb v./n. 1
cling v. 5
clinic n. 3
clinical adj. 5
clip n./v. 3
clock n. 1
clockwise adv./adj. 6
clone n./v. 6
close adj./adv./v./n. 1
closet n. 3
closure n. 6
cloth n. 2
clothe v. 3
clothes n. 1
clothing n. 2
cloud n. 1
cloudy adj. 2
clown n./v. 3
club n./v. 1
clue n. 3
clumsy adj. 4
cluster n./v. 5
coach n./v. 3
coal n. 2
coalition n. 6
coarse adj. 4
coast n. 2
coastline n. 6
coat n./v. 1
cockroach/roach n. 2
cocoa n. 2
coconut n. 3
code n./v. 4
coffee n. 1
coffin n. 5
cognitive adj. 5
coherent adj. 5
coin n./v. 2
coincidence n. 5
cola/Coke n. 2
cold adj./n. 1
collapse n./v. 4
collar n. 3
colleague n. 4
collect v. 1
collection n. 3
collective adj./n. 5
collector n. 5
college n. 2
collision n. 6
colloquial adj. 6
colonial adj./n. 5
colony n. 3
color n./v. 1
colorful adj. 3
column n. 3
columnist n. 5
comb n./v. 2
combat n./v. 5
combination n. 4
combine v. 2
come v. 1
comedian n. 5
comedy n. 4
comet n. 6
comfort n./v. 3
comfortable adj. 1
comic(s) adj./n. 2
comma n. 3
command n./v. 2
commander n. 4
comment n./v. 4
commentary n. 5
commentator n. 5
commerce n. 4
commercial adj./n. 2
commission n./v. 5
commit v. 4
commitment n. 5
committee n. 3
commodity n. 5
common adj./n. 1
commonplace adj./n. 6
commonwealth n. 6
communicate v. 3
community n. 4
commute v. 5
commuter n. 5
compact adj./n./v. 5
companion n. 4
company n. 2
comparable adj. 5
comparative adj. 6
compare v. 2
comparison n. 3
compass n./v. 6
compassion n. 5
compatible adj. 5
compel v. 5
compensate v. 5
compensation n. 5
compete v. 3
competence n. 5
competent adj. 5
competition n. 4
competitive adj. 4
competitor n. 4
compile v. 6
complain v. 3
complaint n. 3
complement v./n. 6
complete adj./v. 2
complex adj./n. 2
complexion n. 6
complexity n. 5
compliance n. 5
complicate v. 4
complication n. 5
compliment n./v. 5
comply v. 5
component n./adj. 5
compose v. 4
composer n. 4
composition n. 4
compound n./v./adj. 5
comprehend v. 5
comprise v. 5
compromise n./v. 5
compulsory adj. 5
compute v. 6
computer n. 1
computerize v. 6
comrade n. 6
conceal v. 5
concede v. 5
conceive v. 5
concentrate v. 4
concept n. 4
conception n. 5
concern n./v. 2
concerning prep. 4
concert n. 3
concession n. 6
concise adj. 6
conclude v. 2
conclusion n. 3
concrete adj./n./v. 4
condemn v. 5
condense v. 6
condition n./v. 2
conduct v./n. 5
conductor n. 4
cone n. 3
conference n. 4
confess v. 4
confession n. 5
confidence n. 4
confident adj. 2
confidential adj. 5
confine v. 5
confirm v. 3
conflict n./v. 2
conform v. 5
confront v. 5
confuse v. 3
confusion n. 4
congratulate v. 4
congress n. 4
congressman/congresswoman n. 6
connect v. 3
connection n. 2
conquer v. 4
conquest n. 6
conscience n. 4
conscious adj. 3
consecutive adj. 5
consensus n. 5
consent n./v. 5
consequence n. 4
consequent adj. 4
conservation n. 5
conservative adj./n. 4
conserve v./n. 6
consider v. 2
considerable adj. 3
considerate adj. 5
consist v. 4
consistent adj. 4
consolation n. 6
console n./v. 6
consonant n. 6
conspiracy n. 6
constant adj./n. 3
constitute v. 4
constitution n. 4
constraint n. 5
construct v. 4
construction n. 4
constructive adj. 4
consult v. 4
consultant n. 4
consultation n. 5
consume v. 4
consumer n. 4
consumption n. 5
contact n./v. 2
contagious adj. 5
contain v. 2
container n. 4
contaminate v. 5
contemplate v. 5
contemporary adj./n. 5
contempt n. 5
contend v. 5
content n./adj. 4
content(ment) v./(n.) 4
contention n. 6
contest n./v. 4
contestant n. 6
context n. 4
continent n. 3
continental adj. 5
continual adj. 4
continue v. 2
continuity n. 6
continuous adj. 4
contract n./v. 2
contractor n. 5
contradict v. 6
contrary n./adj. 4
contrast n./v. 4
contribute v. 4
contribution n. 4
control n./v. 2
controller n. 3
controversy n. 5
convene v. 6
convenience n. 4
convenient adj. 1
convention n. 4
conventional adj. 4
conversation n. 2
converse v. 4
conversion n. 5
convert v. 5
convey v. 4
convict v./n. 5
conviction n. 5
convince v. 4
cook v./n. 1
cooker n. 3
cookie n. 1
cool adj./v./n. 1
cooperate v. 4
cooperation n. 4
cooperative adj./n. 4
coordinate v./n./adj. 5
cope v. 4
copper n./adj. 4
copy n./v. 1
copyright n./v. 5
coral n./adj. 6
cord n. 4
core n. 5
corn n. 2
corner n. 1
corporate adj. 5
corporation n. 5
correct adj./v. 1
correlation n. 5
correspond v. 4
corridor n. 5
corrupt adj./v. 5
corruption n. 5
cosmetic adj. 6
cosmetics n. 6
cost n./v. 1
costly adj. 3
costume n. 4
cottage n. 4
cotton n. 3
couch n./v. 1
cough n./v. 3
council n. 4
counsel n./v. 5
counselor n. 5
count v./n. 1
countable adj. 3
counter n./v./adj./adv. 4
counterpart n. 6
country n. 1
countryside n. 2
county n. 3
couple n./v. 2
coupon n. 6
courage n. 2
courageous adj. 4
course n./v. 1
court n. 2
courteous adj. 5
courtesy n. 4
courtyard n. 6
cousin n. 1
cover v./n. 1
coverage n. 5
cow n. 1
coward n. 4
cowardly adj. 6
cowboy n. 2
cozy adj. 6
crab n. 3
crack n./v. 4
crackdown n. 6
cracker n. 6
cradle n./v. 3
craft n. 4
cram v. 6
cramp n./v. 6
crane n./v. 3
crash n./v. 3
crater n./v. 6
crawl v./n. 3
crayon n. 2
cream n./adj. 2
create v. 2
creation n. 4
creative adj. 3
creativity n. 4
creator n. 3
creature n. 3
credibility n. 5
credible adj. 6
credit n./v. 3
creek n. 5
creep v. 4
crew n. 3
cricket n. 3
cripple v./n. 5
crisis n. 2
crispy adj. 3
criterion/criteria n. 5
critic n. 4
critical adj. 4
criticism n. 4
criticize v. 4
crocodile n. 6
crop n./v. 3
cross n./v. 1
crossing n. 6
crow n. 2
crowd n./v. 2
crown n./v. 3
crucial adj. 5
crude adj. 5
cruel adj. 3
cruelty n. 4
cruise n./v. 5
crunchy adj. 4
crush n./v. 4
crutch n. 6
cry v./n. 1
crystal n./adj. 5
cub n. 6
cube n./v. 4
cucumber n. 6
cue n./v. 4
cuisine n. 5
cultivate v. 6
cultural adj. 2
culture n. 2
cumulative adj. 6
cunning adj./n. 4
cup n. 1
cupboard n. 3
curb n./v. 6
cure n./v. 2
curfew n. 6
curiosity n. 4
curious adj. 2
curl n./v. 4
currency n. 5
current adj./n. 2
curriculum n. 5
curry n. 6
curtain n./v. 2
curve n./v. 4
cushion n./v. 4
custody n. 5
custom n. 2
customary adj. 6
customer n. 2
customs n. 5
cut v./n. 1
cute adj. 1
cycle n./v. 2
cynical adj. 6
daily adj./adv./n. 2
dairy n. 3
dam n./v. 3
damage n./v. 2
damp adj./n./v. 4
dance n./v. 1
dancer n. 2
danger n. 2
dangerous adj. 1
dare aux./v. 3
dark adj./n. 1
darling n./adj. 3
dash n./v. 3
data n. 2
database n. 3
date n./v. 1
daughter n. 1
dawn n./v. 3
day n. 1
dazzle v./n. 6
deadline n. 4
deadly adj./adv. 5
deaf adj. 2
deafen v. 6
deal n./v. 1
dealer n. 3
dear adj./n./adv. 1
debate n./v. 2
debris n. 5
debt n. 2
debut n. 5
decade n. 3
decay n./v. 5
deceive v. 5
decent adj. 5
decide v. 1
decision n. 2
decisive adj. 6
deck n. 3
declaration n. 5
declare v. 4
decline n./v. 5
decorate v. 3
decoration n. 4
decrease v./n. 3
dedicate v. 5
dedication n. 6
deduct v. 6
deed n. 3
deem v. 6
deep adj./adv. 1
deepen v. 3
deer n. 2
default n./v. 6
defeat n./v. 4
defect n./v. 6
defend v. 4
defendant n. 5
defense n. 4
defensible adj. 4
defensive adj. 4
defiance n. 6
deficit n. 5
define v. 1
definite adj. 4
definition n. 3
definitive adj. 6
defy v. 5
degree n. 2
delay n./v. 2
delegate n./v. 5
delegation n. 5
deliberate adj./v. 5
delicate adj. 4
delicious adj. 2
delight n./v. 4
delightful adj. 4
deliver v. 2
delivery n. 2
demand n./v. 4
democracy n. 3
democratic adj. 3
demonstrate v. 4
denial n. 5
dense adj. 4
density n. 5
dental adj. 6
dentist n. 2
deny v. 2
depart v. 4
department n. 2
departure n. 4
depend v. 2
dependent adj./n. 4
depict v. 5
deplete v. 6
deploy v. 5
deposit n./v. 3
depress v. 5
depression n. 4
deprive v. 6
depth n. 2
deputy n. 5
derive v. 5
descend v. 5
descent n. 6
describe v. 2
description n. 2
descriptive adj. 5
desert n./v. 2
deserve v. 4
design n./v. 2
designer n. 3
desirable adj. 3
desire n./v. 3
desk n. 1
despair n./v. 5
desperate adj. 4
despise v. 6
despite prep. 4
dessert n. 3
destination n. 5
destined adj. 6
destiny n. 5
destructive adj. 5
detach v. 6
detail n./v. 2
detain v. 6
detect v. 3
detective n./adj. 4
detention n. 6
deter v. 6
detergent n. 6
determine v. 3
develop(ment) v./(n.) 2
device n. 4
devise v. 4
devote v. 4
devotion n. 5
devour v. 6
dew n. 4
diabetes n. 6
diagnose v. 5
diagnosis n. 5
diagram n./v. 4
dial n./v. 2
dialect n. 5
dialogue n. 2
diameter n. 5
diamond n. 2
diaper n. 5
diary n. 2
dictate v. 6
dictation n. 6
dictator n. 6
dictatorship n. 6
dictionary n. 1
diesel n. 6
diet n./v. 2
differ v. 4
difference n. 2
different adj. 1
difficult adj. 1
difficulty n. 2
dig v./n. 1
digest n./v. 4
digestion n. 5
digital adj. 4
dignity n. 4
dilemma n. 5
diligence n. 4
diligent adj. 4
dim adj./v. 3
dime n. 3
dimension n. 5
diminish v. 5
dine v. 3
dinner n. 1
dinosaur n. 3
dip v./n. 3
diploma n. 4
diplomacy n. 6
diplomat n. 4
diplomatic adj. 5
direct adj./v./adv. 2
direction n. 2
directive n. 6
director n. 2
directory n. 5
dirt n. 3
dirty adj./v. 1
disability n. 4
disable v. 6
disadvantage n./v. 4
disagree(ment) v./(n.) 2
disappear v. 2
disappoint(ment) v./(n.) 4
disapprove v. 5
disaster n. 4
disastrous adj. 6
disbelief n. 6
discard v./n. 6
discharge n./v. 6
disciple n. 6
disciplinary adj. 6
discipline n./v. 4
disclose v. 5
disclosure n. 6
discomfort n./v. 6
disconnect v. 5
discount n./v. 3
discourage(ment) v./(n.) 4
discourse n. 5
discover v. 2
discovery n. 2
discreet adj. 6
discuss v. 2
discussion n. 2
disease n. 2
disgrace n./v. 6
disguise v./n. 4
disgust n./v. 4
dish n./v. 1
dishonest adj. 3
disk/disc n. 3
dislike v./n. 3
dismay n./v. 6
dismiss v. 4
disorder n./v. 4
dispensable adj. 6
dispense v. 6
display n./v. 2
disposable adj./n. 6
disposal n. 6
dispose v. 6
dispute n./v. 4
disrupt v. 5
dissent n. 6
dissolve v. 5
distance n. 2
distant adj. 2
distinct adj. 4
distinction n. 5
distinctive adj. 5
distinguish v. 4
distract v. 5
distraction n. 6
distress n./v. 6
distribute v. 4
distribution n. 4
district n. 4
disturb v. 4
disturbance n. 6
ditch n./v. 3
dive n./v. 3
diverse adj. 4
diversify v. 6
diversion n. 6
diversity n. 4
divert v. 6
divide v./n. 2
dividend n. 6
divine adj. 4
division n. 2
divorce n./v. 4
dizzy adj. 3
do aux./v. 1
dock n./v. 3
doctor/doc n. 1
doctrine n. 5
document n./v. 5
documentary n./adj. 5
dodge v./n. 4
dog n. 1
doll n. 1
dollar n. 1
dolphin n. 3
domain n. 5
dome n./v. 5
domestic adj. 2
dominant adj. 4
dominate v. 4
donate v. 5
donation n. 5
donkey n. 3
donor n. 5
doom n./v. 6
door n. 1
doorway n. 5
dormitory/dorm n. 6
dose n./v. 3
dot n./v. 2
double adj./v./n./adv. 2
doubt n./v. 2
doubtful adj. 3
dough n. 5
doughnut n. 3
dove n. 2
down adv./prep./adj./n./v. 1
download v. 2
downstairs adv./n./adj. 2
downtown adj./adv./n. 3
downward adj. 6
downward/downwards adv. 6
doze v./n. 6
dozen n. 1
draft n./v. 4
drag v./n. 3
dragon n. 2
dragonfly n. 3
drain v./n. 3
drama n. 2
dramatic adj. 3
drastic adj. 6
draught n. 6
draw v./n. 1
drawer n. 2
drawing n. 2
dread n./v. 4
dreadful adj. 5
dream n./v. 1
dress n./v. 1
dresser n. 6
dressing n. 6
drift v./n. 4
drill n./v. 4
drink v./n. 1
drip n./v. 3
drive v./n. 1
driver n. 1
driveway n. 5
drop v./n. 1
drought n. 5
drown v. 3
drowsy adj. 4
drugstore n. 3
drum n./v. 1
dry adj./v. 1
dryer n. 2
dual adj. 6
dubious adj. 6
duck n./v. 1
due adj./adv./n. 2
dull adj./v. 2
dump v./n. 3
dumpling n. 3
durable adj. 4
duration n. 6
during prep. 1
dusk n. 6
dust n./v. 3
dusty adj. 4
duty n. 2
dwarf n./v. 6
dwell v. 6
dwelling n. 6
dye n./v. 4
dynamic adj. 4
dynasty n. 4
each pron./adj./adv. 1
eager adj. 3
eagle n. 2
ear n. 1
early adj./adv. 1
earn v. 2
earnest adj./n. 4
earphone n. 4
earring(s) n. 2
earth n. 1
earthquake n. 2
ease n./v. 2
east n./adj./adv. 1
eastern adj. 2
easy adj. 1
eat v. 1
eccentric adj./n. 6
echo n./v. 3
eclipse n./v. 6
ecological adj. 5
ecology n. 5
economic adj. 4
economical adj. 4
economics n. 4
economist n. 4
economy n. 4
ecosystem n. 5
edge n./v. 2
edible adj. 6
edit v. 3
edition n. 2
editor n. 3
editorial adj./n. 6
educate v. 3
education n. 2
educational adj. 3
effect n./v. 2
effective adj. 2
efficiency n. 4
efficient adj. 3
effort n. 2
egg n. 1
ego n. 5
either adv./pron./adj./conj. 1
elaborate adj./v. 5
elastic adj./n. 4
elbow n./v. 3
elder n./adj. 2
elderly adj. 3
elect v./adj. 3
election n. 3
electric adj. 2
electrical adj. 2
electrician n. 6
electricity n. 3
electronic adj. 3
electronics n. 4
elegant adj. 4
element n. 3
elementary adj. 4
elephant n. 1
elevate v. 6
elevator n. 3
eligible adj. 5
eliminate v. 4
eloquent adj. 5
else adv. 1
elsewhere adv. 4
email n./v. 1
embarrass(ment) v./(n.) 4
embassy n. 4
embrace v./n. 5
emerge v. 4
emergency n. 3
emigrant n. 6
emigrate v. 6
emigration n. 6
emission n. 5
emotion n. 2
emotional adj. 3
emperor n. 3
emphasis n. 4
emphasize v. 2
empire n. 4
employ(ment) v./(n.) 2
employee n. 2
employer n. 2
empty adj./v. 2
enable v. 3
enclose v. 4
encounter n./v. 4
encourage(ment) v./(n.) 2
encyclopedia n. 6
end n./v. 1
endanger v. 4
endeavor n./v. 6
ending n. 2
endorse(ment) v./(n.) 5
endowment n. 6
endurance n. 6
endure v. 4
energetic adj. 3
energy n. 2
enforce(ment) v./(n.) 4
engage(ment) v./(n.) 3
engine n. 2
engineer n. 1
engineering n. 4
enhance(ment) v./(n.) 6
enjoy(ment) v./(n.) 1
enjoyable adj. 3
enlarge(ment) v./(n.) 4
enlighten(ment) v./(n.) 6
enormous adj. 4
enough adv./adj./n. 1
enrich(ment) v./(n.) 6
enroll(ment) v./(n.) 6
ensure v. 4
enter v. 1
enterprise n. 5
entertain(ment) v./(n.) 4
enthusiasm n. 4
enthusiastic adj. 5
entire adj. 2
entitle v. 5
entity n. 5
entrance n. 2
entrepreneur n. 5
entry n. 3
envelope n. 1
envious adj. 5
environment n. 2
envision v. 5
envy n./v. 3
epidemic n./adj. 5
episode n. 5
equal adj./v./n. 2
equality n. 4
equalize v. 6
equate v. 6
equation n. 5
equip(ment) v./(n.) 4
equity n. 5
equivalent n./adj. 5
era n. 4
erase v. 3
eraser n. 1
erect v./adj. 5
errand n. 5
error n. 1
erupt v. 5
escalator n. 5
escape v./n. 2
escort n./v. 6
especially adv. 2
essay n. 2
essence n. 5
essential adj./n. 4
establish(ment) v./(n.) 4
estate n. 5
esteem n./v. 6
estimate n./v. 4
eternal adj. 5
eternity n. 6
ethic(s) n. 5
ethical adj. 5
ethnic adj./n. 4
evacuate v. 6
evaluate v. 4
evaluation n. 4
eve n. 2
even adv./adj./v. 1
evening n. 1
event n. 2
eventual adj. 4
ever adv. 1
evergreen adj./n. 6
every adj. 1
everyone/everybody pron. 1
everything pron. 1
evidence n./v. 4
evident adj. 4
evoke v. 6
evolution n. 5
evolve v. 5
exact adj. 2
exaggerate v. 4
exaggeration n. 5
examination/exam n. 2
examine v. 2
examinee n. 6
examiner n. 6
example n. 1
exceed v. 5
excel v. 6
excellence n. 3
excellent adj. 1
except prep./conj. 1
exception n. 4
exceptional adj. 5
excerpt n./v. 6
excess adj./n. 6
excessive adj. 5
exchange n./v. 3
excite(ment) v./(n.) 2
excited adj. 1
exciting adj. 1
exclaim v. 5
exclude v. 5
exclusion n. 6
exclusive adj. 5
excuse v./n. 2
executive n./adj. 5
exempt adj. 6
exercise n./v. 1
exert v. 6
exhaust n./v. 4
exhibit n./v. 4
exhibition n. 3
exile n./v. 5
exist v. 2
existence n. 2
exit n./v. 2
exotic adj./n. 5
expand v. 4
expansion n. 4
expect v. 1
expectation n. 3
expedition n. 5
expenditure n. 6
expense n. 2
expensive adj. 1
experience n./v. 1
experiment n./v. 3
experimental adj. 4
expert n./adj. 2
expertise n. 5
expiration n. 6
expire v. 6
explain v. 1
explanation n. 4
explicit adj. 5
explode v. 3
exploit v./n. 5
exploration n. 5
explore v. 3
explosion n. 4
explosive adj./n. 4
export n./v. 3
expose v. 4
exposure n. 4
express v./adj./adv./n. 2
expression n. 2
expressive adj. 3
extend v. 4
extension n. 5
extensive adj. 5
extent n. 4
exterior n./adj. 5
external adj./n. 5
extinct adj. 5
extra adj./adv./n. 2
extract n./v. 6
extreme adj./n. 3
eye n. 1
eyebrow/brow n. 2
eyelash/lash n. 6
eyelid n. 6
eyesight n. 6
fable n. 6
fabric n. 5
fabulous adj. 5
face n./v. 1
facial adj. 4
facilitate v. 5
facility n. 4
fact n. 1
faction n. 6
factor n. 2
factory n. 1
faculty n. 5
fade v. 3
Fahrenheit n. 6
fail v./n. 1
failure n. 2
faint adj./v./n. 3
fair adj./n./adv. 2
fairly adv. 3
fairy n./adj. 3
faith n. 3
faithful adj. 4
fake adj./v./n. 3
fall n./v. 1
false adj. 2
falter v. 6
fame n. 4
familiar adj. 3
familiarity n. 6
family n. 1
famous adj. 1
fan n./v. 1
fancy adj./n./v. 3
fantastic adj. 4
fantasy n. 4
far adv./adj. 1
fare n. 3
farewell n. 4
farm n./v. 1
farmer n. 1
farther adv./adj. 3
fascinate v. 5
fascination n. 6
fashion n./v. 2
fashionable adj. 3
fast adv./adj. 1
fasten v. 4
fatal adj. 4
fate n. 2
father n. 1
fatigue n./v. 5
faucet n. 3
fault n./v. 2
favor n./v. 2
favorable adj. 4
favorite adj./n. 2
fax n./v. 4
fear n./v. 2
fearful adj. 3
feasible adj. 6
feast n./v. 4
feather n. 3
feature n./v. 2
federal adj. 5
fee n. 2
feeble adj. 6
feed v./n. 1
feedback n. 4
feel v./n. 1
feeling n. 2
fellow n. 2
female adj./n. 2
feminine adj./n. 6
fence n. 3
ferry n./v. 4
fertile adj. 4
fertility n. 6
fertilizer n. 6
festival n. 1
fetch v./n. 4
fever n. 2
few adj./pron. 1
fiancé/fiance n. 6
fiber n. 5
fiction n. 4
field n. 2
fierce adj. 4
fighter n. 3
figure n./v. 2
file n./v. 1
fill v./n. 1
filter n./v. 5
fin n. 6
final adj./n. 2
finally adv. 1
finance n./v. 4
financial adj. 4
find v./n. 1
fine adj./adv./v./n. 1
finger n./v. 1
finish v./n. 1
finite adj. 6
fire n./v. 1
firecracker n. 6
fireman/firewoman n. 2
fireplace n. 4
fireproof adj. 6
firework n. 3
firm n./adj./v./adv. 2
first n./adv./adj. 1
fiscal adj. 5
fish n./v. 1
fisherman n. 2
fishery n. 6
fist n./v. 3
fit v./adj./n./adv. 2
fix v./n. 2
flag n. 2
flake n./v. 6
flame n./v. 3
flash n./v. 3
flashlight n. 3
flat adj./adv./n. 2
flatter v. 4
flavor n./v. 3
flaw n./v. 6
flea n. 4
flee v. 4
fleet n. 5
flesh n. 3
flexibility n. 5
flexible adj. 4
flight n. 2
flip v./n. 5
float v./n. 3
flock n./v. 3
flood n./v. 3
floor n./v. 1
flour n. 3
flourish v./n. 6
flow n./v. 2
flower n./v. 1
flu n. 2
fluency n. 5
fluent adj. 4
fluid n./adj. 5
flunk v./n. 6
flush v./n. 4
flute n. 3
fly v./n. 1
foam n./v. 4
focus n./v. 2
foe n. 6
fog n./v. 2
foggy adj. 3
fold v./n. 3
folk n. 2
folklore n. 6
follow v. 1
follower n. 3
following adj./prep./n. 2
fond adj. 3
food n. 1
foolish adj. 2
foot n./v. 1
football n. 2
for prep./conj. 1
forbid v. 4
force n./v. 2
forecast n./v. 4
foreign adj. 1
foreigner n. 1
forest n. 2
forever adv. 3
forge v. 5
forget v. 1
forgive v. 2
fork n. 1
form n./v. 2
formal adj. 2
format n./v. 5
formation n. 4
former adj. 2
formidable adj. 6
formula n. 4
formulate v. 6
forsake v. 6
fort n. 4
forth adv. 2
forthcoming adj. 6
fortify v. 6
fortunate adj. 4
fortune n. 3
forum n. 5
forward adj./n./v. 2
forward/forwards adv. 2
fossil n./adj. 4
foster adj./v. 5
foul adj./n./v./adv. 5
found v. 2
foundation n. 4
founder n. 4
fountain n. 3
fowl n. 6
fox n. 2
fraction n. 5
fracture n./v. 6
fragile adj. 4
fragment n./v. 5
fragrance n. 6
fragrant adj. 6
frame n./v. 4
framework n. 5
franchise n. 5
frank adj. 3
frantic adj. 6
fraud n. 5
free adj./v./adv. 1
freedom n. 2
freeway n. 6
freeze v./n. 3
freezer n. 3
freight n./v. 5
frequency n. 4
frequent adj./v. 3
fresh adj. 1
freshman n. 4
friction n. 6
friend n. 1
friendly adj. 1
friendship n. 2
fries n. 2
fright n. 3
frighten v. 3
frog n. 1
from prep. 1
front adj./n. 1
frontier n. 5
frost n./v. 4
frown n./v. 4
fruit n. 1
frustrate v. 4
frustration n. 4
fry v./n. 2
fuel n./v. 3
fulfill(ment) v./(n.) 4
full adj. 1
fume v./n. 6
fun n. 1
function n./v. 2
functional adj. 4
fund n./v. 3
fundamental adj./n. 4
funny adj. 1
fur n. 3
furious adj. 4
furnish v. 4
furniture n. 2
further adv./adj./v. 2
furthermore adv. 4
fury n. 6
fuse n./v. 6
fuss n./v. 6
future n./adj. 1
gain v./n. 2
galaxy n. 5
gallery n. 4
gallon n. 3
gallop n./v. 6
game n. 1
gang n./v. 3
gangster n. 6
gap n. 3
garage n. 3
garbage n. 2
garden n./v. 1
gardener n. 2
garlic n. 2
garment n. 6
gasoline/gas n. 3
gasp n./v. 5
gate n. 1
gather v. 2
gathering n. 5
gauge n./v. 6
gay adj./n. 6
gaze n./v. 4
gear n./v. 4
gender n. 4
gene n. 4
general adj./n. 2
generate v. 5
generation n. 4
generator n. 5
generosity n. 4
generous adj. 2
genetic adj. 5
genetics n. 5
genius n. 4
genre n. 5
gentle adj. 2
gentleman n. 2
genuine adj. 4
geographical adj. 6
geography n. 3
geometry n. 6
germ n. 4
gesture n./v. 3
get v. 1
giant adj./n. 1
gift n. 1
gifted adj. 4
gigantic adj. 4
giggle n./v. 4
ginger n. 4
giraffe n. 2
girl n. 1
give v. 1
glacier n. 6
glad adj. 1
glamorous adj. 6
glamour n. 6
glance n./v. 3
glare n./v. 5
glass n. 1
glasses n. 1
gleam n./v. 6
glide v./n. 6
glimpse n./v. 4
glitter n./v. 6
global adj. 3
globe n. 4
gloom n./v. 6
gloomy adj. 5
glorious adj. 4
glory n. 3
glove(s) n. 1
glow n./v. 3
glue n./v. 2
go v./n. 1
goal n. 2
goalkeeper n. 6
goat n. 2
god/goddess n. 1
gold n./adj. 2
golden adj. 2
golf n./v. 3
good adj./adv./n. 1
goodbye n. 1
goods n. 4
goodwill n. 6
goose n. 2
gorgeous adj. 5
gorilla n. 6
gospel n. 6
gossip n./v. 3
govern v. 2
government n. 2
governor n. 3
gown n. 4
grab v./n. 3
grace n./v. 4
graceful adj. 4
gracious adj. 4
grade n./v. 1
gradual adj. 2
graduate n./v. 3
graduation n. 4
grain n. 2
gram n. 2
grammar n. 4
grammatical adj. 4
grand adj. 2
grandfather n. 1
grandmother n. 1
grant n./v. 5
grape n. 2
grapefruit n. 6
graph n./v. 4
graphic adj./n. 5
grasp v./n. 3
grass n. 1
grasshopper n. 3
grassy adj. 3
grateful adj. 4
gratitude n. 4
gravity n. 5
gray adj./n./v. 1
graze v. 6
grease n./v. 6
greasy adj. 4
great adj./n. 1
greed n. 5
greedy adj. 3
green adj./n./v. 1
greenhouse n. 3
greet v. 2
greeting(s) n. 4
grief n. 4
grieve v. 5
grill n./v. 5
grim adj. 5
grin n./v. 3
grind v./n. 4
grip n./v. 5
groan n./v. 6
grocery n. 3
gross adj./v./n. 5
ground n./v. 1
group n./v. 1
grow v. 1
growl n./v. 6
growth n. 2
grumble v./n. 6
guarantee v./n. 4
guard n./v. 2
guardian n. 4
guava n. 2
guess v./n. 1
guest n. 2
guidance n. 3
guide n./v. 2
guideline n. 5
guilt n. 4
guilty adj. 4
guitar n. 1
gulf n. 4
gum n. 3
gut n./v. 5
guy n. 1
gymnasium/gym n. 2
habit n. 1
habitat n. 5
habitual adj. 4
hacker n. 6
hail n./v. 6
hair n. 1
haircut n. 2
hairdresser n. 3
half n./adv./adj. 1
hall n. 2
hallway n. 3
halt n./v. 4
hamburger/burger n. 2
hammer n./v. 3
hamper v. 6
hand n./v. 1
handful n. 3
handicap n./v. 6
handicraft n. 6
handkerchief n. 3
handle v./n. 2
handsome adj. 2
handwriting n. 4
handy adj. 3
hang v. 1
hanger n. 3
happen v. 1
happy adj. 1
harass(ment) v./(n.) 6
harbor n./v. 3
hard adj./adv. 1
harden v. 6
hardly adv. 2
hardship n. 4
hardware n. 4
harm n./v. 3
harmful adj. 3
harmonica n. 6
harmony n. 4
harness n./v. 6
harsh adj. 4
harvest n./v. 3
haste n. 4
hasten v. 4
hasty adj. 3
hat n. 1
hatch n./v. 3
hateful adj. 3
haul v./n. 5
haunt v./n. 6
have aux./v. 1
hawk n. 4
hay n. 3
hazard n./v. 5
he (him, his, himself) pron. 1
head n./v. 1
headache n. 1
headline n./v. 3
headphone(s) n. 6
headquarters n. 3
heal v. 3
health n. 1
healthful adj. 6
healthy adj. 1
heap n./v. 3
hear v. 1
heart n. 1
hearty adj. 6
heat n./v. 1
heater n. 3
heaven n. 2
heavy adj. 1
hedge n./v. 6
heel n./v. 3
height n. 1
heighten v. 6
heir n. 5
helicopter n. 4
hello n. 1
helmet n. 3
help v./n. 1
helpful adj. 1
hemisphere n. 6
hen n. 1
hence adv. 5
herb n. 5
herd n./v. 4
here adv./n. 1
heritage n. 5
hero/heroine n. 2
heroic adj./n. 6
hesitate v. 3
hesitation n. 4
heterosexual adj./n. 6
hide v. 1
hierarchy n. 6
high adj./adv./n. 1
highlight v./n. 5
highly adv. 2
highway n. 2
hijack v./n. 6
hike n./v. 2
hill n. 1
hint n./v. 3
hip n. 2
hippopotamus/hippo n. 2
hire v./n. 3
historian n. 3
historic adj. 3
historical adj. 2
history n. 1
hit v./n. 1
hive n. 4
hoarse adj. 6
hobby n. 1
hockey n. 5
hold v./n. 1
holder n. 3
hole n. 2
holiday n. 1
hollow adj./n./v. 3
home n./adv./v./adj. 1
homeland n. 4
homesick adj. 3
hometown n. 3
homework n. 1
homosexual adj./n. 6
honest adj. 1
honesty n. 3
honey n. 1
honeymoon n./v. 4
honor n./v. 3
honorable adj. 5
honorary adj. 6
hook n./v. 4
hop v./n. 2
hope v./n. 1
hopeful adj. 3
horizon n. 4
horizontal adj./n. 5
hormone n. 5
horn n. 3
horrible adj. 3
horrify v. 4
horror n. 3
horse n. 1
hose n./v. 4
hospitable adj. 6
hospital n. 1
hospitality n. 6
hospitalize v. 6
host/hostess n. 2
hostel n. 6
hostile adj. 5
hostility n. 5
hot adj. 1
hotel n. 1
hour n. 1
hourly adj./adv. 3
house n./v. 1
household n. 4
housekeeper n. 3
housewife n. 1
housework n. 4
housing n. 5
hover v./n. 6
how adv. 1
however adv. 1
howl n./v. 5
hug n./v. 3
huge adj. 2
hum v. 3
human adj./n. 2
humanity n. 4
humble adj. 2
humid adj. 3
humidity n. 4
humiliate v. 6
humor n. 3
humorous adj. 3
hunch n./v. 6
hundred n./adj. 1
hunger n. 3
hungry adj. 1
hunt v./n. 2
hunter n. 2
hurdle n./v. 6
hurricane n. 4
hurry v./n. 2
hurt v./n. 1
husband n. 1
hush n./v. 4
hut n. 3
hybrid adj./n. 6
hydrogen n. 4
hygiene n. 6
hypocrite n. 6
hypothesis n. 5
I (me, my, mine, myself) pron. 1
ice n. 1
iceberg n. 6
icon n. 5
icy adj. 3
idea n. 1
ideal adj./n. 2
identical adj. 4
identify v. 4
identity n. 2
ideology n. 5
idiom n. 4
idle adj./v. 4
idol n. 4
if conj. 1
ignorance n. 4
ignorant adj. 4
ignore v. 2
ill adj./adv./n. 2
illuminate v. 6
illusion n. 5
illustrate v. 4
illustration n. 4
image n. 2
imaginary adj. 4
imagination n. 3
imaginative adj. 4
imagine v. 2
imitate v. 4
imitation n. 4
immediate adj. 3
immense adj. 5
immigrate v. 4
immigration n. 4
imminent adj. 6
immune adj. 5
impact n./v. 4
imperative adj./n. 6
imperial adj. 6
implement v./n. 5
implication n. 5
implicit adj. 6
imply v. 4
import n./v. 3
importance n. 2
important adj. 1
impose v. 4
imposing adj. 6
impress v. 3
impression n. 4
impressive adj. 2
imprison(ment) v./(n.) 6
improve(ment) v./(n.) 2
impulse n. 5
in prep./adv./adj. 1
incentive n./adj. 5
inch n. 1
incident n. 4
incline v./n. 6
include v. 2
including prep. 4
inclusive adj. 6
income n. 2
incorporate v. 5
increase v./n. 2
incredible adj. 4
incur v. 6
indeed adv. 2
independence n. 2
independent adj. 2
index n./v. 5
indicate v. 2
indication n. 4
indifference n. 6
indifferent adj. 5
indigenous adj. 5
indignant adj. 6
individual adj./n. 2
indoor adj. 3
indoors adv. 3
induce v. 6
indulge v. 5
industrial adj. 3
industry n. 2
inevitable adj. 5
infant n. 4
infect v. 5
infection n. 4
infectious adj. 6
infer v. 6
inferior adj./n. 3
infinite adj. 5
inflation n. 4
inflict v. 6
influence n./v. 2
influential adj. 4
inform v. 3
information n. 3
informative adj. 4
ingredient n. 4
inhabit v. 6
inhabitant n. 6
inherent adj. 5
inherit v. 5
initial adj./n./v. 4
initiate v./adj./n. 5
initiative n./adj. 5
inject v. 5
injection n. 5
injure v. 4
injury n. 3
injustice n. 6
ink n./v. 2
inland adj./adv./n. 6
inn n. 3
inner adj. 3
inning n. 5
innocence n. 4
innocent adj. 3
innovation n. 5
innovative adj. 5
innumerable adj. 6
input n./v. 4
inquire v. 6
inquiry n. 5
insect n. 1
insert v./n. 4
inside prep./adv./n./adj. 1
insight n. 5
insist v. 2
insistence n. 6
inspect v. 3
inspection n. 4
inspector n. 3
inspiration n. 4
inspire v. 4
install v. 4
installation n. 5
instance n. 2
instant adj./n. 2
instead adv. 2
instinct n. 4
instinctive adj. 6
institute n./v. 5
institution n. 5
instruct v. 4
instruction n. 2
instructor n. 4
instrument n. 2
insult n./v. 4
insurance n. 4
intact adj. 5
intake n. 6
integrate v. 5
integration n. 5
integrity n. 5
intellect n. 6
intellectual adj./n. 4
intelligence n. 4
intelligent adj. 3
intend v. 4
intense adj. 4
intensify v. 5
intensity n. 4
intensive adj. 4
intent n./adj. 5
intention n. 4
interact v. 4
interaction n. 4
interest n./v. 1
interested adj. 1
interesting adj. 1
interfere v. 4
interference n. 5
interior adj./n. 5
intermediate adj./n./v. 4
internal adj. 2
Internet/internet n. 2
interpret v. 4
interpreter n. 6
interrupt v. 3
interruption n. 4
intersection n. 6
interval n. 5
intervene v. 6
intervention n. 5
interview n./v. 1
intimacy n. 6
intimate adj./n. 4
intimidate v. 6
into prep. 1
intonation n. 6
intrigue n./v. 6
introduce v. 2
introduction n. 2
intrude v. 6
intruder n. 6
intuition n. 4
invade v. 4
invaluable adj. 6
invariably adv. 6
invasion n. 4
invent v. 3
invention n. 4
inventor n. 3
inventory n./v. 6
invest(ment) v./(n.) 4
investigate v. 3
investigator n. 5
invitation n. 3
invite v. 1
involve(ment) v./(n.) 4
iron n./v./adj. 2
ironic adj. 6
irony n. 5
irritable adj. 6
irritate v. 6
island n. 1
isle n. 6
isolate v. 4
isolation n. 4
issue n./v. 4
it (its, itself) pron. 1
itch n./v. 6
item n. 1
ivory n./adj. 3
ivy n. 6
jacket n. 1
jade n. 6
jam n./v. 2
janitor n. 6
jar n. 3
jasmine n. 6
jaw n. 3
jazz n. 3
jealous adj. 3
jealousy n. 4
jeans n. 1
jeep n. 3
jelly n. 3
jet n./v. 3
jewel n. 3
jewelry n. 3
jingle n./v. 6
job n. 1
jockey n./v. 6
jog v./n. 2
join v./n. 1
joint adj./n. 2
joke n./v. 1
jolly adj./adv./v./n. 6
journal n. 2
journalism n. 5
journalist n. 5
journey n./v. 3
joy n. 1
joyful adj. 3
joyous adj. 6
judge n./v. 2
judgment/judgement n. 2
judicial adj. 5
jug n./v. 5
juice n. 1
juicy adj. 3
jump v./n. 1
junction n. 6
jungle n. 3
junior adj./n. 3
junk n./v. 3
jury n. 5
just adv./adj. 1
justice n. 2
justify v. 5
juvenile adj./n. 5
kangaroo n. 3
keen adj. 4
keep v./n. 1
keeper n. 2
ketchup n. 2
kettle n. 4
key adj./n./v. 1
keyboard n. 3
kick v./n. 1
kid n./v. 1
kidnap v. 5
kidney n. 3
kilogram n. 2
kilometer n. 3
kin n./adj. 6
kind adj./n. 1
kindergarten n. 3
kindle v. 6
king n. 1
kingdom n. 3
kit n. 3
kitchen n. 1
kite n. 1
knee n./v. 1
kneel v. 4
knight n. 3
knit v./n. 3
knob n. 4
knock v./n. 1
knot n./v. 3
know v. 1
knowledge n. 1
koala n. 3
label n./v. 3
labor n./v. 4
laboratory/lab n. 4
lace n./v. 3
lack n./v. 2
lad n. 6
ladder n. 3
lady n. 2
ladybug n. 2
lag n./v. 4
lake n. 1
lamb n./v. 2
lamp n. 1
land n./v. 1
landlady n. 6
landlord n. 5
landmark n. 4
landscape n./v. 4
landslide n. 6
lane n. 2
language n. 1
lantern n. 2
lap n. 2
large adj. 1
largely adv. 4
laser n. 5
last n./v./adv./adj. 1
late adj./adv. 1
lately adv. 3
later adv. 1
latest adj. 2
latitude n. 6
latter adj. 2
laugh v./n. 1
laughter n. 3
launch v./n. 4
laundry n. 3
lavish adj. 6
law n. 2
lawful adj. 4
lawmaker n. 5
lawn n. 3
lawsuit n. 5
lawyer n. 1
lay v. 2
layer n./v. 5
layman n. 6
layout n. 6
lazy adj. 1
lead v./n. 1
leader n. 1
leadership n. 2
leaf n. 2
league n./v. 5
leak n./v. 3
lean v./adj. 4
leap n./v. 3
learn v. 1
learned adj. 4
learning n. 3
lease n. 6
least adv./pron./adj. 1
leather n. 3
leave v./n. 1
lecture n./v. 4
lecturer n. 4
left adj./n./adv. 1
leg n. 1
legacy n. 5
legal adj. 2
legend n. 4
legendary adj. 5
legislation n. 5
legislative adj. 5
legislator n. 6
legitimate adj./v. 5
leisure n. 3
leisurely adj./adv. 4
lemon n. 1
lemonade n. 3
lend v. 2
length n. 2
lengthen v. 4
lengthy adj. 6
lens n. 2
leopard n. 3
lesbian adj. 6
less pron./adv./adj./prep. 1
lessen v. 6
lesson n. 1
lest conj. 5
let v. 1
lethal adj. 6
letter n. 1
lettuce n. 3
level n./adj. 1
liability n. 5
liable adj. 6
liar n. 4
liberal adj. 2
liberate v. 6
liberation n. 6
liberty n. 3
librarian n. 4
library n. 1
license n./v. 4
lick v./n. 3
lid n. 2
lie v./n. 1
lieutenant n. 6
life n. 1
lifeguard n. 4
lifelong adj. 6
lifetime n. 3
lift v./n. 2
light n./adj./v./adv. 1
lighten v. 6
lighthouse n. 3
lightning n. 3
like prep./v./n. 1
likelihood n. 5
likely adj./adv. 2
likewise adv. 5
lily n. 3
limb n. 3
limit n./v. 2
limitation n. 4
limp n./v. 6
line n./v. 1
linen n. 4
liner n. 6
linger v. 6
lining n. 6
link n./v. 2
lion n. 1
lip n. 1
lipstick n. 4
liquid n. 2
list n./v. 1
listen v. 1
listener n. 2
liter n. 6
literacy n. 6
literal adj. 6
literary adj. 4
literate adj./n. 6
literature n. 4
litter n./v. 3
little adj./adv./n. 1
live v./adj. 1
lively adj. 3
liver n. 2
livestock n. 6
lizard n. 6
load n./v. 2
loaf n. 3
loan n./v. 4
lobby n. 3
lobster n. 4
local adj./n. 2
locate v. 3
location n. 3
lock n./v. 3
locker n. 6
lodge n./v. 6
lofty adj. 6
log n./v. 3
logic n. 4
logical adj. 4
logo n. 6
lollipop n. 3
lone adj. 2
lonely adj. 1
lonesome adj. 6
long adj./adv./v. 1
longevity n. 6
longitude n. 6
look v./n. 1
loop n. 5
loose adj. 3
loosen v. 4
lord n. 3
lose v. 1
loss n. 2
lot n. 1
lotion n. 6
lotus n. 6
loud adv./adj. 1
loudspeaker n. 6
lounge n./v. 5
lousy adj. 4
love n./v. 1
lovely adj. 1
low adj./adv./n. 1
lower v. 2
loyal adj. 4
loyalty n. 4
luck n. 2
lucky adj. 1
lucrative adj. 6
luggage n. 3
lullaby n. 6
lump n./v. 5
lunar adj. 6
lunch n./v. 1
lung n. 3
lure n./v. 6
lush adj. 6
luxurious adj. 4
luxury n. 4
machine n./v. 1
machinery n. 4
mad adj. 1
madam/ma’am n. 6
magazine n. 2
magic adj./n. 1
magical adj. 3
magician n. 3
magnet n. 3
magnetic adj. 4
magnificent adj. 4
magnify v. 6
maid n. 3
maiden adj./n. 6
mail n./v. 1
main adj./n. 1
mainland n. 6
mainstream n. 5
maintain v. 2
maintenance n. 5
majestic adj. 6
majesty n. 6
major adj./n./v. 2
majority n. 3
make v. 1
makeup n. 4
male adj./n. 2
mall n. 3
mammal n. 5
man n./v. 1
manage(ment) v./(n.) 2
manager n. 2
mandate n. 5
mango n. 2
manifest v./adj. 5
manipulate v. 5
mankind/humankind n. 3
manner n. 2
mansion n. 5
manual n./adj. 4
manufacture n./v. 4
manufacturer n. 4
manuscript n. 6
many adj./pron. 1
map n./v. 1
maple n. 6
mar v. 6
marathon n. 4
marble n. 3
march n./v. 3
margin n. 4
marginal adj. 6
marine adj./n. 5
mark n./v. 1
marker n. 3
market n./v. 1
marriage n. 2
married adj. 1
marry v. 2
martial adj. 6
marvel n./v. 6
marvelous adj. 3
masculine adj./n. 5
mask n./v. 2
mass n. 2
massage n./v. 5
massive adj. 5
master n./v. 2
masterpiece n. 5
mastery n. 6
mat n. 2
match n. 2
mate n./v. 2
material n. 2
mathematical adj. 3
mathematics/math n. 1
matter n./v. 1
mattress n. 5
mature adj. 2
maturity n. 4
maximum adj./n. 4
may aux. 1
maybe adv. 1
mayor n. 3
meadow n. 3
meal n. 1
mean v./adj. 1
meaning n. 2
meaningful adj. 3
means n. 2
meantime n./adv. 5
meanwhile n./adv. 3
measurable adj. 4
measure(ment) v./(n.) 2
meat n. 1
mechanic n. 4
mechanical adj. 4
mechanism n. 5
medal n. 3
media n. 1
mediate v. 6
medical adj. 2
medication n. 5
medicine n. 1
medieval adj. 6
meditate v. 6
meditation n. 6
medium adj. 1
meet v. 1
meeting n. 1
melancholy n./adj. 6
melody n. 2
melon n. 3
melt v. 3
member n. 1
membership n. 2
memorable adj. 4
memorial adj./n. 4
memorize v. 4
memory n. 2
mend v. 3
mental adj. 3
mentality n. 6
mention v./n. 2
mentor n. 5
menu n. 1
merchandise n./v. 6
merchant n. 4
mercy n. 4
mere adj. 4
merge v. 5
merit n. 4
mermaid n. 6
merry adj. 3
mess n./v. 3
message n. 2
messenger n. 4
messy adj. 4
metal n./adj. 2
metaphor n. 5
meter n. 2
method n. 2
metropolitan adj./n. 5
microphone/mike n. 3
microscope n. 4
microwave n./v. 3
middle adj./n. 1
midnight n. 2
midst n./prep. 5
mighty adj. 3
migrant n./adj. 6
migration n. 5
mild adj. 4
mile n. 2
milestone n. 5
military adj./n. 2
milk n. 1
mill n./v. 4
million n. 1
millionaire n. 4
mimic v./n. 6
mind n./v. 1
miner n. 4
mineral n. 4
mingle v. 6
miniature adj./n. 5
minimal adj. 5
minimize v. 5
minimum adj./n. 4
minister n. 4
ministry n. 4
minor adj./n. 2
minority n. 2
mint n. 5
minus prep./n./adj. 3
minute n. 1
miracle n. 3
miraculous adj. 6
mirror n./v. 2
mischief n. 4
mischievous adj. 6
miserable adj. 4
misery n. 3
misfortune n. 4
mislead v. 4
miss v./n. 1
missile n. 3
missing adj. 3
mission n. 3
missionary n./adj. 5
mist n./v. 3
mistake n./v. 1
mistress n. 6
mix n./v. 2
mixture n. 2
moan n./v. 5
mob n./v. 3
mobile adj. 3
mobilize v. 6
mock adj./v./n. 5
mode n. 5
model n./v. 2
moderate adj. 4
modern adj. 1
modernize v. 6
modest adj. 4
modesty n. 4
modify v. 5
moist adj. 3
moisture n. 3
molecule n. 5
moment n. 1
momentum n. 6
monarch n. 6
monetary adj. 6
money n. 1
monitor n./v. 4
monk n. 3
monkey n. 1
monopoly n. 5
monotony n. 6
monster n. 3
monstrous adj. 6
month n. 1
monthly adj./adv./n. 3
monument n. 4
mood n. 2
moody adj. 6
moon n. 1
mop n./v. 2
moral adj./n. 3
morale n. 6
morality n. 5
more adj./pron./adv. 1
moreover adv. 4
morning n. 1
mortal adj./n. 6
mortality n. 5
mortgage n. 5
mosquito n. 3
most adv./pron./adj. 1
mostly adv. 3
motel n. 3
moth n. 3
mother n. 1
motherhood n. 6
motion n. 2
motivate v. 4
motivation n. 4
motive n. 5
motor n. 3
motorcycle n. 2
motto n. 6
mound n./v. 6
mount n./v. 5
mountain n. 1
mountainous adj. 4
mourn v. 6
mournful adj. 6
mouse n. 1
mouth n./v. 1
move(ment) v./(n.) 1
movie/film n. 1
mow v. 6
Mr./Mister n. 1
much adj./pron./adv. 1
mud n. 1
muddy adj. 4
mug n. 2
mule n. 4
multiple adj. 4
multiply v. 3
mumble v./n. 5
municipal adj. 5
murmur n./v. 4
muscle n. 3
muscular adj. 5
muse n. 6
museum n. 1
mushroom n./v. 3
music n. 1
musical adj./n. 2
musician n. 2
must aux./n. 1
mustache n. 6
mustard n. 5
mute adj./v./n. 6
mutual adj. 4
mysterious adj. 4
mystery n. 3
myth n. 5
nag v./n. 6
nail n. 2
naive adj. 5
name n./v. 1
namely adv. 4
nap n./v. 3
napkin n. 3
narrate v. 6
narrative n./adj. 5
narrator n. 6
narrow adj./v. 2
nasty adj. 5
nation n. 2
national adj. 1
nationalism n. 6
nationality n. 4
native adj./n. 3
natural adj. 2
nature n. 1
naughty adj. 2
navigate v. 6
navigation n. 6
navy n. 3
near prep./adj./adv./v. 1
nearby adj./adv. 2
nearly adv. 2
nearsighted adj. 6
neat adj. 3
necessary adj. 2
necessity n. 3
neck n. 1
necklace n. 2
necktie n. 3
need v./n./aux. 1
needle n. 2
needy adj. 4
negative adj./n. 2
neglect n./v. 4
negotiate v. 4
negotiation n. 5
neighbor n. 2
neighborhood n. 3
neither adj./adv./pron./conj. 2
nephew n. 2
nerve n. 2
nervous adj. 2
nest n./v. 3
net n./v. 1
network n./v. 2
neutral adj./n. 5
never adv. 1
nevertheless adv. 4
new adj. 1
news n. 1
newspaper n. 1
next adj./adv. 1
nice adj. 1
nickel n./v. 6
nickname n./v. 3
niece n. 2
night n. 1
nightmare n. 4
no/nope adj./adv./n. 1
noble adj./n. 4
nobody pron./n. 1
nod n./v. 2
noise n. 1
noisy adj. 1
nominate v. 5
nomination n. 5
nominee n. 5
none pron./adv. 2
nonprofit adj. 5
nonsense n. 4
noodle n. 2
noon n. 1
nor conj. 2
norm n. 5
normal adj. 3
north n./adj./adv. 1
northern adj. 2
nose n. 1
nostril n. 6
not adv. 1
notable adj./n. 6
note n./v. 1
notebook n. 2
nothing pron./n. 1
notice v./n. 1
noticeable adj. 5
notify v. 5
notion n. 5
notorious adj. 6
nourish(ment) v./(n.) 6
novel n./adj. 2
novelist n. 3
novice n. 6
now adv./n. 1
nowadays adv. 4
nowhere adv./pron. 5
nuclear adj. 4
nucleus n. 6
number n./v. 1
numerous adj. 4
nun n. 3
nurse n./v. 1
nursery n. 4
nurture v./n. 6
nut n. 2
nutrient n./adj. 5
nutrition n. 5
nutritious adj. 4
O.K./OK/okay adj./adv./n./v. 1
oak n. 3
oasis n. 6
oath n. 6
oatmeal n. 6
obedience n. 4
obedient adj. 4
obey v. 2
object n./v. 2
objection n. 4
objective n./adj. 4
obligation n. 5
oblige v. 6
obscure adj./v. 5
observation n. 4
observe v. 3
observer n. 5
obsess v. 6
obstacle n. 4
obstinate adj. 6
obtain v. 4
obvious adj. 2
occasion n. 3
occasional adj. 4
occupation n. 4
occupy v. 4
occur v. 2
occurrence n. 6
ocean n. 2
octopus n. 6
odd adj. 3
odds n. 5
odor n. 6
of prep. 1
off adv./prep./adj. 1
offend v. 4
offense n. 4
offensive adj. 4
offer v./n. 2
offering n. 5
office n. 1
officer n. 1
official adj./n. 2
offshore adj. 6
offspring n. 6
often adv. 1
oil n./v. 1
old adj. 1
olive adj./n. 5
omit v. 3
on prep./adv. 1
once adv./conj./n. 1
ongoing adj. 3
onion n. 3
online adj. 1
only adv./adj./conj. 1
onto prep. 3
open adj./v. 1
opera n. 4
operate v. 2
operation n. 3
operational adj. 5
operative adj. 6
operator n. 2
opinion n. 2
opponent n. 5
opportunity n. 3
oppose v. 4
opposite adj./n./prep./adv. 3
opposition n. 5
oppress v. 6
oppression n. 6
opt v. 5
optimism n. 5
optimistic adj. 3
option n. 4
optional adj. 5
or conj. 1
oral adj./n. 3
orange adj./n. 1
orbit n./v. 4
orchard n. 5
orchestra n. 4
ordeal n. 6
order n./v. 1
orderly adj./n. 6
ordinary adj. 2
organ n. 2
organic adj. 3
organism n. 5
organization n. 2
organize v. 3
organizer n. 6
orient n./v. 6
oriental adj./n. 6
orientation n. 4
origin n. 2
original adj./n. 3
originality n. 5
originate v. 6
ornament n./v. 6
orphan n./v. 4
orphanage n. 6
orthodox adj. 6
other adj./pron. 1
otherwise adv. 4
ounce n. 6
out adv./prep./adj./n./v. 1
outbreak n. 6
outcome n. 4
outdoor adj. 3
outdoors adv. 3
outer adj. 3
outfit n./v. 5
outgoing adj. 6
outing n. 6
outlaw n./v. 6
outlet n. 5
outline n./v. 3
outlook n. 6
outnumber v. 6
output n./v. 5
outrage n./v. 6
outrageous adj. 6
outright adj./adv. 6
outset n. 6
outside prep./adv./adj./n. 1
outsider n. 5
outskirts n. 6
outstanding adj. 4
outward adj. 6
outward/outwards adv. 6
oval adj./n. 4
oven n. 3
over prep./adv. 1
overall adj./adv./n. 5
overcoat n. 4
overcome v. 4
overdo v. 6
overflow n./v. 6
overhead adv./adj./n. 5
overhear v. 6
overlap n./v. 6
overlook v. 4
overnight adv./adj. 4
overseas adv./adj. 3
oversee v. 5
overtake v. 5
overthrow v. 4
overturn v./n. 5
overwhelm v. 5
overwork n./v. 6
owe v. 3
owl n. 3
own adj./pron./v. 1
owner n. 2
ownership n. 3
ox n. 3
oxygen n. 4
oyster n. 6
ozone n. 6
pace n./v. 4
pack n./v. 1
package n. 1
packet n. 6
pad n./v. 3
paddle n./v. 6
page n. 1
pain n./v. 2
painful adj. 2
paint n./v. 1
painter n. 3
painting n. 2
pair n. 1
pajamas n. 2
pal n. 3
palace n. 3
pale adj. 2
palm n. 3
pan n. 2
pancake n. 3
panda n. 2
panel n. 4
panic n./v. 3
pants n. 1
papaya n. 2
paper n./v. 1
paperback n. 6
parachute n./v. 4
parade n./v. 3
paradise n. 3
paradox n. 6
paragraph n. 4
parallel adj./n./v. 5
paralyze v. 6
parcel n./v. 3
pardon n./v. 2
parent(s) n. 1
park n./v. 1
parliament n. 6
parrot n./v. 3
part n./v. 1
partial adj. 4
participant n. 5
participate v. 2
particle n. 5
particular adj. 2
partly adv. 5
partner n. 2
partnership n. 4
party n./v. 1
pass v./n. 1
passage n. 3
passenger n. 3
passion n. 3
passionate adj. 5
passive adj. 4
passport n. 3
password n. 2
past adj./n./prep./adv. 1
pasta n. 4
paste n./v. 2
pastime n. 6
pastry n. 5
pat v./n. 3
patch n./v. 5
patent n./adj./v. 5
path n. 2
pathetic adj. 5
patience n. 3
patient n./adj. 2
patriot n. 6
patriotic adj. 6
patrol n./v. 5
patron n. 5
pattern n./v. 2
pause n./v. 3
pave(ment) v./(n.) 3
paw n./v. 4
pay(ment) v./(n.) 1
pea n. 3
peace n. 2
peaceful adj. 2
peach n. 2
peacock n. 6
peak n./v. 2
peanut n. 3
pear n. 2
pearl n. 3
peasant n. 5
pebble n. 6
peculiar adj. 4
pedal n./v. 5
pedestrian n./adj. 5
peek n./v. 6
peel v./n. 3
peep n./v. 4
peer n./v. 4
pen n./v. 1
penalty n. 4
pencil n. 1
pending adj. 6
penetrate v. 5
penguin n. 3
peninsula n. 6
penny n. 3
pension n./v. 5
people n./v. 1
pepper n. 3
per prep. 2
perceive v. 5
percent n. 4
percentage n. 4
perception n. 5
perch n./v. 6
perfect adj./v./n. 2
perfection n. 4
perform v. 3
performance n. 3
performer n. 5
perfume n./v. 4
perhaps adv. 1
peril n./v. 6
period n. 2
perish v. 6
permanent adj. 4
permissible adj. 6
permission n. 3
permit v./n. 3
persevere v. 6
persist v. 5
persistence n. 6
persistent adj. 6
person n. 1
personal adj. 2
personality n. 2
personnel n. 5
perspective n./adj. 5
persuade v. 3
persuasion n. 4
persuasive adj. 4
pessimism n. 5
pessimistic adj. 4
pest n. 4
pet n./v. 1
petition n. 5
petrol n. 6
petroleum n. 6
petty adj. 5
pharmacist n. 6
pharmacy n. 6
phase n./v. 5
phenomenon n. 4
philosopher n. 4
philosophy n. 4
photograph/photo n./v. 1
photographer n. 3
photographic adj. 5
photography n. 4
phrase n./v. 2
physical adj. 4
physician n. 4
physicist n. 4
physics n. 4
pianist n. 6
piano n. 1
pick v./n. 1
pickle n. 4
pickpocket n. 6
pickup n. 5
picnic n./v. 1
picture n./v. 1
pie n. 1
piece n./v. 1
pier n. 5
pigeon n. 3
pile n./v. 3
pilgrim n. 6
pill n. 3
pillar n. 5
pillow n. 2
pilot n./v. 3
pimple n. 6
pin n./v. 1
pinch n./v. 6
pine n. 3
pineapple n. 3
pink adj./n. 1
pint n. 3
pioneer n./v. 4
pipe n./v. 1
pipeline n. 5
pirate n./v. 5
pit n. 3
pitch n./v. 3
pitcher n. 5
pity n./v. 3
pizza n. 2
place n./v. 1
placement n. 5
plague n. 6
plain adj./n. 2
plan n./v. 1
planet n. 1
plant n./v. 1
plantation n. 6
plastic n./adj. 3
plate n. 1
platform n. 2
play v./n. 1
player n. 1
playful adj. 3
playground n. 2
playwright n. 6
plea n. 5
plead v. 5
pleasant adj. 2
please v. 1
pleasure n. 1
pledge n./v. 5
plentiful adj. 4
plenty pron./n./adv. 3
plot n./v. 4
plow n./v. 6
plug n./v. 3
plum n. 4
plumber n. 4
plunge n./v. 5
plural adj./n. 5
plus prep./n./adj. 2
pm/p.m. adv. 1
pneumonia n. 6
pocket n./v. 1
poem n. 2
poet n. 2
poetic adj. 5
poetry n. 2
point n./v. 1
poisonous adj. 4
poke v./n. 5
polar adj. 6
pole n. 3
police n./v. 1
policeman/cop n. 2
policy n. 2
polish n./v. 4
polite adj. 1
political adj. 3
politician n. 3
politics n. 3
poll n./v. 3
pollute v. 3
pollution n. 3
pond n. 1
ponder v. 6
pony n. 6
pool n./v. 1
poor adj. 1
pop n./adj. 2
popcorn n. 1
popular adj. 1
popularity n. 4
populate v. 6
population n. 2
porcelain n. 3
porch n. 5
port n. 2
portable adj. 4
porter n. 6
portfolio n. 5
portion n./v. 3
portrait n. 3
portray v. 4
pose v./n. 2
position n./v. 2
positive adj./n. 2
possess v. 4
possession n. 4
possibility n. 2
possible adj. 1
post n./v./adv. 2
postage n. 4
postcard n. 2
poster n. 3
postpone(ment) v./(n.) 3
posture n./v. 6
pot n./v. 1
potato n. 1
potent adj. 6
potential adj./n. 4
pottery n. 3
poultry n. 6
pound n. 2
pour v. 3
poverty n. 3
powder n./v. 3
power n./v. 1
powerful adj. 2
practical adj. 3
practice n./v. 1
practitioner n. 5
praise n./v. 2
preach v. 6
precaution n. 5
precede v. 6
precedent n. 6
precious adj. 3
precise adj. 4
precision n. 6
predator n. 5
predecessor n. 6
predict v. 4
prediction n. 4
prefer v. 2
preference n. 5
pregnancy n. 4
prehistoric adj. 6
prejudice n./v. 5
preliminary adj./n. 5
premature adj. 5
premier adj./n. 5
premiere n. 6
premise n. 5
premium n. 5
preparation n. 3
prepare v. 1
prescribe v. 5
prescription n. 5
presence n. 3
present adj./n./v. 1
presentation n. 4
preservation n. 4
preserve v. 4
preside v. 6
presidency n. 5
president n. 2
presidential adj. 5
press n./v. 2
pressure n./v. 2
prestige n. 6
presumably adv. 5
presume v. 5
pretend v. 3
pretty adv./adj. 1
prevail v. 5
prevent v. 3
prevention n. 4
preventive adj./n. 6
preview n./v. 6
previous adj. 3
prey n./v. 5
price n./v. 1
priceless adj. 6
pride n./v. 2
primary adj. 2
prime adj./n. 4
primitive adj. 4
prince/princess n. 2
principal adj./n. 2
principle n. 2
print n./v. 2
printer n. 2
prior adj./adv./n. 5
priority n. 4
prisoner n. 2
privacy n. 4
private adj. 2
privatize v. 6
privilege n./v. 4
prize n./v. 2
probable adj. 3
probably adv. 1
probe n. 6
problem n. 1
procedure n. 4
proceed v. 4
process n./v. 3
procession n. 6
proclaim v. 5
produce v./n. 2
producer n. 3
product n. 3
production n. 2
productive adj. 4
productivity n. 5
profession n. 4
professional adj./n. 4
professor n. 3
proficiency n. 6
profile n./v. 5
profit n./v. 3
profitable adj. 4
profound adj. 5
program n./v. 1
progress n./v. 2
progressive adj./n. 5
prohibit v. 5
prohibition n. 6
project n. 2
projection n. 5
prolong v. 5
prominent adj. 4
promise n./v. 2
promising adj. 4
promote v. 3
promotion n. 4
prompt v./adj./n. 4
prone adj. 5
pronounce v. 3
proof n. 3
propaganda n. 5
propel v. 6
proper adj. 2
property n. 3
prophet n. 5
proportion n./v. 5
proposal n. 4
propose v. 2
prose n. 6
prosecute v. 6
prosecution n. 5
prospect n./v. 5
prospective adj. 6
prosper v. 4
prosperity n. 4
prosperous adj. 4
protect v. 2
protection n. 3
protective adj. 2
protein n. 4
protest n./v. 4
prototype n. 6
proud adj. 1
prove v. 2
proverb n. 6
provide v. 2
province n. 5
provincial adj./n. 6
provision n. 5
provisional adj. 6
provoke v. 5
psychiatry n. 6
psychic adj. 6
psychologist n. 4
psychology n. 4
public adj./n. 1
publication n. 4
publicity n. 4
publicize v. 6
publish v. 4
publisher n. 4
pudding n. 2
puff n./v. 6
pull v./n. 1
pulse n./v. 5
pump n./v. 3
pumpkin n. 2
punch n./v. 3
punctual adj. 6
punish(ment) v./(n.) 2
pupil n. 2
puppet n. 3
puppy n. 2
purchase n./v. 5
pure adj. 3
purify v. 6
purity n. 6
purple adj./n. 2
purpose n. 2
purse n. 3
pursue v. 4
pursuit n. 4
push v./n. 1
put v. 1
puzzle n./v. 2
pyramid n. 5
quake v./n. 6
qualify v. 5
quality n. 2
quantity n. 2
quarrel n./v. 4
quarter n. 1
queen n. 1
quest n. 5
question n./v. 1
quick adj./adv. 1
quiet adj./n./v. 1
quilt n./v. 4
quit v. 3
quite adv. 1
quiver n./v. 5
quiz n. 2
quota n. 5
quotation n. 4
quote v./n. 3
rabbit n. 1
race n./v. 1
racial adj. 3
rack n./v. 5
radar n. 4
radiant adj./n. 6
radiate v./adj. 6
radiation n. 5
radical adj./n. 5
radio n./v. 1
radioactive adj. 6
radish n. 6
radius n. 6
rag n. 3
rage n./v. 4
ragged adj. 5
raid n./v. 5
rail n. 5
railroad/railway n. 2
rain n./v. 1
rainbow n. 1
raincoat n. 2
rainfall n. 4
rainy adj. 1
raise v./n. 1
raisin n. 4
rally n./v. 5
ranch n./v. 5
random adj. 5
range n./v. 2
rank n./v. 3
rap n. 6
rapid adj. 2
rare adj. 2
rash n./adj. 6
rat n. 2
rate n./v. 3
rather adv. 2
ratify v. 6
ratio n. 5
rational adj. 5
rattle v./n. 5
raw adj. 3
ray n. 3
razor n. 3
reach v./n. 1
react v. 3
reaction n. 3
read v. 1
ready adj./v. 1
real adj. 1
realism n. 5
realistic adj. 4
reality n. 2
realization n. 6
realize v. 2
really adv. 1
realm n. 5
reap v. 6
rear adj./n. 5
reason n./v. 1
reasonable adj. 3
reassure v. 5
rebel n./v. 4
rebellion n. 5
recall v./n. 4
receipt n. 3
receive v. 2
receiver n. 3
recent adj. 2
reception n. 4
recession n. 5
recipe n. 4
recipient n./adj. 5
recite v. 5
reckless adj. 6
reckon v. 6
recognition n. 4
recognize v. 3
recommend v. 5
reconcile v. 6
record n./v. 2
recorder n. 3
recover v. 2
recovery n. 4
recreation n. 4
recreational adj. 6
recruit v./n. 5
rectangle n. 3
recycle v. 4
red adj./n. 1
reduce v. 3
reduction n. 4
redundancy n. 6
reef n. 6
refer v. 4
referee n./v. 6
reference n. 4
referendum n. 6
refine(ment) v./(n.) 6
reflect v. 4
reflection n. 4
reflective adj. 6
reform n./v. 4
refresh(ment) v./(n.) 6
refrigerator/fridge n. 2
refuge n. 5
refund n./v. 4
refusal n. 4
refuse v. 2
refute v. 6
regard n./v. 2
regarding prep. 4
regardless adj./adv. 5
regime n. 5
region n. 2
regional adj. 3
register v./n. 4
registration n. 4
regret v./n. 3
regular adj./n. 2
regulate v. 4
regulation n. 4
rehabilitate v. 6
rehearsal n. 5
rehearse v. 6
reign n./v. 6
reinforce v. 5
reject v. 2
rejection n. 4
rejoice v. 6
relate v. 2
relation n. 2
relationship n. 2
relative adj./n. 1
relax v. 3
relaxation n. 4
relay n./v. 6
release n./v. 3
relentless adj. 6
relevant adj. 4
reliable adj. 3
reliance n. 6
reliant adj. 6
relic n. 6
relief n. 3
relieve v. 4
reluctant adj. 4
rely v. 3
remain v. 3
remainder n. 6
remark n./v. 4
remarkable adj. 4
remedy n./v. 4
remember v. 1
remind v. 3
reminder n. 5
reminiscent adj. 6
remote adj. 3
removal n. 5
remove v. 2
render v. 5
renew v. 4
renowned adj. 6
rent n./v. 2
rental n. 5
repair n./v. 2
repay v. 5
repeat v. 1
repetition n. 4
replace(ment) v./(n.) 3
reply n./v. 2
report n./v. 1
reporter n. 1
represent v. 3
reproduce v. 6
reptile n./adj. 6
republic n. 3
reputation n. 4
request n./v. 3
require(ment) v./(n.) 2
rescue n./v. 4
research n./v. 4
researcher n. 4
resemblance n. 5
resemble v. 4
resent(ment) v./(n.) 6
reservation n. 4
reserve n./v. 3
reservoir n. 5
reside v. 6
residence n. 5
resident n./adj. 5
residential adj. 5
resign v. 4
resignation n. 4
resist v. 3
resistance n. 4
resistant adj. 6
resolution n. 4
resolve v./n. 4
resort n./v. 5
resource n. 3
respect n./v. 2
respectable adj. 4
respectful adj. 4
respective adj. 6
respond v. 2
respondent n. 5
response n. 3
responsible adj. 2
rest n./v. 1
restaurant n. 1
restoration n. 6
restore v. 4
restrain v. 6
restraint n. 6
restrict v. 3
restriction n. 4
restroom n. 2
result n./v. 2
resume v./n. 5
retail n./adj./adv./v. 5
retain v. 4
retire(ment) v./(n.) 4
retort n./v. 6
retreat n./v. 4
retrieve v. 6
return v./n. 2
reunion n. 4
reveal v. 3
revelation n. 6
revenue n. 5
reverse v./adj./n. 5
review n./v. 2
revise v. 4
revision n. 4
revival n. 6
revive v. 6
revolt n./v. 6
revolution n. 4
revolve v. 6
reward n./v. 4
rhetoric n. 5
rhyme n./v. 4
rhythm n. 4
rib n./v. 5
ribbon n. 3
rice n. 1
rich adj. 1
riches n. 2
rid adj./v. 3
riddle n. 4
ride n./v. 1
ridge n./v. 5
ridiculous adj. 5
right adv./adj./n. 1
rigid adj. 5
rigorous adj. 6
rim n./v. 5
ring n./v. 1
riot n./v. 5
rip v./n. 5
ripe adj. 3
ripple n./v. 6
rise n./v. 1
risk n./v. 3
risky adj. 5
ritual n./adj. 5
rival adj./n./v. 5
rivalry n. 6
river n. 1
road n. 1
roam v./n. 6
roar n./v. 3
roast adj./n./v. 3
robber n. 4
robe n. 3
robot n. 1
robust adj. 6
rock n./v. 1
rocket n. 3
rocky adj. 2
rod n. 5
role n. 2
roll v./n. 1
romance n. 4
romantic adj./n. 3
roof n./v. 2
room n./v. 1
rooster n. 2
root n. 1
rope n. 1
rose n. 1
rot v./n. 3
rotate v. 6
rotation n. 6
rotten adj. 3
rough adj./adv./n. 3
roughly adv. 3
round adj./n./adv./prep./v. 1
route n./v. 4
routine n./adj. 3
row n./v. 1
royal adj. 2
royalty n. 6
rub v./n. 2
rubber n. 2
rubbish n. 6
rude adj. 2
rug n. 3
rugged adj. 6
ruin v./n. 4
rule n./v. 1
ruler n. 1
rumor n./v. 3
run v. 1
runner n. 2
rural adj. 4
rush n./v. 3
rust n./v. 3
rusty adj. 4
ruthless adj. 6
sack n. 3
sacrifice n./v. 4
sad adj. 1
saddle n./v. 5
safe adj./n. 1
safety n. 2
sail v./n. 2
sailor n. 2
saint n./v. 5
sake n. 3
salad n. 1
salary n. 3
sale n. 1
salesperson/salesman/saleswoman n. 2
salmon n./adj. 5
salon n. 5
salt n./v./adj. 1
salty adj. 2
salute n./v. 6
salvage v. 6
same adj./pron./adv. 1
sample n./v. 2
sand n./v. 2
sandal n. 5
sandwich n./v. 2
sanitation n. 6
satellite n. 4
satisfaction n. 4
satisfactory adj. 3
satisfy v. 2
sauce n. 3
saucer n. 3
sausage n. 3
savage adj./n./v. 6
save v. 1
saving(s) n. 3
saw v./n. 2
say v. 1
scale(s) n. 3
scan n./v. 5
scandal n. 5
scar n./v. 5
scarce adj. 3
scarcely adv. 4
scare v./n. 2
scared adj. 2
scarf n. 3
scary adj. 3
scatter v./n. 3
scenario n. 5
scene n. 2
scenery n. 4
scenic adj. 6
scent n./v. 5
schedule n./v. 2
scheme n./v. 5
scholar n. 3
scholarship n. 3
school n./v. 1
science n. 1
scientific adj. 3
scientist n. 3
scissors n. 3
scold v./n. 4
scoop n./v. 4
scooter n. 2
scope n. 5
score n./v. 2
scorn n./v. 6
scout n./v. 3
scramble v./n. 5
scrap n./v. 5
scrape v./n. 6
scratch n./v. 4
scream v./n. 3
screen n. 2
screw v./n. 3
screwdriver n. 6
script n./v. 5
scroll n./v. 6
scrub n./v. 3
scrutiny n. 6
sculptor n. 6
sculpture n./v. 4
sea n. 1
seafood n. 2
seagull/gull n. 6
seal n./v. 3
search n./v. 2
season n. 1
seat n./v. 1
second adj./n./adv. 1
secondary adj. 2
secret adj./n. 2
secretary n. 1
section n. 2
sector n. 5
secure v./adj. 4
security n. 3
seduce v. 6
see v. 1
seed n. 1
seek v. 2
seem v. 2
seesaw n. 2
segment n./v. 5
seize v. 4
seldom adv. 2
select v./adj. 2
selection n. 2
selective adj. 6
self n. 2
selfish adj. 2
sell v. 1
semester n. 3
seminar n. 5
senator n. 5
send v. 1
senior adj./n. 3
sensation n. 5
sense n./v. 2
sensible adj. 3
sensitive adj. 2
sensitivity n. 5
sensor n. 5
sentence n./v. 1
sentiment n. 5
sentimental adj. 5
separate adj./v. 2
separation n. 3
sequence n./v. 5
serene adj. 6
sergeant n. 6
serial adj. 6
series n. 5
serious adj. 1
sermon n. 6
servant n. 2
serve v. 2
server n. 5
service n. 1
serving n. 6
session n. 5
set v./n. 1
setback n. 6
setting n. 5
settle(ment) v./(n.) 2
settler n. 4
several adj./pron. 1
severe adj. 4
sew v. 4
shabby adj. 6
shade n./v. 4
shadow n./v. 3
shady adj. 4
shake v./n. 1
shall aux. 1
shallow adj. 3
shame n./v. 2
shameful adj. 4
shampoo n./v. 3
shape n. 1
share v./n. 1
shareholder n. 5
shark n. 2
sharp adj./adv. 1
sharpen v. 6
shatter v. 5
shave v./n. 4
shaver n. 6
she (her, hers, herself) pron. 1
shed v./n. 5
sheep n. 1
sheer adj./adv. 5
sheet n. 2
shelf n. 2
shell n. 2
shelter n./v. 4
shepherd n. 3
sheriff n. 5
shield n./v. 5
shift n./v. 4
shine v./n. 2
shiny adj. 3
ship n./v. 1
shirt n. 1
shiver n./v. 5
shock n./v. 2
shoe(s) n. 1
shop n./v. 1
shopkeeper n. 2
shore n. 2
short adj. 1
shortage n. 5
shortcoming n. 6
shorten v. 3
shortly adv. 3
shorts n. 1
shortsighted adj. 6
shoulder n. 1
shout v./n. 1
shove v./n. 5
shovel n./v. 3
show v./n. 1
shower n./v. 1
shred n./v. 6
shriek n./v. 6
shrimp n. 3
shrink v. 3
shrub n. 6
shrug n./v. 5
shuffle v. 6
shut v./adj. 2
shutter n./v. 6
shuttle n./v. 5
shy adj. 2
sibling n. 5
sick adj. 1
side n. 1
sidewalk n. 2
siege n. 5
sigh n./v. 3
sight n./v. 1
sightseeing n. 4
sign n./v. 1
signal n./v. 3
signature n./adj. 4
significance n. 4
significant adj. 3
silence n./v. 2
silent adj. 2
silk n. 3
silly adj. 2
silver n./adj. 2
similar adj. 2
similarity n. 3
simple adj. 1
simplicity n. 6
simplify v. 6
simply adv. 2
simultaneous adj. 6
since conj./prep./adv. 1
sincere adj. 3
sincerity n. 4
sing v. 1
singer n. 1
single adj./n./v. 2
singular adj./n. 4
sink n./v. 3
sip v./n. 3
sir n. 1
sister n. 1
sit v. 1
site n./v. 4
situation n. 3
size n./v. 1
skate v./n. 3
skeleton n. 5
skeptical adj. 6
sketch n./v. 4
ski n./v. 3
skill n. 2
skilled adj. 2
skillful adj. 3
skim v./n. 6
skin n. 2
skinny adj. 3
skip v./n. 3
skirt n. 1
skull n. 5
sky n. 1
skyscraper n. 4
slam n./v. 5
slang n./v. 6
slap n./v./adv. 5
slash v./n. 6
slay v. 6
sleep n./v. 1
sleepy adj. 2
sleeve n. 3
slender adj. 3
slice n./v. 3
slide n./v. 2
slight adj./n./v. 4
slim adj. 1
slip v./n. 2
slipper(s) n. 2
slippery adj. 3
slogan n. 4
slope n. 3
sloppy adj. 6
slot n./v. 5
slow adj./v./adv. 1
slum n./v. 6
slump n./v. 6
sly adj. 6
small adj./n./adv. 1
smart adj. 1
smash v./n. 5
smell n./v. 1
smile n./v. 1
smog n. 5
smooth adj./v. 2
smuggle v. 6
snack n./v. 2
snail n. 2
snake n./v. 1
snap v./n. 3
snatch v./n. 5
sneak v./n. 5
sneaker(s) n. 6
sneaky adj. 6
sneeze n./v. 6
sniff v./n. 5
snore v./n. 6
snow n./v. 1
snowy adj. 2
so adv./conj. 1
soak v./n. 5
soap n./v. 2
soar v. 5
sob n./v. 5
sober adj./v. 5
soccer n. 2
sociable adj. 6
social adj. 2
socialism n. 6
socialize v. 6
society n. 2
sociology n. 6
sock(s) n. 2
socket n. 4
soda n. 2
sofa n. 1
soft adj. 2
soften v. 5
software n. 4
soil n. 2
solar adj. 4
soldier n. 1
sole adj./n./v. 5
solemn adj. 6
solid adj. 3
solidarity n. 6
solitary adj./n. 6
solitude n. 6
solo n./adv./adj. 5
solution n. 2
solve v. 2
some adj./pron. 1
someday adv. 3
somehow adv. 3
someone/somebody pron./n. 1
something pron./n. 1
sometime adv. 3
sometimes adv. 1
somewhat adv. 2
somewhere adv. 1
son n. 1
song n. 1
soon adv. 1
soothe v. 6
sophomore n. 5
sore adj./n. 1
sorrow n. 3
sorrowful adj. 6
sorry adj. 1
sort n./v. 2
soul n. 2
sound n. 1
soup n. 1
sour adj./n./v. 2
source n. 2
south n./adj./adv. 1
southern adj. 2
souvenir n. 5
sovereign adj./n. 6
sovereignty n. 5
sow v. 5
soybean n. 2
space n./v. 1
spacecraft/spaceship n. 6
spacious adj. 5
spade n. 4
spaghetti n. 3
span n./v. 6
spare adj./v./n. 4
spark n./v. 4
sparkle v./n. 5
sparrow n. 6
speak v. 1
speaker n. 2
spear n./v. 4
special adj. 1
specialist n. 5
specialize v. 5
specialty n. 5
species n. 4
specific adj. 3
specify v. 5
specimen n. 5
spectacle n. 6
spectacular adj./n. 5
spectator n. 5
spectrum n. 5
speculate v. 5
speech n. 2
speed n./v. 2
spell v. 1
spelling n. 2
spend v. 1
sphere n. 5
spice n./v. 3
spicy adj. 5
spider n. 2
spill v./n. 3
spin n./v. 3
spinach n. 3
spine n. 5
spiral adj./n./v. 6
spirit n. 2
spiritual adj. 4
spit v./n. 3
spite n. 3
splash n./v. 3
splendid adj. 4
splendor n. 6
split v./n. 4
spoil v. 3
spokesperson/spokesman/spokeswoman n. 6
sponge n./v. 5
sponsor n./v. 5
sponsorship n. 5
spontaneous adj. 6
spoon n. 2
sport n./v. 2
sportsman/sportswoman n. 6
spot n./v. 2
spotlight n./v. 6
spouse n. 5
spray n./v. 3
spread v./n. 2
spring n./v. 1
sprinkle v./n. 4
spur v./n. 6
spy n./v. 3
squad n. 5
square n./adj. 1
squash n./v. 5
squat adj./n./v. 5
squeeze v./n. 3
squirrel n. 3
stability n. 5
stabilize v. 6
stable adj. 3
stack n./v. 5
stadium n. 3
staff n./v. 3
stage n./v. 2
stagger v./n. 6
stain n./v. 5
stair n. 1
stake n./v. 5
stale adj. 3
stall n./v. 5
stamp n./v. 2
stance n. 5
stand v./n. 1
standard adj./n. 2
staple n./v. 6
star n./v. 1
stare v./n. 3
start v./n. 1
startle v. 5
starvation n. 6
starve v. 3
state(ment) v./(n.) 2
statesman n. 6
station n. 1
stationary adj. 6
stationery n. 6
statistic(s) n. 4
statistical adj. 5
statue n. 3
stature n. 6
status n. 4
statute n. 6
stay v./n. 1
steady adj./v./adv./n. 3
steak n. 2
steam n./v. 3
steel n./v. 2
steep adj. 3
steer v./n. 5
stem n./v. 4
step n./v. 2
stepchild n. 6
stepfather n. 6
stepmother n. 6
stereo n. 4
stereotype n./v. 5
stew n./v. 5
stick v./n. 2
sticky adj. 3
stiff adj. 3
still adv./adj. 1
stimulate v. 5
stimulation n. 6
stimulus n. 5
sting n./v. 3
stingy adj. 4
stink n./v. 5
stir v./n. 3
stitch n./v. 3
stock n. 5
stocking(s) n. 4
stomach n. 3
stomachache n. 2
stone n./v. 2
stool n. 3
stop v./n. 1
storage n. 5
store n./v. 1
storm n./v. 2
stormy adj. 3
story n. 1
stove n. 3
straight adv./adj./n. 1
straighten v. 5
strain n./v. 5
strait n. 6
strand v./n. 5
strange adj. 1
stranger n. 2
strangle v. 6
strap n./v. 5
strategic adj. 5
strategy n. 3
straw n. 3
strawberry n. 2
stray adj./v./n. 6
stream n./v. 2
street n. 1
strength n. 3
strengthen v. 4
stress n./v. 2
stretch n./v. 2
strict adj. 2
stride n./v. 6
strike n./v. 2
striking adj. 5
string n. 1
stripe n. 4
strive v. 4
stroke n./v. 4
stroll n./v. 6
strong adj. 1
structural adj. 5
structure n. 3
struggle n./v. 2
stubborn adj. 3
student n. 1
studio n. 3
study n./v. 1
stuff n./v. 3
stumble v./n. 5
stun v. 6
sturdy adj. 5
stutter n./v. 6
style n./v. 2
stylish adj. 6
subject n. 1
subjective adj./n. 6
submarine n./adj. 4
submit v. 5
subordinate adj./n./v. 6
subscribe v. 6
subscription n. 6
subsequent adj. 5
subsidize v. 6
subsidy n. 5
substance n. 3
substantial adj. 5
substitute n./v. 5
subtle adj. 5
subtract v. 3
suburb n. 3
suburban adj. 5
subway/underground/metro n. 2
succeed v. 2
success n. 2
successful adj. 1
succession n. 6
successive adj. 6
successor n. 5
such adj./pron. 2
sudden adj./n. 2
sue v. 4
suffer v. 3
sufficient adj. 3
suffocate v. 6
sugar n. 1
suggest v. 2
suggestion n. 4
suit n./v. 2
suitable adj. 2
suitcase n. 6
suite n. 5
sum n./v. 3
summarize v. 4
summary n. 3
summit n. 3
summon v. 6
sun n./v. 1
sunny adj. 1
super adj./adv. 2
superb adj. 5
superficial adj. 6
superior adj./n. 3
superiority n. 6
supermarket n. 1
superstition n. 5
supervise v. 5
supervision n. 5
supervisor n. 5
supper n. 2
supplement n./v. 6
supply n./v. 2
support n./v. 2
suppose v. 2
supposedly adv. 5
suppress v./n. 6
supreme adj. 5
sure adj./adv. 1
surf v. 2
surface n./v. 2
surge n./v. 6
surgeon n. 4
surgery n. 4
surgical adj. 6
surname n. 6
surpass v. 6
surplus n./adj. 5
surprise n./v. 1
surprised adj. 1
surrender v./n. 4
surround v. 3
surroundings n. 4
surveillance n. 5
survey n./v. 3
survival n. 2
survive v. 2
survivor n. 3
suspect v./n./adj. 3
suspend v. 5
suspense n. 6
suspension n. 6
suspicion n. 3
suspicious adj. 4
sustain v. 5
sustainable adj. 5
swallow v./n. 2
swamp n./v. 6
swan n. 3
swap v./n. 5
swarm n./v. 6
sway n./v. 4
swear v. 3
sweat n./v. 3
sweater n. 2
sweep v. 2
sweet adj. 1
swell v./n. 3
swift adj. 3
swim v./n. 2
swimsuit n. 2
swing n./v. 2
switch n./v. 2
syllable n. 4
symbol n. 2
symbolic adj. 5
symbolize v. 6
symmetry n. 6
sympathetic adj. 4
sympathize v. 6
sympathy n. 4
symphony n. 6
symptom n. 5
syndrome n. 5
synonym n. 6
synthetic adj./n. 6
syrup n. 6
system n. 2
systematic adj. 4
table n. 1
tablet n. 3
tackle v. 5
tactic(s) n. 5
tag n./v. 3
tail n. 1
tailor n. 3
take v. 1
tale n. 2
talent n. 3
talk v./n. 1
talkative adj. 3
tall adj. 1
tame adj./v. 3
tan n./adj./v. 6
tangerine n. 3
tangle n./v. 5
tank n. 3
tap v./n. 3
tape n. 1
target n./v. 2
task n./v. 2
taste n./v. 1
tasty adj. 3
tax n./v. 2
taxicab/taxi/cab n. 1
tea n. 1
teach v. 1
teacher n. 1
team n./v. 1
teapot n. 2
tear n./v. 2
tease v. 3
technical adj. 3
technician n. 4
technique n. 3
technology n. 2
tedious adj. 6
teenage adj. 3
teenager n. 1
teens n. 2
telegraph n./v. 4
telephone/phone n./v. 1
telescope n. 4
television/TV n. 1
tell v. 1
teller n. 6
temper n. 3
temperature n. 2
tempo n. 6
temporary adj. 3
tempt v. 5
temptation n. 5
tenant n./v. 6
tend v. 3
tendency n. 4
tender adj. 3
tennis n. 1
tense adj./v. 4
tension n. 4
tent n. 3
tentative adj. 6
term n./v. 2
terminal n./adj. 5
terrace n./v. 6
terrible adj. 1
terrific adj. 3
terrify v. 5
territory n. 3
test n./v. 1
testify v. 5
text n. 2
textbook n. 2
textile n./adj. 6
texture n./v. 5
than conj./prep. 1
thank v./n. 1
thankful adj. 3
that conj./pron./adv./adj. 1
the art. 1
theater n. 1
theft n. 5
theme n. 4
then adv./adj. 1
theology n. 5
theoretical adj. 5
theory n. 3
therapist n. 5
therapy n. 5
there adv./n. 1
thereafter adv. 6
thereby adv. 5
therefore adv. 2
thermometer n. 6
these pron./adj. 1
thesis n. 5
they (them, their, theirs, themselves) pron. 1
thick adj. 1
thigh n. 5
thin adj. 1
thing n. 1
think v. 1
third adj./n./adv. 1
thirst n. 3
thirsty adj. 2
this pron./adv./adj. 1
thorough adj. 4
those pron./adj. 1
though conj./adv. 1
thought n. 2
thoughtful adj. 4
thousand n./adj. 1
thread n./v. 3
threshold n. 5
thrill n./v. 5
thriller n. 5
thrive v. 5
throat n. 1
throne n. 5
through prep./adv. 1
throughout prep./adv. 2
throw v./n. 1
thrust v./n. 5
thumb n./v. 3
thunder n./v. 2
thus adv. 2
tick n./v. 5
ticket n. 1
tickle v./n. 4
tide n. 3
tidy adj./v. 1
tie n./v. 1
tiger n. 1
tight adj./adv. 3
tighten v. 3
tile n./v. 5
till conj./prep. 2
tilt n./v. 6
timber n. 3
time n./v. 1
timetable n. 4
timid adj. 4
tin n./v. 5
tiny adj. 2
tip n./v. 1
tiptoe n./v. 6
tire v./n. 2
tired adj. 1
tiresome adj. 6
tissue n. 2
title n./v. 2
to prep. 1
toast n./v. 2
today adv./n. 1
toe n. 1
tofu n. 2
together adv. 1
toilet n. 1
token n. 6
tolerable adj. 4
tolerance n. 4
tolerant adj. 4
tolerate v. 4
toll n./v. 5
tomato n. 1
tomb n. 4
tomorrow adv./n. 1
ton n. 3
tone n. 2
tongue n. 2
tonight adv./n. 1
too adv. 1
tool n. 1
tooth n. 1
toothache n. 2
toothbrush n. 2
top n./adj./v. 1
topic n. 1
torch n./v. 5
torment n./v. 5
tornado n. 6
torrent n. 6
tortoise n. 4
toss v./n. 3
total adj./n./v. 1
touch n./v. 1
tough adj. 3
tour n./v. 2
tourism n. 3
tourist n. 3
tournament n. 5
tow n./v. 3
toward/towards prep. 2
towel n./v. 1
tower n. 3
town n. 1
toxic adj. 5
toy n. 1
trace n./v. 3
track n./v. 2
trade n./v. 2
trademark n. 6
trader n. 3
tradition n. 2
traditional adj. 2
traffic n./v. 1
tragedy n. 4
tragic adj. 4
trail n./v. 3
train n./v. 1
trait n. 5
traitor n. 5
transaction n. 5
transcript n. 6
transfer n./v. 4
transform v. 4
transit n./v. 5
transition n. 5
translate v. 4
translation n. 4
translator n. 4
transmission n. 5
transmit v. 6
transparent adj. 5
transplant n./v. 6
transport n./v. 3
trap n./v. 2
trash n./v. 2
trauma n. 5
travel n./v. 2
traveler n. 3
tray n. 3
treasure n./v. 2
treasury n. 6
treat(ment) v./(n.) 1
treaty n. 5
tree n. 1
trek n./v. 6
tremble v./n. 4
tremendous adj. 4
trend n. 3
trial n. 2
triangle n. 2
tribal adj. 4
tribe n. 3
tribute n. 5
trick n./v. 2
tricky adj. 3
trifle n./v. 6
trigger n./v. 5
trillion n. 6
trim v./n./adj. 5
trip n./v. 1
triple adj./v./n. 5
triumph n./v. 4
trivial adj. 5
troop n. 3
trophy n. 5
tropic n./adj. 6
tropical adj. 3
trouble n./v. 1
troublesome adj. 4
trout n. 6
truck n. 1
true adj./adv./v. 2
trumpet n. 3
trunk n. 3
trust v./n. 2
trustee n. 6
truth n. 2
truthful adj. 3
try v./n. 1
tub n. 3
tube n. 2
tuck v./n. 6
tug n./v. 3
tuition n. 5
tumble v./n. 4
tumor n. 5
tuna n. 5
tune n./v. 3
tunnel n./v. 3
turmoil n. 6
turn v./n. 1
turtle n. 2
tutor n./v. 3
twice adv. 1
twig n. 4
twilight n. 6
twin n. 3
twinkle n./v. 6
twist n./v. 3
type n./v. 1
typhoon n. 2
typical adj. 2
ultimate adj./n. 5
umbrella n. 2
unanimous adj. 6
uncle n. 1
uncover v. 5
under prep./adv. 1
undergo v. 5
underline v./n. 5
underlying v. 3
undermine v. 5
underneath prep./adv./n./adj. 6
underpass n. 6
understand v. 1
undertake v. 5
underway adv. 6
undo v. 5
undoubtedly adv. 5
unemployment n. 5
unfold v. 5
unification n. 6
uniform n. 1
unify v. 6
union n. 3
unique adj./n. 3
unit n. 2
unite v. 3
unity n. 3
universal adj./n. 4
universe n. 2
university n. 2
unless conj. 2
unlock v. 5
until conj./prep. 1
unveil v. 6
up adv./prep./adj./v./n. 1
update n./v. 5
upgrade v./n. 5
upload v. 2
upon prep. 2
upper adj. 2
upright adv./adj./n. 6
uprising n. 6
upset adj./v./n. 2
upstairs adv./adj./n. 2
upward adj. 6
upward/upwards adv. 6
urban adj. 3
urge n./v. 4
urgency n. 6
urgent adj. 4
usage n. 4
use v./n. 1
used adj. 2
useful adj. 1
user n. 2
usher v./n. 6
usual adj. 2
usually adv. 1
utensil n. 6
utility n. 5
utilize v. 5
utter adj./v. 6
vacancy n. 4
vacant adj. 3
vacation n./v. 2
vaccine n. 6
vacuum n./v. 5
vague adj. 5
vain adj. 4
valid adj. 5
valley n. 2
valuable adj. 2
value n./v. 2
van n. 3
vanilla n. 6
vanish v. 3
vanity n. 6
vapor n. 6
variable n./adj. 5
variation n. 5
variety n. 3
various adj. 3
vary v. 3
vase n. 3
vast adj. 4
vegetable n. 1
vegetarian n. 4
vehicle n. 3
veil n./v. 6
vein n. 5
velvet n./adj. 6
vendor n. 5
venture n./v. 5
venue n. 5
verbal adj./n. 5
verdict n. 5
versatile adj. 6
verse n. 3
version n. 5
versus prep. 5
vertical adj./n. 5
very adv. 1
vessel n. 4
vest n. 3
veteran n. 5
veterinarian/vet n. 6
veto n./v. 6
via prep. 5
viable adj. 5
vibrate v. 6
vibration n. 6
vice n. 6
vicious adj. 5
victor n. 6
victory n. 2
video n./v./adj. 1
view n./v. 2
viewer n. 5
viewpoint n. 5
vigor n. 6
vigorous adj. 6
villa n. 6
village n. 2
villain n. 6
vine n. 6
vinegar n. 5
vineyard n. 6
violate v. 4
violation n. 4
violet adj./n. 3
violin n. 1
violinist n. 6
virtual adj. 5
virtue n. 4
virus n. 4
visa n. 5
visible adj. 3
vision n. 3
visit v./n. 1
visitor n. 1
visual adj. 4
vital adj. 4
vitality n. 6
vitamin n. 3
vivid adj. 3
vocabulary n. 3
vocal adj./n. 5
vocation n. 6
vocational adj. 6
voice n. 1
volcano n. 5
volleyball n. 3
volume n. 3
voluntary adj. 4
volunteer n./v. 4
vote n./v. 2
voter n. 3
voucher n. 5
vow n./v. 5
vowel n. 6
voyage n./v. 4
vulnerable adj. 5
wag v./n. 6
wage(s) n. 3
wagon n. 3
waist n. 2
wait v./n. 1
waiter/waitress n. 2
wake v. 1
waken v. 4
walk v./n. 1
wall n. 1
wallet n. 2
walnut n. 6
wander v./n. 3
want v./n. 1
ward n./v. 6
wardrobe n. 6
warehouse n./v. 5
warm adj./v. 1
warmth n. 3
warn v. 3
warrant n. 6
warranty n. 6
wary adj. 5
wash v./n. 2
waste n./v. 2
watch v./n. 1
water n./v. 1
waterfall n. 3
watermelon n. 2
waterproof adj./v. 6
wave n./v. 1
wax n./v. 3
way n. 1
we (us, our, ours, ourselves) pron. 1
weak adj. 1
weaken v. 3
wealth n. 2
wealthy adj. 3
wear v. 1
weary adj./v. 6
weather n./v. 1
weave v./n. 3
web n. 3
website n. 4
wed v. 3
wedding n. 2
week n. 1
weekday n. 2
weekend n./v. 1
weekly adj./adv./n. 3
weep v. 3
weigh v. 2
weight n. 2
weird adj. 5
welcome v./adj./n. 1
welfare n. 4
well adv./adj./n. 1
west n./adj./adv. 1
western adj./n. 2
wet adj./v. 1
whale n. 2
wharf n./v. 6
what pron./adj. 1
whatever adj./pron. 2
whatsoever adj./pron. 5
wheat n. 3
wheel n. 2
wheelchair n. 5
when adv./conj./pron. 1
whenever conj./adv. 2
where conj./adv./pron./n. 1
whereabouts n./adv. 5
whereas conj. 5
wherever adv./conj. 2
whether conj. 1
which pron./adj. 1
while conj./n./v. 1
whine n./v. 5
whip n./v. 3
whisper n./v. 2
whistle n./v. 3
white adj./n. 1
who pron. 1
whoever pron. 2
whole adj./n. 2
wholesale adj./adv./n./v. 6
wholesome adj. 6
whom pron. 2
whose pron. 1
why adv./n. 1
wicked adj. 3
wide adj./adv. 1
widen v. 3
widespread adj. 5
widow/widower n. 6
width n. 2
wife n. 1
wig n. 5
wild adj./adv./n. 2
wilderness n. 5
wildlife n. 5
will aux./n. 1
willing adj. 2
win v./n. 1
wind n./v. 1
window n. 1
windshield n. 5
windy adj. 2
wing n. 2
wink n./v. 4
wipe v./n. 3
wire n. 2
wisdom n. 3
wise adj. 1
wish v./n. 1
wit n. 4
witch/wizard n. 4
with prep. 1
withdraw v. 4
wither v. 5
withhold v. 6
within prep./adv. 2
without prep./adv. 1
witness n./v. 4
witty adj. 5
woe n. 6
wolf n. 2
woman n. 1
wonder v./n. 2
wonderful adj. 1
wood(s) n. 2
wooden adj. 2
woodpecker n. 6
wool n. 2
word n. 1
work n./v. 1
workbook n. 2
worker n. 1
workforce n. 6
workout n. 4
workplace n. 4
workshop n. 5
world n. 1
worm n./v. 2
worry v./n. 1
worse adj./adv./n. 2
worship n./v. 5
worst adj./adv./n. 2
worth adj./n. 2
worthwhile adj. 5
worthy adj. 5
wound n./v. 2
wrap v./n. 3
wreck n./v. 4
wrestle v./n. 6
wrinkle n./v. 6
wrist n. 3
write v. 1
writer n. 1
wrong adj./adv./n./v. 1
yacht n./v. 5
yam n. 2
yard n. 1
yawn n./v. 4
year n. 1
yearly adj./adv. 3
yearn v. 6
yell v./n. 3
yellow adj./n./v. 1
yes/yeah adv./n. 1
yesterday adv./n. 1
yet adv./conj. 1
yield v./n. 5
yoga n. 6
yogurt n. 6
yolk n. 3
you (your, yours, yourself, yourselves) pron. 1
young adj./n. 1
youngster n. 3
youth n. 2
youthful adj. 4
zebra n. 2
zero n. 1
zipper n./v. 3
zone n./v. 3
zoo n. 1
zoom v./n. 6
`;

// 打字詞形、詞頻及簡短釋義另列。詞頻依 FrequencyWords (CC BY-SA 4.0)，
// 釋義參考 ECDICT (MIT) 並以 OpenCC 轉換。這些欄位不屬於大考中心原表。
const EN_PRACTICE_NOTES = `
you,28787591,你
the,22761659,這個/那
to,17099834,到/向
it,13631703,它
and,10572938,和
that,10203742,那個
of,8915110,的
in,7337058,在裡面
what,6900164,什麼
we,6755687,我們
me,6444985,我
this,5739788,這個
he,5516364,他
for,5174060,為了
my,4938948,我的
on,4821861,在上面
have,4764010,有
your,4610945,你的
do,4419883,做
no,4374975,不/沒有
not,4262273,不
be,4210868,是/成為
know,3892394,知道
can,3826118,可以
with,3806977,和/用
but,3631462,但是
all,3544700,全部
so,3434152,所以
just,3334392,只是/剛剛
there,3148528,那裡
here,3138591,這裡
they,3060204,他們
like,2983027,喜歡/像
get,2883193,得到
she,2778359,她
go,2738504,去
if,2630800,如果
right,2576821,對/右邊
out,2510010,出去
about,2487348,關於
up,2459855,向上
at,2431398,在
him,2431059,他
now,2298830,現在
come,2203919,來
well,2159909,很好
her,2154982,她的
how,2140365,如何
yeah,2000641,是
will,1969807,意志
want,1950845,想要
think,1839473,想/認為
as,1792220,作為/像
see,1781493,看見
good,1741730,好的
who,1734491,誰
why,1722797,為什麼
from,1709582,從
let,1705262,讓
his,1666361,他的
yes,1634050,是的
when,1531731,何時
time,1453708,時間
an,1449181,一
okay,1428884,好
back,1405024,回來/背
look,1348467,看
us,1346903,我們
them,1327509,他們
where,1322226,哪裡
take,1312232,拿/帶
then,1275502,然後
or,1267646,或者
our,1191941,我們的
tell,1176290,告訴
really,1174710,實際上
man,1173588,男人
some,1166914,一些
say,1153915,說
by,1090424,藉由
need,1040131,需要
something,1038638,某事
too,1022558,也
more,1010390,更多
way,1000182,路
down,978966,向下的
make,963885,製作
very,945653,真正的
never,930831,從不
only,887363,唯一的
people,885915,人
over,880841,結束
because,880112,因為
little,869522,一點點
please,842120,請
love,830324,愛
mean,821275,低劣的
sorry,818019,抱歉
give,811919,彈性
off,799351,關著的
am,785830,be的單數第一
thank,773577,感謝
any,767968,任何的
even,744544,平坦的
much,738599,大量
sure,709390,確信
thing,697528,事物
these,683128,這些
help,666286,幫忙
first,656387,首先
into,655747,進入...之內
anything,640206,任何事
still,639540,蒸餾室
find,626520,發現
life,624596,生活
nothing,622415,無
sir,619500,先生
day,617674,天
work,611677,工作
their,601171,他們的
again,590019,再一次
maybe,581087,也許
must,580931,必須
before,578606,在...之前
other,577197,其他的
wait,574752,等待
stop,574016,停止
call,572997,呼叫
after,572761,在...之後
talk,567036,談話
away,564268,離去
than,561014,比
thought,558542,想法
home,556894,家
night,556318,夜
put,552246,放
great,545768,大的
those,528404,那些
last,527395,最後的
better,520328,較好的
everything,519795,每件事物
new,508486,新的
always,503417,總是
keep,498392,生計
long,496267,長的
leave,478282,許可
money,471643,金錢
around,471463,包圍
name,455543,名字
place,444863,地方
ever,444088,曾經
feel,444014,感覺
father,437537,父親
guy,435832,家夥
old,431911,以前
which,422483,哪一個
big,417218,大的
lot,411660,運氣
hello,405534,你好
nice,405497,美好的
believe,403874,相信
girl,402557,女孩
someone,401162,有人
fine,400530,罰款
kind,392242,種類
house,388585,房子
every,388520,每一
ok,388338,好
through,388127,穿越
being,386528,存在
course,381816,課程
stay,378726,停留
left,378587,左邊的
enough,376973,充足
may,373526,五月
mother,372846,母親
wrong,370949,錯誤的
world,370620,世界
bad,369996,壞的
today,366395,今天
listen,365791,聽
another,365421,另外的
understand,365210,理解
hear,360665,聽到
remember,358291,記得
ask,354323,問
own,352542,自己的
same,348167,相同的
show,347408,顯示
else,340756,別的
found,337382,建立
next,335573,下一個
care,330956,小心
car,330261,汽車
son,325997,兒子
try,325748,嘗試
woman,324673,女人
many,314850,多數
mind,312927,思想
friend,308204,朋友
best,307071,最好的
morning,303550,早晨
boy,302508,男孩
together,302404,一起
yourself,302013,你自己
job,298911,工作
saw,297985,鋸子
family,294543,家庭
real,294536,真的
without,290509,沒有
baby,290496,嬰孩
room,290206,房間
already,287837,已經
move,283807,移動
most,283006,最多
live,281046,活的
miss,280930,失誤
both,270720,兩者的
once,269704,一次
ready,267268,預備好的狀態
head,266844,頭
used,263566,使用過的
idea,263097,主意
hold,262367,把握
happy,262141,快樂
door,261118,門
such,261104,如此的
brother,259877,兄弟
also,259803,也
pretty,259500,漂亮的
bit,258929,少量
yet,257947,還
whole,257109,全部
start,256417,驚起
use,256079,使用
while,255970,一會兒
since,254427,自...以後
wife,254038,妻子
guess,250320,猜測
tomorrow,248729,明天
matter,247812,事件
meet,247466,會
bring,247343,帶來
tonight,246514,今晚
everyone,246032,每個人
run,244200,跑
hard,242871,堅硬的
alone,240475,孤獨的
myself,240460,我自己
school,240176,學校
end,237387,結束
phone,235246,電話
play,233865,遊戲
problem,232325,問題
few,231375,很少的
ago,229751,以前
open,229669,公開
anyone,228332,任何人
hope,226993,希望
face,225482,臉
until,225171,直到
police,221380,警察
excuse,219855,原諒
turn,218563,轉彎
business,215855,生意
case,215274,情形
true,214773,真實的
heart,213914,心
soon,213279,不久
each,211943,每個
worry,211329,擔心
later,208878,以後
year,208705,年
watch,207949,觀察
music,207205,音樂
hand,206247,手
probably,202736,大概
beautiful,200811,美麗的
doctor,198424,醫生
sit,198149,坐
eat,197654,喫
young,194810,年輕的
second,193687,秒
water,193014,水
person,192652,人
part,192248,部分
late,191989,遲的
stuff,190629,原料
under,189347,在...之下
minute,188958,分
pay,188822,薪資
forget,188628,忘記
everybody,188532,每個人
kid,187858,小山羊
change,186962,變化
happen,186041,發生
drink,182580,飲料
far,182287,遠的
its,180594,它的
whatever,180082,無論什麼
shut,178378,關閉
hit,177770,打擊
easy,177337,容易的
check,176507,檢查
deal,174929,交易
different,174657,不同的
means,174311,方法
point,174205,點
inside,174081,內部
somebody,171596,了不起的人
mine,170636,礦
body,168798,身體
afraid,168774,害怕的
sleep,168103,睡眠
chance,167981,機會
dear,167351,親愛的人
quite,166980,相當
anyway,166702,無論如何
close,166677,結束
party,166137,宴會
fun,165693,樂趣
against,165033,反對
word,164938,話
important,164386,重要的
set,164165,日落
shall,164162,將
story,164040,故事
number,163259,數
daughter,163071,女兒
least,162905,最少
hurt,161421,傷害
wish,160204,希望
moment,159995,片刻
week,159444,星期
husband,159394,丈夫
rest,158976,休息
married,157817,已婚的
fire,157532,火
game,157501,比賽
nobody,157014,小人物
side,155667,旁邊
stand,155391,站立
read,154667,讀
though,154479,然而
cut,154407,切口
sister,154095,姐妹
between,152520,在...之間
child,151864,孩子
speak,150927,說
behind,148469,在後地
almost,148405,幾乎
truth,148389,事實
able,147205,能乾的
lady,147121,淑女
reason,144399,理由
trouble,143235,煩惱
break,143107,休息
city,142573,城市
walk,142055,走
town,141835,城鎮
trust,141327,信任
office,141140,辦公室
question,140970,問題
yours,140553,你的
welcome,140327,歡迎
high,140078,高度
couple,138996,對
half,138527,一半
cool,138139,涼爽
free,137598,自由的
either,137448,任一的
power,136611,力
buy,136137,買
honey,135631,蜂蜜
front,135341,前面
team,134358,隊
answer,134088,答案
line,132433,列
send,131999,發送
news,131599,新聞
bed,131445,牀
hurry,130182,匆忙
full,129735,全部
save,129390,救球
sometimes,128779,有時
become,128716,變成
along,128220,平行地
food,127657,食物
outside,127251,外面
light,126657,光
dog,125769,狗
country,125731,國家
clear,125730,清楚的
order,125446,次序
fact,124995,事實
lord,124880,統治者
captain,124874,船長
hot,123994,熱的
funny,123924,好笑的
black,123718,黑色
alive,122833,活著的
pick,122698,精選
feeling,122065,摸
cause,121264,原因
ahead,120295,領先的
lose,118712,遺失
king,118230,國王
plan,118129,計畫
dinner,117970,晚餐
sort,117267,種類
boss,116736,老板
promise,115908,諾言
safe,114104,保險箱
book,113963,書
white,112881,白色
hour,112782,小時
anybody,112582,任何人
small,112316,小的
perfect,112229,完成時
special,110344,專輯
himself,109748,他自己
perhaps,109240,也許
serious,108774,嚴肅的
sick,108596,病人
company,108073,公司
scared,107906,害怕的
uncle,107826,叔父
poor,107444,貧窮的
red,106589,紅的
past,106439,過去
earth,106394,地球
possible,106080,可能的
touch,105846,觸覺
sound,105298,聲音
top,105282,頂部
win,102956,贏得
glad,102848,高興的
control,102782,控製
human,102595,人
drive,102436,駕車
hair,101852,頭髮
luck,101228,運氣
air,100137,空氣
finally,99904,最後
fast,99084,快速的
cold,99032,感冒
seem,98575,象是
hospital,98076,醫院
street,98007,街道
hang,97778,懸掛
dance,97339,跳舞
meeting,97328,會議
till,97044,直到
catch,96609,捕捉
follow,96529,跟隨
sense,96442,感應
lie,95930,謊言
evening,95321,傍晚
master,95131,主人
dream,95089,夢
write,94964,書寫
million,94514,百萬
voice,94104,聲音
rather,94057,寧可
sweet,94057,甜蜜
sign,92512,符號
lucky,92377,幸運的
somewhere,92265,到某處
quiet,90552,安靜
less,90011,較少
pull,89880,拉
beat,89787,心跳
careful,89667,小心的
coffee,89650,咖啡
return,89451,回來
secret,89236,祕密
date,88407,日期
fall,87762,落下
fault,87420,過錯
straight,87378,直線
song,86877,歌
future,86832,未來
road,85751,路
calm,85638,平穩
wonderful,85617,令人驚奇的
mad,85366,瘋狂的
drop,85186,滴
learn,84936,學習
step,84882,步驟
early,84836,早的
explain,84368,解釋
clean,84238,乾淨的
piece,84224,塊
yesterday,83823,昨天
throw,83679,投
picture,83461,圖畫
land,83422,陸地
wonder,82903,奇跡
worth,82559,價值
darling,82240,親愛的
president,81980,總統
eye,81953,眼睛
quick,81548,快的
figure,81048,數字
state,80818,州
strong,80501,強壯的
none,80315,一點也不
act,79020,行動
weird,78317,怪異的
law,78264,法律
report,77824,報告
goodbye,77514,再見
missing,77326,不見的
choice,77197,選擇
chief,76951,領袖
wedding,76940,婚禮
strange,76863,奇怪的
general,76816,一般
pain,76799,痛苦
pass,76635,經過
tired,76540,疲累的
class,76489,班級
officer,76015,軍官
wake,75776,叫醒
worse,75595,更壞的事
busy,75557,忙碌的
mistake,74957,錯誤
court,74580,法院
building,74492,建築物
finish,74299,完成
during,74298,在...的時候
age,74262,年齡
ship,74224,船
marry,73938,與...結婚
sell,73802,賣
dark,73770,黑暗
system,73678,係統
suppose,73465,推想
evidence,73113,根據
movie,73070,電影
ride,73070,騎馬
mouth,72733,嘴
tv,72054,電視
forgive,71915,原諒
born,71906,天生的
imagine,71873,想像
information,71840,消息
instead,71571,作為替代
security,71503,安全
film,71407,軟片
month,71163,月
unless,70979,除非
train,70974,火車
wear,70955,穿著
clothes,70929,衣服
hotel,70659,旅館
round,70043,圓
expect,69614,預期
sing,69575,唱
terrible,69499,可怕的
bag,69186,袋子
history,69119,歷史
blue,68839,藍色
near,68790,近的
broke,68629,一文不名的
station,68571,車站
forever,68510,永遠
frank,68472,坦白的
except,68440,除
message,68305,消息
entire,68282,整個
table,67702,桌子
across,67595,越過
rock,67361,巖石
lovely,67236,可愛的
handle,67089,柄
middle,66734,中央
protect,66508,防衛
floor,66456,地板
swear,66157,發誓
spend,66119,花費
situation,66029,情形
ring,66018,環
anywhere,65981,無論何處
dangerous,65974,危險的
bill,65959,帳單
army,65795,軍隊
lead,65756,鉛
fair,65474,展覽會
letter,65448,信
sun,65448,太陽
attention,65421,注意
club,65275,俱樂部
simple,65090,簡單的
interesting,65082,有趣的
space,64991,位置
test,64969,測試
box,64788,盒子
group,64761,團體
single,64614,單身的
marriage,64465,婚姻
join,64456,參加
fear,64352,恐怖
peace,64262,和平
force,63737,力量
short,63714,短的
normal,63676,常態
present,63307,現在
enjoy,63294,享受
mike,63219,偷懶
horse,62923,馬
ground,62860,土地
count,62763,計算
area,62755,區域
charge,62746,指控
honor,62722,榮譽
lunch,62582,午餐
radio,62502,無線電
ball,62325,球
surprise,62170,驚奇
paper,62166,紙
key,62153,鑰匙
boat,62148,船
gold,61935,黃金
fish,61813,魚
mark,61805,標志
accident,61671,意外事件
government,61646,政府
cover,61052,蓋子
certain,61050,確定的
interested,61029,感興趣的
deep,60938,深的
star,60903,星
sea,60812,海
agree,60716,同意
detective,60633,偵探
major,60560,主修課
stick,60548,棍
offer,60444,給予
difficult,60404,困難的
smart,60397,聰明的
personal,60381,私人的
record,60360,記錄
hide,60133,獸皮
whether,59993,是否
bank,59962,銀行
trip,59906,旅行
relax,59715,放鬆
public,59687,公衆
list,59557,目錄
afternoon,59466,午後
brain,59464,腦
fix,59349,使固定
proud,59309,驕傲的
service,59277,服務
tea,59277,茶
forward,59064,向前的
angry,58748,生氣的
park,58713,公園
soul,58677,靈魂
rich,58651,富裕的
agent,58608,代理商
blow,58531,吹
dress,58429,服裝
scene,58017,場
respect,57647,尊敬
ice,57545,冰
mess,57542,食堂
tough,57486,惡棍
sad,57179,憂愁的
cell,57033,單元
share,56854,部分
camera,56757,照相機
within,56709,內部
card,56659,卡片
fly,56595,蒼蠅
laugh,56460,笑
smell,56399,味道
honest,56234,誠實的
often,55998,時常
third,55750,第三
visit,55638,拜訪
judge,55336,法官
window,55285,窗戶
hungry,55259,飢餓的
dare,55131,挑戰
relationship,55128,關係
prove,55079,證明
private,54978,私人的
wall,54813,牆
seat,54615,座
position,54449,位置
lieutenant,54321,中尉
realize,54306,了解
especially,54148,尤其
machine,54140,機器
art,54096,藝術
pleasure,54085,快樂
college,53933,學院
cry,53674,叫聲
neither,53452,皆不
accept,53291,接受
besides,53110,除...之外
queen,53006,王後
teacher,53004,教師
sake,52827,目的
carry,52734,進位
teach,52731,教
apartment,52714,房間
upset,52565,弄翻的
green,52557,綠色
cute,52240,可愛的
professor,52026,教授
contact,51750,聯係
joke,51728,笑話
cop,51701,警官
huge,51581,極大的
store,51492,商店
lawyer,51332,律師
doubt,51287,懷疑
continue,51279,繼續
appreciate,51258,賞識
cat,51175,貓
shop,50976,商店
village,50792,村莊
quit,50649,離開
field,50617,領域
decision,50446,決定
south,50364,南方
slow,50276,慢的
laughter,50196,笑
island,50107,島
glass,50103,玻璃
cash,49976,現金
hundred,49823,百
whose,49808,誰的
difference,49743,不同
plane,49704,平面
push,49690,推
north,49107,北方
tree,49017,樹
madam,48931,女士
gift,48891,禮物
truck,48807,卡車
bear,48674,熊
board,48666,木板
grab,48653,抓握
magic,48484,魔術
support,48351,支持
partner,48247,合夥人
reach,48221,伸出
wind,48063,風
thousand,47934,千
experience,47824,經歷
upon,47699,在...之上
computer,47672,電腦
planet,47564,行星
bus,47534,公共汽車
dirty,47462,骯髒的
search,47439,搜尋
usually,46770,通常
jump,46358,跳躍
rid,46242,免除
knock,46228,敲
owe,46153,虧欠
grow,46010,種植
worst,45845,最壞
aunt,45834,阿姨
river,45834,河
patient,45828,病人
kitchen,45812,廚房
final,45614,期末考試
escape,45553,逃亡
moon,45422,月亮
arms,45390,武器
address,45332,住址
match,45223,比賽
grand,45183,莊重的
nervous,44913,神經緊張的
choose,44853,選擇
themselves,44832,他們自己
decide,44806,決定
mate,44782,配偶
press,44624,壓
bother,44619,煩擾
foot,44588,腳
blame,44534,過失
type,44489,類型
mission,44289,任務
heaven,44231,天堂
race,44089,種族
risk,44005,冒險
further,43839,更遠的
action,43798,行動
learned,43716,有學問的
price,43671,價格
otherwise,43596,否則
fit,43502,適宜
favor,43370,好意
notice,43315,注意
awesome,43298,引起敬畏的
smile,43295,微笑
director,43294,主管
guard,43270,守衛者
begin,43130,開始
spot,43079,污點
surprised,43018,感到驚訝的
innocent,42962,無罪的
narrator,42916,講述者
herself,42884,她自己
ourselves,42731,我們自己
allow,42649,允許
gay,42536,歡快的
department,42487,部門
guilty,42459,犯罪的
apart,42417,成零碎
duty,42329,責任
suit,42315,套裝
bell,42299,鈴
west,42219,西方
hero,42093,英雄
stage,42074,階段
bunch,42064,串
chicken,41996,小雞
low,41837,低點
admit,41817,承認
witness,41753,證人
upstairs,41732,樓上的
arm,41726,手臂
kick,41697,踢
twice,41693,兩次
cross,41692,十字架
sergeant,41650,警察小隊長
indeed,41591,的確
gas,41535,氣體
energy,41290,精力
waste,41240,浪費
favorite,41153,喜歡的事物
taste,41080,味道
prince,40914,王子
form,40833,形狀
silly,40758,愚蠢的
mention,40753,提到
build,40738,建立
throat,40719,咽喉
hole,40658,孔
track,40578,軌跡
lock,40462,鎖
leg,40449,腿
above,40388,在上方
breakfast,40285,早餐
engine,40282,引擎
complete,40210,完全的
video,40195,影像
applause,40194,鼓掌
however,40098,然而
pressure,40065,壓
fresh,40049,新鮮的
sky,39986,天空
study,39882,學習
burn,39874,燒
crowd,39856,羣衆
treat,39803,宴請
roll,39791,卷
double,39770,兩倍
spirit,39556,精神
danger,39518,危險
cost,39485,代價
empty,39482,空的
level,39476,水準
memory,39331,記憶
itself,39330,它本身
interest,39252,興趣
nose,39194,鼻子
following,39136,下列各項
bathroom,39095,浴室
ray,38995,光線
band,38918,帶子
excited,38640,興奮的
flight,38504,飛行
nature,38496,自然
raise,38449,上升
pop,38419,砰然聲
client,38407,客戶
neck,38371,脖子
suspect,38365,被懷疑者
warm,38355,暖和的
extra,38335,額外的事物
bottle,38229,瓶子
van,38223,貨車
heavy,38220,重的
wild,38162,荒野
ridiculous,38121,荒謬的
simply,38100,簡單地
animal,38036,動物
camp,37907,露營
medical,37844,醫生
shame,37793,羞恥
whom,37735,誰
bird,37711,鳥
majesty,37699,最高權威
famous,37634,出名的
asleep,37535,睡著的
beauty,37515,美
driver,37474,駕駛員
rain,37417,雨
awful,37405,可怕的
large,37373,大的
local,37344,地方性的
deserve,37283,該得到
stone,37203,石頭
grace,37180,優雅
consider,37165,考慮
weekend,37115,周末
lay,36984,放置
plenty,36941,充分
willing,36938,樂意的
pants,36916,褲子
skin,36861,皮膚
excellent,36849,優良的
beach,36841,海灘
faith,36815,信心
beg,36807,乞求
responsible,36781,有責任的
military,36733,軍隊
opportunity,36711,機會
common,36698,通常的
bottom,36680,底部
whoever,36535,任何人
cook,36531,廚子
justice,36481,正義
hall,36354,門廳
commander,36345,司令官
main,36292,主要部分
necessary,36124,必要的
although,36046,雖然
princess,36046,公主
rose,35942,玫瑰
hat,35828,帽子
corner,35734,角落
code,35711,代碼
note,35701,筆記
due,35669,應得的東西
correct,35595,正確的
apologize,35587,道歉
language,35569,語言
fellow,35335,男人
several,35232,幾個的
leader,35155,領導者
restaurant,35126,餐館
east,35109,東方
blind,35066,蒙蔽物
cup,35016,杯子
tight,34972,緊的
conversation,34935,會話
nor,34821,也不
speed,34794,速率
health,34788,健康
advice,34773,忠告
beyond,34595,超過
rule,34517,規則
hardly,34482,剛剛
inspector,34442,檢查員
cousin,34395,堂兄弟姊妹
trial,34375,審判
emergency,34359,緊急狀況
somehow,34291,不知何故
account,34088,報告
file,33969,檔案
angel,33922,天使
tape,33904,帶子
milk,33863,奶
powerful,33854,有力的
manager,33775,經理
practice,33775,實踐
pardon,33755,原諒
vote,33737,投票
national,33697,國家的
career,33682,事業
minister,33653,部長
super,33639,跑龍套角色
natural,33540,自然的
copy,33489,副本
plus,33414,加上
cake,33256,蛋糕
freedom,33196,自由
among,33190,在...之中
breath,33176,呼吸
operation,33161,操作
crew,33113,全體人員
challenge,33099,挑戰
market,33081,市場
meat,33050,肉
towards,33032,向
student,32987,學生
strength,32950,力量
size,32841,大小
breathe,32841,呼吸
color,32837,顏色
monster,32819,怪物
loud,32757,大聲的
photo,32757,相片
nearly,32730,幾乎
sight,32715,景觀
bridge,32588,橋
horrible,32492,可怕的
coach,32471,四輪大馬車
fantastic,32288,奇妙的
serve,32190,可作...用
center,32146,中心
pack,32110,包裹
nonsense,32097,無意義的事
doc,32073,通信部
project,32040,計畫
example,31952,例子
trick,31937,詭計
science,31833,科學
travel,31791,旅行
incredible,31786,難以置信的
character,31657,個性
survive,31440,比...活得長
target,31415,目標
feed,31409,飼料
nurse,31406,護士
fake,31355,假貨
oil,31269,油
belong,31225,屬於
remain,31135,保持
original,31108,最初的
onto,31052,在...之上
credit,31029,信用
discuss,30922,討論
research,30907,研究
view,30874,視野
chair,30826,椅子
strike,30801,罷工
fill,30683,裝滿
condition,30624,情況
mountain,30565,山
nowhere,30470,無處
sheriff,30458,郡治安官
brown,30395,褐色
recognize,30366,認出
audience,30335,聽衆
jealous,30274,嫉妒的
pretend,30225,假裝
society,30208,社會
shirt,30183,襯衫
comfortable,30156,舒服的
meaning,30144,意義
guest,30128,客人
dry,30102,乾的
female,29953,女性
release,29892,釋放
universe,29765,宇宙
prepare,29762,準備
opinion,29749,意見
soldier,29719,軍人
wash,29707,洗
program,29668,節目
heat,29645,熱
usual,29636,平常的
ticket,29625,票
prefer,29606,寧可
aware,29598,知道的
male,29548,男人
base,29547,底部
lift,29528,舉起
lab,29504,實驗室
command,29479,命令
proof,29430,證據
cream,29378,乳酪
create,29323,創造
afford,29290,買得起
total,29264,全體的
birth,29167,出生
noise,29049,噪音
social,28990,社會的
brilliant,28972,光輝的
tie,28920,帶子
ours,28853,我們的
mister,28739,先生
focus,28619,焦點
exist,28526,存在
draw,28503,拉
purpose,28471,目的
bullet,28377,子彈
lately,28340,近來
season,28290,季節
suggest,28213,提議
joy,28200,歡喜
distance,28199,距離
whenever,28151,每當
issue,28140,發行
process,27930,程式
shower,27901,陣雨
weak,27884,不牢固的
lonely,27863,孤單的
tiny,27829,很少的
desk,27820,書桌
pool,27818,池
property,27815,財產
settle,27798,有背長椅
weight,27761,重
gang,27722,隊
bite,27719,咬
interview,27692,面談
surgery,27630,外科
mayor,27530,市長
ancient,27510,古代的
handsome,27462,英俊的
staff,27397,全體人員
unit,27376,單位
fan,27372,風扇
gentleman,27345,紳士
introduce,27302,介紹
fate,27299,命運
split,27273,劈開
add,27132,增加
alarm,27116,驚恐
member,27112,成員
enter,27074,進入
garden,27044,花園
brave,26990,勇敢的
model,26977,模型
finger,26967,手指
medicine,26958,藥
access,26937,通路
flat,26848,平坦的
screw,26824,螺旋
weather,26740,天氣
path,26681,路徑
soft,26642,軟的
harm,26574,傷害
style,26569,風格
community,26540,社區
signal,26438,信號
nope,26427,不
speech,26393,演講
spare,26393,剩餘
shake,26384,搖動
loose,26356,發射
snow,26308,雪
lake,26265,湖
bright,26241,明亮的
roof,26204,屋頂
paint,26174,油漆
remind,26171,提醒
pal,26163,朋友
post,26113,柱
sugar,26110,糖
damage,26061,損害
silence,26053,沉默
success,25989,成功
wet,25987,溼氣
amount,25945,總數
manage,25874,處理
safety,25861,安全
block,25785,街區
fancy,25771,想象力
chef,25754,廚師
contract,25746,合約
dig,25698,挖
chest,25688,胸
trade,25560,貿易
journey,25518,旅程
stomach,25500,胃
divorce,25433,離婚
football,25398,足球
reality,25398,實在
theory,25360,理論
gate,25308,門
spread,25291,傳播
sudden,25262,突然
coat,25261,外套
cheese,25222,乳酪
spring,25184,春天
page,25183,頁
castle,25150,城堡
storm,25143,暴風雨
artist,25056,藝術家
hill,25054,小山
exciting,25052,令人興奮的
permission,24999,許可
expensive,24978,貴的
forest,24943,森林
barely,24909,幾乎不
regret,24846,遺憾
lesson,24843,課
bread,24828,面包
subject,24820,科目
legal,24785,法律的
ill,24763,疾病
mood,24739,心情
owner,24722,擁有者
loss,24625,損失
secretary,24623,祕書
likely,24527,有可能的
rent,24451,租金
connection,24450,連接
assistant,24449,助手
painting,24401,畫
rush,24375,匆促
foreign,24370,外國的
rough,24370,粗糙的東西
century,24363,世紀
pair,24293,一雙
pocket,24261,口袋
farm,24254,農場
bike,24233,自行車
obvious,24230,明顯的
professional,24205,專業人才
university,24079,大學
square,24077,正方形
grandfather,24064,祖父
genius,24032,天才
ruin,24008,毀滅
tongue,24001,舌
cancer,23935,癌
clock,23907,時鐘
ocean,23905,海洋
liar,23882,說謊者
tour,23875,旅遊
including,23813,包含
competition,23805,競爭
boring,23737,煩人的
plant,23599,植物
bless,23587,祝福
crash,23547,譁啦聲
bedroom,23542,臥室
lower,23529,低的
silver,23523,銀
defense,23479,防衛
toilet,23467,廁所
event,23463,事件
shape,23460,形狀
royal,23448,王室
cheap,23430,便宜的
romantic,23427,浪漫的
downstairs,23403,樓下
invite,23394,邀請
fortune,23379,財富
avoid,23374,避免
familiar,23348,熟悉的
telephone,23343,電話
airport,23293,飛機場
giant,23227,巨人
insurance,23218,保險
scare,23192,驚嚇
period,23158,時期
political,23126,政治的
player,23087,競賽者
repeat,23036,重複
statement,22990,陳述
china,22926,中國
delicious,22901,美味的
particular,22890,一項
proper,22889,適當的
bath,22866,沐浴
site,22834,位置
knowledge,22822,知識
celebrate,22764,慶祝
map,22726,地圖
horn,22716,角
pity,22667,遺憾
ashamed,22623,慚愧的
assume,22616,假定
glasses,22604,眼鏡
rise,22596,上升
request,22533,請求
data,22478,資料
per,22472,每一
jury,22389,陪審團
positive,22369,肯定的
attorney,22345,代理人
direction,22341,方向
location,22282,位置
grant,22210,授予
saving,22196,存款
meal,22145,一餐
deliver,22124,遞送
scary,22035,容易受驚的
regular,21961,規則的
official,21871,官員
jacket,21863,夾克
switch,21862,開關
chase,21830,追求
role,21813,角色
odd,21790,奇數的
badly,21750,嚴重地
tall,21737,高的
television,21718,電視
shock,21717,震動
pizza,21677,比薩餅
image,21669,影像
golden,21644,金的
suffer,21496,遭受
wherever,21483,無論哪裡
plate,21466,碟
appear,21449,出現
chocolate,21440,巧克力
clever,21429,聰明的
mercy,21410,仁慈
trap,21352,圈套
bang,21327,重擊
yourselves,21282,你們自己
yellow,21226,黃色
soup,21202,湯
mystery,21181,祕密
wound,21144,創傷
traffic,21084,交通
courage,21070,勇氣
hunt,21068,狩獵
rat,21042,鼠
disease,20973,疾病
council,20941,會議
appointment,20930,約會
crack,20916,裂縫
physical,20898,身體的
nation,20894,國家
source,20892,來源
healthy,20853,健康的
victory,20846,勝利
palace,20785,宮
below,20771,在下面
neighborhood,20746,附近
march,20744,三月
midnight,20723,午夜
advantage,20711,優點
pure,20685,純的
aside,20677,小聲說的話
mail,20627,郵件
dawn,20598,破曉
effect,20595,結果
spell,20592,符咒
wood,20570,木材
awake,20552,醒著的
vacation,20544,假期
grandmother,20515,祖母
modern,20496,現代人
firm,20482,公司
prime,20480,最佳部分
talent,20450,天才
piano,20426,鋼琴
license,20413,執照
concern,20376,關心
available,20347,可利用的
factory,20341,工廠
value,20324,價值
central,20322,中央的
union,20316,聯盟
mirror,20313,鏡子
studio,20312,工作室
media,20306,媒體
taxi,20268,計程車
iron,20252,鐵
desire,20229,欲望
monkey,20211,猴子
pride,20205,驕傲
miracle,20179,奇跡
swim,20171,遊泳
hook,20015,鉤
protection,19995,保護
ear,19950,耳朵
treatment,19950,治療
metal,19938,金屬
disappear,19933,消失
grateful,19921,感謝的
treasure,19899,寶物
rescue,19892,援救
capable,19848,有能力的
result,19823,結果
governor,19790,州長
text,19730,文本
remove,19723,移動
performance,19713,施行
rate,19700,比率
scream,19681,尖叫聲
desert,19666,沙漠
vehicle,19664,交通工具
zero,19582,零
curious,19576,好奇的
bone,19546,骨頭
edge,19515,邊緣
load,19510,負荷
boom,19432,繁榮
former,19422,從前的
holiday,19399,假日
sue,19375,控告
arrive,19306,到達
decent,19294,有分寸的
tip,19263,頂
fail,19258,失敗
bride,19249,新娘
penny,19236,便士
claim,19233,要求
friendship,19225,友誼
desperate,19211,不顧一切的
flower,19199,花
dramatic,19189,戲劇性的
refuse,19168,拒絕
solve,19166,解決
theme,19163,主題
dragon,19123,龍
mostly,19116,大概
surface,19100,面
false,19075,錯誤的
cast,19073,演員陣容
junior,19055,年少者
silent,19042,沉默的
egg,19000,蛋
punch,18951,打洞器
intelligence,18945,智力
borrow,18900,借
popular,18896,通俗的
warn,18847,警告
dust,18820,灰塵
someday,18800,有一天
stranger,18791,陌生人
presence,18788,出席
tear,18766,淚滴
internet,18765,因特網
therefore,18733,因此
technology,18679,技術
toast,18638,吐司
wise,18634,明智的
wolf,18566,狼
precious,18562,寶貴的
coast,18547,海岸
material,18538,材料
uniform,18533,製服
rice,18503,米
exchange,18494,交換
convince,18445,說服
beast,18414,野獸
cow,18392,母牛
drag,18380,拖
cab,18379,計程車
ordinary,18352,平常的
successful,18352,成功的
eve,18346,前夕
creature,18303,人
separate,18291,獨立件
shift,18253,變化
exact,18213,精確的
goal,18194,目標
expert,18181,專家
direct,18122,直接的
score,18120,得分
row,18117,排
receive,18100,收到
series,18098,串聯
section,18094,區段
pilot,18070,飛行員
sale,18014,出售
destiny,18000,命運
cure,17999,治療
armed,17960,有扶手的
rare,17927,稀罕的
grade,17882,等級
juice,17879,汁
wide,17850,寬的
tower,17842,塔
solution,17830,解決
schedule,17817,時間表
explosion,17799,爆發
wheel,17795,輪子
fruit,17773,水果
victor,17768,勝利者
sacrifice,17760,犧牲
range,17758,排
button,17747,鈕扣
prisoner,17740,囚犯
pie,17716,餡餅
effort,17715,努力
youth,17703,年輕
pot,17692,盆
garage,17652,車庫
ambulance,17637,救護車
progress,17605,進步
county,17598,縣
campaign,17583,戰役
vision,17563,視覺
reporter,17553,記者
equipment,17536,裝備
mass,17516,塊
alien,17513,外國人
route,17472,路徑
defend,17469,防護
trace,17465,痕跡
nasty,17464,污穢的
magazine,17461,雜志
dump,17455,垃圾場
rude,17432,粗魯無禮的
clue,17430,線索
merry,17407,快樂的
zone,17386,地帶
senior,17374,年長者
freeze,17372,凍結
emperor,17360,皇帝
incident,17339,事件
snake,17335,蛇
lily,17324,百合
actor,17318,男演員
newspaper,17312,報紙
sentence,17312,句子
friendly,17294,友好的
anger,17258,忿怒
learning,17252,學問
spy,17251,間諜
sharp,17246,半升音調
shadow,17240,陰影
warrant,17239,授權
elevator,17231,電梯
kingdom,17231,王國
squad,17220,班
shoulder,17198,肩
wave,17194,波
sometime,17142,以前的
attitude,17122,態度
negative,17091,否定
screen,17070,幕
bored,17028,無聊的
similar,17016,相似的
chain,16978,鏈
bull,16952,公牛
collect,16907,收集
gorgeous,16895,華麗的
passion,16878,激情
writer,16877,作家
empire,16875,帝國
hire,16865,租金
estate,16813,不動產
device,16734,裝置
hug,16724,緊抱
design,16691,設計
movement,16686,運動
thunder,16685,雷
object,16680,物體
pen,16656,鋼筆
politics,16636,政治
despite,16632,輕視
climb,16614,攀登
conference,16610,會議
provide,16609,提供
seek,16595,尋求
earn,16558,賺得
trash,16555,垃圾
valley,16540,山谷
fashion,16521,流行
episode,16500,插曲
prize,16489,獎賞
debt,16464,債務
wire,16416,電線
circle,16410,圓周
approach,16374,接近
stock,16373,樹乾
percent,16352,百分比
tail,16347,尾部
education,16326,教育
library,16307,圖書館
tank,16273,槽
authority,16265,權力
current,16251,湧流
failure,16251,失敗
nightmare,16248,夢魘
glory,16221,光榮
apple,16192,蘋果
agency,16192,代理機構
border,16172,邊緣
rope,16159,繩
duck,16153,鴨子
reputation,16145,名譽
yard,16138,碼
confidence,16138,信心
beloved,16136,心愛的
lack,16112,缺乏
actual,16107,真實的
mental,16088,心智的
salt,16079,鹽
flesh,16064,肉
secure,16048,無慮的
highly,16045,非常
federal,16026,聯邦的
sand,16019,沙
emotional,16018,情緒的
setting,16012,環境
senator,15992,參議員
reward,15944,報酬
theater,15940,戲院
commit,15921,委托
opposite,15870,相對的
chat,15812,閒談
bay,15777,海灣
slip,15773,滑
alert,15747,警覺的
detail,15745,細節
pink,15742,粉紅色
background,15730,背景
garbage,15709,垃圾
belt,15707,帶子
panic,15707,恐慌
agreement,15659,同意
ability,15648,能力
tiger,15646,老虎
culture,15640,文化
saint,15618,聖徒
task,15600,工作
solid,15581,固體
doll,15579,洋娃娃
intend,15570,計畫
district,15566,區域
custody,15562,監護
ignore,15550,不理睬
useful,15524,有用的
attempt,15516,嘗試
guarantee,15493,擔保
gather,15484,集合
policy,15482,政策
maid,15457,少女
childhood,15445,孩童時期
bow,15423,弓
disaster,15366,災禍
revolution,15350,革命
online,15339,聯機
coincidence,15318,巧合
perform,15312,進行
thin,15296,薄的
terrific,15296,非常好的
identity,15281,身份
crown,15281,王冠
impressive,15272,給人深刻印象的
potential,15193,潛在性
guitar,15191,吉他
committee,15152,委員會
dozen,15139,打
delivery,15137,遞送
advance,15126,前進
hunter,15097,獵人
latest,15091,最近的
swing,15079,搖擺
capital,15073,首都
dirt,15061,污垢
whistle,15045,口哨
deny,15012,否認
urgent,15006,緊急的
behavior,14984,行為
assure,14943,保證
explanation,14934,解釋
unique,14905,獨一無二的
billion,14895,十億
production,14892,製造
cruel,14872,殘酷的
mask,14863,面具
behave,14851,舉止端正
bury,14798,埋葬
massive,14789,大而重的
pathetic,14789,悲哀的
species,14775,種
loan,14751,貸款
struggle,14736,鬥爭
dish,14734,盤子
channel,14688,海峽
daily,14647,每日的
basement,14645,地下室
quarter,14642,四分之一
bound,14619,躍
navy,14616,海軍
article,14614,文章
guide,14614,引導者
transfer,14609,遷移
quality,14596,品質
couch,14529,長沙發
cheer,14507,愉快
shoe,14489,鞋
title,14488,頭銜
shy,14479,驚跳
punishment,14476,處罰
closet,14440,壁櫥
fever,14430,發燒
coward,14421,懦弱的人
flash,14418,閃光
bowl,14401,碗
sensitive,14396,敏感的
supply,14396,補給
dollar,14367,美元
tone,14366,音調
confess,14303,承認
demand,14303,要求
museum,14302,博物館
drama,14284,戲劇
suspicious,14279,可疑的
adult,14267,成人
steady,14241,穩定的
sandwich,14200,三明治
joint,14190,連接處
package,14169,包裹
possibility,14141,可能性
civil,14131,市民的
baseball,14106,棒球
express,14103,快車
miserable,14078,悲慘的
lion,14069,獅子
shine,14055,光澤
argue,14042,提出理由
trail,14033,蹤跡
option,14026,選擇權
recall,14021,回憶
mighty,14014,有勢力的人
collection,14008,收集
accent,13993,重音
mobile,13970,移動的
customer,13954,消費者
charity,13935,慈悲
flag,13907,標志
balance,13887,平衡
nuclear,13873,核子的
wallet,13863,皮夾
shout,13856,呼喊
impression,13849,印象
reaction,13825,反應
network,13816,網路
version,13814,一種描述
concert,13801,音樂會
gear,13780,齒輪
diamond,13777,鑽石
singer,13777,歌手
defeat,13775,敗北
lane,13771,小路
blast,13764,一陣風
anytime,13761,任何時候
ceremony,13753,典禮
league,13742,同盟
orange,13738,柑橘
specific,13708,特效藥
plastic,13694,塑料
crisis,13690,危機
term,13676,術語
self,13657,自己
offering,13655,提供
bud,13654,芽
rip,13626,裂痕
mysterious,13617,神祕的
entrance,13616,入口
tunnel,13593,隧道
neighbor,13590,鄰居
aboard,13582,在船上
sweat,13581,汗
afterwards,13540,然後
comfort,13536,舒適
gym,13513,+體育館
surrender,13513,交出
crush,13497,壓碎
stress,13446,壓力
cave,13446,洞
wing,13445,翅膀
arrange,13442,安排
comrade,13438,同志
noble,13437,貴族
launch,13420,下水
mix,13418,混合物
legend,13418,傳說
golf,13415,高爾夫球
imagination,13415,想像
fox,13409,狐狸
butter,13398,奶油
tax,13389,稅
gross,13387,總數
insist,13332,堅持
classic,13308,古典作品
selfish,13305,自私的
skull,13299,頭蓋骨
bat,13294,蝙蝠
print,13293,列印
champion,13290,冠軍
therapy,13278,治療
lifetime,13272,一生
throughout,13270,到處
toward,13252,向
sauce,13249,醬油
experiment,13242,實驗
describe,13221,描述
grass,13219,草
cheat,13204,欺騙
attend,13202,參加
homework,13202,家庭作業
cap,13198,蓋子
servant,13198,僕人
steel,13177,鋼
wipe,13177,擦拭
generation,13163,一代
cabin,13159,小屋
financial,13153,財政的
industry,13143,勤勞
bond,13131,捆綁物
sheep,13127,羊
deck,13118,甲板
script,13108,手跡
brand,13107,商標
degree,13103,程度
painful,13100,痛苦的
influence,13066,影響力
fuel,13066,燃料
drawing,13056,圖畫
rabbit,13027,兔子
exercise,13015,行使
attractive,13008,吸引人的
virus,12984,病毒
plain,12952,平原
recent,12948,最近的
robot,12886,機械人
crystal,12885,水晶
confirm,12878,證實
lad,12876,青年
mile,12874,英裡
division,12873,分
scratch,12856,抓痕
ending,12835,終止
contest,12826,競賽
valuable,12803,有價值的
distant,12801,遠的
motion,12791,移動
electricity,12789,電
seal,12770,印章
standard,12762,標準
gentle,12745,溫和的
inform,12745,通知
status,12743,狀態
purse,12740,錢包
construction,12705,建築
confession,12702,承認
trigger,12698,觸發器
exit,12688,出口
response,12684,反應
cancel,12681,取消
argument,12669,爭論
principal,12667,校長
clinic,12658,診所
vice,12641,惡習
toy,12634,玩具
generous,12622,慷慨的
gain,12620,增益
jungle,12593,叢林
link,12591,環
underground,12588,地下
mistress,12573,主婦
product,12560,產品
identify,12538,識別
chip,12537,屑片
surveillance,12526,監視
routine,12497,常規
underneath,12477,在下面
temperature,12455,溫度
tribe,12451,宗族
deputy,12440,副手
headquarters,12437,總部
equal,12433,對手
reckon,12411,計算
chill,12405,寒冷
spit,12399,唾液
makeup,12393,組成
bug,12385,錯誤
nerve,12377,精神
stake,12356,樁
port,12355,港口
nephew,12340,侄子
proceed,12314,繼續進行
traitor,12303,叛逆者
outfit,12301,用具
patience,12288,耐性
foolish,12268,愚蠢的
costume,12253,裝束
pet,12235,寵物
cage,12231,籠
awkward,12197,笨拙的
pattern,12181,模範
concentrate,12157,濃縮
aim,12152,目標
thick,12143,厚的
sport,12131,運動
basic,12130,基本原理
electric,12125,電的
pleasant,12122,愉快的
cliff,12109,懸崖
nail,12105,釘子
environment,12101,環境
western,12101,西方人
average,12100,平均
ease,12094,安樂
interrupt,12088,中斷
beep,12076,短而尖的聲音
anniversary,12069,周年紀念
election,12060,選舉
forth,12049,往前
fetch,12029,取得
complex,11993,綜合體
replace,11983,代替
skip,11977,跳躍
guilt,11973,罪行
tune,11959,歌曲
conscience,11934,良心
hail,11884,冰雹
booth,11880,亭
pour,11879,流出
wrap,11865,外套
behalf,11840,利益
reasonable,11835,合理的
trunk,11828,樹乾
festival,11823,節日的
tradition,11821,傳說
beside,11813,在旁邊
motive,11808,動機
dealer,11801,經銷商
defendant,11798,被告
nearby,11769,附近的
benefit,11751,利益
adventure,11744,冒險
territory,11737,領土
apology,11723,道歉
thus,11684,如此
clay,11682,泥土
pipe,11672,管
gray,11667,灰色
goods,11659,貨物
salad,11646,色拉
loyal,11641,忠誠的
atmosphere,11639,大氣
mouse,11619,老鼠
downtown,11608,市中心區
pit,11599,深坑
rotten,11586,腐爛的
paradise,11584,天堂
meantime,11582,間隔時間
organization,11576,組織
exam,11573,考試
fairy,11562,仙女
comment,11561,注解
activity,11555,活動
frame,11555,框
knight,11542,騎士
habit,11536,習慣
shelter,11527,庇護所
flow,11524,流程
prevent,11504,預防
lend,11500,借
sample,11484,樣品
monk,11475,修道士
produce,11471,生產品
judgment,11459,裁判
laundry,11458,洗衣店
lousy,11454,污穢的
existence,11448,存在
foster,11435,收養的
ward,11428,病房
actress,11417,女演員
chairman,11416,主席
individual,11409,人
fence,11402,圍牆
sink,11400,藏垢的場所
confident,11399,有信心的
limit,11384,界限
policeman,11364,警察
reveal,11310,露出
personality,11303,個性
worker,11277,工人
intelligent,11251,聰明的
impact,11206,衝擊
relief,11188,減輕
host,11183,主人
odds,11170,可能性
patrol,11170,巡邏
circus,11167,馬戲團
mud,11166,泥
occasion,11152,場合
pulse,11145,脈衝
ad,11131,廣告
cloud,11125,雲
hers,11120,她的
signature,11114,籤字
complain,11112,抱怨
monitor,11106,監督器
pat,11084,輕拍
yell,11053,叫喊
smooth,11036,平滑的
resist,11034,抵抗
fantasy,11031,幻想
passport,11030,護照
pitch,11022,程度
hammer,11015,錘
noon,10982,正午
charm,10980,吸引力
helicopter,10980,直升機
spin,10980,旋轉
slap,10977,摑
apply,10970,塗
discover,10961,發現
previous,10960,早先的
kit,10959,裝備
photograph,10953,相片
beneath,10937,在...下方
farewell,10937,辭別
represent,10930,表現
deaf,10924,聾的
offense,10906,犯罪
citizen,10905,市民
clown,10883,小醜
snap,10881,使突然中斷
humanity,10845,人性
producer,10843,生產者
extreme,10829,極端
profile,10808,側面
oxygen,10804,氧
gene,10796,基因
shed,10791,車棚
minor,10781,未成年人
scientific,10774,科學的
chaos,10764,大混亂
rocket,10752,火箭
math,10739,數學
stubborn,10738,頑固的
intense,10734,非常的
angle,10724,角
invitation,10721,邀請
respond,10704,以...回答
procedure,10698,程式
absolute,10696,絕對的
investigate,10695,調查
tragedy,10691,悲劇
stable,10690,馬房
session,10682,期間
capture,10679,抓取
stretch,10667,伸展
bush,10666,矮樹叢
increase,10629,增加
meanwhile,10589,其時
chop,10564,肋條肉
commercial,10539,商業的
escort,10537,護送者
engagement,10535,諾言
scale,10519,刻度
worthy,10519,傑出人物
academy,10509,學院
hop,10501,單腳跳
furniture,10487,家具
engineer,10471,工程師
shark,10456,鯊魚
transport,10456,運輸
population,10449,人口
succeed,10441,成功
sneak,10416,鬼鬼祟祟做事
lightning,10394,閃電
shell,10381,貝殼
chamber,10376,室
romance,10374,冒險故事
instance,10371,建議
testify,10361,證明
pin,10355,大頭針
drill,10349,鑽孔機
necklace,10321,項鏈
loyalty,10321,忠貞
junk,10313,垃圾
southern,10300,南方人
liver,10281,肝髒
serving,10281,服務
surgeon,10278,外科醫生
jazz,10272,爵士樂
typical,10266,典型的
obey,10262,服從
dancer,10251,舞蹈演員
remote,10235,遙遠的
strategy,10205,戰略
parent,10204,父母
album,10199,粘貼簿
rubbish,10181,垃圾
helpful,10173,有幫助的
powder,10172,粉
fort,10152,堡壘
alley,10145,小路
supper,10144,晚餐
pole,10136,波蘭人
scientist,10126,科學家
fighter,10121,鬥士
highway,10103,公路
blade,10100,葉片
diet,10092,日常飲食
jet,10082,噴射流
liberty,10080,自由
widow,10080,寡婦
moral,10077,道德
award,10055,獎品
grief,10054,傷心
thirsty,10053,口渴的
random,10039,隨意
intention,10035,意圖
active,10024,活躍的
trauma,10014,外傷
headache,10008,頭痛
knee,10000,膝
novel,9997,小說
internal,9988,內在的
peaceful,9987,平靜的
aid,9965,幫助
elephant,9951,象
core,9939,核心
serial,9936,分期連載作品
divine,9926,神的
jam,9923,果醬
goat,9922,山羊
opera,9918,歌劇
objection,9894,異議
resistance,9888,抵抗力
dressing,9887,調味品
brief,9876,摘要
punish,9876,處罰
eternal,9873,永恆的
fabulous,9853,傳說的
naughty,9829,頑皮的
tend,9824,走向
tap,9813,輕打
soap,9811,肥皁
development,9803,發展
locker,9803,抽屜
global,9793,通用的
string,9786,線
bitter,9785,苦的
corn,9781,玉蜀黍
tent,9777,帳篷
propose,9771,計畫
survival,9752,生存
bend,9739,變彎曲
review,9732,檢討
connect,9723,連接
elder,9722,年長者
beard,9718,胡須
admiral,9717,艦隊司令
salary,9710,薪水
disturb,9707,擾亂
maintain,9704,維持
wealth,9699,財富
possession,9686,擁有
upper,9674,上面的
tale,9672,故事
profit,9672,利潤
colleague,9669,同事
warehouse,9667,倉庫
shore,9666,海岸
net,9660,網
insult,9659,侮辱
lemon,9653,檸檬
heal,9653,痊愈
honeymoon,9650,蜜月
appeal,9647,懇求
critical,9636,批評的
crane,9625,鶴
enormous,9624,巨大的
praise,9619,贊美
commission,9616,委任狀
fraud,9599,欺騙
branch,9598,樹枝
raw,9552,擦傷處
muscle,9544,肌肉
tense,9542,緊張的
management,9540,經營
assignment,9538,分配
blonde,9536,亞麻色的
comedy,9514,喜劇
stroke,9508,筆劃
facility,9502,容易
appropriate,9500,適當的
remarkable,9499,不平常的
symbol,9490,符號
motor,9489,馬達
ambassador,9480,大使
pile,9476,堆
soda,9472,蘇打
magnificent,9453,華麗的
steak,9450,牛排
tube,9449,管
superior,9444,長者
pan,9442,平鍋
expression,9438,表達
deadly,9410,致命的
throne,9410,王座
bee,9409,蜜蜂
tooth,9408,牙齒
wicked,9391,壞的
native,9386,本地人
poetry,9374,詩
multiple,9370,倍數
cable,9369,電纜
shortly,9364,不久
buzz,9363,嗡嗡聲
goddess,9359,女神
chin,9359,下巴
anxious,9354,憂慮的
basketball,9350,籃球
appearance,9341,出現
musical,9325,音樂片
slide,9324,滑
ultimate,9313,終極
payment,9305,付款
structure,9302,結構
lazy,9297,懶惰的
squeeze,9291,緊握
magical,9287,魔術的
admire,9273,贊美
entry,9269,登錄
injury,9265,傷害
burden,9262,負擔
manner,9260,樣子
mount,9239,乘騎用馬
battery,9237,電池
dessert,9237,餐後甜點
pound,9235,磅
motel,9233,汽車旅館
cinema,9230,電影院
fond,9227,喜歡的
reception,9216,接待
statue,9214,以雕像裝飾
fridge,9213,電冰箱
brick,9209,磚塊
abandon,9208,放棄
lap,9207,膝蓋
recommend,9188,推薦
brush,9186,刷子
concept,9181,觀念
pill,9181,藥丸
delay,9179,耽擱
rub,9168,摩擦
soil,9166,土壤
mall,9166,林蔭路
complaint,9162,訴苦
sail,9160,帆
bucket,9143,桶
description,9140,描述
measure,9133,尺寸
badge,9133,徽章
hip,9131,臀部
function,9130,官能
foundation,9122,基礎
labor,9117,勞動
waiter,9109,侍者
log,9100,記錄
poem,9092,詩
combat,9092,爭鬥
polish,9090,波蘭的
satellite,9059,人造衛星
eagle,9058,鷹
privacy,9058,隱私
chapter,9056,章
barn,9047,谷倉
wisdom,9047,智慧
flip,9047,擲
farmer,9046,農夫
budget,9026,預算
temporary,9025,暫時的
effective,9022,有效的
lamb,9011,小羊
plot,9006,小塊土地
proposal,8992,提議
blessing,8982,祝福
rage,8981,憤怒
basis,8975,基礎
recover,8972,重新獲得
twist,8971,一扭
leak,8964,漏洞
item,8963,項目
inner,8942,內部的
affect,8941,影響
patch,8938,片
humor,8919,幽默
rocky,8902,巖石的
creative,8898,有創造力的
betray,8895,出賣
various,8893,不同的
cowboy,8890,牛仔
discovery,8890,發現
dive,8872,潛水
radar,8868,雷達
vast,8866,巨大的
cookie,8853,餅乾
pump,8846,抽水機
counter,8839,計算器
coin,8830,硬幣
marine,8827,艦隊
sack,8822,麻布袋
bid,8821,出價
require,8819,需要
achieve,8816,完成
nest,8803,巢
palm,8801,手掌
constant,8796,常數
medication,8789,藥物治療
gravity,8781,地心引力
abroad,8778,往國外
analysis,8765,分析
employee,8759,職員
height,8753,高度
solar,8753,太陽的
suitcase,8738,手提箱
chemical,8730,化學藥品
advanced,8719,在前的
fund,8719,基金
web,8698,網
phase,8690,時期
fleet,8685,艦隊
editor,8675,編者
whip,8668,鞭子
region,8664,區域
temper,8657,硬度
discussion,8656,討論
operate,8647,操作
horror,8635,驚駭
smash,8631,打碎
contrary,8629,相反的
tragic,8607,悲慘的
crossing,8585,橫越
blanket,8580,毛毯
nut,8577,堅果
sober,8569,未醉的
niece,8561,侄女
tennis,8551,網球
needle,8546,針
traditional,8545,傳統的
delicate,8544,細致優雅的
independent,8539,獨立自主者
repair,8522,修理
executive,8515,執行部門
regarding,8508,關於
method,8503,方法
tool,8496,工具
towel,8491,手巾
permit,8491,許可證
northern,8488,北方人
spider,8488,蜘蛛
nowadays,8488,現在
zoo,8483,動物園
technique,8469,技巧
cellphone,8464,蜂窩式便攜無線
backwards,8448,向後
skill,8447,技術
petty,8431,瑣碎的
massage,8424,按摩
diary,8423,日記
menu,8423,菜單
wagon,8420,四輪馬車
promotion,8402,晉級
click,8401,咔噠聲
burst,8398,破裂
permanent,8395,永久的
interfere,8394,妨礙
sunny,8377,陽光充足的
polite,8368,有禮貌的
swallow,8357,燕子
conduct,8352,行為
sheet,8346,牀單
avenue,8333,大街
reverse,8324,相反
investment,8308,投資
absurd,8303,荒謬的
potato,8297,馬鈴薯
tag,8276,標籤
ranch,8263,大牧場
ash,8244,灰
leather,8241,皮革
conspiracy,8232,同謀
guardian,8218,看守者
tire,8199,輪胎
parade,8190,遊行
halt,8189,停止
steam,8179,蒸汽
pearl,8175,珍珠
soccer,8169,英式足球
priority,8157,優先權
root,8144,根
boot,8127,長靴
conflict,8125,戰鬥
cherry,8118,櫻桃
celebration,8115,慶祝
sore,8113,悲傷的
cattle,8112,牛
fee,8109,費用
fairly,8109,美觀地
radiation,8107,輻射
register,8096,寄存器
ideal,8087,理想
turtle,8080,海龜
spoil,8079,戰利品
candidate,8068,候選人
explode,8064,爆炸
immediate,8061,立即的
hunger,8049,飢餓
combination,8040,組合
develop,8036,發展
severe,8032,嚴格的
splendid,8020,光亮的
gut,8020,劇情
pm,8007,出納員
vulnerable,7998,易受傷害的
vital,7997,生命的
bureau,7996,局
drawer,7995,抽屜
retreat,7993,休息寓所
pillow,7989,枕頭
cart,7985,二輪運貨馬車
nap,7983,小睡
announce,7978,宣布
galaxy,7968,銀河
jewelry,7964,珠寶
luggage,7957,行李
groom,7954,馬夫
alliance,7944,聯盟
clothing,7940,衣服
drown,7935,淹死
alike,7933,相似的
relative,7928,親戚
burger,7924,漢堡包
dough,7923,生面團
wreck,7920,失事
approve,7918,贊同
spiritual,7910,精神上的
inch,7906,英寸
arrival,7898,到達
basket,7897,籃
scandal,7894,醜聞
stink,7891,臭味
shield,7881,盾
instant,7872,立即
rehearsal,7869,預演
scan,7861,審視
electronic,7860,電子的
overnight,7860,前一天晚上
republic,7860,共和國
counsel,7855,商議
bait,7852,餌
dignity,7850,尊嚴
lean,7849,瘦肉
gossip,7839,閒聊
humble,7837,低下的
economy,7837,經濟
impress,7819,印象
tissue,7818,薄的織物
bump,7813,撞擊
supreme,7809,至高
excitement,7805,刺激
mankind,7803,人類
document,7799,文件
broad,7798,寬廣的
vessel,7796,船
foul,7784,污穢的
stare,7782,注視
hut,7776,小屋
coffin,7767,棺材
puppy,7764,小狗
announcement,7759,公告
oath,7758,誓約
mob,7753,暴民
cotton,7748,棉花
deposit,7747,存款
advise,7727,勸告
lecture,7721,演講
skinny,7719,似皮的
include,7716,包括
assistance,7707,協助
solo,7703,獨奏
determine,7695,決定
elsewhere,7693,在別處
lamp,7692,燈
practical,7685,實際的
rubber,7682,橡皮
purple,7681,紫色
suite,7680,隨員
personnel,7676,人員
poet,7674,詩人
beam,7674,橫梁
arrow,7670,箭
counselor,7670,顧問
carpet,7667,地毯
journalist,7646,新聞記者
operator,7633,操作員
rely,7632,信賴
eastern,7614,東方人
shave,7607,修面
toss,7606,投擲
lip,7597,脣
acid,7597,酸
anonymous,7582,姓氏不詳的
inn,7578,旅館
error,7563,錯誤
visitor,7527,參觀者
commitment,7523,委托
react,7521,起反應
protest,7517,抗議
misery,7513,痛苦
embrace,7510,擁抱
theft,7510,盜竊
harsh,7507,粗糙的
communicate,7505,顯露
faithful,7503,忠實的
flame,7500,火焰
medal,7498,獎牌
photographer,7495,攝影師
silk,7495,絲
cemetery,7493,墓地
banana,7491,香蕉
rear,7491,後面
emotion,7482,情緒
bin,7468,容器
gum,7462,樹膠
content,7459,內容
rap,7446,輕敲
debate,7444,辯論
era,7442,時代
ton,7438,噸
liquid,7435,液體
swell,7434,增大
feast,7431,宴會
application,7420,應用
profession,7420,職業
bench,7419,長椅子
scout,7409,守候
keen,7404,鋒利的
aircraft,7395,航空器
aggressive,7383,侵略的
pale,7382,柵欄
significant,7382,重要的
visual,7379,視覺的
embassy,7375,大使館
cabinet,7374,櫥櫃
display,7373,顯示
fame,7372,名望
twin,7358,雙胞胎中一人
sorrow,7354,悲傷
quote,7348,引用
bargain,7347,交易
penalty,7347,處罰
pepper,7346,胡椒粉
speaker,7343,說話人
compare,7342,比較
helmet,7341,鋼盔
scar,7339,疤痕
fuss,7333,大驚小怪
envelope,7330,信封
oven,7301,烤箱
tin,7297,錫
collar,7290,衣領
mere,7287,小湖
belief,7284,信念
storage,7281,存儲器
rusty,7276,生鏽的
sum,7265,總數
ladder,7260,梯
alternative,7253,兩者擇一
raid,7253,襲擊
corporate,7248,社團的
folk,7245,人們
chess,7234,國際象棋
cruise,7226,巡航
primary,7225,最主要者
rhythm,7224,旋律
drum,7222,鼓
motorcycle,7221,摩托車
barrel,7217,桶
cargo,7217,貨物
shove,7215,推
ally,7195,同盟者
dull,7185,鈍的
teenage,7184,十三歲到十九歲
cooperate,7180,合作
grip,7167,緊握
rumor,7163,謠言
skirt,7161,裙子
frog,7160,青蛙
perfume,7146,香水
association,7145,協會
gallery,7134,走廊
ginger,7134,姜
fist,7118,拳頭
improve,7114,改良
creation,7113,創造
infection,7108,傳染
tension,7107,緊張
certificate,7103,證書
bold,7100,大膽的
envy,7089,羨慕
whale,7087,鯨
dial,7086,刻度盤
martial,7085,戰爭的
lung,7084,肺
coal,7074,煤
imperial,7073,帝王的
congress,7060,國會
villa,7056,別墅
comic,7053,連環漫畫
faint,7053,昏厥
recovery,7052,恢複
volunteer,7052,志願者
narrow,7036,狹窄部分
forbid,7033,禁止
perspective,7030,遠景
neat,7027,整潔的
observe,7024,覺察到
cycle,7022,周期
psychic,7022,靈魂的
goose,7019,鵝
conclusion,7018,結論
designer,7017,設計者
importance,7014,重要
sweep,7003,掃除
risky,6984,危險的
glorious,6982,光榮的
blank,6956,空格
tender,6954,嫩的
tub,6944,桶
slight,6937,輕蔑
addition,6933,加法
campus,6931,校園
ritual,6931,儀式
prey,6930,被掠食者
graduate,6927,畢業生
fry,6923,油炸食物
genuine,6921,真正的
ceiling,6909,天花板
somewhat,6901,某物
gathering,6886,聚集
electrical,6880,電的
depend,6872,靠
institute,6870,學會
principle,6868,原則
therapist,6866,治療學家
compete,6863,競爭
compliment,6859,稱贊
worship,6858,崇拜
residence,6855,住宅
democracy,6848,民主政治
myth,6843,神話
appetite,6828,食欲
formal,6824,正式的
technical,6813,技術上的
rod,6808,竿
shepherd,6803,牧羊人
vain,6800,無價值的
deer,6789,鹿
retire,6786,隱居
inspiration,6778,靈感
overcome,6778,戰勝
suggestion,6771,提議
sailor,6767,水手
destination,6765,目的地
picnic,6760,野餐
bass,6760,低沉的聲音
idol,6759,偶像
rank,6755,等級
strict,6747,嚴厲的
formula,6745,客套語
clerk,6743,辦事員
cafe,6737,咖啡館
bare,6720,赤裸的
arrangement,6715,排列
butcher,6715,屠夫
ministry,6714,部
sweater,6711,毛衣
locate,6706,找出
examine,6694,檢查
candle,6692,蠟燭
prior,6689,更重要的
stream,6688,水流
passage,6681,通道
organ,6680,風琴
outer,6677,外部的
luxury,6673,奢侈
tomb,6655,墳墓
engineering,6649,工程學
element,6645,元件
balloon,6642,氣球
broadcast,6639,廣播
spray,6639,水沫
eternity,6636,永遠
handy,6634,便利的
crawl,6626,爬行
slice,6625,薄的切片
pace,6620,速度
stiff,6620,堅硬的
lick,6617,舔
concrete,6610,凝結物
sausage,6605,香腸
genetic,6597,創始的
subway,6595,捷運
marvelous,6595,令人驚異的
creep,6594,爬
scheme,6590,方案
plug,6583,塞子
kidney,6554,腎
invasion,6544,侵犯
affection,6544,影響
discipline,6542,訓練
absence,6538,缺席
philosophy,6535,哲學
verdict,6529,裁決
privilege,6526,特權
anyhow,6523,無論如何
scent,6523,氣味
naive,6522,天真的
airplane,6520,飛機
jolly,6519,愉快的
consent,6513,同意
puzzle,6510,難題
disagree,6505,不一致
wizard,6493,男巫
celebrity,6491,名聲
plague,6480,瘟疫
breeze,6478,微風
convenient,6470,方便的
bonus,6470,獎金
hush,6469,肅靜
instinct,6463,本能
porter,6462,大樓管理員
wrist,6461,手腕
drain,6453,排水溝
furious,6452,狂怒的
physics,6452,物理學
sector,6447,扇形
income,6446,收入
laser,6438,雷射
accurate,6435,正確的
boxing,6435,拳擊
thumb,6429,拇指
bald,6428,禿頭的
suspicion,6424,懷疑
lobby,6408,大廳
recipe,6408,食譜
declare,6397,宣布
missile,6395,發射物
ensure,6394,確定
tricky,6391,狡猾的
hockey,6389,冰球
bubble,6388,泡沫
maximum,6386,極點
carriage,6381,馬車
curtain,6374,帳
author,6367,作家
mortal,6352,生物
associate,6351,同伴
honesty,6350,誠實
rainbow,6336,彩虹
seed,6336,種子
mature,6334,成熟的
deed,6333,行為
pirate,6318,海盜
retirement,6309,退休
platform,6308,站台
illusion,6299,幻影
mill,6298,壓榨機
prosecution,6287,執行
fatal,6284,致命的
copper,6283,銅
heir,6278,繼承人
length,6276,長度
dentist,6275,牙科醫生
enterprise,6274,企業
lesbian,6274,女同性戀的
tournament,6273,比賽
roast,6269,烤肉
website,6268,網站
flood,6263,洪水
harbor,6263,港
mansion,6257,大廈
auction,6255,拍賣
bachelor,6250,單身漢
negotiate,6229,商議
donkey,6222,驢子
dizzy,6217,暈眩的
reference,6216,參考
bully,6215,欺凌弱小者
collapse,6214,崩潰
minimum,6209,最小的
civilization,6201,文明
wealthy,6193,富有的
depression,6192,不景氣
tide,6191,潮
password,6186,密碼
rot,6186,腐爛
spill,6182,溢出
sleepy,6175,困乏的
phrase,6167,慣用語
disgrace,6167,恥辱
approval,6165,贊成
snack,6163,小喫
fur,6156,毛皮
cheek,6152,頰
ditch,6152,溝渠
domestic,6143,家庭的
dime,6143,10分硬幣
bore,6136,令人討厭的人
waitress,6133,女侍者
spite,6131,惡意
rebel,6130,叛徒
fortunate,6127,幸運的
reply,6125,答複
disappoint,6125,使失望
expose,6124,使暴露
orbit,6124,軌道
toe,6116,足趾
sympathy,6115,同情
growth,6104,生長
encounter,6100,相會
passenger,6096,乘客
accompany,6092,陪伴
column,6088,專欄
sigh,6086,嘆息
economic,6081,經濟上的
theirs,6075,他們的
hallway,6066,門廳
exclusive,6060,排外的
greet,6059,問候
bowling,6056,保齡球戲
confusion,6054,混亂
dreadful,6041,可怕的
brass,6019,黃銅
shrink,6019,收縮
email,6010,電子信函
tasty,6008,好喫的
chemistry,5989,化學
label,5982,標籤
ego,5980,自我
tan,5980,黃褐色
companion,5978,朋友
worm,5976,蟲
publicity,5976,名聲
butterfly,5975,蝴蝶
dialogue,5975,對話
tremendous,5971,巨大的
establish,5968,建立
intimate,5967,親密的
eager,5966,熱心的
presentation,5957,贈與
allergic,5956,對...過敏的
repay,5951,償還
logic,5950,邏輯
gratitude,5948,感激之情
exception,5946,例外
majority,5944,多數
compromise,5944,妥協
journal,5943,日記
dock,5939,碼頭
essential,5938,要素
climate,5937,氣候
ink,5936,墨水
passionate,5934,熱情的
lawn,5932,草地
precise,5932,精確的
jeans,5929,工裝褲
via,5929,經由
resort,5926,度假勝地
fries,5920,炸薯條
capacity,5918,容量
opponent,5917,對手
minus,5914,負號
instrument,5908,工具
convention,5906,大會
messenger,5906,報信者
explore,5904,探險
versus,5900,對...
survivor,5895,生還者
cough,5883,咳嗽
disguise,5881,假面目
bicycle,5880,自行車
pregnancy,5868,懷孕
wooden,5862,木製的
innocence,5860,無罪
cloth,5852,布料
painter,5846,畫家
pond,5843,池塘
assist,5839,幫助
civilian,5833,平民
customs,5831,海關
shrimp,5817,蝦
championship,5803,冠軍身份
household,5802,一家人
float,5801,漂流物
ballet,5799,芭蕾舞
curiosity,5792,好奇心
vicious,5792,邪惡的
glove,5789,手套
withdraw,5784,撤回
greedy,5776,貪婪的
reservation,5770,保留
fog,5768,霧
flu,5765,流感
hint,5757,暗示
peanut,5757,花生
bracelet,5753,手鐲
contain,5752,包含
arrogant,5748,自大的
gesture,5741,手勢
receipt,5727,收據
whatsoever,5721,無論什麼
homeland,5720,本國
leap,5719,跳躍
leaf,5717,葉
jar,5713,廣口瓶
savage,5708,未開化的
ivy,5707,常春藤
kidnap,5702,綁架
bounce,5701,跳
creek,5700,小溪
cleaner,5698,清潔工人
pony,5698,矮種馬
businessman,5697,商人
colony,5693,殖民地
volume,5684,冊
engage,5676,答應
mutual,5668,相互的
violet,5668,堇菜
beware,5665,小心
offensive,5656,令人不快的
harvest,5655,收獲
cape,5652,岬
buffalo,5651,水牛
triple,5650,三倍數
poverty,5647,貧窮
leadership,5644,領導能力
ambition,5633,野心
bean,5627,豆子
melt,5627,熔化
ankle,5622,踝
gasp,5613,喘氣
villain,5613,壞人
draft,5608,氣流
factor,5601,因素
portrait,5595,肖像
pencil,5582,鉛筆
reserve,5579,儲備品
umbrella,5570,傘
auto,5565,汽車
chew,5565,咀嚼
logical,5565,合乎邏輯的
eliminate,5563,除去
independence,5562,獨立
carbon,5562,碳
medium,5560,媒體
messy,5552,散亂的
quest,5551,探索
memorial,5548,紀念物
spoon,5540,匙
cooperation,5539,合作
earthquake,5535,地震
involve,5533,包括
reliable,5523,可靠的
spectacular,5523,公開展示的
indicate,5517,顯示
echo,5517,回聲
swamp,5516,沼澤
elegant,5512,優雅的
manual,5512,手冊
compound,5508,混合物
pursue,5507,追趕
tribal,5497,部落的
depth,5495,深度
occur,5488,發生
stamp,5478,印
annual,5474,年刊
crucial,5474,決定性的
torch,5474,火把
fulfill,5472,實踐
reunion,5466,團圓
stall,5456,廄
legacy,5455,祖先傳下來之物
riot,5454,暴動
whereabouts,5453,下落
teenager,5451,十三歲到十九歲
literature,5444,文學
transmission,5439,傳輸
panel,5438,嵌板
sequence,5438,序列
sole,5438,腳掌
anxiety,5432,焦慮
congratulate,5432,祝賀
tolerate,5428,寬容
mode,5426,模態
welfare,5425,福利
orphan,5424,孤兒
settlement,5422,安頓
circuit,5416,電路
dot,5415,點
nickname,5415,綽號
scenario,5414,劇本提綱
choir,5413,唱詩班
lipstick,5405,口紅
courtesy,5401,禮貌
hobby,5399,嗜好
hatch,5398,孵化
hesitate,5398,猶豫
fragile,5388,易碎的
fiction,5387,小說
persuade,5385,勸
pose,5384,姿勢
industrial,5375,工業的
musician,5371,音樂家
evolution,5369,進化
salute,5367,行禮
cent,5364,分
calendar,5363,日歷
balcony,5359,陽台
regard,5357,關心
fold,5355,折層
suitable,5346,適當的
melody,5333,曲子
barbecue,5329,烤肉
fluid,5325,液體
scholarship,5324,學問
translation,5323,翻譯
cricket,5321,蟋蟀
shuttle,5321,穿梭
initial,5314,字首
laboratory,5304,實驗室
crab,5300,螃蟹
landlord,5298,房東
hostile,5297,敵人的
cultural,5293,文化的
update,5287,更新
cottage,5286,小屋
backyard,5286,後院
amateur,5285,業餘愛好者
despair,5284,絕望
rash,5284,輕率的
honorable,5282,值得尊敬的
shiny,5281,有光澤的
shorts,5280,短褲
hawk,5280,鷹
distress,5275,苦惱
dip,5272,浸
trophy,5272,戰利品
flush,5260,流溢
magician,5257,魔術家
conquer,5253,克服
jealousy,5250,妒忌
toxic,5246,有毒的
pudding,5241,布丁
rally,5239,重振旗鼓
bloom,5238,花
corporation,5237,公司
disorder,5236,雜亂
cease,5233,停止
sensible,5231,有感覺的
specialist,5230,專門醫師
bribe,5227,賄賂
prescription,5224,處方
graduation,5220,畢業
haircut,5212,理發
regardless,5210,不管
lodge,5209,小屋
software,5205,軟體
oak,5200,橡樹
awhile,5199,片刻
sofa,5198,沙發
conscious,5197,有意識的
starve,5194,餓死
olive,5193,橄欖
landscape,5181,風景
straw,5179,稻草
dam,5177,水壩
accuse,5174,指責
agenda,5171,議程
glue,5170,膠
salesman,5170,售貨員
biological,5164,生物學的
sincere,5158,誠實的
weigh,5157,稱...重量
pad,5156,填補
cue,5154,提示
sketch,5146,素描
parliament,5143,國會
topic,5140,主題
loop,5134,環
blond,5132,金發的
plead,5132,辯護
salmon,5129,鮭魚
bizarre,5128,奇異的
wig,5127,假發
wax,5121,蠟
pursuit,5120,追蹤
confidential,5120,機密的
herd,5119,獸羣
scissors,5119,剪刀
invention,5116,發明
replacement,5112,歸還
integrity,5104,正直
dash,5102,衝撞
flee,5096,逃避
gangster,5095,流氓
slim,5093,瘦的
promising,5091,有希望的
objective,5090,目的
altogether,5089,完全地
attract,5088,吸引
briefcase,5085,公事包
puppet,5083,傀儡
restore,5083,回複
corridor,5082,走廊
embarrass,5081,使困窘
database,5080,數據庫
encourage,5075,鼓勵
relevant,5068,有關聯的
expense,5065,費用
intact,5064,尚未被人碰過的
identical,5062,同一的
classical,5054,古典的
consistent,5053,一致的
clip,5051,修剪
resign,5051,辭職
organic,5050,器官的
seize,5050,抓住
mug,5049,有柄大杯
crow,5042,啼叫
fountain,5040,水源
observation,5040,觀察
railroad,5039,鐵路
straighten,5039,弄直
legitimate,5036,合法的
sting,5035,叮
fork,5032,叉子
jade,5028,玉
expedition,5026,遠徵
digital,5016,數字顯示的
attic,5014,閣樓
sentimental,5011,感傷的
plea,5006,懇求
harmony,5002,協調
difficulty,4998,困難
brake,4994,剎車
photography,4993,攝影
vacuum,4989,真空
endure,4987,忍受
substance,4986,物質
corrupt,4986,腐敗的
thread,4985,線
investigator,4985,調查者
gap,4983,縫隙
scarf,4980,圍巾
institution,4978,機構
chapel,4973,小教堂
fabric,4971,織物
railway,4969,鐵路
custom,4965,習慣
pension,4963,養老金
possess,4961,持有
poster,4959,海報
feature,4953,面孔的一部分
cope,4952,競爭
delightful,4950,令人愉快的
reduce,4943,減少
accountant,4936,會計人員
tumor,4933,腫大
automatic,4932,自動手槍
stadium,4924,露天大型運動場
jeep,4923,吉普車
visible,4923,看得見的
ignorant,4919,無知識的
pledge,4918,諾言
wheelchair,4914,輪椅
maintenance,4911,維護
divide,4907,分開
discount,4906,折扣
yoga,4906,瑜珈
modest,4904,謙遜的
whisper,4898,耳語
variety,4897,多樣
grain,4895,谷粒
subtle,4891,敏銳的
cord,4885,繩索
explosive,4879,炸藥
origin,4878,起源
corruption,4868,腐敗
shutter,4866,百葉窗
erase,4864,抹去
ski,4862,滑雪橇
flavor,4859,滋味
vet,4856,獸醫
lobster,4851,龍蝦
housing,4846,遮蓋
canal,4845,運河
shade,4843,蔭
ambitious,4842,有野心的
orchestra,4840,管弦樂隊
guidance,4837,指導
hence,4836,因此
inevitable,4826,不可避免的
tick,4825,滴答聲
rival,4823,對手
wander,4819,遊蕩
purchase,4819,購買
craft,4812,技藝
chart,4806,圖表
shelf,4806,架子
submit,4796,使服從
supervisor,4796,管理者
resident,4794,居民
stew,4786,燉
triumph,4781,凱旋
frequency,4780,頻率
nun,4780,修女
resume,4779,重新開始
distract,4777,轉移
satisfaction,4775,滿足
historical,4774,歷史的
sour,4765,酸的
spark,4765,火花
peak,4762,山峯
globe,4762,球
fierce,4761,兇猛的
hollow,4761,洞
presume,4760,假定
invest,4759,投資
radical,4758,激進分子
protective,4757,給予保護的
breed,4752,種類
adore,4752,崇拜
pasta,4750,意大利面食
architect,4747,建築師
preserve,4742,保護
dose,4741,劑量
stove,4739,火爐
haul,4731,用力拖拉
orphanage,4730,孤兒院
bolt,4726,門閂
autograph,4724,親筆
assembly,4720,與會者
magnetic,4718,有磁性的
outstanding,4707,傑出的
essence,4707,實質
wardrobe,4707,衣櫥
handful,4700,少數
pumpkin,4698,南瓜
thankful,4693,感謝的
anchor,4693,錨
interior,4693,內部
urge,4688,衝動
strain,4683,緊張
tomato,4682,番茄
compassion,4681,同情
examination,4677,考試
participate,4674,參加
additional,4672,附加的
intent,4670,意圖
ridge,4670,脊
reckless,4668,不介意的
razor,4664,剃刀
whereas,4656,然而
maiden,4652,年輕未婚女子
bark,4647,樹皮
congressman,4645,國會議員
canyon,4642,峽谷
casual,4642,偶然的
rack,4642,架
adjust,4634,調整
decade,4633,十年
pine,4633,鬆樹
pigeon,4626,鴿子
finance,4624,財政
respectable,4622,值得尊重的
violin,4612,小提琴
stir,4611,騷動
realm,4610,王國
tuck,4605,縫褶
tuna,4605,金槍魚
inspection,4604,檢驗
cardinal,4601,紅衣主教
tourist,4599,觀光客
conviction,4599,定罪
jelly,4597,果凍
lounge,4597,閒逛
thrill,4597,震顫
dimension,4595,尺寸
choke,4594,窒息
rug,4593,小塊地毯
bodyguard,4593,保鏢
jaw,4592,顎
popcorn,4590,爆米花
documentary,4587,記錄片
donor,4586,捐贈人
mortgage,4586,抵押
enforcement,4585,執行
refer,4580,提交
efficient,4574,有效率的
outrageous,4569,暴虐的
gracious,4566,親切的
vest,4557,背心
mechanic,4555,機械工
legendary,4550,傳說的
resolve,4548,決定
relation,4547,關係
fare,4542,費用
mechanical,4542,機械的
chorus,4540,合唱隊
extend,4539,擴充
saddle,4531,鞍
artificial,4523,人造的
accomplish,4521,完成
burial,4520,埋葬
detention,4518,阻止
vow,4518,誓約
bake,4517,烘焙
breakdown,4517,崩潰
gown,4501,睡衣
layer,4501,層
countryside,4491,鄉下地方
swan,4489,天鵝
lethal,4489,致命的
notebook,4484,筆記本
adopt,4473,採用
transplant,4463,使移居
frost,4455,霜
registration,4453,登記
prophet,4451,預言者
constitution,4446,構成
sock,4440,短襪
volcano,4431,火山
blunt,4425,鈍的
consult,4422,商討
nevertheless,4420,然而
carnival,4420,嘉年華會
tray,4414,托盤
barrier,4413,障礙
supposedly,4412,想象上
disposal,4408,丟掉
hunch,4408,肉峯
yacht,4408,快艇
stain,4407,污染
thoughtful,4405,深思的
syndrome,4403,並發症狀
entertain,4399,娛樂
childish,4397,天真的
meter,4395,米
lease,4394,租約
politician,4389,政客
violation,4385,違反
lure,4383,餌
universal,4381,全世界的
owl,4370,貓頭鷹
cane,4366,手杖
notion,4363,概念
tease,4361,揶揄
outcome,4360,結果
slam,4360,砰然聲
exotic,4352,異國的
extent,4350,範圍
wheat,4345,小麥
stack,4345,堆疊
satisfy,4343,使滿意
departure,4341,離開
kin,4336,親戚
surf,4333,海浪
frighten,4329,使驚嚇
spaghetti,4322,意大利面條
chili,4316,乾辣椒
shallow,4312,水淺的地方
generator,4311,產生器
feather,4308,羽毛
hay,4300,乾草
continent,4293,大陸
organize,4289,組織
noisy,4284,嘈雜的
horizon,4284,地平線
reflection,4283,反映
twilight,4283,暮光
merchant,4280,商人
waist,4279,腰部
robe,4279,寬鬆長袍
venture,4274,冒險
voyage,4273,航行
curry,4271,咖哩粉
overseas,4269,海外的
grill,4265,烤架
mattress,4265,牀墊
deadline,4264,最後期限
occupation,4264,職業
exhibit,4263,顯示
define,4261,定義
facial,4259,美顏
reject,4253,被拒之人
pinch,4247,捏
hurricane,4245,颶風
heel,4241,腳後跟
destined,4236,預定的
publish,4232,出版
evacuate,4232,疏散
predict,4229,預知
confront,4228,使面對
ironic,4226,冷嘲的
farther,4220,更遠的
coconut,4217,椰子
acknowledge,4214,承認
sip,4212,啜飲
grocery,4210,食品雜貨店
terminal,4208,終端機
fade,4205,褪色
exhibition,4198,表現
supermarket,4187,超級市場
pier,4186,碼頭
psychology,4181,心理學
keeper,4179,監護人
collector,4172,收集家
exposure,4171,暴露
physician,4171,醫師
lid,4166,蓋子
glow,4165,赤熱
submarine,4164,潛水艇
opposition,4158,反對
hose,4157,水管
partnership,4157,合夥
astronaut,4150,太空旅行者
porch,4148,門廊
boil,4146,煮沸
kneel,4146,跪下
clumsy,4141,笨拙的
rapid,4140,迅速的
justify,4137,替...辯護
garlic,4136,大蒜
definition,4132,定義
notify,4128,通知
greed,4123,貪欲
treaty,4120,條約
hike,4118,徒步旅行
spine,4115,背骨
detect,4113,發現
handwriting,4109,筆跡
mock,4108,嘲笑
salon,4108,大會客室
virtue,4107,德行
lawsuit,4107,訴訟
clap,4105,拍手
mustache,4104,髭
attraction,4102,吸引
peel,4097,皮
asset,4096,資產
petrol,4096,汽油
workshop,4095,工場
expand,4084,使膨脹
peach,4083,桃子
jingle,4083,叮當聲
selection,4079,選擇
alongside,4076,在旁邊
democratic,4074,民主的
grasp,4071,把握
translate,4070,翻譯
quarrel,4066,吵架
lively,4065,活潑的
fury,4065,憤怒
sticky,4063,粘的
primitive,4062,原始人
reign,4062,為王
unlock,4059,開...的鎖
peculiar,4058,奇特的
mint,4055,薄荷
fuse,4054,保險絲
freezer,4052,冰庫
jewel,4045,珠寶
recognition,4042,贊譽
shovel,4040,鏟
artistic,4039,藝術的
ferry,4034,渡船
atomic,4028,原子的
defensive,4025,防衛的
sensation,4023,感覺
urban,4019,都市的
delight,4016,高興
caution,4012,小心
thorough,4010,十分的
tidy,4007,椅子的背罩
obligation,4005,義務
clearance,4001,清除
reflect,3994,反射
sleeve,3992,袖子
millionaire,3983,百萬富翁
cheerful,3980,快活的
comet,3980,彗星
acceptable,3978,可接受的
realistic,3978,現實的
sufficient,3977,充分的
intellectual,3975,有知識者
warmth,3970,溫暖
offend,3966,犯罪
refrigerator,3954,電冰箱
instructor,3954,教員
drift,3943,漂流物
ruthless,3942,無情的
doom,3937,厄運
backpack,3934,遠足用的背包
aisle,3933,走廊
edition,3932,版本
demonstrate,3918,示範
beggar,3917,乞丐
heroic,3908,英勇的
roar,3907,吼
resignation,3903,辭職
poke,3898,刺
spicy,3897,香的
swap,3897,以貨易貨
blink,3893,眨眼
sheer,3893,絕對的
spaceship,3893,宇宙飛船
steer,3892,引導
injection,3890,注射
ant,3888,螞蟻
reform,3888,改革
inquiry,3881,質詢
formation,3879,形成
striking,3872,醒目的
antique,3870,古董
employment,3867,僱用
dodge,3864,避開
unite,3860,聯合
mule,3856,騾
vegetable,3850,蔬菜
phenomenon,3846,現象
pronounce,3836,發音
ape,3834,無尾猿
convict,3831,囚犯
hometown,3828,故鄉
discreet,3827,小心的
camel,3822,駱駝
runner,3821,跑步者
sponsor,3818,保證人
probe,3816,探索
grease,3812,脂肪
rebellion,3810,謀反
lone,3807,孤單的
barber,3799,理發師
stray,3796,走失的家畜
concerning,3789,關於
dental,3786,牙齒的
squirrel,3785,鬆鼠
infinite,3780,無限
semester,3773,學期
veil,3769,面紗
perfection,3768,完美
mentor,3766,指導者
enthusiasm,3764,巨大的熱情
arena,3763,角鬥場
hardware,3762,硬體
audio,3760,音頻的
initiative,3759,主動行動
distraction,3757,娛樂
parrot,3754,鸚鵡
pause,3750,暫停
acquaintance,3748,認識
dinosaur,3748,恐龍
rooster,3746,公雞
rail,3746,橫杆
container,3743,容器
bacteria,3738,細菌
banker,3738,銀行家
cupboard,3735,食櫥
surgical,3735,外科的
elderly,3734,過了中年的
temptation,3734,誘惑
crop,3732,農作物
profound,3732,極深的
scrap,3730,碎片
dove,3726,鴿子
sloppy,3726,泥濘的
lizard,3720,蜥蜴
separation,3719,分離
comb,3715,頭梳
peasant,3715,農夫
carrier,3707,運送者
norm,3707,基準
superb,3705,極度的
refuge,3702,避難所
onion,3699,洋蔥
pickup,3698,拾起
thirst,3690,口渴
specialty,3690,專業
select,3689,挑選出來的
visa,3686,籤證
spice,3685,香料
rational,3684,理性的
cunning,3682,狡猾的
knot,3681,結
competitive,3677,競爭的
herb,3677,藥草
immune,3674,免疫的
invent,3670,發明
nursery,3669,托兒所
protein,3669,蛋白質
elbow,3668,手肘
mustard,3665,芥末
terrace,3664,階地
alter,3663,改變
lens,3661,透鏡
interference,3660,衝突
weep,3659,哭
janitor,3658,守衛
immigration,3656,移民
reminder,3655,提醒的人
jasmine,3652,茉莉
injustice,3650,不公平
fracture,3648,破碎
blossom,3645,花
agony,3642,極大的痛苦
elementary,3640,初步的
definite,3634,明確的
scrub,3633,用力擦洗
ruler,3631,統治者
aspect,3624,外觀
relate,3622,講
lemonade,3621,檸檬水
flour,3620,面粉
biology,3617,生物學
dusty,3617,灰塵多的
fundamental,3616,基本原理
utter,3611,全然的
splash,3607,飛濺
discharge,3607,卸下
substitute,3607,代理
aspirin,3605,阿斯匹林
exile,3605,放逐
authentic,3602,可靠的
summit,3601,頂點
province,3593,省
triangle,3588,三角形
strawberry,3587,草莓
swift,3583,褐雨燕
token,3580,表徵
poisonous,3579,有毒的
diagnosis,3579,診斷
retrieve,3577,取回
extension,3572,延長
lining,3572,襯裡
scoop,3569,鏟子
transform,3563,使轉換
hospitality,3562,款待
survey,3561,縱覽
cozy,3560,舒適的
microphone,3558,擴音器
skeleton,3558,骨骼
toll,3556,通行費
spear,3554,矛
petition,3550,請願
baggage,3549,行李
tribute,3548,貢物
claw,3545,爪
donation,3544,捐贈物
boxer,3537,拳師
misfortune,3535,不幸
elaborate,3535,精細的
gifted,3529,有天才的
loosen,3529,放鬆
involvement,3526,卷入
summon,3525,召喚
solitary,3522,獨居者
wilderness,3522,荒野
mechanism,3521,機械
undo,3521,解開
vanish,3520,消失
dome,3519,圓頂
weekly,3514,周刊
obtain,3505,獲得
mild,3500,溫和的
blend,3498,混合
gorilla,3496,大猩猩
dynasty,3495,朝代
gardener,3488,園丁
roughly,3481,概略地
dwarf,3477,矮子
lump,3477,塊
pint,3476,品脫
diplomatic,3475,外交的
context,3474,上下文
boost,3472,推進
fax,3471,傳真
partial,3471,部分的
gaze,3469,注視
relieve,3467,減輕
donate,3467,捐贈
neutral,3462,中立者
presidential,3461,總統製的
rental,3460,租費
vegetarian,3458,素食者
gasoline,3455,汽油
dorm,3453,宿舍
athlete,3452,運動員
robber,3451,強盜
metro,3445,捷運
conservative,3439,保守的
dismiss,3436,解散
parallel,3432,平行
coverage,3431,覆蓋的範圍
hen,3430,母雞
pyramid,3430,角錐
overall,3429,全部的
hum,3428,嗡嗡聲
trumpet,3423,喇叭
cement,3414,水泥
debris,3414,碎片
comedian,3411,喜劇演員
harassment,3410,困擾
inventory,3408,詳細目錄
housekeeper,3406,主婦
imaginary,3402,想像的
cereal,3400,谷類食品
portion,3399,部分
zoom,3399,急速上升
exceptional,3398,例外的
irony,3398,反語
despise,3396,輕視
await,3391,等候
telescope,3386,望遠鏡
verse,3386,詩
wit,3379,機智
recorder,3374,記錄員
psychologist,3368,心理學家
estimate,3363,估計
tutor,3363,家庭教師
penguin,3362,企鵝
impulse,3362,衝動
playground,3360,運動場
sew,3360,縫紉
nickel,3360,鎳
rag,3354,碎布
cartoon,3350,卡通畫
marble,3346,大理石
confuse,3343,使混亂
masterpiece,3343,傑作
tow,3342,拖
seduce,3341,唆使
contempt,3339,輕視
regime,3339,政權
batch,3338,一次所烘的面包
tackle,3336,工具
wage,3335,工資
scooter,3330,小型摩托車
bankrupt,3320,破產者
slippery,3317,滑的
merchandise,3317,商品
gulf,3316,海灣
foam,3315,泡沫
numerous,3315,很多的
flock,3314,獸羣
glimpse,3313,一瞥
fiance,3313,未婚夫
kettle,3312,茶壺
compensation,3312,補償
stroll,3311,閒逛
cafeteria,3310,自助餐廳
currency,3309,貨幣
radius,3309,半徑
peek,3308,偷看
souvenir,3298,紀念品
stitch,3297,一針
compass,3297,指南針
dislike,3295,嫌惡
rib,3294,肋骨
ban,3293,禁令
brace,3293,支柱
thrust,3288,插
achievement,3287,完成
recruit,3282,新兵
ignorance,3278,無知
creator,3276,上帝
dynamic,3275,動態的
distribution,3272,分配
carpenter,3271,木匠
stereo,3271,鉛版
juicy,3264,多汁液的
troop,3259,軍隊
apparent,3257,清晰可見的
foreigner,3255,外國人
employer,3251,僱主
grim,3248,冷酷的
medieval,3248,中古的
microwave,3246,微波
preparation,3246,準備
rehearse,3246,預演
flute,3245,笛
denial,3245,否認
juvenile,3245,少年
canvas,3242,帆布
driveway,3240,車道
deceive,3237,欺騙
consultant,3236,顧問
architecture,3232,建築學
contribution,3229,捐助
advisor,3228,顧問
plumber,3221,水管工人
devotion,3221,熱愛
broom,3220,掃帚
curve,3219,曲線
ox,3217,牛
vase,3217,花瓶
glance,3216,一瞥
collective,3216,集體的
heritage,3215,遺產
fisherman,3213,漁夫
preliminary,3208,初步做法
server,3208,服伺者
mat,3206,墊
appreciation,3205,感激
historic,3205,歷史上著名的
promote,3204,促進
introduction,3199,介紹
valid,3198,有確實根據的
panda,3190,大熊貓
insect,3188,昆蟲
absent,3186,缺席的
machinery,3186,機器
carrot,3184,胡蘿卜
puff,3179,一陣噴煙
intervention,3177,插入
scholar,3176,學者
accounting,3172,會計學
expertise,3171,專家意見
strap,3171,帶
vanilla,3166,香草
handkerchief,3164,手帕
lighten,3161,照亮
polar,3159,兩極的
translator,3156,翻譯者
brotherhood,3153,手足情誼
banner,3151,旗幟
academic,3150,學院的
predator,3149,食肉動物
syrup,3144,糖漿
suspension,3141,懸掛
category,3140,種類
transition,3140,轉變
comparison,3139,比較
cautious,3139,謹慎的
freshman,3134,新手
banquet,3133,宴會
toothbrush,3131,牙刷
improvement,3128,進步
haunt,3128,常到的地方
bakery,3121,面包店
essay,3118,隨筆
admission,3118,準許進入
snatch,3114,搶奪
tropical,3113,熱帶的
pharmacy,3113,藥房
altitude,3112,高度
grind,3111,磨
mute,3108,啞子
sniff,3100,以鼻吸氣
breakthrough,3096,突破
dine,3093,用正餐
wool,3091,羊毛
limb,3091,四肢
priceless,3087,無價的
cabbage,3085,卷心菜
intruder,3084,侵入者
considerable,3083,相當的
inspire,3080,使感動
feminine,3078,女性的
partly,3077,部分地
vague,3077,含糊的
insight,3076,察看
ripe,3072,成熟的
decline,3068,衰退
inherit,3068,繼承
gigantic,3066,巨人般的
yield,3059,生產量
quiz,3058,考查
belongings,3053,財產
chilly,3051,寒冷的
feedback,3049,反饋
pickle,3048,鹽滷
pajamas,3042,睡衣
secondary,3042,中級的
manipulate,3035,操縱
bun,3034,小面包
liberal,3034,自由主義者
sly,3034,狡猾的
motto,3032,箴言
monthly,3026,月刊
tickle,3025,胳肢
midst,3021,中間
convenience,3016,方便
flashlight,3016,手電筒
curfew,3011,晚鐘
equivalent,3011,同等物
notorious,3011,聲名狼藉的
fin,3010,鰭
greeting,3009,祝賀
propaganda,3009,宣傳
cripple,3003,跛者
errand,3003,任務
firewoman,3000,女消隊防員
workbook,3000,輔助練習冊
cathedral,2998,大教堂
strangle,2996,勒死
experimental,2993,實驗的
mainland,2990,大陸
judgement,2987,審判
slot,2985,水溝
mermaid,2983,美人魚
torment,2983,使人痛苦的東西
keyboard,2981,鍵盤
roam,2980,漫遊
extract,2973,榨出物
cherish,2971,珍愛
sponge,2968,海綿
unity,2963,一致
forge,2962,熔爐
skilled,2958,熟練的
allowance,2955,津貼
homosexual,2955,同性戀的
idle,2953,懶惰的
resent,2952,憤恨
likewise,2950,同樣地
riddle,2949,謎
publisher,2943,出版者
marathon,2942,馬拉鬆
burglar,2935,竊賊
infant,2932,嬰兒
humiliate,2929,使丟臉
hydrogen,2928,氫
scope,2927,範圍
vocal,2924,嗓音的
kindergarten,2917,幼稚園
metaphor,2917,隱喻
adapt,2905,使適應
frontier,2897,邊界
spotlight,2897,照明燈
isolation,2892,隔絕
ribbon,2887,緞帶
vanity,2882,虛榮心
yogurt,2874,酸乳酪
chimney,2872,煙囪
tailor,2872,裁縫
packet,2871,小包
kite,2869,風箏
blouse,2869,寬鬆的上衣
rhyme,2868,韻
equation,2866,相等
marker,2864,作記號的人
courageous,2863,勇敢的
heap,2855,堆
ketchup,2853,蕃茄醬
catastrophe,2849,大災難
moreover,2843,而且
bronze,2836,青銅
airline,2833,航線
surround,2828,包圍
consolation,2827,安慰
fright,2825,驚駭
berry,2824,漿果
contribute,2822,有助於
disk,2817,圓盤
obstacle,2815,障礙
coral,2815,珊瑚
biscuit,2814,餅乾
hamburger,2814,漢堡
disgust,2809,厭惡
arise,2806,站立
conductor,2802,領導者
gender,2801,性
dispute,2797,爭論
capsule,2794,膠囊
bind,2792,綁
bundle,2790,捆
download,2782,卸載
postcard,2779,明信片
convert,2779,皈依者
mathematics,2778,數學
reef,2778,暗礁
treasury,2778,國庫
shameful,2776,可恥的
strategic,2775,戰略的
immense,2772,極廣大的
teller,2767,敘述者
mop,2766,拖把
atom,2766,原子
regional,2763,地方的
thesis,2761,論題
weary,2758,疲倦的
employ,2756,僱用
stool,2756,凳子
provoke,2756,激怒
postpone,2755,延遲
extensive,2755,廣的
optimistic,2754,樂觀的
lotus,2754,蓮
skate,2753,溜冰
beetle,2751,甲蟲
fireplace,2751,壁爐
pupil,2750,學生
hostess,2748,女主人
sneaky,2747,鬼祟的
mixture,2745,混合
liberation,2743,釋放
shampoo,2737,洗頭
disturbance,2735,擾亂
overhead,2735,經常開支
crocodile,2732,鱷魚
motivation,2731,動機
mist,2730,霧
sculpture,2728,雕刻
merit,2725,優點
sway,2723,搖擺
salty,2722,有鹽分的
contractor,2720,立契約的人
arch,2719,拱門
bathe,2717,沐浴
stem,2716,莖
velvet,2716,天鵝絨
filter,2715,濾波器
disc,2711,圓盤
percentage,2711,百分比
bravery,2710,勇敢
diaper,2710,尿布
morality,2706,道德
cradle,2703,搖籃
leopard,2703,豹
magnet,2700,磁鐵
aggression,2698,侵犯
vaccine,2698,牛痘苗
sidewalk,2693,人行道
shady,2693,蔭涼的
resolution,2691,解析
scenery,2689,風景
wink,2688,眨眼
assessment,2688,評估
rainy,2685,下雨的
contagious,2680,觸染性的
operational,2679,操作的
buffet,2674,自助餐
cocoa,2673,可可粉
perception,2673,知覺
dense,2668,密集的
pending,2667,未決定的
nod,2666,點頭
bulb,2662,球莖
philosopher,2662,哲學家
drip,2660,水滴
ongoing,2660,前進的
veteran,2660,老手
membership,2657,會員的資格
chalk,2655,粉筆
liable,2655,有義務的
manuscript,2655,手稿
clone,2647,無性係
perish,2647,毀滅
flatter,2645,奉承
indication,2643,指示
lace,2643,飾帶
dolphin,2641,海豚
depart,2640,離開
monument,2640,紀念碑
invade,2638,侵入
assemble,2631,集合
amusement,2629,興味
generosity,2629,慷慨
lantern,2625,燈籠
combine,2624,聯合
limp,2623,跛行
analyze,2619,分析
parachute,2619,降落傘
closure,2619,關閉
descent,2619,降落
excessive,2618,過度的
wildlife,2616,野生動植物
hazard,2607,冒險
frustration,2606,挫折
preach,2603,傳道
significance,2599,重要性
specimen,2599,樣品
advocate,2598,提倡者
asthma,2598,哮喘
hypocrite,2598,僞君子
radioactive,2597,放射性的
apprentice,2596,學徒
siege,2593,包圍
noodle,2590,面條
rattle,2590,使嘎嘎響
trim,2590,整齊
intuition,2589,直覺
declaration,2589,宣告
virtual,2589,實際上起作用的
bypass,2587,旁路
pneumonia,2587,肺炎
groan,2586,呻吟
consequence,2585,結果
pitcher,2582,有把的大罐
substantial,2582,重要材料
courtyard,2581,庭院
royalty,2580,皇室
spontaneous,2580,自然的
restroom,2579,洗手間
peep,2579,一瞥
ache,2575,疼痛
emerge,2575,浮現
attendant,2574,隨從
sympathetic,2573,有同情心的
crude,2568,天然的
dictionary,2567,字典
mineral,2566,礦物
oppose,2566,反對
bamboo,2564,竹子
particle,2564,顆粒
relay,2564,驛馬
electronics,2558,電子學
meaningful,2558,意味深長的
octopus,2558,章魚
collision,2556,碰撞
faculty,2555,才能
operative,2555,動作的
ounce,2552,盎司
console,2550,安慰
defy,2546,藐視
cruelty,2534,殘酷
external,2534,外部
spelling,2531,拼
headline,2529,大標題
tablet,2529,平板
founder,2528,創立者
squash,2527,擠壓
occasional,2526,偶然的
tame,2526,馴服的
tuition,2526,學費
criticism,2525,批評
clinical,2525,臨牀的
mend,2522,改進
lonesome,2522,寂寞的
exploit,2518,功績
curb,2517,抑製
athletic,2516,運動的
seminar,2513,研究班
morale,2510,士氣
worthwhile,2510,值得花時間的
evaluation,2509,評估
precision,2506,精密
cube,2505,立方體
revelation,2505,揭露
riches,2502,財富
tenant,2502,承租人
diabetes,2501,糖尿病
alternate,2500,交替的
diversion,2499,轉移
dedication,2498,奉獻
dye,2493,顏料
batter,2493,連續猛打
prospect,2493,景色
damp,2492,潮溼
remedy,2492,藥物
accusation,2491,控告
outsider,2491,外人
thigh,2491,大腿
oral,2489,口試
woe,2489,悲哀
apron,2487,圍裙
vein,2485,血管
dim,2484,暗淡的
steep,2484,浸漬
cub,2483,幼獸
automobile,2476,汽車
dispose,2473,處理
pastry,2468,油酥點心
successor,2467,繼承者
accidental,2461,意外的
convey,2461,傳達
prototype,2461,原型
jockey,2453,賽馬騎師
mourn,2453,哀悼
gospel,2450,福音
presumably,2449,推測上
assumption,2448,假定
mushroom,2444,蘑菇形物
freeway,2443,高速公路
cowardly,2441,怯懦的
tornado,2441,旋風
annoy,2439,使惱怒
loaf,2438,一條面包
plum,2437,李子
distinct,2436,清楚的
furthermore,2435,此外
circulation,2430,流通
dryer,2429,乾衣機
receiver,2426,接收器
moody,2426,心情不穩的
harness,2423,馬具
necessity,2422,需要
orderly,2421,有秩序的
scold,2420,好罵街的人
certainty,2419,確定
patron,2418,贊助人
trek,2418,牛拉貨車
upright,2418,正直的
brunch,2413,早午餐
dwell,2413,居住
squat,2412,蹲
conventional,2408,傳統的
scrape,2408,刮
transaction,2407,交易
epidemic,2403,傳染病
countable,2400,能算的
destructive,2395,毀滅性的
solitude,2395,孤獨
liability,2390,責任
trout,2388,鮭魚
prosperity,2386,繁榮
literary,2385,文學的
excess,2382,過度
unemployment,2380,失業
install,2378,安裝
hacker,2378,計算機竊賊
dependent,2376,依賴他人者
bandage,2374,繃帶
abnormal,2374,反常的
litter,2372,垃圾
generate,2370,產生
probable,2366,很可能的
expansion,2359,擴充
haste,2352,匆忙
extinct,2352,熄滅的
cynical,2350,憤世嫉俗的
input,2349,輸入
recite,2348,背誦
slash,2347,猛砍
exaggerate,2343,誇大
pineapple,2343,鳳梨
fireman,2338,救火隊員
workout,2338,試驗
vacant,2336,空的
breakup,2334,分裂
purity,2333,純淨
hasty,2329,匆匆的
colorful,2328,華美的
boulevard,2327,林蔭大道
acquire,2325,獲得
dedicate,2324,獻出
debut,2323,初次登台
occupy,2321,佔領
clarity,2318,清楚
sermon,2313,說教
critic,2310,批評家
greasy,2310,油膩的
prejudice,2305,偏見
premiere,2303,初次公演
glamorous,2302,富有魅力的
referee,2301,仲裁人
sensor,2301,傳感器
threshold,2301,門檻
housewife,2297,主婦
fossil,2296,化石
soak,2296,浸
educational,2294,教育的
rejection,2292,拒絕
gloomy,2291,抑沉的
lighthouse,2290,燈塔
chronic,2290,慢性的
sustain,2289,承受
condemn,2287,判刑
resemblance,2287,相似處
wed,2286,與...結婚
paddle,2285,槳
ingredient,2284,成分
itch,2284,癢
considerate,2280,體貼的
sovereign,2279,元首
clarify,2277,澄清
dairy,2274,牛奶公司
attach,2273,附上
spectacle,2273,引人羨慕的東西
slope,2271,傾斜
paste,2267,面團
eclipse,2266,日食
impose,2262,徵
revenue,2262,收入
user,2261,使用者
cracker,2260,餅乾
undoubtedly,2260,無疑
spiral,2259,螺旋形之物
chubby,2255,圓胖的
manifest,2255,載貨單
symphony,2251,交響樂
frequent,2250,時常發生的
negotiation,2249,談判
spacecraft,2249,航天飛船
calculate,2248,計算
bruise,2246,青腫
persistent,2246,固執的
mischief,2244,損害
stepfather,2237,繼父
flexible,2233,易曲的
outrage,2233,暴行
captive,2231,俘虜
credibility,2230,可信用
enthusiastic,2229,狂熱的
icy,2228,冰的
acute,2228,尖銳的
caretaker,2225,照顧者
grape,2224,葡萄
seldom,2223,不常的
poetic,2222,詩的
initiate,2218,入會
composition,2217,作文
flaw,2216,缺點
indulge,2216,縱情於
napkin,2215,餐巾
doorway,2213,門口
muddy,2212,泥濘的
solemn,2208,嚴肅的
mosquito,2205,蚊子
fragrance,2204,芬芳
meadow,2203,草地
needy,2202,貧窮的
prominent,2195,卓越的
dilemma,2195,困境
hairdresser,2192,美發師
examiner,2189,檢查人
imminent,2189,即將來臨的
intimacy,2189,親密
qualify,2189,取得資格
bulk,2188,大小
diesel,2188,內燃機
meditation,2188,沉思
prosecute,2188,告發
paw,2186,爪
default,2185,違約
carve,2178,雕刻
brink,2177,邊緣
hybrid,2176,混血兒
chunk,2175,大塊
commerce,2173,商業
printer,2172,印刷工
precaution,2172,預防
transcript,2166,抄本
conceal,2165,隱藏
pea,2162,豌豆
sentiment,2162,感情
admirable,2159,可欽佩的
trivial,2157,瑣碎的
parcel,2156,包裹
scroll,2155,卷軸
imprisonment,2153,監禁
isolate,2148,使隔離
tighten,2148,勒緊
deliberate,2148,深思熟慮的
venue,2147,犯罪地點
revolt,2145,叛亂
lunar,2144,陰歷的
marvel,2143,奇異事物
monstrous,2139,巨大的
offspring,2139,子孫
intervene,2137,插入
penetrate,2137,穿透
patriot,2135,愛國者
lettuce,2133,萵苣
inferior,2132,次等的
boredom,2131,厭煩
tolerance,2130,寬容
cashier,2130,出納員
zipper,2127,拉鏈
vertical,2127,垂直的
acceptance,2126,接受
traveler,2126,旅行者
hopeful,2122,有希望之人
instruction,2121,指令
freight,2119,船貨
efficiency,2117,效率
eccentric,2115,怪人
consume,2113,消耗
formidable,2113,巨大的
pancake,2109,薄烤餅
accessory,2108,附件
contrast,2107,差別
crater,2106,火山口
distribute,2105,分配
stability,2103,安定
flea,2102,跳蚤
peacock,2098,孔雀
surge,2093,巨湧
cone,2089,圓錐體
equality,2088,平等
insert,2087,插入物
teens,2086,十三歲到十九歲
pedal,2086,踏板
premature,2082,早產的
inspect,2078,檢查
sparrow,2077,麻雀
performer,2076,表演者
bulletin,2073,公告
preview,2072,事先查看
procession,2072,隊伍
tempt,2072,誘惑
knob,2070,把手
melon,2070,瓜
conclude,2069,結束
domain,2069,領域
dresser,2068,化妝台
windy,2067,多風的
patent,2066,專利權
profitable,2065,有利潤的
salvage,2064,海上救助
productive,2063,能生產的
leisure,2061,空閒
vitamin,2058,維生素
goodwill,2058,友好
compensate,2053,償還
outbreak,2052,爆發
sow,2052,母豬
wrestle,2050,摔跤
premier,2046,總理
absorb,2043,吸收
influential,2043,有影響的
ownership,2038,所有權
racial,2037,人種的
sphere,2032,球
chant,2031,聖歌
outlaw,2031,被剝奪法律保護
surname,2031,姓
classmate,2030,同班同學
economics,2028,經濟學
tremble,2027,戰栗
shortage,2027,不足
remark,2022,評論
logo,2022,連合活字
competent,2021,能乾的
basics,2020,最簡單但最重要
conquest,2019,戰勝
contestant,2019,競爭者
texture,2019,密度
momentum,2017,動力
foe,2013,仇敵
nag,2012,老馬
stepmother,2012,繼母
revive,2011,使蘇醒
minority,2009,少數
popularity,2008,名聲
portable,2008,可攜帶的
hesitation,2007,猶豫
telegraph,2007,電報
cluster,2006,串
jog,2005,輕推
slay,2005,殺害
vinegar,2003,醋
respectful,2001,表示尊敬的
doughnut,2000,油炸圈餅
stance,1998,準備擊球姿勢
blur,1997,使模糊
clam,1997,蛤
descend,1995,下降
inject,1995,注射
melancholy,1993,憂鬱
awe,1992,敬畏
grieve,1992,使悲傷
earring,1991,耳環
hostel,1986,青年招待所
cockroach,1985,蟑螂
chemist,1985,化學家
surroundings,1983,環境
contemporary,1982,同時代的人
underway,1981,航行中的
cardboard,1978,薄紙板
cooperative,1977,合作的
diploma,1977,文憑
rural,1976,鄉下的
layout,1973,布局
usher,1972,引座員
pollution,1971,污染
rejoice,1971,使歡喜
holder,1969,持有人
journalism,1968,新聞業
merge,1968,使合並
miraculous,1967,奇跡的
consumption,1966,消費
junction,1966,連接
blaze,1963,火焰
offshore,1962,海面的
tendency,1961,趨向
intensive,1960,加強的
backward,1958,向後地
fiber,1958,纖維
circumstance,1957,環境
geography,1957,地理學
interpret,1956,解釋
bosom,1955,胸部
shred,1955,碎布條
dread,1954,恐懼
duration,1954,持續時間
heater,1953,加熱器
agriculture,1952,農業
ordeal,1952,嚴酷考驗
creativity,1946,創造力
dominant,1946,佔優勢的
graphic,1946,生動的
mathematical,1945,數學的
upgrade,1943,上坡
ancestor,1942,祖先
transit,1941,經過
abide,1940,停留
rim,1939,邊
decisive,1938,決定性的
symbolic,1937,象徵的
vivid,1926,生動的
dishonest,1925,不誠實的
moth,1923,蛾害
alligator,1923,短吻鱷
barren,1923,不育的
uncover,1922,揭露
index,1918,索引
fertile,1917,可繁殖的
blush,1917,臉紅
twinkle,1915,閃爍
technician,1913,技師
memorable,1912,值得紀念的
cuisine,1912,烹調風格
evolve,1910,進展
array,1908,排列
continuous,1905,連續的
beforehand,1905,預先
synthetic,1904,合成物質
attendance,1903,出席
maple,1903,楓
moan,1901,呻吟
linen,1900,亞麻布
pest,1900,令人討厭之物
defect,1900,缺點
ethical,1900,倫理的
patriotic,1900,愛國的
decorate,1898,裝飾
distinction,1898,區別
spectrum,1898,光譜
reluctant,1897,不情願的
retain,1896,保持
educate,1895,教育
exploration,1894,探險
screwdriver,1894,螺絲起子
boundary,1891,邊界
drought,1891,乾旱
hypothesis,1891,假設
tug,1886,用力拉
clash,1885,衝突
relentless,1884,無情的
viable,1884,能養活的
criticize,1882,批評
bookstore,1881,書店
workplace,1881,工作場所
continental,1881,大陸的
clause,1880,子句
slogan,1879,吶喊聲
composer,1877,作曲家
ivory,1877,象牙
trend,1876,趨勢
applaud,1876,拍手喝彩
comply,1876,順從
sparkle,1875,閃耀
deploy,1874,展開
howl,1874,嗥叫
neglect,1872,疏忽
appoint,1870,任命
rotation,1869,旋轉
memorize,1868,記住
mango,1867,芒果
decay,1865,衰退
miniature,1865,縮圖
span,1862,指距
waterfall,1861,瀑布
windshield,1861,擋風玻璃
plantation,1860,種植園
edit,1859,編輯
superficial,1859,表面
timber,1858,木材
supervision,1858,監督
intensity,1856,強烈
rust,1856,鏽
paragraph,1854,段落
amuse,1853,消遣
dominate,1852,支配
assign,1849,分配
vine,1848,藤本植物
seafood,1847,海味
scatter,1844,消散
lotion,1844,洗液
violate,1842,違犯
transmit,1842,傳輸
strengthen,1837,加強
removal,1836,移動
sensitivity,1836,敏感
hive,1835,蜂房
dew,1834,露珠
outdoor,1834,戶外的
navigation,1832,航行
margin,1831,頁邊的空白
anthem,1831,聖歌
fertility,1830,肥沃
sincerity,1829,誠實
superstition,1829,迷信
digest,1827,文摘
casualty,1826,意外事故
proportion,1825,比例
quantity,1824,量
weave,1823,編法
fraction,1822,小部分
landlady,1820,女房東
dusk,1819,薄暮
indoors,1818,在戶內
awaken,1815,喚醒
eligible,1815,有資格當選的
transparent,1813,透明的
solidarity,1811,團結
cling,1809,粘緊
sneeze,1805,噴嚏
consumer,1803,消費者
exhaust,1803,排氣
oyster,1803,牡蠣
consequent,1800,隨後發生的事情
defensible,1800,可防衛的
earphone,1800,耳機
grammatical,1800,語法的
horrify,1800,使恐懼
immigrate,1800,使移居入境
relic,1800,遺物
climax,1798,高潮
smuggle,1798,偷運
progressive,1797,改革論者
fearful,1796,可怕的
saucer,1796,茶碟
spade,1796,鏟子
pillar,1796,柱子
ratio,1795,比
largely,1792,大量地
troublesome,1792,麻煩的
obscure,1792,模糊的
admiration,1791,贊賞
prevail,1789,獲勝
colonial,1787,殖民的
watermelon,1786,西瓜
disciple,1779,弟子
hedge,1777,樹籬
suppress,1776,鎮壓
witty,1776,富於機智的
competitor,1774,競爭者
habitat,1771,棲息地
tofu,1769,豆腐
refund,1769,償還
renowned,1769,有名的
resemble,1767,相似
isle,1766,小島
intersection,1761,交集
shuffle,1761,拖著腳走
outdoors,1760,戶外
distinctive,1760,有特色的
glitter,1759,燦爛
suspend,1758,懸
pavement,1753,路面
fragment,1753,碎片
zebra,1752,斑馬
analyst,1751,分析者
modesty,1750,謙遜
librarian,1749,圖書館員
assess,1749,估定
credible,1746,可信的
eyesight,1746,視力
jug,1745,水壺
capitalism,1744,資本主義
differ,1743,不一致
gram,1742,克
forecast,1741,預想
plunge,1740,鑽進
retail,1739,零售
growl,1737,吠聲
livestock,1736,家畜
dictate,1735,聽寫
organism,1734,生物
interpreter,1732,直譯程式
textbook,1730,教科書
nomination,1730,提名
pioneer,1729,先鋒
allergy,1727,變應性
thrive,1727,繁榮
alphabet,1725,字母
scarce,1725,難得的
accordingly,1725,相應地
import,1723,進口貨
anticipate,1723,預期
dictator,1720,命令者
fasten,1719,拴緊
giggle,1719,喫喫地笑
tactic,1718,一項戰術
observer,1717,觀察者
output,1716,輸出
joyful,1715,歡喜的
spouse,1715,配偶
stale,1714,尿
obedient,1713,服從的
regulation,1712,規則
construct,1711,構造
satisfactory,1711,滿意的
coordinate,1710,同等的人
pipeline,1705,管道
drastic,1698,激烈的
intrude,1697,闖入
adjustment,1695,調整
minimal,1694,最小的
greenhouse,1692,溫室
canoe,1691,獨木舟
comprehend,1691,理解
microscope,1689,顯微鏡
hardship,1688,艱難
fashionable,1686,時髦的
verbal,1683,用言辭的
presidency,1682,總統職權
devote,1681,投入於
aluminum,1678,鋁
commonwealth,1677,共和國
cucumber,1677,黃瓜
inventor,1676,發明家
adequate,1674,適當的
forum,1673,論壇
playful,1671,愛打趣的
bleach,1671,漂白
disastrous,1671,損失慘重的
glamour,1670,魅力
highlight,1669,加亮區
trader,1668,商人
imperative,1668,命令
drugstore,1667,藥房
overlook,1666,俯瞰
envious,1666,嫉妒的
icon,1666,畫像
segment,1666,片段
commentator,1665,評論員
cushion,1664,墊子
cavity,1663,洞
monopoly,1662,壟斷
caffeine,1660,咖啡因
franchise,1658,公民權
entity,1657,實體
hygiene,1657,衛生保健
controller,1655,控製器
poll,1652,投票
truthful,1650,說真話的
cramp,1650,痙攣
cola,1648,結腸
moist,1648,潮溼的
missionary,1648,傳教士
orientation,1646,定方位
component,1642,元件
abstract,1640,抽象的
gauge,1640,標準度量
lifelong,1640,終身的
pianist,1638,鋼琴家
render,1638,回報
functional,1635,功能的
outlet,1635,出口
lest,1633,以免
accountable,1631,負有責任的
charitable,1628,大慈大悲的
fatigue,1628,疲乏
metropolitan,1623,大都市居民
obedience,1622,服從
resentment,1621,怨恨
anyplace,1618,在任何地方
physicist,1618,物理學家
lullaby,1617,搖籃曲
oasis,1617,綠洲
indifferent,1616,漠不關心的
grin,1615,露齒笑
aloud,1613,出聲地
energetic,1613,精力充沛的
archive,1612,把...存檔
muse,1612,沉思
cloudy,1611,多雲的
prestige,1611,聲望
astray,1610,迷途地
intimidate,1608,威脅
oriental,1604,東方人
tile,1602,磚瓦
decoration,1600,裝飾
resource,1599,資源
coalition,1598,結合體
kangaroo,1595,袋鼠
dialect,1595,方言
agricultural,1593,農業的
scramble,1592,攀緣
aquarium,1591,水族館
starvation,1591,飢餓
disclose,1587,揭露
pear,1586,梨子
graceful,1585,優美的
basin,1584,盆
masculine,1582,陽性
prehistoric,1579,歷史以前的
suspense,1579,懸疑
stylish,1576,現代風格的
spinach,1573,菠菜
enhance,1573,提高
enlighten,1573,教育
historian,1570,歷史學家
majestic,1570,宏偉的
diplomat,1569,外交官
accommodate,1567,使適應
intellect,1567,智力
giraffe,1566,長頸鹿
peer,1566,同等的人
posture,1566,姿勢
renew,1563,使更新
iceberg,1563,冰山
cellular,1562,細胞的
grammar,1561,語法學
stumble,1561,絆倒
disconnect,1559,使分離
distinguish,1558,區別
strive,1558,努力
flourish,1557,繁榮
accuracy,1555,精確
perceive,1555,感覺
circular,1554,圓形的
manufacture,1553,產品
mingle,1553,混合
pilgrim,1553,旅行者
multiply,1552,繁殖
divert,1551,轉移
youthful,1550,年輕的
lawful,1549,法律許可的
mainstream,1547,主流
curl,1545,拳曲
uprising,1545,起義
manufacturer,1544,製造業者
harmful,1542,有害的
ethnic,1540,人種的
navigate,1540,航行
dissolve,1539,溶解
exterior,1539,外部
portfolio,1538,皮包
stingy,1536,小氣的
attachment,1533,連接
crispy,1532,卷曲的
persuasive,1532,有說服力的
turmoil,1531,騷動
volleyball,1528,排球
chord,1528,弦
oblige,1528,強製
anticipation,1527,預期
radiant,1527,發光的
enjoyable,1525,可從中得到樂趣
delegation,1524,代表團
edible,1517,食品
trifle,1517,瑣事
snail,1515,蝸牛
voluntary,1513,自動的
restrain,1513,抑製
sophomore,1512,二年級生
peril,1510,危險
accord,1508,一致
brook,1506,小溪
bodily,1504,身體的
civic,1504,市的
disability,1502,無力
hostility,1502,敵意
pottery,1499,陶器
premium,1499,額外補貼
monarch,1495,帝王
narrative,1495,敘述
controversy,1494,論爭
dictatorship,1494,獨裁者之職位
tilt,1494,傾斜
diversity,1493,差異
overdo,1493,做得過分
shabby,1493,衣衫襤褸的
whine,1490,哀叫聲
orchard,1489,果園
interact,1488,互相影響
reservoir,1487,貯水池
trillion,1487,大量
stocking,1484,長襪
stormy,1483,暴風雨的
refresh,1483,使清新
compatible,1479,能共處的
excellence,1476,優秀
overthrow,1476,推翻
reassure,1476,使...安心
oatmeal,1473,燕麥片
upwards,1473,以上
upload,1472,上裝
inland,1470,內陸的
cholesterol,1466,膽固醇
miner,1463,礦工
interaction,1462,交互作用
broth,1462,原汁清湯
govern,1460,統治
devour,1460,吞食
restraint,1460,抑製
mentality,1455,精神力
brow,1453,眉毛
strand,1453,股
tedious,1453,沉悶的
prosper,1451,繁榮
disciplinary,1451,訓練的
handicap,1451,障礙
export,1450,輸出品
vocabulary,1449,詞匯
conceive,1449,構思
enable,1446,使能夠
projection,1442,發射
editorial,1438,社論
urgency,1436,緊急
capitalist,1435,資本家
provincial,1435,外地人
tempo,1435,速度
harass,1434,使困擾
oppression,1433,壓抑
shatter,1429,碎片
affectionate,1426,深情的
precedent,1426,先例
carefree,1425,無憂無慮的
statute,1425,法令
endurance,1424,忍耐
vineyard,1424,葡萄園
advertise,1423,做廣告
barbarian,1422,野蠻人
disrupt,1422,分裂的
homesick,1421,思家的
unanimous,1421,意見一致的
restoration,1418,恢複
afterward,1417,然後
expectation,1416,期待
reap,1411,收割
mound,1409,土墩
peninsula,1406,半島
stun,1405,使昏迷
theoretical,1402,理論的
forwards,1401,向前
inflation,1399,脹大
passive,1398,消極的
hateful,1397,憎恨的
reduction,1397,減少
rigid,1397,堅硬的
undermine,1396,在...下面挖
potent,1394,有力的
enforce,1390,強迫
suburban,1390,郊外的
imply,1389,暗示
conception,1389,觀念
adviser,1387,顧問
municipal,1387,市政的
innovation,1386,改革
paradox,1386,似非而是的論點
prone,1384,俯伏的
conversion,1383,轉變
desirable,1381,令人想望的
imitation,1378,模仿
glacier,1378,冰川
muscular,1378,強壯的
latter,1376,後者的
garment,1376,衣服
inquire,1376,詢問
listener,1375,收聽者
prediction,1374,預言
preference,1374,偏愛
backbone,1373,脊椎
cosmetics,1370,裝飾品
friction,1368,摩擦
outskirts,1368,近郊
interruption,1367,打擾
knit,1365,編織
sob,1365,啜泣
rotate,1364,輻狀的
ballot,1363,投票
complexion,1363,膚色
calcium,1362,鈣
frown,1361,皺眉
discomfort,1360,困苦
legislation,1360,立法
entrepreneur,1358,企業家
placement,1354,放置
quota,1354,配額
hormone,1353,荷爾蒙
catalogue,1352,目錄
beverage,1351,飲料
genre,1350,類型
socialism,1349,社會主義
prosperous,1348,成功的
symptom,1348,症狀
detain,1347,扣留
suffocate,1347,使窒息
publication,1345,出版物
luxurious,1342,豪華的
moisture,1341,溼氣
disagreement,1339,不合
instruct,1339,教
optimism,1339,樂觀主義
judicial,1338,法庭的
swarm,1338,羣
researcher,1336,研究人員
timid,1336,膽小的
density,1336,密度
customary,1332,習慣的
costly,1331,昂貴的
imitate,1331,模仿
definitive,1331,限定詞
simplicity,1331,單純
setback,1330,挫折
disable,1328,使失去能力
doubtful,1326,可疑的
reproduce,1325,繁殖
geometry,1324,幾何學
horizontal,1324,水準線
fertilizer,1323,肥料
evident,1321,顯然的
implement,1321,工具
supervise,1321,監督
feeble,1319,微弱的
rugged,1319,高低不平的
activist,1317,激進主義分子
outline,1316,大綱
joyous,1315,快樂的
residential,1315,住宅的
tortoise,1314,龜
boast,1313,吹牛
brochure,1313,小冊子
coupon,1312,息票
snore,1311,鼾聲
utility,1311,功用
installation,1310,安裝
prescribe,1310,規定
incentive,1306,動機
outing,1303,郊遊
porcelain,1302,瓷器
roach,1301,斜齒鯿
scarcely,1301,簡直不
snowy,1299,多雪的
audit,1299,審計
frantic,1298,狂亂的
gallon,1294,加侖
abundance,1294,豐富
literal,1294,逐字的
almond,1293,杏仁
chestnut,1293,栗子
criteria,1293,標準
defiance,1286,蔑視
invaluable,1285,無價的
lucrative,1284,有利益的
accordance,1282,一致
mow,1282,草堆
tourism,1281,觀光業
vendor,1281,小販
diplomacy,1279,外交
caterpillar,1278,毛蟲
ideology,1278,思想體係
skeptical,1278,懷疑論的
succession,1275,連續
lollipop,1274,棒棒糖
administer,1274,管理
stride,1274,大步
structural,1274,結構的
undergo,1272,遭受
oval,1270,橢圓形
refusal,1269,拒絕
beneficial,1268,有益的
mortality,1268,必死的命運
foggy,1264,霧深的
soften,1264,變柔軟
astronomy,1263,天文學
beginner,1262,初學者
elect,1262,當選人
fascination,1262,令人著迷的事物
evaluate,1261,評估
diameter,1261,直徑
hearty,1261,誠懇的
photographic,1261,照相的
electrician,1259,電學家
assurance,1256,保證
commentary,1255,注釋
plow,1253,犁
consultation,1250,請教
agreeable,1249,令人愉快的
maturity,1249,成熟
liberate,1249,解放
bridegroom,1248,新郎
tumble,1248,跌倒
capability,1248,能力
speculate,1247,深思
youngster,1246,小孩
stabilize,1246,使安定
harmonica,1244,口琴
rivalry,1243,競爭
intake,1241,入口
infectious,1239,有傳染性的
recession,1239,後退
linger,1234,逗留
mar,1232,損毀
accelerate,1231,加速
hemisphere,1230,半球
wary,1230,謹慎的
genetics,1226,遺傳學
odor,1225,氣味
twig,1224,小枝
esteem,1224,尊敬
compose,1221,組成
amidst,1221,在...當中
indigenous,1220,本土的
ample,1218,大量的
serene,1215,寧靜的
typhoon,1209,台風
citizenship,1209,國籍
lash,1208,鞭子
amaze,1206,使喫驚
complicate,1205,弄複雜
lifeguard,1205,衛兵
swimsuit,1204,遊泳衣
punctual,1201,準時的
entitle,1200,給...權利
fluency,1200,流暢
guideline,1200,指導路線
lawmaker,1200,立法者
lush,1198,蒼翠繁茂的
soar,1198,高揚
infect,1197,傳染
earnest,1196,定金
compact,1195,緊湊的
disposable,1195,可任意處理的
sturdy,1195,強健的
pharmacist,1193,藥師
bias,1192,偏見
endanger,1190,危及
widower,1190,鰥夫
summary,1188,摘要
authorize,1187,授權
carton,1184,硬紙盒
reconcile,1184,使和解
captivity,1183,囚禁
commodity,1181,農產品
recreation,1179,娛樂
weaken,1178,削弱
outgoing,1178,外出
requirement,1176,需求
prohibition,1176,禁令
diverse,1175,不同的
aviation,1175,航空
novelist,1174,小說家
algebra,1171,代數學
disadvantage,1170,缺點
indoor,1168,戶內的
celery,1167,芹菜
slum,1166,貧民窟
emphasis,1163,強調
moderate,1162,適度的
namely,1161,即
trademark,1157,商標
persuasion,1156,說服
orthodox,1154,正統的
enjoyment,1150,享樂
raincoat,1145,雨衣
thereby,1145,因此
acre,1142,英畝
dwelling,1142,住處
shiver,1142,顫抖
sympathize,1142,同情
singular,1140,單數
delegate,1139,代表
directive,1139,指導的
thermometer,1137,溫度計
walnut,1134,胡桃
excite,1133,刺激
adolescent,1130,青春期的
slipper,1129,拖鞋
spokesman,1129,發言人
relaxation,1128,鬆弛
unfold,1128,展開
apt,1124,有...傾向的
deprive,1122,剝奪
ragged,1120,衣衫襤褸的
surplus,1120,剩餘
accessible,1119,易接近的
doctrine,1119,教條
oversee,1119,向下看
landmark,1118,陸標
stimulate,1118,刺激
constructive,1116,建設性的
nucleus,1115,核心
socket,1111,窩
biography,1110,傳記
upward,1110,向上的
murmur,1109,低語
underlying,1108,在下面的
predecessor,1108,前任
mischievous,1107,淘氣的
disclosure,1102,揭發
spur,1102,馬刺
humidity,1100,溼氣
reptile,1100,爬行動物
hippo,1099,河馬
copyright,1098,版權
glide,1097,滑動
migration,1092,移民
grasshopper,1091,蚱蜢
orient,1090,東方
innovative,1087,革新的
imposing,1085,令人難忘的
meditate,1083,想
viewer,1083,觀察者
faucet,1080,龍頭
consensus,1080,合意
widespread,1079,充分伸展的
sprinkle,1078,灑
contradict,1078,反駁
quake,1078,顫抖
auditorium,1076,聽衆席
intrigue,1076,陰謀
sibling,1075,兄弟
concession,1074,特許
dormitory,1074,宿舍
honorary,1074,榮譽的
nutrition,1073,營養
proclaim,1073,宣布
endorsement,1072,支持
complexity,1069,複雜
tiresome,1069,累人的
indifference,1067,不重視
resistant,1067,抵抗者
slang,1067,俚語
airway,1063,空中航線
checkup,1062,審查
endeavor,1061,努力
inflict,1061,施以
mandate,1061,命令
cram,1059,塞滿
talkative,1053,喜歡說話的
conservation,1052,保護
outlook,1052,觀點
veto,1052,否決權
eyebrow,1051,眉毛
sightseeing,1051,觀光
downward,1050,向下的
outright,1050,率直的
stature,1048,身材
vibration,1048,振動
equity,1046,公平
sculptor,1045,雕刻家
sharpen,1042,使尖銳
cosmetic,1040,化妝品
induce,1040,引誘
timetable,1039,時間表
analogy,1039,相似
calculation,1037,計算
nominee,1033,被提名者
concede,1032,承認
grapefruit,1032,葡萄軸
hierarchy,1032,等級製度
trait,1029,特徵
undertake,1026,試圖
variation,1026,變更
latitude,1025,緯度
housework,1019,家事
attain,1019,達到
dubious,1018,可疑的
follower,1017,從者
mammal,1017,哺乳動物
explicit,1016,詳述的
dual,1015,雙重的
humankind,1014,人類
exclude,1013,除外
consecutive,1011,連續的
wither,1011,使凋謝
wholesale,1007,批發
vocation,1005,職業
wharf,1004,碼頭
complication,1003,複雜化
recipient,1003,領受的
forthcoming,1001,即將來臨的
seagull,1001,鷗
erect,1000,直立的
persist,1000,堅持
startle,1000,驚愕
lag,997,落後
faction,993,小派係
fragrant,993,芬香的
aesthetic,991,美學的
directory,990,目錄
wrinkle,989,皺紋
compel,987,強迫
commute,985,交換
diagram,984,圖表
revival,984,複興
specialize,984,使特殊化
proverb,982,諺語
contemplate,980,注視
outward,979,向外的
cognitive,978,認知的
gloom,976,憂鬱
fluent,971,流利的
yearn,971,渴望
slender,966,苗條的
flake,965,小薄片
acquisition,963,獲得
veterinarian,961,獸醫
likelihood,959,可能
coastline,958,海岸線
preservation,957,保存
glare,957,閃耀光
ornament,957,裝飾
scrutiny,956,細看
arouse,953,喚醒
crunchy,951,發嘎吱嘎吱聲的
decrease,951,減少
abundant,950,豐富的
bead,949,珠子
nurture,949,養育
landslide,948,山崩
superiority,948,優越
hover,947,盤旋
cultivate,944,培養
forsake,943,放棄
deficit,941,赤字
stimulation,940,刺激
liter,939,公升
favorable,938,有利的
realization,937,實現
tolerant,936,寬容的
exceed,936,超過
modify,936,修正
psychiatry,935,精神病學
adaptation,933,適應
robust,932,健康的
pebble,930,小圓石
reside,930,住
novice,928,新手
pedestrian,926,行人
bureaucracy,920,官僚
nominate,919,提名
wholesome,919,有益健康的
dumpling,918,面團布丁
overtake,913,趕上
continuity,912,連續性
soothe,912,緩和
vary,911,改變
liner,911,班機
scorn,911,輕蔑
staple,911,主要產物
quilt,910,棉被
articulate,910,發音清晰的
molecule,910,分子
stutter,910,口喫
prospective,908,預期的
disapprove,907,不贊成
elastic,902,鬆緊帶
width,901,寬度
remainder,901,剩餘物
sanitation,899,衛生
dazzle,894,眼花
endorse,893,支持
subsequent,892,後來的
prompt,891,激勵
discourage,888,使氣餒
recycle,888,使再循環
thriller,887,使人激動的東西
occurrence,885,發生
airtight,884,氣密的
calculator,882,計算者
chirp,878,喳喳聲
discard,876,丟棄
yam,875,山藥
hijack,875,搶劫
nationality,873,國籍
heterosexual,873,異性的
irritate,873,激怒
comma,872,逗點
format,872,開本
minimize,868,將...減到最
astronomer,867,天文學家
selective,867,選擇的
incorporate,866,合並的
ascend,865,上升
ecosystem,865,生態係統
mimic,863,模仿的
measurement,861,尺寸
reinforce,861,加強
motivate,860,給與動機
diligence,858,勤奮
vacancy,858,空
ozone,856,新鮮的空氣
amid,855,在其間
dispense,855,分發
yawn,854,哈欠
loudspeaker,854,擴音器
imaginative,853,想像的
prevention,853,阻止
arithmetic,852,算術
interval,851,間隔
subscription,850,捐獻
coarse,847,粗糙的
conserve,845,蜜餞
motherhood,844,母道
perch,843,棲木
curriculum,840,課程
plural,840,複數
petroleum,836,石油
spacious,833,廣大的
shorten,832,弄短
confine,832,限製
exaggeration,832,誇張
graze,831,喫草
toothache,830,牙痛
overhear,830,無意中聽到
ripple,828,漣波
germ,826,細菌
boycott,826,聯合抵製
obstinate,824,倔強的
premise,824,前提
inning,822,一局
hanger,821,掛鉤
irritable,821,易怒的
stripe,820,斑紋
encyclopedia,820,百科全書
stationary,820,不動的
compute,819,計算
stereotype,818,鉛版
sustainable,818,足可支撐的
raisin,817,葡萄乾
spectator,817,觀衆
thereafter,817,其後
supplement,815,補充物
withhold,814,使停止
cooker,813,炊事用具
aspire,807,渴望
emphasize,806,強調
chore,806,零工
monetary,805,貨幣的
waterproof,804,防水材料
ponder,803,沉思
gallop,802,疾馳
prolong,802,延長
fahrenheit,800,華氏溫度計的
variable,799,易變的事物
abrupt,798,突然的
celsius,798,攝氏的
teapot,796,茶壺
cater,795,提供飲食及服務
contend,795,奮鬥
excel,794,勝過
facilitate,794,使容易
vigorous,794,精力充沛的
overcoat,792,外套大衣
folklore,791,民俗學
courteous,790,彬彬有禮
detergent,789,清潔劑
chimpanzee,787,黑猩猩
ethic,787,道德規範
integration,785,綜合
diligent,784,勤勉的
refreshment,784,點心
nutritious,779,滋養的
exert,777,發揮
purify,777,變純淨
vibrate,777,振動
lofty,776,高的
crutch,774,拐杖
rigorous,773,嚴厲的
symmetry,773,對稱
hurdle,772,障礙
injure,768,傷害
align,768,排列
mislead,767,誤導
subordinate,766,屬下
archaeology,765,考古學
compulsory,764,被強製的
similarity,763,類似
revise,760,校訂
graph,757,曲線圖
vapor,755,汽
lavish,754,大方的
sovereignty,752,主權
assert,750,主張
splendor,749,光輝
humorous,748,富幽默感的
fiscal,747,財政的
census,746,戶口普查
shriek,746,尖銳的響聲
rhetoric,745,修辭
mobilize,743,動員
framework,742,結構
respective,742,分別的
pickpocket,741,扒手
circulate,739,流通
realism,739,寫實主義
textile,739,紡織品
suburb,738,市郊住宅區
recreational,738,消遣的
humid,736,潮溼的
blackboard,735,黑板
deem,730,認為
poultry,729,家禽
shopkeeper,725,零售商
provision,722,錢和設備
theology,721,神學
nourishment,720,滋養品
widen,719,弄寬
hamper,719,食籃
provisional,719,暫時的
lecturer,718,演講者
tangle,718,纏結
regulate,716,管理
pastime,714,消遣
ambiguous,712,不明確的
diagnose,711,診斷
noticeable,709,顯而易見的
firecracker,708,爆竹
digestion,706,消化力
slump,705,暴跌
devise,704,設計
overflow,702,溢值
pimple,702,丘疹
deduct,701,扣除
radish,700,小蘿卜
violinist,699,小提琴演奏者
optional,698,可選擇的
productivity,696,生產力
eloquent,695,雄辯的
subjective,695,主觀的
longevity,694,長命
repetition,692,重複
ceramic,692,陶瓷的
warranty,692,正當理由
dragonfly,691,蜻蜓
scenic,690,風景好的
stationery,690,文具
correspond,689,符合
lengthy,689,冗長的
trustee,689,受托人
inherent,685,固有的
attribute,684,屬性
pessimistic,683,悲觀的
playwright,682,劇作家
erupt,680,爆發
skim,679,撇取浮沫
kilometer,678,千米
voter,675,選民
expire,673,期滿
hospitable,671,好客的
sociable,671,好交際的
compliance,670,遵從
flexibility,670,彈性
adolescence,669,青春期
persistence,669,固執
converse,668,相反的事物
surpass,667,超越
elevate,663,舉起
specify,660,詳列
koala,659,袋熊
adverse,659,不利的
usage,656,用法
skillful,655,熟練的
longitude,655,經度
comparable,654,可比較的
milestone,654,裡程碑
fulfillment,653,履行
diminish,653,減少
enroll,653,登記
expiration,653,終止
versatile,651,多才多藝的
referendum,649,全民公決
vitality,649,活力
complement,648,補足物
spokesperson,648,發言人
statistical,648,統計的
portray,647,描繪
acne,647,痤瘡
smog,645,煙霧
hasten,643,催促
flunk,642,失敗
imprison,641,使下獄
overlap,640,重疊
inhabit,639,居住於
implication,638,牽連
participant,638,參加者
conform,636,使一致
overwhelm,636,淹沒
constitute,635,構成
blot,635,污點
necktie,634,領帶
enlarge,633,擴大
wag,633,搖擺
calligraphy,632,筆跡
gymnasium,631,健身房
subscribe,631,捐獻
appliance,630,器械
draught,630,氣流
clasp,628,扣子
illuminate,628,照明
yearly,626,每年的
workforce,626,勞動力
fowl,625,鳥
coherent,623,互相耦合的
layman,622,俗人
socialize,621,使社會化
illustrate,617,舉例說明
papaya,616,番木瓜樹
integrate,613,綜合
abolish,612,廢止
antibiotic,611,抗生素
approximate,607,大約的
utilize,605,利用
simplify,603,單一化
systematic,602,有係統的
hourly,601,每小時的
abbreviate,600,縮寫
accustom,600,使習慣於
administrate,600,管理
allege,600,宣稱
antonym,600,反義詞
attainment,600,達到
beautify,600,美化
broil,600,烤
civilize,600,使開化
colloquial,600,會話的
computerize,600,用電腦處理
consonant,600,輔音
deafen,600,使聾
deplete,600,耗盡
dispensable,600,不是必要的
emigrant,600,移民
equalize,600,使相等
examinee,600,受試人
excerpt,600,摘錄
fishery,600,漁業
handicraft,600,手工藝
headphone,600,戴在頭上的收話
healthful,600,有益健康的
hospitalize,600,送...進醫院
intonation,600,朗誦
legislator,600,立法者
privatize,600,私有化
ratify,600,批準
shortcoming,600,缺點
spokeswoman,600,女發言人
sportswoman,600,女運動員
stepchild,600,前夫所生子女
synonym,600,同義詞
viewpoint,600,觀點
avert,599,轉開
mumble,599,喃喃而語
rainfall,595,降雨
prose,595,散文
eraser,593,擦子
exempt,593,免稅者
economical,591,節儉的
furnish,591,供給
shareholder,591,股東
accumulate,589,積聚
advisory,588,顧問的
ecological,587,生態學的
organizer,587,組織者
contention,582,爭論
bureaucrat,580,官僚作風的人
harden,580,使變硬
tangerine,572,柑橘
voucher,571,證人
feasible,569,能實行的
mastery,569,徵服
escalator,568,電動扶梯
stomachache,567,胃痛
plentiful,566,許多的
gull,566,鷗
dictation,564,聽寫
skyscraper,561,摩天樓
revision,559,校訂
lessen,559,減少
sociology,558,社會學
stimulus,557,刺激
cite,555,引用
simultaneous,555,同時的
gradual,554,逐漸的
syllable,554,音節
amend,552,修改
contaminate,550,弄污
legislative,548,立法機構
notable,547,著名人士
bulky,546,龐大的
commonplace,545,尋常事
exclaim,545,大叫
strait,545,海峽
discourse,544,談話
athletics,543,體育運動
badminton,541,羽毛球運動
stair,541,梯級
informative,541,提供消息的
consist,540,組成
disbelief,540,不信
deter,539,製止
sportsman,530,運動員
yolk,529,蛋黃
finite,528,有限的
quotation,526,引用語
revolve,526,旋轉
expressive,524,表達的
broaden,524,變寬
reflective,522,反射的
fable,520,寓言
restrict,518,限製
ladybug,517,瓢蟲
falter,516,支吾地說
unveil,515,揭開
autonomy,514,自治
insistence,514,堅持
drowsy,513,昏昏欲睡的
correlation,512,相互關係
overturn,512,傾覆
depict,511,描述
terrify,511,使恐懼
leisurely,509,悠閒的
pave,508,鋪設
caption,507,說明
unification,506,統一
crayon,505,蠟筆
familiarity,505,熟悉
sponsorship,505,發起
postage,503,郵資
competence,501,勝任
hoarse,498,沙啞的
detach,495,使分離
outnumber,495,數目超過
sorrowful,495,悲傷的
sandal,493,涼鞋
economist,489,經濟學者
goalkeeper,489,守門員
quiver,488,震動
columnist,483,專欄作家
geographical,483,地理學的
counterpart,482,副本
grumble,482,怨言
instinctive,481,本能的
tiptoe,481,腳尖
classify,480,分類
invariably,477,不變化地
summarize,474,概述
originality,474,創意
durable,473,持久的
subtract,473,減去
persevere,469,堅持
obsess,468,迷住
applicant,467,申請者
dissent,466,異議
bookcase,465,書架
vigor,463,精力
gleam,460,光束
nourish,460,滋養
convene,457,集合
restriction,456,限製
affirm,453,斷言
clothe,452,給...穿衣
downwards,452,向下
practitioner,451,從業者
torrent,450,奔流
amazement,447,驚愕
enrich,446,使富足
envision,443,想象
eyelid,441,眼皮
ecology,438,生態學
enhancement,438,提高
opt,436,選擇
refinement,434,精致
tolerable,432,可容忍的
grassy,431,草綠色的
statistic,431,統計量
stagger,429,蹣跚
shrug,428,聳肩
pollute,426,污染
firework,425,煙火具
statesman,425,政治家
woodpecker,424,啄木鳥
browse,423,瀏覽
exclusion,422,排除
doze,421,打瞌睡
outset,421,著手
refute,419,反駁
depress,418,使沮喪
prohibit,418,禁止
symbolize,418,符號化
paralyze,417,使癱瘓
booklet,415,小冊子
dismay,413,沮喪
amplify,410,增強
expenditure,409,開支
comparative,407,比較的
marginal,407,邊緣的
contentment,402,滿足
illustration,402,例證
nostril,402,鼻孔
centimeter,401,釐米
habitual,400,習慣的
aboriginal,400,原始的
migrant,400,候鳥
annoyance,399,煩惱
eyelash,399,睫毛
eventual,397,最後的
clockwise,397,順時針方向的
evoke,397,喚起
limitation,396,限製
tropic,396,回歸線
sneaker,393,鬼鬼祟祟做事的
emigrate,392,移居
nationalism,392,民族主義
mournful,389,悲慟的
narrate,389,說故事
breadth,388,寬度
analytical,386,分析的
endowment,385,捐助
derive,384,得自
evergreen,382,常綠樹
emission,381,發射
compile,379,編譯
hippopotamus,378,河馬
continual,377,持續不斷的
infer,376,推論出
magnify,374,放大
reminiscent,374,回憶的
tentative,374,試驗
mediate,371,居間的
originate,371,創始
propel,371,推進
intermediate,370,中間物
formulate,370,用公式表示
accumulation,365,積聚
incur,364,招致
certify,363,證明
refine,363,精煉
characterize,362,描繪...的特
bilateral,359,有兩邊的
alienate,358,使疏遠
commuter,355,乘公共車輛上下
literacy,355,讀寫能力
calorie,354,卡路裡
ambiguity,351,不明確
vowel,351,元音
inclusive,348,包含的
oppress,340,壓迫
redundancy,340,過多
reliant,339,依賴的
concise,338,簡潔的
abound,335,大量存在
literate,335,學者
shaver,333,修面的人
rehabilitate,332,恢複原狀
unify,331,統一
guava,325,番石榴
fascinate,324,令人入神
preside,324,統轄
successive,324,繼承的
waken,322,喚醒
radiate,320,放射
outwards,319,向外地
monotony,316,單調
taxicab,312,計程車
applicable,307,合適的
mountainous,306,多山的
rectangle,306,長方形
subsidy,306,補助金
fortify,302,設要塞於
astonishment,299,驚異
indignant,297,憤怒的
brassiere,296,奶罩
enlargement,293,擴大
weekday,291,周日
vocational,291,職業的
omit,284,省略
emigration,283,移民
nonprofit,283,非贏利的
incline,281,傾斜
innumerable,281,無數的
kilogram,280,千克
overwork,279,過度操勞的工作
acclaim,277,喝彩
diversify,274,使多樣化
postponement,273,延遲
intensify,273,加強
kindle,273,點燃
equip,271,裝備
permissible,271,可允許的
chairwoman,267,女主席
underline,265,在...下面劃
enrollment,263,登記
acquaint,255,使認識
seesaw,252,蹺蹺板
equate,252,使相等
shortsighted,252,近視的
soybean,251,大豆
astonish,248,使驚訝
paperback,248,平裝本
dividend,245,被除數
implicit,243,暗示的
reliance,241,信任
shrub,238,矮樹
nutrient,235,營養的
affiliate,234,使緊密聯係
fireproof,234,耐火的
salesperson,233,售貨員
pessimism,232,悲觀
animate,227,使有生氣
underpass,226,地道
utensil,224,器皿
enclose,222,圍繞
publicize,220,宣傳
lengthen,219,加長
preventive,219,預防的
deepen,215,深化
saleswoman,211,女售貨員
frustrate,209,挫敗
allocate,209,分派
heighten,209,增高
proficiency,207,精通
crackdown,206,製裁
settler,205,移民者
enrichment,204,豐富
idiom,203,習語
criterion,202,標準
nearsighted,198,近視的
populate,195,使人口聚居在.
measurable,189,可測量的
descriptive,188,描述的
subsidize,186,補助
retort,184,反駁
precede,179,在...之前
condense,176,使濃縮
constraint,176,強製
comprise,172,包含
cumulative,172,累積的
inhabitant,170,居民
respondent,167,回答的
abstraction,166,抽象化
chopstick,164,筷子
modernize,162,現代化
chairperson,161,主席
fume,161,臭氣
`;

function ceecPracticeKeys(entry) {
  const label = entry.slice(0, entry.lastIndexOf(' ', entry.length - 3)).toLowerCase();
  // Handle alternatives, pronouns and suffix notation only in the practice index.
  const keys = [];
  for (const form of label.split('/')) {
    const suffix = form.match(/^([a-z]+)\(([a-z]+)\)$/);
    if (suffix) {
      const [, base, ending] = suffix;
      keys.push(base, ending === 'argument' ? ending : base + ending);
    } else {
      keys.push(...form.split(/[ (),]+/).filter(Boolean));
    }
  }
  return keys;
}

function buildTaiwanPracticeDecks() {
  const levels = new Map();
  for (const entry of CEEC_ENTRIES.trim().split(/\r?\n/)) {
    // Some spellings occur at multiple levels. Keep the first entry in source order.
    for (const word of ceecPracticeKeys(entry)) {
      if (!levels.has(word)) levels.set(word, Number(entry.at(-1)));
    }
  }
  const ids = ['tw_junior', 'tw_gsat', 'tw_adv'];
  const decks = { tw_junior: [], tw_gsat: [], tw_adv: [] };
  for (const note of EN_PRACTICE_NOTES.trim().split(/\r?\n/)) {
    const word = note.slice(0, note.indexOf(','));
    const id = ids[Math.floor((levels.get(word) - 1) / 2)];
    if (!id) throw new Error('Missing CEEC level for ' + word);
    decks[id].push(note);
  }
  return Object.fromEntries(ids.map(id => [id, '\n' + decks[id].join('\n') + '\n']));
}

const EN_DECKS_RAW = {
  ...buildTaiwanPracticeDecks(),
  exam_global: `
better,520328,較好的
guy,435832,家夥
best,307071,最好的
trying,303288,難受的
actually,279595,事實上
haven,258463,港
case,215274,情形
thinking,195875,思考
working,193172,工作
kids,192050,小山羊
stuff,190629,原料
minutes,175091,會議記錄
means,174311,方法
mine,170636,礦
making,169037,製造
children,156181,孩子
power,136611,力
telling,136109,有效的
parents,110206,父母
words,98242,言語
million,94514,百萬
felt,93826,毛毯
sign,92512,符號
fault,87420,過錯
straight,87378,直線
calm,85638,平穩
absolutely,84856,完全地
feet,83295,腳
questions,82887,問題
speaking,82769,談話
figure,81048,數字
amazing,80267,令人驚異的
weird,78317,怪異的
chief,76951,領袖
wedding,76940,婚禮
court,74580,法院
system,73678,係統
evidence,73113,根據
forgive,71915,原諒
definitely,71524,明確無疑地
security,71503,安全
seriously,68524,嚴肅地
frank,68472,坦白的
handle,67089,柄
buddy,66718,好朋友
swear,66157,發誓
york,65880,約克郡
charge,62746,指控
honor,62722,榮譽
miles,62523,英裡
fell,61371,擊倒
detective,60633,偵探
problems,60633,問題
major,60560,主修課
soul,58677,靈魂
agent,58608,代理商
scene,58017,場
standing,57866,起立
respect,57647,尊敬
mess,57542,食堂
tough,57486,惡棍
cell,57033,單元
girlfriend,56475,女朋友
starting,55979,開端
relationship,55128,關係
realize,54306,了解
walking,54115,步行
french,53911,法國人
involved,53718,難懂的
sake,52827,目的
apartment,52714,房間
upset,52565,弄翻的
cute,52240,可愛的
professor,52026,教授
contact,51750,聯係
cop,51701,警官
lawyer,51332,律師
appreciate,51258,賞識
driving,50866,趕
quit,50649,離開
sleeping,50357,睡眠
beginning,50069,開始
cash,49976,現金
bear,48674,熊
grab,48653,抓握
support,48351,支持
rules,48345,規則
colonel,48036,陸軍上校
shoes,46490,鞋子
rid,46242,免除
owe,46153,虧欠
harry,46028,掠奪
escape,45553,逃亡
arms,45390,武器
grand,45183,莊重的
mate,44782,配偶
drinking,44770,喝
bother,44619,煩擾
blame,44534,過失
type,44489,類型
mission,44289,任務
books,43897,書評
further,43839,更遠的
otherwise,43596,否則
pictures,43550,電影院
favor,43370,好意
spot,43079,污點
innocent,42962,無罪的
narrator,42916,講述者
department,42487,部門
suit,42315,套裝
stage,42074,階段
bunch,42064,串
admit,41817,承認
witness,41753,證人
favorite,41153,喜歡的事物
places,41041,地點
writing,41035,書寫
brothers,41025,哥們兒
throat,40719,咽喉
track,40578,軌跡
engine,40282,引擎
pressure,40065,壓
reading,39869,閱讀
crowd,39856,羣衆
treat,39803,宴請
roll,39791,卷
acting,39326,演戲
ray,38995,光線
band,38918,帶子
animals,38518,動物
flight,38504,飛行
client,38407,客戶
suspect,38365,被懷疑者
extra,38335,額外的事物
ridiculous,38121,荒謬的
flowers,37699,花
majesty,37699,最高權威
beauty,37515,美
keys,37443,關鍵幀
awful,37405,可怕的
local,37344,地方性的
deserve,37283,該得到
grace,37180,優雅
pants,36916,褲子
skin,36861,皮膚
faith,36815,信心
beg,36807,乞求
responsible,36781,有責任的
military,36733,軍隊
opportunity,36711,機會
german,36610,德國人
papers,36502,文件
justice,36481,正義
commander,36345,司令官
lights,36039,家畜的肺髒
code,35711,代碼
due,35669,應得的東西
apologize,35587,道歉
tight,34972,緊的
inspector,34442,檢查員
trial,34375,審判
emergency,34359,緊急狀況
somehow,34291,不知何故
hearing,34211,聽
states,34128,美國
account,34088,報告
file,33969,檔案
vote,33737,投票
career,33682,事業
minister,33653,部長
plus,33414,加上
freedom,33196,自由
crew,33113,全體人員
challenge,33099,挑戰
strength,32950,力量
color,32837,顏色
monster,32819,怪物
horrible,32492,可怕的
planning,32400,計畫的製訂
ideas,32182,工業設計優秀獎
center,32146,中心
pack,32110,包裹
nonsense,32097,無意義的事
project,32040,計畫
trick,31937,詭計
united,31812,聯合的
incredible,31786,難以置信的
character,31657,個性
teeth,31615,牙齒
survive,31440,比...活得長
target,31415,目標
fake,31355,假貨
records,31339,記錄
breathing,31306,呼吸
belong,31225,屬於
original,31108,最初的
concerned,31047,關心的
credit,31029,信用
view,30874,視野
strike,30801,罷工
nowhere,30470,無處
turning,30420,旋轉
recognize,30366,認出
audience,30335,聽衆
jealous,30274,嫉妒的
pretend,30225,假裝
finding,30196,發現
female,29953,女性
release,29892,釋放
cards,29871,一副紙牌
universe,29765,宇宙
opinion,29749,意見
movies,29742,電影
program,29668,節目
aware,29598,知道的
male,29548,男人
proof,29430,證據
cream,29378,乳酪
france,29172,法國
british,29069,英國的
nuts,29037,狂熱的
birds,29028,鳥類
brilliant,28972,光輝的
focus,28619,焦點
exist,28526,存在
opening,28386,開始
lately,28340,近來
distance,28199,距離
issue,28140,發行
process,27930,程式
property,27815,財產
settle,27798,有背長椅
gang,27722,隊
bite,27719,咬
surgery,27630,外科
horses,27542,馬
staff,27397,全體人員
split,27273,劈開
recently,27204,最近
alarm,27116,驚恐
spanish,27061,西班牙人
access,26937,通路
screw,26824,螺旋
fingers,26736,梳狀剔除器
harm,26574,傷害
style,26569,風格
community,26540,社區
signal,26438,信號
loose,26356,發射
roof,26204,屋頂
remind,26171,提醒
pal,26163,朋友
heading,26098,標題
damage,26061,損害
doors,26020,大門
amount,25945,總數
block,25785,街區
fancy,25771,想象力
chef,25754,廚師
contract,25746,合約
drinks,25643,飲料
details,25451,詳細資料
thoughts,25436,思想
divorce,25433,離婚
theory,25360,理論
castle,25150,城堡
exciting,25052,令人興奮的
permission,24999,許可
tickets,24973,票
barely,24909,幾乎不
subject,24820,科目
legal,24785,法律的
mood,24739,心情
loss,24625,損失
rent,24451,租金
connection,24450,連接
assistant,24449,助手
reasons,24431,理由
painting,24401,畫
trees,24400,樹木
doctors,24380,醫生
rough,24370,粗糙的東西
obvious,24230,明顯的
professional,24205,專業人才
genius,24032,天才
ruin,24008,毀滅
bones,23635,骨骼
bless,23587,祝福
crash,23547,譁啦聲
defense,23479,防衛
results,23478,結果
event,23463,事件
complicated,23462,複雜的
royal,23448,王室
fortune,23379,財富
higher,23354,上揚
familiar,23348,熟悉的
burning,23326,燃燒的
jobs,23268,工作
giant,23227,巨人
insurance,23218,保險
woods,23211,森林
scare,23192,驚嚇
political,23126,政治的
player,23087,競賽者
photos,23035,照片
statement,22990,陳述
humans,22912,人類
bath,22866,沐浴
site,22834,位置
guests,22805,客人
horn,22716,角
eventually,22679,最後
ashamed,22623,慚愧的
assume,22616,假定
fixed,22575,固定的
request,22533,請求
pounds,22483,磅
data,22478,資料
per,22472,每一
jury,22389,陪審團
positive,22369,肯定的
attorney,22345,代理人
families,22338,家族
location,22282,位置
walls,22247,牆壁
useless,22228,無用的
grant,22210,授予
saving,22196,存款
deliver,22124,遞送
regular,21961,規則的
official,21871,官員
switch,21862,開關
chase,21830,追求
odd,21790,奇數的
shock,21717,震動
image,21669,影像
patients,21543,病人
committed,21517,獻身於某種事業
suffer,21496,遭受
mercy,21410,仁慈
trap,21352,圈套
charges,21347,費用
bang,21327,重擊
mystery,21181,祕密
hunt,21068,狩獵
terms,21034,條件
council,20941,會議
appointment,20930,約會
crack,20916,裂縫
physical,20898,身體的
source,20892,來源
shopping,20754,買東西
midnight,20723,午夜
pure,20685,純的
dawn,20598,破曉
effect,20595,結果
firm,20482,公司
prime,20480,最佳部分
touched,20462,精神不太正常的
talent,20450,天才
cooking,20410,烹飪
concern,20376,關心
central,20322,中央的
union,20316,聯盟
studio,20312,工作室
media,20306,媒體
desire,20229,欲望
pills,20181,丸劑
miracle,20179,奇跡
hook,20015,鉤
protection,19995,保護
grateful,19921,感謝的
rescue,19892,援救
capable,19848,有能力的
governor,19790,州長
literally,19728,逐字地
becoming,19723,合適的
remove,19723,移動
performance,19713,施行
stronger,19713,強勁的
rate,19700,比率
desert,19666,沙漠
illegal,19658,違法的
dean,19581,院長
curious,19576,好奇的
load,19510,負荷
boom,19432,繁榮
former,19422,從前的
sue,19375,控告
decent,19294,有分寸的
issues,19278,議題
tip,19263,頂
claim,19233,要求
desperate,19211,不顧一切的
dramatic,19189,戲劇性的
solve,19166,解決
theme,19163,主題
mostly,19116,大概
cast,19073,演員陣容
junior,19055,年少者
hunting,19043,狩獵
germany,18972,德國
punch,18951,打洞器
africa,18950,非洲
intelligence,18945,智力
convinced,18875,確信的
announcer,18839,節目報告員
dust,18820,灰塵
presence,18788,出席
tear,18766,淚滴
therefore,18733,因此
toast,18638,吐司
notes,18614,票據
precious,18562,寶貴的
material,18538,材料
uniform,18533,製服
exchange,18494,交換
steps,18492,台階
convince,18445,說服
beast,18414,野獸
drag,18380,拖
cab,18379,計程車
ordinary,18352,平常的
cleaning,18286,清潔
shift,18253,變化
exact,18213,精確的
goal,18194,目標
expert,18181,專家
marks,18117,標記
series,18098,串聯
section,18094,區段
destiny,18000,命運
cure,17999,治療
rare,17927,稀罕的
solution,17830,解決
schedule,17817,時間表
explosion,17799,爆發
victor,17768,勝利者
sacrifice,17760,犧牲
range,17758,排
reports,17743,報表
youth,17703,年輕
pot,17692,盆
garage,17652,車庫
parking,17645,停車
ambulance,17637,救護車
unusual,17603,不尋常的
campaign,17583,戰役
vision,17563,視覺
equipment,17536,裝備
mass,17516,塊
alien,17513,外國人
route,17472,路徑
defend,17469,防護
trace,17465,痕跡
nasty,17464,污穢的
rocks,17459,巖石
dump,17455,垃圾場
clue,17430,線索
zone,17386,地帶
senior,17374,年長者
emperor,17360,皇帝
incident,17339,事件
actor,17318,男演員
leading,17295,領導
anger,17258,忿怒
spending,17255,經費
sharp,17246,半升音調
warrant,17239,授權
elevator,17231,電梯
kingdom,17231,王國
squad,17220,班
wave,17194,波
fishing,17170,釣魚
negative,17091,否定
bull,16952,公牛
gorgeous,16895,華麗的
passion,16878,激情
writer,16877,作家
estate,16813,不動產
customers,16788,客戶
device,16734,裝置
hug,16724,緊抱
design,16691,設計
thunder,16685,雷
politics,16636,政治
clients,16613,客戶端
trash,16555,垃圾
valley,16540,山谷
fashion,16521,流行
episode,16500,插曲
sports,16468,運動會
debt,16464,債務
approach,16374,接近
stock,16373,樹乾
normally,16348,正規地
tank,16273,槽
authority,16265,權力
current,16251,湧流
failure,16251,失敗
nightmare,16248,夢魘
agency,16192,代理機構
border,16172,邊緣
reputation,16145,名譽
confidence,16138,信心
beloved,16136,心愛的
lack,16112,缺乏
actual,16107,真實的
skills,16100,技術
mental,16088,心智的
flesh,16064,肉
secure,16048,無慮的
federal,16026,聯邦的
emotional,16018,情緒的
setting,16012,環境
senator,15992,參議員
reward,15944,報酬
theater,15940,戲院
commit,15921,委托
opposite,15870,相對的
parties,15865,當事人
chat,15812,閒談
bay,15777,海灣
slip,15773,滑
alert,15747,警覺的
detail,15745,細節
garbage,15709,垃圾
belt,15707,帶子
panic,15707,恐慌
district,15566,區域
ignore,15550,不理睬
attempt,15516,嘗試
abandoned,15502,被拋棄的
cutting,15498,切斷
guarantee,15493,擔保
maid,15457,少女
bow,15423,弓
disaster,15366,災禍
revolution,15350,革命
online,15339,聯機
coincidence,15318,巧合
perform,15312,進行
terrific,15296,非常好的
crown,15281,王冠
identity,15281,身份
impressive,15272,給人深刻印象的
potential,15193,潛在性
committee,15152,委員會
delivery,15137,遞送
advance,15126,前進
teaching,15100,教學
latest,15091,最近的
whistle,15045,口哨
hits,15034,擊打
deny,15012,否認
urgent,15006,緊急的
behavior,14984,行為
assure,14943,保證
subtitles,14939,說明字幕
unique,14905,獨一無二的
billion,14895,十億
production,14892,製造
mask,14863,面具
behave,14851,舉止端正
massive,14789,大而重的
pathetic,14789,悲哀的
species,14775,種
approaching,14768,進場
loan,14751,貸款
struggle,14736,鬥爭
channel,14688,海峽
basement,14645,地下室
bound,14619,躍
guide,14614,引導者
transfer,14609,遷移
quality,14596,品質
couch,14529,長沙發
title,14488,頭銜
closet,14440,壁櫥
coward,14421,懦弱的人
flash,14418,閃光
sensitive,14396,敏感的
confess,14303,承認
drama,14284,戲劇
suspicious,14279,可疑的
adult,14267,成人
steady,14241,穩定的
boots,14143,擦靴的僕役
civil,14131,市民的
miserable,14078,悲慘的
argue,14042,提出理由
trail,14033,蹤跡
option,14026,選擇權
recall,14021,回憶
mighty,14014,有勢力的人
collection,14008,收集
mobile,13970,移動的
customer,13954,消費者
terribly,13954,可怕地
charity,13935,慈悲
italy,13890,意大利
balance,13887,平衡
nuclear,13873,核子的
favour,13830,好感
network,13816,網路
version,13814,一種描述
gear,13780,齒輪
defeat,13775,敗北
lane,13771,小路
blast,13764,一陣風
ceremony,13753,典禮
league,13742,同盟
specific,13708,特效藥
conditions,13699,形勢
crisis,13690,危機
bud,13654,芽
commissioner,13637,委員
rip,13626,裂痕
mysterious,13617,神祕的
entrance,13616,入口
tunnel,13593,隧道
neighbor,13590,鄰居
aboard,13582,在船上
sweat,13581,汗
costs,13561,費用
bust,13552,半身像
mason,13518,泥瓦匠
surrender,13513,交出
crush,13497,壓碎
cave,13446,洞
stress,13446,壓力
arrange,13442,安排
noble,13437,貴族
launch,13420,下水
legend,13418,傳說
golf,13415,高爾夫球
tax,13389,稅
gross,13387,總數
classic,13308,古典作品
selfish,13305,自私的
skull,13299,頭蓋骨
champion,13290,冠軍
therapy,13278,治療
throughout,13270,到處
sauce,13249,醬油
attend,13202,參加
practically,13180,幾乎
cabin,13159,小屋
financial,13153,財政的
bond,13131,捆綁物
scientists,13124,科學家
deck,13118,甲板
script,13108,手跡
brand,13107,商標
fuel,13066,燃料
drawing,13056,圖畫
attractive,13008,吸引人的
touching,12992,動人的
virus,12984,病毒
crystal,12885,水晶
confirm,12878,證實
division,12873,分
scratch,12856,抓痕
ending,12835,終止
contest,12826,競賽
distant,12801,遠的
motion,12791,移動
electricity,12789,電
seal,12770,印章
gentle,12745,溫和的
status,12743,狀態
buck,12711,元
construction,12705,建築
confession,12702,承認
trigger,12698,觸發器
exit,12688,出口
response,12684,反應
argument,12669,爭論
principal,12667,校長
clinic,12658,診所
vice,12641,惡習
generous,12622,慷慨的
jungle,12593,叢林
link,12591,環
teams,12567,團隊
product,12560,產品
identify,12538,識別
chip,12537,屑片
routine,12497,常規
underneath,12477,在下面
systems,12464,體製
tribe,12451,宗族
deputy,12440,副手
headquarters,12437,總部
equal,12433,對手
ken,12419,視野範圍
reckon,12411,計算
related,12408,講述的
chill,12405,寒冷
spit,12399,唾液
makeup,12393,組成
bug,12385,錯誤
stake,12356,樁
port,12355,港口
proceed,12314,繼續進行
landing,12310,登陸
traitor,12303,叛逆者
outfit,12301,用具
patience,12288,耐性
recording,12286,記錄的
foolish,12268,愚蠢的
costume,12253,裝束
spain,12200,西班牙
seats,12199,座椅
awkward,12197,笨拙的
pattern,12181,模範
filthy,12179,污穢的
concentrate,12157,濃縮
aim,12152,目標
affairs,12143,事務
cliff,12109,懸崖
nail,12105,釘子
average,12100,平均
ease,12094,安樂
interrupt,12088,中斷
documents,12070,文檔
anniversary,12069,周年紀念
election,12060,選舉
forth,12049,往前
stones,12006,小石頭
complex,11993,綜合體
replace,11983,代替
skip,11977,跳躍
tune,11959,歌曲
actions,11940,動作
conscience,11934,良心
machines,11899,機器
hail,11884,冰雹
booth,11880,亭
pour,11879,流出
berlin,11871,柏林
packed,11868,充滿...的
wrap,11865,外套
behalf,11840,利益
reasonable,11835,合理的
trunk,11828,樹乾
motive,11808,動機
dealer,11801,經銷商
defendant,11798,被告
effects,11765,財物
benefit,11751,利益
adventure,11744,冒險
territory,11737,領土
apology,11723,道歉
clay,11682,泥土
goods,11659,貨物
loyal,11641,忠誠的
atmosphere,11639,大氣
downtown,11608,市中心區
pit,11599,深坑
rotten,11586,腐爛的
paradise,11584,天堂
organization,11576,組織
comment,11561,注解
frame,11555,框
shelter,11527,庇護所
figures,11488,圖形
sample,11484,樣品
slightly,11474,些微地
annoying,11467,惱人的
laundry,11458,洗衣店
existence,11448,存在
belly,11442,腹部
foster,11435,收養的
ward,11428,病房
plants,11419,植物
individual,11409,人
sink,11400,藏垢的場所
confident,11399,有信心的
reveal,11310,露出
personality,11303,個性
intelligent,11251,聰明的
traveling,11223,旅行的
impact,11206,衝擊
relief,11188,減輕
host,11183,主人
odds,11170,可能性
patrol,11170,巡邏
circus,11167,馬戲團
mud,11166,泥
lessons,11157,功課
occasion,11152,場合
pulse,11145,脈衝
signature,11114,籤字
complain,11112,抱怨
options,11104,選擇
britain,11077,英國
countries,11055,國家
yell,11053,叫喊
resist,11034,抵抗
companies,11033,公司
fantasy,11031,幻想
pitch,11022,程度
hammer,11015,錘
charm,10980,吸引力
dishes,10980,餐具
helicopter,10980,直升機
spin,10980,旋轉
slap,10977,摑
apply,10970,塗
previous,10960,早先的
kit,10959,裝備
sales,10950,銷售的
beneath,10937,在...下方
farewell,10937,辭別
represent,10930,表現
snap,10881,使突然中斷
informed,10853,見多識廣的
humanity,10845,人性
extreme,10829,極端
profile,10808,側面
oxygen,10804,氧
gene,10796,基因
shed,10791,車棚
scientific,10774,科學的
chaos,10764,大混亂
stubborn,10738,頑固的
intense,10734,非常的
angle,10724,角
respond,10704,以...回答
procedure,10698,程式
absolute,10696,絕對的
investigate,10695,調查
tragedy,10691,悲劇
stable,10690,馬房
session,10682,期間
capture,10679,抓取
attacks,10669,攻擊
stretch,10667,伸展
bush,10666,矮樹叢
chop,10564,肋條肉
wheels,10557,旋轉
shocked,10546,震撼的
commercial,10539,商業的
escort,10537,護送者
engagement,10535,諾言
scale,10519,刻度
worthy,10519,傑出人物
beats,10517,音樂節拍
academy,10509,學院
hop,10501,單腳跳
transport,10456,運輸
sneak,10416,鬼鬼祟祟做事
studies,10402,研究
shell,10381,貝殼
fascinating,10378,迷人的
chamber,10376,室
romance,10374,冒險故事
groups,10365,羣組
exhausted,10362,耗盡的
testify,10361,證明
pin,10355,大頭針
drill,10349,鑽孔機
experienced,10323,富有經驗的
junk,10313,垃圾
blocks,10290,積木
liver,10281,肝髒
surgeon,10278,外科醫生
typical,10266,典型的
dancer,10251,舞蹈演員
remote,10235,遙遠的
sandy,10207,沙的
strategy,10205,戰略
album,10199,粘貼簿
powder,10172,粉
fort,10152,堡壘
choices,10148,選擇
alley,10145,小路
pole,10136,波蘭人
blade,10100,葉片
diet,10092,日常飲食
liberty,10080,自由
widow,10080,寡婦
moral,10077,道德
award,10055,獎品
grief,10054,傷心
random,10039,隨意
tools,10020,工具
trauma,10014,外傷
novel,9997,小說
invisible,9991,看不見的
internal,9988,內在的
talented,9970,天資高的
core,9939,核心
serial,9936,分期連載作品
divine,9926,神的
jam,9923,果醬
opera,9918,歌劇
objection,9894,異議
resistance,9888,抵抗力
dressing,9887,調味品
attached,9884,附加的
brief,9876,摘要
eternal,9873,永恆的
fabulous,9853,傳說的
naughty,9829,頑皮的
tap,9813,輕打
locker,9803,抽屜
global,9793,通用的
string,9786,線
corn,9781,玉蜀黍
forms,9776,窗體
propose,9771,計畫
constantly,9765,不變地
survival,9752,生存
bend,9739,變彎曲
beard,9718,胡須
salary,9710,薪水
areas,9709,區域
maintain,9704,維持
possession,9686,擁有
profit,9672,利潤
colleague,9669,同事
warehouse,9667,倉庫
shore,9666,海岸
visitors,9662,訪問者
net,9660,網
insult,9659,侮辱
cities,9655,城市
heal,9653,痊愈
lemon,9653,檸檬
appeal,9647,懇求
critical,9636,批評的
scotland,9635,蘇格蘭
enormous,9624,巨大的
testimony,9624,證言
commission,9616,委任狀
fraud,9599,欺騙
branch,9598,樹枝
raw,9552,擦傷處
pages,9543,頁數
tense,9542,緊張的
management,9540,經營
assignment,9538,分配
blonde,9536,亞麻色的
catching,9534,易傳染的
comedy,9514,喜劇
stroke,9508,筆劃
buildings,9504,建築物
facility,9502,容易
appropriate,9500,適當的
remarkable,9499,不平常的
employees,9481,員工
ambassador,9480,大使
pile,9476,堆
checks,9469,支票
levels,9454,色階調整
toys,9454,玩具
magnificent,9453,華麗的
steak,9450,牛排
tube,9449,管
superior,9444,長者
currently,9421,現在
deadly,9410,致命的
depressed,9400,沮喪的
wicked,9391,壞的
resources,9388,資源
native,9386,本地人
multiple,9370,倍數
cable,9369,電纜
buzz,9363,嗡嗡聲
chin,9359,下巴
anxious,9354,憂慮的
appearance,9341,出現
musical,9325,音樂片
slide,9324,滑
ultimate,9313,終極
payment,9305,付款
obsessed,9298,著迷的
squeeze,9291,緊握
magical,9287,魔術的
colleagues,9282,同事
admire,9273,贊美
entry,9269,登錄
injury,9265,傷害
burden,9262,負擔
mount,9239,乘騎用馬
battery,9237,電池
dessert,9237,餐後甜點
motel,9233,汽車旅館
reception,9216,接待
statue,9214,以雕像裝飾
brick,9209,磚塊
abandon,9208,放棄
lap,9207,膝蓋
recommend,9188,推薦
concept,9181,觀念
pill,9181,藥丸
delay,9179,耽擱
rub,9168,摩擦
mall,9166,林蔭路
soil,9166,土壤
complaint,9162,訴苦
bucket,9143,桶
description,9140,描述
badge,9133,徽章
measure,9133,尺寸
function,9130,官能
waiter,9109,侍者
log,9100,記錄
combat,9092,爭鬥
polish,9090,波蘭的
satellite,9059,人造衛星
eagle,9058,鷹
privacy,9058,隱私
chapter,9056,章
barn,9047,谷倉
flip,9047,擲
wisdom,9047,智慧
clan,9045,氏族
budget,9026,預算
temporary,9025,暫時的
effective,9022,有效的
plot,9006,小塊土地
proposal,8992,提議
blessing,8982,祝福
rage,8981,憤怒
sydney,8976,悉尼
basis,8975,基礎
recover,8972,重新獲得
twist,8971,一扭
leak,8964,漏洞
item,8963,項目
inner,8942,內部的
affect,8941,影響
patch,8938,片
provided,8929,倘若
rocky,8902,巖石的
betray,8895,出賣
various,8893,不同的
cowboy,8890,牛仔
dive,8872,潛水
radar,8868,雷達
vast,8866,巨大的
pump,8846,抽水機
counter,8839,計算器
marine,8827,艦隊
sack,8822,麻布袋
bid,8821,出價
washing,8817,洗滌
causes,8812,原因
palm,8801,手掌
constant,8796,常數
gravity,8781,地心引力
rising,8769,上升
analysis,8765,分析
employee,8759,職員
solar,8753,太陽的
suitcase,8738,手提箱
advanced,8719,在前的
fund,8719,基金
web,8698,網
phase,8690,時期
fleet,8685,艦隊
lame,8681,跛足的
editor,8675,編者
whip,8668,鞭子
region,8664,區域
temper,8657,硬度
operate,8647,操作
sunshine,8645,陽光
horror,8635,驚駭
smash,8631,打碎
contrary,8629,相反的
crossing,8585,橫越
blanket,8580,毛毯
sober,8569,未醉的
computers,8561,計算機
chicks,8545,雛雞
delicate,8544,細致優雅的
independent,8539,獨立自主者
executive,8515,執行部門
regarding,8508,關於
permit,8491,許可證
daisy,8489,雛菊
nowadays,8488,現在
spider,8488,蜘蛛
passengers,8474,乘客
technique,8469,技巧
shining,8451,光亮的
petty,8431,瑣碎的
wagon,8420,四輪馬車
audition,8417,聽
click,8401,咔噠聲
burst,8398,破裂
permanent,8395,永久的
interfere,8394,妨礙
unfair,8369,不公平的
swallow,8357,燕子
conduct,8352,行為
sheet,8346,牀單
avenue,8333,大街
reverse,8324,相反
newspapers,8321,報紙
ford,8320,淺灘
investment,8308,投資
absurd,8303,荒謬的
tag,8276,標籤
ranch,8263,大牧場
leather,8241,皮革
conspiracy,8232,同謀
guardian,8218,看守者
yen,8215,日元
tire,8199,輪胎
parade,8190,遊行
halt,8189,停止
immunity,8186,免疫
adults,8185,成年人
steam,8179,蒸汽
pearl,8175,珍珠
priority,8157,優先權
boot,8127,長靴
conflict,8125,戰鬥
sore,8113,悲傷的
cattle,8112,牛
unconscious,8112,未意識到的
fairly,8109,美觀地
fee,8109,費用
radiation,8107,輻射
wade,8107,跋涉
register,8096,寄存器
ideal,8087,理想
turtle,8080,海龜
spoil,8079,戰利品
candidate,8068,候選人
types,8068,打字
explode,8064,爆炸
immediate,8061,立即的
hunger,8049,飢餓
combination,8040,組合
severe,8032,嚴格的
splendid,8020,光亮的
vulnerable,7998,易受傷害的
vital,7997,生命的
retreat,7993,休息寓所
pillow,7989,枕頭
cart,7985,二輪運貨馬車
nap,7983,小睡
announce,7978,宣布
galaxy,7968,銀河
jewelry,7964,珠寶
alliance,7944,聯盟
clothing,7940,衣服
drown,7935,淹死
alike,7933,相似的
photographs,7925,照片
burger,7924,漢堡包
wreck,7920,失事
approve,7918,贊同
physically,7914,按自然規律
stations,7913,車站
spiritual,7910,精神上的
arrival,7898,到達
scandal,7894,醜聞
shield,7881,盾
instant,7872,立即
rehearsal,7869,預演
scan,7861,審視
electronic,7860,電子的
republic,7860,共和國
counsel,7855,商議
bait,7852,餌
dignity,7850,尊嚴
lean,7849,瘦肉
gossip,7839,閒聊
economy,7837,經濟
humble,7837,低下的
tissue,7818,薄的織物
bump,7813,撞擊
supreme,7809,至高
excitement,7805,刺激
document,7799,文件
vessel,7796,船
foul,7784,污穢的
stare,7782,注視
elements,7774,原理
announcement,7759,公告
oath,7758,誓約
deposit,7747,存款
lecture,7721,演講
assistance,7707,協助
relieved,7707,寬慰的
solo,7703,獨奏
determine,7695,決定
elsewhere,7693,在別處
practical,7685,實際的
suite,7680,隨員
personnel,7676,人員
beam,7674,橫梁
poet,7674,詩人
counselor,7670,顧問
carpet,7667,地毯
journalist,7646,新聞記者
operator,7633,操作員
rely,7632,信賴
eastern,7614,東方人
shave,7607,修面
remaining,7606,剩餘的
toss,7606,投擲
acid,7597,酸
lip,7597,脣
anonymous,7582,姓氏不詳的
error,7563,錯誤
roommate,7535,住在同室的人
commitment,7523,委托
react,7521,起反應
protest,7517,抗議
misery,7513,痛苦
embrace,7510,擁抱
theft,7510,盜竊
harsh,7507,粗糙的
faithful,7503,忠實的
flame,7500,火焰
medal,7498,獎牌
cemetery,7493,墓地
rear,7491,後面
emotion,7482,情緒
dated,7478,有日期的
content,7459,內容
rap,7446,輕敲
debate,7444,辯論
era,7442,時代
liquid,7435,液體
swell,7434,增大
feast,7431,宴會
application,7420,應用
profession,7420,職業
scout,7409,守候
keen,7404,鋒利的
aircraft,7395,航空器
aggressive,7383,侵略的
significant,7382,重要的
clubs,7379,梅花
visual,7379,視覺的
embassy,7375,大使館
cabinet,7374,櫥櫃
defence,7374,防衛
display,7373,顯示
fame,7372,名望
vault,7351,拱頂
bargain,7347,交易
penalty,7347,處罰
helmet,7341,鋼盔
scar,7339,疤痕
fuss,7333,大驚小怪
african,7322,非洲人
oven,7301,烤箱
tin,7297,錫
mere,7287,小湖
belief,7284,信念
storage,7281,存儲器
rusty,7276,生鏽的
sum,7265,總數
dedicated,7262,專注的
alternative,7253,兩者擇一
raid,7253,襲擊
dining,7250,正餐
corporate,7248,社團的
folk,7245,人們
duties,7236,關稅
cruise,7226,巡航
rhythm,7224,旋律
barrel,7217,桶
cargo,7217,貨物
shove,7215,推
cannon,7198,大炮
tables,7196,桌子
ally,7195,同盟者
dull,7185,鈍的
cooperate,7180,合作
risks,7178,風險
items,7171,項目
grip,7167,緊握
relations,7164,交往
rumor,7163,謠言
instrumental,7146,儀器的
perfume,7146,香水
association,7145,協會
spike,7140,長釘
gallery,7134,走廊
activities,7131,活動
fist,7118,拳頭
creation,7113,創造
infection,7108,傳染
tension,7107,緊張
certificate,7103,證書
bold,7100,大膽的
threats,7099,威脅
affected,7090,假裝的
envy,7089,羨慕
dial,7086,刻度盤
martial,7085,戰爭的
lung,7084,肺
imperial,7073,帝王的
congress,7060,國會
candles,7055,蠟燭
comic,7053,連環漫畫
faint,7053,昏厥
volunteer,7052,志願者
positions,7050,定位
narrow,7036,狹窄部分
forbid,7033,禁止
perspective,7030,遠景
neat,7027,整潔的
pierce,7027,刺穿
observe,7024,覺察到
cycle,7022,周期
handling,7022,處理
accidentally,7018,偶然地
conclusion,7018,結論
designer,7017,設計者
blackmail,6988,勒索
risky,6984,危險的
glorious,6982,光榮的
blank,6956,空格
tender,6954,嫩的
tub,6944,桶
slight,6937,輕蔑
addition,6933,加法
campus,6931,校園
ritual,6931,儀式
prey,6930,被掠食者
graduate,6927,畢業生
fry,6923,油炸食物
genuine,6921,真正的
warden,6914,典獄官
somewhat,6901,某物
electrical,6880,電的
institute,6870,學會
therapist,6866,治療學家
compete,6863,競爭
compliment,6859,稱贊
worship,6858,崇拜
residence,6855,住宅
democracy,6848,民主政治
helpless,6843,無助的
myth,6843,神話
appetite,6828,食欲
formal,6824,正式的
technical,6813,技術上的
rod,6808,竿
shepherd,6803,牧羊人
vain,6800,無價值的
retire,6786,隱居
inspiration,6778,靈感
overcome,6778,戰勝
destination,6765,目的地
idol,6759,偶像
rank,6755,等級
formula,6745,客套語
clerk,6743,辦事員
cafe,6737,咖啡館
bare,6720,赤裸的
arrangement,6715,排列
butcher,6715,屠夫
ministry,6714,部
locate,6706,找出
trains,6692,火車
prior,6689,更重要的
organ,6680,風琴
luxury,6673,奢侈
strings,6661,附帶條件
sunset,6661,日落
engineering,6649,工程學
element,6645,元件
broadcast,6639,廣播
spray,6639,水沫
handy,6634,便利的
crawl,6626,爬行
slice,6625,薄的切片
pace,6620,速度
stiff,6620,堅硬的
lick,6617,舔
concrete,6610,凝結物
spinning,6603,紡紗
genetic,6597,創始的
marvelous,6595,令人驚異的
subway,6595,捷運
creep,6594,爬
scheme,6590,方案
plug,6583,塞子
protocol,6562,草案
muscles,6555,肌肉
kidney,6554,腎
products,6553,產品
affection,6544,影響
invasion,6544,侵犯
endless,6543,不停的
discipline,6542,訓練
absence,6538,缺席
philosophy,6535,哲學
reed,6529,蘆葦
verdict,6529,裁決
privilege,6526,特權
anyhow,6523,無論如何
scent,6523,氣味
consent,6513,同意
puzzle,6510,難題
celebrity,6491,名聲
stores,6488,百貨商店
farmers,6480,農民
plague,6480,瘟疫
breeze,6478,微風
rascal,6477,流氓
bonus,6470,獎金
convenient,6470,方便的
entitled,6463,有資格的
instinct,6463,本能
wrist,6461,手腕
originally,6459,本來
drain,6453,排水溝
furious,6452,狂怒的
sector,6447,扇形
laser,6438,雷射
accurate,6435,正確的
thumb,6429,拇指
bald,6428,禿頭的
suspicion,6424,懷疑
`,
  daily_3000: `
you,28787591,你
the,22761659,這個/那
to,17099834,到/向
it,13631703,它
and,10572938,和
that,10203742,那個
of,8915110,的
is,7400675,是
in,7337058,在裡面
what,6900164,什麼
we,6755687,我們
me,6444985,我
this,5739788,這個
he,5516364,他
for,5174060,為了
my,4938948,我的
on,4821861,在上面
have,4764010,有
your,4610945,你的
do,4419883,做
was,4401531,曾經是
no,4374975,不/沒有
not,4262273,不
be,4210868,是/成為
are,4203821,是
know,3892394,知道
can,3826118,可以
with,3806977,和/用
but,3631462,但是
all,3544700,全部
so,3434152,所以
just,3334392,只是/剛剛
there,3148528,那裡
here,3138591,這裡
they,3060204,他們
like,2983027,喜歡/像
get,2883193,得到
she,2778359,她
go,2738504,去
if,2630800,如果
right,2576821,對/右邊
out,2510010,出去
about,2487348,關於
up,2459855,向上
at,2431398,在
him,2431059,他
now,2298830,現在
one,2263956,一
come,2203919,來
well,2159909,很好
her,2154982,她的
how,2140365,如何
yeah,2000641,是
will,1969807,意志
got,1968389,get的過去式
want,1950845,想要
think,1839473,想/認為
as,1792220,作為/像
see,1781493,看見
did,1742764,do的過去式
good,1741730,好的
who,1734491,誰
why,1722797,為什麼
from,1709582,從
let,1705262,讓
his,1666361,他的
yes,1634050,是的
when,1531731,何時
going,1520767,去
time,1453708,時間
an,1449181,一
back,1405024,回來/背
look,1348467,看
us,1346903,我們
would,1340070,將
them,1327509,他們
where,1322226,哪裡
were,1315964,be的過去式
take,1312232,拿/帶
then,1275502,然後
had,1274537,have的過去
or,1267646,或者
been,1265150,be的過去分詞
our,1191941,我們的
tell,1176290,告訴
really,1174710,實際上
man,1173588,男人
some,1166914,一些
say,1153915,說
could,1111837,可以
by,1090424,藉由
need,1040131,需要
something,1038638,某事
has,1035310,have的第三
too,1022558,也
more,1010390,更多
way,1000182,路
down,978966,向下的
make,963885,製作
very,945653,真正的
never,930831,從不
only,887363,唯一的
people,885915,人
over,880841,結束
because,880112,因為
little,869522,一點點
please,842120,請
love,830324,愛
should,823711,應該
mean,821275,低劣的
said,818878,上述的
sorry,818019,抱歉
give,811919,彈性
off,799351,關著的
am,785830,be的單數第一
thank,773577,感謝
any,767968,任何的
two,764564,二
even,744544,平坦的
much,738599,大量
doing,732145,行為
sure,709390,確信
thing,697528,事物
these,683128,這些
help,666286,幫忙
first,656387,首先
into,655747,進入...之內
anything,640206,任何事
still,639540,蒸餾室
find,626520,發現
life,624596,生活
nothing,622415,無
sir,619500,先生
day,617674,天
work,611677,工作
their,601171,他們的
again,590019,再一次
maybe,581087,也許
must,580931,必須
before,578606,在...之前
other,577197,其他的
wait,574752,等待
stop,574016,停止
call,572997,呼叫
after,572761,在...之後
talk,567036,談話
away,564268,離去
than,561014,比
thought,558542,想法
home,556894,家
night,556318,夜
put,552246,放
great,545768,大的
those,528404,那些
last,527395,最後的
better,520328,較好的
everything,519795,每件事物
told,517951,tell的過去
new,508486,新的
things,503642,所有物
always,503417,總是
keep,498392,生計
long,496267,長的
years,481860,年代
leave,478282,許可
does,478174,做
money,471643,金錢
around,471463,包圍
name,455543,名字
place,444863,地方
ever,444088,曾經
feel,444014,感覺
guys,442241,各位
father,437537,父親
guy,435832,家夥
made,433900,人工製成的
old,431911,以前
which,422483,哪一個
big,417218,大的
lot,411660,運氣
done,408760,完成了的
hello,405534,你好
nice,405497,美好的
believe,403874,相信
girl,402557,女孩
someone,401162,有人
fine,400530,罰款
thanks,395690,謝謝
wanted,392510,被通緝的
kind,392242,種類
coming,389949,來臨
house,388585,房子
every,388520,每一
through,388127,穿越
being,386528,存在
course,381816,課程
stay,378726,停留
left,378587,左邊的
dad,378540,爸爸
enough,376973,充足
happened,375703,發生
came,374486,come的過去
may,373526,五月
mother,372846,母親
wrong,370949,錯誤的
world,370620,世界
bad,369996,壞的
might,367145,力量
three,366626,三
today,366395,今天
listen,365791,聽
another,365421,另外的
understand,365210,理解
hear,360665,聽到
remember,358291,記得
ask,354323,問
own,352542,自己的
same,348167,相同的
show,347408,顯示
else,340756,別的
talking,337629,說話的
found,337382,建立
next,335573,下一個
getting,331186,採煤
care,330956,小心
car,330261,汽車
looking,326550,有…相貌的
son,325997,兒子
try,325748,嘗試
woman,324673,女人
went,321824,go的過去式
hi,320316,喂
many,314850,多數
mind,312927,思想
friend,308204,朋友
best,307071,最好的
mom,305139,媽媽
morning,303550,早晨
trying,303288,難受的
boy,302508,男孩
together,302404,一起
yourself,302013,你自己
job,298911,工作
saw,297985,鋸子
family,294543,家庭
real,294536,真的
without,290509,沒有
baby,290496,嬰孩
room,290206,房間
already,287837,已經
move,283807,移動
most,283006,最多
seen,282420,see的過去分
live,281046,活的
miss,280930,失誤
actually,279595,事實上
both,270720,兩者的
heard,269851,hear的過去
once,269704,一次
ready,267268,預備好的狀態
head,266844,頭
called,264588,被呼叫的
used,263566,使用過的
idea,263097,主意
knew,262988,know的過去
hold,262367,把握
happy,262141,快樂
door,261118,門
such,261104,如此的
brother,259877,兄弟
also,259803,也
pretty,259500,漂亮的
bit,258929,少量
took,258808,take的過去
yet,257947,還
men,257319,man的複數
whole,257109,全部
start,256417,驚起
use,256079,使用
while,255970,一會兒
since,254427,自...以後
wife,254038,妻子
days,253171,一生
guess,250320,猜測
tomorrow,248729,明天
matter,247812,事件
meet,247466,會
bring,247343,帶來
tonight,246514,今晚
everyone,246032,每個人
run,244200,跑
hard,242871,堅硬的
alone,240475,孤獨的
myself,240460,我自己
school,240176,學校
gone,240082,離去的
end,237387,結束
saying,236600,敘述
phone,235246,電話
play,233865,遊戲
looks,233814,美貌
problem,232325,問題
few,231375,很少的
friends,230464,老友記
ago,229751,以前
open,229669,公開
anyone,228332,任何人
hope,226993,希望
face,225482,臉
until,225171,直到
lost,222398,失去的
police,221380,警察
excuse,219855,原諒
turn,218563,轉彎
business,215855,生意
case,215274,情形
wants,215149,需求
says,215090,說
true,214773,真實的
heart,213914,心
soon,213279,不久
each,211943,每個
worry,211329,擔心
later,208878,以後
year,208705,年
watch,207949,觀察
music,207205,音樂
hand,206247,手
having,206106,財產
probably,202736,大概
beautiful,200811,美麗的
doctor,198424,醫生
sit,198149,坐
eat,197654,喫
thinking,195875,思考
young,194810,年輕的
second,193687,秒
working,193172,工作
water,193014,水
person,192652,人
part,192248,部分
kids,192050,小山羊
late,191989,遲的
stuff,190629,原料
exactly,189513,確切地
under,189347,在...之下
minute,188958,分
pay,188822,薪資
forget,188628,忘記
everybody,188532,每個人
kid,187858,小山羊
change,186962,變化
gave,186445,give的過去
happen,186041,發生
five,183626,五
drink,182580,飲料
far,182287,遠的
knows,181663,知道
its,180594,它的
whatever,180082,無論什麼
eyes,179260,眼睛
shut,178378,關閉
hit,177770,打擊
taking,177667,取得
easy,177337,容易的
times,176522,時代
check,176507,檢查
hands,176291,擁有
minutes,175091,會議記錄
deal,174929,交易
different,174657,不同的
means,174311,方法
point,174205,點
inside,174081,內部
makes,172281,做
asked,171740,賣方要價
somebody,171596,了不起的人
mine,170636,礦
making,169037,製造
body,168798,身體
afraid,168774,害怕的
sleep,168103,睡眠
chance,167981,機會
dear,167351,親愛的人
quite,166980,相當
four,166957,四
anyway,166702,無論如何
close,166677,結束
party,166137,宴會
fun,165693,樂趣
against,165033,反對
word,164938,話
comes,164503,來自
important,164386,重要的
set,164165,日落
shall,164162,將
story,164040,故事
number,163259,數
daughter,163071,女兒
least,162905,最少
waiting,162571,等候
hurt,161421,傷害
wish,160204,希望
moment,159995,片刻
week,159444,星期
husband,159394,丈夫
girls,159061,女孩
rest,158976,休息
married,157817,已婚的
fire,157532,火
game,157501,比賽
nobody,157014,小人物
children,156181,孩子
side,155667,旁邊
stand,155391,站立
read,154667,讀
though,154479,然而
cut,154407,切口
started,154345,出發
sister,154095,姐妹
supposed,153117,想象上的
between,152520,在...之間
child,151864,孩子
goes,151195,前進
hours,151156,小時
speak,150927,說
women,150803,女人
behind,148469,在後地
almost,148405,幾乎
truth,148389,事實
able,147205,能乾的
lady,147121,淑女
anymore,146903,再也不
playing,146615,遊戲
gets,146064,政府電子貿易服
reason,144399,理由
trouble,143235,煩惱
break,143107,休息
city,142573,城市
walk,142055,走
town,141835,城鎮
trust,141327,信任
met,141208,meet的過去
office,141140,辦公室
question,140970,問題
brought,140661,bring的過
yours,140553,你的
welcome,140327,歡迎
high,140078,高度
wow,139593,哇
couple,138996,對
half,138527,一半
died,138432,死亡
cool,138139,涼爽
free,137598,自由的
either,137448,任一的
seems,136699,好像
power,136611,力
bye,136276,再會
buy,136137,買
telling,136109,有效的
honey,135631,蜂蜜
tried,135401,試驗過的
front,135341,前面
team,134358,隊
answer,134088,答案
boys,132594,男孩子們
line,132433,列
send,131999,發送
news,131599,新聞
bed,131445,牀
hurry,130182,匆忙
full,129735,全部
months,129732,月份
save,129390,救球
sometimes,128779,有時
become,128716,變成
along,128220,平行地
food,127657,食物
outside,127251,外面
light,126657,光
needs,126398,必須地
dog,125769,狗
country,125731,國家
clear,125730,清楚的
order,125446,次序
fact,124995,事實
lord,124880,統治者
captain,124874,船長
six,124087,六
hot,123994,熱的
funny,123924,好笑的
black,123718,黑色
alive,122833,活著的
pick,122698,精選
feeling,122065,摸
living,121552,生活
cause,121264,原因
ahead,120295,領先的
lose,118712,遺失
king,118230,國王
plan,118129,計畫
dinner,117970,晚餐
sighs,117410,嘆息
sort,117267,種類
leaving,117050,離開
running,116973,賽跑
boss,116736,老板
promise,115908,諾言
taken,115236,take的過去
safe,114104,保險箱
book,113963,書
sent,113959,send的過去
white,112881,白色
hour,112782,小時
anybody,112582,任何人
small,112316,小的
perfect,112229,完成時
lives,110583,life的複數
special,110344,專輯
parents,110206,父母
john,109966,盥洗室
himself,109748,他自己
perhaps,109240,也許
sounds,109140,音效
serious,108774,嚴肅的
sick,108596,病人
company,108073,公司
scared,107906,害怕的
uncle,107826,叔父
poor,107444,貧窮的
red,106589,紅的
past,106439,過去
earth,106394,地球
possible,106080,可能的
touch,105846,觸覺
sound,105298,聲音
top,105282,頂部
laughs,104913,笑聲
cannot,103913,無法
asking,102974,請求
win,102956,贏得
glad,102848,高興的
control,102782,控製
human,102595,人
drive,102436,駕車
hair,101852,頭髮
jack,101666,插座
luck,101228,運氣
happens,100847,發生
air,100137,空氣
ten,100133,十
daddy,100005,爸爸
finally,99904,最後
chuckles,99607,輕聲地笑
fast,99084,快速的
cold,99032,感冒
seem,98575,象是
laughing,98420,一笑置之的
words,98242,言語
hospital,98076,醫院
street,98007,街道
hang,97778,懸掛
dance,97339,跳舞
meeting,97328,會議
till,97044,直到
others,96631,其他人
catch,96609,捕捉
follow,96529,跟隨
sense,96442,感應
lie,95930,謊言
evening,95321,傍晚
master,95131,主人
known,95125,已知的
dream,95089,夢
write,94964,書寫
million,94514,百萬
voice,94104,聲音
sweet,94057,甜蜜
rather,94057,寧可
felt,93826,毛毯
sign,92512,符號
lucky,92377,幸運的
somewhere,92265,到某處
longer,91035,比較久
calling,90868,職業
worked,90771,work的過去
quiet,90552,安靜
looked,90441,看
less,90011,較少
pull,89880,拉
beat,89787,心跳
careful,89667,小心的
coffee,89650,咖啡
return,89451,回來
secret,89236,祕密
weeks,88925,威克斯
date,88407,日期
seeing,88192,視覺
fall,87762,落下
given,87738,贈予的
fault,87420,過錯
straight,87378,直線
takes,86959,取走
song,86877,歌
future,86832,未來
gentlemen,86660,出身高貴的人
loved,86138,熱愛
changed,86133,變化的
road,85751,路
calm,85638,平穩
wonderful,85617,令人驚奇的
mad,85366,瘋狂的
turned,85279,變質的
drop,85186,滴
ladies,85029,公共女廁所
learn,84936,學習
step,84882,步驟
absolutely,84856,完全地
early,84836,早的
explain,84368,解釋
clean,84238,乾淨的
piece,84224,塊
yesterday,83823,昨天
throw,83679,投
picture,83461,圖畫
land,83422,陸地
feet,83295,腳
wonder,82903,奇跡
questions,82887,問題
speaking,82769,談話
worth,82559,價值
darling,82240,親愛的
dude,82190,<美國
giving,82085,禮物
president,81980,總統
eye,81953,眼睛
quick,81548,快的
moving,81193,動人的
figure,81048,數字
state,80818,州
strong,80501,強壯的
sam,80423,安全性帳戶管理
none,80315,一點也不
amazing,80267,令人驚異的
ones,79546,刻錄軟體
works,79323,工程
act,79020,行動
needed,78920,需要的
weird,78317,怪異的
law,78264,法律
worried,78083,擔心的
report,77824,報告
goodbye,77514,再見
missing,77326,不見的
choice,77197,選擇
happening,77052,事件
chief,76951,領袖
wedding,76940,婚禮
strange,76863,奇怪的
general,76816,一般
pain,76799,痛苦
kidding,76744,開玩笑
decided,76683,確定的
pass,76635,經過
tired,76540,疲累的
class,76489,班級
officer,76015,軍官
kept,75930,keep的過去
wake,75776,叫醒
worse,75595,更壞的事
busy,75557,忙碌的
mistake,74957,錯誤
court,74580,法院
building,74492,建築物
finish,74299,完成
during,74298,在...的時候
age,74262,年齡
ship,74224,船
caught,74060,catch的過
marry,73938,與...結婚
meant,73929,mean的過去
sell,73802,賣
dark,73770,黑暗
watching,73700,觀看
system,73678,係統
suppose,73465,推想
evidence,73113,根據
movie,73070,電影
ride,73070,騎馬
completely,72777,完全地
mouth,72733,嘴
totally,72478,完全地
birthday,72140,生日
forgive,71915,原諒
born,71906,天生的
imagine,71873,想像
instead,71571,作為替代
definitely,71524,明確無疑地
security,71503,安全
certainly,71435,確定地
film,71407,軟片
month,71163,月
lying,71098,說謊
unless,70979,除非
train,70974,火車
seven,70968,七
wear,70955,穿著
clothes,70929,衣服
michael,70741,邁克爾
hotel,70659,旅館
christmas,70624,聖誕節
round,70043,圓
expect,69614,預期
sing,69575,唱
terrible,69499,可怕的
george,69441,喬治
bag,69186,袋子
history,69119,歷史
blue,68839,藍色
near,68790,近的
broke,68629,一文不名的
station,68571,車站
seriously,68524,嚴肅地
forever,68510,永遠
david,68505,大衛
frank,68472,坦白的
except,68440,除
thinks,68354,想
message,68305,消息
entire,68282,整個
joe,68244,喬
table,67702,桌子
talked,67666,講話
across,67595,越過
rock,67361,巖石
lovely,67236,可愛的
handle,67089,柄
middle,66734,中央
buddy,66718,好朋友
paid,66526,受僱的
protect,66508,防衛
using,66503,使用
floor,66456,地板
ran,66177,run的過去式
swear,66157,發誓
spend,66119,花費
situation,66029,情形
ring,66018,環
anywhere,65981,無論何處
dangerous,65974,危險的
bill,65959,帳單
york,65880,約克郡
army,65795,軍隊
lead,65756,鉛
bought,65752,買來的
finished,65659,完成的
fair,65474,展覽會
sun,65448,太陽
letter,65448,信
attention,65421,注意
club,65275,俱樂部
simple,65090,簡單的
space,64991,位置
test,64969,測試
box,64788,盒子
group,64761,團體
single,64614,單身的
sitting,64521,入席
marriage,64465,婚姻
join,64456,參加
fear,64352,恐怖
peace,64262,和平
forgot,64169,forget的
force,63737,力量
short,63714,短的
normal,63676,常態
charlie,63672,通訊中用以代表
present,63307,現在
enjoy,63294,享受
mike,63219,偷懶
horse,62923,馬
ground,62860,土地
american,62835,美國人
count,62763,計算
area,62755,區域
charge,62746,指控
honor,62722,榮譽
lunch,62582,午餐
miles,62523,英裡
radio,62502,無線電
ball,62325,球
surprise,62170,驚奇
paper,62166,紙
key,62153,鑰匙
boat,62148,船
quickly,62072,很快地
gold,61935,黃金
fish,61813,魚
mark,61805,標志
tom,61785,雄性動物
wearing,61749,穿用的
crying,61698,叫喊的
accident,61671,意外事件
government,61646,政府
eight,61400,八
fell,61371,擊倒
cover,61052,蓋子
certain,61050,確定的
interested,61029,感興趣的
deep,60938,深的
star,60903,星
sea,60812,海
agree,60716,同意
problems,60633,問題
detective,60633,偵探
major,60560,主修課
stick,60548,棍
offer,60444,給予
difficult,60404,困難的
smart,60397,聰明的
personal,60381,私人的
record,60360,記錄
stopped,60200,停止
hide,60133,獸皮
whether,59993,是否
bank,59962,銀行
trip,59906,旅行
relax,59715,放鬆
america,59703,美洲
public,59687,公衆
list,59557,目錄
afternoon,59466,午後
brain,59464,腦
fix,59349,使固定
proud,59309,驕傲的
tea,59277,茶
service,59277,服務
screaming,59151,發出尖叫聲的
forward,59064,向前的
angry,58748,生氣的
park,58713,公園
soul,58677,靈魂
peter,58654,逐漸消失
rich,58651,富裕的
agent,58608,代理商
blow,58531,吹
paul,58529,保羅
dress,58429,服裝
mary,58366,瑪麗
missed,58324,投偏
scene,58017,場
standing,57866,起立
saved,57667,已保存的
mm,57659,毫米
respect,57647,尊敬
ice,57545,冰
mess,57542,食堂
tough,57486,惡棍
feels,57388,覺得
sad,57179,憂愁的
cell,57033,單元
share,56854,部分
camera,56757,照相機
within,56709,內部
card,56659,卡片
fly,56595,蒼蠅
ben,56502,內室
girlfriend,56475,女朋友
laugh,56460,笑
smell,56399,味道
broken,56391,壞掉的
mum,56281,菊花
honest,56234,誠實的
often,55998,時常
starting,55979,開端
calls,55940,調用
spent,55836,用盡的
third,55750,第三
english,55677,英語
visit,55638,拜訪
mama,55372,媽媽
judge,55336,法官
window,55285,窗戶
hungry,55259,飢餓的
dare,55131,挑戰
moved,55096,移動
prove,55079,證明
private,54978,私人的
wall,54813,牆
seat,54615,座
position,54449,位置
lieutenant,54321,中尉
realize,54306,了解
lt,54305,LT線上末端
especially,54148,尤其
machine,54140,機器
walking,54115,步行
art,54096,藝術
pleasure,54085,快樂
college,53933,學院
french,53911,法國人
involved,53718,難懂的
cry,53674,叫聲
became,53603,become的
lived,53550,有生命的
impossible,53527,不可能的
obviously,53527,顯而易見地
neither,53452,皆不
accept,53291,接受
boyfriend,53124,男朋友
besides,53110,除...之外
queen,53006,王後
teacher,53004,教師
cops,52981,堆
sake,52827,目的
loves,52751,愛
carry,52734,進位
teach,52731,教
apartment,52714,房間
upset,52565,弄翻的
green,52557,綠色
liked,52485,喜歡
cute,52240,可愛的
professor,52026,教授
contact,51750,聯係
joke,51728,笑話
cop,51701,警官
huge,51581,極大的
store,51492,商店
likes,51334,愛好的事物
lawyer,51332,律師
doubt,51287,懷疑
continue,51279,繼續
appreciate,51258,賞識
cat,51175,貓
shop,50976,商店
driving,50866,趕
wrote,50800,write的過
village,50792,村莊
quit,50649,離開
field,50617,領域
james,50562,詹姆斯
decision,50446,決定
south,50364,南方
sleeping,50357,睡眠
slow,50276,慢的
laughter,50196,笑
island,50107,島
glass,50103,玻璃
beginning,50069,開始
cash,49976,現金
hundred,49823,百
whose,49808,誰的
difference,49743,不同
plane,49704,平面
push,49690,推
continues,49684,繼續
mmm,49655,毫微米
singing,49144,歌唱
eating,49119,喫
north,49107,北方
tree,49017,樹
madam,48931,女士
gift,48891,禮物
truck,48807,卡車
putting,48797,投擲
bear,48674,熊
board,48666,木板
grab,48653,抓握
stuck,48497,stick的過
magic,48484,魔術
support,48351,支持
rules,48345,規則
grunts,48253,作呼嚕聲
partner,48247,合夥人
reach,48221,伸出
wind,48063,風
colonel,48036,陸軍上校
max,47938,最大
seconds,47936,次級品
thousand,47934,千
gives,47900,付出
experience,47824,經歷
cheers,47819,乾杯
upon,47699,在...之上
computer,47672,電腦
planet,47564,行星
promised,47559,承諾
bus,47534,公共汽車
henry,47491,亨利
dirty,47462,骯髒的
search,47439,搜尋
staying,47241,剛性結合
dreams,47210,夢想
holding,46938,把持
suddenly,46833,突然
usually,46770,通常
lots,46570,大量
shoes,46490,鞋子
jump,46358,跳躍
rid,46242,免除
knock,46228,敲
owe,46153,虧欠
harry,46028,掠奪
grow,46010,種植
worst,45845,最壞
river,45834,河
aunt,45834,阿姨
patient,45828,病人
kitchen,45812,廚房
aah,45774,裝甲榴彈炮
passed,45678,已被傳遞的
final,45614,期末考試
summer,45611,夏季
bob,45572,剪短
listening,45564,聽
escape,45553,逃亡
everywhere,45430,各處
moon,45422,月亮
arms,45390,武器
turns,45374,轉彎
address,45332,住址
ow,45251,啊唷
match,45223,比賽
gasps,45214,喘氣
grand,45183,莊重的
nervous,44913,神經緊張的
choose,44853,選擇
themselves,44832,他們自己
decide,44806,決定
mate,44782,配偶
drinking,44770,喝
press,44624,壓
bother,44619,煩擾
foot,44588,腳
blame,44534,過失
type,44489,類型
rings,44331,吊環
mission,44289,任務
named,44264,被指名的
heaven,44231,天堂
picked,44114,精選的
paris,44110,巴黎
race,44089,種族
risk,44005,冒險
books,43897,書評
further,43839,更遠的
danny,43801,丹尼
action,43798,行動
allowed,43797,允許
orders,43786,牧師職
learned,43716,有學問的
price,43671,價格
arrived,43640,抵達
nick,43636,刻痕
otherwise,43596,否則
pictures,43550,電影院
fit,43502,適宜
favor,43370,好意
played,43357,玩耍
notice,43315,注意
awesome,43298,引起敬畏的
smile,43295,微笑
director,43294,主管
guard,43270,守衛者
begin,43130,開始
spot,43079,污點
surprised,43018,感到驚訝的
innocent,42962,無罪的
narrator,42916,講述者
herself,42884,她自己
london,42880,倫敦
feelings,42843,感情
ourselves,42731,我們自己
alex,42710,開放網路檔案係
dollars,42705,美元
allow,42649,允許
nine,42538,九
gay,42536,歡快的
department,42487,部門
guilty,42459,犯罪的
apart,42417,成零碎
earlier,42407,早的
duty,42329,責任
jim,42323,吉姆
suit,42315,套裝
bell,42299,鈴
west,42219,西方
legs,42152,木頭支架
hero,42093,英雄
stage,42074,階段
bunch,42064,串
according,42026,相符的
chicken,41996,小雞
bigger,41873,更大的
grunting,41866,呼嚕的
low,41837,低點
helping,41832,幫助
admit,41817,承認
closed,41801,關閉的
names,41772,名字
witness,41753,證人
upstairs,41732,樓上的
arm,41726,手臂
jimmy,41706,鐵撬
kick,41697,踢
twice,41693,兩次
cross,41692,十字架
ways,41675,方法
sergeant,41650,警察小隊長
indeed,41591,的確
gas,41535,氣體
keeping,41371,保管
energy,41290,精力
waste,41240,浪費
helped,41235,幫助
fired,41193,因禍得福
favorite,41153,喜歡的事物
tony,41145,高貴的
taste,41080,味道
locked,41079,上鎖的
places,41041,地點
writing,41035,書寫
adam,41028,亞當
brothers,41025,哥們兒
starts,41012,開創
prince,40914,王子
form,40833,形狀
sold,40796,sell的過去
silly,40758,愚蠢的
mention,40753,提到
build,40738,建立
throat,40719,咽喉
hole,40658,孔
figured,40590,有形狀的
track,40578,軌跡
ringing,40518,響亮的
lock,40462,鎖
leg,40449,腿
above,40388,在上方
hiding,40387,隱匿
steve,40377,史蒂夫
seemed,40343,裝作
breakfast,40285,早餐
engine,40282,引擎
written,40246,書面的
complete,40210,完全的
video,40195,影像
applause,40194,鼓掌
however,40098,然而
pressure,40065,壓
fresh,40049,新鮮的
sky,39986,天空
stole,39897,女用披肩
study,39882,學習
burn,39874,燒
reading,39869,閱讀
crowd,39856,羣衆
treat,39803,宴請
roll,39791,卷
double,39770,兩倍
spirit,39556,精神
danger,39518,危險
cost,39485,代價
empty,39482,空的
level,39476,水準
memory,39331,記憶
itself,39330,它本身
acting,39326,演戲
interest,39252,興趣
nose,39194,鼻子
plans,39142,計畫
following,39136,下列各項
bathroom,39095,浴室
built,39041,build的過
closer,39022,關閉者
ray,38995,光線
sarah,38933,薩拉
band,38918,帶子
groans,38867,呻吟
apparently,38705,表面上
excited,38640,興奮的
richard,38625,理查德
losing,38585,損失的
animals,38518,動物
flight,38504,飛行
nature,38496,自然
raise,38449,上升
pop,38419,砰然聲
client,38407,客戶
neck,38371,脖子
suspect,38365,被懷疑者
warm,38355,暖和的
extra,38335,額外的事物
bottle,38229,瓶子
van,38223,貨車
heavy,38220,重的
mommy,38167,媽咪
dogs,38164,瘦狗類
wild,38162,荒野
ridiculous,38121,荒謬的
simply,38100,簡單地
lee,38047,背風處
animal,38036,動物
showed,38007,show的過去
billy,37951,警棍
keeps,37914,罐籠座
camp,37907,露營
medical,37844,醫生
shame,37793,羞恥
hoping,37769,希望
whom,37735,誰
bird,37711,鳥
majesty,37699,最高權威
flowers,37699,花
famous,37634,出名的
asleep,37535,睡著的
beauty,37515,美
driver,37474,駕駛員
keys,37443,關鍵幀
rain,37417,雨
awful,37405,可怕的
large,37373,大的
local,37344,地方性的
deserve,37283,該得到
stone,37203,石頭
jane,37198,簡
grace,37180,優雅
consider,37165,考慮
weekend,37115,周末
wondering,37023,覺得奇怪的
lay,36984,放置
plenty,36941,充分
willing,36938,樂意的
pants,36916,褲子
sweetheart,36907,心上人
skin,36861,皮膚
excellent,36849,優良的
beach,36841,海灘
faith,36815,信心
beg,36807,乞求
fuckin,36802,該死的
military,36733,軍隊
cheering,36723,歡呼
common,36698,通常的
bottom,36680,底部
german,36610,德國人
whoever,36535,任何人
cook,36531,廚子
walked,36528,走路
papers,36502,檔案
justice,36481,正義
hall,36354,門廳
commander,36345,司令官
main,36292,主要部分
necessary,36124,必要的
although,36046,雖然
princess,36046,公主
lights,36039,家畜的肺髒
flying,36023,飛的
rose,35942,玫瑰
knowing,35876,博學的
clearly,35837,清楚地
hat,35828,帽子
agreed,35752,同意的
johnny,35735,男人
corner,35734,角落
code,35711,代碼
note,35701,筆記
tommy,35690,配給面包
due,35669,應得的東西
correct,35595,正確的
apologize,35587,道歉
language,35569,語言
stars,35549,明星類
faster,35547,加快
cars,35472,中美洲研究站
folks,35431,人們
fellow,35335,男人
several,35232,幾個的
grandma,35216,奶奶
shows,35209,秀場
leader,35155,領導者
leaves,35150,樹葉
restaurant,35126,餐館
east,35109,東方
shouting,35108,呼喊
blind,35066,蒙蔽物
cup,35016,杯子
gotten,35001,get的過去分
tight,34972,緊的
tells,34873,告訴
lies,34827,躺臥
nor,34821,也不
pulled,34816,牽引的
hanging,34808,絞死
speed,34794,速率
stories,34792,故事
health,34788,健康
advice,34773,忠告
held,34733,hold的過去
beyond,34595,超過
rule,34517,規則
hardly,34482,剛剛
possibly,34442,可能
inspector,34442,檢查員
cousin,34395,堂兄弟姊妹
trial,34375,審判
emergency,34359,緊急狀況
ought,34342,應該
eddie,34314,埃迪
somehow,34291,不知何故
hearing,34211,聽
states,34128,美國
account,34088,報告
spoke,34035,輪輻
file,33969,檔案
understood,33953,underst
angel,33922,天使
tape,33904,帶子
milk,33863,奶
powerful,33854,有力的
weapons,33779,武裝切換
practice,33775,實踐
manager,33775,經理
pardon,33755,原諒
vote,33737,投票
jake,33704,滿意的
national,33697,國家的
career,33682,事業
minister,33653,部長
super,33639,跑龍套角色
taught,33613,teach的過
robert,33595,警察
biggest,33564,最大的
plays,33550,戲劇集
natural,33540,自然的
dancing,33491,舞蹈
copy,33489,副本
plus,33414,加上
martin,33293,馬丁
cake,33256,蛋糕
freedom,33196,自由
among,33190,在...之中
breath,33176,呼吸
operation,33161,操作
chris,33139,克裡斯
crew,33113,全體人員
challenge,33099,挑戰
market,33081,市場
meat,33050,肉
towards,33032,向
bringing,33020,帶來
dropped,32997,拋踢球得分的
student,32987,學生
lied,32979,歌曲
strength,32950,力量
size,32841,大小
breathe,32841,呼吸
color,32837,顏色
monster,32819,怪物
loud,32757,大聲的
photo,32757,相片
aw,32746,哦！噢！
nearly,32730,幾乎
sight,32715,景觀
greatest,32692,最大的
games,32623,體操課
bridge,32588,橋
dressed,32547,穿好衣服的
arrested,32506,被捕的
horrible,32492,可怕的
coach,32471,四輪大馬車
planning,32400,計畫的製訂
checked,32333,有格子圖案的
breaking,32321,斷開
noticed,32301,注意
fantastic,32288,奇妙的
screams,32273,尖叫 ~發出尖
serve,32190,可作...用
ideas,32182,工業設計優秀獎
center,32146,中心
older,32130,年長的
pack,32110,包裹
soldiers,32098,士兵
nonsense,32097,無意義的事
doc,32073,通信部
project,32040,計畫
training,31973,訓練
example,31952,例子
trick,31937,詭計
prepared,31857,準備好的
science,31833,科學
united,31812,聯合的
travel,31791,旅行
incredible,31786,難以置信的
grandpa,31767,爺爺
paying,31696,支付的
character,31657,個性
teeth,31615,牙齒
charles,31567,查爾斯
chinese,31561,中文
truly,31514,真實地
honestly,31501,真誠地
bro,31473,兄弟
survive,31440,比...活得長
bobby,31434,警察
target,31415,目標
feed,31409,飼料
nurse,31406,護士
fake,31355,假貨
records,31339,記錄
breathing,31306,呼吸
sweetie,31295,情人
numbers,31285,數字
oil,31269,油
belong,31225,屬於
whoo,31217,
perfectly,31201,完全地
amy,31193,艾米
forgotten,31150,forget的
remain,31135,保持
original,31108,最初的
papa,31095,爸爸
onto,31052,在...之上
concerned,31047,關心的
credit,31029,信用
invited,30993,邀請
discuss,30922,討論
research,30907,研究
easier,30876,更簡單
view,30874,視野
chair,30826,椅子
hurts,30804,痛癢
strike,30801,罷工
roger,30768,對!
fill,30683,裝滿
condition,30624,情況
mountain,30565,山
nowhere,30470,無處
sheriff,30458,郡治安官
kim,30447,金姆
turning,30420,旋轉
brown,30395,褐色
recognize,30366,認出
heads,30350,正面朝上的
audience,30335,聽衆
jealous,30274,嫉妒的
pretend,30225,假裝
society,30208,社會
finding,30196,發現
shirt,30183,襯衫
meaning,30144,意義
guest,30128,客人
pieces,30122,匹頭
dry,30102,乾的
letting,30057,租金
began,30049,begin的過
aye,30029,贊成票
jeff,29984,傑夫
female,29953,女性
release,29892,釋放
cards,29871,一副紙牌
balls,29799,胡說八道
destroyed,29789,被毀
ended,29775,結束的
universe,29765,宇宙
prepare,29762,準備
opinion,29749,意見
movies,29742,電影
soldier,29719,軍人
wash,29707,洗
program,29668,節目
heat,29645,熱
usual,29636,平常的
ticket,29625,票
stolen,29618,steal的過
prefer,29606,寧可
aware,29598,知道的
surely,29565,的確地
male,29548,男人
base,29547,底部
matters,29539,事項
lift,29528,舉起
lab,29504,實驗室
command,29479,命令
proof,29430,證據
cream,29378,乳酪
selling,29357,賣的
believed,29337,相信
create,29323,創造
afford,29290,買得起
sunday,29282,星期日
total,29264,全體的
threw,29223,throw的過
france,29172,法國
birth,29167,出生
created,29134,創造的
realized,29081,實現的
british,29069,英國的
noise,29049,噪音
nuts,29037,狂熱的
students,29034,學生
birds,29028,鳥類
social,28990,社會的
brilliant,28972,光輝的
bodies,28945,正文
tie,28920,帶子
opened,28868,打開
ours,28853,我們的
bucks,28842,雄鹿隊
kevin,28773,凱文
mister,28739,先生
ryan,28655,賴安
focus,28619,焦點
dan,28601,段
opens,28532,打開
exist,28526,存在
followed,28510,跟隨的
england,28505,英格蘭
draw,28503,拉
purpose,28471,目的
letters,28465,字母
daniel,28404,丹尼爾
opening,28386,開始
anna,28373,安娜
lately,28340,近來
stayed,28309,停留
falling,28291,落下的
season,28290,季節
ends,28242,目的
suggest,28213,提議
joy,28200,歡喜
distance,28199,距離
whenever,28151,每當
issue,28140,發行
thousands,27986,數千
process,27930,程式
shower,27901,陣雨
weak,27884,不牢固的
lonely,27863,孤單的
happiness,27844,快樂
eric,27842,科教資源資訊中
tiny,27829,很少的
desk,27820,書桌
pool,27818,池
property,27815,財產
forced,27813,被迫的
settle,27798,有背長椅
indistinct,27777,不清楚的
weight,27761,重
received,27728,被一般承認的
gang,27722,隊
bite,27719,咬
friday,27696,星期五
interview,27692,面談
expecting,27676,懷孕的
surgery,27630,外科
horses,27542,馬
mayor,27530,市長
babe,27518,小孩
ancient,27510,古代的
handsome,27462,英俊的
thomas,27442,多馬
saturday,27434,星期六
staff,27397,全體人員
lines,27383,台詞
unit,27376,單位
fan,27372,風扇
gentleman,27345,紳士
introduce,27302,介紹
fate,27299,命運
split,27273,劈開
recently,27204,最近
expected,27140,預期的
add,27132,增加
ordered,27127,安排好的
slowly,27121,慢慢地
alarm,27116,驚恐
member,27112,成員
slept,27077,sleep的過
signed,27074,有符號的
enter,27074,進入
spanish,27061,西班牙人
garden,27044,花園
brings,27005,帶來
brave,26990,勇敢的
model,26977,模型
finger,26967,手指
medicine,26958,藥
access,26937,通路
failed,26879,已失敗的
flat,26848,平坦的
easily,26840,容易地
discovered,26836,發現
based,26829,立基於
screw,26824,螺旋
cares,26777,中心諮詢服務
weather,26740,天氣
fingers,26736,梳狀剔除器
san,26690,存儲區域網
scott,26686,斯科特
path,26681,路徑
soft,26642,軟的
harm,26574,傷害
style,26569,風格
community,26540,社區
sees,26505,擴展企業應用套
basically,26461,基本上
al,26447,算法語言
signal,26438,信號
spare,26393,剩餘
speech,26393,演講
covered,26386,隱蔽著的
shake,26384,搖動
loose,26356,發射
snow,26308,雪
russian,26288,俄國人
lake,26265,湖
bright,26241,明亮的
roof,26204,屋頂
ohh,26185,噢
sending,26184,發送
paint,26174,油漆
remind,26171,提醒
pal,26163,朋友
post,26113,柱
sugar,26110,糖
heading,26098,標題
streets,26067,街道
damage,26061,損害
silence,26053,沉默
doors,26020,大門
pete,26016,皮特
ed,26011,電子設備
success,25989,成功
wet,25987,溼氣
amount,25945,總數
members,25937,成員
kate,25931,凱特
manage,25874,處理
safety,25861,安全
returned,25860,被送回的
harder,25812,更難的
fbi,25798,美國聯邦調查局
block,25785,街區
showing,25785,顯示
fancy,25771,想象力
chef,25754,廚師
contract,25746,合約
dig,25698,挖
chest,25688,胸
drinks,25643,飲料
dave,25633,戴夫
buried,25623,埋葬的
brian,25604,布萊恩
trade,25560,貿易
journey,25518,旅程
stomach,25500,胃
changes,25456,變化
details,25451,詳細資料
thoughts,25436,思想
divorce,25433,離婚
maria,25422,瑪麗亞
football,25398,足球
reality,25398,實在
theory,25360,理論
gosh,25335,唉
ruined,25312,毀滅的
gate,25308,門
william,25303,威廉
spread,25291,傳播
japanese,25288,日本人
sudden,25262,突然
coat,25261,外套
sooner,25236,搶先佔有土地者
cheese,25222,乳酪
larry,25197,拉裡
spring,25184,春天
page,25183,頁
ears,25168,電聲額定係統
simon,25165,西蒙
castle,25150,城堡
hidden,25143,隱藏的
storm,25143,暴風雨
cos,25116,餘弦
personally,25058,親自地
artist,25056,藝術家
hill,25054,小山
exciting,25052,令人興奮的
permission,24999,許可
jerry,24979,草率的
expensive,24978,貴的
tickets,24973,票
forest,24943,森林
barely,24909,幾乎不
eggs,24897,雞蛋
goin,24873,全球觀測資訊網
regret,24846,遺憾
lesson,24843,課
bread,24828,面包
andy,24822,安迪
subject,24820,科目
legal,24785,法律的
growing,24779,成長的
ill,24763,疾病
jason,24753,詹森
mood,24739,心情
owner,24722,擁有者
caused,24686,引起
beeping,24670,嘟嘟響
points,24659,轉軌器
dating,24645,記日期的
loss,24625,損失
secretary,24623,祕書
santa,24532,聖誕老人
likely,24527,有可能的
rent,24451,租金
connection,24450,連接
assistant,24449,助手
reasons,24431,理由
yelling,24425,叫喊
painting,24401,畫
trees,24400,樹木
doctors,24380,醫生
rush,24375,匆促
foreign,24370,外國的
rough,24370,粗糙的東西
century,24363,世紀
nights,24324,每夜
pair,24293,一雙
runs,24284,順串
pocket,24261,口袋
farm,24254,農場
matt,24245,表面暗淡的
bike,24233,自行車
obvious,24230,明顯的
ate,24218,eat的過去式
grew,24208,grow的過去
tim,24197,蒂姆
goodness,24190,仁慈
parts,24186,零件
alan,24104,艾倫
university,24079,大學
square,24077,正方形
europe,24042,歐洲
genius,24032,天才
cases,24023,案例
ruin,24008,毀滅
winter,24005,冬季
tongue,24001,舌
memories,24000,回憶
buying,23941,買氣
cancer,23935,癌
clock,23907,時鐘
ocean,23905,海洋
dna,23889,脫氧核糖核酸
liar,23882,說謊者
tour,23875,旅遊
bleep,23861,嗶嗶聲
lisa,23839,麗莎
rights,23824,正當權利
including,23813,包含
smith,23799,鐵匠
planned,23797,計畫了的
emily,23792,埃米莉
boring,23737,煩人的
victims,23737,受害者
mentioned,23716,提到
bones,23635,骨骼
plant,23599,植物
bless,23587,祝福
warning,23583,警告
knocking,23577,爆震內燃機
crash,23547,譁啦聲
bedroom,23542,臥室
lower,23529,低的
silver,23523,銀
groaning,23492,呻吟
madame,23490,夫人
defense,23479,防衛
results,23478,結果
toilet,23467,廁所
event,23463,事件
shape,23460,形狀
royal,23448,王室
cheap,23430,便宜的
romantic,23427,浪漫的
downstairs,23403,樓下
invite,23394,邀請
fortune,23379,財富
tears,23377,眼淚
avoid,23374,避免
reached,23358,到達
higher,23354,上揚
familiar,23348,熟悉的
telephone,23343,電話
burning,23326,燃燒的
filled,23319,加滿的
kelly,23313,凱利
alice,23311,應用語言接口轉
airport,23293,飛機場
jobs,23268,工作
grown,23266,長大的
walter,23260,沃爾特
rachel,23258,雷切爾
giant,23227,巨人
insurance,23218,保險
woods,23211,森林
scare,23192,驚嚇
pleased,23158,高興的
period,23158,時期
political,23126,政治的
player,23087,競賽者
stops,23086,站點
secrets,23070,祕密
laura,23050,勞拉
repeat,23036,重複
photos,23035,照片
finds,23019,發現
statement,22990,陳述
younger,22961,年紀較小者
china,22926,中國
humans,22912,人類
delicious,22901,美味的
particular,22890,一項
proper,22889,適當的
rome,22884,羅馬
belongs,22870,屬於
attacked,22868,攻擊
bath,22866,沐浴
hired,22838,租用
site,22834,位置
knowledge,22822,知識
led,22806,lead的過去
guests,22805,客人
celebrate,22764,慶祝
map,22726,地圖
horn,22716,角
eventually,22679,最後
pity,22667,遺憾
powers,22649,權勢
ashamed,22623,慚愧的
assume,22616,假定
glasses,22604,眼鏡
rise,22596,上升
fixed,22575,固定的
request,22533,請求
officers,22496,軍官
pounds,22483,磅
data,22478,資料
carefully,22477,小心地
per,22472,每一
depends,22413,依賴
jury,22389,陪審團
waited,22384,等候
positive,22369,肯定的
attorney,22345,代理人
direction,22341,方向
families,22338,家族
doin,22289,人名
forces,22284,勢力
location,22282,位置
walls,22247,牆壁
useless,22228,無用的
grant,22210,授予
saving,22196,存款
speaks,22181,講
fought,22170,fight的過
meal,22145,一餐
deliver,22124,遞送
answers,22116,答案
changing,22102,交換
scary,22035,容易受驚的
millions,22009,數百萬
offered,21983,提供
regular,21961,規則的
carrying,21905,運載
official,21871,官員
jacket,21863,夾克
switch,21862,開關
chase,21830,追求
role,21813,角色
odd,21790,奇數的
faces,21771,臉面
becomes,21768,變為
closes,21761,關
badly,21750,嚴重地
tall,21737,高的
confused,21737,困惑的
television,21718,電視
shock,21717,震動
raised,21712,凸起的
panting,21711,氣促
pizza,21677,比薩餅
image,21669,影像
clears,21657,變明朗
golden,21644,金的
patients,21543,病人
watched,21542,注視
committed,21517,獻身於某種事業
suffer,21496,遭受
arthur,21491,亞瑟
wherever,21483,無論哪裡
plate,21466,碟
appear,21449,出現
chocolate,21440,巧克力
clever,21429,聰明的
mercy,21410,仁慈
shots,21399,炮彈
lucy,21366,露西
dealing,21356,經營行為
trap,21352,圈套
charges,21347,費用
phil,21338,哲學
bang,21327,重擊
drove,21309,畜羣
yourselves,21282,你們自己
headed,21258,列有標題的
babies,21235,嬰兒
yellow,21226,黃色
soup,21202,湯
mystery,21181,祕密
picking,21173,掘
sat,21163,飽和度
wound,21144,創傷
traffic,21084,交通
courage,21070,勇氣
hunt,21068,狩獵
indian,21049,印度人
rat,21042,鼠
terms,21034,條件
italian,21021,意大利人
emma,21005,艾瑪
checking,20978,檢查的
disease,20973,疾病
managed,20964,與中央化計畫及
winner,20958,勝利者
council,20941,會議
monday,20923,星期一
crack,20916,裂縫
jenny,20899,紡紗機
physical,20898,身體的
nation,20894,國家
source,20892,來源
chose,20888,動產
healthy,20853,健康的
carl,20851,卡爾
victory,20846,勝利
rick,20835,草堆
stood,20827,stand的過
kicked,20800,踢
annie,20794,安妮
disgusting,20786,令人厭惡的
palace,20785,宮
below,20771,在下面
shopping,20754,買東西
march,20744,三月
lips,20725,嘴脣
midnight,20723,午夜
advantage,20711,優點
pure,20685,純的
india,20682,印度
aside,20677,小聲說的話
mail,20627,郵件
dawn,20598,破曉
effect,20595,結果
spell,20592,符咒
wood,20570,木材
screwed,20566,以螺絲擰緊的
enemies,20563,仇敵
gary,20553,蓋理
awake,20552,醒著的
chuckling,20547,輕聲地笑
vacation,20544,假期
leo,20521,獅子
modern,20496,現代人
luke,20488,盧克
firm,20482,公司
prime,20480,最佳部分
heh,20476,嗨！
touched,20462,精神不太正常的
talent,20450,天才
piano,20426,鋼琴
license,20413,執照
cooking,20410,烹飪
honour,20377,榮譽
concern,20376,關心
moves,20349,移動
available,20347,可利用的
factory,20341,工廠
gods,20335,上帝們
value,20324,價值
central,20322,中央的
union,20316,聯盟
mirror,20313,鏡子
studio,20312,工作室
media,20306,媒體
taxi,20268,計程車
dies,20261,死亡
iron,20252,鐵
hearts,20232,心
desire,20229,欲望
claire,20226,克萊兒
fred,20224,佛瑞德
songs,20215,歌曲
washington,20212,華盛頓
monkey,20211,猴子
pride,20205,驕傲
pills,20181,丸劑
miracle,20179,奇跡
swim,20171,遊泳
burned,20170,burn的過去
smells,20103,臭味
joking,20073,戲謔的
hook,20015,鉤
beating,20006,打
protection,19995,保護
treatment,19950,治療
ear,19950,耳朵
carter,19940,運貨馬車夫
metal,19938,金屬
disappear,19933,消失
grateful,19921,感謝的
extremely,19901,極端地
treasure,19899,寶物
rescue,19892,援救
capable,19848,有能力的
passing,19834,通過
chatter,19834,饒舌
result,19823,結果
suffering,19819,苦難
sisters,19817,姐妹們
laid,19791,lay的過去式
governor,19790,州長
guards,19757,禁衛軍
louis,19754,路易斯
text,19730,文本
literally,19728,逐字地
remove,19723,移動
becoming,19723,合適的
stronger,19713,強勁的
rate,19700,比率
deeply,19685,深刻地
scream,19681,尖叫聲
desert,19666,沙漠
vehicle,19664,交通工具
illegal,19658,違法的
pulling,19630,拉單晶的
throwing,19613,投擲
josh,19609,戲弄
ted,19583,翻曬
zero,19582,零
dean,19581,院長
curious,19576,好奇的
sean,19572,肖恩
candy,19571,糖果
bone,19546,骨頭
tied,19530,係
edge,19515,邊緣
load,19510,負荷
susan,19462,蘇珊
ahh,19459,芳基烴羥化酶
mountains,19451,山脈
boom,19432,繁榮
former,19422,從前的
holiday,19399,假日
riding,19398,騎
scoffs,19383,嘲笑
hundreds,19379,數百
sue,19375,控告
bags,19374,許多
stealing,19327,偷竊
appears,19313,出現
arrive,19306,到達
remains,19299,剩餘物
decent,19294,有分寸的
issues,19278,議題
tip,19263,頂
fail,19258,失敗
bride,19249,新娘
penny,19236,便士
claim,19233,要求
friendship,19225,友誼
desperate,19211,不顧一切的
flower,19199,花
dramatic,19189,戲劇性的
refuse,19168,拒絕
solve,19166,解決
theme,19163,主題
loving,19152,親愛的
properly,19152,適當地
dragon,19123,龍
mostly,19116,大概
chuck,19107,撫弄
directly,19104,徑直地
surface,19100,面
false,19075,錯誤的
cast,19073,演員陣容
junior,19055,年少者
hunting,19043,狩獵
silent,19042,沉默的
thou,19007,汝
egg,19000,蛋
germany,18972,德國
punch,18951,打洞器
africa,18950,非洲
woke,18947,wake的過去
borrow,18900,借
winning,18898,勝利
falls,18897,瀑布
popular,18896,通俗的
escaped,18891,避開
convinced,18875,確信的
warn,18847,警告
announcer,18839,節目報告員
dust,18820,灰塵
kyle,18807,狹海峽
someday,18800,有一天
fallen,18795,墮落的
stranger,18791,陌生人
presence,18788,出席
tear,18766,淚滴
internet,18765,因特網
monsieur,18763,先生
therefore,18733,因此
technology,18679,技術
tires,18678,輪胎
toast,18638,吐司
wise,18634,明智的
clark,18625,克拉克
americans,18614,美國人
notes,18614,票據
hank,18609,一束
ls,18609,目錄顯示命令
april,18608,四月
wolf,18566,狼
precious,18562,寶貴的
rooms,18562,空間
coast,18547,海岸
treated,18542,對待
material,18538,材料
released,18533,已發布
uniform,18533,製服
hated,18529,憎恨
considered,18518,考慮過的
rice,18503,米
exchange,18494,交換
steps,18492,台階
blake,18491,布萊克
convince,18445,說服
beast,18414,野獸
cow,18392,母牛
files,18385,檔案
signs,18381,標志
drag,18380,拖
cab,18379,計程車
hung,18378,hang的過去
carried,18366,入神的
ordinary,18352,平常的
successful,18352,成功的
eve,18346,前夕
mistakes,18340,錯誤
houses,18338,住宅
chattering,18327,顫振
brains,18320,智力
japan,18308,日本
creature,18303,人
fourth,18301,第四
separate,18291,獨立件
cleaning,18286,清潔
california,18275,加利福尼亞
lf,18264,換行
shift,18253,變化
elizabeth,18247,伊麗莎白
chicago,18217,芝加哥
exact,18213,精確的
karen,18204,凱倫
goal,18194,目標
expert,18181,專家
served,18169,招待
direct,18122,直接的
score,18120,得分
row,18117,排
marks,18117,標記
twenty,18112,二十
receive,18100,收到
series,18098,串聯
section,18094,區段
pilot,18070,飛行員
jackson,18045,傑克遜
darkness,18029,黑暗
thy,18023,你的
sale,18014,出售
destiny,18000,命運
cure,17999,治療
spoken,17993,口頭講的
armed,17960,有扶手的
rare,17927,稀罕的
helen,17910,海倫
grade,17882,等級
juice,17879,汁
wide,17850,寬的
tower,17842,塔
solution,17830,解決
schedule,17817,時間表
explosion,17799,爆發
wheel,17795,輪子
julie,17794,朱莉
fruit,17773,水果
blew,17768,blow的過去
victor,17768,勝利者
talks,17763,會談
sacrifice,17760,犧牲
range,17758,排
button,17747,鈕扣
reports,17743,報表
prisoner,17740,囚犯
pie,17716,餡餅
effort,17715,努力
youth,17703,年輕
pot,17692,盆
eaten,17689,eat的過去分
taylor,17672,泰勒
knees,17671,膝
garage,17652,車庫
parking,17645,停車
ambulance,17637,救護車
staring,17630,凝視的
chances,17624,機會
gordon,17605,哥爾丹
progress,17605,進步
unusual,17603,不尋常的
county,17598,縣
stairs,17597,樓梯
campaign,17583,戰役
vision,17563,視覺
reporter,17553,記者
equipment,17536,裝備
moments,17531,片刻
joey,17518,幼獸
mass,17516,塊
alien,17513,外國人
trapped,17495,陷入困境的
helps,17480,高端雷射列印解
route,17472,路徑
defend,17469,防護
trace,17465,痕跡
nasty,17464,污穢的
tests,17462,測驗
magazine,17461,雜志
rocks,17459,巖石
dump,17455,垃圾場
rude,17432,粗魯無禮的
searching,17430,搜索的
clue,17430,線索
connected,17429,連接的
amen,17429,阿門
pushed,17408,拮據的
merry,17407,快樂的
zone,17386,地帶
senior,17374,年長者
closing,17372,結束
freeze,17372,凍結
emperor,17360,皇帝
incident,17339,事件
snake,17335,蛇
mexico,17326,墨西哥
lily,17324,百合
actor,17318,男演員
newspaper,17312,報紙
sentence,17312,句子
greg,17299,格雷格
leading,17295,領導
friendly,17294,友好的
jones,17294,瓊斯
chosen,17293,choose的
engaged,17285,忙碌的
julia,17281,朱莉婭
charming,17277,迷人的
anger,17258,忿怒
spending,17255,經費
learning,17252,學問
spy,17251,間諜
sharp,17246,半升音調
shadow,17240,陰影
warrant,17239,授權
elevator,17231,電梯
kingdom,17231,王國
ricky,17230,裡基
jamie,17227,傑米
squad,17220,班
shoulder,17198,肩
wave,17194,波
amanda,17189,阿曼達
highness,17174,高
kinds,17172,種類
fishing,17170,釣魚
sometime,17142,以前的
attitude,17122,態度
negative,17091,否定
screen,17070,幕
workers,17054,工人
bored,17028,無聊的
cameras,17026,照相機
similar,17016,相似的
beeps,16989,嗶嗶聲
chain,16978,鏈
bull,16952,公牛
gasping,16948,痙攣的
fully,16943,十分地
robin,16921,旅鶇
collect,16907,收集
gorgeous,16895,華麗的
morgan,16891,摩根馬
passion,16878,激情
writer,16877,作家
empire,16875,帝國
hire,16865,租金
puts,16846,賣出選擇權
leads,16844,領導者
blows,16823,吹
sons,16815,兒子們
estate,16813,不動產
customers,16788,客戶
maggie,16770,馬吉
gunshot,16763,槍彈
device,16734,裝置
troops,16729,軍隊
hug,16724,緊抱
design,16691,設計
movement,16686,運動
thunder,16685,雷
object,16680,物體
pen,16656,鋼筆
sobbing,16648,嗚咽
politics,16636,政治
despite,16632,輕視
climb,16614,攀登
clients,16613,客戶端
conference,16610,會議
provide,16609,提供
marty,16606,馬蒂
seek,16595,尋求
witnesses,16584,目擊者
earn,16558,賺得
trash,16555,垃圾
valley,16540,山谷
fashion,16521,流行
howard,16500,霍華德
episode,16500,插曲
prize,16489,獎賞
previously,16487,先
sports,16468,運動會
wanting,16465,欠缺的
debt,16464,債務
wishes,16453,祝願
wire,16416,電線
thee,16410,你
circle,16410,圓周
approach,16374,接近
stock,16373,樹乾
facts,16365,設備管理控製與
remembered,16359,記得
percent,16352,百分比
normally,16348,正規地
tail,16347,尾部
joined,16342,加入
education,16326,教育
bravo,16320,亡命徒
library,16307,圖書館
wings,16298,舞台兩側
growling,16293,咆哮的
thrown,16290,throw的過
tank,16273,槽
exhales,16267,呼出
authority,16265,權力
current,16251,湧流
failure,16251,失敗
nightmare,16248,夢魘
hitting,16244,壓縮
glory,16221,光榮
knocked,16221,敲
studying,16217,學習
barry,16213,巴裡
agency,16192,代理機構
apple,16192,蘋果
border,16172,邊緣
rope,16159,繩
duck,16153,鴨子
reputation,16145,名譽
confidence,16138,信心
yard,16138,碼
beloved,16136,心愛的
lack,16112,缺乏
actual,16107,真實的
skills,16100,技術
films,16089,電影
mental,16088,心智的
salt,16079,鹽
flesh,16064,肉
anne,16062,安妮
secure,16048,無慮的
highly,16045,非常
federal,16026,聯邦的
sand,16019,沙
emotional,16018,情緒的
setting,16012,環境
nothin,15992,人名
senator,15992,參議員
services,15982,服務
hates,15968,憎恨
fed,15965,feed的過去
reward,15944,報酬
theater,15940,戲院
johnson,15936,約翰遜
commit,15921,委托
patrick,15903,帕特裡克
entirely,15891,完全
ships,15878,艦船
opposite,15870,相對的
parties,15865,當事人
stands,15856,看台
terry,15820,毛圈
chat,15812,閒談
events,15804,事件
mummy,15781,木乃伊
bay,15777,海灣
slip,15773,滑
settled,15766,固定的
begins,15758,開始
andrew,15748,安德魯
alert,15747,警覺的
detail,15745,細節
pink,15742,粉紅色
fellas,15736,夥計們
accepted,15736,公認的
background,15730,背景
garbage,15709,垃圾
panic,15707,恐慌
minds,15707,思想
belt,15707,帶子
blowing,15705,吹製
hollywood,15691,好萊塢
agreement,15659,同意
jackie,15659,傑基
pushing,15648,有精力的
ability,15648,能力
tiger,15646,老虎
whispering,15642,低語
culture,15640,文化
saint,15618,聖徒
jesse,15612,耶西
task,15600,工作
solid,15581,固體
doll,15579,洋娃娃
intend,15570,計畫
district,15566,區域
gee,15564,馬
custody,15562,監護
ignore,15550,不理睬
naturally,15531,自然地
useful,15524,有用的
attempt,15516,嘗試
abandoned,15502,被拋棄的
cutting,15498,切斷
kissed,15495,吻
guarantee,15493,擔保
barking,15493,去皮
gather,15484,集合
policy,15482,政策
maid,15457,少女
childhood,15445,孩童時期
wasting,15434,造成浪費的
bow,15423,弓
chick,15412,小雞
sara,15387,薩拉族
disaster,15366,災禍
revolution,15350,革命
online,15339,聯機
heavily,15326,很重地
perform,15312,進行
thin,15296,薄的
terrific,15296,非常好的
mac,15285,防水膠布
crown,15281,王冠
identity,15281,身份
impressive,15272,給人深刻印象的
windows,15229,微軟公司生產的
potential,15193,潛在性
guitar,15191,吉他
committee,15152,委員會
dozen,15139,打
delivery,15137,遞送
advance,15126,前進
quietly,15115,安靜地
stan,15106,斯坦
teaching,15100,教學
hunter,15097,獵人
latest,15091,最近的
hurting,15089,弄痛
swing,15079,搖擺
capital,15073,首都
counting,15069,計算
drew,15068,draw的過去
dirt,15061,污垢
whistle,15045,口哨
marie,15044,瑪麗
hits,15034,擊打
doug,15030,道格
deny,15012,否認
urgent,15006,緊急的
threatened,14987,受到威脅的
behavior,14984,行為
molly,14980,懦夫
mixed,14977,混合的
stays,14944,停留
assure,14943,保證
subtitles,14939,說明字幕
wins,14921,視窗網際網路名
unique,14905,獨一無二的
chasing,14899,周鏤
billion,14895,十億
duke,14892,公爵
production,14892,製造
agents,14888,間諜
carol,14887,頌歌
lets,14876,地方交易係統
cruel,14872,殘酷的
mask,14863,面具
sally,14857,突擊
behave,14851,舉止端正
bury,14798,埋葬
massive,14789,大而重的
pathetic,14789,悲哀的
species,14775,種
jo,14768,喬
loan,14751,貸款
struggle,14736,鬥爭
dish,14734,盤子
trusted,14722,可信的
jumped,14699,跳躍
firing,14695,燒毀
channel,14688,海峽
abby,14677,艾比
stopping,14667,停止
asks,14655,可用座位公裡
jean,14651,牛仔褲
swimming,14648,遊泳
daily,14647,每日的
basement,14645,地下室
linda,14644,琳達
quarter,14642,四分之一
erm,14625,ermine 
bound,14619,躍
navy,14616,海軍
article,14614,文章
guide,14614,引導者
accused,14612,被告
transfer,14609,遷移
guts,14598,飛碟遊戲
quality,14596,品質
fella,14583,小夥子
roman,14575,羅馬人
greater,14569,大的
couch,14529,長沙發
cheer,14507,愉快
vegas,14494,維加斯
shoe,14489,鞋
title,14488,頭銜
shy,14479,驚跳
punishment,14476,處罰
los,14462,月球軌道航天器
clicks,14462,點擊數
closet,14440,壁櫥
fever,14430,發燒
coward,14421,懦弱的人
flash,14418,閃光
impressed,14417,外加的
bruce,14413,布魯斯
siren,14411,女海妖
prisoners,14410,囚徒
sides,14403,邊
bowl,14401,碗
katie,14399,卡蒂
supply,14396,補給
sensitive,14396,敏感的
hopefully,14389,有希望地
rolling,14377,旋轉的
roy,14370,羅伊
dollar,14367,美元
tone,14366,音調
voices,14350,聲音
cheating,14310,行騙
confess,14303,承認
demand,14303,要求
museum,14302,博物館
unknown,14300,不知道的
drama,14284,戲劇
suspicious,14279,可疑的
adult,14267,成人
todd,14262,托德
frightened,14246,受驚嚇的
warned,14244,已警告的
steady,14241,穩定的
kills,14233,殺戮
crossed,14222,十字的
lou,14221,盧
sandwich,14200,三明治
laws,14196,法律
joint,14190,連接處
package,14169,包裹
trained,14156,訓練過的
thursday,14150,星期四
boots,14143,擦靴的僕役
albert,14140,艾伯特
civil,14131,市民的
june,14126,六月
germans,14122,德國人
baseball,14106,棒球
express,14103,快車
miserable,14078,悲慘的
tuesday,14074,星期二
parker,14072,停放車輛的人
lion,14069,獅子
joseph,14059,約瑟夫
refused,14058,遭拒絕的
shine,14055,光澤
hong,14048,行
jokes,14047,笑話
breaks,14045,地形突變
argue,14042,提出理由
trail,14033,蹤跡
option,14026,選擇權
recall,14021,回憶
mighty,14014,有勢力的人
collection,14008,收集
oliver,13994,腳踏鐵錘
wilson,13994,威爾遜
accent,13993,重音
believes,13985,信仰
decisions,13978,決斷
mobile,13970,移動的
customer,13954,消費者
terribly,13954,可怕地
sec,13941,秒
charity,13935,慈悲
donna,13918,女士
protecting,13916,保護
flag,13907,標志
kidnapped,13898,歷劫孤星
italy,13890,意大利
balance,13887,平衡
creatures,13885,生物
nuclear,13873,核子的
wallet,13863,皮夾
shout,13856,呼喊
vincent,13852,文森特
entered,13850,進入的
impression,13849,印象
angela,13848,安吉拉
jay,13847,鳥
degrees,13842,角度
favour,13830,好感
reaction,13825,反應
network,13816,網路
jessica,13814,傑西卡
version,13814,一種描述
concert,13801,音樂會
gear,13780,齒輪
singer,13777,歌手
diamond,13777,鑽石
defeat,13775,敗北
steven,13772,史蒂文
lane,13771,小路
blast,13764,一陣風
wounded,13763,受傷的
anytime,13761,任何時候
partners,13760,合作夥伴
ages,13759,晚期糖基化終末
charlotte,13759,水果奶油布丁
ceremony,13753,典禮
league,13742,同盟
bars,13738,馬齒齦
orange,13738,柑橘
specific,13708,特效藥
conditions,13699,形勢
plastic,13694,塑料
crisis,13690,危機
fifth,13690,第五
term,13676,術語
self,13657,自己
offering,13655,提供
bud,13654,芽
suffered,13646,受痛苦
reported,13643,報告的
rip,13626,裂痕
mysterious,13617,神祕的
entrance,13616,入口
messed,13609,弄髒
tunnel,13593,隧道
designed,13591,故意的
neighbor,13590,鄰居
aboard,13582,在船上
sweat,13581,汗
justin,13578,賈斯廷
ghosts,13576,鬼
crimes,13566,犯罪
costs,13561,費用
deserves,13558,應受
dreaming,13557,有夢想的
bust,13552,半身像
teddy,13549,連衫襯褲
kong,13546,含錫礫石下的無
messages,13545,資訊
enjoying,13542,享有
afterwards,13540,然後
comfort,13536,舒適
mason,13518,泥瓦匠
surrender,13513,交出
gym,13513,+體育館
kitty,13499,小貓
crush,13497,壓碎
arranged,13475,安排的
suits,13469,西服
pee,13455,便士
stress,13446,壓力
cave,13446,洞
wing,13445,翅膀
jordan,13443,約旦
arrange,13442,安排
comrade,13438,同志
noble,13437,貴族
tricks,13428,技巧
betty,13426,貝蒂
launch,13420,下水
legend,13418,傳說
mix,13418,混合物
golf,13415,高爾夫球
fox,13409,狐狸
kissing,13398,接吻的
butter,13398,奶油
tax,13389,稅
gross,13387,總數
edward,13367,愛德華
texas,13351,德克薩斯
insist,13332,堅持
marcus,13314,馬庫斯
classic,13308,古典作品
selfish,13305,自私的
skull,13299,頭蓋骨
frankie,13299,弗蘭基
shown,13295,show的過去
bat,13294,蝙蝠
survived,13293,幸存
print,13293,列印
champion,13290,冠軍
bills,13286,賬單
therapy,13278,治療
lifetime,13272,一生
throughout,13270,到處
nathan,13261,南森
toward,13252,向
sauce,13249,醬油
experiment,13242,實驗
margaret,13236,瑪格利特
describe,13221,描述
ross,13220,羅絲
grass,13219,草
cheat,13204,欺騙
attend,13202,參加
homework,13202,家庭作業
lewis,13201,吊楔
betrayed,13199,對…不忠
servant,13198,僕人
cap,13198,蓋子
tyler,13196,泰勒
catherine,13179,輪圈外緣裝有倒
steel,13177,鋼
wipe,13177,擦拭
burns,13175,絡腮胡子
generation,13163,一代
cabin,13159,小屋
financial,13153,財政的
industry,13143,勤勞
bond,13131,捆綁物
sheep,13127,羊
scientists,13124,科學家
beaten,13120,被打敗了的
deck,13118,甲板
fans,13116,風扇
script,13108,手跡
brand,13107,商標
degree,13103,程度
painful,13100,痛苦的
coughing,13093,咳嗽
cats,13076,高級電視研究中
stephen,13069,斯蒂芬
influence,13066,影響力
fuel,13066,燃料
drawing,13056,圖畫
rabbit,13027,兔子
exercise,13015,行使
attractive,13008,吸引人的
touching,12992,動人的
virus,12984,病毒
realise,12977,實現
blessed,12960,神聖的
plain,12952,平原
rebecca,12950,麗貝卡
recent,12948,最近的
barbara,12947,芭芭拉
footsteps,12944,步距
removed,12931,離開的
pretending,12910,假裝
wasted,12909,浪費的
goodnight,12889,晚安
robot,12886,機械人
crystal,12885,水晶
confirm,12878,證實
lad,12876,青年
mile,12874,英裡
division,12873,分
scratch,12856,抓痕
reminds,12848,使想起
walks,12837,搭板
ending,12835,終止
russia,12828,俄國
contest,12826,競賽
valuable,12803,有價值的
distant,12801,遠的
dumped,12793,廢棄的
motion,12791,移動
centre,12782,中心
tina,12777,蒂娜
jeremy,12772,傑裡米
seal,12770,印章
standard,12762,標準
ellen,12762,埃倫
wore,12754,wear的過去
surrounded,12750,被…環繞著的
struck,12749,受罷工影響的
inform,12745,通知
gentle,12745,溫和的
status,12743,狀態
purse,12740,錢包
prints,12737,列印
players,12735,隊員
charged,12733,充滿強烈感情的
begging,12730,乞討
delivered,12713,業已交貨
kenny,12713,肯尼
buck,12711,元
nina,12708,尼娜
confirmed,12705,被證實的
confession,12702,承認
trigger,12698,觸發器
cells,12693,細胞
frankly,12691,坦白地
ali,12691,異步線路接口
exit,12688,出口
response,12684,反應
cancel,12681,取消
argument,12669,爭論
principal,12667,校長
turkey,12662,火雞
lucas,12659,盧卡斯
clinic,12658,診所
greetings,12651,問候
neighbors,12646,街坊鄰裡
vice,12641,惡習
toy,12634,玩具
hannah,12632,漢娜
everyday,12627,每天的
generous,12622,慷慨的
gain,12620,增益
holly,12610,冬青樹
enjoyed,12603,享有
jungle,12593,叢林
link,12591,環
smiling,12580,微笑的
mistress,12573,主婦
teams,12567,團隊
product,12560,產品
whispers,12549,低聲說
presents,12544,出品
identify,12538,識別
chip,12537,屑片
chffffff,12527,
carlos,12522,卡洛斯
vampire,12502,吸血鬼
routine,12497,常規
uses,12485,美國就業局
michelle,12482,米歇爾
underneath,12477,在下面
systems,12464,體製
waves,12451,波
tribe,12451,宗族
brad,12442,角釘
deputy,12440,副手
sophie,12437,索菲
equal,12433,對手
phones,12424,聽筒
ken,12419,視野範圍
reckon,12411,計算
related,12408,講述的
incredibly,12408,不能相信地
chill,12405,寒冷
spit,12399,唾液
tracks,12399,輪胎
oscar,12396,奧斯卡金像獎
makeup,12393,組成
bug,12385,錯誤
sounded,12385,聽起來
spirits,12381,情緒
nerve,12377,精神
divorced,12374,離婚的
`
};

const parsedEnDecks = {};
let activeEnDeckId = 'tw_junior';
let defaultEnWordPool = [];
let activeEnWordPool = [];

const BUILTIN_EN_GLOSS_CACHE = {};

function ensureEnGlossCache() {
  if (Object.keys(BUILTIN_EN_GLOSS_CACHE).length > 0) return;
  for (const raw of Object.values(EN_DECKS_RAW)) {
    for (const line of raw.split(/\r?\n/)) {
      const m = line.trim().match(/^([a-zA-Z]{2,14}),\d+(?:\.\d+)?,(.+)$/);
      if (m) {
        const w = m[1].toLowerCase();
        if (!BUILTIN_EN_GLOSS_CACHE[w]) BUILTIN_EN_GLOSS_CACHE[w] = m[2].trim();
      }
    }
  }
}

function buildEnWordPoolFromRaw(rawText, isCustom = false) {
  if (isCustom) ensureEnGlossCache();

  const items = [];
  const lines = rawText.split(/\r?\n/);

  let hasExplicitFreq = false;
  const wordStats = new Map(); // word -> { word, freqSum, explicitFreq, zh, order }
  let orderCounter = 0;

  const recordWord = (word, explicitFreq, zh) => {
    const w = word.toLowerCase();
    const existing = wordStats.get(w);
    if (existing) {
      existing.freqSum += 1;
      if (explicitFreq !== null && (existing.explicitFreq === null || explicitFreq > existing.explicitFreq)) {
        existing.explicitFreq = explicitFreq;
      }
      if (zh && !existing.zh) existing.zh = zh;
    } else {
      wordStats.set(w, {
        word: w,
        freqSum: 1,
        explicitFreq,
        zh: zh || (isCustom ? (BUILTIN_EN_GLOSS_CACHE[w] || '') : ''),
        order: orderCounter++
      });
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // 1. 3 欄格式：word,freq,zhGloss
    const fullMatch = trimmed.match(/^([a-zA-Z]{2,14})[,\t]+(\d+(?:\.\d+)?)[,\t]+(.+)$/);
    if (fullMatch) {
      hasExplicitFreq = true;
      recordWord(fullMatch[1], parseFloat(fullMatch[2]), fullMatch[3].trim());
      continue;
    }

    // 2. 2 欄格式（有詞頻）：word,freq
    const freqMatch = trimmed.match(/^([a-zA-Z]{2,14})[,\t\s]+(\d+(?:\.\d+)?)$/);
    if (freqMatch) {
      hasExplicitFreq = true;
      recordWord(freqMatch[1], parseFloat(freqMatch[2]), '');
      continue;
    }

    // 3. 2 欄格式（無詞頻，直接附翻譯）：word,蘋果  或  word 蘋果
    const glossMatch = trimmed.match(/^([a-zA-Z]{2,14})(?:[,\t]+|\s+)(.*[\u4e00-\u9fff].*)$/);
    if (glossMatch) {
      recordWord(glossMatch[1], null, glossMatch[2].trim());
      continue;
    }

    // 4. 純英文文章或單字清單（自動累計出現次數作為詞頻）
    const tokens = trimmed.match(/[a-zA-Z]{2,14}/g);
    if (tokens) {
      for (const tok of tokens) {
        recordWord(tok, null, '');
      }
    }
  }

  const list = Array.from(wordStats.values());
  if (hasExplicitFreq) {
    list.sort((a, b) => (b.explicitFreq || b.freqSum) - (a.explicitFreq || a.freqSum));
  } else {
    // 沒填詞頻時：依貼上文字中的出現次數排序；若每詞皆出現 1 次，則各詞權重均等為 1
    list.sort((a, b) => (b.freqSum - a.freqSum) || (a.order - b.order));
  }

  let rank = 1;
  for (const entry of list) {
    items.push({
      word: entry.word,
      rank,
      explicitFreq: entry.explicitFreq !== null ? entry.explicitFreq : entry.freqSum,
      zh: entry.zh || ''
    });
    rank++;
  }

  return items;
}

function buildCodeSymbolsPool(rawText) {
  const items = [];
  const lines = String(rawText || '').split(/\r?\n/);
  let rank = 1;
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const parts = trimmed.split('\t');
    const word = (parts[0] || '').trim();
    if (!word) continue;
    const zh = (parts[1] || '').trim();
    items.push({ word, rank, explicitFreq: Math.max(10, 500 - rank * 2), zh, isCode: true });
    rank++;
  }
  return items;
}

EN_DECKS_RAW.code_symbols = `
const	常數宣告
return	回傳值
function()	函式定義
()=>{}	箭頭函式
if(ok)	條件判斷
else{}	否則分支
for(i=0)	迴圈起始
while(1)	條件迴圈
arr[0]	陣列索引
obj.key	物件屬性
x+=1	累加指派
a===b	嚴格相等
a!==b	嚴格不等
a>=10	大於等於
a<=99	小於等於
a&&b	邏輯且
!flag	邏輯反相
key:val	鍵值對
"Hello!"	雙引號字串
'UTF-8'	單引號字串
print()	輸出函式
def_fn():	Python函式
import	匯入模組
export	匯出模組
async	非同步
await	等待結果
try{}	例外捕捉
catch(e)	錯誤處理
new_Map()	建立對照表
Math.PI	圓周率
JSON.parse	解析JSON
console.log	主控台輸出
<div>	區塊標籤
</div>	結束標籤
<a_href="">	超連結標籤
id="app"	元素編號
class="btn"	樣式類別
#include	標頭引入
/*note*/	區塊註解
//todo	單行註解
http://	網址協定
https://	加密協定
user@mail	電子郵件
192.168.1.1	IP位址
localhost:80	本機埠號
v2.4.1	版本編號
2026-12-15	日期格式
08:30:00	時間格式
100%	百分比
$49.99	價格金額
3.14159	圓周率數值
#2026	主題標籤
Q&A	問與答
Hello,	問候逗點
World!	驚嘆號
Yes?	疑問句
don't	縮寫撇號
it's	它是
(1+2)*3	四則運算
x/y=2	除法等式
2^8=256	次方運算
n%2==0	取餘數
a-b+c	加減算式
[1,2,3]	數字陣列
{a:1,b:2}	物件字面
fn(x,y)	雙參數呼叫
str.trim()	去除空白
list.map()	陣列映射
git_push	推送程式碼
npm_run	執行腳本
node_app.js	執行Node
--help	命令參數
-o_out.txt	輸出旗標
../src/	上層路徑
./index.html	目前路徑
C:/app/	磁碟路徑
404	找不到頁面
200_OK	請求成功
500_ERR	伺服器錯誤
API_KEY	環境變數
MAX_LEN=64	最大長度
is_valid	布林變數
user_id	使用者編號
email_ok	驗證通過
data[i]	索引存取
matrix[0][1]	二維陣列
sum+=n	總和累加
cnt--	計數遞減
idx++	索引遞增
a!=0	不等於零
x>0&&y>0	雙重條件
(a+b)/2	平均值
99.5%	高準確率
1,000	千分位數字
0xFF	十六進位
#0EA5E9	色碼
rgba(0,0,0)	色彩函式
width:100%	寬度屬性
margin:0	外距歸零
z-index:50	圖層順序
flex:1	彈性排版
@media	響應式查詢
SELECT_*	SQL查詢
WHERE_id=1	SQL條件
ORDER_BY	SQL排序
GROUP_BY	SQL分組
LIMIT_10	限制筆數
NULL	空值
TRUE	真值
FALSE	假值
NaN	非數值
Error!	錯誤提示
Warning:	警告標題
Info:	資訊標題
Done.	完成句點
Step_1:	步驟一
Step_2:	步驟二
Note:	備註事項
[OK]	狀態正常
[FAIL]	狀態失敗
`;

function selectEnDeck(deckId) {
  const id = EN_DECKS_RAW[deckId] ? deckId : 'tw_junior';
  activeEnDeckId = id;
  if (!parsedEnDecks[id]) {
    parsedEnDecks[id] = (id === 'code_symbols')
      ? buildCodeSymbolsPool(EN_DECKS_RAW[id])
      : buildEnWordPoolFromRaw(EN_DECKS_RAW[id]);
  }
  defaultEnWordPool = parsedEnDecks[id];
  activeEnWordPool = [...defaultEnWordPool];
}

function initEnWordCorpus(initialDeckId = 'tw_junior') {
  selectEnDeck(initialDeckId);
}
