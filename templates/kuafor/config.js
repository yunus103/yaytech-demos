/* Business data for this site. Field reference and an annotated example: TEMPLATE.md and config.example.js.
   Every value between double underscores is a placeholder that must be replaced before publishing.
   With name, phone, address and hours filled in, the page is complete: photos, tones and services below are usable defaults. */
const SITE = {
  business: {
    name: "__BUSINESS_NAME__",
    shortName: "__SHORT_NAME__",
    phone: "__PHONE__",
    whatsapp: "__WHATSAPP__",
    address: "__ADDRESS__",
    mapsQuery: "__MAPS_QUERY__",
    instagram: "",
    rating: null,
    reviewCount: null
  },

  // Monday first: [open, close], 9.5 is 09:30, null is a closed day. Set hours: null when unknown.
  hours: null,
  hoursText: "",

  theme: { bg: "#FFFFFF", surface: "#F3EFF1", accent: "#7A1230", onAccent: "#FFFFFF", ink: "#1E1418" },

  images: {
    logo: null,
    hero: {
      src: "/_t/kuafor/media/hero.webp",
      wide: "/_t/kuafor/media/hero-d.webp",
      alt: "Kuaför salonunda saçı yapılan bir kadın",
      sample: true
    },
    // 2 or 3 photos. The first one is the large one. Drop manikur when the business has no nail service.
    photos: [
      { src: "/_t/kuafor/media/salon.webp", alt: "Kuaför salonunun içi", sample: true },
      { src: "/_t/kuafor/media/kesim.webp", alt: "Makasla saç kesimi", sample: true },
      { src: "/_t/kuafor/media/manikur.webp", alt: "Manikür yapılan eller", sample: true }
    ]
  },

  copy: {
    hero: { title: "__HERO_TITLE__", text: "__HERO_TEXT__" },
    tones: "Bir tona dokunun, saçta nasıl durduğunu yakından görün. Seçtiğiniz ton randevunuza eklenir.",
    photoHint: "Saçınızın bugünkü hali veya istediğiniz model",
    photos: { title: "Salon", text: "__PHOTOS_TEXT__" }
  },

  highlight: null,

  // item (optional): the service this tone adds to the booking. Without it toneItem is added.
  tones: [
    { id: "siyah", name: "Siyah", image: { src: "/_t/kuafor/media/ton-siyah.webp", alt: "Siyah saç tutamı", sample: true } },
    { id: "kahve", name: "Kahve", image: { src: "/_t/kuafor/media/ton-kahve.webp", alt: "Kahverengi saç tutamı", sample: true } },
    { id: "kumral", name: "Kumral", image: { src: "/_t/kuafor/media/ton-kumral.webp", alt: "Kumral saç tutamı", sample: true } },
    { id: "karamel", name: "Karamel", image: { src: "/_t/kuafor/media/ton-karamel.webp", alt: "Karamel saç tutamı", sample: true } },
    { id: "bakir", name: "Bakır", image: { src: "/_t/kuafor/media/ton-bakir.webp", alt: "Bakır saç tutamı", sample: true } },
    { id: "platin", name: "Platin", item: "platin", image: { src: "/_t/kuafor/media/ton-platin.webp", alt: "Platin saç tutamı", sample: true } }
  ],
  toneItem: "boya",
  quickItem: "kesim",

  // Usual services of a hair salon. Remove what the business does not offer; prices stay null unless known.
  items: [
    { id: "kesim", name: "Saç kesimi", group: "Saç", minutes: 45, price: null },
    { id: "onkesim", name: "Ön kesim", group: "Saç", minutes: 20, price: null },
    { id: "fon", name: "Fön", group: "Saç", minutes: 30, price: null },
    { id: "topuz", name: "Topuz", group: "Saç", minutes: 60, price: null },
    { id: "boya", name: "Boya", group: "Renk", minutes: 120, price: null, from: true },
    { id: "dipboya", name: "Dip boya", group: "Renk", minutes: 90, price: null },
    { id: "rofle", name: "Röfle ve balyaj", group: "Renk", minutes: 180, price: null, from: true },
    { id: "platin", name: "Platin", group: "Renk", minutes: 240, price: null, from: true },
    { id: "keratin", name: "Keratin bakımı", group: "Bakım", minutes: 90, price: null, from: true },
    { id: "nem", name: "Nem bakımı", group: "Bakım", minutes: 30, price: null },
    { id: "manikur", name: "Manikür", group: "Tırnak", minutes: 40, price: null },
    { id: "oje", name: "Kalıcı oje", group: "Tırnak", minutes: 45, price: null }
  ],

  team: [],
  reviews: [],

  panel: {
    noun: "randevu", mode: "time", capacity: 1,
    resourceLabel: "Çalışan", resources: [],
    itemLabel: "Hizmet", itemsTitle: "Hizmetler ve fiyatlar", itemsTab: "Fiyatlar",
    messages: {
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, {tarih} saat {saat} randevunuz onaylandı. Hizmet: {hizmet}. Görüşmek üzere, {isletme}" },
      decline: { label: "Başka saat öner", text: "Merhaba {ad}, {tarih} saat {saat} için yerimiz doldu. Size uyan başka bir gün veya saat yazar mısınız? {isletme}" },
      remind: { label: "Hatırlatma", text: "Merhaba {ad}, {tarih} saat {saat} randevunuzu hatırlatmak isteriz. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}" },
      return: { label: "Yeniden davet", on: ["done"], text: "Merhaba {ad}, en son {tarih} günü bizdeydiniz ({hizmet}). Yeni randevu için size uyan gün ve saati bu mesaja yazabilirsiniz. {isletme}" }
    },
    // Item ids must exist in items above. With a team, give each sample a resource (team id), otherwise it blocks everyone.
    samples: [
      { name: "Ayşe K.", inDays: 0, time: "11:00", minutes: 45, items: ["kesim"] },
      { name: "Merve D.", inDays: 0, time: "14:00", minutes: 120, items: ["boya"] },
      { name: "Zeynep T.", inDays: 1, time: "10:30", minutes: 75, items: ["kesim", "fon"] },
      { name: "Seda Y.", inDays: 1, time: "14:30", minutes: 90, items: ["dipboya"] },
      { name: "Elif D.", inDays: 2, time: "15:30", minutes: 30, items: ["fon"], status: "new" },
      { name: "Derya A.", inDays: 3, time: "12:00", minutes: 180, items: ["rofle"] },
      { name: "Nurcan S.", inDays: -43, time: "16:00", minutes: 90, items: ["dipboya"], status: "done" }
    ]
  }
};
// One list of people for the site and the panel.
SITE.panel.resources = SITE.team;
