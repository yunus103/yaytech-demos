const { esc, fmt, today, addDays, parse } = YT;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const B = SITE.business;
const HALLS = SITE.halls?.length ? SITE.halls : [{ id: "salon", name: B.shortName, capacity: null, plan: "orta", images: [] }];
const SESSIONS = SITE.sessions;
const { perTable: PER, min: G_MIN, start: G_START } = SITE.guests;
const VISIT = "gezi";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const hallOf = id => HALLS.find(h => h.id === id);
const sessionOf = id => SESSIONS.find(s => s.id === id);
const longDate = d => fmt(d, { day: "numeric", month: "long", year: "numeric", weekday: "long" });
const shortDate = d => fmt(d, { day: "numeric", month: "long", weekday: "long" });
const tables = n => Math.ceil(n / PER);

// The slider runs a little past the largest known capacity, so the limit warning can be seen; unknown capacity uses guests.max.
const G_MAX = HALLS.every(h => h.capacity) ? Math.ceil(Math.max(...HALLS.map(h => h.capacity)) * 1.2 / 10) * 10 : SITE.guests.max;

// Twelve months; a month that is nearly over is not worth a tab.
const MONTHS = (() => {
  const d = parse(today());
  const skip = d.getDate() > 20 ? 1 : 0;
  return Array.from({ length: 12 }, (_, i) => YT.iso(new Date(d.getFullYear(), d.getMonth() + skip + i, 1)).slice(0, 7));
})();

const state = {
  month: MONTHS[5], week: false, scope: null,            // calendar view; scope limits it to one hall
  date: null, session: null, hall: null,                 // chosen slot
  event: null, guests: Math.min(G_START, G_MAX), guestsSet: false, wishes: new Set(), wishesSet: false,
  name: "", phone: "", note: "", errors: {},
  step: "event", hint: "", sent: null,
  planHall: HALLS[0].id,
  visit: { date: null, time: null, hint: "", errors: {}, sent: null },
};

// ---- helpers ----
// Replaces a block's HTML but keeps keyboard focus and the scroll position of its strips.
function paint(el, html) {
  const key = el.contains(document.activeElement) ? document.activeElement.dataset.k : null;
  const left = el.querySelector(".strip")?.scrollLeft;
  el.innerHTML = html;
  const strip = el.querySelector(".strip");
  if (strip) {
    strip.scrollLeft = left ?? 0;
    const on = strip.querySelector('[aria-pressed="true"]');
    if (on && (on.offsetLeft < strip.scrollLeft || on.offsetLeft + on.offsetWidth > strip.scrollLeft + strip.clientWidth))
      strip.scrollLeft = on.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2;
  }
  if (key) (el.querySelector(`[data-k="${key}"]`) || el.querySelector('.day[aria-pressed="true"]'))?.focus({ preventScroll: true });
}
const jump = el => el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
const photo = (img, eager) => `<img src="${esc(img.src)}" alt="${esc(img.alt)}" ${img.focus ? `style="object-position:${esc(img.focus)}"` : ""} ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>${img.sample ? "<figcaption>Örnek görsel</figcaption>" : ""}`;

// ---- availability ----
const isFree = (date, session, hall) => YT.isFree({ date, time: session.time, minutes: session.minutes, resource: hall.id });
// Halls that suit the chosen event come first.
const shownHalls = () => HALLS.filter(h => !state.scope || h.id === state.scope).sort((a, b) => !!b.use?.includes(state.event) - !!a.use?.includes(state.event));
// Every isFree() call parses the whole store and a year of days asks 600 times, so results are kept until a booking changes.
const dayCache = new Map();
const PART = "yarı dolu";
const hasRoom = date => ["boş", PART].includes(dayState(date));
function dayState(date) {
  const key = `${state.scope}|${date}`;
  if (!dayCache.has(key)) {
    const halls = shownHalls();
    const open = SESSIONS.reduce((n, s) => n + halls.filter(h => isFree(date, s, h)).length, 0);
    dayCache.set(key, date < today() ? "geçti" : open === 0 ? "dolu" : open < SESSIONS.length * halls.length ? PART : "boş");
  }
  return dayCache.get(key);
}
const daysOf = month => Array.from({ length: new Date(...month.split("-").map(Number), 0).getDate() }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
const weekday = date => (parse(date).getDay() + 6) % 7;   // Monday 0
const isWeekend = date => weekday(date) >= 4;             // Friday to Sunday
function nearestFree(date) {
  const out = [];
  for (let i = 1; i < 90 && out.length < 3; i++)
    for (const d of [addDays(date, -i), addDays(date, i)])
      if (out.length < 3 && isWeekend(d) && hasRoom(d)) out.push(d);
  return out.sort();
}
// Another booking or the owner's panel may have taken what was chosen.
function dropTakenChoices() {
  if (state.hall && !isFree(state.date, sessionOf(state.session), hallOf(state.hall))) state.hall = state.session = null;
  const v = state.visit;
  if (v.time && !YT.isFree({ date: v.date, time: v.time, minutes: 30, resource: VISIT })) v.time = null;
}

// ---- date picker (hero and request share it) ----
const monthName = (m, opts) => parse(`${m}-01`).toLocaleDateString("tr-TR", opts);
function monthStrip() {
  return `<div class="strip months" role="group" aria-label="Ay seçin">${MONTHS.map(m => {
    const n = daysOf(m).filter(d => isWeekend(d) && hasRoom(d)).length;
    return `<button type="button" data-month="${m}" data-k="m${m}" aria-pressed="${m === state.month}" aria-label="${monthName(m, { month: "long", year: "numeric" })}, ${n} boş hafta sonu günü"><b>${monthName(m, { month: "short" })}</b><small>${n} boş</small></button>`;
  }).join("")}</div>`;
}
// Weekdays are rows and weeks are columns, so a month of weekends fits into three rows on a phone.
function dayGrid() {
  const days = daysOf(state.month);
  const lead = weekday(days[0]);
  const rows = state.week ? [0, 1, 2, 3, 4, 5, 6] : [4, 5, 6];
  const weeks = Math.max(...days.filter(d => rows.includes(weekday(d))).map(d => Math.floor((Number(d.slice(8)) - 1 + lead) / 7))) + 1;
  const names = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  const cell = (w, c) => {
    const d = days[c * 7 + w - lead];
    if (!d) return "<span></span>";
    const st = dayState(d);
    return `<button type="button" data-date="${d}" data-k="d${d}" class="day ${st === "dolu" ? "taken" : ""}" aria-pressed="${d === state.date}" aria-label="${shortDate(d)}, ${st}" ${st === "geçti" ? "disabled" : ""}><b>${Number(d.slice(8))}</b><small>${st}</small></button>`;
  };
  return `<div class="days" style="--weeks:${weeks}">${rows.map(w => `<span class="dow">${names[w]}</span>${Array.from({ length: weeks }, (_, c) => cell(w, c)).join("")}`).join("")}</div>
    ${days.some(d => rows.includes(weekday(d)) && dayState(d) === PART) ? `<p class="fine legend">Yarı dolu günlerde seansların bir kısmı boş.</p>` : ""}`;
}
function dayAnswer() {
  if (!state.date) return `<p class="answer-hint">Bir gün seçin, boş seansları görün.</p>`;
  if (dayState(state.date) === "dolu") {
    const near = nearestFree(state.date);
    return `<p class="answer-title"><b>${shortDate(state.date)} dolu.</b>${near.length ? " En yakın boş günler:" : ""}</p>
      <div class="near">${near.map(d => `<button type="button" class="slot" data-date="${d}" data-k="n${d}">${fmt(d, { day: "numeric", month: "long" })}<small>${fmt(d, { weekday: "long" })}</small></button>`).join("")}</div>`;
  }
  const halls = shownHalls();
  return `<p class="answer-title"><b>${longDate(state.date)}</b></p>
    <div class="slots ${halls.length > 2 ? "many" : ""}">${SESSIONS.map(s => `<div role="group" aria-label="${esc(s.name)}"><span>${esc(s.name)}</span>${halls.map(h => {
      const ok = isFree(state.date, s, h);
      const on = state.session === s.id && state.hall === h.id;
      return `<button type="button" class="slot" data-slot="${s.id}|${h.id}" data-k="s${s.id}${h.id}" aria-pressed="${on}" ${ok ? "" : "disabled"}>${HALLS.length > 1 ? `${esc(h.name)} ` : ""}<small>${on ? "seçildi" : ok ? "boş" : "dolu"}</small></button>`;
    }).join("")}</div>`).join("")}</div>`;
}
const datePicker = () => `
  ${state.scope && HALLS.length > 1 ? `<p class="scope">Şu an yalnızca ${esc(hallOf(state.scope).name)} gösteriliyor. <button type="button" class="text-btn" data-scope="" data-k="scope">Hepsini göster</button></p>` : ""}
  ${monthStrip()}
  <div class="month-head"><b>${monthName(state.month, { month: "long", year: "numeric" })}</b><button type="button" class="text-btn" data-week data-k="week">${state.week ? "Yalnızca hafta sonu" : "Hafta içini de göster"}</button></div>
  ${dayGrid()}
  <div class="answer" aria-live="polite">${dayAnswer()}</div>`;

function renderHero() {
  paint($("#hero-dates"), `${datePicker()}<p class="fine js-samples" hidden>Önizleme: dolu görünen tarihler örnektir.</p>`);
}

// ---- guest count and table plan ----
const guestControl = where => `
  <div class="guests" data-where="${where}">
    <p class="guests-num" aria-live="polite"><b data-out="tables"></b><span data-out="people"></span></p>
    <div class="guests-row">
      <button type="button" class="round" data-guests="-10" data-k="g-" aria-label="10 kişi azalt">−</button>
      <input type="range" data-range min="${G_MIN}" max="${G_MAX}" step="10" value="${state.guests}" aria-label="Kişi sayısı">
      <button type="button" class="round" data-guests="10" data-k="g+" aria-label="10 kişi artır">+</button>
    </div>
    <div class="warn" data-out="warn" role="status"></div>
  </div>`;
function limitWarning(hall, canSwitch) {
  if (!hall?.capacity || state.guests <= hall.capacity) return "";
  const other = HALLS.find(h => h.capacity >= state.guests && canSwitch(h));
  return `<p><b>${esc(hall.name)} en çok ${hall.capacity} kişi alıyor.</b> ${state.guests - hall.capacity} kişi fazla.${other ? "" : " Kişi sayısını azaltın ya da bize yazın, birlikte bakalım."}</p>
    ${other ? `<button type="button" class="slot" data-switch="${other.id}">Diğer seçenek: ${esc(other.name)}<small>${other.capacity} kişiye kadar</small></button>` : ""}`;
}
// Runs on every slider move, so it only touches text and classes: rebuilding the input would end the drag.
function syncGuests() {
  const n = state.guests;
  for (const box of $$(".guests")) {
    const inPlan = box.dataset.where === "plan";
    const out = k => box.querySelector(`[data-out="${k}"]`);
    out("tables").textContent = `${tables(n)} masa`;
    out("people").textContent = `${n} kişi`;
    const warning = inPlan ? limitWarning(hallOf(state.planHall), () => true) : limitWarning(hallOf(state.hall), h => isFree(state.date, sessionOf(state.session), h));
    if (out("warn").innerHTML !== warning) out("warn").innerHTML = warning;
    const range = box.querySelector("input");
    range.value = n;
    range.style.setProperty("--p", `${((n - G_MIN) / (G_MAX - G_MIN)) * 100}%`);
    range.setAttribute("aria-valuetext", `${n} kişi, ${tables(n)} masa`);
  }
  $("#plan-go").textContent = `${n} kişi için teklif isteyin`;
  fillPlan();
  renderSummary();
}

// Table spots on a grid where one table with its chairs is 1 unit wide, ordered from the dance floor outwards.
const LAYOUTS = {
  // Round floor in the middle, rings of tables around it, an aisle to the stage at the top.
  orta(count) {
    const floor = 1.4, spots = [];
    let r = floor + 0.8;
    for (; spots.length < count; r += 1.06) {
      const gap = Math.asin(1.62 / r);
      const n = Math.floor((2 * (Math.PI - gap) * r) / 1.04) + 1;
      const ring = Array.from({ length: n }, (_, i) => gap + (i * 2 * (Math.PI - gap)) / (n - 1));
      spots.push(...ring.sort((a, b) => Math.abs(a - Math.PI) - Math.abs(b - Math.PI)).map(a => [r * Math.sin(a), -r * Math.cos(a)]));
    }
    const half = r - 1.06 + 0.7;
    return { spots: spots.slice(0, count), box: [-half, -half, 2 * half, 2 * half + 0.3], floor: `<circle r="${floor}"/>`, floorAt: [0, 0], stage: [-1.1, -half, 2.2, 0.62] };
  },
  // Stage and floor at the front, straight rows on the other three sides.
  on(count) {
    const [cols, fw, fh] = count <= 24 ? [6, 2, 2] : count <= 64 ? [8, 4, 3] : [10, 4, 3];
    const rows = Math.ceil((count + fw * fh) / cols);
    const spots = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const px = x - (cols - 1) / 2;
      if (y < fh && Math.abs(px) < fw / 2) continue;
      spots.push([px, y + 0.5, Math.hypot(Math.max(0, Math.abs(px) - fw / 2), Math.max(0, y + 0.5 - fh))]);
    }
    spots.sort((a, b) => a[2] - b[2] || Math.abs(a[0]) - Math.abs(b[0]));
    const w = cols + 0.4;
    return { spots: spots.slice(0, count), box: [-w / 2, -0.95, w, rows + 1.2], floor: `<rect x="${-fw / 2 + 0.2}" y="0.1" width="${fw - 0.4}" height="${fh - 0.3}"/>`, floorAt: [0, fh / 2 - 0.05], stage: [-fw / 2 + 0.4, -0.95, fw - 0.8, 0.7] };
  },
};
function buildPlan() {
  const hall = hallOf(state.planHall);
  const { spots, box: [x, y, w, h], floor, floorAt, stage } = (LAYOUTS[hall.plan] || LAYOUTS.orta)(tables(hall.capacity || G_MAX));
  const cx = x + w / 2, font = w * 0.042;
  // pathLength = seats per table: a "0 1" dash with round caps draws one dot per chair.
  $("#plan-room").innerHTML = `<svg viewBox="${x - 0.12} ${y - 0.12} ${w + 0.24} ${h + 0.24}" role="img">
    <path class="wall" d="M${cx + 0.9} ${y + h}H${x + w}V${y}H${x}V${y + h}H${cx - 0.9}"/>
    <text x="${cx}" y="${y + h - 0.02}" font-size="${font}" class="door">Giriş</text>
    <g class="floor">${floor}</g><text x="${floorAt[0]}" y="${floorAt[1] + font * 0.35}" font-size="${font}">Pist</text>
    <rect class="stage" x="${stage[0]}" y="${stage[1]}" width="${stage[2]}" height="${stage[3]}"/><text x="${cx}" y="${stage[1] + stage[3] / 2 + font * 0.33}" font-size="${font}" class="on-stage">Sahne</text>
    ${spots.map(([tx, ty]) => `<g class="table" transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)})"><circle class="spot" r=".25"/><g><circle class="top-of" r=".27"/><circle class="chairs" r=".4" pathLength="${PER}"/></g></g>`).join("")}
  </svg>`;
  paint($("#plan-halls"), HALLS.length > 1 ? HALLS.map(h => `<button type="button" data-planhall="${h.id}" data-k="p${h.id}" aria-pressed="${h.id === state.planHall}">${esc(h.name)}${h.capacity ? `<small>${h.capacity} kişilik</small>` : ""}</button>`).join("") : "");
  syncGuests();
}
function fillPlan() {
  const used = tables(state.guests);
  const last = state.guests - (used - 1) * PER;
  $$("#plan-room .table").forEach((t, i) => {
    t.classList.toggle("in", i < used);
    t.querySelector(".chairs").setAttribute("stroke-dasharray", i === used - 1 && last < PER ? `${"0 1 ".repeat(last - 1)}0 99` : "0 1");
  });
  $("#plan-room svg")?.setAttribute("aria-label", `Masa planı, ${esc(hallOf(state.planHall).name)}: ${used} masa, ${state.guests} kişi`);
}

// ---- quote request ----
const eventOf = () => YT.items().find(i => i.id === state.event);
const priceText = it => (it.price ? `${it.unit ? `${esc(it.unit)} ` : ""}${YT.money(it.price)}` : "");
const estimate = () => {
  const it = eventOf();
  return it?.price && it.unit === "kişi başı" ? `Yaklaşık ${YT.money(it.price * state.guests)}` : "";
};
const slotText = () => (state.hall ? `${shortDate(state.date)}, ${sessionOf(state.session).name.toLocaleLowerCase("tr")}${HALLS.length > 1 ? `, ${hallOf(state.hall).name}` : ""}` : "");
const NEXT = `<button type="button" class="btn" data-next data-k="next">Devam edin</button>`;
const STEPS = [
  {
    id: "event", title: "Etkinlik", missing: "Önce ne için teklif istediğinizi seçin.",
    value: () => eventOf()?.name || "",
    body: () => `<div class="options">${YT.items().map(it => `<button type="button" data-event="${it.id}" data-k="e${it.id}" aria-pressed="${it.id === state.event}">${esc(it.name)}${it.price ? `<small>${priceText(it)}</small>` : ""}</button>`).join("")}</div>`,
  },
  {
    id: "date", title: HALLS.length > 1 ? `Tarih ve ${SITE.copy.halls.label.toLocaleLowerCase("tr")}` : "Tarih", missing: "Bir gün ve boş bir seans seçin.",
    value: slotText,
    body: datePicker,
  },
  {
    id: "guests", title: "Kişi sayısı", missing: "Kişi sayısını onaylayın.",
    value: () => (state.guestsSet ? `${state.guests} kişi, ${tables(state.guests)} masa` : ""),
    body: () => `${guestControl("request")}<p class="fine">Kesin olması gerekmez, yaklaşık bir sayı yeterli.</p>${NEXT}`,
  },
  ...(SITE.wishes?.length ? [{
    id: "wishes", title: "Teklifte neler olsun", missing: "",
    value: () => (state.wishesSet ? [...state.wishes].join(", ") || "Ek istek yok" : ""),
    body: () => `<div class="checks">${SITE.wishes.map((w, i) => `<label><input type="checkbox" data-wish="${esc(w)}" data-k="w${i}" ${state.wishes.has(w) ? "checked" : ""}><span>${esc(w)}</span></label>`).join("")}</div>${NEXT}`,
  }] : []),
  {
    id: "contact", title: "Adınız ve telefonunuz", missing: "",
    value: () => "",
    body: () => `<form data-form="request" novalidate>${contactFields(state.errors, "r")}
      <label class="field">Eklemek istedikleriniz <span>(isteğe bağlı)</span><textarea data-field="note" rows="2" maxlength="300">${esc(state.note)}</textarea></label>
      ${estimate() ? `<p class="estimate" data-estimate></p>` : ""}
      <button class="btn wide">Teklif talebini gönder</button></form>`,
  },
];
const contactFields = (errors, p) => `
  <label class="field">Ad soyad<input data-field="name" data-k="${p}name" autocomplete="name" maxlength="60" value="${esc(state.name)}" ${errors.name ? `aria-invalid="true" aria-describedby="${p}-name-e"` : ""}></label>
  <p class="error" id="${p}-name-e" ${errors.name ? "" : "hidden"}>${errors.name || ""}</p>
  <label class="field">Cep telefonu<input data-field="phone" data-k="${p}phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="05xx xxx xx xx" value="${esc(state.phone)}" ${errors.phone ? `aria-invalid="true" aria-describedby="${p}-phone-e"` : ""}></label>
  <p class="error" id="${p}-phone-e" ${errors.phone ? "" : "hidden"}>${errors.phone || ""}</p>`;
const contactErrors = () => ({
  ...(state.name.trim().length < 2 && { name: "Adınızı yazın." }),
  ...(!/^905\d{9}$/.test(YT.digits(state.phone)) && { phone: "05 ile başlayan 11 haneli cep numaranızı yazın." }),
});

function renderRequest() {
  const el = $("#request");
  if (state.sent) return paint(el, sentView(state.sent, `Merhaba, ben ${state.sent.name}. ${longDate(state.sent.date)} (${state.sent.summary[0][1].toLocaleLowerCase("tr")}) için teklif istiyorum.\n${[["Etkinlik", eventOf()?.name], HALLS.length > 1 && [SITE.copy.halls.label, hallOf(state.sent.resource).name], ...state.sent.summary.slice(1), state.sent.note && ["Not", state.sent.note]].filter(Boolean).map(r => r.join(": ")).join("\n")}`));
  paint(el, STEPS.map(s => {
    const open = s.id === state.step, value = s.value();
    return `<div class="step ${open ? "open" : ""}" id="step-${s.id}">
      <h3><button type="button" data-step="${s.id}" data-k="step${s.id}" aria-expanded="${open}"><span>${s.title}</span>${value && !open ? `<b>${esc(value)}</b><i>Değiştir</i>` : ""}</button></h3>
      ${open ? `<div class="step-body">${state.hint ? `<p class="error" role="alert">${state.hint}</p>` : ""}${s.body()}</div>` : ""}
    </div>`;
  }).join(""));
}
function renderSummary() {
  const empty = t => `<span class="todo">${t}</span>`;
  $$("[data-estimate]").forEach(e => { e.textContent = `${estimate()} (${priceText(eventOf())}). Kesin tutar teklifte yazar.`; });
  paint($("#summary"), state.sent ? "" : `
    <p class="sum-date">${state.date ? `<b>${fmt(state.date, { day: "numeric", month: "long" })}</b>${fmt(state.date, { year: "numeric" })}, ${fmt(state.date, { weekday: "long" })}` : empty("Tarih seçilmedi")}</p>
    <ul>
      <li>${state.hall ? `${HALLS.length > 1 ? `${esc(hallOf(state.hall).name)}, ` : ""}${esc(sessionOf(state.session).name.toLocaleLowerCase("tr"))}` : empty("Seans seçilmedi")}</li>
      <li>${eventOf() ? esc(eventOf().name) : empty("Etkinlik seçilmedi")}</li>
      <li>${state.guests} kişi, ${tables(state.guests)} masa</li>
      ${state.wishes.size ? `<li>${esc([...state.wishes].join(", "))}</li>` : ""}
      ${estimate() ? `<li>${estimate()}</li>` : ""}
    </ul>`);
  $("#summary").hidden = !!state.sent;
  $("#mbar-date").innerHTML = state.date
    ? `<b>${shortDate(state.date)}</b><small>${state.hall ? [sessionOf(state.session).name, HALLS.length > 1 && hallOf(state.hall).name].filter(Boolean).map(esc).join(", ") : dayState(state.date) === "dolu" ? "dolu, başka gün seçin" : "seans seçin"}</small>`
    : "<b>Tarih seçilmedi</b><small>boş günlere bakın</small>";
}
const sentView = (rec, waText) => `
  <div class="sent" tabindex="-1">
    <h3>Talebiniz hazır ama işletmeye gönderilmedi</h3>
    <p>Bu site bir önizleme. Yayına alındığında bu talep doğrudan işletmenin paneline düşer.</p>
    <dl>${[["Tarih", longDate(rec.date) + (rec.resource === VISIT ? `, ${rec.time}` : "")], rec.resource !== VISIT && HALLS.length > 1 && [SITE.copy.halls.label, hallOf(rec.resource).name], ...rec.summary].filter(Boolean).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <div class="sent-go"><a class="btn wide" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme panelinde görün</a>
    ${YT.digits(B.whatsapp) ? `<a class="btn line wide" href="${esc(YT.wa(B.whatsapp, waText))}" target="_blank" rel="noopener">WhatsApp'tan gönderin</a>` : ""}</div>
    <button type="button" class="text-btn" data-again="${rec.resource === VISIT ? "visit" : "request"}">Yeni talep oluşturun</button>
  </div>`;

function openStep(id, hint = "") {
  Object.assign(state, { step: id, hint, sent: null });
  renderRequest();
  syncGuests();
  showSampleNotes();
  const el = $(`#step-${id}`);
  el.querySelector("h3 button").focus({ preventScroll: true });
  const top = el.getBoundingClientRect().top;
  if (top < 0 || top > innerHeight * 0.6) jump(el);
}
// Steps already answered elsewhere on the page (date in the hero, guests in the plan) are skipped.
const firstOpen = () => STEPS.find(s => !s.value()).id;

function submitRequest() {
  const missing = STEPS.find(s => s.missing && !s.value());
  if (missing) return openStep(missing.id, missing.missing);
  state.errors = contactErrors();
  if (Object.keys(state.errors).length) { renderRequest(); renderSummary(); return $("#request [aria-invalid]").focus(); }
  const session = sessionOf(state.session);
  state.sent = YT.add({
    name: state.name.trim(), phone: state.phone.trim(), note: state.note.trim(),
    date: state.date, time: session.time, minutes: session.minutes, resource: state.hall, items: [state.event],
    summary: [["Seans", session.name], ["Kişi sayısı", `${state.guests} kişi, ${tables(state.guests)} masa`], ...(state.wishes.size ? [["İstekler", [...state.wishes].join(", ")]] : [])],
  });
  renderAll();
  showSent("#teklif", "#request");
}
function showSent(section, box) { jump($(section)); $(`${box} .sent`).focus({ preventScroll: true }); }

// ---- site visit ----
const visitTimes = d => {
  const now = new Date().getHours() * 60 + new Date().getMinutes();
  return YT.slots({ date: d, minutes: 30, step: 60, resource: VISIT }).filter(s => d > today() || YT.toMin(s.time) > now);
};
const visitDays = () => Array.from({ length: 21 }, (_, i) => addDays(today(), i)).filter(d => visitTimes(d).some(s => s.free)).slice(0, 14);
function renderVisit() {
  const v = state.visit, el = $("#visit");
  if (v.sent) return paint(el, sentView(v.sent, `Merhaba, ben ${v.sent.name}. Gelip mekanı görmek istiyorum. ${longDate(v.sent.date)} saat ${v.sent.time} uygun mu?`));
  const days = visitDays();
  if (!days.includes(v.date)) v.date = days.find(d => visitTimes(d).length > 2) || days[0];
  paint(el, `<form data-form="visit" novalidate>
    <p class="label" id="v-day">Gün</p>
    <div class="strip vdays" role="group" aria-labelledby="v-day">${days.map(d => `<button type="button" data-vdate="${d}" data-k="v${d}" aria-pressed="${d === v.date}" aria-label="${shortDate(d)}"><small>${d === today() ? "Bugün" : fmt(d, { weekday: "short" })}</small><b>${fmt(d, { day: "numeric" })}</b><small>${fmt(d, { month: "short" })}</small></button>`).join("")}</div>
    <p class="label" id="v-time">Saat</p>
    <div class="vtimes" role="group" aria-labelledby="v-time">${visitTimes(v.date).map(s => `<button type="button" data-vtime="${s.time}" data-k="t${s.time}" aria-pressed="${s.time === v.time}" ${s.free ? "" : "disabled"}>${s.time}</button>`).join("")}</div>
    ${v.hint ? `<p class="error" role="alert">${v.hint}</p>` : ""}
    <div class="visit-contact">${contactFields(v.errors, "v")}</div>
    ${Array.isArray(SITE.hours) ? "" : `<p class="fine">Size dönüş yaparken saati kesinleştiririz.</p>`}
    <button class="btn wide">Randevu isteyin</button>
    <p class="fine js-samples" hidden>Önizleme: dolu görünen zamanlar örnektir.</p>
  </form>`);
}
function submitVisit() {
  const v = state.visit;
  v.errors = contactErrors();
  v.hint = v.time ? "" : "Bir saat seçin.";
  if (v.hint || Object.keys(v.errors).length) { renderVisit(); showSampleNotes(); return $("#visit [aria-invalid]")?.focus(); }
  v.sent = YT.add({
    name: state.name.trim(), phone: state.phone.trim(), date: v.date, time: v.time, minutes: 30, resource: VISIT,
    summary: [...(eventOf() ? [["Etkinlik", eventOf().name]] : []), ...(state.date ? [["Etkinlik tarihi", longDate(state.date)]] : [])],
  });
  renderAll();
  showSent("#gezi", "#visit");
}

// ---- static content ----
const show = (id, on) => { $(`#${id}`).hidden = !on; $$(`[data-nav="${id}"]`).forEach(a => { a.hidden = !on; }); };
function fillStatic() {
  const get = path => path.split(".").reduce((o, k) => o?.[k], SITE);
  $$("[data-text]").forEach(el => { const v = get(el.dataset.text); el.textContent = v ? String(v).replace(" / ", "\u00a0/\u00a0") : ""; if (!v) el.hidden = true; });
  $("#brand").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.shortName);
  $("#year").textContent = new Date().getFullYear();
  $$(".js-wa").forEach(a => { a.href = YT.wa(B.whatsapp, `Merhaba, ${B.shortName} için bilgi almak istiyorum.`); a.hidden = !YT.digits(B.whatsapp); });
  $$(".js-call").forEach(a => { a.href = `tel:${B.phone.replace(/\s/g, "")}`; });
  $$(".js-maps").forEach(a => { a.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`; });

  const { hero, included, visit } = SITE.images;
  $("#hero-photo").innerHTML = `<picture>${hero.mobile ? `<source media="(max-width: 899px)" srcset="${esc(hero.mobile)}">` : ""}${photo(hero, true)}</picture>`;
  $("#hero-photo picture").after(...$("#hero-photo").querySelectorAll("figcaption"));
  $("#included-photo").innerHTML = photo(included);
  $("#visit-photo").innerHTML = visit ? photo(visit) : "";
  $("#visit-photo").hidden = !visit;

  const halls = (SITE.halls || []).filter(h => h.images?.length);
  show("salonlar", halls.length);
  $("#hall-list").innerHTML = halls.map(h => `<article class="hall ${h.images[1] ? "two" : ""}">
    ${h.images.slice(0, 2).map(i => `<figure>${photo(i)}</figure>`).join("")}
    <div class="hall-text">${halls.length > 1 ? `<h3>${esc(h.name)}</h3>` : ""}${h.text ? `<p>${esc(h.text)}</p>` : ""}${h.capacity ? `<p>En çok ${h.capacity} kişi.</p>` : ""}
    <button type="button" class="btn line" data-hall="${h.id}">${halls.length > 1 ? `${esc(h.name)} için boş günler` : "Boş günleri görün"}</button></div></article>`).join("");

  show("neler", SITE.included?.length);
  $("#included-list").innerHTML = (SITE.included || []).map(i => `<div><dt>${esc(i.name)}</dt>${i.text ? `<dd>${esc(i.text)}</dd>` : ""}</div>`).join("");

  show("yorumlar", SITE.reviews?.length);
  $("#review-list").innerHTML = (SITE.reviews || []).map(r => `<blockquote><p>${esc(r.text)}</p><cite>${esc(r.who)}</cite></blockquote>`).join("");
  $("#review-more").textContent = B.reviewCount ? `Google'daki ${B.reviewCount} yorumu okuyun${B.rating >= 4.5 ? `, ortalama ${String(B.rating).replace(".", ",")}` : ""}` : "Google'daki yorumları okuyun";

  const faq = (SITE.faq || []).filter(f => f.a);
  show("sorular", faq.length);
  $("#faq-ask").hidden = !YT.digits(B.whatsapp);
  $("#faq-list").innerHTML = faq.map(f => `<div><dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd></div>`).join("");

  $("#where-info").innerHTML = [
    ["Telefon", `<a href="tel:${esc(B.phone.replace(/\s/g, ""))}">${esc(B.phone)}</a>`],
    SITE.hoursText && ["Görüşme saatleri", esc(SITE.hoursText)],
    B.instagram && ["Instagram", `<a href="https://instagram.com/${esc(B.instagram)}" target="_blank" rel="noopener">@${esc(B.instagram)}</a>`],
  ].filter(Boolean).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
}
const showSampleNotes = () => { const any = YT.list().some(r => r.sample); $$(".js-samples").forEach(p => { p.hidden = !any; }); };

function renderAll() {
  dropTakenChoices();
  renderHero();
  renderRequest();
  renderVisit();
  syncGuests();
  showSampleNotes();
}

// ---- events ----
function setGuests(n) {
  state.guests = Math.min(G_MAX, Math.max(G_MIN, n));
  syncGuests();
}
const CLICK = {
  month: m => { state.month = m; renderAll(); },
  week: () => { state.week = !state.week; renderAll(); },
  scope: id => { state.scope = id || null; renderAll(); },
  date: (d, el) => {
    const box = el.closest("#hero-dates, #request");
    Object.assign(state, { date: d, month: d.slice(0, 7), session: null, hall: null, hint: "" });
    renderAll();
    box.querySelector(".answer").scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "nearest" });
  },
  slot: v => { [state.session, state.hall] = v.split("|"); state.planHall = state.hall; buildPlan(); renderHero(); openStep(firstOpen()); },
  hall: id => { Object.assign(state, { scope: id, planHall: id }); buildPlan(); renderHero(); openStep("date"); },
  planhall: id => { state.planHall = id; buildPlan(); },
  switch: id => { state.planHall = id; if (state.hall) state.hall = id; buildPlan(); renderAll(); },
  guests: n => setGuests(state.guests + Number(n)),
  event: id => { state.event = id; const fit = HALLS.find(h => h.use?.includes(id)); if (fit && !state.hall) { state.planHall = fit.id; buildPlan(); } openStep(firstOpen()); renderSummary(); },
  step: id => openStep(id),
  next: () => { if (state.step === "guests") state.guestsSet = true; if (state.step === "wishes") state.wishesSet = true; openStep(firstOpen()); },
  vdate: d => { Object.assign(state.visit, { date: d, time: null }); renderVisit(); showSampleNotes(); },
  vtime: t => { Object.assign(state.visit, { time: t, hint: "" }); renderVisit(); showSampleNotes(); },
  again: which => {
    if (which === "visit") Object.assign(state.visit, { sent: null, time: null, errors: {} });
    else Object.assign(state, { sent: null, date: null, session: null, hall: null, guestsSet: false, wishesSet: false, event: null, step: "event", hint: "", errors: {} });
    renderAll();
  },
};
document.addEventListener("click", e => {
  const el = e.target.closest("button");
  if (!el) return;
  for (const [key, fn] of Object.entries(CLICK)) if (key in el.dataset) return fn(el.dataset[key], el);
});
$("#plan-go").addEventListener("click", () => { state.guestsSet = true; openStep(firstOpen()); jump($("#teklif")); });
document.addEventListener("input", e => {
  const { field, wish } = e.target.dataset;
  if ("range" in e.target.dataset) return setGuests(Number(e.target.value));
  if (wish) { state.wishes[e.target.checked ? "add" : "delete"](wish); return renderSummary(); }
  if (!field) return;
  state[field] = e.target.value;
  $$(`[data-field="${field}"]`).forEach(i => { if (i !== e.target) i.value = e.target.value; });
  if (e.target.getAttribute("aria-invalid")) { e.target.removeAttribute("aria-invalid"); $(`#${e.target.getAttribute("aria-describedby")}`).hidden = true; }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  ({ request: submitRequest, visit: submitVisit })[e.target.dataset.form]();
});
addEventListener("yt:change", () => { dayCache.clear(); renderAll(); });

fillStatic();
$("#plan-count").innerHTML = guestControl("plan");
buildPlan();
renderAll();

// The fixed bar leaves while the calendar or a form with its own buttons is on screen.
const busy = new Set();
const formWatch = new IntersectionObserver(entries => {
  for (const en of entries) busy[en.isIntersecting ? "add" : "delete"](en.target);
  $("#mbar").classList.toggle("away", busy.size > 0);
}, { rootMargin: "-25% 0px -25% 0px" });
for (const id of ["hero-dates", "teklif", "gezi"]) formWatch.observe($(`#${id}`));
