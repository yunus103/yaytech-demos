const openDay = n => n + ((new Date().getDay() + n) % 7 === 0 ? 1 : 0);

const SITE = {
  business: {
    name: "Metin Yapı & Dekorasyon",
    shortName: "Metin Yapı",
    phone: "0534 553 80 42",
    whatsapp: "905345538042",
    address: "Mimar Sinan Mahallesi, Dr. Fahri Atabey Cd. No:18/A, 34668 Üsküdar / İstanbul",
    mapsQuery: "Metin Yapı & Dekorasyon Üsküdar",
    instagram: "",
    areas: "",
    rating: 5,
    reviewCount: 128
  },
  hours: [[7, 19], [7, 19], [7, 19], [7, 19], [7, 19], [7, 19.5], null],
  hoursText: "Hafta içi 07:00 – 19:00, cumartesi 07:00 – 19:30, pazar kapalı",
  theme: { bg: "#FFFFFF", surface: "#EDF0F5", accent: "#1B2C4A", onAccent: "#FFFFFF", ink: "#121A28" },

  images: {
    logo: "",
    hero: { src: "/_t/tadilat/media/mutfak-sonra.webp", alt: "Yenilenmiş mutfak, yeşil dolaplar ve açık renk tezgah", sample: true },
    heroMobile: null,
    works: { src: "/_t/tadilat/media/montaj.webp", alt: "Usta mutfak dolabının menteşesini takıyor", sample: true },
    process: { src: "/_t/tadilat/media/olcu.webp", alt: "Usta şerit metreyle duvarı ölçüyor", sample: true }
  },

  copy: {
    hero: {
      title: "Üsküdar'da komple ev tadilatı",
      text: "Evin fotoğrafını ve ölçüsünü önceden gönderin, ne yapılacağını bilerek keşfe gelelim.",
      measureItem: "daire",
      question: "Eviniz yaklaşık kaç m²?"
    },
    reviewsTitle: "Müşteriler işin söz verilen tarihte bittiğini yazmış",
    contactTitle: "Dr. Fahri Atabey Caddesi'ndeyiz"
  },

  highlight: null,

  reviews: [
    { who: "Gözde T.", job: "Mutfak, banyo, boya, zemin, kapı ve dolap", text: "Evimizin tüm mutfak, banyo, boya, zemin seramikleri, kapıları ve dolapları için Metin Yapı ile çalıştık. Teslim süresi konusunda da verdikleri sözleri tuttular." },
    { who: "Hakan T.", job: "Komple ev yenileme", text: "Küçük ricalarımızı geri çevirmeden mümkün olduğu ölçüde yerine getirdiler. En önemlisi de söz verdikleri tarihte teslim ettiler." },
    { who: "Nuran V.", job: "", text: "Harika ve çok temiz bir iş çıktı. Her şey bir akış içinde ilerledi, söz verildiğinden çok önce bitti." },
    { who: "Ahmet A.", job: "", text: "Kafamda yıllarca büyüttüğüm bir işti, bir türlü girişmeye cesaret edemiyordum. Metin Bey dediği her şeyi beklediğimden de güzel bir şekilde zamanında tamamladı." }
  ],

  items: [
    { id: "daire", name: "Komple ev", text: "Mutfak, banyo, boya, zemin, kapı ve dolaplar bir arada.", price: null, unit: "m²", tasks: ["Mutfak", "Banyo", "Boya", "Zemin", "Kapı", "Dolap"], measure: { label: "Ev alanı", unit: "m²", min: 20, max: 300, step: 5, value: 100 } },
    { id: "mutfak", name: "Mutfak", text: "Mutfak dolapları, tezgah ve seramik.", price: null, unit: "tezgah metresi", tasks: ["Dolap", "Tezgah", "Seramik", "Boya", "Eskisinin sökülmesi"], measure: { label: "Tezgah boyu", unit: "m", min: 1, max: 12, step: 0.05, value: 3.2 } },
    { id: "banyo", name: "Banyo", text: "Seramik, duş, lavabo ve banyo dolabı.", price: null, unit: "m²", tasks: ["Seramik", "Duş veya küvet", "Dolap", "Klozet ve lavabo", "Eskisinin sökülmesi"], measure: { label: "Banyo alanı", unit: "m²", min: 1, max: 40, step: 0.5, value: 4.5 } },
    { id: "zemin", name: "Zemin seramiği", text: "Yer seramiğinin yenilenmesi.", price: null, unit: "m²", tasks: ["Yeni seramik", "Süpürgelik", "Eski zeminin sökülmesi"], measure: { label: "Zemin alanı", unit: "m²", min: 5, max: 300, step: 5, value: 60 } },
    { id: "boya", name: "Boya", text: "Ev içi duvar ve tavan boyası.", price: null, unit: "m²", tasks: ["Duvar", "Tavan", "Kapı ve pervaz"], measure: { label: "Ev alanı", unit: "m²", min: 20, max: 300, step: 5, value: 100 } },
    { id: "kapi", name: "Kapı ve dolap", text: "Oda kapıları ve ev içindeki dolaplar.", price: null, unit: "adet", tasks: ["Oda kapısı", "Dolap", "Eskisinin sökülmesi"], measure: { label: "Kapı ve dolap sayısı", unit: "adet", min: 1, max: 30, step: 1, value: 5 } }
  ],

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

  process: [
    { title: "Keşif", text: "Seçtiğiniz gün ve saatte gelip ölçü alırız, yapılacakları yerinde konuşuruz." },
    { title: "Teklif", text: "Keşiften sonra teklifi hazırlayıp size göndeririz." },
    { title: "Başlama", text: "Teklifi onayladığınızda başlama gününü birlikte belirleriz." },
    { title: "Teslim", text: "Bitiş tarihini baştan konuşuruz, işi o tarihe göre planlarız." }
  ],
  offerList: [],

  survey: {
    minutes: 60, step: 60,
    start: ["En kısa zamanda", "Bir ay içinde", "Üç ay içinde", "Henüz belli değil"]
  },

  panel: {
    noun: "keşif", mode: "time", capacity: 1, holdNew: true,
    resources: [],
    itemLabel: "İş", itemsTitle: "İşler ve birim fiyatlar", itemsTab: "Fiyatlar",
    messages: {
      confirm: { label: "Keşif onayı", text: "Merhaba {ad}, keşif randevunuz {tarih} saat {saat} olarak onaylandı. İş: {hizmet}. Açık adresi veya konumu bu mesaja yazabilir misiniz? {isletme}" },
      remind: { label: "Keşif hatırlatması", text: "Merhaba {ad}, {tarih} saat {saat} keşif randevumuzu hatırlatmak isteriz. Uygun değilse haber vermeniz yeterli. {isletme}" },
      offer: { label: "Teklif hazır", text: "Merhaba {ad}, teklifiniz hazır. İş: {hizmet}. Dosyayı bu mesajın altına ekliyoruz. Sorularınızı buradan yazabilirsiniz. {isletme}" }
    },
    samples: [
      { name: "Selin A.", inDays: openDay(0), time: "11:00", minutes: 60, items: ["mutfak"], summary: [["Mutfak", "Dolap, Tezgah, Seramik. Tezgah boyu 4,10 m"], ["Ne zaman başlansın", "Bir ay içinde"], ["Mahalle", "Altunizade"]] },
      { name: "Kerem B.", inDays: openDay(1), time: "10:00", minutes: 60, items: ["banyo"], summary: [["Banyo", "Seramik, Duş veya küvet. Banyo alanı 5 m²"], ["Ne zaman başlansın", "En kısa zamanda"], ["Mahalle", "Selimiye"]] },
      { name: "Nurcan Y.", inDays: openDay(2), time: "14:00", minutes: 60, items: ["daire"], status: "new", summary: [["Komple ev", "Mutfak, Banyo, Zemin, Boya. Ev alanı 125 m²"], ["Ne zaman başlansın", "Üç ay içinde"], ["Mahalle", "Acıbadem"]] },
      { name: "Emre K.", inDays: openDay(5), time: "09:00", minutes: 60, items: ["mutfak", "boya"], summary: [["Mutfak", "Dolap, Tezgah. Tezgah boyu 2,80 m"], ["Boya", "Duvar, Tavan. Ev alanı 90 m²"], ["Mahalle", "Kuzguncuk"]] }
    ]
  }
};
