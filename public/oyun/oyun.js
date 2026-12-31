/* Oyunun beyni: özellikler, zincir üretimi, hakem. Ekran kodu index.html'de, kelimeler sozluk.js'de. */

const kucuk = (s) => s.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase().trim().replace(/\s+/g, " ");
const harfler = (s) => kucuk(s).replace(/[âîû]/g, (h) => ({ â: "a", î: "i", û: "u" })[h]).replace(/[^a-zçğıöşü]/g, "");
const ESLER = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };
/* Türkçe klavyesi olmayanlar da oynayabilsin: "visne" = "vişne" */
const sade = (s) => harfler(s).replace(/[çğıöşü]/g, (h) => ESLER[h]);

/* agirlik: zincire girme sıklığı (yazılmazsa 1). 0 = sıkıcı bulundu, artık sorulmuyor.
   Anlam özellikleri. kod: sozluk.js'deki etiket. red: kelime uymazsa oyunun lafı. */
const ANLAM = [
  { kod: "kirmizi", yazi: "kırmızı olabilir", red: "Kırmızısını hiç görmedim." },
  { kod: "beyaz", yazi: "beyaz olabilir", red: "Beyazını hiç görmedim.", agirlik: 0.5 },
  { kod: "yuvarlak", yazi: "yuvarlak", red: "Bence hiç yuvarlanmaz." },
  { kod: "yumusak", yazi: "yumuşak", red: "Üstüne yatmak istemezdim." },
  { kod: "yenir", yazi: "yenir ya da içilir", red: "Ben olsam ağzıma sürmem." },
  { kod: "cep", yazi: "cebe sığar", red: "Cebin çok derinmiş." },
  { kod: "ev", yazi: "evde bulunur", red: "Senin ev biraz değişikmiş.", agirlik: 0 },
  { kod: "canli", yazi: "canlı", red: "Nabzı yok." },
  { kod: "ucar", yazi: "havada gider", red: "Fırlatmak uçmak sayılmaz." },
  { kod: "su", yazi: "denizde ya da gölde görülür", red: "Orada kuru kalmış." },
  { kod: "ses", yazi: "ses çıkarır", red: "Kulak verdim, çıt yok." },
  { kod: "hediye", yazi: "hediye edilir", red: "Bunu alan küser." },
  { kod: "giyilir", yazi: "giyilir ya da takılır", red: "Üstünde nasıl duracak?" },
  { kod: "elektrik", yazi: "elektrikle ya da pille çalışır", red: "Fişini bulamadım." },
  { kod: "metal", yazi: "metalden yapılır", red: "Mıknatısla denedim, olmadı." },
  { kod: "sivri", yazi: "sivri ya da keskin", red: "Bununla domates bile kesilmez.", agirlik: 2 },
  { kod: "kirilir", yazi: "yere düşünce kırılır", red: "Düşürdüm, bir şey olmadı.", agirlik: 2 },
  { kod: "agir", yazi: "senden ağır", red: "Bunu sırtında taşırsın." },
  { kod: "mutfak", yazi: "mutfakta durur", red: "Mutfakta ne işi var?", agirlik: 0 },
  { kod: "komsu", yazi: "komşudan istenir", red: "Komşu kapıyı yüzüne kapatır.", agirlik: 2 },
  { kod: "dugun", yazi: "düğünde görülür", red: "Davetli listesinde yok.", agirlik: 2 },
  { kod: "bagaj", yazi: "uçakta el bagajına alınmaz", red: "Bununla güvenlikten geçersin.", agirlik: 2 },
  { kod: "kedi", yazi: "kedi masadan iter", red: "Kedi buna patisini kaldırmaz.", agirlik: 2 },
  { kod: "pahali", yazi: "çok pahalısı olur", red: "Buna servet verene rastlamadım." },
  { kod: "orman", yazi: "ormanda bulunur", red: "Ormanda bunu arayan kaybolur." },
  { kod: "sokak", yazi: "sokakta görülür", red: "Sokakta görsem şaşarım.", agirlik: 0 },
  { kod: "soyut", yazi: "elle tutulmaz", red: "Tuttum bile.", agirlik: 2 },
  { kod: "kayip", yazi: "kaybedince üzülürsün", soru: "kaybedince üzülür müsün", red: "Bunun arkasından ağlanmaz.", agirlik: 2 },
  { kod: "yuzer", yazi: "suya atınca batmaz", red: "Attım, dibi boyladı.", agirlik: 3 },
  { kod: "biter", yazi: "kullandıkça biter", red: "Kullan kullan bitmiyor.", agirlik: 3 },
  { kod: "yeni", yazi: "yüz yıl önce yoktu", soru: "yüz yıl önce yok muydu", red: "Dedenin dedesi bile bilirdi.", agirlik: 3 },
  { kod: "acilir", yazi: "açılıp kapanır", red: "Açmaya çalıştım, kırıyordum.", agirlik: 3 },
  { kod: "ayakli", yazi: "ayağı ya da bacağı var", red: "Ayağını göremedim.", agirlik: 3 },
  { kod: "koku", yazi: "kokusundan tanırsın", soru: "kokusundan tanır mısın", red: "Kokladım, bir şey gelmedi.", agirlik: 3 },
  { kod: "yanar", yazi: "sobada yanar", red: "Soba bunu geri verdi.", agirlik: 3 },
  { kod: "kap", yazi: "içine bir şey konur", red: "İçine koyacak yer bulamadım.", agirlik: 3 },
];

/* Harf kuralları: her kelimede kesin denetlenir, itiraz edilemez. aile: aynı zincirde iki kez gelmesin. */
const unluler = (h) => h.replace(/[^aeıioöuü]/g, "");
const HARF = [
  { kod: "a-yok", aile: "a", yazi: "içinde A yok", red: "İçinde A var.", kural: (h) => !h.includes("a"), agirlik: 0.5 },
  { kod: "e-yok", aile: "e", yazi: "içinde E yok", red: "İçinde E var.", kural: (h) => !h.includes("e"), agirlik: 0 },
  { kod: "k-var", aile: "k", yazi: "içinde K var", red: "İçinde K yok.", kural: (h) => h.includes("k"), agirlik: 0.5 },
  { kod: "r-var", aile: "r", yazi: "içinde R var", red: "İçinde R yok.", kural: (h) => h.includes("r"), agirlik: 0.5 },
  { kod: "dudak", aile: "dudak", yazi: "dudaklar değmeden söylenir", not: "B, M, P yok", red: "B, M ya da P var, dudakların değdi.", kural: (h) => !/[bmp]/.test(h), agirlik: 2 },
  { kod: "tekrarsiz", aile: "tekrar", yazi: "hiçbir harfi tekrarlamaz", red: "Aynı harf iki kez geçiyor.", kural: (h) => new Set(h).size === h.length, agirlik: 2 },
  { kod: "tek-unlu", aile: "unlu", yazi: "tek çeşit ünlüyle yazılır", not: "araba, üzüm gibi", red: "Birden çok çeşit ünlüsü var.", kural: (h) => new Set(unluler(h)).size === 1, agirlik: 2 },
  { kod: "karisik", aile: "unlu", yazi: "ünlü uyumuna uymaz", not: "elma gibi hem kalın hem ince ünlülü", red: "Bu fazla uyumlu.", kural: (h) => /[aıou]/.test(h) && /[eiöü]/.test(h), agirlik: 2 },
  { kod: "yabanci", aile: "turkce", yazi: "yabancı klavyede de yazılır", not: "Ç, Ğ, I, Ö, Ş, Ü yok", red: "Ç, Ğ, I, Ö, Ş ya da Ü var.", kural: (h) => !/[çğıöşü]/.test(h), agirlik: 0.4 },
  { kod: "turkce", aile: "turkce", yazi: "yabancı klavyede yazılamaz", not: "Ç, Ğ, I, Ö, Ş ya da Ü var", red: "Ç, Ğ, I, Ö, Ş, Ü yok.", kural: (h) => /[çğıöşü]/.test(h) },
  { kod: "kisa", aile: "boy", yazi: "en çok 5 harfli", red: "5 harften uzun.", kural: (h) => h.length <= 5, agirlik: 0.6 },
  { kod: "uzun", aile: "boy", yazi: "en az 6 harfli", red: "6 harften kısa.", kural: (h) => h.length >= 6 },
  { kod: "unlu-son", aile: "son", yazi: "ünlüyle biter", red: "Ünsüzle bitiyor.", kural: (h) => /[aeıioöuü]$/.test(h), agirlik: 0 },
  { kod: "unsuz-son", aile: "son", yazi: "ünsüzle biter", red: "Ünlüyle bitiyor.", kural: (h) => /[^aeıioöuü]$/.test(h), agirlik: 0 },
];
const OZELLIK = Object.fromEntries([...ANLAM, ...HARF].map((o) => [o.kod, o]));

/* "kiraz 1 kirmizi yenir ..." satırlarından sözlük */
function sozlukYap(metin) {
  const s = new Map();
  for (const satir of metin.trim().split("\n")) {
    const [kelime, puan, kodlar] = satir.split("|");
    s.set(sade(kelime), { kelime, ad: ad(kelime), harf: harfler(kelime), puan: +puan, kodlar: new Set(kodlar.split(" ")) });
  }
  return s;
}

const uyar = (kayit, o) => (o.kural ? o.kural(kayit.harf || harfler(kayit.kelime)) : kayit.kodlar.has(o.kod));
const uyanlar = (sozluk, ozellikler) => [...sozluk.values()].filter((k) => ozellikler.every((o) => uyar(k, o)));

/* Tohumlu rastgele: aynı gün herkese aynı zincir */
function rastgele(tohum) {
  let t = 2166136261;
  for (const c of tohum) t = Math.imul(t ^ c.charCodeAt(0), 16777619);
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/* Her halka kalan kelimelerin bir kısmını eler. Kalan sayı, o ana kadar kullanılabilecek
   kelimeden hep fazladır; yani zincir hiçbir zaman cevapsız kalmaz. */
const EN_AZ = [0, 90, 32, 16, 11, 9];
/* Aynı zincire bunlardan en çok ikisi girer; yoksa her zincir takıya, kuşa ya da yemeğe çıkıyor */
const KUMELER = [["hediye", "pahali", "giyilir", "metal", "kayip", "kedi"], ["canli", "ses", "ucar", "orman", "ayakli"], ["yenir", "biter", "koku", "komsu"]];
/* Yol ayrımı: 4. halkaya ikinci bir özellik bulur. Dar olanı zincir.zor olur, ötekisi zincirde kalır.
   Hangisi seçilirse seçilsin sonraki halkalar cevapsız kalmaz. */
const YOL = 3;
function yolAyir(zincir, kelimeler, uyum, rng) {
  const say = (oz) => zincir.slice(YOL).map((_, i) => kelimeler.filter((_, j) => oz.slice(0, YOL + i + 1).every((o) => uyum.get(o)[j])));
  const asil = say(zincir), aday = [];
  for (const o of [...HARF, ...ANLAM]) {
    if (!uyum.has(o) || zincir.includes(o) || (o.aile && zincir.some((z) => z.aile === o.aile))) continue;
    const oz = zincir.map((z, i) => (i === YOL ? o : z));
    if (KUMELER.some((k) => oz.filter((z) => k.includes(z.kod)).length > 2)) continue;
    const yeni = say(oz), oran = yeni[0].length / asil[0].length;
    if (oran > 0.75 && oran < 1.34) continue; // ikisi aynı zorlukta olmasın
    if (yeni.every((l, i) => new Set(l.map((k) => k.ad)).size >= YOL + i + 2 && (!i || l.length < yeni[i - 1].length))) aday.push([o, oran]);
  }
  if (!aday.length) return false;
  let zar = rng() * aday.reduce((t, [o]) => t + (o.agirlik ?? 1), 0);
  const [o, oran] = aday.find(([o]) => (zar -= o.agirlik ?? 1) < 0) || aday[0];
  zincir.zor = oran < 1 ? o : zincir[YOL];
  if (oran > 1) zincir[YOL] = o;
  return true;
}
/* Zor yol seçilince oynanan zincir; bu halkanın puanı iki kat */
const zorYol = (zincir) => Object.assign(zincir.map((o, i) => (i === YOL ? zincir.zor : o)), { zor: zincir.zor });
const halkaPuani = (i, kayit, itirazla, zor) => (itirazla ? 1 : (i + 1) * kayit.puan * (zor && i === YOL ? 2 : 1));

/* sira: günün numarası. Verilirse açılış özelliği her gün sırayla değişir, arka arkaya benzer zincir gelmez. */
function zincirUret(sozluk, tohum, sira) {
  const rng = rastgele(tohum), kelimeler = [...sozluk.values()];
  const uyum = new Map([...ANLAM, ...HARF].filter((o) => o.agirlik !== 0).map((o) => [o, kelimeler.map((k) => uyar(k, o))]));
  const acilis = ANLAM.filter((o) => uyum.has(o) && uyum.get(o).filter(Boolean).length >= EN_AZ[1]);
  const karma = rastgele("açılış"), sirali = acilis.map((o) => [karma(), o]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  let enIyi = [];
  for (let deneme = 0; deneme < 160; deneme++) {
    let kalan = kelimeler.map((_, i) => i);
    const zincir = [], aileler = new Set();
    for (let n = 1; n <= 7; n++) {
      const sec = (liste) => {
        const uygun = [];
        for (const o of liste) {
          if (!uyum.has(o) || zincir.includes(o) || aileler.has(o.aile)) continue;
          if (KUMELER.some((k) => k.includes(o.kod) && zincir.filter((z) => k.includes(z.kod)).length > 1)) continue;
          const u = uyum.get(o), yeni = kalan.filter((i) => u[i]), oran = yeni.length / kalan.length;
          if (yeni.length < (EN_AZ[n] || n + 2) || (n > 1 && (oran < (n < 4 ? 0.12 : 0.25) || oran > (n < 4 ? 0.65 : 0.82)))) continue;
          if (new Set(yeni.map((i) => kelimeler[i].ad)).size >= n + 1) uygun.push([o, yeni]);
        }
        let zar = rng() * uygun.reduce((t, [o]) => t + (o.agirlik ?? 1), 0);
        return uygun.find(([o]) => (zar -= o.agirlik ?? 1) < 0);
      };
      const s = n === 1 && sira !== undefined ? sec([sirali[(sira + Math.floor(deneme / 20)) % sirali.length]]) : n === 4 || n === 6 ? sec(HARF) || sec(ANLAM) : sec(ANLAM) || (n >= 4 && sec(HARF));
      if (!s) break;
      zincir.push(s[0]); kalan = s[1];
      if (s[0].aile) aileler.add(s[0].aile);
    }
    if (zincir.length >= 6 && yolAyir(zincir, kelimeler, uyum, rng)) return zincir;
    if (zincir.length > enIyi.length) enIyi = zincir;
  }
  return enIyi;
}

/* "yumuşak" -> "yumuşak mı" */
function soru(o) {
  if (o.soru) return o.soru;
  const son = unluler(o.yazi).at(-1);
  return `${o.yazi} ${/[aı]/.test(son) ? "mı" : /[ei]/.test(son) ? "mi" : /[ou]/.test(son) ? "mu" : "mü"}`;
}

function uzaklik(a, b) {
  let d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const y = [i];
    for (let j = 1; j <= b.length; j++)
      y[j] = Math.min(d[j] + 1, y[j - 1] + 1, d[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    d = y;
  }
  return d[b.length];
}

/* Aynı şeyin çeşitleri tek sayılır: "şeker"den sonra "küp şeker", "saat"ten sonra "kol saati" olmaz.
   Farklı şeylere ad olan genel sözler (makine, böcek...) hariç. */
const GENEL = new Set(["makine", "bocek", "kus", "araba", "masa"]);
function ad(kelime) {
  const p = kucuk(kelime).split(" ");
  let son = sade(p.at(-1));
  if (p.length > 1) son = son.replace(/(?<=[aeiou])s[iu]$|(?<=[^aeiou])[iu]$/, "").replace(/g$/, "k");
  return p.length > 1 && GENEL.has(son) ? sade(kelime) : son;
}

/* sonuc: bos | tekrar | akraba | dogru | harf (kesin yanlış) | anlam (itiraz edilebilir) | yazim | bilinmiyor (itiraz edilebilir) */
function hakem(sozluk, girdi, ozellikler, kullanilan) {
  const s = sade(girdi);
  if (s.length < 2) return { sonuc: "bos" };
  const kok = s.replace(/l[ae]r$/, "");
  const kayit = sozluk.get(s) || sozluk.get(kok);
  if (kullanilan.has(kayit ? sade(kayit.kelime) : s) || kullanilan.has(kok)) return { sonuc: "tekrar" };
  const bak = kayit || { kelime: kucuk(girdi), puan: 1, kodlar: new Set() };
  if (!kayit && s.length >= 5)
    for (const [k, v] of sozluk)
      if (k.length >= 5 && uzaklik(s, k) === 1 && !kullanilan.has(k) && ![...kullanilan].some((x) => sozluk.get(x)?.ad === v.ad) && ozellikler.every((o) => uyar(v, o))) return { sonuc: "yazim", kayit: v };
  if (kayit && [...kullanilan].some((k) => sozluk.has(k) && sozluk.get(k).ad === kayit.ad)) return { sonuc: "akraba" };
  const harf = ozellikler.find((o) => o.kural && !uyar(bak, o));
  if (harf) return { sonuc: "harf", kayit: bak, ozellik: harf };
  if (!kayit) return { sonuc: "bilinmiyor", kayit: bak };
  const anlam = ozellikler.find((o) => !uyar(kayit, o));
  return anlam ? { sonuc: "anlam", kayit, ozellik: anlam } : { sonuc: "dogru", kayit };
}

if (typeof module !== "undefined") module.exports = { YOL, zorYol, halkaPuani, ANLAM, HARF, OZELLIK, sozlukYap, zincirUret, hakem, uyanlar, sade, ad };
