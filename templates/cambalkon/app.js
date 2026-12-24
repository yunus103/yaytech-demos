const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const { esc, addDays, today, fmt, money } = YT;
const B = SITE.business, G = SITE.glazing;
const MAPS = B.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const lower = s => s.toLocaleLowerCase("tr");
const decimal = (n, digits = 1) => n.toLocaleString("tr-TR", { maximumFractionDigits: digits });

const state = {
  shape: "duz", side: "sag", ...G.start, glass: G.glass[0].id, profile: G.profiles[0].id, type: "", touched: false,
  item: "", date: "", part: null, days: 5, photos: [], sent: false,
};
const items = () => YT.items();
const itemById = id => items().find(it => it.id === id);
const balconies = () => items().filter(it => it.balcony);
const byId = (list, id) => list.find(x => x.id === id);

// ---- static content ----
function fillTexts() {
  for (const el of $$("[data-text]")) {
    el.textContent = el.dataset.text.split(".").reduce((o, k) => o?.[k], SITE)?.replace(" / ", "\u00a0/\u00a0").replace(/(cam) (balkon)/gi, "$1\u00a0$2") ?? "";
  }
  $("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.shortName || B.name);
  for (const a of $$("[data-tel]")) a.href = `tel:+${YT.digits(B.phone) || B.phone.replace(/\D/g, "")}`;
  $("[data-maps]").href = MAPS;
  if (B.instagram) Object.assign($("[data-ig]"), { hidden: false, href: `https://instagram.com/${encodeURIComponent(B.instagram)}` });
  const rated = B.rating && B.reviewCount;
  $("#highlight").hidden = !SITE.highlight && !rated;
  $("#highlight h2").hidden = $("#highlight h2 + p").hidden = !SITE.highlight;
  $("#rating").hidden = !rated;
  $("#rating").innerHTML = rated ? `<span>Google'da ${B.reviewCount} değerlendirme, ortalama\u00a0${B.rating.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}${B.ratingDate ? ` <span class="when">(${esc(B.ratingDate)})</span>` : ""}</span> <a href="${esc(MAPS)}" target="_blank" rel="noopener">Google yorumlarını okuyun</a>` : "";
  $("#hours").textContent = SITE.hoursText ? `${SITE.hoursText.replaceAll(" – ", "\u00a0–\u00a0")}.` : "";
  if (!SITE.hoursText) $("#adres h2").textContent = "Adres";
}

const photo = ({ src, alt, sample, mobile }, size) => `
  <picture>${mobile ? `<source media="(max-width: 700px)" srcset="${esc(mobile)}">` : ""}<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" ${size}></picture>
  ${sample ? '<span class="sample">Örnek görsel</span>' : ""}`;

function fillPhotos() {
  const { finished } = SITE.images;
  $("#finished").hidden = !finished;
  if (finished) $("#finished").innerHTML = photo(finished, 'width="1600" height="900"');
}

function fillProcess() {
  const steps = SITE.process || [], { work } = SITE.images;
  $("#surec").hidden = !steps.length;
  $("#track").innerHTML = `
    ${work ? `<figure>${photo(work, 'width="1200" height="900"')}</figure>` : ""}
    <ol>${steps.map(s => `<li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("")}</ol>`;
}

function fillQuestions() {
  const list = SITE.questions || [];
  $("#sorular").hidden = !list.length;
  $("#questions").innerHTML = list.map(({ q, a, photo: key }) => {
    const image = SITE.images[key];
    return `<article${image ? ' class="with-photo"' : ""}>${image ? `<figure>${photo(image, 'width="1200" height="900"')}</figure>` : ""}<div><h3>${esc(q)}</h3><p>${esc(a)}</p></div></article>`;
  }).join("");
}

function fillReviews() {
  const reviews = SITE.reviews || [];
  $("#yorumlar").hidden = !reviews.length;
  $("#quotes").innerHTML = reviews.map(r => `<blockquote><p>${esc(r.text)}</p><cite><b>${esc(r.who)}</b>${r.job ? `, ${esc(lower(r.job))}` : ""}</cite></blockquote>`).join("");
}

// Links to a hidden section would lead nowhere.
function pruneNav() {
  for (const a of $$(".top nav a")) a.hidden = !!$(a.getAttribute("href"))?.hidden;
}

// ---- balcony drawing and its controls ----
const SHAPES = [
  { id: "duz", name: "Düz", path: "M3 6h30" },
  { id: "L", name: "L", path: "M3 6h30v13" },
  { id: "U", name: "U", path: "M3 19V6h30v13" },
];
const SIDES = [{ id: "sol", name: "Solda" }, { id: "sag", name: "Sağda" }];
const MEASURES = [
  { key: "width", limits: G.limits.width, label: () => state.shape === "duz" ? "Genişlik" : "Ön genişlik", shown: () => true },
  { key: "left", limits: G.limits.side, label: () => "Sol yan", shown: () => state.shape === "U" },
  { key: "right", limits: G.limits.side, label: () => state.shape === "U" ? "Sağ yan" : "Yan genişlik", shown: () => state.shape !== "duz" },
  { key: "height", limits: G.limits.height, label: () => "Cam yüksekliği", shown: () => true, help: "Korkuluğun üstünden tavana kadar ölçün, korkuluk yoksa yerden tavana." },
];
let drawing = null;

const balconyItem = () => itemById(state.type) || balconies()[0];
const model = () => ({ ...Balcony.plan(state), glassMm: balconyItem()?.glassMm || 8, glass: byId(G.glass, state.glass), profile: byId(G.profiles, state.profile) });

const sizeText = m => m.shape === "duz" ? `${m.total} x ${m.height}\u00a0cm` : `${m.parts.map(p => `${lower(p.name)}\u00a0${p.cm}`).join(", ")}, cam yüksekliği ${m.height}\u00a0cm`;
const shapeText = m => `${m.shape === "duz" ? "Düz" : `${m.shape} balkon`}${m.shape === "L" ? `, yan taraf ${m.side === "sol" ? "solda" : "sağda"} (içeriden)` : ""}, ${m.panes} kanat`;
const balconyText = m => `${sizeText(m)}, ${lower(shapeText(m)).replace(/^(l|u) /, s => s.toUpperCase())}, ${lower(m.glass.name)} cam, ${lower(m.profile.name)} profil`;

function buildControls() {
  $("#fields").innerHTML = MEASURES.map(({ key, help, limits: [min, max] }) => `
    <div class="measure" data-measure="${key}">
      <label for="m-${key}"></label>
      <span class="unit"><input id="m-${key}" data-size-of="${key}" inputmode="numeric" autocomplete="off" maxlength="3" value="${state[key]}" ${help ? `aria-describedby="help-${key}"` : ""}><i>cm</i></span>
      <input type="range" data-slide="${key}" min="${min}" max="${max}" step="5" value="${state[key]}">
      ${help ? `<p class="help" id="help-${key}">${help}</p>` : ""}
      <em class="error" role="alert"></em>
    </div>`).join("");
  const radios = (name, list, extra = () => "") => list.map(o => `<label><input type="radio" name="${name}" value="${esc(o.id)}" ${o.id === state[name] ? "checked" : ""}>${extra(o)}<span>${esc(o.short || o.name)}</span></label>`).join("");
  $("#opt-shape").insertAdjacentHTML("beforeend", radios("shape", SHAPES, o => `<svg viewBox="0 0 36 22" aria-hidden="true"><path d="${o.path}"/></svg>`));
  $("#opt-side").insertAdjacentHTML("beforeend", radios("side", SIDES));
  $("#opt-glass").insertAdjacentHTML("beforeend", radios("glass", G.glass, o => `<i class="swatch pane-swatch" style="--view:url('${esc(SITE.images.view.src)}');--tint:${o.color};--tint-a:${o.opacity}"></i>`));
  $("#opt-profile").insertAdjacentHTML("beforeend", radios("profile", G.profiles, o => `<i class="swatch bar-swatch" style="--profile:${o.color}"></i>`));
  $("#opt-glass").hidden = G.glass.length < 2;
  $("#opt-profile").hidden = G.profiles.length < 2;
}

function drawTypes() {
  const list = balconies();
  if (!byId(list, state.type)) state.type = list[0]?.id || "";
  $("#opt-type").hidden = list.length < 2;
  $$("label", $("#opt-type")).forEach(l => l.remove());
  $("#opt-type").insertAdjacentHTML("beforeend", list.map(it => `<label><input type="radio" name="type" value="${esc(it.id)}" ${it.id === state.type ? "checked" : ""}><span>${esc(it.short || it.name)}</span></label>`).join(""));
}

function drawBalcony() {
  const m = model(), it = balconyItem();
  for (const { key, label, shown } of MEASURES) {
    const el = $(`[data-measure="${key}"]`), slider = $("[type=range]", el);
    el.hidden = !shown();
    $("label", el).textContent = label();
    slider.setAttribute("aria-label", label());
    slider.value = state[key];
    slider.style.setProperty("--at", `${((slider.value - slider.min) / (slider.max - slider.min)) * 100}%`);
    if (document.activeElement !== $("[data-size-of]", el)) $("[data-size-of]", el).value = state[key];
  }
  $("#opt-side").hidden = state.shape !== "L";
  $("#opt-shape").classList.toggle("mirror", state.side === "sol");
  drawing.draw(m);
  $("#result").textContent = `${m.parts.length > 1 ? `Toplam ${decimal(m.total / 100, 2)} metre` : `${decimal(m.total / 100, 2)} metre genişlik`}, ${m.panes} kanat, ${decimal(m.area)} m²`;
  $("#total").innerHTML = it?.price == null
    ? "Kanat sayısı yaklaşıktır, keşifte netleşir."
    : `<b>Yaklaşık ${money(Math.round((m.area * it.price) / 500) * 500)}</b> Kesin fiyat ve kanat sayısı keşifte netleşir.`;
  $("#stage-hint").textContent = m.parts.length > 1 ? "İçeriden bakış, yan taraf öne açılmış çizilir. Camı kenara çekin, kanatlar katlanır." : "Camı sola çekin, kanatlar kenarda katlanıp toplanır.";
  drawChosen();
  drawWhatsapp();
}

function onMove(open) {
  $("#toggle").textContent = open > 0.95 ? "Camları kapatın" : "Camları açın";
  const shade = (1 - open) * byId(G.glass, state.glass).opacity * 0.1;
  $("#shade").style.opacity = shade.toFixed(3);
  $("#stage").style.setProperty("--shade", `${(shade * 100).toFixed(1)}%`);
}

function setMeasure(key, value) {
  state[key] = value;
  state.touched = true;
  $(`[data-measure="${key}"] .error`).textContent = "";
  drawBalcony();
}

// Typing "3" on the way to "360" must not redraw a 3 cm balcony: out-of-range numbers wait until the field is left.
function typeMeasure(input, done) {
  const { key, limits: [min, max] } = MEASURES.find(m => m.key === input.dataset.sizeOf);
  const n = parseInt(input.value.replace(/\D/g, ""), 10);
  if (n >= min && n <= max) return setMeasure(key, n);
  if (!done) return;
  setMeasure(key, Number.isNaN(n) ? state[key] : Math.min(max, Math.max(min, n)));
  input.value = state[key];
  const error = $(`[data-measure="${key}"] .error`);
  error.textContent = `${min} ile ${max}\u00a0cm arasında bir ölçü yazın.`;
  error.scrollIntoView({ block: "nearest", behavior: reduceMotion.matches ? "auto" : "smooth" });
}

// ---- visit form ----
const form = $("#form");
const field = name => form.elements[name].value.trim();
const isBalcony = () => !!itemById(state.item)?.balcony;
const sizeLabels = () => itemById(state.item)?.size || ["Genişlik", "Yükseklik"];

function drawItems() {
  const list = items();
  if (!byId(list, state.item)) state.item = balconyItem()?.id || list[0]?.id || "";
  form.elements.product.innerHTML = list.map(it => `<option value="${esc(it.id)}" ${it.id === state.item ? "selected" : ""}>${esc(it.name)}</option>`).join("");
}

function drawChosen() {
  const m = model();
  $("#sizes").hidden = isBalcony();
  sizeLabels().forEach((label, i) => { $(`[data-size="${i}"]`).textContent = label; });
  $("#size-help").textContent = `${itemById(state.item)?.measure || ""} Yaklaşık yazın, bilmiyorsanız boş bırakın.`.trim();
  $("#chosen").hidden = !isBalcony();
  $("#chosen").innerHTML = `<p>${esc(balconyText(m))}</p><a href="#olcu">Ölçüyü değiştirin</a>`;
  drawRecap();
}

function chooseItem(id) {
  if (!itemById(id)) return;
  state.item = id;
  if (itemById(id)?.balcony && state.type !== id) {
    state.type = id;
    for (const r of $$("#opt-type input")) r.checked = r.value === id;
    drawBalcony();
  }
  form.elements.product.value = id;
  drawChosen();
  drawWhatsapp();
}

const hour = t => t.replace(/^0/, "").replace(":00", "");
const endOf = p => YT.toTime(YT.toMin(p.time) + p.minutes);
const rangeText = p => `${p.time} ile ${endOf(p)} arası`;
const dayText = () => `${fmt(state.date)}, ${rangeText(SITE.visit.parts[state.part])}`;
const isOpen = (date, p) => {
  if (!Array.isArray(SITE.hours)) return true;
  const span = YT.hoursFor(date);
  return !!span && YT.toMin(p.time) >= span[0] * 60 && YT.toMin(p.time) + p.minutes <= span[1] * 60;
};
const isFree = (date, p) => isOpen(date, p) && YT.isFree({ date, time: p.time, minutes: p.minutes });

function drawWeek() {
  const parts = SITE.visit.parts, dates = [];
  for (let d = addDays(today(), 1), i = 0; dates.length < state.days && i < 90; d = addDays(d, 1), i++) {
    if (parts.some(p => isOpen(d, p))) dates.push(d);
  }
  const cell = (date, p, i) => {
    if (!isOpen(date, p) || YT.overlapping({ date }).some(r => r.blocked)) return '<td class="off">kapalı</td>';
    if (!isFree(date, p)) return '<td class="off full">dolu</td>';
    const on = date === state.date && i === state.part;
    return `<td><button type="button" data-date="${date}" data-part="${i}" aria-pressed="${on}" aria-label="${fmt(date)}, ${rangeText(p)}">${on ? "seçildi" : "boş"}</button></td>`;
  };
  $("#week").innerHTML = `
    <thead><tr><td></td>${parts.map(p => `<th scope="col">${esc(p.label)}<small>${hour(p.time)} – ${hour(endOf(p))}</small></th>`).join("")}</tr></thead>
    <tbody>${dates.map(d => `<tr><th scope="row">${fmt(d, { weekday: "long" })}<small>${fmt(d, { day: "numeric", month: "long" })}</small></th>${parts.map((p, i) => cell(d, p, i)).join("")}</tr>`).join("")}</tbody>`;
  $("#more-days").hidden = state.days >= 20;
}

function chooseTime(date, part) {
  Object.assign(state, { date, part });
  setError("when", "");
  drawWeek();
  $(`#week [data-date="${date}"][data-part="${part}"]`).focus({ preventScroll: true });
  drawRecap();
}

const sizeRow = () => {
  const a = field("sizeA"), b = field("sizeB");
  return a && b ? `${a} x ${b}\u00a0cm` : a ? `${lower(sizeLabels()[0])} ${a}\u00a0cm` : b ? `${lower(sizeLabels()[1])} ${b}\u00a0cm` : "";
};

function drawRecap() {
  const it = itemById(state.item);
  if (!it) return;
  const what = [it.name, isBalcony() ? sizeText(model()) : sizeRow()].filter(Boolean).join(", ");
  $("#recap").innerHTML = `<b>${esc(what)}</b>${state.date ? `<br>${dayText()}` : ""}`;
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

function setError(id, message) {
  $(`#err-${id}`).textContent = message;
  const input = form.elements[id];
  if (input) message ? input.setAttribute("aria-invalid", "true") : input.removeAttribute("aria-invalid");
  return !!message;
}

// Shows every missing piece at once and returns the first element to go to.
function firstMissing() {
  const missing = [
    [setError("when", state.date ? "" : "Tablodan boş bir gün ve saat aralığı seçin."), $("#week button")],
    [setError("address", field("address").length > 5 ? "" : "Ölçü alınacak adresi yazın."), form.elements.address],
    [setError("name", field("name").length > 1 ? "" : "Adınızı ve soyadınızı yazın."), form.elements.name],
    [setError("phone", /^905\d{9}$/.test(YT.digits(field("phone"))) ? "" : "05 ile başlayan 11 haneli cep telefonunuzu yazın."), form.elements.phone],
  ];
  return missing.find(([wrong]) => wrong)?.[1];
}

function submit() {
  refreshStore(); // the page may have been open since yesterday
  const missing = firstMissing();
  if (missing) {
    missing.focus({ preventScroll: true });
    return missing.scrollIntoView({ block: "center", behavior: reduceMotion.matches ? "auto" : "smooth" });
  }
  const m = model(), p = SITE.visit.parts[state.part];
  state.sent = true; // from here on the chosen time counts as taken, by this very request
  const rec = YT.add({
    name: field("name"), phone: field("phone"), note: field("note"), items: [state.item],
    date: state.date, time: p.time, minutes: p.minutes,
    summary: [
      ...(isBalcony()
        ? [["Ölçü", `${sizeText(m)}, ${decimal(m.area)}\u00a0m²`], ["Şekil", shapeText(m)], ["Cam", m.glass.name], ["Profil", m.profile.name]]
        : [sizeRow() && ["Ölçü", sizeRow()]]),
      ["Adres", field("address")],
      field("floor") && ["Kat", field("floor")],
    ].filter(Boolean),
    photos: [...(isBalcony() ? [Balcony.sketch(m)] : []), ...state.photos],
  });
  drawDone(rec);
}

function requestText(rec) {
  return [
    `Merhaba, ${lower(itemById(state.item).name)} için keşif istiyorum.`,
    ...rec.summary.map(([k, v]) => `${k}: ${v}`),
    `Gün: ${dayText()}`,
    `Ad soyad: ${rec.name}`,
    rec.note && `Not: ${rec.note}`,
  ].filter(Boolean).join("\n").replaceAll("\u00a0", " ");
}

function drawDone(rec) {
  const rows = [["Ürün", itemById(state.item).name], ["Gün", dayText()], ...rec.summary];
  form.hidden = true;
  $(".visit-head").hidden = true;
  $("#done").hidden = false;
  $("#done").innerHTML = `
    <div>
      <h2 tabindex="-1">Bu bir önizleme, talebiniz işletmeye gönderilmedi</h2>
      <p>Site yayına alındığında talep işletmenin paneline düşer. İşletme ölçüyü, adresi ve fotoğrafı görür, günü onaylar ve size hazır mesaj gönderir.</p>
      <a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
      <a class="btn line" href="${YT.wa(B.whatsapp, requestText(rec))}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan yazın</a>
      <button type="button" class="text-btn" data-again>Yeni talep oluşturun</button>
    </div>
    <div>
      ${isBalcony() ? `<img src="${rec.photos[0]}" alt="Balkonun ölçülü çizimi">` : ""}
      <dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </div>`;
  $("#done h2").focus({ preventScroll: true });
  $("#kesif").scrollIntoView({ block: "start", behavior: reduceMotion.matches ? "auto" : "smooth" });
}

function restart() {
  Object.assign(state, { date: "", part: null, photos: [], sent: false });
  $("#done").hidden = true;
  form.hidden = $(".visit-head").hidden = false;
  drawPhotos(); refreshStore();
  $("#kesif").scrollIntoView({ block: "start" });
}

// ---- other products ----
function drawWorks() {
  const list = items().filter(it => !it.balcony);
  $("#isler").hidden = !list.length;
  $("#works").innerHTML = list.map(it => `
    <li><a href="#kesif" data-item="${esc(it.id)}">
      <b>${esc(it.name)}</b><i>Seçin</i>
      <span>${esc(it.text || "")}${it.price == null ? "" : ` <strong>${esc(`${it.unit || ""} ${money(it.price)}`.trim().replaceAll(" ", "\u00a0"))}</strong>`}</span></a></li>`).join("");
}

// ---- WhatsApp links carry what is chosen so far ----
function drawWhatsapp() {
  const it = itemById(state.item), ofBalcony = `Merhaba, ${lower(balconyItem()?.name || "cam balkon")} için fiyat almak istiyorum. Ölçü: ${balconyText(model())}.`;
  const general = it && !it.balcony ? `Merhaba, ${lower(it.name)} için bilgi almak istiyorum.` : state.touched ? ofBalcony : "Merhaba, cam balkon için bilgi almak istiyorum.";
  for (const a of $$("[data-wa]")) a.href = YT.wa(B.whatsapp, a.dataset.wa === "balcony" ? ofBalcony : general);
}

// The bar would repeat the buttons under the balcony and in the form, so it steps aside while they are on screen.
function initBar() {
  const seen = new Set();
  const watch = new IntersectionObserver(entries => {
    for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
    $("#bar").classList.toggle("away", seen.size > 0);
  }, { rootMargin: "-30% 0px -12% 0px" });
  watch.observe($(".controls-end"));
  watch.observe($("#kesif"));
}

// Phones: while the controls are used, the drawing stays at the top of the screen, cut down to the glass itself.
function initStage() {
  new IntersectionObserver(([e]) => {
    $("#stage").classList.toggle("small", !e.isIntersecting && e.boundingClientRect.top < 0 && matchMedia("(max-width: 1019px)").matches);
  }).observe($("#stage-mark"));
}

function refreshStore() {
  if (state.sent) return;
  if (state.date && !isFree(state.date, SITE.visit.parts[state.part])) {
    Object.assign(state, { date: "", part: null });
    setError("when", "Seçtiğiniz saat aralığı artık boş değil. Başka bir zaman seçin.");
  }
  $("#sample-note").hidden = !YT.list().some(r => r.sample);
  drawTypes(); drawItems(); drawBalcony(); drawWorks(); drawWeek(); pruneNav();
}

// ---- events ----
document.addEventListener("click", e => {
  const el = e.target.closest("button, a");
  if (!el) return;
  const { date, part, drop, item } = el.dataset;
  if (date) chooseTime(date, Number(part));
  if (drop) { state.photos.splice(Number(drop), 1); drawPhotos(); }
  if (item || "balcony" in el.dataset) { if (state.sent) restart(); chooseItem(item || state.type); }
  if ("again" in el.dataset) restart();
  if (el.id === "toggle") drawing.toggle();
  if (el.id === "more-days") { state.days += 5; drawWeek(); }
});
$("#controls").addEventListener("input", e => {
  const { slide, sizeOf } = e.target.dataset;
  if (slide) setMeasure(slide, Number(e.target.value));
  if (sizeOf) typeMeasure(e.target, false);
});
$("#controls").addEventListener("change", e => {
  if (e.target.dataset.sizeOf) typeMeasure(e.target, true);
  if (e.target.type !== "radio") return;
  state[e.target.name] = e.target.value;
  state.touched = true;
  if (e.target.name === "glass") drawing.close(); // the tint shows only on closed panes
  if (e.target.name === "type" && isBalcony()) { state.item = e.target.value; drawItems(); }
  drawBalcony();
});
$("#controls").addEventListener("focusin", e => { if (e.target.dataset.sizeOf) e.target.select(); });
form.addEventListener("change", e => {
  if (e.target.name === "product") chooseItem(e.target.value);
  if (e.target.type === "file") addPhotos(e.target);
});
form.addEventListener("input", e => {
  if (["sizeA", "sizeB"].includes(e.target.name)) { e.target.value = e.target.value.replace(/\D/g, ""); drawRecap(); }
  if (e.target.matches("[aria-invalid]")) setError(e.target.name, "");
});
form.addEventListener("submit", e => { e.preventDefault(); submit(); });
addEventListener("yt:change", refreshStore);

fillTexts();
fillPhotos();
fillProcess();
fillQuestions();
fillReviews();
state.type = balconies()[0]?.id || "";
buildControls();
drawing = Balcony.create($("#stage"), { onMove });
refreshStore();
drawing.introduce();
initStage();
initBar();
