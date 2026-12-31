const inWeeks = (week, weekday) => week * 7 + weekday - ((new Date().getDay() + 6) % 7 + 1);

const SITE = {
  business: {
    name: "Laura Davet",
    shortName: "Laura Davet",
    phone: "0553 569 81 74",
    whatsapp: "905535698174",
    address: "Doğu Mahallesi, Lokman Hekim Cd. No:1/1, Pendik / İstanbul",
    mapsQuery: "Laura Davet Pendik",
    instagram: "lauradavet_",
    rating: 4.5,
    reviewCount: 140
  },
  hours: [[11, 20], [11, 20], [11, 20], [11, 20], [11, 20], [11, 20], [12, 20]],
  hoursText: "Pazartesiden cumartesiye 11:00 – 20:00, pazar 12:00 – 20:00",
  theme: { bg: "#FEFBFD", surface: "#F6EAF1", accent: "#561B42", onAccent: "#FFFFFF", ink: "#25121E" },

  images: {
    logo: null,
    hero: { src: "/_t/dugun/media/masa.webp", alt: "Beyaz örtülü yuvarlak masada tabaklar, bardaklar ve çiçek", sample: true, focus: "50% 62%" },
    included: { src: "/_t/dugun/media/hero.webp", alt: "Beyaz örtülü yuvarlak masalarla hazırlanmış geniş ve aydınlık salon", sample: true },
    visit: null
  },

  copy: {
    hero: {
      title: "Nişan tarihinizi erkenden sorun",
      text: "Pendik'te, Doğu Mahallesi'ndeyiz. Ayı seçin, boş günleri görün, tarihinizi yazın."
    },
    halls: { title: "Nişanınızı burada yapın", text: "", nav: "Salon", label: "Salon" },
    plan: {
      title: "Nişanınıza kaç masa gerekir?",
      text: "Kişi sayısını değiştirin, masalar pistin çevresine yerleşsin. Her masa 10 kişilik.",
      note: "Şema örnektir. Kesin yerleşimi ve salonun kaç kişi aldığını sizinle görüşürken netleştiririz."
    },
    request: { title: "Teklif isteyin", text: "Nişan tarihinizi ve yaklaşık kişi sayısını yazın, size teklifle dönelim." },
    visit: { title: "Karar vermeden önce uğrayın", text: "Gün ve saat seçin, salonu gezdirelim, aklınızdakileri konuşalım." },
    included: { title: "Hazırlıkta size kim yardım ediyor" },
    directions: ""
  },

  halls: [
    {
      id: "salon-1", name: "Salon", capacity: null, use: ["nisan", "dogumgunu", "davet"], plan: "orta",
      text: "Ayı seçin, akşam ve öğleden sonra için boş yer var mı görün.",
      images: [
        { src: "/_t/dugun/media/gelin-masasi.webp", alt: "Beyaz çiçeklerle süslenmiş gelin ve damat masası", sample: true }
      ]
    }
  ],
  sessions: [
    { id: "aksam", name: "Akşam", time: "19:00", minutes: 300 },
    { id: "ogle", name: "Öğleden sonra", time: "13:00", minutes: 240 }
  ],
  guests: { min: 30, max: 300, start: 100, perTable: 10 },

  items: [
    { id: "nisan", name: "Nişan", price: null, unit: "kişi başı" },
    { id: "dogumgunu", name: "Doğum günü", price: null, unit: "kişi başı" },
    { id: "davet", name: "Başka bir davet", price: null, unit: "kişi başı" }
  ],
  wishes: ["İkramlık", "Fotoğraf çekimi"],

  included: [
    { name: "Sinem Hanım", text: "Nişanın ayrıntılarıyla tek tek ilgileniyor, hazırlıkta sizi yönlendiriyor." },
    { name: "Mutfak ekibi", text: "Misafirlerinize verilecek ikramlıklarla ilgileniyor." },
    { name: "Salon çalışanları", text: "Davet sırasında isteklerinizi onlara söyleyebilirsiniz." }
  ],

  faq: [
    { q: "Nişan için ne kadar önce yer ayırtmalıyız?", a: "Belli bir süre yok. Nişanı için 3 ay önce yer ayırtan oldu, tarihiniz belliyse şimdiden sorun." },
    { q: "Salonu görmeye ne zaman gelebiliriz?", a: "Pazartesiden cumartesiye 11:00 ile 20:00 arasında, pazar günü 12:00'den sonra. Yukarıdan gün ve saat seçmeniz yeterli." },
    { q: "Nişan dışında davet yapılıyor mu?", a: "Evet, doğum günü de yapılıyor. Teklif isterken etkinliği seçin." }
  ],

  reviews: [
    { who: "Mehtap D.", text: "Nişanımız için tam 3 ay öncesinden yer ayırttık çünkü kesinlikle burada yapmak istiyorduk. Sinem Hanım çok ilgiliydi, fotoğraflarımız beklediğimizden güzel, mekan şık." },
    { who: "Buse B.", text: "Nişanım için tercih ettiğim bu güzel salondan gerçekten çok memnun kaldım. Sinem Hanım her detayla tek tek ilgilendi, bizi hiç strese sokmadan çok güzel bir şekilde yönlendirdi." },
    { who: "Duygu A.", text: "Nişan davetim için Sinem Hanım çok yardımcı oldu. İkramlıklar, mekan, atmosfer şahaneydi." },
    { who: "Melike K.", text: "Kızımın doğum günü organizasyonunu gerçekleştirdik ve her şey tam istediğimiz gibiydi." }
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
      { name: "Merve K.", inDays: inWeeks(23, 6), time: "19:00", minutes: 300, resource: "salon-1", items: ["nisan"], status: "new", summary: [["Seans", "Akşam"], ["Kişi sayısı", "120 kişi, 12 masa"], ["İstekler", "İkramlık, Süsleme"]] },
      { name: "Ece T.", inDays: inWeeks(7, 7), resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "90 kişi, 9 masa"]] },
      { name: "Gizem S.", inDays: inWeeks(15, 6), time: "19:00", minutes: 300, resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "110 kişi, 11 masa"]] },
      { name: "Onur B.", inDays: inWeeks(22, 5), time: "19:00", minutes: 300, resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "80 kişi, 8 masa"]] },
      { name: "Kübra E.", inDays: inWeeks(22, 6), resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "130 kişi, 13 masa"]] },
      { name: "Tolga M.", inDays: inWeeks(24, 6), resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "100 kişi, 10 masa"]] },
      { name: "Derya A.", inDays: inWeeks(24, 7), time: "19:00", minutes: 300, resource: "salon-1", items: ["dogumgunu"], summary: [["Kişi sayısı", "50 kişi, 5 masa"]] },
      { name: "Aslı G.", inDays: inWeeks(25, 7), resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "140 kişi, 14 masa"]] },
      { name: "Emre V.", inDays: inWeeks(26, 5), time: "19:00", minutes: 300, resource: "salon-1", items: ["nisan"], summary: [["Kişi sayısı", "90 kişi, 9 masa"]] }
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
