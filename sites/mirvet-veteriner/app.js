const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const { esc, addDays, today, fmt, toMin } = YT;
const B = SITE.business;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

// ---- state ----
// The animal is shared by the vaccine calendar and the booking form.
// birth is "" until the visitor gives one; rough marks a date estimated from an age choice; done holds "<vaccine id>-<dose>" keys.
const pet = { species: "", name: "", birth: "", rough: "", lastShot: "", done: new Set(), photo: "" };
// visit is the calendar visit being booked, if the visitor came from the calendar.
const book = { item: "", urgent: false, vet: "", date: "", dayPicked: false, time: "", part: "", window: 0, visit: null, photo: "", notice: "" };

const species = () => SITE.species.filter(s => SITE.vaccines[s.id]);
const speciesName = id => SITE.species.find(s => s.id === id)?.name.toLocaleLowerCase("tr") || "";
const calSpecies = () => (SITE.vaccines[pet.species] ? pet.species : species()[0].id);
const items = () => YT.items();
const chosenItem = () => items().find(it => it.id === book.item);
const vets = () => SITE.panel.resources || [];
const cap = s => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);

// ---- dates ----
const daysBetween = (a, b) => Math.round((YT.parse(b) - YT.parse(a)) / 864e5);
const latest = (a, b) => (a > b ? a : b);
// Only days far away need their year.
const yearOf = d => (daysBetween(today(), d) > 180 ? d.slice(0, 4) : "");
const dayMonth = d => fmt(d, { day: "numeric", month: "long", ...(yearOf(d) && { year: "numeric" }) });
const fullDay = d => `${dayMonth(d)} ${fmt(d, { weekday: "long" })}`;
const inDays = n => (n === 0 ? "bugün" : n === 1 ? "yarın" : n < 14 ? `${n} gün sonra` : n < 60 ? `${Math.round(n / 7)} hafta sonra` : `${Math.round(n / 30.4)} ay sonra`);

function ageText(birth, date) {
  const weeks = Math.floor(daysBetween(birth, date) / 7);
  if (weeks < 1) return "1 haftadan küçük";
  if (weeks < 21) return `${weeks} haftalık`;
  const [y, m, d] = birth.split("-").map(Number), [Y, M, D] = date.split("-").map(Number);
  const months = (Y - y) * 12 + M - m - (D < d ? 1 : 0);
  return months < 24 ? `${months} aylık` : `${Math.floor(months / 12)} yaşında`;
}

// ---- vaccine plan ----
const ADULT_DAYS = 365;
const MERGE_DAYS = 10;   // doses this close together are given at one visit, on the later day
const BOOSTER_GAP = 84;  // a series finished this shortly before the first-year repeat is repeated a year later instead
const BOOK_AHEAD = 120;  // visits further away are shown, but not offered for booking yet

const doseKey = (v, n) => `${v.id}-${n}`;
const doseName = (v, n) => (v.weeks.length > 1 ? `${v.name}, ${n + 1}. doz` : v.name);

// Every dose carries `wait`, the shortest time in days after the previous dose of the same vaccine.
// Doses still to give to a young animal. A missed dose moves to today and pushes the following ones by at least gapDays.
// A late start needs fewer doses: it ends with the first dose at or after the last age in `weeks`, but never before the second one.
function youngDoses(v, birth, done) {
  const due = week => addDays(birth, week * 7);
  const lastDue = due(v.weeks.at(-1));
  const out = [];
  let date = "";
  for (let n = 0; ; n++) {
    const planned = n < v.weeks.length ? due(v.weeks[n]) : "";
    if (done.has(doseKey(v, n))) date = planned;
    else {
      date = latest(latest(planned, today()), date && addDays(date, v.gapDays));
      out.push({ v, date, name: doseName(v, n), wait: v.gapDays });
    }
    if (date >= lastDue && n + 1 >= Math.min(2, v.weeks.length)) break;
  }
  const birthday = YT.iso(new Date(+birth.slice(0, 4) + 1, birth.slice(5, 7) - 1, birth.slice(8)));
  if (v.repeatAtOne && daysBetween(date, birthday) >= BOOSTER_GAP) return [...out, { v, date: birthday, name: `${v.name}, 1 yaş tekrarı`, repeat: true, wait: 0 }];
  return [...out, yearly(v, date)];
}

const yearly = (v, last) => ({ v, date: latest(addDays(last, v.thenEveryDays), today()), name: `${v.name}, tekrar`, repeat: true, wait: v.thenEveryDays });

// An adult gets its yearly repeat counted from the last vaccination. Without that date it starts with an examination today.
const adultDoses = (v, lastShot) => (lastShot ? [yearly(v, lastShot)] : [{ v, date: today(), name: v.name }, yearly(v, today())]);

const byDate = (a, b) => a.date.localeCompare(b.date);

// Everything the calendar shows: past = doses whose day is over (to tick), visits = what is still ahead, grouped by day.
function makePlan({ kind, birth, lastShot, done }) {
  const list = SITE.vaccines[kind];
  const adult = !birth || daysBetween(birth, today()) >= ADULT_DAYS;
  const past = adult ? [] : list.flatMap(v => v.weeks.map((w, n) => ({ v, n, date: addDays(birth, w * 7), name: doseName(v, n), done: done.has(doseKey(v, n)) })))
    .filter(d => d.date < today()).sort(byDate);
  let queue = list.flatMap(v => (adult ? adultDoses(v, lastShot) : youngDoses(v, birth, done))).sort(byDate);
  const visits = [];
  while (queue.length) {
    const first = queue[0].date;
    // Today's visit is never delayed to meet a later one, because its doses are already due.
    const doses = queue.filter(d => d.date === first || (first > today() && daysBetween(first, d.date) <= MERGE_DAYS));
    const date = doses.at(-1).date;
    visits.push({ date, doses: list.flatMap(v => doses.filter(d => d.v === v)) });
    // A dose that moved to the later day keeps its distance to the following ones.
    queue = queue.filter(d => !doses.includes(d))
      .map(d => (doses.some(x => x.v === d.v) ? { ...d, date: latest(d.date, addDays(date, d.wait)) } : d)).sort(byDate);
  }
  return { adult, past, visits };
}

// Without a birth date the calendar shows a labelled example, so its use is clear at first sight.
const isExample = () => !pet.birth && pet.rough !== "adult";
function currentPlan() {
  const kind = calSpecies();
  if (!isExample()) return { kind, birth: pet.birth, ...makePlan({ ...pet, kind }) };
  const birth = addDays(today(), -SITE.copy.calendar.exampleWeeks * 7);
  const done = new Set(SITE.vaccines[kind].flatMap(v => v.weeks.map((w, n) => (w < SITE.copy.calendar.exampleWeeks ? doseKey(v, n) : ""))));
  return { kind, birth, ...makePlan({ kind, birth, done }) };
}

// ---- static content ----
const get = path => path.split(".").reduce((o, k) => o?.[k], SITE);
const photo = ({ src, alt, sample, focus, zoom = 1 }, attrs = 'loading="lazy" width="1200" height="900"') =>
  `<img src="${esc(src)}" alt="${esc(alt)}" ${attrs}${focus ? ` style="object-position:${focus};transform-origin:${focus};scale:${zoom}"` : ""}>${sample ? '<figcaption class="sample">Örnek görsel</figcaption>' : ""}`;

function fillTexts() {
  for (const el of $$("[data-text]")) el.textContent = (get(el.dataset.text) ?? "").replace(/ ([/–]) /g, "\u00a0$1\u00a0");
  for (const el of $$("[data-placeholder]")) el.placeholder = get(el.dataset.placeholder) ?? "";
  $("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.shortName || B.name);
  for (const a of $$("[data-tel]")) a.href = telHref();
}
const telHref = () => `tel:+${YT.digits(B.phone) || B.phone.replace(/\D/g, "")}`;

function fillHero() {
  const { hero, heroMobile } = SITE.images;
  $("#hero-photo").innerHTML = `<picture><source media="(min-width: 860px)" srcset="${esc(hero.src)}"><img src="${esc((heroMobile || hero).src)}" alt="${esc(hero.alt)}" width="900" height="1200" fetchpriority="high"></picture>${hero.sample ? '<figcaption class="sample">Örnek görsel</figcaption>' : ""}`;
  $("#hero-start").innerHTML = `<p>${esc(SITE.copy.hero.calendarLabel)}</p>${species().map(s => `<button type="button" class="btn btn-plain" data-start="${s.id}">${esc(s.name)}</button>`).join("")}`;
  if (SITE.highlight) {
    $("#highlight").hidden = false;
    $("#highlight h2").textContent = SITE.highlight.title;
    $("#highlight p").textContent = SITE.highlight.text;
  }
}

function fillReviews() {
  const reviews = SITE.reviews || [];
  $("#yorumlar").hidden = !reviews.length;
  $("#rating").textContent = B.rating && B.reviewCount ? `Google'da ${B.reviewCount} değerlendirme, ortalama ${String(B.rating).replace(".", ",")}.` : "";
  $("#quotes").innerHTML = reviews.map(r => `<blockquote><p>${esc(r.text)}</p><cite>${esc(r.who)}</cite></blockquote>`).join("");
}

// "09:30'da", "18:00'de": the suffix follows the last spoken number, the minutes or on the hour the hour itself.
const ONES = ["da", "de", "de", "te", "te", "te", "da", "de", "de", "da"], TENS = ["da", "da", "de", "da", "ta", "de"];
function atClock(h) {
  const time = YT.toTime(Math.round(h * 60) % 1440);
  const [hour, min] = time.split(":").map(Number);
  const n = min || hour;
  return `${time}'${n % 10 ? ONES[n % 10] : TENS[n / 10]}`;
}
// Null without opening hours.
function openState() {
  if (!Array.isArray(SITE.hours)) return null;
  const now = new Date().getHours() + new Date().getMinutes() / 60;
  const span = YT.hoursFor(today());
  if (span && now >= span[0] && now < span[1]) return { open: true, text: span[1] === 24 && YT.hoursFor(addDays(today(), 1))?.[0] === 0 ? "" : `, ${atClock(span[1])} kapanıyor` };
  for (let n = 0; n <= 7; n++) {
    const next = YT.hoursFor(addDays(today(), n));
    if (next && (n || now < next[0])) return { open: false, text: `, ${["", "yarın "][n] ?? `${fmt(addDays(today(), n), { weekday: "long" })} `}${atClock(next[0])} açılıyor` };
  }
  return { open: false, text: "" };
}

function fillPlace() {
  $("#place-photo").innerHTML = photo(SITE.images.clinic, 'loading="lazy" width="1600" height="900"');
  $("#adres h2").textContent = SITE.hoursText || SITE.hours ? "Adres ve çalışma saatleri" : "Adres";
  const state = openState();
  $("#open").textContent = state ? `Şu an ${state.open ? "açık" : "kapalı"}${state.text}.` : "";
  $("#place-links").innerHTML = [
    `<a class="btn btn-accent" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery || `${B.name} ${B.address}`)}" target="_blank" rel="noopener">Yol tarifi alın</a>`,
    `<a class="btn btn-line" href="${telHref()}">${esc(B.phone)}</a>`,
    B.whatsapp && `<a class="btn btn-line" href="${YT.wa(B.whatsapp, "Merhaba, ")}" target="_blank" rel="noopener">WhatsApp</a>`,
    B.instagram && `<a class="btn btn-line" href="https://instagram.com/${encodeURIComponent(B.instagram)}" target="_blank" rel="noopener">Instagram</a>`,
  ].filter(Boolean).join("");
  const bring = SITE.copy.bring || [];
  $("#bring").hidden = !bring.length;
  $("#bring ul").innerHTML = bring.map(t => `<li>${esc(t)}</li>`).join("");
  if (SITE.legal) Object.assign($("#legal"), { hidden: false, textContent: SITE.legal });
}

function paintReasons() {
  $("#reasons-photo").innerHTML = photo(SITE.images.reasons);
  $("#reasons-list").innerHTML = items().filter(it => it.text).map(it => `
    <li><button type="button" data-reason="${esc(it.id)}"><b>${esc(it.name)}</b><span>${esc(it.text)}</span>${it.price != null ? `<strong>${YT.money(it.price)}</strong>` : ""}<i aria-hidden="true"></i></button></li>`).join("");
  $("#fees").textContent = items().every(it => it.price == null) ? SITE.copy.reasons.fees : "";
}

// Links to a hidden section would lead nowhere.
function pruneNav() {
  for (const a of $$(".top nav a")) a.hidden = !!$(a.getAttribute("href"))?.hidden;
}

// ---- calendar: the animal ----
function buildPetForm() {
  $("#pet-form").innerHTML = `<div class="id-sticky">
    <div class="portrait"><figure id="portrait"></figure>
      <label class="portrait-add"><input type="file" accept="image/*" id="k-photo"><span id="k-photo-label"></span></label></div>
    <div class="id-top">
      <div class="seg" role="group" aria-label="Türü">${species().map(s => `<button type="button" data-species="${s.id}">${esc(s.name)}</button>`).join("")}</div>
      <label class="field" for="k-name">Adı<input id="k-name" maxlength="24" autocomplete="off"></label>
    </div>
    <div class="id-age">
      <div id="k-birth-box"><label class="field" for="k-birth">Doğum tarihi<input id="k-birth" type="date" max="${today()}" aria-describedby="e-birth"></label></div>
      <p class="error" id="e-birth" role="alert"></p>
      <button type="button" class="link" id="k-unknown" data-unknown></button>
      <div id="k-ages-box"><div class="chips" id="k-ages" role="group" aria-label="Yaklaşık yaşı"></div>
        <p class="small">En yakın olanı seçin. Hekiminiz muayenede yaşını söyler.</p></div>
      <div id="k-last-box"><label class="field" for="k-last">Son aşısının tarihi<input id="k-last" type="date" max="${today()}" aria-describedby="k-last-help"></label>
        <p class="small" id="k-last-help">Bilmiyorsanız veya hiç aşı olmadıysa boş bırakın.</p></div>
    </div></div>`;
}

function paintPet() {
  const kind = calSpecies();
  const { adult } = currentPlan();
  for (const b of $$("#pet-form [data-species]")) b.setAttribute("aria-pressed", b.dataset.species === kind);
  const own = pet.photo && { src: pet.photo, alt: `${pet.name || "Hayvanınız"}, sizin eklediğiniz fotoğraf` };
  $("#portrait").innerHTML = photo(own || SITE.images.portraits[kind]);
  $("#k-photo-label").textContent = pet.photo ? "Fotoğrafı değiştirin" : "Fotoğrafını ekleyin";
  $("#k-birth-box").hidden = Boolean(pet.rough);
  $("#k-unknown").textContent = pet.rough ? "Doğum tarihini biliyorum" : "Doğum tarihini bilmiyorum";
  $("#k-ages-box").hidden = !pet.rough;
  paint($("#k-ages"), SITE.ages.map(a => chip("age", a.id, a.name, pet.rough === a.id)).join(""));
  $("#k-last-box").hidden = !adult;
  for (const id of ["#k-name", "#f-pet"]) if ($(id) !== document.activeElement) $(id).value = pet.name;
}

// A date typed into the calendar belongs to the animal shown there, also when "Diğer" was chosen in the form.
function setBirth(value) {
  const tooOld = value && daysBetween(value, today()) > 30 * 365;
  const error = value > today() ? "Doğum tarihi bugünden ileri bir gün olamaz." : tooOld ? "Bu tarihi kontrol edin, 30 yıldan eski görünüyor." : "";
  setError("birth", error);
  Object.assign(pet, { birth: error ? "" : value, rough: "", species: calSpecies() });
  pet.done.clear();
}

// A guessed age stands for a birth date in the middle of its range; "adult" has none.
function setAge(id) {
  const age = SITE.ages.find(a => a.id === id);
  Object.assign(pet, { rough: id, birth: age.weeks ? addDays(today(), -age.weeks * 7) : "", species: calSpecies() });
  pet.done.clear();
}

// Doses are given in order: ticking the second one means the first was given too.
function tickDose(key, on) {
  const [, id, n] = key.match(/^(.*)-(\d+)$/);
  const v = SITE.vaccines[calSpecies()].find(x => x.id === id);
  v.weeks.forEach((_, i) => { if (on && i <= n) pet.done.add(doseKey(v, i)); if (!on && i >= n) pet.done.delete(doseKey(v, i)); });
}

// ---- calendar: the dates ----
const dateBox = d => `<p class="date"><b>${Number(d.slice(8))}</b><span>${fmt(d, { month: "long" })}</span>${yearOf(d) && `<span>${yearOf(d)}</span>`}</p>`;
const gapText = days => (days < 7 ? `${days} gün` : days < 60 ? `${Math.round(days / 7)} hafta` : days < 330 ? `${Math.round(days / 30.4)} ay` : "1 yıl");
const gapRow = (from, to) => { const days = daysBetween(from, to); return days < 3 ? "" : `<li class="gap" aria-hidden="true"><i></i>${gapText(days)}</li>`; };

function pastRow(d, locked) {
  const key = doseKey(d.v, d.n);
  return `<li class="row past"><div class="when">${dateBox(d.date)}</div>
    <div class="what"><b>${esc(d.name)}</b><small>${d.done ? "Yapıldı" : "Günü geçti"}</small></div>
    <label class="tick"><input type="checkbox" data-done="${esc(key)}" ${d.done ? "checked" : ""} ${locked ? "disabled" : ""}><i></i><span class="vh">${esc(d.name)} yapıldı</span></label></li>`;
}

// What a vaccine is for is told once, at its first dose in the list.
const doseList = (visit, told) => `<ul>${visit.doses.map(d => {
  const why = d.repeat || told.has(d.v.id) ? "" : d.v.against;
  told.add(d.v.id);
  return `<li><b>${esc(d.name)}</b>${why ? `<small>${esc(why)}</small>` : ""}</li>`;
}).join("")}</ul>`;
const ageThen = (plan, date) => (plan.birth ? `${pet.rough ? "yaklaşık " : ""}${ageText(plan.birth, date)}` : "");

// The next visit answers the visitor's question, so it is the largest thing on the page.
function nextBlock(visit, plan, told) {
  const now = visit.date === today();
  const away = daysBetween(today(), visit.date);
  return `<li class="next"><p class="next-today"><b>Bugün</b> ${esc(fmt(today(), { day: "numeric", month: "long", weekday: "long" }))}</p>
    <div><p class="next-date">${now ? "Şimdi" : `${esc(dayMonth(visit.date))} <span>${esc(fmt(visit.date, { weekday: "long" }))}</span>`}</p>
      <p class="next-meta">${now ? (plan.adult && !pet.lastShot ? "Önce muayene, sonra aşı" : "Günü geldi veya geçti") : cap([inDays(away), ageThen(plan, visit.date)].filter(Boolean).join(", "))}</p></div>
    <div>${doseList(visit, told)}
      ${isExample() ? '<button type="button" class="btn btn-solid" data-to-birth>Doğum tarihini yazın</button>' : away > BOOK_AHEAD ? "" : `<button type="button" class="btn btn-solid" data-visit="0">${now ? "En yakın güne randevu alın" : "Bu güne randevu alın"}</button>`}</div></li>`;
}

function visitRow(visit, i, plan, told) {
  const far = daysBetween(today(), visit.date) > BOOK_AHEAD;
  return `<li class="row ${far ? "far" : ""}"><div class="when">${dateBox(visit.date)}</div>
    <div class="what">
      <p class="meta">${[cap(fmt(visit.date, { weekday: "long" })), ageThen(plan, visit.date)].filter(Boolean).join(", ")}</p>
      ${doseList(visit, told)}
      ${far || isExample() ? "" : `<button type="button" class="link" data-visit="${i}">Bu güne randevu alın</button>`}
    </div></li>`;
}

function planTitle(plan) {
  const name = pet.name || { kedi: "Kediniz", kopek: "Köpeğiniz" }[plan.kind] || "Hayvanınız";
  if (isExample()) return [`Örnek: ${SITE.copy.calendar.exampleWeeks} haftalık bir ${speciesName(plan.kind)}`, "Doğum tarihini yazdığınızda günler sizinkine göre değişir."];
  const next = plan.visits[0];
  const missed = plan.past.filter(d => !d.done).length;
  const head = plan.birth ? `${name} ${pet.rough ? "yaklaşık " : ""}${ageText(plan.birth, today())}` : `${name} için yetişkin takvimi`;
  const text = next.date === today()
    ? (missed ? `${missed} aşının günü geçmiş. Yapılanları işaretleyin, kalan günler yeniden hesaplanır.` : pet.lastShot ? "Yıllık aşısının günü gelmiş veya geçmiş." : plan.adult ? "Son aşı tarihi bilinmiyorsa muayeneyle başlanır. Kaç doz gerektiğini hekiminiz söyler." : "Bugün aşı günü.")
    : plan.adult ? "Tekrar günleri son aşı tarihine göre hesaplandı." : plan.past.length ? "Günü gelen aşıların hepsi yapılmış." : `İlk aşı gününe ${daysBetween(today(), next.date)} gün var.`;
  return [head, text];
}

function paintPlan() {
  const plan = currentPlan();
  const [title, text] = planTitle(plan);
  const told = new Set();
  const example = isExample();
  const rows = [];
  for (const d of plan.past) rows.push(pastRow(d, example));
  if (!example && plan.past.filter(d => !d.done).length > 2) rows.push('<li class="all"><button type="button" class="link" data-all-done>Hepsi yapıldı</button></li>');
  plan.visits.forEach((visit, i) => rows.push(i ? gapRow(plan.visits[i - 1].date, visit.date) + visitRow(visit, i, plan, told) : nextBlock(visit, plan, told)));
  const extra = SITE.vaccineExtras?.[plan.kind] || [];
  announce(isExample() ? "" : `${title}. ${text} Sıradaki aşı: ${plan.visits[0].date === today() ? "şimdi" : fullDay(plan.visits[0].date)}, ${visitText(plan.visits[0])}.`);
  $("#plan").innerHTML = `
    <div class="plan-head ${example ? "example" : ""}"><h3>${esc(title)}</h3><p>${esc(text)}</p></div>
    <ol class="rows">${rows.join("")}</ol>
    ${extra.length ? `<dl class="extras">${extra.map(x => `<div><dt>${esc(x.name)}</dt><dd>${esc(x.text)}</dd></div>`).join("")}</dl>` : ""}
    <div class="plan-foot">
      <p>${esc(SITE.copy.calendar.note)}${pet.rough && pet.birth ? " Yaş tahmini olduğu için günler de yaklaşıktır." : ""}</p>
      ${example ? "" : `<a class="btn btn-line" href="https://wa.me/?text=${encodeURIComponent(planMessage(plan))}" target="_blank" rel="noopener">Takvimi WhatsApp'ta saklayın</a>`}
    </div>`;
}

// Screen readers hear the result in one sentence instead of the whole re-rendered list.
const announce = text => { if ($("#plan-live").textContent !== text) $("#plan-live").textContent = text; };

const visitText = visit => visit.doses.map(d => d.name).join(" ve ");
const planMessage = plan => [
  `${pet.name || cap(speciesName(plan.kind))} için aşı takvimi`,
  ...plan.visits.map(v => `${v.date === today() ? "En yakın gün" : fullDay(v.date)}: ${visitText(v)}`),
  SITE.copy.calendar.note,
  `${B.name}, ${B.phone}`,
].join("\n");

// ---- booking ----
const STEP = 30;
const WINDOW = 7;
const PARTS = [["Sabah", 0, 720], ["Öğle", 720, 1020], ["Akşam", 1020, 1260], ["Gece", 1260, 1441]];
const minutes = () => chosenItem()?.minutes || STEP;
const wantedVets = () => (book.vet ? [book.vet] : vets().length ? vets().map(v => v.id) : [undefined]);
const vetName = id => vets().find(v => v.id === id)?.name || "";

// Slots of a day with the vets who are free then; with "Fark etmez" one free vet is enough.
function slotsOn(date) {
  const byVet = wantedVets().map(resource => YT.slots({ date, minutes: minutes(), step: STEP, resource }).map(s => ({ ...s, resource })));
  const now = date === today() ? new Date().getHours() * 60 + new Date().getMinutes() : -1;
  return byVet[0].map((s, i) => ({ time: s.time, free: byVet.filter(list => list[i].free).map(list => list[i].resource) })).filter(s => toMin(s.time) > now);
}
const hasRoom = date => slotsOn(date).some(s => s.free.length);
function firstDayFrom(date) {
  for (let i = 0; i < 60; i++) if (hasRoom(addDays(date, i))) return addDays(date, i);
  return date;
}
const showWindowOf = date => { book.window = Math.max(0, Math.floor(daysBetween(today(), date) / WINDOW)); };

// Until the visitor picks a day, the first one with room is offered.
function suggestDay() {
  if (!book.dayPicked) { book.date = firstDayFrom(today()); showWindowOf(book.date); }
}

const chip = (attr, id, label, on) => `<button type="button" class="chip" data-${attr}="${esc(id)}" aria-pressed="${on}">${esc(label)}</button>`;

// Rewrites a list of buttons without losing the keyboard focus on the one just pressed.
function paint(el, html) {
  const key = el.contains(document.activeElement) && Object.entries(document.activeElement.dataset)[0];
  el.innerHTML = html;
  if (key) $$(`[data-${key[0]}]`, el).find(x => x.dataset[key[0]] === key[1])?.focus({ preventScroll: true });
}

function paintBooking() {
  suggestDay();
  paint($("#b-species"), SITE.species.map(s => chip("kind", s.id, s.name, pet.species === s.id)).join(""));
  paint($("#b-items"), items().map(it => chip("item", it.id, it.name, book.item === it.id && !book.urgent)).join("")
    + (SITE.emergency ? chip("urgent", "1", SITE.emergency.label, book.urgent) : ""));
  const hint = SITE.species.find(s => s.id === pet.species)?.hint || "";
  $("#species-hint").hidden = !hint;
  $("#species-hint").textContent = hint;
  $("#urgent").hidden = !book.urgent;
  const state = openState();
  if (book.urgent) $("#urgent").innerHTML = `<p><b>${esc(SITE.emergency.title)}</b> ${esc(SITE.emergency.text)}</p>${state && !state.open ? `<p>Klinik şu an kapalı${esc(state.text)}.</p>` : ""}<a class="btn btn-solid" href="${telHref()}">${esc(B.phone)} numarasını arayın</a>`;
  for (const el of $$(".step-when, .step-contact, .slip-side")) el.hidden = book.urgent;
  if (!book.urgent) { paintWhen(); paintContact(); }
}

const patientText = () => [pet.name, SITE.vaccines[pet.species] && speciesName(pet.species)].filter(Boolean).join(", ");
const reasonText = () => (book.visit ? visitText(book.visit) : chosenItem()?.name || "");
const pickedText = () => [patientText(), reasonText()].filter(Boolean).map(t => `${cap(t)}.`).join(" ");

function paintWhen() {
  $("#picked").textContent = pickedText();
  paint($("#b-vets"), vets().length < 2 ? "" : `<p class="label" id="l-vet">${esc(SITE.panel.resourceLabel)}</p><div class="chips" role="group" aria-labelledby="l-vet">${chip("vet", "", "Fark etmez", !book.vet)}${vets().map(v => chip("vet", v.id, v.name, book.vet === v.id)).join("")}</div>`);
  const first = addDays(today(), book.window * WINDOW);
  const days = Array.from({ length: WINDOW }, (_, i) => addDays(first, i));
  paint($("#b-week"), `
    <div class="week-head"><button type="button" class="step-btn" data-move="-1" aria-label="Önceki 7 gün" ${book.window ? "" : "disabled"}>‹</button>
      <b aria-live="polite">${weekLabel(days[0], days.at(-1))}</b>
      <button type="button" class="step-btn" data-move="1" aria-label="Sonraki 7 gün">›</button></div>
    <div class="days">${days.map(dayButton).join("")}</div>`);
  paintTimes();
  $("#samples-note").hidden = !YT.list().some(r => r.sample);
  $("#hours-note").hidden = Boolean(SITE.hours);
}

const weekLabel = (a, b) => (a.slice(0, 7) === b.slice(0, 7) ? `${Number(a.slice(8))} – ${dayMonth(b)}` : `${dayMonth(a)} – ${dayMonth(b)}`);
function dayButton(d) {
  const slots = slotsOn(d);
  const note = !YT.hoursFor(d) ? "kapalı" : !slots.length ? "bitti" : slots.some(s => s.free.length) ? "" : "dolu";
  const label = d === today() ? "Bugün" : fmt(d, { weekday: "short" });
  return `<button type="button" class="day ${note}" data-day="${d}" aria-pressed="${d === book.date}" aria-label="${fmt(d)}${note && `, ${note}`}" ${note && "disabled"}><small>${label}</small><b>${Number(d.slice(8))}</b>${note && `<small>${note}</small>`}</button>`;
}

function paintTimes() {
  const slots = slotsOn(book.date);
  if (book.time && !slots.find(s => s.time === book.time)?.free.length) {
    book.notice = `${book.time} bu seçimle dolu, başka bir saat seçin.`;
    book.time = "";
  }
  const parts = PARTS.map(([name, a, b]) => ({ name, slots: slots.filter(s => toMin(s.time) >= a && toMin(s.time) < b) })).filter(p => p.slots.length);
  const free = p => p.slots.filter(s => s.free.length).length;
  const part = parts.find(p => p.name === book.part && free(p)) || parts.find(p => free(p)) || parts[0];
  setError("time", book.notice);
  paint($("#b-times"), !part ? `<p class="empty">Bu gün için uygun saat yok.</p>` : `
    <p class="day-title">${esc(cap(fullDay(book.date)))}</p>
    ${parts.length > 1 ? `<div class="parts" role="group" aria-label="Günün bölümü">${parts.map(p => `<button type="button" data-part="${p.name}" aria-pressed="${p === part}" ${free(p) ? "" : "disabled"}>${p.name}<small>${free(p) ? `${free(p)} boş` : "dolu"}</small></button>`).join("")}</div>` : ""}
    <div class="times" role="group" aria-label="Saat">${part.slots.map(s => `<button type="button" class="time" data-time="${s.time}" aria-pressed="${s.time === book.time}" ${s.free.length ? "" : `disabled aria-label="${s.time} dolu"`}>${s.time}</button>`).join("")}</div>`);
}

function paintContact() {
  $("#b-photo").innerHTML = book.photo
    ? `<img src="${book.photo}" alt="Eklediğiniz fotoğraf"><button type="button" class="link" data-drop-photo>Fotoğrafı kaldırın</button>`
    : `<label class="btn btn-line"><input type="file" accept="image/*" id="f-photo">Fotoğraf ekleyin</label><p class="small">${esc(SITE.copy.booking.photoHint)}</p>`;
  const rows = [["Hasta", cap(patientText() || speciesName(pet.species))], ["Geliş nedeni", reasonText()], ["Gün ve saat", book.time && `${cap(fullDay(book.date))} ${book.time}`],
    vets().length > 1 && [SITE.panel.resourceLabel, vetName(book.vet) || "Fark etmez"]].filter(Boolean);
  $("#side-rows").innerHTML = rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd${v ? "" : ' class="open-row"'}>${esc(v || "Seçilmedi")}</dd></div>`).join("");
  $("#sum").textContent = [pickedText(), book.time && `${cap(fullDay(book.date))} ${book.time}${book.vet ? `, ${vetName(book.vet)}` : ""}.`].filter(Boolean).join(" ");
}

function setError(id, text) {
  const el = $(`#e-${id}`);
  el.textContent = text;
  const input = $(`[aria-describedby="e-${id}"]`);
  if (input) input.setAttribute("aria-invalid", Boolean(text));
}

const errors = () => ({
  species: pet.species ? "" : "Türünü seçin.",
  pet: pet.name ? "" : "Adını yazın. Henüz adı yoksa \"yavru\" yazabilirsiniz.",
  item: chosenItem() ? "" : "Geliş nedenini seçin.",
  time: book.time ? "" : "Bir saat seçin.",
  name: $("#f-name").value.trim().length > 1 ? "" : "Adınızı yazın.",
  phone: /^905\d{9}$/.test(YT.digits($("#f-phone").value)) ? "" : "Numaranızı 05xx xxx xx xx şeklinde yazın.",
});

// The day the clinic should call again: the next visit of the plan, moved along when this one is booked later than planned.
function nextVisit(date) {
  if (isExample() || book.item !== SITE.vaccineItem) return null;
  const { visits } = currentPlan();
  const at = book.visit ? visits.findIndex(v => v.date === book.visit.date) : 0;
  const next = visits[at + 1];
  return next && { date: addDays(next.date, Math.max(0, daysBetween(visits[at].date, date))), text: visitText(next) };
}

function submit() {
  const found = errors();
  for (const [id, text] of Object.entries(found)) setError(id, text);
  const first = Object.keys(found).find(id => found[id]);
  if (first) {
    const input = $(`[aria-describedby="e-${first}"]`);
    if (input) input.focus();
    goTo($(`#e-${first}`).closest(".step"));
    return;
  }
  const slot = slotsOn(book.date).find(s => s.time === book.time);
  if (!slot?.free.length) { paintBooking(); goTo($("#step-when")); return; }
  const next = nextVisit(book.date);
  const rec = YT.add({
    name: $("#f-name").value.trim(), phone: $("#f-phone").value.trim(), note: $("#f-note").value.trim(),
    date: book.date, time: book.time, minutes: minutes(), items: [book.item],
    ...(slot.free[0] && { resource: slot.free[0] }),
    ...(next && { due: next.date }),
    summary: [
      ["Hasta", pet.name], ["Türü", cap(speciesName(pet.species))],
      pet.birth && ["Yaşı", `${pet.rough ? "yaklaşık " : ""}${ageText(pet.birth, today())}`],
      book.visit && ["Yapılacak aşı", visitText(book.visit)],
      next && ["Sonraki aşı", `${dayMonth(next.date)}, ${next.text}`],
      vets().length > 1 && !book.vet && ["Hekim tercihi", "Fark etmez"],
    ].filter(Boolean),
    photos: [pet.photo, book.photo].filter(Boolean),
  });
  showDone(rec);
}

const requestText = r => [
  `Merhaba, ${fullDay(r.date)} saat ${r.time} için randevu almak istiyorum.`,
  `Geliş nedeni: ${chosenItem().name}`,
  ...r.summary.filter(([k]) => k !== "Hekim tercihi").map(([k, v]) => `${k}: ${v}`),
  book.vet && `Hekim: ${vetName(book.vet)}`,
  r.note && `Not: ${r.note}`,
  `Ad: ${r.name}`,
  `Telefon: ${r.phone}`,
].filter(Boolean).join("\n");

function showDone(rec) {
  const rows = [["Geliş nedeni", chosenItem().name], ...rec.summary, book.vet && ["Hekim", vetName(book.vet)], ["Adınız", rec.name]].filter(Boolean);
  $("#done").innerHTML = `
    <div class="done-text">
      <h3 tabindex="-1">Randevu isteği hazır</h3>
      <p>Bu bir önizleme, istek ${esc(B.name)} işletmesine gönderilmedi. Site yayına alındığında istekler işletmenin paneline düşer ve oradan onaylanır.</p>
      <a class="btn btn-accent" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
      ${B.whatsapp ? `<a class="btn btn-line" href="${YT.wa(B.whatsapp, requestText(rec))}" target="_blank" rel="noopener">Aynı isteği WhatsApp'tan yazın</a>` : ""}
      <button type="button" class="link" data-again>Yeni bir randevu deneyin</button>
    </div>
    <div class="slip"><p>${esc(cap(fullDay(rec.date)))}<b>${rec.time}</b></p>
      <dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>`;
  $("#book").hidden = true;
  $("#booking-title").hidden = true;
  $("#done").hidden = false;
  goTo($("#randevu"));
  $("#done h3").focus({ preventScroll: true });
}

function startOver() {
  Object.assign(book, { item: "", urgent: false, vet: "", dayPicked: false, time: "", part: "", visit: null, photo: "", notice: "" });
  $("#f-note").value = "";
  $("#book").hidden = false;
  $("#booking-title").hidden = false;
  $("#done").hidden = true;
  paintBooking();
  goTo($("#randevu"));
}

// ---- moving around ----
const goTo = el => el.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });

function bookVisit(i) {
  const visit = currentPlan().visits[i];
  const day = firstDayFrom(visit.date);
  pet.species ||= calSpecies();
  Object.assign(book, { item: SITE.vaccineItem, urgent: false, visit, date: day, dayPicked: true, time: "", part: "" });
  book.notice = day !== visit.date && visit.date !== today() ? `${cap(dayMonth(visit.date))} günü yer yok, en yakın uygun gün seçildi.` : "";
  showWindowOf(day);
  openBooking($("#step-when"));
}

function openBooking(target) {
  $("#book").hidden = false;
  $("#booking-title").hidden = false;
  $("#done").hidden = true;
  paintPet();
  paintBooking();
  goTo(target);
}

// The form has its own button, so the fixed bar steps aside while the booking section is on screen.
function watchBar() {
  $("#bar").innerHTML = `<a class="btn btn-accent" href="#randevu">Randevu alın</a>${B.whatsapp ? `<a class="btn btn-line" href="${YT.wa(B.whatsapp, "Merhaba, ")}" target="_blank" rel="noopener">WhatsApp</a>` : `<a class="btn btn-line" href="${telHref()}">Arayın</a>`}`;
  new IntersectionObserver(([e]) => $("#bar").classList.toggle("away", e.isIntersecting), { rootMargin: "0px 0px -25% 0px" }).observe($("#randevu"));
}

const paintCalendar = () => { paintPet(); paintPlan(); };
// A visit was calculated for the animal as it was entered then, so any change to the animal drops it from the booking.
const petChanged = () => { book.visit = null; paintCalendar(); paintBooking(); };
const chooseSpecies = id => {
  if (id === pet.species) return;
  if (id !== calSpecies()) pet.done.clear();
  // The calendar data belongs to a cat or dog, another animal starts without it.
  if (!SITE.vaccines[id]) { Object.assign(pet, { birth: "", rough: "", lastShot: "" }); for (const el of $$("#k-birth, #k-last")) el.value = ""; }
  pet.species = id;
  book.visit = null;
};

const CLICK = {
  start: id => { chooseSpecies(id); paintCalendar(); paintBooking(); goTo($("#takvim")); },
  species: id => { chooseSpecies(id); paintCalendar(); paintBooking(); },
  kind: id => { chooseSpecies(id); setError("species", ""); paintCalendar(); paintBooking(); },
  unknown: () => { Object.assign(pet, { birth: "", rough: pet.rough ? "" : SITE.ages[0].id }); $("#k-birth").value = ""; setError("birth", ""); if (pet.rough) setAge(pet.rough); petChanged(); },
  age: id => { setAge(id); petChanged(); },
  toBirth: () => { const input = $("#k-birth"); goTo($("#pet-form")); input.focus({ preventScroll: true }); },
  allDone: () => { for (const d of currentPlan().past) pet.done.add(doseKey(d.v, d.n)); petChanged(); },
  visit: i => bookVisit(Number(i)),
  reason: id => { Object.assign(book, { item: id, urgent: false, visit: null, notice: "" }); openBooking($("#randevu")); },
  item: id => { Object.assign(book, { item: id, urgent: false, visit: id === SITE.vaccineItem ? book.visit : null, notice: "" }); setError("item", ""); paintBooking(); },
  urgent: () => { Object.assign(book, { urgent: !book.urgent, item: "", visit: null }); setError("item", ""); paintBooking(); },
  vet: id => { Object.assign(book, { vet: id, notice: "" }); paintBooking(); },
  move: n => { book.window = Math.max(0, book.window + Number(n)); paintWhen(); },
  day: d => { Object.assign(book, { date: d, dayPicked: true, time: "", notice: "" }); paintBooking(); },
  part: p => { book.part = p; book.notice = ""; paintTimes(); },
  time: t => { Object.assign(book, { time: t, notice: "" }); paintBooking(); },
  dropPhoto: () => { book.photo = ""; paintContact(); },
  again: () => startOver(),
};
document.addEventListener("click", e => {
  const el = e.target.closest("button");
  for (const [key, fn] of Object.entries(CLICK)) if (el && key in el.dataset) return fn(el.dataset[key]);
});

const readPhoto = async (input, target, repaint) => {
  if (!input.files[0]) return;
  try { target.photo = await YT.photo(input.files[0]); setError("photo", ""); }
  catch { setError(input.id === "k-photo" ? "birth" : "photo", "Bu dosya açılamadı. JPG veya PNG bir fotoğraf seçin."); }
  repaint();
};
document.addEventListener("change", e => {
  const { id, dataset } = e.target;
  if (dataset.done) { tickDose(dataset.done, e.target.checked); petChanged(); $(`[data-done="${CSS.escape(dataset.done)}"]`)?.focus({ preventScroll: true }); }
  if (id === "k-birth") { setBirth(e.target.value); petChanged(); }
  if (id === "k-last") { pet.lastShot = e.target.value <= today() ? e.target.value : ""; petChanged(); }
  if (id === "k-photo") readPhoto(e.target, pet, paintPet);
  if (id === "f-photo") readPhoto(e.target, book, paintContact);
});
document.addEventListener("input", e => {
  if (["k-name", "f-pet"].includes(e.target.id)) {
    pet.name = e.target.value.trim();
    if (pet.name) setError("pet", "");
    paintPet(); paintPlan(); paintBooking();
  }
  if (["f-name", "f-phone"].includes(e.target.id)) { const key = e.target.id.slice(2); if ($(`#e-${key}`).textContent) setError(key, errors()[key]); }
});
document.addEventListener("submit", e => { e.preventDefault(); if (e.target.id === "book") submit(); });
addEventListener("yt:change", () => { paintReasons(); if (!$("#book").hidden) paintBooking(); });

// ---- start ----
fillTexts();
fillHero();
buildPetForm();
paintCalendar();
paintReasons();
paintBooking();
fillReviews();
fillPlace();
pruneNav();
watchBar();
