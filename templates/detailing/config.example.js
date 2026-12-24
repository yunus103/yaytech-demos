/* Annotated example: 4K Detail, Beylikdüzü, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "4K Detail",            // the listing says "4K Detail - Beylikdüzü PPF Araç Kaplama Merkezi"; keep only the real name
    shortName: "4K Detail",
    phone: "0505 419 04 04",
    whatsapp: "905054190404",
    address: "Yakuplu, Hürriyet Blv. No:31 A İç Kapı No:1, 34524 Beylikdüzü / İstanbul",
    mapsQuery: "4K Detail Beylikdüzü PPF Araç Kaplama Merkezi",
    instagram: "4kdetail_official",
    rating: 4.7,
    reviewCount: 465
  },

  // Monday first. The calendar skips closed days when it works out the pick-up day.
  hours: [[9, 19.5], [9, 19.5], [9, 19.5], [9, 19.5], [9, 19.5], [9, 19.5], null],
  hoursText: "Pazartesiden cumartesiye 09:00 – 19:30, pazar kapalı",

  theme: { bg: "#E9ECEF", surface: "#FAFBFC", accent: "#1238C8", onAccent: "#FFFFFF", ink: "#0B1430" },

  images: {
    logo: "",
    // Same framing in both, otherwise the slider does not line up.
    before: { src: "/_t/detailing/media/boya-once.webp", alt: "Atölye ışığında hareli ve kılcal çizikli koyu mavi araç boyası", sample: true },
    after: { src: "/_t/detailing/media/boya-sonra.webp", alt: "Aynı boya yüzeyi, çizikleri alınmış ve parlatılmış", sample: true },
    place: { src: "/_t/detailing/media/hero.webp", alt: "Aydınlık bir atölyede duran koyu mavi sedan araç", sample: true }
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde PPF ve seramik kaplama",
      text: "Aracınızı ve paketi seçin, kaç gün kalacağını görün, bırakacağınız günü belirleyin.",
      caption: "Işık şeridini kaydırarak aynı boyanın pasta cila öncesi ve sonrası halini görebilirsiniz."
    }
  },

  // Known from a Google review of this business (Vedat M.). Shown beside the package named in item. null shows nothing.
  highlight: {
    item: "ppf",
    title: "Kazada PPF boyayı korudu",
    text: "Bir müşterimizin aracı küçük bir kazaya karıştı. Film söküldüğünde altındaki boyada hasar yoktu. Müşterimiz bunu Google yorumunda fotoğraflarıyla anlattı."
  },

  // Vehicle classes. The ids kucuk, sedan, suv and ticari have a drawn silhouette; any other id shows its name only.
  classes: [
    { id: "kucuk", name: "Küçük" },
    { id: "sedan", name: "Sedan" },
    { id: "suv", name: "SUV" },
    { id: "ticari", name: "Ticari" }
  ],

  /* Packages. The comparison table builds its rows from all includes[] texts, so write the same work with the same words.
     short: table header, 14 characters at most. days: working days the car stays, drop-off day included.
     price: starting price in TL, edited by the owner in the panel. null shows nothing.
     extra: optional TL added to the starting price per class, e.g. { kucuk: 0, sedan: 1500, suv: 4000, ticari: 5000 };
            without it the site writes "... TL'den başlayan". */
  items: [
    {
      id: "ppf", name: "PPF kaplama", short: "PPF", days: 4, price: null, unit: "başlangıç fiyatı",
      suits: "Yeni araçlar ve sık uzun yol yapıp taş izi istemeyenler için.",
      includes: ["Dış yıkama", "Zift ve demir tozu alma", "Pasta ile çizik giderme", "Şeffaf film kaplama"]
    },
    {
      id: "seramik", name: "Seramik kaplama", short: "Seramik", days: 3, price: null, unit: "başlangıç fiyatı",
      suits: "Boyası iyi durumda olan, daha az kir tutması ve kolay temizlenmesi istenen araçlar için.",
      includes: ["Dış yıkama", "Zift ve demir tozu alma", "Pasta ile çizik giderme", "Seramik kaplama"]
    },
    {
      id: "pasta", name: "Pasta cila ve boya koruma", short: "Pasta cila", days: 2, price: null, unit: "başlangıç fiyatı",
      suits: "Boyasında hare, matlaşma veya yıkama çizikleri olan araçlar için.",
      includes: ["Dış yıkama", "Zift ve demir tozu alma", "Pasta ile çizik giderme", "Koruyucu cila"]
    },
    {
      id: "ic", name: "Detaylı iç temizlik", short: "İç temizlik", days: 1, price: null, unit: "başlangıç fiyatı",
      suits: "Koltuk lekesi, kötü koku veya evcil hayvan tüyü olan araçlar için. Satışa çıkacak araçlara da uygundur.",
      includes: ["Koltuk ve taban yıkama", "Tavan ve torpido temizliği", "Cam içi temizliği"]
    },
    {
      id: "cam", name: "Cam filmi", short: "Cam filmi", days: 1, price: null, unit: "başlangıç fiyatı",
      suits: "Araç içinin daha az ısınmasını ve dışarıdan görünmemesini isteyenler için.",
      includes: ["Cam içi temizliği", "Cam filmi uygulaması"]
    }
  ],

  // Photo strip. text says what happens to the car in that step.
  process: [
    { title: "Pasta cila", text: "Boyanın en üst katmanı makineyle düzeltilir. Hareler ve kılcal çizikler bu aşamada giderilir.", image: { src: "/_t/detailing/media/pasta.webp", alt: "Gri bir aracın kapısına makineyle pasta yapılıyor", sample: true } },
    { title: "PPF kaplama", text: "Film parçaya ıslak serilir, altındaki su rakleyle alınır, kenarları kıvrılır.", image: { src: "/_t/detailing/media/ppf.webp", alt: "Kaputa şeffaf film seriliyor, altındaki su rakleyle alınıyor", sample: true } },
    { title: "Seramik kaplama", text: "Kaplama sertleştikten sonra su boyanın üstünde yayılmaz, damla damla toplanıp akar.", image: { src: "/_t/detailing/media/su.webp", alt: "Kaplama yapılmış mavi boyanın üstünde toplanmış su damlaları", sample: true } },
    { title: "İç temizlik", text: "Koltuk, tavan ve taban ayrı ayrı temizlenir. Araç kuruduktan sonra teslim edilir.", image: { src: "/_t/detailing/media/ic-temizlik.webp", alt: "Siyah deri koltuk köpük ve fırçayla temizleniyor", sample: true } }
  ],

  panel: {
    noun: "randevu", mode: "range",
    capacity: 3,                  // cars that fit in the workshop at the same time
    resources: [],
    itemLabel: "Paket", itemsTitle: "Paketler ve başlangıç fiyatları", itemsTab: "Fiyatlar",
    rowFields: ["Araç", "Plaka"], // summary labels shown in every record row of the panel: a workshop knows a job by the car
    rangeWords: ["araç gelecek", "araç teslim edilecek"], // shown in the row on the first and last day of a job
    messages: {
      confirm: { label: "Araç kabul", text: "Merhaba {ad}, {tarih} günü {hizmet} için yeriniz ayrıldı. Aracı 09:00 itibarıyla bırakabilirsiniz. Önceden yıkatmanıza gerek yok, içindeki özel eşyalarınızı almanız yeterli. {isletme}" },
      ready: { label: "Araç hazır", text: "Merhaba {ad}, {hizmet} işlemi bitti, aracınız teslime hazır. Bugün kapanış saatimiz 19:30. {isletme}" },
      care: { label: "Bakım kontrolü", on: ["done"], text: "Merhaba {ad}, {tarih} günü {hizmet} için aracınızı bize bırakmıştınız. Bakım kontrolü zamanı geldi. Size uygun günü yazarsanız yer ayıralım. {isletme}" }
    },
    samples: [
      { name: "Murat A.", inDays: 0, days: 5, items: ["ppf"], summary: [["Araç", "SUV, Hyundai Tucson"]] },
      { name: "Selin T.", inDays: 4, days: 4, items: ["ppf"], summary: [["Araç", "Sedan, Toyota Corolla"]] },
      { name: "Kerem B.", inDays: 5, days: 3, items: ["seramik"], summary: [["Araç", "Küçük, Volkswagen Polo"]] },
      { name: "Burak Y.", inDays: 6, days: 1, items: ["ic"], summary: [["Araç", "Ticari, Ford Transit"]] },
      { name: "Deniz K.", inDays: 11, days: 2, items: ["pasta"], status: "new", summary: [["Araç", "Sedan, Honda Civic"]] }
    ]
  },

  reviews: [
    { who: "Serhat D.", text: "Aracımı burada PPF kaplattım ve yapılan işten gerçekten memnun kaldım. İşçilik temiz ve özenli, teslim sırasında da her detayı tek tek anlattılar. Süreç boyunca aklıma takılan tüm sorulara sabırla cevap verdiler." },
    { who: "Halil S.", text: "Araç teslim edildiğinde uygulamanın kalitesini ve temizliğini hemen fark ediyorsunuz. Süreç boyunca bizimle çok güzel ilgilenen Ece Hanım'a ayrıca teşekkür etmek istiyorum." },
    { who: "Çiğdem T.", text: "4K Detail'de aracımıza PPF kaplama yaptırdık. Aracınızı güvenilir bir adreste koruma altına almak istiyorsanız doğru adres." },
    { who: "Cengiz A.", text: "İşletme yöneticisi Ece Hanım'ın bize göstermiş olduğu ilgiden dolayı ve işçiliklerinden dolayı çok memnun kaldım." }
  ]
};
