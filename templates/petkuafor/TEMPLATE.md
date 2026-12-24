# Template: petkuafor

## Target
Pet grooming salons, with or without a pet hotel. Tone: plain, practical, "siz" form; never baby talk ("patili dostlarımız") and never clinical.
Signature: five real animals at true relative size on one ground line. Tap the one like yours: it steps forward, and the services, their duration and (once entered) their price change at once.
Second idea: nobody arrives who is not on the list. The chosen hour is held immediately, the visitor sees the day's list with the own row in it, and the status the owner sets in the panel is shown at the top of the site.

Page order: own bookings with status (only when there are any) → hero with the size line-up → services of that size → highlight (optional) → booking (grooming or hotel) → photos of the work → hotel (optional) → reviews (optional) → address and hours.
All business data lives in `config.js` (`const SITE`). Only `<head>` tags are edited in `index.html` (see "Head tags").

## Ne işe yarar
Three sentences the seller can use as they are:
- Müşteri hayvanının boyunu seçer, site o boy için gereken süreyi ayırır, iri bir köpek kısa bir boşluğa yazılmaz.
- Her istek anında panele düşer, telefonla geleni de siz eklersiniz, müşteri onayı sitede görmeden yola çıkmaz.
- Kıtık, huy ve istenen kesimin fotoğrafı randevudan önce elinizde olur, bakım bitince hazır mesajı panelden tek dokunuşla açarsınız.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
With only name, phone, address and hours (plus a hero title) the page is complete; everything else has a usable default or hides.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name, without keywords the listing adds ("Pet Kuaför & Hotel & Shop"). |
| business.shortName | yes | agent | Header. ≤ 24 characters; longer names wrap onto a second line. |
| business.phone, whatsapp | yes | lead-finder | WhatsApp: digits only, starts with `90`. Landline only: ask the user. |
| business.address, mapsQuery | yes | lead-finder | mapsQuery: name + neighbourhood. |
| business.mapsUrl | no | lead-finder | The Google listing. Used for directions and "Google yorumlarını okuyun". Without it a search link is built. |
| business.instagram | no | lead-finder | Handle without `@`, `""` hides it. |
| business.rating, reviewCount, ratingDate | no | lead-finder | One line at the address: rating, count, the day it was read, link to Google. `rating: null` hides it. |
| hours | no | lead-finder | Monday first, `[open, close]` in whole hours, `null` = closed day. Whole field `null` when unknown: hours then run 10 to 19, so ask. |
| hoursText | no | agent | Text at the address. `""` hides it. |
| theme.* | no | agent | See "Colours". |
| images.logo | no | inbox | Replaces the name in the header. `""` keeps the text. |
| copy.hero.title | yes | agent | `<İlçe>'de kedi ve köpek kuaförü`; add "ve pet otel" only if they board. ≤ 40 characters. |
| copy.hero.text | no | template | Explains the line-up. Keep it. |
| copy.shop | no | lead-finder | One plain fact, e.g. that food is sold there. `""` hides it. |
| highlight | no | template | Answers a frequent worry. The default explains the list. Keep it when the lead's complaints are about appointments; never mention the complaint. `null` hides it. |
| sizes[] | yes | template | Keep all five. Drop `kedi` if they do not groom cats. `heightCm` alone sets the size on screen. |
| services[] | yes | template, then owner | `minutes` per size; a size left out is not offered. One number means the same for every size. `prices` has the same shape; leave `null`. |
| sampleMinutes | yes | agent | `true` until the owner has confirmed the minutes: the page then says they are examples. |
| questions[] | no | template | Asked in the booking, all optional for the visitor. `extraMinutes` lengthen the appointment. |
| hotel | no | user | `null` unless they really board animals. Copy the block from `config.example.js`; the panel then gets its own section for the hotel. |
| works[] | no | template | Photos with one plain sentence each, first one large. `[]` hides the section. |
| panel.resources | yes | user | `kuafor.capacity`: animals groomed at the same time. `otel.capacity`: places in the hotel. Do not rename the two ids. |
| panel.messages, recall, samples | no | template | Keep. `{İş}` is the service without the size; the dots in the daily hotel message are a gap the owner fills in. If you change a service id or a size id, change it in `samples` too. |
| reviews[] | no | | Leave `[]`. See "Customisation limits". |

The block at the bottom of `config.js` builds the panel's price list (one row per service and size). Do not edit it.

### To ask the owner later
The demo works without these, but they make it true: minutes per service and size, prices per size, how many animals are groomed at the same time, whether cats are accepted, whether there is a hotel and how many places it has, what has to be brought to the hotel, whether the shop sells anything worth naming.

## Images
All photos are samples and carry the caption "Örnek görsel" (`sample: true`). A demo needs no photo from the business.
For their own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `tiras.*`, `banyo.*`, `kedi.*` | `works[].image` | landscape 4:3, the animal in the middle |
| `otel.*` | `images.otel` | landscape, the room where the animals really stay |
| `logo.*` | `images.logo` | wide, transparent |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

- The five animals of the line-up are cut-outs in `media/boy-*.webp`. Keep them: a phone photo cannot replace them. If one has to be swapped, it needs a transparent background, a full side view facing left and the paws on the bottom edge; then set `width`, `height` and `heightCm`.
- Never show a hotel room that is not theirs without the caption, and never an animal of a customer without the owner's permission.
- Without their own photo the default `assets/og.jpg` (the line-up) stays as the link card.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <Neighbourhood>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 characters: what they do, where, and that free hours are shown for the size of the animal.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText` and `copy.hero.title`. Missing data stays empty.
2. Hotel: if the listing or the user says they board animals, copy `hotel` from the example and set the number of places. Otherwise leave `null`.
3. Services: remove what they do not offer. Do not add services nobody mentioned.
4. Colours from the logo, if there is one (below).
5. Copy: Turkish, "siz", short sentences, no exclamation marks, no superlatives, no slogans, no middle dots, no em dashes, no label above headings.
6. Make one test booking, press "İşletme bunu panelinde böyle görür", press "Onayla", go back to the site: the strip at the top must say "Onaylandı".

## Colours
- `surface` is the wall behind the animals and must stay light (every channel above about 200). The white dog and the soft edges of the cut-outs only work on a light, calm colour.
- `bg` is the floor: white or nearly white, clearly lighter than `surface`.
- `accent`: buttons, duration bars, the visitor's own row in the list. White text on it needs 4.5:1, otherwise darken it or set `onAccent` to `ink`.
- `ink`: a very dark tone, never pure black. It also fills the highlight, the summary and the footer.
- Everything else is mixed from these five. Status colours (green, red) are fixed.

## Customisation limits
- Free: all texts, theme, hiding sections, services, questions, minutes.
- Careful: the line-up in `styles.css` (`.lineup`, `.row`, `.animal`): one scale in pixels per centimetre is calculated from all five animals.
- Forbidden: health or veterinary claims (treatment, vaccination, sedation or anaesthesia, "stressiz", "hijyen garantisi"). "Aşı karnesi" may only be asked for at the hotel.
- Forbidden: invented reviews, people, numbers, prices, awards or guarantees.
- Reviews stay off. Since 1 August 2026 reviews without purchase verification may not be used in advertising, so the page links to Google instead. No quoted or paraphrased customer sentences and no customer names anywhere. Filling `reviews` with `{ who, text }` still works if the owner insists and has real ones.
- No paw prints, bones, cartoon animals or emoji.

## Checklist (before publishing)
- [ ] `grep -r "__" sites/<slug>/index.html sites/<slug>/config.js` finds only the comment at the top of `config.js`
- [ ] WhatsApp digits start with `90`; phone, address and Maps link belong to this business
- [ ] Hours match the Google listing
- [ ] `hotel` is `null` unless they board animals, and the hero title says the same
- [ ] `sampleMinutes` is `true` unless the owner gave the minutes; no price is invented
- [ ] Sample photos show "Örnek görsel", their own photos do not
- [ ] Title and description name this business and neighbourhood
- [ ] Every animal in the line-up changes the duration in the heading and the rows below; the summary in the booking follows
- [ ] One grooming booking (and one hotel booking, if there is a hotel) appears in `/panel`; before approval the page says "onay bekliyor", after "Onayla" the heading says "listeye yazıldı" and the strip "Onaylandı"
- [ ] Checked at 360 px and on a desktop: nothing clipped, contrast rules hold
