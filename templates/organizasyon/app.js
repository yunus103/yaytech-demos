const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = YT.esc;
const B = SITE.business;
const VENUES = SITE.venues || [];
const COLORS = SITE.colors;
const MAX_COLORS = 3;

const events = () => YT.items().filter(i => i.group === "etkinlik");
const extras = () => YT.items().filter(i => i.group === "ek");
const itemById = id => YT.items().find(i => i.id === id);
const colorById = id => COLORS.find(c => c.id === id);

// ---- static content from config ----
const read = path => path.split(".").reduce((o, k) => o?.[k], SITE);
const waLink = text => YT.wa(B.whatsapp, text);
const hasWa = Boolean(YT.digits(B.whatsapp));

const caption = img => (img.sample ? `<small class="sample">Örnek görsel</small>` : "");
const photo = (img, w, h) => `<img src="${esc(img.src)}" alt="${esc(img.alt)}" width="${w}" height="${h}" loading="lazy">${caption(img)}`;
function heroPhoto(img) {
  const focus = img.focus || "50% 50%";
  return `<div class="round"><img src="${esc(img.src)}" alt="${esc(img.alt)}" width="900" height="900" fetchpriority="high" style="object-position:${focus};transform-origin:${focus};transform:scale(${img.zoom || 1})"></div>${caption(img)}`;
}
const money = n => YT.money(n).replace(" ", "\u00a0");
const priceOf = item => (item.price ? `${item.group === "etkinlik" ? "Başlangıç " : ""}${money(item.price)}` : "");

// "Beylikdüzü / İstanbul", "10:00 – 19:00" and the last two words stay on one line.
const tie = text => (text || "").replace(/ ([/–]) /g, "\u00a0$1\u00a0").replace(/ (\S+)$/, "\u00a0$1");

function fillPage() {
  $$("[data-text]").forEach(el => { el.textContent = read(el.dataset.text) || ""; });
  $(".addr").textContent = tie(B.address);
  $("#brand").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}" height="48">` : esc(B.shortName);
  $("#call-text").textContent = B.phone;
  $$(".js-call").forEach(a => { a.href = `tel:+${YT.digits(B.phone)}`; });
  $(".call").setAttribute("aria-label", `${B.phone} numarasını arayın`);
  $$(".js-wa").forEach(a => { a.href = waLink("Merhaba, organizasyon hakkında bilgi almak istiyorum."); a.hidden = !hasWa; });
  $("#maps").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`;
  $("#insta").href = `https://www.instagram.com/${B.instagram}`;
  $("#insta").hidden = !B.instagram;
  $("#hours").textContent = tie(SITE.hoursText);
  $("#hours").hidden = !SITE.hoursText;
  $("#entrance").hidden = !hasWa || !VENUES.length; // firms that go to the customer have no entrance to show
  $("#entrance").href = waLink("Merhaba, giriş kapısının ve araç bırakabileceğim yerin konumunu gönderir misiniz?");
  $("#hero-photo").innerHTML = heroPhoto(SITE.images.hero);
  const side = SITE.images.services;
  $("#services-photo").hidden = !side;
  if (side) $("#services-photo").innerHTML = photo(side, 900, 1125);
}

function fillTip() {
  const tip = SITE.highlight;
  $("#tip").hidden = !tip;
  if (!tip?.button || !hasWa) return;
  $("#tip-btn").hidden = false;
  $("#tip-btn").textContent = tip.button.label;
  $("#tip-btn").href = waLink(tip.button.message);
}

const showSection = (id, visible) => {
  document.getElementById(id).hidden = !visible;
  $$(`a[href="#${id}"]`).forEach(a => { a.hidden = !visible; });
};

function fillReviews() {
  const list = SITE.reviews || [];
  showSection("yorumlar", list.length > 0);
  const quote = r => `<blockquote>${esc(r.text)}</blockquote><cite>${esc(r.who)}</cite>`;
  $("#review-lead").innerHTML = list.slice(0, 1).map(quote).join("");
  $("#reviews").innerHTML = list.slice(1).map(r => `<li>${quote(r)}</li>`).join("");
  if (!B.rating || B.rating < 4.5) return;
  $("#rating").hidden = false;
  $("#rating").textContent = `${B.reviewCount ? `${B.reviewCount} yorumun` : "Yorumların"} ortalaması 5 üzerinden ${B.rating.toLocaleString("tr-TR")}.`;
}

function fillVenues() {
  showSection("mekan", VENUES.length > 0);
  $("#venues").innerHTML = VENUES.map(v => `
    <li>${v.image ? `<figure class="ph">${photo(v.image, 1200, 800)}</figure>` : ""}
      <div class="venue-info"><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p><a class="btn btn-line" href="#plan" data-start data-venue="${v.id}">Planınıza ekleyin</a></div></li>`).join("");
}

// ---- round panel with balloons ----
const ARC = [{ cx: 0.5, cy: 0.5, r: 0.44, from: 122, to: 322, a: 0.15, b: 0.06 }, { cx: 0.5, cy: 0.5, r: 0.45, from: 58, to: 28, a: 0.08, b: 0.05 }];
const garland = (canvas, colors) => Balloons.mount(canvas, { seed: 7, runs: ARC, colors: colors.map(colorById) });

// cqw is relative to the round panel, 64 of it is free next to the balloons: the longest word must fit, all of it in three lines.
function signSize(text) {
  const longest = Math.max(...text.split(/\s+/).map(w => w.length));
  return `${Math.min(15, 64 / (0.58 * longest), (64 * 3) / (0.58 * 1.3 * text.length)).toFixed(1)}cqw`;
}
// White and cream cannot tint the panel or carry the text, so the first real colour does.
const signColor = colors => (colors.map(colorById).find(c => !["beyaz", "krem"].includes(c.id)) || colorById(colors[0])).hex;

// Stands in for an event without a photo: the panel in the event's own colours.
const eventVisual = (e, w, h) => e.image ? photo(e.image, w, h) : `
  <span class="set" data-set="${e.colors.join()}" style="--c:${signColor(e.colors)}" aria-hidden="true"><span class="disc sign"><span style="font-size:${signSize(e.name)}">${esc(e.name)}</span></span><canvas></canvas></span>`;
const mountSets = root => $$("[data-set]", root).forEach(el => garland($("canvas", el), el.dataset.set.split(",")));

// Prices and visibility can change in the panel, so this list and the current step are drawn again on yt:change.
function drawServices() {
  $("#services").innerHTML = extras().map(x => `
    <li><div><b>${esc(x.name)}</b><p>${esc(x.text)}</p>${priceOf(x) ? `<p class="price">${priceOf(x)}</p>` : ""}</div>
      <button type="button" class="add" data-extra="${x.id}" aria-label="${esc(x.name)}"></button></li>`).join("");
}

// ---- the plan ----
const plan = { event: "", date: "", hour: "", venue: "", place: "", guests: "", extras: new Set(), colors: [...SITE.palette], sign: "", name: "", phone: "", note: "" };
let colorsTouched = false; // the visitor's own colours are never replaced by an event's suggestion
let step = 0;
let month = YT.addDays(YT.today(), 10).slice(0, 7); // nobody plans for this week, so late in a month the next one opens
let finished = false;

const venueTaken = id => Boolean(plan.date) && YT.overlapping({ date: plan.date, resource: id }).some(r => r.resource === id);
const dayClosed = date => !YT.hoursFor(date) || YT.overlapping({ date }).some(r => r.blocked); // weekly day off, or closed by the owner in the panel
const colorNames = () => plan.colors.map(id => colorById(id).name).join(", ");
const placeText = () => {
  const venue = VENUES.find(v => v.id === plan.venue);
  if (venue) return venue.title;
  if (plan.venue !== "dis") return "";
  return plan.place || "Sizin mekanınız";
};
// Firms without their own place have no choice to make, only an address to write.
if (!VENUES.length) plan.venue = "dis";

// Rows of the growing list: [key, label, value, step to change it, item id for its price].
const planRows = () => [
  plan.event && ["event", "Etkinlik", itemById(plan.event)?.name, "event", plan.event],
  plan.date && ["date", "Tarih", YT.fmt(plan.date, { day: "numeric", month: "long", year: "numeric", weekday: "long" }), "date"],
  plan.hour && ["hour", "Saat", plan.hour, "date"],
  (VENUES.length ? placeText() : plan.place) && ["place", "Yer", placeText(), "place"],
  plan.guests && ["guests", "Kişi sayısı", plan.guests, "guests"],
  ...extras().filter(x => plan.extras.has(x.id)).map(x => [x.id, "", x.name, "extras", x.id]),
  colorsTouched && ["colors", "Renkler", colorNames(), "colors"],
  plan.sign && ["sign", "Pano yazısı", plan.sign, "colors"],
].filter(r => r && r[2]);

// ---- steps ----
const option = (attr, id, on, inner, disabled) => `<button type="button" class="opt" ${attr}="${esc(id)}" aria-pressed="${on}" ${disabled ? "disabled" : ""}>${inner}</button>`;

const thumb = img => `<img src="${esc(img.src)}" alt="" width="84" height="84" loading="lazy">`;

// The photo list is the first step. Desktop shows one large photo (li.on), phones show all of them.
const eventStep = () => {
  const list = events();
  const shown = list.find(e => e.id === plan.event) || list[0];
  return `<p class="hint" data-added></p>
    <ul class="events">${list.map(e => `
      <li class="${e === shown ? "on" : ""}"><button type="button" data-pick-event="${e.id}" aria-pressed="${plan.event === e.id}" aria-label="${esc(`${e.name}. ${e.text} ${priceOf(e)}`)}">
        <span class="ph">${eventVisual(e, 1200, 900)}</span>
        <b>${esc(e.name)}</b><span class="what">${esc(e.text)}</span>${priceOf(e) ? `<span class="price">${priceOf(e)}</span>` : ""}
      </button></li>`).join("")}</ul>`;
};

// 09:00 to 22:00. The start hour is only information for the owner: a booking always takes the whole day.
const HOURS = Array.from({ length: 14 }, (_, i) => `${String(i + 9).padStart(2, "0")}:00`);

function dateStep() {
  const first = YT.parse(`${month}-01`);
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7;
  const days = Array.from({ length: count }, (_, i) => {
    const date = `${month}-${String(i + 1).padStart(2, "0")}`;
    const past = date < YT.today();
    const why = past ? "" : dayClosed(date) ? "kapalı" : YT.isFree({ date }) ? "" : "dolu";
    return `<button type="button" data-day="${date}" class="${why === "dolu" ? "full" : ""}" aria-pressed="${plan.date === date}" aria-label="${YT.fmt(date)}${why && `, ${why}`}" ${past || why ? "disabled" : ""}>${i + 1}${why && `<i>${why}</i>`}</button>`;
  });
  const hasSamples = YT.list().some(r => r.sample);
  return `
    <div class="cal">
      <div class="cal-head"><button type="button" data-month="-1" aria-label="Önceki ay" ${month <= YT.today().slice(0, 7) ? "disabled" : ""}>‹</button><b aria-live="polite">${first.toLocaleDateString("tr-TR", { month: "long", year: "numeric" })}</b><button type="button" data-month="1" aria-label="Sonraki ay">›</button></div>
      <div class="cal-grid">${["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map(d => `<span>${d}</span>`).join("")}${"<span></span>".repeat(lead)}${days.join("")}</div>
    </div>
    ${hasSamples ? `<p class="hint">Önizleme: dolu görünen zamanlar örnektir.</p>` : ""}
    <label class="field">Başlangıç saati (isteğe bağlı)<select name="hour"><option value="">Saat henüz belli değil</option>${HOURS.map(h => `<option ${plan.hour === h ? "selected" : ""}>${h}</option>`).join("")}</select></label>`;
}

const placeInput = () => `<label class="field" id="place-field" ${plan.venue === "dis" ? "" : "hidden"}>İlçe ve mekan<input name="place" value="${esc(plan.place)}" maxlength="80" autocomplete="off" enterkeyhint="next" placeholder="Örneğin: Esenyurt, evin salonu"></label>`;
const placeStep = () => VENUES.length ? `
  <div class="opts opts-photo">
    ${VENUES.map(v => option("data-pick-venue", v.id, plan.venue === v.id, `${VENUES.every(x => x.image) ? `<span class="thumb">${thumb(v.image)}</span>` : ""}<b>${esc(v.name)}${venueTaken(v.id) ? "<small>Bu tarihte dolu</small>" : ""}</b>`, venueTaken(v.id))).join("")}
    ${SITE.offsite ? option("data-pick-venue", "dis", plan.venue === "dis", `<b>Sizin mekanınızda<small>Ev, salon, kafe veya okul</small></b>`) : ""}
  </div>${SITE.offsite ? placeInput() : ""}` : placeInput();

const guestsStep = () => `<div class="opts opts-2">${SITE.guests.map(g => option("data-pick-guests", g, plan.guests === g, `<b>${esc(g)}</b>`)).join("")}</div>`;

const extrasStep = () => `<div class="opts">${extras().map(x => option("data-extra", x.id, plan.extras.has(x.id), `<b>${esc(x.name)}</b>${priceOf(x) ? `<span class="price">${priceOf(x)}</span>` : ""}`)).join("")}</div>`;

const swatches = named => COLORS.map(c => `<button type="button" class="swatch" data-color="${c.id}" aria-label="${esc(c.name)}" style="--c:${esc(c.hex)}"><i class="${c.metal ? "metal" : ""}"></i>${named ? `<span>${esc(c.name)}</span>` : ""}</button>`).join("");

const colorsStep = () => `
  <p class="hint">En fazla 3 renk seçin. Balonlar seçtiğiniz renklere göre değişir.</p>
  <div class="swatches named" role="group" aria-label="Renkler">${swatches(true)}</div>
  <label class="field">Panoda yazacak metin (isteğe bağlı)<input name="sign" value="${esc(plan.sign)}" maxlength="28" autocomplete="off" enterkeyhint="next" placeholder="Örneğin: ${esc(itemById(plan.event)?.sign || "Defne 1 yaşında")}"></label>`;

const contactStep = () => `
  <label class="field">Ad soyad<input name="name" value="${esc(plan.name)}" autocomplete="name" maxlength="60" aria-describedby="err-name"></label><p class="err" id="err-name" role="alert"></p>
  <label class="field">Cep telefonu<input name="phone" type="tel" value="${esc(plan.phone)}" autocomplete="tel" maxlength="20" placeholder="05xx xxx xx xx" aria-describedby="err-phone"></label><p class="err" id="err-phone" role="alert"></p>
  <label class="field">Eklemek istedikleriniz (isteğe bağlı)<textarea name="note" rows="3" maxlength="400">${esc(plan.note)}</textarea></label>`;

const STEPS = [
  { id: "event", title: "Hangi etkinliği planlıyorsunuz?", view: eventStep, missing: () => !plan.event && "Listeden bir etkinlik seçin." },
  { id: "date", title: "Hangi gün?", view: dateStep, missing: () => !plan.date && "Takvimden bir gün seçin." },
  { id: "place", title: "Organizasyon nerede olacak?", view: placeStep, missing: () => (!plan.venue ? "Yer seçin." : plan.venue === "dis" && !plan.place.trim() && "İlçeyi ve mekanı yazın.") },
  { id: "guests", title: "Kaç kişi bekliyorsunuz?", view: guestsStep, missing: () => !plan.guests && "Yaklaşık bir sayı seçin." },
  { id: "extras", title: "Neler hazırlayalım?", view: extrasStep, missing: () => false },
  { id: "colors", title: "Renkler ve pano yazısı", view: colorsStep, missing: () => false },
  { id: "contact", title: "Teklifi kime gönderelim?", view: contactStep, missing: () => false },
];
const stepIndex = id => STEPS.findIndex(s => s.id === id);

function drawStep() {
  const s = STEPS[step];
  const last = step === STEPS.length - 1;
  // The event photos stand on the page itself; the card and the summary appear once there is something to sum up.
  const browsing = s.id === "event";
  $("#plan").classList.toggle("browsing", browsing);
  $("#plan-title").textContent = browsing ? s.title : "Planınızı oluşturun, teklif isteyin";
  $("#step").innerHTML = `
    ${browsing ? "" : `<div class="prog" aria-hidden="true">${STEPS.map((_, i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>
    <h3 tabindex="-1">${s.title}<span class="sr"> Adım ${step + 1} / ${STEPS.length}</span></h3>`}
    <div class="body">${s.view()}</div>
    <p class="err" id="step-err" role="alert"></p>
    <div class="foot">${browsing ? "" : `<button type="button" class="link back" data-back>Geri dönün</button>`}${browsing && !plan.event ? "" : `<button type="${last ? "submit" : "button"}" class="btn next" ${last ? "" : "data-next"}>${last ? "Teklif isteyin" : "Devam edin"}</button>`}</div>`;
  mountSets($("#step"));
}

function go(index, { scroll = true } = {}) {
  step = Math.max(0, Math.min(STEPS.length - 1, index));
  if (finished) resetPlanner();
  drawStep();
  sync();
  if (!scroll) return;
  $(step ? "#step h3" : "#plan-title").focus({ preventScroll: true });
  const target = $(step ? "#step" : "#plan");
  const top = target.getBoundingClientRect().top;
  if (top < 0 || top > innerHeight * 0.35) target.scrollIntoView({ block: "start" });
}

function next() {
  const missing = STEPS[step].missing();
  if (missing) { $("#step-err").textContent = missing; return; }
  // Reaching the end of the colour step confirms the shown colours, so the request always names them.
  if (STEPS[step].id === "colors") colorsTouched = true;
  go(step + 1);
}

// ---- drawing what follows from the plan ----
let shownRows = new Set();
function drawList() {
  const rows = planRows();
  $("#list").innerHTML = rows.length ? rows.map(([key, label, value, target, item]) => {
    const price = item && priceOf(itemById(item));
    return `<li class="${shownRows.has(key) ? "" : "new"}"><button type="button" data-go="${stepIndex(target)}">
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M5.6 10.4l3 3 5.8-6.2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>${label ? `<small>${label}</small>` : ""}<b>${esc(value)}</b>${price ? `<i>${price}</i>` : ""}</span><em>Değiştirin</em></button></li>`;
  }).join("") : `<li class="empty">Seçtikleriniz burada listelenir.</li>`;
  shownRows = new Set(rows.map(r => r[0]));

  const priced = rows.map(r => r[4] && itemById(r[4])).filter(i => i?.price);
  const from = priced.some(i => i.group === "etkinlik") ? "başlangıç " : "";
  $("#total").hidden = !priced.length;
  $("#total").textContent = `Fiyatı belli olanların ${from}toplamı ${money(priced.reduce((sum, i) => sum + i.price, 0))}. Kesin tutar teklifte yazar.`;

  // Services and places can be added from further down the page before an event is chosen.
  const added = rows.filter(r => ["place", "extras"].includes(r[3])).map(r => r[2]);
  $$("[data-added]").forEach(p => { p.textContent = added.length && !plan.event ? `Planınıza eklenenler: ${added.join(", ")}.` : ""; });
}

function drawSign() {
  const el = $("#sign");
  const text = plan.sign || itemById(plan.event)?.name || "Pano yazınız";
  el.textContent = text;
  el.style.fontSize = signSize(text);
  $("#plan-set").style.setProperty("--c", signColor(plan.colors));
}

const plannerInView = () => document.body.classList.contains("planning");
function drawBar() {
  const rows = planRows();
  const write = hasWa ? `<a class="btn btn-line" href="${waLink("Merhaba, organizasyon hakkında bilgi almak istiyorum.")}" target="_blank" rel="noopener">WhatsApp</a>` : "";
  if (plannerInView() && !finished && !plan.event) {
    $("#bar").innerHTML = `<p>${rows.length ? `<b>${rows.length} seçim</b>` : ""}<span>${rows.length ? "Şimdi bir etkinlik seçin" : "Başlamak için etkinlik seçin"}</span></p>${write}`;
  } else if (plannerInView() && !finished) {
    const last = step === STEPS.length - 1;
    const line = rows.map(r => (r[0] === "date" ? YT.fmt(plan.date, { day: "numeric", month: "short" }) : r[2])).slice(0, 3).join(", ");
    $("#bar").innerHTML = `<p><b>${rows.length} seçim</b><span>${esc(line)}</span></p>${last ? `<button type="submit" form="step" class="btn">Teklif isteyin</button>` : `<button type="button" class="btn" data-next>Devam edin</button>`}`;
  } else {
    $("#bar").innerHTML = `<a class="btn" href="#plan" data-start>${rows.length && !finished ? `Plana dönün (${rows.length})` : "Teklif isteyin"}</a>${write}`;
  }
}

const garlands = ["#hero-set", "#plan-set"].map(sel => garland($(`${sel} canvas`), plan.colors));

function sync() {
  const pressed = { pickEvent: plan.event, pickVenue: plan.venue, pickGuests: plan.guests, day: plan.date };
  for (const [key, value] of Object.entries(pressed)) $$(`#step [data-${key.replace(/[A-Z]/g, c => "-" + c.toLowerCase())}]`).forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === value));
  $$("[data-extra]").forEach(b => {
    const on = plan.extras.has(b.dataset.extra);
    b.setAttribute("aria-pressed", on);
    if (b.classList.contains("add")) b.textContent = on ? "Eklendi" : "Ekleyin";
  });
  $$("[data-color]").forEach(b => b.setAttribute("aria-pressed", plan.colors.includes(b.dataset.color)));
  $$("[data-picked]").forEach(p => { p.textContent = `Seçilen: ${colorNames()}`; });
  garlands.forEach(g => g.paint(plan.colors.map(colorById)));
  drawSign();
  drawList();
  drawBar();
}

// ---- choices ----
function chooseEvent(id) {
  plan.event = id;
  const suggested = itemById(id)?.colors;
  if (!colorsTouched && suggested) plan.colors = [...suggested];
}
function chooseDate(date) {
  plan.date = date;
  if (plan.venue && plan.venue !== "dis" && venueTaken(plan.venue)) plan.venue = "";
}
function toggleColor(id) {
  colorsTouched = true;
  if (plan.colors.includes(id)) { if (plan.colors.length > 1) plan.colors = plan.colors.filter(c => c !== id); }
  else plan.colors = [...plan.colors, id].slice(-MAX_COLORS);
}
const toggleExtra = id => plan.extras.has(id) ? plan.extras.delete(id) : plan.extras.add(id);
const advance = () => setTimeout(() => go(step + 1), 180); // long enough to see the choice being marked

function start({ venue }) {
  if (finished) resetPlanner();
  if (venue) plan.venue = venueTaken(venue) ? "" : venue;
  go(step, { scroll: false });
  $("#plan").scrollIntoView({ block: "start" });
}

const CLICK = {
  start: (_, el) => start(el.dataset),
  pickEvent: id => { chooseEvent(id); sync(); advance(); },
  day: date => { chooseDate(date); $("#step-err").textContent = ""; sync(); },
  month: n => { const d = YT.parse(`${month}-01`); d.setMonth(d.getMonth() + Number(n)); month = YT.iso(d).slice(0, 7); drawStep(); sync(); ($(`#step [data-month="${n}"]:not(:disabled)`) || $('#step [data-month="1"]')).focus({ preventScroll: true }); },
  pickVenue: id => { plan.venue = id; $("#step-err").textContent = ""; sync(); const field = $("#place-field"); if (field) field.hidden = id !== "dis"; if (id !== "dis") advance(); },
  pickGuests: g => { plan.guests = g; sync(); advance(); },
  extra: id => { toggleExtra(id); sync(); },
  color: id => { toggleColor(id); sync(); },
  go: i => go(Number(i)),
  back: () => go(step - 1),
  next,
  again: () => { resetPlanner(); go(0); },
};
document.addEventListener("click", e => {
  const el = e.target.closest("button, a");
  if (!el || el.closest("[hidden]")) return;
  const key = Object.keys(CLICK).find(k => k in el.dataset);
  if (!key) return;
  if (el.tagName === "A") e.preventDefault();
  CLICK[key](el.dataset[key], el);
});

$("#step").addEventListener("input", e => {
  plan[e.target.name] = e.target.value.trimStart();
  $("#step-err").textContent = "";
  if (e.target.name === "sign") drawSign();
  const err = document.getElementById(`err-${e.target.name}`);
  if (err) { err.textContent = ""; e.target.removeAttribute("aria-invalid"); }
});
$("#step").addEventListener("change", sync);

// ---- request ----
function contactErrors() {
  const errors = {};
  if (plan.name.trim().length < 2) errors.name = "Adınızı yazın.";
  if (!/^905\d{9}$/.test(YT.digits(plan.phone))) errors.phone = "Cep telefonunuzu 05xx xxx xx xx biçiminde yazın.";
  return errors;
}

const serviceNames = () => extras().filter(x => plan.extras.has(x.id)).map(x => x.name).join(", ");

const requestText = () => [
  "Merhaba, organizasyon için teklif almak istiyorum.",
  ...planRows().filter(r => r[1]).map(([, label, value]) => `${label}: ${value}`),
  serviceNames() && `Hizmetler: ${serviceNames()}`,
  plan.note && `Not: ${plan.note}`,
  `Ad soyad: ${plan.name}`,
].filter(Boolean).join("\n");

function submit() {
  const unmet = STEPS.findIndex(s => s.missing());
  if (unmet >= 0) { go(unmet); $("#step-err").textContent = STEPS[unmet].missing(); return; }
  const errors = contactErrors();
  for (const name of ["name", "phone"]) {
    document.getElementById(`err-${name}`).textContent = errors[name] || "";
    $(`#step [name=${name}]`).setAttribute("aria-invalid", Boolean(errors[name]));
  }
  const first = Object.keys(errors)[0];
  if (first) return $(`#step [name=${first}]`).focus();

  const rec = YT.add({
    name: plan.name.trim(), phone: plan.phone, note: plan.note, date: plan.date,
    ...(VENUES.length && { resource: plan.venue }),
    items: [plan.event],
    summary: [["Saat", plan.hour], ["Adres", plan.venue === "dis" && plan.place], ["Kişi sayısı", plan.guests], ["Hizmetler", serviceNames()], ["Renkler", colorNames()], ["Pano yazısı", plan.sign]].filter(([, value]) => value),
  });
  showDone(rec);
}

// The result takes the place of the form and the list; the coloured preview stays next to it.
function showResult(on) {
  $("#done").hidden = !on;
  $("#step").hidden = $("#plan-list").hidden = on;
}

function showDone(rec) {
  finished = true;
  document.body.classList.add("sent");
  const done = $("#done");
  showResult(true);
  done.innerHTML = `
    <h3>Talebiniz hazır</h3>
    <p>Bu bir önizleme olduğu için talep işletmeye gönderilmedi. Yayındaki sitede işletme bu bilgileri anında görür:</p>
    <dl>${planRows().filter(r => r[1]).map(([, label, value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join("")}${serviceNames() ? `<div><dt>Hizmetler</dt><dd>${esc(serviceNames())}</dd></div>` : ""}</dl>
    <div class="done-btns">
      <a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
      ${hasWa ? `<a class="btn btn-line" href="${waLink(requestText())}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan yazın</a>` : ""}
      <button type="button" class="link" data-again>Yeni plan yapın</button>
    </div>`;
  drawBar();
  done.focus({ preventScroll: true });
  $("#plan").scrollIntoView({ block: "start" });
}

function resetPlanner() {
  finished = false;
  document.body.classList.remove("sent");
  Object.assign(plan, { event: "", date: "", hour: "", venue: VENUES.length ? "" : "dis", place: "", guests: "", sign: "", note: "" });
  plan.extras.clear();
  step = 0;
  showResult(false);
}
$("#step").addEventListener("submit", e => {
  e.preventDefault();
  if (step === STEPS.length - 1) submit(); else next(); // Enter in the address or sign field
});

// ---- small behaviour ----
// Desktop shows one large photo: that of the event under the pointer or the focus.
for (const type of ["pointerover", "focusin"]) $("#step").addEventListener(type, e => {
  const li = e.target.closest(".events li");
  if (li) $$(".events li").forEach(x => x.classList.toggle("on", x === li));
});
new IntersectionObserver(([entry]) => {
  document.body.classList.toggle("planning", entry.isIntersecting);
  drawBar();
}, { rootMargin: "-45% 0px -45% 0px" }).observe($("#plan"));

addEventListener("yt:change", () => {
  drawServices();
  if (!finished && STEPS[step].id !== "contact") drawStep();
  sync();
});

fillPage();
fillTip();
fillReviews();
fillVenues();
drawServices();
$$("[data-swatches]").forEach(el => { el.innerHTML = swatches(false); });
drawStep();
sync();
