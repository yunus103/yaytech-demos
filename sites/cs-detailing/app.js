const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const { esc, addDays, today, fmt, money } = YT;
const B = SITE.business;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

// ---- vehicle silhouettes, all on the same ground line and scale so the size difference is real ----
const SHAPES = {
  kucuk: '<path fill-rule="evenodd" d="M21 45C19 45 18 43 18 41L18 31C18 28 19 26 21 24L28 13C30 10 33 9 37 9L68 9C74 9 78 11 82 14L94 24C107 25 117 28 121 31C124 33 125 36 125 40C125 43 124 45 121 45L117.500 45A12.500 12.500 0 0 0 92.500 45L55.500 45A12.500 12.500 0 0 0 30.500 45ZM32 23L37 15C38 14 39 13.500 41 13.500L54 13.500L54 24L33 24C32 24 31.500 23.700 32 23ZM58 13.500L68 13.500C72 13.500 75 15 78 17L87 24L58 24Z"/><circle cx="43" cy="45" r="9.500"/><circle cx="105" cy="45" r="9.500"/>',
  sedan: '<path fill-rule="evenodd" d="M8 45C5.500 45 4 43.500 4 41L4 31C4 28 5.500 26 9 25.300L32 23.500L46 14.500C50 12 54 11 60 11L79 11C85 11 90 12.500 95 15.500L109 24C125 25 138 27.500 144 30.500C148 32.500 149.500 35.500 149.500 40C149.500 43.500 148.500 45 145 45L138.500 45A12.500 12.500 0 0 0 113.500 45L47.500 45A12.500 12.500 0 0 0 22.500 45ZM42 23.500L50 18C53 16 56 15.500 60 15.500L68 15.500L68 24.500L42.500 24.500C41.300 24.500 41 24.200 42 23.500ZM72 15.500L79 15.500C84 15.500 88 16.700 92 19L101 24.500L72 24.500Z"/><circle cx="35" cy="45" r="9.500"/><circle cx="126" cy="45" r="9.500"/>',
  suv: '<path fill-rule="evenodd" d="M10 44C7.500 44 6 42.500 6 40L6 27C6 24 7 22 8.500 20L15 9C16.500 6.500 19 5 23 5L79 5C85 5 89 6.500 93 9.500L107 20C122 21 134 23 139 26C143 28.500 144 31.500 144 37C144 42 143 44 139 44L135 44A14 14 0 0 0 107 44L50 44A14 14 0 0 0 22 44ZM18 19L22.500 11.500C23.300 10.200 24.300 9.500 26 9.500L43 9.500L43 20.500L19 20.500C17.800 20.500 17.500 20 18 19ZM47 9.500L68 9.500L68 20.500L47 20.500ZM72 9.500L79 9.500C83 9.500 86 10.500 89 12.700L99 20.500L72 20.500Z"/><circle cx="36" cy="43.500" r="11"/><circle cx="121" cy="43.500" r="11"/>',
  ticari: '<path fill-rule="evenodd" d="M9 45C6.500 45 5 43.500 5 41L5 6C5 3 6.500 1.500 9.500 1.500L95 1.500C102 1.500 107 3.500 111 8L125 23.500C137 25 145 27 148 29.500C151 32 152 35 152 40C152 43.500 151 45 147.500 45L143 45A12.500 12.500 0 0 0 118 45L49.500 45A12.500 12.500 0 0 0 24.500 45ZM86 7L95 7C99.500 7 103 8.300 106 11.500L116 23L86 23Z"/><circle cx="37" cy="45" r="9.500"/><circle cx="130.500" cy="45" r="9.500"/>',
};
const silhouette = id => SHAPES[id] ? `<svg viewBox="0 0 156 56" fill="currentColor" aria-hidden="true">${SHAPES[id]}</svg>` : "";
const CHECK = '<svg class="yes" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.500 8.500l3.700 3.700L13.500 4" fill="none" stroke="currentColor" stroke-width="2.400"/></svg><span class="vh">Var</span>';

// ---- state shared by the comparison and the booking form ----
const state = { cls: "", item: "", date: "", time: "", photos: [], weeks: 5, step: "car" };
const items = () => YT.items();
const itemById = id => items().find(it => it.id === id);
const viewed = () => itemById(state.item) || items()[0];
const className = () => SITE.classes.find(c => c.id === state.cls)?.name || "";

// With item.extra the class has its own price; otherwise only the starting price is known.
function priceText(it) {
  if (it.price == null) return "";
  const extra = it.extra?.[state.cls];
  return extra == null ? `${money(it.price)}'den başlayan fiyatla` : money(it.price + extra);
}

// ---- static content ----
function fillTexts() {
  for (const el of $$("[data-text]")) {
    el.textContent = el.dataset.text.split(".").reduce((o, k) => o?.[k], SITE)?.replace(" / ", "\u00a0/\u00a0") ?? "";
  }
  $("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.shortName || B.name);
  for (const a of $$("[data-tel]")) a.href = `tel:+${YT.digits(B.phone) || B.phone.replace(/\D/g, "")}`;
  $("[data-maps]").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`;
  if (B.instagram) Object.assign($("[data-ig]"), { hidden: false, href: `https://instagram.com/${encodeURIComponent(B.instagram)}` });
}

const photo = ({ src, alt, sample }, attrs = 'loading="lazy"') =>
  `<img src="${esc(src)}" alt="${esc(alt)}" ${attrs}>${sample ? '<span class="sample">Örnek görsel</span>' : ""}`;

function fillProcess() {
  const list = SITE.process || [];
  $("#islem").hidden = !list.length;
  $("#strip").innerHTML = list.map(p => `
    <figure><div class="shot">${photo(p.image, 'loading="lazy" width="1200" height="900"')}</div>
      <figcaption><b>${esc(p.title)}</b> ${esc(p.text)}</figcaption></figure>`).join("");
}

function fillReviews() {
  const reviews = SITE.reviews || [];
  $("#yorumlar").hidden = !reviews.length;
  $("#rating").textContent = B.rating && B.reviewCount ? `Google'da ${B.reviewCount} değerlendirme, ortalama ${String(B.rating).replace(".", ",")}.` : "";
  $("#quotes").innerHTML = reviews.map(r => `<blockquote><p>${esc(r.text)}</p><cite>${esc(r.who)}</cite></blockquote>`).join("");
}

function fillPlace() {
  const place = SITE.images.place;
  if (place) Object.assign($("#place"), { hidden: false, innerHTML: photo(place, 'loading="lazy" width="1600" height="900"') });
  $("#adres h2").textContent = SITE.hoursText ? "Adres ve çalışma saatleri" : "Adres";
  $("#hours").textContent = [SITE.hoursText, openNow()].filter(Boolean).map(t => `${t}.`).join(" ");
}

const clock = h => YT.toTime(Math.round(h * 60));
function openNow() {
  const span = Array.isArray(SITE.hours) && SITE.hours[(new Date().getDay() + 6) % 7];
  if (!span) return "";
  const now = new Date().getHours() + new Date().getMinutes() / 60;
  return now >= span[0] && now < span[1] ? `Şu an açık. Bugün kapanış ${clock(span[1])}` : "";
}

// Links to a hidden section would lead nowhere.
function pruneNav() {
  for (const a of $$(".top nav a")) a.hidden = !!$(a.getAttribute("href"))?.hidden;
}

// ---- before/after paint slider ----
// The strip is a damped spring: it trails the finger slightly and never overshoots, so it feels like a heavy lamp on a rail.
function initPaint() {
  const frame = $(".paint-frame"), range = $("#paint-range"), { before, after } = SITE.images;
  Object.assign($(".paint-after"), { src: after.src, alt: after.alt });
  $(".paint .sample").hidden = !after.sample;
  if (!before) { frame.classList.add("single"); return; }
  Object.assign($(".paint-before"), { src: before.src, alt: before.alt });

  let x = 50, v = 0, target = 50, stiffness = 420, last = 0, raf = 0, onRest = null;
  const paint = () => {
    frame.style.setProperty("--x", `${x.toFixed(2)}%`);
    frame.classList.toggle("no-before", x < 14);
    frame.classList.toggle("no-after", x > 86);
  };
  const tick = now => {
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    v += ((target - x) * stiffness - v * 2 * Math.sqrt(stiffness)) * dt;
    x += v * dt;
    // A queued movement takes over a little early, so the sweep turns around without a dead stop.
    const near = onRest ? 2 : 0.1;
    if (Math.abs(target - x) < near && Math.abs(v) < near * 10) {
      if (!onRest) { x = target; v = 0; raf = 0; paint(); return; }
      const next = onRest; onRest = null; next();
    }
    paint();
    raf = requestAnimationFrame(tick);
  };
  const go = (to, k = 420, then = null) => {
    target = to; stiffness = k; onRest = then;
    range.value = Math.round(to);
    range.setAttribute("aria-valuetext", `Görüntünün yüzde ${Math.round(100 - to)} kadarı işlem sonrası`);
    if (reduceMotion.matches) { x = to; paint(); return; }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };

  const follow = e => {
    const r = frame.getBoundingClientRect();
    frame.classList.remove("sweeping");
    go(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };
  frame.addEventListener("pointerdown", e => { frame.setPointerCapture(e.pointerId); follow(e); });
  frame.addEventListener("pointermove", e => { if (frame.hasPointerCapture(e.pointerId)) follow(e); });
  range.addEventListener("input", () => { frame.classList.remove("sweeping"); go(Number(range.value), 160); });

  const sweep = () => {
    if (reduceMotion.matches || scrollY > innerHeight / 2) return;
    x = 100; paint();
    frame.classList.add("sweeping");
    go(7, 9, () => go(50, 26, () => frame.classList.remove("sweeping")));
  };
  Promise.all([$(".paint-before"), $(".paint-after")].map(img => img.decode())).then(sweep, () => frame.classList.add("single"));
}

// ---- comparison ----
function drawClasses() {
  for (const box of $$("[data-classes]")) {
    const name = `cls-${box.dataset.classes}`;
    $$("label", box).forEach(l => l.remove());
    box.insertAdjacentHTML("beforeend", SITE.classes.map(c => `
      <label><input type="radio" name="${name}" value="${esc(c.id)}" ${c.id === state.cls ? "checked" : ""}>${silhouette(c.id)}<span>${esc(c.name)}</span></label>`).join(""));
  }
}

// Above the table the class only matters when it changes the prices in it; the form asks for it anyway.
const priceByClass = () => items().some(it => it.price != null && Object.values(it.extra || {}).some(Boolean));

function drawTable() {
  const list = items();
  $('[data-classes="packs"]').hidden = !priceByClass();
  $("#packs-help").textContent = priceByClass()
    ? "Fiyat araç sınıfına göre değişir. Önce sınıfı, sonra paketi seçin."
    : "Hangi araca uygun olduğunu ve en yakın boş randevuyu görmek için bir paket seçin.";
  const works = [...new Set(list.flatMap(it => it.includes))];
  const row = (label, cell, cls = "") => `<tr class="${cls}"><th scope="row">${label}</th>${list.map(it => `<td data-col="${it.id}">${cell(it)}</td>`).join("")}</tr>`;
  $("#pack-table").style.setProperty("--cols", list.length);
  $("#pack-table").innerHTML = `
    <thead><tr><td></td>${list.map(it => `<th scope="col" data-col="${it.id}"><button type="button" data-pack="${it.id}">${esc(it.short || it.name)}</button></th>`).join("")}</tr></thead>
    <tbody>
      ${row("Teslim (örnek)", () => "Aynı gün", "strong")}
      ${list.some(it => it.price != null) ? row("Başlangıç fiyatı, TL", it => it.price == null ? "" : (it.price + (it.extra?.[state.cls] || 0)).toLocaleString("tr-TR"), "strong") : ""}
      ${works.map(w => row(esc(w), it => it.includes.includes(w) ? CHECK : '<span class="vh">Yok</span>')).join("")}
    </tbody>`;
  markColumn();
}

function markColumn() {
  const id = viewed()?.id;
  for (const el of $$("[data-col]")) el.classList.toggle("on", el.dataset.col === id);
  for (const b of $$("[data-pack]")) b.setAttribute("aria-pressed", b.dataset.pack === id);
}

function drawPick() {
  const it = viewed();
  if (!it) return;
  const price = priceText(it), first = firstFree(it.days), story = SITE.highlight;
  $("#pick").innerHTML = `
    <h3>${esc(it.name)}</h3>
    <p>${esc(it.suits)}</p>
    <p>Teslim saati araç bırakılırken netleşir.${first ? ` En yakın boş randevu ${dateText(first)}, saat\u00a0${hoursOf(first).find(h => h.free).time}.` : ""}</p>
    ${price ? `<p class="price">${price}</p>` : ""}
    <a class="btn" href="#randevu" data-start="${it.id}">Bu paket için randevu alın</a>
    ${story && (!story.item || story.item === it.id) ? `<p class="stay"><b>${esc(story.title)}</b> ${esc(story.text)}</p>` : ""}`;
}

function drawPriceNote() {
  const known = items().some(it => it.price != null);
  $("#price-note").innerHTML = "Teslim süresi ve paket içerikleri örnektir. " + (known
    ? "Kesin fiyat, araç görüldükten sonra netleşir."
    : `Fiyat aracın sınıfına ve durumuna göre değişir. <a data-wa target="_blank" rel="noopener">Fiyat için WhatsApp'tan yazın</a>`);
}

// ---- how long the car stays ----
// Work only advances on open days, so a closed day in between moves the pick-up day; the car still takes a place on it.
// Every job is finished the same day, so a booking takes one drop-off hour instead of a place for whole days.
// The last three hours before closing are not offered: the car has to be ready the same evening.
const hoursOf = date => YT.slots({ date, minutes: 60, step: 60 }).filter(({ time }) => YT.toMin(time) <= (YT.hoursFor(date)[1] - 3) * 60);
const dayInfo = new Map(); // cleared whenever the store changes
function info(date) {
  if (!dayInfo.has(date)) {
    dayInfo.set(date, { open: !!YT.hoursFor(date) && !YT.overlapping({ date }).some(r => r.blocked), full: !hoursOf(date).some(h => h.free) });
  }
  return dayInfo.get(date);
}
function stayFrom(date, days) {
  const all = [date];
  for (let left = days - 1, guard = 0; left > 0 && guard < 60; guard++) {
    const next = addDays(all.at(-1), 1);
    all.push(next);
    if (info(next).open) left--;
  }
  return { end: all.at(-1), days: all, closed: all.filter(d => !info(d).open) };
}
// Checked per day: YT.isFree on a whole range would count jobs that never overlap each other as one crowd.
const canStart = (date, days) => date > today() && info(date).open && stayFrom(date, days).days.every(d => !info(d).full);

function firstFree(days) {
  for (let d = addDays(today(), 1), i = 0; i < 90; d = addDays(d, 1), i++) if (canStart(d, days)) return d;
  return "";
}
// "28 Aralık Pazartesi" kept on one line.
const dateText = d => fmt(d).replace(/ /g, "\u00a0");

const stayText = (date, time) => ({ main: `Randevunuz ${dateText(date)}, saat\u00a0${time}.`, extra: "Teslim saatini randevuyu onaylarken yazarız." });

function drawTimes() {
  $("#times").hidden = !state.date;
  $("#times").innerHTML = state.date ? `<legend>${fmt(state.date)} için saat seçin</legend>${hoursOf(state.date).map(({ time, free }) => free
    ? `<button type="button" data-time="${time}" aria-pressed="${time === state.time}">${time}</button>`
    : `<span>${time}<small>dolu</small></span>`).join("")}` : "";
}

// ---- calendar: rolling weeks from this Monday ----
function drawCalendar() {
  const it = itemById(state.item);
  if (!it) return;
  const monday = addDays(today(), -((YT.parse(today()).getDay() + 6) % 7));
  const days = Array.from({ length: state.weeks * 7 }, (_, i) => addDays(monday, i));
  const months = [...new Set(days.filter(d => d >= today()).map(d => fmt(d, { month: "long", year: "numeric" })))];
  // Room on the day itself, but the job would run into a full day later on.
  const tooShort = d => d > today() && info(d).open && !info(d).full && !canStart(d, it.days);
  const cell = d => {
    const { open, full } = info(d), free = canStart(d, it.days), past = d < today();
    const tag = d === today() ? "bugün" : past ? "" : !open ? "kapalı" : full ? "dolu" : "";
    const number = d.endsWith("-01") ? `<b class="month">${fmt(d, { day: "numeric", month: "short" })}</b>` : `<b>${Number(d.slice(8))}</b>`;
    const text = `${number}<small data-tag="${tag}">${tag}</small>`;
    return free
      ? `<button type="button" data-date="${d}" aria-label="${fmt(d)}, müsait">${text}</button>`
      : `<span data-date="${d}" class="${past ? "past" : "off"}">${text}</span>`;
  };
  $("#day-help").innerHTML = `Önce günü, sonra saati seçin. Bugün getirmek isterseniz <a href="${$("[data-tel]").href}">arayın</a>.`;
  $("#cal").innerHTML = `
    <p class="cal-months">${months.join(", ")}</p>
    <div class="cal-grid"><i>Pzt</i><i>Sal</i><i>Çar</i><i>Per</i><i>Cum</i><i>Cmt</i><i>Paz</i>${days.map(cell).join("")}</div>
    ${days.some(tooShort) ? `<p class="cal-key">Gri günlerde yer var, ancak ${it.days} iş günlük işlem dolu bir güne denk geliyor.</p>` : ""}
    ${state.weeks < 17 ? '<button type="button" class="more" data-more>Sonraki haftaları göster</button>' : ""}`;
  markStay();
}

// One bar across the calendar for a whole stay: "in" is the chosen one (filled), "peek" the one under the mouse (outline only).
function markBar(name, date) {
  const it = itemById(state.item);
  const stay = date && it ? stayFrom(date, it.days) : null;
  for (const el of $$("#cal [data-date]")) {
    const d = el.dataset.date, inside = !!stay && stay.days.includes(d);
    el.classList.toggle(name, inside);
    el.classList.toggle(`${name}-first`, inside && d === date);
    el.classList.toggle(`${name}-last`, inside && d === stay.end);
  }
}

function markStay() {
  markBar("peek", "");
  markBar("in", state.date);
  for (const el of $$("#cal [data-date]")) {
    const small = $("small", el), has = c => el.classList.contains(c);
    small.textContent = has("in-first") ? "seçildi" : has("in-last") ? "alın" : small.dataset.tag;
    if (el.matches("button")) el.setAttribute("aria-pressed", has("in-first"));
  }
}

function drawStay() {
  const it = itemById(state.item);
  const text = state.date && state.time && it ? stayText(state.date, state.time) : null;
  const html = text ? `<b>${text.main}</b>${text.extra ? ` ${text.extra}` : ""}` : "";
  $("#stay").innerHTML = html;
  $("#stay-again").innerHTML = html;
}

// ---- booking form ----
const form = $("#form");
const STEPS = ["car", "pack", "day", "contact"];
const field = name => form.elements[name].value.trim();
const carText = () => [className(), field("model"), field("plate")].filter(Boolean).join(", ");

function setError(id, message, input) {
  $(`#err-${id}`).textContent = message;
  if (input) message ? input.setAttribute("aria-invalid", "true") : input.removeAttribute("aria-invalid");
  return !message;
}

// Each check shows its own message and returns the element to focus, or null when the step is complete.
const CHECKS = {
  car() {
    const cls = setError("cls", state.cls ? "" : "Araç sınıfını seçin.");
    const model = setError("model", field("model") ? "" : "Aracın marka ve modelini yazın.", form.elements.model);
    return !cls ? $("input", $('[data-classes="form"]')) : !model ? form.elements.model : null;
  },
  pack: () => setError("item", itemById(state.item) ? "" : "Bir paket seçin.") ? null : $("input", $("#pack-list")),
  day: () => setError("date", !state.date ? "Aracı getireceğiniz günü seçin." : !state.time ? "Randevu saatini seçin." : "") ? null : $(state.date ? "#times button" : "#cal button"),
  contact() {
    const name = setError("name", field("name").length > 1 ? "" : "Adınızı ve soyadınızı yazın.", form.elements.name);
    const phone = setError("phone", /^905\d{9}$/.test(YT.digits(field("phone"))) ? "" : "05 ile başlayan 11 haneli cep telefonu numaranızı yazın.", form.elements.phone);
    return !name ? form.elements.name : !phone ? form.elements.phone : null;
  },
};
const COMPLETE = {
  car: () => !!state.cls && !!field("model"),
  pack: () => !!itemById(state.item),
  day: () => !!state.date && !!state.time,
  contact: () => false,
};
const VALUE = {
  car: () => carText(),
  pack: () => { const it = itemById(state.item); return it ? [it.name, priceText(it)].filter(Boolean).join(", ") : ""; },
  day: () => state.time ? `${fmt(state.date)}, saat ${state.time}` : "",
  contact: () => "",
};

function drawSteps() {
  for (const el of $$(".step")) {
    const id = el.dataset.step, open = id === state.step, value = VALUE[id]();
    el.classList.toggle("open", open);
    $(".step-body", el).hidden = !open;
    $(".step-head p", el).textContent = open ? "" : value;
    const edit = $("[data-edit]", el);
    if (edit) edit.hidden = open || !COMPLETE[id]();
  }
}

function openStep(id, { focus = true } = {}) {
  state.step = id;
  drawSteps();
  const step = $(`[data-step="${id}"]`);
  if (!focus) return;
  $("h3", step).focus({ preventScroll: true });
  // Right below the sticky header, so nothing of the previous step is left cut in half; 1 px tucks the step's own top line under it.
  scrollBy({ top: step.getBoundingClientRect().top - $(".top").offsetHeight + 1, behavior: reduceMotion.matches ? "auto" : "smooth" });
}
const nextStep = () => STEPS.find(id => !COMPLETE[id]());

function drawPackList() {
  $$("label", $("#pack-list")).forEach(l => l.remove());
  $("#pack-list").insertAdjacentHTML("beforeend", items().map(it => `
    <label><input type="radio" name="pack" value="${it.id}" ${it.id === state.item ? "checked" : ""}>
      <span><b>${esc(it.name)}</b><small>${[priceText(it)].filter(Boolean).join(", ")}</small></span></label>`).join(""));
}

function chooseClass(id) {
  state.cls = id;
  for (const r of $$("[data-classes] input")) r.checked = r.value === id;
  setError("cls", "");
  drawTable(); drawPick(); drawPackList(); drawSteps(); drawWhatsapp();
}

function choosePack(id) {
  state.item = id;
  if (state.date && !canStart(state.date, itemById(id).days)) {
    state.date = "";
    setError("date", "Seçtiğiniz gün bu paket için uygun değil. Başka bir gün seçin.");
  }
  for (const r of $$("#pack-list input")) r.checked = r.value === id;
  setError("item", "");
  markColumn(); drawPick(); drawCalendar(); drawStay(); drawSteps(); drawWhatsapp();
}

function chooseDate(date) {
  state.date = date;
  if (!hoursOf(date).some(h => h.free && h.time === state.time)) state.time = "";
  setError("date", "");
  markStay();
  drawTimes();
  drawStay();
}

function chooseTime(time) {
  state.time = time;
  setError("date", "");
  drawTimes();
  $(`#times [data-time="${time}"]`).focus({ preventScroll: true });
  drawStay();
}

// Turkish plates read "34 ABC 123"; anything that does not match is left as typed.
function formatPlate(input) {
  const m = input.value.toUpperCase().replace(/\s/g, "").match(/^(\d{2})([A-Z]{1,3})(\d{2,5})$/);
  input.value = m ? m.slice(1).join(" ") : input.value.toUpperCase();
}

function drawPhotos() {
  $("#photos").innerHTML = state.photos.map((src, i) => `<div><img src="${src}" alt="Eklediğiniz fotoğraf ${i + 1}"><button type="button" data-drop="${i}">Kaldır</button></div>`).join("");
  $("#add-photo").hidden = state.photos.length >= 3;
}

async function addPhotos(input) {
  setError("photo", "");
  for (const file of [...input.files].slice(0, 3 - state.photos.length)) {
    try { state.photos.push(await YT.photo(file)); } catch { setError("photo", "Bu fotoğraf açılamadı. Başka bir fotoğraf deneyin."); }
  }
  input.value = "";
  drawPhotos();
}

function submit() {
  refreshStore(); // the page may have been open since yesterday
  if (!COMPLETE.day()) return openStep("day");
  const it = itemById(state.item);
  state.sent = true;
  const rec = YT.add({
    name: field("name"), phone: field("phone"), note: field("note"), items: [it.id], date: state.date, time: state.time, minutes: 60,
    summary: [["Araç", [className(), field("model")].join(", ")], field("plate") && ["Plaka", field("plate")]].filter(Boolean),
    ...(state.photos.length && { photos: state.photos }),
  });
  drawDone(rec, it);
}

function requestText(rec, it) {
  return [
    `Merhaba, ${it.name} için randevu almak istiyorum.`,
    `Araç: ${carText()}`,
    `Randevu: ${fmt(rec.date)}, saat ${rec.time}`,
    `Ad soyad: ${rec.name}`,
    rec.note && `Not: ${rec.note}`,
  ].filter(Boolean).join("\n");
}

function drawDone(rec, it) {
  const { main, extra } = stayText(rec.date, rec.time);
  form.hidden = true;
  $("#done").hidden = false;
  $("#done").innerHTML = `
    <h3 tabindex="-1">Bu bir önizleme, talebiniz işletmeye gönderilmedi</h3>
    <p class="stay"><b>${main}</b> ${extra}</p>
    <dl><div><dt>Araç</dt><dd>${esc(carText())}</dd></div><div><dt>Paket</dt><dd>${esc(it.name)}</dd></div><div><dt>Ad soyad</dt><dd>${esc(rec.name)}</dd></div></dl>
    <p>Site yayına alındığında talep işletmenin paneline düşer. Panelde randevu onaylanır, müşteriye hazır mesaj gönderilir.</p>
    <a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
    <a class="btn line" href="${YT.wa(B.whatsapp, requestText(rec, it))}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan yazın</a>
    <button type="button" class="more" data-again>Yeni talep oluşturun</button>`;
  const title = $("#done h3");
  title.focus({ preventScroll: true });
  $("#done").scrollIntoView({ block: "start", behavior: reduceMotion.matches ? "auto" : "smooth" });
}

function restart() {
  Object.assign(state, { sent: false, date: "", time: "", photos: [] });
  $("#done").hidden = true;
  form.hidden = false;
  drawPhotos(); drawCalendar(); drawTimes(); drawStay();
  openStep(nextStep());
}

// ---- WhatsApp links carry what is chosen so far ----
function drawWhatsapp() {
  const it = itemById(state.item);
  const text = `Merhaba, ${it ? it.name : "paketleriniz"} hakkında bilgi almak istiyorum.${className() ? ` Araç sınıfı: ${className()}.` : ""}`;
  for (const a of $$("[data-wa]")) a.href = YT.wa(B.whatsapp, text);
}

// The bar would repeat the form's own button, so it steps aside while the form is on screen.
function initBar() {
  new IntersectionObserver(([e]) => $("#bar").classList.toggle("away", e.isIntersecting), { rootMargin: "-35% 0px -20% 0px" }).observe($("#randevu"));
}

function refreshStore() {
  if (state.sent) return;
  dayInfo.clear();
  if (state.item && !itemById(state.item)) { state.item = ""; state.date = ""; }
  if (state.time && !(canStart(state.date, 1) && hoursOf(state.date).some(h => h.free && h.time === state.time))) {
    state.date = state.time = "";
    setError("date", "Seçtiğiniz saat artık boş değil. Başka bir zaman seçin.");
    if (state.step === "contact") state.step = "day";
  }
  $("#sample-note").hidden = !YT.list().some(r => r.sample);
  $("#fark").hidden = !(itemById("ppf") && itemById("seramik"));
  drawTable(); drawPick(); drawPriceNote(); drawPackList(); drawCalendar(); drawTimes(); drawStay(); drawSteps(); drawWhatsapp(); pruneNav();
}

// ---- events ----
document.addEventListener("click", e => {
  const el = e.target.closest("button, a");
  if (!el) return;
  const { pack, edit, date, time, drop } = el.dataset;
  if (pack) choosePack(pack);
  if (edit) openStep(edit);
  if (date) chooseDate(date);
  if (time) chooseTime(time);
  if (drop) { state.photos.splice(Number(drop), 1); drawPhotos(); }
  if ("more" in el.dataset) { state.weeks += 4; drawCalendar(); }
  if ("again" in el.dataset) restart();
  if ("start" in el.dataset) {
    if (el.dataset.start) choosePack(el.dataset.start);
    if (!state.sent) openStep(nextStep(), { focus: false });
  }
});
document.addEventListener("change", e => {
  if (e.target.closest("[data-classes]")) chooseClass(e.target.value);
  if (e.target.name === "pack") choosePack(e.target.value);
  if (e.target.type === "file") addPhotos(e.target);
  if (e.target.name === "plate") formatPlate(e.target);
});
form.addEventListener("input", e => { if (e.target.matches("[aria-invalid]")) setError(e.target.name, "", e.target); });
form.addEventListener("submit", e => {
  e.preventDefault();
  const missing = CHECKS[state.step]();
  if (missing) return missing.focus();
  state.step === "contact" ? submit() : openStep(nextStep());
});
const cal = $("#cal");
cal.addEventListener("pointerover", e => { const b = e.target.closest("button[data-date]"); if (e.pointerType === "mouse" && b) markBar("peek", b.dataset.date === state.date ? "" : b.dataset.date); });
cal.addEventListener("pointerleave", () => markBar("peek", ""));
cal.addEventListener("keydown", e => {
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
  if (!step || !e.target.dataset.date) return;
  e.preventDefault();
  for (let d = addDays(e.target.dataset.date, step), i = 0; i < 60; d = addDays(d, step), i++) {
    const next = $(`button[data-date="${d}"]`, cal);
    if (next) return next.focus();
  }
});
addEventListener("yt:change", refreshStore);

fillTexts();
fillProcess();
fillReviews();
fillPlace();
drawClasses();
refreshStore();
initPaint();
initBar();
