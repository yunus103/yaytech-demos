# Template: detailing

## Target
PPF, ceramic coating and detailing workshops; also car washes that do paint correction and interior cleaning. Tone: a clean, bright workshop. Precise and calm, no "luxury car" clichés, no black and neon.
Signature: a before/after slider on the car's paint. A light strip sweeps across once, then follows the finger.
The one job: the visitor says which car and which package, sees what is done and how many working days the car stays, and picks the day to drop it off.

Page order: hero with slider, package comparison (with the optional highlight beside its package), process photos, PPF and ceramic explainer (optional), booking, Google reviews (optional), address. The owner panel is at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` is never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Atölyeye aynı anda kaç araç sığıyorsa site o kadar randevu alır, dolu günlere yeni araç yazılmaz.
- Araç hazır olduğunda panelden tek dokunuşla hazır mesaj gönderilir, müşteri "aracım bitti mi" diye aramaz.
- Eski müşteriler panelde kayıtlı kalır, bakım kontrolü zamanı gelenlere hazır mesajla yeniden randevu verilir.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: packages, photos and sample bookings have usable defaults.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name, without the keywords added on Google ("4K Detail - Beylikdüzü PPF Araç Kaplama Merkezi" becomes "4K Detail"). Used in messages and the panel. Do not change it after publishing: stored test bookings are tied to it. |
| business.shortName | yes | agent | Set in type in the header. Up to 24 characters stays on one line on a phone, longer names wrap to two. |
| business.phone | yes | lead-finder | Shown as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | mapsQuery: name + neighbourhood, as typed into Google Maps. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the button. |
| business.rating, reviewCount | no | lead-finder | Shown above the reviews when both exist. Leave `null` if the rating is below 4.5. |
| hours | no | lead-finder | Monday-first, `[9, 19.5]` = 09:00 to 19:30, `null` for a closed day. Drives the calendar: closed days cannot be chosen and move the pick-up day. `null` when unknown. |
| hoursText | no | agent | "Pazartesiden cumartesiye 09:00 – 19:30, pazar kapalı". No full stop at the end. |
| theme.* | yes | agent | See "Colours". |
| images.* | no | inbox | See "Images". Set `sample: false` for the business's own photos. |
| copy.hero.title | yes | agent | Place + main work, ≤ 45 characters: "Beylikdüzü'nde PPF ve seramik kaplama". |
| copy.hero.text, caption | no | template | Keep, unless the slider photos change. |
| highlight | no | Google reviews | `{ item, title, text }`. One known fact from a review of this business, or a frequent question answered from known facts. Shown under the details of the package named in `item` (`"ppf"`), so it stands where the customer decides; without `item` it shows for every package. `null` hides it. |
| classes[] | no | template | Vehicle classes. Ids `kucuk`, `sedan`, `suv`, `ticari` have a silhouette. Add e.g. `{ id: "motosiklet", name: "Motosiklet" }` only if they do them; it shows as text. |
| items[] | yes | user / Google / Instagram | Packages, 2 to 6. See below. |
| process[] | no | template | Photo strip, 3 or 4 entries. Remove the ones for work they do not do. `[]` hides the section. |
| panel.capacity | yes | user | Cars that fit in the workshop at once. Default 3. |
| panel.rowFields, rangeWords | no | template | Keep. `rowFields`: `summary` labels shown in every record row of the panel ("Araç", "Plaka", the same words `submit` in `app.js` writes). `rangeWords`: the words shown on the first and last day of a job. |
| panel.messages | no | template | Put real hours into `confirm` ("Aracı 09:00 itibarıyla bırakabilirsiniz.") and `ready` ("Bugün kapanış saatimiz 19:30.") when known. Write the hour without a suffix ('a, 'den): it changes with the number. Placeholders: `{ad} {tarih} {hizmet} {isletme}`, each once per message. |
| panel.samples | no | template | Sample bookings, marked "örnek". Use only item ids that exist in `items`. |
| reviews[] | no | Google reviews | `{ who, text }`. Real reviews, first name + initial, shortened without changing the meaning, 3 to 5, the most informative first. `[]` hides the section and its nav link. |

### items
- `id`: keep `ppf` and `seramik` for those two: the explainer section appears only when both are visible.
- `short`: table header. On a phone the row labels stand above the marks and every package gets a column of about 70 px (57 px with 6 packages), so no single word longer than 8 letters.
- `days`: working days the car stays, drop-off day included. 1 = same-day return. The calendar skips closed days by itself.
- `includes[]`: the work steps. The comparison table builds its rows from all of them, in order of first appearance, so write the same step with exactly the same words in every package. Keep each under 28 characters.
- `suits`: one sentence about which car or owner the package is for.
- `price`: starting price in TL, `null` when unknown. The owner edits this one number in the panel. When no package has a price, the page shows one line that asks to write on WhatsApp.
- `extra`: optional TL added to the starting price per class, e.g. `{ kucuk: 0, sedan: 1500, suv: 4000, ticari: 5000 }`. With it the class chooser also appears above the comparison table and the chosen class shows its own price; all classes follow when the owner changes the starting price. Without it the class is asked only in the form and the site writes "… TL'den başlayan fiyatla".

### Car wash without PPF or ceramic
Keep `pasta` and `ic`, add their own packages, delete `ppf`, `seramik` and `cam` from `items`, `process` and `panel.samples`. The explainer hides itself. If they do no paint correction at all, set `images.before: null`, point `images.after` to `/_t/detailing/media/hero-m.webp` and write a caption that does not mention pasta.

### Ask the owner later
Not needed for the demo, needed before a sale: how many cars fit at once, how many days each package takes, prices per class, what each package really includes, whether the car should arrive washed, when they want to call customers back for a check, film and coating brands and warranty terms (add these only from the owner's own words).

## Images
All defaults come from `/_t/detailing/media/` and carry the caption "Örnek görsel" (`sample: true`). A demo works without any photo.
For the business's own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `boya-once.*`, `boya-sonra.*` | Slider. Only as a pair of the same car from the same spot and angle; otherwise keep the samples. | landscape 4:3 |
| `hero.*` | `images.place`, next to the address: the workshop | landscape 16:9 |
| `ppf.*`, `pasta.*`, `ic-temizlik.*`, `su.*` | `process[].image` | landscape 4:3, subject in the middle |
| `logo.*` | Optional, replaces the name in the header (`images.logo`), 40 px high | wide, transparent |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

Without a photo of theirs the template's default `assets/og.jpg` stays as the link card.
Never use a photo of another workshop's car or a photo with a readable plate.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <Neighbourhood>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: what they do, where, and that a drop-off day can be chosen on the site.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`. Missing data stays empty.
2. Go through `items`: keep only what the business offers according to its Google listing, reviews or Instagram.
3. Write `copy.hero.title`. Turkish, "siz" form, plain sentences that say what is done. No slogans, no exclamation marks, no superlatives, no middle dot, no label above a heading.
4. Look in the reviews for one concrete fact for `highlight` and name the package it supports in `item`. If there is none, leave it `null`; a weak one is worse than none.
5. Pick the reviews. Do not repeat the one used in `highlight`.
6. Colours from the logo (below), if there is one.
7. Open the page, book a car once and open the panel from the success view.

## Colours
Only five values in `theme`; everything else is mixed from them.
- `accent`: the brand's strongest colour. Fills buttons, the chosen package and the paint layer in the cross-section. Yellow and orange work with a dark `onAccent`; small accent text is darkened automatically.
- `onAccent`: `#FFFFFF`, or a very dark tone when the accent is light.
- `ink`: near-black in the brand's hue, never pure black. Also the background of the address section, the only dark one.
- `bg`: light cool grey like a workshop floor. Tint it very slightly toward the brand, never cream or beige.
- `surface`: near-white in the same tint as `bg`.
- Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`, and for `onAccent` on `accent`. Light theme only.
- Fixed on purpose: the blue strip of the number plate field and the red of error messages.

## Customisation limits
- Free: all copy, theme colours, packages, classes, photos, small spacing changes.
- Careful: `stayFrom`, `canStart` and the calendar in `app.js` (capacity and closed-day logic; "dolu" is written only on days at full capacity, days with room where the job would run into a full day are plain grey and explained below the calendar), `initPaint` (slider physics), the `--u` scale of the cross-section in `styles.css` (it is true to scale; do not change single layers).
- Forbidden: invented reviews, numbers, warranty years, brands, certificates, prices. Removing the "Örnek görsel" captions while the photos are samples. Changing the preview sentence on the success view.

## Checklist (before publishing)
- [ ] `grep -nE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number starts with `90`; phone and Maps query belong to this business
- [ ] Every package is something the business offers; `panel.samples` uses only existing ids
- [ ] The same work step is spelled the same in all packages (no near-duplicate rows in the table)
- [ ] Every review and the highlight come from this business's own Google reviews
- [ ] `sample` is `true` on every photo that is not theirs
- [ ] `assets/og.jpg` exists; `assets/` < 3 MB, no image > 400 KB
- [ ] Title and description name this business and neighbourhood
- [ ] On a phone: slider moves, a booking goes through, the panel opens the request
