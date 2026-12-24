# Template: organizasyon

## Target
Event and decoration firms: engagement, birthday, henna night, proposal, baby shower, circumcision party. Fits firms with their own garden or hall and firms that only come to the customer's home or hall. Tone: cheerful, plain, practical; never poetic.
Signature: a balloon garland drawn on canvas around a round panel. The visitor picks up to 3 colours and the garland recolours at once; the chosen colours and the text for the panel go into the request.

Page order: hero with colour picker → highlight band (optional, off by default) → planner → services (add to the plan) → own venues (optional) → Google reviews (optional) → address and contact.
Planner steps: event (the photo list itself), date and optional start hour, place, guests, extras, colours, contact. The coloured preview and the list "Planınız" appear once an event is chosen.
A request keeps the event in `items` and everything else (hour, address, guests, services, colours, panel text) in `summary`. The hour is only information: a booking always takes the whole day.
Owner panel at `/panel` (shared, configured in `SITE.panel`).
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags").

## Ne işe yarar
Plain sentences for the seller to use when explaining the benefit to the owner:
- "Fiyat alabilir miyim" yazan müşteri yerine tarih, kişi sayısı, renk ve istediği hizmetler belli bir talep gelir; teklifi tek seferde verirsiniz.
- Dolu günleriniz sitede görünür, aynı güne fazladan söz vermezsiniz ve "o gün boş musunuz" telefonları azalır.
- Fiyatlarınızı ve hizmetlerinizi panelden kendiniz değiştirirsiniz; teklif, onay ve etkinlik öncesi hatırlatma mesajları hazırdır, WhatsApp'ta göndermeniz yeterlidir.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
With only name, phone, WhatsApp, address and hours filled in, the demo is complete: optional sections stay hidden.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | Full name as on Google, without the district if it was added there. |
| business.shortName | yes | agent | Header brand when there is no logo. Up to about 40 characters fits on two lines on a phone. |
| business.phone | yes | lead-finder | Displayed as given; `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If only a landline is known, ask the user; `""` hides all WhatsApp buttons. |
| business.address, mapsQuery | yes | lead-finder | `mapsQuery` = name + district, as typed into Google Maps. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the button. |
| business.rating, reviewCount | no | lead-finder | Shown above the reviews when rating ≥ 4.5 and there are reviews. |
| hours | no | lead-finder | Monday-first, `[open, close]` or `null` for a closed day; `9.5` = 09:30. Closed weekdays cannot be chosen in the calendar. Whole field `null` when unknown: all days are open. |
| hoursText | no | agent | e.g. `"Salıdan pazara 10:00 – 19:00, pazartesi kapalı"`. `""` hides it. The last two words and the hours never break apart. |
| theme.* | yes | agent (from logo) | See "Colours". |
| images.logo | no | inbox | `"assets/logo.png"`. Empty: the name set in type is the brand, which looks finished. |
| images.hero | yes | template / inbox | `{ src, alt, focus, zoom, sample }`. `focus` (object-position) and `zoom` (scale) crop the photo inside the round panel. The default is a generated photo with `sample: true` (caption "Örnek görsel"). |
| images.services | no | inbox | `{ src, alt, sample }`, a photo under the services heading. `null` by default. |
| copy.title | yes | agent | Replace `__DISTRICT_LOCATIVE__` ("Beylikdüzü'nde", "Esenyurt'ta") and name the 3 event types the firm does most. Max about 60 characters. |
| copy.text | yes | agent | One sentence: where they work. Example: "Bahçemizde, kapalı salonumuzda veya sizin mekanınızda organizasyon yapıyoruz." Only what is known; the default sentence is safe. Max 2 lines on a phone (about 80 characters), so the colours stay on the first screen. |
| copy.services | yes | template | Keep. |
| copy.venuesTitle | if venues | agent | Plain: "Gürpınar'daki bahçemiz ve kapalı salonumuz". |
| highlight | no | user | `{ title, text, button: { label, message } }`, a band between the hero and the events. Leave it `null`: the photos should come first. Use it only for a fact the owner wants up front (e.g. a new hall, a holiday closure). Complaints in the reviews never appear here, not even reworded; the entrance and parking question is already answered in the contact section. |
| items, group "etkinlik" | yes | template / Instagram | Event types. Keep only the ones the firm is known to do. `colors`: ids from `colors`, suggested when the event is chosen. `sign`: example text for the panel. `image` is optional: without it the event shows the round balloon panel in its own colours, so any event type can be added ("Mezuniyet", "Kız isteme"). Sünnet düğünü is ready as a commented line in `config.js`. `price` = starting price, `null` unless known; the page and the plan always show it as "Başlangıç …", also in the total. |
| items, group "ek" | yes | template / reviews | Services. Remove what the firm does not offer (food, DJ, animator are the usual doubts). `price: null` shows nothing. |
| venues[] | no | reviews / photos / user | Own places: `{ id, name, panelName, title, text, image }`. `name` is the answer in the planner ("Bahçemizde"), `panelName` the owner's word ("Bahçe"), `title` the heading. `image` is optional: on desktop the name stands in the corner of its own photo, a venue without one is a text row. With at least one venue and WhatsApp, the contact section shows "Giriş ve otopark konumunu isteyin". `[]`: the venue section hides and the planner asks only for the address. |
| offsite | yes | user | `false` if the firm only works at its own venue. With `venues: []` it must stay `true`. |
| guests | yes | template | Ranges shown as buttons. Adjust the top end to the venue if its capacity is known. |
| colors, palette | yes | template | 16 balloon colours (two rows of 8). `palette`: 2 or 3 ids shown first; choose ones that suit the logo and stand out from `theme.surface`. |
| panel.capacity | yes | user | Events the team can do on one day. A day with that many confirmed events shows as "dolu", a day off or one the owner closed in the panel as "kapalı". Each own venue takes one event a day (set at the bottom of the config). |
| panel.messages | yes | template | `offer` (on new requests; the owner adds the details and the price below it in WhatsApp), `confirm` (after "Onayla"), `remind` (before the event). `{hizmet}` is the event type. Write `{tarih} günkü`, because the date ends with the weekday. Keep the `{…}` placeholders. |
| panel.samples | yes | template | Example bookings, labelled "örnek" in the panel, built like a request: the event in `items`, the rest in `summary`. With venues, add `resource: "<venue id>"` to each. Keep two on the same day so that the calendar shows full days. |
| reviews[] | no | Google reviews | `{ who, text }`. Real only: first name + initial, shortened without changing the meaning. 3 to 5 items; the first one is shown large, so pick a concrete one of 150 to 280 characters. `[]` hides the section. |

Ask the owner later (after they show interest): do they go to the customer, own venue and its capacity, how many events a day, which services they really do, starting prices, deposit terms, real photos of 6 to 10 set-ups.

## Images
Drop raw files into `inbox/<slug>/`, rename them to the names below, then run `node scripts/optimize-images.mjs <slug>`.
Defaults in `/_t/organizasyon/media/`: hero, nişan, doğum günü, kına, teklif, baby shower and a garden (`hero-d.webp`). Sünnet, the services photo and a hall have no default; the page is complete without them, so no image is required. The business's own photos sell better: ask for the ones marked "best".

| Name in inbox | Required | Shape / size | Used for |
| --- | --- | --- | --- |
| `logo.*` | no | any; transparent PNG preferred | Header (48 px high). Palette comes from here. |
| `hero.*` | best | square crop, subject in the centre, ≥ 1000 px | Inside the round panel. The garland covers the left and top edge, so keep faces and signs out of there. |
| `nisan.*`, `dogum-gunu.*`, `kina.*`, `teklif.*`, `baby.*`, `sunnet.*` | best | square, ≥ 900 px | Event types. Set in `items[].image`. |
| `masa.*` | no | portrait 4:5, ≥ 900 px wide | Under the services heading. Set in `images.services`. |
| `bahce.*`, `salon.*` | best, if venues | landscape 3:2, ≥ 1200 px | Venues. Set in `venues[].image`. |
| `og.*` | no | 1200×630 | WhatsApp link card. A default `assets/og.jpg` ships with the template; replace it when there is a good photo of the business. |

For a business photo write `{ src: "assets/<name>.webp", alt: "<what is in the photo>", sample: false }`; the caption disappears.
The site must not mix the two without the caption: a generated photo always keeps `sample: true`.
A generated photo of a venue is close to a false claim about their place. `hero-d.webp` (a garden) may stand in for a garden with its caption; for a hall leave `image` out and ask the user for a real photo.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <District>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: which events, where, what the visitor can do. Example: "Beylikdüzü'nde nişan, kına ve doğum günü organizasyonu. Tarihi ve renkleri seçin, teklif isteyin."
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`, `copy.title`, `copy.text` from the prompt. Missing data stays empty; the section hides itself.
2. Read the reviews for: event types, own garden or hall, food, DJ, photographer. Set `items`, `venues`, `offsite` accordingly. Complaints never go on the site.
3. Colours from the logo (below), then `palette`. Look at the first screen: the balloons must stand out from the background.
4. Copy: Turkish, "siz" form, plain sentences that say what is done and where. Buttons use the polite imperative ("Ekleyin", "Teklif isteyin"). No slogans, no exclamation marks, no superlatives, no middle dots, no small label above a heading.
5. If the firm has a clear focus (only birthdays, only weddings), keep just those event types; the list works with 2 or more.
6. Small HTML/CSS edits are allowed in `sites/<slug>/` when the data needs it.

## Colours
- `surface`: hero and planner background. A clear, light-to-mid tone from the logo (default sky blue). `ink` on it needs 4.5:1. Avoid beige.
- `accent`: the logo's strongest colour. Buttons and selected state only. White text on it needs 4.5:1; darken it if needed, or set `onAccent` to a dark tone.
- `leaf`: a second strong colour for the location bands, ticks and progress. White text on it needs 4.5:1. It must differ clearly from `accent`; keep the default green if the logo gives no second colour.
- `ink`: very dark tone, never pure black. `bg`: white.
- All other tones derive with `color-mix()`. The balloon colours are real products and never change with the theme.

## Customisation limits
- Free: all copy, theme colours, event types, services, venues, `palette`, `guests`, spacing tweaks.
- Careful: `balloons.js` (packing, shading) and `ARC` in `app.js` (shape of the garland). They were tuned by eye. Do not change them in a demo.
- Forbidden: invented reviews, numbers, prices, capacity, years of experience, "own" photos that are generated, services the firm has denied. The success text saying that nothing was sent to the business must stay.

## Checklist (before publishing)
- [ ] `grep -r "__" sites/<slug>/index.html sites/<slug>/config.js` finds only the "__CAPITALS__" note in the first line of `config.js` (delete that line)
- [ ] WhatsApp digits start with `90`; phone and Maps query belong to this business
- [ ] `items` holds only events and services the firm plausibly offers; prices are `null` unless known
- [ ] `venues` and `offsite` match reality; `samples` have a `resource` if there are venues
- [ ] Every review is real; `highlight` is `null` unless there is a real reason, and then mentions no complaint, review or unhappy guest
- [ ] Generated photos have `sample: true`, business photos `sample: false` with a true `alt`
- [ ] `assets/og.jpg` exists; title and description name this business and district
- [ ] On a phone the first screen shows heading, garland and both rows of colours
- [ ] Test plan: choose an event, a date, a place, send it, open the panel from the success view. The record shows the event alone under "Etkinlik", then hour, guests, services, colours and panel text
