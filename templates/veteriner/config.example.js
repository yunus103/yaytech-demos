/* Annotated example: Mirvet Veteriner Kliniği, Beylikdüzü, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Mirvet Veteriner Kliniği",
    shortName: "Mirvet Veteriner",
    phone: "0532 669 98 38",
    whatsapp: "905326699838",
    address: "Marmara Mahallesi, Yurt Caddesi, Asmalı Hayat Sitesi, 20/1 Dükkan, 34524 Beylikdüzü / İstanbul",
    mapsQuery: "Mirvet Veteriner Kliniği Marmara Beylikdüzü",
    instagram: "mirvetklinik",
    rating: null,                 // stays null, see "Legal rules" in TEMPLATE.md
    reviewCount: null
  },

  // Monday first: [open, close] or null for a closed day, 9.5 = 09:30, 24 = midnight.
  hours: [[9.5, 24], [9.5, 24], [9.5, 24], [9.5, 24], [9.5, 24], [9.5, 24], [9.5, 24]],
  hoursText: "Her gün 09:30 – 00:00",

  theme: { bg: "#FFFFFF", surface: "#E8EDF1", accent: "#F47B20", onAccent: "#25150A", ink: "#25150A" },

  images: {
    logo: "",
    hero: { src: "/_t/veteriner/media/hero.webp", alt: "Veteriner hekim muayene masasında bir tekir kediyi stetoskopla dinliyor", sample: true },
    heroMobile: { src: "/_t/veteriner/media/hero-m.webp" },
    // Small photo on the calendar page. focus is the point to keep in view, zoom enlarges around it.
    portraits: {
      kedi: { src: "/_t/veteriner/media/asi.webp", alt: "Havluya sarılmış yavru kediye aşı yapılıyor", sample: true, focus: "57% 45%", zoom: 1.7 },
      kopek: { src: "/_t/veteriner/media/kopek.webp", alt: "Muayene masasında duran kahverengi köpek", sample: true, focus: "38% 38%", zoom: 1.5 }
    },
    reasons: { src: "/_t/veteriner/media/kopek.webp", alt: "Hekim muayene masasındaki köpeğin kulağına bakıyor", sample: true },
    clinic: { src: "/_t/veteriner/media/klinik.webp", alt: "Kliniğin bekleme alanı ve karşılama masası", sample: true }
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde veteriner kliniği",
      text: "Her gün 09:30'dan gece 00:00'a kadar açığız. Boş saatleri buradan görüp randevu alabilirsiniz.",
      calendarLabel: "Aşı takvimini görün"
    },
    calendar: {
      text: "Doğum tarihini yazın, hangi aşının hangi güne geldiğini görün.",
      note: "Genel takvimdir. Hayvanınızın yaşı, sağlığı ve yaşam tarzına göre programı veteriner hekiminiz belirler.",
      exampleWeeks: 9
    },
    reasons: {
      title: "Klinikte yapılanlar",
      text: "Geliş nedeninize dokunun, randevu formu onunla açılsın.",
      fees: "Ücretler, oda tarifesi ve yapılacak işleme göre muayenede bildirilir."
    },
    booking: {
      notePlaceholder: "Örneğin ne zamandır iştahsız, hangi ilacı kullanıyor",
      photoHint: "Yara, kızarıklık veya eski aşı karnesi olabilir.",
      samplesNote: "Önizleme: geliş nedenleri ve dolu görünen zamanlar örnektir."
    },
    bring: [
      "Kediyi kapalı taşıma çantasında, köpeği tasmayla getirin.",
      "Varsa aşı karnesini ve eski tahlil sonuçlarını yanınıza alın.",
      "Kullandığı ilacın adını veya kutusunun fotoğrafını getirin."
    ]
  },

  // Known from the opening hours on Google. One short band under the hero, null hides it.
  highlight: {
    title: "İş çıkışına da randevu var",
    text: "Randevu formunda akşam ve gece saatlerini de seçebilirsiniz."
  },

  // Animals the booking form offers. Those with an entry in `vaccines` also appear in the calendar.
  species: [
    { id: "kedi", name: "Kedi" },
    { id: "kopek", name: "Köpek" },
    { id: "diger", name: "Diğer", hint: "Hangi hayvan olduğunu not alanına yazın." }
  ],

  // Choices for "Doğum tarihini bilmiyorum". weeks stands for the birth date; "adult" has none and must keep its id.
  ages: [
    { id: "2ay", name: "2 aylık", weeks: 9 },
    { id: "3ay", name: "3 aylık", weeks: 13 },
    { id: "4ay", name: "4 aylık", weeks: 17 },
    { id: "6ay", name: "6 aylık", weeks: 26 },
    { id: "9ay", name: "9 aylık", weeks: 39 },
    { id: "adult", name: "1 yaşından büyük" }
  ],

  /* The calendar. weeks: ages of the doses. gapDays: shortest time between two doses when one was missed.
     repeatAtOne: the first repeat is on the first birthday; without it, thenEveryDays after the last dose.
     Source: KHVHD Aşı Rehberi 2018. Rabies may be given from week 12 to 16; here it meets another visit after the third month. */
  vaccines: {
    kedi: [
      { id: "karma", name: "Karma aşı", against: "Kedi gençlik hastalığı ve kedi nezlesine karşı", weeks: [8, 11, 14, 17], gapDays: 21, repeatAtOne: true, thenEveryDays: 365 },
      { id: "kuduz", name: "Kuduz aşısı", against: "Üç aydan büyük kedi ve köpeklerde yılda bir yasal zorunluluktur", weeks: [14], gapDays: 21, thenEveryDays: 365 }
    ],
    kopek: [
      { id: "karma", name: "Karma aşı", against: "Köpek gençlik hastalığı ve kanlı ishale karşı", weeks: [6, 9, 12, 16], gapDays: 21, repeatAtOne: true, thenEveryDays: 365 },
      { id: "lepto", name: "Leptospiroz aşısı", against: "Kirli su ve idrarla bulaşan, insana da geçebilen hastalığa karşı", weeks: [9, 12], gapDays: 21, thenEveryDays: 365 },
      { id: "kuduz", name: "Kuduz aşısı", against: "Üç aydan büyük kedi ve köpeklerde yılda bir yasal zorunluluktur", weeks: [16], gapDays: 21, thenEveryDays: 365 }
    ]
  },
  // Shown below the dates as plain text: things the vet decides case by case.
  vaccineExtras: {
    kedi: [
      { name: "Lösemi aşısı", text: "Dışarı çıkan kedilere 12. ve 15. haftada iki doz yapılır, yılda bir tekrarlanır." },
      { name: "İç parazit", text: "Yavruda 3. haftada başlar, iki haftada bir verilir. Yetişkinde en az üç ayda bir tekrarlanır." },
      { name: "Pire ve kene", text: "Kullanılan ürüne göre değişir, çoğunlukla ayda bir uygulanır." }
    ],
    kopek: [
      { name: "Bordetella (barınak öksürüğü) aşısı", text: "8. haftadan sonra, 2 ila 4 hafta arayla iki doz yapılır, yılda bir tekrarlanır." },
      { name: "İç parazit", text: "Yavruda 2. haftada başlar, iki haftada bir verilir. Yetişkinde en az üç ayda bir tekrarlanır." },
      { name: "Pire ve kene", text: "Kullanılan ürüne göre değişir, çoğunlukla ayda bir uygulanır." }
    ]
  },
  vaccineItem: "asi",   // the item a calendar day is booked as

  // Choosing this in the form shows the phone number instead of the calendar. null removes the choice.
  emergency: {
    label: "Acil durum",
    title: "Acil durumda aramanız daha hızlı olur.",
    text: "Nefes darlığı, kanama, zehirlenme şüphesi veya kaza varsa form doldurmayın, bizi arayın."
  },

  /* Reasons for a visit. text appears in the list on the page; without it the item is only in the form.
     Keep price null: clinics may not publish a price list. minutes: length of the slot. */
  items: [
    { id: "muayene", name: "Genel muayene", text: "İştahsızlık, kusma, halsizlik, kaşıntı veya topallama gibi şikâyetler için.", minutes: 30, price: null },
    { id: "asi", name: "Aşı", text: "Muayeneden sonra yapılır, karneye işlenir ve bir sonraki günü söylenir.", minutes: 30, price: null, repeatDays: 365 },
    { id: "kontrol", name: "Kontrol", text: "Tedavi veya ameliyat sonrası kontrol, dikiş alınması.", minutes: 30, price: null },
    { id: "kisir", name: "Kısırlaştırma görüşmesi", text: "Hayvanınız muayene edilir, ameliyat günü ve öncesinde ne yapacağınız konuşulur.", minutes: 30, price: null },
    { id: "tirnak", name: "Tırnak kesimi", minutes: 30, price: null },
    { id: "diger", name: "Başka bir neden", minutes: 30, price: null }
  ],

  panel: {
    noun: "randevu", mode: "time", capacity: 1,
    resourceLabel: "Hekim",
    // One appointment at a time per vet; [] if the vets are not known.
    resources: [{ id: "emir", name: "Emir Bey" }, { id: "batuhan", name: "Batuhan Bey" }],
    itemLabel: "Geliş nedeni", itemsTitle: "Geliş nedenleri", itemsTab: "Nedenler", prices: false,
    rowFields: ["Hasta", "Türü", "Yapılacak aşı"], // shown in every row of the panel; also usable in messages as {Hasta}
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, {Hasta} için {tarih} saat {saat} randevunuz onaylandı. Varsa aşı karnesini yanınızda getirin. {isletme}" },
      remind: { label: "Hatırlatma", text: "Merhaba {ad}, {Hasta} için {tarih} saat {saat} randevunuzu hatırlatırız. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}" },
      after: { label: "Ziyaret sonrası", on: ["done"], text: "Merhaba {ad}, {Hasta} bugün nasıl? İştahında veya hareketinde bir değişiklik gördüyseniz yazın ya da arayın. {isletme}" },
      vaccine: { label: "Aşı hatırlatması", on: ["done"], text: "Merhaba {ad}, {Hasta} için sıradaki aşı günü {sonraki}. Size uyan gün ve saati yazarsanız yer ayıralım. {isletme}" }
    },
    recall: { title: "Aşı zamanı gelenler", hint: "Aşı günü iki hafta içinde olan veya geçen hayvanlar. Kayda dokunun, hazır mesajı gönderin.", message: "vaccine" },
    // The last two are past vaccinations, so the reminder list is not empty. dueInDays: when the next one is due.
    samples: [
      { name: "Zeynep K.", inDays: 0, time: "11:00", minutes: 30, resource: "emir", items: ["muayene"], summary: [["Hasta", "Pamuk"], ["Türü", "Kedi"]] },
      { name: "Mert A.", inDays: 0, time: "18:30", minutes: 30, resource: "batuhan", items: ["asi"], summary: [["Hasta", "Zeytin"], ["Türü", "Köpek"], ["Yapılacak aşı", "Karma aşı, 2. doz"]] },
      { name: "Selin T.", inDays: 1, time: "19:00", minutes: 30, resource: "emir", items: ["kontrol"], summary: [["Hasta", "Mia"], ["Türü", "Kedi"]] },
      { name: "Burak Ç.", inDays: 1, time: "19:00", minutes: 30, resource: "batuhan", items: ["muayene"], summary: [["Hasta", "Karamel"], ["Türü", "Köpek"]] },
      { name: "Hakan D.", inDays: 2, time: "20:30", minutes: 30, resource: "emir", items: ["kisir"], status: "new", summary: [["Hasta", "Fındık"], ["Türü", "Kedi"]] },
      { name: "Ayşe G.", inDays: -27, time: "17:00", minutes: 30, resource: "emir", items: ["asi"], status: "done", dueInDays: 1, summary: [["Hasta", "Duman"], ["Türü", "Kedi"], ["Sonraki aşı", "Karma aşı, 3. doz ve Kuduz aşısı"]] },
      { name: "Emre Y.", inDays: -368, time: "15:30", minutes: 30, resource: "batuhan", items: ["asi"], status: "done", summary: [["Hasta", "Max"], ["Türü", "Köpek"]] }
    ]
  },

  // Stays empty, see "Legal rules" in TEMPLATE.md.
  reviews: [],

  // Optional footer line, e.g. the name and type of practice exactly as on the licence.
  legal: ""
};
