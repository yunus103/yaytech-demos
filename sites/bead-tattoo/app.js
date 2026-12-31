// Tattoo studio template: placement tool, booking form and page sections. All business data comes from config.js, bookings from /_shared/booking.js (YT).
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const { esc } = YT;
const PANEL = SITE.panel;
const RESOURCES = PANEL.resources || [];
const DAYS_SHOWN = 21;
const SLOT_STEP = 60;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const cap = s => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);
const lower = s => s.toLocaleLowerCase("tr");

// Height of each ring shape relative to its width; the longest side is always the chosen size.
const SHAPES = { yuvarlak: [1, 1], yatay: [1, 0.45], dikey: [0.45, 1] };

// Everyday things of the same length, so "8 cm" means something at a glance.
const COMPARE = [
  [3, "1 TL'den biraz büyük"], [4, "kol saati kadranı kadar"], [5, "kalem pil boyunda"], [6, "çay bardağı ağzı kadar"],
  [7, "telefon eni kadar"], [9, "banka kartı boyunda"], [10, "avuç içi kadar"], [12, "çay tabağı kadar"],
  [14, "tükenmez kalem kadar"], [16, "telefon boyunda"], [18, "yetişkin eli boyunda"], [99, "bir karış kadar"]
];

const state = {
  sized: false,               // the visitor chose a size; until then every area brings its own first size
  touched: false,             // the visitor used the placement tool; until then nothing is claimed about place and size
  area: SITE.areas[0].id, side: SITE.areas[0].side, x: 50, y: 50, cm: 8, shape: "yuvarlak",
  art: null, lettering: "",   // art: drawable canvas shown inside the ring
  item: "seans", style: "", place: "", first: "", artist: "",
  photos: [],                 // [{ src, ring }], ring: the one shown inside the ring
  date: "", time: ""
};

const areaOf = (id = state.area) => SITE.areas.find(a => a.id === id);
const itemOf = id => YT.items().find(i => i.id === id);
const styleOf = id => SITE.styles.find(s => s.id === id);
const isTattoo = () => state.item !== "piercing";
const maxCm = () => areaOf().maxCm[state.shape];
const mirrored = () => Boolean(areaOf().side) && state.side !== areaOf().side;
const ringCm = () => SHAPES[state.shape].map(k => k * state.cm);
// The part of the photo the tool shows: [left, top, size] in percent. Everything on the stage is measured against that part.
const viewOf = area => area.view || [0, 0, 100];
const viewStyle = area => { const [l, t, size] = viewOf(area); return `width:${1e4 / size}%;left:${-100 * l / size}%;top:${-100 * t / size}%`; };
const cmAcross = () => areaOf().cmWidth * viewOf(areaOf())[2] / 100;
const areaName = () => (state.side ? cap(`${state.side} ${lower(areaOf().name)}`) : areaOf().name);

const minutesFor = (id, cm) => {
  if (id !== "seans" || !cm) return itemOf(id)?.minutes || 60;
  const steps = SITE.sessionMinutes;
  return (steps.find(s => cm <= s.toCm) || steps[steps.length - 1]).minutes;
};
const minutes = () => minutesFor(state.item, state.touched && state.cm);
const duration = m => (m < 60 ? `${m} dakika` : `${(m / 60).toLocaleString("tr-TR", { maximumFractionDigits: 1 })} saat`);

// ---- static content ----
const get = path => path.split(".").reduce((o, key) => o?.[key], SITE);

function fillTexts() {
  document.title = document.title.includes("__") ? SITE.business.name : document.title;
  for (const el of $$("[data-text]")) {
    const value = get(el.dataset.text);
    el.textContent = value || "";
    el.hidden = !value;
  }
  // Break between the parts of the opening hours, never inside "11:00 – 02:00".
  $("#hours").innerHTML = esc(SITE.hoursText).split(", ").map(part => `<span>${part}</span>`).join(", ");
  $("#hours").hidden = !SITE.hoursText;
  $("#adres h2").textContent = SITE.hoursText ? "Adres ve saatler" : "Adres";
  const { name, shortName, phone, whatsapp, mapsUrl, mapsQuery, instagram } = SITE.business;
  $("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(name)}">` : esc(shortName || name);
  const link = (sel, href, blank = true) => $$(sel).forEach(a => {
    a.hidden = !href;
    a.href = href || "#";
    if (blank) Object.assign(a, { target: "_blank", rel: "noopener" });
  });
  link("[data-tel]", phone && `tel:${phone.replace(/[^\d+]/g, "")}`, false);
  link("[data-late]", whatsapp && YT.wa(whatsapp, `Merhaba, ${name} için gece daha geç bir saate randevu sormak istiyorum. `));
  link("[data-wa]", whatsapp && YT.wa(whatsapp, `Merhaba, ${name} için sitenizden yazıyorum. `));
  link("[data-maps]", mapsUrl || (mapsQuery && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`));
  link("[data-instagram]", instagram && `https://www.instagram.com/${encodeURIComponent(instagram)}/`);
}

const figure = (img, size) => {
  const tag = `<img src="${esc(img.src)}" alt="${esc(img.alt)}" ${size}>`;
  const pic = img.mobile ? `<picture><source media="(max-width: 899px)" srcset="${esc(img.mobile)}">${tag}</picture>` : tag;
  return `${pic}${img.sample ? "<figcaption>Örnek görsel</figcaption>" : ""}`;
};

function renderSections() {
  $("#work").innerHTML = figure(SITE.images.hero, 'width="1600" height="900" fetchpriority="high"');
  $("#studio").innerHTML = SITE.images.studio ? figure(SITE.images.studio, 'width="1600" height="900" loading="lazy"') : "";
  $("#studio").hidden = !SITE.images.studio;
  $("#band").hidden = !SITE.highlight;

  const gallery = SITE.gallery || [];
  $("#isler").hidden = !gallery.length;
  $("#gallery").classList.toggle("thirds", gallery.length % 3 === 0);
  $("#gallery").innerHTML = gallery.map(img => `<figure>${figure(img, 'width="900" height="900" loading="lazy"')}</figure>`).join("");

  const { prep = [], care = [], careWarning } = SITE;
  $("#bakim").hidden = !prep.length && !care.length;
  $(".prep").hidden = !prep.length;
  $(".after").hidden = !care.length;
  $("#prep").innerHTML = prep.map(t => `<li>${esc(t)}</li>`).join("");
  $("#care").innerHTML = care.map(c => `<div><dt>${esc(c.when)}</dt><dd>${esc(c.text)}</dd></div>`).join("");
  $("#care-warning").textContent = careWarning || "";

  const { rating, reviewCount, ratingDate } = SITE.business;
  const reviews = SITE.reviews || [];
  const score = rating && reviewCount ? `Google'da ${String(rating).replace(".", ",")} puan, ${reviewCount} yorum${ratingDate ? ` (${ratingDate})` : ""}` : "";
  $("#rating").hidden = !score || reviews.length > 0;
  $("#score").textContent = score;
  $("#yorumlar").hidden = !reviews.length;
  $("#voices-title").textContent = score || "Google yorumları";
  $("#reviews").innerHTML = reviews.map(r => `<figure><blockquote>${esc(r.text)}</blockquote><figcaption>${esc(r.who)}</figcaption></figure>`).join("");

  for (const a of $$(".top nav a")) a.hidden = Boolean($(a.hash)?.hidden);
}

// ---- drawing inside the ring ----
const images = new Map();
const loadImage = src => {
  if (!images.has(src)) images.set(src, new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  }));
  return images.get(src);
};

// Photographed paper is never pure white. Lifting its border colour to white lets "multiply" drop the paper and leave only the lines on the skin.
async function cleanPaper(src) {
  const img = await loadImage(src);
  const canvas = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height });
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const { data, width, height } = pixels;
  const paper = [0, 0, 0];
  let count = 0;
  for (let y = 0; y < height; y += 4) for (let x = 0; x < width; x += 4) {
    if (x > 12 && x < width - 12 && y > 12 && y < height - 12) continue;
    for (let c = 0; c < 3; c++) paper[c] += data[(y * width + x) * 4 + c];
    count++;
  }
  const lift = paper.map(sum => 255 / (sum / count) * 1.08);
  if (Math.max(...lift) < 2.4) {
    for (let i = 0; i < data.length; i++) if (i % 4 < 3) data[i] *= lift[i % 4];
    ctx.putImageData(pixels, 0, 0);
  }
  return canvas;
}

const LETTER_FONT = px => `400 ${px}px Georgia, "Noto Serif", serif`;
const CAP_HEIGHT = 0.7;
const letterPx = (ctx, w, h) => {
  ctx.font = LETTER_FONT(100);
  return Math.min(w * 0.8 / ctx.measureText(state.lettering).width * 100, h * 0.8);
};

function drawArt(ctx, cx, cy, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.clip();
  if (state.art) {
    const k = Math.min(w / state.art.width, h / state.art.height);
    ctx.drawImage(state.art, cx - state.art.width * k / 2, cy - state.art.height * k / 2, state.art.width * k, state.art.height * k);
  } else if (state.lettering) {
    const px = letterPx(ctx, w, h);
    ctx.font = LETTER_FONT(px);
    ctx.textAlign = "center";
    ctx.fillStyle = "#17172e";
    ctx.fillText(state.lettering, cx, cy + px * CAP_HEIGHT / 2);
  }
  ctx.restore();
}

function renderArt() {
  const canvas = $("#art");
  canvas.hidden = !state.art && !state.lettering;
  if (canvas.hidden) return;
  const [w, h] = SHAPES[state.shape].map(k => k * 640);
  Object.assign(canvas, { width: w, height: h });
  drawArt(canvas.getContext("2d"), w / 2, h / 2, w, h);
}

// The ring with its surroundings, true to scale. Shown beside the form and sent to the owner as the first photo of the request.
async function drawCrop(canvas) {
  const area = areaOf();
  const img = await loadImage(area.image.src);
  const size = canvas.width;
  const shown = Math.min(Math.max(state.cm * 1.8, 13), cmAcross());   // centimetres visible in the crop
  const px = size / shown;                                            // pixels per centimetre
  const full = cmAcross() * px;                                       // width of the whole stage at that scale
  const left = clamp(state.x / 100 * full - size / 2, 0, full - size);
  const top = clamp(state.y / 100 * full - size / 2, 0, full - size);
  const cx = state.x / 100 * full - left, cy = state.y / 100 * full - top;
  const [w, h] = ringCm().map(cm => cm * px);
  const square = Math.min(img.naturalWidth, img.naturalHeight);
  const [viewLeft, viewTop, viewSize] = viewOf(area).map(n => n / 100 * square);
  const ctx = canvas.getContext("2d");

  ctx.save();
  if (mirrored()) { ctx.translate(size, 0); ctx.scale(-1, 1); }
  ctx.drawImage(img, (img.naturalWidth - square) / 2 + viewLeft, (img.naturalHeight - square) / 2 + viewTop, viewSize, viewSize,
    mirrored() ? left + size - full : -left, -top, full, full);
  ctx.restore();

  ctx.globalCompositeOperation = "multiply";
  drawArt(ctx, cx, cy, w, h);
  ctx.globalCompositeOperation = "source-over";

  const mark = getComputedStyle($("#ring")).borderTopColor;
  for (const [width, color] of [[8, "#fff"], [4, mark]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  const label = `${state.cm} cm`;
  ctx.font = "700 30px Epilogue, sans-serif";
  const half = ctx.measureText(label).width / 2 + 14;
  const ly = cy - h / 2 > 66 ? cy - h / 2 - 58 : Math.min(cy + h / 2 + 14, size - 48);
  const lx = clamp(cx, half + 4, size - half - 4);
  ctx.fillStyle = mark;
  ctx.fillRect(lx - half, ly, half * 2, 44);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.fillText(label, lx, ly + 33);
}

// ---- placement tool ----
const stage = $("#stage"), ring = $("#ring");

// Keeps the ring on the body, because the owner gets this picture. area.skin follows the middle of the limb, see config.js.
function onSkin(x, y, w, h) {
  const flip = n => (mirrored() ? 100 - n : n);
  const { skin } = areaOf();
  let best, nearest = Infinity;
  for (let i = 1; i < skin.length; i++) {
    const [ax, ay, a] = skin[i - 1], [bx, by, b] = skin[i];
    const length = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / length, uy = (by - ay) / length;
    const dx = flip(x) - ax, dy = y - ay;
    const along = clamp(dx * ux + dy * uy, 0, length), side = dy * ux - dx * uy;
    const distance = Math.hypot(dx - ux * along, dy - uy * along);
    if (distance >= nearest) continue;
    nearest = distance;
    // Measured across the limb, at least 60 percent of the ring's radius stays on the skin.
    const room = Math.max(0, a + (b - a) * along / length - 0.6 * Math.hypot(w / 2 * uy, h / 2 * ux));
    const off = clamp(side, -room, room);
    best = [ax + ux * along - uy * off, ay + uy * along + ux * off];
  }
  return [flip(best[0]), best[1]];
}

function place(x, y) {
  const [w, h] = ringCm().map(cm => cm / cmAcross() * 100);
  // At least 10 percent from the edge, so the size label never leaves the photo.
  const mx = Math.min(50, Math.max(w / 2, 10)), my = Math.min(50, Math.max(h / 2, 5));
  [state.x, state.y] = onSkin(clamp(x, mx, 100 - mx), clamp(y, my, 100 - my), w, h);
  for (const [k, v] of Object.entries({ x: state.x, y: state.y, w, h })) stage.style.setProperty(`--${k}`, v.toFixed(2));
  ring.classList.toggle("label-below", state.y - h / 2 < 12);
}

function renderTool() {
  const area = areaOf();
  const skin = $("#skin");
  if (skin.getAttribute("src") !== area.image.src) {
    Object.assign(skin, { src: area.image.src, alt: area.image.alt });
    skin.style.cssText = viewStyle(area);
  }
  skin.parentNode.classList.toggle("mirrored", mirrored());
  place(state.x, state.y);

  const size = $("#size");
  size.max = maxCm();
  size.value = state.cm;
  size.style.setProperty("--fill", `${(state.cm - 3) / (maxCm() - 3) * 100}%`);
  $('[data-step="-1"]').disabled = state.cm <= 3;
  $('[data-step="1"]').disabled = state.cm >= maxCm();
  const longer = Object.keys(SHAPES).find(shape => area.maxCm[shape] > maxCm());
  $("#max-note").textContent = state.cm >= maxCm() && longer ? `Daha uzun bir dövme için ${longer} biçimi seçin.` : "";
  const compare = COMPARE.find(([to]) => state.cm <= to)[1];
  $("#cm").textContent = $("#ring-cm").textContent = `${state.cm} cm`;
  $("#compare").textContent = compare;
  size.setAttribute("aria-valuetext", `${state.cm} santim, ${compare}`);
  ring.setAttribute("aria-label", `${areaName()} üstünde ${state.cm} santimlik halka. Ok tuşlarıyla taşıyın.`);
  $("#scale").style.setProperty("--five", (5 / cmAcross() * 100).toFixed(2));

  $("#side").hidden = !area.side;
  for (const input of $$(".toggles input")) input.checked = input.value === state[input.name];
  $("#stage-sample").textContent = `${area.image.sample ? "Örnek görsel. " : ""}Ölçü ortalama bir yetişkine göredir.`;
  $("#facts").textContent = `${area.note} Bu boy için takvimde yaklaşık ${duration(minutesFor("seans", state.cm))} ayrılır, süre çizime göre değişir.`;
  renderLetterNote();
}

function renderLetterNote() {
  const note = $("#letter-note");
  if (state.art || !state.lettering) { note.textContent = ""; return; }
  const [w, h] = ringCm();
  const mm = Math.round(letterPx($("#art").getContext("2d"), w, h) * CAP_HEIGHT * 10);
  note.textContent = `Büyük harfler yaklaşık ${mm} mm.${mm < 6 ? " Bu kadar küçük harfler zamanla birbirine karışabilir, boyu büyütmeyi deneyin." : ""}`;
}

let cropQueued = false;
function renderPick() {
  $("#pick").hidden = !isTattoo();
  $("#pick").classList.toggle("empty", !state.touched);
  $("#pick-title").textContent = state.touched ? `${areaName()}, ${state.cm} cm` : "Dövmenin yeri ve boyutu";
  $("#pick-sub").textContent = state.touched ? COMPARE.find(([to]) => state.cm <= to)[1] : "Henüz göstermediniz.";
  $("#pick-edit").textContent = state.touched ? "Değiştirin" : "Fotoğraf üstünde gösterin";
  $("#crop").setAttribute("aria-label", `${areaName()} üstünde ${state.cm} cm halka`);
  if (!state.touched || cropQueued) return;
  cropQueued = true;
  requestAnimationFrame(() => { cropQueued = false; drawCrop($("#crop")).catch(() => {}); });
}

function toolChanged() {
  state.touched = true;
  renderTool();
  renderBooking();
}

function chooseArea(id) {
  const area = areaOf(id);
  Object.assign(state, { area: id, side: area.side, x: area.start[0], y: area.start[1] });
  state.cm = Math.min(state.sized ? state.cm : area.startCm || 8, maxCm());
  toolChanged();
}

function setSize(cm) {
  state.cm = clamp(Math.round(cm), 3, maxCm());
  state.sized = true;
  toolChanged();
}

function initTool() {
  $(".areas-row").innerHTML = SITE.areas.map(a => `
    <label><input type="radio" name="area" value="${esc(a.id)}"><span><i><img src="${esc(a.image.src)}" alt="" width="120" height="120" style="${viewStyle(a)}"></i></span>${esc(a.name)}</label>`).join("");
  // "click" and not "change": the first area is already chosen and must react to a tap as well.
  $("#areas").addEventListener("click", e => {
    if (!e.target.matches("input")) return;
    if (e.target.value !== state.area || !state.touched) chooseArea(e.target.value);
    // On a phone the photo opens below the round pictures: bring both into view.
    if (stage.getBoundingClientRect().bottom > innerHeight) $("#yer").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  });
  $("#areas input").checked = true;

  ring.addEventListener("pointerdown", e => {
    const box = stage.getBoundingClientRect();
    const dx = e.clientX - state.x / 100 * box.width, dy = e.clientY - state.y / 100 * box.height;
    stage.classList.remove("glide");
    ring.classList.add("held");
    ring.setPointerCapture(e.pointerId);
    const move = ev => place((ev.clientX - dx) / box.width * 100, (ev.clientY - dy) / box.height * 100);
    ring.addEventListener("pointermove", move);
    ring.addEventListener("lostpointercapture", () => {
      ring.removeEventListener("pointermove", move);
      ring.classList.remove("held");
      state.touched = true;
      renderBooking();
    }, { once: true });
  });
  stage.addEventListener("click", e => {
    if (e.target.closest(".ring")) return;
    const box = stage.getBoundingClientRect();
    stage.classList.add("glide");
    place((e.clientX - box.left) / box.width * 100, (e.clientY - box.top) / box.height * 100);
    state.touched = true;
    renderBooking();
  });
  ring.addEventListener("keydown", e => {
    const step = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key];
    if (!step) return;
    e.preventDefault();
    place(state.x + step[0], state.y + step[1]);
    state.touched = true;
    renderBooking();
  });

  $("#size").addEventListener("input", e => setSize(Number(e.target.value)));
  for (const b of $$("[data-step]")) b.addEventListener("click", () => setSize(state.cm + Number(b.dataset.step)));
  $(".toggles").addEventListener("change", e => {
    if (e.target.name === "side") state.x = 100 - state.x;
    state[e.target.name] = e.target.value;
    state.cm = Math.min(state.cm, maxCm());
    toolChanged();
    renderArt();
  });

  $("#lettering").addEventListener("input", e => {
    state.lettering = e.target.value.trim();
    if (state.lettering) {
      dropRingPhoto();
      state.style = "yazi";
      if (state.shape === "yuvarlak") state.shape = "yatay";
    }
    renderArt();
    toolChanged();
  });
  $("#art-file").addEventListener("change", async e => {
    const src = await readPhoto(e.target, "#letter-note");
    if (!src) return;
    dropRingPhoto();
    state.lettering = $("#lettering").value = "";
    state.photos = [{ src, ring: true }, ...state.photos].slice(0, 3);
    state.art = await cleanPaper(src);
    renderArt();
    toolChanged();
  });

  // The ring moves once by itself when the photo first comes into view, so nobody takes it for a drawing.
  if (!calm) new IntersectionObserver(([entry], io) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    if (!state.touched) ring.classList.add("nudge");
  }, { threshold: 0.8 }).observe(stage);
}

// ---- photos ----
async function readPhoto(input, noteSel) {
  const file = input.files[0];
  input.value = "";
  if (!file) return null;
  try { return await YT.photo(file); } catch { $(noteSel).textContent = "Bu dosya açılamadı. JPG veya PNG bir görsel deneyin."; return null; }
}

function dropRingPhoto() {
  state.photos = state.photos.filter(p => !p.ring);
  state.art = null;
}

function renderPhotos() {
  $("#photo-row").innerHTML = `${state.photos.map((p, i) => `
    <span class="photo"><img src="${p.src}" alt="Eklediğiniz görsel ${i + 1}"><button type="button" data-remove="${i}" aria-label="Görsel ${i + 1} sil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></span>`).join("")}
    ${state.photos.length < 3 ? `<label class="btn line file"><input type="file" accept="image/*" id="photo-file">Görsel ekleyin</label>` : ""}`;
  $("#art-label").textContent = state.art ? "Görseli değiştirin" : "Görsel ekleyin";
}

// ---- booking ----
// Without a preferred artist a time is free as soon as one of them is free.
const candidates = () => (state.artist ? [state.artist] : RESOURCES.length ? RESOURCES.map(r => r.id) : [undefined]);
// Hours of today that have passed are left out: they are not "dolu".
const slotsOf = date => {
  const now = new Date();
  const passed = time => date === YT.today() && YT.toMin(time) <= now.getHours() * 60 + now.getMinutes();
  const lists = candidates().map(resource => YT.slots({ date, minutes: minutes(), step: SLOT_STEP, resource }));
  return lists[0].map((slot, i) => ({ time: slot.time, free: lists.some(list => list[i].free) })).filter(slot => !passed(slot.time));
};
const dayState = date => {
  if (!YT.hoursFor(date)) return "kapalı";
  const slots = slotsOf(date);
  return slots.some(s => s.free) ? "" : slots.length ? "dolu" : "bitti";
};

const radio = (name, value, label, extra = "") => `<label><input type="radio" name="${name}" value="${esc(value)}" ${state[name] === value ? "checked" : ""}><span>${esc(label)}${extra}</span></label>`;

function renderChoices() {
  const items = YT.items();
  if (!items.some(i => i.id === state.item)) state.item = items[0]?.id;
  $('[data-pick="piercing"]').hidden = !items.some(i => i.id === "piercing");
  $("#items div").innerHTML = items.map(it => radio("item", it.id, it.name,
    `<small>yaklaşık ${duration(minutesFor(it.id, state.touched && state.cm))}${it.price ? `, ${YT.money(it.price)}'den başlayan fiyatla` : ""}</small>`)).join("");
  $("#styles div").innerHTML = SITE.styles.map(s => radio("style", s.id, s.name)).join("");
  $("#style-note").textContent = styleOf(state.style)?.note || "";
  $("#text-field").hidden = state.style !== "yazi" && !state.lettering;
  if (document.activeElement !== $("#text")) $("#text").value = state.lettering;
  $("#places div").innerHTML = SITE.piercingPlaces.map(p => radio("place", p, p)).join("");
  $("#artists").hidden = RESOURCES.length < 2;
  $("#artists div").innerHTML = [["", "Fark etmez"], ...RESOURCES.map(r => [r.id, r.name])].map(([id, name]) => radio("artist", id, name)).join("");
  for (const el of $$("[data-for]")) el.hidden = !el.dataset.for.split(" ").includes(state.item);

  const { whatsapp, name } = SITE.business;
  $("#price-note").innerHTML = whatsapp ? `Fiyat boyuta ve çizime göre değişir. <a href="${YT.wa(whatsapp, `Merhaba, ${name} için fiyat sormak istiyorum. `)}" target="_blank" rel="noopener">WhatsApp'tan sorun</a>` : "";
}

function renderWhen() {
  const days = Array.from({ length: DAYS_SHOWN }, (_, i) => YT.addDays(YT.today(), i)).map(date => ({ date, off: dayState(date) }));
  const open = days.filter(d => !d.off);
  if (!open.some(d => d.date === state.date)) {
    // Start on a day with a real choice, not on tonight's last free hour.
    const roomy = open.find(d => slotsOf(d.date).filter(s => s.free).length >= 4);
    Object.assign(state, { date: (roomy || open[0])?.date || "", time: "" });
  }
  const slots = state.date ? slotsOf(state.date) : [];
  if (!slots.some(s => s.time === state.time && s.free)) state.time = "";

  $("#duration").textContent = `${itemOf(state.item)?.name || "Randevu"} için yaklaşık ${duration(minutes())} ayrılır.`;
  const strip = $("#days"), scroll = strip.scrollLeft;
  strip.innerHTML = days.map(({ date, off }) => `
    <button type="button" data-date="${date}" aria-pressed="${date === state.date}" ${off ? "disabled" : ""} aria-label="${YT.fmt(date)}${off ? `, ${off}` : ""}">
      <span>${date === YT.today() ? "Bugün" : YT.fmt(date, { weekday: "short" })}</span><b>${YT.fmt(date, { day: "numeric" })}</b><span>${off || YT.fmt(date, { month: "short" })}</span></button>`).join("");
  strip.scrollLeft = scroll;

  const groups = [["Gündüz", slots.filter(s => s.time < "17:00")], ["Akşam", slots.filter(s => s.time >= "17:00")]];
  $("#slots").innerHTML = groups.filter(([, list]) => list.length).map(([title, list]) => `
    <div><h3>${title}</h3><div>${list.map(s => `<button type="button" data-time="${s.time}" aria-pressed="${s.time === state.time}" ${s.free ? "" : "disabled"}>${s.time}${s.free ? "" : "<span>dolu</span>"}</button>`).join("")}</div></div>`).join("");
  $("#late-note").hidden = !SITE.openPastMidnight || !SITE.business.whatsapp;
  $("#sample-note").hidden = !PANEL.samples?.length;
  $("#sample-note").textContent = `Önizleme: dolu görünen zamanlar${isTattoo() ? " ve süreler" : ", süreler ve piercing yerleri"} örnektir.`;
}

const chosenText = () => [
  itemOf(state.item)?.name,
  isTattoo() ? state.touched && `${lower(areaName())} ${state.cm} cm` : lower(state.place),
  state.time ? `${YT.fmt(state.date)} ${state.time}` : ""
].filter(Boolean).join(", ");

function renderBooking() {
  renderChoices();
  renderWhen();
  renderPhotos();
  renderPick();
  $("#total").textContent = state.time ? chosenText() : `${chosenText()}. Henüz saat seçmediniz.`;
}

function summaryRows() {
  // The panel shows the artist of the booking itself, only an open choice is worth a row.
  const artist = RESOURCES.length > 1 && !RESOURCES.some(r => r.id === state.artist) && ["Sanatçı tercihi", "Fark etmez"];
  const rows = isTattoo() ? [
    ["Bölge", state.touched ? areaName() : "Görüşmede belli olacak"],
    state.touched && ["Boyut", `${state.cm} cm`],
    state.touched && state.shape !== "yuvarlak" && ["Biçim", cap(state.shape)],
    state.style && ["Tarz", styleOf(state.style).name],
    state.lettering && ["Metin", state.lettering],
    state.first && ["İlk dövmesi", state.first],
    artist
  ] : [state.place && ["Bölge", state.place], artist];
  return rows.filter(Boolean);
}

function setError(form, key, text) {
  $(`#${key}-error`).textContent = text || "";
  if (form[key] instanceof HTMLElement) form[key].setAttribute("aria-invalid", Boolean(text));
}

function showErrors(form) {
  const errors = {
    place: !isTattoo() && SITE.piercingPlaces.length > 0 && !state.place && "Piercing takılacak yeri seçin.",
    when: !state.time && "Bir saat seçin.",
    name: form.name.value.trim().length < 3 && "Adınızı ve soyadınızı yazın.",
    phone: !/^905\d{9}$/.test(YT.digits(form.phone.value)) && "Cep numaranızı 05 ile başlayarak yazın.",
    adult: !form.adult.checked && "Devam etmek için 18 yaşınızı doldurmuş olmanız gerekir."
  };
  for (const [key, text] of Object.entries(errors)) setError(form, key, text);
  const first = Object.keys(errors).find(key => errors[key]);
  const target = { place: $("#places input"), when: $("#slots button:not(:disabled)") || $("#days button") };
  if (first) (target[first] || form[first]).focus();
  return Boolean(first);
}

function submit(e) {
  e.preventDefault();
  const form = e.target;
  if (showErrors(form)) return;
  const slot = { date: state.date, time: state.time, minutes: minutes() };
  let crop = null;
  if (isTattoo() && state.touched) try { crop = $("#crop").toDataURL("image/jpeg", 0.8); } catch {}
  const record = YT.add({
    ...slot,
    name: form.name.value.trim(), phone: form.phone.value.trim(), note: form.note.value.trim(),
    resource: candidates().find(resource => YT.isFree({ ...slot, resource })),
    items: [state.item], summary: summaryRows(),
    photos: [crop, ...state.photos.map(p => p.src)].filter(Boolean)
  });
  showDone(record, crop);
}

function showDone(record, crop) {
  const rows = [["İşlem", itemOf(state.item).name], ["Gün ve saat", `${YT.fmt(record.date)} ${record.time}`], ...record.summary];
  const text = `Merhaba, randevu istiyorum.\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}${record.note ? `\nNot: ${record.note}` : ""}\nAd: ${record.name}${state.photos.length ? "\nGörselleri bu mesajdan sonra gönderiyorum." : ""}`;
  $("#form").hidden = true;
  const done = $("#done");
  done.innerHTML = `
    <div>
      <h2>Talebiniz hazır</h2>
      <p>Bu sayfa bir önizleme olduğu için talep işletmeye gönderilmedi. Gerçek sitede stüdyo talebi panelinde görür ve size WhatsApp'tan yazar.</p>
      <a class="btn" href="panel?yeni=${record.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
      ${SITE.business.whatsapp ? `<a class="btn line" href="${YT.wa(SITE.business.whatsapp, text)}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan yazın</a>` : ""}
      <button type="button" class="link" id="again">Yeni talep hazırlayın</button>
    </div>
    <div class="receipt">${crop ? `<img src="${crop}" alt="Seçtiğiniz yer ve boyut" width="480" height="480">` : ""}
      <dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>`;
  done.hidden = false;
  done.focus({ preventScroll: true });
  $("#randevu").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  $("#again").addEventListener("click", () => {
    done.hidden = true;
    $("#form").hidden = false;
    state.time = "";
    renderBooking();
    $("#randevu").scrollIntoView();
  });
}

function initBooking() {
  const form = $("#form");
  form.addEventListener("change", async e => {
    const { name, value, id } = e.target;
    if (id === "photo-file") {
      const src = await readPhoto(e.target, "#when-error");
      if (src) state.photos.push({ src });
      return renderPhotos();
    }
    if (!["item", "style", "place", "first", "artist"].includes(name)) return;
    state[name] = value;
    renderBooking();
    // Rendering replaced the radio that had the focus.
    $(`#form input[name="${name}"]:checked`)?.focus({ preventScroll: true });
  });
  form.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.date) { Object.assign(state, { date: b.dataset.date, time: "" }); renderBooking(); $(`[data-date="${state.date}"]`).focus({ preventScroll: true }); }
    if (b.dataset.time) { state.time = b.dataset.time; $("#when-error").textContent = ""; renderBooking(); $(`[data-time="${state.time}"]`).focus({ preventScroll: true }); }
    if (b.dataset.remove) {
      const [gone] = state.photos.splice(b.dataset.remove, 1);
      if (gone.ring) { state.art = null; renderArt(); }
      renderBooking();
    }
  });
  // The same text as in the placement tool: whoever typed it there finds it here, and the other way round.
  $("#text").addEventListener("input", e => {
    state.lettering = e.target.value.trim();
    $("#lettering").value = e.target.value;
    renderArt();
    renderLetterNote();
    renderPick();
  });
  form.addEventListener("input", e => { if ($(`#${e.target.name}-error`)) setError(form, e.target.name, ""); });
  form.addEventListener("submit", submit);
  // Links elsewhere on the page that open the form with a service chosen.
  for (const a of $$("[data-pick]")) a.addEventListener("click", () => {
    state.item = a.dataset.pick;
    if (a.id === "tool-go") state.touched = true;
    renderBooking();
  });
}

// The phone bar leaves while the form, the footer or the tool's own button is on screen, so it never covers a field or repeats a button.
function initBar() {
  const seen = new Set();
  const io = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) seen[isIntersecting ? "add" : "delete"](target);
    $("#bar").classList.toggle("away", seen.size > 0);
  }, { rootMargin: "0px 0px -80px" });
  for (const el of [$("#randevu"), $("footer"), $("#tool-go")]) io.observe(el);
}

fillTexts();
renderSections();
initTool();
initBooking();
Object.assign(state, { x: areaOf().start[0], y: areaOf().start[1], cm: areaOf().startCm || 8 });
renderTool();
renderBooking();
initBar();
addEventListener("yt:change", renderBooking);
document.fonts?.ready.then(renderPick);
