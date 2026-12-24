/* Annotated example: BÇ Performans Spor Kulübü, Büyükçekmece, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "BÇ Performans Spor Kulübü",   // the listing adds "Taekwondo / Boks / Kickboks / Muaytahai"; keep only the real name
    shortName: "BÇ Performans",
    phone: "0542 520 39 39",
    whatsapp: "905425203939",
    address: "Yıldırım Beyazıt Cd. No:32, Mimar Sinan Merkez, 34535 Büyükçekmece, İstanbul",
    mapsQuery: "BÇ Performans Spor Kulübü Büyükçekmece",
    mapsUrl: "https://maps.google.com/?cid=4428467207637251525",   // optional; without it a search link is built from mapsQuery
    instagram: "",
    rating: 4.8,
    reviewCount: 118,
    ratingDate: "24 Aralık 2026"         // the day rating and count were read from Google, shown beside them
  },

  // Monday first, 12.5 = 12:30, null = closed. Lessons on a closed day are left out of the program.
  hours: [[12, 22.5], [12, 22.5], [12, 22.5], [12.5, 22.5], [12.5, 22.5], [12.5, 22.5], null],
  hoursText: "Pazartesiden çarşambaya 12:00 – 22:30\nPerşembeden cumartesiye 12:30 – 22:30\nPazar kapalı",

  theme: { bg: "#FFFFFF", surface: "#E6EAE1", accent: "#D4F03C", onAccent: "#11140E", ink: "#11140E" },

  images: {
    logo: "",
    // wall: true puts the heading straight on the photo. Only for a photo with a bright, empty wall on the left (hero) and on top (heroTall).
    hero: { src: "/_t/spor/media/hero.webp", alt: "Antrenör lapa tutuyor, eldivenli sporcu yumruk çalışıyor", sample: true, wall: true },
    heroTall: { src: "/_t/spor/media/hero-m.webp", alt: "Antrenör lapa tutuyor, eldivenli sporcu yumruk çalışıyor", sample: true, wall: true },
    kids: { src: "/_t/spor/media/cocuk.webp", alt: "Taekwondo dersinde antrenörün karşısında sıra olmuş, beyaz, sarı ve yeşil kuşaklı çocuklar", sample: true },
    branches: { src: "/_t/spor/media/boks.webp", alt: "Bankta oturan sporcu eline boks bandajı sarıyor", sample: true },
    place: { src: "/_t/spor/media/salon.webp", alt: "Mavi minderli, kum torbalı boş antrenman salonu", sample: true }
  },

  copy: {
    hero: {
      title: "Büyükçekmece'de {branslar}",   // {branslar} becomes the branches that are switched on: "taekwondo, boks, kick boks ve muay thai"
      text: "Size veya çocuğunuza uyan dersi bulun, deneme dersi için yer ayırın."
    }
  },

  // One band after the program: a known fact that answers a frequent question. null hides it.
  highlight: {
    title: "Akşam 22:30'a kadar açığız",
    text: "İşten veya okuldan sonra gelebilirsiniz. Pazar günleri kapalıyız."
  },

  // The answers to "Kim için?". child: true makes the form ask the child's age (from – to) instead of booking for the visitor.
  groups: [
    { id: "4-6", name: "4–6 yaş", child: true, from: 4, to: 6 },
    { id: "7-10", name: "7–10 yaş", child: true, from: 7, to: 10 },
    { id: "11-15", name: "11–15 yaş", child: true, from: 11, to: 15 },
    { id: "yetiskin", name: "Yetişkin" }
  ],

  // Branches: the second question and the section "Derslerde ne çalışılıyor?". Optional coach: "Ad Soyad", only a name and grade the owner has given, never one read in a review.
  branches: [
    { id: "taekwondo", name: "Taekwondo", text: "Tekme teknikleri, esneklik ve temel duruşlar çalışılır. Kuşak sistemi bu branştadır." },
    { id: "boks", name: "Boks", text: "Yumruk teknikleri ve ayak hareketleri çalışılır. Torba ve lapa kullanılır." },
    { id: "kickboks", name: "Kick boks", text: "Yumruk ve tekme aynı derste çalışılır, eşli lapa çalışması yapılır." },
    { id: "muaythai", name: "Muay thai", text: "Yumruk ve tekmeye diz ve dirsek teknikleri eklenir." }
  ],

  /* The weekly program. One entry = one group of students: branch + groups (ids from above), when = its weekly lessons,
     places = trial places per lesson, price = monthly fee in TL. The owner edits fees in the panel and can switch a group off there.
     Messages call a group "7–10 yaş taekwondo". spoken: "kadınlara özel boks" replaces that wording for one group.
     sampleProgram: true shows "Örnek program" under the heading. Set it to false only when days and hours come from the owner. */
  sampleProgram: true,
  items: [
    { id: "tkd-mini", branch: "taekwondo", groups: ["4-6"], minutes: 45, places: 3, price: null, when: [{ days: ["Sal", "Per"], time: "17:00" }, { days: ["Cmt"], time: "13:00" }] },
    { id: "tkd-cocuk", branch: "taekwondo", groups: ["7-10"], minutes: 60, places: 2, price: null, when: [{ days: ["Pzt", "Çar", "Cum"], time: "17:00" }] },
    { id: "tkd-genc", branch: "taekwondo", groups: ["11-15"], minutes: 60, places: 3, price: null, when: [{ days: ["Pzt", "Çar", "Cum"], time: "18:15" }] },
    { id: "tkd-yetiskin", branch: "taekwondo", groups: ["yetiskin"], minutes: 60, places: 4, price: null, when: [{ days: ["Cmt"], time: "17:00" }] },
    { id: "boks-genc", branch: "boks", groups: ["11-15"], minutes: 60, places: 3, price: null, when: [{ days: ["Sal", "Per"], time: "19:15" }] },
    { id: "boks-yetiskin", branch: "boks", groups: ["yetiskin"], minutes: 75, places: 3, price: null, when: [{ days: ["Sal", "Per"], time: "20:30" }, { days: ["Cmt"], time: "15:30" }] },
    { id: "kb-genc", branch: "kickboks", groups: ["11-15"], minutes: 60, places: 3, price: null, when: [{ days: ["Sal", "Per"], time: "18:00" }, { days: ["Cmt"], time: "14:00" }] },
    { id: "kb-yetiskin", branch: "kickboks", groups: ["yetiskin"], minutes: 75, places: 3, price: null, when: [{ days: ["Pzt", "Çar", "Cum"], time: "19:30" }] },
    { id: "mt-yetiskin", branch: "muaythai", groups: ["yetiskin"], minutes: 75, places: 2, price: null, when: [{ days: ["Pzt", "Çar", "Cum"], time: "21:00" }] }
  ],

  // Photo and belt order for parents. null hides the section. It also hides when that branch has no lessons for children.
  kids: {
    branch: "taekwondo",
    title: "Çocuğunuz taekwondoya başlayacaksa",
    text: "Yeni başlayan öğrenci beyaz kuşak takar. Kuşak sınavına ne zaman gireceğine antrenörü karar verir.",
    // Low to high. Two colours = a belt with a coloured stripe. Let the owner confirm the order. [] hides the list.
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

  // Only answers that are certain or follow from the regulations (see TEMPLATE.md). [] hides the section.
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
    // Only members: the owner presses "Üye oldu" on a record, 30 days later it is listed here, "Haber verdim" brings it back every 30 days.
    recall: {
      title: "Aidat zamanı gelenler",
      hint: "Aidat günü gelen üyeler. Dokunun, mesajı gönderin.",
      message: "fee", every: 30, early: 0, start: "Üye oldu"
    },
    // class: an id from items. The date moves to the next day on which that class takes place, so the samples always fit the program.
    // dueInDays marks a member: the day the fee is due, 0 or less puts the record on the fee list.
    samples: [
      { class: "tkd-cocuk", inDays: 1, name: "Zeynep A.", summary: [["Kim için", "Çocuğu"], ["Yaş", "8 yaşında"]] },
      { class: "tkd-cocuk", inDays: 1, name: "Murat K.", summary: [["Kim için", "Çocuğu"], ["Yaş", "9 yaşında"]] },
      { class: "kb-yetiskin", inDays: 1, name: "Kerem T.", summary: [["Kim için", "Kendisi"]] },
      { class: "tkd-mini", inDays: 1, name: "Elif Y.", status: "new", summary: [["Kim için", "Çocuğu"], ["Yaş", "5 yaşında"]] },
      { class: "boks-yetiskin", inDays: 2, name: "Selin D.", summary: [["Kim için", "Kendisi"]] },
      { class: "tkd-genc", inDays: 3, name: "Hülya B.", summary: [["Kim için", "Çocuğu"], ["Yaş", "12 yaşında"]] },
      { class: "mt-yetiskin", inDays: 3, name: "Onur S.", status: "new", summary: [["Kim için", "Kendisi"]] },
      { class: "tkd-genc", inDays: -34, dueInDays: -2, name: "Okan Ç.", status: "done", summary: [["Kim için", "Çocuğu"], ["Yaş", "13 yaşında"]] },
      { class: "kb-yetiskin", inDays: -32, dueInDays: 0, name: "Burcu E.", status: "done", summary: [["Kim için", "Kendisi"]] }
    ]
  },

  /* Off by default: since 1 August 2026 only reviews with a verified purchase may be used in advertising, and Google does not verify purchases.
     The page then shows rating, count, date and a link to Google. If the owner has cleared quotes: { who: "Ad S.", text: "…" }. */
  reviews: []
};

/* Derived, do not edit: names like "7–10 yaş taekwondo", every group as a resource of the panel, and sample bookings moved to a day on which their class takes place. */
{
  const DAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  const nameOf = (list, id) => list.find(x => x.id === id)?.name || "";
  const lower = s => s === s.toLocaleUpperCase("tr") ? s : s.toLocaleLowerCase("tr");   // MMA keeps its capitals
  for (const it of SITE.items) {
    it.group = nameOf(SITE.branches, it.branch);   // heading in the panel's fee list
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
