const SITE = {
  business: {
    name: "Pawz Up Grooming & Shop",
    shortName: "Pawz Up",
    phone: "0538 050 35 35",
    whatsapp: "905380503535",
    address: "Caferağa Mah. Tuğlacı Eminbey Sok. No:9/A, 34170 Kadıköy / İstanbul",
    mapsQuery: "Pawz Up Grooming Caferağa Kadıköy",
    mapsUrl: "https://maps.google.com/?cid=18383650928379149485",
    instagram: "pawzupgrooming",
    rating: 4.9,
    reviewCount: 280,
    ratingDate: "2 Ocak 2027"
  },

  hours: [null, [10, 18], [10, 18], [10, 18], [10, 18], [10, 20], [10, 18]],
  hoursText: "Salıdan cumaya ve pazar 10:00 – 18:00, cumartesi 10:00 – 20:00. Pazartesi kapalı.",

  theme: { bg: "#FFFFFF", surface: "#D8EAD8", accent: "#1F6640", onAccent: "#FFFFFF", ink: "#14271C" },

  images: {
    logo: "",
    otel: { src: "/_t/petkuafor/media/otel.webp", alt: "Aydınlık bir odada yan yana köpek yatakları, birinde uyuyan bir köpek, yerde su kapları", sample: true }
  },

  copy: {
    hero: {
      title: "Moda'da butik pet kuaför",
      text: "Hayvanınızın boyuna dokunun, bakımına ne kadar süre ayrıldığını ve boş saatleri görün."
    },
    shop: "Dükkanda pet ürünleri de satılıyor."
  },

  highlight: {
    title: "Tıraştan önce nasıl bir kesim istediğinizi sorarız",
    text: "İstediğiniz kesimin fotoğrafını randevunuza ekleyebilirsiniz. Bakım sürerken fotoğraf isterseniz işaretleyin, WhatsApp'tan gönderelim."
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
    { id: "tirnak", name: "Tırnak kesimi", text: "Bakım yaptırmadan da gelebilirsiniz", minutes: 15, prices: null }
  ],
  sampleMinutes: true,

    questions: [
    { id: "kesim", row: "Kesim", label: "Nasıl bir kesim istersiniz?", hint: "Aklınızda bir örnek varsa fotoğrafını aşağıda ekleyebilirsiniz.", services: ["tam", "tiras"], options: [{ name: "Uzun kalsın, makasla" }, { name: "Kısa olsun, makineyle" }, { name: "Gelince konuşalım" }] },
    { id: "foto", row: "Fotoğraf isteği", label: "Bakım sürerken fotoğraf gönderelim mi?", services: ["tam", "tiras", "yikama"], options: [{ name: "Her aşamada" }, { name: "Yalnızca bitince" }, { name: "Gerek yok" }] },
    { id: "kitik", row: "Kıtık", label: "Tüyünde kıtık var mı?", hint: "Kıtık, dolaşıp topaklanmış ve tarak girmeyen tüydür.", options: [{ name: "Yok" }, { name: "Biraz", extraMinutes: 15 }, { name: "Çok", extraMinutes: 30 }] },
    { id: "huy", row: "Huyu", label: "Bakımda nasıl durur?", options: [{ name: "Sakin" }, { name: "Huysuz", extraMinutes: 15 }, { name: "Bilmiyorum" }] },
    { id: "ilk", row: "İlk bakımı", label: "İlk kuaför bakımı mı?", options: [{ name: "Evet" }, { name: "Hayır" }] }
  ],

  hotel: null,

  works: [
    { title: "Tıraş", text: "Makasla uzun bırakılır ya da makineyle kısaltılır. İstediğiniz kesimin fotoğrafını randevunuza ekleyebilirsiniz.", image: { src: "/_t/petkuafor/media/hero.webp", alt: "Bakım masasında duran küçük beyaz bir köpeğin yüzü makasla düzeltiliyor", sample: true } },
    { title: "Yıkama ve kurutma", text: "Tüy önce taranır, kıtık varsa açılır. Sonra yıkanır, durulanır ve kurutulur.", image: { src: "/_t/petkuafor/media/banyo.webp", alt: "Islak bir köpek çelik küvette duş başlığıyla durulanıyor", sample: true } },
    { title: "Kedi bakımı", text: "Kedinizi kapalı taşıma çantasıyla getirin. Huysuzsa randevuda işaretleyin, ona daha uzun süre ayrılır.", image: { src: "/_t/petkuafor/media/kedi-tiras.webp", alt: "Havlunun üstünde yatan uzun tüylü bir kedi çelik tarakla taranıyor", sample: true } }
  ],

  panel: {
    noun: "randevu", mode: "time",
    capacity: 1,
    resourceLabel: "Bölüm",

    resources: [
      { id: "kuafor", name: "Kuaför", capacity: 1 },
      { id: "otel", name: "Otel", capacity: 8, times: [1, 2, 3, 4, 5, 6, 7, 10, 14].map(n => ({ label: `${n} gece`, time: "12:00", minutes: n * 1440 })) }
    ],
    itemLabel: "Hizmet", itemsTitle: "Boya göre fiyatlar", itemsTab: "Fiyatlar",
    rowFields: ["Hayvan", "Cinsi"],

    messages: {
      confirm: { label: "Onay mesajı", resources: ["kuafor"], text: "Merhaba {ad}, {İş} randevunuz {tarih} günü saat {saat} için onaylandı ve listemize yazıldı. Gelemeyecek olursanız bu mesaja yazmanız yeterli. {isletme}" },
      stay: { label: "Otel onayı", on: ["ok"], resources: ["otel"], text: "Merhaba {ad}, otelde {Süre} {Seans} konaklama için yeriniz ayrıldı. Giriş günü {tarih}. Gelirken aşı karnesini ve alıştığı mamayı getirmeniz yeterli. {isletme}" },
      remind: { label: "Hatırlatma", resources: ["kuafor"], text: "Merhaba {ad}, {tarih} günü saat {saat} randevunuz var. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}" },
      during: { label: "Bakımdan fotoğraf", on: ["ok"], resources: ["kuafor"], text: "Merhaba {ad}, bakım sürüyor, şu anki halinin fotoğrafını gönderiyorum. {Hayvan} hazır olunca ayrıca yazacağım. {isletme}" },
      ready: { label: "Bakım bitti", resources: ["kuafor"], text: "Merhaba {ad}, bakım bitti, {Hayvan} hazır. Gelip alabilirsiniz. {isletme}" },
      daily: { label: "Otelden günlük haber (noktalı yeri siz yazın)", on: ["ok"], resources: ["otel"], text: "Merhaba {ad}, otelden bugünkü haber: {Hayvan} ... Fotoğrafını da gönderiyorum. Sormak istediğiniz olursa buradan yazın. {isletme}" },
      again: { label: "Bakım zamanı", on: ["done"], text: "Merhaba {ad}, {Hayvan} en son {tarih} günü bakıma gelmişti, yeni bakım zamanı geldi. Size uyan günü yazarsanız yer ayıralım. {isletme}" }
    },
    recall: { title: "Bakım zamanı gelenler", hint: "Son bakımının üzerinden 6 hafta geçenler. Dokunun, hazır mesajı gönderin.", message: "again", early: 0 },

    samples: [
      { name: "Ceren S.", inDays: 0, time: "11:00", minutes: 75, resource: "kuafor", items: ["tam-kucuk"], summary: [["Hayvan", "Pamuk"], ["Cinsi", "Pomeranian"], ["Kesim", "Uzun kalsın, makasla"], ["Fotoğraf isteği", "Her aşamada"], ["Kıtık", "Yok"], ["Huyu", "Sakin"]] },
      { name: "Kaan T.", inDays: 0, time: "15:30", minutes: 135, resource: "kuafor", items: ["tam-buyuk"], summary: [["Hayvan", "Bal"], ["Cinsi", "Golden Retriever"], ["Kıtık", "Biraz"], ["Huyu", "Sakin"]] },
      { name: "Gizem A.", inDays: 0, days: 4, resource: "otel", items: ["otel"], summary: [["Hayvan", "Fındık"], ["Cinsi", "Beagle"], ["Boy", "Orta ırk"], ["Süre", "3 gece"], ["Beslenme", "Sabah ve akşam birer kap kendi maması"], ["Aşı karnesi", "Var"]] },
      { name: "Pelin D.", inDays: 1, time: "10:00", minutes: 60, resource: "kuafor", items: ["tiras-kedi"], summary: [["Hayvan", "Gümüş"], ["Cinsi", "İran kedisi"], ["Kıtık", "Çok"], ["Kesim", "Kısa olsun, makineyle"], ["Huyu", "Huysuz"]] },
      { name: "Tolga K.", inDays: 1, time: "13:30", minutes: 105, resource: "kuafor", items: ["tam-orta"], summary: [["Hayvan", "Karamel"], ["Cinsi", "Cocker Spaniel"], ["Kıtık", "Yok"], ["Huyu", "Sakin"]] },
      { name: "Yasemin Ç.", inDays: 3, time: "10:00", minutes: 180, resource: "kuafor", items: ["tam-dev"], status: "new", summary: [["Hayvan", "Ayı"], ["Cinsi", "Kangal"], ["Kıtık", "Biraz"], ["Huyu", "Bilmiyorum"], ["İlk bakımı", "Evet"]] },
      { name: "Nihan Y.", inDays: -46, time: "12:00", minutes: 75, resource: "kuafor", items: ["tam-kucuk"], status: "done", summary: [["Hayvan", "Luna"], ["Cinsi", "Maltese"]] },
      { name: "Barış B.", inDays: -47, time: "16:00", minutes: 105, resource: "kuafor", items: ["tam-orta"], status: "done", summary: [["Hayvan", "Kahve"], ["Cinsi", "Cocker Spaniel"]] }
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
