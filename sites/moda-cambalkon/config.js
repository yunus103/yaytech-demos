const SITE = {
  business: {
    name: "Moda Cambalkon",
    shortName: "Moda Cambalkon",
    phone: "0535 040 68 37",
    whatsapp: "905350406837",
    address: "Velibaba, Fatih Cd. No:28, 34896 Pendik / İstanbul",
    mapsQuery: "Moda Cambalkon Velibaba Pendik",
    mapsUrl: "https://maps.google.com/?cid=11454798657451672417",
    instagram: "",
    rating: 4.8,
    reviewCount: 52,
    ratingDate: "31 Aralık 2026"
  },
  hours: [[8.5, 18.5], [8.5, 18.5], [8.5, 18.5], [8.5, 18.5], [8.5, 18.5], [8.5, 18.5], null],
  hoursText: "Pazartesiden cumartesiye 08:30 – 18:30, pazar kapalı",
  theme: { bg: "#FFFFFF", surface: "#E4E9F4", accent: "#2B4BA8", onAccent: "#FFFFFF", ink: "#151C30" },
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
      title: "Pendik'te cam balkon yenileme ve montaj",
      text: "Eski sisteminizi değiştirmek veya balkonunuzu ilk kez kapatmak için ölçüyü girin. Aynı ölçüyü WhatsApp'tan gönderebilir ya da keşif günü seçebilirsiniz."
    },
    visit: "Seçtiğiniz gün gelir, ölçüyü yerinde alırız. Teklif bu ölçüye göre hazırlanır."
  },
  highlight: {
    title: "Eski cam balkonunuzu söküp yenisini takıyoruz",
    text: "Keşifte mevcut sisteme bakar, yeni ölçüyü alırız. Balkonun bugünkü halinin fotoğrafını keşif formuna ekleyebilirsiniz."
  },
  glazing: {
    maxPanel: 62,
    start: { width: 360, height: 155, left: 120, right: 120 },
    limits: { width: [100, 800], side: [60, 300], height: [100, 300] },
    glass: [
      { id: "seffaf", name: "Şeffaf", color: "#BFDAD8", opacity: 0.16 },
      { id: "fume", name: "Füme", color: "#1F272B", opacity: 0.56 }
    ],
    profiles: [
      { id: "gri", name: "Gri", color: "#B4BABD" },
      { id: "antrasit", name: "Antrasit", color: "#3A4146" },
      { id: "beyaz", name: "Beyaz", color: "#F4F5F3" },
      { id: "kahve", name: "Kahve", color: "#5A4232" }
    ]
  },
  items: [
    {
      id: "yenileme",
      name: "Eski cam balkonun yenilenmesi",
      short: "Yenileme",
      balcony: true,
      glassMm: 8,
      price: null,
      unit: "m² fiyatı",
      repeatDays: 365
    },
    {
      id: "tekcam",
      name: "Yeni cam balkon",
      short: "Yeni",
      balcony: true,
      glassMm: 8,
      price: null,
      unit: "m² fiyatı",
      repeatDays: 365
    },
    {
      id: "kisbahcesi",
      name: "Kış bahçesi",
      price: null,
      unit: "m² fiyatı",
      size: ["Genişlik", "Derinlik"],
      measure: "Genişliği duvar boyunca, derinliği duvardan öne doğru ölçün.",
      text: "Bahçe veya teras için camla kapatılan oturma alanı."
    },
    {
      id: "teras",
      name: "Teras kapama",
      price: null,
      unit: "m² fiyatı",
      size: ["Genişlik", "Derinlik"],
      measure: "Genişliği duvar boyunca, derinliği duvardan öne doğru ölçün.",
      text: "Açık terasın camla kapatılması."
    },
    {
      id: "isyeri",
      name: "Kafe ve iş yeri kapama",
      price: null,
      unit: "m² fiyatı",
      measure: "Yüksekliği yerden, korkuluk varsa üstünden tavana kadar ölçün.",
      text: "Kafe ve dükkanların açık alanları için cam kapama."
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
    { title: "Keşif", text: "Seçtiğiniz gün gelir, balkonu ve varsa eski sistemi yerinde görür, ölçüyü alırız." },
    { title: "Teklif", text: "Ölçü, cam ve profil belli olunca teklifi göndeririz." },
    {
      title: "Üretim",
      text: "Camlar balkonunuzun ölçüsüne göre kesilir, sonra temperlenir. Bu yüzden ölçü üretimden önce kesinleşir."
    },
    { title: "Söküm ve montaj", text: "Eski sistem varsa sökülür, yenisi takılır. Açıp kapatmayı birlikte deneriz." }
  ],
  questions: [
    {
      q: "Ölçüyü WhatsApp'tan gönderebilir miyim?",
      a: "Evet. Ölçüyü yukarıdaki çizime girin ve \"Fiyatı WhatsApp'tan sorun\" düğmesine dokunun. Mesaj ölçünüzle birlikte hazır açılır. Kesin ölçüyü keşifte biz alırız."
    },
    {
      q: "Eski rayların üstüne yeni cam takılır mı?",
      a: "Bu, mevcut sistemin durumuna bağlıdır. Keşifte raylara ve kanatlara bakar, nelerin değişeceğini teklifte yazarız.",
      photo: "rail"
    },
    {
      q: "Apartmanda cam balkon için izin gerekir mi?",
      a: "Cam balkon için yönetim planınıza bakın ve kat maliklerinin yazılı onayını alın. Kat Mülkiyeti Kanunu'na göre ortak yerlerdeki değişiklikte beşte dört çoğunluk aranır. Kuralları yöneticinizden öğrenebilirsiniz."
    },
    {
      q: "Rüzgarlı havada nelere dikkat etmeliyim?",
      a: "Rüzgar dayanımı sisteme ve ölçüye göre değişir. Fırtınada kanatları kapalı ve kilitli tutun."
    },
    {
      q: "Açılan camlar nerede durur?",
      a: "Kanatlar rayın bir ucunda yan yana toplanır, balkonun geri kalanı açık kalır. Kendi ölçünüzle kaç kanat toplandığını yukarıdaki çizimde görebilirsiniz.",
      photo: "open"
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
        items: ["yenileme"],
        status: "ok",
        summary: [
          ["Ölçü", "420 x 160\u00a0cm, 6,7\u00a0m²"],
          ["Şekil", "Düz, 7 kanat"],
          ["Cam", "Şeffaf"],
          ["Profil", "Antrasit"],
          ["Adres", "Kavakpınar Mahallesi, Pendik"],
          ["Kat", "6"]
        ]
      },
      {
        name: "Orhan T.",
        inDays: 1,
        time: "09:00",
        minutes: 180,
        items: ["kisbahcesi"],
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
          ["Adres", "Velibaba Mahallesi, Pendik"],
          ["Kat", "3"]
        ]
      },
      {
        name: "Kemal B.",
        inDays: 4,
        time: "09:00",
        minutes: 180,
        items: ["teras"],
        status: "ok",
        summary: [["Ölçü", "500 x 300\u00a0cm"], ["Adres", "Esenyalı Mahallesi, Pendik"], ["Kat", "5"]]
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
        items: ["yenileme"],
        status: "done",
        summary: [["Ölçü", "500 x 150\u00a0cm, 7,5\u00a0m²"]]
      }
    ]
  },
  reviews: []
};
