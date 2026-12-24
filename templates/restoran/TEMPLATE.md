# Template: restoran

## Target
Köfte and kebab shops, pide and lahmacun places, lokanta, small restaurants, breakfast places, cafés with food. Not for cake shops (use `pasta`) and not for places whose main business is alcohol. Tone: plain and direct, "siz" form; no slogans, no praise of the food.
Signature: the menu is the shop's counter. Each plate stands on a piece of slate with its "Ekle" button below, name, price and ingredients stand beside it; dishes without a photo are plain lines. The visitor taps dishes and an order slip adds up.
The one job: read the menu with ingredients and allergens, put an order together and send it as a ready WhatsApp message.

Page order: hero, highlight (optional), menu with the order slip (beside the menu on desktop, a full-screen sheet on phones), table reservation, reviews (off by default), address with rating line and hours. The owner panel is at `/panel`, the table card at `/masa`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` and `masa.html` are never edited.

### Table mode
`https://<slug>.yaytechstudio.com/?masa=5` opens the same page for guests at table 5: no hero, "Masa 5" on top, the order goes to the waiter without name and phone, and two buttons call the waiter or ask for the bill. Each tap is a record in the panel: an order is confirmed there, a call for the waiter or the bill has one button, "İlgilenildi". The value may also be a name (`?masa=Bahçe 2`, up to 14 characters).
`/masa?masa=5` is the printable table card in A6 with shop name, table number, the legal notice and a marked empty square for the QR code. The footer links to it. In a demo the square stays empty: the QR code is made after the sale, with the final address.

## Ne işe yarar
Three sentences the seller can use as they are:
- Fiyatı değişen veya biten yemeği telefonunuzdan birkaç saniyede değiştirirsiniz, sitede ve masadaki karekodda aynı anda güncel görünür.
- 31 Aralık 2026'da başlayan içindekiler bilgisi yükümlülüğü ve alerjenler için her yemeğin yeri hazır, misafir tek dokunuşla görür.
- Gel al siparişi ve masa talebi aracı firma ve komisyon olmadan, hazır yazılmış mesaj olarak size gelir.

Say it exactly this way. Do not promise "menüyü bir daha bastırmazsınız" or "yasaya tam uyum": the price list at the door and on the tables stays an obligation, and the ingredients must come from the owner.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: sample menu, photos and sample requests are filled in and marked as samples.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name without keywords added on Google. It is the hero heading; over 24 characters it is set smaller. Do not change it after publishing: stored test records are tied to it. |
| business.shortName | yes | agent | Up to 12 characters. Not shown in this template, kept because all templates share the field. |
| business.phone | yes | lead-finder | Shown as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | Separate the address parts with ", ": lines break only there. mapsQuery: name + neighbourhood, as typed into Google Maps. |
| business.mapsUrl | no | lead-finder | Link of the Google listing, used for "Google yorumlarını okuyun". `""`: a search link is built from `mapsQuery`. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the button. |
| business.rating, reviewCount, ratingDate | no | lead-finder | One line under the address with a link to Google. Always with the day the numbers were read ("24 Aralık 2026"). Leave `null` below 4.5: line and link disappear. |
| hours | no | lead-finder | Monday first, `[open, close]`, `null` for a closed day, `9.5` = 09:30. Open past midnight: `[11, 25]` = 11:00 to 01:00. The whole field `null` when unknown: "Şu an açık" disappears and times between 11:00 and 22:00 are offered. |
| hoursText | no | agent | "Her gün 11:00 – 22:00". `""` hides it. |
| theme.* | yes | agent | See "Colours". |
| images.* | defaults given | inbox or sample | See "Images". |
| copy.hero.text | yes | agent | One sentence, up to 50 characters: neighbourhood + what is eaten here. "Beylikdüzü Kavaklı'da şiş köfte ve köfte ekmek." |
| highlight | no | agent | `{ title, text }`: one short band after the hero that answers a frequent question (parking, how to find the shop, whether there is a family room). Only known facts. `null` hides it. |
| menu.sample | yes | agent | `true` for every menu the owner has not confirmed: "Örnek menü" and "İçindekiler (örnek)" are written on the page. `false` only when dishes and recipes come from the owner. |
| menu.updated | with prices | user | Day of the price list, `"2026-12-24"`. A price change in the panel moves the shown date by itself. |
| menu.prepMinutes | default 20 | user | Minutes an order needs. The first pickup time offered is this many minutes from now; "En kısa sürede" is offered only if the shop stays open that long. |
| menu.qr | after the sale | agent | `"assets/karekod-{masa}.png"`, one QR image per table, each pointing to `/?masa=<no>`. `""` in demos. |
| items | defaults given | user / sample | See below. |
| panel | defaults given | template | Kinds of request, messages and samples. Texts may change; the resource ids `gelal` (takeaway), `masa` (reservation), `siparis` (order from a table) and `salon` (waiter or bill, `call: true`) are used by the code. The summary labels `Alacağı saat`, `Sipariş saati`, `Sipariş`, `Toplam`, `Dikkat` ("Alerji: süt") come from `app.js`: keep them in `rowFields` and in the messages. When a price is missing, `Toplam` is "..... TL" and the owner fills it in before sending the message. If the table count is known, add `capacity: <tables>` to the `masa` entry: full hours then show "dolu". |
| reviews | no | none | Stays `[]`, see "Legal limits". |

### items
One entry per dish, in menu order. Entries of one `group` stand together; the groups become the sticky bar.

| Field | Notes |
| --- | --- |
| id | Lowercase, unique, never changed later (prices from the panel are stored under it). |
| group | "Izgara", "Pide", "Kahvaltı", "İçecek". 3 to 7 groups, short names. |
| name, desc | The name as guests order it. `desc`: one plain sentence about what comes on the plate, no adjectives of praise. `""` is fine for drinks. |
| unit | Optional amount: "300 ml", "200 g", "2 kişilik". Only a known one. |
| price | TL with tax, the same as in the shop. Kuruş as `250.5`. `null` until the owner gives it, never a guess: a line above the menu then says "Fiyatını görmediğiniz ürünler için bize sorun." |
| ingredients | What is really in the dish, by its real name: "eritme peynir", not "kaşar"; "yer fıstığı", not "Antep fıstığı", if that is what is used. `""` writes "İçindekiler için bize sorun." |
| allergens | Ids: `gluten`, `kabuklu`, `yumurta`, `balik`, `yerfistigi`, `soya`, `sut`, `yemis`, `kereviz`, `hardal`, `susam`, `sulfit`, `acibakla`, `yumusakca` (the 14 allergens of the regulation). `[]` writes "Alerjen bilgisi için bize sorun."; the site never says that a dish is free of something. |
| kcal | Optional, per portion, only from the owner. |
| image | Optional `{ src, alt, sample }`. One photo per group is enough; put that dish first in its group. |

When you write a sample dish, use the usual recipe and check both fields against each other: bread, bulgur, flour, galeta unu, yufka → `gluten`; yogurt, butter, cheese, ayran → `sut`; tahin, simit → `susam`; nuts → `yemis`, peanut → `yerfistigi`; mayonnaise → `yumurta` and often `hardal`.

### Other kinds of shops
Replace the items, keep `menu.sample: true`, and replace the hero photo or leave it only if grilled meat is really on the menu.
- Pide, lahmacun: groups "Pide", "Lahmacun", "Çorba", "Salata", "Tatlı", "İçecek".
- Breakfast place: "Serpme kahvaltı" with unit "2 kişilik", "Yumurta", "Sıcaklar", "İçecek"; list what is on the serpme table in `ingredients`.
- Lokanta with a daily menu: "Bugün" as first group; the owner switches dishes on and off in the panel.
- A shop that takes no reservations: take the `masa` entry out of `panel.resources` and the two samples with `resource: "masa"` out of `panel.samples`; section, links and buttons for reservations hide. Without tables at all do the same with `siparis` and `salon`, then the link to the table card hides.

### Legal limits (eating places, Turkey, checked 24 December 2026)
- Allergens must be given to guests since 2020. Ingredients: all small eating places by 31 December 2026, energy (kcal) by 31 December 2027. Menu, board or QR code are accepted; a QR code counts only with a visible notice, which is why the notice on the table card is fixed text ([TESK 2026/069](https://www.tesk.org.tr/resimler/2026069.pdf)).
- Prices include KDV and carry a date; the template writes both. The printed price list at the door and on the tables stays an obligation, and a printed menu must be given on request ("Basılı menü isteyebilirsiniz." is on the page and stays).
- No "servis ücreti", "kuver" or "masa ücreti" anywhere. No alcohol: no photo, brand, price or offer.
- Not without a document from the owner: "helal sertifikalı", "organik", "katkısız", "ev yapımı", "glutensiz", "vegan".
- Reviews stay off: only reviews of people whose purchase is verified may be used in advertising. No quoted or paraphrased customer sentences and no customer names, also not in the hero or the highlight. The rating line with the link is enough.

### Ask the owner later
The real menu with prices, and on which day they were set; the recipe of every dish with the real names of cheese, oil and meat; allergens per dish; portion weights if they are written in the shop; number of tables and how they are numbered; whether orders by WhatsApp are wanted and until what hour; how long an order takes; whether tables can be reserved; own photos of dishes and room.

## Images
Every image has a sample in `media/`, so no file is needed. Own photos: drop them into `inbox/<slug>/`, rename them, then run `node scripts/optimize-images.mjs <slug>`, and set the path, a new `alt` and `sample: false`.

| Name in inbox | Field | Shape / size | Used for |
| --- | --- | --- | --- |
| `logo.*` | images.logo | any; transparent PNG that reads on a dark photo | Replaces the name in the hero (max 84 px high) and the favicon. Optional: the name in type is the default. |
| `hero.*` | images.hero | landscape, ≥ 1600 px, left half calm or dark | Hero from 768 px. |
| `hero-m.*` | images.heroMobile | portrait 3:4, ≥ 900 px wide, upper third calm or dark, food in the middle | Hero on phones. |
| `salon.*` | images.place | landscape, ≥ 1200 px | Beside "Masa ayırtın". |
| `<dish id>.*` | items[].image | square, from above, one whole plate in the middle | Cut to a circle on the slate. Photos on different backgrounds are fine, the circle hides them; a plate that is cut off is not. |
| `og.*` | none | 1200×630 | WhatsApp link card. Without it the default `assets/og.jpg` (sample grill photo) stays. |

A sample photo stays marked with "Örnek görsel". Never show a sample dish photo for a dish the shop does not sell. Check own photos for bottles and glasses with alcohol.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <Neighbourhood>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 characters: what is eaten here, where, and that the menu with ingredients is on the page.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours` and `hoursText` from the prompt. Missing data stays empty; its part hides itself.
2. Compare the sample dishes with what is known about the shop (its name, its Google category, photos). Delete the ones that clearly do not fit, add the dish the shop is named after as the first one, keep `menu.sample: true` and all prices `null`.
3. Write `copy.hero.text` and, if there is a known fact worth it, `highlight`. Turkish, "siz" form, no exclamation marks, no "en iyi", "lezzetin adresi", "eşsiz".
4. Colours only if the shop has a clear colour of its own (below).
5. Head tags.
6. Test as a visitor: add two dishes, send, open the panel from the success page. Then open `panel?sekme=fiyat`, write one price, switch one dish off and look at the site again: this is also what to show the owner.

## Colours
- `accent` is the only strong colour: buttons, the slip and the table card. Take it from the sign or logo. White text on it must reach 4.5:1, or set `onAccent` to `ink`.
- `ink`: near-black in the tone of the accent. `bg` stays white, `surface` a neutral light grey. No beige paper, no black page.
- The slate under the plates (`--counter` in `styles.css`) matches the background of the sample dish photos. Change it only together with all dish photos.
- Light-only template: `bg` light, `ink` dark.

## Customisation limits
- Free: all copy, dishes and groups, accent and ink, photos, messages in `panel`.
- Careful: the slip is one `<dialog>` used in two ways (sheet on phones, fixed column from 1080 px); the category bar and the slip are sticky, so no wrapper around the menu may get `overflow: hidden`. The hero text sits on the smoke of the photo: check the contrast after changing the photo.
- Forbidden: invented prices, dishes shown as real, reviews, awards, "yılların ustası" style claims; removing "Örnek menü", "Örnek görsel" or the sentence that nothing is sent in the preview; statements that a dish is free of an allergen.
- No small labels above headings, no middle dots, no emoji.

## Checklist (before publishing)
- [ ] `grep -r "__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp digits start with `90`; phone, address and Maps link belong to this business
- [ ] Hours match Google, also closed days and closing after midnight
- [ ] `menu.sample` is `true` unless the owner confirmed menu and recipes; prices are `null` or come from the owner, then with `menu.updated`
- [ ] Every dish has `ingredients` and matching `allergens`; dishes the shop surely does not sell are gone
- [ ] `reviews: []`; no customer names or sentences; `ratingDate` is set when the rating is shown
- [ ] No alcohol, servis, kuver, "helal sertifikalı", "ev yapımı" or similar
- [ ] The name fits in the hero at 360 px
- [ ] One order, one reservation and one waiter call (`?masa=5`) reach the panel; a price written in the panel shows on the site
- [ ] `masa?masa=5` shows the right name; the QR square is empty in a demo
- [ ] Title and description name this business and neighbourhood
- [ ] The test records were made in your own browser only; the owner sees just the samples
