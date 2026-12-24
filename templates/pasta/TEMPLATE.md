# Template: pasta

## Target
Custom cake shops and home bakers who work to order: birthday, engagement, wedding, baby shower cakes, decorated cookies. Not for a café that mainly sells from the counter. Tone: clean, fresh and exact, the way a pastry chef takes an order.
Signature: five real cake slices in one row. The chosen one comes forward large, the cake is drawn true to scale for the number of guests (cut into one piece per guest, next to a dinner plate), and a paper order slip fills itself line by line.
The one job: the visitor builds a complete order (filling, guests, model photo, colours, text, allergy, day, hour, pick-up or address) and the pastry chef gets it on one slip.

Page order: slices, guests and size, highlight (optional), look of the cake, cookies and allergy, day and delivery, order slip with name and phone, photo with "Siparişten sonra" and transport advice, address with one line about the Google rating (optional). On desktop the slip stands beside the whole form in a coloured column. The owner panel is at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` is never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Siparişler sesli mesajla parça parça değil, tek fişte gelir: kaç kişi, hangi iç, renk, üzerindeki yazı, alerji, gün ve saat, beğendiği modelin fotoğrafı.
- Bir güne kaç pasta yetiştirebiliyorsanız site o kadar sipariş alır, dolan gün ve hazırlığa yetmeyecek kadar yakın günler kendiliğinden kapanır.
- Hatırlatma isteyen müşteriler seneye aynı günden iki hafta önce panelde listelenir, hazır mesajla doğum günü pastasını yine siz yaparsınız.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: fillings, sizes, photos and sample orders have usable defaults.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name with normal capitals ("Beylikdüzü butik pasta" becomes "Beylikdüzü Butik Pasta"). Used in messages and the panel. Do not change it after publishing: stored test orders are tied to it. |
| business.shortName | yes | agent | Set in type in the header. Up to 24 characters stays on one line on a phone, longer names wrap to two. |
| business.phone | yes | lead-finder | Shown as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | Write the end as "Beylikdüzü, İstanbul", without a slash. mapsQuery: name + neighbourhood, as typed into Google Maps. |
| business.mapsUrl | no | lead-finder | The Google Maps link of the business, used for directions and for "Google yorumlarını okuyun". `""` opens a Maps search for `mapsQuery`. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the button. |
| business.rating, reviewCount, ratingDate | no | lead-finder | One line in the address section with a link to Google, shown when rating and count exist. `ratingDate` is the day the numbers were read ("24 Aralık 2026"). Leave `rating` `null` below 4.5. |
| hours | no | lead-finder | Monday-first, `[9, 19.5]` = 09:00 to 19:30, `null` for a closed day. Drives the calendar and the hour list. `null` when unknown (10 to 19 is offered). |
| hoursText | no | agent | "Her gün 09:00 – 20:00". No full stop at the end. |
| theme.* | yes | agent | See "Colours". |
| images.logo | no | inbox | Replaces the name in the header. |
| images.photo | yes | template / inbox | The large photo beside "Siparişten sonra". `mobile` is an optional portrait version. |
| copy.hero.title | yes | agent | Place + what is ordered, ≤ 40 characters so that it stays on two lines: "Beylikdüzü'nde butik pasta siparişi". Check the suffix: 'nde, 'nda, 'de, 'da. |
| copy.hero.text | no | template | Keep. |
| copy.after.steps[] | no | template | Three plain sentences about what happens after the order. If there is no delivery, remove "ya da adresinize getiririz". |
| highlight | no | template | `{ title, text }`, one short band after the guest count. The default says only what the site itself does, so it is true for everyone. Reviews may show which worry to answer instead (parking, finding the address), but write it as a plain fact about how the business works, without quoting or retelling a customer. `null` hides it. |
| order.leadDays | yes | user | Days needed before delivery. Default 3. Earlier days cannot be chosen and the reason is written above the calendar. |
| order.guests, minGuests | no | template | Start and lower end of the slider. |
| order.sample | yes | template | `true` while fillings, sizes, extras, preparation days and delivery are our defaults: the line "Önizleme: … örnektir." under the calendar names them. `false` once the owner has confirmed them all. |
| order.delivery, deliveryNote | yes | user | `false` when they only hand over at the shop: the question disappears. Then also delete `panel.messages.onWay`. |
| order.textMax | no | template | Longest text on the cake. A longer one is not cut, the visitor is asked to shorten it. |
| order.changeDays | no | owner | "Değişiklik ve iptal için en geç X gün önce haber verin." Only with the owner's own number, otherwise `null`. |
| order.allergenNote | no | template | Keep for a demo. The owner confirms the list before a sale. |
| sizes[] | yes | template / owner | `{ upTo, cm: [bottom, …, top] }`, sorted, 1 to 3 tiers. Drawing and slip follow it. Trade averages, the owner corrects them. |
| occasions[] | yes | template | `{ name, yearly }`. First = preselected. `yearly: true` offers the reminder for next year. |
| items[] | yes | user / Google / Instagram | Fillings and extras. See below. |
| startItem | no | agent | id of the slice shown large at the start. The middle of the row looks best. |
| gallery[] | no | inbox | See below. |
| panel.capacity | yes | user | Cakes that can be made for one day. Default 4. |
| panel.rowFields | no | template | Keep. The words must match the `summary` labels in `app.js`: Kişi, Boy, Ne için, Model, Renk ve tema, Yazı, Yanında (extras), Dikkat (allergy) or Alerji bilgisi, Teslim, Adres. |
| panel.messages | no | template | Placeholders: `{ad} {tarih} {saat} {hizmet} {isletme}` and the labels above, each once per message. `ready` is for customers who come, `onWay` for deliveries. "Fiyatı ... TL" in `design` is the gap the owner fills in. |
| panel.samples | no | template | Sample orders, marked "örnek". Use only item ids that exist. Four on one day show a full day; if you change `capacity`, change their number too. The two with `dueInDays` fill the list "Geçen yılın pastaları". |
| reviews[] | no | leave `[]` | `{ who, text }`. Off by default, see "Reviews". |

### items
- Fillings: 3 to 6 entries with `group: "Pasta içleri"`. `name` is one word of up to 10 letters, because five names share the width of a phone.
- `layers`: what is inside, in a few words. Food law: write "krema" only for dairy cream, "çikolatalı" not for kokolin, no fruit in the picture if only aroma is used. "dolgu" is the safe word until the owner confirms.
- `price`: TL per person, `null` when unknown. The owner edits it in the panel. With a price the slip shows "Yaklaşık … TL"; without one it says that the price is written on WhatsApp.
- `image`: square photo of one slice on a white plate and white ground, seen from the side. Without an image a plain wedge stands in the row.
- Extras: `extra: true`, `group: "Yanına"`, `step` (pieces per tap). They are ordered next to the cake with + and − and go to the owner as the row "Yanında", not as an item. If they do not make cookies, remove `kurabiye` from `items` and the "Yanında" row from `panel.samples`.

### gallery
Cakes the customer can point at. The chosen photo is attached to the order, so the owner sees it in the panel. This is the most useful place for the business's own photos: 4 to 8 of their cakes make the site their catalogue.
`ratio` is width / height of the photo (0.75 portrait, 1 square, 1.333 landscape). Mix them, the row stays even in height. `[]` hides the row; the visitor can still add an own photo.
No cakes with Disney or other film characters and no football club logos, neither as samples nor from their Instagram.

### Reviews
Since 1 August 2026 reviews without purchase verification may not be used in advertising. So `reviews` stays `[]`: no quoted or retold customer sentences and no customer names anywhere on the site, also not in the hero or the highlight. The page then has no review section and no menu link to it, only the line with rating, count, date and the link to Google. If the owner can verify the purchases, fill the array with all of those reviews, not a selection of good ones, and the section "Müşteri yorumları" appears.

### Ask the owner later
Not needed for the demo, needed before a sale: days of preparation, cakes per day, sizes and guests per size, fillings they really offer and what is in them, prices per person, allergen list, delivery area and fee, last day for changes, deposit, whether they agree to write the yearly reminder.

## Images
All defaults come from `/_t/pasta/media/` and carry the caption "Örnek görsel" (`sample: true`). A demo works without any photo.
For the business's own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `pasta-1.*` … `pasta-8.*` | `gallery[]`, their own cakes | any, set `ratio` |
| `hero.*`, `hero-m.*` | `images.photo.src` and `.mobile`: a cake being finished or the workshop. The main subject belongs in the right half of the landscape photo | 16:9 and square or portrait |
| `dilim-<id>.*` | `items[].image`. Only if all of them come from the same angle on white, otherwise keep the samples | square |
| `kurabiye.*` | extra | landscape 4:3 |
| `logo.*` | optional, replaces the name in the header, 44 px high | wide, transparent |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

Without a photo of theirs the template's default `assets/og.jpg` stays as the link card.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <Neighbourhood>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: what they make, where, and that the order can be put together on the site.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`. Missing data stays empty.
2. Write `copy.hero.title`. Turkish, "siz" form, plain sentences that say what is done. No slogans, no exclamation marks, no superlatives, no middle dot, no label above a heading.
3. Look in the reviews for what customers worry about. If known facts answer it, say so in `highlight` in the business's own voice.
4. Go through `items`: keep the fillings they mention on Google or Instagram, otherwise leave the defaults.
5. Put their own cakes into `gallery` if the user has photos.
6. Colours from the logo (below), if there is one.
7. Open the page, order a cake once and open the panel from the success view.

## Colours
Only five values in `theme`; everything else is mixed from them.
- `bg`: pure white. The slice photos have a white ground and melt into it; any other colour shows their edges.
- `surface`: the large flat colour of the slip column, the size section and the phone bar. A clear, light tone (pistachio, pink, light blue, apricot), never cream or beige. `ink` on it needs 4.5:1.
- `accent`: buttons, the chosen filling, one person's piece in the drawing. Strong and dark enough for white text, and 4.5:1 on white, because the chosen name is written in it.
- `onAccent`: `#FFFFFF`, or a very dark tone when the accent is light.
- `ink`: very dark and warm (cocoa) or in the brand's hue, never pure black. Also the text plaque, the highlight and the address section.

## Customisation limits
- Free: all copy, theme colours, fillings, sizes, occasions, gallery, small spacing changes.
- Careful: the geometry of `.plates` and `.slice` in `styles.css` (it depends on the framing of the slice photos), `dayState` in `app.js` (capacity is counted per day, whatever the hour), the summary labels (panel and messages read them).
- Forbidden: invented reviews, prices, numbers, certificates. Claims such as "glutensiz", "vegan", "alerjiye uygun", "katkısız", "ev yapımı", "organik" without proof from the owner. Removing the allergen text, the cayma hakkı sentence or the "Örnek görsel" captions while the photos are samples. Making the reminder for next year preselected: it is a commercial message and needs the customer's consent. Changing the preview sentence on the success view.

## Checklist (before publishing)
- [ ] `grep -nE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number starts with `90`; phone and Maps query belong to this business
- [ ] `panel.samples` uses only existing item ids; one day in the calendar shows "dolu"
- [ ] No cookies, delivery or fillings that the business is known not to offer
- [ ] `sample` is `true` on every photo that is not theirs; no film characters or club logos
- [ ] `reviews` is `[]`, no customer sentence or name on the site; `ratingDate` is set when a rating is shown
- [ ] `assets/og.jpg` exists; `assets/` < 3 MB, no image > 400 KB
- [ ] Title and description name this business and neighbourhood
- [ ] On a phone: tapping a slice brings it forward, the slip fills, an order goes through, the panel opens it
