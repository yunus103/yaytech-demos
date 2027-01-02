# YayTech Demos — agent procedure

This file is the **demo production procedure**: a prompt (usually copied from lead-finder) asks for a new demo site for one business.
For building or changing a template, read `templates/README.md` instead; the rules below about `sites/` still apply.

## Repo in one minute
- `templates/<t>/`: a template. `TEMPLATE.md` is its contract and customisation guide; read it before touching a site made from it.
- `sites/<slug>/`: one demo = a full copy of a template + filled `config.js` + `assets/` + `site.json`. Served at `https://<slug>.yaytechstudio.com`.
- `_shared/`: files every demo loads by absolute path (`/_shared/preview-badge.js`), including the booking store and the owner panel (`_shared/README.md`). `templates/<t>/media/` is shared heavy media, served at `/_t/<t>/media/...`.
- `inbox/<slug>/`: raw images from the user. Not in git.
- `scripts/`: `new-site.mjs`, `optimize-images.mjs`, `cleanup.mjs`, `notify.mjs`, `check-website.mjs`. Plain Node; images need `npm install` once (sharp). `notify.mjs` (also called by `cleanup.mjs`) reports to lead-finder using `LEAD_FINDER_URL` and `DEMOS_API_TOKEN` from `.env` (not in git).
- Deploy: push to `main`, Vercel deploys in ~1 minute. No build step.

## Procedure
1. **Cleanup.** `node scripts/cleanup.mjs`. Tell the user which sites were deleted (they go into this demo's commit). It also marks them deleted in lead-finder; if that fails it prints the `notify.mjs` command to run after the push.
2. **Prepare.** Check that the business has no website: `node scripts/check-website.mjs "<phone>" "<name>" "<instagram>"`. "PHONE MATCH" means it has one: drop the lead. Read `templates/<template>/TEMPLATE.md`. Check the slug from the prompt: lowercase `a-z 0-9 -`, ≤ 40 chars, Turkish letters transliterated, derived from the business name without filler words ("SVD Pilates Stüdyo" → `svd-pilates`). If `sites/<slug>` exists, append the district (`svd-pilates-kadikoy`).
   Before copying, ask the user in one list for everything still missing: the prompt's "bana sor" line plus the `TEMPLATE.md` fields whose source is the user (e.g. formats, programs, team). Do not try to scrape Google Maps or Instagram for them.
3. **Copy.** `node scripts/new-site.mjs <template> <slug> --lead <leadId> --name "<business name>"`.
4. **Data.** Fill `sites/<slug>/config.js` from the prompt: name, phone, WhatsApp, address, Maps, Instagram, hours, rating. Leave unknown fields empty so their sections hide. `config.js` is public: no notes in it about reviews, complaints or what still has to be checked.
5. **Images are optional.** Templates with sample photos (all except pilates) make a complete demo without any image from the user; keep `sample: true` so "Örnek görsel" stays visible. Skip to step 7 when the user has none. Otherwise ask: From the image table in `TEMPLATE.md`, give the user a concrete list: "`inbox/<slug>/` klasörüne şunları koy: …". Wait until they say it is done.
6. **Images.** Look at each file in `inbox/<slug>/`, rename it to its role (`logo`, `studio`, `studio-m`, `team/<name>`, `og`), ask if unsure. Then `node scripts/optimize-images.mjs <slug>` and fix `SITE.images` paths if needed (e.g. logo became `.png`).
7. **Theme.** Derive the palette from the logo following the colour rules in `TEMPLATE.md`. Check contrast.
8. **Copy.** Write the texts the template asks for, only from facts in the prompt, the user's notes and what is visible in the photos. Fill the `<head>` placeholders in `index.html`.
9. **Optional touch.** If the business has a distinctive trait (e.g. "sadece kadınlara", "fizyoterapist eşliğinde"), bring it into the hero. Do not touch the areas `TEMPLATE.md` marks as careful.
10. **Check.** Go through the `TEMPLATE.md` checklist item by item. Make one test booking and open `/panel`: the request must be there. Report anything that could not be satisfied.
11. **Publish.** `git add sites/<slug>` (plus cleanup deletions) and `git commit -m "demo: <slug>"`. Show the user the changed files and ask before `git push`, every time. If anything outside `sites/` changed (`templates/`, `_shared/`, `scripts/`, `vercel.json`), say so explicitly.
12. **Report to lead-finder.** Write the WhatsApp texts (rules below) to `inbox/<slug>/pitch.json`: `{ "name", "short", "detailed", "ask" }`. `name` is the business name as a person would say it, `ask` is one line with what the demo assumes and the owner has to confirm. After the push: `node scripts/notify.mjs saved <slug>`; it sends the texts along and they appear on the Demolar page of lead-finder. If it fails, show the error and tell the user to paste the link into the lead's Demo card instead.
13. **Hand over.**
    - Check link: `https://<slug>.yaytechstudio.com?me=1` (ready ~1 minute after push). The user opens this one on their phone; `?me=1` stops their own visits from being counted on every demo.
    - Link to send: `https://<slug>.yaytechstudio.com`, without `?me=1`.
    - WhatsApp message suggestion (rules below).

## Content honesty (never break)
- Complaints in the prompt never go on the site. Use them to choose what the site answers (parking, directions, prices) and as the sales angle, without quoting them to the owner.
- No invented reviews, team members, numbers ("500+ üye"), certificates, awards, prices or schedules. No data = hidden section, never placeholder text.
- Reviews are real Google reviews, shortened without changing the meaning.
- Every demo keeps `noindex`, the `preview-badge.js` and `preview.js` (view tracking) scripts and the footer `data-yt-preview` slot ("Tasarım önizlemesi: YayTech Studio").

## WhatsApp message
- If the template has an owner panel, mention it in one sentence: requests from the site land there, the link is on the page. If sample photos are used, say they will be replaced with theirs.
- Turkish, 3–5 sentences, "siz" form, warm but professional. No capitals for emphasis, no exclamation piles, no campaign language.
- One detail specific to this business (location, something seen on their Instagram/Maps, the state of their current website: "sitenizin olmadığını gördüm", "mevcut siteniz mobilde zor açılıyor"). Base it on the prompt's "Satış açısı" line.
- Say why you are writing: a preview was prepared for them, here is the link.
- No-pressure close: "Beğenirseniz konuşalım, beğenmezseniz kaldırırım."
- No prices.
- Give two versions: short and a bit more detailed. The user picks and sends; never send anything yourself.

## Maintenance requests
- "<slug>'i tut" → `keep: true` in `sites/<slug>/site.json`, commit, ask before push.
- "<slug>'i hemen kaldır" → delete `sites/<slug>/`, commit, ask before push, then `node scripts/notify.mjs deleted <slug>`. Same day if the business asks.
- "<slug>'i template'in son haliyle yenile" → re-copy the template files over the site, keeping `config.js`, `assets/`, `site.json` and the filled `<head>` tags.
