/* Annotated example: Ekvator Pet Kuaför, Beylikdüzü, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Ekvator Pet Kuaför",   // the listing says "EKVATOR | Pet Kuaför & Hotel & Shop"; keep only the real name
    shortName: "Ekvator Pet Kuaför",
    phone: "0541 572 44 53",
    whatsapp: "905415724453",
    address: "Cumhuriyet Mah. Atatürk Bulvarı, Söğüt Sokağı No:2/3, 34520 Beylikdüzü / İstanbul",
    mapsQuery: "Ekvator Pet Kuaför Beylikdüzü",
    mapsUrl: "https://maps.google.com/?cid=12318305078565887443", // the Google listing; without it a search link is built from mapsQuery
    instagram: "",
    rating: 4.8,
    reviewCount: 216,
    ratingDate: "24 Aralık 2026"  // the day rating and reviewCount were read on Google, shown beside them
  },

  // Monday first. Appointment hours are cut from these.
  hours: [[9, 19], [9, 19], [9, 19], [9, 19], [9, 19], [9, 19], [9, 19]],
  hoursText: "Haftanın her günü 09:00 – 19:00",

  // surface is the wall behind the animals: keep it light, the white dogs must stand out from it.
  theme: { bg: "#FFFFFF", surface: "#CFE3FA", accent: "#C73E54", onAccent: "#FFFFFF", ink: "#1A2233" },

  images: {
    logo: "",
    otel: { src: "/_t/petkuafor/media/otel.webp", alt: "Aydınlık bir odada yan yana köpek yatakları, birinde uyuyan bir köpek, yerde su kapları", sample: true }
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde pet kuaför ve pet otel",
      text: "Sizinkine en yakın boya dokunun. Bakımın ne kadar süreceğini ve boş saatleri görün."
    },
    shop: "Mama ve bakım ürünleri de satılıyor."   // one plain fact shown with the address, "" hides it
  },

  // One short answer to a frequent worry, right after the services. null shows nothing.
  highlight: {
    title: "Randevunuzun listede olduğunu siz de görürsünüz",
    text: "Seçtiğiniz saat size ayrılır. İşletme onayladığında randevunuz günlük listeye yazılır ve bu sayfada \"Onaylandı\" yazar, yola çıkmadan önce buradan bakabilirsiniz."
  },

  /* The size line-up, smallest first. heightCm is the height from the floor to the top of the head: it alone sets the size on
     screen, so the animals stay in true proportion. The pictures are cut out (transparent WebP, paws at the bottom edge) and
     all face left; width and height are the file's own pixels. selected: the size shown first. */
  sizes: [
    { id: "kedi", name: "Kedi", short: "Kedi", example: "Kısa ve uzun tüylü bütün kediler", weight: "", heightCm: 37, image: { src: "/_t/petkuafor/media/boy-kedi.webp", width: 518, height: 270, sample: true } },
    { id: "kucuk", name: "Küçük ırk", short: "Küçük", example: "Maltese, Pomeranian, Yorkshire Terrier", weight: "8 kg'a kadar", heightCm: 38, selected: true, image: { src: "/_t/petkuafor/media/boy-kucuk.webp", width: 376, height: 277, sample: true } },
    { id: "orta", name: "Orta ırk", short: "Orta", example: "Cocker Spaniel, Beagle, Fransız Bulldog", weight: "8 – 20 kg", heightCm: 56, image: { src: "/_t/petkuafor/media/boy-orta.webp", width: 592, height: 412, sample: true } },
    { id: "buyuk", name: "Büyük ırk", short: "Büyük", example: "Golden Retriever, Labrador, Husky", weight: "20 – 40 kg", heightCm: 80, image: { src: "/_t/petkuafor/media/boy-buyuk.webp", width: 808, height: 586, sample: true } },
    { id: "dev", name: "Dev ırk", short: "Dev", example: "Kangal, Bernese, Saint Bernard", weight: "40 kg üstü", heightCm: 89, image: { src: "/_t/petkuafor/media/boy-dev.webp", width: 855, height: 650, sample: true } }
  ],

  /* What the salon does. minutes: how long the animal takes per size; a size left out is not offered this service.
     A single number instead of a table means "the same for every size". prices has the same shape, null shows nothing;
     the owner edits prices per size in the panel. repeatDays: when the panel suggests writing to the customer again. */
  services: [
    { id: "tam", name: "Tam bakım", text: "Yıkama, kurutma, tarama, tıraş, tırnak ve kulak temizliği", minutes: { kedi: 75, kucuk: 75, orta: 105, buyuk: 135, dev: 180 }, prices: null, repeatDays: 45 },
    { id: "tiras", name: "Tıraş", text: "Makasla ya da makineyle, istediğiniz boyda", minutes: { kedi: 45, kucuk: 45, orta: 60, buyuk: 90, dev: 120 }, prices: null, repeatDays: 45 },
    { id: "yikama", name: "Yıkama ve tarama", text: "Şampuan, kurutma ve ölü tüyün alınması", minutes: { kedi: 45, kucuk: 45, orta: 60, buyuk: 75, dev: 105 }, prices: null, repeatDays: 45 },
    { id: "tirnak", name: "Tırnak kesimi", text: "Bakım yaptırmadan da gelebilirsiniz", minutes: 15, prices: null }
  ],
  sampleMinutes: true,            // the minutes above are our estimate and the page says so; false once the owner has confirmed them

  /* Asked in the booking. row: the label the owner sees in the panel. extraMinutes are added to the appointment.
     services limits a question to those services. */
  questions: [
    { id: "kitik", row: "Kıtık", label: "Tüyünde kıtık var mı?", hint: "Kıtık, dolaşıp topaklanmış ve tarak girmeyen tüydür.", options: [{ name: "Yok" }, { name: "Biraz", extraMinutes: 15 }, { name: "Çok", extraMinutes: 30 }] },
    { id: "kesim", row: "Kesim", label: "Tıraş nasıl olsun?", services: ["tam", "tiras"], options: [{ name: "Makasla, uzun kalsın" }, { name: "Makineyle, kısa" }, { name: "Kuaför önersin" }] },
    { id: "huy", row: "Huyu", label: "Bakımda nasıl durur?", options: [{ name: "Sakin" }, { name: "Huysuz", extraMinutes: 15 }, { name: "Bilmiyorum" }] },
    { id: "ilk", row: "İlk bakımı", label: "İlk kuaför bakımı mı?", options: [{ name: "Evet" }, { name: "Hayır" }] }
  ],

  // Boarding. null hides everything about the hotel, including the choice in the booking. price is per night.
  hotel: {
    title: "Pet oteli",
    text: "Tatile ya da şehir dışına çıkarken kedinizi veya köpeğinizi bırakabilirsiniz. Bırakacağınız günü ve kaç gece kalacağını seçin, yer olup olmadığını hemen görün.",
    bring: ["Aşı karnesi", "Alıştığı mama, kalacağı gün kadar", "Tasması veya taşıma çantası", "Kokusunu bildiği bir battaniye"],
    price: null
  },

  // Photos of the work. The first one is shown large.
  works: [
    { title: "Tıraş", text: "Makasla uzun bırakılır ya da makineyle kısaltılır. İstediğiniz kesimin fotoğrafını randevunuza ekleyebilirsiniz.", image: { src: "/_t/petkuafor/media/hero.webp", alt: "Bakım masasında duran küçük beyaz bir köpeğin yüzü makasla düzeltiliyor", sample: true } },
    { title: "Yıkama ve kurutma", text: "Tüy önce taranır, kıtık varsa açılır. Sonra yıkanır, durulanır ve kurutulur.", image: { src: "/_t/petkuafor/media/banyo.webp", alt: "Islak bir köpek çelik küvette duş başlığıyla durulanıyor", sample: true } },
    { title: "Kedi bakımı", text: "Kedinizi kapalı taşıma çantasıyla getirin. Huysuzsa randevuda işaretleyin, ona daha uzun süre ayrılır.", image: { src: "/_t/petkuafor/media/kedi-tiras.webp", alt: "Havlunun üstünde yatan uzun tüylü bir kedi çelik tarakla taranıyor", sample: true } }
  ],

  panel: {
    noun: "randevu", mode: "time",
    capacity: 1,
    resourceLabel: "Bölüm",
    // capacity: how many animals are groomed at the same time, and how many places the hotel has. The ids kuafor and otel are fixed.
    // times on the hotel lets the owner write down a stay that was agreed on the phone.
    resources: [
      { id: "kuafor", name: "Kuaför", capacity: 1 },
      { id: "otel", name: "Otel", capacity: 8, times: [1, 2, 3, 4, 5, 6, 7, 10, 14].map(n => ({ label: `${n} gece`, time: "12:00", minutes: n * 1440 })) }
    ],
    itemLabel: "Hizmet", itemsTitle: "Boya göre fiyatlar", itemsTab: "Fiyatlar",
    rowFields: ["Hayvan", "Cinsi"],  // summary labels shown in every record row: the owner knows a job by the animal
    // {İş} is the service without the size, {hizmet} would say "Tam bakım (dev)". Every text must still read well when a label
    // such as {İş} or {Hayvan} is empty: records added by hand have no such rows.
    messages: {
      confirm: { label: "Onay mesajı", resources: ["kuafor"], text: "Merhaba {ad}, {İş} randevunuz {tarih} günü saat {saat} için onaylandı ve listemize yazıldı. Gelemeyecek olursanız bu mesaja yazmanız yeterli. {isletme}" },
      stay: { label: "Otel onayı", on: ["ok"], resources: ["otel"], text: "Merhaba {ad}, otelde {Süre} {Seans} konaklama için yeriniz ayrıldı. Giriş günü {tarih}. Gelirken aşı karnesini ve alıştığı mamayı getirmeniz yeterli. {isletme}" },
      remind: { label: "Hatırlatma", resources: ["kuafor"], text: "Merhaba {ad}, {tarih} günü saat {saat} randevunuz var. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}" },
      ready: { label: "Bakım bitti", resources: ["kuafor"], text: "Merhaba {ad}, bakım bitti, {Hayvan} hazır. Gelip alabilirsiniz. {isletme}" },
      daily: { label: "Otelden günlük haber (noktalı yeri siz yazın)", on: ["ok"], resources: ["otel"], text: "Merhaba {ad}, otelden bugünkü haber: {Hayvan} ... Fotoğrafını da gönderiyorum. Sormak istediğiniz olursa buradan yazın. {isletme}" },
      again: { label: "Bakım zamanı", on: ["done"], text: "Merhaba {ad}, {Hayvan} en son {tarih} günü bakıma gelmişti, yeni bakım zamanı geldi. Size uyan günü yazarsanız yer ayıralım. {isletme}" }
    },
    recall: { title: "Bakım zamanı gelenler", hint: "Son bakımının üzerinden 6 hafta geçenler. Dokunun, hazır mesajı gönderin.", message: "again", early: 0 },
    // time and minutes fill the hours on the site. Keep the past ones: they make the list above visible.
    samples: [
      { name: "Bahar S.", inDays: 0, time: "11:00", minutes: 75, resource: "kuafor", items: ["tam-kucuk"], summary: [["Hayvan", "Lokum"], ["Cinsi", "Pomeranian"], ["Kıtık", "Yok"], ["Huyu", "Sakin"]] },
      { name: "Onur T.", inDays: 0, time: "15:00", minutes: 135, resource: "kuafor", items: ["tam-buyuk"], summary: [["Hayvan", "Zeytin"], ["Cinsi", "Golden Retriever"], ["Kıtık", "Biraz"], ["Huyu", "Sakin"]] },
      { name: "Gizem A.", inDays: 0, days: 4, resource: "otel", items: ["otel"], summary: [["Hayvan", "Fındık"], ["Cinsi", "Beagle"], ["Boy", "Orta ırk"], ["Süre", "3 gece"], ["Beslenme", "Sabah ve akşam birer kap kendi maması"], ["Aşı karnesi", "Var"]] },
      { name: "Murat D.", inDays: 1, time: "10:00", minutes: 60, resource: "kuafor", items: ["tiras-kedi"], summary: [["Hayvan", "Duman"], ["Cinsi", "İran kedisi"], ["Kıtık", "Çok"], ["Kesim", "Makineyle, kısa"], ["Huyu", "Huysuz"]] },
      { name: "Selin K.", inDays: 1, time: "14:00", minutes: 105, resource: "kuafor", items: ["tam-orta"], summary: [["Hayvan", "Badem"], ["Cinsi", "Cocker Spaniel"], ["Kıtık", "Yok"], ["Huyu", "Sakin"]] },
      { name: "Emre Ç.", inDays: 2, time: "09:30", minutes: 180, resource: "kuafor", items: ["tam-dev"], status: "new", summary: [["Hayvan", "Paşa"], ["Cinsi", "Kangal"], ["Kıtık", "Biraz"], ["Huyu", "Bilmiyorum"], ["İlk bakımı", "Evet"]] },
      { name: "Derya Y.", inDays: -46, time: "12:00", minutes: 75, resource: "kuafor", items: ["tam-kucuk"], status: "done", summary: [["Hayvan", "Mia"], ["Cinsi", "Maltese"]] },
      { name: "Hakan B.", inDays: -47, time: "16:00", minutes: 105, resource: "kuafor", items: ["tam-orta"], status: "done", summary: [["Hayvan", "Tarçın"], ["Cinsi", "Cocker Spaniel"]] }
    ]
  },

  /* Off by default: since 1 August 2026 only reviews with a verified purchase may be used in advertising, and Google does not verify purchases.
     The page then shows the rating, the count and a link to Google. If the owner wants quotes anyway, use real ones as { who, text }. */
  reviews: []
};

/* Panel price list, one row per service and size. Built here because the panel page loads only this file. Do not edit below. */
if (!SITE.hotel) for (const key of ["resources", "samples"]) SITE.panel[key] = SITE.panel[key].filter(r => (r.resource ?? r.id) !== "otel");
SITE.items = [
  ...SITE.sizes.flatMap(size => SITE.services.filter(s => s.minutes[size.id]).map(s => ({
    id: `${s.id}-${size.id}`, service: s.id, size: size.id, name: `${s.name} (${size.short.toLocaleLowerCase("tr")})`, group: size.weight || size.example,
    minutes: s.minutes[size.id], price: s.prices?.[size.id] ?? null, repeatDays: s.repeatDays
  }))),
  ...SITE.services.filter(s => typeof s.minutes === "number").map(s => ({ id: s.id, service: s.id, name: s.name, group: "Her boy", minutes: s.minutes, price: s.prices ?? null, repeatDays: s.repeatDays })),
  ...(SITE.hotel ? [{ id: "otel", name: "Otelde konaklama", group: "Otel", price: SITE.hotel.price, unit: "gece başı" }] : [])
];
