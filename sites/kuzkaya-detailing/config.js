const SITE = {
  business: {
    name: "Kuzkaya Car Detailing",
    shortName: "Kuzkaya Car Detailing",
    phone: "0539 922 36 17",
    whatsapp: "905399223617",
    address: "Yamanevler, Düz Sk. No:53A, 34768 Ümraniye / İstanbul",
    mapsQuery: "Kuzkaya Car Detailing Yamanevler Ümraniye",
    instagram: "",
    rating: 5,
    reviewCount: 95
  },
  hours: [[9, 21], [9, 21], [9, 21], [9, 21], [9, 21], [9, 21], [10, 21]],
  hoursText: "Pazartesiden cumartesiye 09:00 – 21:00, pazar 10:00 – 21:00",
  theme: { bg: "#E8EAED", surface: "#FAFBFC", accent: "#F2A20C", onAccent: "#1B1508", ink: "#1A1C22" },
  images: {
    logo: "",
    before: {
      src: "/_t/detailing/media/boya-once.webp",
      alt: "Atölye ışığında hareli ve kılcal çizikli koyu mavi araç boyası",
      sample: true
    },
    after: { src: "/_t/detailing/media/boya-sonra.webp", alt: "Aynı boya yüzeyi, çizikleri alınmış ve parlatılmış", sample: true },
    place: { src: "/_t/detailing/media/hero.webp", alt: "Aydınlık bir atölyede duran koyu mavi sedan araç", sample: true }
  },
  copy: {
    hero: {
      title: "Ümraniye'de pasta cila ve seramik kaplama",
      text: "Paketleri yan yana karşılaştırın, aracınızın kaç gün kalacağını görün ve bırakacağınız günü seçin.",
      caption: "Işık şeridini kaydırarak aynı boyanın pasta cila öncesi ve sonrası halini görebilirsiniz."
    }
  },
  highlight: {
    item: "pasta",
    title: "Üç kat pasta cila uygulanabiliyor",
    text: "Bir müşterimizin aracına üç kat pasta cila ve detaylı iç temizlik birlikte yapıldı. Müşterimiz bunu Google yorumunda anlattı."
  },
  classes: [{ id: "kucuk", name: "Küçük" }, { id: "sedan", name: "Sedan" }, { id: "suv", name: "SUV" }, { id: "ticari", name: "Ticari" }],
  items: [
    {
      id: "pasta",
      name: "Pasta cila",
      short: "Pasta cila",
      days: 2,
      price: null,
      unit: "başlangıç fiyatı",
      suits: "Boyasında hare, matlaşma veya yıkama çizikleri olan araçlar için.",
      includes: ["Dış yıkama", "Zift ve demir tozu alma", "Pasta ile çizik giderme", "Koruyucu cila"]
    },
    {
      id: "seramik",
      name: "Seramik kaplama",
      short: "Seramik",
      days: 3,
      price: null,
      unit: "başlangıç fiyatı",
      suits: "Boyası iyi durumda olan, daha az kir tutması ve kolay temizlenmesi istenen araçlar için.",
      includes: ["Dış yıkama", "Zift ve demir tozu alma", "Pasta ile çizik giderme", "Seramik kaplama"]
    },
    {
      id: "ic",
      name: "Detaylı iç temizlik",
      short: "İç temizlik",
      days: 1,
      price: null,
      unit: "başlangıç fiyatı",
      suits: "Koltuklarında leke, tabanında ve köşelerinde kir birikmiş araçlar için.",
      includes: ["Koltuk ve taban yıkama", "Tavan ve torpido temizliği", "Cam içi temizliği"]
    },
    {
      id: "motor",
      name: "Motor temizliği",
      short: "Motor",
      days: 1,
      price: null,
      unit: "başlangıç fiyatı",
      suits: "Motor bölümünde toz ve yağ birikmiş araçlar için.",
      includes: ["Motor bölümü temizliği"]
    },
    {
      id: "yikama",
      name: "Dış yıkama",
      short: "Yıkama",
      days: 1,
      price: null,
      unit: "başlangıç fiyatı",
      suits: "Düzenli bakımı yapılan ve yalnızca yıkama gereken araçlar için.",
      includes: ["Dış yıkama"]
    }
  ],
  process: [
    {
      title: "Pasta cila",
      text: "Boyanın en üst katmanı makineyle düzeltilir. Hareler ve kılcal çizikler bu aşamada giderilir.",
      image: { src: "/_t/detailing/media/pasta.webp", alt: "Gri bir aracın kapısına makineyle pasta yapılıyor", sample: true }
    },
    {
      title: "Seramik kaplama",
      text: "Kaplama sertleştikten sonra su boyanın üstünde yayılmaz, damla damla toplanıp akar.",
      image: { src: "/_t/detailing/media/su.webp", alt: "Kaplama yapılmış mavi boyanın üstünde toplanmış su damlaları", sample: true }
    },
    {
      title: "İç temizlik",
      text: "Koltuk, tavan ve taban ayrı ayrı temizlenir. Araç kuruduktan sonra teslim edilir.",
      image: { src: "/_t/detailing/media/ic-temizlik.webp", alt: "Siyah deri koltuk köpük ve fırçayla temizleniyor", sample: true }
    }
  ],
  panel: {
    noun: "randevu",
    mode: "range",
    capacity: 3,
    resources: [],
    itemLabel: "Paket",
    itemsTitle: "Paketler ve başlangıç fiyatları",
    itemsTab: "Fiyatlar",
    rowFields: ["Araç", "Plaka"],
    rangeWords: ["araç gelecek", "araç teslim edilecek"],
    messages: {
      confirm: {
        label: "Araç kabul",
        text: "Merhaba {ad}, {tarih} günü için yeriniz ayrıldı. Paket: {hizmet}. Aracı açılış saatimizden itibaren bırakabilirsiniz. İçindeki özel eşyalarınızı almanız yeterli. {isletme}"
      },
      ready: {
        label: "Araç hazır",
        text: "Merhaba {ad}, aracınız teslime hazır. Yapılan işlem: {hizmet}. Bugün kapanış saatimiz 21:00. {isletme}"
      },
      care: {
        label: "Yeniden randevu",
        on: ["done"],
        text: "Merhaba {ad}, {tarih} günü aracınızı bize bırakmıştınız. Yeniden randevu isterseniz size uygun günü yazmanız yeterli. {isletme}"
      }
    },
    samples: [
      { name: "Murat A.", inDays: 0, days: 3, items: ["seramik"], status: "ok", summary: [["Araç", "SUV, Hyundai Tucson"]] },
      { name: "Selin T.", inDays: 4, days: 3, items: ["seramik"], status: "ok", summary: [["Araç", "Sedan, Toyota Corolla"]] },
      { name: "Kerem B.", inDays: 5, days: 2, items: ["pasta"], status: "ok", summary: [["Araç", "Küçük, Volkswagen Polo"]] },
      { name: "Burak Y.", inDays: 5, days: 1, items: ["ic"], status: "ok", summary: [["Araç", "Ticari, Ford Transit"]] },
      { name: "Deniz K.", inDays: 11, days: 2, items: ["pasta"], status: "new", summary: [["Araç", "Sedan, Honda Civic"]] }
    ]
  },
  reviews: [
    {
      who: "Mustafa Ç.",
      text: "Uzun yıllardır araçlarımı gönül rahatlığıyla Kuzkaya Car Detailing’e teslim ediyorum. Ne yapılması gerektiğini uzun uzun anlatmama bile gerek kalmadan aracın ihtiyaçlarını titizlikle tespit ediyorlar."
    },
    { who: "Barış K.", text: "Düzenli pasta cila, yıkama, motor temizliği yaptırıyorum, çok memnunum." },
    {
      who: "Abdullah B.",
      text: "Aracıma seramik kaplama, pasta cila işlemi yaptırdım. Kendi aracı gibi görüp titiz ve güzel bir şekilde aracı teslim ettiler."
    }
  ]
};
