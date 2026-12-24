/* Annotated example: Toprak Emlak Ofisi, Beylikdüzü, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Toprak Emlak Ofisi",   // the listing says "TOPRAK EMLAK OFİSİ - TOPRAK GYO"; keep only the real name
    shortName: "Toprak Emlak Ofisi",
    phone: "0536 698 46 08",
    whatsapp: "905366984608",
    address: "Cumhuriyet, Fedakar Sk. No:11 D:9, Demir Romance Sitesi, 34520 Beylikdüzü / İstanbul",
    district: "Beylikdüzü, İstanbul", // ilçe and il; completes the place on every listing and the address of a home visit
    mapsQuery: "Toprak Emlak Ofisi Cumhuriyet Beylikdüzü",
    mapsUrl: "https://maps.google.com/?cid=2046111894119244622", // Google listing link; without it a search link is built from mapsQuery
    instagram: "",
    rating: 4.9,
    reviewCount: 236,
    ratingDate: "24 Aralık 2026", // the day rating and reviewCount were read on Google
    license: ""                   // Taşınmaz Ticareti Yetki Belgesi number, shown on every listing and in the footer; "" hides it
  },

  // Monday first. Closed days cannot be chosen in the forms.
  hours: [[8, 20], [8, 20], [8, 20], [8, 20], [8, 20], [8, 20], [8, 20]],
  hoursText: "Her gün 08:00 – 20:00",

  theme: { bg: "#D8E6EA", surface: "#FFFFFF", accent: "#12284B", onAccent: "#FFFFFF", ink: "#0E1A30" },

  images: {
    logo: "",
    office: { src: "/_t/emlak/media/ofis.webp", alt: "Vitrininde ilan kağıtları asılı bir emlak ofisi", sample: true },
    keys: { src: "/_t/emlak/media/anahtar.webp", alt: "Masada anahtar teslimi", sample: true }
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde satılık ve kiralık evler",
      text: "Vitrindeki bir ilana dokunun, bütün bilgilerini okuyun ve yerinde görmek için gün seçin."
    }
  },

  // One short band under the window. It answers a frequent question with facts about how the office works. null hides it.
  highlight: {
    title: "İlanda yazmayanı gelmeden önce sorun",
    text: "Katı, ısıtması ve boş olup olmadığı her ilanda yazar. Başka bir şey merak ediyorsanız yazın, siz yola çıkmadan öğrenelim."
  },

  /* The sheets in the window. The owner changes price and visibility in the panel ("İlanlar").
     Keep all "Satılık" listings together, then all "Kiralık": the panel prints a heading per group. The window mixes them by itself.
     group: "Satılık" or "Kiralık". name: how the panel lists it, "<rooms> <type>, <neighbourhood>".
     Real listings also need parcel: "1234 ada, 5 parsel" and, if known, energy: "C" and eids: "Yapıldı" (see TEMPLATE.md).
     A fact that is null is unknown: the sheet lists it under "Bu ilanda yazmayan bilgiler" with a link to ask.
     A fact that is left out does not apply and is not shown. sample: true prints "Örnek ilan" on the sheet. */
  items: [
    {
      id: "1042", group: "Satılık", name: "3+1 daire, Cumhuriyet", type: "Daire", rooms: "3+1", area: "Cumhuriyet", price: 7850000,
      net: 110, gross: 135, floor: "4. kat", floors: 10, age: 9, heating: "Kombi", dues: 1750, state: "Boş", deed: "Kat mülkiyeti", credit: "Uygun",
      text: "Salon güneybatıya bakar. Mutfak kapalı, ebeveyn banyosu var. Metrobüs durağına yürünür.",
      image: { src: "/_t/emlak/media/daire-salon.webp", alt: "Aydınlık bir salon", sample: true }, sample: true
    },
    {
      id: "1061", group: "Satılık", name: "2+1 daire, Gürpınar", type: "Daire", rooms: "2+1", area: "Gürpınar", price: 6400000,
      net: 82, gross: 100, floor: "12. kat", floors: 15, age: 4, heating: "Yerden ısıtma", dues: 2100, state: "Kiracılı", deed: "Kat mülkiyeti", credit: "Uygun",
      text: "Balkondan uzakta deniz görünür. Kiracının sözleşmesi haziranda bitiyor.",
      image: { src: "/_t/emlak/media/daire-balkon.webp", alt: "Uzakta deniz görünen balkon", sample: true }, sample: true
    },
    {
      id: "1033", group: "Satılık", name: "4+1 dubleks, Kavaklı", type: "Dubleks", rooms: "4+1", area: "Kavaklı", price: 11900000,
      net: 175, gross: 210, floor: "5. ve 6. kat", floors: 6, age: 12, heating: "Kombi", dues: 1900, state: "Sahibi oturuyor", deed: "Kat mülkiyeti", credit: "Uygun",
      text: "Üst katta iki oda, banyo ve teras var. Görmek için bir gün önceden haber vermek gerekir.",
      image: { src: "/_t/emlak/media/dubleks.webp", alt: "İçinde merdiven olan dubleks daire", sample: true }, sample: true
    },
    {
      id: "1029", group: "Satılık", name: "5+1 müstakil ev, Gürpınar", type: "Müstakil ev", rooms: "5+1", area: "Gürpınar", price: 24500000,
      net: 240, gross: 290, land: 420, floor: "2 katlı", age: 15, heating: "Kombi", state: "Boş", deed: "Kat mülkiyeti", credit: "Uygun",
      text: "Bahçesi üç yandan çevriliyor. Bahçede iki araçlık yer var.",
      image: { src: "/_t/emlak/media/mustakil.webp", alt: "Bahçeli iki katlı ev", sample: true }, sample: true
    },
    {
      id: "1057", group: "Kiralık", name: "2+1 daire, Adnan Kahveci", type: "Daire", rooms: "2+1", area: "Adnan Kahveci", price: 38000, unit: "aylık kira",
      net: 85, gross: 105, floor: "2. kat", floors: 14, age: 6, heating: "Kombi", dues: 2400, deposit: "2 kira", state: "Ay sonunda boşalıyor", furnished: "Eşyasız",
      text: "Site içinde. Açık havuz ve otopark kullanımı aidata dahildir.",
      image: { src: "/_t/emlak/media/site-havuz.webp", alt: "Havuzlu bir sitenin bahçesi", sample: true }, sample: true
    },
    {
      id: "1064", group: "Kiralık", name: "Dükkân, Yakuplu", type: "Dükkân", area: "Yakuplu", price: 60000, unit: "aylık kira",
      net: 90, gross: 100, floor: "Giriş kat", age: 11, heating: "Klima", dues: 1200, deposit: "3 kira", state: "Boş",
      text: "Cadde üzerinde, 7 metre vitrini var. Arkada küçük bir depo ve tuvalet bulunur.",
      image: { src: "/_t/emlak/media/dukkan.webp", alt: "Cam cepheli boş dükkân", sample: true }, sample: true
    }
  ],

  // Form for owners. rooms: false hides the room question for that type. areas: neighbourhoods offered in the list.
  sell: {
    types: [{ name: "Daire" }, { name: "Müstakil ev" }, { name: "Dükkân veya ofis", rooms: false }, { name: "Arsa", rooms: false, building: false }],
    areas: ["Adnan Kahveci", "Barış", "Büyükşehir", "Cumhuriyet", "Dereağzı", "Gürpınar", "Kavaklı", "Marmara", "Sahil", "Yakuplu"]
  },

  // Start values of the instalment helper on sale sheets; the visitor types the bank's own rate.
  loan: { share: 50, months: 120, rate: 2.99 },

  // One side's share: deed tax, highest agency fee and VAT in percent, rentFee in months of rent.
  // The same for every office (Harçlar Kanunu, Taşınmaz Ticareti Yönetmeliği madde 20); change them only when the law does.
  costs: { deed: 2, fee: 2, rentFee: 0.5, vat: 20 },

  panel: {
    noun: "randevu", mode: "time",
    capacity: 1,                  // appointments the office can handle at the same hour (consultants who go out)
    resourceLabel: "Randevu türü",
    // Not consultants: the two kinds of appointment, so each gets its own messages. Keep the ids.
    resources: [{ id: "gezi", name: "Yer gösterme" }, { id: "deger", name: "Yerinde değerlendirme" }],
    itemLabel: "İlan", itemsTitle: "Vitrindeki ilanlar", itemsTab: "İlanlar",
    rowFields: ["Mülk"],
    messages: {
      confirm: { label: "Randevu onayı", resources: ["gezi"], on: ["ok"], text: "Merhaba {ad}, {tarih} saat {saat} için randevunuz tamam. Göreceğimiz ilan: {hizmet}. Buluşma yeri ofisimiz: Fedakar Sk. No:11 D:9, Cumhuriyet. {isletme}" },
      value: { label: "Değerlendirme onayı", resources: ["deger"], on: ["ok"], text: "Merhaba {ad}, {tarih} saat {saat} yerinizi görmeye geliyoruz. Tapu bilgisi ve varsa aidat dökümü yanınızda olursa fiyatı orada konuşabiliriz. {isletme}" },
      remind: { label: "Hatırlatma", resources: ["gezi"], text: "Merhaba {ad}, {tarih} saat {saat} randevumuzu hatırlatmak isteriz. Buluşma yeri ofisimiz: Fedakar Sk. No:11 D:9, Cumhuriyet. Gelemeyecekseniz bu mesaja yazmanız yeterli. {isletme}" },
      remindVisit: { label: "Ziyaret hatırlatması", resources: ["deger"], on: ["ok"], text: "Merhaba {ad}, {tarih} saat {saat} ziyaretimizi hatırlatmak isteriz, adresinize biz geliyoruz. Uygun değilseniz bu mesaja yazmanız yeterli. {isletme}" },
      after: { label: "Görüşünüz", resources: ["gezi"], on: ["done"], text: "Merhaba {ad}, birlikte gezdiğimiz yer ({hizmet}) hakkında ne düşünüyorsunuz? Uygun değilse neyin eksik geldiğini yazın, ona göre başka yer bakalım. {isletme}" },
      offer: { label: "Değerlendirme sonrası", resources: ["deger"], on: ["done"], text: "Merhaba {ad}, {tarih} günü yerinizi görmeye gelmiştik. Fiyat ve ilan için kararınızı verdiyseniz yazın, sözleşme için gün ayarlayalım. {isletme}" },
      again: { label: "30 gün sonra arama", on: ["done"], text: "Merhaba {ad}, {tarih} günü görüşmüştük. Kararınız veya aradığınız değiştiyse yazın, size uyan bir gün yeniden konuşalım. {isletme}" }
    },
    recall: { title: "Yeniden aranacaklar", hint: "Yaklaşık 30 gün önce ilan gezen veya ziyaret isteyen kişiler. Dokunun, mesajı gönderin.", message: "again" },
    samples: [
      { name: "Hakan D.", inDays: 0, time: "15:00", minutes: 60, resource: "gezi", items: ["1042"], summary: [["Fiyat", "7.850.000 TL"]] },
      { name: "Meral K.", inDays: 1, time: "11:00", minutes: 60, resource: "deger", summary: [["Mülk", "Satılık 3+1 daire, Barış"], ["Alan", "120 m²"], ["Adres", "Barış, Beylikdüzü"]] },
      { name: "Onur S.", inDays: 1, time: "14:00", minutes: 60, resource: "gezi", items: ["1057"], summary: [["Fiyat", "38.000 TL"]] },
      { name: "Sevgi A.", inDays: 2, time: "17:00", minutes: 60, resource: "gezi", items: ["1033"], status: "new", summary: [["Fiyat", "11.900.000 TL"]] },
      { name: "Kadir Y.", inDays: 3, time: "10:00", minutes: 60, resource: "deger", summary: [["Mülk", "Kiralık 2+1 daire, Kavaklı"], ["Alan", "90 m²"], ["Adres", "Kavaklı, Beylikdüzü"]] },
      { name: "Nurten B.", inDays: -31, time: "13:00", minutes: 60, resource: "deger", status: "done", dueInDays: -1, summary: [["Mülk", "Satılık 2+1 daire, Marmara"], ["Alan", "95 m²"]] },
      { name: "Emre T.", inDays: -27, time: "16:00", minutes: 60, resource: "gezi", items: ["1061"], status: "done", dueInDays: 3 }
    ]
  },

  /* Quotes are off on purpose: reviews without a verified purchase may not be used in advertising, and Google does not verify purchases.
     The page shows the rating with a link instead. See TEMPLATE.md, "Reviews". */
  reviews: []
};
