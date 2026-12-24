/* Annotated example: Beylikdüzü Butik Pasta, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Beylikdüzü Butik Pasta",
    shortName: "Beylikdüzü Butik Pasta",   // set in type in the header
    phone: "0545 273 27 52",
    whatsapp: "905452732752",
    address: "Kavaklı, Akçay Sk. Muhittin Apartmanı D:4 A\u00A0Blok Daire\u00A010, 34550 Beylikdüzü, İstanbul",
    mapsQuery: "Beylikdüzü butik pasta Kavaklı",
    mapsUrl: "https://maps.google.com/?cid=5554863709616580159",   // the Google Maps link of the business; "" searches for mapsQuery
    instagram: "",
    rating: 4.7,
    reviewCount: 463,
    ratingDate: "24 Aralık 2026"           // the day rating and count were read from Google
  },

  // Monday first: hours in which a cake can be picked up or delivered. Closed days cannot be chosen.
  hours: [[8, 24], [8, 24], [8, 24], [8, 24], [8, 24], [8, 24], [8, 24]],
  hoursText: "Perşembe 24 saat, diğer günler 08:00 – 24:00",

  theme: { bg: "#FFFFFF", surface: "#C9DB9A", accent: "#B3123F", onAccent: "#FFFFFF", ink: "#35180F" },

  images: {
    logo: "",
    photo: { src: "/_t/pasta/media/hero.webp", mobile: "/_t/pasta/media/hero-m.webp", alt: "İki katlı fıstıklı pastanın üzerine ahududu yerleştiriliyor", sample: true }
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde butik pasta siparişi",
      text: "Dilimlere dokunup pastanın içini seçin. Sipariş fişiniz siz seçtikçe dolar."
    },
    after: {
      title: "Siparişten sonra",
      steps: [
        "Fişiniz bize ulaşınca tasarımı ve fiyatı size WhatsApp'tan yazarız.",
        "Siz onaylayınca gün sizin için ayrılır.",
        "Pastayı seçtiğiniz saatte gelip alırsınız ya da adresinize getiririz."
      ]
    }
  },

  // Shown after the guest count. Answers a frequent worry with something this site really does. null hides it.
  highlight: {
    title: "Seçtiğiniz tasarım fişte yazılı kalır",
    text: "Renk, yazı ve örnek fotoğraf siparişe eklenir. Teslim günü ne istediğiniz bellidir."
  },

  order: {
    leadDays: 3,        // earliest day that can be chosen is today + leadDays; the reason is written next to the calendar
    guests: 20,         // starting value of the guest slider
    minGuests: 6,
    sample: true,       // fillings, sizes, leadDays and delivery are not confirmed by the owner yet: the preview line says so
    delivery: true,     // false: pick-up only, the question is not asked
    deliveryNote: "Teslimat bölgesi ve ücreti WhatsApp'tan yazılır.",
    textMax: 30,        // longest text on the cake
    changeDays: null,   // "en geç X gün önce haber verin" for changes; null leaves the sentence out until the owner gives the number
    allergenNote: "Ürünlerimiz gluten, süt, yumurta, sert kabuklu yemiş, yer fıstığı ve soya içerebilir. Aynı mutfakta hazırlandığı için çapraz bulaşma olabilir."
  },

  /* Cake size by number of guests: the first row whose upTo is large enough is used.
     cm: diameter of every tier, bottom first. The drawing is true to scale. The last upTo is the end of the slider. */
  sizes: [
    { upTo: 10, cm: [18] },
    { upTo: 15, cm: [22] },
    { upTo: 20, cm: [24] },
    { upTo: 30, cm: [28] },
    { upTo: 40, cm: [26, 18] },
    { upTo: 55, cm: [30, 20] },
    { upTo: 80, cm: [32, 24, 16] }
  ],

  // The first one is preselected. yearly: offers "seneye bana hatırlatın".
  occasions: [
    { name: "Doğum günü", yearly: true },
    { name: "Nişan ve söz" },
    { name: "Düğün" },
    { name: "Baby shower" },
    { name: "Sünnet" },
    { name: "Yıl dönümü", yearly: true },
    { name: "Başka" }
  ],

  /* Fillings (group "Pasta içleri") are the slices on top of the page, 3 to 6 of them, name in one word.
     layers: what is inside. "krema" may only be written for dairy cream and "çikolata" not for kokolin, so "dolgu" is used until the owner confirms.
     price: per person in TL, null shows nothing. extra: true marks something ordered next to the cake, counted in steps. */
  items: [
    { id: "cikolata", name: "Çikolatalı", layers: "Kakaolu kek, çikolatalı dolgu, ahududu", price: null, unit: "kişi başı", group: "Pasta içleri", minutes: 30,
      image: { src: "/_t/pasta/media/dilim-cikolata.webp", alt: "Çikolatalı ve ahududulu pasta dilimi", sample: true } },
    { id: "karamel", name: "Karamelli", layers: "Sade kek, karamelli dolgu, muz", price: null, unit: "kişi başı", group: "Pasta içleri", minutes: 30,
      image: { src: "/_t/pasta/media/dilim-karamel.webp", alt: "Karamelli ve muzlu pasta dilimi", sample: true } },
    { id: "fistik", name: "Fıstıklı", layers: "Fıstıklı kek, fıstıklı dolgu", price: null, unit: "kişi başı", group: "Pasta içleri", minutes: 30,
      image: { src: "/_t/pasta/media/dilim-fistik.webp", alt: "Fıstıklı pasta dilimi", sample: true } },
    { id: "meyve", name: "Meyveli", layers: "Vanilyalı kek, çilek ve kivi", price: null, unit: "kişi başı", group: "Pasta içleri", minutes: 30,
      image: { src: "/_t/pasta/media/dilim-meyve.webp", alt: "Çilekli ve kivili pasta dilimi", sample: true } },
    { id: "limon", name: "Limonlu", layers: "Vanilyalı kek, limonlu dolgu", price: null, unit: "kişi başı", group: "Pasta içleri", minutes: 30,
      image: { src: "/_t/pasta/media/dilim-limon.webp", alt: "Limonlu pasta dilimi", sample: true } },
    { id: "kurabiye", name: "Butik kurabiye", layers: "Pastanın renklerinde, üzeri süslü", price: null, unit: "adet", group: "Yanına", extra: true, step: 6,
      image: { src: "/_t/pasta/media/kurabiye.webp", alt: "Tepside renkli süslenmiş kurabiyeler", sample: true } }
  ],
  startItem: "fistik",

  /* Cakes the customer can point at ("buna benzer olsun"). The chosen photo goes to the owner with the order.
     The business's own cakes come first. ratio: width / height of the photo. [] hides the row. */
  gallery: [
    { name: "Çiçekli nişan pastası", ratio: 0.75, image: { src: "/_t/pasta/media/nisan.webp", alt: "Taze çiçekli üç katlı beyaz nişan pastası", sample: true } },
    { name: "Hayvanlı çocuk pastası", ratio: 1.333, image: { src: "/_t/pasta/media/cocuk.webp", alt: "Şeker hamurundan hayvanlarla süslü renkli çocuk pastası", sample: true } },
    { name: "Ahududulu iki katlı", ratio: 0.75, image: { src: "/_t/pasta/media/hero-m.webp", alt: "Fıstık yeşili ve krem renkli, ahududulu iki katlı pasta", sample: true } }
  ],

  panel: {
    noun: "sipariş", mode: "time",
    capacity: 4,                  // cakes that can be made for one day; the calendar closes the day after that
    resources: [],
    itemLabel: "İç", itemsTitle: "İçler ve kişi başı fiyatlar", itemsTab: "Fiyatlar",
    dateLabel: "son teslim",
    rowFields: ["Kişi", "Boy", "Yanında", "Dikkat"],   // summary labels shown in every record row: what has to be baked
    // An order has either "Dikkat" or "Alerji bilgisi" (nothing written), so the two placeholders stand together.
    messages: {
      confirm: { label: "Sipariş onayı", text: "Merhaba {ad}, siparişinizi aldık. {tarih}, saat {saat}. İç: {hizmet}. Pasta: {Kişi}, {Boy} {Yanında}. Üzerindeki yazı: {Yazı}. {Dikkat}{Alerji bilgisi}. Teslim: {Teslim}. Yanlış bir şey varsa bugün yazmanız yeterli. {isletme}" },
      design: { label: "Tasarım onayı", on: ["new", "ok"], text: "Merhaba {ad}, pastanızın tasarımını gönderiyorum. Fiyatı ... TL. Renk, yazı ve boy uygunsa \"onaylıyorum\" yazın, hazırlığa ona göre başlayalım. {isletme}" },
      deposit: { label: "Kapora", on: ["ok"], text: "Merhaba {ad}, {tarih} tarihli pastanız için günü ayırdık. Siparişin kesinleşmesi için kapora bilgisini birazdan yazıyorum. {isletme}" },
      ready: { label: "Pasta hazır, müşteri alacak", on: ["ok"], text: "Merhaba {ad}, pastanız hazır, saat {saat} için bekliyoruz. Kutuyu arabada düz zeminde taşıyın, koltuğa koymayın. Servise kadar buzdolabında saklayın. {isletme}" },
      onWay: { label: "Pasta yola çıktı, adrese teslim", on: ["ok"], text: "Merhaba {ad}, pastanız hazır ve saat {saat} teslimi için yola çıktı. Kutuyu düz tutarak alın, servise kadar buzdolabında saklayın. Adreste kimse olmayacaksa hemen yazın. {isletme}" },
      decline: { label: "Başka gün öner", text: "Merhaba {ad}, {tarih} için sipariş sayımız doldu. Bir gün öncesi ya da sonrası size uyar mı? {isletme}" },
      nextYear: { label: "Seneye hatırlatma", on: ["done"], text: "Merhaba {ad}, {tarih} günü pastanızı biz yapmıştık: {Ne için}, {Kişi}, {hizmet}. Aynı gün yaklaşıyor. Yine isterseniz günü ve kişi sayısını yazın, yerinizi ayıralım. {isletme}" }
    },
    recall: {
      title: "Geçen yılın pastaları",
      hint: "Geçen yıl bu günlerde pasta alan ve hatırlatma isteyen müşteriler. Dokunun, mesajı gönderin.",
      message: "nextYear"
    },
    samples: [
      { name: "Gizem A.", inDays: 6, time: "15:00", minutes: 30, items: ["meyve"], status: "new", note: "",
        summary: [["Kişi", "25 kişi"], ["Boy", "tek kat, 28 cm"], ["Ne için", "Doğum günü"], ["Renk ve tema", "Açık mavi ve beyaz, üzerinde balina"], ["Yazı", "İyi ki doğdun Mert"], ["Dikkat", "Bir çocukta fındık alerjisi var"], ["Teslim", "işletmeden alınacak"]] },
      { name: "Sevgi D.", inDays: 0, time: "13:00", minutes: 30, items: ["fistik"], summary: [["Kişi", "20 kişi"], ["Boy", "tek kat, 24 cm"], ["Ne için", "Doğum günü"], ["Yazı", "Nice yıllara Ali"], ["Alerji bilgisi", "Alerji belirtilmedi"], ["Teslim", "işletmeden alınacak"]] },
      { name: "Merve K.", inDays: 0, time: "17:30", minutes: 30, items: ["cikolata"], summary: [["Kişi", "35 kişi"], ["Boy", "iki kat, 26 ve 18 cm"], ["Ne için", "Nişan ve söz"], ["Yazı", "Merve ve Can"], ["Alerji bilgisi", "Alerji belirtilmedi"], ["Teslim", "adrese teslim"]] },
      { name: "Hakan T.", inDays: 1, time: "12:00", minutes: 30, items: ["cikolata"], summary: [["Kişi", "15 kişi"], ["Boy", "tek kat, 22 cm"], ["Ne için", "Doğum günü"], ["Yazı", "Defne 5 yaşında"], ["Yanında", "+ 18 butik kurabiye"], ["Alerji bilgisi", "Alerji belirtilmedi"], ["Teslim", "işletmeden alınacak"]] },
      { name: "Esra Y.", inDays: 1, time: "16:00", minutes: 30, items: ["limon"], summary: [["Kişi", "10 kişi"], ["Boy", "tek kat, 18 cm"], ["Ne için", "Yıl dönümü"], ["Yazı", "yok"], ["Alerji bilgisi", "Alerji belirtilmedi"], ["Teslim", "işletmeden alınacak"]] },
      // Four orders on one day fill the capacity, so the calendar shows what a full day looks like.
      { name: "Buse Ç.", inDays: 9, time: "11:00", minutes: 30, items: ["meyve"], summary: [["Kişi", "20 kişi"], ["Boy", "tek kat, 24 cm"], ["Ne için", "Baby shower"], ["Yazı", "yok"], ["Alerji bilgisi", "Alerji belirtilmedi"], ["Teslim", "işletmeden alınacak"]] },
      { name: "Onur S.", inDays: 9, time: "13:00", minutes: 30, items: ["fistik"], summary: [["Kişi", "50 kişi"], ["Boy", "iki kat, 30 ve 20 cm"], ["Ne için", "Nişan ve söz"], ["Yazı", "yok"], ["Alerji bilgisi", "Alerji belirtilmedi"], ["Teslim", "işletmeden alınacak"]] },
      { name: "Nihal B.", inDays: 9, time: "15:00", minutes: 30, items: ["karamel"], summary: [["Kişi", "12 kişi"], ["Boy", "tek kat, 22 cm"], ["Ne için", "Doğum günü"], ["Yazı", "yok"], ["Alerji bilgisi", "Alerji belirtilmedi"], ["Teslim", "işletmeden alınacak"]] },
      { name: "Tolga E.", inDays: 9, time: "18:00", minutes: 30, items: ["cikolata"], summary: [["Kişi", "30 kişi"], ["Boy", "tek kat, 28 cm"], ["Ne için", "Doğum günü"], ["Yazı", "yok"], ["Alerji bilgisi", "Alerji belirtilmedi"], ["Teslim", "işletmeden alınacak"]] },
      // Last year's cakes: dueInDays puts them into the reminder list.
      { name: "Aylin M.", inDays: -355, dueInDays: 1, time: "14:00", minutes: 30, items: ["fistik"], status: "done", summary: [["Kişi", "20 kişi"], ["Boy", "tek kat, 24 cm"], ["Ne için", "Doğum günü"], ["Yazı", "İyi ki doğdun Ege"]] },
      { name: "Serkan U.", inDays: -347, dueInDays: 9, time: "16:00", minutes: 30, items: ["cikolata"], status: "done", summary: [["Kişi", "30 kişi"], ["Boy", "tek kat, 28 cm"], ["Ne için", "Doğum günü"], ["Yazı", "Nice yıllara Zeynep"]] }
    ]
  },

  // Quotes stay off, see "Reviews" in TEMPLATE.md. Rating and link to Google come from business.rating.
  reviews: []
};
