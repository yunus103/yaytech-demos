/* Annotated example: Ustam Dizayn, Beylikdüzü, the business this template was designed for.
   Use it as a reference for tone and structure only. Never copy its data into another site. */
const SITE = {
  business: {
    name: "Ustam Dizayn",                 // the listing says "Ustam Dizayn Cam ve Alüminyum Sistemleri Sanayi Ticaret Ltd. Şti."; the short real name is used in messages and the panel
    shortName: "Ustam Dizayn",            // header, up to about 24 characters
    phone: "0544 541 84 63",
    whatsapp: "905445418463",             // digits only, starts with 90
    address: "Yakuplu, 108. Sk. No: 21, 34524 Beylikdüzü / İstanbul",
    mapsQuery: "Ustam Dizayn Cam ve Alüminyum Sistemleri Yakuplu Beylikdüzü",
    mapsUrl: "https://maps.google.com/?cid=7386425468757504162",   // link of the Google listing; "" builds a search link from mapsQuery
    instagram: "",                        // handle without @; "" hides the link
    rating: 5,                            // null hides the rating line
    reviewCount: 42,
    ratingDate: "24 Aralık 2026"          // the day rating and count were read from Google, shown beside them
  },

  // Monday first, [open, close] in hours (9.5 = 09:30), null = closed.
  hours: [[9, 19], [9, 19], [9, 19], [9, 19], [9, 19], [9, 15], null],
  hoursText: "Hafta içi 09:00 – 19:00, cumartesi 09:00 – 15:00, pazar kapalı",

  theme: { bg: "#FFFFFF", surface: "#E6EBED", accent: "#00677F", onAccent: "#FFFFFF", ink: "#17242B" },

  // sample: true shows "Örnek görsel" on the photo. Set it to false only for the business's own photos.
  images: {
    logo: "",                             // optional, "assets/logo.png"; replaces the name in the header
    view: { src: "/_t/cambalkon/media/manzara.webp", sample: true },   // seen through the glass; a view without railing or frame
    finished: { src: "/_t/cambalkon/media/hero.webp", mobile: "/_t/cambalkon/media/hero-m.webp", alt: "Yüksek katta cam balkon, kanatların yarısı katlanıp açılmış, içeride masa ve iki sandalye", sample: true },
    work: { src: "/_t/cambalkon/media/montaj.webp", alt: "İki usta cam kanadı vantuzla kaldırıp raya yerleştiriyor", sample: true },
    rail: { src: "/_t/cambalkon/media/ray.webp", alt: "Bir el cam kanadı alüminyum ray üzerinde kaydırıyor", sample: true },
    open: { src: "/_t/cambalkon/media/acik.webp", alt: "Balkonun kenarında üst üste toplanmış cam kanatlar", sample: true }
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde cam balkon, veranda ve sürgülü cam",
      text: "Balkonunuzun ölçüsünü girin, kaç cam kanat gerektiğini görün. Aynı ölçüyle keşif günü seçin."
    },
    visit: "Seçtiğiniz gün gelir, ölçüyü yerinde alırız. Fiyat bu ölçüyle kesinleşir."
  },

  // { title, text }: one plain fact about how they work, or a short answer to a frequent question, shown under the balcony. null = none.
  highlight: null,

  // The balcony drawing. All measures in cm.
  glazing: {
    maxPanel: 62,                         // widest single pane; the number of panes follows from it
    start: { width: 360, height: 155, left: 120, right: 120 },
    limits: { width: [100, 800], side: [60, 300], height: [100, 300] },
    // color and opacity: how the glass tints the view.
    glass: [
      { id: "seffaf", name: "Şeffaf", color: "#BFDAD8", opacity: 0.16 },
      { id: "fume", name: "Füme", color: "#1F272B", opacity: 0.56 }
    ],
    profiles: [
      { id: "gri", name: "Gri", color: "#B4BABD" },
      { id: "antrasit", name: "Antrasit", color: "#3A4146" },
      { id: "beyaz", name: "Beyaz", color: "#F4F5F3" },
      { id: "kahve", name: "Kahve", color: "#5A4232" }
    ]
  },

  /* balcony: true puts the item into the drawing; glassMm is the pane thickness used there. With two or more of them the visitor chooses.
     All other items are listed under the photo and get two plain size fields. size: labels of these two fields, measure: where to measure from.
     price: TL per unit, null when unknown; the owner edits it in the panel. A price on a balcony item gives an approximate total. */
  items: [
    { id: "tekcam", name: "Tek camlı cam balkon", short: "Tek cam", balcony: true, glassMm: 8, price: null, unit: "m² fiyatı", repeatDays: 365 },
    { id: "isicam", name: "Isıcamlı cam balkon", short: "Isıcam", balcony: true, glassMm: 20, price: null, unit: "m² fiyatı", repeatDays: 365 },
    { id: "veranda", name: "Veranda", price: null, unit: "m² fiyatı", size: ["Genişlik", "Derinlik"], measure: "Genişliği duvar boyunca, derinliği duvardan öne doğru ölçün.", text: "Teras veya bahçe için alüminyum taşıyıcılı, cam ya da panel çatılı kapama." },
    { id: "surgulu", name: "Sürgülü cam", price: null, unit: "m² fiyatı", measure: "Yüksekliği yerden, korkuluk varsa üstünden tavana kadar ölçün.", text: "Kanatlar birbirinin arkasına kayar, içeriye doğru açılmaz." },
    { id: "giyotin", name: "Giyotin cam", price: null, unit: "m² fiyatı", measure: "Yüksekliği yerden, korkuluk varsa üstünden tavana kadar ölçün.", text: "Camlar yukarı aşağı hareket eder. Veranda ve kafe önlerinde kullanılır." },
    { id: "pvc", name: "PVC pencere ve kapı", price: null, unit: "m² fiyatı", text: "Eski doğramanın değişimi, çift camlı pencere ve balkon kapısı." },
    { id: "binakapisi", name: "Bina giriş kapısı", price: null, unit: "m² fiyatı", text: "Apartman ve iş yeri girişleri için alüminyum ve camlı kapı." },
    { id: "dusakabin", name: "Duşakabin", price: null, unit: "adet fiyatı", text: "Banyonuzun ölçüsüne göre kesilen temperli cam." },
    { id: "sineklik", name: "Sineklik", price: null, unit: "adet fiyatı", text: "Pencere ve kapı ölçüsüne göre plise veya sürgülü." }
  ],

  // Measure visits: parts of a day. A part is offered only on days when the business is open for all of it.
  visit: {
    parts: [
      { label: "Sabah", time: "09:00", minutes: 180 },
      { label: "Öğle", time: "12:00", minutes: 180 },
      { label: "İkindi", time: "15:00", minutes: 180 }
    ]
  },

  // From the visit to the finished balcony. Confirm with the owner. [] hides the section.
  process: [
    { title: "Keşif", text: "Seçtiğiniz gün gelir, balkonu yerinde ölçeriz. Cam ve profil rengini örnekten seçersiniz." },
    { title: "Teklif", text: "Ölçü, cam ve profil belli olunca fiyatı yazılı göndeririz." },
    { title: "Üretim", text: "Camlar balkonunuzun ölçüsüne göre kesilir, sonra temperlenir. Bu yüzden onaydan sonra ölçü değiştirilemez." },
    { title: "Montaj", text: "Önce raylar takılır, sonra kanatlar yerleştirilir. Açıp kapatmayı birlikte deneriz." }
  ],

  // Frequent questions. photo: "rail" or "open" shows that picture beside the answer.
  questions: [
    { q: "Apartmanda cam balkon için izin gerekir mi?", a: "Cam balkon için yönetim planınıza bakın ve kat maliklerinin yazılı onayını alın. Kat Mülkiyeti Kanunu'na göre ortak yerlerdeki değişiklikte beşte dört çoğunluk aranır. Kuralları yöneticinizden öğrenebilirsiniz." },
    { q: "Tek cam mı, ısıcam mı?", a: "Tek camlı sistem rüzgarı ve yağmuru büyük ölçüde keser, tam yalıtım sağlamaz. Isıcam ısı ve ses yalıtımını artırır. Balkonu kışın da kullanacaksanız ikisinin fiyatını birlikte isteyin." },
    { q: "Camları ve rayı nasıl temizlerim?", a: "Camları yumuşak bez ve sabunlu suyla silin, alt raydaki toz ve kumu temizleyin, su tahliye deliklerini açık tutun. Aşındırıcı temizleyici kullanmayın.", photo: "rail" },
    { q: "Rüzgarlı havada nelere dikkat etmeliyim?", a: "Rüzgar dayanımı sisteme ve ölçüye göre değişir. Fırtınada kanatları kapalı ve kilitli tutun." },
    { q: "Açılan camlar nerede durur?", a: "Kanatlar rayın bir ucunda yan yana toplanır, balkonun geri kalanı açık kalır. Kendi ölçünüzle kaç kanat toplandığını yukarıdaki çizimde görebilirsiniz.", photo: "open" }
  ],

  panel: {
    noun: "keşif", mode: "time",
    capacity: 1,                          // teams that measure at the same time
    resources: [],                        // e.g. two people who measure: [{ id: "a", name: "…" }]
    itemLabel: "Ürün", itemsTitle: "Ürünler ve fiyatlar", itemsTab: "Fiyatlar",
    rowFields: ["Ölçü"],                  // shown in every record row
    messages: {
      confirm: { label: "Keşif onayı", text: "Merhaba {ad}, keşif randevunuz onaylandı: {tarih}, saat {saat} sonrası. Adres: {Adres}. Yola çıkarken haber veririz. {isletme}" },
      remind: { label: "Keşif hatırlatması", text: "Merhaba {ad}, {tarih}, saat {saat} sonrası ölçü almaya geliyoruz. Evde olamayacaksanız bu mesaja yazmanız yeterli. {isletme}" },
      quote: { label: "Teklif hazır", on: ["ok", "done"], text: "Merhaba {ad}, teklifiniz hazır: {hizmet}, {Ölçü}. Teklifi bu mesajın altına ekliyoruz, sorularınızı buradan yazabilirsiniz. {isletme}" },
      mount: { label: "Montaj günü", on: ["ok", "done"], text: "Merhaba {ad}, siparişiniz montaja hazır: {hizmet}. Size uyan iki günü yazar mısınız? Montajdan önce balkonu boşaltmanız yeterli. {isletme}" },
      care: { label: "Yıllık bakım", text: "Merhaba {ad}, cam balkonunuzu yaptıralı yaklaşık bir yıl oldu. Rayları temizleyip kanat ayarına bakmamızı isterseniz size uyan günü yazın. {isletme}" }
    },
    recall: { title: "Bakım zamanı gelenler", hint: "Cam balkonunu yaklaşık bir yıl önce yaptıranlar. Dokunun, ray temizliği ve ayar için mesaj gönderin.", message: "care" },
    samples: [
      { name: "Hülya D.", inDays: 0, time: "15:00", minutes: 180, items: ["isicam"], summary: [["Ölçü", "420 x 160\u00a0cm, 6,7\u00a0m²"], ["Şekil", "Düz, 7 kanat"], ["Cam", "Şeffaf"], ["Profil", "Antrasit"], ["Adres", "Barış Mahallesi, Beylikdüzü"], ["Kat", "6"]] },
      { name: "Orhan T.", inDays: 1, time: "09:00", minutes: 180, items: ["veranda"], summary: [["Ölçü", "600 x 350\u00a0cm"], ["Adres", "Gürpınar Mahallesi, Beylikdüzü"], ["Kat", "Zemin"]] },
      { name: "Sevgi A.", inDays: 2, time: "12:00", minutes: 180, items: ["tekcam"], status: "new", summary: [["Ölçü", "yan\u00a0140, ön\u00a0400, cam yüksekliği 155\u00a0cm, 8,4\u00a0m²"], ["Şekil", "L balkon, yan taraf solda (içeriden), 10 kanat"], ["Cam", "Füme"], ["Profil", "Gri"], ["Adres", "Yakuplu Mahallesi, Beylikdüzü"], ["Kat", "3"]] },
      { name: "Kemal B.", inDays: 4, time: "09:00", minutes: 180, items: ["binakapisi"], summary: [["Ölçü", "180 x 240\u00a0cm"], ["Adres", "Adnan Kahveci Mahallesi, Beylikdüzü"], ["Kat", "Zemin"]] },
      { name: "Nermin K.", inDays: -368, time: "12:00", minutes: 180, items: ["tekcam"], status: "done", summary: [["Ölçü", "380 x 155\u00a0cm, 5,9\u00a0m²"]] },
      { name: "Tarık Ö.", inDays: -359, time: "09:00", minutes: 180, items: ["isicam"], status: "done", summary: [["Ölçü", "500 x 150\u00a0cm, 7,5\u00a0m²"]] }
    ]
  },

  // Quotes stay off: reviews without purchase verification may not be used in advertising. The rating line links to Google instead.
  reviews: []
};
