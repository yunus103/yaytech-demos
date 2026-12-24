# Template: dugun

## Target
Wedding halls, garden venues and small event halls (düğün, nişan, kına, sünnet, corporate dinners). Tone: calm, factual, "siz" form.
The one job: "is our date free, and roughly what do we need". The visitor sees the free weekend days in the hero, the table plan for their guest count, and sends a quote request that already holds everything the owner asks on the phone.
Signature: a table plan seen from above that fills up as the guest count changes.

Page order: hero with month strip and weekend calendar → halls (optional) → table plan → quote request in five steps → what is there (optional) → site visit booking → Google reviews (optional) → questions (optional) → directions and footer.
On phones a bar at the bottom keeps the chosen date and session in view next to "Teklif isteyin"; it leaves while the calendar or a form is on screen.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). The owner panel is `panel.html`; do not edit it.

**Ne işe yarar** (three sentences the seller can use):
1. Gün boyu "şu tarih boş mu" diye arayanlara cevap vermek zorunda kalmazsınız, boş günler sitede görünür.
2. Teklif isteyenin tarihi, kişi sayısı ve istekleri size hazır gelir, siz yalnızca teklifi hazırlarsınız.
3. Onayladığınız tarih sitede hemen dolu görünür, aynı salona iki kişiye söz vermezsiniz.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`. A demo with only name, phone, address, hours and hero text is complete.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | Name as on Google, in normal case ("Valentine Düğün Davet Kına", not all capitals). |
| business.shortName | yes | agent | The brand word set in type in the header, ≤ 20 chars. |
| business.phone | yes | lead-finder | Displayed as given; `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. With a landline ask the user; `""` hides the WhatsApp buttons. |
| business.address, business.mapsQuery | yes | lead-finder | `mapsQuery` = name + district. |
| business.instagram | no | lead-finder | Handle without `@`, `""` hides the row. |
| business.rating, business.reviewCount | no | lead-finder | The rating is shown only from 4.5 up; the count is the link text to Google. |
| hours | no | lead-finder | Office hours, Monday first, `[open, close]`, half hours as `9.5`, `null` for a closed day. Only the visit booking uses them. Whole field `null` when unknown: 10–19 is offered and a line says the time gets confirmed. |
| hoursText | no | agent | e.g. `"Her gün 09:00 – 20:00"`. `""` hides it. |
| theme.* | yes | agent (from logo) | See "Colours". |
| images.* | defaults | media / inbox | See "Images". |
| copy.hero.title | default | agent | The date question. Name the events they really do: "Düğün tarihiniz boş mu?" for a garden without kına. |
| copy.hero.text | yes | agent | Two short sentences: where the venue is and how many halls or gardens, then "Ayı seçin, boş günleri görün." ≤ 100 chars, so the calendar stays on the first screen. |
| copy.halls | default | agent, from reviews | `title` like "İki salon: Tutku ve Masal"; `text`: one sentence with a strength the reviews support, e.g. kına and düğün in the same venue, `""` hides it; `nav` menu word ("Salonlar", "Bahçe"); `label` singular noun used in the request ("Salon", "Alan"). |
| copy.plan, request, visit, included | default | template | Say "salon". For a garden venue replace it with "bahçe" or "mekan" in every text of this block and in `panel.messages`. |
| copy.directions | no | agent | Landmark, nearest stop, floor, car park ("Otopark AVM'nin önünde."). Only known facts. `""` hides it. |
| halls[] | yes | reviews / Instagram / user | `{ id, name, capacity, use, plan, text, images }`, at least one. `capacity`: people, `null` when unknown (then the plan draws up to `guests.max` and never warns). `use`: ids from `items` this hall suits; it is offered first for them. `plan`: `"orta"` (floor in the middle, rings of tables) or `"on"` (floor and stage at the front, straight rows). `images`: one or two; `[]` drops the hall from the photo section only. Two halls should use two different `plan` values. |
| sessions[] | default | user | Akşam and Öğleden sonra. `time`/`minutes` are internal (they separate two events on one day, and the panel shows the time). One session only: delete the other. |
| guests | default | agent | `min`, `max` (used while a capacity is unknown), `start`, `perTable`. If `perTable` changes, change the sentence in `copy.plan.text`. |
| items[] | default | template | Event types. Delete what they do not host. `price: null` unless the owner gave one; with `unit: "kişi başı"` a price adds an estimated total to the request. |
| wishes[] | default | template | What visitors may ask to have in the quote. Remove what the venue does not offer. `[]` removes the step. |
| included[] | no | reviews / Instagram / user | `{ name, text }`. Only things known to exist there. `[]` hides the section. 3–6 items. |
| faq[] | no | reviews / user | `{ q, a }`. `a: null` hides the question. Never guess an answer. Complaints in the reviews decide which questions are asked here (parking, heat, finding the entrance); the answer is one neutral fact. A complaint is never a headline and never mentioned as one. |
| reviews[] | no | Google reviews | `{ who, text }`: first name + initial, shortened without changing the meaning. 3–5 items; put the most concrete one first (it is set large, ≤ 220 chars). `[]` hides the section. |
| panel.messages | default | template | Ready WhatsApp texts of the owner panel. `confirm` and `visit` appear after the owner taps Onayla, `decline` after Reddet. |
| panel.samples | default | template | Example bookings, marked "örnek" in the panel; the site says that taken days are examples. `resource` must be a hall id or `gezi`. They must stay on weekends, so keep using `inWeeks(week, weekday)`. |

`panel.resources` is filled from `halls`, `sessions` and `hours` by the last lines of the config (halls with their sessions, visits with the times the site offers); leave them.

Ask the owner later (not needed for the demo): real capacity of each hall, session hours, prices per person, whether outside food or a photographer is allowed, deposit and date change rules, parking, already booked dates.

## Images
Every image is `{ src, alt, sample }`. `sample: true` shows a small "Örnek görsel" caption; the defaults in `/_t/dugun/media/` are generated photos, so they must keep it. For the business's own photos set `sample: false`.
Default photos: `sahne` (couple on the dance floor, used as the hero), `hero` (the empty set hall, used for the first hall), `hero-m` (the same hall upright, not used by default), `gelin-masasi`, `kina` (kına corner; only for venues that host kına), `masa` (table setting). Do not show the same photo twice on one page.
An image may carry `focus: "50% 60%"` (CSS object-position) when the crop cuts the subject.
Drop raw files into `inbox/<slug>/`, rename them, run `node scripts/optimize-images.mjs <slug>`, then point `SITE.images` and `halls[].images` to `assets/…`.

| Name in inbox | Shape / size | Used for |
| --- | --- | --- |
| `hero.*` | landscape, ≥ 1600 px wide | Hero on phones and desktop: a photo with people, best a couple dancing in this hall. An empty hall belongs in `halls`. Desktop crops to nearly square, phones to a low 2:1 strip: set `focus` so heads are not cut in either. |
| `hero-m.*` | landscape 2:1 or 3:2, ≥ 900 px wide | Optional, only when `hero` does not survive the phone crop. Add it as `images.hero.mobile`; `focus` applies to both. |
| `salon-1.*`, `salon-2.*`, … | landscape, ≥ 1400 px wide | One or two per hall. |
| `masa.*` | any, ≥ 1000 px | `images.included`, next to "Salonda neler var". |
| `gezi.*` | landscape | `images.visit`, next to the visit booking (desktop only). `null` hides it. |
| `logo.*` | transparent PNG | Optional. Set `images.logo`; replaces the name set in type (44 px high) and becomes the favicon. |
| `og.*` | 1200×630 | WhatsApp link card → `assets/og.jpg`. Without it the template's default stays. |

Fix the alt texts so they describe what is in the photo.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice): `<Business name>, <District>`. No middle dot.
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars, e.g. "Beylikdüzü'nde iki salon. Düğün, nişan ve kına için boş günlere bakın, kişi sayınıza göre teklif isteyin."
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`, `copy.hero.text`.
2. Read the Google reviews for facts: hall names, dance floor position, air conditioning, DJ, parking, who helps the bride. They feed `halls`, `copy.halls.text`, `included`, `faq` and `copy.directions`. A fact mentioned once, clearly, is enough; an opinion is not a fact.
3. More than one hall: add blocks to `halls` with ids `salon-1`, `salon-2`, … (the default samples use these ids; samples of missing halls are dropped).
4. Reviews, then colours, then images.
5. Text style: plain sentences that say what happens and what to do. No slogans, no exclamation marks, no superlatives, no small label above headings, no middle dot, no em dash.

## Colours
- `accent`: dark and calm, because the hero, the table plan and the footer are filled with it. Take the logo colour and darken it until `onAccent` (white) reaches at least 7:1. A light brand colour is better used darkened than with dark text.
- `surface`: the accent hue at about 5–8 % on white. `bg`: almost white with a trace of the same hue. Not cream.
- `ink`: near-black in the accent hue.
- Everything else (lines, muted text, calendar cells, table plan) is mixed from these five. Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`.

## Customisation limits
- Free: all copy, theme colours, order and number of halls, hiding sections, one or two photos per hall.
- Careful: `LAYOUTS` in `app.js` (geometry of the table plan) and `dayGrid` (weekdays are rows, weeks are columns, on purpose: a month of weekends fits three rows on a phone).
- Forbidden: invented capacities, prices, session hours shown as facts, menus, awards, years, reviews. Generated photos without "Örnek görsel". Removing the "Önizleme" lines while samples exist.

## Checklist (before publishing)
- [ ] `grep -rn "__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp digits start with `90`; phone and Maps query belong to this business
- [ ] Hall names, capacities, `included` and `faq` answers all come from a source; unknown ones are `null` or removed
- [ ] Every image that is not the business's own has `sample: true`
- [ ] Every review is real and keeps its meaning
- [ ] Tap a taken day (nearest free days appear), tap a free day, send a test request, open "İşletme panelinde görün", tap Onayla and Reddet once and read the message that appears
- [ ] On a 390 px phone the first row of dates is visible without scrolling, and no head is cut in the hero photo
- [ ] Nothing on the page mentions or hints at a complaint (parking fees, tips, crowding)
- [ ] `assets/og.jpg` exists; title and description name this business and district
- [ ] No mention of "salon" is left if the venue is a garden
