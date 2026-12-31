const inWeeks = (week, weekday) => week * 7 + weekday - ((new Date().getDay() + 6) % 7 + 1);

const SITE = {
  business: {
    name: "Zambak Düğün ve Davet Salonu",
    shortName: "Zambak Düğün",
    phone: "0505 396 88 37",
    whatsapp: "905053968837",
    address: "Esenyalı Mahallesi, Zambak Sk. No:5, 34903 Pendik / İstanbul",
    mapsQuery: "Zambak Düğün ve Davet Salonu Pendik",
    instagram: "zambakdugundavet",
    rating: 4.9,
    reviewCount: 274
  },
  hours: [[9, 23], [9, 23], [9, 23], [9, 23], [9, 23], [9, 23], [9, 23]],
  hoursText: "Her gün 09:00 – 23:00",
  theme: { bg: "#FBFBFE", surface: "#EAECF6", accent: "#1D2A57", onAccent: "#FFFFFF", ink: "#141829" },

  images: {
    logo: null,
    hero: { src: "/_t/dugun/media/gelin-masasi.webp", alt: "Beyaz çiçeklerle süslenmiş gelin ve damat masası", sample: true, focus: "50% 40%" },
    included: { src: "/_t/dugun/media/masa.webp", alt: "Beyaz örtülü yuvarlak masada tabaklar, bardaklar ve çiçek", sample: true },
    visit: { src: "/_t/dugun/media/sahne.webp", alt: "Dans pistinde dans eden gelin ve damat, arkada misafir masaları", sample: true }
  },

  copy: {
    hero: {
      title: "Esenyalı'da düğün için boş günleri görün",
      text: "Salonumuzda düğün, kına ve sıra gecesi yapılıyor. Ayı seçin, boş günleri görün."
    },
    halls: { title: "Beyaz çiçeklerle süslenen salon", text: "Düğününüzü, kınanızı ya da sıra gecenizi bu salonda yapabilirsiniz.", nav: "Salon", label: "Salon" },
    plan: {
      title: "Misafirleriniz kaç masa eder?",
      text: "Kişi sayısını değiştirin, masalar pistin çevresine yerleşsin. Her masa 10 kişilik.",
      note: "Şema örnektir. Kesin yerleşimi ve salonun kaç kişi aldığını sizinle görüşürken netleştiririz."
    },
    request: { title: "Teklif isteyin", text: "Tarihinizi, kişi sayınızı ve isteklerinizi yazın, size teklifle dönelim." },
    visit: { title: "Önce gelip salonu görün", text: "Gün ve saat seçin, salonu yerinde gösterelim." },
    included: { title: "Salonda neler var" },
    directions: ""
  },

  halls: [
    {
      id: "salon-1", name: "Salon", capacity: null, use: ["dugun", "kina", "sira", "davet"], plan: "orta",
      text: "Bir tarih seçin, akşam ve öğleden sonra için boş yer var mı görün.",
      images: [
        { src: "/_t/dugun/media/hero.webp", alt: "Beyaz örtülü yuvarlak masalarla hazırlanmış geniş ve aydınlık salon", sample: true },
        { src: "/_t/dugun/media/kina.webp", alt: "Kına için kırmızı tül, minderler ve bakır tepsiyle hazırlanmış köşe", sample: true }
      ]
    }
  ],
  sessions: [
    { id: "aksam", name: "Akşam", time: "19:00", minutes: 300 },
    { id: "ogle", name: "Öğleden sonra", time: "13:00", minutes: 240 }
  ],
  guests: { min: 50, max: 500, start: 200, perTable: 10 },

  items: [
    { id: "dugun", name: "Düğün", price: null, unit: "kişi başı" },
    { id: "kina", name: "Kına", price: null, unit: "kişi başı" },
    { id: "sira", name: "Sıra gecesi", price: null, unit: "kişi başı" },
    { id: "davet", name: "Başka bir davet", price: null, unit: "kişi başı" }
  ],
  wishes: ["Canlı müzik", "Çiçek süslemesi"],

  included: [
    { name: "Solist", text: "Düğünlerde solist sahneye çıkıyor." },
    { name: "Beyaz çiçekler", text: "Salon beyaz çiçeklerle süsleniyor." },
    { name: "Sıra gecesi", text: "Düğün ve kınanın yanında sıra gecesi için de salonu ayırtabilirsiniz." },
    { name: "Ali Bey ve Aysel Hanım", text: "Salonun sahipleri. Etkinliğinizde yanınızda oluyorlar." }
  ],

  faq: [
    { q: "Salonu görmeye ne zaman gelebiliriz?", a: "Her gün 09:00 ile 23:00 arasında. Yukarıdan gün ve saat seçmeniz yeterli." },
    { q: "Sıra gecesi yapabilir miyiz?", a: "Evet. Teklif isterken etkinlik olarak sıra gecesini seçin." },
    { q: "Düğünde canlı müzik var mı?", a: "Evet, solistimiz var. Teklif isterken canlı müziği işaretleyin." }
  ],

  reviews: [
    { who: "Aydın Ü.", text: "Salon sahipleri Ali Bey ve Aysel Hanım'ın samimi yaklaşımı için teşekkür ederiz. Salonun temiz, ferah ve bembeyaz çiçeklerle bezenmiş olması harikaydı. Sıra gecemiz için misafirlerimizden de olumlu geri dönüşler aldık." },
    { who: "Yasemin", text: "Ailede ilk düğünümüzdü, tecrübesiz idik ama salon sahipleri kendi düğünleri gibi canla başla her dakika yanımızda oldular. Solistleri inanılmaz enerjik." },
    { who: "İrem Ç.", text: "Kına gecem için tercih ettiğim bu güzel mekândan gerçekten çok memnun kaldım. Baştan sona her şey tam istediğim gibiydi." },
    { who: "Cemile Ö.", text: "Aysel Hanım ve Ali Bey'in ev sahipliğinde bir sıra gecesi düzenledik. Salon çok temiz ve düzenliydi." }
  ],

  panel: {
    noun: "talep", dateLabel: "etkinlik tarihi", mode: "day", capacity: 1, holdNew: false,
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
      { name: "Merve K.", inDays: inWeeks(24, 6), time: "19:00", minutes: 300, resource: "salon-1", items: ["dugun"], status: "new", summary: [["Seans", "Akşam"], ["Kişi sayısı", "260 kişi, 26 masa"], ["İstekler", "Canlı müzik"]] },
      { name: "Ece T.", inDays: inWeeks(6, 6), resource: "salon-1", items: ["kina"], summary: [["Kişi sayısı", "120 kişi, 12 masa"]] },
      { name: "Gizem S.", inDays: inWeeks(17, 7), time: "19:00", minutes: 300, resource: "salon-1", items: ["dugun"], summary: [["Kişi sayısı", "220 kişi, 22 masa"]] },
      { name: "Onur B.", inDays: inWeeks(22, 6), resource: "salon-1", items: ["dugun"], summary: [["Kişi sayısı", "300 kişi, 30 masa"]] },
      { name: "Kübra E.", inDays: inWeeks(23, 5), time: "19:00", minutes: 300, resource: "salon-1", items: ["kina"], summary: [["Kişi sayısı", "110 kişi, 11 masa"]] },
      { name: "Tolga M.", inDays: inWeeks(23, 7), resource: "salon-1", items: ["dugun"], summary: [["Kişi sayısı", "240 kişi, 24 masa"]] },
      { name: "Murat D.", inDays: inWeeks(25, 5), time: "19:00", minutes: 300, resource: "salon-1", items: ["sira"], summary: [["Kişi sayısı", "90 kişi, 9 masa"]] },
      { name: "Aslı G.", inDays: inWeeks(25, 6), resource: "salon-1", items: ["dugun"], summary: [["Kişi sayısı", "280 kişi, 28 masa"]] },
      { name: "Emre V.", inDays: inWeeks(26, 6), time: "19:00", minutes: 300, resource: "salon-1", items: ["dugun"], summary: [["Kişi sayısı", "200 kişi, 20 masa"]] }
    ]
  }
};

const sessionTimes = SITE.sessions.map(({ name, time, minutes }) => ({ label: name, time, minutes }));
const visitHours = [...new Set((SITE.hours || [[10, 19]]).filter(Boolean).flatMap(([open, close]) => Array.from({ length: Math.floor(close - open + .5) }, (_, i) => open + i)))].sort((a, b) => a - b);
SITE.panel.resources = [
  ...SITE.halls.map(({ id, name }) => ({ id, name, times: sessionTimes })),
  { id: "gezi", name: "Salon gezisi", times: visitHours.map(h => ({ time: `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`, minutes: 30 })) }
];
for (const key of ["confirm", "decline"]) SITE.panel.messages[key].resources = SITE.halls.map(h => h.id);
SITE.panel.samples = SITE.panel.samples.filter(s => SITE.panel.resources.some(r => r.id === s.resource));
