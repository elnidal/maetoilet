/* kelime|puan|özellikler. etiket/birlestir.js üretir; düzeltmeler etiket/duzeltme.txt'ye yazılır. */
const SOZLUK = `
aslan|2|canli ses agir bagaj sivri ayakli
kaplan|2|canli ses agir bagaj orman sivri yuzer ayakli
ayı|2|canli ses agir bagaj orman beyaz sivri yuzer ayakli
kurt|2|canli ses bagaj orman sivri ayakli
tavşan|2|yumusak canli orman beyaz hediye ayakli
geyik|2|canli agir bagaj orman sivri yuzer ayakli
fil|2|canli ses agir bagaj sivri yuzer ayakli
zürafa|2|canli agir bagaj ayakli
maymun|2|canli ses bagaj orman ayakli
yılan|2|canli bagaj orman su ses sivri yuzer
timsah|2|canli su agir bagaj sivri yuzer ayakli
deve|2|canli agir bagaj pahali koku ayakli
eşek|2|canli ses agir bagaj orman koku ayakli
inek|2|yenir canli ses agir bagaj beyaz sivri koku ayakli
koyun|2|beyaz yumusak yenir canli ses bagaj koku ayakli
keçi|2|yenir canli ses beyaz sivri bagaj koku ayakli
zebra|3|canli agir bagaj ayakli
gergedan|3|canli sivri agir bagaj orman ayakli
penguen|2|canli su bagaj yuzer ayakli
yunus|2|canli su ses agir bagaj yuzer
balina|2|canli su ses agir bagaj yuzer
köpekbalığı|2|canli su sivri bagaj agir yuzer
ahtapot|2|yumusak canli su kirmizi ayakli
denizanası|3|yumusak canli su yuzer
denizyıldızı|3|canli su kirmizi sivri
midye|2|yenir canli su yumusak sivri koku kap acilir
hamsi|2|yenir canli su koku yuzer
kurbağa|2|canli su ses yumusak orman yuzer ayakli
su samuru|3|yumusak canli su orman yuzer ayakli
flüt|3|ses metal kedi pahali kirilir hediye yanar yuzer
gitar|2|ses pahali hediye elektrik kirilir dugun yanar yuzer
piyano|2|ses agir pahali beyaz elektrik kirilir dugun bagaj hediye yanar ayakli
davul|2|ses dugun yuvarlak metal bagaj sokak hediye yuzer
zurna|2|ses dugun
keman|2|ses pahali kirilir dugun hediye yanar yuzer
saz|2|ses pahali metal kirilir dugun hediye yanar yuzer
zil|2|ev ses metal yuvarlak elektrik dugun acilir
düdük|2|cep ses kedi kirmizi metal
akordeon|3|ses pahali acilir
radyo|2|ev ses elektrik kirilir kedi hediye yeni kap acilir
hoparlör|2|ev ses elektrik dugun pahali hediye yeni
mikrofon|2|elektrik metal ses kirilir dugun
kamera|2|elektrik kirilir pahali hediye dugun acilir
pilav|2|yenir mutfak ev komsu beyaz yumusak dugun biter koku
börek|2|yenir mutfak yuvarlak yumusak dugun biter koku kap ev
simit|2|yuvarlak yenir mutfak sokak yumusak kedi biter koku yuzer ev
poğaça|2|yumusak yenir mutfak yuvarlak biter koku ev
dondurma|2|yumusak yenir mutfak sokak beyaz hediye biter koku ev
kurabiye|2|yenir mutfak yuvarlak kirilir dugun kedi hediye biter koku ev
kek|2|yumusak yenir mutfak yuvarlak dugun kedi hediye biter koku ev
çorba|2|yenir mutfak ev komsu dugun bagaj biter koku
döner|2|yenir mutfak yumusak biter koku ev
lahmacun|2|yuvarlak yenir mutfak yumusak biter koku ev
mantı|2|yenir mutfak yumusak biter koku kap ev
muz|2|yumusak yenir mutfak biter koku yuzer ev
portakal|2|yuvarlak yenir mutfak yumusak kedi biter koku yuzer ev
mandalina|2|yuvarlak yenir cep mutfak yumusak kedi biter koku yuzer ev
armut|2|yenir mutfak biter koku yuzer ev
incir|2|yumusak yenir mutfak cep biter koku ev
ananas|2|yenir sivri mutfak biter koku yeni ev
kavun|2|yuvarlak yenir mutfak biter koku yuzer ev
kestane|2|yenir cep sivri mutfak orman yuvarlak kedi sokak biter koku yanar yuzer ev
fıstık|2|yenir cep mutfak dugun pahali biter koku ev
badem|2|yenir cep mutfak biter ev
mısır|2|yenir mutfak sokak biter koku yuzer ev
ıspanak|2|yenir canli mutfak ayakli ev
pırasa|2|yenir canli mutfak ayakli ev
brokoli|2|yenir canli mutfak ayakli ev
enginar|2|yenir canli mutfak sivri yuzer ayakli ev
patlıcan|2|yenir canli mutfak yumusak yuzer ayakli ev
kabak|2|yenir canli mutfak yuvarlak yuzer ayakli ev
marul|2|yenir canli mutfak yumusak ayakli ev
roka|2|yenir canli mutfak yumusak ayakli ev
zeytinyağı|2|yenir mutfak ev komsu bagaj pahali biter koku yuzer
tereyağı|2|yumusak yenir mutfak ev komsu pahali biter koku yuzer
sucuk|1|kirmizi yenir mutfak yumusak biter koku ev
turşu|2|yenir mutfak yuvarlak kirilir komsu bagaj kedi biter koku ev
bal|2|yenir mutfak ev komsu bagaj pahali orman hediye biter koku
tahin|2|yenir mutfak ev komsu beyaz biter koku
limonata|2|yenir mutfak dugun bagaj biter koku ev
gazoz|2|yenir mutfak bagaj biter koku ev
şalgam|2|yenir mutfak kirmizi bagaj biter koku ev
boza|2|yenir mutfak beyaz biter koku ev
salep|2|beyaz yenir mutfak sokak biter koku ev
rakı|2|yenir mutfak ev komsu beyaz kirilir dugun pahali hediye biter koku
bira|2|yenir mutfak kirilir dugun bagaj biter koku ev
gelinlik|2|beyaz giyilir dugun pahali yumusak komsu yanar
damatlık|2|giyilir dugun pahali yanar
duvak|2|beyaz giyilir dugun yumusak yanar
takım elbise|3|ev giyilir dugun pahali komsu yanar
davetiye|2|cep dugun kedi beyaz pahali yanar
nikah şekeri|2|yenir cep dugun beyaz biter koku
düğün pastası|2|beyaz yumusak yenir dugun pahali yuvarlak biter koku
gelin|2|canli dugun ses sokak ayakli
damat|2|canli dugun ses sokak ayakli
konfeti|2|ucar dugun biter yanar yuzer
havai fişek|2|ucar ses dugun bagaj biter
masa örtüsü|2|ev dugun yumusak mutfak hediye yanar
mont|2|ev giyilir kirmizi hediye beyaz yumusak pahali yanar kap acilir
ceket|2|ev giyilir kirmizi yumusak dugun hediye yanar kap acilir
pantolon|2|ev giyilir kirmizi yumusak yanar kap acilir
etek|2|ev giyilir kirmizi yumusak yanar
çizme|2|ev giyilir kirmizi yanar kap
bot|2|ev giyilir kirmizi beyaz yumusak su yanar kap
pijama|2|yumusak ev giyilir hediye yanar
kemer|2|ev giyilir hediye cep pahali yuvarlak metal dugun yanar acilir
mayo|2|ev su giyilir yumusak yanar
bikini|2|ev su giyilir yumusak yanar yeni
palto|2|ev giyilir kirmizi yumusak pahali yanar kap
yelek|2|ev giyilir kirmizi yumusak hediye yanar kap acilir
atlet|2|ev giyilir beyaz yumusak yanar
külot|2|ev giyilir beyaz yumusak yanar
sutyen|2|ev giyilir beyaz yumusak hediye yanar
taç|2|giyilir dugun yuvarlak metal pahali hediye
maske|2|giyilir beyaz yanar
kask|2|giyilir beyaz yuvarlak sokak yuzer
peruk|2|giyilir yumusak dugun
diş fırçası|2|ev elektrik kedi yuzer
diş macunu|2|beyaz ev yumusak kedi cep biter koku acilir
tarak|2|cep ev kedi hediye kirilir yanar yuzer
makas|2|ev metal sivri komsu bagaj kedi kirmizi mutfak cep acilir
tırnak makası|2|cep ev metal sivri kedi acilir
jilet|2|cep ev metal sivri bagaj kedi biter
tıraş makinesi|2|ev ses elektrik yeni acilir
saç kurutma makinesi|2|ev ses elektrik pahali yeni acilir
ayna|2|ev kirilir hediye cep kedi
sabun|2|ev hediye cep komsu beyaz yumusak kedi biter koku yuzer
şampuan|2|ev komsu beyaz bagaj kedi biter koku yeni
havlu|2|yumusak ev hediye beyaz yanar
peçete|2|beyaz yumusak cep ev mutfak dugun kedi biter yanar yuzer
tuvalet kağıdı|2|beyaz yumusak ev komsu biter koku yanar yeni
sünger|2|yumusak ev mutfak kedi biter yanar yuzer
kova|2|ev komsu kirmizi metal yuzer kap
faraş|2|ev metal yuzer kap
paspas|2|ev yumusak yanar
çamaşır suyu|2|ev bagaj biter koku
balta|2|metal sivri bagaj komsu orman yanar
testere|2|metal sivri komsu bagaj ev ses elektrik
tornavida|1|ev metal sivri komsu kirmizi elektrik bagaj kedi cep
matkap|1|ev ses elektrik metal komsu sivri bagaj pahali acilir
çekiç|1|ev metal komsu ses bagaj
çivi|2|cep ev metal sivri komsu kedi
vida|2|cep ev metal sivri komsu kedi
pense|2|ev metal komsu sivri bagaj acilir
kürek|2|metal komsu su sivri bagaj yanar
tırmık|2|metal sivri komsu bagaj yanar
merdiven|1|metal komsu ev bagaj sokak yanar yuzer ayakli acilir
tabanca|2|ses metal bagaj dugun pahali
bomba|2|ses bagaj metal agir ucar
kılıç|2|metal sivri bagaj pahali
mızrak|3|sivri bagaj metal
ok|2|ucar sivri bagaj
zımba|2|ev metal kedi ses sivri komsu biter yeni kap
ataş|2|cep ev metal kedi sivri
raptiye|2|cep ev metal sivri kedi
silgi|2|yumusak cep ev kedi kirmizi beyaz kayip biter
cetvel|2|ev kedi sivri kirilir yanar yuzer
defter|2|ev kirmizi hediye kayip beyaz kedi cep biter yanar kap acilir
zarf|2|cep ev kedi kirmizi beyaz biter yanar kap acilir
pul|2|cep yuvarlak kedi pahali hediye biter koku yanar
gazete|2|ev komsu kedi sokak yanar yuzer acilir
dergi|2|ev kedi yanar acilir
hesap makinesi|2|cep ev elektrik kedi kirilir komsu yeni
klavye|2|ev elektrik beyaz ses kirilir dugun kedi yeni
fare|1|ev elektrik sokak canli beyaz yumusak ses sivri kedi orman cep yuzer yeni ayakli
tablet|2|ev hediye elektrik kirilir pahali kayip beyaz ses kedi yeni acilir
laptop|2|ev hediye elektrik kirilir pahali kayip beyaz ses metal kedi yeni acilir
telefon|1|cep ev ses hediye elektrik kirilir kedi pahali kayip kirmizi beyaz dugun yeni acilir
kulaklık|1|cep ev ses elektrik hediye pahali giyilir kayip beyaz kedi yeni acilir
şarj aleti|1|cep ev elektrik komsu kedi yeni
pil|2|cep ev komsu yuvarlak metal kedi biter
ampul|2|ev elektrik kirilir komsu beyaz yuvarlak kedi biter yuzer
fener|2|ev elektrik kirmizi metal komsu kedi cep kap acilir
mum|2|ev kedi kirmizi hediye cep komsu beyaz yumusak kirilir dugun biter koku yanar yuzer
kibrit|2|cep ev bagaj komsu mutfak kedi biter koku yanar yuzer
çakmak|1|cep ev metal kedi hediye pahali komsu kirmizi ses mutfak biter yuzer yeni acilir
sigara|2|cep beyaz komsu kedi sokak biter koku yanar
puro|2|cep pahali hediye biter koku yanar
tabla|2|ev metal mutfak komsu yuvarlak kedi kap
zar|2|cep ev kedi kirmizi beyaz hediye yuzer
tavla|2|ev hediye komsu kedi pahali yanar yuzer acilir
satranç|2|ev hediye kedi pahali yanar yuzer
iskambil|2|cep ev kedi hediye yanar
puzzle|2|ev hediye kedi yanar yuzer
misket|2|yuvarlak cep ev kedi
topaç|2|cep ev ses kedi hediye yanar yuzer
uçurtma|2|ev ucar sokak kirmizi yumusak sivri hediye kayip yanar
balon|1|yuvarlak yumusak ev ucar kirmizi hediye sokak beyaz su ses dugun kedi kayip cep yuzer kap
top|1|yuvarlak ev kirmizi hediye beyaz yumusak su komsu kedi sokak kayip ucar yanar yuzer
bebek|2|ev hediye kayip sokak canli yumusak ses dugun koku yuzer ayakli
oyuncak ayı|2|yumusak ev hediye beyaz kedi pahali kayip yanar yuzer ayakli
salıncak|2|metal bagaj sokak yanar ayakli
kaydırak|2|metal agir bagaj sokak
trambolin|2|yumusak metal agir bagaj yeni ayakli
çadır|2|yumusak komsu orman yanar kap acilir
uyku tulumu|2|yumusak yanar yeni kap
sırt çantası|2|ev giyilir yumusak hediye kayip yanar kap acilir
bavul|2|ev kayip kirmizi komsu pahali hediye yanar kap acilir
pusula|2|cep kedi hediye pahali yuvarlak metal sivri
dürbün|2|pahali kirilir hediye
harita|2|cep yanar
tekne|2|su agir pahali beyaz bagaj yanar yuzer kap
yelkenli|2|su agir pahali beyaz yuzer
kano|2|su bagaj yanar yuzer
can simidi|2|yuvarlak su giyilir yuzer
sörf tahtası|2|su bagaj yuzer yeni
olta|2|su sivri metal bagaj
çapa|2|su metal sivri agir bagaj
denizaltı|2|su metal agir pahali yuzer
deniz kabuğu|2|su kirilir beyaz sivri kedi cep
çakıl|2|su beyaz orman cep
kum|2|yumusak su beyaz bagaj
taş|2|orman sokak beyaz su sivri cep
kaya|2|agir orman su sivri bagaj
yosun|2|yumusak canli su orman koku yuzer
dalga|2|su ses soyut
ada|2|su agir
buzdağı|2|beyaz su agir sivri yuzer
mantar|2|yumusak yenir canli mutfak orman ev komsu beyaz kirmizi pahali sokak
çam|2|canli sivri agir orman ev koku yanar yuzer
meşe|2|canli agir orman yanar yuzer
kozalak|2|orman kedi cep koku yanar yuzer
palamut|2|orman kedi cep yanar yuzer
yaprak|2|ucar orman kirmizi sokak yumusak canli cep yanar yuzer
dal|2|orman sokak yanar yuzer
kütük|2|agir orman bagaj koku yanar yuzer
çimen|2|yumusak canli sokak orman koku yanar yuzer
papatya|2|beyaz canli hediye yumusak orman sokak koku yanar yuzer acilir
menekşe|2|canli hediye orman koku yanar
sümbül|2|canli hediye beyaz orman cep koku
nergis|2|canli hediye beyaz orman koku
orkide|2|ev canli hediye beyaz dugun kedi orman acilir
kaktüs|2|ev canli hediye sivri kirmizi kedi
sarmaşık|2|canli orman yanar
böğürtlen|2|yumusak yenir mutfak orman kirmizi yuvarlak sivri biter koku yuzer ev
ahududu|2|yumusak yenir mutfak orman kirmizi yuvarlak biter koku yuzer ev
ağaç|1|canli agir orman sokak kirmizi bagaj koku yanar yuzer
fidan|2|canli orman hediye
tohum|2|canli orman cep ayakli
ay|2|yuvarlak beyaz agir sokak soyut
yıldız|2|beyaz sivri agir sokak hediye soyut
güneş|2|yuvarlak kirmizi agir sokak soyut
bulut|2|beyaz ucar sokak yumusak agir soyut
kar|2|beyaz yumusak sokak orman ucar
kar tanesi|2|beyaz ucar sivri
dolu|2|yuvarlak beyaz ses
yağmur|2|ses sokak su orman ucar koku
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
sabır|2|soyut kayip biter
gurur|2|soyut kayip
merak|2|soyut kayip biter
tatil|2|soyut kayip pahali hediye biter
hafta sonu|2|soyut biter
uyku|2|soyut kayip biter
internet|1|soyut kayip ev komsu elektrik biter yeni acilir
şifre|2|soyut ev komsu kayip yeni
para|1|cep ev hediye kayip pahali giyilir metal komsu yuvarlak dugun kedi biter yanar
bozuk para|2|yuvarlak cep ev metal dugun kedi sokak biter
kredi kartı|2|cep ev kayip kedi biter yeni
çek|2|cep
piyango bileti|2|cep hediye kayip yanar
pasaport|2|cep ev kayip kirmizi kedi
ehliyet|2|cep ev kayip
diploma|2|ev kayip yanar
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
vazo|2|ev kirilir kedi kirmizi hediye beyaz pahali kap
biblo|2|ev kirilir kedi beyaz pahali hediye
bardak|1|ev kirilir mutfak kedi kirmizi komsu yuvarlak dugun pahali hediye kap
fincan|2|ev kirilir mutfak kedi komsu beyaz yuvarlak metal hediye kap
tabak|1|yuvarlak ev kirilir mutfak kedi kirmizi hediye komsu beyaz metal dugun pahali kap
sürahi|2|ev kirilir mutfak komsu beyaz kedi kap
kavanoz|2|ev kirilir mutfak yuvarlak kedi kap acilir
şişe|2|ev kirilir mutfak sivri kedi yuzer kap acilir
termos|2|ev metal mutfak hediye komsu kedi yuzer kap acilir
matara|2|ev metal hediye yuzer kap acilir
çaydanlık|1|ev metal mutfak komsu ses elektrik kirilir hediye kap
demlik|2|ev metal mutfak kirilir kedi kap
cezve|2|ev metal mutfak komsu kedi hediye kap
tava|1|yuvarlak ev metal mutfak komsu kap
tencere|1|ev metal mutfak hediye komsu yuvarlak kap acilir
düdüklü tencere|2|ev ses metal mutfak komsu yuvarlak kap acilir
tepsi|2|ev metal mutfak komsu yuvarlak dugun kedi hediye kap
kepçe|2|ev metal mutfak sokak komsu kap
süzgeç|2|ev metal mutfak komsu yuvarlak kap
rende|1|ev metal sivri mutfak komsu
bıçak|1|ev metal sivri mutfak bagaj komsu dugun kedi pahali hediye
çatal|1|ev metal sivri mutfak kedi komsu dugun
kaşık|1|ev metal mutfak kedi komsu dugun cep kap
tost makinesi|2|ev elektrik metal mutfak komsu ses hediye yeni kap acilir
blender|2|ev ses elektrik mutfak komsu sivri kedi hediye yeni kap acilir
mikrodalga|2|ev elektrik mutfak ses yeni kap acilir
buzdolabı|1|beyaz ev ses elektrik metal agir mutfak bagaj pahali yeni kap acilir
fırın|2|ev elektrik metal mutfak sokak beyaz ses agir bagaj koku ayakli kap acilir
ocak|2|ev elektrik metal mutfak agir acilir
bulaşık makinesi|2|beyaz ev ses elektrik metal mutfak agir bagaj yeni kap acilir
süpürge|1|ev ses elektrik komsu mutfak pahali hediye yanar yuzer kap acilir
ütü|2|ev elektrik metal komsu pahali hediye
vantilatör|2|ev ses elektrik ayakli acilir
klima|2|beyaz ev ses elektrik metal bagaj pahali yeni acilir
soba|2|ev metal ses elektrik agir bagaj
televizyon|1|ev ses elektrik kirilir pahali bagaj hediye yeni acilir
kumanda|2|ev elektrik kedi kayip kirilir cep yeni kap
saat|1|yuvarlak ev hediye giyilir elektrik pahali kirmizi cep metal kayip ses kirilir mutfak kedi
çalar saat|2|yuvarlak ev ses elektrik kedi metal kirilir hediye
kum saati|2|ev kirilir kedi hediye
ney|2|ses kirilir yanar yuzer
ip|2|ev kirmizi beyaz yumusak komsu kedi cep biter yanar
düğme|2|yuvarlak cep ev kirmizi metal kedi giyilir acilir
fermuar|2|ev metal acilir
iğne|2|cep ev metal sivri komsu kedi
iplik|2|ev komsu beyaz yumusak kedi cep biter yanar
yün|2|yumusak ev beyaz kedi biter yanar
tığ|2|cep ev metal kedi sivri
battaniye|2|yumusak ev kirmizi hediye komsu beyaz elektrik yanar
yorgan|2|yumusak ev beyaz komsu yanar
çarşaf|2|beyaz yumusak ev yanar
kırlent|2|yumusak ev kirmizi hediye yanar
minder|2|yumusak ev kirmizi yuvarlak komsu hediye yanar kap
kilim|2|ev yumusak pahali yanar
akvaryum|2|ev kirilir elektrik bagaj pahali hediye kap
kafes|2|ev metal kedi kap acilir
tasma|2|ev kedi
kemik|2|ev mutfak kedi beyaz sivri orman koku
semender|2|canli orman ayakli
papağan|2|ev canli ucar ses orman pahali sokak sivri hediye kayip ayakli
muhabbet kuşu|2|ev canli ucar ses sokak hediye kayip ayakli
hamster|2|yumusak cep ev canli kedi beyaz ses hediye kayip ayakli
civciv|2|yumusak cep canli ses kedi hediye ayakli
ördek|2|yenir canli ucar su ses sokak beyaz yumusak yuzer ayakli
kaz|2|yenir canli ucar su ses sokak beyaz yumusak koku yuzer ayakli
kuğu|2|beyaz canli ucar su sokak yuzer ayakli
flamingo|2|canli su sokak ucar ayakli
leylek|2|canli ucar ses sokak beyaz su sivri orman ayakli
kartal|2|canli ucar orman sokak sivri ayakli
atmaca|2|canli ucar orman sokak sivri ayakli
baykuş|2|canli ucar ses orman sokak ayakli
yarasa|2|canli ucar ses sokak orman ayakli
arı|1|canli ucar ses sivri sokak orman ayakli
kelebek|1|canli ucar sokak beyaz yumusak orman cep yuzer ayakli
uğur böceği|2|kirmizi yuvarlak canli ucar sokak orman cep yuzer ayakli
ateş böceği|2|canli ucar orman sokak ayakli
çekirge|2|canli ucar sokak ses orman ayakli
akrep|2|canli sivri kirmizi bagaj orman ayakli
örümcek|2|ev canli orman sokak ayakli
salyangoz|2|yumusak canli orman sokak kirilir cep
kene|2|canli orman ayakli
bit|2|canli ayakli
traktör|2|ses metal agir pahali sokak kirmizi bagaj
tank|2|ses metal agir pahali bagaj sokak
vinç|2|ses metal agir pahali sokak
kamyon|2|ses metal agir pahali sokak kirmizi bagaj kap
otobüs|1|ses metal agir pahali sokak kirmizi elektrik dugun bagaj kap acilir
tren|2|ses metal agir pahali kirmizi sokak elektrik bagaj kap
metro|1|ses elektrik metal agir pahali sokak kirmizi acilir
uçak|1|ucar ses metal agir pahali kirmizi sokak beyaz bagaj kap
helikopter|2|ucar ses metal agir pahali sokak yeni
roket|2|ucar ses metal sivri agir pahali yeni
planör|2|ucar metal agir
paraşüt|2|ucar giyilir acilir
zeplin|2|ucar ses metal agir pahali
drone|2|ucar ses elektrik pahali sokak hediye yeni
bisiklet|2|metal pahali sokak kirmizi hediye ses elektrik komsu bagaj kayip
motosiklet|2|ses metal agir pahali sokak kirmizi elektrik bagaj
scooter|2|ses metal sokak elektrik bagaj yeni
kaykay|2|sokak bagaj pahali hediye yeni
paten|2|giyilir metal sokak hediye
bebek arabası|2|ev metal pahali sokak yumusak komsu yanar kap acilir
alışveriş arabası|2|metal yeni kap
tekerlek|2|yuvarlak metal sokak yanar
lastik|2|yuvarlak yumusak sokak yanar
trafik lambası|1|elektrik metal sokak agir
tabela|2|metal sokak kirmizi elektrik
bank|2|sokak metal ayakli
çeşme|2|su sokak ses agir
heykel|2|agir pahali sokak metal kirilir bagaj ayakli
köprü|1|su agir sokak metal ayakli acilir
bina|1|agir sokak beyaz pahali
minare|2|sivri agir sokak beyaz
diş|2|beyaz sivri kayip kirilir cep
göz|2|yuvarlak kirmizi yumusak kayip acilir
burun|2|yumusak kirmizi kayip
kulak|2|yumusak kayip
dudak|2|kirmizi yumusak acilir
saç|2|yumusak kirmizi kayip beyaz
sakal|2|yumusak beyaz
bıyık|2|yumusak beyaz
kalp|1|kirmizi yumusak kayip
beyin|2|yumusak
tırnak|2|sivri kirilir kirmizi
kan|1|kirmizi
gül|1|kirmizi canli hediye sivri beyaz yumusak dugun koku yanar yuzer acilir
bayrak|1|kirmizi sokak dugun yanar
itfaiye|2|kirmizi ses metal agir pahali sokak koku
araba|1|kirmizi ses metal agir pahali sokak hediye kayip beyaz elektrik komsu dugun bagaj kap acilir
ruj|1|kirmizi cep ev hediye kedi pahali kirilir dugun biter acilir
oje|2|kirmizi cep ev hediye kirilir kedi dugun biter koku acilir
karanfil|2|kirmizi canli hediye beyaz orman koku yanar
lale|2|kirmizi canli beyaz yuvarlak hediye koku yanar acilir
gelincik|2|kirmizi canli orman acilir
yakut|3|kirmizi cep hediye kedi pahali
mercan|3|kirmizi canli su pahali
ateş|1|kirmizi soyut orman ses koku
alev|2|kirmizi soyut
kiremit|2|kirmizi ev kirilir
tuğla|2|kirmizi kirilir bagaj
şarap|1|kirmizi yenir ev hediye kedi pahali dugun bagaj biter koku
trafik ışığı|2|elektrik metal sokak kirmizi yeni acilir
elbise|2|ev giyilir pahali kirmizi hediye beyaz yumusak komsu dugun yanar
kravat|2|ev hediye giyilir kirmizi cep pahali yumusak komsu dugun yanar
ayakkabı|1|ev giyilir pahali sokak kirmizi hediye beyaz yumusak dugun biter koku yanar kap acilir
kazak|1|yumusak ev hediye giyilir kirmizi beyaz yanar
halı|1|yumusak ev kirmizi bagaj pahali hediye yanar
gün batımı|3|kirmizi soyut
mars|3|kirmizi yuvarlak agir soyut
yanak|2|kirmizi yumusak
kalem|1|cep ev kedi kirmizi hediye pahali kayip komsu metal sivri kirilir biter yanar yuzer acilir
çanta|1|ev hediye giyilir pahali kirmizi kayip yumusak dugun yanar kap acilir
şemsiye|2|ev metal sivri sokak kirmizi hediye kayip komsu acilir
kına|2|kirmizi ev dugun biter koku yanar
kurdele|2|ev giyilir kedi kirmizi yumusak dugun yanar
şapka|2|ev giyilir kirmizi hediye beyaz yumusak pahali yanar
gözlük|1|ev giyilir kirilir kedi kirmizi hediye cep pahali metal kayip yuvarlak acilir
eldiven|2|yumusak cep ev giyilir kedi kirmizi hediye pahali kayip beyaz yanar kap
çorap|2|yumusak ev giyilir kirmizi hediye cep beyaz kedi koku yanar kap
atkı|2|yumusak ev giyilir kirmizi hediye beyaz kayip yanar
perde|1|yumusak ev kirmizi beyaz pahali yanar acilir
koltuk|1|yumusak ev agir kirmizi bagaj pahali yanar ayakli
boya|2|ev kirmizi biter koku
mühür|3|cep ev kirmizi yuvarlak kedi
dil|2|yumusak yenir soyut kirmizi biter koku
bere|2|yumusak ev giyilir kirmizi beyaz kedi cep yanar
gömlek|1|yumusak ev giyilir kirmizi hediye beyaz dugun yanar acilir
tişört|2|yumusak ev giyilir kirmizi hediye beyaz yanar yeni
pelerin|2|ev giyilir kirmizi pahali
tır|2|ses metal agir pahali sokak kirmizi bagaj yeni kap
yılbaşı topu|3|yuvarlak ev kirilir kedi kirmizi
mürekkep|3|ev kirmizi biter
masa|2|ev agir kirmizi komsu beyaz mutfak dugun bagaj pahali yanar yuzer ayakli acilir
kapı|1|ev kirmizi beyaz ses metal agir bagaj yanar yuzer acilir
sandalye|1|ev kirmizi komsu beyaz metal mutfak dugun bagaj pahali yanar yuzer ayakli acilir
çiçek|1|ev canli hediye kirmizi sokak beyaz yumusak dugun kedi orman cep koku yanar yuzer acilir
yastık|2|yumusak ev kirmizi hediye beyaz komsu yanar yuzer kap
kitap|1|ev hediye kedi kirmizi kayip komsu pahali koku yanar acilir
kutu|2|cep ev kedi kirmizi yanar yuzer kap acilir
lamba|2|ev elektrik kedi kirmizi sokak beyaz metal kirilir ayakli acilir
motor|2|ses metal agir kirmizi sokak elektrik
terlik|2|ev giyilir kirmizi hediye yumusak koku yanar yuzer
valiz|2|ev kirmizi hediye kayip yanar kap acilir
cüzdan|1|cep ev hediye kedi kayip kirmizi pahali yanar kap acilir
kart|2|cep ev kedi kirmizi hediye yanar
kumaş|2|yumusak ev kirmizi yanar
sivilce|3|kirmizi yuvarlak
yara|2|kirmizi acilir
gökyüzü|2|kirmizi
yangın tüpü|3|kirmizi ev metal bagaj biter yeni
noel baba|2|kirmizi ayakli
tramvay|1|ses elektrik metal agir pahali sokak kirmizi
bant|2|cep ev kedi kirmizi komsu biter yanar yeni
yelken|3|yumusak su kirmizi beyaz ses yanar
kan damlası|2|kirmizi
biber|1|kirmizi yenir ev mutfak komsu biter koku yuzer kap
pul biber|2|kirmizi yenir ev mutfak komsu biter koku
salça|1|kirmizi yenir ev mutfak komsu biter koku
et|1|kirmizi yenir ev mutfak yumusak dugun pahali biter koku
ciğer|2|kirmizi yumusak yenir ev mutfak biter koku
çilek|1|kirmizi yumusak yenir cep mutfak orman biter koku ev
pastırma|2|kirmizi yenir ev mutfak biter koku
sosis|2|kirmizi yenir ev mutfak yumusak biter koku
salam|2|kirmizi yenir ev mutfak yumusak biter koku
ketçap|2|kirmizi yenir ev mutfak komsu biter koku
fasulye|2|yenir ev mutfak kirmizi komsu beyaz biter
barbunya|2|kirmizi yenir ev mutfak biter
ıstakoz|3|kirmizi yenir canli su pahali sivri ayakli
karides|3|kirmizi yenir canli su ayakli
yengeç|3|yenir canli su sivri kirmizi ayakli
somon|2|kirmizi yenir canli su yuzer
jelibon|2|yumusak yenir cep ev kirmizi biter yeni
reçel|2|kirmizi yenir ev mutfak komsu kedi biter koku
çiğ köfte|2|kirmizi yumusak yenir ev mutfak biter koku
lokum|2|yumusak yenir ev kirmizi hediye komsu mutfak beyaz biter koku
isot|3|kirmizi yenir ev mutfak biter koku
sumak|3|kirmizi yenir ev mutfak biter koku
acuka|3|kirmizi yenir ev mutfak biter koku
kapya|2|kirmizi yenir ev mutfak biter koku
pestil|2|yumusak yenir ev kirmizi biter koku
jöle|2|yumusak yenir ev kirmizi biter koku
kıyma|2|kirmizi yumusak yenir ev mutfak biter koku
kırmızı biber|2|kirmizi yenir ev mutfak komsu biter koku yuzer
kırmızı et|2|kirmizi yenir ev mutfak biter koku
domates|1|kirmizi yuvarlak yumusak yenir cep mutfak ev komsu kedi biter koku yuzer
karpuz|1|kirmizi yuvarlak yenir mutfak kirilir biter koku yuzer ev
turp|1|kirmizi beyaz yenir cep mutfak yuvarlak ev komsu biter koku
pancar|2|kirmizi yuvarlak yenir mutfak biter ev
lahana|2|beyaz yuvarlak yenir mutfak kirmizi biter koku ev
soğan|1|yuvarlak yenir cep mutfak kirmizi ev komsu beyaz biter koku yuzer
mercimek|2|kirmizi yenir ev mutfak yuvarlak komsu biter
şeker|1|beyaz yenir ev mutfak komsu kirmizi yuvarlak hediye cep dugun biter
lolipop|2|yuvarlak yenir cep ev kirmizi hediye kedi biter yuzer
üzüm|1|yuvarlak yenir mutfak kirmizi yumusak biter koku ev
havyar|3|kirmizi yenir pahali yuvarlak biter
elma şekeri|2|kirmizi yuvarlak yenir cep sokak biter koku yuzer
frenk üzümü|3|kirmizi yuvarlak yenir biter koku
bonibon|2|yuvarlak yenir cep ev kirmizi mutfak kedi biter yeni
çeri domates|2|kirmizi yuvarlak yumusak yenir cep mutfak biter koku yuzer ev
pizza|2|yuvarlak yenir ev mutfak kirmizi biter koku yeni
macaron|2|yuvarlak yumusak yenir cep ev kirmizi kirilir biter koku yeni
köfte|2|yuvarlak yumusak yenir ev mutfak kirmizi biter koku
kırmızı soğan|2|kirmizi yuvarlak yenir cep mutfak biter koku ev
kırmızı lahana|2|kirmizi yuvarlak yenir mutfak biter koku ev
pasta|1|yuvarlak yumusak yenir ev dugun kirmizi hediye beyaz biter koku
kiraz|1|kirmizi yuvarlak yenir cep mutfak yumusak orman biter koku yuzer ev
vişne|1|kirmizi yuvarlak yenir cep mutfak biter koku yuzer ev
elma|1|kirmizi yuvarlak yenir cep mutfak ev komsu kedi biter koku yuzer
nar|1|kirmizi yuvarlak yenir mutfak biter koku yuzer ev
erik|2|kirmizi yuvarlak yenir cep mutfak yumusak orman biter koku yuzer ev
alıç|3|kirmizi yuvarlak yenir cep orman biter koku
hurma|2|yumusak yenir cep kirmizi yuvarlak biter koku
liçi|3|kirmizi yuvarlak yenir cep biter koku yeni
kızılcık|2|kirmizi yuvarlak yenir cep orman biter koku yuzer
şeftali|2|kirmizi yuvarlak yumusak yenir cep mutfak biter koku ev
nektarin|2|kirmizi yuvarlak yenir cep mutfak biter koku yeni ev
hünnap|3|yenir cep kirmizi yuvarlak orman biter koku
kocayemiş|3|kirmizi yuvarlak yenir cep orman biter koku
kuşburnu|2|kirmizi yenir cep orman yuvarlak biter koku
greyfurt|2|yuvarlak yenir mutfak kirmizi biter koku yuzer ev
kan portakalı|3|kirmizi yuvarlak yenir mutfak biter koku ev
kayısı|2|yumusak yenir cep mutfak kirmizi yuvarlak biter koku ev
dut|2|yumusak yenir kirmizi yuvarlak orman biter koku
tablo|2|ev pahali hediye kirilir yanar
oyuncak|1|ev hediye kedi kayip ses elektrik kirilir komsu pahali cep yanar yuzer kap
saksı|3|ev kirilir kedi hediye kap
bilgisayar|2|ev ses elektrik kedi pahali hediye beyaz yeni kap acilir
kahve makinesi|2|ev ses elektrik metal mutfak hediye komsu pahali koku yeni kap acilir
fincan takımı|2|ev hediye kirilir mutfak pahali kap
hırka|2|yumusak ev giyilir hediye beyaz yanar kap acilir
ev|2|agir pahali sokak hediye kayip beyaz bagaj kap
kedi|1|yumusak ev canli ses sokak hediye kayip beyaz sivri pahali ayakli
köpek|1|yumusak ev canli ses sokak hediye kayip beyaz sivri pahali koku yuzer ayakli
albüm|2|ev hediye kedi kayip yanar kap acilir
ajanda|2|cep ev hediye kedi yanar acilir
çerçeve|2|ev hediye kirilir kedi yanar yuzer kap
lego|2|ev hediye kedi yuzer yeni
pelüş|2|yumusak ev hediye kedi beyaz yanar yuzer ayakli
ayıcık|2|yumusak ev hediye kedi beyaz yanar ayakli
bornoz|2|yumusak ev giyilir hediye beyaz yanar
buket|2|ev hediye dugun beyaz koku yanar
baklava|2|yenir ev hediye yumusak dugun biter koku
şal|2|yumusak ev hediye giyilir beyaz dugun pahali yanar
eşarp|2|yumusak ev hediye giyilir pahali yanar
mendil|2|yumusak cep ev hediye dugun kedi yanar
sakız|3|yumusak cep ev hediye yuvarlak mutfak kedi
magnet|3|cep ev hediye kedi mutfak yeni
fotoğraf|2|cep ev hediye kayip dugun kedi yanar
mektup|3|cep ev kedi hediye kayip yanar acilir
kartpostal|3|cep ev kedi hediye yanar
bardak altlığı|2|yuvarlak ev mutfak kedi hediye cep
krem|2|yumusak cep ev hediye kedi beyaz pahali biter koku
parfüm|1|cep ev hediye kirilir kedi pahali dugun biter koku acilir
bilet|2|cep ev hediye kedi pahali kayip biter yanar
çakı|3|cep ev hediye metal sivri bagaj kedi pahali acilir
flaş bellek|3|cep ev hediye elektrik kedi pahali yeni
çikolata|2|yenir cep ev hediye pahali komsu mutfak beyaz yumusak kedi biter koku
tespih|2|cep ev hediye kedi pahali kayip yanar
hediye çeki|2|cep ev hediye kedi pahali biter yanar yeni acilir
tabaka|3|cep ev hediye kedi pahali kap
kartvizitlik|3|cep ev hediye kedi pahali kap
pipo|3|cep ev hediye kedi pahali yanar yuzer kap
powerbank|2|cep ev hediye elektrik kedi pahali yeni
hediye kartı|2|cep ev hediye kedi pahali biter yeni
dolma kalem|2|cep ev hediye kedi pahali metal sivri biter kap acilir
güneş gözlüğü|2|ev giyilir kirilir kedi hediye cep pahali yeni acilir
papyon|2|ev giyilir dugun hediye cep pahali yumusak yanar
fular|3|yumusak ev hediye giyilir cep pahali yanar
pırlanta|2|cep hediye kedi pahali giyilir
boncuk|2|yuvarlak cep ev kedi hediye pahali giyilir
nazar boncuğu|2|yuvarlak cep ev hediye kirilir kedi pahali giyilir
lens|3|yuvarlak cep ev giyilir kedi hediye pahali
airpods|2|beyaz cep ev ses hediye giyilir elektrik kedi pahali kayip yeni
nazarlık|2|yuvarlak cep ev hediye kirilir kedi pahali giyilir
yüzük|1|yuvarlak cep ev hediye giyilir metal dugun kedi pahali kayip
kolye|1|cep ev hediye giyilir metal kedi pahali kayip yuvarlak dugun acilir
küpe|1|cep ev hediye giyilir metal kedi pahali kayip yuvarlak sivri dugun
bilezik|1|yuvarlak cep ev hediye giyilir metal dugun kedi pahali kayip kirilir acilir
künye|2|cep ev giyilir metal kedi hediye pahali yuvarlak acilir
broş|3|cep ev hediye giyilir metal kedi pahali sivri dugun kayip acilir
zincir|2|cep ev metal kedi hediye pahali giyilir
madalyon|3|yuvarlak cep ev giyilir metal kedi hediye pahali
kol düğmesi|3|cep ev hediye giyilir metal kedi pahali
rozet|2|yuvarlak cep ev giyilir metal kedi hediye pahali sivri
bileklik|2|yuvarlak cep ev hediye giyilir kedi pahali metal acilir
halhal|3|yuvarlak cep ev hediye giyilir metal kedi pahali
piercing|3|cep ev giyilir metal sivri kedi hediye pahali yeni
kravat iğnesi|3|cep ev hediye giyilir metal sivri kedi pahali
toka|2|cep ev giyilir kedi hediye pahali metal acilir
nişan yüzüğü|2|yuvarlak cep ev hediye giyilir metal dugun kedi pahali kayip
alyans|2|yuvarlak cep ev giyilir metal dugun kedi kayip hediye pahali
hızma|3|yuvarlak cep ev giyilir metal kedi hediye pahali
kelepçe|3|giyilir metal hediye cep pahali bagaj acilir
gerdanlık|3|cep ev hediye giyilir metal dugun kedi pahali kayip
tektaş|2|yuvarlak cep ev hediye giyilir metal dugun kedi pahali kayip
kol saati|2|yuvarlak ev ses hediye giyilir elektrik metal kedi pahali cep kirilir kayip acilir
köstekli saat|3|yuvarlak cep ev ses hediye metal kedi pahali giyilir elektrik kirilir kayip
çeyrek altın|2|yuvarlak cep ev hediye giyilir metal dugun kedi pahali kayip
çelik kolye|2|cep ev hediye giyilir metal kedi pahali
anahtarlık|1|cep ev hediye kedi pahali metal kayip
akıllı saat|2|yuvarlak ev ses hediye giyilir elektrik metal kedi pahali cep kirilir kayip yeni
halka|2|yuvarlak cep ev kedi hediye pahali giyilir metal
yaka iğnesi|3|cep ev hediye giyilir metal sivri kedi pahali
kemer tokası|3|cep ev giyilir metal kedi hediye pahali
anahtar|1|cep ev metal kedi kayip komsu sivri
kimlik|1|cep ev kedi kayip yeni
arkadaş|1|canli kayip dugun ses ayakli
sevgili|1|canli kayip dugun ses ayakli
anne|1|canli kayip ses dugun ayakli
baba|1|canli kayip ses dugun ayakli
dost|2|canli kayip dugun ayakli
eş|2|canli kayip dugun ayakli
çocuk|1|canli kayip sokak ev ses dugun ayakli
kardeş|2|canli kayip ses dugun ayakli
evlat|2|canli kayip ayakli
dede|2|canli kayip ses dugun ayakli
nine|2|canli kayip ses dugun ayakli
aile|2|kayip dugun canli
abonelik|2|soyut kayip yeni
sigorta|3|soyut kayip pahali
veri|2|soyut kayip yeni
üyelik|3|soyut kayip yeni
elektrik|2|soyut kayip biter
eğlence|2|soyut kayip dugun
konfor|2|soyut kayip
kredi|3|soyut kayip biter
indirim|2|soyut kayip
lüks|2|soyut kayip
dosya|2|kayip soyut kap
sağlık|1|soyut kayip
gençlik|1|soyut kayip biter
hafıza|1|soyut kayip
bellek|2|soyut kayip
masumiyet|3|soyut kayip
iştah|2|soyut kayip biter
denge|1|soyut kayip
yetenek|2|soyut kayip
form|2|soyut kayip
heves|1|soyut kayip biter
çocukluk|1|soyut kayip
maç|1|soyut kayip
dava|2|soyut kayip acilir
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
sevgi|1|soyut kayip biter
güven|1|soyut kayip biter
umut|1|soyut kayip dugun biter
zaman|1|soyut kayip hediye biter
özgürlük|2|soyut kayip
huzur|2|soyut kayip
şans|1|soyut kayip biter
cesaret|2|soyut kayip
neşe|2|soyut kayip dugun
ilham|3|soyut kayip
saygı|1|soyut kayip
destek|2|soyut kayip
moral|2|soyut kayip
mutluluk|1|soyut kayip dugun biter
aşk|1|soyut kayip dugun biter
ilgi|2|soyut kayip
şefkat|2|soyut kayip
değer|2|soyut kayip
öncelik|3|soyut kayip
fırsat|2|soyut kayip
vakit|2|soyut kayip biter
enerji|1|soyut kayip dugun biter
dostluk|2|soyut kayip
arkadaşlık|2|soyut kayip
sadakat|2|soyut kayip
güç|2|soyut kayip biter
hak|2|soyut kayip biter
yetki|3|soyut kayip
özgüven|2|soyut kayip biter
motivasyon|2|soyut kayip biter
itimat|3|soyut kayip
ümit|2|soyut kayip
can|2|soyut kayip biter
hayat|2|soyut kayip biter
ömür|2|soyut kayip biter
unvan|3|soyut kayip
puan|2|soyut kayip biter
sıra|2|soyut kayip
gönül|2|soyut kayip
teselli|3|soyut kayip
keyif|2|soyut kayip biter
akıl|2|soyut kayip
bağımsızlık|2|soyut kayip
sevinç|2|soyut kayip dugun
heyecan|2|soyut kayip dugun
güvence|3|soyut kayip
itibar|2|soyut kayip biter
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
park|1|sokak acilir
durak|1|sokak
apartman|1|sokak pahali beyaz agir
cami|1|sokak beyaz ses agir acilir
market|1|sokak agir kap acilir
eczane|2|sokak koku acilir
banka|2|sokak agir kap acilir
hastane|2|sokak beyaz agir koku
okul|2|sokak ses agir acilir
kafe|2|sokak pahali koku acilir
kule|2|sokak agir
meydan|2|sokak
stadyum|2|sokak agir pahali acilir
müze|2|sokak agir pahali kap acilir
sinema|2|sokak agir acilir
otel|2|sokak pahali agir acilir
gökdelen|2|sokak agir pahali yeni
direk|2|sokak metal agir
çöp kutusu|2|sokak ev metal beyaz agir mutfak koku yuzer kap acilir
sokak|1|sokak
cadde|1|sokak
yol|2|sokak acilir
mağaza|2|sokak agir acilir
dükkan|2|sokak agir acilir
kilise|2|sokak agir
kütüphane|2|sokak agir kap acilir
havaalanı|2|sokak
otopark|2|sokak yeni kap
büfe|2|sokak koku acilir
reklam panosu|3|sokak elektrik agir yeni
kavşak|2|sokak
üst geçit|2|sokak agir yeni
gar|2|sokak
istasyon|2|sokak agir
avm|2|sokak agir pahali yeni acilir
restoran|2|sokak pahali agir koku acilir
lokanta|2|sokak pahali koku acilir
berber|2|sokak acilir
rögar|3|sokak metal yuvarlak
tünel|2|sokak agir acilir
plaza|2|sokak agir pahali yeni
belediye|2|sokak agir
karakol|2|sokak agir
saat kulesi|2|sokak ses agir
billboard|2|sokak elektrik agir yeni
elektrik direği|2|sokak metal agir
taksi|1|sokak agir metal ses acilir
dolmuş|1|sokak agir metal ses beyaz yeni acilir
minibüs|2|sokak agir metal ses beyaz yeni kap acilir
vapur|1|su agir metal ses beyaz yanar yuzer
ambulans|2|sokak agir metal ses beyaz
asansör|2|elektrik metal agir ses kap acilir
yürüyen merdiven|3|elektrik metal agir ses sokak
kamyonet|2|sokak agir metal ses pahali kap
polis arabası|2|sokak agir metal ses yeni
teleferik|2|elektrik metal agir ucar sokak
dönme dolap|3|elektrik metal agir yuvarlak sokak ses bagaj
gemi|2|su agir metal ses pahali beyaz bagaj yuzer kap
feribot|2|su agir metal ses beyaz yuzer
çöp kamyonu|2|sokak agir metal ses koku yeni kap
fayton|3|sokak agir
metrobüs|2|sokak agir metal ses elektrik yeni
poşet|2|ev cep yumusak kedi sokak beyaz su mutfak ucar biter yanar yuzer yeni kap
insan|1|canli sokak ses dugun ayakli
sıçan|2|canli ev sokak ses sivri orman ayakli
polis|1|canli sokak ses ayakli
turist|2|canli sokak su ayakli
yaya|2|canli sokak ayakli
şoför|2|canli sokak ses ayakli
simitçi|3|canli sokak ses ayakli
esnaf|2|canli sokak ayakli
öğrenci|2|canli sokak ayakli
işçi|2|canli sokak ayakli
karınca|2|canli ev orman sokak cep yuzer ayakli
kertenkele|2|canli orman sokak ayakli
sincap|3|canli orman sokak ayakli
at|2|canli agir sokak ses beyaz bagaj pahali koku yuzer ayakli
kirpi|3|canli orman sokak sivri bagaj ayakli
kaplumbağa|2|canli orman sokak su yuzer ayakli
garson|2|canli sokak ses dugun ayakli
dilenci|2|canli sokak ayakli
seyyar satıcı|2|canli sokak ses ayakli
kurye|2|canli sokak yeni ayakli
zabıta|3|canli sokak ayakli
solucan|2|canli orman yumusak sokak
balık|2|canli su yenir yumusak mutfak kedi pahali koku yuzer ev
doktor|2|canli sokak ses ayakli
hırsız|2|canli sokak ayakli
öğretmen|2|canli sokak ses dugun ayakli
kadın|2|canli sokak ses dugun ayakli
erkek|2|canli sokak ses dugun ayakli
adam|2|canli sokak ses dugun ayakli
yolcu|2|canli sokak su ayakli
çöpçü|2|canli sokak ayakli
sokak kedisi|2|canli sokak yumusak ses beyaz sivri ayakli
sokak köpeği|2|canli sokak yumusak ses beyaz koku yuzer ayakli
tilki|2|canli orman sokak sivri ayakli
tavuk|2|canli ses yenir sokak beyaz yumusak mutfak dugun kedi koku ayakli ev
tavus kuşu|3|canli ses sokak ayakli
horoz|2|canli ses sokak beyaz sivri dugun ayakli
hindi|3|canli ses yenir sokak ayakli
güvercin|1|canli sokak ses ucar beyaz yumusak orman ayakli
martı|1|canli su sokak ucar ses beyaz sivri yuzer ayakli
karga|1|canli orman sokak ucar ses sivri ayakli
serçe|1|canli orman sokak ucar ses ayakli
sinek|1|canli ev sokak ucar ses orman ayakli
sivrisinek|1|canli ev sokak ucar ses su sivri orman yuzer ayakli
kumru|2|canli sokak ucar ses orman ayakli
saksağan|3|canli orman sokak ucar ses ayakli
kırlangıç|2|canli sokak ucar ses orman ayakli
sığırcık|3|canli orman sokak ucar ses ayakli
ebabil|3|canli sokak ucar ses orman ayakli
şahin|2|canli orman sokak ucar ses sivri ayakli
güve|2|canli ev orman ucar sokak ayakli
yusufçuk|3|canli su ucar sokak orman ayakli
hamam böceği|3|canli ev sokak ucar ayakli
kuş|1|canli orman sokak ucar ses su ayakli
karasinek|2|canli ev sokak ucar ses ayakli
karabatak|3|canli su ucar sokak ses yuzer ayakli
kerkenez|3|canli ucar sokak sivri orman ayakli
kızılgerdan|3|canli orman sokak ucar ses ayakli
bülbül|2|canli orman ucar ses sokak ayakli
eşek arısı|2|canli orman sokak ucar ses sivri ayakli
yaban arısı|2|canli orman sokak ucar ses sivri ayakli
bal arısı|2|canli orman sokak ucar ses sivri ayakli
baştankara|3|canli orman sokak ucar ses ayakli
ispinoz|3|canli orman sokak ucar ses ayakli
ağaçkakan|3|canli orman ucar ses sokak sivri ayakli
alakarga|3|canli orman sokak ucar ses ayakli
doğan|2|canli orman ucar sokak sivri ayakli
pelikan|3|canli su ucar sokak beyaz ses yuzer ayakli
kanarya|2|canli ev ucar ses sokak ayakli
yeşil papağan|3|canli sokak ucar ses orman ayakli
karatavuk|3|canli orman sokak ucar ses ayakli
böcek|2|canli ev orman sokak ucar ayakli
at sineği|2|canli sokak ucar ses orman ayakli
gece kelebeği|3|canli orman sokak ucar ayakli
turna|3|canli su ucar ses sokak orman ayakli
bıldırcın|3|canli ucar yenir sokak orman ayakli
florya|3|canli orman sokak ucar ses ayakli
saka|3|canli orman sokak ucar ses ayakli
keklik|3|canli ucar yenir sokak orman ayakli
akbaba|3|canli ucar sokak sivri orman ayakli
kuzgun|3|canli orman sokak ucar ses ayakli
guguk kuşu|3|canli orman ucar ses sokak ayakli
sinek kuşu|3|canli orman ucar ses sokak ayakli
yatak|1|ev yumusak agir bagaj pahali yanar ayakli
dolap|1|ev agir beyaz metal mutfak bagaj yanar ayakli kap acilir
çamaşır makinesi|1|ev elektrik metal agir ses beyaz bagaj yeni kap acilir
pencere|1|ev kirilir beyaz yanar acilir
avize|2|ev elektrik kirilir metal dugun pahali hediye acilir
klozet|2|ev kirilir beyaz bagaj
lavabo|2|ev kirilir beyaz mutfak kap
duvar|2|ev beyaz agir bagaj
küvet|2|ev beyaz agir bagaj ayakli kap
duş|2|ev koku acilir
kombi|2|ev elektrik metal ses beyaz pahali yeni acilir
kanepe|2|ev yumusak agir bagaj yanar ayakli acilir
gardırop|2|ev agir bagaj yanar ayakli kap acilir
kalorifer|2|ev metal agir
balkon|2|ev agir
priz|3|ev elektrik beyaz
radyatör|2|ev metal elektrik
musluk|2|ev metal mutfak ses acilir
parke|3|ev yanar
modem|2|ev elektrik beyaz kedi yeni acilir
kitaplık|2|ev agir yanar ayakli kap acilir
çekyat|2|ev yumusak agir bagaj yanar yeni ayakli acilir
tavan|2|ev beyaz
oda|2|ev kap
banyo|2|ev koku
elektrikli süpürge|2|ev elektrik ses komsu bagaj pahali yeni kap acilir
deterjan|2|ev mutfak komsu biter koku yeni acilir
yapıştırıcı|2|ev cep kedi komsu biter koku
wifi şifresi|3|soyut komsu ev yeni
uzatma kablosu|2|ev elektrik komsu yeni
tabure|2|ev komsu yuvarlak mutfak yanar yuzer ayakli
ütü masası|2|ev komsu bagaj ayakli
pompa|3|ev komsu
kek kalıbı|3|ev mutfak metal kedi komsu kap
mikser|2|ev mutfak elektrik ses komsu yeni kap acilir
oklava|3|ev mutfak kedi komsu yanar yuzer
borcam|3|ev mutfak kirilir kedi komsu yeni kap
kevgir|3|ev mutfak metal kedi komsu kap
kase|2|ev mutfak yuvarlak kirilir kedi komsu beyaz yuzer kap
merdane|3|ev mutfak kedi komsu metal yanar yuzer
spatula|3|ev mutfak kedi komsu metal yanar yuzer
terazi|3|ev mutfak kedi komsu elektrik metal kap
çırpıcı|2|ev mutfak metal kedi komsu
konserve açacağı|3|ev mutfak metal kedi komsu cep yeni acilir
tirbuşon|3|ev mutfak metal kedi sivri komsu
pişirme kağıdı|2|ev mutfak komsu biter
folyo|2|ev mutfak metal komsu biter
streç film|3|ev mutfak komsu biter yeni
semaver|3|ev mutfak metal komsu ses pahali hediye kap acilir
huni|3|ev mutfak kedi komsu metal kap
saklama kabı|2|ev mutfak kedi komsu yuzer yeni kap acilir
robot|2|ev mutfak elektrik ses komsu metal pahali yeni ayakli
çay|1|kirmizi yenir ev mutfak komsu kedi pahali hediye biter koku
kahve|1|yenir ev mutfak komsu kedi pahali hediye biter koku
yağ|1|yenir ev mutfak komsu bagaj biter koku yuzer
limon|1|yuvarlak yenir ev mutfak komsu cep kedi biter koku yuzer
karabiber|2|yenir ev mutfak komsu biter koku
maya|2|yenir ev mutfak komsu yumusak biter koku
ekmek|1|yumusak yenir ev mutfak komsu kedi biter koku yanar yuzer kap
maydanoz|1|yenir ev mutfak komsu canli
nane|2|yenir ev mutfak komsu canli
patates|1|yenir ev mutfak cep komsu yuvarlak biter
bulgur|2|yenir ev mutfak komsu biter
makarna|2|yenir ev mutfak komsu beyaz yumusak kedi biter
sirke|2|yenir ev mutfak komsu bagaj biter koku
su|1|su yenir ev mutfak komsu dugun bagaj orman sokak biter
kakao|2|yenir ev mutfak komsu biter koku
kekik|3|yenir ev mutfak komsu orman biter koku
kimyon|3|yenir ev mutfak komsu biter koku
havuç|2|yenir ev mutfak cep komsu biter koku
ceviz|2|yuvarlak yenir ev mutfak cep komsu kirilir kedi orman biter koku yanar yuzer
zeytin|2|yenir ev mutfak komsu yuvarlak kedi cep biter koku
dereotu|2|yenir ev mutfak komsu biter koku
baharat|2|yenir ev mutfak komsu biter koku
bisküvi|2|yenir ev mutfak cep komsu kirilir biter koku
kola|2|yenir ev mutfak komsu dugun bagaj biter koku yeni
fındık|2|yenir ev mutfak cep komsu yuvarlak dugun kedi orman biter yanar yuzer
salatalık|2|yenir ev mutfak cep komsu biter koku
nohut|2|yenir ev mutfak komsu yuvarlak biter
margarin|2|yumusak yenir ev mutfak komsu biter koku yuzer
defne yaprağı|3|ev mutfak komsu yenir orman biter koku yanar
tarçın|3|yenir ev mutfak komsu biter koku
mısır unu|2|yenir ev mutfak komsu biter
esmer şeker|2|yenir ev mutfak komsu biter
sıvı yağ|2|yenir ev mutfak komsu bagaj biter yuzer
kaşar peyniri|2|yenir ev mutfak komsu yumusak pahali biter koku
helva|2|yumusak yenir ev mutfak komsu beyaz biter koku
pekmez|2|yenir ev mutfak komsu biter koku
tuz|1|beyaz yenir ev mutfak komsu kedi biter
süt|1|beyaz yenir ev mutfak komsu bagaj kedi biter koku
pirinç|2|beyaz yenir ev mutfak komsu biter
yoğurt|1|beyaz yumusak yenir ev mutfak komsu kedi biter koku
yumurta|1|yenir ev mutfak cep kirilir komsu beyaz yuvarlak kedi biter koku
nişasta|3|beyaz yenir ev mutfak komsu biter
karbonat|3|beyaz yenir ev mutfak komsu biter
peynir|1|yenir ev mutfak komsu beyaz yumusak kedi biter koku
sarımsak|1|beyaz yenir ev mutfak cep komsu biter koku
buz|3|yenir ev mutfak komsu beyaz kirilir biter yuzer
krema|2|beyaz yumusak yenir ev mutfak komsu biter koku
kaymak|3|beyaz yumusak yenir ev mutfak komsu kedi biter koku
ayran|2|beyaz yenir ev mutfak komsu dugun bagaj biter koku
irmik|2|yenir ev mutfak komsu beyaz biter
labne|3|beyaz yumusak yenir ev mutfak komsu biter koku
pudra şekeri|3|beyaz yenir ev mutfak komsu biter
kuru fasulye|2|beyaz yenir ev mutfak komsu biter
hindistan cevizi|3|yuvarlak yenir ev mutfak komsu beyaz biter koku
lor|3|beyaz yumusak yenir ev mutfak komsu biter koku
kabartma tozu|2|beyaz yenir ev mutfak komsu biter
vanilya|2|yenir ev mutfak komsu beyaz biter koku
mayonez|2|yenir ev mutfak komsu beyaz biter koku
toz şeker|2|beyaz yenir ev mutfak komsu biter
küp şeker|2|beyaz yenir ev mutfak cep komsu kirilir biter
beyaz peynir|2|beyaz yenir ev mutfak komsu yumusak biter koku
kefir|2|beyaz yenir ev mutfak komsu biter koku
susam|3|yenir ev mutfak komsu beyaz biter
karnabahar|2|beyaz yenir ev mutfak komsu biter koku
yufka|2|yenir ev mutfak komsu beyaz yumusak biter
süzme yoğurt|2|beyaz yumusak yenir ev mutfak komsu biter koku
krem peynir|2|beyaz yumusak yenir ev mutfak komsu biter koku
çökelek|3|beyaz yumusak yenir ev mutfak komsu biter koku
kesme şeker|2|beyaz yenir ev mutfak cep komsu biter
pirinç unu|3|beyaz yenir ev mutfak komsu biter
süt tozu|3|beyaz yenir ev mutfak komsu biter
un|1|beyaz yumusak yenir ev mutfak komsu biter
kuzu|2|beyaz yumusak yenir canli ses bagaj ayakli
kağıt|1|beyaz yumusak cep ev kedi komsu sokak biter yanar yuzer
bezelye|2|yuvarlak yenir cep ev mutfak biter
balkabağı|3|yuvarlak yenir mutfak biter koku yuzer ev
pamuk|2|beyaz yumusak cep ev kedi komsu biter yanar yuzer
tüy|3|beyaz yumusak cep ucar kedi orman sokak yanar yuzer
diken|3|sivri orman canli yanar
kurşun kalem|2|cep ev sivri kirilir kedi komsu hediye biter yanar yuzer
ilaç|1|beyaz yuvarlak yenir cep ev komsu kedi pahali biter
avokado|3|yumusak yenir ev mutfak cep biter koku yuzer yeni
salata|2|yumusak yenir ev mutfak dugun biter koku
toprak|2|yumusak orman sokak koku
safran|3|kirmizi yenir cep ev mutfak pahali komsu hediye biter koku
kuruyemiş|2|yenir ev mutfak dugun komsu biter koku
halay|3|soyut dugun
konvoy|3|ses dugun sokak agir
gözyaşı|3|dugun soyut
okey|3|ev kedi komsu ses
viski|3|yenir ev pahali hediye kirilir biter koku
robot süpürge|3|yuvarlak ev ses elektrik hediye pahali beyaz yeni
`;
if (typeof module !== "undefined") module.exports = SOZLUK;
