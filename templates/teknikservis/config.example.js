/* Annotated example: Layra Teknik, Gürpınar, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Layra Teknik",         // the listing says "Layra Teknik Beylikdüzü Kombi Klima Servisi"; keep only the real name
    shortName: "Layra Teknik",
    phone: "0530 371 40 17",
    whatsapp: "905303714017",
    address: "Gürpınar, Doğa Sk. No:8/12, 34528 Beylikdüzü, İstanbul",
    mapsQuery: "Layra Teknik Beylikdüzü Kombi Klima Servisi",
    mapsUrl: "https://maps.google.com/?cid=2533737755648302511", // the Google listing, opened by "Google yorumlarını okuyun"
    instagram: "",
    rating: 4.9,
    reviewCount: 63,
    ratingDate: "24 Aralık 2026"  // the day rating and reviewCount were read on Google
  },

  // Monday first: [open, close] or null for a closed day, 9.5 = 09:30. This listing is open around the clock.
  hours: [[0, 24], [0, 24], [0, 24], [0, 24], [0, 24], [0, 24], [0, 24]],
  hoursText: "Her gün 24 saat açık",

  emergency: true,                // they answer the phone at night: from 21:00 to 07:00 the bar on phones calls first
  areas: [],                      // districts they go to, only from the owner: ["Beylikdüzü", "Esenyurt"]. [] hides the line
  brands: [],                     // brands they repair, only from the owner, as plain text beside the "özel servis" sentence. [] hides the line

  theme: { bg: "#FFFFFF", surface: "#E9EDF1", accent: "#B0561F", onAccent: "#FFFFFF", ink: "#132033" },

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
    hero: { title: "Beylikdüzü'nde kombi, klima ve beyaz eşya servisi" },
    // Shown under the send button and beside the form on wide screens. Neutral on purpose: how they confirm and when they give the price is known only to the owner.
    after: "Talebiniz ön kayıttır, aralık sizinle görüşülünce kesinleşir. Ücreti bu görüşmede sorabilirsiniz.",
    // Legal status. Required wording for a workshop without a brand contract, see TEMPLATE.md before changing it.
    status: {
      tag: "Özel servis",
      line: "Özel servisiz, yetkili servis değiliz",
      title: "Özel servisiz, garantisi biten cihazlara bakıyoruz",
      text: "Bir markaya bağlı çalışmıyoruz, hiçbir markanın yetkili servisi değiliz. İş bitince yapılan işi ve tutarı yazan servis fişini isteyebilirsiniz."
    }
  },

  // One band after the gauge that answers a frequent question. null hides it. image is optional.
  highlight: {
    title: "Talebinize etiketin fotoğrafını ekleyin",
    text: "Cihazın etiketinde marka ve model yazar. Model önceden bilinirse gerekebilecek parçalar da önceden belli olur.",
    image: { src: "/_t/teknikservis/media/kart.webp", alt: "Elektronik kart ölçü aletiyle kontrol ediliyor", sample: true }
  },

  /* Devices in the form. label: where the type label usually is. faults: in the customer's words, up to 7, under 34 characters.
     The gauge and the gas line appear only while the device with id "kombi" is offered. */
  devices: [
    { id: "kombi", name: "Kombi", label: "Etiket genellikle kombinin alt kısmında veya yan yüzündedir.",
      faults: ["Sıcak su gelmiyor", "Petekler ısınmıyor", "Kombi çalışmıyor", "Ekranda hata kodu var", "Basınç düşüyor veya yükseliyor", "Su damlatıyor"] },
    { id: "klima", name: "Klima", label: "Etiket genellikle iç ünitenin yanında veya altındadır.",
      faults: ["Soğutmuyor", "Isıtmıyor", "İçeriye su akıtıyor", "Kötü koku geliyor", "Ses yapıyor", "Hiç çalışmıyor"] },
    { id: "petek", name: "Petek temizliği", label: "",
      faults: ["Peteklerin altı soğuk kalıyor", "Bazı odalar ısınmıyor", "Daha önce hiç temizlenmedi"] },
    { id: "camasir", name: "Çamaşır makinesi", label: "Etiket genellikle kapağın iç kenarındadır.",
      faults: ["Sıkma yapmıyor", "Çok ses yapıyor", "Suyu boşaltmıyor", "Su almıyor", "Altından su geliyor", "Hiç çalışmıyor"] },
    { id: "bulasik", name: "Bulaşık makinesi", label: "Etiket genellikle kapağın yan kenarındadır.",
      faults: ["İyi yıkamıyor", "Suyu boşaltmıyor", "Su almıyor", "Altından su geliyor", "Ekranda hata kodu var", "Hiç çalışmıyor"] },
    { id: "buzdolabi", name: "Buzdolabı", label: "Etiket genellikle içeride, sebzeliğin yanındadır.",
      faults: ["Soğutmuyor", "Buzluk çalışıyor, dolap soğutmuyor", "İçine veya altına su akıyor", "Buz yapıyor", "Ses yapıyor", "Hiç çalışmıyor"] }
  ],

  /* Jobs behind the devices, one line each in the panel's price list. device: id from devices. care: true = maintenance, shown with its text
     in the maintenance section. price: TL, edited by the owner in the panel, null shows nothing. repeatDays: call the customer back after this many days. */
  items: [
    { id: "kombi-ariza", device: "kombi", name: "Kombi arızası", group: "Arıza", price: null, unit: "servis ücreti" },
    { id: "klima-ariza", device: "klima", name: "Klima arızası", group: "Arıza", price: null, unit: "servis ücreti" },
    { id: "camasir", device: "camasir", name: "Çamaşır makinesi arızası", group: "Arıza", price: null, unit: "servis ücreti" },
    { id: "bulasik", device: "bulasik", name: "Bulaşık makinesi arızası", group: "Arıza", price: null, unit: "servis ücreti" },
    { id: "buzdolabi", device: "buzdolabi", name: "Buzdolabı arızası", group: "Arıza", price: null, unit: "servis ücreti" },
    { id: "kombi-bakim", device: "kombi", care: true, name: "Kombi bakımı", group: "Bakım", price: null, unit: "başlangıç fiyatı", repeatDays: 365,
      text: "Bakımda genellikle cihazın içi temizlenir, su basıncına ve çalışmasına bakılır. Yılda bir kez, kış gelmeden yapılması önerilir." },
    { id: "petek", device: "petek", care: true, name: "Petek temizliği", group: "Bakım", price: null, unit: "başlangıç fiyatı",
      text: "Peteklerin içinde biriken tortu genellikle makineyle yıkanıp dışarı alınır. Altı soğuk kalan peteklerde işe yarar." },
    { id: "klima-bakim", device: "klima", care: true, name: "Klima bakımı", group: "Bakım", price: null, unit: "başlangıç fiyatı", repeatDays: 365,
      text: "Bakımda genellikle filtreler ve iç ünite temizlenir, su giderine bakılır. Yaz gelmeden yapılması önerilir." }
  ],

  // Arrival windows in hours, up to 4. A window outside the opening hours of a day is shown as closed.
  windows: [[9, 12], [12, 15], [15, 18], [18, 21]],

  panel: {
    noun: "servis", mode: "time",
    arrival: 180,                 // length of a window in minutes, the same as in `windows`
    capacity: 2,                  // homes that can be visited in the same window
    resources: [],
    itemLabel: "İş", itemsTitle: "İşler ve fiyatlar", itemsTab: "Fiyatlar",
    rowFields: ["Marka", "Sorun", "Adres"],   // summary labels shown in every record row, the words send() in app.js writes
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, servis kaydınız onaylandı. {tarih} günü {aralik} arasında geleceğiz. {isletme}" },
      decline: { label: "Başka gün öner", text: "Merhaba {ad}, {tarih} günü programımız dolu. Size uyan başka bir günü yazar mısınız? {isletme}" },
      yolda: { label: "Usta yola çıktı", on: ["ok"], text: "Merhaba {ad}, ustamız yola çıktı, {Adres} adresine geliyor. Ulaşamazsak arayacağız, telefonunuz yanınızda olsun. {isletme}" },
      fiyat: { label: "Fiyat onayı, işi ve tutarı yazıp gönderin", on: ["ok"], text: "Merhaba {ad}, cihazınıza baktık. Yapılacak iş: ..... Tutar: ..... TL. Kabul ediyorsanız \"onaylıyorum\" yazmanız yeterli, onayınız gelince başlayacağız. {isletme}" },
      bitti: { label: "İş bitti", on: ["done"], text: "Merhaba {ad}, işimiz bitti. Aynı sorun yeniden olursa bu numaraya yazın, cihazınızın kaydı bizde duruyor. {isletme}" },
      yillik: { label: "Yıllık bakım", on: ["done"], text: "Merhaba {ad}, {tarih} günü bakım için gelmiştik ({hizmet}). Yıllık bakım zamanı geldi, size uyan günü yazarsanız yer ayıralım. {isletme}" }
    },
    recall: { title: "Yıllık bakımı gelenler", hint: "Son bakımının üzerinden bir yıl geçen müşteriler. Dokunun, hazır mesajı gönderin.", message: "yillik" },
    // Two samples share tomorrow's 12:00 window, so the form shows one full window.
    samples: [
      { name: "Hülya A.", inDays: 0, time: "15:00", minutes: 180, items: ["kombi-ariza"], summary: [["Marka", "Baymak"], ["Sorun", "Petekler ısınmıyor"], ["Adres", "Gürpınar, Beylikdüzü"]] },
      { name: "Serkan D.", inDays: 1, time: "12:00", minutes: 180, items: ["camasir"], summary: [["Marka", "Arçelik"], ["Sorun", "Çok ses yapıyor"], ["Adres", "Adnan Kahveci, Beylikdüzü"]] },
      { name: "Nermin Ö.", inDays: 1, time: "12:00", minutes: 180, items: ["petek"], summary: [["Sorun", "Peteklerin altı soğuk kalıyor"], ["Adres", "Yakuplu, Beylikdüzü"]] },
      { name: "Tolga B.", inDays: 2, time: "09:00", minutes: 180, items: ["kombi-ariza"], status: "new", summary: [["Marka", "Vaillant"], ["Sorun", "Ekranda hata kodu var"], ["Su basıncı", "0,7 bar"], ["Adres", "Cumhuriyet, Beylikdüzü"]] },
      { name: "Ayten K.", inDays: -358, time: "12:00", minutes: 180, items: ["kombi-bakim"], status: "done", summary: [["Marka", "Demirdöküm"], ["Adres", "Barış, Beylikdüzü"]] },
      { name: "Yusuf E.", inDays: -371, time: "09:00", minutes: 180, items: ["kombi-bakim"], status: "done", summary: [["Marka", "Buderus"], ["Adres", "Büyükşehir, Beylikdüzü"]] }
    ]
  },

  /* Off by default: since 1 August 2026 only reviews with a verified purchase may be used in advertising, and Google does not verify purchases.
     The site shows one line with the rating and a link to Google instead. Filled as { who, text } the quotes appear under that line. */
  reviews: []
};
