const SITE = {
  business: {
    name: "Gzd Rent A Car",
    shortName: "Gzd Rent A Car",
    phone: "0533 320 11 20",
    whatsapp: "905333201120",
    address: "Cumhuriyet Mahallesi, Şehit Raif Esmertaş Sokak, Emekevler Çarşısı 4/G, 34520 Beylikdüzü / İstanbul",
    mapsQuery: "Gzd Rent A Car Beylikdüzü",
    instagram: "",
    rating: 4.8,
    reviewCount: 79
  },

  hours: [[9, 18], [9, 18], [9, 18], [9, 18], [9, 18], [9, 18], null],
  hoursText: "Pazartesiden cumartesiye 09:00 – 18:00, pazar kapalı",

  theme: { bg: "#FFFFFF", surface: "#EDF1F2", accent: "#00704A", onAccent: "#FFFFFF", ink: "#13211C" },

  images: {
    logo: "",

    hero: { src: "/_t/rentacar/media/hero.webp", mobile: "/_t/rentacar/media/hero-m.webp", alt: "Deniz kenarında virajlı yolda giden bir araç", sample: true },

    handover: { src: "/_t/rentacar/media/teslim.webp", alt: "Araç anahtarı teslim ediliyor", sample: true }
  },

  copy: {
    title: "Beylikdüzü'nde kiralık araç",
    text: "Alış ve dönüş gününüzü seçin, o tarihlerde hangi araçların boş olduğunu görün.",
    signTitle: "Beylikdüzü, Emekevler Çarşısı"
  },

  highlight: null,

  sampleFleet: true,

  items: [
    { id: "ekonomik", name: "Ekonomik araç", gear: "Manuel vites", fuel: "Benzin", seats: 5, bags: 2, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/ekonomik.webp", alt: "Beyaz ekonomik sınıf araç", sample: true } },
    { id: "otomatik", name: "Otomatik ekonomik araç", gear: "Otomatik vites", fuel: "Benzin", seats: 5, bags: 2, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/otomatik.webp", alt: "Mavi, beş kapılı, otomatik vitesli araç", sample: true } },
    { id: "sedan", name: "Sedan", gear: "Manuel vites", fuel: "Dizel", seats: 5, bags: 3, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/sedan.webp", alt: "Gri sedan araç", sample: true } },
    { id: "suv", name: "SUV", gear: "Otomatik vites", fuel: "Dizel", seats: 5, bags: 4, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/suv.webp", alt: "SUV araç", sample: true } },
    { id: "minibus", name: "VIP Transporter", gear: "Otomatik vites", fuel: "Dizel", seats: 8, bags: 6, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/minibus.webp", alt: "Siyah VIP minibüs", sample: true } }
  ],

  places: [
    { id: "ofis", name: "Ofis, Emekevler Çarşısı" }
  ],

  terms: { minAge: null, licenceYears: null, deposit: "", km: "", card: "" },

  bring: ["Kimlik", "Ehliyet"],

  monthly: true,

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
      { name: "Murat A.", inDays: -2, days: 5, resource: "sedan", summary: [["Süre", "4 gün"]] },
      { name: "Selin K.", inDays: 1, days: 4, resource: "suv", summary: [["Süre", "3 gün"]] },
      { name: "Okan T.", inDays: 7, days: 4, resource: "minibus", status: "new", summary: [["Süre", "3 gün"]] },
      { name: "Derya B.", inDays: -9, days: 5, resource: "ekonomik", status: "done", summary: [["Süre", "4 gün"]] }
    ]
  },

  reviews: [
    { who: "Eray Y.", text: "Her bütçeye uygun kiralık araçlar bulunmakta. VIP Transporter dahi bulunmakta. Gökhan Bey ve Burcu Hanım'ın ilgi alakası zaten tartışmaya kapalı bir durum." },
    { who: "Mehmet Y.", text: "İlk kez araç kiraladım. İlgili bir kişi, memnun kaldık, araçlar bakımlı ve temiz. Gökhan Bey'e teşekkürler." },
    { who: "Selçuk D.", text: "Kiraladığım aracı sorunsuz ve mutlu bir şekilde aldım ve teslim ettim. Gökhan Kaptan çok yardımcı oldu, kendi motorumu onlara emanet ettim." },
    { who: "Savaş U.", text: "15.07 – 25.07 tarihleri arası araç kiraladık. Gökhan Kaptan'ın inceliği, nezaketi ve güler yüzü bizi çok memnun etti." }
  ]
};

SITE.panel.resources = SITE.items.map(({ id, name }) => ({ id, name }));
