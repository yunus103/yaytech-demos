const SITE = {
  business: {
    name: "Sinan Koltuk Yıkama",
    shortName: "Sinan Koltuk Yıkama",
    phone: "0551 840 13 74",
    whatsapp: "905518401374",
    address: "Mevlana Mah. Sultan Ahmet Cad. Ödül Konut Sitesi B Blok, 34515 Esenyurt / İstanbul",
    mapsQuery: "Sinan Koltuk Yıkama Esenyurt",
    mapsUrl: "https://maps.google.com/?cid=15410024333286528553",
    instagram: "",
    rating: 5,
    reviewCount: 245,
    ratingDate: "24 Aralık 2026"
  },

  hours: [[9, 21], [9, 21], [9, 21], [9, 21], [9, 21], [9, 21], [9, 21]],
  hoursText: "Haftanın her günü 09:00 – 21:00",
  areas: [],

  theme: { bg: "#FFFFFF", surface: "#D5F0EE", accent: "#007A82", onAccent: "#FFFFFF", ink: "#0C2B33" },

  images: {
    logo: "",

    dirty: { src: "/_t/koltukyikama/media/kumas-kirli.webp", alt: "Lekeli ve kirlenmiş açık renk kumaş koltuk", sample: true },
    clean: { src: "/_t/koltukyikama/media/kumas-temiz.webp", alt: "Aynı koltuğun yıkanmış hali", sample: true },
    work: { src: "/_t/koltukyikama/media/hero.webp", alt: "Oturma odasında açık renk bir koltuk vakumlu makineyle yıkanıyor, makinenin geçtiği yerde temiz bir şerit kalmış", sample: true },

    pieces: {
      Koltuk: { src: "/_t/koltukyikama/media/koltuk.webp", alt: "Kumaş koltuk yıkanıyor", sample: true },
      Yatak: { src: "/_t/koltukyikama/media/yatak.webp", alt: "Yatak vakumlu makineyle yıkanıyor", sample: true },
      sandalye: { src: "/_t/koltukyikama/media/sandalye.webp", alt: "Kumaş yemek odası sandalyeleri", sample: true },
      arac: { src: "/_t/koltukyikama/media/arac.webp", alt: "Araç koltuğu vakumlu makineyle yıkanıyor", sample: true }
    }
  },

  copy: {
    hero: {
      title: "Esenyurt'ta yerinde koltuk yıkama",
      text: "Evinize geliyoruz. Parçaları sayın, işin ne kadar süreceğini görün, geliş saatini seçin."
    },
    priceNote: "Fiyatlara KDV dahildir. Kesin fiyat fotoğrafla veya yerinde görülünce verilir."
  },

  highlight: {
    title: "Akşam ve pazar günü de geliyoruz",
    text: "Haftanın her günü 09:00 ile 21:00 arasında çalışıyoruz. Akşam son geliş saati işin süresine göre değişir."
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
    { id: "ciftyatak", name: "Çift kişilik yatak", short: "Çift kişilik", group: "Yatak", minutes: 45, price: null, unit: "adet", repeatDays: 365 },
    { id: "baslik", name: "Yatak başlığı", short: "Yatak başlığı", group: "Yatak", minutes: 20, price: null, unit: "adet", repeatDays: 365 },
    { id: "sandalye", name: "Sandalye", group: "Diğer", minutes: 7, price: null, unit: "adet", repeatDays: 365 },
    { id: "arac", name: "Araç (tüm koltuklar)", short: "Araç içi", note: "tüm koltuklar", max: 2, group: "Diğer", minutes: 120, price: null, unit: "adet", repeatDays: 365 }
  ],
  sampleMinutes: true,
  setupMinutes: 20,
  roadMinutes: 30,

  answers: [
    { q: "Koltuk ne zaman kurur?", a: "Süre kumaşa, dolguya ve havaya göre değişir. Çoğunlukla aynı gün içinde, kalın dolguda ertesi güne kadar kurur. Kuruyana kadar oturmayın, üzerini örtmeyin, pencereyi açık tutun." },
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
      { name: "Hatice K.", inDays: 0, time: "15:00", minutes: 180, summary: [["Parçalar", "2 üçlü koltuk, 2 tekli koltuk"], ["Adres", "Barbaros Hayrettin Paşa Mah. Esenyurt"], ["Süre", "yaklaşık 2,5 saat"]] },
      { name: "Serkan Y.", inDays: 1, time: "09:00", minutes: 180, summary: [["Parçalar", "1 köşe takımı, 6 sandalye"], ["Adres", "Güzelyurt Mah. Esenyurt"], ["Süre", "yaklaşık 2,5 saat"]] },
      { name: "Elif D.", inDays: 1, time: "13:00", minutes: 120, summary: [["Parçalar", "1 çift kişilik yatak, 1 tekli koltuk"], ["Adres", "Barış Mah. Beylikdüzü"], ["Süre", "yaklaşık 1,5 saat"]] },
      { name: "Yasemin A.", inDays: 2, time: "18:00", minutes: 180, summary: [["Parçalar", "1 üçlü koltuk, 1 ikili koltuk, 2 tekli koltuk"], ["Adres", "Mevlana Mah. Esenyurt"], ["Süre", "yaklaşık 2,5 saat"]] },
      { name: "Oğuz T.", inDays: 3, time: "09:30", minutes: 150, status: "new", summary: [["Parçalar", "2 üçlü koltuk, 1 tekli koltuk"], ["Adres", "Pınar Mah. Esenyurt"], ["Süre", "yaklaşık 2 saat"]] },
      { name: "Nurgül B.", inDays: -366, time: "12:00", minutes: 150, status: "done", dueInDays: -1, summary: [["Parçalar", "1 köşe takımı"], ["Adres", "Saadetdere Mah. Esenyurt"]] },
      { name: "Hakan S.", inDays: -358, time: "10:00", minutes: 180, status: "done", dueInDays: 7, summary: [["Parçalar", "2 üçlü koltuk, 2 tekli koltuk"], ["Adres", "Adnan Kahveci Mah. Beylikdüzü"]] }
    ]
  },

  reviews: []
};
