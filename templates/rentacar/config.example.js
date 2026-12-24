/* Annotated example: Gzd Rent A Car, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Gzd Rent A Car",
    shortName: "Gzd Rent A Car",          // brand in the header, set in type when images.logo is empty
    phone: "0533 320 11 20",
    whatsapp: "905333201120",             // digits only, starts with 90
    address: "Cumhuriyet Mahallesi, Şehit Raif Esmertaş Sokak, Emekevler Çarşısı 4/G, 34520 Beylikdüzü / İstanbul",
    mapsQuery: "Gzd Rent A Car Beylikdüzü",
    instagram: "",                        // handle without @, "" hides it
    rating: 4.8,                          // null hides the Google line
    reviewCount: 79
  },

  // Monday first; [open, close] with fractions allowed (9.5 = 09:30), null = closed. Unknown: hours: null.
  // Closed days cannot be picked as pick-up or return day.
  hours: [[9, 18], [9, 18], [9, 18], [9, 18], [9, 18], [9, 18], null],
  hoursText: "Pazartesiden cumartesiye 09:00 – 18:00, pazar kapalı",

  theme: { bg: "#FFFFFF", surface: "#EDF1F2", accent: "#00704A", onAccent: "#FFFFFF", ink: "#13211C" },

  images: {
    logo: "",                             // "assets/logo.webp" replaces the name set in type
    // The title stands on the sky of this photo. For a photo without a bright, empty top add scrim: true (white title on a dark overlay).
    hero: { src: "/_t/rentacar/media/hero.webp", mobile: "/_t/rentacar/media/hero-m.webp", alt: "Deniz kenarında virajlı yolda giden bir araç", sample: true },
    // Next to "Teslim alırken yanınızda olsun"; null hides it.
    handover: { src: "/_t/rentacar/media/teslim.webp", alt: "Araç anahtarı teslim ediliyor", sample: true }
  },

  copy: {
    title: "Beylikdüzü'nde kiralık araç",
    text: "Alış ve dönüş gününüzü seçin, o tarihlerde hangi araçların boş olduğunu görün.",
    signTitle: "Beylikdüzü, Emekevler Çarşısı"   // big line of the address sign: district and a landmark people know
  },

  // One short band before the cars that answers a problem from the Google reviews: { title, text }. null hides it.
  highlight: null,

  // true says above the cars that the list is an example. Set false once the real fleet is entered.
  sampleFleet: true,
  // price is per day; null shows no price. Leave out any spec you do not know. The owner edits prices in the panel.
  items: [
    { id: "ekonomik", name: "Ekonomik araç", gear: "Manuel vites", fuel: "Benzin", seats: 5, bags: 2, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/ekonomik.webp", alt: "Beyaz ekonomik sınıf araç", sample: true } },
    { id: "otomatik", name: "Otomatik ekonomik araç", gear: "Otomatik vites", fuel: "Benzin", seats: 5, bags: 2, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/otomatik.webp", alt: "Mavi, beş kapılı, otomatik vitesli araç", sample: true } },
    { id: "sedan", name: "Sedan", gear: "Manuel vites", fuel: "Dizel", seats: 5, bags: 3, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/sedan.webp", alt: "Gri sedan araç", sample: true } },
    { id: "suv", name: "SUV", gear: "Otomatik vites", fuel: "Dizel", seats: 5, bags: 4, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/suv.webp", alt: "SUV araç", sample: true } },
    { id: "minibus", name: "VIP Transporter", gear: "Otomatik vites", fuel: "Dizel", seats: 8, bags: 6, price: null, unit: "günlük", image: { src: "/_t/rentacar/media/minibus.webp", alt: "Siyah VIP minibüs", sample: true } }
  ],

  // Where the car is handed over. One place: shown as text. More: the visitor picks. ask: extra field in the form ("Teslim adresi").
  places: [
    { id: "ofis", name: "Ofis, Emekevler Çarşısı" }
  ],

  // Rental conditions. null or "" hides the line. minAge and licenceYears also add one confirmation box to the form.
  terms: { minAge: null, licenceYears: null, deposit: "", km: "", card: "" },
  // What the driver brings on pick-up day.
  bring: ["Kimlik", "Ehliyet"],
  // true adds a small "one month or longer" question that opens WhatsApp. Only if the business rents monthly.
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
    // Shown as "örnek" in the panel; inDays is relative to today, days is the length of the rental.
    samples: [
      { name: "Murat A.", inDays: -2, days: 5, resource: "sedan", summary: [["Süre", "4 gün"]] },
      { name: "Selin K.", inDays: 1, days: 4, resource: "suv", summary: [["Süre", "3 gün"]] },
      { name: "Okan T.", inDays: 7, days: 4, resource: "minibus", status: "new", summary: [["Süre", "3 gün"]] },
      { name: "Derya B.", inDays: -9, days: 5, resource: "ekonomik", status: "done", summary: [["Süre", "4 gün"]] }
    ]
  },

  // Real Google reviews only, first name and initial, shortened without changing the meaning.
  reviews: [
    { who: "Eray Y.", text: "Her bütçeye uygun kiralık araçlar bulunmakta. VIP Transporter dahi bulunmakta. Gökhan Bey ve Burcu Hanım'ın ilgi alakası zaten tartışmaya kapalı bir durum." },
    { who: "Mehmet Y.", text: "İlk kez araç kiraladım. İlgili bir kişi, memnun kaldık, araçlar bakımlı ve temiz. Gökhan Bey'e teşekkürler." },
    { who: "Selçuk D.", text: "Kiraladığım aracı sorunsuz ve mutlu bir şekilde aldım ve teslim ettim. Gökhan Kaptan çok yardımcı oldu, kendi motorumu onlara emanet ettim." },
    { who: "Savaş U.", text: "15.07 – 25.07 tarihleri arası araç kiraladık. Gökhan Kaptan'ın inceliği, nezaketi ve güler yüzü bizi çok memnun etti." }
  ]
};

// Every car is also a panel resource: a rental on it closes that car on the site.
SITE.panel.resources = SITE.items.map(({ id, name }) => ({ id, name }));
