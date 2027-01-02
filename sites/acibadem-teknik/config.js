const SITE = {
  business: {
    name: "Acıbadem Teknik",
    shortName: "Acıbadem Teknik",
    phone: "0532 544 23 60",
    whatsapp: "905325442360",
    address: "Acıbadem, Zeamet Cad. No:20/A, 34718 Kadıköy, İstanbul",
    mapsQuery: "Kadıköy Acıbadem Teknik Kombi Klima Servisi Acıbadem",
    mapsUrl: "https://maps.google.com/?cid=2998354372427967897",
    instagram: "",
    rating: 4.8,
    reviewCount: 196,
    ratingDate: "2 Ocak 2027"
  },

  hours: [[0, 24], [0, 24], [0, 24], [0, 24], [0, 24], [0, 24], [0, 24]],
  hoursText: "Her gün 24 saat açık",

  emergency: true,
  areas: [],
  brands: [],

  theme: { bg: "#FFFFFF", surface: "#E6ECF3", accent: "#1D5A9E", onAccent: "#FFFFFF", ink: "#11202F" },

  images: {
    logo: "",
    hero: { src: "/_t/teknikservis/media/hero.webp", alt: "Mutfakta kapağı açılmış kombinin altındaki vanayı sıkan usta", sample: true },
    heroTall: { src: "/_t/teknikservis/media/hero-m.webp", alt: "", sample: true },
    care: [
      { src: "/_t/teknikservis/media/petek.webp", alt: "Peteğin havası alınıyor, su bir bardağa akıyor", sample: true }
    ]
  },

  copy: {
    hero: { title: "Kadıköy Acıbadem'de kombi ve klima servisi" },

    after: "Talebiniz ön kayıttır, aralık sizinle görüşülünce kesinleşir. Ücreti bu görüşmede sorabilirsiniz.",

    status: {
      tag: "Özel servis",
      line: "Özel servisiz, yetkili servis değiliz",
      title: "Özel servisiz, garantisi biten cihazlara bakıyoruz",
      text: "Bir markaya bağlı çalışmıyoruz, hiçbir markanın yetkili servisi değiliz. İş bitince yapılan işi ve tutarı yazan servis fişini isteyebilirsiniz."
    }
  },

  highlight: {
    title: "Ev, ofis ve kliniklere geliyoruz",
    text: "İş yerinizdeki kombi ve klimalar için de servis isteyebilirsiniz. Birden fazla cihaz varsa sayısını ve size uyan saatleri WhatsApp'tan yazın.",
    image: { src: "/_t/teknikservis/media/klima.webp", alt: "Klimanın tozlu filtresi çıkarılıyor", sample: true }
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

  windows: [[9, 12], [12, 15], [15, 18], [18, 21]],

  panel: {
    noun: "servis", mode: "time",
    arrival: 180,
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
      { name: "Gökhan T.", inDays: 0, time: "15:00", minutes: 180, items: ["klima-ariza"], summary: [["Marka", "Daikin"], ["Sorun", "Isıtmıyor"], ["Adres", "Acıbadem, Kadıköy"]] },
      { name: "Sevgi A.", inDays: 1, time: "12:00", minutes: 180, items: ["kombi-ariza"], summary: [["Marka", "Baymak"], ["Sorun", "Petekler ısınmıyor"], ["Adres", "Koşuyolu, Kadıköy"]] },
      { name: "Murat Ç.", inDays: 1, time: "12:00", minutes: 180, items: ["petek"], summary: [["Sorun", "Peteklerin altı soğuk kalıyor"], ["Adres", "Hasanpaşa, Kadıköy"]] },
      { name: "Derya K.", inDays: 2, time: "09:00", minutes: 180, items: ["klima-bakim"], status: "new", summary: [["Marka", "Mitsubishi"], ["Adres", "Göztepe, Kadıköy"]] },
      { name: "Orhan S.", inDays: -358, time: "12:00", minutes: 180, items: ["kombi-bakim"], status: "done", summary: [["Marka", "Demirdöküm"], ["Adres", "Acıbadem, Kadıköy"]] },
      { name: "Figen Y.", inDays: -371, time: "09:00", minutes: 180, items: ["klima-bakim"], status: "done", summary: [["Marka", "Arçelik"], ["Adres", "Erenköy, Kadıköy"]] }
    ]
  },

  reviews: []
};
