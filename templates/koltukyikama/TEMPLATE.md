# Template: koltukyikama

## Target
Businesses that wash sofas, mattresses, chairs and car seats at the customer's address. Tone: a clean living room in daylight. Plain and calm, no foam, bubbles or sparkle.
Signature: a stained sofa the visitor wipes clean. One stroke leaves a wide, straight-edged band like a real extraction nozzle. On a phone, moving the finger sideways wipes and moving it up or down scrolls the page.
The one job: the visitor says which pieces, sees how long it takes, picks an arrival window and writes the address. That has to be quicker than writing it all on WhatsApp.

Page order: hero with the sofa and the sofa sets, highlight (optional), counting list, arrival windows, address form, common questions, Google rating line (optional), contact. The owner panel is at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` is never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Müşteri parçaları ve adresi kendisi yazar, siz "kaç koltuk, neredesiniz" diye tek tek sormazsınız.
- Site işin süresini ve yol payını hesaba katar, takvimde iki iş üst üste gelmez.
- Yıkamasının üzerinden bir yıl geçenler panelde listelenir, hazır mesajla yeniden çağırırsınız.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: pieces, photos, questions and sample bookings have usable defaults.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name, without keywords added on Google. Used in messages and the panel. Do not change it after publishing: stored test bookings are tied to it. |
| business.shortName | yes | agent | Set in type in the header. Up to 22 characters stays on one line on a phone, longer names wrap. |
| business.phone | yes | lead-finder | Shown as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | mapsQuery: name + district, as typed into Google Maps. |
| business.mapsUrl | no | lead-finder | Link of the Google listing, `https://maps.google.com/?cid=…`. "Google yorumlarını okuyun" and "Haritada görün" open it. `""` falls back to a Maps search for `mapsQuery`. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the link. |
| business.rating, reviewCount | no | lead-finder | One line above the contact section, with a link to Google. Leave both `null` if the rating is below 4.5: the line hides. |
| business.ratingDate | with rating | agent | The day the two numbers were read, "24 Aralık 2026". Always fill it when there is a rating. |
| hours | no | lead-finder | Monday first, `[9, 19.5]` = 09:00 to 19:30, `null` for a closed day. Arrival windows are cut from it, 1 to 4 a day, about three hours each, between 08:00 and 22:00. A window is shown until the last arrival that lets the job end by closing time, so it gets shorter with more pieces. The whole field is `null` when unknown: the site then offers 10:00 to 19:00 every day. |
| hoursText | no | agent | "Haftanın her günü 09:00 – 21:00". No full stop. `""` when unknown. |
| areas | no | user | Districts they go to, only from the owner. `[]` hides the line. |
| theme.* | yes | agent | See "Colours". |
| images.* | no | inbox | See "Images". Set `sample: false` for the business's own photos. |
| copy.hero.title | yes | agent | Place + work, up to 40 characters: "Esenyurt'ta yerinde koltuk yıkama". |
| copy.hero.text, priceNote | no | template | Keep. `priceNote` appears once a price is entered; the KDV sentence must be true for the business. |
| highlight | no | agent | `{ title, text }`. One known fact that answers a frequent question: evening or Sunday visits (only if `hours` shows it; do not name a last arrival time, it depends on the job), a district, how to reach them. `null` hides it. |
| sets[] | no | template | Sofa sets as people say them. `counts` uses ids from `items`. Four at most, 8 characters each. A set with an unknown id is left out. `[]` hides the chooser. |
| items[] | yes | user / Google | What can be counted. See below. |
| sampleMinutes | yes | user | `true` while the minutes are our estimate: the page then says "parça süreleri örnektir". `false` only when the owner has confirmed them. |
| setupMinutes | no | user | Added once per visit. Default 20. |
| roadMinutes | no | user | Kept free after each job, not shown to the customer. Default 30. |
| answers[] | no | template | `{ q, a }`. General facts of the trade. Change only to what the owner says. `[]` hides the section. |
| panel.capacity | yes | user | Teams that can be at different addresses at the same time. Default 1. |
| panel.rowFields | no | template | Keep. The same words `submit` in `app.js` writes into the record. |
| panel.messages, recall | no | template | Placeholders: `{ad} {tarih} {saat} {isletme}`, each once per message. |
| panel.samples | no | template | Sample bookings, marked "örnek". They fill the "dolu" windows. Replace the neighbourhoods with real ones of the district. Keep the two past ones: they show the recall list. |
| reviews[] | no | leave `[]` | Off by default, see "Reviews". |

### items
- Keep only what the business washes according to its Google listing or the user. Removing an item is safe; also remove it from `sets` and from the text of `panel.samples`.
- `id`: never reuse or rename after publishing. `name`: full name for messages and the panel. `short`: the name beside the photo, 14 characters at most.
- `note`: optional, a few words shown before the minutes or the price, for an item whose short name does not say enough ("Araç içi", "tüm koltuklar"). `max`: optional, the most one visit can take; the plus button then stops.
- `group`: rows with the same group stand together. A photo is found by item id first, then by group name (`images.pieces`).
- `minutes`: work for one piece. The total is all pieces plus `setupMinutes`, rounded up.
- `price`: TL per piece, `null` when unknown. The owner edits it in the panel. With no price the page offers to ask on WhatsApp; with some prices the total says which pieces are not included.
- `repeatDays`: when the panel suggests calling the customer again.

### Carpets
Not offered by default. "Halı yıkama" needs a licensed plant, so add carpets only in one of these two cases, confirmed by the owner.
- Fitted carpet washed on site, counted in m². `minutes` and `price` are per m², `first` is what the first tap adds, `step` every tap after it. There is no matching photo in `media/`, the row works without one:
  `{ id: "duvardan", name: "Duvardan duvara halı", short: "Sabit halı", group: "Halı", minutes: 4, price: null, unit: "m²", first: 6, step: 2, repeatDays: 365 }`
- Carpets collected for the owner's own plant, counted in pieces. `minutes` is only the time for carrying them out:
  `{ id: "hali", name: "Halı (alıp götürüyoruz)", short: "Halı", group: "Halı", minutes: 5, price: null, unit: "adet", repeatDays: 365 }`
  Photo in `images.pieces`: `Halı: { src: "/_t/koltukyikama/media/hali.webp", alt: "Rulo yapılmış halılar yan yana duruyor", sample: true }`. The site does not plan the day the carpets come back.

### Reviews
Quotes are off: `reviews: []`. Since 1 August 2026 reviews without purchase verification may not be used in advertising, and Google does not verify purchases (our reading of the rule, not an official statement). The page shows the rating, the number of reviews, the date they were read and a link to Google.
Do not quote or paraphrase a customer and do not write a customer's name anywhere on the site, also not in `highlight` or the hero. What customers praise may guide which facts the page explains, in the business's own voice.
If the user asks for quotes anyway: `{ who: "Ad S.", text: "…" }`, 3 real Google reviews of this business, shortened without changing the meaning, no health claims. The heading and the nav link then appear by themselves.

### Ask the owner later
Not needed for the demo, needed before a sale: how long each piece really takes, price per piece and whether KDV is included, smallest job they go out for, how many teams work at once, which districts they go to and whether distance costs extra, same-day visits, which fabrics they refuse, whether they come back free of charge when a stain returns, whether they wash carpets and where, brand and label of the shampoo.

## Images
All defaults come from `/_t/koltukyikama/media/`, are AI-made and carry the caption "Örnek görsel" (`sample: true`). A demo works without any photo.
For the business's own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `kirli.*`, `temiz.*` | The sofa to wipe (`images.dirty`, `images.clean`). Only as a pair of the same sofa from exactly the same spot, otherwise keep the samples. | square, at least 900 px |
| `is.*` | `images.work`, beside the questions: the team at work | landscape 16:9 |
| `koltuk.*`, `yatak.*`, `sandalye.*`, `arac.*` | `images.pieces`, cropped to a narrow upright strip | subject in the middle |
| `logo.*` | Optional, replaces the name in the header (`images.logo`), 40 px high | wide, transparent |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

With a good photo but no matching pair: set `images.dirty: null` and use it as `images.clean`. The wiping then turns off and a plain photo stays.
Without a photo of theirs the template's `assets/og.jpg` stays as the link card.
Never present a sample as the business's own before/after result.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <District>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: what they wash, where, and that the pieces and the arrival time can be chosen on the site.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`. Missing data stays empty.
2. Go through `items` and keep only what they wash. Fix `sets` and `panel.samples` accordingly.
3. Write `copy.hero.title`. Turkish, "siz" form, plain sentences that say what is done. No slogans, no exclamation marks, no superlatives, no middle dot, no label above a heading.
4. Write `highlight` from one known fact, or leave it `null`. A weak one is worse than none.
5. Put neighbourhoods of the district into `panel.samples`.
6. Colours from the logo (below), if there is one.
7. Open the page on a phone, wipe the sofa, send one request and open the panel from the success view.

## Colours
Only five values in `theme`; everything else is mixed from them.
- `accent`: the brand's strongest colour. Fills the plus buttons, the chosen set, the chosen window and the main button. Small accent text is darkened automatically.
- `onAccent`: `#FFFFFF`, or a very dark tone when the accent is light.
- `surface`: a clear light tint of the accent. It marks counted rows, so it must be visible against `bg`.
- `ink`: near-black in the brand's hue, never pure black. Also the background of the bottom bar, the summary and the rating line.
- `bg`: white. Do not tint it cream or beige.
- Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`, and for `onAccent` on `accent`. Light theme only.
- Fixed on purpose: the steel and the brown water of the nozzle, the red of error messages.

## Customisation limits
- Free: all copy, theme colours, items, sets, questions, photos, small spacing changes.
- Careful: `initWipe` in `app.js` (the lanes, and the rule that decides between wiping and scrolling), `windowsOf` and `arrival` (hours, work and road time, capacity), the order in `.hero-text` on phones (the sets must stay above the bottom bar).
- Same-day requests need two hours' notice (`NOTICE` in `app.js`). It is our assumption; change it when the owner says otherwise.
- Records are stored with `items: []` on purpose: the counts are in the "Parçalar" line, otherwise the panel lists every piece twice.
- Forbidden: invented reviews, numbers, prices, certificates. "Tüm lekeler çıkar", "%100", "ilk günkü gibi", "1 saatte kurur". "Antibakteriyel", "hijyen" percentages, "akarları yok eder" or other health claims without a product report. Removing the "Örnek görsel" captions while the photos are samples. Changing the preview sentence on the success view.

## Checklist (before publishing)
- [ ] `grep -nE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number starts with `90`; phone, Maps query and `mapsUrl` belong to this business
- [ ] Every item is something the business washes; no carpet unless the owner confirmed it
- [ ] `sets` and `panel.samples` name only pieces that exist in `items`
- [ ] `ratingDate` is filled if there is a rating; `reviews` is `[]` unless the user asked for quotes; no customer sentence or name in `highlight` or the hero
- [ ] The highlight is true for this business (evening and Sunday only if `hours` says so)
- [ ] `sampleMinutes` is `true` unless the owner confirmed the minutes; `sample` is `true` on every photo that is not theirs
- [ ] `assets/og.jpg` exists; `assets/` < 3 MB, no image > 400 KB
- [ ] Title and description name this business and district
- [ ] On a phone: the sofa can be wiped, the page still scrolls over it, a request goes through and the panel opens it
