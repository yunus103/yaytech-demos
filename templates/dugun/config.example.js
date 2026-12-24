/* Annotated example: Valentine Düğün Davet Kına, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site.
   Every fact below comes from the business's Google profile and its Google reviews. */

// Sample bookings must fall on weekends: days from today to a weekday (5 = Friday, 6 = Saturday, 7 = Sunday), `week` weeks ahead.
const inWeeks = (week, weekday) => week * 7 + weekday - ((new Date().getDay() + 6) % 7 + 1);

const SITE = {
  business: {
    name: "Valentine Düğün Davet Kına",
    shortName: "Valentine",
    phone: "0530 227 47 43",
    whatsapp: "905302274743",
    address: "Beykent, Cumhuriyet Mahallesi, E-5 Karayolu üzeri, İstanbul Outlet Park giriş katı, 34500 Beylikdüzü / İstanbul",
    mapsQuery: "Valentine Düğün Davet Kına Beylikdüzü",
    instagram: "",
    rating: 4.2,          // shown only from 4.5 up
    reviewCount: 890
  },
  hours: [[9, 20], [9, 20], [9, 20], [9, 20], [9, 20], [9, 20], [9, 20]],   // office hours: the visit planner uses them
  hoursText: "Her gün 09:00 – 20:00",
  theme: { bg: "#FBFDFC", surface: "#E9F1EC", accent: "#12372A", onAccent: "#FFFFFF", ink: "#13211B" },

  images: {
    logo: null,           // optional path; without it the name set in type is the brand
    hero: { src: "/_t/dugun/media/sahne.webp", focus: "56% 36%", alt: "Dans pistinde dans eden gelin ve damat, arkada misafir masaları", sample: true },
    included: { src: "/_t/dugun/media/masa.webp", alt: "Beyaz örtülü yuvarlak masada tabaklar, bardaklar ve çiçek", sample: true },
    visit: { src: "/_t/dugun/media/gelin-masasi.webp", alt: "Çiçeklerle süslenmiş gelin ve damat masası", sample: true }   // desktop only, null hides it
  },

  copy: {
    hero: {
      title: "Düğün ya da kına tarihiniz boş mu?",
      text: "Beylikdüzü'nde, İstanbul Outlet Park'ın giriş katında iki salon. Ayı seçin, boş günleri görün."
    },
    halls: { title: "İki salon: Tutku ve Masal", text: "Kınanızı ve düğününüzü aynı yerde yapabilir, ikisine ayrı tarih seçebilirsiniz.", nav: "Salonlar", label: "Salon" },
    plan: {
      title: "Misafirleriniz kaç masa eder?",
      text: "Kişi sayısını değiştirin, masalar pistin çevresine yerleşsin. Her masa 10 kişilik.",
      note: "Şema örnektir. Kesin yerleşimi ve salonun kaç kişi aldığını sizinle görüşürken netleştiririz."
    },
    request: { title: "Teklif isteyin", text: "Tarihinizi, kişi sayınızı ve isteklerinizi yazın, size teklifle dönelim." },
    visit: { title: "Önce gelip salonu görün", text: "Gün ve saat seçin, iki salonu da yerinde gösterelim." },
    included: { title: "Salonda neler var" },
    directions: "Beko metrobüs durağının karşısında, İstanbul Outlet Park'ın giriş katındayız. Otopark AVM'nin önünde."
  },

  // Halls, gardens or rooms. capacity: people, null when unknown (no limit check). use: ids from `items`.
  // plan: "orta" = dance floor in the middle, "on" = dance floor at the front with tables on three sides.
  halls: [
    {
      id: "tutku", name: "Tutku", capacity: null, use: ["dugun"], plan: "orta",
      text: "Düğünler bu salonda yapılıyor. Dans pisti ortada, masalar pistin çevresinde.",
      images: [{ src: "/_t/dugun/media/hero.webp", alt: "Yuvarlak masaları ve ortada dans pisti olan aydınlatılmış düğün salonu", sample: true }]
    },
    {
      id: "masal", name: "Masal", capacity: null, use: ["kina"], plan: "on",
      text: "Kına geceleri bu salonda yapılıyor. Kıyafet ve başörtüsü değiştirirken nedimeler yardım ediyor.",
      images: [{ src: "/_t/dugun/media/kina.webp", alt: "Kına için kırmızı tül, minderler ve bakır tepsiyle hazırlanmış köşe", sample: true }]
    }
  ],
  // time and minutes only separate the sessions in the calendar; the site shows the name. Ask the owner for the real hours.
  sessions: [
    { id: "aksam", name: "Akşam", time: "19:00", minutes: 300 },
    { id: "ogle", name: "Öğleden sonra", time: "13:00", minutes: 240 }
  ],
  guests: { min: 50, max: 500, start: 240, perTable: 10 },

  // Event types. The owner can enter a price in the panel; with unit "kişi başı" the request then shows an estimated total.
  items: [
    { id: "dugun", name: "Düğün", price: null, unit: "kişi başı" },
    { id: "nisan", name: "Nişan", price: null, unit: "kişi başı" },
    { id: "kina", name: "Kına", price: null, unit: "kişi başı" },
    { id: "davet", name: "Davet", price: null, unit: "kişi başı" }
  ],
  // What visitors may ask to have in the quote. [] removes the step.
  wishes: ["Yemek", "Fotoğraf ve video", "Orkestra veya DJ", "Süsleme", "Gelin odası"],

  // Only what is known to exist at the venue. [] hides the section.
  included: [
    { name: "DJ ve ses sistemi", text: "Müziği salonun kendi DJ'i çalıyor." },
    { name: "Garson servisi", text: "Masalara salonun garsonları servis yapıyor." },
    { name: "Kınada nedime yardımı", text: "Hazırlanırken ve kıyafet değiştirirken yanınızda oluyorlar." },
    { name: "Klima ve ısıtma", text: "Yazın pistte klima çalışıyor, kışın salon ısıtılıyor." },
    { name: "Girişte karşılama", text: "Misafirler kapıda karşılanıp salona yönlendiriliyor." }
  ],

  // a: null hides the question. Ask the owner for the missing answers.
  faq: [
    { q: "Otopark var mı?", a: "Evet, otopark AVM'nin önünde." },
    { q: "Metrobüsle gelebilir miyiz?", a: "Evet, Beko metrobüs durağının karşısındayız." },
    { q: "Salonu görmeye ne zaman gelebiliriz?", a: "Her gün 09:00 ile 20:00 arasında. Yukarıdan gün ve saat seçmeniz yeterli." },
    { q: "Yazın salon sıcak oluyor mu?", a: "Salonda klima var, dans pistini de serinletiyor." },
    { q: "Dışarıdan fotoğrafçı getirebilir miyiz?", a: null },
    { q: "Yemeği dışarıdan getirebilir miyiz?", a: null },
    { q: "Kapora ne kadar, tarih değişirse ne oluyor?", a: null }
  ],

  reviews: [
    { who: "Atiye Nur B.", text: "Ben hem kınamı hem düğünümü Valentine'de gerçekleştirdim, iyi ki de burayı tercih etmişim. Kınada 3 kıyafet değiştirdim, nedimeler en güzel görünmem için ellerinden gerekeni yaptılar." },
    { who: "Berkcan T.", text: "Ferah ve geniş salonları mevcut, hem kına (Masal) hem de düğün (Tutku), çok memnun kaldık. Garsonlar gayet iyi, DJ gayet iyi." },
    { who: "Fethi S.", text: "Baştan sona her detay özenle düşünülmüş, ekip son derece ilgili ve güler yüzlüydü." }
  ],

  panel: {
    noun: "talep", dateLabel: "etkinlik tarihi", mode: "day", capacity: 1, holdNew: false,   // a quote request does not close the date, the owner's "Onayla" does
    resourceLabel: "Salon",
    itemLabel: "Etkinlik", itemsTitle: "Etkinlikler ve kişi başı fiyatlar", itemsTab: "Fiyatlar",
    messages: {
      confirm: { label: "Tarih için ön rezervasyon", on: ["ok"], text: "Merhaba {ad}, {tarih} için ön rezervasyonunuzu aldık, tarihi sizin için ayırdık. Teklifi ve ayrıntıları konuşmak için size uygun bir saat yazar mısınız? {isletme}" },
      visit: { label: "Gezi randevusu", on: ["ok"], resources: ["gezi"], text: "Merhaba {ad}, salonu görmeniz için {tarih} saat {saat} randevunuzu onayladık. Gelemezseniz haber vermeniz yeterli. {isletme}" },
      decline: { label: "Başka tarih öner", on: ["off"], text: "Merhaba {ad}, {tarih} için salonumuz maalesef dolu. Size uyan başka tarihleri yazarsanız boş olup olmadığını hemen söyleyelim. {isletme}" },
      declineVisit: { label: "Başka saat öner", on: ["off"], resources: ["gezi"], text: "Merhaba {ad}, {tarih} saat {saat} salonu göstermek için uygun değiliz. Size uyan başka bir gün ve saat yazar mısınız? {isletme}" }
    },
    samples: [
      { name: "Selin A.", inDays: 0, time: "14:00", minutes: 30, resource: "gezi" },
      { name: "Hakan Y.", inDays: 1, time: "17:00", minutes: 30, resource: "gezi" },
      { name: "Merve K.", inDays: inWeeks(24, 6), time: "19:00", minutes: 300, resource: "tutku", items: ["dugun"], status: "new", summary: [["Seans", "Akşam"], ["Kişi sayısı", "320 kişi, 32 masa"], ["İstekler", "Yemek, Fotoğraf ve video, Süsleme"]] },
      { name: "Ece T.", inDays: inWeeks(6, 6), resource: "tutku", items: ["nisan"], summary: [["Kişi sayısı", "150 kişi, 15 masa"]] },
      { name: "Burcu D.", inDays: inWeeks(6, 6), resource: "masal", items: ["kina"], summary: [["Kişi sayısı", "120 kişi, 12 masa"]] },
      { name: "Gizem S.", inDays: inWeeks(17, 7), time: "19:00", minutes: 300, resource: "tutku", items: ["dugun"], summary: [["Kişi sayısı", "280 kişi, 28 masa"]] },
      { name: "Onur B.", inDays: inWeeks(22, 6), resource: "tutku", items: ["dugun"], summary: [["Kişi sayısı", "400 kişi, 40 masa"]] },
      { name: "Yasemin Ç.", inDays: inWeeks(22, 6), resource: "masal", items: ["kina"], summary: [["Kişi sayısı", "140 kişi, 14 masa"]] },
      { name: "Kübra E.", inDays: inWeeks(23, 5), time: "19:00", minutes: 300, resource: "masal", items: ["kina"], summary: [["Kişi sayısı", "110 kişi, 11 masa"]] },
      { name: "Kübra E.", inDays: inWeeks(23, 7), resource: "tutku", items: ["dugun"], summary: [["Kişi sayısı", "300 kişi, 30 masa"]] },
      { name: "Tolga M.", inDays: inWeeks(23, 7), resource: "masal", items: ["davet"], summary: [["Kişi sayısı", "160 kişi, 16 masa"]] },
      { name: "Aslı G.", inDays: inWeeks(25, 6), resource: "tutku", items: ["dugun"], summary: [["Kişi sayısı", "350 kişi, 35 masa"]] },
      { name: "Nur P.", inDays: inWeeks(25, 6), resource: "masal", items: ["nisan"], summary: [["Kişi sayısı", "130 kişi, 13 masa"]] },
      { name: "Emre V.", inDays: inWeeks(26, 6), time: "19:00", minutes: 300, resource: "tutku", items: ["dugun"], summary: [["Kişi sayısı", "260 kişi, 26 masa"]] }
    ]
  }
};
// The panel lists the same halls, plus site visits.
const sessionTimes = SITE.sessions.map(({ name, time, minutes }) => ({ label: name, time, minutes }));
// Visit times are the ones the site offers: every full hour from opening, 30 minutes each, 10-19 while the hours are unknown.
const visitHours = [...new Set((SITE.hours || [[10, 19]]).filter(Boolean).flatMap(([open, close]) => Array.from({ length: Math.floor(close - open + .5) }, (_, i) => open + i)))].sort((a, b) => a - b);
SITE.panel.resources = [
  ...SITE.halls.map(({ id, name }) => ({ id, name, times: sessionTimes })),
  { id: "gezi", name: "Salon gezisi", times: visitHours.map(h => ({ time: `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`, minutes: 30 })) }
];
// Date messages belong to hall bookings, the visit message to site visits.
for (const key of ["confirm", "decline"]) SITE.panel.messages[key].resources = SITE.halls.map(h => h.id);
