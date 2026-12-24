# Template: dovme

## Target
Tattoo and piercing studios. Also works for a studio that does only tattoos, or permanent make-up artists after changing `areas`, `styles` and `items`. Tone: a clean, bright studio that answers before it is asked. No skulls, no gothic letters, no black page.
Signature: the placement tool. The visitor picks a body area, drags a ring to the exact spot on a true-to-scale photo, sets the size in centimetres and, if they have one, sees their own drawing or lettering on the skin at that size.
The one job: the studio receives place, side, size, style, reference pictures and a time in one request instead of twenty messages.

Page order: photo and offer with the placement tool on the same screen, one known fact (optional), booking form, own work (optional), preparation and aftercare, Google reviews (off by default), address. The owner panel is at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` is never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Talep size bölgesi, santimi ve örnek görseliyle gelir, "neresine, kaç santim, nasıl bir şey" diye yirmi mesaj yazışmazsınız.
- Onay, kapora, hatırlatma ve bakım mesajları hazırdır, tek dokunuşla WhatsApp'tan gider, randevusunu unutan azalır.
- Dövmesinin üstünden bir ay geçenler panelde listelenir, rötuş kontrolü mesajıyla müşteriniz yeniden gelir.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: areas, styles, texts, photos and sample bookings have usable defaults.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name, without keywords added on Google. Used in messages and the panel. Do not change it after publishing: stored test bookings are tied to it. |
| business.shortName | yes | agent | Set in type in the header. Up to 24 characters stays on one line on a phone. |
| business.phone | yes | lead-finder | Shown as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | Use commas in the address, no slashes. mapsQuery: name + neighbourhood, as typed into Google Maps. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the button. |
| business.mapsUrl | no | lead-finder | The Google listing, such as `https://maps.google.com/?cid=…`. Used for directions and for "Google yorumlarını okuyun". `""`: a search link is built from `mapsQuery`. |
| business.rating, reviewCount, ratingDate | no | lead-finder | `ratingDate` is the day the numbers were read ("24 Aralık 2026"). With both, one line under "Randevu alın": "Google'da 4,9 puan, 337 yorum" and a link to the reviews. Copy the current numbers from Google. Leave `null` if the rating is below 4.5. |
| hours | no | lead-finder | Monday-first bookable hours, `[11, 24]`, `null` for a closed day. The calendar cannot pass midnight: a studio open until 01:00 gets 24 here and the true hour in `hoursText`. `null` when unknown (10 to 19 is then used). |
| hoursText | no | agent | "Cumartesi 11:00 – 02:00, diğer günler 11:00 – 01:00": name the exception first and never write "her gün" beside it. Lines break only after ", ". `""` hides it. |
| openPastMidnight | no | agent | `true` when the studio closes after midnight: "Daha geç saatler için WhatsApp'tan yazın." appears under the times, because the calendar ends at 24:00. |
| theme.* | yes | agent | See "Colours". |
| images.* | no | inbox | See "Images". Set `sample: false` for the business's own photos. |
| copy.hero.title | yes | agent | Place + trade, ≤ 34 characters: "Beylikdüzü'nde dövme ve piercing". Drop "ve piercing" if they do not pierce. |
| copy.hero.text | no | template | Keep. At most 75 characters, otherwise the body pictures fall below the first screen of a phone. |
| highlight | no | Google / reviews | `{ title, text }`. One known fact that answers a frequent question: late opening hours, parking, where the entrance is. In the studio's own voice, never a quoted or reworded review. `null` hides the band. |
| areas[] | yes | template | Body areas of the tool, 4 to 6. See below. |
| sessionMinutes[] | yes | template | Calendar time by longest side. Shown as "yaklaşık" and named as a sample in the preview line under the times. Ask the owner before a sale. |
| items[] | yes | template | `seans`, `gorusme`, `piercing`. Keep the ids; delete an entry the studio does not offer. `price: null` until the owner gives one. `repeatDays: 30` on `seans` drives the touch-up list in the panel. |
| styles[] | no | template | Plain words customers use. Remove what the artist does not do. `note` appears when the style is chosen. Keep the id `yazi`: typing a lettering in the tool selects it, and choosing it opens the text field. |
| piercingPlaces[] | if piercing | template | Chips in the form when "Piercing" is chosen, one of them is required. Named as samples in the preview line. |
| gallery[] | ask first | user / inbox | The studio's own finished work, 4, 6 or 8 photos. `[]` hides section and nav link. |
| prep[], care[], careWarning | no | template | General, checked advice. Change the wording only to what the owner says. `[]` hides that half. |
| panel.resources | no | reviews / user | `{ id, name }` for artists known by name. With two or more the form asks "Kiminle çalışmak istersiniz?" and each has their own calendar. `[]` when unknown. |
| panel.capacity | if no resources | user | Jobs at the same time. Default 1. |
| panel.messages | no | template | Placeholders `{ad} {tarih} {saat} {hizmet} {isletme} {Bölge} {Boyut}`, each once per message. Remove `deposit` if the studio takes no deposit. Never write an amount. The panel offers the same texts for a session, a consultation and a piercing: keep them neutral, or name the service in the label as `prep` does. |
| panel.samples | no | template | Sample bookings, marked "örnek". Use only existing item ids; add `resource` when `resources` is filled. Keep two with negative `inDays` and `status: "done"`: they show the touch-up list. |
| reviews[] | off | user | Keep `[]`. Since 1 August 2026 reviews without purchase verification may not be used in advertising, and Google does not verify purchases. The section still works if the owner has verified reviews and wants them: `{ who, text }`, first name + initial, 3 to 5, unchanged in meaning. It then replaces the rating line. |

### areas
The numbers of the default photos were set from average adult proportions (they are not measured from a real person); leave them alone. For a photo of your own:
- Square photo, body part in the middle, plain background, camera at a right angle to the skin, no existing tattoo.
- `cmWidth`: how many centimetres the picture is wide at the depth of the skin. Measure something in the photo of known size: `cmWidth = photo width in px / size in px × size in cm`. Adult averages that help: wrist 6 cm wide, forearm below the elbow 9, hand 18 long, neck 12, calf from the side 12, shoulder blade to shoulder blade about 16. The 5 cm scale bar in the corner must look right against the limb.
- `view`: optional `[left, top, size]` in percent, the square part of the photo that is shown. Use it to cut away empty background; `cmWidth` still belongs to the whole photo.
- `side`: "sol" or "sağ" as shown in the photo; choosing the other side mirrors the picture. `""` for back and neck: the question disappears.
- `start`: where the ring stands first, in percent of the shown part, from left and top, on the skin. `startCm`: its first size there, 8 when left out.
- `maxCm`: the largest size for each shape, 20 at most. Across a limb (round, and the shape that lies across it) not much more than the limb is wide: 6 on the wrist, 10 on the forearm.
- `skin`: keeps the ring on the body. Points along the middle of the limb, each `[x, y, half the width of the skin there]`, in percent of the shown part. The centre of the ring stays between the first and the last point; a large ring stays closer to the middle.
- `note`: one or two plain sentences about that area that a customer really asks: is it visible, what to wear, is it sensitive.

### Ask the user first
The first question of every studio owner is "dövmelerim nerede?". So before anything else ask the user for:
1. 4, 6 or 8 photos of the studio's own finished tattoos (`inbox/<slug>/is-1.jpg` …), square or easy to crop, tattoo in the middle.
2. The Instagram handle, for `business.instagram`. The photos usually come from there; the user sends them, do not scrape.
Without photos the section stays hidden and the demo is still complete. Then say in the WhatsApp message that their own work goes on this page.

### Ask the owner later
Not needed for the demo, needed before a sale: artists' names and what each one does, how long sessions really take per size, smallest price, whether there is a deposit, whether they pierce and from which age, whether walk-ins are accepted, touch-up terms, their own aftercare text, licence and certificate (show only with a document), hygiene statements (single-use needles, sterilisation: only in the owner's own words), photos of their own work with the clients' consent.

## Images
All defaults come from `/_t/dovme/media/` and carry the caption "Örnek görsel" (`sample: true`). A demo works without any photo.
For the business's own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `hero.*`, `hero-m.*` | First screen: the artist at work, hands and machine visible. Without `hero-m` delete the `mobile` line. | landscape 16:9, subject in the right half / portrait 3:4 |
| `studio.*` | `images.studio`, beside the address: the room | landscape |
| `is-1.*` … `is-8.*` | `gallery[]`: own work only | square crop, tattoo in the middle |
| `logo.*` | Optional, replaces the name in the header (`images.logo`), 40 px high | wide, transparent, dark on white |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

Keep the body photos of the tool (`areas`) as they are: a studio rarely has a matching set.
`assets/ornek-talep.jpg` belongs to the first sample booking in the panel (a ring with lettering on the sample forearm). Delete it together with that sample.
Never put a tattoo that this studio did not make on the site, not even as a "style example".

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <Neighbourhood>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: what they do, where, and that place, size and time can be chosen on the site.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`. Missing data stays empty.
2. Write `copy.hero.title`. Turkish, "siz" form, plain sentences that say what is done. No slogans, no exclamation marks, no superlatives, no middle dot, no label above a heading.
3. If reviews name artists, add them to `panel.resources` ("Şafak Bey") and give the samples a `resource`.
4. Look for one concrete fact for `highlight`. If there is none, leave it `null`; a weak one is worse than none.
5. Leave `reviews` empty. What customers praise may guide what the page explains, as plain facts about how the studio works, without quotes or customer names.
6. If they do not pierce: delete the `piercing` item and its sample, and the "Piercing randevusu alın" link disappears by itself.
7. Colours from the logo (below), if there is one.
8. Open the page, move the ring, book once and open the panel from the success view.

## Colours
Only five values in `theme`; everything else is mixed from them.
- `accent`: the brand's strongest dark colour; a black-and-white studio keeps the default blue-black. Fills the main buttons and the band. The ring and the selected states use a darker mix of it, so they stay readable on skin.
- `onAccent`: `#FFFFFF`, or `ink` when the accent is light.
- `ink`: near-black, never pure black.
- `bg`: white. The page has to look clean; do not turn it black even if the logo is.
- `surface`: a very light cool grey close to the background of the body photos, so the photo and the panel around it belong together.
- Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`, and for `onAccent` on `accent`. Light theme only.
- Fixed on purpose: the red of error messages and the ink colour of the lettering preview.

## Customisation limits
- Free: all copy, theme colours, areas, styles, photos, small spacing changes.
- Careful: `place`, `drawCrop` and the ring's pointer handling in `app.js` (scale, mirrored side and finger dragging hang together; the ring has `touch-action: none`, the photo around it still scrolls the page), `candidates` and `slotsOf` (calendar of several artists), `COMPARE` (sizes of everyday things, measured).
- Forbidden: invented reviews, artists, numbers, prices, certificates, hygiene claims. The words "acısız", "risksiz", "alerji yapmaz", "Sağlık Bakanlığı onaylı", "hastane hijyeni". Offering tattoo removal (cover-up is fine, removal is a doctor's job). Generated tattoos in `gallery`. Removing the 18 years checkbox, the "Örnek görsel" captions while photos are samples, or the preview sentence on the success view.
- Health: the form does not ask about illness, medicine or pregnancy and must not. The page only asks the visitor to tell the studio.

## Checklist (before publishing)
- [ ] `grep -nE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number starts with `90`; phone and Maps query belong to this business
- [ ] `items`, `styles` and `piercingPlaces` contain only what the studio does; `panel.samples` uses only existing item and artist ids
- [ ] Artists' names come from reviews or the owner
- [ ] `reviews` is `[]`; no customer name and no quoted or reworded review anywhere on the site
- [ ] Rating and review count match Google today, and "Google yorumlarını okuyun" opens this business
- [ ] `gallery` holds only this studio's work, or is `[]`
- [ ] `sample` is `true` on every photo that is not theirs
- [ ] `assets/og.jpg` exists; `assets/` < 3 MB, no image > 400 KB
- [ ] Title and description name this business and neighbourhood
- [ ] On a phone: the ring moves with the finger without scrolling the page, a booking goes through, the panel opens the request with the ring photo
