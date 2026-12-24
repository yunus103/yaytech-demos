/* Annotated example: Karaman Mutfak Banyo, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Karaman Mutfak Banyo",          // full name as on Google
    shortName: "Karaman Mutfak Banyo",     // brand in the header, up to about 24 characters
    phone: "0532 658 04 14",
    whatsapp: "905326580414",              // digits only, starts with 90
    address: "Kavaklı Mahallesi, Kavaklı Cd. No:5, 34520 Beylikdüzü / İstanbul",
    mapsQuery: "Karaman Mutfak Banyo Beylikdüzü",
    instagram: "",                         // handle without @; "" hides the row
    areas: "",                             // districts they work in, from the owner; "" hides the row
    rating: 4.9,                           // null hides the rating line
    reviewCount: 86
  },
  // Monday first, [open, close] in hours (18.5 = 18:30), null = closed. Survey times come from here.
  hours: [[8, 18.5], [8, 18.5], [8, 18.5], [8, 18.5], [8, 18], [8, 18], null],
  hoursText: "Pazartesiden perşembeye 08:00 – 18:30, cuma ve cumartesi 08:00 – 18:00, pazar kapalı",
  theme: { bg: "#FFFFFF", surface: "#EDF2F2", accent: "#0E4A4F", onAccent: "#FFFFFF", ink: "#12211F" },

  // sample: true shows "Örnek görsel" on the photo. Set it to false only for the business's own photos.
  images: {
    logo: "",                              // optional, "assets/logo.png"; replaces the name in the header
    hero: { src: "/_t/tadilat/media/mutfak-sonra.webp", alt: "Yenilenmiş mutfak, yeşil dolaplar ve açık renk tezgah", sample: true },
    heroMobile: null,                      // optional crop for phones, { src }
    // Photos of people at work; null hides them.
    works: { src: "/_t/tadilat/media/montaj.webp", alt: "Usta mutfak dolabının menteşesini takıyor", sample: true },
    process: { src: "/_t/tadilat/media/olcu.webp", alt: "Usta şerit metreyle duvarı ölçüyor", sample: true }
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde mutfak ve banyo tadilatı",
      text: "Ölçüyü, fotoğrafı ve size uyan günü yazın. Ne yapılacağını bilerek keşfe gelelim.",
      measureItem: "mutfak",               // which item the tape in the hero measures; must have a "measure"
      question: "Mutfak tezgahınız yaklaşık kaç metre?"
    },
    reviewsTitle: "Müşteriler işin zamanında bittiğini yazmış",
    contactTitle: "Dükkanımız Kavaklı Caddesi'nde"
  },

  // One band after the hero for a known fact the reviews below do not already tell. null hides it.
  highlight: null,                         // { title: "…", text: "…" }

  // Real Google reviews, shortened. job: what and where, only if the review says so.
  reviews: [
    { who: "Melisa Ö.", job: "", text: "Uzun zamandır ustalardan büyük mağduriyet yaşadıktan sonra Karaman Mutfak Banyo ekibiyle tanıştım. Söylediği günden daha erken teslimatta bulundu ve üstelik jilet gibi bir işçilik yaptılar. Tertemiz çalışmaları da cabası." },
    { who: "Ensar G.", job: "Komple daire, Beylikdüzü Eston Evleri", text: "Mutfağımdan banyoma kadar emeği geçen başta Muhammet Bey ve oğlu Burak Bey'e teşekkür ederim. Gönül rahatlığıyla referans olurum." },
    { who: "Dilber S.", job: "", text: "Gerçekten güvenilir iş yapan bir firma. Kaliteli işçilik, kaliteli sunum ve en önemlisi söz verdikleri tarihte iş teslimatı süperdi." },
    { who: "Gamze A.", job: "Mutfak, Büyükçekmece", text: "Mutfak tadilatımı yaptırdım, zamanında teslim ettikleri için teşekkür ederim. Ailecek memnun kaldım." }
  ],

  // What the visitor can ask a survey for. tasks: choices in the form. price: per measure unit, null when unknown.
  // measure.unit "m" or "m²" is set with the tape, "adet" with plus and minus. No measure = no size question.
  items: [
    { id: "mutfak", name: "Mutfak", text: "Dolap, tezgah, tezgah arası seramik, evye ve tesisat.", price: null, unit: "tezgah metresi",
      tasks: ["Dolap", "Tezgah", "Seramik", "Tesisat", "Elektrik", "Boya", "Yıkım"],
      measure: { label: "Tezgah boyu", unit: "m", min: 1, max: 12, step: 0.05, value: 3.2 } },
    { id: "banyo", name: "Banyo", text: "Seramik, duş, dolap, klozet, lavabo ve tesisat.", price: null, unit: "m²",
      tasks: ["Seramik", "Duş veya küvet", "Dolap", "Klozet ve lavabo", "Tesisat", "Elektrik", "Yıkım"],
      measure: { label: "Banyo alanı", unit: "m²", min: 1, max: 40, step: 0.5, value: 4.5 } },
    { id: "daire", name: "Komple daire", text: "Mutfak, banyo, zemin, boya ve elektrik bir arada.", price: null, unit: "m²",
      tasks: ["Mutfak", "Banyo", "Zemin", "Boya", "Tesisat", "Elektrik", "Kapı", "Yıkım"],
      measure: { label: "Daire alanı", unit: "m²", min: 20, max: 300, step: 5, value: 110 } },
    { id: "zemin", name: "Zemin", text: "Laminat parke, seramik ve süpürgelik.", price: null, unit: "m²",
      tasks: ["Laminat parke", "Seramik", "Süpürgelik", "Eski zeminin sökülmesi"],
      measure: { label: "Zemin alanı", unit: "m²", min: 5, max: 300, step: 5, value: 60 } },
    { id: "boya", name: "Boya", text: "Duvar ve tavan boyası, boya öncesi tamir.", price: null, unit: "m²",
      tasks: ["Duvar", "Tavan", "Çatlak ve alçı tamiri", "Kapı ve pervaz"],
      measure: { label: "Daire alanı", unit: "m²", min: 20, max: 300, step: 5, value: 100 } },
    { id: "kapi", name: "Kapı", text: "İç kapı, çelik kapı, kasa ve pervaz.", price: null, unit: "adet",
      tasks: ["İç kapı", "Çelik kapı", "Kasa ve pervaz", "Eski kapının sökülmesi"],
      measure: { label: "Kapı sayısı", unit: "adet", min: 1, max: 30, step: 1, value: 5 } }
  ],

  // Same room, same angle. changes: what is visibly different between the two photos. [] hides the section.
  comparisons: [
    { title: "Banyo",
      before: { src: "/_t/tadilat/media/banyo-once.webp", alt: "Banyonun tadilattan önceki hali", sample: true },
      after: { src: "/_t/tadilat/media/banyo-sonra.webp", alt: "Aynı banyonun tadilattan sonraki hali", sample: true },
      changes: ["Küvet yerine cam bölmeli duş", "Duvar ve zemin seramikleri", "Lavabo, dolap ve ayna", "Duvara asılı klozet", "Bataryalar ve pencere"] },
    { title: "Mutfak",
      before: { src: "/_t/tadilat/media/mutfak-once.webp", alt: "Mutfağın tadilattan önceki hali", sample: true },
      after: { src: "/_t/tadilat/media/mutfak-sonra.webp", alt: "Aynı mutfağın tadilattan sonraki hali", sample: true },
      changes: ["Alt ve üst dolaplar", "Tezgah ve evye", "Tezgah arası seramik", "Ocak, fırın ve davlumbaz", "Pencere doğraması ve zemin"] }
  ],

  // How a job runs. Confirm with the owner before publishing. [] hides the section.
  process: [
    { title: "Keşif", text: "Seçtiğiniz gün ve saatte gelip ölçü alırız, yapılacakları yerinde konuşuruz." },
    { title: "Yazılı teklif", text: "Yapılacak işler, malzeme ve tarihler teklifte tek tek yazar." },
    { title: "Başlama", text: "Teklifi onayladığınızda başlama gününü birlikte belirleriz." },
    { title: "Teslim", text: "İş bitince evi birlikte gezer, eksik kalmadığını kontrol ederiz." }
  ],
  // What the written offer contains. Confirm with the owner. [] hides the list.
  offerList: [
    { title: "Yapılacak işler", text: "Hangi odada neyin yapılacağı, neyin yapılmayacağı" },
    { title: "Malzeme", text: "Marka, model, renk ve miktar" },
    { title: "Tarihler", text: "Başlama ve bitiş günü" }
  ],

  survey: {
    minutes: 60, step: 60,                 // length of one visit and distance between offered times
    start: ["En kısa zamanda", "Bir ay içinde", "Üç ay içinde", "Henüz belli değil"]
  },

  panel: {
    noun: "keşif", mode: "time", capacity: 1, holdNew: true,
    resources: [],                         // e.g. two people who do surveys: [{ id: "a", name: "…" }]
    itemLabel: "İş", itemsTitle: "İşler ve birim fiyatlar", itemsTab: "Fiyatlar",
    messages: {
      confirm: { label: "Keşif onayı", text: "Merhaba {ad}, {hizmet} için keşif randevunuz {tarih} saat {saat} olarak onaylandı. Açık adresi veya konumu bu mesaja yazabilir misiniz? {isletme}" },
      remind: { label: "Keşif hatırlatması", text: "Merhaba {ad}, {tarih} saat {saat} keşif randevumuzu hatırlatmak isteriz. Uygun değilse haber vermeniz yeterli. {isletme}" },
      offer: { label: "Teklif hazır", text: "Merhaba {ad}, {hizmet} için teklifiniz hazır. Dosyayı bu mesajın altına ekliyoruz. Sorularınızı buradan yazabilirsiniz. {isletme}" }
    },
    // Shown as "örnek" in the panel, and as taken times on the site.
    samples: [
      { name: "Selin A.", inDays: 0, time: "11:00", minutes: 60, items: ["mutfak"], summary: [["Mutfak", "Dolap, Tezgah, Seramik. Tezgah boyu 4,10 m"], ["Ne zaman başlansın", "Bir ay içinde"], ["Mahalle", "Adnan Kahveci"]] },
      { name: "Hakan T.", inDays: 1, time: "10:00", minutes: 60, items: ["banyo"], summary: [["Banyo", "Seramik, Duş veya küvet, Tesisat. Banyo alanı 5 m²"], ["Ne zaman başlansın", "En kısa zamanda"], ["Mahalle", "Barış"]] },
      { name: "Nurcan Y.", inDays: 2, time: "14:00", minutes: 60, items: ["daire"], status: "new", summary: [["Komple daire", "Mutfak, Banyo, Zemin, Boya. Daire alanı 125 m²"], ["Ne zaman başlansın", "Üç ay içinde"], ["Mahalle", "Yakuplu"]] },
      { name: "Emre K.", inDays: 5, time: "09:00", minutes: 60, items: ["mutfak", "kapi"], summary: [["Mutfak", "Dolap, Tezgah. Tezgah boyu 2,80 m"], ["Kapı", "İç kapı. Kapı sayısı 6 adet"], ["Mahalle", "Gürpınar"]] }
    ]
  }
};
