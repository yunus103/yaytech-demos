const SITE = {
  business: {
    name: "Hedef Teknik",
    shortName: "Hedef Teknik",
    phone: "0507 275 19 61",
    whatsapp: "905072751961",
    address: "Selami Ali, Şht. Asteğmen Halil Ögel Sk. No:30, 34664 Üsküdar, İstanbul",
    mapsQuery: "Hedef teknik kombi servis Selami Ali Üsküdar",
    mapsUrl: "https://maps.google.com/?cid=1300176956793012163",
    instagram: "",
    rating: 4.9,
    reviewCount: 130,
    ratingDate: "2 Ocak 2027"
  },

  hours: [[8.5, 23.5], [8.5, 23], [8.5, 23], [8.5, 23], [8.5, 23], [8.5, 23], [9, 23]],
  hoursText: "Pazar dahil her gün 23:00'e kadar açık",

  emergency: false,
  areas: [],
  brands: [],

  theme: { bg: "#FFFFFF", surface: "#E5EDE9", accent: "#17684B", onAccent: "#FFFFFF", ink: "#11231C" },

  images: {
    logo: "",
    hero: { src: "/_t/teknikservis/media/hero.webp", alt: "Mutfakta kapağı açılmış kombinin altındaki vanayı sıkan usta", sample: true },
    heroTall: { src: "/_t/teknikservis/media/hero-m.webp", alt: "", sample: true },
    care: [
      { src: "/_t/teknikservis/media/petek.webp", alt: "Peteğin havası alınıyor, su bir bardağa akıyor", sample: true },
      { src: "/_t/teknikservis/media/klima.webp", alt: "Klimanın tozlu filtresi çıkarılıyor", sample: true }
    ]
  },

  copy: {
    hero: { title: "Üsküdar'da kombi tamiri, bakım ve petek temizliği" },

    after: "Talebiniz ön kayıttır, aralık sizinle görüşülünce kesinleşir. Ücreti bu görüşmede sorabilirsiniz.",

    status: {
      tag: "Özel servis",
      line: "Özel servisiz, yetkili servis değiliz",
      title: "Özel servisiz, garantisi biten cihazlara bakıyoruz",
      text: "Bir markaya bağlı çalışmıyoruz, hiçbir markanın yetkili servisi değiliz. İş bitince yapılan işi ve tutarı yazan servis fişini isteyebilirsiniz."
    }
  },

  highlight: {
    title: "Pazar günü de servis isteyebilirsiniz",
    text: "Pazar günleri 09:00 – 23:00 arasında, diğer günler 08:30'dan itibaren açığız. Gündüz evde değilseniz 19:30 – 23:00 aralığını seçin.",
    image: { src: "/_t/teknikservis/media/kart.webp", alt: "Elektronik kart ölçü aletiyle kontrol ediliyor", sample: true }
  },

  devices: [
    { id: "kombi", name: "Kombi", label: "Etiket genellikle kombinin alt kısmında veya yan yüzündedir.",
      faults: ["Sıcak su gelmiyor", "Petekler ısınmıyor", "Kombi çalışmıyor", "Ekranda hata kodu var", "Basınç düşüyor veya yükseliyor", "Su damlatıyor"] },
    { id: "klima", name: "Klima", label: "Etiket genellikle iç ünitenin yanında veya altındadır.",
      faults: ["Soğutmuyor", "Isıtmıyor", "İçeriye su akıtıyor", "Kötü koku geliyor", "Ses yapıyor", "Hiç çalışmıyor"] },
    { id: "petek", name: "Petek temizliği", label: "",
      faults: ["Peteklerin altı soğuk kalıyor", "Bazı odalar ısınmıyor", "Daha önce hiç temizlenmedi"] }
  ],

  items: [
    { id: "kombi-ariza", device: "kombi", name: "Kombi arızası", group: "Arıza", price: null, unit: "servis ücreti" },
    { id: "klima-ariza", device: "klima", name: "Klima arızası", group: "Arıza", price: null, unit: "servis ücreti" },
    { id: "kombi-bakim", device: "kombi", care: true, name: "Kombi bakımı", group: "Bakım", price: null, unit: "başlangıç fiyatı", repeatDays: 365,
      text: "Bakımda genellikle cihazın içi temizlenir, su basıncına ve çalışmasına bakılır. Yılda bir kez, kış gelmeden yapılması önerilir." },
    { id: "petek", device: "petek", care: true, name: "Petek temizliği", group: "Bakım", price: null, unit: "başlangıç fiyatı",
      text: "Peteklerin içinde biriken tortu genellikle makineyle yıkanıp dışarı alınır. Altı soğuk kalan peteklerde işe yarar." },
    { id: "klima-bakim", device: "klima", care: true, name: "Klima bakımı", group: "Bakım", price: null, unit: "başlangıç fiyatı", repeatDays: 365,
      text: "Bakımda genellikle filtreler ve iç ünite temizlenir, su giderine bakılır. Yaz gelmeden yapılması önerilir." }
  ],

  windows: [[9, 12.5], [12.5, 16], [16, 19.5], [19.5, 23]],

  panel: {
    noun: "servis", mode: "time",
    arrival: 210,
    capacity: 2,
    resources: [],
    itemLabel: "İş", itemsTitle: "İşler ve fiyatlar", itemsTab: "Fiyatlar",
    rowFields: ["Marka", "Sorun", "Adres"],
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, servis kaydınız onaylandı. {tarih} günü {aralik} arasında geleceğiz. {isletme}" },
      decline: { label: "Başka gün öner", text: "Merhaba {ad}, {tarih} günü programımız dolu. Size uyan başka bir günü yazar mısınız? {isletme}" },
      yolda: { label: "Usta yola çıktı", on: ["ok"], text: "Merhaba {ad}, ustamız yola çıktı, {Adres} adresine geliyor. Ulaşamazsak arayacağız, telefonunuz yanınızda olsun. {isletme}" },
      fiyat: { label: "Fiyat onayı, işi ve tutarı yazıp gönderin", on: ["ok"], text: "Merhaba {ad}, cihazınıza baktık. Yapılacak iş: ..... Tutar: ..... TL. Kabul ediyorsanız \"onaylıyorum\" yazmanız yeterli, onayınız gelince başlayacağız. {isletme}" },
      bitti: { label: "İş bitti", on: ["done"], text: "Merhaba {ad}, işimiz bitti. Aynı sorun yeniden olursa bu numaraya yazın, cihazınızın kaydı bizde duruyor. {isletme}" },
      yillik: { label: "Yıllık bakım", on: ["done"], text: "Merhaba {ad}, {tarih} günü bakım için gelmiştik ({hizmet}). Yıllık bakım zamanı geldi, size uyan günü yazarsanız yer ayıralım. {isletme}" }
    },
    recall: { title: "Yıllık bakımı gelenler", hint: "Son bakımının üzerinden bir yıl geçen müşteriler. Dokunun, hazır mesajı gönderin.", message: "yillik" },

    samples: [
      { name: "Emine B.", inDays: 0, time: "19:30", minutes: 210, items: ["kombi-ariza"], summary: [["Marka", "ECA"], ["Sorun", "Sıcak su gelmiyor"], ["Adres", "Altunizade, Üsküdar"]] },
      { name: "Kadir N.", inDays: 1, time: "16:00", minutes: 210, items: ["kombi-ariza"], summary: [["Marka", "Vaillant"], ["Sorun", "Petekler ısınmıyor"], ["Adres", "Selami Ali, Üsküdar"]] },
      { name: "Zehra P.", inDays: 1, time: "16:00", minutes: 210, items: ["petek"], summary: [["Sorun", "Bazı odalar ısınmıyor"], ["Adres", "Burhaniye, Üsküdar"]] },
      { name: "İlker M.", inDays: 2, time: "09:00", minutes: 210, items: ["kombi-ariza"], status: "new", summary: [["Marka", "Buderus"], ["Sorun", "Basınç düşüyor veya yükseliyor"], ["Su basıncı", "0,6 bar"], ["Adres", "Ünalan, Üsküdar"]] },
      { name: "Nuray E.", inDays: -358, time: "12:30", minutes: 210, items: ["kombi-bakim"], status: "done", summary: [["Marka", "Baymak"], ["Adres", "Kuzguncuk, Üsküdar"]] },
      { name: "Halil G.", inDays: -371, time: "09:00", minutes: 210, items: ["kombi-bakim"], status: "done", summary: [["Marka", "Demirdöküm"], ["Adres", "Selami Ali, Üsküdar"]] }
    ]
  },

  reviews: []
};
