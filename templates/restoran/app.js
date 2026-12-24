// Menu, order slip and table mode. Business data comes from config.js, storage and availability from /_shared/booking.js.
const { esc, money, today, addDays, toMin, fmt } = YT;
const B = SITE.business;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// The 14 allergens guests must be told about in Turkey.
const ALLERGENS = {
  gluten: "Gluten", kabuklu: "Kabuklu deniz ürünü", yumurta: "Yumurta", balik: "Balık", yerfistigi: "Yer fıstığı", soya: "Soya", sut: "Süt",
  yemis: "Sert kabuklu yemiş", kereviz: "Kereviz", hardal: "Hardal", susam: "Susam", sulfit: "Kükürt dioksit ve sülfit", acibakla: "Acı bakla", yumusakca: "Yumuşakça"
};
const TABLE_NAME = /^\d+$/.test(TABLE) ? `Masa ${TABLE}` : TABLE;

const CART_KEY = `yt_cart_${B.name}`;
const readCart = () => { try { return new Map(JSON.parse(sessionStorage.getItem(CART_KEY))); } catch { return new Map(); } };
const state = {
  cart: readCart(),                       // dish id -> count
  mode: TABLE ? "siparis" : "gelal",      // the resource ids in SITE.panel
  guests: 2,
  date: null,
  allergies: new Set()
};

/* ---------- hours ---------- */
// A close after midnight is written as 25 (01:00). YT.slots stops at whole-day limits, so the slots are built here.
const closedByOwner = date => YT.list().some(r => r.blocked && YT.covers(r, date));
const hoursOf = date => closedByOwner(date) ? null : Array.isArray(SITE.hours) ? YT.hoursFor(date) : [11, 22];
const clock = h => YT.toTime(Math.round((h % 24) * 60));
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const isOpenIn = minutes => {
  const inside = (hours, min) => hours && min >= hours[0] * 60 && min < hours[1] * 60;
  return inside(hoursOf(today()), nowMin() + minutes) || inside(hoursOf(addDays(today(), -1)), nowMin() + minutes + 1440);
};
const dayName = date => date === today() ? "bugün" : date === addDays(today(), 1) ? "yarın" : fmt(date, { weekday: "long" });

function openText() {
  if (!Array.isArray(SITE.hours)) return "";
  const range = h => `${clock(h[0])} – ${clock(h[1])}`;
  const t = hoursOf(today());
  if (isOpenIn(0)) return t && nowMin() >= t[0] * 60 ? `Şu an açık, bugün ${range(t)}` : "Şu an açık";
  if (t && nowMin() < t[0] * 60) return `Şu an kapalı, bugün ${range(t)} açık`;
  for (let i = 1; i < 8; i++) {
    const date = addDays(today(), i), h = hoursOf(date);
    if (h) return `Şu an kapalı, ${dayName(date)} ${range(h)} açık`;
  }
  return "";
}

// last: minutes before closing of the last time offered. ahead: minutes from now to the first one.
const PICKUP = { resource: "gelal", step: 15, last: 15, ahead: SITE.menu?.prepMinutes ?? 20 };
const RESERVE = { resource: "masa", step: 30, last: 60, ahead: 1 };
function slotsOf(date, { resource, step, last, ahead }) {
  const open = hoursOf(date);
  if (!open) return [];
  const out = [];
  for (let m = Math.ceil(open[0] * 60 / step) * step; m <= Math.min(open[1] * 60 - last, 1439); m += step) {
    const time = YT.toTime(m);
    if (date > today() || m >= nowMin() + ahead) out.push({ time, free: YT.isFree({ date, time, minutes: last, resource }) });
  }
  return out;
}
const dayFree = (date, kind) => slotsOf(date, kind).some(s => s.free);

/* ---------- fixed parts of the page ---------- */
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery || B.address)}`;
const pick = path => path.split(".").reduce((o, k) => o?.[k], SITE);

function fillPage() {
  $$("[data-text]").forEach(el => { const v = pick(el.dataset.text); el.textContent = v || ""; el.hidden = !v; });
  $$("[data-tel]").forEach(el => { el.href = `tel:${(B.phone || "").replace(/[^\d+]/g, "")}`; });
  $$("[data-wa]").forEach(el => { el.href = YT.wa(B.whatsapp, "Merhaba, "); });
  $$("[data-maps]").forEach(el => { el.href = mapsUrl; });
  $$("[data-insta]").forEach(el => { el.hidden = !B.instagram; el.href = `https://www.instagram.com/${B.instagram}`; });
  $$("[data-table-name]").forEach(el => { el.textContent = TABLE_NAME; });
  $$("[data-calls]").forEach(el => { el.innerHTML = `<button type="button" class="btn line" data-call="garson">Garson çağırın</button><button type="button" class="btn line" data-call="hesap">Hesabı isteyin</button>`; });
  $("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.name);
  $("[data-brand]").toggleAttribute("data-long", !SITE.images.logo && B.name.length > 24);
  // Breaks only between the parts of the address: "Yaşam Vadisi 3. Etap" stays together.
  $("#address").innerHTML = (B.address || "").split(", ").map((part, i, all) => `<span>${esc(part)}${i < all.length - 1 ? "," : ""}</span>`).join(" ");
  $("#hours-box").hidden = !SITE.hoursText && !SITE.hours;
  if (SITE.highlight) {
    const box = $("#highlight");
    box.hidden = false;
    box.querySelector("h2").textContent = SITE.highlight.title;
    box.querySelector("p").textContent = SITE.highlight.text;
  }
  fillPhotos();
  fillReviews();
  // A shop that only sells to take away has no "masa", "siparis" and "salon" entries in the panel.
  const has = id => (SITE.panel?.resources || []).some(r => r.id === id);
  if (!has("masa")) $$('#masa, .mode, [data-reserve], a[href="#masa"]').forEach(el => { el.hidden = true; });
  if (!has("siparis")) $$('a[href^="masa?"]').forEach(el => { el.hidden = true; });
}

function fillPhotos() {
  const { hero, heroMobile, place } = SITE.images;
  if (hero && !TABLE) $("#hero-photo").innerHTML = `${heroMobile ? `<source media="(max-width: 767px)" srcset="${esc(heroMobile.src)}">` : ""}<img src="${esc(hero.src)}" alt="${esc(hero.alt)}" width="1280" height="714" fetchpriority="high">`;
  $("[data-sample=hero]").hidden = !hero?.sample;
  if (place) $("#place-photo").innerHTML = `<img src="${esc(place.src)}" alt="${esc(place.alt)}" width="1280" height="714" loading="lazy">${place.sample ? `<figcaption class="sample">Örnek görsel</figcaption>` : ""}`;
  $("#place-photo").hidden = !place;
}

// Quotes need customers whose purchase is verified; without them only the rating line with the link to Google is shown.
function fillReviews() {
  const reviews = SITE.reviews || [];
  $("#yorumlar").hidden = !reviews.length;
  $$('a[href="#yorumlar"]').forEach(a => { a.hidden = !reviews.length; });
  $("#review-list").innerHTML = reviews.map(r => `<li>${esc(r.text)}<b>${esc(r.who)}</b></li>`).join("");
  if (!B.rating || !B.reviewCount) return;
  $("#rating").hidden = false;
  $("#rating").innerHTML = `Google puanı ${B.rating.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}, ${B.reviewCount.toLocaleString("tr-TR")} değerlendirme${B.ratingDate ? ` <span>(${esc(B.ratingDate)})</span>` : ""}<br><a href="${esc(B.mapsUrl || mapsUrl)}" target="_blank" rel="noopener" data-yt-action="maps">Google yorumlarını okuyun</a>`;
}

/* ---------- menu ---------- */
const allergenNames = it => (it.allergens || []).map(id => ALLERGENS[id] || id);
const dishOf = id => YT.items().find(it => it.id === id);

function detailsHtml(it) {
  const sample = SITE.menu?.sample;
  return `
    <details data-dish="${it.id}">
      <summary>İçindekiler${sample ? " (örnek)" : ""}</summary>
      <div>
        <p>${it.ingredients ? `<b class="label">${sample ? "Örnek içindekiler:" : "İçindekiler:"}</b> ${esc(it.ingredients)}` : "İçindekiler için bize sorun."}</p>
        <p>${it.allergens?.length ? `<b>Alerjen:</b> ${esc(allergenNames(it).join(", "))}` : "Alerjen bilgisi için bize sorun."}</p>
        ${it.kcal ? `<p><b>Enerji:</b> ${esc(it.kcal)} kcal</p>` : ""}
      </div>
    </details>`;
}

function dishHtml(it) {
  const img = it.image, priced = it.price != null;
  const text = [it.desc, !priced && it.unit?.replaceAll(" ", "\u00a0")].filter(Boolean).join(" ");
  return `
    <article class="dish" id="yemek-${it.id}">
      <div class="dish-text">
        <h4>${esc(it.name)}</h4>
        ${text ? `<p class="desc">${esc(text)}</p>` : ""}
        ${priced ? `<p class="cost"><b>${money(it.price)}</b>${esc(it.unit)}</p>` : ""}
        <p class="has"></p>
      </div>
      ${detailsHtml(it)}
      <div class="dish-side${img ? " plated" : ""}">
        ${img ? `<div class="plate${img.sample ? "" : " is-real"}"><img src="${esc(img.src)}" alt="${esc(img.alt)}" width="900" height="900" loading="lazy"></div>` : ""}
        <div class="count" data-count="${it.id}"></div>
      </div>
    </article>`;
}

function renderMenu() {
  const items = YT.items();
  const open = new Set($$("#dishes details[open]").map(d => d.dataset.dish));
  const groups = [...new Set(items.map(it => it.group || "Menü"))];
  $("#cats").innerHTML = groups.map((g, i) => `<a href="#bolum-${i}">${esc(g)}</a>`).join("");
  $("#cats").hidden = groups.length < 2;
  $("#dishes").innerHTML = groups.map((g, i) => `
    <section class="group" id="bolum-${i}" aria-labelledby="bolum-${i}-ad">
      <h3 id="bolum-${i}-ad">${esc(g)}</h3>
      ${items.filter(it => (it.group || "Menü") === g).map(dishHtml).join("")}
    </section>`).join("");
  $$("#dishes details").forEach(d => { d.open = wide.matches || open.has(d.dataset.dish); });
  $("#sample-photos").hidden = !items.some(it => it.image?.sample);
  $("#sample-line").hidden = !SITE.menu?.sample;
  $("#price-line").textContent = priceLine(items);
  items.forEach(it => drawCount(it.id));
  renderAllergyChips(items);
  markAllergies();
  spy();
}

// The panel stores no date for a price change, so the site notes the day it first sees prices that differ from config.js.
function priceDate() {
  const sign = list => list.map(it => `${it.id}:${it.price ?? ""}`).join();
  const now = sign(YT.items({ all: true }));
  if (now === sign(SITE.items)) return SITE.menu?.updated;
  const key = `yt_prices_${B.name}`;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  if (saved.sign !== now) {
    saved = { sign: now, date: today() };
    try { localStorage.setItem(key, JSON.stringify(saved)); } catch {}
  }
  return saved.date;
}
const WHO = TABLE ? "garsona" : "bize";
function priceLine(items) {
  const priced = items.filter(it => it.price != null).length;
  if (!priced) return `Fiyatlar için ${WHO} sorun.`;
  const date = priceDate();
  return [
    "Fiyatlara KDV dahildir.",
    date && `Güncelleme: ${fmt(date, { day: "numeric", month: "long", year: "numeric" }).replaceAll(" ", "\u00a0")}.`,
    priced < items.length && `Fiyatını görmediğiniz ürünler için ${WHO} sorun.`
  ].filter(Boolean).join(" ");
}

function drawCount(id) {
  const box = $(`[data-count="${id}"]`);
  if (!box) return;
  const n = state.cart.get(id) || 0, name = esc(dishOf(id).name);
  box.toggleAttribute("data-n", n > 0);
  box.innerHTML = n
    ? `<button type="button" data-step="-1" data-id="${id}" aria-label="${name}, bir azalt">−</button><output>${n}</output><button type="button" data-step="1" data-id="${id}" aria-label="${name}, bir artır">+</button>`
    : `<button type="button" class="add" data-step="1" data-id="${id}" aria-label="${name} ekle">Ekle</button>`;
}

/* ---------- allergies ---------- */
function renderAllergyChips(items) {
  const used = Object.keys(ALLERGENS).filter(id => items.some(it => it.allergens?.includes(id)));
  $("#allergy-toggle").hidden = !used.length;
  $("#allergy-chips").innerHTML = used.map(id => `<button type="button" data-allergy="${id}" aria-pressed="${state.allergies.has(id)}">${esc(ALLERGENS[id])}</button>`).join("");
}
const hits = it => (it.allergens || []).filter(id => state.allergies.has(id)).map(id => ALLERGENS[id]);

// Marks, never hides: a dish without a mark is not promised to be safe.
function markAllergies() {
  const items = YT.items();
  let n = 0;
  for (const it of items) {
    const found = hits(it), row = document.getElementById(`yemek-${it.id}`);
    const unknown = state.allergies.size && !it.allergens?.length;
    row.toggleAttribute("data-flag", found.length > 0);
    row.toggleAttribute("data-ask", !!unknown);
    row.querySelector(".has").textContent = found.length ? `İçinde var: ${found.join(", ").toLocaleLowerCase("tr")}` : unknown ? "Alerjen bilgisi için bize sorun" : "";
    if (found.length) n++;
  }
  $("#allergy-result").textContent = !state.allergies.size ? "Listede olmayan bir alerjiniz varsa bize sorun."
    : `${n} yemek işaretlendi. Yemekler aynı mutfakta hazırlanır, alerjinizi siparişinize de yazarız.`;
}

/* ---------- order slip ---------- */
const ticket = $("#ticket"), form = $("#order");
const wide = matchMedia("(min-width: 1080px)");
const lines = () => [...state.cart].map(([id, n]) => ({ it: dishOf(id), n })).filter(l => l.it);
const total = () => Math.round(lines().reduce((sum, { it, n }) => sum + (it.price || 0) * n, 0) * 100) / 100;
const allPriced = () => lines().every(l => l.it.price != null);
const countAll = () => lines().reduce((sum, l) => sum + l.n, 0);

function saveCart() { try { sessionStorage.setItem(CART_KEY, JSON.stringify([...state.cart])); } catch {} }

function step(id, by, inSlip) {
  const n = Math.min(99, (state.cart.get(id) || 0) + by);
  if (n > 0) state.cart.set(id, n); else state.cart.delete(id);
  saveCart();
  drawCount(id);
  if (by > 0) nudge(id);
  if (!$("#done").hidden) resetTicket();
  $("#err-lines").textContent = "";
  renderSlip();
  // Both places were redrawn: put the focus back on the button that was pressed.
  const box = inSlip ? $("#lines") : $(`[data-count="${id}"]`);
  (box.querySelector(`[data-id="${id}"][data-step="${by}"]`) || box.querySelector("button"))?.focus({ preventScroll: true });
}
function nudge(id) {
  const row = document.getElementById(`yemek-${id}`);
  row.classList.add("just");
  setTimeout(() => row.classList.remove("just"), 260);
}

function renderSlip() {
  const rows = lines(), n = countAll();
  const need = { gelal: "Henüz yemek seçmediniz. Menüde \"Ekle\" düğmesine dokunun.", masa: "Yemek seçmeden de masa ayırtabilirsiniz.", siparis: "Henüz yemek seçmediniz. Menüde \"Ekle\" düğmesine dokunun." }[state.mode];
  // Only a takeaway order is answered with a message that carries the total.
  const later = { gelal: "Toplamı siparişinizi onaylarken yazarız.", masa: "Diğer fiyatlar için bize sorun.", siparis: "Fiyatlar için garsona sorun." }[state.mode];
  $("#lines").innerHTML = !rows.length ? `<p class="slip-note">${need}</p>` : `
    <table class="slip">
      <thead><tr><th scope="col">Adet</th><th scope="col">Yemek</th><th scope="col">${total() ? "Tutar" : ""}</th></tr></thead>
      <tbody>${rows.map(({ it, n }) => `<tr>
        <td><div class="stepper"><button type="button" data-step="-1" data-id="${it.id}" aria-label="${esc(it.name)}, bir azalt">−</button><output>${n}</output><button type="button" data-step="1" data-id="${it.id}" aria-label="${esc(it.name)}, bir artır">+</button></div></td>
        <td>${esc(it.name)}${hits(it).length ? `<small>İçinde var: ${esc(hits(it).join(", ").toLocaleLowerCase("tr"))}</small>` : ""}</td>
        <td>${it.price != null ? money(it.price * n) : total() ? `<span class="ask">${WHO} sorun</span>` : ""}</td></tr>`).join("")}</tbody>
      ${allPriced() ? `<tfoot><tr><td colspan="2">Toplam</td><td>${money(total())}</td></tr></tfoot>` : ""}
    </table>
    ${allPriced() ? "" : `<p class="slip-note">${total() ? `Fiyatı yazan yemekler ${money(total())}. ` : ""}${total() || state.mode !== "masa" ? later : "Fiyatlar için bize sorun."}</p>`}`;
  $("#bar-order").hidden = !n;
  $("#bar-idle").hidden = n > 0;
  $("#bar-order b").textContent = `${n} adet${n && allPriced() ? `, ${money(total())}` : ""}`;
  measureBar();
}

function renderPickup() {
  const soon = isOpenIn(0) && isOpenIn(PICKUP.ahead) && !closedByOwner(today());
  let date = today();
  for (let i = 0; i < 8 && !soon && !dayFree(date, PICKUP); i++) date = addDays(date, 1);
  const select = $("#pickup"), keep = select.value;
  const day = date === today() ? "Bugün" : fmt(date, { day: "numeric", month: "long", weekday: "long" });
  select.innerHTML = `${soon ? `<option value="${date}">En kısa sürede</option>` : ""}${slotsOf(date, PICKUP).filter(s => s.free).map(s => `<option value="${date} ${s.time}">${day} ${s.time}</option>`).join("")}`;
  if ([...select.options].some(o => o.value === keep)) select.value = keep;
}

function renderDays() {
  const days = Array.from({ length: 14 }, (_, i) => addDays(today(), i))
    .map(date => ({ date, free: dayFree(date, RESERVE), closed: !hoursOf(date) }))
    .filter(d => d.free || d.closed || d.date > today());   // today disappears after its last hour
  if (!days.some(d => d.date === state.date && d.free)) state.date = days.find(d => d.free)?.date;
  $("#days").innerHTML = days.map(({ date, free, closed }) => `<label><input type="radio" name="day" value="${date}" ${date === state.date ? "checked" : ""} ${free ? "" : "disabled"}><span>${date === today() ? "Bugün" : fmt(date, { weekday: "short" })}<b>${Number(date.slice(8))}</b>${free ? fmt(date, { month: "short" }) : closed ? "kapalı" : "dolu"}</span></label>`).join("");
  renderTimes();
}
function renderTimes() {
  const select = $("#time"), keep = select.value;
  select.innerHTML = `<option value="">Saat seçin</option>${slotsOf(state.date, RESERVE).map(s => `<option value="${s.time}" ${s.free ? "" : "disabled"}>${s.time}${s.free ? "" : ", dolu"}</option>`).join("")}`;
  if ([...select.options].some(o => o.value === keep && !o.disabled)) select.value = keep;
}

function setMode(mode) {
  state.mode = mode;
  $$("[data-for]").forEach(el => { el.hidden = el.dataset.for !== mode; });
  $$("[name=mode]").forEach(el => { el.checked = el.value === mode; });
  $("#ticket-title").textContent = { gelal: "Siparişiniz", masa: "Masa ayırtın", siparis: `${TABLE_NAME} siparişi` }[mode];
  $("#send").textContent = { gelal: "Siparişi gönderin", masa: "Masayı ayırtın", siparis: "Siparişi garsona gönderin" }[mode];
  form.elements.note.placeholder = mode === "masa" ? "Bebek sandalyesi gibi" : "Soğansız, az acılı gibi";
  clearErrors();
  renderSlip();
}

/* The slip stands beside the menu on wide screens and is a full-screen sheet on phones: the same dialog, opened without focus or modally. */
function placeTicket() {
  $("#allergy").hidden = !wide.matches;
  $("#allergy-toggle").setAttribute("aria-expanded", wide.matches);
  if (ticket.open) ticket.close();
  if (wide.matches) ticket.setAttribute("open", "");
}
function openTicket() {
  if (!wide.matches && !ticket.open) ticket.showModal();
  if (wide.matches) ticket.scrollIntoView({ block: "nearest" });
  ticket.scrollTop = 0;
  $("#ticket-title").focus({ preventScroll: true });
}

/* ---------- send ---------- */
const ERRORS = {
  lines: () => state.mode !== "masa" && !lines().length && "Menüden en az bir yemek ekleyin.",
  time: () => state.mode === "masa" && !$("#time").value && "Saat seçin.",
  name: () => !TABLE && form.elements.name.value.trim().length < 2 && "Adınızı yazın.",
  phone: () => !TABLE && !/^905\d{9}$/.test(YT.digits(form.elements.phone.value)) && "05 ile başlayan 11 haneli cep numaranızı yazın."
};
const inputOf = { time: "#time", name: "[name=name]", phone: "[name=phone]" };
function showError(key) {
  const text = ERRORS[key]() || "";
  $(`#err-${key}`).textContent = text;
  if (inputOf[key]) $(inputOf[key]).setAttribute("aria-invalid", !!text);
  return text;
}
const clearErrors = () => Object.keys(ERRORS).forEach(key => { $(`#err-${key}`).textContent = ""; if (inputOf[key]) $(inputOf[key]).removeAttribute("aria-invalid"); });

const hhmm = () => YT.toTime(nowMin());
const readOrder = () => ({
  dishes: lines().map(({ it, n }) => `${n}\u00a0${it.name}`),
  total: allPriced() ? money(total()) : "",
  allergy: [...state.allergies].map(id => ALLERGENS[id].toLocaleLowerCase("tr")).join(", ")
});

// Requests from a table carry no `time`: the panel would call a time that is already over a clash.
function buildRecord(order) {
  const { mode } = state;
  const [date, time] = mode === "gelal" ? $("#pickup").value.split(" ") : mode === "masa" ? [state.date, $("#time").value] : [today()];
  const ordered = order.dishes.length > 0, otherDay = date !== today();
  // The panel row shows the values without their labels, so a value must be clear on its own.
  const summary = [
    mode === "masa" && ["Kişi", `${state.guests} kişilik`],
    mode === "gelal" && ["Alacağı saat", !time ? "En kısa sürede" : otherDay ? `${fmt(date)} ${time}` : time],
    mode !== "masa" && ["Sipariş saati", `${otherDay ? `${fmt(today(), { day: "numeric", month: "short" })} ` : ""}${hhmm()} siparişi`.replaceAll(" ", "\u00a0")],
    ordered && ["Sipariş", order.dishes.join(", ")],
    ordered && (order.total || mode === "gelal") && ["Toplam", order.total || "..... TL"],   // dots: the owner fills them in before sending the message
    order.allergy && ["Dikkat", `Alerji: ${order.allergy}`]
  ].filter(Boolean);
  return {
    name: TABLE ? TABLE_NAME : form.elements.name.value.trim(), phone: TABLE ? "" : form.elements.phone.value.trim(), note: form.elements.note.value.trim(),
    date, time, minutes: { gelal: 15, masa: 90 }[mode], resource: mode, summary
  };
}

// The visitor's own WhatsApp message with the same content as the record in the panel.
function letter(rec, order) {
  const row = label => rec.summary.find(([k]) => k === label)?.[1];
  const day = fmt(rec.date);
  const opening = {
    gelal: "Merhaba, gelip almak üzere sipariş vermek istiyorum.",
    masa: `Merhaba, ${day} saat ${rec.time} için ${row("Kişi")} masa ayırtmak istiyorum.`,
    siparis: `${rec.name}, sipariş vermek istiyorum.`,
    salon: `${rec.name}, ${row("İstek")?.toLocaleLowerCase("tr")}`
  }[rec.resource];
  return [
    opening,
    ...order.dishes,
    order.dishes.length > 0 && order.total && `Toplam: ${order.total}`,
    rec.resource === "gelal" && `Alacağım saat: ${rec.time ? `${day} ${rec.time}` : "En kısa sürede"}`,
    order.allergy && `Alerjim: ${order.allergy}`,
    rec.note && `Not: ${rec.note}`,
    rec.phone && `${rec.name}, ${rec.phone}`
  ].filter(Boolean).join("\n");
}

function showDone(rec, title, order = { dishes: [] }) {
  const text = letter(rec, order);
  form.hidden = true;
  $("#done").hidden = false;
  $("#done").innerHTML = `
    <h2 tabindex="-1">${esc(title)}</h2>
    <p>Bu bir önizleme olduğu için talep işletmeye gönderilmedi. Site yayına alındığında işletmeye şu bilgiler ulaşır:</p>
    <p class="letter">${esc(text)}</p>
    <a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
    <a class="btn ghost" href="${YT.wa(B.whatsapp, text)}" target="_blank" rel="noopener">Aynı mesajı WhatsApp'tan gönderin</a>
    <button type="button" class="again" data-again>Menüye dönün</button>`;
  if (!wide.matches && !ticket.open) ticket.showModal();
  ticket.scrollTop = 0;
  $("#done h2").focus({ preventScroll: true });
}
function resetTicket() {
  $("#done").hidden = true;
  form.hidden = false;
}

function submit(e) {
  e.preventDefault();
  const wrong = Object.keys(ERRORS).filter(showError);
  if (wrong.length) {
    const target = inputOf[wrong[0]] ? $(inputOf[wrong[0]]) : $("#err-lines");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "center" });
    return;
  }
  const order = readOrder(), record = buildRecord(order);
  state.cart.clear();
  saveCart();
  form.elements.note.value = "";
  const rec = YT.add(record);             // fires yt:change, which redraws menu and slip
  showDone(rec, state.mode === "masa" ? "Masa talebiniz yazıldı" : "Siparişiniz yazıldı", order);
}

function call(kind) {
  const want = { garson: "Garson çağırıyor", hesap: "Hesabı istiyor" }[kind];
  const rec = YT.add({ name: TABLE_NAME, date: today(), resource: "salon", summary: [["İstek", want], ["Saat", hhmm()]] });
  showDone(rec, { garson: "Garson çağırdınız", hesap: "Hesabı istediniz" }[kind]);
}

/* ---------- sticky bars ---------- */
function measureBar() { document.documentElement.style.setProperty("--bar-h", `${$("#bar").offsetHeight}px`); }

// Marks the menu part under the category bar and keeps its tab in view.
function spy() {
  const bar = $("#cats"), edge = bar.getBoundingClientRect().bottom + 24;
  const at = $$(".group").filter(g => g.getBoundingClientRect().top <= edge).pop()?.id;
  for (const a of bar.children) {
    const on = a.hash === `#${at || "bolum-0"}`;
    if (on && !a.hasAttribute("aria-current")) bar.scrollTo({ left: a.offsetLeft - 40, behavior: "smooth" });
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  }
}

/* ---------- events ---------- */
const CLICK = {
  step: el => step(el.dataset.id, Number(el.dataset.step), ticket.contains(el)),
  reserve: () => { resetTicket(); setMode("masa"); openTicket(); },
  guests: el => { state.guests = Math.max(1, Math.min(30, state.guests + Number(el.dataset.guests))); $("#guests").textContent = state.guests; },
  allergy: el => {
    const id = el.dataset.allergy;
    if (!state.allergies.delete(id)) state.allergies.add(id);
    el.setAttribute("aria-pressed", state.allergies.has(id));
    markAllergies();
    renderSlip();
  },
  call: el => call(el.dataset.call),
  close: () => ticket.close(),
  again: () => { resetTicket(); if (!wide.matches) ticket.close(); }
};

function bind() {
  document.addEventListener("click", e => {
    if (e.target === ticket) return wide.matches || ticket.close();
    const el = e.target.closest("button, a");
    if (!el) return;
    for (const [key, fn] of Object.entries(CLICK)) if (key in el.dataset) return fn(el);
  });
  $("#bar-order").addEventListener("click", () => { resetTicket(); if (state.mode === "masa" ) setMode("gelal"); openTicket(); });
  $("#allergy-toggle").addEventListener("click", e => {
    const box = $("#allergy");
    box.hidden = !box.hidden;
    e.currentTarget.setAttribute("aria-expanded", !box.hidden);
  });
  $("#open-all").addEventListener("click", e => {
    const on = e.currentTarget.getAttribute("aria-pressed") !== "true";
    e.currentTarget.setAttribute("aria-pressed", on);
    e.currentTarget.textContent = on ? "İçindekileri kapat" : "Bütün içindekileri aç";
    $$("#dishes details").forEach(d => { d.open = on; });
  });
  form.addEventListener("submit", submit);
  form.addEventListener("change", e => {
    if (e.target.name === "mode") setMode(e.target.value);
    if (e.target.name === "day") { state.date = e.target.value; renderTimes(); }
    const key = Object.keys(inputOf).find(k => e.target.matches(inputOf[k]));
    if (key) showError(key);
  });
  ticket.addEventListener("close", () => { if (!$("#done").hidden) resetTicket(); });
  wide.addEventListener("change", () => { placeTicket(); renderMenu(); });
  addEventListener("resize", measureBar);
  let queued = false;
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; spy(); }); } }, { passive: true });
  addEventListener("yt:change", refresh);
  addEventListener("pageshow", e => { if (e.persisted) refresh(); });
}

// The owner changed a price, finished a dish or closed a day in the panel.
function refresh() {
  $$("[data-open-now]").forEach(el => { el.textContent = openText(); });
  const gone = [...state.cart.keys()].filter(id => !dishOf(id));
  const names = gone.map(id => SITE.items.find(it => it.id === id)?.name).filter(Boolean);
  gone.forEach(id => state.cart.delete(id));
  if (gone.length) saveCart();
  renderMenu();
  renderPickup();
  renderDays();
  renderSlip();
  if (names.length) $("#err-lines").textContent = `${names.join(", ")} bitti, siparişinizden çıkardık.`;
}

fillPage();
bind();
refresh();
setMode(state.mode);
placeTicket();
