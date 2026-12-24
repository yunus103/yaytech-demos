# Template: otoservis

## Target
Neighbourhood car workshops (özel servis): periodic maintenance and repair. Also fits brand specialists, oto elektrik, oto klima, lastik and rot balans shops with other `intervals`, `faults` and `items`. Tone: a tidy workshop that explains things. No racing look, no carbon, no flags, no orange on black.
Signature: a mechanical odometer. The visitor rolls the digit drums (finger, mouse wheel, the two buttons) or types the number, and the list beside it shows at once what is usually due around that mileage.
The one job: the visitor says the mileage or the problem, ticks the jobs, and picks the day and hour to bring the car.

Page order: photo with odometer and maintenance list, highlight band (optional), problems with photo upload, other jobs (optional), booking with the Google rating line, address and hours. The owner panel is at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` and `odometer.js` are never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Araç gelmeden markası, kilometresi ve şikâyeti panele yazılı düşer, parçayı önceden hazırlayabilirsiniz.
- Serviste ek bir iş çıkınca hazır mesajla onay istersiniz, onay yazılı kaldığı için ücret tartışması olmaz.
- Yağ bakımının üzerinden bir yıl geçen müşteriler panelde listelenir, tek mesajla yeniden çağırırsınız.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: jobs, intervals, problems, photos and sample bookings have usable defaults.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name, without keywords added on Google ("Umut Oto Bakım servisi" becomes "Umut Oto Bakım"). Used in messages and the panel. Do not change it after publishing: stored test bookings are tied to it. |
| business.shortName | yes | agent | Set in type in the header. Up to 22 characters stays on one line on a phone, longer names wrap to two. |
| business.phone | yes | lead-finder | Shown as given; `tel:` links are derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | mapsQuery: name + neighbourhood, as typed into Google Maps. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the button. |
| business.mapsUrl | no | lead-finder | Link of the Google listing such as `https://maps.google.com/?cid=…`. Used for directions and for "Google yorumlarını okuyun". Without it a search link is built from `mapsQuery`. |
| business.rating, reviewCount, ratingDate | no | lead-finder | One line beside the booking with the link "Google yorumlarını okuyun". Needs both numbers. `ratingDate` is the day they were read ("24 Aralık 2026"); always fill it with a rating. Leave `rating` `null` below 4.5. |
| hours | no | lead-finder | Monday-first, `[8, 19]`, `[9, 19.5]` = 09:00 to 19:30, `null` for a closed day. Drives the day list, the hours and the table in the footer. `null` when unknown. |
| hoursText | no | agent | Only shown when `hours` is `null` but a text is known. |
| theme.* | yes | agent | See "Colours". |
| images.* | no | inbox | See "Images". Set `sample: false` for the business's own photos. |
| copy.hero.title | yes | agent | Place + main work, ≤ 34 characters: "Beylikdüzü'nde oto bakım ve tamir". |
| copy.hero.text | no | template | Keep: it tells the visitor what to do with the odometer. Rewrite it only if `intervals` is `[]`. |
| highlight | no | agent | `{ title, text, message }`. See below. `null` hides the band. |
| startKm | no | template | Example number on first load. Nothing is ticked and no mileage is sent until the visitor turns or types one. 90000 shows a mix of due and later jobs. |
| intervals[] | no | template | Maintenance by mileage. See below. `[]` removes the odometer and the list; the first screen then leads to the problems. |
| items[] | yes | user / Google / Instagram | All jobs, also the price list in the panel. See below. |
| faults[] | yes | template | Problems in the customer's words, 6 to 8. See below. |
| panel.capacity | yes | user | Cars worked on at the same time. Default 2. |
| panel.messages | no | template | Placeholders `{ad} {tarih} {saat} {hizmet} {isletme}` and any label of the record such as `{Araç}`, each once per message. `extra` and `ready` keep their square brackets: the owner fills them in WhatsApp before sending. Never write "yarın" in a reminder, it may be sent any day. |
| panel.recall | no | template | List of customers whose oil service is a year old. Works through `repeatDays: 365` on `yag`. |
| panel.samples | no | template | Sample bookings, marked "örnek". Use only item ids that exist. Two of them lie a year back so that the recall list is visible. |
| reviews[] | no | user | Keep `[]`. See "Reviews". |

### highlight
One plain fact about how this workshop works, in its own voice ("Önce ne gerektiğini söyleriz, onayınızla başlarız"), or a frequent question answered. What customers praise on Google may tell you which fact matters, but never quote or paraphrase a review, never mention a customer and never write "müşterilerimiz diyor ki". The approval step in the example is a promise: use it only if the listing makes it plausible, and have the owner confirm it before the site goes live. `message` is optional and shows what such a message to the customer looks like; keep it general, without a name. Other good facts: parking in front of the shop, whether the customer may wait, reaching the shop by phone.

### Reviews
Off by default. Since 1 August 2026 reviews without purchase verification may not be used in advertising, and Google does not verify purchases. So `reviews` stays `[]`, no customer sentence or name appears anywhere on the site, and the rating line links to Google instead. The code for quotes is kept: if the user explicitly asks for them, fill `{ who, text }` with real, verified reviews (first name and initial, 3 to 5, a short one first because it is set large). The section and its nav link then appear and the rating line moves into it.

### intervals
- `item`: id of an entry in `items`. `why`: one plain sentence of at most 32 characters for someone who knows nothing about cars.
- The page does not know when a job was last done. It therefore never says how much is left ("10.000 km sonra"), it names the milestone ("130.000 km'de") or asks ("Daha önce değişmediyse baktırın"). Keep it that way: a car whose belt was never changed must not be told it has time.
- `everyKm`: a job counts as due, and is ticked once the visitor gave a mileage, from 4.000 km before to 4.000 km after every multiple (30 % of the interval for short ones). Jobs of 60.000 km or more ask from their first interval on. A row with only `everyYears` asks as soon as the car is that old or the year is unknown.
- The sentence that asks for the last oil change takes its number from the row `yag`.
- `toKm`, `toYears`: only widen the text to a range ("10.000 – 15.000 km'de").
- `fuels`: from `"Benzin"`, `"Benzin ve LPG"`, `"Dizel"`, `"Hibrit"`. Until the visitor chooses a fuel the row reads "Yakıt türünü seçin" and is not ticked. Without `fuels` the job shows for all.
- The values are general ones for Turkey. Change them only on the owner's word. Never remove the sentence "Genel aralıklardır. Aracınızın bakım kitapçığındaki km ve süre esastır, hangisi önce dolarsa o geçerlidir."
- Parts that wear (balata, disk, akü, lastik) are listed as a check, not as a change by mileage.

### items
- Jobs named in `intervals` appear in the maintenance list, all others under "Diğer işler". Without others that section hides. With `intervals: []` all jobs are listed there and the heading becomes "Yapılan işler".
- Keep `ariza` (added when the visitor describes a problem; never listed on the page) and `kontrol` (offered when nothing is chosen).
- `about`: when a customer needs it, one sentence, ≤ 55 characters. No comma inside `name`: names are joined with commas in messages.
- `minutes`: how long the car blocks a bay. Only used to work out free hours, never shown; the total is limited to 4 hours.
- `price`: `null` when unknown, the owner fills it in the panel. While no job has a price, one sentence asks the visitor to write for it.

### faults
- `text`: as a customer would say it, ≤ 32 characters. `advice`: what it may be and what to do until the appointment, one or two sentences, careful ("olabilir").
- `stop: true`: the car must not be driven. A call button follows the advice and becomes the main button of the page.

### Other trades
- Oto elektrik, klima: `intervals: []` (or only `genel`), write the problems of that trade into `faults`, jobs such as marş, şarj dinamosu, klima kompresörü into `items`, and set `copy.hero.text` to "Araçtaki sorunu seçin, aracı getireceğiniz gün ve saati belirleyin."
- Lastik, rot balans: keep the odometer with their own intervals (rotasyon, balans, rot kontrolü), given by the owner.
- Brand specialist: name the brand in `copy.hero.title` as plain text ("Beylikdüzü'nde Renault bakım ve tamir") and add "Markaların yetkili servisi değiliz, özel servisiz." to `highlight.text` or `copy.hero.text`.

### Ask the owner later
Not needed for the demo, needed before a sale: how many lifts, whether the customer may wait, prices of the usual jobs, own intervals per brand, whether an extra job is really never started without approval, whether the work and price are given in a servis fişi, tow truck contact, authorised or özel servis, which parts are used (write "orijinal veya eşdeğer parça" unless told otherwise), a photo of the shop front.

## Images
All defaults come from `/_t/otoservis/media/` and carry the caption "Örnek görsel" (`sample: true`). A demo works without any photo.
For the business's own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `hero.*` | `images.hero`, wide strip on phones and tablets: the workshop with a car on the lift | landscape 16:9 |
| `hero-m.*` | `images.heroTall`, the tall photo beside the odometer on computers | portrait, at least 900 × 1600 |
| `gosterge.*` | `images.lamp`, beside the photo upload | landscape 4:3 |
| `fren.*`, `yag.*` | `images.works`, up to 2; `[]` leaves only the list | landscape 4:3 |
| `logo.*` | Optional, replaces the name in the header (`images.logo`), 40 px high | wide, transparent |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

`focus` on an image is a CSS `object-position` ("80% 40%") and keeps the subject visible when the photo is cropped. Always replace `hero` and `heroTall` together, the caption is taken from `hero`. With one landscape photo only, use it for both and give each its own `focus` ("78% 50%" kept the car and the mechanic in the tall crop of the sample).
Without a photo of theirs the template's default `assets/og.jpg` stays as the link card. Never use a photo with a readable plate or a car brand's logo as decoration.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <Neighbourhood>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: what they do, where, and that the maintenance due at a mileage can be seen and a day chosen on the site.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`. Missing data stays empty.
2. Go through `items` and `faults`: remove what the business clearly does not do according to its Google listing, reviews or Instagram, add what the reviews mention.
3. Write `copy.hero.title`. Turkish, "siz" form, plain sentences that say what is done. No slogans, no exclamation marks, no superlatives, no middle dot, no label above a heading.
4. Decide on one fact for `highlight` (see above). If there is none, leave it `null`; a weak one is worse than none.
5. Fill `rating`, `reviewCount`, `ratingDate` and `mapsUrl`. Leave `reviews` empty.
6. Colours from the logo or the shop sign (below), if there is one.
7. Open the page, roll the odometer, book once and open the panel from the success view.

## Colours
Only five values in `theme`; everything else is mixed from them.
- `accent`: the brand's strongest colour. A large flat surface behind the odometer and the booking, so choose one that can carry it: yellow, red, blue, green. Never a pale tone. Buttons on that surface turn to `onAccent` by themselves.
- `onAccent`: near-black on yellow and other light colours, `#FFFFFF` on dark ones.
- `ink`: near-black in the brand's hue, never pure black. Also the odometer, the highlight band and the footer.
- `bg`: white. `surface`: very light cool grey. Never cream or beige.
- Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`, and for `onAccent` on `accent`. Light theme only.
- Fixed on purpose: the red of error messages.

## Customisation limits
- Free: all copy, theme colours, jobs, intervals, problems, photos, small spacing changes.
- Careful: `odometer.js` (gearing, springs, and the touch rule that a swipe up or down scrolls the page while sideways or a resting finger turns a drum) and the `.odo`, `.drum`, `.cyl` rules in `styles.css` (the cylinder radius follows from the face height); `status` in `app.js`; `state.kmUsed`, which keeps the example number out of a request until the visitor has turned or typed one.
- Forbidden: invented reviews, prices, years of experience, certificates. "Yetkili servis" without a contract, car brand logos, "garantiniz bozulmaz", "ömür boyu garanti", "TÜV onaylı", "orijinal parça" unless the owner confirms it. Quoted or paraphrased reviews and customer names. "Onayınız olmadan işlem yapmayız" and "servis fişi" sentences without the owner's word. Removing the "Örnek görsel" captions while the photos are samples. Changing the preview sentence on the success view.

## Checklist (before publishing)
- [ ] `grep -nE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number starts with `90`; phone and Maps query belong to this business
- [ ] Every id in `intervals` and `panel.samples` exists in `items`; `ariza` and `kontrol` are still there
- [ ] `items` and `faults` fit what this business does
- [ ] `reviews` is `[]` unless the user asked for quotes; no customer sentence or name anywhere, also not in `highlight`
- [ ] A rating has its `ratingDate`, and its link opens this business's listing
- [ ] No text suggests an authorised service
- [ ] `sample` is `true` on every photo that is not theirs
- [ ] `assets/og.jpg` exists; `assets/` < 3 MB, no image > 400 KB
- [ ] Title and description name this business and neighbourhood
- [ ] On a phone: the drums roll sideways, a swipe up on them scrolls the page, a typed number works, a booking goes through, the panel opens the request
