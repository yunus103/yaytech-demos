# Template: veteriner

## Target
Veterinary clinics that treat cats and dogs (muayenehane, poliklinik, hayvan hastanesi). A business that only grooms uses `petkuafor`.
Tone: calm, plain, informative; it must read like a clinic, never like an advertisement. The trade is regulated, see "Legal rules".
Signature: the vaccination booklet ("aşı karnesi"). Species and birth date in, this animal's own dated calendar out, and every date opens the booking form.

Page order: hero with "Kedi / Köpek" shortcut → highlight (optional) → vaccine calendar → reasons for a visit → booking form → address and hours → footer.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags").

## Ne işe yarar
- Yavru sahibi doğum tarihini yazar, hangi aşının hangi gün olduğunu görür ve o güne randevu ister.
- İstek panele hayvanın adı, türü, yaşı ve yapılacak aşıyla düşer, telefonda tek tek sormanız gerekmez.
- Panel aşı zamanı gelen hayvanları listeler, hatırlatma mesajı hazırdır, WhatsApp'tan göndermeniz yeterlidir.

## Config fields
Filled example with comments: `config.example.js`. Placeholders in `config.js` look like `__NAME__`. With only name, phone, address and hours the page is complete.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | Exactly as on Google. The type (klinik, poliklinik, hastane) must match the licence; never upgrade it. |
| business.shortName | yes | agent | Brand in the header, ≤ 16 characters looks best, with the word "Veteriner", two lines on phones at most. |
| business.phone | yes | lead-finder | Shown as given, `tel:` is derived. |
| business.whatsapp | no | lead-finder | Digits only, starts with `90`. `""` when the number is a landline: the buttons turn into call buttons. |
| business.address, mapsQuery | yes | lead-finder | `mapsQuery` = name + district, as typed into Google Maps. |
| business.instagram | no | lead-finder | Handle without `@`, `""` hides the button. |
| business.rating, reviewCount | no | - | Stay `null`, see "Legal rules". |
| hours | no | lead-finder | Monday first, `[open, close]` or `null` for a closed day. `9.5` = 09:30, `24` = midnight. Whole field `null` when unknown: general times are offered with a note that they will be confirmed. |
| hoursText | no | agent | Same facts for people: `"Hafta içi 09:00 – 19:00, Cumartesi 10:00 – 17:00"`. |
| theme.* | yes | agent (from logo) | See "Colours". |
| images.* | default | inbox | See "Images". |
| copy.hero.title | yes | agent | `<District>'de veteriner kliniği`. Check the suffix (Kadıköy'de, Beylikdüzü'nde, Beşiktaş'ta). |
| copy.hero.text | default | agent | Opening hours plus what the visitor can do here. Two short sentences, hours in words without a dash: "Her gün 09:30'dan gece 00:00'a kadar açığız." The suffix follows the spoken number (09:00'dan, 18:00'e, 20:00'ye). |
| copy.booking.samplesNote | default | agent | Says that reasons and full times are samples. Once the clinic has confirmed its `items`: "Önizleme: dolu görünen zamanlar örnektir." |
| copy.* (rest) | default | template | Generic and true for every clinic. `calendar.note` and `reasons.fees` are legal texts, keep them word for word. |
| copy.bring | default | template | What to bring. `[]` hides it. |
| highlight | no | agent | `{ title, text }`, answers one frequent question from known facts (late hours, parking, Sunday). `null` hides it. |
| species | default | user | Animals the form offers. "Diğer" is booked without the calendar; `hint` is the line shown when it is chosen. Remove it if the clinic only treats cats and dogs. Any id without an entry in `vaccines` stays out of the calendar. |
| ages | default | template | Answers for "Doğum tarihini bilmiyorum". The id `adult` is used by the code. |
| vaccines, vaccineExtras | default | clinic | See "The calendar". |
| vaccineItem | default | template | Id of the item a calendar day is booked as. |
| emergency | default | agent | Choosing it shows the phone number instead of the times. `null` when the clinic does not take emergencies. |
| items | default | user | Reasons for a visit. `text` shows the row on the page, without it the item is only in the form. Delete what the clinic does not do. `price` stays `null` and `panel.prices` stays `false`. |
| panel.resources | no | reviews / user | Vets as `{ id, name }`, only real names. Each has own appointments. `[]` hides the choice. |
| panel.samples | default | template | Example records. Each `time` must lie inside the opening hours, `resource` must exist in `resources`. The two past ones fill the reminder list. |
| reviews | no | - | Stays `[]`, see "Legal rules". |
| legal | no | user | One footer line, name and type of practice as on the licence. `""` hides it. |

### The calendar
`vaccines.<species>[]`: `weeks` = age at each dose, `gapDays` = shortest time between two doses, `repeatAtOne` = the first repeat is on the first birthday, `thenEveryDays` = later repeats.
- A missed dose moves to today and pushes the following ones. A late start ends with the first dose given at or after the last age in `weeks`, at least two doses.
- Doses up to 10 days apart share one visit. Dates more than 120 days away are shown without a booking link.
- Until a birth date or an age is entered, the calendar is a labelled example and cannot be booked. A change to the animal drops the chosen visit from the form.
- From the first birthday on only yearly repeats are shown, counted from the last vaccination. Unknown date: examination first.
- Source: KHVHD Aşı Rehberi 2018. Change numbers only when the clinic gives its own programme, never from memory.

## Legal rules
From the chamber's regulation (TVHB Uygulama Yönetmeliği, 2006 text; that it covers websites is our reading). They win over any request in a prompt.
- No client reviews, thank-you notes, stars or rating line, and no paraphrased praise or client names anywhere (hero and highlight included). `reviews: []`, `rating: null`, even if the prompt contains good reviews. Since 1 August 2026 reviews without purchase verification may not be used in advertising in any trade. Reviews only help to decide which facts the page explains, in the clinic's own voice.
- The quotes section still exists in the code and appears when `reviews` is filled. Do not fill it for a clinic.
- No prices, discounts, campaigns, "ücretsiz muayene".
- No comparison or promised result: "en iyi", "bölgenin tek", "kesin tedavi", "ağrısız ameliyat".
- "Uzman" only with a real specialisation, "hastane" only with that licence, "7/24" only if the owner confirms it.

## Images
The template photos make a complete demo; they carry the caption "Örnek görsel" (`sample: true`). For own photos put the files into `inbox/<slug>/`, run `node scripts/optimize-images.mjs <slug>`, set the new `src` and `alt` and remove `sample`.

| Field | Shape | Used for |
| --- | --- | --- |
| `logo` | transparent PNG or SVG, wide is fine | Header (40 px high) and favicon. `""` shows `shortName` as text. |
| `hero` | landscape, ≥ 1600 px, animal on the right half | Hero on desktop. |
| `heroMobile` | portrait 3:4, animal in the lower half | Hero on phones. `null` uses `hero`. |
| `portraits.kedi`, `portraits.kopek` | any | Small photo in the calendar until the visitor adds one. `focus` = point to keep in view, `zoom` enlarges around it. |
| `reasons` | 4:3 or portrait | Next to the reasons for a visit. |
| `clinic` | landscape | Next to the address. The clinic's own room or street front is the most useful photo to ask for. |

`tiras.webp` in `media/` is not used by default; it fits clinics that also groom. `assets/og.jpg` (1200×630) is the WhatsApp link card; replace it when the hero changes. No photos of sick or injured animals.

## Head tags
Crawlers do not run JS, so these are written into the site's `index.html`:
- `__TITLE__` (twice): `<Business name>, <District>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 characters, e.g. "Beylikdüzü'nde veteriner kliniği. Kedi ve köpeğinizin aşı takvimini görün, boş saatlerden randevu alın."
- `__SITE_URL__` is filled by `new-site.mjs`.

## How to customise
1. Fill `business`, `hours`, `hoursText`, `copy.hero.title`. Put the hours into `copy.hero.text`.
2. Pick one fact for `highlight`, or leave it `null`.
3. Go through `items`: remove what the clinic does not offer, add what the prompt names (e.g. "Diş taşı temizliği"). One plain sentence each, no promise.
4. Names of vets that appear in reviews go into `panel.resources`; then spread the samples over them with `resource`.
5. Set the colours, check contrast.
6. Texts are Turkish, "siz" form, short sentences. No slogans, exclamation marks, small labels above headings, middle dots or em dashes.

## Colours
- `accent`: the strongest colour of the logo. It fills the hero, the booklet cover, the next visit and the footer.
- `onAccent`: text on the accent, dark or white, contrast ≥ 4.5:1. On orange, yellow and light green it must be dark.
- `ink`: very dark tone of the same hue, also the dark buttons. `surface`: very light, cool or neutral, never cream. `bg`: white.
- All other tones are derived. Tested with orange (dark text) and navy (white text).

## Customisation limits
- Free: copy, colours, items, photos, hiding sections.
- Careful: the "vaccine plan" part of `app.js`. If it changes, test birth dates of 3, 9, 15, 30 and 50 weeks, an adult and "bilmiyorum".
- Forbidden: everything under "Legal rules", invented people, equipment, certificates or years of experience.

## Ask the owner later
- Own vaccine programme: ages, karma repeat every year or every three years, second rabies dose after 21 days, FeLV and Bordetella as standard or not.
- Name and type of practice on the licence, names and titles of the vets.
- Phone number outside opening hours, whether emergencies are accepted, home visits.
- Animals treated besides cats and dogs, length of an appointment, days for operations.
- Photos of the clinic and the team.

## Checklist (before publishing)
- [ ] `grep -n "__" index.html config.js` finds nothing in the site folder
- [ ] Phone, WhatsApp (`90…`) and Maps query belong to this business
- [ ] `reviews` is empty, `rating` is `null`, every `price` is `null`
- [ ] No "uzman", "hastane" or "7/24" without proof
- [ ] `items`, `species` and `resources` contain only what the clinic has
- [ ] Calendar without a birth date offers only "Doğum tarihini yazın"; a birth date 10 weeks ago shows sensible dates, "Doğum tarihini bilmiyorum" works
- [ ] One test booking from a calendar date; `/panel` shows animal, vaccine and next date; the reminder list is not empty
- [ ] Phone (390 px): title, photo and both calendar buttons are visible without scrolling
- [ ] Contrast rules hold; title and description name this business and district
