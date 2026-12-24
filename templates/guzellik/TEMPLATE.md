# Template: guzellik

## Target
Beauty salons: laser hair removal, skin care, brows and lashes, nails. Works with any mix of these, also for salons without laser. Not for hairdressers (use `kuafor`). Tone: calm, precise and factual; no pink and gold, no beauty slogans, no medical words.
Signature: a session calendar. The visitor picks a treatment and a start day and sees every visit on the year, one row per month, with real dates. Moving the start day moves the whole series, closed days are skipped, and for laser the text says how many visits fall into summer and the latest start day that avoids it.
The one job: the visitor sees the dates of the whole series and books the first visit.

Page order: hero (tabs, dates, photo), highlight (optional), session calendar, booking, treatment list (one row = one year), before and after a visit (optional), address with the Google rating line. The owner panel is at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` is never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Müşteri ilk günden bütün seanslarının tarihini görür, siz de aynı tarihleri tek dokunuşla WhatsApp'tan gönderirsiniz, paketler yarıda kalmaz.
- Seansı gelen ama randevu almayan müşteriler panelde listelenir, hazır mesajla geri çağırırsınız.
- Hangi bölgelerin yapılacağı ve ne kadar süreceği müşteri gelmeden yazılıdır, randevular üst üste binmez.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: treatments, photos and sample bookings have usable defaults.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name, without keywords added on Google. Used in messages and the panel. Do not change it after publishing: stored test bookings are tied to it. |
| business.shortName | yes | agent | Set in type in the header. Up to 22 characters stays on one line on a phone, longer names wrap to two. Leave out "Güzellik Salonu" if the rest is clear. |
| business.kind | no | template | "Güzellik Salonu", small under the name in the header. `""` when `shortName` already says it. It drops out by itself when the name needs two lines. |
| business.phone | yes | lead-finder | Shown as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | mapsQuery: name + neighbourhood, as typed into Google Maps. |
| business.mapsUrl | no | lead-finder | Link of the Google listing, such as `https://maps.google.com/?cid=…`. Used for directions and for "Google yorumlarını okuyun". `""`: a search link is built from `mapsQuery`. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the button. |
| business.rating, reviewCount, ratingDate | no | lead-finder | One line under the address with the link "Google yorumlarını okuyun". Always with the day the numbers were read ("24 Aralık 2026"). Leave `null` if the rating is below 4.5: line and link disappear. |
| hours | no | lead-finder | Monday-first, `[10, 20]` = 10:00 to 20:00, `null` for a closed day. Drives everything: closed days cannot be chosen, planned visits move to the next open day. `null` when unknown: 10 to 19 is assumed and the booking says the exact hour comes with the confirmation. |
| hoursText | no | agent | "Salıdan pazara 10:00 – 20:00, pazartesi kapalı". No full stop at the end. |
| theme.* | yes | agent | See "Colours". |
| images.* | no | inbox | See "Images". Set `sample: false` for the business's own photos. |
| copy.hero.title | yes | agent | Place + the two or three main treatments, ≤ 55 characters: "Beylikdüzü'nde lazer epilasyon, cilt\u00a0bakımı ve tırnak". `\u00a0` keeps "cilt bakımı" on one line. |
| copy.hero.text | no | template | Keep. |
| highlight | no | agent | `{ title, text, item }`. `item` (optional) is the id of the treatment it is about: it disappears when the owner hides that treatment in the panel. One plain fact about how the salon works (separate section for men, parking at the door) or a frequent question answered. Reviews may show which fact matters, but write it in the salon's own voice: no quote, no paraphrase, no customer name, no praise. `null` hides it. |
| groups[] | yes | agent | 1 to 4 treatment groups, in the order of the tabs. The first one is open when the page loads, so put what the salon lives from first. `tab` ≤ 12 characters. A group without items disappears by itself. |
| audience | no | user / Google reviews | `[]` for women only (default). `[{ id: "kadin", name: "Kadın" }, { id: "erkek", name: "Erkek" }]` only when they really take men; keep these two ids. |
| items[] | yes | user / Google / Instagram | Treatments and laser areas. See below. |
| prep | no | template | Time line around a laser visit. `item` must be the id of the treatment it belongs to; `warn` also appears above the send button for that treatment. `wait` is the line at the start day for people who waxed lately: `days` to keep, `{gün}` becomes the first open day after them. All of it disappears when the owner hides the treatment in the panel. `null` when there is no laser. |
| panel.resources | yes | user | Places that work side by side. Default: laser room, care room, nail table. Items point to them with `room`. When one person does everything use `[]`, and then also delete `resources: ["lazer"]` from the messages `plan` and `care`, otherwise they never appear. |
| panel.capacity | no | user | Visits at the same time in the same place. Default 1. Two nail tables: add `capacity: 2` to that resource. |
| panel.messages, recall | no | template | Keep. `{Plan}` is the list of planned dates; it moves along when the owner changes the first date. The call-back message names no date on purpose, because the planned day may already be over. |
| panel.samples | no | template | Sample bookings, marked "örnek". Use only item and resource ids that exist. Keep one or two with negative `inDays` and `status: "done"`: they show the call-back list. |
| reviews[] | no | leave `[]` | Off by default. Since 1 August 2026 only reviews with a verified purchase may be used in advertising, and Google does not verify purchases. The page then shows the rating line and the link. Only if the user explicitly asks and the owner has cleared them: `{ who, about, text }`, real, first name + initial, unselected by how good they are. A section and its nav link then appear. |

### items
- Keep only what the business offers according to its Google listing, reviews or Instagram. Delete the rest here and in `panel.samples`.
- A series: `sessions: 6, everyDays: 28`. The calendar shows solid marks with the time between them filled.
- A treatment people repeat: `sessions: 1, everyDays: 21`. The first date is solid, the next five are outlined and called suggestions.
- One time only: `sessions: 1` without `everyDays`.
- `everyDays`: multiples of 7 keep the weekday. `repeatDays` equals `everyDays` and feeds the call-back list of the panel.
- `info`: one careful sentence under the calendar. Allowed defaults: "Genellikle 6 ila 8 seans, 4 ila 6 hafta arayla planlanır. ...", "Cilt bakımı çoğunlukla ayda bir önerilir.", "Etkisi genellikle 6 ila 8 hafta sürer." (lash lift, brow lamination). No sentence is better than a guessed one.
- Laser areas are items with `of: "lazer"`. `area` is the heading in the picker, `group` the heading in the panel, `for: "kadin"` or `"erkek"` shows an area to one of them. Their minutes add up to the length of the visit and decide which hours are free. `parts: ["yarimbacak"]` on "Tüm bacak" keeps an area and the ones it contains from being booked together; use it for every area that contains another.
- `price`: per visit in TL, `null` when unknown. Areas have their own prices and add up; the list then shows the lowest ("400 TL'den başlayan"). The owner edits all of them in the panel. Leave the price of `lazer` itself empty. With no price at all the page has one line that asks to write on WhatsApp.
- Other treatments a salon may list: "Diode lazer epilasyon" or "IPL epilasyon" (only if the owner names the device), "Kalıcı makyaj" (`sessions: 2, everyDays: 42`, application and touch-up), "İpek kirpik", "Makyaj", "Protez tırnak".

### Salon without laser
Delete the first group, all items with `id: "lazer"` or `of: "lazer"`, the laser samples and the laser resource, and set `prep: null`. The page then opens on the next group.

### Legal limits (beauty salons, Turkey)
- Never list or mention: botoks, dolgu, mezoterapi, PRP, kimyasal peeling, dermapen, ip askı, leke/akne/damar tedavisi, dövme silme, a doctor who comes in. If the business advertises one of these, leave it out and tell the user.
- Never list Alexandrite or Nd:YAG devices; a salon may only use diode laser or IPL.
- Words to avoid: tedavi, medikal, klinik, hasta, terapi, iyileştirir, garantili, yan etkisiz, acısız, ağrısız, kalıcı epilasyon, ömür boyu, %100. Use bakım, uygulama, seans.
- No before/after photos. No certificate or ministry approval unless the owner shows the document.
- The site only reminds visitors of pregnancy, medicine, skin conditions and tanned skin. It never asks for them; do not add such a field.

### Ask the owner later
Not needed for the demo, needed before a sale: which laser device, usual number of visits and interval per area, minutes per area, prices, how many visits can run at the same time and by whom, whether men are taken and when, which certificates may be shown, how long before a visit a change is accepted.

## Images
All defaults come from `/_t/guzellik/media/` and carry the caption "Örnek görsel" (`sample: true`). A demo works without any photo.
For the business's own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `lazer.*`, `kas.*`, `tirnak.*` | `groups[].image`: hero photo of the tab and the list | landscape 4:3, subject in the middle; phones crop it to a square |
| `hero.*`, `hero-m.*` | `groups[].image` of skin care: `wide` and `src` | landscape 16:9 with the subject on the right, portrait 3:4 |
| `oda.*` | `images.place`, next to the address | landscape 16:9 |
| `logo.*` | Optional, replaces the name in the header (`images.logo`), 40 px high | wide, transparent |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

`focus: "70% 50%"` on an image moves the crop when the subject is cut. `images.place: null` hides that photo.
Without a photo of theirs the template's default `assets/og.jpg` stays as the link card.
Never use a photo where a client can be recognised unless the owner confirms the permission.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <Neighbourhood>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: which treatments, where, and that the dates of all visits can be seen on the site.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`. Missing data stays empty.
2. Go through `groups` and `items`: delete what they do not offer, order the groups by importance.
3. Write `copy.hero.title`. Turkish, "siz" form, plain sentences that say what is done. No slogans, no exclamation marks, no superlatives, no middle dot, no label above a heading.
4. Look for one concrete fact for `highlight`. If there is none, leave it `null`; a weak one is worse than none.
5. Fill `rating`, `reviewCount` and `ratingDate`. Leave `reviews` empty.
6. Colours from the logo (below), if there is one.
7. Open the page, move the start day, book a first visit once and open the panel from the success view.

## Colours
Only five values in `theme`; everything else is mixed from them.
- `accent`: the brand's strongest colour. Fills the dates, the chosen buttons and, much lighter, the time between two visits. Light accents work with a dark `onAccent`; accent-coloured text is darkened automatically.
- `onAccent`: `#FFFFFF`, or a very dark tone when the accent is light.
- `ink`: near-black in the brand's hue, never pure black.
- `bg`: white. `surface`: a very pale cool tint of the brand colour, never cream or beige.
- Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`, and for `onAccent` on `accent`. Light theme only.
- Fixed on purpose: the yellow of the summer months and the red of error messages. If the brand colour itself is yellow, darken `accent` clearly so the two do not mix.

## Customisation limits
- Free: all copy within the legal limits, theme colours, groups, treatments, photos, small spacing changes.
- Careful: `planOf`, `readStartDays`, `placeMarks` in `app.js` and the `.year` variables in `styles.css` (`--row-h`, `--gap`, `--yr`, `--label`): marks are positioned from them, change them only together. `summerLines` keeps the same number of lines on purpose, so the calendar does not jump under the finger.
- Forbidden: customer quotes or names in any text, invented reviews, session numbers that promise a result, prices, certificates, devices. Removing the "Örnek görsel" captions while the photos are samples. Removing `prep.warn` while laser is offered. Changing the preview sentence on the success view.

## Checklist (before publishing)
- [ ] `grep -nE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number starts with `90`; phone and Maps query belong to this business
- [ ] Every treatment is something the business offers and a beauty salon may do; none of the forbidden words appears in `config.js` or the head tags
- [ ] `audience` has "Erkek" only if they take men
- [ ] `panel.samples` and `room` use only existing ids
- [ ] `reviews` is `[]`; no customer name, quote or paraphrased review anywhere; `ratingDate` is filled if there is a rating
- [ ] The highlight is a true fact about this business
- [ ] `sample` is `true` on every photo that is not theirs
- [ ] `assets/og.jpg` exists; `assets/` < 3 MB, no image > 400 KB
- [ ] Title and description name this business and neighbourhood
- [ ] On a phone: the slider moves the dates, a booking goes through, the panel opens the request
