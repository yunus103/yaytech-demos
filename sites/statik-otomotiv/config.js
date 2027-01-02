const SITE = {
  business: {
    name: "Statik Otomotiv",
    shortName: "Statik Otomotiv",
    phone: "0552 533 83 83",
    whatsapp: "905525338383",
    address: "Dudullu OSB, Kadosan Oto Sanayi Sitesi, 34534 Ümraniye, İstanbul",
    mapsQuery: "Statik Otomotiv Özel Servis Kadosan Dudullu OSB Ümraniye",
    instagram: "",
    mapsUrl: "https://maps.google.com/?cid=16430740286661885410",
    rating: 4.8,
    reviewCount: 309,
    ratingDate: "2 Ocak 2027"
  },

  hours: [[8.5, 19], [8.5, 19], [8.5, 19], [8.5, 19], [8.5, 19], [8.5, 18], null],
  hoursText: "Hafta içi 08:30 – 19:00, cumartesi 08:30 – 18:00, pazar kapalı",

  theme: { bg: "#FFFFFF", surface: "#ECEFF4", accent: "#23508C", onAccent: "#FFFFFF", ink: "#121C2B" },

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
      title: "Ümraniye'de Renault bakım ve tamir",
      text: "Aracınızın kilometresini çevirin veya yazın, sırası gelen bakımları görün."
    }
  },

  highlight: {
    title: "Yapılacak işi başlamadan önce anlatırız",
    text: "Araca baktıktan sonra ne yapılması gerektiğini ayrıntılı anlatırız. Markaların yetkili servisi değiliz, özel servisiz."
  },

  startKm: 90000,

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
    { id: "turbo", group: "Diğer işler", name: "Turbo arızası", about: "Araç güçten düştüyse veya gaz verince ıslık sesi geliyorsa.", price: null, minutes: 120 },
    { id: "ariza", group: "Diğer işler", name: "Arıza tespiti", price: null, minutes: 60 }
  ],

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
    capacity: 2,
    resources: [],
    itemLabel: "İşler", itemsTitle: "İşler ve fiyatlar", itemsTab: "Fiyatlar",
    dateLabel: "son servis",
    rowFields: ["Araç", "Plaka", "Sorun"],
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, {tarih} saat {saat} için yeriniz ayrıldı. Aracınız: {Araç}. Yapılacaklar: {hizmet}. Araca baktıktan sonra fiyatı yazar, onayınızı alırız. {isletme}" },
      remind: { label: "Hatırlatma", text: "Merhaba {ad}, {tarih} saat {saat} için aracınızı bekliyoruz. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}" },
      extra: { label: "Ek iş için onay", on: ["ok"], text: "Merhaba {ad}, aracınıza bakarken şunu gördük: [arızayı yazın]. Fiyatı [tutar] TL. Yapmamızı isterseniz \"onaylıyorum\" yazın, yazmazsanız dokunmayız. {isletme}" },
      ready: { label: "Araç hazır", on: ["ok", "done"], text: "Merhaba {ad}, aracınız hazır. Yapılan işler: [yapılan işleri yazın]. Geleceğiniz saati yazarsanız çıkışa hazırlayalım. {isletme}" },
      care: { label: "Yıllık bakım", on: ["done"], text: "Merhaba {ad}, aracınızın ({Araç}) son bakımını {tarih} günü yapmıştık. Yağ ve filtre değişiminin zamanı geldi. Size uyan günü yazarsanız yer ayıralım. {isletme}" }
    },
    recall: { title: "Bakım zamanı gelenler", hint: "Son yağ bakımının üzerinden bir yıl geçen araçlar. Dokunun, mesajı gönderin.", message: "care" },
    samples: [
      { name: "Volkan R.", inDays: 0, time: "09:30", minutes: 120, items: ["yag", "hava", "polen"], summary: [["Araç", "Renault Clio, 2019, Benzin"], ["Kilometre", "75.000 km"]] },
      { name: "Esra N.", inDays: 1, time: "09:30", minutes: 180, items: ["ariza"], status: "new", summary: [["Araç", "Renault Megane, 2017, Dizel"], ["Kilometre", "148.000 km"], ["Sorun", "Araç çekmiyor"]] },
      { name: "Hakkı B.", inDays: 1, time: "10:30", minutes: 180, items: ["triger"], summary: [["Araç", "Renault Symbol, 2015, Dizel"], ["Kilometre", "179.000 km"]] },
      { name: "Sibel Ö.", inDays: 2, time: "14:30", minutes: 120, items: ["turbo"], summary: [["Araç", "Renault Kadjar, 2018, Dizel"], ["Kilometre", "122.000 km"]] },
      { name: "Tamer C.", inDays: -358, time: "10:30", minutes: 60, items: ["yag", "polen"], status: "done", summary: [["Araç", "Renault Fluence, 2014, Dizel"], ["Kilometre", "160.000 km"]] },
      { name: "Yasemin L.", inDays: -371, time: "14:30", minutes: 60, items: ["yag", "hava"], status: "done", summary: [["Araç", "Renault Captur, 2018, Benzin"], ["Kilometre", "60.000 km"]] }
    ]
  },

  reviews: []
};
