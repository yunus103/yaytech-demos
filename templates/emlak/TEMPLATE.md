# Template: emlak

## Target
Local real estate offices that sell and rent homes, shops and land. Tone: a neighbourhood office that answers questions straight. No "yatırım fırsatı" language, no luxury look.
Signature: the office's shop window. Listings are A4 sheets hanging on steel cables, they move a little when the window is swiped, and a tapped sheet comes off its cable and is held up close with every fact on it.
Two jobs, two doors on the first screen: "Ev arıyorum" (look at the listings, pick a day to see a home) and "Evim var" (describe the home, pick a day for a visit). The second one brings the office new listings, which is where it earns.

Page order: name sign, title and two doors, window with filters, highlight band (optional), owner form with its own sheet that fills in while typing, costs besides the price, Google rating line (optional), address. The owner panel is at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` is never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Evini satmak veya kiraya vermek isteyen kişi evin bilgilerini siteden yazar ve ziyaret günü seçer, siz telefonda tek tek sormazsınız.
- Satılan ilanı veya değişen fiyatı telefonunuzdan güncellersiniz, müşteriye gönderdiğiniz ilan sayfası da aynı anda değişir.
- Ev gezip karar vermeyen müşteri 30 gün sonra panelde önünüze gelir, hazır mesajla yeniden sorarsınız.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: sample listings, photos and sample appointments have usable defaults.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name, without additions from Google ("TOPRAK EMLAK OFİSİ - TOPRAK GYO" becomes "Toprak Emlak Ofisi"). Used in messages and the panel. Do not change it after publishing: stored test requests are tied to it. |
| business.shortName | yes | agent | Set in type on the sign. Up to 22 characters stays on one line on a phone, longer names wrap. |
| business.phone | yes | lead-finder | Shown as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | mapsQuery: name + neighbourhood, as typed into Google Maps. |
| business.mapsUrl | no | lead-finder | Link of the Google listing, `https://maps.google.com/?cid=…`. Used for directions and the reviews link. `""` builds a search link from `mapsQuery`. |
| business.district | yes | agent | İlçe and il from the address: "Beylikdüzü, İstanbul". Completes the place on every listing and the address of a home visit. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the link. |
| business.rating, reviewCount, ratingDate | no | lead-finder | One line above the address with a link to Google, when rating and count exist. `ratingDate` is the day they were read ("24 Aralık 2026"); always fill it with a rating. Leave `rating` `null` below 4.5. |
| business.license | no | user | Taşınmaz Ticareti Yetki Belgesi number. Shown in the footer and on every opened listing. `""` shows nothing. Never guess it. |
| hours | no | lead-finder | Monday-first, `[9, 19.5]` = 09:00 to 19:30, `null` for a closed day. Drives the day and hour choice in both forms. `null` when unknown: every day then counts as open 10:00 to 19:00. |
| hoursText | no | agent | "Pazartesiden cumartesiye 09:00 – 19:00, pazar kapalı". No full stop at the end. |
| theme.* | yes | agent | See "Colours". |
| images.* | no | inbox | See "Images". `null` hides the photo. |
| copy.hero.title | yes | agent | Place + what they do, up to 45 characters: "Beylikdüzü'nde satılık ve kiralık evler". Name land or shops if that is their main work. |
| copy.hero.text | no | template | Keep. Shown on tablet and desktop. |
| highlight | no | template | `{ title, text }`. Keep the default, or answer a frequent question (parking, reaching them by phone) with known facts, in the office's own voice. Never quote or retell a review. Every sample listing really carries the facts the default text names; keep it that way for real ones. `null` hides it. |
| items[] | yes | user / sample | Listings. See below. |
| sell.types[] | no | template | Choices for "Türü". `rooms: false` hides the room question, `building: false` hides floor and building age. |
| sell.areas[] | no | agent | Neighbourhoods of the district as a list. Use official mahalle names only. `[]` gives a free text field. |
| loan | no | template | Start values of the instalment helper: `share` = loan as percent of the price, `months` 36, 60, 84 or 120, `rate` = monthly percent. Check the rate against bank sites when it is older than two months. `null` hides the helper. |
| costs | yes | template | Legal rates, equal for every office. Change only when the law changes. |
| panel.capacity | yes | user | Appointments the office can handle at the same hour (people who go out). Default 1. |
| panel.resources | yes | template | Not consultants but the two kinds of appointment, so that each gets its own messages. Keep the ids `gezi` and `deger`. |
| panel.messages | yes | template | Fill `__MEETING_POINT__` in `confirm` and `remind` with the short office address. `remind` is for viewings (the customer comes), `remindVisit` for valuations (the office goes to the owner). Placeholders: `{ad} {tarih} {saat} {hizmet} {isletme}`, each once per message. For a viewing `{hizmet}` is the listing. |
| panel.samples | no | template | Sample appointments, marked "örnek". Use only ids that exist in `items`; a price in `summary` must match the listing. |
| reviews[] | no | | Stays `[]`. See "Reviews". |

### items
The six defaults are samples. Replace `__MAHALLE_1__` to `__MAHALLE_5__` with real neighbourhoods of the business's district, in `name` and `area`.
- Prices: adjust the samples to the district's level with round numbers, or set `price: null` ("Fiyat için yazın"). Keep `panel.samples` in step.
- `sample: true` prints "Örnek ilan" on the sheet and one sentence in the opened listing. Keep it on every listing that is not a real one of this office.
- `daire-balkon.webp` shows the sea on the horizon. In a town without sea delete listing `1061` and the sample appointment that uses it.
- `group`: "Satılık" or "Kiralık", nothing else. Keep all "Satılık" together, then all "Kiralık".
- `name`: how the panel lists it, "<rooms> <type>, <neighbourhood>". `type`, `rooms` and `area` build the sheet. Leave `rooms` out for shops and land.
- `price` in TL. Rentals also have `unit: "aylık kira"`.
- Facts: `net`, `gross`, `land` (m²), `floor`, `floors`, `age`, `heating`, `dues` (TL a month, 0 = "Yok"), `deposit`, `furnished`, `state`, `deed`, `credit`, `parcel`, `energy`, `eids`.
  Left out = does not apply, nothing is shown. `null` = unknown: the listing names it under "Bu ilanda yazmayan bilgiler" with a link to ask. Never fill a fact you do not know.
- `text`: one or two sentences with facts the list has no line for. No praise.
- `image`: `null` prints "Fotoğraf yok".
- Six listings fill the window on a desktop. More are fine: the window scrolls and gets arrows. Four is the least that looks full.
- While any listing is a sample, one line under the window tells the owner how new listings get in: sent by WhatsApp, added by us; price and visibility from the panel. It disappears with the last `sample: true`.
- The owner form has an optional field for the price they have in mind; it goes to the panel and the WhatsApp text together with the address. The visit form keeps its answers when the visitor goes back to the listing or closes it.
- Every listing has its own address, `…/#ilan-1042`. A link to a listing that was switched off says that it is no longer on offer.

### Real listings: what the law asks for
Source: Taşınmaz Ticareti Hakkında Yönetmelik, madde 12, 14 and 20. Needed before the site goes live, not for the demo.
- Each listing: licence number (`business.license`), il, ilçe, mahalle, `parcel: "1234 ada, 5 parsel"` instead of a street address, energy certificate class if there is one (`energy: "C"`).
- The office may only show homes it has a written authority for. The owner also authorises the office in e-Devlet (EİDS). Write `eids: "Yapıldı"` only when the office confirms it for that listing; never write "EİDS onaylı" as a general claim.
- Sold, rented or withdrawn homes come down within 3 days: the switch in the panel does that. Do not add a "satıldı" gallery.
- The fee text on the page (at most 4 percent of the sale price or one month's rent, plus KDV, shared equally unless agreed otherwise) follows madde 20. If the office takes less, write it only from the owner's own words.

### Reviews
Since 1 August 2026 only reviews with a verified purchase may be used in advertising, and Google does not verify purchases. That is our reading of the rule, not an official statement. So the page shows the rating, the count, the date and a link to Google, and no quotes.
Do not put customer names, quotes or retold reviews anywhere on the site, also not in `highlight` or the hero. What customers praise or complain about may decide which facts the page explains.
The quotes section still works for reviews the owner has cleared: `{ who: "Ad S.", text: "…" }`, 3 to 5. It then appears with its nav link.

### Ask the owner later
Not needed for the demo, needed before a sale: licence number, company name as written on the licence, real listings with photos and parcel numbers, how many people go out for appointments, meeting point for viewings, which neighbourhoods they work in, whether they value homes on site, how they split the service fee.

## Images
Drop raw files into `inbox/<slug>/`, rename them to the names below, then run `node scripts/optimize-images.mjs <slug>`. All are optional: the defaults are sample photos served from `/_t/emlak/media/`.

| Name in inbox | Shape / size | Used for |
| --- | --- | --- |
| `logo.*` | wide or square, transparent PNG preferred, must be readable on `accent` | Replaces the name on the sign (max 44 px high). |
| `office.*` | landscape 16:9, ≥ 1200 px | Beside the address: the shop front, so people recognise it. The most useful real photo. |
| `keys.*` | landscape 4:3, ≥ 1000 px | Beside the costs, on wide screens only. |
| `ilan-<id>.*` | landscape 4:3, ≥ 1000 px | The photo of that listing. The brightest room or the front of the building; on the sheet the sides are cropped. |
| `og.*` | 1200×630 | WhatsApp link card. The default shows the window with sample sheets and no name. |

Set the new path (`assets/office.webp`), a true `alt` and `sample: false` for each own photo; the "Örnek görsel" caption then disappears.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <İlçe>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: "Beylikdüzü'nde satılık ve kiralık evleri inceleyin, görmek için gün seçin. Evinizi satmak istiyorsanız bilgilerini yazın, yerinde görelim."
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business` (with `district`), `hours`, `hoursText` from the prompt.
2. Hero title with the district. Mind the suffix: Beylikdüzü'nde, Kadıköy'de, Esenyurt'ta, Bakırköy'de.
3. Put five real neighbourhoods into the sample listings, adjust prices, fill `sell.areas` if you are sure of the names.
4. `__MEETING_POINT__` (twice): street and number of the office.
5. Rating, count and the date they were read. Leave `reviews` empty.
6. Theme from the logo or the shop sign (below).
7. Texts: "siz" form, short sentences, no exclamation marks, no superlatives.

## Colours
- `accent`: the colour of the office's sign or logo. It fills the sign, the doors, the main buttons and the rating line. It may be light (yellow is common in this trade) if `onAccent` is dark; letters and lines on paper always use `ink`.
- `bg`: a pale, cool tint of the accent's hue. It is the glass of the window: the pane is mixed from it, so keep it light and greyish and never cream or white.
- `surface`: white. The sheets are always white paper.
- `ink`: a very dark tone of the accent's hue, never pure `#000`.
- "SATILIK" is always sign red (`--sign-red` in `styles.css`), as on real signs. With a red accent this is fine; do not change it.
- Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`, and `onAccent` on `accent`.

## Customisation limits
- Free: all copy in `config.js`, theme colours, listings, hiding optional sections, logo fit.
- Careful: `--pad` and `--door` in `styles.css`, the two edges every section lines up with on wide screens; the sheet physics (`push`, `swingTick`), the flight of a sheet (`fly`) and the sheet type sizes in `cqi`: they keep the paper in A4 proportion at every width.
- Forbidden: invented reviews, people, licence numbers, sales figures or real-looking listings without the sample mark. Claims such as "en yüksek fiyata satarız", "garantili satış", "yatırım garantili", "kesin değerlenir", "resmi ekspertiz".
- Keep the sentences "Söylediğimiz fiyat ön görüştür, resmi değerleme raporu yerine geçmez" and "Bilgi amaçlıdır, banka teklifi değildir".
- Listings may be shops or land: keep the neutral words in buttons and messages ("yerinde görmek", "ilan", "mülk", "yer").
- No small labels above headings, no slogans, no icon cards.

## Checklist (before publishing)
- [ ] `grep -rnE "__[A-Z_0-9]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number digits start with `90`; phone, address and Maps query belong to this business
- [ ] Neighbourhoods in `items` and `sell.areas` belong to this district
- [ ] Every listing that is not real has `sample: true`; `license`, `eids` and `parcel` are empty unless the owner gave them
- [ ] `reviews` is `[]`, no customer name or retold review on the page; `ratingDate` is filled if there is a rating
- [ ] Title, description and hero name this business and place
- [ ] On a phone both doors and the first sheets are visible without scrolling, and the sign has at most two lines
- [ ] Test: open a listing, ask for a viewing, then fill in the owner form; both requests are in `/panel` with the right message
- [ ] Panel, tab "İlanlar": change a price and switch one listing off, the window follows; switch it back on
- [ ] Contrast rules above hold
