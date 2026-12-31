const SITE = {
  business: {
    name: "Gül Alüminyum ve Cam Balkon",
    shortName: "Gül Cam Balkon",
    phone: "0533 693 56 38",
    whatsapp: "905336935638",
    address: "Fevzi Çakmak, Girne Cd. No:17, 34890 Pendik / İstanbul",
    mapsQuery: "Gül Alüminyum ve Cam Balkon Fevzi Çakmak Pendik",
    mapsUrl: "https://maps.google.com/?cid=14154312694767628914",
    instagram: "",
    rating: 4.9,
    reviewCount: 52,
    ratingDate: "31 Aralık 2026"
  },
  hours: [[8.5, 18.5], [8.5, 18.5], [8.5, 18.5], [8.5, 18.5], [8.5, 18.5], [8.5, 18.5], null],
  hoursText: "Pazartesiden cumartesiye 08:30 – 18:30, pazar kapalı",
  theme: { bg: "#FFFFFF", surface: "#F1E8EC", accent: "#8C1D4F", onAccent: "#FFFFFF", ink: "#2A1520" },
  images: {
    logo: "",
    view: { src: "/_t/cambalkon/media/manzara.webp", sample: true },
    finished: {
      src: "/_t/cambalkon/media/hero.webp",
      mobile: "/_t/cambalkon/media/hero-m.webp",
      alt: "Yüksek katta cam balkon, kanatların yarısı katlanıp açılmış, içeride masa ve iki sandalye",
      sample: true
    },
    work: { src: "/_t/cambalkon/media/montaj.webp", alt: "İki usta cam kanadı vantuzla kaldırıp raya yerleştiriyor", sample: true },
    rail: { src: "/_t/cambalkon/media/ray.webp", alt: "Bir el cam kanadı alüminyum ray üzerinde kaydırıyor", sample: true },
    open: { src: "/_t/cambalkon/media/acik.webp", alt: "Balkonun kenarında üst üste toplanmış cam kanatlar", sample: true }
  },
  copy: {
    hero: {
      title: "Pendik'te katlanır cam balkon ve pergola",
      text: "Balkonunuzun ölçüsünü girin, camı çekip kanatların nasıl katlandığını görün. Aynı ölçüyle keşif günü seçin."
    },
    visit: "Seçtiğiniz gün gelir, ölçüyü yerinde alırız. Teklif bu ölçüye göre hazırlanır."
  },
  highlight: {
    title: "Eviniz için cam balkon, iş yeriniz için pergola",
    text: "Pergola keşfini de bu sayfadan isteyebilirsiniz. Formda pergolayı seçin, genişliği ve derinliği yazın, size uyan günü işaretleyin."
  },
  glazing: {
    maxPanel: 62,
    start: { width: 420, height: 235, left: 140, right: 140 },
    limits: { width: [100, 800], side: [60, 300], height: [100, 300] },
    glass: [
      { id: "seffaf", name: "Şeffaf", color: "#BFDAD8", opacity: 0.16 },
      { id: "fume", name: "Füme", color: "#1F272B", opacity: 0.56 }
    ],
    profiles: [
      { id: "antrasit", name: "Antrasit", color: "#3A4146" },
      { id: "gri", name: "Gri", color: "#B4BABD" },
      { id: "beyaz", name: "Beyaz", color: "#F4F5F3" },
      { id: "kahve", name: "Kahve", color: "#5A4232" }
    ]
  },
  items: [
    {
      id: "tekcam",
      name: "Katlanır cam balkon",
      short: "Katlanır",
      balcony: true,
      glassMm: 8,
      price: null,
      unit: "m² fiyatı",
      repeatDays: 365
    },
    {
      id: "pergola",
      name: "Pergola",
      price: null,
      unit: "m² fiyatı",
      size: ["Genişlik", "Derinlik"],
      measure: "Genişliği duvar boyunca, derinliği duvardan öne doğru ölçün.",
      text: "Kafe, restoran, teras ve bahçe için üstü kapalı gölgelik alan."
    },
    {
      id: "kapi",
      name: "Kapıda çift yönlü açılım",
      price: null,
      unit: "adet fiyatı",
      measure: "Kapı kanadının genişliğini ve yüksekliğini ölçün.",
      text: "Mevcut kapınıza çift yönlü açılım yapılır, ayrıntıyı keşifte konuşuruz."
    }
  ],
  visit: {
    parts: [
      { label: "Sabah", time: "09:00", minutes: 180 },
      { label: "Öğle", time: "12:00", minutes: 180 },
      { label: "İkindi", time: "15:00", minutes: 180 }
    ]
  },
  process: [
    { title: "Keşif", text: "Seçtiğiniz gün gelir, balkonu veya pergola alanını yerinde ölçeriz." },
    { title: "Teklif", text: "Ölçü, malzeme ve renk belli olunca teklifi göndeririz." },
    {
      title: "Üretim",
      text: "Camlar balkonunuzun ölçüsüne göre kesilir, sonra temperlenir. Bu yüzden ölçü üretimden önce kesinleşir."
    },
    { title: "Montaj", text: "Önce raylar takılır, sonra kanatlar yerleştirilir. Açıp kapatmayı birlikte deneriz." }
  ],
  questions: [
    {
      q: "Açılan camlar nerede durur?",
      a: "Kanatlar rayın bir ucunda yan yana toplanır, balkonun geri kalanı açık kalır. Kendi ölçünüzle kaç kanat toplandığını yukarıdaki çizimde görebilirsiniz.",
      photo: "open"
    },
    {
      q: "Pergola için hangi ölçüler gerekir?",
      a: "Genişliği duvar boyunca, derinliği duvardan öne doğru ölçün ve keşif formuna yazın. Alanın bir fotoğrafını da ekleyebilirsiniz. Kesin ölçüyü keşifte biz alırız."
    },
    {
      q: "Cam balkon yağmuru ve rüzgarı keser mi?",
      a: "Katlanır cam balkon rüzgarı ve yağmuru büyük ölçüde keser, tam yalıtım sağlamaz. Rüzgar dayanımı sisteme ve ölçüye göre değişir, fırtınada kanatları kapalı ve kilitli tutun."
    },
    {
      q: "Apartmanda cam balkon için izin gerekir mi?",
      a: "Cam balkon için yönetim planınıza bakın ve kat maliklerinin yazılı onayını alın. Kat Mülkiyeti Kanunu'na göre ortak yerlerdeki değişiklikte beşte dört çoğunluk aranır. Kuralları yöneticinizden öğrenebilirsiniz."
    },
    {
      q: "Camları ve rayı nasıl temizlerim?",
      a: "Camları yumuşak bez ve sabunlu suyla silin, alt raydaki toz ve kumu temizleyin, su tahliye deliklerini açık tutun. Aşındırıcı temizleyici kullanmayın.",
      photo: "rail"
    }
  ],
  panel: {
    noun: "keşif",
    mode: "time",
    capacity: 1,
    resources: [],
    itemLabel: "Ürün",
    itemsTitle: "Ürünler ve fiyatlar",
    itemsTab: "Fiyatlar",
    rowFields: ["Ölçü"],
    messages: {
      confirm: {
        label: "Keşif onayı",
        text: "Merhaba {ad}, keşif randevunuz onaylandı: {tarih}, saat {saat} sonrası. Adres: {Adres}. Yola çıkarken haber veririz. {isletme}"
      },
      remind: {
        label: "Keşif hatırlatması",
        text: "Merhaba {ad}, {tarih}, saat {saat} sonrası ölçü almaya geliyoruz. O saatte adreste olamayacaksanız bu mesaja yazmanız yeterli. {isletme}"
      },
      quote: {
        label: "Teklif hazır",
        on: ["ok", "done"],
        text: "Merhaba {ad}, teklifiniz hazır: {hizmet}, {Ölçü}. Teklifi bu mesajın altına ekliyoruz, sorularınızı buradan yazabilirsiniz. {isletme}"
      },
      mount: {
        label: "Montaj günü",
        on: ["ok", "done"],
        text: "Merhaba {ad}, siparişiniz montaja hazır: {hizmet}. Size uyan iki günü yazar mısınız? Montajdan önce çalışılacak alanı boşaltmanız yeterli. {isletme}"
      },
      care: {
        label: "Yıllık bakım",
        text: "Merhaba {ad}, cam balkonunuzu yaptıralı yaklaşık bir yıl oldu. Rayları temizleyip kanat ayarına bakmamızı isterseniz size uyan günü yazın. {isletme}"
      }
    },
    recall: {
      title: "Bakım zamanı gelenler",
      hint: "Cam balkonunu yaklaşık bir yıl önce yaptıranlar. Dokunun, ray temizliği ve ayar için mesaj gönderin.",
      message: "care"
    },
    samples: [
      {
        name: "Hülya D.",
        inDays: 0,
        time: "15:00",
        minutes: 180,
        items: ["tekcam"],
        status: "ok",
        summary: [
          ["Ölçü", "420 x 235\u00a0cm, 9,9\u00a0m²"],
          ["Şekil", "Düz, 7 kanat"],
          ["Cam", "Şeffaf"],
          ["Profil", "Antrasit"],
          ["Adres", "Fevzi Çakmak Mahallesi, Pendik"],
          ["Kat", "6"]
        ]
      },
      {
        name: "Orhan T.",
        inDays: 1,
        time: "09:00",
        minutes: 180,
        items: ["pergola"],
        status: "ok",
        summary: [["Ölçü", "600 x 350\u00a0cm"], ["Adres", "Kurtköy Mahallesi, Pendik"], ["Kat", "Zemin"]]
      },
      {
        name: "Sevgi A.",
        inDays: 2,
        time: "12:00",
        minutes: 180,
        items: ["tekcam"],
        status: "new",
        summary: [
          ["Ölçü", "yan\u00a0140, ön\u00a0400, cam yüksekliği 155\u00a0cm, 8,4\u00a0m²"],
          ["Şekil", "L balkon, yan taraf solda (içeriden), 10 kanat"],
          ["Cam", "Füme"],
          ["Profil", "Gri"],
          ["Adres", "Kavakpınar Mahallesi, Pendik"],
          ["Kat", "3"]
        ]
      },
      {
        name: "Kemal B.",
        inDays: 4,
        time: "09:00",
        minutes: 180,
        items: ["kapi"],
        status: "ok",
        summary: [["Ölçü", "80 x 210\u00a0cm"], ["Adres", "Yenişehir Mahallesi, Pendik"], ["Kat", "2"]]
      },
      {
        name: "Nermin K.",
        inDays: -368,
        time: "12:00",
        minutes: 180,
        items: ["tekcam"],
        status: "done",
        summary: [["Ölçü", "380 x 155\u00a0cm, 5,9\u00a0m²"]]
      },
      {
        name: "Tarık Ö.",
        inDays: -359,
        time: "09:00",
        minutes: 180,
        items: ["tekcam"],
        status: "done",
        summary: [["Ölçü", "500 x 150\u00a0cm, 7,5\u00a0m²"]]
      }
    ]
  },
  reviews: []
};
