// Sunucu ve arayüzün ortak soru listesi. Siyaset, inanç ve kişilerle ilgili soru eklenmez.
export const QUESTIONS: { text: string; options: string[] }[] = [
  { text: "Teneffüsün en iyi arkadaşı hangisi?", options: ["Çay", "Kahve", "Sessizlik"] },
  { text: "Zil çalınca ilk tepkin?", options: ["Hemen kalkarım", "Bir yudum daha", "Duymadım"] },
  { text: "Kantinde bugün ne olsun?", options: ["Tost", "Poğaça", "Simit"] },
  { text: "En zor ders saati?", options: ["İlk ders", "Öğleden sonra", "Son ders"] },
  { text: "Tahtaya yazarken kalem biter mi?", options: ["Her zaman", "Ara sıra", "Yedeğim var"] },
  { text: "Nöbet günü hissi?", options: ["Maraton", "Yürüyüş", "Tatil gibi"] },
  { text: "Toplantı kaç dakika sürmeli?", options: ["15", "30", "Hiç olmasın"] },
  { text: "Hafta sonu planın?", options: ["Uyku", "Gezme", "Sınav kâğıdı"] },
  { text: "Öğretmenler odasının en değerli şeyi?", options: ["Çaydanlık", "Priz", "Boş sandalye"] },
  { text: "Kış mı yaz mı?", options: ["Kış", "Yaz", "Tatil olsun yeter"] },
  { text: "Sabah seni ne uyandırır?", options: ["Alarm", "Kahve", "Geç kalma korkusu"] },
  { text: "Fotokopi makinesi bugün…", options: ["Çalışır", "Sıkışır", "Sıra vardır"] },
  { text: "Öğle yemeğinde tercih?", options: ["Sulu yemek", "Döner", "Evden getirdim"] },
  { text: "Tatile kaç gün kaldığını sayıyor musun?", options: ["Saatine kadar", "Bazen", "Saymam"] },
  { text: "Ders arası en iyi nasıl geçer?", options: ["Sohbetle", "Bahçede", "Telefonda"] },
]

/** Türkiye saati (UTC+3) ile gün numarası. */
export const dayNumber = (now: number) => Math.floor((now + 3 * 60 * 60000) / (24 * 60 * 60000))

export const questionFor = (day: number) => QUESTIONS[day % QUESTIONS.length]
