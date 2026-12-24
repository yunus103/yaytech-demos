# Template: rentacar

## Target
Small local car rental offices with about 5 to 30 cars (also fits minibus, van and motorcycle rental). Tone: plain and practical, like a road sign.
Signature: the visitor picks pick-up and return on a calendar set in a motorway sign, and the car list reorders live. Free cars move up with days × daily price = total; taken cars shrink, drop to the bottom and say from which day they are free again. A car without a price shows "Fiyat için sorun", a WhatsApp link whose message carries the car and the chosen dates.

Page order: road photo with title and date sign → highlight (optional) → cars → monthly rental question (optional) → request form with what to bring and terms → Google reviews (optional) → address sign, hours, phone.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags").

### Ne işe yarar (satarken söylenecek üç cümle)
- Müşteri hangi aracın hangi gün boş olduğunu sitede kendisi görür, "boş aracınız var mı, kaça olur" telefonları azalır.
- Hangi araç nerede, ne zaman dönüyor, panelde tek takvimde durur; aynı araç aynı güne iki kişiye verilmez.
- Rezervasyon doğrudan size gelir, portala komisyon ödemezsiniz; günlük fiyatı telefondan birkaç saniyede değiştirirsiniz.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`. A demo is complete with only name, phone, address and hours.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | Full official name as on Google. |
| business.shortName | yes | agent | Brand in the header, up to about 24 characters. |
| business.phone | yes | lead-finder | Displayed as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. `""` hides every WhatsApp button (landline only); "Fiyat için sorun" then becomes "Fiyat için arayın". |
| business.address | yes | lead-finder | Full address in one line, long form (`Mahallesi`, `Sokak`). |
| business.mapsQuery | yes | lead-finder | Name + district, as you would type it into Google Maps. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the link. |
| business.rating, reviewCount | no | lead-finder | Shown as "79 yorumda ortalama 4,8 puan." `null` hides the line. Use only if rating ≥ 4.3. |
| hours | no | lead-finder | Monday-first array of `[open, close]` (`9.5` = 09:30, `[0, 24]` = open 24 hours) or `null` for a closed day. Drives the time lists; closed days cannot be a pick-up or return day. Whole field `null` when unknown (then 10:00 – 19:00 is offered and the hours table hides). |
| hoursText | no | agent | Only shown when `hours` is null but the text is known. |
| theme.* | yes | template / agent | See "Colours". The default green is a good choice when there is no logo. |
| images.logo | no | inbox | `""` = name set in type. |
| images.hero | yes | template / inbox | `{ src, mobile, alt, sample, scrim? }`. Default is a generated road photo; the title stands on its sky in dark type. With the business's own photo set `sample: false`, and `scrim: true` unless its top third is bright and empty (white title on a dark overlay). |
| images.handover | no | template / inbox | Photo next to "Teslim alırken yanınızda olsun". `null` hides it. |
| copy.title | yes | agent | "<İlçe>'de kiralık araç" with the correct suffix ("Beylikdüzü'nde", "Kartal'da"). Up to about 30 characters. |
| copy.text | no | template | Explains the calendar. One line, shown on wide screens only; on phones the sign speaks for itself. Keep it, put facts into `highlight`. |
| copy.signTitle | yes | agent | Big line on the address sign: district and the building or landmark people know. `""` leaves only the address. |
| highlight | no | agent | `{ title, text }`. Only when the reviews show a repeated question or problem and the answer is a known fact. Otherwise `null`. |
| sampleFleet | yes | agent | `true` says above the cars that the list is an example (one sentence, together with the example taken days). Set `false` only when the list is the real fleet. |
| items[] | yes | template / user | Cars. `id` (unique, `a-z0-9-`), `name`, `price` per day or `null`, `unit: "günlük"`, `image`. `name` is a plain noun phrase, up to about 22 characters ("Otomatik ekonomik araç"): it also stands in the form select and in the panel messages. `gear`, `fuel`, `seats`, `bags` are optional; leave out what you do not know. Classes ("Sedan") are fine until the real list is known. If a review names a car type (e.g. "VIP Transporter"), use it as the name of the matching class. |
| places[] | no | user | `{ id, name, ask? }`. One place is shown as text; two or more become a choice in the date sign. `ask: "Teslim adresi"` adds that field to the form. List delivery or airport only if the business offers it. |
| terms | no | user | `minAge` (21), `licenceYears` (2), `deposit`, `km`, `card` (free text). Unknown = `null` or `""`, the line hides. `minAge` and `licenceYears` add one confirmation box to the form. |
| bring[] | no | template | "Teslim alırken yanınızda olsun". Identity card and driving licence are safe for every office. |
| monthly | no | user / website | `true` adds a small "Bir ay veya daha uzun kiralama" question that opens WhatsApp. Only if they rent monthly. |
| panel | yes | template | Keep as is. `samples[].resource` must be an existing `items[].id`; when you replace the cars, update the samples. Resources are derived from `items` in the last line of the file; keep that line. |
| reviews[] | no | Google reviews | `{ who, text }`. Real reviews only: first name + initial, shortened without changing the meaning. 3 to 5 items; the first is set larger, so put the most concrete one first. `[]` hides the section. |

How the calendar counts: a rental day is 24 hours from pick-up; returning later than the pick-up hour adds a day, and the reason stands next to the length on the sign, in the green bar, in the form and in the panel record. The record holds only what the panel does not show itself: length, pick-up and return hour, delivery place, address, driver confirmation, total. In the store pick-up and return days are both taken, so a car is offered again the day after its return. A day the owner closes in the panel stops pick-up and return on that day but does not block rentals running across it.

### Ask the owner later (after they like the demo)
Real car list with photos and daily prices, seasonal prices, minimum age and licence years, deposit, kilometre limit, credit card rule, delivery points and fees, whether a car can go out again on its return day, monthly rental.

## Images
The demo works without any photo. If the business has some, drop raw files into `inbox/<slug>/`, rename them to the names below, then run `node scripts/optimize-images.mjs <slug>`.

| Name in inbox | Required | Shape / size | Used for |
| --- | --- | --- | --- |
| `logo.*` | no | any; transparent PNG preferred | Header (44 px high) and favicon. |
| `hero.*` | no | landscape, ≥ 1600 px wide | Behind the title on desktop. Bright, empty sky at the top left suits the title; the right side is covered by the sign. |
| `hero-m.*` | no | portrait, ≥ 720 px wide | Same on phones and tablets (below 1000 px). The lowest quarter is hidden behind the sign, the subject should sit between 45% and 70% of the height. |
| `teslim.*` | no | landscape 3:2 | Handing over the keys, the office or the team; shown beside the "bring" list. |
| `<car id>.*` | no | landscape 3:2, car side or three-quarter view, whole car visible | Car row. A plain light background fits best; mixed backgrounds look untidy, then keep the sample photos. |
| `og.*` | no | 1200×630 | WhatsApp link card. Use the hero photo when missing. |

Output goes to `assets/`. Set the path in `config.js` and `sample: false` on that image; the "Örnek görsel" caption then disappears. Without photos the template's default `assets/og.jpg` stays.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <District> kiralık araç`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars, e.g. "Beylikdüzü'nde günlük kiralık araç. Alış ve dönüş gününü seçin, boş araçları görün."
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `copy.title`, `copy.signTitle` from the prompt. Missing data stays empty; the section hides itself.
2. Add 3 to 5 real reviews, most concrete first.
3. Check the reviews and the website for car types, delivery, monthly rental. Turn only confirmed facts into `items` names, `places`, `monthly`, `highlight`.
4. Colours: keep the green, or derive from the logo (below).
5. Copy rules: Turkish, "siz" form, plain sentences, no exclamation marks, no slogans, no middle dot or em dash, no small label above headings. Buttons and links use the polite imperative ("Bu aracı seçin", "Rezervasyon yapın").
6. Site-specific HTML/CSS edits are allowed in `sites/<slug>/` when the data needs it (e.g. logo height). Keep them small.

## Colours
- `accent`: the sign colour. Default motorway green `#00704A`. For a business with a strong brand colour use that, darkened until white text on it reaches 4.5:1 (navy, dark red and dark blue look like signs; pastel does not).
- `onAccent`: text and line on the sign, normally white. With a light accent (yellow) set it to `ink`.
- `bg`: white. Car photos stand on white, so keep it `#FFFFFF`.
- `surface`: very light cool grey, or a very light tint of the accent.
- `ink`: near-black with a hint of the accent hue.
- The yellow "Dolu" tag is the road-sign colour for temporary states and does not change.

## Customisation limits
- Free: all copy, theme colours, the car list, hiding sections, small spacing tweaks.
- Careful: in `app.js` the reorder animation (`measure`, `play`), `nextFree`, and the booking record in `submit` (it must not contain `time`, or the store treats the rental as one hour).
- Forbidden: invented reviews, prices, car models the business does not have, terms, delivery points, numbers or years.
- No eyebrow labels (small text above headings), no fake road names or distances on the signs.

## Checklist (before publishing)
- [ ] `grep -r "__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing (comments aside)
- [ ] WhatsApp number digits start with `90`; phone and Maps query belong to this business
- [ ] `copy.title` has the right suffix for the district
- [ ] `sampleFleet` and every `sample` flag are true unless the data really comes from the business
- [ ] Every `panel.samples[].resource` exists in `items`; on first open at least one car is free and one is taken
- [ ] `terms`, `places`, `monthly`, `highlight` contain only confirmed facts
- [ ] Every review is real
- [ ] `assets/og.jpg` exists; own photos ≤ 400 KB each
- [ ] Test on a phone width: pick two dates, press + in the green bar, choose a car, send, open the panel link
