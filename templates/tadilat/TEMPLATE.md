# Template: tadilat

## Target
Kitchen and bathroom renovators, cabinet makers with a shop, general renovation, interior companies. Tone: plain, exact, trustworthy; the site talks like a tradesman who keeps his word, not like an agency.
Signature: a tape measure the visitor pulls (or types into) to give the counter length in metres or the area in m². The value goes straight into the survey request.
The one job of the page: turn "fiyat ne olur?" calls into a complete survey request (rooms, scope, size, photos, start, visit day).

Page order: hero with finished kitchen and tape → highlight band (optional) → Google reviews (optional) → before and after (optional) → works list → how a job runs + written offer list (optional) → survey request → contact. Owner panel at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags").

Widths: one column on phones, two columns from 700 px, desktop sizes from 900 px. On phones the hero photo takes the height that is left, so that the main button is on the first screen at 390×664 and 360×640; this holds with a two-line title and a two-line text.

Files: `app.js` page sections, `survey.js` the request form, `tape.js` the tape control, `panel.html` the owner panel (shared, do not edit).

## Ne işe yarar
Three sentences the seller can use:
1. Keşfe gitmeden önce hangi odada ne yapılacağını, yaklaşık ölçüyü ve şu anki halin fotoğraflarını görürsünüz, boşa yol gitmezsiniz.
2. Keşif saatlerini müşteri kendisi seçer, dolu saat iki kişiye verilmez, siz panelden tek dokunuşla onaylarsınız.
3. Talepler WhatsApp yazışmaları arasında kaybolmaz, hepsi tek listede durur, onay, hatırlatma ve "teklif hazır" mesajları yazılı gelir.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | Full name as on Google. |
| business.shortName | yes | agent | Header brand, ≤ 24 chars. Drop words such as "Dekorasyon Ltd." if the name is long. |
| business.phone | yes | lead-finder | Displayed as given; `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | mapsQuery = name + district. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the row. |
| business.areas | no | owner | Districts they work in, e.g. `"Beylikdüzü, Büyükçekmece, Esenyurt"`. Never guess. `""` hides the row. |
| business.rating, reviewCount | no | lead-finder | Show only if rating ≥ 4.5, otherwise `null`. |
| hours | yes if known | lead-finder | Monday-first, fractional allowed (`18.5` = 18:30), `null` for a closed day. Survey times are cut from this. Google's "24 saat açık" is not a survey schedule: use `null` for the whole field. Whole field `null` = 10 to 19 is offered with a line saying it is an example. |
| hoursText | no | agent | One readable sentence. `""` hides it. Write ranges as `08:00 – 18:30`. |
| theme.* | yes | agent (from logo) | See "Colours". |
| images.logo | no | inbox | `""` = the name set in type, which already looks finished. |
| images.hero, works, process | default | inbox | Default photos work. `heroMobile` is an optional crop for phones. `works` and `process` may be `null`. |
| copy.hero.title | yes | agent | `<District>'nde <work>`, ≤ 6 words, e.g. `Beylikdüzü'nde mutfak ve banyo tadilatı`. Mind the Turkish suffix. Straight apostrophes in all texts. |
| copy.hero.text | default | template | True for every business that does surveys. ≤ 85 chars, two lines on a phone. |
| copy.hero.measureItem, question | default | agent | Which item the hero tape measures. Kitchen firms: `mutfak`. General renovation: `daire` + `"Daireniz yaklaşık kaç m²?"`. |
| copy.reviewsTitle | default | agent, from reviews | When at least two of the listed reviews say the same thing, name it here in plain words (`Müşteriler işin zamanında bittiğini yazmış`). Otherwise keep the default. |
| copy.contactTitle | default | agent | Plain; may name the street if there is a shop (`Dükkanımız Kavaklı Caddesi'nde`). |
| highlight | no | lead-finder / owner | `{ title, text }`. A known fact the page does not tell elsewhere. Do not repeat the reviews here, they come right below it. Usually `null`. |
| reviews[] | no | Google reviews | `{ who, job, text }`, 3 to 5 items. First name + initial. `job` = what and where, only if the review says it, else `""`. The first one is shown largest: pick the most concrete. |
| items[] | default | lead-finder / Instagram | Remove what the business does not do. `tasks` = choices in the form. `price` stays `null` unless the business publishes one; it is per measure unit and turns on "3,20 m × fiyat" in the summary. |
| items[].measure | default | template | `unit` `"m"` or `"m²"` = tape, `"adet"` = plus and minus. Leave the field out if size makes no sense. `max` ≤ 40 m² prints every m², larger prints tens. A typed number outside `min` and `max` is not changed: the field says "En fazla 40 m² girebilirsiniz" and the form waits, so keep the limits generous. |
| comparisons[] | default | template / inbox | `before` and `after` must be the same room from the same spot. `changes` lists only what can be seen changing. The hero shows the finished kitchen, so the kitchen pair comes second. `[]` hides the section. |
| process[] | confirm | owner, via user | How a job runs. No durations. If the user cannot confirm the written offer, change step 2 to `{ title: "Teklif", text: "Keşiften sonra teklifi hazırlayıp size göndeririz." }`. |
| offerList[] | confirm | owner, via user | "Teklifte neler yazar" is a promise: **keep it only after the owner (or the user on their behalf) confirms** that offers are written and contain these. Otherwise `[]`; the timeline then uses the full width. |
| survey | default | template | Visit length and distance between offered times in minutes; `start` = answers to "Ne zaman başlansın?". |
| panel | default | template | Wording, messages, samples. `resources` only if several people do surveys. Samples are labelled "örnek"; use neighbourhoods of the business's district. |

## Images
Default photos come from `/_t/tadilat/media/`, so a demo works without any photo. Every default has `sample: true`, which prints "Örnek görsel" on it. Set `sample: false` only for the business's own photos.
To use the business's photos: drop them into `inbox/<slug>/`, rename, run `node scripts/optimize-images.mjs <slug>`, then point `SITE.images` / `comparisons` to `assets/<name>.webp`.

| Name in inbox | Required | Shape / size | Used for |
| --- | --- | --- | --- |
| `logo.*` | no | wide or square, transparent PNG preferred | Header (40 px high, up to 200 px wide) and favicon. |
| `hero.*` | no | landscape, ≥ 1200 px wide | A finished kitchen or bathroom. On phones only a wide strip around the middle shows. The tape case covers the bottom right corner: nothing important there. |
| `hero-m.*` | no | landscape 3:2 or square, ≥ 900 px wide | Same place on phones (`images.heroMobile = { src }`). |
| `is-basi.*`, `olcum.*` | no | landscape 3:2 to 4:3 | `images.works` (hands at work, above the works list) and `images.process` (someone measuring, above the offer list). `null` hides them. |
| `mutfak-once.*`, `mutfak-sonra.*` | no | 4:3, same framing | Before and after. Any room name works, e.g. `salon-once`. |
| `og.*` | no | 1200×630 | WhatsApp link card. |

A default `assets/og.jpg` comes with the template and is copied into the demo. It is replaced when `og` or `hero` is in the inbox.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <District> <work>`, e.g. `Karaman Mutfak Banyo, Beylikdüzü mutfak ve banyo tadilatı`. No middle dot.
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: what they do, where, and that a survey can be requested with size and photos.
- `__SITE_URL__` is filled by `new-site.mjs`.

## How to customise
1. Fill `business`, `hours`, `hoursText` from the prompt. With only name, phone, address and hours the page is complete.
2. `items`: delete what they do not do. A cabinet maker keeps `mutfak`, `banyo`, `kapi` and may add `{ id: "gardirop", name: "Gardırop", … measure in m }`. A general contractor sets `measureItem: "daire"` and puts `daire` first.
3. Reviews: read all reviews in the prompt, find what at least two people say, pick those reviews and name the point in `copy.reviewsTitle`.
4. Colours from the logo (below). Check contrast.
5. Copy: Turkish, "siz" form, short factual sentences. No slogans, no superlatives, no exclamation marks, no middle dots, no small label above a heading.
6. Fill the head tags.

Ask the owner once they show interest: is the survey free, which districts, is the offer written and what does it contain, who does the surveys and on which days, real before and after photos from the same spot, a unit price if they want one on the site, guarantee terms if any (never write one yourself).

## Colours
- `accent` fills the hero, the offer box, the footer and the buttons. It must be dark enough for white text (≥ 7:1 looks best): petrol, navy, bottle green, burgundy, dark brown. Darken a light logo colour until it works. Avoid yellow and orange accents: they compete with the tape.
- `surface`: near-white with a hint of the accent. No beige.
- `bg`: white. `ink`: very dark tone of the accent hue.
- `--tape` (#F2B807) is the colour of a real tape. It marks the tape and selected choices only and does not change with the brand.
- Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`, and `onAccent` on `accent`.

## Customisation limits
- Free: all copy, theme colours, items, hiding sections, logo size.
- Careful: `tape.js` (scale, snapping, glide) and the step logic in `survey.js`. Do not change them in a demo.
- Forbidden: invented reviews, prices, durations ("10 günde teslim"), guarantee, years of experience, number of finished jobs, brands. No "ücretsiz keşif" unless the owner says so.
- Never remove "Örnek görsel" from a photo that is not the business's own.

## Checklist (before publishing)
- [ ] `grep -rE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number digits start with `90`; phone and Maps query belong to this business
- [ ] `copy.hero.measureItem` is still in `items` and `question` asks about that item
- [ ] `items` contains only work they do; `price` is `null` or published by them
- [ ] Every review is real; `copy.reviewsTitle` says nothing the listed reviews do not
- [ ] `offerList` and `process` confirmed, or replaced as described above
- [ ] `sample: true` on every photo that is not theirs
- [ ] `assets/og.jpg` exists; title and description name this business and district
- [ ] Hero title fits on a phone in two lines (three at most, then the main button drops below a small screen); header name in at most two
- [ ] One test request on a phone: tape, photo, day, contact, success screen, panel link opens the same record
- [ ] Contrast rules above hold
