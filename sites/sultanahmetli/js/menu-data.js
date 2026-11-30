// Menu content. `price` values are placeholders and are intentionally not rendered
// until the restaurant sends its list. `img` is a transparent top-down cutout; items
// without one stay typographic. `sig` marks the house signature dishes.
// tags: "paylasim" (for sharing), "acili" (spicy), "vejetaryen"
window.MENU = [
  {
    id: "kahvalti",
    name: "Kahvaltı",
    note: "Her gün 09.00'dan itibaren.",
    items: [
      { id: "menemen", name: "Bakır Sahanda Menemen", desc: "Domates, köy biberi ve tereyağında yumurta. İsterseniz kaşarlı.", price: 260, img: "img/gen/menemen.webp", tags: ["vejetaryen"] },
      { id: "serpme", name: "Sultanahmetli Serpme Kahvaltı", desc: "Peynir çeşitleri, zeytinler, ev reçelleri, kaymak ve petek bal, söğüş, bakır sahanda menemen ya da sucuklu yumurta, pişi, sigara böreği, simit ve köy ekmeği. Demlik çay ile.", price: 1450, sig: true, tags: ["paylasim"], portion: "2 kişilik" },
      { id: "koy", name: "Köy Kahvaltı Tabağı", desc: "Beyaz peynir, kaşar, zeytin, domates, salatalık, haşlanmış yumurta, bal, kaymak ve tereyağı.", price: 520, tags: ["vejetaryen"], portion: "Tek kişilik" },
      { id: "sucuk", name: "Sucuklu Yumurta", desc: "Kasap sucuğu ve gezen tavuk yumurtası, bakır sahanda.", price: 290, img: "img/gen/sucuk-egg.webp" },
      { id: "peynirtabagi", name: "Peynir Tabağı", desc: "Beyaz peynir, kaşar ve dil peyniri, kekik ile.", price: 280, img: "img/gen/peynir.webp", tags: ["vejetaryen"] },
      { id: "pisi", name: "Pişi Tabağı", desc: "Sıcak pişi ve sigara böreği, yanında reçel.", price: 190, tags: ["vejetaryen"] },
      { id: "zeytin", name: "Zeytin Tabağı", desc: "Yeşil ve siyah zeytin, zeytinyağı ile.", price: 160, img: "img/gen/zeytin.webp", tags: ["vejetaryen"] },
      { id: "recel", name: "Ev Reçelleri", desc: "Vişne, incir ve kayısı reçeli.", price: 160, img: "img/gen/recel.webp", tags: ["vejetaryen"] },
      { id: "gozleme", name: "Peynirli Gözleme", desc: "Sacda pişen ince yufka, beyaz peynir ve maydanoz.", price: 260, tags: ["vejetaryen"] },
      { id: "kaymak", name: "Kaymak ve Petek Bal", desc: "Manda kaymağı, süzme petek bal ve sıcak ekmek.", price: 240, img: "img/gen/bal-kaymak.webp", tags: ["vejetaryen"] },
      { id: "sogus", name: "Söğüş Tabağı", desc: "Domates, salatalık ve mevsim yeşillikleri.", price: 150, img: "img/gen/salata.webp", tags: ["vejetaryen"] },
      { id: "omlet", name: "Kaşarlı Omlet", desc: "Üç yumurta, eritilmiş kaşar ve yeşillik.", price: 230, tags: ["vejetaryen"] },
      { id: "simit", name: "Simit Sepeti", desc: "Günlük taze simit, açma ve köy ekmeği.", price: 120, img: "img/gen/simit.webp", tags: ["vejetaryen"] }
    ]
  },
  {
    id: "baslangic",
    name: "Çorba ve başlangıçlar",
    items: [
      { id: "mercimek", name: "Mercimek Çorbası", desc: "Süzme kırmızı mercimek, tereyağında pul biber ve limon.", price: 180, tags: ["vejetaryen"] },
      { id: "sigara", name: "Sigara Böreği", desc: "Altı adet, beyaz peynir ve maydanoz.", price: 210, img: "img/gen/borek.webp", tags: ["vejetaryen"] },
      { id: "ezogelin", name: "Ezogelin Çorbası", desc: "Kırmızı mercimek, bulgur ve nane.", price: 180, tags: ["vejetaryen"] },
      { id: "icli", name: "İçli Köfte", desc: "Bulgur kabuğunda cevizli kıyma, iki adet, yoğurt ile.", price: 260 },
      { id: "humus", name: "Humus", desc: "Tahinli nohut ezmesi, zeytinyağı ve kırmızı biber.", price: 220, tags: ["vejetaryen"] },
      { id: "patates", name: "Çıtır Patates", desc: "Elma dilim patates, ev yapımı sos ile.", price: 170, tags: ["vejetaryen"] }
    ]
  },
  {
    id: "ocakbasi",
    name: "Ocakbaşı",
    note: "Kebaplar lavaş, közlenmiş domates ve biber, sumaklı soğan ile gelir.",
    items: [
      { id: "karisik", name: "Sultanahmetli Karışık Izgara", desc: "Adana, kuzu pirzola, tavuk şiş, kanat ve ızgara köfte. Bulgur pilavı ve közlenmiş sebzelerle.", price: 1650, sig: true, tags: ["paylasim"], portion: "2 kişilik" },
      { id: "adana", name: "Adana Kebap", desc: "Zırhla çekilmiş kuzu eti, kuyruk yağı ve pul biber, kömür ateşinde.", price: 560, img: "img/gen/adana.webp", tags: ["acili"] },
      { id: "iskender", name: "İskender", desc: "Tırnak pide üzerinde döner, domates sosu, kızgın tereyağı ve yoğurt.", price: 620 },
      { id: "pirzola", name: "Kuzu Pirzola", desc: "Kemikli kuzu pirzola, kekik ve deniz tuzu ile.", price: 890 },
      { id: "beyti", name: "Beyti Sarma", desc: "Lavaşa sarılı kebap, domates sos ve yoğurt.", price: 620 },
      { id: "tavuksis", name: "Tavuk Şiş", desc: "Yoğurtlu ve baharatlı marinasyonda tavuk göğsü.", price: 440 },
      { id: "urfa", name: "Urfa Kebap", desc: "Acısız zırh kıyması, isot ile.", price: 560 },
      { id: "kofte", name: "Izgara Köfte", desc: "Dana ve kuzu karışımı, piyaz ile.", price: 450 },
      { id: "kanat", name: "Kanat Izgara", desc: "Baharatlı tavuk kanat, közde.", price: 420, tags: ["acili"] }
    ]
  },
  {
    id: "firin",
    name: "Taş fırın",
    items: [
      { id: "kiymali", name: "Kıymalı Pide", desc: "İnce açılmış hamur, dana kıyma, domates ve biber.", price: 380, img: "img/gen/pide.webp" },
      { id: "kasarli", name: "Kaşarlı Pide", desc: "Bol kaşar ve tereyağı.", price: 360, tags: ["vejetaryen"] },
      { id: "lahmacun", name: "Lahmacun", desc: "Odun fırınında ince lahmacun, yeşillik ve limon ile.", price: 160, img: "img/gen/lahmacun.webp", tags: ["acili"] },
      { id: "kusbasili", name: "Kuşbaşılı Pide", desc: "Dana kuşbaşı, domates ve biber.", price: 440 },
      { id: "karisikpide", name: "Karışık Pide", desc: "Kıyma, kaşar, sucuk ve yumurta.", price: 420 },
      { id: "pizza", name: "Karışık Pizza", desc: "Taş fırında ince hamur, mozzarella, sucuk, mantar ve biber.", price: 420 }
    ]
  },
  {
    id: "dunya",
    name: "Dünya mutfağı",
    items: [
      { id: "burger", name: "Sultanahmetli Burger", desc: "180 g dana köfte, cheddar, karamelize soğan ve ev sosu, patates ile.", price: 480, img: "img/gen/burger.webp" },
      { id: "bonfile", name: "Izgara Bonfile", desc: "Dana bonfile, tereyağlı patates püresi ve sote sebze.", price: 1150 },
      { id: "fettuccine", name: "Tavuklu Fettuccine Alfredo", desc: "Krema, parmesan ve mantar sosunda tavuk.", price: 420 },
      { id: "sezar", name: "Tavuklu Sezar Salata", desc: "Marul, ızgara tavuk, kruton, parmesan ve sezar sos.", price: 380 },
      { id: "noodle", name: "Sebzeli Noodle", desc: "Wokta sebze ve soya sos. Tavuklu da olur.", price: 360, tags: ["vejetaryen"] },
      { id: "sandvic", name: "Tavuklu Sandviç", desc: "Izgara tavuk, cheddar ve hardallı mayonez, patates ile.", price: 340 },
      { id: "mista", name: "Salata Mista", desc: "Mevsim yeşillikleri, nar ekşisi ve zeytinyağı.", price: 280, tags: ["vejetaryen"] }
    ]
  },
  {
    id: "tatli",
    name: "Tatlılar",
    items: [
      { id: "kunefe", name: "Künefe", desc: "Hatay peyniriyle tel kadayıf, şerbet ve Antep fıstığı. Pişmesi 15 dakika sürer.", price: 290, img: "img/gen/kunefe.webp", tags: ["vejetaryen"] },
      { id: "sansebastian", name: "San Sebastian", desc: "Yanık yüzlü cheesecake, sıcak Belçika çikolatası ile.", price: 280, tags: ["vejetaryen"] },
      { id: "baklava", name: "Fıstıklı Baklava", desc: "Dört dilim, Antep fıstığı. İsterseniz dondurmalı.", price: 340, img: "img/gen/baklava.webp", tags: ["vejetaryen"] },
      { id: "sutlac", name: "Fırın Sütlaç", desc: "Toprak kapta, üzeri kızarmış.", price: 190, tags: ["vejetaryen"] },
      { id: "tiramisu", name: "Tiramisu", desc: "Mascarpone, espresso ve kakao.", price: 260, tags: ["vejetaryen"] },
      { id: "sufle", name: "Çikolatalı Sufle", desc: "Akışkan içli, vanilyalı dondurma ile.", price: 260, tags: ["vejetaryen"] },
      { id: "magnolia", name: "Magnolia", desc: "Muzlu ya da çilekli, bisküvili.", price: 220, tags: ["vejetaryen"] }
    ]
  },
  {
    id: "sicak",
    name: "Sıcak içecekler",
    items: [
      { id: "turkkahvesi", name: "Türk Kahvesi", desc: "Cezvede, lokum ile.", price: 120, img: "img/gen/coffee.webp" },
      { id: "salep", name: "Salep", desc: "Tarçınla, kış akşamları için.", price: 160 },
      { id: "latte", name: "Latte", desc: "Çift shot espresso ve süt.", price: 150 },
      { id: "cay", name: "Çay", desc: "İnce belli bardakta, taze demlenmiş.", price: 40, img: "img/gen/tea-glass.webp" },
      { id: "demlik", name: "Demlik Çay", desc: "İki kişilik demlik.", price: 180 },
      { id: "semaver", name: "Semaver Çay", desc: "Dört kişilik, masada demlenir.", price: 360, portion: "4 kişilik" },
      { id: "filtre", name: "Filtre Kahve", desc: "Günün çekirdeği.", price: 130 },
      { id: "sicakcikolata", name: "Sıcak Çikolata", desc: "Belçika çikolatası ve süt.", price: 160 }
    ]
  },
  {
    id: "soguk",
    name: "Soğuk içecekler",
    items: [
      { id: "limonata", name: "Ev Yapımı Limonata", desc: "Taze limon ve nane.", price: 150 },
      { id: "portakal", name: "Taze Portakal Suyu", desc: "Siparişle sıkılır.", price: 170 },
      { id: "ayran", name: "Yayık Ayranı", desc: "Bakır tasta, köpüklü.", price: 70 },
      { id: "smoothie", name: "Smoothie", desc: "Çilek ve muz ya da orman meyveleri.", price: 190 },
      { id: "sogukkahve", name: "Buzlu Latte", desc: "Espresso, süt ve buz.", price: 160 },
      { id: "soda", name: "Maden Suyu", desc: "Sade ya da meyveli.", price: 60 },
      { id: "su", name: "Su", desc: "33 cl.", price: 30 }
    ]
  }
];
