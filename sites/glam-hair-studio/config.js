const SITE = {
  business: {
    name: "GLAM Hair Studio",
    shortName: "GLAM Hair Studio",
    phone: "0530 575 15 14",
    whatsapp: "905305751514",
    address: "Brand İstanbul Park, Büyükşehir, Lokman Hekim Sk. No:3 5/K, 34520 Beylikdüzü / İstanbul",
    mapsQuery: "GLAM Hair Studio Beylikdüzü",
    instagram: "",
    rating: 4.5,
    reviewCount: 605
  },

  hours: [null, [9.5, 19], [9.5, 19], [9.5, 19], [9.5, 19], [9.5, 19], [9.5, 19]],
  hoursText: "Salıdan pazara 09:30 – 19:00, pazartesi kapalı",

  theme: { bg: "#FFFFFF", surface: "#F3EFF1", accent: "#7A1230", onAccent: "#FFFFFF", ink: "#1E1418" },

  images: {
    logo: null,
    hero: {
      src: "/_t/kuafor/media/hero.webp",
      wide: "/_t/kuafor/media/hero-d.webp",
      alt: "Kuaför salonunda saçı yapılan bir kadın",
      sample: true
    },

    photos: [
      { src: "/_t/kuafor/media/salon.webp", alt: "Kuaför salonunun içi", sample: true },
      { src: "/_t/kuafor/media/kesim.webp", alt: "Makasla saç kesimi", sample: true }
    ]
  },

  copy: {
    hero: {
      title: "Beylikdüzü'nde saç kesimi, boya ve röfle",
      text: "Brand İstanbul Park'tayız. Boş saatleri buradan görüp randevunuzu alabilirsiniz."
    },
    tones: "Bir tona dokunun, saçta nasıl durduğunu yakından görün. Seçtiğiniz ton randevunuza eklenir.",
    photoHint: "Saçınızın bugünkü hali veya istediğiniz model",
    photos: {
      title: "Salon",
      text: "Büyükşehir'de, Brand İstanbul Park içinde 5/K numaradayız."
    }
  },

  highlight: {
    title: "Renk işleminden önce fiyat sormak isterseniz",
    text: "Randevu formuna saçınızın bugünkü halinin ve istediğiniz modelin fotoğrafını ekleyin. Salon size saçınızı görerek cevap versin."
  },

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
    { id: "nem", name: "Nem bakımı", group: "Bakım", minutes: 30, price: null }
  ],

  team: [
    { id: "hakan", name: "Hakan Bey" },
    { id: "anil", name: "Anıl Bey" },
    { id: "ugur", name: "Uğur Bey" }
  ],

  reviews: [
    { who: "Dilara A.", person: "hakan", text: "Yıllardır saç rengimi Hakan Bey'e emanet ediyorum. Özellikle beyaz ve platin sarı gibi elde edilmesi ve korunması oldukça özen isteyen tonlarda gösterdiği ustalık ve titizlik gerçekten takdire değer." },
    { who: "Sena K.", person: "anil", text: "İzmir'den görüp geldim, ilk defa saçımı yaptıracağım için çok tereddütlerim vardı. Anıl Bey ve çalışma arkadaşları beni dinleyerek o endişeyi öyle güzel aldı ki işleme başlandığında çok rahattım." },
    { who: "Kübra T.", text: "İkinci kez renklendirme için gittiğim bir kuaför. İlkinde de memnun kalmıştım, şu anda da memnunum. Boyamayı bırakın, basit bir ön kesim bile fark hissettiriyor." },
    { who: "Begum K.", text: "Hem saç kesimi hem de boya için gittim ve sonuçtan gerçekten çok memnun kaldım. Ne istediğimi dinleyip tam içime sinen bir sonuç ortaya çıkardılar." }
  ],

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

    samples: [
      { name: "Ayşe K.", inDays: 0, time: "11:00", minutes: 45, resource: "hakan", items: ["kesim"] },
      { name: "Merve D.", inDays: 0, time: "14:00", minutes: 180, resource: "anil", items: ["rofle"] },
      { name: "Zeynep T.", inDays: 1, time: "09:30", minutes: 120, resource: "hakan", items: ["boya"] },
      { name: "Seda Y.", inDays: 1, time: "10:00", minutes: 75, resource: "ugur", items: ["kesim", "fon"] },
      { name: "Elif D.", inDays: 2, time: "15:30", minutes: 30, resource: "ugur", items: ["fon"], status: "new" },
      { name: "Derya A.", inDays: 3, time: "12:00", minutes: 240, resource: "hakan", items: ["platin"], summary: [["İstenen ton", "Platin"]] },
      { name: "Nurcan S.", inDays: -43, time: "16:00", minutes: 90, resource: "anil", items: ["dipboya"], status: "done" }
    ]
  }
};

SITE.panel.resources = SITE.team;
