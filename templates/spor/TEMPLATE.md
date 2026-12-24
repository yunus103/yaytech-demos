# Template: spor

## Target
Taekwondo, boxing, kick boxing, karate, judo and wrestling clubs, and other sports schools that teach fixed groups by age. Tone: a tidy training hall. Direct and factual, no fight posters, no "şampiyon" talk.
Signature: the week program on the training mat. A parent answers "Kim için?" and "Hangi branş?" and the fitting lessons take the colour of the mat with their free places, everything else steps back. On a phone only the fitting lessons stay, day by day, and the bar at the bottom says the first free one.
The one job: from the first tap to a requested trial lesson in under a minute, without a phone call to ask "hangi gün, kaçta".

Page order: hero with the photo, the two questions, week program, highlight (optional), children and belts (optional), branches, questions, Google quotes (off by default), address with the Google rating line. The owner panel is at `/panel`.
All business data lives in `config.js` (`const SITE`). Only `<head>` meta tags are edited in `index.html` (see "Head tags"). `panel.html` is never edited.

## Ne işe yarar
Three sentences the seller can use as they are:
- Veli çocuğunun yaşını seçer, uyan dersleri ve boş yeri görür, size "hangi gün, saat kaçta" diye sormadan deneme dersi ister.
- Her derse kaç deneme öğrencisi alacağınızı siz belirlersiniz, ders dolunca site bir sonraki haftayı önerir.
- Üye olanı panelde tek dokunuşla işaretlersiniz, her ay aidat günü geldiğinde listede çıkar, hazır mesajla hatırlatırsınız.

## Config fields
Field reference with a filled example: `config.example.js`. Placeholders in `config.js` look like `__NAME__`.
A demo with only name, phone, address and hours is complete: program, photos, questions and sample bookings have usable defaults.

| Field | Required | Source | Notes |
| --- | --- | --- | --- |
| business.name | yes | lead-finder | The real name, without keywords added on Google ("… Taekwondo / Boks / Kickboks"). Used in messages and the panel. Do not change it after publishing: stored test bookings are tied to it. |
| business.shortName | yes | agent | Set in type in the header. Up to 20 characters stays on one line on a phone, longer names wrap to two. |
| business.phone | yes | lead-finder | Shown as given; the `tel:` link is derived. |
| business.whatsapp | yes | lead-finder | Digits only, starts with `90`. If the lead has only a landline, ask the user. |
| business.address, mapsQuery | yes | lead-finder | Address with commas between its parts, the page only breaks lines there. mapsQuery: name + district. |
| business.mapsUrl | no | lead-finder | Link of the Google listing, `https://maps.google.com/?cid=…`. `""` falls back to a Maps search for `mapsQuery`. |
| business.instagram | no | lead-finder | Handle without `@`. `""` hides the button. |
| business.rating, reviewCount | no | lead-finder | One line in the address section with a link to Google. Leave both `null` if the rating is below 4.5: the line hides. |
| business.ratingDate | with rating | agent | The day the two numbers were read, "24 Aralık 2026". |
| hours | no | lead-finder | Monday first, `[12, 22.5]` = 12:00 to 22:30, `null` for a closed day. Lessons on a closed day disappear from the program. The whole field is `null` when unknown. |
| hoursText | no | agent | One line per group of days, separated by `\n`: "Hafta içi 10:00 – 22:00\nPazar kapalı". `""` hides it. |
| theme.* | yes | agent | See "Colours". |
| images.* | no | inbox | See "Images". Set `sample: false` for the business's own photos. |
| copy.hero.title | yes | agent | `"Büyükçekmece'de {branslar}"`. `{branslar}` becomes the branches that are switched on ("taekwondo, boks, kick boks ve muay thai"), so a branch the owner switches off also leaves the title. With more than four branches write the main ones by hand, up to 60 characters. |
| copy.hero.text | no | template | Keep. |
| highlight | no | agent | `{ title, text }`. One known fact that answers a frequent question: open until late (only if `hours` shows it), a separate women's group (only from the owner), parking. `null` hides the band. |
| groups[] | yes | user / template | The answers to "Kim için?". See below. |
| branches[] | yes | Google / user | Only what the club teaches. See below. |
| items[] | yes | user / template | The weekly program. See below. |
| sampleProgram | yes | user | `true` while days and hours are ours: "Örnek program" then stands under the heading and the page states no number of lessons. `false` only when the owner has given the program. |
| kids | no | agent | Photo, one sentence and belt order. `null` when the club has no children or no belts. |
| faq[] | no | template | `{ q, a }`. Change only to what the owner says. `[]` hides the section. |
| panel.messages | no | template | Placeholders: `{ad} {tarih} {saat} {hizmet} {adres} {isletme}`, each once per message. `{hizmet}` is the group as spoken, "7–10 yaş taekwondo"; `{adres}` is `business.address`. |
| panel.recall | no | template | The monthly fee reminder, see "Monthly fees". |
| panel.samples | no | template | Sample bookings, marked "örnek". `class` is an id from `items`; the date moves to the next day that class takes place. A sample with an unknown id is left out. Keep the two past ones with `dueInDays` 0 or less: they are the members on the fee list. |
| reviews[] | no | leave `[]` | Off by default, see "Reviews". |

The block "Derived, do not edit" at the end of `config.js` builds names, panel resources and sample dates. Leave it as it is.

### groups
`{ id, name, child, from, to }`. Two to five groups, names up to 9 characters ("7–10 yaş"), otherwise the four buttons do not fit side by side on a phone.
`child: true` makes the form ask for the parent's name and the child's age between `from` and `to`. Without it the visitor books for themselves.
A women's group is a group of its own (`{ id: "kadin", name: "Kadınlar" }`), only when the owner confirms it.

### branches
`{ id, name, text, coach? }`. `text`: one or two sentences on what is practised, no effect on health or character. Six branches at most.
`coach`: "Ad Soyad", with grade only if the owner has shown the document. Never take a trainer's name from a customer review.
With a single branch the second question hides by itself.

### items
One entry is one group of students: a branch, the age groups it takes, its weekly lessons.
- `when: [{ days: ["Pzt", "Çar"], time: "17:00" }]`. Days: `Pzt Sal Çar Per Cum Cmt Paz`. Add a second entry when a day has another hour.
- `minutes`: length of a lesson. `places`: trial students per lesson, not the size of the class. `price`: monthly fee in TL, `null` when unknown; the owner edits it in the panel. The page shows the fee beside its own group only, and offers to ask on WhatsApp as long as one visible group has none.
- `spoken` (optional): how messages and the panel call the group. Built by itself as age + branch ("yetişkin kick boks"); set it when that sounds wrong, e.g. `spoken: "kadınlara özel boks"`.
- `id`: never rename after publishing. Removing an item is safe.
- All lessons must lie inside `hours`. When the real opening hours differ from the default program, move the times and keep `sampleProgram: true`.
- Seven columns with up to five lessons a day read well on desktop. A bigger program works but gets long.
- A gym without a class program: use one branch "Fitness", one group "Yetişkin" and enter the hours at which someone can show a newcomer around. If that is the main business, another template fits better.

### Monthly fees
A trial request from the site is not a member and never gets a fee reminder. When someone signs up, the owner opens the approved record in the panel and presses "Üye oldu". 30 days later the record stands under "Aidat zamanı gelenler" with the message ready. "Haber verdim" takes it off the list and brings it back after another 30 days.
`every: 30` is the interval in days, `early: 0` lists a member on the day itself, not before. Explain this to the owner when you show the panel: it does not count payments, it only reminds.

### Legal rules for texts
- "18 yaşından küçük üyeler için veli izni, tüm üyeler için sağlık raporu gerekir." Keep this fact in `faq`.
- "Dondurma ve iptal koşulları sözleşmede yazılıdır." Never "üyelik iptal edilmez" or "ücret iadesi yoktur".
- The form is a request: "Ön kayıttır, ödeme alınmaz." Do not add payment, birth date, school or health questions.
- "Deneme dersi", without "ücretsiz", unless the owner says it is free.
- No "federasyon onaylı", no permit or licence unless the owner shows it. "Fizyoterapist" only for a real one.
- No promise of weight loss, healing or a belt by a date. The trainer decides when a student is ready for the belt exam.
- Self-defence: "öz güven, disiplin ve koordinasyon kazandırmayı hedefler", never "kesin korur".
- Belt order: the default list is taekwondo, taken from an exam report, not from an official list. The owner confirms it. For karate or judo replace the list or set `belts: []`.

### Reviews
Quotes are off: `reviews: []`. Since 1 August 2026 reviews without purchase verification may not be used in advertising, and Google does not verify purchases (our reading of the rule, not an official statement). The page shows the rating, the number of reviews, the date they were read and a link to Google.
Do not quote or paraphrase a customer and do not write a customer's name anywhere on the site, also not in `highlight` or the hero. What customers praise may guide which facts the page explains, in the business's own voice.
If the user asks for quotes anyway: `{ who: "Ad S.", text: "…" }`, 3 real Google reviews of this business, shortened without changing the meaning. The section and its nav link then appear by themselves.

### Ask the owner later
Not needed for the demo, needed before a sale: the real program and age limits, trial students per lesson and whether the trial costs something, monthly fee per group and discount for siblings, what to bring and whether equipment is lent, whether parents may watch, belt order and exam fees, names and grades of the trainers with document, a separate women's group, changing room and shower, membership terms for freezing and leaving.

## Images
All defaults come from `/_t/spor/media/`, are AI-made and carry the caption "Örnek görsel" (`sample: true`). A demo works without any photo.
For the business's own photos: put them into `inbox/<slug>/` under these names, run `node scripts/optimize-images.mjs <slug>`, then set `src: "assets/<name>.webp"`, a true `alt` and `sample: false`.

| Name in inbox | Used for | Shape |
| --- | --- | --- |
| `hero.*` | `images.hero`, from 900 px width | landscape 16:9, at least 1600 px, people on the right |
| `hero-m.*` | `images.heroTall`, phones and tablets | portrait, people in the lower half |
| `cocuk.*` | `images.kids`. Recognisable children only with written consent of the parents, otherwise keep the sample | landscape 4:3 |
| `boks.*` | `images.branches`, beside the branches: equipment, a detail, training | portrait or square |
| `salon.*` | `images.place`, the empty hall above the address | wide landscape |
| `logo.*` | Optional, replaces the name in the header (`images.logo`), 40 px high | wide, transparent |
| `og.*` | WhatsApp link card, 1200×630 | landscape |

`wall: true` sets the heading straight on the photo. Use it only when the photo has a bright, empty wall there: on the left in `hero`, on top in `heroTall`. Otherwise `wall: false`: the text then stands beside the photo (desktop) or above it (phone).
With only one hero photo delete `heroTall`; `hero` is then used everywhere.
Without a photo of theirs the template's `assets/og.jpg` stays as the link card.

## Head tags
WhatsApp and other crawlers do not run JS, so these are written directly into the site's `index.html`:
- `__TITLE__` (twice: `<title>`, `og:title`): `<Business name>, <District>`
- `__DESCRIPTION__` (twice): one sentence, ≤ 155 chars: the branches, the place, and that a trial lesson can be picked from the week program.
- `__SITE_URL__` is filled by `new-site.mjs`. `og:image` expects `assets/og.jpg`.

## How to customise
1. Fill `business`, `hours`, `hoursText`. Missing data stays empty.
2. Keep only the branches the club teaches. Delete their `items`, and check `panel.samples` and `kids.branch`.
3. Move lessons into the opening hours. Real program known: enter it and set `sampleProgram: false`.
4. Write `copy.hero.title`. Turkish, "siz" form, plain sentences. No slogans, no exclamation marks, no superlatives, no middle dot, no label above a heading.
5. Write `highlight` from one known fact, or leave it `null`. A weak one is worse than none.
6. Colours from the logo (below), if there is one.
7. On a phone: choose an age, request a trial lesson, open the panel from the success view.

## Colours
Only five values in `theme`; everything else is mixed from them.
- `accent`: the mat. The brand's strongest colour, flat and saturated. Fills the two mats, fitting lessons and the main button.
- `onAccent`: near-black on a light accent (lime, yellow, orange), `#FFFFFF` on a dark one (red, blue, green).
- `surface`: the grey floor of the program, a light grey with a trace of the accent. White lesson tiles must be visible on it.
- `ink`: near-black in the brand's hue. Also the dark band, chosen buttons and dark buttons. A black and red club: `accent: "#C4161C"`, `onAccent: "#FFFFFF"`, `ink: "#131A2A"`, `surface: "#E9ECF0"`.
- `bg`: white. Do not tint it cream or beige.
- Contrast ≥ 4.5:1 for `ink` on `bg` and `surface`, and for `onAccent` on `accent`. Light theme only.
- Fixed on purpose: the belt colours and the red of error messages.

## Customisation limits
- Free: all copy, theme colours, groups, branches, program, questions, photos, small spacing changes.
- Careful: `weekColumns`, `nextOn` and `placesLeft` in `app.js` (which week a day shows, when a lesson counts as full), the head script and the 900 px breakpoint (it stands in `styles.css`, `index.html` and twice in `app.js`), the lower hero on short phone screens (`max-height: 720px` in `styles.css`), the edge of the mat (`--mat-edge`).
- The site takes bookings for five weeks (`WEEKS_AHEAD`), also shortly before a lesson starts. Both are our assumption.
- Panel, "Kayıt ekle": it does not check whether the chosen class takes place on that weekday.
- Forbidden: invented reviews, trainers, numbers, prices, medals or certificates. Removing the "Örnek görsel" captions while the photos are samples. Changing the preview sentence on the success view.

## Checklist (before publishing)
- [ ] `grep -nE "__[A-Z_]+__" sites/<slug>/index.html sites/<slug>/config.js` finds nothing
- [ ] WhatsApp number starts with `90`; phone, Maps query and `mapsUrl` belong to this business
- [ ] Every branch is taught there; every lesson lies inside the opening hours
- [ ] `sampleProgram` is `true` unless the owner gave the program; `sample` is `true` on every photo that is not theirs
- [ ] `panel.samples` name only classes that exist in `items`; `kids.branch` exists or `kids` is `null`
- [ ] No trainer name, fee, "ücretsiz", permit or title that did not come from the owner
- [ ] `ratingDate` is filled if there is a rating; `reviews` is `[]` unless the user asked for quotes; no customer sentence or name in `highlight` or the hero
- [ ] The highlight is true for this business (evening or Sunday only if `hours` says so)
- [ ] `assets/og.jpg` exists; `assets/` < 3 MB, no image > 400 KB
- [ ] Title and description name this business and district
- [ ] On a phone: choosing age and branch leaves only fitting lessons, the bar names the first free one, a request goes through and the panel opens it
- [ ] In the panel: Onayla, then "Üye oldu" is there and disappears once pressed
