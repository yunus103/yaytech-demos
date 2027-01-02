const SITE = {
  business: {
    name: "Karman Rent A Car",
    shortName: "Karman Rent A Car",
    phone: "0531 934 63 22",
    whatsapp: "905319346322",
    address: "Zafer Mahallesi, Göldağı Sokak No:15D, 34194 Bahçelievler / İstanbul",
    mapsQuery: "Karman Rent A Car Bahçelievler",
    instagram: "",
    rating: 4.9,
    reviewCount: 68
  },

  hours: [[9, 22], [9, 22], [9, 22], [9, 22], [9, 22], [9, 22], [9, 22]],
  hoursText: "Her gün 09:00 – 22:00",

  theme: { bg: "#FFFFFF", surface: "#F6F0F0", accent: "#9B1C24", onAccent: "#FFFFFF", ink: "#241416" },

  images: {
    logo: "",
    hero: { src: "/_t/rentacar/media/hero.webp", mobile: "/_t/rentacar/media/hero-m.webp", alt: "Deniz kenarında virajlı yolda giden bir araç", sample: true },
    handover: { src: "/_t/rentacar/media/teslim.webp", alt: "Araç anahtarı teslim ediliyor", sample: true }
  },

  copy: {
    title: "Bahçelievler'de kiralık araç",
    text: "Pazar dahil 09:00 – 22:00 arası açığız. Günlerinizi seçin, boş araçları görün.",
    signTitle: "Zafer Mahallesi, Göldağı Sokak"
  },

  highlight: {
    title: "Akşam 22:00'ye kadar açığız",
    text: "Haftanın yedi günü 09:00'da açıyoruz. Aracı iş çıkışında alabilir, pazar günü geri getirebilirsiniz."
  },

  sampleFleet: true,
  items: [
    { id: "ekonomik", name: "Ekonomik araç", gear: "Manuel vites", fuel: "Benzin", seats: 5, bags: 2, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/ekonomik.webp", alt: "Beyaz ekonomik sınıf araç", sample: true } },
    { id: "otomatik", name: "Otomatik ekonomik araç", gear: "Otomatik vites", fuel: "Benzin", seats: 5, bags: 2, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/otomatik.webp", alt: "Mavi, beş kapılı, otomatik vitesli araç", sample: true } },
    { id: "sedan", name: "Sedan", gear: "Manuel vites", fuel: "Dizel", seats: 5, bags: 3, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/sedan.webp", alt: "Gri sedan araç", sample: true } },
    { id: "suv", name: "SUV", gear: "Otomatik vites", fuel: "Dizel", seats: 5, bags: 4, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/suv.webp", alt: "SUV araç", sample: true } }
  ],

  places: [
    { id: "ofis", name: "Ofis, Göldağı Sokak" }
  ],

  terms: { minAge: null, licenceYears: null, deposit: "", km: "", card: "" },
  bring: ["Kimlik", "Ehliyet"],
  monthly: false,

  panel: {
    noun: "kiralama", mode: "range", rangeWords: ["teslim edilecek", "geri gelecek"], capacity: 1, holdNew: true,
    resourceLabel: "Araç",
    itemLabel: "Fiyat sınıfı", itemsTitle: "Araçlar ve günlük fiyatlar", itemsTab: "Fiyatlar",
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, {tarih} ile {bitis} arasında araç kiralamanız onaylandı. Araç: {hizmet}. Teslim alırken kimliğinizi ve ehliyetinizi yanınızda bulundurun. {isletme}" },
      decline: { label: "Başka gün önerisi", text: "Merhaba {ad}, istediğiniz araç {tarih} ile {bitis} arasında boş değil. Başka bir tarih veya başka bir araç size uyarsa yazın, yardımcı olalım. {isletme}" },
      pickup: { label: "Teslim hatırlatması", text: "Merhaba {ad}, aracınız {tarih} günü teslime hazır olacak. Kimliğinizi ve ehliyetinizi unutmayın. Gecikecekseniz haber vermeniz yeterli. {isletme}" },
      return: { label: "İade günü hatırlatması", text: "Merhaba {ad}, kiraladığınız aracın iade günü {bitis}. Araç: {hizmet}. Süreyi uzatmak isterseniz önceden haber verin, araç boşsa uzatalım. {isletme}" }
    },
    samples: [
      { name: "Kerem D.", inDays: -1, days: 4, resource: "otomatik", summary: [["Süre", "3 gün"]] },
      { name: "Pınar S.", inDays: 6, days: 3, resource: "ekonomik", summary: [["Süre", "2 gün"]] },
      { name: "Volkan E.", inDays: 8, days: 5, resource: "suv", status: "new", summary: [["Süre", "4 gün"]] },
      { name: "Esra G.", inDays: -7, days: 3, resource: "sedan", status: "done", summary: [["Süre", "2 gün"]] }
    ]
  },

  reviews: [
    { who: "Mustafa S.", text: "Ahmet Bey'den ilgi ve alakası için çok teşekkür ederim. Araçlar temiz, yeni model ve fiyatları çok güzeldi, herkese tavsiye ederim." },
    { who: "Ezel A.", text: "İlk kez aldım ve çok memnun kaldım. Hem güler yüzlüler hem de ilgi veren insanlar, herkese öneririm." },
    { who: "Uğur", text: "İşlerindeki titizlik ve kalite üst düzey." }
  ]
};

SITE.panel.resources = SITE.items.map(({ id, name }) => ({ id, name }));
