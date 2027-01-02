const openDay = n => n + ((new Date().getDay() + n) % 7 === 0 ? 1 : 0);

const SITE = {
  business: {
    name: "Köse Mobilya Marangoz Atölyesi",
    shortName: "Köse Mobilya",
    phone: "0542 554 47 60",
    whatsapp: "905425544760",
    address: "Kayışdağı Mahallesi, Nusret Sokak No:39/A, 34755 Ataşehir / İstanbul",
    mapsQuery: "Köse Mobilya Marangoz Atölyesi Ataşehir",
    instagram: "",
    areas: "",
    rating: 5,
    reviewCount: 73
  },
  hours: [[8.5, 18.5], [8.5, 18.5], [8.5, 18.5], [8.5, 18.5], [8.5, 18.5], [8.5, 16], null],
  hoursText: "Hafta içi 08:30 – 18:30, cumartesi 08:30 – 16:00, pazar kapalı",
  theme: { bg: "#FFFFFF", surface: "#F4F0EF", accent: "#4B2A1E", onAccent: "#FFFFFF", ink: "#221713" },

  images: {
    logo: "",
    hero: { src: "/_t/tadilat/media/mutfak-sonra.webp", alt: "Yeşil dolaplı, açık renk tezgahlı mutfak", sample: true },
    heroMobile: null,
    works: { src: "/_t/tadilat/media/montaj.webp", alt: "Usta mutfak dolabının menteşesini takıyor", sample: true },
    process: { src: "/_t/tadilat/media/olcu.webp", alt: "Usta şerit metreyle duvarı ölçüyor", sample: true }
  },

  copy: {
    hero: {
      title: "Ataşehir'de ölçüye göre mobilya",
      text: "Beğendiğiniz modelin resmini ve ölçüyü gönderin, keşif gününü seçin.",
      measureItem: "mutfak",
      question: "Mutfak dolabınız yaklaşık kaç metre?"
    },
    reviewsTitle: "Müşteriler en çok işçilikten söz etmiş",
    contactTitle: "Atölyemiz Kayışdağı'nda"
  },

  highlight: {
    title: "İstediğiniz modelin resmini gönderin",
    text: "Beğendiğiniz modelin resmini keşif talebine ekleyin, ölçüye geldiğimizde üzerinden konuşalım."
  },

  reviews: [
    { who: "Ahmet B.", job: "Gardırop", text: "Fatih'ten kalkıp Kayışdağı'na kadar özellikle gidip Köse Mobilya ile çalıştım. Verdiğim örnek görseli birebir yapabileceklerini söylediler, ortaya çıkan iş beklentimin de üstünde oldu. Bu memnuniyetten sonra kendilerine masa siparişi de verdim." },
    { who: "Müge", job: "Portmanto", text: "Yaptırdığımız portmantodan çok memnun kaldık, Emrah Bey'e ve tüm ekibe iletişimleri ve işçilikleri için teşekkür ederiz." },
    { who: "Tuba Y.", job: "", text: "İşçilik gerçekten harika, kullanılan malzeme kaliteli. Ortaya çıkan sonuç tam istediğimden de güzel oldu." },
    { who: "Buse A.", job: "", text: "Emrah Bey ve ekibi çok profesyonel ve hızlı şekilde çalışıyorlar, ortaya da harika bir işçilik çıkıyor." }
  ],

  items: [
    { id: "mutfak", name: "Mutfak dolabı", text: "Mutfağınızın ölçüsüne göre alt dolap, üst dolap ve çekmeceler.", price: null, unit: "metre", tasks: ["Alt dolap", "Üst dolap", "Boy dolabı", "Çekmece"], measure: { label: "Dolap boyu", unit: "m", min: 1, max: 12, step: 0.05, value: 3.2 } },
    { id: "gardirop", name: "Gardırop", text: "Odanızın duvarına göre genişlik, yükseklik ve iç bölmeler.", price: null, unit: "metre", tasks: ["Askılık", "Raf", "Çekmece", "Ayna"], measure: { label: "Gardırop genişliği", unit: "m", min: 0.5, max: 10, step: 0.05, value: 2.4 } },
    { id: "portmanto", name: "Portmanto", text: "Giriş için askılık, ayakkabılık ve oturma yeri.", price: null, unit: "metre", tasks: ["Askılık", "Ayakkabılık", "Ayna", "Oturma yeri"], measure: { label: "Portmanto genişliği", unit: "m", min: 0.5, max: 6, step: 0.05, value: 1.4 } },
    { id: "masa", name: "Masa", text: "Kullanacağınız yere ve kişi sayısına göre masa.", price: null, unit: "metre", tasks: ["Yemek masası", "Çalışma masası"], measure: { label: "Masa boyu", unit: "m", min: 0.5, max: 5, step: 0.05, value: 1.6 } }
  ],

  comparisons: [],

  process: [
    { title: "Keşif", text: "Seçtiğiniz gün ve saatte gelip ölçü alırız, istediğiniz modeli konuşuruz." },
    { title: "Teklif", text: "Keşiften sonra teklifi hazırlayıp size göndeririz." },
    { title: "Yapım", text: "Teklifi onayladığınızda mobilyanızı Kayışdağı'ndaki atölyemizde yaparız." },
    { title: "Kurulum", text: "Parçaları paketli getirir, evinizde kurarız." }
  ],
  offerList: [],

  survey: {
    minutes: 60, step: 60,
    start: ["En kısa zamanda", "Bir ay içinde", "Üç ay içinde", "Henüz belli değil"]
  },

  panel: {
    noun: "keşif", mode: "time", capacity: 1, holdNew: true,
    resources: [],
    itemLabel: "İş", itemsTitle: "İşler ve birim fiyatlar", itemsTab: "Fiyatlar",
    messages: {
      confirm: { label: "Keşif onayı", text: "Merhaba {ad}, keşif randevunuz {tarih} saat {saat} olarak onaylandı. İş: {hizmet}. Açık adresi veya konumu bu mesaja yazabilir misiniz? {isletme}" },
      remind: { label: "Keşif hatırlatması", text: "Merhaba {ad}, {tarih} saat {saat} keşif randevumuzu hatırlatmak isteriz. Uygun değilse haber vermeniz yeterli. {isletme}" },
      offer: { label: "Teklif hazır", text: "Merhaba {ad}, teklifiniz hazır. İş: {hizmet}. Dosyayı bu mesajın altına ekliyoruz. Sorularınızı buradan yazabilirsiniz. {isletme}" }
    },
    samples: [
      { name: "Selin A.", inDays: openDay(0), time: "11:30", minutes: 60, items: ["gardirop"], summary: [["Gardırop", "Askılık, Çekmece. Gardırop genişliği 2,60 m"], ["Ne zaman başlansın", "Bir ay içinde"], ["Mahalle", "İçerenköy"]] },
      { name: "Kerem B.", inDays: openDay(1), time: "09:30", minutes: 60, items: ["portmanto"], summary: [["Portmanto", "Askılık, Ayakkabılık. Portmanto genişliği 1,20 m"], ["Ne zaman başlansın", "En kısa zamanda"], ["Mahalle", "Kayışdağı"]] },
      { name: "Nurcan Y.", inDays: openDay(2), time: "14:30", minutes: 60, items: ["mutfak"], status: "new", summary: [["Mutfak dolabı", "Alt dolap, Üst dolap. Dolap boyu 3,80 m"], ["Ne zaman başlansın", "Üç ay içinde"], ["Mahalle", "Küçükbakkalköy"]] },
      { name: "Emre K.", inDays: openDay(5), time: "10:30", minutes: 60, items: ["masa", "gardirop"], summary: [["Gardırop", "Raf, Ayna. Gardırop genişliği 1,80 m"], ["Masa", "Yemek masası. Masa boyu 1,80 m"], ["Mahalle", "Barbaros"]] }
    ]
  }
};
