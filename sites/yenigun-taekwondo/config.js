const SITE = {
  business: {
    name: "Yenigün Taekwondo Spor Kulübü",
    shortName: "Yenigün Taekwondo",
    phone: "0533 425 13 69",
    whatsapp: "905334251369",
    address: "İçerenköy Mah. Uysal Sok. No:23/A, 34752 Ataşehir, İstanbul",
    mapsQuery: "Yenigün Taekwondo Spor Kulübü Ataşehir",
    mapsUrl: "https://maps.google.com/?cid=6783798963666929225",
    instagram: "",
    rating: 4.9,
    reviewCount: 70,
    ratingDate: "2 Ocak 2027"
  },

  hours: [[16, 21], [16, 21], [16, 21], [16, 21], null, [10.5, 21], [10.5, 19]],
  hoursText: "Pazartesiden perşembeye 16:00 – 21:00\nCumartesi 10:30 – 21:00\nPazar 10:30 – 19:00\nCuma kapalı",

  theme: { bg: "#FFFFFF", surface: "#E6ECF3", accent: "#1B5FB5", onAccent: "#FFFFFF", ink: "#101B2C" },

  images: {
    logo: "",

    hero: { src: "/_t/spor/media/cocuk.webp", alt: "Taekwondo dersinde antrenörün karşısında sıra olmuş, beyaz, sarı ve yeşil kuşaklı çocuklar", sample: true, wall: false },
    kids: { src: "assets/kusak.webp", alt: "Mavi minderde yan yana duran iki çocuğun sarı ve yeşil kuşakları", sample: true },
    branches: null,
    place: { src: "/_t/spor/media/salon.webp", alt: "Mavi minderli, kum torbalı boş antrenman salonu", sample: true }
  },

  copy: {
    hero: {
      title: "İçerenköy'de çocuğunuz için taekwondo",
      text: "Çocuğunuzun yaşını seçin, uyan günleri görün ve deneme dersi için yer ayırın."
    }
  },

  highlight: {
    title: "Okuldan sonra ve hafta sonu açığız",
    text: "Pazartesiden perşembeye 16:00'dan 21:00'e kadar, cumartesi ve pazar 10:30'dan itibaren açığız. Cuma günleri kapalıyız."
  },

  groups: [
    { id: "4-6", name: "4–6 yaş", child: true, from: 4, to: 6 },
    { id: "7-10", name: "7–10 yaş", child: true, from: 7, to: 10 },
    { id: "11-15", name: "11–15 yaş", child: true, from: 11, to: 15 },
    { id: "yetiskin", name: "Yetişkin" }
  ],

  branches: [
    { id: "taekwondo", name: "Taekwondo", text: "Tekme teknikleri, esneklik ve temel duruşlar çalışılır. Kuşak sistemiyle ilerlenir." }
  ],

    sampleProgram: true,
  items: [
    { id: "tkd-mini", branch: "taekwondo", groups: ["4-6"], minutes: 45, places: 3, price: null, when: [{ days: ["Sal", "Per"], time: "16:30" }, { days: ["Cmt"], time: "11:00" }] },
    { id: "tkd-cocuk", branch: "taekwondo", groups: ["7-10"], minutes: 60, places: 2, price: null, when: [{ days: ["Pzt", "Çar"], time: "17:00" }, { days: ["Cmt"], time: "12:00" }] },
    { id: "tkd-genc", branch: "taekwondo", groups: ["11-15"], minutes: 60, places: 3, price: null, when: [{ days: ["Pzt", "Çar"], time: "18:15" }, { days: ["Paz"], time: "12:00" }] },
    { id: "tkd-yetiskin", branch: "taekwondo", groups: ["yetiskin"], minutes: 60, places: 4, price: null, when: [{ days: ["Sal", "Per"], time: "19:45" }, { days: ["Paz"], time: "14:00" }] }
  ],

  kids: {
    branch: "taekwondo",
    title: "Çocuğunuz taekwondoya başlayacaksa",
    text: "Yeni başlayan öğrenci beyaz kuşak takar. Kuşak sınavına ne zaman gireceğine antrenörü karar verir.",

    belts: [
      { name: "Beyaz", colors: ["#FFFFFF"] },
      { name: "Sarı", colors: ["#F6C915"] },
      { name: "Sarı-yeşil", colors: ["#F6C915", "#1E8A4C"] },
      { name: "Yeşil", colors: ["#1E8A4C"] },
      { name: "Yeşil-mavi", colors: ["#1E8A4C", "#1F5FBF"] },
      { name: "Mavi", colors: ["#1F5FBF"] },
      { name: "Mavi-kırmızı", colors: ["#1F5FBF", "#C9252D"] },
      { name: "Kırmızı", colors: ["#C9252D"] },
      { name: "Kırmızı-siyah", colors: ["#C9252D", "#17181A"] },
      { name: "Siyah", colors: ["#17181A"] }
    ]
  },

  faq: [
    { q: "İlk derse ne getireyim?", a: "Rahat bir eşofman ve tişörtle gelin, yanınıza su alın." },
    { q: "Yer ayırırken ödeme alınıyor mu?", a: "Hayır. Buradan yalnızca deneme dersi için yer ayırırsınız." },
    { q: "Kayıt olurken hangi belgeler gerekir?", a: "Tüm üyeler için sağlık raporu, 18 yaşından küçükler için ayrıca veli izni gerekir." },
    { q: "Üyeliği dondurabilir veya iptal edebilir miyim?", a: "Dondurma ve iptal koşulları sözleşmede yazılıdır. Sorularınızı kayıttan önce yanıtlarız." }
  ],

  panel: {
    noun: "deneme dersi", mode: "time",
    resourceLabel: "Ders",
    itemLabel: "Ders", itemsTitle: "Gruplar ve aylık ücretler", itemsTab: "Ücretler",
    rowFields: ["Kim için", "Yaş"],
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, {tarih} saat {saat} için {hizmet} deneme dersinde yeriniz ayrıldı. Rahat bir eşofman, tişört ve su yeterli. Adres: {adres}. {isletme}" },
      remind: { label: "Hatırlatma", text: "Merhaba {ad}, deneme dersinizi hatırlatmak isteriz: {tarih} saat {saat}, {hizmet}. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}" },
      decline: { label: "Başka gün öner", text: "Merhaba {ad}, {tarih} saat {saat} için {hizmet} dersinde deneme yeri kalmadı. Size uyan başka bir günü yazarsanız yer ayıralım. {isletme}" },
      after: { label: "Deneme dersinden sonra", on: ["done"], text: "Merhaba {ad}, {tarih} günkü deneme dersini nasıl buldunuz? Devam etmek isterseniz kayıt için gerekenleri yazalım. {isletme}" },
      back: { label: "Ara verenlere", on: ["done"], text: "Merhaba {ad}, bir süredir derslerde göremedik. Dönmek isterseniz yazın, {hizmet} dersinde yerinizi ayıralım. {isletme}" },
      fee: { label: "Aidat hatırlatma", text: "Merhaba {ad}, {hizmet} dersleri için aylık aidat zamanı geldi. Sorunuz varsa bu mesaja yazabilirsiniz. {isletme}" }
    },

    recall: {
      title: "Aidat zamanı gelenler",
      hint: "Aidat günü gelen üyeler. Dokunun, mesajı gönderin.",
      message: "fee", every: 30, early: 0, start: "Üye oldu"
    },

    samples: [
      { class: "tkd-cocuk", inDays: 1, name: "Neslihan A.", summary: [["Kim için", "Çocuğu"], ["Yaş", "8 yaşında"]] },
      { class: "tkd-cocuk", inDays: 1, name: "Erdem K.", summary: [["Kim için", "Çocuğu"], ["Yaş", "9 yaşında"]] },
      { class: "tkd-mini", inDays: 1, name: "Sibel Y.", status: "new", summary: [["Kim için", "Çocuğu"], ["Yaş", "5 yaşında"]] },
      { class: "tkd-yetiskin", inDays: 1, name: "Taner D.", summary: [["Kim için", "Kendisi"]] },
      { class: "tkd-genc", inDays: 2, name: "Hülya B.", summary: [["Kim için", "Çocuğu"], ["Yaş", "12 yaşında"]] },
      { class: "tkd-genc", inDays: -34, dueInDays: -2, name: "Okan Ç.", status: "done", summary: [["Kim için", "Çocuğu"], ["Yaş", "13 yaşında"]] },
      { class: "tkd-yetiskin", inDays: -32, dueInDays: 0, name: "Burcu E.", status: "done", summary: [["Kim için", "Kendisi"]] }
    ]
  },

    reviews: []
};

{
  const DAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  const nameOf = (list, id) => list.find(x => x.id === id)?.name || "";
  const lower = s => s === s.toLocaleUpperCase("tr") ? s : s.toLocaleLowerCase("tr");
  for (const it of SITE.items) {
    it.group = nameOf(SITE.branches, it.branch);
    it.spoken ??= `${it.groups.map(id => lower(nameOf(SITE.groups, id))).join(" ve ")} ${lower(it.group)}`;
    it.name = it.spoken.charAt(0).toLocaleUpperCase("tr") + it.spoken.slice(1);
    it.unit = "aylık";
  }
  SITE.panel.resources = SITE.items.map(it => ({ id: it.id, name: it.spoken, capacity: it.places, times: it.when.map(w => ({ time: w.time, minutes: it.minutes })) }));
  const lessonFrom = (it, inDays) => {
    for (let i = inDays; i < inDays + 7; i++) {
      const day = new Date();
      day.setDate(day.getDate() + i);
      const n = (day.getDay() + 6) % 7;
      const hit = SITE.hours?.[n] !== null && it.when.find(w => w.days.includes(DAYS[n]));
      if (hit) return { inDays: i, time: hit.time };
    }
  };
  SITE.panel.samples = SITE.panel.samples.flatMap(({ class: id, inDays, ...sample }) => {
    const it = SITE.items.find(x => x.id === id);
    const lesson = it && lessonFrom(it, inDays);
    return lesson ? [{ ...sample, ...lesson, minutes: it.minutes, resource: id }] : [];
  });
}
