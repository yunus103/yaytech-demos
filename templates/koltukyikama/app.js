const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const { esc, addDays, today, fmt, money, toTime } = YT;
const B = SITE.business;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const lower = s => s.toLocaleLowerCase("tr");

// counts: { item id: pieces or m² }. start is the chosen arrival window (minutes), time the planned arrival inside it.
const state = { counts: {}, date: "", start: null, time: "", photos: [], days: 7, sent: false };
const itemById = id => YT.items().find(it => it.id === id);
const chosen = () => YT.items().filter(it => state.counts[it.id] > 0).map(it => ({ it, n: state.counts[it.id] }));

// ---- wiping the sofa ----
// The dirty photo is painted on a canvas over the clean one. The frame is split into four lanes, as wide as the nozzle:
// a stroke always clears a full lane, so its edges stay straight however the finger trembles, and four strokes clean everything.
const LANES = 4;
const GRID = 24; // cells per side used to measure the cleaned share; a multiple of LANES

function initWipe() {
  const { dirty, clean } = SITE.images;
  const frame = $("#wipe"), cleanImg = $(".wipe-clean"), dirtyImg = $(".wipe-dirty"), canvas = $("canvas", frame), nozzle = $(".nozzle", frame);
  const range = $("#wipe-range"), again = $("#wipe-again"), text = $("#wipe-text"), ctx = canvas.getContext("2d");
  Object.assign(cleanImg, clean && { src: clean.src, alt: dirty ? "" : clean.alt });
  $(".sample", frame).hidden = !(dirty || clean).sample;
  if (!dirty) { dirtyImg.remove(); nozzle.hidden = true; $("#wipe-line").hidden = true; return; }
  Object.assign(dirtyImg, { src: dirty.src, alt: dirty.alt });

  const hint = matchMedia("(pointer: fine)").matches ? "Fareyi basılı tutup koltuğun üstünden geçirin." : "Parmağınızı koltuğun üstünde yana kaydırın.";
  let strokes = [], cells = new Uint8Array(GRID * GRID), playing = 0, touched = false;
  const clamp = v => (v < 0.08 ? 0 : v > 0.92 ? 1 : v); // the last bit at the rim is hard to reach with a thumb
  const lane = v => Math.min(LANES - 1, Math.max(0, Math.floor(v * LANES)));

  function clear({ axis, lane, from, to }) {
    const [along, across] = axis === "x" ? [canvas.width, canvas.height] : [canvas.height, canvas.width];
    const a = Math.round(from * along), b = Math.round(to * along), c = Math.round((lane / LANES) * across), d = Math.round(((lane + 1) / LANES) * across);
    axis === "x" ? ctx.clearRect(a, c, b - a, d - c) : ctx.clearRect(c, a, d - c, b - a);
  }

  // Returns how many cells were still dirty.
  function mark({ axis, lane, from, to }) {
    let fresh = 0;
    for (let i = 0; i < GRID; i++) {
      const at = (i + 0.5) / GRID;
      if (at < from || at > to) continue;
      for (let j = (lane * GRID) / LANES; j < ((lane + 1) * GRID) / LANES; j++) {
        const k = axis === "x" ? j * GRID + i : i * GRID + j;
        if (!cells[k]) { cells[k] = 1; fresh++; }
      }
    }
    return fresh;
  }

  // Same crop as object-fit: cover, centred.
  function paint() {
    const k = Math.min(devicePixelRatio || 1, 2), w = frame.clientWidth, h = frame.clientHeight;
    canvas.width = Math.round(w * k); canvas.height = Math.round(h * k);
    const s = Math.max(canvas.width / dirtyImg.naturalWidth, canvas.height / dirtyImg.naturalHeight);
    const sw = canvas.width / s, sh = canvas.height / s;
    ctx.drawImage(dirtyImg, (dirtyImg.naturalWidth - sw) / 2, (dirtyImg.naturalHeight - sh) / 2, sw, sh, 0, 0, canvas.width, canvas.height);
    strokes.forEach(clear);
  }

  // turn: the head points where it is being pulled, 0 right, 90 down, 180 left, -90 up.
  function place(axis, laneNo, at, turn) {
    const w = frame.clientWidth, h = frame.clientHeight, mid = (laneNo + 0.5) / LANES;
    const [x, y, len] = axis === "x" ? [at * w, mid * h, h / LANES] : [mid * w, at * h, w / LANES];
    nozzle.style.cssText = `--len:${len}px;transform:translate(${x}px,${y - len / 2}px)`;
    nozzle.firstElementChild.style.transform = turn === 180 ? "scaleX(-1)" : `rotate(${turn}deg)`; // mirrored, so the light still comes from above
  }

  function begin(axis, laneNo, at) {
    strokes.push({ axis, lane: laneNo, from: at, to: at });
  }
  function pull(at, turn) {
    const s = strokes.at(-1);
    s.from = Math.min(s.from, at); s.to = Math.max(s.to, at);
    clear(s);
    nozzle.classList.toggle("dirty", mark(s) > 0);
    place(s.axis, s.lane, at, turn);
    report();
  }

  const share = () => Math.round((cells.reduce((a, b) => a + b, 0) / cells.length) * 100);
  function report() {
    const p = share();
    range.value = p;
    range.setAttribute("aria-valuetext", `Yüzde ${p} temiz`);
    if (!touched) return;
    text.textContent = p === 100 ? "Koltuğun tamamı temizlendi." : p ? `Temizlenen alan yüzde ${p}` : hint;
    again.hidden = p < 100;
    if (p === 100) nozzle.classList.remove("on");
  }

  // One stroke that runs by itself: the opening, and the answer to a plain tap.
  function play(axis, laneNo, from, to, ms) {
    const run = ++playing;
    begin(axis, laneNo, from);
    nozzle.classList.add("on");
    return new Promise(done => {
      const t0 = performance.now();
      const step = now => {
        if (run !== playing) return done(false);
        const t = Math.min(1, Math.max(0, (now - t0) / ms)), eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
        pull(from + (to - from) * eased, to > from ? 0 : 180);
        t < 1 ? requestAnimationFrame(step) : done(true);
      };
      requestAnimationFrame(step);
    });
  }

  // ---- finger and mouse ----
  // touch-action: pan-y leaves vertical swipes to the page. A stroke starts only once the finger clearly moves sideways.
  let drag = null;
  const point = e => { const r = frame.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, px: e.clientX, py: e.clientY }; };
  frame.addEventListener("pointerdown", e => {
    if (e.button) return;
    drag = { from: point(e), axis: null, at: 0, touch: e.pointerType === "touch" };
    frame.setPointerCapture(e.pointerId);
  });
  frame.addEventListener("pointermove", e => {
    if (!drag) return;
    const p = point(e), dx = p.px - drag.from.px, dy = p.py - drag.from.py;
    if (!drag.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
      const sideways = Math.abs(dx) >= Math.abs(dy);
      if (drag.touch && !sideways) { drag = null; return; }
      drag.axis = sideways ? "x" : "y";
      playing++; touched = true;
      drag.at = clamp(drag.from[drag.axis]);
      drag.lane = lane(sideways ? drag.from.y : drag.from.x);
      nozzle.classList.add("on");
      begin(drag.axis, drag.lane, drag.at);
    }
    const at = clamp(drag.axis === "x" ? p.x : p.y), across = drag.axis === "x" ? p.y : p.x;
    // Changing lane needs a clear move over the edge, otherwise the nozzle would flicker between two lanes.
    if (Math.abs(across - (drag.lane + 0.5) / LANES) > 0.65 / LANES && lane(across) !== drag.lane) {
      drag.lane = lane(across);
      begin(drag.axis, drag.lane, drag.at);
    }
    if (at !== drag.at) drag.turn = at > drag.at ? 0 : 180;
    drag.at = at;
    pull(at, (drag.turn ?? 0) + (drag.axis === "y" ? 90 : 0));
  });
  const release = e => {
    if (drag && !drag.axis && e.type === "pointerup") {
      touched = true;
      play("x", lane(drag.from.y), 0, 1, reduceMotion.matches ? 1 : 750);
    }
    drag = null;
    nozzle.classList.remove("dirty");
  };
  frame.addEventListener("pointerup", release);
  frame.addEventListener("pointercancel", release);

  // Slider for the keyboard and for reduced motion: cleans lane after lane.
  range.addEventListener("input", () => {
    playing++; touched = true;
    const done = (Number(range.value) / 100) * LANES;
    strokes = Array.from({ length: LANES }, (_, i) => ({ axis: "x", lane: i, from: 0, to: Math.min(1, Math.max(0, done - i)) })).filter(s => s.to > 0);
    cells.fill(0); strokes.forEach(mark);
    nozzle.classList.remove("on");
    paint(); report();
  });
  again.addEventListener("click", () => {
    const byKeyboard = again.matches(":focus-visible"); // read before report() hides the button
    strokes = []; cells.fill(0);
    paint(); report();
    if (byKeyboard) range.focus({ preventScroll: true });
  });

  async function opening() {
    if (reduceMotion.matches || touched || scrollY > innerHeight / 2) return;
    // Down one lane and halfway back, the way a sofa is really washed; the nozzle stays there to be taken over.
    if (await play("x", 1, 0, 1, 1300)) await play("x", 2, 1, 0.55, 700);
    nozzle.classList.remove("dirty");
  }

  text.textContent = hint;
  Promise.all([dirtyImg.decode(), cleanImg.decode()]).then(() => {
    paint();
    dirtyImg.classList.add("under"); // the canvas has taken over
    new ResizeObserver(paint).observe(frame);
    setTimeout(opening, 500);
  }, () => { $("#wipe-line").hidden = true; });
}

// ---- static content ----
const photo = ({ src, alt, sample }, attrs) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" ${attrs}>${sample ? '<span class="sample">Örnek görsel</span>' : ""}`;
const oneLine = s => s.replaceAll(" / ", "\u00a0/\u00a0");

function fillTexts() {
  for (const el of $$("[data-text]")) el.textContent = el.dataset.text.split(".").reduce((o, k) => o?.[k], SITE) ?? "";
  $("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.shortName || B.name);
  for (const a of $$("[data-tel]")) a.href = `tel:+${YT.digits(B.phone) || B.phone.replace(/\D/g, "")}`;
  for (const a of $$("[data-maps]")) a.href = B.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`;
  if (B.instagram) Object.assign($("[data-ig]"), { hidden: false, href: `https://instagram.com/${encodeURIComponent(B.instagram)}` });
  $("#not").hidden = !SITE.highlight;
  $("#address").textContent = oneLine(B.address);
  $("#hours").textContent = SITE.hoursText || "";
  $("#areas").textContent = SITE.areas?.length ? `Geldiğimiz ilçeler: ${SITE.areas.join(", ")}` : "";
}

function fillAnswers() {
  const list = SITE.answers || [], work = SITE.images.work;
  $("#sorular").hidden = !list.length;
  $("#work").hidden = !work;
  if (work) $("#work").innerHTML = photo(work, 'width="1280" height="714"');
  $("#answers").innerHTML = list.map(({ q, a }) => `<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join("");
}

// One line with rating and link. Quotes, their heading and the nav link only when the config has them (see TEMPLATE.md, "Reviews").
function fillReviews() {
  const list = SITE.reviews || [], rated = B.rating && B.reviewCount;
  $("#said").hidden = !list.length && !rated;
  $("#yorumlar").hidden = !list.length;
  $("#rating").innerHTML = rated ? `<b>Google'da ${B.rating.toLocaleString("tr-TR", { minimumFractionDigits: 1 })} puan, ${B.reviewCount.toLocaleString("tr-TR")} değerlendirme</b>${B.ratingDate ? ` <small>${esc(B.ratingDate)} tarihinde bakıldı.</small>` : ""}` : "";
  $("#quotes").innerHTML = list.map(r => `<blockquote><p>${esc(r.text)}</p><cite>${esc(r.who)}</cite></blockquote>`).join("");
}

// Links to a hidden section would lead nowhere.
function pruneNav() {
  for (const a of $$(".top nav a")) a.hidden = !!$(a.getAttribute("href"))?.hidden;
}

// ---- totals ----
const minutesOf = list => list.reduce((sum, { it, n }) => sum + it.minutes * n, SITE.setupMinutes || 0);
// Rounded up: quarter hours below one hour, half hours above it.
const workMinutes = () => { const m = minutesOf(chosen()), grain = m <= 45 ? 15 : 30; return Math.ceil(m / grain) * grain; };
const durationText = m => (m < 60 ? `${m} dakika` : `${(m / 60).toLocaleString("tr-TR")} saat`);
const amount = (it, n) => (it.unit === "m²" ? `${n}\u00a0m²` : String(n));
const pieceText = ({ it, n }) => `${amount(it, n)}\u00a0${lower(it.name)}`; // the number never stands alone at a line end
const piecesText = () => chosen().map(pieceText).join(", ");

function countText() {
  const sum = m2 => chosen().filter(({ it }) => (it.unit === "m²") === m2).reduce((total, { n }) => total + n, 0);
  return [sum(false) && `${sum(false)}\u00a0parça`, sum(true) && `${sum(true)}\u00a0m²`].filter(Boolean).join(", ");
}

// brief: for the narrow bottom bar.
function priceText(brief = false) {
  const list = chosen(), open = list.filter(({ it }) => it.price == null);
  if (!list.length || open.length === list.length) return "";
  const total = money(list.reduce((sum, { it, n }) => sum + (it.price || 0) * n, 0));
  if (!open.length) return total;
  return brief ? `en az ${total}` : `${total}, ${open.map(({ it }) => lower(it.name)).join(", ")} hariç`;
}

// ---- counting ----
function drawSets() {
  const usable = (SITE.sets || []).filter(s => Object.keys(s.counts).every(itemById));
  for (const box of $$("[data-sets]")) {
    box.hidden = !usable.length;
    $$("button", box).forEach(b => b.remove());
    box.insertAdjacentHTML("beforeend", usable.map(s => `<button type="button" data-set="${SITE.sets.indexOf(s)}">${esc(s.name)}</button>`).join(""));
  }
}

const seatIds = () => [...new Set((SITE.sets || []).flatMap(s => Object.keys(s.counts)))];
const isSet = s => seatIds().every(id => (state.counts[id] || 0) === (s.counts[id] || 0));

// Items with their own photo stand alone, the others are listed next to the photo of their group.
function drawBlocks() {
  const photos = SITE.images.pieces || {}, blocks = [];
  for (const it of YT.items()) {
    const key = photos[it.id] ? it.id : it.group || it.id, last = blocks.at(-1);
    if (last?.key === key) last.items.push(it);
    else blocks.push({ key, title: photos[it.id] || !it.group ? "" : it.group, items: [it] });
  }
  $("#blocks").innerHTML = blocks.map(b => `
    <div class="block ${photos[b.key] ? "" : "plain"}">
      ${photos[b.key] ? `<figure>${photo({ ...photos[b.key], sample: false }, 'width="1200" height="896"')}</figure>` : ""}
      <div>${b.title ? `<h3>${esc(b.title)}</h3>` : ""}${b.items.map(row).join("")}</div>
    </div>`).join("");
  // One caption under the list: on thumbnails this small a label on each would cover the photo.
  $("#pieces-sample").hidden = !blocks.some(b => photos[b.key]?.sample);
}

const row = it => `
  <div class="row" data-row="${esc(it.id)}">
    <button type="button" class="add" data-add="${esc(it.id)}" aria-label="${esc(it.name)} ekle">
      <b>${esc(it.short || it.name)}</b>
      <small>${esc([it.note, (it.unit === "m²" ? "m² başına " : "") + (it.price != null ? money(it.price) : `${it.minutes}\u00a0dakika`)].filter(Boolean).join(", "))}</small>
    </button>
    <button type="button" class="less" data-less="${esc(it.id)}" aria-label="${esc(it.name)} azalt"></button>
    <output></output>
    <i class="plus" aria-hidden="true"></i>
  </div>`;

function drawCounts() {
  for (const el of $$("[data-row]")) {
    const it = itemById(el.dataset.row), n = state.counts[it.id] || 0;
    el.classList.toggle("on", n > 0);
    $("output", el).textContent = n ? amount(it, n) : "";
    $(".less", el).disabled = !n;
    $(".add", el).setAttribute("aria-disabled", n >= maxOf(it));
  }
  for (const b of $$("[data-set]")) b.setAttribute("aria-pressed", isSet(SITE.sets[b.dataset.set]));
}

const maxOf = it => it.max || 99;

function change(id, direction) {
  const it = itemById(id), n = state.counts[id] || 0, step = it.step || 1;
  state.counts[id] = Math.min(maxOf(it), Math.max(0, !n && direction > 0 ? it.first || step : n + direction * step));
  afterCount();
}

function applySet(set) {
  const clear = isSet(set);
  for (const id of seatIds()) state.counts[id] = clear ? 0 : set.counts[id] || 0;
  afterCount();
}

function afterCount() {
  setError("pieces", "");
  if (state.date) keepSlot(tooLong() ? "" : "Parçalar değişince seçtiğiniz saat yetmedi. Başka bir saat seçin.");
  if (tooLong()) { setError("slot", ""); closeGap("slot"); }
  drawCounts(); drawDays(); drawTotals();
}

// ---- arrival windows ----
const NOTICE = 120; // minutes the team needs to get going when somebody asks for the same day
// The first minute of the day the team can arrive.
const earliestOn = date => { const now = new Date(); return date === today() ? now.getHours() * 60 + now.getMinutes() + NOTICE : 0; };

// The working day is cut into one to four windows of about three hours. A window is shown until its last possible arrival:
// the job has to be finished by closing time. until: where the next window starts. from: the first possible arrival today.
function windowsOf(date) {
  const span = YT.hoursFor(date);
  if (!span) return [];
  const open = Math.max(span[0], 8) * 60, close = Math.min(span[1], 22) * 60, work = workMinutes();
  const n = Math.min(4, Math.max(1, Math.round((close - open) / 180)));
  const size = Math.max(180, Math.round((close - open) / n / 30) * 30);
  return Array.from({ length: n }, (_, i) => {
    const start = open + i * size, until = i === n - 1 ? close : start + size;
    const end = Math.min(until, close - work);
    return { start, from: Math.max(start, Math.min(Math.ceil(earliestOn(date) / 30) * 30, end)), until, end, open, close };
  });
}

const longestDay = () => Math.max(...Array.from({ length: 7 }, (_, i) => windowsOf(addDays(today(), i))[0]).filter(Boolean).map(w => w.close - w.open));
const tooLong = () => chosen().length > 0 && workMinutes() > longestDay();

// First free arrival inside the window, or why there is none. The road to the next address counts for the calendar only.
function arrival(date, w) {
  const work = workMinutes(), minutes = work + (SITE.roadMinutes || 0), earliest = earliestOn(date);
  let why = "sığmıyor";
  for (let m = w.start; m < w.until && m + work <= w.close; m += 30) {
    why = m < earliest ? "geçti" : "dolu";
    if (m >= earliest && YT.isFree({ date, time: toTime(m), minutes })) return { time: toTime(m) };
  }
  return { why };
}

// The word joiner stops the line break browsers allow after a dash.
const windowText = w => (w.end > w.from ? `${toTime(w.from)}\u00a0–\u2060\u00a0${toTime(w.end)}` : toTime(w.from));
const chosenWindow = () => state.date && windowsOf(state.date).find(w => w.start === state.start);
const isClosed = date => !YT.hoursFor(date) || YT.overlapping({ date }).some(r => r.blocked);

function dayRow(date) {
  const near = date === today() ? "Bugün" : date === addDays(today(), 1) ? "Yarın" : fmt(date, { weekday: "long" });
  const cells = isClosed(date) ? '<span class="shut">Kapalı</span>' : windowsOf(date).map(w => {
    const { time, why } = arrival(date, w), text = `<b>${toTime(w.from)}</b>${w.end > w.from ? `<small>– ${toTime(w.end)}</small>` : ""}`;
    return time
      ? `<button type="button" data-date="${date}" data-start="${w.start}" aria-pressed="${date === state.date && w.start === state.start}" aria-label="${fmt(date)}, ${windowText(w)}">${text}</button>`
      : `<span class="off"><s>${toTime(w.start)}</s><small>${why}</small></span>`;
  }).join("");
  return `<div class="day" role="group" aria-label="${fmt(date)}"><p><b>${near}</b><small>${fmt(date, { day: "numeric", month: "long" })}</small></p><div class="cells">${cells}</div></div>`;
}

function drawDays() {
  const first = !isClosed(today()) && windowsOf(today()).some(w => arrival(today(), w).time) ? today() : addDays(today(), 1);
  $("#days").innerHTML = Array.from({ length: state.days }, (_, i) => dayRow(addDays(first, i))).join("");
  const long = tooLong(); // no day can take the job: a grid of crossed-out cells would help nobody
  $("#days").hidden = long;
  $("#when-wa").hidden = !long;
  $("#sample-note").hidden = long || !YT.list().some(r => r.sample);
  $("[data-more]").hidden = long || state.days >= 28;
  $("#when-help").textContent = !chosen().length ? "Size uyan geliş aralığına dokunun. Boş saatler, seçtiğiniz parçalara göre güncellenir."
    : long ? "Bu kadar parça bir güne sığmıyor. Günleri WhatsApp'tan birlikte ayarlayalım, seçtiğiniz parçalar mesaja kendiliğinden yazılır."
    : `${piecesText()} yaklaşık ${durationText(workMinutes())} sürer. Size uyan geliş aralığına dokunun.`;
}

function chooseSlot(date, start) {
  const w = windowsOf(date).find(x => x.start === start);
  Object.assign(state, { date, start, time: arrival(date, w).time });
  setError("slot", "");
  for (const b of $$("#days button")) b.setAttribute("aria-pressed", b.dataset.date === date && Number(b.dataset.start) === start);
  drawTotals();
}

// The planned time moves inside the window when the job gets longer or the store changes; without room the choice is dropped.
function keepSlot(message) {
  const w = chosenWindow(), time = w && !isClosed(state.date) && arrival(state.date, w).time;
  if (time) { state.time = time; return; }
  Object.assign(state, { date: "", start: null, time: "" });
  setError("slot", message);
}

// ---- what is chosen so far: hero line, bottom bar, side panel, recap above the button ----
const slotText = () => { const w = chosenWindow(); return w ? `${fmt(state.date)}, ${windowText(w)}` : ""; };
const nextPart = () => (!chosen().length ? ["Parçaları sayın", "parcalar"] : !state.date ? [tooLong() ? "Devam edin" : "Saat seçin", "saat"] : ["Adresi yazın", "bilgi"]);

function drawTotals() {
  const some = chosen().length > 0, price = priceText(), time = `yaklaşık ${durationText(workMinutes())}`, slot = slotText();
  for (const el of $$("[data-tally]")) el.innerHTML = some ? `<b>${esc(countText())}</b>${[priceText(true), time].filter(Boolean).map(t => `<span>${t}</span>`).join("")}` : "";
  const [label, part] = nextPart();
  for (const a of $$("[data-next]")) { a.textContent = label; a.href = `#${part}`; }
  $("#bar").classList.toggle("some", some);

  $("#sum").innerHTML = `
    <h2>${some ? esc(countText()) : "Henüz parça seçmediniz"}</h2>
    ${some ? `<ul>${chosen().map(({ it, n }) => `<li><span>${esc(it.name)}</span><b>${amount(it, n)}</b></li>`).join("")}</ul>` : "<p>Seçtiğiniz parçalar, süre ve geliş saati burada toplanır.</p>"}
    ${some ? `<dl><div><dt>Süre</dt><dd>${time}</dd></div>${price ? `<div><dt>Tutar</dt><dd>${esc(price)}</dd></div>` : ""}<div><dt>Geliş</dt><dd>${slot || "seçilmedi"}</dd></div></dl>` : ""}
    ${some && !state.date ? `<a class="btn" href="#${part}">${label}</a>` : ""}`;
  $("#recap").innerHTML = `<b>${esc(piecesText())}</b><br>${[time, esc(price)].filter(Boolean).join(", ")}${slot ? `<br><b>${slot}</b>` : ""}`;
  $("#recap").hidden = !some;

  for (const a of $$("[data-wa]")) a.href = whatsapp(askText());
}

const whatsapp = text => YT.wa(B.whatsapp, text.replace(/\u2060/g, "").replace(/\u00a0/g, " "));
const askText = () => chosen().length
  ? `Merhaba, şunları yıkatmak istiyorum: ${piecesText()}.${state.date ? ` Bana uyan zaman: ${slotText()}.` : ""}${tooLong() ? " Bir güne sığmadığı için günleri birlikte ayarlayalım." : ""} ${priceText() ? `Sitedeki tutar: ${priceText()}.` : "Fiyat bilgisi verir misiniz?"}`
  : "Merhaba, yerinde yıkama için bilgi almak istiyorum.";

function drawPriceNote() {
  const known = YT.items().some(it => it.price != null);
  const preview = [SITE.sampleMinutes && "parça süreleri örnektir", !known && "panele fiyat girilince site toplam tutarı da hesaplar"].filter(Boolean).join(", ");
  $("#price-note").innerHTML = (known ? esc(SITE.copy.priceNote) : `
    <a class="link" data-wa target="_blank" rel="noopener">Fiyatı WhatsApp'tan sorun</a>, seçtiğiniz parçalar mesaja kendiliğinden yazılır.`)
    + (preview && `<small>Önizleme: ${preview}.</small>`);
}

// ---- form ----
const form = $("#form");
const field = name => form.elements[name].value.trim();

function setError(id, message, input) {
  const el = $(`#err-${id}`);
  // Above a list the space stays when the message goes, otherwise the rows would move under the finger.
  if (!message && !input && el.textContent) el.style.minHeight = `${el.offsetHeight}px`;
  el.textContent = message;
  if (input) message ? input.setAttribute("aria-invalid", "true") : input.removeAttribute("aria-invalid");
  return !message;
}

const closeGap = id => $(`#err-${id}`).removeAttribute("style");

const FIELD_CHECKS = {
  address: v => (v.length > 9 ? "" : "Gelebilmemiz için açık adresinizi yazın."),
  name: v => (v.length > 1 ? "" : "Adınızı ve soyadınızı yazın."),
  phone: v => (/^905\d{9}$/.test(YT.digits(v)) ? "" : "05 ile başlayan 11 haneli cep telefonu numaranızı yazın."),
};

// Shows every missing answer at once and returns the first place to go back to.
function firstMissing() {
  const pieces = setError("pieces", chosen().length ? "" : "Yıkanacak en az bir parça seçin.");
  const slot = setError("slot", state.date ? "" : tooLong() ? "Bu iş için siteden saat seçilemiyor, WhatsApp'tan yazın." : "Size uyan bir geliş aralığı seçin.");
  const wrong = Object.entries(FIELD_CHECKS).filter(([name, check]) => !setError(name, check(field(name)), form.elements[name]));
  return !pieces ? $("#parcalar") : !slot ? $("#saat") : wrong.length ? form.elements[wrong[0][0]] : null;
}

const go = el => el.scrollIntoView({ block: "start", behavior: reduceMotion.matches ? "auto" : "smooth" });

function submit() {
  const w = chosenWindow(), price = priceText();
  const repeat = Math.max(0, ...chosen().map(({ it }) => it.repeatDays || 0));
  state.sent = true; // before add: the store change it causes must not free the chosen slot
  const rec = YT.add({
    name: field("name"), phone: field("phone"), note: field("note"),
    date: state.date, time: state.time, window: windowText(w), minutes: workMinutes() + (SITE.roadMinutes || 0),
    // items stays empty: the panel would list the names a second time, without the counts.
    summary: [["Parçalar", piecesText()], ["Adres", field("address").replace(/\s+/g, " ")], ["Süre", `yaklaşık ${durationText(workMinutes())}`], ["İstenen saat", windowText(w)], price && ["Tutar", price]].filter(Boolean),
    ...(repeat && { due: addDays(state.date, repeat) }),
    ...(state.photos.length && { photos: state.photos }),
  });
  drawDone(rec);
}

const requestText = rec => ["Merhaba, yerinde yıkama için randevu istiyorum.", ...rec.summary.map(([k, v]) => `${k}: ${v}`), `Gün: ${fmt(rec.date)}`, `Ad soyad: ${rec.name}`, rec.note && `Not: ${rec.note}`].filter(Boolean).join("\n");

function drawDone(rec) {
  form.hidden = true;
  $("#bar").hidden = true;
  const rows = [["Geliş", slotText()], ...rec.summary.filter(([k]) => k !== "İstenen saat"), ["Ad soyad", rec.name]];
  Object.assign($("#done"), { hidden: false, innerHTML: `
    <h2 tabindex="-1">Bu bir önizleme, talebiniz işletmeye gönderilmedi</h2>
    <p class="lead">Site yayına alındığında talep işletmenin paneline düşer, onaylanınca size WhatsApp'tan yazılır.</p>
    <dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <div class="done-go">
      <a class="btn big" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
      <a class="btn line big" href="${whatsapp(requestText(rec))}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan gönderin</a>
      <button type="button" class="link" data-again>Yeni talep oluşturun</button>
    </div>` });
  $("#done h2").focus({ preventScroll: true });
  go($("#done"));
}

function restart() {
  Object.assign(state, { counts: {}, date: "", start: null, time: "", photos: [], sent: false });
  $("#done").hidden = true;
  form.hidden = $("#bar").hidden = false;
  drawPhotos(); refresh();
  closeGap("pieces"); closeGap("slot");
  go($("#parcalar"));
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

// The bar gives way to the fields and to the form's own button.
function initBar() {
  new IntersectionObserver(([e]) => $("#bar").classList.toggle("away", e.isIntersecting), { rootMargin: "-45% 0px -10% 0px" }).observe($("#bilgi"));
}

// Everything that depends on the store: prices, hidden items, free hours.
function refresh() {
  if (state.sent) return;
  for (const id of Object.keys(state.counts)) if (!itemById(id)) delete state.counts[id];
  if (state.date) keepSlot("Seçtiğiniz saat artık boş değil. Başka bir saat seçin.");
  drawSets(); drawBlocks(); drawPriceNote(); drawCounts(); drawDays(); drawTotals();
}

// ---- events ----
document.addEventListener("click", e => {
  const el = e.target.closest("button, a");
  if (!el) return;
  const { add, less, set, date, start, drop } = el.dataset;
  if (add) change(add, 1);
  if (less) change(less, -1);
  if (set) applySet(SITE.sets[set]);
  if (date) chooseSlot(date, Number(start));
  if (drop) { state.photos.splice(Number(drop), 1); drawPhotos(); }
  if ("more" in el.dataset) { state.days += 7; drawDays(); }
  if ("again" in el.dataset) restart();
  if ("next" in el.dataset && !chosen().length && scrollY > $("#parcalar").offsetTop - 80) setError("pieces", "Yıkanacak parçaya dokunun, sonra saat seçin.");
});
form.addEventListener("change", e => { if (e.target.type === "file") addPhotos(e.target); });
form.addEventListener("input", e => { if (e.target.matches("[aria-invalid]")) setError(e.target.name, "", e.target); });
form.addEventListener("submit", e => {
  e.preventDefault();
  const missing = firstMissing();
  if (!missing) return submit();
  missing.matches("input, textarea") ? missing.focus() : go(missing);
});
addEventListener("yt:change", refresh);

fillTexts();
fillAnswers();
fillReviews();
pruneNav();
refresh();
initWipe();
initBar();
