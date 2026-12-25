/* kelime|puan|özellikler. etiket/birlestir.js üretir; düzeltmeler etiket/duzeltme.txt'ye yazılır. */
const SOZLUK = `
aslan|2|canli ses agir bagaj sivri
kaplan|2|canli ses agir bagaj orman sivri
ayı|2|canli ses agir bagaj orman beyaz sivri
kurt|2|canli ses bagaj orman sivri
tavşan|2|yumusak canli orman beyaz hediye
geyik|2|canli agir bagaj orman sivri
fil|2|canli ses agir bagaj sivri
zürafa|2|canli agir bagaj
maymun|2|canli ses bagaj orman
yılan|2|canli bagaj orman su ses sivri
timsah|2|canli su agir bagaj sivri
deve|2|canli agir bagaj pahali
eşek|2|canli ses agir bagaj orman
inek|2|yenir canli ses agir bagaj beyaz sivri
koyun|2|beyaz yumusak yenir canli ses bagaj
keçi|2|yenir canli ses beyaz sivri bagaj
zebra|3|canli agir bagaj
gergedan|3|canli sivri agir bagaj orman
penguen|2|canli su bagaj
yunus|2|canli su ses agir bagaj
balina|2|canli su ses agir bagaj
köpekbalığı|2|canli su sivri bagaj agir
ahtapot|2|yumusak canli su kirmizi
denizanası|3|yumusak canli su
denizyıldızı|3|canli su kirmizi sivri
midye|2|yenir canli su yumusak sivri
hamsi|2|yenir canli su
kurbağa|2|canli su ses yumusak orman
su samuru|3|yumusak canli su orman
flüt|3|ses metal kedi pahali kirilir hediye
gitar|2|ses pahali hediye elektrik kirilir dugun
piyano|2|ses agir pahali beyaz elektrik kirilir dugun bagaj hediye
davul|2|ses dugun yuvarlak metal bagaj sokak hediye
zurna|2|ses dugun
keman|2|ses pahali kirilir dugun hediye
saz|2|ses pahali metal kirilir dugun hediye
zil|2|ev ses metal yuvarlak elektrik dugun
düdük|2|cep ses kedi kirmizi metal
akordeon|3|ses pahali
radyo|2|ev ses elektrik kirilir kedi hediye
hoparlör|2|ev ses elektrik dugun pahali hediye
mikrofon|2|elektrik metal ses kirilir dugun
kamera|2|elektrik kirilir pahali hediye dugun
pilav|2|yenir mutfak ev komsu beyaz yumusak dugun
börek|2|yenir mutfak yuvarlak yumusak dugun ev
simit|2|yuvarlak yenir mutfak sokak yumusak kedi ev
poğaça|2|yumusak yenir mutfak yuvarlak ev
dondurma|2|yumusak yenir mutfak sokak beyaz hediye ev
kurabiye|2|yenir mutfak yuvarlak kirilir dugun kedi hediye ev
kek|2|yumusak yenir mutfak yuvarlak dugun kedi hediye ev
çorba|2|yenir mutfak ev komsu dugun bagaj
döner|2|yenir mutfak yumusak ev
lahmacun|2|yuvarlak yenir mutfak yumusak ev
mantı|2|yenir mutfak yumusak ev
muz|2|yumusak yenir mutfak ev
portakal|2|yuvarlak yenir mutfak yumusak kedi ev
mandalina|2|yuvarlak yenir cep mutfak yumusak kedi ev
armut|2|yenir mutfak ev
incir|2|yumusak yenir mutfak cep ev
ananas|2|yenir sivri mutfak ev
kavun|2|yuvarlak yenir mutfak ev
kestane|2|yenir cep sivri mutfak orman yuvarlak kedi sokak ev
fıstık|2|yenir cep mutfak dugun pahali ev
badem|2|yenir cep mutfak ev
mısır|2|yenir mutfak sokak ev
ıspanak|2|yenir canli mutfak ev
pırasa|2|yenir canli mutfak ev
brokoli|2|yenir canli mutfak ev
enginar|2|yenir canli mutfak sivri ev
patlıcan|2|yenir canli mutfak yumusak ev
kabak|2|yenir canli mutfak yuvarlak ev
marul|2|yenir canli mutfak yumusak ev
roka|2|yenir canli mutfak yumusak ev
zeytinyağı|2|yenir mutfak ev komsu bagaj pahali
tereyağı|2|yumusak yenir mutfak ev komsu pahali
sucuk|1|kirmizi yenir mutfak yumusak ev
turşu|2|yenir mutfak yuvarlak kirilir komsu bagaj kedi ev
bal|2|yenir mutfak ev komsu bagaj pahali orman hediye
tahin|2|yenir mutfak ev komsu beyaz
limonata|2|yenir mutfak dugun bagaj ev
gazoz|2|yenir mutfak bagaj ev
şalgam|2|yenir mutfak kirmizi bagaj ev
boza|2|yenir mutfak beyaz ev
salep|2|beyaz yenir mutfak sokak ev
rakı|2|yenir mutfak ev komsu beyaz kirilir dugun pahali hediye
bira|2|yenir mutfak kirilir dugun bagaj ev
gelinlik|2|beyaz giyilir dugun pahali yumusak komsu
damatlık|2|giyilir dugun pahali
duvak|2|beyaz giyilir dugun yumusak
takım elbise|3|ev giyilir dugun pahali komsu
davetiye|2|cep dugun kedi beyaz pahali
nikah şekeri|2|yenir cep dugun beyaz
düğün pastası|2|beyaz yumusak yenir dugun pahali yuvarlak
gelin|2|canli dugun ses sokak
damat|2|canli dugun ses sokak
konfeti|2|ucar dugun
havai fişek|2|ucar ses dugun bagaj
masa örtüsü|2|ev dugun yumusak mutfak hediye
mont|2|ev giyilir kirmizi hediye beyaz yumusak pahali
ceket|2|ev giyilir kirmizi yumusak dugun hediye
pantolon|2|ev giyilir kirmizi yumusak
etek|2|ev giyilir kirmizi yumusak
çizme|2|ev giyilir kirmizi
bot|2|ev giyilir kirmizi beyaz yumusak su
pijama|2|yumusak ev giyilir hediye
kemer|2|ev giyilir hediye cep pahali yuvarlak metal dugun
mayo|2|ev su giyilir yumusak
bikini|2|ev su giyilir yumusak
palto|2|ev giyilir kirmizi yumusak pahali
yelek|2|ev giyilir kirmizi yumusak hediye
atlet|2|ev giyilir beyaz yumusak
külot|2|ev giyilir beyaz yumusak
sutyen|2|ev giyilir beyaz yumusak hediye
taç|2|giyilir dugun yuvarlak metal pahali hediye
maske|2|giyilir beyaz
kask|2|giyilir beyaz yuvarlak sokak
peruk|2|giyilir yumusak dugun
diş fırçası|2|ev elektrik kedi
diş macunu|2|beyaz ev yumusak kedi cep
tarak|2|cep ev kedi hediye kirilir
makas|2|ev metal sivri komsu bagaj kedi kirmizi mutfak cep
tırnak makası|2|cep ev metal sivri kedi
jilet|2|cep ev metal sivri bagaj kedi
tıraş makinesi|2|ev ses elektrik
saç kurutma makinesi|2|ev ses elektrik pahali
ayna|2|ev kirilir hediye cep kedi
sabun|2|ev hediye cep komsu beyaz yumusak kedi
şampuan|2|ev komsu beyaz bagaj kedi
havlu|2|yumusak ev hediye beyaz
peçete|2|beyaz yumusak cep ev mutfak dugun kedi
tuvalet kağıdı|2|beyaz yumusak ev komsu
sünger|2|yumusak ev mutfak kedi
kova|2|ev komsu kirmizi metal
faraş|2|ev metal
paspas|2|ev yumusak
çamaşır suyu|2|ev bagaj
balta|2|metal sivri bagaj komsu orman
testere|2|metal sivri komsu bagaj ev ses elektrik
tornavida|1|ev metal sivri komsu kirmizi elektrik bagaj kedi cep
matkap|1|ev ses elektrik metal komsu sivri bagaj pahali
çekiç|1|ev metal komsu ses bagaj
çivi|2|cep ev metal sivri komsu kedi
vida|2|cep ev metal sivri komsu kedi
pense|2|ev metal komsu sivri bagaj
kürek|2|metal komsu su sivri bagaj
tırmık|2|metal sivri komsu bagaj
merdiven|1|metal komsu ev bagaj sokak
tabanca|2|ses metal bagaj dugun pahali
bomba|2|ses bagaj metal agir ucar
kılıç|2|metal sivri bagaj pahali
mızrak|3|sivri bagaj metal
ok|2|ucar sivri bagaj
zımba|2|ev metal kedi ses sivri komsu
ataş|2|cep ev metal kedi sivri
raptiye|2|cep ev metal sivri kedi
silgi|2|yumusak cep ev kedi kirmizi beyaz kayip
cetvel|2|ev kedi sivri kirilir
defter|2|ev kirmizi hediye kayip beyaz kedi cep
zarf|2|cep ev kedi kirmizi beyaz
pul|2|cep yuvarlak kedi pahali hediye
gazete|2|ev komsu kedi sokak
dergi|2|ev kedi
hesap makinesi|2|cep ev elektrik kedi kirilir komsu
klavye|2|ev elektrik beyaz ses kirilir dugun kedi
fare|1|ev elektrik sokak canli beyaz yumusak ses sivri kedi orman cep
tablet|2|ev hediye elektrik kirilir pahali kayip beyaz ses kedi
laptop|2|ev hediye elektrik kirilir pahali kayip beyaz ses metal kedi
telefon|1|cep ev ses hediye elektrik kirilir kedi pahali kayip kirmizi beyaz dugun
kulaklık|1|cep ev ses elektrik hediye pahali giyilir kayip beyaz kedi
şarj aleti|1|cep ev elektrik komsu kedi
pil|2|cep ev komsu yuvarlak metal kedi
ampul|2|ev elektrik kirilir komsu beyaz yuvarlak kedi
fener|2|ev elektrik kirmizi metal komsu kedi cep
mum|2|ev kedi kirmizi hediye cep komsu beyaz yumusak kirilir dugun
kibrit|2|cep ev bagaj komsu mutfak kedi
çakmak|1|cep ev metal kedi hediye pahali komsu kirmizi ses mutfak
sigara|2|cep beyaz komsu kedi sokak
puro|2|cep pahali hediye
tabla|2|ev metal mutfak komsu yuvarlak kedi
zar|2|cep ev kedi kirmizi beyaz hediye
tavla|2|ev hediye komsu kedi pahali
satranç|2|ev hediye kedi pahali
iskambil|2|cep ev kedi hediye
puzzle|2|ev hediye kedi
misket|2|yuvarlak cep ev kedi
topaç|2|cep ev ses kedi hediye
uçurtma|2|ev ucar sokak kirmizi yumusak sivri hediye kayip
balon|1|yuvarlak yumusak ev ucar kirmizi hediye sokak beyaz su ses dugun kedi kayip cep
top|1|yuvarlak ev kirmizi hediye beyaz yumusak su komsu kedi sokak kayip ucar
bebek|2|ev hediye kayip sokak canli yumusak ses dugun
oyuncak ayı|2|yumusak ev hediye beyaz kedi pahali kayip
salıncak|2|metal bagaj sokak
kaydırak|2|metal agir bagaj sokak
trambolin|2|yumusak metal agir bagaj
çadır|2|yumusak komsu orman
uyku tulumu|2|yumusak
sırt çantası|2|ev giyilir yumusak hediye kayip
bavul|2|ev kayip kirmizi komsu pahali hediye
pusula|2|cep kedi hediye pahali yuvarlak metal sivri
dürbün|2|pahali kirilir hediye
harita|2|cep
tekne|2|su agir pahali beyaz bagaj
yelkenli|2|su agir pahali beyaz
kano|2|su bagaj
can simidi|2|yuvarlak su giyilir
sörf tahtası|2|su bagaj
olta|2|su sivri metal bagaj
çapa|2|su metal sivri agir bagaj
denizaltı|2|su metal agir pahali
deniz kabuğu|2|su kirilir beyaz sivri kedi cep
çakıl|2|su beyaz orman cep
kum|2|yumusak su beyaz bagaj
taş|2|orman sokak beyaz su sivri cep
kaya|2|agir orman su sivri bagaj
yosun|2|yumusak canli su orman
dalga|2|su ses soyut
ada|2|su agir
buzdağı|2|beyaz su agir sivri
mantar|2|yumusak yenir canli mutfak orman ev komsu beyaz kirmizi pahali sokak
çam|2|canli sivri agir orman ev
meşe|2|canli agir orman
kozalak|2|orman kedi cep
palamut|2|orman kedi cep
yaprak|2|ucar orman kirmizi sokak yumusak canli cep
dal|2|orman sokak
kütük|2|agir orman bagaj
çimen|2|yumusak canli sokak orman
papatya|2|beyaz canli hediye yumusak orman sokak
menekşe|2|canli hediye orman
sümbül|2|canli hediye beyaz orman cep
nergis|2|canli hediye beyaz orman
orkide|2|ev canli hediye beyaz dugun kedi orman
kaktüs|2|ev canli hediye sivri kirmizi kedi
sarmaşık|2|canli orman
böğürtlen|2|yumusak yenir mutfak orman kirmizi yuvarlak sivri ev
ahududu|2|yumusak yenir mutfak orman kirmizi yuvarlak ev
ağaç|1|canli agir orman sokak kirmizi bagaj
fidan|2|canli orman hediye
tohum|2|canli orman cep
ay|2|yuvarlak beyaz agir sokak soyut
yıldız|2|beyaz sivri agir sokak hediye soyut
güneş|2|yuvarlak kirmizi agir sokak soyut
bulut|2|beyaz ucar sokak yumusak agir soyut
kar|2|beyaz yumusak sokak orman ucar
kar tanesi|2|beyaz ucar sivri
dolu|2|yuvarlak beyaz ses
yağmur|2|ses sokak su orman ucar
şimşek|2|beyaz ses sivri soyut
gök gürültüsü|2|ses soyut
rüzgar|2|ses soyut orman
sis|2|beyaz sokak su orman soyut
gökkuşağı|2|sokak soyut kirmizi
gölge|2|soyut orman sokak
ışık|2|soyut kirmizi elektrik dugun sokak
koku|2|soyut orman
şarkı|2|ses soyut dugun hediye
müzik|2|ses soyut dugun
melodi|2|ses soyut
fısıltı|2|ses soyut
kahkaha|2|ses soyut dugun
alkış|2|ses soyut dugun
çığlık|2|ses soyut
horlama|2|ses soyut
rüya|2|soyut kayip
kabus|2|soyut
sır|2|soyut kayip
yalan|2|soyut
dedikodu|2|soyut dugun sokak
söz|2|soyut kayip
fikir|2|soyut kayip
anı|2|soyut kayip
öfke|2|soyut
korku|2|soyut
kıskançlık|2|soyut dugun
utanç|2|soyut
hasret|2|soyut
sabır|2|soyut kayip
gurur|2|soyut kayip
merak|2|soyut kayip
tatil|2|soyut kayip pahali hediye
hafta sonu|2|soyut
uyku|2|soyut kayip
internet|1|soyut kayip ev komsu elektrik
şifre|2|soyut ev komsu kayip
para|1|cep ev hediye kayip pahali giyilir metal komsu yuvarlak dugun kedi
bozuk para|2|yuvarlak cep ev metal dugun kedi sokak
kredi kartı|2|cep ev kayip kedi
çek|2|cep
piyango bileti|2|cep hediye kayip
pasaport|2|cep ev kayip kirmizi kedi
ehliyet|2|cep ev kayip
diploma|2|ev kayip
madalya|2|yuvarlak ev giyilir metal hediye cep pahali kedi kayip
kupa|2|ev metal hediye kirmizi kedi kayip
elmas|2|cep hediye giyilir pahali kayip yuvarlak sivri kedi
inci|2|beyaz yuvarlak cep hediye giyilir pahali kayip su kedi
altın|1|cep ev hediye giyilir metal dugun pahali kayip kedi
gümüş|2|cep hediye metal pahali giyilir
bakır|2|ev metal mutfak
demir|2|metal
mıknatıs|2|ev metal kedi cep
kar küresi|2|yuvarlak ev hediye kirilir kedi
vazo|2|ev kirilir kedi kirmizi hediye beyaz pahali
biblo|2|ev kirilir kedi beyaz pahali hediye
bardak|1|ev kirilir mutfak kedi kirmizi komsu yuvarlak dugun pahali hediye
fincan|2|ev kirilir mutfak kedi komsu beyaz yuvarlak metal hediye
tabak|1|yuvarlak ev kirilir mutfak kedi kirmizi hediye komsu beyaz metal dugun pahali
sürahi|2|ev kirilir mutfak komsu beyaz kedi
kavanoz|2|ev kirilir mutfak yuvarlak kedi
şişe|2|ev kirilir mutfak sivri kedi
termos|2|ev metal mutfak hediye komsu kedi
matara|2|ev metal hediye
çaydanlık|1|ev metal mutfak komsu ses elektrik kirilir hediye
demlik|2|ev metal mutfak kirilir kedi
cezve|2|ev metal mutfak komsu kedi hediye
tava|1|yuvarlak ev metal mutfak komsu
tencere|1|ev metal mutfak hediye komsu yuvarlak
düdüklü tencere|2|ev ses metal mutfak komsu yuvarlak
tepsi|2|ev metal mutfak komsu yuvarlak dugun kedi hediye
kepçe|2|ev metal mutfak sokak komsu
süzgeç|2|ev metal mutfak komsu yuvarlak
rende|1|ev metal sivri mutfak komsu
bıçak|1|ev metal sivri mutfak bagaj komsu dugun kedi pahali hediye
çatal|1|ev metal sivri mutfak kedi komsu dugun
kaşık|1|ev metal mutfak kedi komsu dugun cep
tost makinesi|2|ev elektrik metal mutfak komsu ses hediye
blender|2|ev ses elektrik mutfak komsu sivri kedi hediye
mikrodalga|2|ev elektrik mutfak ses
buzdolabı|1|beyaz ev ses elektrik metal agir mutfak bagaj pahali
fırın|2|ev elektrik metal mutfak sokak beyaz ses agir bagaj
ocak|2|ev elektrik metal mutfak agir
bulaşık makinesi|2|beyaz ev ses elektrik metal mutfak agir bagaj
süpürge|1|ev ses elektrik komsu mutfak pahali hediye
ütü|2|ev elektrik metal komsu pahali hediye
vantilatör|2|ev ses elektrik
klima|2|beyaz ev ses elektrik metal bagaj pahali
soba|2|ev metal ses elektrik agir bagaj
televizyon|1|ev ses elektrik kirilir pahali bagaj hediye
kumanda|2|ev elektrik kedi kayip kirilir cep
saat|1|yuvarlak ev hediye giyilir elektrik pahali kirmizi cep metal kayip ses kirilir mutfak kedi
çalar saat|2|yuvarlak ev ses elektrik kedi metal kirilir hediye
kum saati|2|ev kirilir kedi hediye
ney|2|ses kirilir
ip|2|ev kirmizi beyaz yumusak komsu kedi cep
düğme|2|yuvarlak cep ev kirmizi metal kedi giyilir
fermuar|2|ev metal
iğne|2|cep ev metal sivri komsu kedi
iplik|2|ev komsu beyaz yumusak kedi cep
yün|2|yumusak ev beyaz kedi
tığ|2|cep ev metal kedi sivri
battaniye|2|yumusak ev kirmizi hediye komsu beyaz elektrik
yorgan|2|yumusak ev beyaz komsu
çarşaf|2|beyaz yumusak ev
kırlent|2|yumusak ev kirmizi hediye
minder|2|yumusak ev kirmizi yuvarlak komsu hediye
kilim|2|ev yumusak pahali
akvaryum|2|ev kirilir elektrik bagaj pahali hediye
kafes|2|ev metal kedi
tasma|2|ev kedi
kemik|2|ev mutfak kedi beyaz sivri orman
semender|2|canli orman
papağan|2|ev canli ucar ses orman pahali sokak sivri hediye kayip
muhabbet kuşu|2|ev canli ucar ses sokak hediye kayip
hamster|2|yumusak cep ev canli kedi beyaz ses hediye kayip
civciv|2|yumusak cep canli ses kedi hediye
ördek|2|yenir canli ucar su ses sokak beyaz yumusak
kaz|2|yenir canli ucar su ses sokak beyaz yumusak
kuğu|2|beyaz canli ucar su sokak
flamingo|2|canli su sokak ucar
leylek|2|canli ucar ses sokak beyaz su sivri orman
kartal|2|canli ucar orman sokak sivri
atmaca|2|canli ucar orman sokak sivri
baykuş|2|canli ucar ses orman sokak
yarasa|2|canli ucar ses sokak orman
arı|1|canli ucar ses sivri sokak orman
kelebek|1|canli ucar sokak beyaz yumusak orman cep
uğur böceği|2|kirmizi yuvarlak canli ucar sokak orman cep
ateş böceği|2|canli ucar orman sokak
çekirge|2|canli ucar sokak ses orman
akrep|2|canli sivri kirmizi bagaj orman
örümcek|2|ev canli orman sokak
salyangoz|2|yumusak canli orman sokak kirilir cep
kene|2|canli orman
bit|2|canli
traktör|2|ses metal agir pahali sokak kirmizi bagaj
tank|2|ses metal agir pahali bagaj sokak
vinç|2|ses metal agir pahali sokak
kamyon|2|ses metal agir pahali sokak kirmizi bagaj
otobüs|1|ses metal agir pahali sokak kirmizi elektrik dugun bagaj
tren|2|ses metal agir pahali kirmizi sokak elektrik bagaj
metro|1|ses elektrik metal agir pahali sokak kirmizi
uçak|1|ucar ses metal agir pahali kirmizi sokak beyaz bagaj
helikopter|2|ucar ses metal agir pahali sokak
roket|2|ucar ses metal sivri agir pahali
planör|2|ucar metal agir
paraşüt|2|ucar giyilir
zeplin|2|ucar ses metal agir pahali
drone|2|ucar ses elektrik pahali sokak hediye
bisiklet|2|metal pahali sokak kirmizi hediye ses elektrik komsu bagaj kayip
motosiklet|2|ses metal agir pahali sokak kirmizi elektrik bagaj
scooter|2|ses metal sokak elektrik bagaj
kaykay|2|sokak bagaj pahali hediye
paten|2|giyilir metal sokak hediye
bebek arabası|2|ev metal pahali sokak yumusak komsu
alışveriş arabası|2|metal
tekerlek|2|yuvarlak metal sokak
lastik|2|yuvarlak yumusak sokak
trafik lambası|1|elektrik metal sokak agir
tabela|2|metal sokak kirmizi elektrik
bank|2|sokak metal
çeşme|2|su sokak ses agir
heykel|2|agir pahali sokak metal kirilir bagaj
köprü|1|su agir sokak metal
bina|1|agir sokak beyaz pahali
minare|2|sivri agir sokak beyaz
diş|2|beyaz sivri kayip kirilir cep
göz|2|yuvarlak kirmizi yumusak kayip
burun|2|yumusak kirmizi kayip
kulak|2|yumusak kayip
dudak|2|kirmizi yumusak
saç|2|yumusak kirmizi kayip beyaz
sakal|2|yumusak beyaz
bıyık|2|yumusak beyaz
kalp|1|kirmizi yumusak kayip
beyin|2|yumusak
tırnak|2|sivri kirilir kirmizi
kan|1|kirmizi
gül|1|kirmizi canli hediye sivri beyaz yumusak dugun
bayrak|1|kirmizi sokak dugun
itfaiye|2|kirmizi ses metal agir pahali sokak
araba|1|kirmizi ses metal agir pahali sokak hediye kayip beyaz elektrik komsu dugun bagaj
ruj|1|kirmizi cep ev hediye kedi pahali kirilir dugun
oje|2|kirmizi cep ev hediye kirilir kedi dugun
karanfil|2|kirmizi canli hediye beyaz orman
lale|2|kirmizi canli beyaz yuvarlak hediye
gelincik|2|kirmizi canli orman
yakut|3|kirmizi cep hediye kedi pahali
mercan|3|kirmizi canli su pahali
ateş|1|kirmizi soyut orman ses
alev|2|kirmizi soyut
kiremit|2|kirmizi ev kirilir
tuğla|2|kirmizi kirilir bagaj
şarap|1|kirmizi yenir ev hediye kedi pahali dugun bagaj
trafik ışığı|2|elektrik metal sokak kirmizi
elbise|2|ev giyilir pahali kirmizi hediye beyaz yumusak komsu dugun
kravat|2|ev hediye giyilir kirmizi cep pahali yumusak komsu dugun
ayakkabı|1|ev giyilir pahali sokak kirmizi hediye beyaz yumusak dugun
kazak|1|yumusak ev hediye giyilir kirmizi beyaz
halı|1|yumusak ev kirmizi bagaj pahali hediye
gün batımı|3|kirmizi soyut
mars|3|kirmizi yuvarlak agir soyut
yanak|2|kirmizi yumusak
kalem|1|cep ev kedi kirmizi hediye pahali kayip komsu metal sivri kirilir
çanta|1|ev hediye giyilir pahali kirmizi kayip yumusak dugun
şemsiye|2|ev metal sivri sokak kirmizi hediye kayip komsu
kına|2|kirmizi ev dugun
kurdele|2|ev giyilir kedi kirmizi yumusak dugun
şapka|2|ev giyilir kirmizi hediye beyaz yumusak pahali
gözlük|1|ev giyilir kirilir kedi kirmizi hediye cep pahali metal kayip yuvarlak
eldiven|2|yumusak cep ev giyilir kedi kirmizi hediye pahali kayip beyaz
çorap|2|yumusak ev giyilir kirmizi hediye cep beyaz kedi
atkı|2|yumusak ev giyilir kirmizi hediye beyaz kayip
perde|1|yumusak ev kirmizi beyaz pahali
koltuk|1|yumusak ev agir kirmizi bagaj pahali
boya|2|ev kirmizi
mühür|3|cep ev kirmizi yuvarlak kedi
dil|2|yumusak yenir soyut kirmizi
bere|2|yumusak ev giyilir kirmizi beyaz kedi cep
gömlek|1|yumusak ev giyilir kirmizi hediye beyaz dugun
tişört|2|yumusak ev giyilir kirmizi hediye beyaz
pelerin|2|ev giyilir kirmizi pahali
tır|2|ses metal agir pahali sokak kirmizi bagaj
yılbaşı topu|3|yuvarlak ev kirilir kedi kirmizi
mürekkep|3|ev kirmizi
masa|2|ev agir kirmizi komsu beyaz mutfak dugun bagaj pahali
kapı|1|ev kirmizi beyaz ses metal agir bagaj
sandalye|1|ev kirmizi komsu beyaz metal mutfak dugun bagaj pahali
çiçek|1|ev canli hediye kirmizi sokak beyaz yumusak dugun kedi orman cep
yastık|2|yumusak ev kirmizi hediye beyaz komsu
kitap|1|ev hediye kedi kirmizi kayip komsu pahali
kutu|2|cep ev kedi kirmizi
lamba|2|ev elektrik kedi kirmizi sokak beyaz metal kirilir
motor|2|ses metal agir kirmizi sokak elektrik
terlik|2|ev giyilir kirmizi hediye yumusak
valiz|2|ev kirmizi hediye kayip
cüzdan|1|cep ev hediye kedi kayip kirmizi pahali
kart|2|cep ev kedi kirmizi hediye
kumaş|2|yumusak ev kirmizi
sivilce|3|kirmizi yuvarlak
yara|2|kirmizi
gökyüzü|2|kirmizi
yangın tüpü|3|kirmizi ev metal bagaj
noel baba|2|kirmizi
tramvay|1|ses elektrik metal agir pahali sokak kirmizi
bant|2|cep ev kedi kirmizi komsu
yelken|3|yumusak su kirmizi beyaz ses
kan damlası|2|kirmizi
biber|1|kirmizi yenir ev mutfak komsu
pul biber|2|kirmizi yenir ev mutfak komsu
salça|1|kirmizi yenir ev mutfak komsu
et|1|kirmizi yenir ev mutfak yumusak dugun pahali
ciğer|2|kirmizi yumusak yenir ev mutfak
çilek|1|kirmizi yumusak yenir cep mutfak orman ev
pastırma|2|kirmizi yenir ev mutfak
sosis|2|kirmizi yenir ev mutfak yumusak
salam|2|kirmizi yenir ev mutfak yumusak
ketçap|2|kirmizi yenir ev mutfak komsu
fasulye|2|yenir ev mutfak kirmizi komsu beyaz
barbunya|2|kirmizi yenir ev mutfak
ıstakoz|3|kirmizi yenir canli su pahali sivri
karides|3|kirmizi yenir canli su
yengeç|3|yenir canli su sivri kirmizi
somon|2|kirmizi yenir canli su
jelibon|2|yumusak yenir cep ev kirmizi
reçel|2|kirmizi yenir ev mutfak komsu kedi
çiğ köfte|2|kirmizi yumusak yenir ev mutfak
lokum|2|yumusak yenir ev kirmizi hediye komsu mutfak beyaz
isot|3|kirmizi yenir ev mutfak
sumak|3|kirmizi yenir ev mutfak
acuka|3|kirmizi yenir ev mutfak
kapya|2|kirmizi yenir ev mutfak
pestil|2|yumusak yenir ev kirmizi
jöle|2|yumusak yenir ev kirmizi
kıyma|2|kirmizi yumusak yenir ev mutfak
kırmızı biber|2|kirmizi yenir ev mutfak komsu
kırmızı et|2|kirmizi yenir ev mutfak
domates|1|kirmizi yuvarlak yumusak yenir cep mutfak ev komsu kedi
karpuz|1|kirmizi yuvarlak yenir mutfak kirilir ev
turp|1|kirmizi beyaz yenir cep mutfak yuvarlak ev komsu
pancar|2|kirmizi yuvarlak yenir mutfak ev
lahana|2|beyaz yuvarlak yenir mutfak kirmizi ev
soğan|1|yuvarlak yenir cep mutfak kirmizi ev komsu beyaz
mercimek|2|kirmizi yenir ev mutfak yuvarlak komsu
şeker|1|beyaz yenir ev mutfak komsu kirmizi yuvarlak hediye cep dugun
lolipop|2|yuvarlak yenir cep ev kirmizi hediye kedi
üzüm|1|yuvarlak yenir mutfak kirmizi yumusak ev
havyar|3|kirmizi yenir pahali yuvarlak
elma şekeri|2|kirmizi yuvarlak yenir cep sokak
frenk üzümü|3|kirmizi yuvarlak yenir
bonibon|2|yuvarlak yenir cep ev kirmizi mutfak kedi
çeri domates|2|kirmizi yuvarlak yumusak yenir cep mutfak ev
pizza|2|yuvarlak yenir ev mutfak kirmizi
macaron|2|yuvarlak yumusak yenir cep ev kirmizi kirilir
köfte|2|yuvarlak yumusak yenir ev mutfak kirmizi
kırmızı soğan|2|kirmizi yuvarlak yenir cep mutfak ev
kırmızı lahana|2|kirmizi yuvarlak yenir mutfak ev
pasta|1|yuvarlak yumusak yenir ev dugun kirmizi hediye beyaz
kiraz|1|kirmizi yuvarlak yenir cep mutfak yumusak orman ev
vişne|1|kirmizi yuvarlak yenir cep mutfak ev
elma|1|kirmizi yuvarlak yenir cep mutfak ev komsu kedi
nar|1|kirmizi yuvarlak yenir mutfak ev
erik|2|kirmizi yuvarlak yenir cep mutfak yumusak orman ev
alıç|3|kirmizi yuvarlak yenir cep orman
hurma|2|yumusak yenir cep kirmizi yuvarlak
liçi|3|kirmizi yuvarlak yenir cep
kızılcık|2|kirmizi yuvarlak yenir cep orman
şeftali|2|kirmizi yuvarlak yumusak yenir cep mutfak ev
nektarin|2|kirmizi yuvarlak yenir cep mutfak ev
hünnap|3|yenir cep kirmizi yuvarlak orman
kocayemiş|3|kirmizi yuvarlak yenir cep orman
kuşburnu|2|kirmizi yenir cep orman yuvarlak
greyfurt|2|yuvarlak yenir mutfak kirmizi ev
kan portakalı|3|kirmizi yuvarlak yenir mutfak ev
kayısı|2|yumusak yenir cep mutfak kirmizi yuvarlak ev
dut|2|yumusak yenir kirmizi yuvarlak orman
tablo|2|ev pahali hediye kirilir
oyuncak|1|ev hediye kedi kayip ses elektrik kirilir komsu pahali cep
saksı|3|ev kirilir kedi hediye
bilgisayar|2|ev ses elektrik kedi pahali hediye beyaz
kahve makinesi|2|ev ses elektrik metal mutfak hediye komsu pahali
fincan takımı|2|ev hediye kirilir mutfak pahali
hırka|2|yumusak ev giyilir hediye beyaz
ev|2|agir pahali sokak hediye kayip beyaz bagaj
kedi|1|yumusak ev canli ses sokak hediye kayip beyaz sivri pahali
köpek|1|yumusak ev canli ses sokak hediye kayip beyaz sivri pahali
albüm|2|ev hediye kedi kayip
ajanda|2|cep ev hediye kedi
çerçeve|2|ev hediye kirilir kedi
lego|2|ev hediye kedi
pelüş|2|yumusak ev hediye kedi beyaz
ayıcık|2|yumusak ev hediye kedi beyaz
bornoz|2|yumusak ev giyilir hediye beyaz
buket|2|ev hediye dugun beyaz
baklava|2|yenir ev hediye yumusak dugun
şal|2|yumusak ev hediye giyilir beyaz dugun pahali
eşarp|2|yumusak ev hediye giyilir pahali
mendil|2|yumusak cep ev hediye dugun kedi
sakız|3|yumusak cep ev hediye yuvarlak mutfak kedi
magnet|3|cep ev hediye kedi mutfak
fotoğraf|2|cep ev hediye kayip dugun kedi
mektup|3|cep ev kedi hediye kayip
kartpostal|3|cep ev kedi hediye
bardak altlığı|2|yuvarlak ev mutfak kedi hediye cep
krem|2|yumusak cep ev hediye kedi beyaz pahali
parfüm|1|cep ev hediye kirilir kedi pahali dugun
bilet|2|cep ev hediye kedi pahali kayip
çakı|3|cep ev hediye metal sivri bagaj kedi pahali
flaş bellek|3|cep ev hediye elektrik kedi pahali
çikolata|2|yenir cep ev hediye pahali komsu mutfak beyaz yumusak kedi
tespih|2|cep ev hediye kedi pahali kayip
hediye çeki|2|cep ev hediye kedi pahali
tabaka|3|cep ev hediye kedi pahali
kartvizitlik|3|cep ev hediye kedi pahali
pipo|3|cep ev hediye kedi pahali
powerbank|2|cep ev hediye elektrik kedi pahali
hediye kartı|2|cep ev hediye kedi pahali
dolma kalem|2|cep ev hediye kedi pahali metal sivri
güneş gözlüğü|2|ev giyilir kirilir kedi hediye cep pahali
papyon|2|ev giyilir dugun hediye cep pahali yumusak
fular|3|yumusak ev hediye giyilir cep pahali
pırlanta|2|cep hediye kedi pahali giyilir
boncuk|2|yuvarlak cep ev kedi hediye pahali giyilir
nazar boncuğu|2|yuvarlak cep ev hediye kirilir kedi pahali giyilir
lens|3|yuvarlak cep ev giyilir kedi hediye pahali
airpods|2|beyaz cep ev ses hediye giyilir elektrik kedi pahali kayip
nazarlık|2|yuvarlak cep ev hediye kirilir kedi pahali giyilir
yüzük|1|yuvarlak cep ev hediye giyilir metal dugun kedi pahali kayip
kolye|1|cep ev hediye giyilir metal kedi pahali kayip yuvarlak dugun
küpe|1|cep ev hediye giyilir metal kedi pahali kayip yuvarlak sivri dugun
bilezik|1|yuvarlak cep ev hediye giyilir metal dugun kedi pahali kayip kirilir
künye|2|cep ev giyilir metal kedi hediye pahali yuvarlak
broş|3|cep ev hediye giyilir metal kedi pahali sivri dugun kayip
zincir|2|cep ev metal kedi hediye pahali giyilir
madalyon|3|yuvarlak cep ev giyilir metal kedi hediye pahali
kol düğmesi|3|cep ev hediye giyilir metal kedi pahali
rozet|2|yuvarlak cep ev giyilir metal kedi hediye pahali sivri
bileklik|2|yuvarlak cep ev hediye giyilir kedi pahali metal
halhal|3|yuvarlak cep ev hediye giyilir metal kedi pahali
piercing|3|cep ev giyilir metal sivri kedi hediye pahali
kravat iğnesi|3|cep ev hediye giyilir metal sivri kedi pahali
toka|2|cep ev giyilir kedi hediye pahali metal
nişan yüzüğü|2|yuvarlak cep ev hediye giyilir metal dugun kedi pahali kayip
alyans|2|yuvarlak cep ev giyilir metal dugun kedi kayip hediye pahali
hızma|3|yuvarlak cep ev giyilir metal kedi hediye pahali
kelepçe|3|giyilir metal hediye cep pahali bagaj
gerdanlık|3|cep ev hediye giyilir metal dugun kedi pahali kayip
tektaş|2|yuvarlak cep ev hediye giyilir metal dugun kedi pahali kayip
kol saati|2|yuvarlak ev ses hediye giyilir elektrik metal kedi pahali cep kirilir kayip
köstekli saat|3|yuvarlak cep ev ses hediye metal kedi pahali giyilir elektrik kirilir kayip
çeyrek altın|2|yuvarlak cep ev hediye giyilir metal dugun kedi pahali kayip
çelik kolye|2|cep ev hediye giyilir metal kedi pahali
anahtarlık|1|cep ev hediye kedi pahali metal kayip
akıllı saat|2|yuvarlak ev ses hediye giyilir elektrik metal kedi pahali cep kirilir kayip
halka|2|yuvarlak cep ev kedi hediye pahali giyilir metal
yaka iğnesi|3|cep ev hediye giyilir metal sivri kedi pahali
kemer tokası|3|cep ev giyilir metal kedi hediye pahali
anahtar|1|cep ev metal kedi kayip komsu sivri
kimlik|1|cep ev kedi kayip
arkadaş|1|canli kayip dugun ses
sevgili|1|canli kayip dugun ses
anne|1|canli kayip ses dugun
baba|1|canli kayip ses dugun
dost|2|canli kayip dugun
eş|2|canli kayip dugun
çocuk|1|canli kayip sokak ev ses dugun
kardeş|2|canli kayip ses dugun
evlat|2|canli kayip
dede|2|canli kayip ses dugun
nine|2|canli kayip ses dugun
aile|2|kayip dugun canli
abonelik|2|soyut kayip
sigorta|3|soyut kayip pahali
veri|2|soyut kayip
üyelik|3|soyut kayip
elektrik|2|soyut kayip
eğlence|2|soyut kayip dugun
konfor|2|soyut kayip
kredi|3|soyut kayip
indirim|2|soyut kayip
lüks|2|soyut kayip
dosya|2|kayip soyut
sağlık|1|soyut kayip
gençlik|1|soyut kayip
hafıza|1|soyut kayip
bellek|2|soyut kayip
masumiyet|3|soyut kayip
iştah|2|soyut kayip
denge|1|soyut kayip
yetenek|2|soyut kayip
form|2|soyut kayip
heves|1|soyut kayip
çocukluk|1|soyut kayip
maç|1|soyut kayip
dava|2|soyut kayip
oyun|1|soyut kayip
seçim|2|soyut kayip
yarış|2|soyut kayip
bahis|2|soyut kayip
irade|2|soyut kayip
karizma|3|soyut kayip
kariyer|2|soyut kayip
görme|2|soyut kayip
işitme|2|soyut kayip
bağışıklık|2|soyut kayip
iddia|2|soyut kayip
güzellik|1|soyut kayip
haysiyet|3|soyut kayip
hayal|2|soyut kayip
şöhret|2|soyut kayip
vicdan|2|soyut kayip
inanç|2|soyut kayip
iman|2|soyut kayip
gelecek|2|soyut kayip
bilinç|2|soyut kayip
şampiyonluk|2|soyut kayip
final|2|soyut kayip
savaş|2|soyut kayip ses
çekicilik|3|soyut kayip
namus|3|soyut kayip
şevk|3|soyut kayip
karakter|2|soyut kayip
kişilik|2|soyut kayip
hatıra|2|soyut kayip
sevgi|1|soyut kayip
güven|1|soyut kayip
umut|1|soyut kayip dugun
zaman|1|soyut kayip hediye
özgürlük|2|soyut kayip
huzur|2|soyut kayip
şans|1|soyut kayip
cesaret|2|soyut kayip
neşe|2|soyut kayip dugun
ilham|3|soyut kayip
saygı|1|soyut kayip
destek|2|soyut kayip
moral|2|soyut kayip
mutluluk|1|soyut kayip dugun
aşk|1|soyut kayip dugun
ilgi|2|soyut kayip
şefkat|2|soyut kayip
değer|2|soyut kayip
öncelik|3|soyut kayip
fırsat|2|soyut kayip
vakit|2|soyut kayip
enerji|1|soyut kayip dugun
dostluk|2|soyut kayip
arkadaşlık|2|soyut kayip
sadakat|2|soyut kayip
güç|2|soyut kayip
hak|2|soyut kayip
yetki|3|soyut kayip
özgüven|2|soyut kayip
motivasyon|2|soyut kayip
itimat|3|soyut kayip
ümit|2|soyut kayip
can|2|soyut kayip
hayat|2|soyut kayip
ömür|2|soyut kayip
unvan|3|soyut kayip
puan|2|soyut kayip
sıra|2|soyut kayip
gönül|2|soyut kayip
teselli|3|soyut kayip
keyif|2|soyut kayip
akıl|2|soyut kayip
bağımsızlık|2|soyut kayip
sevinç|2|soyut kayip dugun
heyecan|2|soyut kayip dugun
güvence|3|soyut kayip
itibar|2|soyut kayip
onur|2|soyut kayip
hoşgörü|3|soyut kayip
hürriyet|3|soyut kayip
coşku|3|soyut kayip dugun
tutku|3|soyut kayip
barış|2|soyut kayip
mutlu son|2|soyut kayip
huzurlu uyku|2|soyut kayip
güç birliği|2|soyut kayip
ruh|2|soyut kayip
iş|1|soyut kayip
şeref|3|soyut kayip
merhamet|2|soyut kayip
vefa|3|soyut kayip
dürüstlük|2|soyut kayip
anlayış|2|soyut kayip
bilgi|2|soyut kayip
emek|2|soyut kayip
oy|3|soyut kayip
selam|3|soyut kayip
gülümseme|3|soyut kayip
dikkat|2|soyut kayip
duygu|2|soyut kayip
kaldırım|2|sokak
park|1|sokak
durak|1|sokak
apartman|1|sokak pahali beyaz agir
cami|1|sokak beyaz ses agir
market|1|sokak agir
eczane|2|sokak
banka|2|sokak agir
hastane|2|sokak beyaz agir
okul|2|sokak ses agir
kafe|2|sokak pahali
kule|2|sokak agir
meydan|2|sokak
stadyum|2|sokak agir pahali
müze|2|sokak agir pahali
sinema|2|sokak agir
otel|2|sokak pahali agir
gökdelen|2|sokak agir pahali
direk|2|sokak metal agir
çöp kutusu|2|sokak ev metal beyaz agir mutfak
sokak|1|sokak
cadde|1|sokak
yol|2|sokak
mağaza|2|sokak agir
dükkan|2|sokak agir
kilise|2|sokak agir
kütüphane|2|sokak agir
havaalanı|2|sokak
otopark|2|sokak
büfe|2|sokak
reklam panosu|3|sokak elektrik agir
kavşak|2|sokak
üst geçit|2|sokak agir
gar|2|sokak
istasyon|2|sokak agir
avm|2|sokak agir pahali
restoran|2|sokak pahali agir
lokanta|2|sokak pahali
berber|2|sokak
rögar|3|sokak metal yuvarlak
tünel|2|sokak agir
plaza|2|sokak agir pahali
belediye|2|sokak agir
karakol|2|sokak agir
saat kulesi|2|sokak ses agir
billboard|2|sokak elektrik agir
elektrik direği|2|sokak metal agir
taksi|1|sokak agir metal ses
dolmuş|1|sokak agir metal ses beyaz
minibüs|2|sokak agir metal ses beyaz
vapur|1|su agir metal ses beyaz
ambulans|2|sokak agir metal ses beyaz
asansör|2|elektrik metal agir ses
yürüyen merdiven|3|elektrik metal agir ses sokak
kamyonet|2|sokak agir metal ses pahali
polis arabası|2|sokak agir metal ses
teleferik|2|elektrik metal agir ucar sokak
dönme dolap|3|elektrik metal agir yuvarlak sokak ses bagaj
gemi|2|su agir metal ses pahali beyaz bagaj
feribot|2|su agir metal ses beyaz
çöp kamyonu|2|sokak agir metal ses
fayton|3|sokak agir
metrobüs|2|sokak agir metal ses elektrik
poşet|2|ev cep yumusak kedi sokak beyaz su mutfak ucar
insan|1|canli sokak ses dugun
sıçan|2|canli ev sokak ses sivri orman
polis|1|canli sokak ses
turist|2|canli sokak su
yaya|2|canli sokak
şoför|2|canli sokak ses
simitçi|3|canli sokak ses
esnaf|2|canli sokak
öğrenci|2|canli sokak
işçi|2|canli sokak
karınca|2|canli ev orman sokak cep
kertenkele|2|canli orman sokak
sincap|3|canli orman sokak
at|2|canli agir sokak ses beyaz bagaj pahali
kirpi|3|canli orman sokak sivri bagaj
kaplumbağa|2|canli orman sokak su
garson|2|canli sokak ses dugun
dilenci|2|canli sokak
seyyar satıcı|2|canli sokak ses
kurye|2|canli sokak
zabıta|3|canli sokak
solucan|2|canli orman yumusak sokak
balık|2|canli su yenir yumusak mutfak kedi pahali ev
doktor|2|canli sokak ses
hırsız|2|canli sokak
öğretmen|2|canli sokak ses dugun
kadın|2|canli sokak ses dugun
erkek|2|canli sokak ses dugun
adam|2|canli sokak ses dugun
yolcu|2|canli sokak su
çöpçü|2|canli sokak
sokak kedisi|2|canli sokak yumusak ses beyaz sivri
sokak köpeği|2|canli sokak yumusak ses beyaz
tilki|2|canli orman sokak sivri
tavuk|2|canli ses yenir sokak beyaz yumusak mutfak dugun kedi ev
tavus kuşu|3|canli ses sokak
horoz|2|canli ses sokak beyaz sivri dugun
hindi|3|canli ses yenir sokak
güvercin|1|canli sokak ses ucar beyaz yumusak orman
martı|1|canli su sokak ucar ses beyaz sivri
karga|1|canli orman sokak ucar ses sivri
serçe|1|canli orman sokak ucar ses
sinek|1|canli ev sokak ucar ses orman
sivrisinek|1|canli ev sokak ucar ses su sivri orman
kumru|2|canli sokak ucar ses orman
saksağan|3|canli orman sokak ucar ses
kırlangıç|2|canli sokak ucar ses orman
sığırcık|3|canli orman sokak ucar ses
ebabil|3|canli sokak ucar ses orman
şahin|2|canli orman sokak ucar ses sivri
güve|2|canli ev orman ucar sokak
yusufçuk|3|canli su ucar sokak orman
hamam böceği|3|canli ev sokak ucar
kuş|1|canli orman sokak ucar ses su
karasinek|2|canli ev sokak ucar ses
karabatak|3|canli su ucar sokak ses
kerkenez|3|canli ucar sokak sivri orman
kızılgerdan|3|canli orman sokak ucar ses
bülbül|2|canli orman ucar ses sokak
eşek arısı|2|canli orman sokak ucar ses sivri
yaban arısı|2|canli orman sokak ucar ses sivri
bal arısı|2|canli orman sokak ucar ses sivri
baştankara|3|canli orman sokak ucar ses
ispinoz|3|canli orman sokak ucar ses
ağaçkakan|3|canli orman ucar ses sokak sivri
alakarga|3|canli orman sokak ucar ses
doğan|2|canli orman ucar sokak sivri
pelikan|3|canli su ucar sokak beyaz ses
kanarya|2|canli ev ucar ses sokak
yeşil papağan|3|canli sokak ucar ses orman
karatavuk|3|canli orman sokak ucar ses
böcek|2|canli ev orman sokak ucar
at sineği|2|canli sokak ucar ses orman
gece kelebeği|3|canli orman sokak ucar
turna|3|canli su ucar ses sokak orman
bıldırcın|3|canli ucar yenir sokak orman
florya|3|canli orman sokak ucar ses
saka|3|canli orman sokak ucar ses
keklik|3|canli ucar yenir sokak orman
akbaba|3|canli ucar sokak sivri orman
kuzgun|3|canli orman sokak ucar ses
guguk kuşu|3|canli orman ucar ses sokak
sinek kuşu|3|canli orman ucar ses sokak
yatak|1|ev yumusak agir bagaj pahali
dolap|1|ev agir beyaz metal mutfak bagaj
çamaşır makinesi|1|ev elektrik metal agir ses beyaz bagaj
pencere|1|ev kirilir beyaz
avize|2|ev elektrik kirilir metal dugun pahali hediye
klozet|2|ev kirilir beyaz bagaj
lavabo|2|ev kirilir beyaz mutfak
duvar|2|ev beyaz agir bagaj
küvet|2|ev beyaz agir bagaj
duş|2|ev
kombi|2|ev elektrik metal ses beyaz pahali
kanepe|2|ev yumusak agir bagaj
gardırop|2|ev agir bagaj
kalorifer|2|ev metal agir
balkon|2|ev agir
priz|3|ev elektrik beyaz
radyatör|2|ev metal elektrik
musluk|2|ev metal mutfak ses
parke|3|ev
modem|2|ev elektrik beyaz kedi
kitaplık|2|ev agir
çekyat|2|ev yumusak agir bagaj
tavan|2|ev beyaz
oda|2|ev
banyo|2|ev
elektrikli süpürge|2|ev elektrik ses komsu bagaj pahali
deterjan|2|ev mutfak komsu
yapıştırıcı|2|ev cep kedi komsu
wifi şifresi|3|soyut komsu ev
uzatma kablosu|2|ev elektrik komsu
tabure|2|ev komsu yuvarlak mutfak
ütü masası|2|ev komsu bagaj
pompa|3|ev komsu
kek kalıbı|3|ev mutfak metal kedi komsu
mikser|2|ev mutfak elektrik ses komsu
oklava|3|ev mutfak kedi komsu
borcam|3|ev mutfak kirilir kedi komsu
kevgir|3|ev mutfak metal kedi komsu
kase|2|ev mutfak yuvarlak kirilir kedi komsu beyaz
merdane|3|ev mutfak kedi komsu metal
spatula|3|ev mutfak kedi komsu metal
terazi|3|ev mutfak kedi komsu elektrik metal
çırpıcı|2|ev mutfak metal kedi komsu
konserve açacağı|3|ev mutfak metal kedi komsu cep
tirbuşon|3|ev mutfak metal kedi sivri komsu
pişirme kağıdı|2|ev mutfak komsu
folyo|2|ev mutfak metal komsu
streç film|3|ev mutfak komsu
semaver|3|ev mutfak metal komsu ses pahali hediye
huni|3|ev mutfak kedi komsu metal
saklama kabı|2|ev mutfak kedi komsu
robot|2|ev mutfak elektrik ses komsu metal pahali
çay|1|kirmizi yenir ev mutfak komsu kedi pahali hediye
kahve|1|yenir ev mutfak komsu kedi pahali hediye
yağ|1|yenir ev mutfak komsu bagaj
limon|1|yuvarlak yenir ev mutfak komsu cep kedi
karabiber|2|yenir ev mutfak komsu
maya|2|yenir ev mutfak komsu yumusak
ekmek|1|yumusak yenir ev mutfak komsu kedi
maydanoz|1|yenir ev mutfak komsu canli
nane|2|yenir ev mutfak komsu canli
patates|1|yenir ev mutfak cep komsu yuvarlak
bulgur|2|yenir ev mutfak komsu
makarna|2|yenir ev mutfak komsu beyaz yumusak kedi
sirke|2|yenir ev mutfak komsu bagaj
su|1|su yenir ev mutfak komsu dugun bagaj orman sokak
kakao|2|yenir ev mutfak komsu
kekik|3|yenir ev mutfak komsu orman
kimyon|3|yenir ev mutfak komsu
havuç|2|yenir ev mutfak cep komsu
ceviz|2|yuvarlak yenir ev mutfak cep komsu kirilir kedi orman
zeytin|2|yenir ev mutfak komsu yuvarlak kedi cep
dereotu|2|yenir ev mutfak komsu
baharat|2|yenir ev mutfak komsu
bisküvi|2|yenir ev mutfak cep komsu kirilir
kola|2|yenir ev mutfak komsu dugun bagaj
fındık|2|yenir ev mutfak cep komsu yuvarlak dugun kedi orman
salatalık|2|yenir ev mutfak cep komsu
nohut|2|yenir ev mutfak komsu yuvarlak
margarin|2|yumusak yenir ev mutfak komsu
defne yaprağı|3|ev mutfak komsu yenir orman
tarçın|3|yenir ev mutfak komsu
mısır unu|2|yenir ev mutfak komsu
esmer şeker|2|yenir ev mutfak komsu
sıvı yağ|2|yenir ev mutfak komsu bagaj
kaşar peyniri|2|yenir ev mutfak komsu yumusak pahali
helva|2|yumusak yenir ev mutfak komsu beyaz
pekmez|2|yenir ev mutfak komsu
tuz|1|beyaz yenir ev mutfak komsu kedi
süt|1|beyaz yenir ev mutfak komsu bagaj kedi
pirinç|2|beyaz yenir ev mutfak komsu
yoğurt|1|beyaz yumusak yenir ev mutfak komsu kedi
yumurta|1|yenir ev mutfak cep kirilir komsu beyaz yuvarlak kedi
nişasta|3|beyaz yenir ev mutfak komsu
karbonat|3|beyaz yenir ev mutfak komsu
peynir|1|yenir ev mutfak komsu beyaz yumusak kedi
sarımsak|1|beyaz yenir ev mutfak cep komsu
buz|3|yenir ev mutfak komsu beyaz kirilir
krema|2|beyaz yumusak yenir ev mutfak komsu
kaymak|3|beyaz yumusak yenir ev mutfak komsu kedi
ayran|2|beyaz yenir ev mutfak komsu dugun bagaj
irmik|2|yenir ev mutfak komsu beyaz
labne|3|beyaz yumusak yenir ev mutfak komsu
pudra şekeri|3|beyaz yenir ev mutfak komsu
kuru fasulye|2|beyaz yenir ev mutfak komsu
hindistan cevizi|3|yuvarlak yenir ev mutfak komsu beyaz
lor|3|beyaz yumusak yenir ev mutfak komsu
kabartma tozu|2|beyaz yenir ev mutfak komsu
vanilya|2|yenir ev mutfak komsu beyaz
mayonez|2|yenir ev mutfak komsu beyaz
toz şeker|2|beyaz yenir ev mutfak komsu
küp şeker|2|beyaz yenir ev mutfak cep komsu kirilir
beyaz peynir|2|beyaz yenir ev mutfak komsu yumusak
kefir|2|beyaz yenir ev mutfak komsu
susam|3|yenir ev mutfak komsu beyaz
karnabahar|2|beyaz yenir ev mutfak komsu
yufka|2|yenir ev mutfak komsu beyaz yumusak
süzme yoğurt|2|beyaz yumusak yenir ev mutfak komsu
krem peynir|2|beyaz yumusak yenir ev mutfak komsu
çökelek|3|beyaz yumusak yenir ev mutfak komsu
kesme şeker|2|beyaz yenir ev mutfak cep komsu
pirinç unu|3|beyaz yenir ev mutfak komsu
süt tozu|3|beyaz yenir ev mutfak komsu
un|1|beyaz yumusak yenir ev mutfak komsu
kuzu|2|beyaz yumusak yenir canli ses bagaj
kağıt|1|beyaz yumusak cep ev kedi komsu sokak
bezelye|2|yuvarlak yenir cep ev mutfak
balkabağı|3|yuvarlak yenir mutfak ev
pamuk|2|beyaz yumusak cep ev kedi komsu
tüy|3|beyaz yumusak cep ucar kedi orman sokak
diken|3|sivri orman canli
kurşun kalem|2|cep ev sivri kirilir kedi komsu hediye
ilaç|1|beyaz yuvarlak yenir cep ev komsu kedi pahali
avokado|3|yumusak yenir ev mutfak cep
salata|2|yumusak yenir ev mutfak dugun
toprak|2|yumusak orman sokak
safran|3|kirmizi yenir cep ev mutfak pahali komsu hediye
kuruyemiş|2|yenir ev mutfak dugun komsu
halay|3|soyut dugun
konvoy|3|ses dugun sokak agir
gözyaşı|3|dugun soyut
okey|3|ev kedi komsu ses
viski|3|yenir ev pahali hediye kirilir
robot süpürge|3|yuvarlak ev ses elektrik hediye pahali beyaz
`;
if (typeof module !== "undefined") module.exports = SOZLUK;
