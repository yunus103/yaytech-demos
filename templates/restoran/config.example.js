/* Annotated example: Aziz Usta Şiş Köfte, Beylikdüzü, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Aziz Usta Şiş Köfte",     // set large in the hero like the shop's sign, also used on the table card and in messages
    shortName: "Aziz Usta",
    phone: "0541 727 75 32",
    whatsapp: "905417277532",
    address: "Kavaklı, Yaşam Vadisi 3. Etap, Beylikdüzü, İstanbul",
    mapsQuery: "Aziz Usta Şiş Köfte Beylikdüzü",
    mapsUrl: "https://maps.google.com/?cid=6756991597213730815",   // the Google listing, opened by "Google yorumlarını okuyun"
    instagram: "",
    rating: 5.0,
    reviewCount: 339,
    ratingDate: "24 Aralık 2026"     // the day rating and count were read from Google, shown beside them
  },

  // Monday first, [open, close]; null for a closed day. 9.5 = 09:30. Open past midnight: [11, 25] = 11:00 to 01:00.
  hours: [[11, 22], [11, 22], [11, 22], [11, 22], [11, 22], [11, 22], [11, 22]],
  hoursText: "Her gün 11:00 – 22:00",

  theme: { bg: "#FFFFFF", surface: "#F3F3F4", accent: "#B3200E", onAccent: "#FFFFFF", ink: "#1B1715" },

  images: {
    logo: "",
    hero: { src: "/_t/restoran/media/hero.webp", alt: "Mangalda kömür üstünde pişen şiş köfteler, közlenen domates ve biberler", sample: true },
    heroMobile: { src: "/_t/restoran/media/hero-m.webp", alt: "Mangalda kömür üstünde pişen şiş köfteler", sample: true },
    place: { src: "/_t/restoran/media/salon.webp", alt: "Ahşap masaları olan aydınlık bir köfteci salonu", sample: true }
  },

  copy: {
    hero: { text: "Beylikdüzü Kavaklı'da şiş köfte ve köfte ekmek." }
  },

  // { title, text }: one short band after the hero, only from known facts (parking, how to find the shop). null hides it.
  highlight: null,

  menu: {
    sample: true,                    // true: the menu says "Örnek menü" and "İçindekiler (örnek)". false only for the shop's own dishes and recipes
    updated: "2026-12-24",           // day of the last price list from the owner. A price change in the panel moves the shown date by itself
    prepMinutes: 20,                 // time an order needs: the first pickup time offered is this many minutes from now
    qr: ""                           // after launch: "assets/karekod-{masa}.png", one QR image per table for masa.html. Empty: a marked empty square
  },

  /* Dishes, in menu order; keep dishes of one group together, the groups become the sticky bar above the menu.
     unit: optional amount beside the price ("300 ml", "200 g").
     price: TL with tax, same as in the shop. null shows nothing; the owner writes it in the panel.
     ingredients: what is really in the dish, by its real name ("dana ve kuzu kıyma", "eritme peynir"). "" writes "İçindekiler için bize sorun."
     allergens: ids from the list in TEMPLATE.md. [] writes "Alerjen bilgisi için bize sorun.", never "alerjen içermez".
     kcal: optional, per portion. image: optional; top-down photos of one plate look best, they are cut to a circle. */
  items: [
    {
      id: "sis-kofte", group: "Izgara", name: "Şiş köfte", unit: "", price: null,
      desc: "Közlenmiş domates ve biber, sumaklı soğan ve lavaşla.",
      ingredients: "Dana ve kuzu kıyma, soğan, galeta unu (buğday), tuz, kimyon, karabiber, pul biber. Yanında lavaş (buğday unu, su, tuz), domates, sivri biber, maydanoz, sumak.",
      allergens: ["gluten"], kcal: null,
      image: { src: "/_t/restoran/media/sis-kofte.webp", alt: "Tabakta şiş köfte, közlenmiş biber ve domates, sumaklı soğan ve lavaş", sample: true }
    },
    {
      id: "sis-kofte-bucuk", group: "Izgara", name: "Bir buçuk porsiyon şiş köfte", unit: "", price: null,
      desc: "Aynı tabak, bir buçuk porsiyon köfteyle.",
      ingredients: "Dana ve kuzu kıyma, soğan, galeta unu (buğday), tuz, kimyon, karabiber, pul biber. Yanında lavaş (buğday unu, su, tuz), domates, sivri biber, maydanoz, sumak.",
      allergens: ["gluten"], kcal: null
    },
    {
      id: "kasarli-kofte", group: "Izgara", name: "Kaşarlı köfte", unit: "", price: null,
      desc: "İçinde kaşar peyniri olan ızgara köfte, lavaşla.",
      ingredients: "Dana ve kuzu kıyma, kaşar peyniri (süt), soğan, galeta unu (buğday), tuz, kimyon, karabiber. Yanında lavaş (buğday unu, su, tuz), domates, sivri biber.",
      allergens: ["gluten", "sut"], kcal: null
    },
    {
      id: "tavuk-sis", group: "Izgara", name: "Tavuk şiş", unit: "", price: null,
      desc: "Yoğurtta bekletilmiş tavuk göğsü, közlenmiş biber ve lavaşla.",
      ingredients: "Tavuk göğsü, yoğurt (süt), ayçiçek yağı, domates salçası, sarımsak, tuz, kekik, pul biber. Yanında lavaş (buğday unu, su, tuz), domates, sivri biber.",
      allergens: ["gluten", "sut"], kcal: null
    },
    {
      id: "yarim-ekmek", group: "Ekmek arası", name: "Yarım ekmek köfte", unit: "", price: null,
      desc: "Şiş köfte, közlenmiş biber, domates, soğan ve maydanozla.",
      ingredients: "Ekmek (buğday unu, su, maya, tuz), dana ve kuzu kıyma, soğan, galeta unu (buğday), domates, sivri biber, maydanoz, tuz, kimyon, karabiber, pul biber.",
      allergens: ["gluten"], kcal: null,
      image: { src: "/_t/restoran/media/kofte-ekmek.webp", alt: "Kağıt üstünde yarım ekmek arası şiş köfte, biber ve domates", sample: true }
    },
    {
      id: "ceyrek-ekmek", group: "Ekmek arası", name: "Çeyrek ekmek köfte", unit: "", price: null,
      desc: "Yarım ekmeğin küçüğü, aynı malzemeyle.",
      ingredients: "Ekmek (buğday unu, su, maya, tuz), dana ve kuzu kıyma, soğan, galeta unu (buğday), domates, sivri biber, maydanoz, tuz, kimyon, karabiber, pul biber.",
      allergens: ["gluten"], kcal: null
    },
    {
      id: "kofte-durum", group: "Ekmek arası", name: "Köfte dürüm", unit: "", price: null,
      desc: "Lavaşa sarılmış şiş köfte, sumaklı soğan ve domates.",
      ingredients: "Lavaş (buğday unu, su, tuz), dana ve kuzu kıyma, soğan, galeta unu (buğday), domates, maydanoz, sumak, tuz, kimyon, karabiber, pul biber.",
      allergens: ["gluten"], kcal: null
    },
    {
      id: "mercimek", group: "Çorba", name: "Mercimek çorbası", unit: "", price: null,
      desc: "Limon ve pul biberli yağla.",
      ingredients: "Kırmızı mercimek, su, soğan, havuç, buğday unu, tereyağı (süt), domates salçası, tuz, nane, pul biber, limon.",
      allergens: ["gluten", "sut"], kcal: null,
      image: { src: "/_t/restoran/media/corba.webp", alt: "Beyaz kasede mercimek çorbası, yanında limon", sample: true }
    },
    {
      id: "coban-salata", group: "Yanına", name: "Çoban salata", unit: "", price: null,
      desc: "Domates, salatalık, biber, soğan ve maydanoz.",
      ingredients: "Domates, salatalık, sivri biber, soğan, maydanoz, zeytinyağı, limon suyu, tuz.",
      allergens: [], kcal: null,
      image: { src: "/_t/restoran/media/salata.webp", alt: "Beyaz tabakta çoban salata ve limon", sample: true }
    },
    {
      id: "nohutlu-pilav", group: "Yanına", name: "Nohutlu pilav", unit: "", price: null,
      desc: "Tereyağlı pirinç pilavı, üstünde nohut.",
      ingredients: "Pirinç, nohut, su, tereyağı (süt), tuz, karabiber.",
      allergens: ["sut"], kcal: null,
      image: { src: "/_t/restoran/media/pilav.webp", alt: "Beyaz tabakta nohutlu pirinç pilavı", sample: true }
    },
    {
      id: "piyaz", group: "Yanına", name: "Piyaz", unit: "", price: null,
      desc: "Kuru fasulye, soğan, maydanoz ve haşlanmış yumurta.",
      ingredients: "Kuru fasulye, soğan, domates, maydanoz, haşlanmış yumurta, zeytinyağı, üzüm sirkesi, tuz, pul biber.",
      allergens: ["yumurta"], kcal: null
    },
    {
      id: "patates", group: "Yanına", name: "Patates kızartması", unit: "", price: null,
      desc: "Ayçiçek yağında kızarmış parmak patates.",
      ingredients: "Patates, ayçiçek yağı, tuz.",
      allergens: [], kcal: null
    },
    {
      id: "kunefe", group: "Tatlı", name: "Künefe", unit: "", price: null,
      desc: "Sıcak künefe, üstünde Antep fıstığı.",
      ingredients: "Tel kadayıf (buğday unu, su), künefelik peynir (süt), tereyağı (süt), şeker, su, limon suyu, Antep fıstığı.",
      allergens: ["gluten", "sut", "yemis"], kcal: null,
      image: { src: "/_t/restoran/media/kunefe.webp", alt: "Beyaz tabakta künefe, üstünde Antep fıstığı", sample: true }
    },
    {
      id: "sutlac", group: "Tatlı", name: "Fırın sütlaç", unit: "", price: null,
      desc: "Üstü fırında kızarmış, soğuk.",
      ingredients: "Süt, şeker, pirinç, su, pirinç unu, mısır nişastası, yumurta sarısı.",
      allergens: ["sut", "yumurta"], kcal: null
    },
    {
      id: "ayran", group: "İçecek", name: "Ayran", unit: "300 ml", price: null,
      desc: "", ingredients: "Yoğurt (süt), su, tuz.", allergens: ["sut"], kcal: null
    },
    {
      id: "salgam", group: "İçecek", name: "Şalgam suyu", unit: "300 ml", price: null,
      desc: "Acılı veya acısız.", ingredients: "Su, mor havuç, şalgam, bulgur unu (buğday), tuz, maya. Acılı olanda acı biber.", allergens: ["gluten"], kcal: null
    },
    {
      id: "kutu", group: "İçecek", name: "Kutu içecek", unit: "330 ml", price: null,
      desc: "", ingredients: "Kutunun üstündeki etikette yazar.", allergens: [], kcal: null
    },
    {
      id: "su", group: "İçecek", name: "Su", unit: "500 ml", price: null,
      desc: "", ingredients: "İçme suyu.", allergens: [], kcal: null
    },
    {
      id: "cay", group: "İçecek", name: "Çay", unit: "", price: null,
      desc: "", ingredients: "Siyah çay, su.", allergens: [], kcal: null
    }
  ],

  panel: {
    noun: "talep", mode: "time",
    capacity: 99,                    // reservations at the same hour before it shows "dolu"; with a known table count put it on "masa" below
    // The kinds of request. app.js and the messages rely on these ids. call: true (waiter, bill) needs somebody to go there, not an approval.
    resourceLabel: "Tür",
    resources: [{ id: "gelal", name: "Gel al" }, { id: "masa", name: "Masa ayırtma" }, { id: "siparis", name: "Masadan sipariş" }, { id: "salon", name: "Masadan çağrı", call: true }],
    itemLabel: "Yemek", itemsTitle: "Menü ve fiyatlar", itemsTab: "Menü",
    rowFields: ["İstek", "Saat", "Kişi", "Alacağı saat", "Sipariş saati", "Sipariş", "Dikkat"], // summary labels shown in every record row; "Dikkat" holds "Alerji: süt"
    addFields: ["Kişi", "Sipariş", "Alacağı saat", "Toplam"], // what "Kayıt ekle" asks for
    messages: {
      confirm: { label: "Masa ayrıldı", resources: ["masa"], text: "Merhaba {ad}, {tarih} saat {saat} için {Kişi} masanız ayrıldı. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}" },
      remind: { label: "Hatırlatma", resources: ["masa"], text: "Merhaba {ad}, {tarih} saat {saat} için {Kişi} masanız hazır olacak. Bir değişiklik varsa bu mesaja yazabilirsiniz. {isletme}" },
      decline: { label: "Yer yok", resources: ["masa"], text: "Merhaba {ad}, {tarih} saat {saat} için boş masamız kalmadı. Size uyan başka bir saat yazarsanız bakalım. {isletme}" },
      accepted: { label: "Sipariş alındı", on: ["ok"], resources: ["gelal"], text: "Merhaba {ad}, siparişinizi aldık: {Sipariş}. Toplam: {Toplam}. Alacağınız saat: {Alacağı saat}. Hazır olunca haber vereceğiz. {isletme}" },
      ready: { label: "Sipariş hazır", resources: ["gelal"], text: "Merhaba {ad}, siparişiniz hazır, gelip alabilirsiniz. {isletme}" },
      refused: { label: "Hazırlanamıyor", on: ["off"], resources: ["gelal"], text: "Merhaba {ad}, {tarih} için istediğiniz siparişi hazırlayamıyoruz, kusura bakmayın. {isletme}" }
    },
    samples: [
      { name: "Masa 5", inDays: 0, resource: "salon", status: "new", summary: [["İstek", "Garson çağırıyor"], ["Saat", "13:20"], ["Nereden", "Masadaki karekodu okutup \"Garson çağırın\" düğmesine bastı"]] },
      { name: "Masa 3", inDays: 0, resource: "siparis", status: "new", summary: [["Sipariş saati", "13:10\u00a0siparişi"], ["Sipariş", "3\u00a0Şiş köfte, 3\u00a0Ayran"]] },
      { name: "Hakan T.", inDays: 0, resource: "gelal", status: "new", summary: [["Alacağı saat", "En kısa sürede"], ["Sipariş saati", "13:05\u00a0siparişi"], ["Sipariş", "2\u00a0Yarım ekmek köfte, 2\u00a0Şalgam suyu"], ["Toplam", "..... TL"], ["Dikkat", "Alerji: süt"]], note: "Birinde soğan olmasın" },
      { name: "Merve A.", inDays: 0, time: "19:30", minutes: 90, resource: "masa", summary: [["Kişi", "4 kişilik"]] },
      { name: "Orhan K.", inDays: 1, time: "13:00", minutes: 90, resource: "masa", summary: [["Kişi", "6 kişilik"]] }
    ]
  },

  // Quotes stay off: since 1 August 2026 only reviews of verified customers may be used. The page shows the rating line with a link instead.
  // With written consent of verified customers: [{ who: "Ad S.", text: "…" }]
  reviews: []
};
