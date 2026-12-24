const { esc } = YT;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const get = path => path.split(".").reduce((o, k) => o?.[k], SITE);
const B = SITE.business;
const O = { leadDays: 3, guests: 20, minGuests: 6, delivery: true, textMax: 30, ...SITE.order };
const SIZES = SITE.sizes;
const MAX_GUESTS = SIZES.at(-1).upTo;
const MAX_CM = Math.max(...SIZES.map(s => s.cm[0]));
const TIERS = ["", "tek kat", "iki kat", "üç kat"];
const capital = s => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);
const WEEKS_SHOWN = 5;
const DAYS_AHEAD = 365;

const fillings = () => YT.items().filter(i => !i.extra);
const extras = () => YT.items().filter(i => i.extra);
const occasion = () => SITE.occasions.find(o => o.name === order.occasion);
const firstDay = () => YT.addDays(YT.today(), O.leadDays);

// Everything the visitor has chosen so far. The slip, the drawing and the request are all rendered from this.
const order = {
  filling: (fillings().find(i => i.id === SITE.startItem) || fillings()[0])?.id,
  guests: O.guests,
  occasion: SITE.occasions[0]?.name || "",
  model: null,          // index in SITE.gallery
  photo: "",            // data URL of the visitor's own picture
  look: "", text: "", allergy: "",
  extras: {},           // item id -> count
  date: "", time: "",
  delivery: false, address: "",
};
let calendarStart = "";   // Monday of the first week on screen

// ---- static content from config ----
function fillPage() {
  // "09:00 – 18:00" must not break at the dash.
  for (const el of $$("[data-text]")) el.textContent = (get(el.dataset.text) || "").replaceAll(" – ", "\u00A0–\u00A0");
  $("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.shortName);
  for (const a of $$("[data-tel]")) a.href = `tel:${B.phone.replace(/[^\d+]/g, "")}`;
  for (const a of $$("[data-wa]")) a.href = YT.wa(B.whatsapp, "Merhaba, pasta siparişi için yazıyorum.");
  const maps = B.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`;
  $("[data-maps]").href = maps;
  if (B.instagram) Object.assign($("[data-insta]"), { hidden: false, href: `https://www.instagram.com/${encodeURIComponent(B.instagram)}/` });
  $("#highlight").hidden = !SITE.highlight;
  $("#allergy-hint").textContent = O.allergenNote || "";
  $("#terms").textContent = `Kişiye özel hazırlanan pastalarda cayma hakkı yoktur.${O.changeDays ? ` Değişiklik ve iptal için en geç ${O.changeDays} gün önce haber verin.` : ""}`;
  $("#after-steps").innerHTML = SITE.copy.after.steps.map(s => `<li>${esc(s)}</li>`).join("");
  const photo = SITE.images.photo;
  $("#after-photo").innerHTML = `<picture>${photo.mobile ? `<source media="(max-width: 699px)" srcset="${esc(photo.mobile)}">` : ""}<img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy"></picture>${sampleTag(photo)}`;
  fillReviews(maps);
}

function fillReviews(maps) {
  const list = SITE.reviews || [];
  $("#yorumlar").hidden = $('[data-nav="yorumlar"]').hidden = !list.length;
  $("#review-list").innerHTML = list.map(r => `<li><p>${esc(r.text)}</p><b>${esc(r.who)}</b></li>`).join("");
  $("#rating").hidden = !(B.rating && B.reviewCount);
  if ($("#rating").hidden) return;
  const source = B.ratingDate ? ` (${esc(B.ratingDate)})` : "";
  $("#rating").innerHTML = `Google'da ${B.reviewCount.toLocaleString("tr-TR")} yorum, ortalama 5 üzerinden ${B.rating.toLocaleString("tr-TR")}${source}. <a href="${esc(maps)}" target="_blank" rel="noopener">Google yorumlarını okuyun</a>`;
}

const sampleTag = image => (image.sample ? `<span class="sample">Örnek görsel</span>` : "");
const picture = image => `<img src="${esc(image.src)}" alt="${esc(image.alt)}" loading="lazy">`;

// ---- filling: the row of slices ----
function drawSlices() {
  const list = fillings();
  if (!list.some(i => i.id === order.filling)) order.filling = list[0]?.id;
  const plates = $("#plates");
  plates.style.setProperty("--n", Math.max(list.length, 3));
  plates.innerHTML = list.map((it, i) => `
    <label class="slice" style="--i:${i}">
      <input type="radio" name="filling" value="${it.id}" ${it.id === order.filling ? "checked" : ""}>
      <span class="pic">${it.image ? `<img src="${esc(it.image.src)}" alt="" width="800" height="800">` : `<span class="none"></span>`}</span>
      <b>${esc(it.name)}<small>${esc(it.layers || "")}</small></b>
    </label>`).join("");
  // A missing photo becomes a plain wedge instead of a broken image.
  for (const img of $$("img", plates)) img.addEventListener("error", () => { img.outerHTML = `<span class="none"></span>`; });
  $("#slice-sample").hidden = !list.some(i => i.image?.sample);
}

function showFilling() {
  const it = fillings().find(i => i.id === order.filling);
  if (!it) return;
  for (const el of $$(".slice")) el.classList.toggle("on", $("input", el).value === it.id);
  $("#chosen-name").textContent = it.name;
  $("#chosen-price").textContent = it.price ? `Kişi başı ${YT.money(it.price)}` : "";
  $("#chosen-layers").textContent = it.layers || "";
}

// A sideways swipe on the slices moves to the next one.
function initSwipe() {
  const plates = $("#plates");
  let x0 = null;
  plates.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  plates.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) < 45) return;
    const inputs = $$("input", plates);
    const next = inputs[inputs.findIndex(i => i.checked) + (dx < 0 ? 1 : -1)];
    if (next) { next.checked = true; next.dispatchEvent(new Event("change", { bubbles: true })); }
  }, { passive: true });
}

// ---- guests and size ----
const sizeFor = guests => SIZES.find(s => s.upTo >= guests) || SIZES.at(-1);
const sizeText = ({ cm }) => `${TIERS[cm.length]}, ${cm.join(" ve ").replace(/ ve (?=.* ve )/, ", ")} cm`;

function buildScale() {
  const draw = $("#scale");
  draw.style.setProperty("--max", MAX_CM);
  draw.innerHTML = `${'<i class="tier"></i>'.repeat(3)}${'<span class="cm"></span>'.repeat(3)}<span class="dish"><b>26 cm<br>yemek<br>tabağı</b></span>`;
  Object.assign($("#guests"), { min: O.minGuests, max: MAX_GUESTS, value: order.guests });
  $("#more-guests").innerHTML = `${MAX_GUESTS} kişiden kalabalıksanız <a href="${YT.wa(B.whatsapp, `Merhaba, ${MAX_GUESTS} kişiden fazlası için pasta siparişi vermek istiyorum.`)}" target="_blank" rel="noopener">WhatsApp'tan yazın</a>.`;
}

function showSize() {
  const { cm } = sizeFor(order.guests);
  const input = $("#guests");
  input.value = order.guests;
  input.style.setProperty("--at", `${((order.guests - O.minGuests) / (MAX_GUESTS - O.minGuests)) * 100}%`);
  $("#count").textContent = `${order.guests} kişi`;
  $("#size-text").textContent = `${capital(sizeText({ cm }))} çapında pasta yeter.`;
  const area = cm.reduce((sum, c) => sum + c * c, 0);
  $$(".tier").forEach((el, i) => {
    el.style.setProperty("--cm", cm[i] || 0);
    el.classList.toggle("under", i < cm.length - 1);
    // The cuts are real: together the tiers are divided into one piece per guest.
    el.style.setProperty("--pieces", Math.max(1, Math.round((order.guests * (cm[i] || 0) ** 2) / area)));
  });
  $$(".cm").forEach((el, i) => {
    const isTop = i === cm.length - 1;
    el.hidden = !cm[i];
    el.classList.toggle("mid", isTop);
    el.textContent = `${cm[i]} cm`;
    // The label sits in the middle of the part of the tier that stays visible.
    el.style.setProperty("--y", isTop ? "0px" : `calc(${(cm[i] + (cm[i + 1] || 0)) / 4} * var(--u))`);
  });
}

// ---- look ----
function drawLook() {
  $("#occasions").innerHTML = SITE.occasions.map(o => `<label class="chip"><input type="radio" name="occasion" value="${esc(o.name)}" ${o.name === order.occasion ? "checked" : ""}><span>${esc(o.name)}</span></label>`).join("");
  const gallery = SITE.gallery || [];
  $("#models-field").hidden = !gallery.length;
  $("#models").innerHTML = gallery.map((g, i) => `
    <label class="model" style="--ratio:${g.ratio || 1}">
      <input type="checkbox" name="model" value="${i}">
      <span class="ph">${picture(g.image)}${sampleTag(g.image)}</span>
      <b>${esc(g.name)}</b>
    </label>`).join("");
}

// Too long a text is not cut: the visitor decides what to shorten.
const textProblem = () => order.text.length > O.textMax ? `En fazla ${O.textMax} harf. ${order.text.length - O.textMax} harf çıkarın.` : "";

function showLook() {
  for (const el of $$('[name="model"]')) el.checked = Number(el.value) === order.model;
  const left = O.textMax - order.text.length;
  $("#text-count").textContent = !order.text ? `En fazla ${O.textMax} harf. İstemiyorsanız boş bırakın.` : left > 0 ? `${left} harf daha yazabilirsiniz.` : left === 0 ? `En fazla ${O.textMax} harf, yazınız tam sığdı.` : "";
  $("#e-text").textContent = textProblem();
  $("#text").toggleAttribute("aria-invalid", false);
  if (left < 0) $("#text").setAttribute("aria-invalid", "true");
}

async function takePhoto(file) {
  if (!file) return;
  try {
    setPhoto(await YT.photo(file), "Fotoğrafınız fişe eklendi.");
  } catch {
    setPhoto("", "Bu dosya açılamadı. Başka bir fotoğraf seçin.");
  }
  update();
}

function setPhoto(photo, message = "İnternette gördüğünüz bir pasta da olur.") {
  order.photo = photo;
  $("#photo-state").textContent = message;
  $("#photo-off").hidden = !photo;
  if (!photo) $("#photo").value = "";
}

// ---- things ordered next to the cake ----
function drawExtras() {
  $("#extras").innerHTML = extras().map(it => `
    <div class="addon">
      ${it.image ? `<span class="ph">${picture(it.image)}${sampleTag(it.image)}</span>` : ""}
      <p><b>${esc(it.name)}</b>${esc(it.layers || "")}${it.price ? ` <span>Adedi ${YT.money(it.price)}</span>` : ""}</p>
      <div class="step">
        <button type="button" class="round" data-extra="${it.id}" data-by="-1" aria-label="${esc(it.name)} azalt">−</button>
        <output>${order.extras[it.id] || 0} adet</output>
        <button type="button" class="round" data-extra="${it.id}" data-by="1" aria-label="${esc(it.name)} artır">+</button>
      </div>
    </div>`).join("");
}

function changeExtra(id, by) {
  const step = SITE.items.find(i => i.id === id).step || 1;
  order.extras[id] = Math.max(0, (order.extras[id] || 0) + by * step);
}

// ---- day and hour ----
// Capacity counts cakes per day, whatever their hour: the day is asked for as a whole.
const dayState = date => {
  if (date < firstDay()) return "early";
  if (!YT.hoursFor(date)) return "closed";
  return YT.isFree({ date }) ? "free" : "full";
};

// Whole weeks from the first possible day on, so the grid is not half full of days that are over.
function drawCalendar() {
  const monday = date => YT.addDays(date, -((YT.parse(date).getDay() + 6) % 7));
  const earliest = monday(firstDay());
  if (calendarStart < earliest) calendarStart = earliest;
  const dates = Array.from({ length: WEEKS_SHOWN * 7 }, (_, i) => YT.addDays(calendarStart, i));
  const monthOf = date => YT.fmt(date, { month: "long", year: "numeric" });
  const cells = dates.map(date => {
    const state = dayState(date);
    const word = { full: "dolu", closed: "kapalı" }[state];
    const note = word || (date.endsWith("-01") ? YT.fmt(date, { month: "short" }) : "");
    return `<button type="button" class="day ${state}" data-date="${date}" aria-pressed="${date === order.date}" aria-label="${YT.fmt(date)}${word ? `, ${word}` : ""}" ${state === "free" ? "" : "disabled"}><b>${Number(date.slice(8))}</b>${note ? `<i>${note}</i>` : ""}</button>`;
  });
  $("#cal").innerHTML = `
    <div class="cal-head">
      <button type="button" data-weeks="-1" aria-label="Önceki haftalar" ${calendarStart === earliest ? "disabled" : ""}>‹</button>
      <b aria-live="polite">${[...new Set([monthOf(dates[0]), monthOf(dates.at(-1))])].join(" – ")}</b>
      <button type="button" data-weeks="1" aria-label="Sonraki haftalar" ${dates.at(-1) > YT.addDays(YT.today(), DAYS_AHEAD) ? "disabled" : ""}>›</button>
    </div>
    <div class="days">${["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map(d => `<span>${d}</span>`).join("")}${cells.join("")}</div>`;
}

function showLeadTime() {
  let date = firstDay();
  for (let i = 0; i < 60 && dayState(date) !== "free"; i++) date = YT.addDays(date, 1);
  $("#lead-text").innerHTML = `En erken <b>${YT.fmt(date)}</b>. Pastalar en az ${O.leadDays} gün önceden sipariş edilir. Daha erken lazımsa <a href="tel:${esc(B.phone.replace(/[^\d+]/g, ""))}">arayın</a>.`;
}

function drawHours() {
  const [open, close] = (order.date && YT.hoursFor(order.date)) || [10, 19];
  const hours = [];
  for (let m = Math.ceil(open) * 60; m < close * 60; m += 60) hours.push(YT.toTime(m));
  if (!hours.includes(order.time)) order.time = "";
  $("#time").innerHTML = `<option value="">Saat seçin</option>${hours.map(t => `<option ${t === order.time ? "selected" : ""}>${t}</option>`).join("")}`;
}

// ---- the slip ----
const modelName = () => [order.model !== null && SITE.gallery[order.model].name, order.photo && "Kendi fotoğrafınız"].filter(Boolean).join(", ");
const modelPhotos = () => [order.model !== null && SITE.gallery[order.model].image.src, order.photo].filter(Boolean);
const whenText = () => [order.date && YT.fmt(order.date), order.time].filter(Boolean).join(", ");
const extraLines = () => extras().filter(i => order.extras[i.id]).map(i => [capital(i.name.split(" ").at(-1)), `${order.extras[i.id]} adet`]);

// [label, value, id of the section that answers it when it is still required]
const slipLines = () => [
  ["İç", fillings().find(i => i.id === order.filling)?.name],
  ["Boy", `${order.guests} kişi, ${sizeText(sizeFor(order.guests))}`],
  ["Ne için", order.occasion],
  ["Model", modelName()],
  ["Renk", order.look],
  ["Yazı", order.text && `“${order.text}”`],
  ...extraLines(),
  ["Alerji", order.allergy],
  ["Gün", whenText(), order.date ? (order.time ? "" : "Saat seçin") : "Gün seçin"],
  O.delivery && ["Teslim", order.delivery ? order.address || "Adrese" : "Gelip alacağım"],
].filter(Boolean);

const shown = new Map();
function drawSlip() {
  $("#lines").innerHTML = slipLines().map(([label, value, missing]) => {
    const isNew = value && shown.has(label) && shown.get(label) !== value;
    shown.set(label, value);
    const thumb = label === "Model" ? modelPhotos().map(p => `<img class="thumb" src="${esc(p)}" alt="">`).join("") : "";
    return `<div class="line"><dt>${esc(label)}</dt><dd ${isNew ? 'class="new"' : ""}>${thumb}${esc(value || "")}${missing ? ` <button type="button" data-go="zaman">${missing}</button>` : ""}</dd></div>`;
  }).join("");
  const sum = total();
  $("#total").hidden = !sum;
  $("#total").textContent = sum ? `Yaklaşık ${YT.money(sum)}` : "";
  $("#fine").textContent = sum ? "Yaklaşık fiyattır, tasarım onayında kesinleşir." : "Ödeme alınmaz. Fiyat, tasarıma göre WhatsApp'tan yazılır.";
}

function total() {
  const price = fillings().find(i => i.id === order.filling)?.price;
  if (!price) return 0;
  return price * order.guests + extras().reduce((sum, i) => sum + (i.price || 0) * (order.extras[i.id] || 0), 0);
}

// ---- phone bar ----
const STOPS = [["kisi", "Sipariş verin"], ["gorunum", "Tasarımı seçin"], ["zaman", "Günü seçin"], ["fis", "Fişi tamamlayın"]];
let stop = STOPS[0][0];
function drawDock() {
  const next = STOPS.find(([id]) => $(`#${id}`).getBoundingClientRect().top > innerHeight * .45);
  stop = next?.[0] || "fis";
  $("#dock-go").textContent = scrollY < 80 ? STOPS[0][1] : stop === "kisi" ? "Kişi sayısını seçin" : next?.[1] || "Fişe dönün";
  const fis = $("#slip").getBoundingClientRect();
  const typing = document.activeElement?.matches("input:not([type=radio], [type=checkbox], [type=range]), textarea, select");
  $("#dock").classList.toggle("away", Boolean(typing) || (fis.top < innerHeight - 160 && fis.bottom > 120));
  $("#dock-text").textContent = [fillings().find(i => i.id === order.filling)?.name, `${order.guests} kişi`, order.date && YT.fmt(order.date, { day: "numeric", month: "short" })].filter(Boolean).join(", ");
}
const showDockSlip = () => { $("#dock-slip").hidden = false; };

// ---- sending ----
function check() {
  const problems = [
    ["text", textProblem(), "#text"],
    ["date", order.date ? "" : "Bir gün seçin.", ".day.free"],
    ["time", !order.date || order.time ? "" : "Saati de seçin.", "#time"],
    ["address", order.delivery && order.address.trim().length < 8 ? "Teslim adresini yazın." : "", "#address"],
    ["name", $("#name").value.trim().length < 2 ? "Adınızı yazın." : "", "#name"],
    ["phone", /^905\d{9}$/.test(YT.digits($("#phone").value)) ? "" : "Cep telefonunuzu 05 ile başlayarak yazın.", "#phone"],
  ];
  for (const [key, text, target] of problems) {
    $(`#e-${key}`).textContent = text;
    if (target.startsWith("#")) $(target).toggleAttribute("aria-invalid", false);
    if (text && target.startsWith("#")) $(target).setAttribute("aria-invalid", "true");
  }
  return problems.find(([, text]) => text);
}

// Labels are part of the contract with SITE.panel: rowFields and the ready messages refer to them.
const summary = () => [
  ["Kişi", `${order.guests} kişi`],
  ["Boy", sizeText(sizeFor(order.guests))],
  ["Ne için", order.occasion],
  ["Model", modelName().replace("Kendi fotoğrafınız", "Müşterinin fotoğrafı")],
  ["Renk ve tema", order.look],
  ["Yazı", order.text || "yok"],
  ["Yanında", extrasText()],
  allergyText() ? ["Dikkat", allergyText()] : ["Alerji bilgisi", "Alerji belirtilmedi"],
  ["Teslim", order.delivery ? "adrese teslim" : "işletmeden alınacak"],
  order.delivery && ["Adres", order.address],
  isYearly() && ["Seneye hatırlatma", "istiyor"],
].filter(row => row && row[1]);
const extrasText = () => extras().filter(i => order.extras[i.id]).map(i => `+ ${order.extras[i.id]} ${i.name.toLocaleLowerCase("tr")}`).join(" ");
// The panel's day list shows the value without its label, and "fındık" alone would read like an ingredient.
function allergyText() {
  const text = order.allergy.replace(/[.\s]+$/, "");
  return text && !/alerji/i.test(text) ? `Alerji: ${text}` : text;
}
const isYearly = () => Boolean(occasion()?.yearly && $("#yearly").checked);

function send() {
  const problem = check();
  if (problem) {
    const target = $(problem[2]) || $("#zaman");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "center" });
    return;
  }
  const rec = YT.add({
    name: $("#name").value.trim(), phone: $("#phone").value.trim(),
    date: order.date, time: order.time, minutes: 30,
    items: [order.filling],
    summary: summary(), photos: modelPhotos(),
    // Two weeks before next year's date, and only for customers who asked for it.
    ...(isYearly() && { due: YT.addDays(order.date, 351) }),
  });
  showDone(rec);
}

function showDone(rec) {
  const text = [`Merhaba, sitenizden pasta siparişi vermek istiyorum.`, `Ad: ${rec.name}`, `Gün: ${YT.fmt(rec.date)}, ${rec.time}`, `İç: ${fillings().find(i => i.id === order.filling).name}`, ...rec.summary.map(([k, v]) => `${k}: ${v}`)].join("\n");
  $("#sign").hidden = true;
  $("#done").hidden = false;
  $("#done").innerHTML = `
    <h3 tabindex="-1">Fişiniz tamam, ${esc(rec.name.split(" ")[0])}</h3>
    <p>Bu sayfa bir önizleme olduğu için siparişiniz işletmeye gönderilmedi.</p>
    <a class="btn btn-main" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
    <a class="btn btn-line" href="${YT.wa(B.whatsapp, text)}" target="_blank" rel="noopener">Aynı siparişi WhatsApp'tan yazın</a>
    <button type="button" class="again" data-again>Yeni sipariş yazın</button>`;
  $("#slip").scrollTo?.(0, 0);
  $("#done h3").focus({ preventScroll: true });
  $("#done").scrollIntoView({ block: "center" });
  drawDock();
}

function startAgain() {
  $("#order").reset();
  Object.assign(order, { model: null, look: "", text: "", allergy: "", extras: {}, date: "", time: "", delivery: false, address: "", occasion: SITE.occasions[0]?.name || "" });
  setPhoto("");
  $("#sign").hidden = false;
  $("#done").hidden = true;
  drawAll();
  $("#ic").scrollIntoView();
}

// ---- rendering ----
function update() {
  showFilling();
  showSize();
  showLook();
  $("#address-field").hidden = !order.delivery;
  $("#yearly-field").hidden = !occasion()?.yearly;
  drawSlip();
  drawDock();
}
function drawAll() {
  drawSlices();
  drawLook();
  drawExtras();
  drawCalendar();
  drawHours();
  showLeadTime();
  update();
}

// ---- events ----
function onInput(e) {
  const { name, value, id } = e.target;
  const error = id && $(`#e-${id}`);
  if (error) { error.textContent = ""; e.target.removeAttribute("aria-invalid"); }
  if (name === "guests") order.guests = Number(value);
  else if (name === "filling" || name === "occasion") order[name] = value;
  else if (["look", "text", "allergy", "address"].includes(name)) order[name] = value.trim();
  else if (name === "delivery") order.delivery = Boolean(value);
  else if (name === "model") order.model = e.target.checked ? Number(value) : null;
  else if (name === "time") order.time = value;
  else if (e.target.id === "photo") return e.type === "change" && takePhoto(e.target.files[0]);
  else return;
  if (["filling", "guests"].includes(name)) showDockSlip();
  update();
}

function onClick(e) {
  const el = e.target.closest("button");
  if (!el) return;
  const { guests, extra, by, weeks: step, date, go } = el.dataset;
  if (guests) { order.guests = Math.min(MAX_GUESTS, Math.max(O.minGuests, order.guests + Number(guests))); showDockSlip(); update(); }
  if (extra) { changeExtra(extra, Number(by)); $("output", el.parentElement).textContent = `${order.extras[extra]} adet`; update(); }
  if (step) { calendarStart = YT.addDays(calendarStart, Number(step) * WEEKS_SHOWN * 7); drawCalendar(); }
  if (date) {
    order.date = date;
    drawCalendar(); drawHours(); update();
    $("#e-date").textContent = "";
    $(`[data-date="${date}"]`).focus({ preventScroll: true });
  }
  if (go) $(`#${go}`).scrollIntoView();
  if (el.id === "dock-go") { showDockSlip(); $(`#${stop}`).scrollIntoView(); }
  if (el.id === "photo-off") { setPhoto(""); update(); $("#photo").focus({ preventScroll: true }); }
  if ("again" in el.dataset) startAgain();
}

function showPreviewLine() {
  const samples = [
    ...(O.sample ? ["iç çeşitleri", "ölçüler", ...extras().map(i => i.name.toLocaleLowerCase("tr")), O.delivery && "adrese teslim", `${O.leadDays} günlük süre`] : []),
    SITE.panel.samples?.length && "dolu günler",
  ].filter(Boolean);
  $("#demo-line").hidden = !samples.length;
  $("#demo-line").textContent = `Önizleme: ${samples.join(", ").replace(/, (?=[^,]*$)/, " ve ")} örnektir.`;
}

function init() {
  fillPage();
  buildScale();
  setPhoto("");
  if (!O.delivery) $("#delivery-field").hidden = true;
  showPreviewLine();
  drawAll();
  initSwipe();
  document.addEventListener("input", onInput);
  document.addEventListener("change", e => { if (e.target.id === "photo") onInput(e); });
  document.addEventListener("click", onClick);
  document.addEventListener("focusin", drawDock);
  document.addEventListener("focusout", () => setTimeout(drawDock));
  addEventListener("scroll", drawDock, { passive: true });
  addEventListener("resize", drawDock);
  $("#order").addEventListener("submit", e => { e.preventDefault(); send(); });
  addEventListener("yt:change", () => { drawSlices(); drawExtras(); drawCalendar(); showLeadTime(); update(); });
}
init();
