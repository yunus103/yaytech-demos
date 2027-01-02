const SITE = {
  business: {
    name: "Yıldırım Otomotiv",
    shortName: "Yıldırım Otomotiv",
    phone: "0545 768 56 29",
    whatsapp: "905457685629",
    address: "Yamanevler, Sanayi Cd. 5C Blok No:29, 34768 Ümraniye, İstanbul",
    mapsQuery: "Yıldırım Otomotiv Dursun Usta Yamanevler Ümraniye",
    instagram: "",
    mapsUrl: "https://maps.google.com/?cid=11014395683613464451",
    rating: 4.8,
    reviewCount: 209,
    ratingDate: "2 Ocak 2027"
  },

  hours: [[8.5, 19], [8.5, 19], [8.5, 19], [8.5, 19], [8.5, 19], [8.5, 19.5], [12, 19]],
  hoursText: "Hafta içi 08:30 – 19:00, cumartesi 08:30 – 19:30, pazar 12:00 – 19:00",

  theme: { bg: "#FFFFFF", surface: "#EFF0F2", accent: "#A82A1F", onAccent: "#FFFFFF", ink: "#1C1718" },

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
      title: "Ümraniye'de arıza tespiti ve tamir",
      text: "Aracınızın kilometresini çevirin veya yazın, sırası gelen bakımları görün."
    }
  },

  highlight: {
    title: "Pazar günleri de açığız",
    text: "Aracınızı pazar günü 12:00 – 19:00 arasında da getirebilirsiniz. Hafta içi vakit bulamıyorsanız randevu için pazar gününü seçin."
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
    { id: "ariza", group: "Diğer işler", name: "Arıza tespiti", price: null, minutes: 60 }
  ],

  faults: [
    { id: "lamba", text: "Gösterge lambası yandı", advice: "Kırmızı yanıyorsa aracı güvenli bir yerde durdurup arayın. Sarı yanıyorsa birkaç gün içinde baktırın ve fotoğrafını ekleyin." },
    { id: "tekleme", text: "Motor tekliyor veya sarsılıyor", advice: "Buji, ateşleme bobini veya enjektör kaynaklı olabilir. Ne zaman olduğunu not edin, soğukken mi sıcakken mi olduğu işe yarar." },
    { id: "hararet", text: "Hararet yükseliyor", stop: true, advice: "Aracı durdurun, motoru kapatın. Motor soğumadan su kapağını açmayın." },
    { id: "klima", text: "Klima soğutmuyor", advice: "Gazı eksilmiş veya kompresör devreye girmiyor olabilir. Kaçak olup olmadığına da bakılır." },
    { id: "cekis", text: "Araç çekmiyor", advice: "Filtre, buji, enjektör veya turbo kaynaklı olabilir. Arıza cihazıyla bakılır." },
    { id: "mars", text: "Marşa basıyorum, çalışmıyor", advice: "Akü, marş motoru veya yakıt kaynaklı olabilir. Araç yerinden oynamıyorsa gelmeden önce arayın." },
    { id: "damla", text: "Altına yağ veya su damlatıyor", advice: "Damlanın rengini ve yerini not edin. Klima çalışırken damlayan temiz su normaldir." },
    { id: "fren", text: "Fren yapınca ses geliyor", advice: "Balata incelmiş olabilir. Bekledikçe disk de zarar görür, birkaç gün içinde baktırın." }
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
      { name: "Uğur K.", inDays: 0, time: "13:00", minutes: 120, items: ["ariza"], summary: [["Araç", "Opel Astra, 2016, Dizel"], ["Kilometre", "168.000 km"], ["Sorun", "Gösterge lambası yandı"]] },
      { name: "Melek T.", inDays: 1, time: "13:00", minutes: 120, items: ["ariza"], status: "new", summary: [["Araç", "Ford Fiesta, 2015, Benzin"], ["Kilometre", "131.000 km"], ["Sorun", "Motor tekliyor veya sarsılıyor"]] },
      { name: "Ramazan Y.", inDays: 1, time: "13:00", minutes: 180, items: ["triger"], summary: [["Araç", "Fiat Doblo, 2014, Dizel"], ["Kilometre", "182.000 km"]] },
      { name: "Pınar A.", inDays: 2, time: "14:00", minutes: 60, items: ["yag", "polen"], summary: [["Araç", "Hyundai i20, 2018, Benzin"], ["Kilometre", "90.000 km"]] },
      { name: "Adem Ş.", inDays: -358, time: "14:00", minutes: 60, items: ["yag", "hava"], status: "done", summary: [["Araç", "Toyota Corolla, 2017, Benzin"], ["Kilometre", "110.000 km"]] },
      { name: "Gülay D.", inDays: -371, time: "15:00", minutes: 60, items: ["yag", "polen"], status: "done", summary: [["Araç", "Honda Civic, 2016, Benzin ve LPG"], ["Kilometre", "140.000 km"]] }
    ]
  },

  reviews: []
};
