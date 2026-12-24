/* Data of one demo. Field reference: TEMPLATE.md, filled example: config.example.js. Everything in __CAPITALS__ must be replaced. */
const SITE = {
  business: {
    name: "__NAME__",
    shortName: "__SHORT_NAME__", // brand in the header when there is no logo
    phone: "__PHONE__",
    whatsapp: "__WHATSAPP__",
    address: "__ADDRESS__",
    mapsQuery: "__MAPS_QUERY__",
    instagram: "",
    rating: null,
    reviewCount: null
  },

  // Monday first. null = closed: that weekday cannot be chosen in the calendar either.
  hours: null,
  hoursText: "",

  // surface: hero and planner background, accent: buttons and selected state, leaf: location areas and ticks.
  theme: { bg: "#FFFFFF", surface: "#A9DBF7", accent: "#D63E29", onAccent: "#FFFFFF", ink: "#1B2440", leaf: "#1C7A4C" },

  // sample: true shows the "Örnek görsel" caption. Set it to false for the business's own photos.
  // focus and zoom crop the hero photo inside the round panel (object-position and scale).
  images: {
    logo: "",
    hero: { src: "/_t/organizasyon/media/hero.webp", alt: "Bahçede çiçekler ve pastayla kurulmuş davet masası", focus: "46% 82%", zoom: 1.55, sample: true },
    services: null // optional photo under the services heading: { src, alt, sample }
  },

  copy: {
    title: "__DISTRICT_LOCATIVE__ nişan, kına ve doğum günü organizasyonu",
    text: "Tarihi, kişi sayısını ve renkleri seçin, teklif isteyin.",
    services: "İhtiyacınız olanları planınıza ekleyin. Teklif yalnızca seçtikleriniz için hazırlanır.",
    venuesTitle: ""
  },

  // Optional band between the hero and the events: { title, text, button: { label, message } }, see TEMPLATE.md. null hides it.
  highlight: null,

  // group "etkinlik": what is celebrated (one is chosen). group "ek": services added to the plan.
  // colors: palette suggested when this event is chosen, ids from SITE.colors. sign: example for the text on the panel.
  // image is optional: without it the event shows the balloon panel in its own colours.
  items: [
    { id: "nisan", group: "etkinlik", name: "Nişan ve söz", text: "Söz masası, arka plan, yüzük tepsisi ve çiçek düzeni.", unit: "başlangıç fiyatı", price: null, colors: ["beyaz", "pudra", "altin"], sign: "Elif ve Can", image: { src: "/_t/organizasyon/media/nisan.webp", alt: "Çiçekli arka plan önünde yüzük tepsisi ve nişan masası", sample: true } },
    { id: "dogumgunu", group: "etkinlik", name: "Doğum günü", text: "Pasta masası, balon süsleme ve üzerinde isim yazan pano.", unit: "başlangıç fiyatı", price: null, colors: ["pudra", "sari", "gok"], sign: "Defne 1 yaşında", image: { src: "/_t/organizasyon/media/dogum-gunu.webp", alt: "Pembe, sarı ve mavi balon zinciri önünde doğum günü masası", sample: true } },
    { id: "kina", group: "etkinlik", name: "Kına gecesi", text: "Kına tahtı, kına tepsisi, örtü ve ışık düzeni.", unit: "başlangıç fiyatı", price: null, colors: ["bordo", "altin", "kirmizi"], sign: "Zehra'nın kınası", image: { src: "/_t/organizasyon/media/kina.webp", alt: "Bordo tüllü kına tahtı, fenerler ve kına tepsisi", sample: true } },
    { id: "teklif", group: "etkinlik", name: "Evlilik teklifi", text: "İki kişilik masa, çiçek, mum ve yazı düzeni.", unit: "başlangıç fiyatı", price: null, colors: ["kirmizi", "beyaz"], sign: "Benimle evlenir misin?", image: { src: "/_t/organizasyon/media/teklif.webp", alt: "Terasta mumlar ve çiçekli halkayla hazırlanmış evlilik teklifi alanı", sample: true } },
    { id: "babyshower", group: "etkinlik", name: "Baby shower", text: "Balon süsleme, ikram masası ve bebeğin adının yazdığı pano.", unit: "başlangıç fiyatı", price: null, colors: ["gok", "beyaz", "gumus"], sign: "Hoş geldin Mira", image: { src: "/_t/organizasyon/media/baby.webp", alt: "Mavi ve beyaz balonlu baby shower ikram masası", sample: true } },
    // Sünnet düğünü has no default photo. Add this line when the business does it:
    // { id: "sunnet", group: "etkinlik", name: "Sünnet düğünü", text: "Sünnet tahtı, arka plan ve karşılama masası.", unit: "başlangıç fiyatı", price: null, colors: ["lacivert", "beyaz", "altin"], sign: "Kerem'in sünneti" },

    { id: "arkaplan", group: "ek", name: "Arka plan ve pano", text: "Fotoğraf çekilecek duvar, üzerinde isim veya yazı.", price: null },
    { id: "balon", group: "ek", name: "Balon süsleme", text: "Seçtiğiniz renklerde balon zinciri.", price: null },
    { id: "masa", group: "ek", name: "Masa süsleme", text: "Örtü, tabak altı, çiçek ve isim kartları.", price: null },
    { id: "ikram", group: "ek", name: "Pasta ve yemek ikramı", text: "Kişi sayınıza göre hazırlanır.", price: null },
    { id: "foto", group: "ek", name: "Fotoğraf çekimi", text: "Etkinlik boyunca fotoğrafçı.", price: null },
    { id: "ses", group: "ek", name: "DJ ve ses sistemi", text: "Müzik, mikrofon ve hoparlör.", price: null },
    { id: "animator", group: "ek", name: "Palyaço veya animatör", text: "Çocuklar için oyun ve yüz boyama.", price: null }
  ],

  // The business's own places: { id, name, panelName, title, text, image }, see config.example.js.
  // [] for firms that only come to the customer; the place step then just asks for the address.
  venues: [],
  offsite: true, // false when the business only works at its own venue

  guests: ["20'ye kadar", "20 – 40", "40 – 60", "60 – 100", "100 – 150", "150'den fazla"],

  // Balloon colours. metal: true draws a chrome balloon. palette: what the garland shows first (2 or 3 ids).
  colors: [
    { id: "beyaz", name: "beyaz", hex: "#FAFAF8" },
    { id: "krem", name: "krem", hex: "#F0E2C8" },
    { id: "pudra", name: "pudra pembe", hex: "#F3BFC0" },
    { id: "fusya", name: "fuşya", hex: "#D93A83" },
    { id: "mercan", name: "mercan", hex: "#F2705A" },
    { id: "kirmizi", name: "kırmızı", hex: "#D4262C" },
    { id: "bordo", name: "bordo", hex: "#7B1E32" },
    { id: "turuncu", name: "turuncu", hex: "#F08A33" },
    { id: "sari", name: "sarı", hex: "#F8CB45" },
    { id: "altin", name: "altın", hex: "#C9A045", metal: true },
    { id: "gumus", name: "gümüş", hex: "#B4B8BF", metal: true },
    { id: "adacayi", name: "adaçayı yeşili", hex: "#A3B597" },
    { id: "gok", name: "gök mavisi", hex: "#6FB8E6" },
    { id: "lacivert", name: "lacivert", hex: "#21386B" },
    { id: "lila", name: "lila", hex: "#B9A0DA" },
    { id: "siyah", name: "siyah", hex: "#26272D" }
  ],
  palette: ["mercan", "beyaz", "adacayi"],

  panel: {
    noun: "organizasyon", mode: "day", dateLabel: "etkinlik tarihi",
    capacity: 2,      // events the team can do on one day; the day shows as "dolu" after that
    holdNew: false,   // a quote request does not take the date until the owner confirms it
    resourceLabel: "Yer", resources: [], // filled from venues below
    itemLabel: "Etkinlik", itemsTitle: "Etkinlikler ve ek hizmetler", itemsTab: "Fiyatlar",
    rowFields: ["Saat"],
    messages: {
      offer: { label: "Teklif mesajı", on: ["new"], text: "Merhaba {ad}, {tarih} günkü organizasyonunuz için teklifimiz hazır. Ayrıntıları bu mesajın altına ekliyoruz. Uygunsa tarihi adınıza ayıralım. {isletme}" },
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, {tarih} günkü organizasyonunuz kesinleşti. Etkinlik: {hizmet}. Görüşmek üzere, {isletme}" },
      remind: { label: "Etkinlik öncesi detay teyidi", text: "Merhaba {ad}, {tarih} günkü organizasyonunuz yaklaşıyor. Kişi sayısı, renkler ve panodaki yazı konuştuğumuz gibi mi? Değişiklik varsa yazmanız yeterli. {isletme}" }
    },
    // Shown as "örnek" in the panel, built like a request from the site: the event in items, the rest in summary. Two records on the same day make that day full in the calendar.
    samples: [
      { name: "Merve A.", inDays: 0, items: ["dogumgunu"], summary: [["Saat", "15:00"], ["Kişi sayısı", "20 – 40"], ["Hizmetler", "Balon süsleme, Pasta ve yemek ikramı"], ["Renkler", "pudra pembe, beyaz"], ["Pano yazısı", "Asya 3 yaşında"]] },
      { name: "Selin Ç.", inDays: 3, items: ["nisan"], summary: [["Saat", "19:00"], ["Kişi sayısı", "60 – 100"], ["Hizmetler", "Arka plan ve pano, Fotoğraf çekimi"], ["Renkler", "beyaz, altın"]] },
      { name: "Hakan Y.", inDays: 3, items: ["dogumgunu"], summary: [["Saat", "14:00"], ["Kişi sayısı", "40 – 60"], ["Hizmetler", "Balon süsleme, DJ ve ses sistemi"], ["Renkler", "lacivert, beyaz, altın"], ["Pano yazısı", "Kerem 1 yaşında"]] },
      { name: "Büşra D.", inDays: 9, items: ["kina"], summary: [["Saat", "20:00"], ["Kişi sayısı", "60 – 100"], ["Hizmetler", "Masa süsleme, DJ ve ses sistemi"], ["Renkler", "kırmızı, altın"]] },
      { name: "Gizem T.", inDays: 9, items: ["babyshower"], summary: [["Saat", "13:00"], ["Kişi sayısı", "20 – 40"], ["Hizmetler", "Balon süsleme"], ["Renkler", "lila, beyaz"]] },
      { name: "Oğuz K.", inDays: 17, items: ["teklif"], summary: [["Saat", "20:00"], ["Kişi sayısı", "20'ye kadar"], ["Hizmetler", "Masa süsleme"], ["Renkler", "kırmızı, beyaz"]] },
      { name: "Derya S.", inDays: 24, items: ["nisan"], status: "new", summary: [["Kişi sayısı", "40 – 60"], ["Hizmetler", "Balon süsleme, Pasta ve yemek ikramı"], ["Renkler", "beyaz, adaçayı yeşili"], ["Pano yazısı", "Derya ve Emre"]] }
    ]
  },

  // Real Google reviews only: { who: "Ayşe K.", text: "…" }, shortened without changing the meaning. [] hides the section.
  reviews: []
};

// The panel's places come from venues, plus the customer's own address.
if (SITE.venues.length) SITE.panel.resources = [...SITE.venues.map(v => ({ id: v.id, name: v.panelName, capacity: 1 })), ...(SITE.offsite ? [{ id: "dis", name: "Müşterinin mekanı" }] : [])];
