const inWeeks = (week, weekday) => week * 7 + weekday - ((new Date().getDay() + 6) % 7 + 1);

const SITE = {
  business: {
    name: "Koç Event Home",
    shortName: "Koç Event Home",
    phone: "0505 977 61 65",
    whatsapp: "905059776165",
    address: "Sülüntepe Mahallesi, Yayla Sk. No:17, 34909 Pendik / İstanbul",
    mapsQuery: "Koç Event Home Pendik",
    instagram: "",
    rating: 4.8,
    reviewCount: 230
  },
  hours: null,
  hoursText: "",
  theme: { bg: "#FEFCFB", surface: "#F6ECE8", accent: "#64291A", onAccent: "#FFFFFF", ink: "#26150F" },

  images: {
    logo: null,
    hero: { src: "/_t/dugun/media/hero.webp", alt: "Beyaz örtülü yuvarlak masalarla hazırlanmış geniş ve aydınlık salon", sample: true, focus: "50% 70%" },
    included: { src: "/_t/dugun/media/masa.webp", alt: "Beyaz örtülü yuvarlak masada tabaklar, bardaklar ve çiçek", sample: true },
    visit: null
  },

  copy: {
    hero: {
      title: "Kolonsuz salonumuzu gelip görün",
      text: "Sülüntepe'de söz, nişan ve kına için geniş bir salon. Ayı seçin, boş günleri görün."
    },
    halls: { title: "Kolonsuz salon, kare oyun alanı", text: "Kolon olmadığı için oyun alanı salonun içinden rahat görülür.", nav: "Salon", label: "Salon" },
    plan: {
      title: "Kaç masa kurulacağını görün",
      text: "Kişi sayısını değiştirin, masalar pistin çevresine yerleşsin. Her masa 10 kişilik.",
      note: "Şema örnektir. Kesin yerleşimi ve salonun kaç kişi aldığını sizinle görüşürken netleştiririz."
    },
    request: { title: "Teklif isteyin", text: "Tarihinizi, kişi sayınızı ve isteklerinizi yazın, size teklifle dönelim." },
    visit: { title: "Salonu görmeye gelin", text: "Gün ve saat seçin, salonu ve oyun alanını yerinde gösterelim." },
    included: { title: "Davetiniz için neler isteyebilirsiniz" },
    directions: ""
  },

  halls: [
    {
      id: "salon-1", name: "Salon", capacity: null, use: ["nisan", "kina", "icazet", "davet"], plan: "on",
      text: "Söz, nişan, kına ve icazet töreni için kullanılıyor. İçeride süslü köşeler de var.",
      images: [
        { src: "/_t/dugun/media/gelin-masasi.webp", alt: "Beyaz çiçeklerle süslenmiş gelin ve damat masası", sample: true },
        { src: "/_t/dugun/media/kina.webp", alt: "Kına için kırmızı tül, minderler ve bakır tepsiyle hazırlanmış köşe", sample: true }
      ]
    }
  ],
  sessions: [
    { id: "aksam", name: "Akşam", time: "19:00", minutes: 300 },
    { id: "ogle", name: "Öğleden sonra", time: "13:00", minutes: 240 }
  ],
  guests: { min: 30, max: 400, start: 150, perTable: 10 },

  items: [
    { id: "nisan", name: "Söz ve nişan", price: null, unit: "kişi başı" },
    { id: "kina", name: "Kına", price: null, unit: "kişi başı" },
    { id: "icazet", name: "İcazet töreni", price: null, unit: "kişi başı" },
    { id: "davet", name: "Başka bir davet", price: null, unit: "kişi başı" }
  ],
  wishes: ["İkramlık", "Çay servisi", "DJ", "Fotoğrafçı", "Dans provası"],

  included: [
    { name: "Dans provası", text: "Kınadan önce dans provasına gelenler oldu, gününü birlikte belirleriz." },
    { name: "Kare oyun alanı", text: "Oyunları izlemek ve videoya çekmek kolay oluyor." },
    { name: "Çay servisi", text: "Misafirlere ikramlıkların yanında çay da veriliyor." },
    { name: "DJ", text: "Müziği DJ çalıyor, listeyi siz hazırlıyorsunuz." },
    { name: "Gülsen Hanım", text: "Davetin planını baştan sona sizinle birlikte yapıyor." }
  ],

  faq: [
    { q: "Salonda kolon var mı?", a: "Hayır, salon kolonsuz." },
    { q: "Davetten önce prova yapabilir miyiz?", a: "Kına için dans provasına gelenler oldu. Teklif isterken dans provasını işaretleyin, gününü birlikte belirleyelim." },
    { q: "Müzik listesini kim hazırlıyor?", a: "İstediğiniz şarkıları siz seçiyorsunuz. Listeyi davetten önce tamamlamanız iyi olur." }
  ],

  reviews: [
    { who: "Gizem K.", text: "Geniş salonu ve oyun alanının kare olması özel anlarımızın izlenmesi ve videoya çekilmesi açısından kolaylık oluşturdu. Perşembe günü kız arkadaşlarımla beraber dans provasına gitme imkanı da sağladılar." },
    { who: "Hatun A.", text: "Kızımın hafızlık icazet töreni için mekan arayışımın isabetli tercihi. Gerçekten her anlamda memnun kaldım. Mekan geniş, ferah, kolon olmadığı için görüş alanı çok net." },
    { who: "Şeyma T.", text: "Baştan sona kadar hep yanımızda olan güler yüzlü, sabırlı Gülsen Hanım'a çok teşekkür ederiz. Çay servisi bile vardı, hiç karşılaşmamıştım başka bir yerde." },
    { who: "Sevval A.", text: "Söz nişan organizasyonumuzu gerçekleştirdik. İkramlıklar çok lezzetli ve yeterli. Gülsen Hanım organizasyon planlamasının her sürecinde yanımızda oldu." }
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
      { name: "Selin A.", inDays: 0, time: "14:00", minutes: 30, resource: "gezi" },
      { name: "Hakan Y.", inDays: 1, time: "17:00", minutes: 30, resource: "gezi" },
      { name: "Merve K.", inDays: inWeeks(24, 7), time: "19:00", minutes: 300, resource: "salon-1", items: ["nisan"], status: "new", summary: [["Seans", "Akşam"], ["Kişi sayısı", "180 kişi, 18 masa"], ["İstekler", "İkramlık, Çay servisi, DJ"]] },
      { name: "Ece T.", inDays: inWeeks(5, 6), resource: "salon-1", items: ["kina"], summary: [["Kişi sayısı", "100 kişi, 10 masa"]] },
      { name: "Gizem S.", inDays: inWeeks(16, 6), time: "19:00", minutes: 300, resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "140 kişi, 14 masa"]] },
      { name: "Onur B.", inDays: inWeeks(22, 7), resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "160 kişi, 16 masa"]] },
      { name: "Kübra E.", inDays: inWeeks(23, 6), resource: "salon-1", items: ["kina"], summary: [["Kişi sayısı", "120 kişi, 12 masa"]] },
      { name: "Zehra M.", inDays: inWeeks(24, 5), time: "19:00", minutes: 300, resource: "salon-1", items: ["icazet"], summary: [["Kişi sayısı", "150 kişi, 15 masa"]] },
      { name: "Aslı G.", inDays: inWeeks(25, 6), time: "19:00", minutes: 300, resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "130 kişi, 13 masa"]] },
      { name: "Emre V.", inDays: inWeeks(26, 7), resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "170 kişi, 17 masa"]] }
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
