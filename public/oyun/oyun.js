/* Oyunun beyni: özellikler, zincir üretimi, hakem. Ekran kodu index.html'de, kelimeler sozluk.js'de. */

const kucuk = (s) => s.toLocaleLowerCase("tr").trim().replace(/\s+/g, " ");
const harfler = (s) => kucuk(s).replace(/[âîû]/g, (h) => ({ â: "a", î: "i", û: "u" })[h]).replace(/[^a-zçğıöşü]/g, "");
const ESLER = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };
/* Türkçe klavyesi olmayanlar da oynayabilsin: "visne" = "vişne" */
const sade = (s) => harfler(s).replace(/[çğıöşü]/g, (h) => ESLER[h]);

/* Anlam özellikleri. kod: sozluk.js'deki etiket. red: kelime uymazsa oyunun lafı. */
const ANLAM = [
  { kod: "kirmizi", yazi: "kırmızı olabilir", red: "Kırmızısını hiç görmedim." },
  { kod: "beyaz", yazi: "beyaz olabilir", red: "Beyazını hiç görmedim." },
  { kod: "yuvarlak", yazi: "yuvarlak", red: "Bence hiç yuvarlanmaz." },
  { kod: "yumusak", yazi: "yumuşak", red: "Üstüne yatmak istemezdim." },
  { kod: "yenir", yazi: "yenir ya da içilir", red: "Ben olsam ağzıma sürmem." },
  { kod: "cep", yazi: "cebe sığar", red: "Cebin çok derinmiş." },
  { kod: "ev", yazi: "evde bulunur", red: "Senin ev biraz değişikmiş." },
  { kod: "canli", yazi: "canlı", red: "Nabzı yok." },
  { kod: "ucar", yazi: "havada gider", red: "Fırlatmak uçmak sayılmaz." },
  { kod: "su", yazi: "denizde ya da gölde görülür", red: "Orada kuru kalmış." },
  { kod: "ses", yazi: "ses çıkarır", red: "Kulak verdim, çıt yok." },
  { kod: "hediye", yazi: "hediye edilir", red: "Bunu alan küser." },
  { kod: "giyilir", yazi: "giyilir ya da takılır", red: "Üstünde nasıl duracak?" },
  { kod: "elektrik", yazi: "elektrikle ya da pille çalışır", red: "Fişini bulamadım." },
  { kod: "metal", yazi: "metalden yapılır", red: "Mıknatısla denedim, olmadı." },
  { kod: "sivri", yazi: "sivri ya da keskin", red: "Bununla domates bile kesilmez." },
  { kod: "kirilir", yazi: "yere düşünce kırılır", red: "Düşürdüm, bir şey olmadı." },
  { kod: "agir", yazi: "senden ağır", red: "Bunu sırtında taşırsın." },
  { kod: "mutfak", yazi: "mutfakta durur", red: "Mutfakta ne işi var?" },
  { kod: "komsu", yazi: "komşudan istenir", red: "Komşu kapıyı yüzüne kapatır." },
  { kod: "dugun", yazi: "düğünde görülür", red: "Davetli listesinde yok." },
  { kod: "bagaj", yazi: "uçakta el bagajına alınmaz", red: "Bununla güvenlikten geçersin." },
  { kod: "kedi", yazi: "kedi masadan iter", red: "Kedi buna patisini kaldırmaz." },
  { kod: "pahali", yazi: "çok pahalısı olur", red: "Buna servet verene rastlamadım." },
  { kod: "orman", yazi: "ormanda bulunur", red: "Ormanda bunu arayan kaybolur." },
  { kod: "sokak", yazi: "sokakta görülür", red: "Sokakta görsem şaşarım." },
  { kod: "soyut", yazi: "elle tutulmaz", red: "Tuttum bile." },
  { kod: "kayip", yazi: "kaybedince üzülürsün", soru: "kaybedince üzülür müsün", red: "Bunun arkasından ağlanmaz." },
];

/* Harf kuralları: her kelimede kesin denetlenir, itiraz edilemez. aile: aynı zincirde iki kez gelmesin. */
const unluler = (h) => h.replace(/[^aeıioöuü]/g, "");
const HARF = [
  { kod: "a-yok", aile: "a", yazi: "içinde A yok", red: "İçinde A var.", kural: (h) => !h.includes("a") },
  { kod: "e-yok", aile: "e", yazi: "içinde E yok", red: "İçinde E var.", kural: (h) => !h.includes("e") },
  { kod: "k-var", aile: "k", yazi: "içinde K var", red: "İçinde K yok.", kural: (h) => h.includes("k") },
  { kod: "r-var", aile: "r", yazi: "içinde R var", red: "İçinde R yok.", kural: (h) => h.includes("r") },
  { kod: "dudak", aile: "dudak", yazi: "dudaklar değmeden söylenir", not: "B, M, P yok", red: "B, M ya da P var, dudakların değdi.", kural: (h) => !/[bmp]/.test(h) },
  { kod: "tekrarsiz", aile: "tekrar", yazi: "hiçbir harfi tekrarlamaz", red: "Aynı harf iki kez geçiyor.", kural: (h) => new Set(h).size === h.length },
  { kod: "tek-unlu", aile: "unlu", yazi: "tek çeşit ünlüyle yazılır", not: "araba, üzüm gibi", red: "Birden çok çeşit ünlüsü var.", kural: (h) => new Set(unluler(h)).size === 1 },
  { kod: "karisik", aile: "unlu", yazi: "ünlü uyumuna uymaz", not: "elma gibi hem kalın hem ince ünlülü", red: "Bu fazla uyumlu.", kural: (h) => /[aıou]/.test(h) && /[eiöü]/.test(h) },
  { kod: "yabanci", aile: "turkce", yazi: "yabancı klavyede de yazılır", not: "Ç, Ğ, I, Ö, Ş, Ü yok", red: "Ç, Ğ, I, Ö, Ş ya da Ü var.", kural: (h) => !/[çğıöşü]/.test(h) },
  { kod: "turkce", aile: "turkce", yazi: "yabancı klavyede yazılamaz", not: "Ç, Ğ, I, Ö, Ş ya da Ü var", red: "Ç, Ğ, I, Ö, Ş, Ü yok.", kural: (h) => /[çğıöşü]/.test(h) },
  { kod: "kisa", aile: "boy", yazi: "en çok 5 harfli", red: "5 harften uzun.", kural: (h) => h.length <= 5 },
  { kod: "uzun", aile: "boy", yazi: "en az 6 harfli", red: "6 harften kısa.", kural: (h) => h.length >= 6 },
  { kod: "unlu-son", aile: "son", yazi: "ünlüyle biter", red: "Ünsüzle bitiyor.", kural: (h) => /[aeıioöuü]$/.test(h) },
  { kod: "unsuz-son", aile: "son", yazi: "ünsüzle biter", red: "Ünlüyle bitiyor.", kural: (h) => /[^aeıioöuü]$/.test(h) },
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
const EN_AZ = [0, 90, 50, 32, 22, 15, 12];
/* Aynı zincire bunlardan en çok ikisi girer; yoksa her zincir takıya ya da kuşa çıkıyor */
const KUMELER = [["hediye", "pahali", "giyilir", "metal", "kayip", "kedi"], ["canli", "ses", "ucar", "orman"]];
function zincirUret(sozluk, tohum) {
  const rng = rastgele(tohum);
  for (;;) {
    let kalan = [...sozluk.values()];
    const zincir = [], aileler = new Set();
    for (let n = 1; n <= 12; n++) {
      const enAz = EN_AZ[n] || n + 3;
      const sec = (liste) => {
        const uygun = [];
        for (const o of liste) {
          if (zincir.includes(o) || aileler.has(o.aile)) continue;
          if (KUMELER.some((k) => k.includes(o.kod) && zincir.filter((z) => k.includes(z.kod)).length > 1)) continue;
          if (o.aile === "son" && rng() > 0.3) continue;
          const yeni = kalan.filter((k) => uyar(k, o)), oran = yeni.length / kalan.length;
          if (yeni.length >= enAz && new Set(yeni.map((k) => k.ad)).size >= n + 2 && (n === 1 || (oran >= (n < 4 ? 0.2 : 0.4) && oran <= (n < 4 ? 0.65 : 0.82)))) uygun.push([o, yeni]);
        }
        return uygun[Math.floor(rng() * uygun.length)];
      };
      const harfSirasi = n >= 4 && n % 2 === 0;
      const s = harfSirasi ? sec(HARF) || sec(ANLAM) : sec(ANLAM) || (n >= 4 && sec(HARF));
      if (!s) break;
      zincir.push(s[0]); kalan = s[1];
      if (s[0].aile) aileler.add(s[0].aile);
    }
    if (zincir.length >= 7) return zincir;
  }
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
      if (k.length >= 5 && uzaklik(s, k) === 1 && !kullanilan.has(k) && ozellikler.every((o) => uyar(v, o))) return { sonuc: "yazim", kayit: v };
  if (kayit && [...kullanilan].some((k) => sozluk.has(k) && sozluk.get(k).ad === kayit.ad)) return { sonuc: "akraba" };
  const harf = ozellikler.find((o) => o.kural && !uyar(bak, o));
  if (harf) return { sonuc: "harf", kayit: bak, ozellik: harf };
  if (!kayit) return { sonuc: "bilinmiyor", kayit: bak };
  const anlam = ozellikler.find((o) => !uyar(kayit, o));
  return anlam ? { sonuc: "anlam", kayit, ozellik: anlam } : { sonuc: "dogru", kayit };
}

if (typeof module !== "undefined") module.exports = { ANLAM, HARF, OZELLIK, sozlukYap, zincirUret, hakem, uyanlar, sade, ad };
