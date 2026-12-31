const SITE = {
  business: {
    name: "KZY Koltuk Yıkama",
    shortName: "KZY Koltuk Yıkama",
    phone: "0543 725 35 72",
    whatsapp: "905437253572",
    address: "İdealtepe, Rıfkı Tongsir Cd. No:39/4, 34841 Maltepe / İstanbul",
    mapsQuery: "Kzy Koltuk Yıkama İdealtepe Maltepe",
    mapsUrl: "https://maps.google.com/?cid=5418105039301861227",
    instagram: "",
    rating: 5,
    reviewCount: 95,
    ratingDate: "31 Aralık 2026"
  },

  hours: [[0, 24], [0, 24], [0, 24], [0, 24], [0, 24], [0, 24], [0, 24]],
  hoursText: "Haftanın her günü 24 saat açık",
  areas: [],

  theme: { bg: "#FFFFFF", surface: "#DDEEDC", accent: "#2C6E3B", onAccent: "#FFFFFF", ink: "#12261A" },

  images: {
    logo: "",
    dirty: { src: "/_t/koltukyikama/media/kumas-kirli.webp", alt: "Lekeli ve kirlenmiş açık renk kumaş koltuk", sample: true },
    clean: { src: "/_t/koltukyikama/media/kumas-temiz.webp", alt: "Aynı koltuğun yıkanmış hali", sample: true },
    work: { src: "/_t/koltukyikama/media/hero.webp", alt: "Oturma odasında açık renk bir koltuk vakumlu makineyle yıkanıyor, makinenin geçtiği yerde temiz bir şerit kalmış", sample: true },
    pieces: {
      Koltuk: { src: "/_t/koltukyikama/media/koltuk.webp", alt: "Kumaş koltuk yıkanıyor", sample: true },
      Yatak: { src: "/_t/koltukyikama/media/yatak.webp", alt: "Yatak vakumlu makineyle yıkanıyor", sample: true }
    }
  },

  copy: {
    hero: {
      title: "Maltepe'de yerinde koltuk yıkama",
      text: "Koltuk ve yatakları evinizde yıkıyoruz. Parçaları sayın, süreyi görün, geliş saatini seçin."
    },
    priceNote: "Kesin fiyat fotoğrafla veya yerinde görülünce verilir."
  },

  highlight: {
    title: "Günün her saati yazabilirsiniz",
    text: "Haftanın her günü 24 saat açığız. Takvim gündüz ve akşam geliş saatlerini gösterir, gece veya sabah erken bir saat için WhatsApp'tan yazın."
  },

  sets: [
    { name: "3+3+1+1", counts: { uclu: 2, tekli: 2 } },
    { name: "3+3+1", counts: { uclu: 2, tekli: 1 } },
    { name: "3+2+1", counts: { uclu: 1, ikili: 1, tekli: 1 } },
    { name: "Köşe", counts: { kose: 1 } }
  ],

  items: [
    { id: "uclu", name: "Üçlü koltuk", short: "Üçlü", group: "Koltuk", minutes: 40, price: null, unit: "adet", repeatDays: 365 },
    { id: "ikili", name: "İkili koltuk", short: "İkili", group: "Koltuk", minutes: 30, price: null, unit: "adet", repeatDays: 365 },
    { id: "tekli", name: "Tekli koltuk", short: "Tekli", group: "Koltuk", minutes: 20, price: null, unit: "adet", repeatDays: 365 },
    { id: "kose", name: "Köşe takımı", short: "Köşe takımı", group: "Koltuk", minutes: 80, price: null, unit: "adet", repeatDays: 365 },
    { id: "puf", name: "Puf", short: "Puf", group: "Koltuk", minutes: 10, price: null, unit: "adet", repeatDays: 365 },
    { id: "tekyatak", name: "Tek kişilik yatak", short: "Tek kişilik", group: "Yatak", minutes: 30, price: null, unit: "adet", repeatDays: 365 },
    { id: "ciftyatak", name: "Çift kişilik yatak", short: "Çift kişilik", group: "Yatak", minutes: 45, price: null, unit: "adet", repeatDays: 365 }
  ],
  sampleMinutes: true,
  setupMinutes: 20,
  roadMinutes: 30,

  answers: [
    { q: "Yıkarken yerler ıslanır mı?", a: "Kirli su yere akmadan makineyle çekilir. Yerde su bırakmadan çalışırız." },
    { q: "Koltuk ne zaman kurur?", a: "Süre kumaşa, dolguya ve havaya göre değişir. Kuruyana kadar oturmayın, üzerini örtmeyin, pencereyi açık tutun." },
    { q: "Leke sonradan geri gelir mi?", a: "Dolguya işlemiş eski lekeler kuruma sırasında yeniden yüzeye çıkabilir, buna kusma denir. Böyle olursa bize haber verin." },
    { q: "Her leke çıkar mı?", a: "Her leke çıkmaz. Lekenin türü, yaşı ve kumaş sonucu belirler. Yıkamadan önce ne beklemeniz gerektiğini söyleriz." },
    { q: "Kumaşım yıkanmaya uygun mu?", a: "Kumaş etiketindeki bakım koduna bakar, görünmeyen bir yerde deneme yaparız. Deri, süet, kadife, ipek ve keten için önce fotoğraf gönderin." },
    { q: "Siz gelmeden ne yapmalıyım?", a: "Koltuğun üstünü boşaltın. Yakında bir priz ve su olsun. Aracımız için park yeri varsa not kısmına yazın." }
  ],

  panel: {
    noun: "randevu", mode: "time",
    capacity: 1,
    resources: [],
    itemLabel: "Parça", itemsTitle: "Parça fiyatları", itemsTab: "Fiyatlar",
    rowFields: ["Parçalar", "Adres"],
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, randevunuz onaylandı. {tarih} günü adresinize geliyoruz, geliş saatimiz {aralik}. Biz gelmeden koltuğun üstünü boşaltmanız yeterli, yakında bir priz ve su olsun. {isletme}" },
      remind: { label: "Hatırlatma", text: "Merhaba {ad}, {tarih} günü yıkama için geliyoruz, geliş saatimiz {aralik}. Bir değişiklik varsa bu mesaja yazmanız yeterli. {isletme}" },
      road: { label: "Yoldayız", on: ["ok"], text: "Merhaba {ad}, yola çıktık, adresinize geliyoruz. {isletme}" },
      dry: { label: "Kuruma bilgisi", on: ["done"], text: "Merhaba {ad}, yıkama bitti. Pencereyi açık tutun, kumaş tamamen kuruyana kadar oturmayın ve üstüne örtü sermeyin. Bir sorunuz olursa bu numaraya yazabilirsiniz. {isletme}" },
      again: { label: "Yıllık yıkama", on: ["done"], text: "Merhaba {ad}, {tarih} günü evinize yıkama için gelmiştik, üzerinden yaklaşık bir yıl geçti. Yeniden yıkatmak isterseniz size uyan günü yazın, yer ayıralım. {isletme}" }
    },
    recall: { title: "Bir yılı dolan müşteriler", hint: "Son yıkamasının üzerinden bir yıl geçenler. Dokunun, hazır mesajı gönderin.", message: "again" },
    samples: [
      { name: "Hatice K.", inDays: 0, time: "15:00", minutes: 180, summary: [["Parçalar", "2 üçlü koltuk, 2 tekli koltuk"], ["Adres", "Küçükyalı Mah. Maltepe"], ["Süre", "yaklaşık 2,5 saat"]] },
      { name: "Serkan Y.", inDays: 1, time: "09:00", minutes: 180, summary: [["Parçalar", "1 köşe takımı, 1 çift kişilik yatak"], ["Adres", "Altayçeşme Mah. Maltepe"], ["Süre", "yaklaşık 2,5 saat"]] },
      { name: "Elif D.", inDays: 1, time: "13:00", minutes: 120, summary: [["Parçalar", "1 çift kişilik yatak, 1 tekli koltuk"], ["Adres", "İdealtepe Mah. Maltepe"], ["Süre", "yaklaşık 1,5 saat"]] },
      { name: "Yasemin A.", inDays: 2, time: "18:00", minutes: 180, summary: [["Parçalar", "1 üçlü koltuk, 1 ikili koltuk, 2 tekli koltuk"], ["Adres", "Cevizli Mah. Maltepe"], ["Süre", "yaklaşık 2,5 saat"]] },
      { name: "Oğuz T.", inDays: 3, time: "09:30", minutes: 150, status: "new", summary: [["Parçalar", "2 üçlü koltuk, 1 tekli koltuk"], ["Adres", "Zümrütevler Mah. Maltepe"], ["Süre", "yaklaşık 2 saat"]] },
      { name: "Nurgül B.", inDays: -366, time: "12:00", minutes: 150, status: "done", dueInDays: -1, summary: [["Parçalar", "1 köşe takımı"], ["Adres", "Bağlarbaşı Mah. Maltepe"]] },
      { name: "Hakan S.", inDays: -358, time: "10:00", minutes: 180, status: "done", dueInDays: 7, summary: [["Parçalar", "2 üçlü koltuk, 2 tekli koltuk"], ["Adres", "Altıntepe Mah. Maltepe"]] }
    ]
  },

  reviews: []
};
