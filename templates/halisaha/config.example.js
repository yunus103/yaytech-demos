/* Annotated example: Olis Halısahaları ve Futbol Okulu, Büyükçekmece, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */

// Pitches and football school stand here once; prices, panel, messages and sample bookings below follow them.
const PITCHES = [
  { id: "saha1", name: "Saha 1" },
  { id: "saha2", name: "Saha 2" }
];

// null when there is no football school: the section, its price row and its sample request disappear.
const SCHOOL = {
  title: "Çocuğunuz için futbol okulu",
  text: "Çocuğunuzun yaşını ve size uyan günü yazın. Grubu ve saati onay mesajında bildiririz.",
  ages: "",   // only when the owner has told them: "6-14 yaş"
  days: ""    // "Cumartesi ve pazar 10:00 – 12:00"
};

const SITE = {
  business: {
    name: "Olis Halısahaları ve Futbol Okulu",
    shortName: "Olis Halısahaları",      // header, and the place name in the squad message
    phone: "0543 546 34 00",
    whatsapp: "905435463400",
    address: "19 Mayıs, 34500 Büyükçekmece, İstanbul",
    mapsQuery: "Olis Halısahaları ve Futbol Okulu Büyükçekmece",
    mapsUrl: "https://maps.google.com/?cid=4954236091427385480",   // optional short link; without it a search link is built from mapsQuery
    instagram: "",
    rating: null,                        // 4.2 on Google, below the 4.5 limit
    reviewCount: null,
    ratingDate: ""                       // the day the rating was read, e.g. "24 Aralık 2026"; shown with it
  },

  // Monday first, [first hour, closing hour]. Every match lasts one hour, so [9, 24] gives 09:00 to 23:00 as start times.
  // The place is open 24 hours; these are the hours that can be booked on the site.
  hours: [[9, 24], [9, 24], [9, 24], [9, 24], [9, 24], [9, 24], [9, 24]],
  hoursText: "Her gün 24 saat açık",

  // accent is the turf: a mid-bright tone, otherwise free and taken hours look the same.
  theme: { bg: "#FFFFFF", surface: "#E6F1E8", accent: "#2FA84F", onAccent: "#07200F", ink: "#0A2112" },

  images: {
    logo: "",
    hero: { src: "/_t/halisaha/media/hero.webp", alt: "Gece projektörlerle aydınlatılmış halı saha", sample: true },          // phones and tablets, landscape
    heroTall: { src: "/_t/halisaha/media/hero-m.webp", alt: "Gece projektörlerle aydınlatılmış halı saha", sample: true },    // desktop, portrait panel on the left
    match: { src: "/_t/halisaha/media/mac.webp", alt: "Gece maçında turuncu ve gri yelekli oyuncular", sample: true },
    school: { src: "/_t/halisaha/media/top.webp", alt: "Halı sahada beyaz çizginin üstünde duran futbol topu", sample: true }
  },

  copy: {
    hero: {
      title: "Büyükçekmece'de halı saha",
      text: "Boş saati seçin, sahanızı ayırın."
    },
    hoursNote: "Gece yarısından sonra oynamak isterseniz WhatsApp'tan yazın."   // under the pitches, "" hides it
  },

  highlight: {
    title: "Onay WhatsApp'tan yazılı gelir",
    text: "Mesajda gün, saat ve saha yazar. Talep gönderdiğiniz saat burada hemen dolu görünür, onay beklerken ikinci bir takım onu seçemez."
  },

  /* Price groups by hour. Entries with from/to are the hour groups above the pitches: from 18 to 24 = start times 18:00 to 23:00.
     The first one opens first. With a price the site shows the price per person. The owner edits prices in the panel;
     switching a group off there removes those hours from the site. repeatDays: when to write to a team that has not come back. */
  items: [
    { id: "aksam", name: "Akşam maçı", short: "Akşam", from: 18, to: 24, price: null, minutes: 60, unit: "1 saat, 18:00 ve sonrası. Kapatırsanız akşam saatleri siteden kalkar", repeatDays: 14 },
    { id: "gunduz", name: "Gündüz maçı", short: "Gündüz", from: 0, to: 18, price: null, minutes: 60, unit: "1 saat, 18:00'den önce. Kapatırsanız gündüz saatleri siteden kalkar", repeatDays: 14 },
    ...(SCHOOL ? [{ id: "okul", name: "Futbol okulu", price: null, minutes: 60, unit: "aylık" }] : [])
  ],

  // Team sizes the pitches allow. The middle one is preselected.
  squads: [
    { name: "6'ya 6", players: 12 },
    { name: "7'ye 7", players: 14 },
    { name: "8'e 8", players: 16 }
  ],

  // Read before sending, right above the button. Deposit and cancellation rules only in the owner's own words (see TEMPLATE.md).
  terms: ["Rezervasyon belirli bir gün ve saat için yapıldığından cayma hakkı kapsamında değildir."],

  school: SCHOOL,

  // What is on site, in one sentence and only known facts. Shown under the address, "" hides it.
  facts: "Tesiste iki halı saha, kapalı bekleme alanı ve çay ocağı var.",

  panel: {
    noun: "maç", mode: "time", capacity: 1,
    weekly: true,   // "Kayıt ekle" offers "Her hafta aynı saat"
    resourceLabel: "Saha",
    resources: [...PITCHES, ...(SCHOOL ? [{ id: "okul", name: "Futbol okulu", capacity: 30 }] : [])],   // the school never takes a pitch hour
    itemLabel: "Ücret grubu", itemsTitle: "Saha ücretleri", itemsTab: "Fiyatlar",
    rowFields: ["Kadro", "Tekrar", "Yaş"],
    // {Tekrar} is "Her hafta aynı saat" for weekly teams and empty for the others, so it opens its sentence.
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
    // weekly: true keeps the same weekday and hour taken in every later week, on the site and in the panel's calendar.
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

  /* Off on purpose: since August 2026 reviews without purchase verification may not be used in advertising. With a rating the site
     shows it in one line with a link to the Google listing. Fill only with reviews the owner has cleared: { who: "Ad S.", text: "…" }. */
  reviews: []
};
