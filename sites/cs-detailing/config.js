const SITE = {
  business: {
    name: "CS Detailing",
    shortName: "CS Detailing",
    phone: "0543 722 17 82",
    whatsapp: "905437221782",
    address: "Huzur, Karadeniz Cd. No:34 D:B, 34773 Ümraniye / İstanbul",
    mapsQuery: "CS Detailing Oto Yıkama ve Kuaför Huzur Ümraniye",
    instagram: "",
    rating: 5,
    reviewCount: 187
  },
  hours: [[9, 20], [9, 20], [9, 20], [9, 20], [9, 20], [9, 20], [10.5, 19]],
  hoursText: "Pazartesiden cumartesiye 09:00 – 20:00, pazar 10:30 – 19:00",
  theme: { bg: "#E4EBE8", surface: "#F9FBFA", accent: "#0B6A4B", onAccent: "#FFFFFF", ink: "#0C211A" },
  images: {
    logo: "",
    before: null,
    after: { src: "/_t/detailing/media/ic-temizlik.webp", alt: "Eldivenli bir el aracın içini fırçayla temizliyor", sample: true },
    place: { src: "/_t/detailing/media/hero.webp", alt: "Aydınlık bir atölyede duran koyu mavi sedan araç", sample: true }
  },
  copy: {
    hero: {
      title: "Ümraniye'de randevulu iç dış araç temizliği",
      text: "Paketi, günü ve saati seçin. Aracınızı seçtiğiniz saatte teslim alırız.",
      caption: "Aracınız için paket, gün ve saat seçebilirsiniz."
    }
  },
  highlight: {
    title: "Randevu saatinde başlanıyor",
    text: "Bir müşterimiz Google yorumunda, belirlenen randevu saatinde tam zamanında hizmet aldığını yazdı."
  },
  classes: [{ id: "kucuk", name: "Küçük" }, { id: "sedan", name: "Sedan" }, { id: "suv", name: "SUV" }, { id: "ticari", name: "Ticari" }],
  items: [
    {
      id: "detay",
      name: "İç dış detaylı temizlik",
      short: "Detaylı",
      days: 1,
      minutes: 60,
      price: null,
      unit: "başlangıç fiyatı",
      suits: "Uzun süredir yıkanmayan, koltuklarında ve köşelerinde kir birikmiş araçlar için.",
      includes: ["Dış yıkama", "Jant ve lastik temizliği", "İç süpürme", "Cam temizliği", "Koltuk ve taban temizliği", "Tavan ve torpido temizliği"]
    },
    {
      id: "yikama",
      name: "İç dış yıkama",
      short: "Yıkama",
      days: 1,
      minutes: 60,
      price: null,
      unit: "başlangıç fiyatı",
      suits: "Düzenli yıkanan ve genel temizliği yeterli olan araçlar için.",
      includes: ["Dış yıkama", "Jant ve lastik temizliği", "İç süpürme", "Cam temizliği"]
    },
    {
      id: "far",
      name: "Far parlatma",
      short: "Far",
      days: 1,
      minutes: 60,
      price: null,
      unit: "başlangıç fiyatı",
      suits: "Farları sararmış veya matlaşmış araçlar için.",
      includes: ["Far yüzeyinin temizlenmesi", "Farın parlatılması"]
    }
  ],
  process: [
    {
      title: "İç temizlik",
      text: "Koltuklar, torpido ve ulaşılması zor köşeler fırçayla ayrı ayrı temizlenir.",
      image: { src: "/_t/detailing/media/ic-temizlik.webp", alt: "Siyah deri koltuk köpük ve fırçayla temizleniyor", sample: true }
    },
    {
      title: "Dış yıkama",
      text: "Gövde, jantlar ve camlar yıkanır, araç kurulanır.",
      image: { src: "/_t/detailing/media/su.webp", alt: "Mavi araç boyasının üstünde su damlaları", sample: true }
    },
    {
      title: "Far parlatma",
      text: "Farın yüzeyindeki sararmış ve matlaşmış tabaka alınır.",
      image: { src: "assets/far-sonra.webp", alt: "Parlatılmış, saydam araç farı", sample: true }
    }
  ],
  panel: {
    noun: "randevu",
    mode: "time",
    capacity: 1,
    resources: [],
    itemLabel: "Paket",
    itemsTitle: "Paketler ve başlangıç fiyatları",
    itemsTab: "Fiyatlar",
    rowFields: ["Araç", "Plaka"],
    messages: {
      confirm: {
        label: "Randevu onayı",
        text: "Merhaba {ad}, randevunuz onaylandı: {tarih}, saat {saat}. Paket: {hizmet}. Gelmeden önce aracınızdaki özel eşyaları almanız yeterli. {isletme}"
      },
      remind: {
        label: "Randevu hatırlatması",
        text: "Merhaba {ad}, {tarih}, saat {saat} için randevunuz var. Paket: {hizmet}. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}"
      },
      ready: {
        label: "Araç hazır",
        text: "Merhaba {ad}, aracınız teslime hazır. Yapılan işlem: {hizmet}. Çalışma saatlerimiz içinde alabilirsiniz. {isletme}"
      }
    },
    samples: [
      {
        name: "Murat A.",
        inDays: 0,
        time: "14:00",
        minutes: 60,
        items: ["detay"],
        status: "ok",
        summary: [["Araç", "SUV, Hyundai Tucson"]]
      },
      {
        name: "Selin T.",
        inDays: 1,
        time: "11:00",
        minutes: 60,
        items: ["yikama"],
        status: "ok",
        summary: [["Araç", "Sedan, Toyota Corolla"]]
      },
      {
        name: "Kerem B.",
        inDays: 1,
        time: "15:00",
        minutes: 60,
        items: ["far"],
        status: "ok",
        summary: [["Araç", "Küçük, Volkswagen Polo"]]
      },
      {
        name: "Burak Y.",
        inDays: 2,
        time: "13:00",
        minutes: 60,
        items: ["detay"],
        status: "ok",
        summary: [["Araç", "Ticari, Ford Transit"]]
      },
      {
        name: "Deniz K.",
        inDays: 4,
        time: "16:00",
        minutes: 60,
        items: ["yikama"],
        status: "new",
        summary: [["Araç", "Sedan, Honda Civic"]]
      }
    ]
  },
  reviews: [
    {
      who: "Büşra Y.",
      text: "Aracımı CS Detailing’e bıraktım, gerçekten çok memnun kaldım. İç dış detaylı temizlik ve far parlatma işlemleri harika olmuş."
    },
    {
      who: "Yunus I.",
      text: "Sadece yüzeysel bir temizlik değil, kelimenin tam anlamıyla detaylı bir işçilik çıkarmışlar. Aracın içindeki en ufak köşeler bile pırıl pırıl olmuş."
    },
    { who: "Ömer K.", text: "Kaç aydır yıkanmayan aracımı götürdüm, araç resmen bayiden çıkmış gibi oldu." },
    { who: "Oğuzhan C.", text: "Aracımı yıkamaya verdim, tertemiz şekilde teslim ettiler." }
  ]
};
