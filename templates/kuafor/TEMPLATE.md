# Template: kuafor

## Target
Hair salons first. Also fits beauty centres, nail studios and barbers (see "Other trades"). Tone: plain and practical, "siz" form.
Signature: a hair colour chart like the swatch book in a salon. Tapping a strip pulls it out of the book and names it; "Bu tonla randevu al" adds the tone to the booking.

Page order: hero with the next free times → highlight (optional) → colour chart (optional) → price list → booking → photos → Google reviews (optional) → hours and address.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags").

What works in the demo: free times follow the opening hours, the total duration of the selected services and each person's calendar. A day without room for the chosen services and person reads "Dolu", a day the owner closed in the panel "Kapalı"; neither can be picked. Bookings are stored in the visitor's browser and show up in the owner panel at `/panel`. Nothing reaches the business; the page says so after a test booking.

## Ne işe yarar
Three sentences for the seller:
1. Elleriniz doluyken telefona bakmak zorunda kalmazsınız, müşteri boş saati sitede görüp kendisi seçer.
2. Randevudan önce hatırlatma mesajı tek dokunuşla WhatsApp'ta hazır açılır, unutulan randevu azalır.
3. Telefonla gelen randevuyu da panele eklersiniz, bütün çalışanların günü tek takvimde durur ve aynı saate iki kişi yazılmaz.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
With name, phone, address and hours the page is complete; everything else has a usable default or hides.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | Full name as on Google. |
| business.shortName | yes | agent | Header. Up to about 25 characters stays on one line on phones; longer names wrap. |
| business.phone | yes | lead-finder | Displayed as given; the `tel:` link is derived. |
| business.whatsapp | no | lead-finder | Digits only, starts with `90`, a mobile number. `""` hides every WhatsApp button, the booking still works. |
| business.address | yes | lead-finder | |
| business.mapsQuery | yes | lead-finder | Name + neighbourhood, as you would type it into Google Maps. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the button. |
| business.rating, reviewCount | no | lead-finder | Shown as one line above the reviews. Use `null` when the rating is below 4.3. |
| hours | no | lead-finder | Monday-first array of `[open, close]` or `null` for a closed day; `9.5` is 09:30. Whole field `null` when unknown: the hero then shows a button instead of times and the booking notes that its hours are examples. |
| hoursText | no | agent | Only used when `hours` is `null` but a text is known. |
| theme.* | yes | agent (from logo) | See "Colours". |
| images.* | no | inbox | Defaults are sample photos and carry the caption "Örnek görsel". See "Images". |
| copy.hero | yes | agent | `title`: where + what, 5 to 8 words ("Beylikdüzü'nde saç kesimi, boya ve röfle"). `text`: one or two sentences with a real location detail and what the visitor can do. Hidden on short phone screens to keep the free times visible, so nothing essential may stand only there. |
| copy.tones, copy.photoHint | no | template | Keep for hair salons. `photoHint` is the text on the photo field of the booking form. |
| copy.photos | yes | agent | `title` is usually "Salon". `text`: one factual sentence about where it is or what is in the photo. |
| highlight | no | agent | `{ title, text }`, a band right after the hero that answers a recurring question or complaint in the reviews (price, waiting, parking). Only known facts, no promises in the owner's name. `null` hides it. |
| tones | no | template / user | `{ id, name, image, item }`, 4 to 8. Keep the six defaults for hair salons. `item` (optional) is the id of the service this tone needs when it is not the general colouring: Platin has `platin`; a balayage or highlight tone gets `rofle`. `[]` hides the chart: nail studios, barbers without colouring. |
| toneItem | no | agent | The general colour service. Added when a visitor books with a tone that has no `item` of its own (or whose `item` was removed) and no service of that group is selected. Must exist in `items`. |
| quickItem | no | agent | Item id behind the free times in the hero. The most requested short service. Default: the first item. |
| items | yes | user / website / Instagram | `{ id, name, group, minutes, price, from }`. Groups appear in the order of the list. Remove services the salon does not offer. `price: null` unless published; `from: true` shows a price as a starting price ("2.500 TL'den"). The owner can type prices in the panel and they appear on the site at once. |
| team | no | user / Google reviews | `{ id, name }`, real people only. `[]` removes the person step and books the whole salon as one calendar. |
| reviews | no | Google reviews | `{ who, text, person }`. Real reviews only: first name + initial, shortened without changing the meaning. 3 to 5 items; the first one is set large, so pick one with a concrete detail and at most 40 words. `person` (optional team id) adds "… ile randevu al". `[]` hides the section. |
| panel.capacity | no | user | Appointments that may overlap when `team` is empty (number of chairs). Default 1. Keep 1 with a team. |
| panel.messages | no | template | WhatsApp texts in the panel. Keep. |
| panel.samples | no | agent | Example bookings, labelled "örnek" in the panel. Every item id must exist in `items`. With a `team`, give each sample a `resource` (team id), otherwise it blocks everyone. `inDays: -43` shows the "Yeniden davet" message on a past visit. |

### Ask the owner later (after they reply)
- Who works in the salon and what each person does
- The real service list with durations and prices
- How many days ahead they accept bookings, lunch breaks, holidays
- Whether requests are confirmed by hand or automatically
- Photos of the salon and of finished work, with the customers' consent

## Images
A demo needs no photo from the business. If there are some, drop them into `inbox/<slug>/`, rename them to the names below, run `node scripts/optimize-images.mjs <slug>`, then change the paths in `SITE.images` to `assets/<name>.webp` and set `sample: false`.

| Name in inbox | Required | Shape / size | Used for |
| --- | --- | --- | --- |
| `logo.*` | no | transparent PNG preferred | Header, 44 px high. Set `images.logo: { src, alt }`. Without it the name is set in type, which looks intended. Skip a logo that is a blurry profile picture. |
| `hero-m.*` | no | portrait 3:4, ≥ 1000 px tall | Hero on phones (`images.hero.src`). Phones show the band between 20% and 75% of its height, the panel covers the rest: the subject must sit in that band. |
| `hero.*` | no | landscape 16:9, ≥ 1800 px wide | Hero on tablets and desktop (`images.hero.wide`). The panel covers the lower left: the subject must sit on the right. |
| `salon.*` | no | landscape | Large photo in "Salon" (`images.photos[0]`). |
| `kesim.*` | no | portrait | Tall photo (`images.photos[1]`). |
| `manikur.*` | no | square or landscape | Small photo (`images.photos[2]`). Remove the entry when there is no nail service; the layout adapts to 2 or 1 photos. |
| `og.*` | no | 1200×630 | WhatsApp link card. Without it the template's default stays. |

- Any image may have `focus: "50% 20%"` (CSS object-position) to keep the subject in the crop.
- Never set `sample: false` on the default photos. The caption is what keeps the demo honest.
- No photos at all: the default `assets/og.jpg` from the template stays as the WhatsApp card.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <Neighbourhood>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: which services, where, that free times are visible online.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business` and `hours` from the prompt. Missing data stays empty; the section hides itself.
2. `items`: remove what the salon does not offer, add what its website or Instagram names. Then check `quickItem`, `toneItem`, the `item` of each tone and the ids in `panel.samples`.
3. `team`: names from the user or from Google reviews.
4. Colours (below). Check contrast.
5. Copy: `hero`, `photos.text`, `highlight`. Plain sentences with facts from the prompt. No slogans, no superlatives, no exclamation marks, no middle dots, no small label above a heading.
6. Reviews: choose the ones that name a person, a service or a concrete result.
7. Site-specific HTML/CSS edits are allowed in `sites/<slug>/` when the data needs it. Keep them small.

### Other trades
- **Nail studio:** `tones: []`, `quickItem: "manikur"`, groups such as "Manikür", "Protez tırnak", "Pedikür"; `manikur` as the first photo. The hero photo shows hair, so use a business photo there or `manikur.webp` for both `src` and `wide`. `copy.photoHint: "İstediğiniz modelin fotoğrafı"`.
- **Beauty centre:** keep `tones` only if they colour hair. Groups by treatment area. The hero needs a business photo when they do no hair at all.
- **Barber:** `tones: []`, groups "Saç", "Sakal", "Bakım"; a dark blue, green or black accent; the default hero shows a woman, so a business photo is needed.

## Colours
- `accent` covers large areas (hero panel, booking section), so it must be a deep, calm colour. Take the logo's strongest hue and darken it until white text on it reaches 7:1. Examples that work: `#7A1230`, `#12433A`, `#1D3357`, `#2B2B2F`.
- `onAccent`: white. If the brand colour must stay light, set `onAccent` to `ink` and check the booking section closely.
- `surface`: a very light, cool tint of the accent (3 to 6% colour). No beige or cream.
- `ink`: a near-black of the accent's hue. `bg`: white.
- All other colours derive from these five in `styles.css`, except the fixed red of the form errors (`--error`), which must not look like the accent. Do not add colours.

## Customisation limits
- Free: all copy, theme colours, items, team, tones, photos, hiding sections.
- Careful: the strip positions in `styles.css` (`.fan`, `.strip`), the availability functions in `app.js`, the bar at the bottom on phones.
- Forbidden: invented reviews, team members, prices, years of experience, brands used, certificates. Removing "Örnek görsel", the "Önizleme: …" lines or the preview text after a test booking.
- One font family (Familjen Grotesk) in three sizes. Do not add a second one.

## Checklist (before publishing)
- [ ] `grep -r "__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] Phone, WhatsApp (digits start with `90`) and Maps query belong to this business
- [ ] `hours` match Google, half hours written as `.5`; "Şu an açık / kapalı" is right for the current time
- [ ] `items` contain only services of this trade; ids in `quickItem`, `toneItem`, `tones[].item` and `panel.samples` exist
- [ ] Every price is published by the business; otherwise `null`
- [ ] Every team member and every review is real
- [ ] Default photos keep `sample: true`; business photos have `sample: false`
- [ ] `assets/og.jpg` exists; `assets/` total < 3 MB; no image > 400 KB
- [ ] Title and description name this business and neighbourhood
- [ ] One test booking on a phone: free time in the hero → name and phone → sent → "İşletme bunu panelinde böyle görür" opens the record
- [ ] Contrast rules above hold
