/* Annotated example: Umut Oto Bakım, Beylikdüzü, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Umut Oto Bakım",           // the listing says "Umut Oto Bakım servisi"
    shortName: "Umut Oto Bakım",
    phone: "0533 272 08 70",
    whatsapp: "905332720870",
    address: "Adnan Kahveci, Çalışlar Cd. No:27 C, 34528 Beylikdüzü, İstanbul",
    mapsQuery: "Umut Oto Bakım servisi Adnan Kahveci Beylikdüzü",
    instagram: "",
    mapsUrl: "https://maps.google.com/?cid=14221412761367321063",
    rating: 4.9,
    reviewCount: 233,
    ratingDate: "24 Aralık 2026"      // the day both numbers were read on Google
  },

  // Monday first. Closed days are not offered in the day list.
  hours: [[8, 19], [8, 19], [8, 19], [8, 19], [8, 19], [8, 17], null],
  hoursText: "Hafta içi 08:00 – 19:00, cumartesi 08:00 – 17:00, pazar kapalı",

  theme: { bg: "#FFFFFF", surface: "#EEF0F1", accent: "#FFC800", onAccent: "#15181B", ink: "#15181B" },

  images: {
    logo: "",
    hero: { src: "/_t/otoservis/media/hero.webp", alt: "Liftte kaldırılmış beyaz bir otomobilin altına lambayla bakan usta", sample: true, focus: "80% 40%" },
    heroTall: { src: "/_t/otoservis/media/hero-m.webp", alt: "", sample: true },
    lamp: { src: "/_t/otoservis/media/gosterge.webp", alt: "Motor arıza lambası yanan bir gösterge paneli", sample: true },
    works: [
      { src: "/_t/otoservis/media/fren.webp", alt: "Sökülmüş tekerleğin arkasında fren diskine yeni balata takılıyor", sample: true },
      { src: "/_t/otoservis/media/yag.webp", alt: "Motora yağ dolduruluyor", sample: true }
    ]
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde oto bakım ve tamir",
      text: "Aracınızın kilometresini çevirin veya yazın, sırası gelen bakımları görün."
    }
  },

  // How the shop works, in its own words: never a customer's sentence or name. The owner confirms the approval step before the site goes live.
  highlight: {
    title: "Önce ne gerektiğini söyleriz, onayınızla başlarız",
    text: "Araca baktıktan sonra yapılacak işi ve nedenini anlatırız. Ek bir iş gerekirse önce size sorarız.",
    message: "Merhaba, ön balataları değiştirirken disklerin de inceldiğini gördük. Fotoğrafını ve fiyatını gönderiyoruz. Onaylarsanız değiştirelim, onaylamazsanız dokunmayız."
  },

  // Number on the odometer when the page opens. Only an example: nothing is ticked and no mileage is sent until the visitor turns or types one.
  startKm: 90000,

  /* Maintenance by mileage, in the order shown. item: id from items. The row counts as due around every multiple of everyKm;
     from 60.000 km on, jobs with an interval that long ask whether they were ever done. toKm and toYears only widen the text
     ("10.000 – 15.000 km'de"). fuels: only for these fuels, ticked once the fuel is chosen. why: one plain sentence, up to 32 characters.
     General values; the page always says that the car's own service book decides. */
  intervals: [
    { item: "yag", everyKm: 10000, toKm: 15000, everyYears: 1, why: "Motorun aşınmasını azaltır." },
    { item: "polen", everyKm: 15000, toKm: 30000, everyYears: 1, toYears: 2, why: "İçeri giren havayı süzer." },
    { item: "hava", everyKm: 15000, toKm: 30000, everyYears: 1, toYears: 2, why: "Motora giren havayı süzer." },
    { item: "fren", everyKm: 15000, everyYears: 1, why: "Aşınmışsa değişmesi gerekir." },
    { item: "genel", everyKm: 15000, everyYears: 1, why: "Yolda kalmamak için bakılır." },
    { item: "buji", everyKm: 60000, fuels: ["Benzin", "Benzin ve LPG", "Hibrit"], why: "Benzinli motorda bulunur." },
    { item: "yakit", everyKm: 60000, fuels: ["Dizel"], why: "Dizel motorda, modele göre." },
    { item: "sanziman", everyKm: 60000, why: "Vites kutusu için, modele göre." },
    { item: "triger", everyKm: 60000, toKm: 120000, why: "Koparsa motora zarar verir." },
    { item: "hidrolik", everyYears: 2, why: "Eskiyince fren zayıflar." }
  ],

  /* Jobs. Those named in intervals appear in the mileage list, the others under "Diğer işler".
     Keep "ariza" (used when the visitor describes a problem) and "kontrol" (offered when nothing is chosen).
     about: when a customer needs it. minutes: how long the car blocks a bay, used only for the free hours, never shown.
     repeatDays: the panel lists the customer again after this many days. price: TL, edited by the owner in the panel, null shows nothing. */
  items: [
    { id: "yag", group: "Kilometre bakımı", name: "Motor yağı ve yağ filtresi", price: null, minutes: 45, repeatDays: 365 },
    { id: "polen", group: "Kilometre bakımı", name: "Polen filtresi", price: null, minutes: 15 },
    { id: "hava", group: "Kilometre bakımı", name: "Hava filtresi", price: null, minutes: 15 },
    { id: "fren", group: "Kilometre bakımı", name: "Fren balatası kontrolü", price: null, minutes: 20 },
    { id: "genel", group: "Kilometre bakımı", name: "Akü ve lastik kontrolü", price: null, minutes: 20 },
    { id: "buji", group: "Kilometre bakımı", name: "Buji değişimi", price: null, minutes: 40 },
    { id: "yakit", group: "Kilometre bakımı", name: "Yakıt filtresi", price: null, minutes: 30 },
    { id: "sanziman", group: "Kilometre bakımı", name: "Şanzıman yağı", price: null, minutes: 60 },
    { id: "triger", group: "Kilometre bakımı", name: "Triger kayışı kontrolü", price: null, minutes: 60 },
    { id: "hidrolik", group: "Kilometre bakımı", name: "Fren hidroliği", price: null, minutes: 40 },
    { id: "kontrol", group: "Diğer işler", name: "Genel kontrol", about: "Uzun yola çıkmadan önce veya ikinci el araç aldığınızda.", price: null, minutes: 60 },
    { id: "muayene", group: "Diğer işler", name: "Muayene öncesi kontrol", about: "Fren, far, lastik ve egzoza muayeneden önce bakılır.", price: null, minutes: 60 },
    { id: "klima", group: "Diğer işler", name: "Klima bakımı ve gaz dolumu", about: "Klima eskisi kadar soğutmuyorsa.", price: null, minutes: 60 },
    { id: "aku", group: "Diğer işler", name: "Akü değişimi", about: "Araç sabahları zor çalışıyorsa.", price: null, minutes: 30 },
    { id: "alt", group: "Diğer işler", name: "Amortisör ve alt takım", about: "Kasiste ses geliyorsa veya araç yolda savruluyorsa.", price: null, minutes: 120 },
    { id: "ariza", group: "Diğer işler", name: "Arıza tespiti", price: null, minutes: 60 }
  ],

  /* Problems in the customer's own words. advice: shown when chosen, what it may be and what to do until the appointment.
     stop: true is for problems where the car must not be driven: calling becomes the main button. */
  faults: [
    { id: "fren", text: "Fren yapınca ses geliyor", advice: "Balata incelmiş olabilir. Bekledikçe disk de zarar görür, birkaç gün içinde baktırın." },
    { id: "lamba", text: "Gösterge lambası yandı", advice: "Kırmızı yanıyorsa aracı güvenli bir yerde durdurup arayın. Sarı yanıyorsa birkaç gün içinde baktırın ve fotoğrafını ekleyin." },
    { id: "hararet", text: "Hararet yükseliyor", stop: true, advice: "Aracı durdurun, motoru kapatın. Motor soğumadan su kapağını açmayın." },
    { id: "klima", text: "Klima soğutmuyor", advice: "Gazı eksilmiş veya kompresör devreye girmiyor olabilir. Kaçak olup olmadığına da bakılır." },
    { id: "cekis", text: "Araç çekmiyor", advice: "Filtre, buji, enjektör veya turbo kaynaklı olabilir. Arıza cihazıyla bakılır." },
    { id: "mars", text: "Marşa basıyorum, çalışmıyor", advice: "Akü, marş motoru veya yakıt kaynaklı olabilir. Araç yerinden oynamıyorsa gelmeden önce arayın." },
    { id: "damla", text: "Altına yağ veya su damlatıyor", advice: "Damlanın rengini ve yerini not edin. Klima çalışırken damlayan temiz su normaldir." },
    { id: "direksiyon", text: "Direksiyon titriyor veya çekiyor", advice: "Balans, rot ayarı veya lastik kaynaklı olabilir." }
  ],

  panel: {
    noun: "randevu", mode: "time",
    capacity: 2,                  // cars the workshop can work on at the same time (lifts or bays)
    resources: [],
    itemLabel: "İşler", itemsTitle: "İşler ve fiyatlar", itemsTab: "Fiyatlar",
    dateLabel: "son servis",
    rowFields: ["Araç", "Plaka", "Sorun"], // summary labels shown in every record row of the panel: a workshop knows a job by the car
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, {tarih} saat {saat} için yeriniz ayrıldı. Aracınız: {Araç}. Yapılacaklar: {hizmet}. Araca baktıktan sonra fiyatı yazar, onayınızı alırız. {isletme}" },
      remind: { label: "Hatırlatma", text: "Merhaba {ad}, {tarih} saat {saat} için aracınızı bekliyoruz. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}" },
      extra: { label: "Ek iş için onay", on: ["ok"], text: "Merhaba {ad}, aracınıza bakarken şunu gördük: [arızayı yazın]. Fiyatı [tutar] TL. Yapmamızı isterseniz \"onaylıyorum\" yazın, yazmazsanız dokunmayız. {isletme}" },
      ready: { label: "Araç hazır", on: ["ok", "done"], text: "Merhaba {ad}, aracınız hazır. Yapılan işler: [yapılan işleri yazın]. Geleceğiniz saati yazarsanız çıkışa hazırlayalım. {isletme}" },
      care: { label: "Yıllık bakım", on: ["done"], text: "Merhaba {ad}, aracınızın ({Araç}) son bakımını {tarih} günü yapmıştık. Yağ ve filtre değişiminin zamanı geldi. Size uyan günü yazarsanız yer ayıralım. {isletme}" }
    },
    recall: { title: "Bakım zamanı gelenler", hint: "Son yağ bakımının üzerinden bir yıl geçen araçlar. Dokunun, mesajı gönderin.", message: "care" },
    samples: [
      { name: "Serkan D.", inDays: 0, time: "09:00", minutes: 120, items: ["yag", "hava", "polen"], summary: [["Araç", "Fiat Egea, 2019, Dizel"], ["Kilometre", "120.000 km"]] },
      { name: "Nermin A.", inDays: 1, time: "09:00", minutes: 180, items: ["ariza"], status: "new", summary: [["Araç", "Renault Megane, 2016, Benzin"], ["Kilometre", "143.000 km"], ["Sorun", "Fren yapınca ses geliyor"]] },
      { name: "Cem K.", inDays: 1, time: "10:00", minutes: 180, items: ["triger"], summary: [["Araç", "Volkswagen Golf, 2015, Dizel"], ["Kilometre", "181.000 km"]] },
      { name: "Hatice Y.", inDays: 2, time: "08:00", minutes: 240, items: ["alt"], summary: [["Araç", "Hyundai i20, 2014, Benzin"]] },
      { name: "Levent B.", inDays: -358, time: "10:00", minutes: 60, items: ["yag", "polen"], status: "done", summary: [["Araç", "Ford Focus, 2017, Benzin"], ["Kilometre", "80.000 km"]] },
      { name: "Aylin S.", inDays: -371, time: "14:00", minutes: 60, items: ["yag", "hava"], status: "done", summary: [["Araç", "Toyota Corolla, 2018, Hibrit"], ["Kilometre", "60.000 km"]] }
    ]
  },

  // [] shows only the rating line with its link. Read TEMPLATE.md before adding quotes.
  reviews: []
};
