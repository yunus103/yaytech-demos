/* Annotated example: Pelinin Organizasyon Evi, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Pelinin Organizasyon Evi",
    shortName: "Pelinin Organizasyon Evi", // brand in the header when there is no logo
    phone: "0537 929 09 07",
    whatsapp: "905379290907",
    address: "Gürpınar, Mil Sk. No:1, 34520 Beylikdüzü / İstanbul",
    mapsQuery: "Pelinin Organizasyon Evi Beylikdüzü",
    instagram: "",
    rating: 4.7,
    reviewCount: 362
  },

  // Monday first. null = closed: that weekday cannot be chosen in the calendar either.
  hours: [null, [10, 19], [10, 19], [10, 19], [10, 19], [10, 19], [10, 19]],
  hoursText: "Salıdan pazara 10:00 – 19:00, pazartesi kapalı",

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
    title: "Beylikdüzü'nde nişan, kına ve doğum günü organizasyonu",
    text: "Gürpınar'daki bahçemizde ve kapalı salonumuzda. Renklerinizi ve tarihinizi seçin, teklif isteyin.",
    services: "İhtiyacınız olanları planınıza ekleyin. Teklif yalnızca seçtikleriniz için hazırlanır.",
    venuesTitle: "Gürpınar'daki bahçemiz ve kapalı salonumuz"
  },

  // Optional band between the hero and the events, see TEMPLATE.md. Questions about the entrance and parking are answered in the contact section.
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

    { id: "arkaplan", group: "ek", name: "Arka plan ve pano", text: "Fotoğraf çekilecek duvar, üzerinde isim veya yazı.", price: null },
    { id: "balon", group: "ek", name: "Balon süsleme", text: "Seçtiğiniz renklerde balon zinciri.", price: null },
    { id: "masa", group: "ek", name: "Masa süsleme", text: "Örtü, tabak altı, çiçek ve isim kartları.", price: null },
    { id: "ikram", group: "ek", name: "Pasta ve yemek ikramı", text: "Kişi sayınıza göre hazırlanır.", price: null },
    { id: "foto", group: "ek", name: "Fotoğraf çekimi", text: "Etkinlik boyunca fotoğrafçı.", price: null },
    { id: "ses", group: "ek", name: "DJ ve ses sistemi", text: "Müzik, mikrofon ve hoparlör.", price: null }
  ],

  // The business's own places. [] for firms that only come to the customer; the place step then just asks for the address.
  // image is optional; photos show only for the places that have one.
  venues: [
    { id: "bahce", name: "Bahçemizde", panelName: "Bahçe", title: "Bahçe", text: "Açık havada nişan, kına ve doğum günü için.", image: { src: "/_t/organizasyon/media/hero-d.webp", alt: "Ağaçlı bahçede kurulmuş davet masası", sample: true } },
    { id: "salon", name: "Kapalı salonumuzda", panelName: "Kapalı salon", title: "Kapalı salon", text: "Kış aylarında ve yağmurlu günlerde." }
  ],
  offsite: false, // false when the business only works at its own venue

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
      { name: "Merve A.", inDays: 0, resource: "salon", items: ["dogumgunu"], summary: [["Saat", "15:00"], ["Kişi sayısı", "20 – 40"], ["Hizmetler", "Balon süsleme, Pasta ve yemek ikramı"], ["Renkler", "pudra pembe, beyaz"], ["Pano yazısı", "Asya 3 yaşında"]] },
      { name: "Selin Ç.", inDays: 3, resource: "bahce", items: ["nisan"], summary: [["Saat", "19:00"], ["Kişi sayısı", "60 – 100"], ["Hizmetler", "Arka plan ve pano, Fotoğraf çekimi"], ["Renkler", "beyaz, altın"]] },
      { name: "Hakan Y.", inDays: 3, resource: "salon", items: ["dogumgunu"], summary: [["Saat", "14:00"], ["Kişi sayısı", "40 – 60"], ["Hizmetler", "Balon süsleme, DJ ve ses sistemi"], ["Renkler", "lacivert, beyaz, altın"], ["Pano yazısı", "Kerem 1 yaşında"]] },
      { name: "Büşra D.", inDays: 9, resource: "bahce", items: ["kina"], summary: [["Saat", "20:00"], ["Kişi sayısı", "60 – 100"], ["Hizmetler", "Masa süsleme, DJ ve ses sistemi"], ["Renkler", "kırmızı, altın"]] },
      { name: "Gizem T.", inDays: 9, resource: "salon", items: ["babyshower"], summary: [["Saat", "13:00"], ["Kişi sayısı", "20 – 40"], ["Hizmetler", "Balon süsleme"], ["Renkler", "lila, beyaz"]] },
      { name: "Oğuz K.", inDays: 17, resource: "bahce", items: ["teklif"], summary: [["Saat", "20:00"], ["Kişi sayısı", "20'ye kadar"], ["Hizmetler", "Masa süsleme"], ["Renkler", "kırmızı, beyaz"]] },
      { name: "Derya S.", inDays: 24, resource: "bahce", items: ["nisan"], status: "new", summary: [["Kişi sayısı", "40 – 60"], ["Hizmetler", "Balon süsleme, Pasta ve yemek ikramı"], ["Renkler", "beyaz, adaçayı yeşili"], ["Pano yazısı", "Derya ve Emre"]] }
    ]
  },

  // Real Google reviews, shortened without changing the meaning. First name and initial.
  reviews: [
    { who: "Yaren T.", text: "28 Ağustos 2026'da hayallerimin ötesinde bir nişan gerçekleştirdik. Misafirlerimiz yemeklere, ilgiye, alana o kadar bayıldı ki anlatamam. Fotoğraf en çekindiğimiz şeydi ama ekip bizi çok rahatlattı. İçimde hiç şu da olsaydı diyebileceğim bir şey kalmadı." },
    { who: "İnci U.", text: "Zeynep Hanım ve Pelin Hanım'ın güler yüzlülüğü eşliğinde oğlumun bir yaş doğum gününü sıkıntısız, çok güzel bir şekilde kutladık." },
    { who: "Berşah B.", text: "Mekânın her köşesi, süslemeler ve tüm detaylar hayalimizden bile güzel hazırlanmıştı. En özel günümüzün telaşını bizim için kolaylaştırdınız." },
    { who: "Ayşemen E.", text: "Kendimizi tamamen Pelin Hanım ve Zeynep Hanım'ın ellerine bıraktık. Acaba şu an ne yapacağız diyebileceğimiz hiçbir an olmadı. Mekan, düzen, yemekler, müzik, her şey kusursuzdu." }
  ]
};

// The panel's places come from venues, plus the customer's own address.
if (SITE.venues.length) SITE.panel.resources = [...SITE.venues.map(v => ({ id: v.id, name: v.panelName, capacity: 1 })), ...(SITE.offsite ? [{ id: "dis", name: "Müşterinin mekanı" }] : [])];
