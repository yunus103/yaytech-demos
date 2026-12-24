const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const { esc, addDays, today, fmt, money } = YT;
const B = SITE.business;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const upper = s => String(s).toLocaleUpperCase("tr");
const lower = s => String(s).toLocaleLowerCase("tr");
const number = n => Number(n).toLocaleString("tr-TR");
const toNumber = s => parseInt(String(s).replace(/\D/g, ""), 10) || 0;

// ---- static content ----
function fillTexts() {
  for (const el of $$("[data-text]")) {
    el.textContent = el.dataset.text.split(".").reduce((o, k) => o?.[k], SITE)?.replace(" / ", "\u00a0/\u00a0") ?? "";
  }
  $("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.shortName || B.name);
  for (const a of $$("[data-tel]")) a.href = `tel:+${YT.digits(B.phone) || B.phone.replace(/\D/g, "")}`;
  for (const a of $$("[data-wa]")) a.href = YT.wa(B.whatsapp, "Merhaba, sitenizden yazıyorum. ");
  $("[data-maps]").href = mapsLink();
  if (B.instagram) Object.assign($("[data-ig]"), { hidden: false, href: `https://instagram.com/${encodeURIComponent(B.instagram)}` });
  if (B.license) Object.assign($("#license"), { hidden: false, textContent: `Taşınmaz Ticareti Yetki Belgesi No: ${B.license}` });
}
const mapsLink = () => B.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`;

const photo = ({ src, alt, sample }, attrs = 'loading="lazy" width="1200" height="900"') =>
  `<img src="${esc(src)}" alt="${esc(alt)}" ${attrs}>${sample ? "<figcaption>Örnek görsel</figcaption>" : ""}`;

function fillFigures() {
  const { office, keys } = SITE.images;
  if (office) Object.assign($("#office"), { hidden: false, innerHTML: photo(office, 'loading="lazy" width="1280" height="714"') });
  if (keys) Object.assign($("#keys"), { hidden: false, innerHTML: photo(keys) });
  if (SITE.highlight) {
    $("#highlight").hidden = false;
    $("#highlight h2").textContent = SITE.highlight.title;
    $("#highlight p").textContent = SITE.highlight.text;
  }
}

function fillReviews() {
  const reviews = SITE.reviews || [];
  $("#yorumlar").hidden = !reviews.length;
  $("#rating").hidden = !(B.rating && B.reviewCount);
  $("#rating").innerHTML = `<p class="wrap"><span>Google'da ${number(B.reviewCount)} değerlendirme, ortalama\u00a0${number(B.rating)}${B.ratingDate ? ` (${esc(B.ratingDate)})` : ""}.</span> <a href="${esc(mapsLink())}" target="_blank" rel="noopener">Google yorumlarını okuyun</a></p>`;
  $("#quotes").innerHTML = reviews.map(r => `<blockquote><p>${esc(r.text)}</p><cite>${esc(r.who)}</cite></blockquote>`).join("");
}

const clock = h => YT.toTime(Math.round(h * 60));
function openNow() {
  const span = Array.isArray(SITE.hours) && SITE.hours[(new Date().getDay() + 6) % 7];
  if (!span) return "";
  const now = new Date().getHours() + new Date().getMinutes() / 60;
  return now >= span[0] && now < span[1] ? `Şu an açığız, bugün ${clock(span[1])} saatine kadar ofisteyiz.` : "";
}
function fillPlace() {
  $("#adres h2").textContent = SITE.hoursText ? "Ofisin adresi ve saatleri" : "Ofisin adresi";
  $("#hours").textContent = [SITE.hoursText && `${SITE.hoursText}.`, openNow()].filter(Boolean).join(" ");
  $("[data-open]").textContent = openNow() || (SITE.hoursText ? `${SITE.hoursText} açığız.` : "");
}

function pruneNav() {
  for (const a of $$(".sign nav a")) a.hidden = !!$(a.getAttribute("href"))?.hidden;
}

// ---- listings ----
const listings = () => YT.items();
const listing = id => listings().find(it => it.id === id);
const isSale = it => it.group === "Satılık";
const homeName = it => [it.rooms, it.rooms ? lower(it.type) : it.type].filter(Boolean).join(" ");
const priceText = it => (it.price == null ? "Fiyat için yazın" : money(it.price));
const sampleText = it => (it.sample && it.image?.sample ? "Örnek ilan ve görsel" : it.sample ? "Örnek ilan" : it.image?.sample ? "Örnek görsel" : "");

// Order of the facts on the big sheet. A field that is null is unknown, a field that is missing does not apply.
const FACTS = [
  ["net", "Net alan", v => `${number(v)} m²`], ["gross", "Brüt alan", v => `${number(v)} m²`], ["land", "Arsa alanı", v => `${number(v)} m²`],
  ["floor", "Kat", (v, it) => (it.floors ? `${v}, bina ${it.floors} katlı` : v)], ["age", "Bina yaşı", v => (v === 0 ? "Yeni bina" : `${v}`)],
  ["heating", "Isıtma"], ["dues", "Aidat", v => (v === 0 ? "Yok" : `${money(v)} / ay`)], ["deposit", "Depozito"], ["furnished", "Eşya"],
  ["state", "Durumu"], ["deed", "Tapu"], ["credit", "Banka kredisi"], ["parcel", "Ada ve parsel"], ["energy", "Enerji kimlik belgesi"], ["eids", "EİDS yetki doğrulaması"],
];

// ---- filters ----
const filter = { group: "", rooms: "", max: 0 };
const matches = it => (!filter.group || it.group === filter.group) && (!filter.rooms || it.rooms === filter.rooms) && (!filter.max || (it.price != null && it.price <= filter.max));
const STEPS = { "Satılık": [2, 3, 4, 5, 6, 7.5, 10, 15, 20, 30, 50, 80].map(n => n * 1e6), "Kiralık": [15, 20, 25, 30, 40, 50, 75, 100, 150, 250].map(n => n * 1e3) };
const shortMoney = n => (n >= 1e6 ? `${number(n / 1e6)} mn` : `${number(n / 1e3)} bin`);

// Price limits that actually separate the listings on display: from the first that lets one in to the first that lets all in.
function limitsOf(group) {
  const prices = listings().filter(it => it.group === group && it.price != null).map(it => it.price);
  if (prices.length < 2) return [];
  const low = Math.min(...prices), high = Math.max(...prices);
  return STEPS[group].filter((step, i, all) => step >= low && (all[i - 1] ?? 0) < high);
}

function drawFilters() {
  const all = listings(), groups = ["Satılık", "Kiralık"].filter(g => all.some(it => it.group === g));
  $("#f-group").hidden = groups.length < 2;
  $("#f-group").innerHTML = groups.map(g => `<button type="button" data-group="${g}" aria-pressed="${g === filter.group}">${g}</button>`).join("");
  const rooms = [...new Set(all.filter(it => it.rooms && (!filter.group || it.group === filter.group)).map(it => it.rooms))].sort();
  drawPick($("#f-rooms"), "Oda", rooms.map(r => [r, r, r]), filter.rooms);
  const limits = groups.filter(g => !filter.group || g === filter.group).flatMap(g => limitsOf(g).map(n => [n, `${groups.length > 1 && !filter.group ? `${g}, ` : ""}en çok ${money(n)}`, shortMoney(n)]));
  drawPick($("#f-max"), "Bütçe", limits, filter.max);
}
// The native select lies invisible on top of a short label, so the closed control fits a narrow phone.
function drawPick(select, name, options, value) {
  const box = select.parentElement, chosen = options.find(([v]) => v === value);
  box.hidden = !options.length;
  box.classList.toggle("on", !!chosen);
  $("span", box).textContent = chosen?.[2] || name;
  select.innerHTML = `<option value="">Hepsi</option>${options.map(([v, text]) => `<option value="${esc(v)}" ${v === value ? "selected" : ""}>${esc(text)}</option>`).join("")}`;
}

function setFilter(changes) {
  Object.assign(filter, changes);
  if ("group" in changes) Object.assign(filter, { rooms: "", max: 0 });
  drawFilters();
  drawWindow({ move: true });
}

const searchText = () => `Merhaba, ${[lower(filter.group), filter.rooms, "ev"].filter(Boolean).join(" ")} arıyorum.${filter.max ? ` En fazla ${money(filter.max)}.` : ""} Aradığım mahalle ve özellikler: `;

// Sale and rent sheets alternate, so the first columns show both kinds; the panel keeps them grouped.
function mix(list) {
  const sale = list.filter(isSale), rent = list.filter(it => !isSale(it));
  return Array.from({ length: Math.max(sale.length, rent.length) }, (_, i) => [sale[i], rent[i]]).flat().filter(Boolean);
}

// ---- the window: paper sheets in columns on steel cables ----
const clips = '<i class="clip"></i><i class="clip r"></i>';
const sheetHTML = (it, eager) => `
  <button type="button" class="sheet" data-key="${esc(it.id)}" data-open="${esc(it.id)}">${clips}
    <span class="paper">
      <span class="head"><b class="status" data-kind="${isSale(it) ? "sale" : "rent"}">${esc(upper(it.group))}</b></span>
      <span class="shot">${it.image ? `<img src="${esc(it.image.src)}" alt="" width="1200" height="900" ${eager ? "" : 'loading="lazy"'}>` : "<i>Fotoğraf yok</i>"}</span>
      <span class="what">${esc(homeName(it))}</span>
      <span class="where">${esc(it.area)}${it.net ? `, ${number(it.net)}\u00a0m²` : ""}</span>
      <b class="price">${it.price == null ? "Fiyat için yazın" : `${number(it.price)} <small>TL</small>`}</b>
      <span class="tag">${sampleText(it)}</span>
    </span>
  </button>`;
// Notes hang between the listings like any other sheet; tag is "a" for links and "button" for actions on this page.
const noteHTML = (key, text, action, attrs, tag = "a") => `
  <${tag} class="sheet note" data-key="${key}" ${attrs}>${clips}<span class="paper"><span class="big">${text}</span><span class="act">${action}</span></span></${tag}>`;

function drawWindow({ move = false } = {}) {
  const box = $("#cols"), shown = mix(listings().filter(matches));
  const before = new Map($$(".sheet", box).map(el => [el.dataset.key, el.getBoundingClientRect()]));
  const none = noteHTML("none", "Bu seçime uyan ilan yok", "Bütün ilanları gösterin", 'type="button" data-all', "button");
  const ask = noteHTML("ask", shown.length ? "Aradığınız ev burada yoksa ne aradığınızı yazın" : "Ne aradığınızı yazın, uygun ev olursa haber verelim", "Bize yazın", `href="${YT.wa(B.whatsapp, searchText())}" target="_blank" rel="noopener"`);
  const mine = noteHTML("mine", "Sizin evinizin ilanını da buraya asalım", "Evinizi anlatın", 'href="#evim"');
  const sheets = shown.length ? [...shown.map((it, i) => sheetHTML(it, i < 4)), mine, ask] : [none, ask, mine];
  const cols = [];
  for (let i = 0; i < sheets.length; i += 2) cols.push(`<div class="col">${sheets.slice(i, i + 2).join("")}</div>`);
  while (cols.length < 4) cols.push('<div class="col bare" aria-hidden="true"></div>');
  box.innerHTML = cols.join("");
  $("#owner-note").hidden = !listings().some(it => it.sample);
  $("#count").textContent = shown.length ? `${shown.length} ilan` : "İlan yok";
  updateArrows();
  $$(".sheet", box).forEach((el, i) => {
    hang(el, i);
    if (move) rehang(el, before.get(el.dataset.key));
  });
  if (move) { box.scrollTo({ left: 0 }); gust(8); }
  if (near.open) sheetOf(open.id)?.classList.add("taken");
}

// A sheet that stays slides to its new place, a new one is lowered in from the rail.
function rehang(el, from) {
  if (reduceMotion.matches) return;
  const to = el.getBoundingClientRect();
  const start = from ? { translate: `${from.left - to.left}px ${from.top - to.top}px` } : { translate: "0 -28px", opacity: 0 };
  el.animate([start, { translate: "0 0", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" });
}

function updateArrows() {
  const box = $("#cols");
  $("#arrows").hidden = box.scrollWidth <= box.clientWidth + 4;
}
function slide(dir) {
  const box = $("#cols"), step = $(".col", box).offsetWidth;
  box.scrollBy({ left: dir * step * 2, behavior: reduceMotion.matches ? "auto" : "smooth" });
}

// ---- how the paper moves ----
// Every sheet is a damped pendulum held at its top edge. Swiping the window or brushing past a sheet pushes it;
// the loop stops as soon as everything hangs still.
const swing = new Map();
let swingFrame = 0, swingTime = 0;
const TILT = [-0.5, 0.35, 0.2, -0.3, 0.55, -0.15, -0.4, 0.3]; // nobody hangs paper perfectly straight

function hang(el, i) {
  const rest = TILT[i % TILT.length];
  el.style.rotate = `${rest}deg`;
  swing.set(el, { rest, a: 0, v: 0, k: 42 + (i * 7) % 18 });
}
function push(el, v) {
  const s = swing.get(el);
  if (!s || reduceMotion.matches) return;
  s.v = Math.max(-16, Math.min(16, s.v + v));
  if (!swingFrame) { swingTime = performance.now(); swingFrame = requestAnimationFrame(swingTick); }
}
function swingTick(now) {
  const dt = Math.min(0.032, (now - swingTime) / 1000);
  swingTime = now;
  let busy = false;
  for (const [el, s] of swing) {
    if (!el.isConnected) { swing.delete(el); continue; }
    if (!s.a && !s.v) continue;
    s.v += (-s.k * s.a - 2.4 * s.v) * dt;
    s.a += s.v * dt;
    if (Math.abs(s.a) < 0.02 && Math.abs(s.v) < 0.15) s.a = s.v = 0; else busy = true;
    el.style.rotate = `${(s.rest + s.a).toFixed(3)}deg`;
  }
  swingFrame = busy ? requestAnimationFrame(swingTick) : 0;
}
// Air from the door: the nearest sheets move first.
const gust = v => $$("#cols .sheet").forEach((el, i) => setTimeout(push, i * 45, el, -v * (0.75 + (i % 3) * 0.2)));

function initWindow() {
  const box = $("#cols");
  let last = 0;
  box.addEventListener("scroll", () => {
    const delta = box.scrollLeft - last;
    last = box.scrollLeft;
    for (const el of swing.keys()) push(el, -delta * 0.14);
  }, { passive: true });
  box.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const el = e.target.closest(".sheet");
    if (el) push(el, -e.movementX * 0.22);
  });
  addEventListener("resize", updateArrows);
}

// ---- day and hour chooser, used by both forms ----
function visitPicker(root, onPick, value = { date: "", time: "" }) {
  const MINUTES = 60;
  let count = 14;
  const slotsOf = date => YT.slots({ date, minutes: MINUTES, step: MINUTES }).filter(s => s.free || date > today() || YT.toMin(s.time) > new Date().getHours() * 60 + new Date().getMinutes());
  const stateOf = date => { const slots = slotsOf(date); return !slots.length ? "kapalı" : slots.some(s => s.free) ? "" : "dolu"; };
  const days = () => { const first = slotsOf(today()).length ? 0 : 1; return Array.from({ length: count }, (_, i) => addDays(today(), i + first)); };

  function draw() {
    if (value.date && stateOf(value.date)) value.date = value.time = "";
    if (!value.date) value.date = days().find(d => !stateOf(d)) || "";
    if (value.time && !slotsOf(value.date).some(s => s.time === value.time && s.free)) value.time = "";
    const day = d => {
      const off = stateOf(d);
      const text = `<small>${fmt(d, { weekday: "short" })}</small><b>${Number(d.slice(8))}</b><small>${off || (d === today() ? "bugün" : fmt(d, { month: "short" }))}</small>`;
      return off ? `<span class="${off === "dolu" ? "full" : "shut"}">${text}</span>` : `<button type="button" data-day="${d}" aria-pressed="${d === value.date}" aria-label="${fmt(d)}">${text}</button>`;
    };
    root.innerHTML = `
      <div class="days">${days().map(day).join("")}</div>
      ${count < 42 ? '<button type="button" class="text-btn" data-later>Sonraki günleri göster</button>' : ""}
      ${value.date ? `<p class="hours-title">${fmt(value.date)} için saat</p><div class="times">${slotsOf(value.date).map(s => s.free
        ? `<button type="button" data-time="${s.time}" aria-pressed="${s.time === value.time}">${s.time}</button>` : `<span class="full"><s>${s.time}</s><small>dolu</small></span>`).join("")}</div>` : "<p>Bu günlerde boş saat yok.</p>"}
      ${YT.list().some(r => r.sample) ? '<p class="fine">Önizleme: dolu görünen zamanlar örnektir.</p>' : ""}`;
  }
  root.addEventListener("click", e => {
    const el = e.target.closest("button");
    if (!el) return;
    if ("later" in el.dataset) count += 14;
    if (el.dataset.day) Object.assign(value, { date: el.dataset.day, time: "" });
    if (el.dataset.time) value.time = el.dataset.time;
    draw();
    const same = el.dataset.day ? `[data-day="${el.dataset.day}"]` : el.dataset.time ? `[data-time="${el.dataset.time}"]` : "[data-day]:last-of-type";
    $(same, root)?.focus({ preventScroll: true });
    onPick();
  });
  draw();
  return { value, draw, text: () => (value.date && value.time ? `${fmt(value.date)}, ${value.time}` : "") };
}

// ---- form fields shared by both forms ----
const contactFields = (extra, saved = {}) => `
  <label class="field"><span>Adınız ve soyadınız</span><input name="name" autocomplete="name" maxlength="60" value="${esc(saved.name || "")}"><em class="error" data-error="name" role="alert"></em></label>
  <label class="field"><span>Cep telefonunuz</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xx xxx xx xx" value="${esc(saved.phone || "")}"><em class="error" data-error="phone" role="alert"></em></label>
  ${extra}`;

function setError(form, name, message) {
  $(`[data-error="${name}"]`, form).textContent = message;
  const input = form.elements[name];
  if (input?.setAttribute) message ? input.setAttribute("aria-invalid", "true") : input.removeAttribute("aria-invalid");
  return !message;
}
const field = (form, name) => form.elements[name]?.value.trim() || "";

// Returns the first field to correct, or null when name and phone are fine.
function checkContact(form) {
  const name = setError(form, "name", field(form, "name").length > 1 ? "" : "Adınızı ve soyadınızı yazın.");
  const phone = setError(form, "phone", /^905\d{9}$/.test(YT.digits(field(form, "phone"))) ? "" : "05 ile başlayan 11 haneli cep telefonu numaranızı yazın.");
  return !name ? form.elements.name : !phone ? form.elements.phone : null;
}

const doneHTML = (rec, rows, text) => `
  <div class="done">
    <h2 tabindex="-1" id="near-title">Bu bir önizleme, talebiniz işletmeye gönderilmedi</h2>
    <dl class="facts">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <p>Site yayına alındığında bu talep emlak ofisinin paneline düşer. Ofis randevuyu onaylar, size hazır mesajla haber verir.</p>
    <a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
    <a class="btn line" href="${YT.wa(B.whatsapp, text)}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan yazın</a>
  </div>`;

// ---- one sheet taken from the window and held up close ----
const near = $("#near");
const open = { id: "", view: "facts", picker: null, pushed: false };
// Answers of the visit form outlive the form: going back to the listing or closing it must not throw them away.
const draft = { name: "", phone: "", note: "", when: { date: "", time: "" } };
const sheetOf = id => $(`#cols [data-open="${CSS.escape(id)}"]`);

const nearHead = it => `
  <div class="near-head"><b class="status" data-kind="${isSale(it) ? "sale" : "rent"}">${esc(upper(it.group))}</b><span>İlan no ${esc(it.id)}${B.license ? `, yetki belgesi ${esc(B.license)}` : ""}</span>
    <button type="button" class="close" data-close aria-label="İlanı kapat">×</button></div>`;

function factsHTML(it) {
  const known = FACTS.filter(([key]) => it[key] != null), unknown = FACTS.filter(([key]) => it[key] === null).map(([, label]) => lower(label));
  const ask = YT.wa(B.whatsapp, `Merhaba, ${it.id} numaralı ilan (${it.group}, ${homeName(it)}, ${it.area}) hakkında sormak istiyorum: `);
  return `
    ${nearHead(it)}
    <div class="near-body">
      <div class="near-side">
        ${it.image ? `<figure>${photo(it.image)}</figure>` : ""}
      </div>
      <div class="near-main">
        <h2 id="near-title" tabindex="-1">${esc(homeName(it))}, ${esc(it.area)}</h2>
        <p class="price">${esc(priceText(it))}${it.unit && it.price != null ? ` <small>${esc(it.unit)}</small>` : ""}</p>
        ${it.sample ? '<p class="sample-line">Bu ilan örnektir, gerçek bir mülke ait değildir.</p>' : ""}
        <dl class="facts"><div><dt>Yer</dt><dd>${esc([it.area, B.district].filter(Boolean).join(", "))}</dd></div>${known.map(([key, label, show]) => `<div><dt>${label}</dt><dd>${esc(show ? show(it[key], it) : it[key])}</dd></div>`).join("")}</dl>
        ${it.text ? `<p>${esc(it.text)}</p>` : ""}
        ${unknown.length ? `<p>Bu ilanda yazmayan bilgiler: ${unknown.join(", ")}. <a href="${ask}" target="_blank" rel="noopener">WhatsApp'tan sorun</a></p>` : ""}
      </div>
      <div class="near-more">
        ${isSale(it) && it.price && SITE.loan ? loanHTML(it) : ""}
        ${it.price ? `<details><summary>Fiyatın dışında ne ödenir</summary>${costRows(isSale(it) ? "buy" : "rent", it.price, it.deposit)}</details>` : ""}
        <button type="button" class="text-btn" data-share>Bu ilanı paylaşın</button>
      </div>
    </div>
    <div class="near-foot">
      <button type="button" class="btn" data-visit>Yerinde görmek isterim</button>
      <a class="btn line" href="${ask}" target="_blank" rel="noopener">Soru sorun</a>
    </div>`;
}

const visitHTML = it => `
  ${nearHead(it)}
  <form class="visit" novalidate>
    <button type="button" class="text-btn" data-back>‹ İlana dönün</button>
    <h2 id="near-title" tabindex="-1">Hangi gün görmek istersiniz?</h2>
    <p class="visit-what">${it.image ? `<img src="${esc(it.image.src)}" alt="" width="1200" height="900">` : ""}<span><b>${esc(homeName(it))}, ${esc(it.area)}</b><br>${esc(priceText(it))}</span></p>
    <div class="picker"></div>
    <em class="error" data-error="time" role="alert"></em>
    <div class="two">${contactFields("", draft)}</div>
    <label class="field"><span>Sormak istediğiniz bir şey varsa</span><input name="note" maxlength="200" autocomplete="off" value="${esc(draft.note)}"></label>
    <p class="chosen" aria-live="polite"></p>
    <button class="btn">Randevu isteyin</button>
  </form>`;

function drawNear() {
  const it = listing(open.id);
  if (!it) return closeNear();
  near.innerHTML = `<div class="near-paper">${clips}${open.view === "facts" ? factsHTML(it) : visitHTML(it)}</div>`;
  if (open.view === "facts") return isSale(it) && drawLoan();
  const chosen = () => { $(".chosen", near).textContent = open.picker.text(); setError($("form", near), "time", ""); };
  open.picker = visitPicker($(".picker", near), chosen, draft.when);
  chosen();
}

function openNear(id) {
  if (!listing(id) || near.open) return;
  if (id !== open.id) draft.note = ""; // a question belongs to the listing it was written for
  Object.assign(open, { id, view: "facts" });
  drawNear();
  near.showModal();
  document.documentElement.classList.add("held");
  $("#near-title").focus({ preventScroll: true });
  fly(1);
  sheetOf(id)?.classList.add("taken");
}

// The sheet travels between its place on the cable and the reader; the gap in the window stays until it is hung back.
function fly(dir) {
  const small = sheetOf(open.id)?.getBoundingClientRect(), paper = $(".near-paper", near);
  if (!small || reduceMotion.matches) return Promise.resolve();
  const big = paper.getBoundingClientRect(), k = small.width / big.width;
  const onCable = { transform: `translate(${small.left - big.left}px, ${small.top - big.top}px) scale(${k})`, clipPath: `inset(0 0 ${Math.max(0, big.height - small.height / k)}px 0)` };
  const upClose = { transform: "none", clipPath: "inset(0)" };
  return paper.animate(dir > 0 ? [onCable, upClose] : [upClose, onCable], { duration: dir > 0 ? 340 : 240, easing: "cubic-bezier(.2,.8,.2,1)" }).finished.catch(() => {});
}

async function closeNear() {
  if (!near.open || near.classList.contains("leaving")) return;
  near.classList.add("leaving");
  await fly(-1);
  near.classList.remove("leaving");
  near.close();
}
// Runs however the dialog was closed: the button, the back button or a second Escape, which browsers do not let a page hold back.
function hangBack() {
  open.pushed = false;
  if (hashId()) history.replaceState(null, "", location.pathname + location.search);
  document.documentElement.classList.remove("held");
  for (const el of $$(".taken")) el.classList.remove("taken");
  const el = sheetOf(open.id);
  if (el) { push(el, 14); el.focus({ preventScroll: true }); }
}

// Every listing has its own address (#ilan-1042): it can be shared, and the phone's back button closes the sheet.
const hashId = () => decodeURIComponent(location.hash).match(/^#ilan-(.+)$/)?.[1];
function followHash() {
  const id = hashId();
  $("#gone").hidden = !id || !!listing(id); // links to a listing live on in chats after the house is sold
  if (id) openNear(id); else closeNear();
}
function leaveListing() {
  if (open.pushed) return history.back();
  history.replaceState(null, "", location.pathname + location.search);
  closeNear();
}
async function share(button) {
  const it = listing(open.id), url = location.href, text = `${it.group} ${homeName(it)}, ${it.area}, ${priceText(it)}`;
  try {
    if (navigator.share) return await navigator.share({ title: text, text, url });
    await navigator.clipboard.writeText(`${text}\n${url}`);
    button.textContent = "Kopyalandı";
  } catch {} // the visitor closed the share menu
}

function submitVisit(form) {
  const it = listing(open.id), { value } = open.picker;
  open.picker.draw(); // the page may have been open for hours
  const timeOk = setError(form, "time", value.date && value.time ? "" : "Bir gün ve saat seçin.");
  const wrong = checkContact(form);
  if (!timeOk) return $(".picker", form).scrollIntoView({ block: "center", behavior: "smooth" });
  if (wrong) return wrong.focus();
  const rec = YT.add({
    name: field(form, "name"), phone: field(form, "phone"), note: field(form, "note"), items: [it.id], resource: "gezi",
    date: value.date, time: value.time, minutes: 60, due: addDays(value.date, 30),
    summary: [["İlan no", it.id], ["Fiyat", it.price == null ? "" : priceText(it)]].filter(([, v]) => v),
  });
  Object.assign(draft, { note: "", when: { date: "", time: "" } });
  const what = `${homeName(it)}, ${it.area}`, when = `${fmt(rec.date)}, ${rec.time}`;
  $(".near-paper", near).innerHTML = `${clips}${nearHead(it)}${doneHTML(rec, [["İlan", what], ["Gün ve saat", when], ["Ad soyad", rec.name]],
    [`Merhaba, ${it.id} numaralı ilanı (${it.group}, ${what}) yerinde görmek istiyorum.`, `Gün ve saat: ${when}`, `Ad soyad: ${rec.name}`, rec.note && `Sorum: ${rec.note}`].filter(Boolean).join("\n"))}`;
  near.scrollTop = 0;
  $("#near-title", near).focus({ preventScroll: true });
}

// ---- loan and extra costs ----
const loanHTML = it => {
  const { share, months, rate } = SITE.loan;
  return `
  <details class="loan"><summary>Kredi taksitini hesaplayın</summary>
    <div class="loan-grid">
      <label class="field"><span>Çekeceğiniz kredi</span><span class="with-unit"><input data-loan="amount" inputmode="numeric" value="${number(Math.round(it.price * share / 100 / 1e4) * 1e4)}"><i>TL</i></span></label>
      <label class="field"><span>Vade</span><select data-loan="months">${[36, 60, 84, 120].map(m => `<option value="${m}" ${m === months ? "selected" : ""}>${m} ay</option>`).join("")}</select></label>
      <label class="field"><span>Aylık faiz oranı</span><span class="with-unit"><i>%</i><input data-loan="rate" inputmode="decimal" value="${String(rate).replace(".", ",")}"></span></label>
    </div>
    <p class="loan-out" aria-live="polite"></p>
    <p class="fine">Bankanızın verdiği oranı yazın. Bilgi amaçlıdır, banka teklifi değildir. Tahsis ücreti, ekspertiz, ipotek ve sigorta masrafları dahil değildir.</p>
  </details>`;
};
// Equal monthly instalments: P·r·(1+r)^n / ((1+r)^n − 1)
const instalment = (amount, months, rate) => (rate ? (amount * rate * (1 + rate) ** months) / ((1 + rate) ** months - 1) : amount / months);

function drawLoan() {
  const get = key => $(`[data-loan="${key}"]`, near);
  if (!get("amount")) return;
  const amount = toNumber(get("amount").value), months = Number(get("months").value), rate = parseFloat(get("rate").value.replace(",", ".")) / 100;
  const ok = amount > 0 && rate >= 0 && rate < 0.2;
  const monthly = ok ? Math.round(instalment(amount, months, rate)) : 0;
  $(".loan-out", near).innerHTML = ok ? `Aylık taksit <b>${money(monthly)}</b><br>${months} ayda toplam ${money(monthly * months)} ödersiniz.` : "Kredi tutarını ve aylık faizi yazın.";
}

const percent = n => `yüzde ${String(n).replace(".", ",")}`;
function costRows(kind, price, deposit) {
  const { deed, fee, rentFee, vat } = SITE.costs;
  const withVat = n => n * (1 + vat / 100);
  const tax = ["Tapu harcı payınız", percent(deed), price * deed / 100];
  const service = ["Emlak hizmet bedeli payınız", `en fazla ${percent(fee)} ve KDV`, withVat(price * fee / 100)];
  const rows = {
    buy: [tax, service],
    sell: [tax, service],
    rent: [["İlk ayın kirası", "", price], ["Emlak hizmet bedeli payınız", `en fazla ${rentFee === 0.5 ? "yarım" : String(rentFee).replace(".", ",")} aylık kira ve KDV`, withVat(price * rentFee)]],
  }[kind];
  const total = rows.reduce((sum, r) => sum + r[2], 0);
  const notes = kind === "rent"
    ? [`Depozito ${deposit ? `bu ilanda ${esc(lower(deposit))}, ` : ""}yasaya göre en fazla 3 aylık kiradır.`]
    : ["Tapu müdürlüğü ayrıca döner sermaye ücreti alır."];
  return `<dl class="cost">${rows.map(([label, how, n]) => `<div><dt>${label}${how ? `<small>${how}</small>` : ""}</dt><dd>${money(Math.round(n))}</dd></div>`).join("")}
    <div class="sum"><dt>Toplam${kind === "rent" ? "<small>depozito hariç</small>" : ""}</dt><dd>${money(Math.round(total))}</dd></div></dl>
    <p class="fine">${notes.join(" ")} Sözleşmede başka bir paylaşım yazmıyorsa hizmet bedelini iki taraf eşit öder.</p>`;
}

const cost = { kind: "buy", buy: 0, sell: 0, rent: 0 };
const COST_KINDS = [["buy", "Alırken", "Satış fiyatı"], ["sell", "Satarken", "Satış fiyatı"], ["rent", "Kiralarken", "Aylık kira"]];
function initCosts() {
  const first = g => listings().find(it => it.group === g && it.price)?.price;
  cost.buy = cost.sell = first("Satılık") || 5000000;
  cost.rent = first("Kiralık") || 30000;
  $("#cost-kind").innerHTML = COST_KINDS.map(([id, label]) => `<button type="button" data-cost="${id}">${label}</button>`).join("");
  drawCosts();
}
function drawCosts({ keepInput = false } = {}) {
  for (const b of $$("[data-cost]")) b.setAttribute("aria-pressed", b.dataset.cost === cost.kind);
  $("#cost-label").textContent = COST_KINDS.find(([id]) => id === cost.kind)[2];
  if (!keepInput) $("#cost-price").value = number(cost[cost.kind]);
  $("#cost-rows").innerHTML = costRows(cost.kind, cost[cost.kind]);
}

// ---- the owner's own sheet: it fills in while the form is answered ----
const TYPES = SITE.sell.types;
const ROOMS = ["1+0", "1+1", "2+1", "3+1", "4+1", "5+1 ve üstü"];
const own = { deal: "Satılık", type: "", rooms: "", net: "", floor: "", age: "", area: "", wish: "", photos: [], step: "home", sent: false };
const sell = $("#sell");
let ownPicker = null;
const asks = what => TYPES.find(t => t.name === own.type)?.[what] !== false; // what: "rooms" or "building" (floor and age)
const ownRooms = () => (asks("rooms") ? own.rooms.replace(" ve üstü", "") : "");
const ownName = () => [ownRooms(), own.type && (ownRooms() ? lower(own.type) : own.type)].filter(Boolean).join(" ");
const ownFacts = () => [["Alan", own.net && `${own.net} m²`], ...(asks("building") ? [["Kat", own.floor], ["Bina yaşı", own.age]] : [])];

function drawOwn() {
  const rows = [["Tür", ownName()], ["Mahalle", own.area], ...ownFacts(), ["Ziyaret", ownPicker?.text()]];
  const line = [own.area, own.net && `${own.net} m²`].filter(Boolean).join(", ");
  $("#own").innerHTML = `
    <div class="sheet own">${clips}<div class="paper">
      <span class="head"><b class="status" data-kind="${own.deal === "Satılık" ? "sale" : "rent"}">${upper(own.deal)}</b></span>
      <span class="shot">${own.photos[0] ? `<img src="${own.photos[0]}" alt="Eklediğiniz fotoğraf">` : "<i>Fotoğraf</i>"}</span>
      <div class="own-short"><b>${esc(ownName() || "Sizin ilanınız")}</b><span>${esc(line || "Yazdıkça burası dolar")}</span><span>${esc(ownPicker?.text() || (own.wish && `${own.wish} TL`))}</span></div>
      <dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v || "")}</dd></div>`).join("")}</dl>
      <b class="price">${own.wish ? `${esc(own.wish)} TL` : `${own.deal === "Satılık" ? "Fiyatı" : "Kirayı"} yerinde konuşalım`}</b>
    </div></div>`;
}

const chips = (name, options, value) => `<div class="chips" role="radiogroup" aria-label="${name}">${options.map(o => `<label><input type="radio" name="${name}" value="${esc(o)}" ${o === value ? "checked" : ""}><span>${esc(o)}</span></label>`).join("")}</div>`;

function drawSell() {
  const areas = SITE.sell.areas || [];
  sell.innerHTML = `
    <ol class="steps">${[["home", "Bilgiler"], ["day", "Gün ve saat"], ["contact", "İletişim"]].map(([id, label]) => `<li><button type="button" data-step="${id}">${label}</button></li>`).join("")}</ol>
    <form novalidate>
      <fieldset data-part="home"><legend class="vh">Mülk bilgileri</legend>
        <div class="field"><span>Ne yapmak istiyorsunuz?</span><div class="seg big" role="group">${[["Satılık", "Satmak"], ["Kiralık", "Kiraya vermek"]].map(([v, label]) => `<button type="button" data-deal="${v}">${label}</button>`).join("")}</div></div>
        <div class="field"><span>Türü</span>${chips("type", TYPES.map(t => t.name), own.type)}<em class="error" data-error="type" role="alert"></em></div>
        <div class="field" data-for="rooms"><span>Oda sayısı</span>${chips("rooms", ROOMS, own.rooms)}<em class="error" data-error="rooms" role="alert"></em></div>
        <label class="field"><span>Mahalle</span>${areas.length ? `<select name="area"><option value="">Seçin</option>${areas.map(a => `<option>${esc(a)}</option>`).join("")}<option>Başka bir mahalle</option></select>` : '<input name="area" maxlength="40" autocomplete="off">'}<em class="error" data-error="area" role="alert"></em></label>
        <div class="three">
          <label class="field"><span>Net alan</span><span class="with-unit"><input name="net" inputmode="numeric" maxlength="6" autocomplete="off"><i>m²</i></span></label>
          <label class="field" data-for="building"><span>Kat</span><input name="floor" maxlength="12" autocomplete="off"></label>
          <label class="field" data-for="building"><span>Bina yaşı</span><input name="age" inputmode="numeric" maxlength="3" autocomplete="off"></label>
        </div>
        <label class="field"><span id="wish-label"></span><span class="with-unit"><input name="wish" inputmode="numeric" maxlength="14" autocomplete="off"><i>TL</i></span></label>
        <div class="field"><span>Fotoğraf (isterseniz)</span><div class="photos"></div><em class="error" data-error="photo" role="alert"></em></div>
        <button type="button" class="btn" data-next>Gün ve saat seçin</button>
      </fieldset>
      <fieldset data-part="day"><legend class="vh">Ziyaret günü</legend>
        <p class="ask">Hangi gün görmeye gelelim?</p>
        <div class="picker"></div>
        <em class="error" data-error="time" role="alert"></em>
        <button type="button" class="btn" data-next>İletişim bilgilerine geçin</button>
      </fieldset>
      <fieldset data-part="contact"><legend class="vh">İletişim bilgileri</legend>
        ${contactFields(`<label class="field"><span>Açık adres, arsaysa ada ve parsel</span><input name="street" autocomplete="street-address" maxlength="90"><small>Boş bırakırsanız telefonda sorarız.</small></label>
        <label class="field"><span>Eklemek istediğiniz bir şey varsa</span><input name="note" maxlength="200" autocomplete="off"></label>`)}
        <button class="btn">Ziyaret isteyin</button>
      </fieldset>
    </form>`;
  ownPicker = visitPicker($(".picker", sell), () => { setError($("form", sell), "time", ""); drawOwn(); });
  drawPhotos();
  updateSell();
}

function updateSell() {
  for (const b of $$("[data-deal]", sell)) b.setAttribute("aria-pressed", b.dataset.deal === own.deal);
  $("#wish-label").textContent = `Aklınızdaki ${own.deal === "Satılık" ? "fiyat" : "aylık kira"} (isterseniz)`;
  for (const el of $$("[data-for]", sell)) el.hidden = !asks(el.dataset.for);
  for (const el of $$("[data-part]", sell)) el.hidden = el.dataset.part !== own.step;
  for (const b of $$("[data-step]", sell)) { b.setAttribute("aria-current", b.dataset.step === own.step ? "step" : "false"); b.disabled = !canReach(b.dataset.step); }
  drawOwn();
}
const homeReady = () => !!own.type && (!asks("rooms") || !!own.rooms) && !!own.area;
const canReach = step => step === "home" || (homeReady() && (step === "day" || !!ownPicker?.value.time));

function checkHome() {
  const form = $("form", sell);
  const type = setError(form, "type", own.type ? "" : "Türünü seçin.");
  const rooms = setError(form, "rooms", !asks("rooms") || own.rooms ? "" : "Oda sayısını seçin.");
  const area = setError(form, "area", own.area ? "" : "Mahalleyi seçin.");
  return !type ? $('[name="type"]', form) : !rooms ? $('[name="rooms"]', form) : !area ? form.elements.area : null;
}

function goStep(step) {
  own.step = step;
  updateSell();
  sell.scrollIntoView({ block: "start", behavior: reduceMotion.matches ? "auto" : "smooth" });
}
function nextStep() {
  if (own.step === "home") { const wrong = checkHome(); return wrong ? wrong.focus() : goStep("day"); }
  if (setError($("form", sell), "time", ownPicker.value.time ? "" : "Bir gün ve saat seçin.")) goStep("contact");
}

function drawPhotos() {
  $(".photos", sell).innerHTML = `${own.photos.map((src, i) => `<div><img src="${src}" alt="Eklediğiniz fotoğraf ${i + 1}"><button type="button" data-drop="${i}">Kaldır</button></div>`).join("")}
    ${own.photos.length < 3 ? '<label class="add"><input type="file" accept="image/*" multiple><span>Fotoğraf ekleyin</span></label>' : ""}`;
}
async function addPhotos(input) {
  const form = $("form", sell);
  setError(form, "photo", "");
  for (const file of [...input.files].slice(0, 3 - own.photos.length)) {
    try { own.photos.push(await YT.photo(file)); } catch { setError(form, "photo", "Bu fotoğraf açılamadı. Başka bir fotoğraf deneyin."); }
  }
  drawPhotos();
  drawOwn();
}

function submitSell(form) {
  const wrong = checkContact(form);
  if (wrong) return wrong.focus();
  ownPicker.draw();
  if (!ownPicker.value.time) { goStep("day"); return setError(form, "time", "Seçtiğiniz saat artık boş değil. Başka bir saat seçin."); }
  const { date, time } = ownPicker.value, home = `${own.deal} ${lower(ownName())}, ${own.area}`, wish = own.wish && `${own.wish} TL`;
  const address = [own.area, field(form, "street"), B.district].filter(Boolean).join(", ");
  own.sent = true;
  const rec = YT.add({
    name: field(form, "name"), phone: field(form, "phone"), note: field(form, "note"), resource: "deger",
    date, time, minutes: 60, due: addDays(date, 30),
    summary: [["Mülk", home], ...ownFacts(), [own.deal === "Satılık" ? "İstediği fiyat" : "İstediği kira", wish], ["Adres", address]].filter(([, v]) => v),
    ...(own.photos.length && { photos: own.photos }),
  });
  const when = `${fmt(date)}, ${time}`;
  sell.innerHTML = doneHTML(rec, [["Mülk", home], ["Ziyaret", when], ["Ad soyad", rec.name]],
    [`Merhaba, ${own.deal === "Satılık" ? "satmak" : "kiraya vermek"} istediğim bir yer var, görmeye gelmenizi istiyorum.`, `Mülk: ${[ownName(), own.area].join(", ")}`, ...ownFacts().filter(([, v]) => v).map(row => row.join(": ")), wish && `Aklımdaki ${own.deal === "Satılık" ? "fiyat" : "aylık kira"}: ${wish}`, `Adres: ${address}`, `Gün ve saat: ${when}`, `Ad soyad: ${rec.name}`, rec.note && `Not: ${rec.note}`].filter(Boolean).join("\n"))
    + '<button type="button" class="text-btn" data-again>Yeni talep oluşturun</button>';
  drawOwn();
  $("h2", sell).focus({ preventScroll: true });
  $("#evim").scrollIntoView({ block: "start", behavior: reduceMotion.matches ? "auto" : "smooth" });
}

// ---- bottom bar: always offers the other door, and steps aside where it would cover a choice ----
function initBar() {
  const seen = {};
  const watch = (el, key, rootMargin) => new IntersectionObserver(([e]) => {
    seen[key] = e.isIntersecting;
    if (key === "sell") seen.passed = !e.isIntersecting && e.boundingClientRect.top < 0;
    $("#bar").classList.toggle("away", !!(seen.doors || seen.sell || seen.foot));
    Object.assign($("#bar-main"), seen.passed ? { textContent: "İlanları görün", href: "#vitrin" } : { textContent: "Evimi satmak istiyorum", href: "#evim" });
  }, { rootMargin }).observe(el);
  watch($("#doors"), "doors", "0px");
  watch($("#evim"), "sell", "-30% 0px -20% 0px");
  watch($(".foot"), "foot", "0px");
}

function refresh() {
  drawFilters();
  drawWindow();
  drawCosts();
  if (!own.sent) ownPicker.draw();
  // The open sheet follows a price change from the panel, but never throws away a half-filled form.
  if (near.open && open.view === "facts") drawNear();
}

// ---- events ----
document.addEventListener("click", e => {
  const el = e.target.closest("button, a");
  if (e.target === near && open.view === "facts") return leaveListing(); // a tap beside the paper must not throw away a form
  if (!el) return;
  const d = el.dataset;
  if (d.open) { open.pushed = true; location.hash = `ilan-${d.open}`; }
  if (d.group) setFilter({ group: filter.group === d.group ? "" : d.group });
  if ("all" in d) setFilter({ group: "" });
  if (d.slide) slide(Number(d.slide));
  if (d.door === "vitrin") gust(17);
  if (d.cost) { cost.kind = d.cost; drawCosts(); }
  if (d.deal) { own.deal = d.deal; updateSell(); }
  if (d.step) goStep(d.step);
  if (d.drop) { own.photos.splice(Number(d.drop), 1); drawPhotos(); drawOwn(); }
  if ("next" in d) nextStep();
  if ("close" in d) leaveListing();
  if ("visit" in d) { open.view = "visit"; drawNear(); near.scrollTop = 0; $("#near-title").focus({ preventScroll: true }); }
  if ("back" in d) { open.view = "facts"; drawNear(); near.scrollTop = 0; }
  if ("share" in d) share(el);
  if ("again" in d) { Object.assign(own, { sent: false, step: "home", photos: [], type: "", rooms: "", net: "", floor: "", age: "", area: "", wish: "" }); drawSell(); }
});
document.addEventListener("change", e => {
  const el = e.target;
  if (el.id === "f-rooms") setFilter({ rooms: el.value });
  if (el.id === "f-max") setFilter({ max: Number(el.value) });
  if (el.type === "file") addPhotos(el);
  if (["type", "rooms", "area"].includes(el.name)) { own[el.name] = el.value; setError(el.form, el.name, ""); updateSell(); }
  if (el.dataset.loan === "months") drawLoan();
});
document.addEventListener("input", e => {
  const el = e.target;
  if (["net", "floor", "age"].includes(el.name)) { own[el.name] = el.value.trim(); drawOwn(); }
  if (el.id === "cost-price" || el.dataset.loan === "amount" || el.name === "wish") groupDigits(el);
  if (el.name === "wish") { own.wish = el.value; drawOwn(); }
  if (el.closest(".visit") && el.name in draft) draft[el.name] = el.value;
  if (el.id === "cost-price") { cost[cost.kind] = toNumber(el.value); drawCosts({ keepInput: true }); }
  if (el.dataset.loan) drawLoan();
  if (el.matches("[aria-invalid]")) setError(el.form, el.name, "");
});
document.addEventListener("submit", e => {
  e.preventDefault();
  e.target.closest("#near") ? submitVisit(e.target) : own.step === "contact" ? submitSell(e.target) : nextStep();
});
near.addEventListener("cancel", e => { e.preventDefault(); leaveListing(); });
near.addEventListener("close", hangBack);
addEventListener("hashchange", followHash);
addEventListener("yt:change", refresh);

// Thousands separators while typing, with the caret kept behind the same digit.
function groupDigits(input) {
  const behind = input.value.slice(input.selectionStart).replace(/\D/g, "").length;
  const n = toNumber(input.value);
  input.value = n ? number(n) : "";
  let at = input.value.length;
  for (let left = behind; left > 0; at--) if (/\d/.test(input.value[at - 1])) left--;
  input.setSelectionRange(at, at);
}

fillTexts();
fillFigures();
fillReviews();
fillPlace();
drawFilters();
drawWindow();
initWindow();
initCosts();
drawSell();
initBar();
pruneNav();
followHash();
document.fonts.ready.then(() => { if (scrollY < innerHeight / 2) gust(7); });
