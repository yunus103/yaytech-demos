const SITE = {
  business: {
    name: "Ponte Mobil Pet Kuaför",
    shortName: "Ponte Mobil Pet Kuaför",
    phone: "0541 410 45 45",
    whatsapp: "905414104545",
    address: "Suadiye Mah. Emin Ali Paşa Cad. No:36, 34740 Kadıköy / İstanbul",
    mapsQuery: "Ponte Mobil Pet Kuaför Suadiye",
    mapsUrl: "https://maps.google.com/?cid=5565430331910088304",
    instagram: "",
    rating: 5,
    reviewCount: 121,
    ratingDate: "2 Ocak 2027"
  },

  hours: [[9, 19], [9, 19], [9, 19], [9, 19], [9, 19], [9, 19], null],
  hoursText: "Pazartesiden cumartesiye 09:00 – 19:00. Pazar kapalı.",

  theme: { bg: "#FFFFFF", surface: "#FBEBC3", accent: "#A8430F", onAccent: "#FFFFFF", ink: "#2A1B12" },

  images: {
    logo: "",
    otel: { src: "/_t/petkuafor/media/otel.webp", alt: "Aydınlık bir odada yan yana köpek yatakları, birinde uyuyan bir köpek, yerde su kapları", sample: true }
  },

  copy: {
    hero: {
      title: "Kapınıza gelen kedi ve köpek kuaförü",
      text: "Bakım aracımız evinizin önüne gelir. Hayvanınızın boyuna dokunun, süreyi ve boş saatleri görün."
    },
    shop: ""
  },

  highlight: {
    title: "Bakım evinizin önünde, aracın içinde yapılır",
    text: "Hayvanınızı kapıdan alırız, bakımı bitince yine kapıda teslim ederiz. Randevuda adresinizi yazın ve aracın geleceği saati seçin."
  },

    sizes: [
    { id: "kedi", name: "Kedi", short: "Kedi", example: "Kısa ve uzun tüylü bütün kediler", weight: "", heightCm: 37, image: { src: "/_t/petkuafor/media/boy-kedi.webp", width: 518, height: 270, sample: true } },
    { id: "kucuk", name: "Küçük ırk", short: "Küçük", example: "Maltese, Pomeranian, Yorkshire Terrier", weight: "8 kg'a kadar", heightCm: 38, selected: true, image: { src: "/_t/petkuafor/media/boy-kucuk.webp", width: 376, height: 277, sample: true } },
    { id: "orta", name: "Orta ırk", short: "Orta", example: "Cocker Spaniel, Beagle, Fransız Bulldog", weight: "8 – 20 kg", heightCm: 56, image: { src: "/_t/petkuafor/media/boy-orta.webp", width: 592, height: 412, sample: true } },
    { id: "buyuk", name: "Büyük ırk", short: "Büyük", example: "Golden Retriever, Labrador, Husky", weight: "20 – 40 kg", heightCm: 80, image: { src: "/_t/petkuafor/media/boy-buyuk.webp", width: 808, height: 586, sample: true } },
    { id: "dev", name: "Dev ırk", short: "Dev", example: "Kangal, Bernese, Saint Bernard", weight: "40 kg üstü", heightCm: 89, image: { src: "/_t/petkuafor/media/boy-dev.webp", width: 855, height: 650, sample: true } }
  ],

    services: [
    { id: "tam", name: "Tam bakım", text: "Yıkama, kurutma, tarama, tıraş, tırnak ve kulak temizliği", minutes: { kedi: 75, kucuk: 75, orta: 105, buyuk: 135, dev: 180 }, prices: null, repeatDays: 45 },
    { id: "tiras", name: "Tıraş", text: "Makasla ya da makineyle, istediğiniz boyda", minutes: { kedi: 45, kucuk: 45, orta: 60, buyuk: 90, dev: 120 }, prices: null, repeatDays: 45 },
    { id: "yikama", name: "Yıkama ve tarama", text: "Şampuan, kurutma ve ölü tüyün alınması", minutes: { kedi: 45, kucuk: 45, orta: 60, buyuk: 75, dev: 105 }, prices: null, repeatDays: 45 },
    { id: "tirnak", name: "Tırnak kesimi", text: "Tam bakım almadan da isteyebilirsiniz", minutes: 15, prices: null }
  ],
  sampleMinutes: true,
  travelMinutes: 30,

    questions: [
    { id: "kitik", row: "Kıtık", label: "Tüyünde kıtık var mı?", hint: "Kıtık, dolaşıp topaklanmış ve tarak girmeyen tüydür.", options: [{ name: "Yok" }, { name: "Biraz", extraMinutes: 15 }, { name: "Çok", extraMinutes: 30 }] },
    { id: "kesim", row: "Kesim", label: "Tıraş nasıl olsun?", services: ["tam", "tiras"], options: [{ name: "Makasla, uzun kalsın" }, { name: "Makineyle, kısa" }, { name: "Kuaför önersin" }] },
    { id: "huy", row: "Huyu", label: "Bakımda nasıl durur?", options: [{ name: "Sakin" }, { name: "Huysuz", extraMinutes: 15 }, { name: "Bilmiyorum" }] },
    { id: "park", row: "Park yeri", label: "Evin önünde aracın duracağı yer var mı?", options: [{ name: "Var" }, { name: "Yok" }, { name: "Bilmiyorum" }] },
    { id: "ilk", row: "İlk bakımı", label: "İlk kuaför bakımı mı?", options: [{ name: "Evet" }, { name: "Hayır" }] }
  ],

  hotel: null,

  works: [
    { title: "Tıraş", text: "Makasla uzun bırakılır ya da makineyle kısaltılır. İstediğiniz kesimin fotoğrafını randevunuza ekleyebilirsiniz.", image: { src: "/_t/petkuafor/media/hero.webp", alt: "Bakım masasında duran küçük beyaz bir köpeğin yüzü makasla düzeltiliyor", sample: true } },
    { title: "Yıkama ve kurutma", text: "Tüy önce taranır, kıtık varsa açılır. Sonra yıkanır, durulanır ve kurutulur.", image: { src: "/_t/petkuafor/media/banyo.webp", alt: "Islak bir köpek çelik küvette duş başlığıyla durulanıyor", sample: true } },
    { title: "Kedi bakımı", text: "Kedinizi kapıda taşıma çantasında teslim edin. Huysuzsa randevuda işaretleyin, ona daha uzun süre ayrılır.", image: { src: "/_t/petkuafor/media/kedi-tiras.webp", alt: "Havlunun üstünde yatan uzun tüylü bir kedi çelik tarakla taranıyor", sample: true } }
  ],

  panel: {
    noun: "randevu", mode: "time",
    capacity: 1,
    resourceLabel: "Ekip",

    resources: [
      { id: "kuafor", name: "Araç", capacity: 1 },
      { id: "otel", name: "Otel", capacity: 8, times: [1, 2, 3, 4, 5, 6, 7, 10, 14].map(n => ({ label: `${n} gece`, time: "12:00", minutes: n * 1440 })) }
    ],
    itemLabel: "Hizmet", itemsTitle: "Boya göre fiyatlar", itemsTab: "Fiyatlar",
    rowFields: ["Hayvan", "Adres"],

    messages: {
      confirm: { label: "Onay mesajı", resources: ["kuafor"], text: "Merhaba {ad}, {İş} randevunuz onaylandı. Aracımız {tarih} günü saat {saat} gibi kapınızda olacak. Evde olmayacaksanız bu mesaja yazmanız yeterli. {isletme}" },
      stay: { label: "Otel onayı", on: ["ok"], resources: ["otel"], text: "Merhaba {ad}, otelde {Süre} {Seans} konaklama için yeriniz ayrıldı. Giriş günü {tarih}. Gelirken aşı karnesini ve alıştığı mamayı getirmeniz yeterli. {isletme}" },
      remind: { label: "Hatırlatma", resources: ["kuafor"], text: "Merhaba {ad}, aracımız {tarih} günü saat {saat} gibi kapınızda olacak. Saat size uymuyorsa bu mesaja yazmanız yeterli. {isletme}" },
      road: { label: "Yola çıktık", on: ["ok"], resources: ["kuafor"], text: "Merhaba {ad}, yola çıktık, adresinize geliyoruz. Yaklaşınca arayacağız. {isletme}" },
      ready: { label: "Bakım bitti", resources: ["kuafor"], text: "Merhaba {ad}, bakım bitti, {Hayvan} hazır. Kapınıza getiriyoruz. {isletme}" },
      daily: { label: "Otelden günlük haber (noktalı yeri siz yazın)", on: ["ok"], resources: ["otel"], text: "Merhaba {ad}, otelden bugünkü haber: {Hayvan} ... Fotoğrafını da gönderiyorum. Sormak istediğiniz olursa buradan yazın. {isletme}" },
      again: { label: "Bakım zamanı", on: ["done"], text: "Merhaba {ad}, son bakımı {tarih} günü yapmıştık, {Hayvan} için yeni bakım zamanı geldi. Size uyan günü yazarsanız kapınıza gelelim. {isletme}" }
    },
    recall: { title: "Bakım zamanı gelenler", hint: "Son bakımının üzerinden 6 hafta geçenler. Dokunun, hazır mesajı gönderin.", message: "again", early: 0 },

    samples: [
      { name: "Ebru S.", inDays: 0, time: "11:00", minutes: 75, resource: "kuafor", items: ["tam-kucuk"], summary: [["Hayvan", "Köpük"], ["Cinsi", "Pomeranian"], ["Adres", "Suadiye, örnek adres"], ["Kıtık", "Yok"], ["Huyu", "Sakin"]] },
      { name: "Serkan T.", inDays: 0, time: "15:30", minutes: 135, resource: "kuafor", items: ["tam-buyuk"], summary: [["Hayvan", "Simba"], ["Cinsi", "Golden Retriever"], ["Adres", "Erenköy, örnek adres"], ["Kıtık", "Biraz"], ["Huyu", "Sakin"]] },
      { name: "Gizem A.", inDays: 0, days: 4, resource: "otel", items: ["otel"], summary: [["Hayvan", "Fındık"], ["Cinsi", "Beagle"], ["Boy", "Orta ırk"], ["Süre", "3 gece"], ["Beslenme", "Sabah ve akşam birer kap kendi maması"], ["Aşı karnesi", "Var"]] },
      { name: "Aslı D.", inDays: 1, time: "10:00", minutes: 60, resource: "kuafor", items: ["tiras-kedi"], summary: [["Hayvan", "Minnoş"], ["Cinsi", "İran kedisi"], ["Adres", "Bostancı, örnek adres"], ["Kıtık", "Çok"], ["Kesim", "Makineyle, kısa"], ["Huyu", "Huysuz"]] },
      { name: "Volkan K.", inDays: 1, time: "13:30", minutes: 105, resource: "kuafor", items: ["tam-orta"], summary: [["Hayvan", "Şeker"], ["Cinsi", "Cocker Spaniel"], ["Adres", "Göztepe, örnek adres"], ["Kıtık", "Yok"], ["Huyu", "Sakin"]] },
      { name: "Tuğçe Ç.", inDays: 3, time: "10:00", minutes: 180, resource: "kuafor", items: ["tam-dev"], status: "new", summary: [["Hayvan", "Toros"], ["Cinsi", "Kangal"], ["Adres", "Kozyatağı, örnek adres"], ["Kıtık", "Biraz"], ["Huyu", "Bilmiyorum"], ["İlk bakımı", "Evet"]] },
      { name: "Nazlı Y.", inDays: -46, time: "12:00", minutes: 75, resource: "kuafor", items: ["tam-kucuk"], status: "done", summary: [["Hayvan", "Lili"], ["Cinsi", "Maltese"], ["Adres", "Caddebostan, örnek adres"]] },
      { name: "Cem B.", inDays: -47, time: "16:00", minutes: 105, resource: "kuafor", items: ["tam-orta"], status: "done", summary: [["Hayvan", "Çakıl"], ["Cinsi", "Cocker Spaniel"], ["Adres", "Suadiye, örnek adres"]] }
    ]
  },

    reviews: []
};

if (!SITE.hotel) for (const key of ["resources", "samples"]) SITE.panel[key] = SITE.panel[key].filter(r => (r.resource ?? r.id) !== "otel");
SITE.items = [
  ...SITE.sizes.flatMap(size => SITE.services.filter(s => s.minutes[size.id]).map(s => ({
    id: `${s.id}-${size.id}`, service: s.id, size: size.id, name: `${s.name} (${size.short.toLocaleLowerCase("tr")})`, group: size.weight || size.example,
    minutes: s.minutes[size.id], price: s.prices?.[size.id] ?? null, repeatDays: s.repeatDays
  }))),
  ...SITE.services.filter(s => typeof s.minutes === "number").map(s => ({ id: s.id, service: s.id, name: s.name, group: "Her boy", minutes: s.minutes, price: s.prices ?? null, repeatDays: s.repeatDays })),
  ...(SITE.hotel ? [{ id: "otel", name: "Otelde konaklama", group: "Otel", price: SITE.hotel.price, unit: "gece başı" }] : [])
];
