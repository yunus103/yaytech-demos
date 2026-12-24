const SITE = {
  business: {
    name: "Elif Cansu Şahin Güzellik Salonu",
    shortName: "Elif Cansu Şahin",
    kind: "Güzellik Salonu",
    phone: "0533 247 64 62",
    whatsapp: "905332476462",
    address: "Adnan Kahveci, Karan Sk. No:4/1, 34000 Beylikdüzü / İstanbul",
    mapsQuery: "Elif Cansu Şahin Güzellik Salonu Beylikdüzü",
    mapsUrl: "https://maps.google.com/?cid=5293866879717484008",
    instagram: "",
    rating: 5,
    reviewCount: 124,
    ratingDate: "24 Aralık 2026"
  },

  hours: [null, [10, 20], [10, 20], [10, 20], [10, 20], [10, 20], [10, 20]],
  hoursText: "Salıdan pazara 10:00 – 20:00, pazartesi kapalı",

  theme: { bg: "#FFFFFF", surface: "#F1EEF8", accent: "#46205C", onAccent: "#FFFFFF", ink: "#221427" },

  images: {
    logo: "",
    place: { src: "/_t/guzellik/media/oda.webp", alt: "Beyaz örtülü yatak ve bakım arabası olan aydınlık bir uygulama odası", sample: true }
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde lazer epilasyon, cilt\u00a0bakımı ve tırnak",
      text: "İşlemi ve başlama gününü seçin, bütün seansların tarihini görün."
    }
  },

  highlight: {
    item: "lazer",
    title: "Erkekler için ayrı bölüm var",
    text: "Lazer epilasyonda erkek misafirlerimizi ayrı bölümde alıyoruz."
  },

  groups: [
    { name: "Lazer epilasyon", tab: "Lazer", image: { src: "/_t/guzellik/media/lazer.webp", alt: "Eldivenli bir uzman, bacağa lazer epilasyon başlığı uyguluyor", sample: true } },
    { name: "Cilt bakımı", tab: "Cilt bakımı", image: { src: "/_t/guzellik/media/hero-m.webp", wide: "/_t/guzellik/media/hero.webp", alt: "Uzanan bir kadının yüzüne fırçayla beyaz maske sürülüyor", sample: true } },
    { name: "Kaş ve kirpik", tab: "Kaş", image: { src: "/_t/guzellik/media/kas.webp", alt: "Cımbızla kaş alınıyor", sample: true } },
    { name: "Tırnak", tab: "Tırnak", image: { src: "/_t/guzellik/media/tirnak.webp", alt: "Tırnak lambasının yanında manikür yapılıyor", sample: true } }
  ],

  audience: [{ id: "kadin", name: "Kadın" }, { id: "erkek", name: "Erkek" }],

  items: [
    { id: "lazer", group: "Lazer epilasyon", name: "Lazer epilasyon", unit: "bölgelere göre", minutes: 30, sessions: 6, everyDays: 28, repeatDays: 28, price: null, summer: true, room: "lazer",
      info: "Genellikle 6 ila 8 seans, 4 ila 6 hafta arayla planlanır. Seans sayısı bölgeye, tüy yapısına ve kişiye göre değişir, ilk görüşmede netleşir." },

    { id: "dudak", of: "lazer", area: "Yüz", group: "Lazer bölgeleri, yüz", name: "Üst dudak", minutes: 10, price: null, for: "kadin" },
    { id: "cene", of: "lazer", area: "Yüz", group: "Lazer bölgeleri, yüz", name: "Çene", minutes: 10, price: null, for: "kadin" },
    { id: "yanak", of: "lazer", area: "Yüz", group: "Lazer bölgeleri, yüz", name: "Yanak üstü", minutes: 10, price: null, for: "erkek" },
    { id: "ense", of: "lazer", area: "Yüz", group: "Lazer bölgeleri, yüz", name: "Ense", minutes: 10, price: null },
    { id: "yuz", of: "lazer", area: "Yüz", group: "Lazer bölgeleri, yüz", name: "Tüm yüz", parts: ["dudak", "cene", "yanak"], minutes: 20, price: null, for: "kadin" },

    { id: "koltukalti", of: "lazer", area: "Üst beden", group: "Lazer bölgeleri, üst beden", name: "Koltuk altı", minutes: 10, price: null },
    { id: "kol", of: "lazer", area: "Üst beden", group: "Lazer bölgeleri, üst beden", name: "Kol", minutes: 25, price: null },
    { id: "karin", of: "lazer", area: "Üst beden", group: "Lazer bölgeleri, üst beden", name: "Karın", minutes: 15, price: null },
    { id: "gogus", of: "lazer", area: "Üst beden", group: "Lazer bölgeleri, üst beden", name: "Göğüs", minutes: 20, price: null, for: "erkek" },
    { id: "sirt", of: "lazer", area: "Üst beden", group: "Lazer bölgeleri, üst beden", name: "Sırt", minutes: 30, price: null },

    { id: "bikini", of: "lazer", area: "Alt beden", group: "Lazer bölgeleri, alt beden", name: "Bikini bölgesi", minutes: 20, price: null, for: "kadin" },
    { id: "yarimbacak", of: "lazer", area: "Alt beden", group: "Lazer bölgeleri, alt beden", name: "Yarım bacak", minutes: 25, price: null },
    { id: "tumbacak", of: "lazer", area: "Alt beden", group: "Lazer bölgeleri, alt beden", name: "Tüm bacak", parts: ["yarimbacak"], minutes: 45, price: null },

    { id: "cilt", group: "Cilt bakımı", name: "Cilt bakımı", minutes: 60, sessions: 1, everyDays: 28, repeatDays: 28, price: null, room: "bakim",
      info: "Cilt bakımı çoğunlukla ayda bir önerilir." },

    { id: "kas", group: "Kaş ve kirpik", name: "Kaş alımı", minutes: 20, sessions: 1, everyDays: 21, repeatDays: 21, price: null, room: "bakim" },
    { id: "laminasyon", group: "Kaş ve kirpik", name: "Kaş laminasyonu", minutes: 45, sessions: 1, everyDays: 42, repeatDays: 42, price: null, room: "bakim",
      info: "Etkisi genellikle 6 ila 8 hafta sürer." },
    { id: "kirpik", group: "Kaş ve kirpik", name: "Kirpik lifting", minutes: 60, sessions: 1, everyDays: 49, repeatDays: 49, price: null, room: "bakim",
      info: "Etkisi genellikle 6 ila 8 hafta sürer." },

    { id: "manikur", group: "Tırnak", name: "Manikür", minutes: 40, sessions: 1, everyDays: 21, repeatDays: 21, price: null, room: "tirnak" },
    { id: "pedikur", group: "Tırnak", name: "Pedikür", minutes: 50, sessions: 1, everyDays: 28, repeatDays: 28, price: null, room: "tirnak" },
    { id: "oje", group: "Tırnak", name: "Kalıcı oje", minutes: 45, sessions: 1, everyDays: 21, repeatDays: 21, price: null, room: "tirnak" }
  ],

  prep: {
    item: "lazer",
    title: "Lazer seansından önce ve sonra",

    wait: { days: 30, text: "Son bir ayda ağda, cımbız veya epilatör kullandıysanız {gün} veya sonrasını seçin." },
    text: "Lazerde tüylerde belirgin ve uzun süreli azalma hedeflenir, sonuç kişiye göre değişir.",
    steps: [
      { when: "1 ay önce", text: "Ağda, cımbız ve epilatör kullanmayı bırakın." },
      { when: "15 gün önce", text: "Güneşten ve solaryumdan uzak durun." },
      { when: "1 gün önce", text: "Tüyleri jiletle kısaltın." },
      { when: "Seans", visit: true },
      { when: "İlk 24 saat", text: "Sıcak su, sauna ve hamamdan kaçının. Bölgeye güneş koruyucu sürün." },
      { when: "Sonraki 15 gün", text: "Güneşten ve solaryumdan uzak durmaya devam edin." }
    ],
    warn: "Hamilelik, ilaç kullanımı, cilt hastalığı veya bronz cilt varsa randevudan önce bizi arayın ve doktorunuza danışın."
  },

  panel: {
    noun: "randevu", mode: "time",
    capacity: 1,

    resourceLabel: "Yer",
    resources: [{ id: "lazer", name: "Lazer odası" }, { id: "bakim", name: "Bakım odası" }, { id: "tirnak", name: "Tırnak masası" }],
    itemLabel: "İşlem", itemsTitle: "İşlemler ve fiyatlar", itemsTab: "Fiyatlar",
    rowFields: ["Seans"],
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, {tarih} saat {saat} için randevunuz onaylandı. İşlem: {hizmet}. Görüşmek üzere, {isletme}" },
      plan: { label: "Seans tarihleri", resources: ["lazer"], text: "Merhaba {ad}, planladığımız seans günleri: {Plan}. Uymayan bir gün varsa bu mesaja yazın, değiştirelim. {isletme}" },
      remind: { label: "Hatırlatma", text: "Merhaba {ad}, {tarih} saat {saat} için randevunuzu hatırlatmak isteriz. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}" },
      care: { label: "Lazer sonrası bilgi", on: ["ok", "done"], resources: ["lazer"], text: "Merhaba {ad}, seanstan sonraki ilk 24 saat sıcak su, sauna ve hamamdan kaçının, bölgeye güneş koruyucu sürün. 15 gün güneşten ve solaryumdan uzak durun. Bir sorunuz olursa bu mesaja yazın. {isletme}" },
      next: { label: "Sıradaki seans", on: ["done"], text: "Merhaba {ad}, {hizmet} için sıradaki randevunuzu planlayalım. Size uyan gün ve saati yazarsanız yerinizi ayıralım. {isletme}" }
    },
    recall: { title: "Sıradaki seansı gelenler", hint: "Son gelişinden bu yana yeni randevusu olmayan müşteriler. Dokunun, mesajı gönderin.", message: "next" },

    samples: [
      { name: "Derya A.", inDays: 1, time: "11:00", minutes: 45, resource: "lazer", items: ["lazer", "koltukalti", "yarimbacak"], summary: [["Seans", "3. seans (toplam 6)"], ["Plan", "4 haftada bir, aynı gün ve saatte"], ["Kimin için", "Kadın"]] },
      { name: "Emre K.", inDays: 1, time: "14:00", minutes: 60, resource: "lazer", items: ["lazer", "sirt", "gogus", "ense"], status: "new", summary: [["Seans", "1. seans (toplam 6)"], ["Plan", "4 haftada bir, aynı gün ve saatte"], ["Kimin için", "Erkek"]] },
      { name: "Sevgi T.", inDays: 1, time: "15:30", minutes: 60, resource: "bakim", items: ["cilt"] },
      { name: "Melis Ö.", inDays: 2, time: "12:00", minutes: 45, resource: "tirnak", items: ["oje"] },
      { name: "Aslı D.", inDays: 2, time: "17:00", minutes: 45, resource: "lazer", items: ["lazer", "tumbacak"], summary: [["Seans", "5. seans (toplam 6)"], ["Plan", "4 haftada bir, aynı gün ve saatte"], ["Kimin için", "Kadın"]] },
      { name: "Gül S.", inDays: -27, time: "16:00", minutes: 30, resource: "lazer", items: ["lazer", "koltukalti", "bikini"], status: "done", summary: [["Seans", "2. seans (toplam 6)"], ["Kimin için", "Kadın"]] },
      { name: "Nalan Y.", inDays: -22, time: "13:00", minutes: 45, resource: "tirnak", items: ["oje"], status: "done" }
    ]
  },

  reviews: []
};
