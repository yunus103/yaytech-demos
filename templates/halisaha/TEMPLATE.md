# Template: halisaha

## Target
Football pitch rental (halı saha), with or without a football school; also basketball or tennis courts rented by the hour if the texts are changed. Tone: practical, like a facility that answers the phone quickly. No stadium talk, no "şampiyon" language.
Signature: the pitch is the timetable. Each pitch is drawn from above, every hour is a band of turf: lit = free, dark = taken. Tapping a free hour switches its floodlights on. Two pitches face each other with one column of hours between them.
The one job: the visitor sees which hour is free on which pitch, taps it, writes name and phone. Then the squad list for the WhatsApp group is ready.

Page order: photo with name, day strip, pitches, request form (all one section), highlight (optional), squad message, football school (optional), Google quotes (optional, off), address. The owner panel is at `/panel`.
All business data lives in `config.js`. Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` is never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Oyuncular 21:00 boş mu diye aramaz, sitede görür; talep gün, saat, saha ve telefonla panelinize düşer.
- Talep gelen saat sitede hemen dolu görünür, aynı saat iki takıma verilmez; her hafta oynayan takımı bir kez kaydedersiniz, saati sonraki haftalarda da dolu kalır.
- Kapora alındı, maç hatırlatma ve yağmur mesajları hazırdır, tek dokunuşla WhatsApp'tan gider; iki haftadır gelmeyen takımlar listede çıkar.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: photos, hour groups, team sizes and sample bookings have usable defaults.

At the top of the file, before `SITE`:

| Constant | Required | Source | Notes |
| --- | --- | --- | --- |
| PITCHES | yes | user / Google reviews, photos | One line per pitch, `{ id: "saha1", name: "Saha 1" }`. Ids `saha1`, `saha2`… because the sample bookings use the first two. Use the facility's own names if it has them ("Kapalı saha"). Number unknown: ask; if nobody knows, keep one pitch named "Halı saha". 1 to 3 pitches fit on a phone, from 4 on the pitches scroll sideways. Samples of a pitch that is not listed disappear by themselves. |
| SCHOOL | no | business name / Google / user | `null` = no football school anywhere. If there is one, copy the object from `config.example.js`. `ages`, `days`: only what the owner has published, otherwise `""`. |

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | Full name. Used in messages and the panel. Do not change it after publishing: stored test bookings are tied to it. |
| business.shortName | yes | agent | Header and squad message. Up to 22 characters stays on one line, longer names wrap to two. |
| business.phone | yes | lead-finder | Shown as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | mapsQuery: name + district, as typed into Google Maps. |
| business.mapsUrl | no | lead-finder | Short listing link such as `https://maps.google.com/?cid=…`. Looks better in the squad message than the search link built from `mapsQuery`. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the link. |
| business.rating, reviewCount, ratingDate | no | lead-finder | One line in the address section with the link "Google yorumlarını okuyun" (to `mapsUrl`), only when rating is 4.5 or above. Always with the day it was read ("24 Aralık 2026"). Otherwise `null`: the line and the link disappear. |
| hours | yes | lead-finder | Monday-first `[first hour, closing hour]`, `null` for a closed day, `9.5` = 09:30. Bookable until midnight at most: for "24 saat açık" or a closing time after midnight write `[9, 24]`, put the real hours into `hoursText` and use `hoursNote`. Whole field `null` when unknown: the site offers 09:00 to 24:00 and says the hour is settled with the confirmation. |
| hoursText | no | agent | "Her gün 09:00 – 01:00". No full stop. `""` hides it. |
| theme.* | no | agent | Keep the default green unless the business has its own colour. See "Colours". |
| images.* | no | inbox | See "Images". Set `sample: false` for the business's own photos. |
| copy.hero.title | yes | agent | District + "halı saha", ≤ 27 characters so it stays on one line on a phone: "Büyükçekmece'de halı saha". |
| copy.hero.text | no | template | Keep. |
| copy.hoursNote | no | agent | Line under the pitches, e.g. "Gece yarısından sonra oynamak isterseniz WhatsApp'tan yazın." Only if they are open then. |
| highlight | no | template / Google | `{ title, text }` or `null`. The default says that confirmation comes in writing, which is what the panel does. Replace it when the reviews show another frequent question answered by a known fact (parking, covered pitch, camera recording that really exists). |
| items[] | yes | template | Price groups by hour. `from`/`to` in whole hours, together they must cover the opening hours without a gap. First entry = the group that opens first. `price`: TL for one hour of the whole pitch, `null` when unknown; with a price the site shows the price per person. `unit` is the small line in the panel; it tells the owner that switching a group off takes its hours off the site. One group is enough if the price never changes (`from: 0, to: 24`): the switch above the pitches disappears. |
| squads[] | yes | user / photos | Team sizes the pitches allow, `{ name: "7'ye 7", players: 14 }`. Write the suffix correctly: 5'e 5, 6'ya 6, 7'ye 7, 8'e 8, 9'a 9. The middle entry is preselected. |
| terms[] | yes | rules / owner | Sentences right above the send button. See "Deposit and cancellation". |
| facts | no | Google reviews / user | One sentence on what is on site: "Tesiste iki halı saha, kapalı bekleme alanı ve çay ocağı var." Only confirmed things. |
| panel.messages | no | template | WhatsApp texts. Placeholders `{ad} {tarih} {saat} {hizmet} {isletme}`, each once per message; `{hizmet}` becomes the pitch name, `{Tekrar}` becomes "Her hafta aynı saat" for weekly teams and nothing for the others. Start a sentence with it and follow it with `{hizmet}`, then both versions read well. |
| panel.weekly | no | template | Keep `true`: "Kayıt ekle" then offers "Her hafta aynı saat" for teams that book by phone. |
| panel.samples | no | template | Sample bookings, marked "örnek". `weekly: true` keeps the hour taken in every later week; such a sample also has the row `["Tekrar", "Her hafta aynı saat"]`. |
| reviews[] | no | owner | Leave `[]`. See "Reviews". |

### Deposit and cancellation
The default line in `terms` is general and stays. Add these only when the owner has said them, with the real number:
- "Maçtan en az 24 saat önce haber verirseniz kapora iade edilir veya başka saate aktarılır."
- "Saha oynanamaz durumdaysa kapora iade edilir."
- "18 yaşından küçük gruplarda bir veli veya sorumlu yetişkin bulunmalıdır."
Never write that a deposit is not refunded under any condition. No card or IBAN fields: the site sends a request, not a payment.

### Reviews
Since 1 August 2026 reviews without purchase verification may not be used in advertising, and Google does not verify purchases. So `reviews` stays `[]`: no quotes, no paraphrased customer sentences and no customer names anywhere, also not in `highlight`, `facts` or the hero. What customers praise may guide what the page explains, written as a plain fact in the business's own voice. The section "Google yorumlarından" and its nav link appear only when the owner has cleared reviews for use: `{ who: "Ad S.", text: "…" }`, shortened without changing the meaning.

### Ask the owner later
Not needed for the demo, needed before a sale: number and names of the pitches, price per hour by day and evening (weekend too), deposit amount and cancellation rules, what happens in rain, allowed shoes, whether bibs and ball are included, shower and parking, camera recording, school ages, days and monthly fee.

## Images
All defaults come from `/_t/halisaha/media/` and carry the caption "Örnek görsel" (`sample: true`). A demo works without any photo.
For the business's own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `hero.*` | `images.hero`, top of the page on phones and tablets: the pitch at night with the lights on, pitch in the lower half | landscape 16:9 |
| `hero-m.*` | `images.heroTall`, the photo column on desktop | portrait 9:16 |
| `mac.*` | `images.match`, next to the squad message | landscape 4:3 |
| `top.*` | `images.school`, football school; no recognisable children without the parents' written consent | landscape 4:3 |
| `logo.*` | Optional, replaces the name in the header (`images.logo`), 44 px high on a dark photo, so a light version | wide, transparent |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

With only one own photo use it for both `hero` and `heroTall`. Without a photo of theirs the template's default `assets/og.jpg` stays as the link card.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <District>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars, e.g. "Büyükçekmece'de halı saha. Boş saatleri sahada görün, maç talebinizi gönderin, kadro listesini WhatsApp grubunuza atın."
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`. Set `PITCHES` and `SCHOOL`.
2. Write `copy.hero.title`. Turkish, "siz" form, plain sentences. No slogans, no exclamation marks, no superlatives, no middle dot, no label above a heading.
3. Look in the reviews for facts for `facts` and, if there is a better one, `highlight`. Complaints never go on the site, not even hinted at.
4. Prices only if the business has published them.
5. Colours only if the business has a clear brand colour that works as turf (below).
6. Open the page, book an hour with "Her hafta aynı saatte", check the squad message, open the panel from the success view.

## Colours
Only five values in `theme`; everything else is mixed from them.
- `accent`: the turf, a mid-bright tone (green `#2FA84F`, blue turf `#3E9BD6`). Never dark or pastel: free hours must look lit and taken hours dark. If the brand colour is dark, keep the green.
- `onAccent`: text on the turf, near-black in the same hue. White does not reach the contrast on this turf.
- `ink`: near-black in the hue of the turf. Also the colour of taken hours, buttons, the highlight band and the footer.
- `surface`: very light tint of the turf. `bg`: white. No cream or beige.
- Contrast ≥ 4.5:1 for `onAccent` on `accent` and for `ink` on `surface`.
- Fixed on purpose: the red of error messages, white lamps.

## Customisation limits
- Free: all copy, photos, pitches, hour groups, team sizes, small spacing changes.
- Careful: `statusOf` in `app.js` (what counts as taken), the layers of `.hour` in `styles.css` (lines, darkness, light, word lie on top of each other), `--band` (never below 44 px).
- Weekly teams: one record with `weekly: true` counts on the same weekday in every later week, on the site and in the panel. Rejecting or cancelling it frees all weeks.
- Forbidden: invented reviews, prices, pitch sizes, "FIFA onaylı zemin", insurance or health claims, camera recording that does not exist. Removing the "Örnek görsel" captions while the photos are samples. Changing the preview sentence on the success view.

## Checklist (before publishing)
- [ ] `grep -nE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number starts with `90`; phone, Maps query and `mapsUrl` belong to this business
- [ ] `PITCHES` has the real number of pitches; `SCHOOL` is `null` unless they run a football school
- [ ] The hour groups in `items` cover the opening hours; the last start time is one hour before closing
- [ ] `terms` holds no deposit rule the owner has not given; `reviews` is `[]` unless cleared by the owner
- [ ] `sample` is `true` on every photo that is not theirs
- [ ] `assets/og.jpg` exists; `assets/` < 3 MB, no image > 400 KB
- [ ] Title and description name this business and district; the hero title stays on one line at 390 px
- [ ] On a phone: a free hour lights up when tapped, a request goes through, the squad message is right, the panel opens the request
