/* Annotated example: Sinan Koltuk Yıkama, Esenyurt, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Sinan Koltuk Yıkama",
    shortName: "Sinan Koltuk Yıkama",
    phone: "0551 840 13 74",
    whatsapp: "905518401374",
    address: "Mevlana Mah. Sultan Ahmet Cad. Ödül Konut Sitesi B Blok, 34515 Esenyurt / İstanbul",
    mapsQuery: "Sinan Koltuk Yıkama Esenyurt",
    mapsUrl: "https://maps.google.com/?cid=15410024333286528553", // link of the Google listing, opens the reviews; "" falls back to a Maps search for mapsQuery
    instagram: "",
    rating: 5,
    reviewCount: 245,
    ratingDate: "24 Aralık 2026"  // the day rating and reviewCount were read on Google
  },

  // Monday first. The arrival windows are cut from these hours, about three hours each.
  hours: [[9, 21], [9, 21], [9, 21], [9, 21], [9, 21], [9, 21], [9, 21]],
  hoursText: "Haftanın her günü 09:00 – 21:00",
  areas: [],                      // districts they go to, only from the owner: ["Esenyurt", "Beylikdüzü"]. [] hides the line

  theme: { bg: "#FFFFFF", surface: "#D5F0EE", accent: "#007A82", onAccent: "#FFFFFF", ink: "#0C2B33" },

  images: {
    logo: "",
    // Same framing in both: the visitor wipes the dirty one away and the clean one appears. dirty: null leaves a plain photo.
    dirty: { src: "/_t/koltukyikama/media/kumas-kirli.webp", alt: "Lekeli ve kirlenmiş açık renk kumaş koltuk", sample: true },
    clean: { src: "/_t/koltukyikama/media/kumas-temiz.webp", alt: "Aynı koltuğun yıkanmış hali", sample: true },
    work: { src: "/_t/koltukyikama/media/hero.webp", alt: "Oturma odasında açık renk bir koltuk vakumlu makineyle yıkanıyor, makinenin geçtiği yerde temiz bir şerit kalmış", sample: true },
    // Photos of the counting list, by item id or by group name.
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
    priceNote: "Fiyatlara KDV dahildir. Kesin fiyat fotoğrafla veya yerinde görülünce verilir."  // shown once prices are entered
  },

  // One known fact that answers a frequent question, here from the opening hours. null shows nothing.
  highlight: {
    title: "Akşam ve pazar günü de geliyoruz",
    text: "Haftanın her günü 09:00 ile 21:00 arasında çalışıyoruz. Akşam son geliş saati işin süresine göre değişir."
  },

  /* Sofa sets people name on the phone. One tap fills the counts of the seats.
     counts: { item id: number }. Every seat not named in the set becomes 0. */
  sets: [
    { name: "3+3+1+1", counts: { uclu: 2, tekli: 2 } },
    { name: "3+3+1", counts: { uclu: 2, tekli: 1 } },
    { name: "3+2+1", counts: { uclu: 1, ikili: 1, tekli: 1 } },
    { name: "Köşe", counts: { kose: 1 } }
  ],

  /* What can be counted. minutes: work per piece. price: TL per piece, edited by the owner in the panel, null shows nothing.
     name: full name used in messages and the panel; short: the name next to its photo, 14 characters at most.
     note: optional, a few words before the minutes or the price. max: optional, the most one visit can take.
     repeatDays: when the panel suggests calling the customer again.
     For unit "m²" (fitted carpet) minutes and price are per m², first and step say what the first and the following taps add. */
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
  sampleMinutes: true,            // the minutes above are our estimate and the page says so; false once the owner has confirmed them
  setupMinutes: 20,               // added once per visit: carrying the machine in, vacuuming, packing up
  roadMinutes: 30,                // kept free in the calendar after each job; not shown to the customer

  // What customers ask on the phone. General facts of the trade; replace them only with what the owner says.
  answers: [
    { q: "Koltuk ne zaman kurur?", a: "Süre kumaşa, dolguya ve havaya göre değişir. Çoğunlukla aynı gün içinde, kalın dolguda ertesi güne kadar kurur. Kuruyana kadar oturmayın, üzerini örtmeyin, pencereyi açık tutun." },
    { q: "Leke sonradan geri gelir mi?", a: "Dolguya işlemiş eski lekeler kuruma sırasında yeniden yüzeye çıkabilir, buna kusma denir. Böyle olursa bize haber verin." },
    { q: "Her leke çıkar mı?", a: "Her leke çıkmaz. Lekenin türü, yaşı ve kumaş sonucu belirler. Yıkamadan önce ne beklemeniz gerektiğini söyleriz." },
    { q: "Kumaşım yıkanmaya uygun mu?", a: "Kumaş etiketindeki bakım koduna bakar, görünmeyen bir yerde deneme yaparız. Deri, süet, kadife, ipek ve keten için önce fotoğraf gönderin." },
    { q: "Siz gelmeden ne yapmalıyım?", a: "Koltuğun üstünü boşaltın. Yakında bir priz ve su olsun. Aracımız için park yeri varsa not kısmına yazın." }
  ],

  panel: {
    noun: "randevu", mode: "time",
    capacity: 1,                  // teams that can work at different addresses at the same time
    resources: [],
    itemLabel: "Parça", itemsTitle: "Parça fiyatları", itemsTab: "Fiyatlar",
    rowFields: ["Parçalar", "Adres"], // summary labels shown in every record row: what to wash and where to go
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, randevunuz onaylandı. {tarih} günü adresinize geliyoruz, geliş saatimiz {aralik}. Biz gelmeden koltuğun üstünü boşaltmanız yeterli, yakında bir priz ve su olsun. {isletme}" },
      remind: { label: "Hatırlatma", text: "Merhaba {ad}, {tarih} günü yıkama için geliyoruz, geliş saatimiz {aralik}. Bir değişiklik varsa bu mesaja yazmanız yeterli. {isletme}" },
      road: { label: "Yoldayız", on: ["ok"], text: "Merhaba {ad}, yola çıktık, adresinize geliyoruz. {isletme}" },
      dry: { label: "Kuruma bilgisi", on: ["done"], text: "Merhaba {ad}, yıkama bitti. Pencereyi açık tutun, kumaş tamamen kuruyana kadar oturmayın ve üstüne örtü sermeyin. Bir sorunuz olursa bu numaraya yazabilirsiniz. {isletme}" },
      again: { label: "Yıllık yıkama", on: ["done"], text: "Merhaba {ad}, {tarih} günü evinize yıkama için gelmiştik, üzerinden yaklaşık bir yıl geçti. Yeniden yıkatmak isterseniz size uyan günü yazın, yer ayıralım. {isletme}" }
    },
    recall: { title: "Bir yılı dolan müşteriler", hint: "Son yıkamasının üzerinden bir yıl geçenler. Dokunun, hazır mesajı gönderin.", message: "again" },
    // time and minutes fill the arrival windows on the site. minutes include the road. Keep one or two past samples for the list above.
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

  /* Off by default: since 1 August 2026 reviews without purchase verification may not be used in advertising, and Google does not verify purchases.
     The page then shows one line with the rating and a link to Google. Format if quotes are ever wanted: { who: "Ad S.", text: "…" } */
  reviews: []
};
