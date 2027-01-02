const inWeeks = (week, weekday) => week * 7 + weekday - ((new Date().getDay() + 6) % 7 + 1);

const SITE = {
  business: {
    name: "Samtar Davet Evi",
    shortName: "Samtar Davet Evi",
    phone: "0542 359 88 63",
    whatsapp: "905423598863",
    address: "Göztepe Mahallesi, Maslak Caddesi, Luxera Residence, metro çıkışı, A Blok No:16, Mahmutbey, 34218 Bağcılar / İstanbul",
    mapsQuery: "Samtar Davet Evi Bağcılar",
    instagram: "",
    rating: 4.8,
    reviewCount: 443
  },
  hours: [[14, 22], [14, 22], [14, 22], [14, 22], [14, 22], [12, 23], [12, 23]],
  hoursText: "Hafta içi 14:00 – 22:00, cumartesi ve pazar 12:00 – 23:00",
  theme: { bg: "#FBFDFE", surface: "#E8F0F3", accent: "#123F4D", onAccent: "#FFFFFF", ink: "#10212A" },

  images: {
    logo: null,
    hero: { src: "/_t/dugun/media/gelin-masasi.webp", alt: "Beyaz çiçeklerle süslenmiş iki kişilik nişan masası", sample: true, focus: "50% 45%" },
    included: { src: "/_t/dugun/media/masa.webp", alt: "Beyaz örtülü yuvarlak masada tabaklar, bardaklar ve çiçek", sample: true },
    visit: null
  },

  copy: {
    hero: {
      title: "Bağcılar'da isteme, nişan ve kına mekanı",
      text: "Mahmutbey metro çıkışındayız. Ayı seçin, boş günleri görün."
    },
    halls: { title: "Ferah salon, geniş oyun pisti", text: "İsteme, söz ve nişanı aynı günde yapabilir, kınanız için ayrı bir tarih seçebilirsiniz.", nav: "Salon", label: "Salon" },
    plan: {
      title: "Misafirleriniz için kaç masa kurulsun?",
      text: "Kişi sayısını değiştirin, masalar pistin çevresine yerleşsin. Her masa 10 kişilik.",
      note: "Şema örnektir. Kesin yerleşimi ve salonun kaç kişi aldığını sizinle görüşürken netleştiririz."
    },
    request: { title: "Teklif isteyin", text: "Tarihinizi, kişi sayınızı ve isteklerinizi yazın, size teklifle dönelim." },
    visit: { title: "Gelip salonu görün", text: "Gün ve saat seçin, salonu ve pisti yerinde gösterelim." },
    included: { title: "Fotoğraf çekimi, ikram ve DJ aynı yerde" },
    directions: "Mahmutbey metro çıkışında, A Blok'tayız."
  },

  halls: [
    {
      id: "salon-1", name: "Salon", capacity: null, use: ["isteme", "soz", "nisan", "kina", "davet"], plan: "orta",
      text: "Seçtiğiniz gün için öğleden sonra ve akşam seanslarına bakın.",
      images: [
        { src: "/_t/dugun/media/hero.webp", alt: "Beyaz örtülü yuvarlak masalarla hazırlanmış geniş ve aydınlık salon", sample: true },
        { src: "/_t/dugun/media/kina.webp", alt: "Kına için kırmızı tül, minderler ve bakır tepsiyle hazırlanmış köşe", sample: true }
      ]
    }
  ],
  sessions: [
    { id: "aksam", name: "Akşam", time: "19:00", minutes: 240 },
    { id: "ogle", name: "Öğleden sonra", time: "14:00", minutes: 240 }
  ],
  guests: { min: 20, max: 200, start: 100, perTable: 10 },

  items: [
    { id: "isteme", name: "Kız isteme", price: null, unit: "kişi başı" },
    { id: "soz", name: "Söz", price: null, unit: "kişi başı" },
    { id: "nisan", name: "Nişan", price: null, unit: "kişi başı" },
    { id: "kina", name: "Kına", price: null, unit: "kişi başı" },
    { id: "davet", name: "Başka bir davet", price: null, unit: "kişi başı" }
  ],
  wishes: ["Fotoğraf çekimi", "İkramlık", "DJ", "Süsleme"],

  included: [
    { name: "Fotoğraf çekimi", text: "Nişan ve söz fotoğraflarınızı ekibimiz çekiyor." },
    { name: "İkramlar", text: "Misafirlerinize ikramlıkları biz veriyoruz." },
    { name: "DJ", text: "Davetinizde müziği DJ çalıyor." },
    { name: "Süsleme", text: "Salonun düzeni ve dekorasyonuyla ekibimiz ilgileniyor." }
  ],

  faq: [
    { q: "Metroyla gelebilir miyiz?", a: "Evet, Mahmutbey metro çıkışındayız." },
    { q: "Ayrıca fotoğrafçı bulmamız gerekiyor mu?", a: "Gerekmiyor, çekimi ekibimiz yapabiliyor. Teklif isterken fotoğraf çekimini işaretleyin." },
    { q: "İsteme, söz ve nişanı aynı gün yapabilir miyiz?", a: "Evet, üçünü birlikte yapan müşterilerimiz oldu. Teklif isterken not olarak yazın." },
    { q: "Salonu görmeye ne zaman gelebiliriz?", a: "Hafta içi 14:00 ile 22:00, hafta sonu 12:00 ile 23:00 arasında. Yukarıdan gün ve saat seçmeniz yeterli." }
  ],

  reviews: [
    { who: "Furkan K.", text: "İsteme, söz ve nişan merasimimizi burada gerçekleştirdik. Fotoğraf çekiminden ikramlıklara, mekanın düzeninden dekorasyonuna kadar her detay gerçekten çok özenli ve kaliteliydi." },
    { who: "Emre A.", text: "Nişan için yeterli bir alan, oynama pisti genişti. Yiyecekleri çok taze, fotoğraf çekimleri çok profesyoneldi. Kınamı da burada yapmayı planlıyoruz." },
    { who: "Fatma I.", text: "31 Ekim'de nişanımızı Samtar Event'te yaptık. Çekim, salon, DJ, organizasyon, temizlik, ikramlar harikaydı. Hiçbir aksilik yaşamadık." },
    { who: "Remziye B.", text: "Özellikle DJ'deki Melek Naz Hanım'a ayrı bir parantez açmak istiyorum. Bir dediğimizi iki etmedi sağ olsun." }
  ],

  panel: {
    noun: "talep", dateLabel: "etkinlik tarihi", mode: "day", capacity: 1, holdNew: false,
    resourceLabel: "Salon",
    itemLabel: "Etkinlik", itemsTitle: "Etkinlikler ve kişi başı fiyatlar", itemsTab: "Fiyatlar",
    messages: {
      confirm: { label: "Tarih için ön rezervasyon", on: ["ok"], text: "Merhaba {ad}, {tarih} için ön rezervasyonunuzu aldık, tarihi sizin için ayırdık. Teklifi ve ayrıntıları konuşmak için size uygun bir saat yazar mısınız? {isletme}" },
      visit: { label: "Gezi randevusu", on: ["ok"], resources: ["gezi"], text: "Merhaba {ad}, salonu görmeniz için {tarih} saat {saat} randevunuzu onayladık. Gelemezseniz haber vermeniz yeterli. {isletme}" },
      decline: { label: "Başka tarih öner", on: ["off"], text: "Merhaba {ad}, {tarih} için salonumuz maalesef dolu. Size uyan başka tarihleri yazarsanız boş olup olmadığını hemen söyleyelim. {isletme}" },
      declineVisit: { label: "Başka saat öner", on: ["off"], resources: ["gezi"], text: "Merhaba {ad}, {tarih} saat {saat} salonu göstermek için uygun değiliz. Size uyan başka bir gün ve saat yazar mısınız? {isletme}" }
    },
    samples: [
      { name: "Selin A.", inDays: 0, time: "16:00", minutes: 30, resource: "gezi" },
      { name: "Hakan Y.", inDays: 1, time: "17:00", minutes: 30, resource: "gezi" },
      { name: "Merve K.", inDays: inWeeks(23, 6), time: "19:00", minutes: 240, resource: "salon-1", items: ["nisan"], status: "new", summary: [["Seans", "Akşam"], ["Kişi sayısı", "120 kişi, 12 masa"], ["İstekler", "Fotoğraf çekimi, İkramlık, DJ"]] },
      { name: "Ece T.", inDays: inWeeks(5, 7), resource: "salon-1", items: ["soz"], summary: [["Kişi sayısı", "60 kişi, 6 masa"]] },
      { name: "Gizem S.", inDays: inWeeks(14, 6), time: "19:00", minutes: 240, resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "110 kişi, 11 masa"]] },
      { name: "Onur B.", inDays: inWeeks(21, 7), resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "130 kişi, 13 masa"]] },
      { name: "Kübra E.", inDays: inWeeks(22, 5), time: "19:00", minutes: 240, resource: "salon-1", items: ["kina"], summary: [["Kişi sayısı", "90 kişi, 9 masa"]] },
      { name: "Tolga M.", inDays: inWeeks(22, 6), time: "14:00", minutes: 240, resource: "salon-1", items: ["isteme"], summary: [["Kişi sayısı", "40 kişi, 4 masa"]] },
      { name: "Aslı G.", inDays: inWeeks(24, 6), resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "140 kişi, 14 masa"]] },
      { name: "Nur P.", inDays: inWeeks(24, 7), time: "19:00", minutes: 240, resource: "salon-1", items: ["soz"], summary: [["Kişi sayısı", "70 kişi, 7 masa"]] },
      { name: "Emre V.", inDays: inWeeks(25, 7), resource: "salon-1", items: ["kina"], summary: [["Kişi sayısı", "100 kişi, 10 masa"]] }
    ]
  }
};

const sessionTimes = SITE.sessions.map(({ name, time, minutes }) => ({ label: name, time, minutes }));
const visitHours = [...new Set((SITE.hours || [[10, 19]]).filter(Boolean).flatMap(([open, close]) => Array.from({ length: Math.floor(close - open + .5) }, (_, i) => open + i)))].sort((a, b) => a - b);
SITE.panel.resources = [
  ...SITE.halls.map(({ id, name }) => ({ id, name, times: sessionTimes })),
  { id: "gezi", name: "Salon gezisi", times: visitHours.map(h => ({ time: `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`, minutes: 30 })) }
];
for (const key of ["confirm", "decline"]) SITE.panel.messages[key].resources = SITE.halls.map(h => h.id);
SITE.panel.samples = SITE.panel.samples.filter(s => SITE.panel.resources.some(r => r.id === s.resource));
