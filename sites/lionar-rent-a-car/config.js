const openDay = n => n + ((new Date().getDay() + n) % 7 === 0 ? 1 : 0);
const rental = (from, length) => {
  const inDays = openDay(from);
  const total = openDay(inDays + length) - inDays;
  return { inDays, days: total + 1, summary: [["Süre", `${total} gün`]] };
};

const SITE = {
  business: {
    name: "Lionar Rent A Car",
    shortName: "Lionar Rent A Car",
    phone: "0535 362 60 20",
    whatsapp: "905353626020",
    address: "Yenibosna Merkez Mahallesi, 29 Ekim Caddesi, Vizyonpark Plaza, 5. Plaza, Kat 3, Ofis 312, 34197 Bahçelievler / İstanbul",
    mapsQuery: "Lionar Rent A Car Bahçelievler",
    instagram: "",
    rating: 5,
    reviewCount: 74
  },

  hours: [[9, 17], [9, 17], [9, 17], [9, 17], [9, 17], [9, 17], null],
  hoursText: "Pazartesiden cumartesiye 09:00 – 17:00, pazar kapalı",

  theme: { bg: "#FFFFFF", surface: "#EDF1F7", accent: "#1A4488", onAccent: "#FFFFFF", ink: "#121B2A" },

  images: {
    logo: "",
    hero: { src: "/_t/rentacar/media/hero.webp", mobile: "/_t/rentacar/media/hero-m.webp", alt: "Deniz kenarında virajlı yolda giden bir araç", sample: true },
    handover: { src: "/_t/rentacar/media/teslim.webp", alt: "Araç anahtarı teslim ediliyor", sample: true }
  },

  copy: {
    title: "Yenibosna'da kiralık araç",
    text: "Günlerinizi seçin, o tarihlerde hangi araçların boş olduğunu görün.",
    signTitle: "Yenibosna, Vizyonpark 5. Plaza, 3. kat"
  },

  highlight: null,

  sampleFleet: true,
  items: [
    { id: "sedan", name: "Sedan", gear: "Manuel vites", fuel: "Dizel", seats: 5, bags: 3, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/sedan.webp", alt: "Gri sedan araç", sample: true } },
    { id: "suv", name: "SUV", gear: "Otomatik vites", fuel: "Dizel", seats: 5, bags: 4, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/suv.webp", alt: "SUV araç", sample: true } },
    { id: "otomatik", name: "Otomatik ekonomik araç", gear: "Otomatik vites", fuel: "Benzin", seats: 5, bags: 2, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/otomatik.webp", alt: "Mavi, beş kapılı, otomatik vitesli araç", sample: true } },
    { id: "ekonomik", name: "Ekonomik araç", gear: "Manuel vites", fuel: "Benzin", seats: 5, bags: 2, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/ekonomik.webp", alt: "Beyaz ekonomik sınıf araç", sample: true } }
  ],

  places: [
    { id: "ofis", name: "Ofis, Vizyonpark 5. Plaza" }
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
      { name: "Murat A.", ...rental(-2, 5), resource: "sedan" },
      { name: "Selin K.", ...rental(9, 7), resource: "suv" },
      { name: "Okan T.", ...rental(16, 10), resource: "otomatik", status: "new" },
      { name: "Derya B.", ...rental(-9, 4), resource: "ekonomik", status: "done" }
    ]
  },

  reviews: [
    { who: "Onuraysun C.", text: "Yıllardır ilk ve tek tercihimiz. Ailem, tanıdıklarım, herkese önerdim ve tümü memnun. Özellikle Mustafa Bey'e anlayışlı ve insani tavırlarından dolayı çok teşekkür ediyorum." },
    { who: "Teoman A.", text: "3 sene yaz tatilimizde peş peşe araba kiraladık, hiç sorun olmadı. Babam Çanakkale'de kaza yaptı, bir telefon açmam yetti, hemen yardıma koştular. Arabalar hep sorunsuz ve bakımlı idi." },
    { who: "Şenol B.", text: "Çok kez araç kiralama yaptım, en son Mustafa Bey'le tanıştım. Hem fiyat olarak en uygunu hem ilgili, her konuda yardımcı." },
    { who: "Ferhat A.", text: "Hoş karşılanıp samimi sohbet eşliğinde arabamızı teslim aldık. Kesinlikle tavsiye ederim." }
  ]
};

SITE.panel.resources = SITE.items.map(({ id, name }) => ({ id, name }));
