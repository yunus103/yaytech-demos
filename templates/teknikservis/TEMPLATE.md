# Template: teknikservis

## Target
Independent ("özel servis") repair businesses that go to the customer's home: boiler, radiator, air conditioner, washing machine, dishwasher, fridge. Tone: a calm, experienced technician. Plain sentences, no urgency tricks.
Signature: a boiler pressure gauge the visitor turns with one thumb. It says at once whether the pressure is low, normal or high, what can safely be done, and leads into a service request with the reading already written in it.
The one job: somebody with a cold flat finds the phone number on the first screen, or marks the device, the fault and an arrival window.

Page order: hero with the phone number and the gauge, gas smell line (187), highlight (optional), service request, maintenance, özel servis status, Google quotes (off by default), address with the Google rating line. The owner panel is at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` is never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Müşteri cihazı, arızayı, markayı ve adresini tek seferde yazar, usta yola çıkmadan neye gittiğini bilir.
- Aynı saat aralığına gidebileceğinizden fazla iş yazılmaz, dolu aralıklar sitede kapanır.
- Kombi ve klima bakımının üzerinden bir yıl geçen müşteriler panelde listelenir, hazır mesajla yeniden randevu verilir.

## Legal rules (binding, read before writing any text)
The ministry fines repair sites that look like an authorised service. These rules win over anything the owner's own listing says.
- The words "özel servis" and "yetkili servis değiliz" stay visible in the hero and the footer (`copy.status`). Only a business that shows its authorisation contract gets another text.
- No brand in the business name, page title, description, domain, hero or link card. Never write "[Marka] servisi", "yetkili servis", "merkez servis" or "fabrika garantili". No brand logos.
- Brands appear only through `brands`, as plain text. The site adds "Bu markaların yetkili servisi değiliz." beside them.
- Do not write "30 dakikada kapınızda", "7/24", "aynı gün kesin çözüm" or "orijinal parça" unless the owner confirms it. "Her gün 24 saat açık" is allowed only when the Google listing gives those hours.
- "TSE belgeli" or "hizmet yeterlilik belgeli" only when the owner shows the document.
- Yearly maintenance is a recommendation ("yapılması önerilir"), never a legal duty.
- Warranty: not on the site by default. After the owner confirms it, add this text to `copy.status.text`: "Takılan parça en az 6 ay garantilidir. Aynı arıza 1 yıl içinde tekrarlarsa ücret almayız; kullanım hatası hariçtir."
- Safety texts are the same on every site: `READINGS` in `app.js` and the gas section in `index.html`. Never edit them in a demo. With a gas smell the only number is 187, never "bizi arayın".

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: devices, faults, photos and sample requests have usable defaults.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name, without keywords added on Google ("Layra Teknik Beylikdüzü Kombi Klima Servisi" becomes "Layra Teknik"). Remove brand names. Do not change it after publishing: stored test requests are tied to it. |
| business.shortName | yes | agent | Set in type in the header. Up to 24 characters stays on one line on a phone. |
| business.phone | yes | lead-finder | The largest element of the page. Write it with spaces: "0530 371 40 17". |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | mapsQuery: name + neighbourhood, as typed into Google Maps. |
| business.mapsUrl | no | lead-finder | Link of the Google listing, opened by "Google yorumlarını okuyun". `""` falls back to a Maps search. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the link. |
| business.rating, reviewCount, ratingDate | no | lead-finder | One line in the footer with a link to Google. ratingDate is the day the numbers were read, "24 Aralık 2026". `null` hides the line; leave it `null` below 4.5. |
| hours | no | lead-finder | Monday first, `[9, 19]` = 09:00 to 19:00, `[0, 24]` = open around the clock, `null` for a closed day. An arrival window outside these hours cannot be chosen. The whole field is `null` when unknown. |
| hoursText | no | agent | "Hafta içi 09:00 – 19:00, pazar kapalı". No full stop at the end. Keep it under 45 characters if possible: a second line pushes the gauge down on short phones. |
| emergency | no | lead-finder / user | `true` only if they answer the phone at night. From 21:00 to 07:00 the bar on phones then starts with "Hemen arayın", and the form says to call when somebody is needed at once. |
| areas[] | no | user | Districts they go to. `[]` hides the line. |
| brands[] | no | user | Brands they repair. See "Legal rules". `[]` hides the line. |
| theme.* | yes | agent | See "Colours". |
| images.* | no | inbox | See "Images". Set `sample: false` for the business's own photos. |
| copy.hero.title | yes | agent | Place + main work, up to 50 characters: "Beylikdüzü'nde kombi, klima ve beyaz eşya servisi". No brand. |
| copy.after | no | template | Shown at the form. Neutral on purpose. Say how they confirm, when they give the price or that they write before coming only after the owner says so. |
| copy.status | yes | template | See "Legal rules". |
| highlight | no | template | `{ title, text, image? }`. Answers one frequent question in the business's own voice, never as a customer's words. The default asks for a photo of the type label. `null` hides it. |
| devices[], items[] | yes | lead-finder / user | See below. |
| windows | no | user | Arrival windows in hours, up to 4, all of the same length. When they change, change `panel.arrival` and `time` and `minutes` in `panel.samples` too. |
| panel.capacity | yes | user | Homes they can visit in the same window. Default 2. |
| panel.messages | no | template | Placeholders: `{ad} {tarih} {saat} {hizmet} {isletme}` and summary labels: `{Adres}` is the customer's address, `{aralik}` the arrival window ("18:00 – 21:00"). `{adres}` in lower case would be the business's own address. A job added by hand may have no address and no job: every sentence must still read well without them. `{hizmet}` stands in brackets because job names do not take Turkish suffixes. |
| panel.rowFields | no | template | What the owner reads in every row of the list: brand, fault, address. "Kayıt ekle" asks for the same three. Keep the label exactly "Adres": it opens Maps. |
| panel.recall | no | template | The list of customers whose yearly maintenance is due. Works from `repeatDays` in `items`. |
| panel.samples | no | template | Sample requests, marked "örnek". Use only item ids that exist in `items`. Two of them share a window so that one is shown as "dolu". |
| reviews[] | no | keep `[]` | Quotes are off: since 1 August 2026 reviews without a verified purchase may not be used in advertising, and Google does not verify purchases. `{ who, text }` still works if the rule changes. |

### devices and items
- `devices` is what the visitor marks. Delete the ones the business does not repair, together with their `items` and samples.
- Keep the id `kombi`: without it the gauge and the gas line disappear and the hero shows a photo instead. That is the right result for a business that does not work on boilers.
- `faults`: the customer's words, up to 7, under 34 characters. For `kombi` one fault must start with "Basınç": the gauge selects it.
- `label`: one sentence about where the type label usually is. `""` hides brand, model and photo for that device.
- Every device needs at least one item. `care: true` marks maintenance; with a `text` it also gets a place in the maintenance section. A device with a fault item and a care item asks "Arıza var" or "Yıllık bakım".
- `text`: neutral ("Bakımda genellikle ..."). What this business really does in a maintenance comes from the owner.
- `price`: TL, `null` when unknown. The owner edits it in the panel. `unit` is the text after the amount: "servis ücreti", "başlangıç fiyatı".
- `repeatDays`: 365 puts the customer on the recall list one year after a finished job.
- Another device, e.g. a water heater: `{ id: "termosifon", name: "Termosifon", label: "", faults: [...] }` plus one item with `device: "termosifon"`. Never add gas installation or chimney work unless the owner shows the authorisation.

### Ask the owner later
Not needed for the demo, needed before a sale: a contract with any brand, real night and holiday service, districts, brands, how many homes fit into one window, window length, service fee and whether it is deducted from the repair, warranty on parts and work, documents (TSE, hizmet yeterlilik).
The texts are neutral on these points until the owner answers; then make them concrete:
- What is done in a boiler, radiator and air conditioner maintenance, step by step (`items[].text`).
- How they confirm a request, by phone or WhatsApp (`copy.after`).
- When they give the price, and whether they send it in writing before the work (`copy.after`).
- Whether they write or call when the technician leaves (`copy.after`, `panel.messages.confirm`).
- Whether every customer gets a servis fişi without asking (`copy.status.text`).
- Whether they look up parts from the photo of the type label before coming (`highlight.text`).

## Images
All defaults come from `/_t/teknikservis/media/` and carry the caption "Örnek görsel" (`sample: true`). A demo works without any photo.
For the business's own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `hero.*` | `images.hero`: technician at work, beside the özel servis text; in the hero when there is no `kombi` | landscape 16:9 |
| `hero-m.*` | `images.heroTall`, the same subject on phones. `null` uses `hero` there too | portrait 3:4 |
| `petek.*`, `klima.*` | `images.care`, one or two photos beside the maintenance list | landscape 4:3 |
| `kart.*` | `highlight.image` | landscape 4:3 |
| `logo.*` | Optional, replaces the name in the header (`images.logo`) | wide, transparent, no brand logos in it |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

Without a photo of theirs the default `assets/og.jpg` stays as the link card.
Never use a photo with a readable brand logo, a customer's face or an address on a label.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <District> özel servis`
- `__DESCRIPTION__` (twice): one sentence, up to 155 characters: which devices, where, and that a service can be requested on the site. No brand.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`, `emergency`. Missing data stays empty.
2. Go through `devices` and `items`: keep only what the business repairs according to its Google listing.
3. Write `copy.hero.title`. Turkish, "siz" form, plain words. No slogans, no exclamation marks, no superlatives, no middle dot, no label above a heading.
4. Read the reviews for what customers ask about (price, punctuality, the technician coming back) and let the highlight answer it as a fact about how they work. Do not quote or paraphrase a customer. If nothing is known, keep the default.
5. Colours from the logo (below), if there is one.
6. Open the page on a phone, turn the gauge, send one request and open the panel from the success view.

## Colours
Only five values in `theme`; everything else is mixed from them.
- `accent`: the brand's strongest colour. Fills the phone number block, the gauge grip and the send button. Yellow and orange work with a dark `onAccent`; accent text and arrows are darkened automatically.
- `onAccent`: `#FFFFFF`, or a very dark tone when the accent is light.
- `ink`: near-black in the brand's hue, never pure black. Also the background of the gas line, the only dark section.
- `bg`: white or a very light cool grey, never cream or beige.
- `surface`: a clearly visible light grey in the hue of `ink`, the field behind the gauge.
- Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`, and for `onAccent` on `accent`. Light theme only. Avoid pure red as `accent`: it looks like the danger zone of the gauge.
- Fixed on purpose: the dial with its green and red arcs, the yellow 187 and the red of error messages.

## Customisation limits
- Free: copy, theme colours, devices, faults, items, windows, photos, small spacing changes.
- Careful: `gauge.js` (a swipe up or down that starts on the dial must scroll the page, a sideways turn moves the needle), the `.gauge` width in `styles.css` (it leaves room for value, dial and bottom bar on one screen, checked at 390x664 and 360x640), `drawTimes` in `app.js` (capacity, closed and past windows), the size of the phone number in `styles.css` (it is cut to fit 11 digits at 360 px).
- Forbidden: editing the safety texts, everything in "Legal rules", invented prices, numbers, brands, documents or reviews, removing the "Örnek görsel" captions while the photos are samples, changing the preview sentence on the success view.

## Checklist (before publishing)
- [ ] `grep -nE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] Phone, WhatsApp (starts with `90`) and Maps query belong to this business
- [ ] No brand in name, title, description or hero; "Özel servisiz, yetkili servis değiliz" is visible in hero and footer
- [ ] `emergency` is `true` only with a listing or an owner that confirms night calls
- [ ] Every device is something the business repairs; `items` and `panel.samples` use only existing ids
- [ ] `reviews` is `[]`; no customer names or words anywhere on the site
- [ ] `sample` is `true` on every photo that is not theirs
- [ ] `assets/og.jpg` exists; `assets/` < 3 MB, no image > 400 KB
- [ ] Title and description name this business and district
- [ ] On a phone: the number is on the first screen, the gauge turns, the page scrolls over it, a request goes through and opens in the panel
