# Template: cambalkon

## Target
Cam balkon makers and installers, also companies that make veranda, sürgülü, giyotin, PVC and alüminyum doğrama beside it. Tone: a technician who measures before he talks. Bright, precise, no "hayalinizdeki balkon" language.
Signature: the visitor's own balcony, drawn to scale with real rail and pane proportions over a real view. The panes slide and fold when the glass is dragged. The measures go straight into the request.
The one job: enter the measures, pick a day and a part of the day, and get a measuring visit (keşif) at home.

Page order: header, balcony drawing with its controls, band with highlight and Google rating (both optional), visit form, photo of a finished balcony, other products, steps from visit to installation, questions, Google quotes (off by default), address. The owner panel is at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` is never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Müşteri balkonunun ölçüsünü girer ve kaç kanat gerektiğini görür, keşif talebi size ölçü, adres, kat ve çizimle birlikte gelir.
- Keşif saatleri dolunca o aralık sitede kapanır, aynı saate iki adres yazılmaz.
- Teklif, montaj günü ve yıllık bakım mesajları panelde hazır durur, müşteriye tek dokunuşla WhatsApp'tan gider.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hero title is complete: products, steps, questions, photos and sample visits have usable defaults.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name without added Google keywords and without "San. Tic. Ltd. Şti.". Used in messages and the panel. Do not change it after publishing: stored test requests are tied to it. |
| business.shortName | yes | agent | Header, up to 24 characters. Longer names wrap to two lines. |
| business.phone | yes | lead-finder | Shown as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | mapsQuery: name + neighbourhood, as typed into Google Maps. |
| business.mapsUrl | no | lead-finder | Link of the Google listing, `https://maps.google.com/?cid=…`. Used for "Yol tarifi alın" and "Google yorumlarını okuyun". Without it both use a search link built from `mapsQuery`. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the link. |
| business.rating, reviewCount, ratingDate | no | lead-finder | One line under the balcony with the link "Google yorumlarını okuyun". Always fill `ratingDate`, the day the numbers were read ("24 Aralık 2026"). Leave `rating` `null` below 4.5: the line disappears. |
| hours | no | lead-finder | Monday first, `[9, 19]`, `null` for a closed day. A part of the day is offered only when the business is open for all of it. The whole field is `null` when unknown. |
| hoursText | no | agent | "Hafta içi 09:00 – 19:00, cumartesi 09:00 – 15:00, pazar kapalı". No full stop at the end. |
| theme.* | yes | agent | See "Colours". |
| images.* | no | inbox | See "Images". `finished: null` or `work: null` removes that photo. `view` is required. |
| copy.hero.title | yes | agent | Place + main products, ≤ 50 characters: "Beylikdüzü'nde cam balkon, veranda ve sürgülü cam". Check the Turkish suffix of the place name. |
| copy.hero.text, copy.visit | no | template | Keep. If keşif is not free, never write that it is; say nothing about its price. |
| highlight | no | user / agent | `{ title, text }`. One plain fact about how they work, in the business's own voice, or a short answer to a frequent question. What customers praise may show which fact matters, but never quote or paraphrase a review and never name a customer. `null` leaves only the rating line. |
| glazing.* | no | user | See "The drawing". |
| items[] | yes | Google / Instagram / user | See below. |
| visit.parts[] | no | user | Parts of a day for measuring visits: `label`, `time`, `minutes`. Two to four parts, not overlapping. Four is the most that fits a phone. |
| process[] | no | template | Four steps. Keep only what is true for them. `[]` hides the section. |
| questions[] | no | template | `{ q, a, photo }`. `photo: "rail"` or `"open"` shows that picture above the answer. Facts below. `[]` hides the section. |
| panel.capacity | no | user | Teams that can measure at the same time. Default 1. |
| panel.messages | no | template | Placeholders: `{ad} {tarih} {saat} {hizmet} {isletme}` and the labels of the request, e.g. `{Ölçü}`, `{Adres}`. Write the hour without a suffix: it changes with the number. |
| panel.recall | no | template | Lists customers whose balcony was done about a year ago (`repeatDays` of the item). |
| panel.samples | no | template | Sample visits, marked "örnek". Use only item ids that exist in `items`. |
| reviews[] | no | template | Keep `[]`. Since 1 August 2026 reviews without purchase verification may not be used in advertising, and Google does not verify purchases. Only if the user asks for quotes: `{ who, job, text }`, real reviews, first name + initial, meaning unchanged, 3 to 5; the first one is set large. The section and its nav link then appear by themselves. |

### items
- Items with `balcony: true` appear in the drawing. Keep `tekcam`; delete `isicam` if they do not make it. With one item left the "Cam yapısı" choice disappears. `short`: button text, ≤ 10 characters. `glassMm`: real pane thickness, it is drawn to scale.
- All other items are listed under the photo and open the visit form with two plain size fields. `size: ["Genişlik", "Derinlik"]` changes their labels, `measure` is one sentence below them that says where to measure from. `text`: one sentence that says what it is, no praise.
- `price`: TL per `unit`, `null` when unknown. The owner enters it in the panel. A price on a balcony item shows "Yaklaşık … TL" (area × price, rounded to 500 TL); every other price is written beside the product as "m² fiyatı 5.250 TL".
- `repeatDays`: days until the customer appears in the panel under "Bakım zamanı gelenler".
- Delete what they do not make. If they make only cam balkon, the list section hides itself.

### The drawing
- Shapes: Düz, L and U. L and U are drawn unfolded, side parts next to the front, with a corner post between them; the line under the drawing says so. For L the visitor also chooses whether the side part is on the left or the right, seen from inside; the panel shows it under "Şekil".
- `maxPanel`: widest single pane in cm. Common values are 50 to 65. The number of panes is width / maxPanel, rounded up, for each side separately. Ask the owner for the value of his system.
- `glass` and `profiles`: add or remove colours they offer, up to 3 and 4. `color` is the real colour of the product, not a theme colour.
- `start`: the measures the page opens with. `height` is the height of the glass, not of the room: 155 cm stands on a parapet, which is drawn below it, 230 cm and more is glass from floor to ceiling.
- On phones and tablets a cut-down drawing stays at the top of the screen while the controls are used. Choosing a glass colour closes the panes, because the tint shows only on closed glass.

### Facts that may be written
- Permission: "Kat maliklerinin yazılı onayı, beşte dört çoğunluk, önce yönetim planı". Never "izin gerekmez", "üçte iki yeterli" or "yasal sorun çıkmaz", and never promise to arrange the approval.
- Tek cam: "rüzgarı ve yağmuru büyük ölçüde keser, tam yalıtım sağlamaz". Isıcam: "ısı ve ses yalıtımını artırır", without percentages.
- Wind: "rüzgar dayanımı sisteme ve ölçüye göre değişir". A number only from the owner's test report.
- Never "kırılmaz cam", "%100 su geçirmez", "sıfır ses", warranty years or system brands unless the owner states them.

### Ask the owner later
Not needed for the demo, needed before a sale: m² prices for tek cam and ısıcam, widest pane of his system, glass thickness, which glass and profile colours he stocks, whether the visit is free and in which districts, how many teams measure, days from approval to installation, warranty terms, whether he offers yearly rail cleaning (otherwise delete `panel.recall`, the `care` message, `repeatDays` and the two samples with negative `inDays`).

## Images
All defaults come from `/_t/cambalkon/media/` and carry the caption "Örnek görsel" (`sample: true`). A demo works without any photo.
For the business's own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`. Delete `mobile` if there is no phone version.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `hero.*`, `hero-m.*` | `images.finished`: a finished balcony of theirs | landscape 16:9, phone 3:4 |
| `montaj.*` | `images.work`: installation, best from behind | landscape 4:3 |
| `ray.*`, `acik.*` | `images.rail`, `images.open`, beside the answers | landscape 4:3 |
| `manzara.*` | `images.view`, seen through the drawn glass. Only a view without railing, frame or window, horizon near the middle; otherwise keep the sample | landscape 16:9 |
| `logo.*` | Optional, replaces the name in the header (`images.logo`) | wide, transparent |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

Without a photo of theirs the template's default `assets/og.jpg` stays as the link card.
Never use a photo of another company's work.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <District>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: what they make, where, and that a balcony can be measured and a keşif day chosen on the site.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`. Missing data stays empty.
2. Go through `items`: keep only what the business offers according to its Google listing, reviews or Instagram. Remove deleted ids from `panel.samples`.
3. Write `copy.hero.title`. Turkish, "siz" form, plain words. No slogans, no exclamation marks, no superlatives, no middle dot, no label above a heading.
4. `highlight`: only if there is a fact about how they work that the page does not say yet. Otherwise leave it `null`.
5. Fill `rating`, `reviewCount`, `ratingDate` and `mapsUrl`. Leave `reviews` empty.
6. Colours from the logo (below), if there is one.
7. Open the page, drag the glass, send one request and open the panel from the success view.

## Colours
Only five values in `theme`; everything else is mixed from them.
- `accent`: the brand's strongest colour. Buttons, chosen options, slider handles, the highlight band. It is also used as text on `bg`, so it needs ≥ 4.5:1 against `bg`: darken a yellow, orange or light green until it passes.
- `onAccent`: `#FFFFFF`, or a very dark tone if the accent stays light.
- `ink`: near-black in the brand's hue. Also the background of the address section.
- `bg`: white or almost white. `surface`: the wall around the balcony, a light tint of the brand hue, never cream or beige.
- Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`, and for `onAccent` on `accent`. Light theme only.
- Fixed on purpose: glass edge green, aluminium grey of rails and sliders, the red of error messages.

## Customisation limits
- Free: all copy, theme colours, products, glass and profile colours, photos, small spacing changes.
- Careful: `balcony.js` (scale, folding, dragging and the drawing sent with the request), `initBar`, `isOpen` and `isFree` in `app.js`.
- Forbidden: customer quotes or names, invented numbers, prices, warranty, brands, certificates. Removing the "Örnek görsel" captions while the photos are samples. Changing "yaklaşık" and "keşifte netleşir" to anything firmer. Changing the preview sentence on the success view.

## Checklist (before publishing)
- [ ] `grep -nE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number starts with `90`; phone and Maps query belong to this business
- [ ] Every product is something the business makes; `panel.samples` uses only existing ids
- [ ] `reviews` is `[]` unless the user asked for quotes; no customer name and no review sentence anywhere on the site
- [ ] `ratingDate` is filled if there is a rating; "Google yorumlarını okuyun" opens this business
- [ ] `sample` is `true` on every photo that is not theirs
- [ ] `assets/og.jpg` exists; `assets/` < 3 MB, no image > 400 KB
- [ ] Title and description name this business and district
- [ ] On a phone: the glass folds when dragged, the page still scrolls over it, a request goes through, the panel shows it with the drawing
