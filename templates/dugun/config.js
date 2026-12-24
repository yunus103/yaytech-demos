/* Demo data. Field reference: TEMPLATE.md. Filled example: templates/dugun/config.example.js.
   Replace every UPPER_CASE placeholder between double underscores. Unknown facts stay empty, null or []: their section hides. */

// Sample bookings must fall on weekends: days from today to a weekday (5 = Friday, 6 = Saturday, 7 = Sunday), `week` weeks ahead.
const inWeeks = (week, weekday) => week * 7 + weekday - ((new Date().getDay() + 6) % 7 + 1);

const SITE = {
  business: {
    name: "__BUSINESS_NAME__",
    shortName: "__SHORT_NAME__",
    phone: "__PHONE__",
    whatsapp: "__WHATSAPP_90XXXXXXXXXX__",
    address: "__ADDRESS__",
    mapsQuery: "__MAPS_QUERY__",
    instagram: "",
    rating: null,         // shown only from 4.5 up
    reviewCount: null
  },
  hours: null,            // office hours, Monday first: [[9, 20], …], null for a closed day; whole field null when unknown
  hoursText: "",
  theme: { bg: "#FBFDFC", surface: "#E9F1EC", accent: "#12372A", onAccent: "#FFFFFF", ink: "#13211B" },

  images: {
    logo: null,           // optional path; without it the name set in type is the brand
    hero: { src: "/_t/dugun/media/sahne.webp", focus: "56% 36%", alt: "Dans pistinde dans eden gelin ve damat, arkada misafir masaları", sample: true },
    included: { src: "/_t/dugun/media/masa.webp", alt: "Beyaz örtülü yuvarlak masada tabaklar, bardaklar ve çiçek", sample: true },
    visit: null           // optional, desktop only: next to the visit booking
  },

  copy: {
    hero: {
      title: "Düğün ya da kına tarihiniz boş mu?",
      text: "__HERO_TEXT__"   // where + which halls, one sentence, then: "Ayı seçin, boş günleri görün."
    },
    halls: { title: "Salonumuz", text: "", nav: "Salon", label: "Salon" },
    plan: {
      title: "Misafirleriniz kaç masa eder?",
      text: "Kişi sayısını değiştirin, masalar pistin çevresine yerleşsin. Her masa 10 kişilik.",
      note: "Şema örnektir. Kesin yerleşimi ve salonun kaç kişi aldığını sizinle görüşürken netleştiririz."
    },
    request: { title: "Teklif isteyin", text: "Tarihinizi, kişi sayınızı ve isteklerinizi yazın, size teklifle dönelim." },
    visit: { title: "Önce gelip salonu görün", text: "Gün ve saat seçin, salonu yerinde gösterelim." },
    included: { title: "Salonda neler var" },
    directions: ""        // landmark, metro or bus stop, floor, car park; "" hides it
  },

  // Halls, gardens or rooms. capacity: people, null when unknown (no limit check). use: ids from `items`.
  // plan: "orta" = dance floor in the middle, "on" = dance floor at the front with tables on three sides.
  // Two halls: copy the block with id "salon-2" and give both their real names.
  halls: [
    {
      id: "salon-1", name: "Salon", capacity: null, use: ["dugun", "nisan", "kina"], plan: "orta",
      text: "Tarihinizi seçin, boş seansları hemen görün.",   // replace with facts: floor position, what the hall is used for
      images: [
        { src: "/_t/dugun/media/hero.webp", alt: "Yuvarlak masaları ve ortada dans pisti olan aydınlatılmış düğün salonu", sample: true },
        { src: "/_t/dugun/media/gelin-masasi.webp", alt: "Çiçeklerle süslenmiş gelin ve damat masası", sample: true }
      ]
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
    { id: "sunnet", name: "Sünnet", price: null, unit: "kişi başı" },
    { id: "kurumsal", name: "Kurumsal davet", price: null, unit: "kişi başı" }
  ],
  // What visitors may ask to have in the quote. [] removes the step.
  wishes: ["Yemek", "Fotoğraf ve video", "Orkestra veya DJ", "Süsleme", "Gelin odası"],

  // Only what is known to exist at the venue: { name: "Klima ve ısıtma", text: "…" }. [] hides the section.
  included: [],

  // a: null hides the question.
  faq: [
    { q: "Otopark var mı?", a: null },
    { q: "Toplu taşımayla nasıl gelinir?", a: null },
    { q: "Dışarıdan fotoğrafçı getirebilir miyiz?", a: null },
    { q: "Yemeği dışarıdan getirebilir miyiz?", a: null },
    { q: "Kapora ne kadar, tarih değişirse ne oluyor?", a: null }
  ],

  // Real Google reviews only: { who: "Ayşe K.", text: "…" }
  reviews: [],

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
    // Records without a time close the hall for the whole day. Samples of a hall that is not listed above are dropped.
    samples: [
      { name: "Selin A.", inDays: 0, time: "14:00", minutes: 30, resource: "gezi" },
      { name: "Hakan Y.", inDays: 1, time: "17:00", minutes: 30, resource: "gezi" },
      { name: "Merve K.", inDays: inWeeks(24, 6), time: "19:00", minutes: 300, resource: "salon-1", items: ["dugun"], status: "new", summary: [["Seans", "Akşam"], ["Kişi sayısı", "320 kişi, 32 masa"], ["İstekler", "Yemek, Fotoğraf ve video, Süsleme"]] },
      { name: "Ece T.", inDays: inWeeks(6, 6), resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "150 kişi, 15 masa"]] },
      { name: "Burcu D.", inDays: inWeeks(6, 6), resource: "salon-2", items: ["kina"], summary: [["Kişi sayısı", "120 kişi, 12 masa"]] },
      { name: "Gizem S.", inDays: inWeeks(17, 7), time: "19:00", minutes: 300, resource: "salon-1", items: ["dugun"], summary: [["Kişi sayısı", "280 kişi, 28 masa"]] },
      { name: "Onur B.", inDays: inWeeks(22, 6), resource: "salon-1", items: ["dugun"], summary: [["Kişi sayısı", "400 kişi, 40 masa"]] },
      { name: "Yasemin Ç.", inDays: inWeeks(22, 6), resource: "salon-2", items: ["kina"], summary: [["Kişi sayısı", "140 kişi, 14 masa"]] },
      { name: "Kübra E.", inDays: inWeeks(23, 5), time: "19:00", minutes: 300, resource: "salon-1", items: ["kina"], summary: [["Kişi sayısı", "110 kişi, 11 masa"]] },
      { name: "Kübra E.", inDays: inWeeks(23, 7), resource: "salon-1", items: ["dugun"], summary: [["Kişi sayısı", "300 kişi, 30 masa"]] },
      { name: "Tolga M.", inDays: inWeeks(23, 7), resource: "salon-2", items: ["sunnet"], summary: [["Kişi sayısı", "160 kişi, 16 masa"]] },
      { name: "Aslı G.", inDays: inWeeks(25, 6), resource: "salon-1", items: ["dugun"], summary: [["Kişi sayısı", "350 kişi, 35 masa"]] },
      { name: "Nur P.", inDays: inWeeks(25, 6), resource: "salon-2", items: ["nisan"], summary: [["Kişi sayısı", "130 kişi, 13 masa"]] },
      { name: "Emre V.", inDays: inWeeks(26, 6), time: "19:00", minutes: 300, resource: "salon-1", items: ["dugun"], summary: [["Kişi sayısı", "260 kişi, 26 masa"]] }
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
SITE.panel.samples = SITE.panel.samples.filter(s => SITE.panel.resources.some(r => r.id === s.resource));
