/* Annotated example: Scream Tattoo Piercing, Beylikdüzü, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Scream Tattoo Piercing",
    shortName: "Scream Tattoo Piercing",
    phone: "0538 960 20 49",
    whatsapp: "905389602049",
    address: "Makyol Yaşam, Barış, 34500 Beylikdüzü, İstanbul",
    mapsQuery: "Scream Tattoo Piercing Barış Beylikdüzü",
    mapsUrl: "https://maps.google.com/?cid=14885487535082125296",   // the Google listing; without it a search link is built from mapsQuery
    instagram: "",
    rating: 4.9,
    reviewCount: 337,
    ratingDate: "24 Aralık 2026"
  },

  // Monday first, bookable hours. The studio is open until 01:00 (Saturday 02:00); the calendar cannot pass midnight, so 24 is the end here.
  hours: [[11, 24], [11, 24], [11, 24], [11, 24], [11, 24], [11, 24], [11, 24]],
  hoursText: "Cumartesi 11:00 – 02:00, diğer günler 11:00 – 01:00",
  openPastMidnight: true,   // adds "Daha geç saatler için WhatsApp'tan yazın." under the times

  theme: { bg: "#FFFFFF", surface: "#ECEFF2", accent: "#23236B", onAccent: "#FFFFFF", ink: "#0D0E15" },

  images: {
    logo: "",
    hero: { src: "/_t/dovme/media/hero.webp", mobile: "/_t/dovme/media/hero-m.webp", alt: "Siyah eldivenli bir dövmeci ön kola ince çizgi bir bitki dövmesi yapıyor", sample: true },
    studio: { src: "/_t/dovme/media/studyo.webp", alt: "Beyaz duvarlı, siyah ayarlanabilir koltuklu aydınlık bir dövme stüdyosu", sample: true }
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde dövme ve piercing",
      text: "Dövmenin yerini ve boyunu fotoğraf üstünde gösterin, sonra saat seçin."
    }
  },

  // One known fact that answers a frequent question. null hides the band.
  highlight: {
    title: "Gece 01:00'e kadar açık",
    text: "İşten sonra da gelebilirsiniz. Her gün 11:00'de açılıyor, cumartesi 02:00'ye kadar çalışıyor."
  },

  /* Body areas of the placement tool.
     cmWidth: how many centimetres the square photo is wide at the depth of the skin. Everything true to scale hangs on this number.
     view: the part of the photo that is shown, [left, top, size] in percent, to get close to the skin. Without it the whole photo is shown.
     side: which side of the body the photo shows ("sol" / "sağ"); the visitor can switch and the photo is mirrored. "" when there is no side.
     start: where the ring stands first, in percent of the part shown. startCm: its first size there, 8 when left out.
     maxCm: largest size that makes sense there for each shape. Across a limb that is hardly more than the limb is wide.
     skin: points along the middle of the limb, each [x, y, half the width of the skin there], in percent of the part shown.
     The centre of the ring stays between the first and the last point, and the larger the ring, the closer to the middle. */
  areas: [
    { id: "on-kol", name: "Ön kol", cmWidth: 35, side: "sol", start: [47, 50], maxCm: { yuvarlak: 10, yatay: 20, dikey: 10 },
      skin: [[10, 49, 14], [40, 52, 13], [60, 52, 11], [82, 52, 10]],
      note: "Kısa kollu giyince görünür. Uzun çizimler ve yazılar için yer geniştir.", image: { src: "/_t/dovme/media/on-kol.webp", alt: "Dövmesiz ön kolun iç yüzü", sample: true } },
    { id: "ust-kol", name: "Üst kol", cmWidth: 45, view: [15, 5, 75], side: "sol", start: [50, 52], maxCm: { yuvarlak: 14, yatay: 14, dikey: 20 },
      skin: [[52, 20, 19], [50, 36, 22], [50, 57, 18], [50, 73, 17], [48, 89, 15]],
      note: "Tişört koluyla kapanır. Seansa kolsuz bir tişörtle gelin.", image: { src: "/_t/dovme/media/ust-kol.webp", alt: "Dövmesiz üst kol ve omuz", sample: true } },
    { id: "sirt", name: "Sırt", cmWidth: 43, view: [10, 4, 80], side: "", start: [50, 44], maxCm: { yuvarlak: 20, yatay: 20, dikey: 20 },
      skin: [[50, 11, 12], [50, 19, 21], [50, 30, 36], [50, 64, 35], [50, 82, 26]],
      note: "Kıyafetle kapanır. Seansta yüzüstü yatarsınız, önden açılan bir üst giyin.", image: { src: "/_t/dovme/media/sirt.webp", alt: "Dövmesiz üst sırt, kürek kemiklerinin arası", sample: true } },
    { id: "bacak", name: "Bacak", cmWidth: 43, view: [14, 8, 74], side: "sol", start: [50, 43], maxCm: { yuvarlak: 14, yatay: 14, dikey: 20 },
      skin: [[47, 8, 18], [50, 30, 19], [51, 43, 19], [51, 57, 18], [50, 70, 15], [49, 89, 13]],
      note: "Pantolonla kapanır. Seansa dizin üstüne sıyrılan bol bir pantolon veya şortla gelin.", image: { src: "/_t/dovme/media/bacak.webp", alt: "Dövmesiz baldır, yandan", sample: true } },
    { id: "bilek", name: "Bilek", cmWidth: 26, view: [0, 8, 84], side: "sol", start: [42, 49], startCm: 5, maxCm: { yuvarlak: 6, yatay: 10, dikey: 6 },
      skin: [[12, 50, 15], [36, 50, 14], [50, 50, 14], [62, 51, 18]],
      note: "Deri ince ve kemiğe yakındır, çoğu kişi burayı kolun üstüne göre daha hassas bulur.", image: { src: "/_t/dovme/media/bilek.webp", alt: "Dövmesiz bilek ve elin üstü", sample: true } },
    { id: "boyun", name: "Boyun", cmWidth: 30, view: [8, 6, 82], side: "", start: [51, 57], maxCm: { yuvarlak: 10, yatay: 12, dikey: 10 },
      skin: [[51, 39, 23], [51, 51, 23], [51, 61, 30], [50, 66, 32]],
      note: "Kapatması zordur, saç toplanınca görünür. İyileşirken yaka sürtmemeli.", image: { src: "/_t/dovme/media/boyun.webp", alt: "Dövmesiz ense, saçlar toplanmış", sample: true } }
  ],

  // Calendar time kept free for a tattoo session, by its longest side. Shown as "yaklaşık".
  sessionMinutes: [
    { toCm: 5, minutes: 60 },
    { toCm: 9, minutes: 120 },
    { toCm: 14, minutes: 180 },
    { toCm: 20, minutes: 240 }
  ],

  // What the visitor can come for. id "seans" uses the placement tool and sessionMinutes; "piercing" asks for a place from piercingPlaces.
  items: [
    { id: "seans", name: "Dövme seansı", price: null, minutes: 120, unit: "başlangıç fiyatı", repeatDays: 30 },
    { id: "gorusme", name: "Tasarım görüşmesi", price: null, minutes: 30, unit: "" },
    { id: "piercing", name: "Piercing", price: null, minutes: 30, unit: "başlangıç fiyatı" }
  ],

  // Plain words customers use. note appears when the style is chosen.
  styles: [
    { id: "ince", name: "İnce çizgi", note: "" },
    { id: "siyah", name: "Siyah gri", note: "" },
    { id: "renkli", name: "Renkli", note: "" },
    { id: "yazi", name: "Yazı", note: "Yazılacak metni aşağıya aynen yazın, dövme bu yazımla hazırlanır." },
    { id: "kapatma", name: "Eski dövmeyi kapatma", note: "Kapatılacak dövmenin net bir fotoğrafını ekleyin. Kapatma çizimi genelde eskisinden büyük olur." },
    { id: "karar", name: "Karar vermedim", note: "" }
  ],

  piercingPlaces: ["Kulak memesi", "Kulak kıkırdağı", "Burun", "Kaş", "Dudak", "Göbek"],

  // Photos of the studio's own work: { src, alt, sample: false }. [] hides the section. Never put generated or borrowed tattoos here.
  gallery: [],

  // Wording follows the health advice listed in TEMPLATE.md. Ask the owner for their own list later.
  prep: [
    "Dinlenmiş ve tok gelin.",
    "Bir gün önceden alkol almayın.",
    "Dövme yapılacak yeri açıkta bırakan rahat bir kıyafet giyin.",
    "O bölgede güneş yanığı veya yara varsa haber verin, günü değiştirelim.",
    "Kan sulandırıcı kullanıyorsanız, hamileyseniz, cilt hastalığınız veya alerjiniz varsa önce doktorunuza danışın ve bize bildirin.",
    "Kimliğinizi yanınıza alın. 18 yaşından küçüklere dövme yapmıyoruz."
  ],
  care: [
    { when: "İlk gün", text: "Bandı veya filmi sanatçınızın söylediği süre kadar tutun. Çıkarırken elleriniz temiz olsun, dövmeyi nazikçe yıkayıp temiz kağıt havluyla kurulayın." },
    { when: "İlk 2 ila 3 hafta", text: "Yıkadıktan sonra ince bir tabaka nemlendirici sürün. Kabukları koparmayın, kaşımayın. Yüzey genellikle bu sürede iyileşir." },
    { when: "Tamamen iyileşene kadar", text: "Deniz, havuz, sauna ve doğrudan güneşten uzak durun. Duş alabilirsiniz." },
    { when: "Sonrasında", text: "Güneşe çıkarken koruyucu krem sürün. Açılan veya boş kalan yer varsa fotoğrafını gönderin, rötuşa bakalım." }
  ],
  careWarning: "Artan kızarıklık, akıntı, ateş veya döküntü olursa doktora başvurun.",

  panel: {
    noun: "randevu", mode: "time",
    capacity: 1,
    resourceLabel: "Sanatçı",
    // Artists who work here. [] hides the question on the site.
    resources: [
      { id: "safak", name: "Şafak Bey" },
      { id: "soner", name: "Soner Bey" }
    ],
    itemLabel: "İşlem", itemsTitle: "İşlemler ve fiyatlar", itemsTab: "Fiyatlar",
    rowFields: ["Bölge", "Boyut"],
    messages: {
      // The panel cannot tell services apart: texts without a service in their label must be right for a session, a consultation and a piercing.
      confirm: { label: "Onay mesajı", text: "Merhaba {ad}, {tarih} saat {saat} için randevunuz onaylandı. İşlem: {hizmet}. Kimliğinizi yanınıza alın. İlaç kullanıyorsanız, hamileyseniz, alerjiniz veya cilt hastalığınız varsa işlemden önce doktorunuza danışın ve bize yazın. {isletme}" },
      prep: { label: "Seans hazırlığı", on: ["ok"], items: ["seans"], text: "Merhaba {ad}, {tarih} saat {saat} dövme seansınıza dinlenmiş ve tok gelin, bir gün önceden alkol almayın, dövme yapılacak yeri açıkta bırakan rahat bir kıyafet giyin. {isletme}" },
      deposit: { label: "Kapora bilgisi", on: ["new", "ok"], text: "Merhaba {ad}, {tarih} saat {saat} için yerinizi ayırıyorum. Randevu kapora ile kesinleşiyor, tutarı ve hesap bilgisini hemen gönderiyorum. Dekontu buraya atmanız yeterli. {isletme}" },
      remind: { label: "Hatırlatma", text: "Merhaba {ad}, {tarih} saat {saat} randevunuzu hatırlatmak istedim. Gelemeyecekseniz bugün yazın, saati başkasına verelim. {isletme}" },
      care: { label: "Dövme ve piercing bakımı", on: ["done"], text: "Merhaba {ad}, işlem yapılan yere yalnızca temiz ellerle dokunun ve size anlattığımız şekilde temizleyin. Kabukları koparmayın, kaşımayın. Tamamen iyileşene kadar deniz, havuz ve saunadan uzak durun. Artan kızarıklık, akıntı veya ateş olursa doktora başvurun. {isletme}" },
      touchup: { label: "Rötuş kontrolü", on: ["done"], text: "Merhaba {ad}, {tarih} günü yaptığımız dövme iyileşmiş olmalı. Açılan veya boş kalan yer var mı? Bir fotoğraf gönderin, gerekirse rötuş için gün ayarlayalım. {isletme}" }
    },
    recall: { title: "Rötuş kontrolü zamanı gelenler", hint: "Dövmesinin üstünden bir ay geçenler. Dokunun, mesajı gönderin.", message: "touchup" },
    samples: [
      { name: "Ece T.", inDays: 3, time: "19:00", minutes: 120, resource: "safak", items: ["seans"], status: "new", summary: [["Bölge", "Sol ön kol"], ["Boyut", "9 cm"], ["Biçim", "Yatay"], ["Tarz", "Yazı"], ["Metin", "Defne"], ["İlk dövmesi", "Evet"]], photos: ["assets/ornek-talep.jpg"] },
      { name: "Mert K.", inDays: 0, time: "15:00", minutes: 180, resource: "safak", items: ["seans"], summary: [["Bölge", "Sağ üst kol"], ["Boyut", "14 cm"], ["Tarz", "Siyah gri"]] },
      { name: "Seda A.", inDays: 0, time: "18:00", minutes: 30, resource: "soner", items: ["gorusme"], summary: [["Bölge", "Sırt"], ["Boyut", "20 cm"], ["Tarz", "Eski dövmeyi kapatma"]] },
      { name: "Okan D.", inDays: 1, time: "13:00", minutes: 240, resource: "safak", items: ["seans"], summary: [["Bölge", "Sol bacak"], ["Boyut", "18 cm"], ["Biçim", "Dikey"], ["Tarz", "Renkli"]] },
      { name: "İrem S.", inDays: 1, time: "14:00", minutes: 30, resource: "soner", items: ["piercing"], summary: [["Bölge", "Kulak kıkırdağı"]] },
      { name: "Kaan B.", inDays: 2, time: "17:00", minutes: 120, resource: "soner", items: ["seans"], summary: [["Bölge", "Sağ ön kol"], ["Boyut", "8 cm"], ["Tarz", "İnce çizgi"]] },
      { name: "Derya M.", inDays: -29, time: "16:00", minutes: 120, resource: "safak", items: ["seans"], status: "done", summary: [["Bölge", "Boyun"], ["Boyut", "6 cm"]] },
      { name: "Volkan Ş.", inDays: -34, time: "20:00", minutes: 240, resource: "safak", items: ["seans"], status: "done", summary: [["Bölge", "Sol üst kol"], ["Boyut", "17 cm"], ["Biçim", "Dikey"]] }
    ]
  },

  // Quoting Google reviews is off by default, see TEMPLATE.md. With [] the page shows rating, count and a link instead.
  reviews: []
};
