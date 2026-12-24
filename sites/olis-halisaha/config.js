const PITCHES = [
  { id: "saha1", name: "Saha 1" },
  { id: "saha2", name: "Saha 2" }
];

const SCHOOL = {
  title: "Çocuğunuz için futbol okulu",
  text: "Çocuğunuzun yaşını ve size uyan günü yazın. Grubu ve saati onay mesajında bildiririz.",
  ages: "",
  days: ""
};

const SITE = {
  business: {
    name: "Olis Halısahaları ve Futbol Okulu",
    shortName: "Olis Halısahaları",
    phone: "0543 546 34 00",
    whatsapp: "905435463400",
    address: "19 Mayıs, 34500 Büyükçekmece, İstanbul",
    mapsQuery: "Olis Halısahaları ve Futbol Okulu Büyükçekmece",
    mapsUrl: "https://maps.google.com/?cid=4954236091427385480",
    instagram: "",
    rating: null,
    reviewCount: null,
    ratingDate: ""
  },

  hours: [[9, 24], [9, 24], [9, 24], [9, 24], [9, 24], [9, 24], [9, 24]],
  hoursText: "Her gün 24 saat açık",

  theme: { bg: "#FFFFFF", surface: "#E6F1E8", accent: "#2FA84F", onAccent: "#07200F", ink: "#0A2112" },

  images: {
    logo: "",
    hero: { src: "/_t/halisaha/media/hero.webp", alt: "Gece projektörlerle aydınlatılmış halı saha", sample: true },
    heroTall: { src: "/_t/halisaha/media/hero-m.webp", alt: "Gece projektörlerle aydınlatılmış halı saha", sample: true },
    match: { src: "/_t/halisaha/media/mac.webp", alt: "Gece maçında turuncu ve gri yelekli oyuncular", sample: true },
    school: { src: "/_t/halisaha/media/top.webp", alt: "Halı sahada beyaz çizginin üstünde duran futbol topu", sample: true }
  },

  copy: {
    hero: {
      title: "Büyükçekmece'de halı saha",
      text: "Boş saati seçin, sahanızı ayırın."
    },
    hoursNote: "Gece yarısından sonra oynamak isterseniz WhatsApp'tan yazın."
  },

  highlight: {
    title: "Onay WhatsApp'tan yazılı gelir",
    text: "Mesajda gün, saat ve saha yazar. Talep gönderdiğiniz saat burada hemen dolu görünür, onay beklerken ikinci bir takım onu seçemez."
  },

  items: [
    { id: "aksam", name: "Akşam maçı", short: "Akşam", from: 18, to: 24, price: null, minutes: 60, unit: "1 saat, 18:00 ve sonrası. Kapatırsanız akşam saatleri siteden kalkar", repeatDays: 14 },
    { id: "gunduz", name: "Gündüz maçı", short: "Gündüz", from: 0, to: 18, price: null, minutes: 60, unit: "1 saat, 18:00'den önce. Kapatırsanız gündüz saatleri siteden kalkar", repeatDays: 14 },
    ...(SCHOOL ? [{ id: "okul", name: "Futbol okulu", price: null, minutes: 60, unit: "aylık" }] : [])
  ],

  squads: [
    { name: "6'ya 6", players: 12 },
    { name: "7'ye 7", players: 14 },
    { name: "8'e 8", players: 16 }
  ],

  terms: ["Rezervasyon belirli bir gün ve saat için yapıldığından cayma hakkı kapsamında değildir."],

  school: SCHOOL,

  facts: "Tesiste iki halı saha, kapalı bekleme alanı ve çay ocağı var.",

  panel: {
    noun: "maç", mode: "time", capacity: 1,
    weekly: true,
    resourceLabel: "Saha",
    resources: [...PITCHES, ...(SCHOOL ? [{ id: "okul", name: "Futbol okulu", capacity: 30 }] : [])],
    itemLabel: "Ücret grubu", itemsTitle: "Saha ücretleri", itemsTab: "Fiyatlar",
    rowFields: ["Kadro", "Tekrar", "Yaş"],

    messages: {
      confirm: { label: "Maç onayı", resources: PITCHES.map(p => p.id), text: "Merhaba {ad}, {tarih} saat {saat} maçınız onaylandı. {Tekrar} {hizmet} sizin için ayrıldı. Gelemeyecekseniz lütfen önceden yazın. {isletme}" },
      kapora: { label: "Kapora alındı", on: ["ok"], resources: PITCHES.map(p => p.id), text: "Merhaba {ad}, kapora dekontunuz ulaştı. {tarih} saat {saat} maçınız kesinleşti: {hizmet}. {isletme}" },
      remind: { label: "Maç hatırlatma", resources: PITCHES.map(p => p.id), text: "Merhaba {ad}, {tarih} saat {saat} maçınız var. Kadroda veya saatte değişiklik olursa bu mesaja yazmanız yeterli. {isletme}" },
      okul: { label: "Deneme dersi onayı", on: ["ok"], resources: ["okul"], text: "Merhaba {ad}, {tarih} günü deneme dersi için sizi bekliyoruz. Çocuğunuz spor kıyafeti ve spor ayakkabıyla gelsin, yanında su olsun. {isletme}" },
      decline: { label: "Bu saat uygun değil", text: "Merhaba {ad}, {tarih} {saat} için maalesef yerimiz yok. Size uyan başka bir gün ve saat yazarsanız bakalım. {isletme}" },
      hava: { label: "Yağmur veya bakım", on: ["ok", "off"], resources: PITCHES.map(p => p.id), text: "Merhaba {ad}, {tarih} saat {saat} için saha hava veya bakım nedeniyle kapalı. Size uyan yeni gün ve saati yazarsanız maçınızı oraya alalım. {isletme}" },
      davet: { label: "Yeniden davet", on: ["ok", "done"], text: "Merhaba {ad}, son maçınız {tarih} günüydü. Bu hafta oynamak isterseniz gün ve saati yazın, sizin için ayıralım. {isletme}" }
    },
    recall: {
      title: "İki haftadır gelmeyen takımlar",
      hint: "Soldaki tarihte son maçın üzerinden iki hafta geçmiş olur. Dokunun, hazır mesajı gönderin.",
      message: "davet"
    },

    samples: [
      { name: "Emre T.", inDays: 0, time: "20:00", resource: "saha1", summary: [["Kadro", "7'ye 7"]] },
      { name: "Kadir Y.", inDays: 0, time: "21:00", resource: "saha1", weekly: true, summary: [["Kadro", "7'ye 7"], ["Tekrar", "Her hafta aynı saat"]] },
      { name: "Serkan A.", inDays: 0, time: "21:00", resource: "saha2", summary: [["Kadro", "8'e 8"]] },
      { name: "Uğur Ş.", inDays: 0, time: "19:00", resource: "saha2", summary: [["Kadro", "6'ya 6"]] },
      { name: "Burak D.", inDays: 1, time: "21:00", resource: "saha1", weekly: true, summary: [["Kadro", "7'ye 7"], ["Tekrar", "Her hafta aynı saat"]] },
      { name: "Hakan Ö.", inDays: 1, time: "22:00", resource: "saha1", summary: [["Kadro", "7'ye 7"]] },
      { name: "Tolga E.", inDays: 1, time: "20:00", resource: "saha2", summary: [["Kadro", "6'ya 6"]] },
      { name: "Murat K.", inDays: 2, time: "20:00", resource: "saha1", weekly: true, summary: [["Kadro", "8'e 8"], ["Tekrar", "Her hafta aynı saat"]] },
      { name: "Sinan B.", inDays: 2, time: "18:00", resource: "saha2", summary: [["Kadro", "7'ye 7"]] },
      { name: "Cem G.", inDays: 3, time: "21:00", resource: "saha2", summary: [["Kadro", "7'ye 7"]] },
      { name: "Barış N.", inDays: 4, time: "20:00", resource: "saha2", weekly: true, summary: [["Kadro", "7'ye 7"], ["Tekrar", "Her hafta aynı saat"]] },
      { name: "Volkan K.", inDays: 3, time: "22:00", resource: "saha1", status: "new", weekly: true, summary: [["Kadro", "7'ye 7"], ["Tekrar", "Her hafta aynı saat"]] },
      { name: "Sevgi A.", inDays: 5, resource: "okul", status: "new", summary: [["Yaş", "9 yaşında"]] },
      { name: "Onur D.", inDays: -15, dueInDays: -1, time: "21:00", resource: "saha2", status: "done", summary: [["Kadro", "7'ye 7"]] },
      { name: "Ferhat Y.", inDays: -20, dueInDays: -6, time: "20:00", resource: "saha1", status: "done", summary: [["Kadro", "6'ya 6"]] }
    ].filter(s => PITCHES.some(p => p.id === s.resource) || (SCHOOL && s.resource === "okul"))
  },

  reviews: []
};
