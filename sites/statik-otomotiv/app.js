const { esc } = YT;
const $ = id => document.getElementById(id);
const B = SITE.business;
const FUELS = ["Benzin", "Benzin ve LPG", "Dizel", "Hibrit"];
const DAYS_SHOWN = 10;
const START_KM = SITE.startKm || 90000;
const THIS_YEAR = new Date().getFullYear();
const number = n => n.toLocaleString("tr-TR");
const onlyDigits = s => s.replace(/\D/g, "");

const state = {
  km: START_KM,
  kmUsed: false,        // the number on first load is only an example: it counts once the visitor turned or typed it
  year: "", fuel: "",
  picked: new Map(),    // interval id -> true/false, only where the visitor changed the suggestion
  extras: new Set(), faults: new Set(),
  photos: [], date: "", time: "", page: 0,
};

// ---- texts, contact links, photos ----
const at = path => path.split(".").reduce((o, k) => o?.[k], SITE);

const TEL = `tel:+${YT.digits(B.phone)}`;
const MAPS = B.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`;

function fillTexts() {
  document.querySelectorAll("[data-text]").forEach(el => { el.textContent = at(el.dataset.text) || ""; });
  document.querySelector("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}" height="40">` : esc(B.shortName || B.name);
  document.querySelectorAll("[data-tel]").forEach(a => { a.href = TEL; a.setAttribute("aria-label", `${B.phone} numarasını arayın`); });
  document.querySelectorAll("[data-maps]").forEach(a => { a.href = MAPS; });
  document.querySelectorAll("[data-ig]").forEach(a => { a.hidden = !B.instagram; a.href = `https://instagram.com/${B.instagram}`; });
}

const picture = (img, { lazy = true } = {}) => `<img src="${esc(img.src)}" alt="${esc(img.alt)}" ${img.focus ? `style="object-position:${esc(img.focus)}"` : ""} ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} width="1200" height="900">`;
const caption = img => (img.sample ? "<figcaption>Örnek görsel</figcaption>" : "");

function fillPhotos() {
  const { hero, heroTall, lamp, works } = SITE.images;
  $("hero-photo").innerHTML = `<picture><source media="(min-width: 1000px)" srcset="${esc(heroTall.src)}">${picture(hero, { lazy: false })}</picture>${caption(hero)}`;
  if (lamp) $("lamp-photo").innerHTML = picture(lamp) + caption(lamp);
  $("lamp-photo").hidden = !lamp;
  $("works-photos").innerHTML = (works || []).map(img => `<figure>${picture(img)}${caption(img)}</figure>`).join("");
}

function fillHighlight() {
  $("onay").hidden = !SITE.highlight;
  $("ask-msg").hidden = !SITE.highlight?.message;
}

function fillReviews() {
  const list = SITE.reviews || [];
  $("yorumlar").hidden = !list.length;
  // One rating line: beside the booking, or in the head of the review section when quotes are filled.
  $(list.length ? "rating" : "rating-line").innerHTML = B.rating && B.reviewCount
    ? `<p>Google'da ${number(B.reviewCount)} yorumun ortalaması 5 üzerinden ${number(B.rating)}${B.ratingDate ? ` <span>(${esc(B.ratingDate)})</span>` : ""}.</p><a href="${esc(MAPS)}" target="_blank" rel="noopener">Google yorumlarını okuyun</a>` : "";
  $("quotes").innerHTML = list.map(r => `<figure><blockquote>${esc(r.text)}</blockquote><figcaption>${esc(r.who)}</figcaption></figure>`).join("");
}

function fillHours() {
  const names = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
  const clock = h => YT.toTime(Math.round(h * 60));
  const today = (new Date().getDay() + 6) % 7;
  $("hours").innerHTML = Array.isArray(SITE.hours)
    ? `<h2>Çalışma saatleri</h2><table>${SITE.hours.map((h, i) => `<tr ${i === today ? 'aria-current="date"' : ""}><th scope="row">${names[i]}${i === today ? " (bugün)" : ""}</th><td>${h ? `${clock(h[0])} – ${clock(h[1])}` : "Kapalı"}</td></tr>`).join("")}</table>`
    : SITE.hoursText ? `<h2>Çalışma saatleri</h2><p>${esc(SITE.hoursText)}</p>` : "";
}

const hideEmptyNav = () => document.querySelectorAll(".top nav a").forEach(a => { a.hidden = !!document.querySelector(a.hash)?.hidden; });

// ---- maintenance by mileage ----
const itemById = id => YT.items().find(i => i.id === id);
const fits = row => !row.fuels || !state.fuel || row.fuels.includes(state.fuel);
const intervals = () => (SITE.intervals || []).filter(row => itemById(row.item) && fits(row));

const kmKnown = () => state.kmUsed && state.km > 0;
const LONG = 60000;     // jobs this far apart may never have been done on a used car

// The page cannot know when a job was last done, so a row never says how much is left: it names the milestone or asks.
// "Due" covers up to 4.000 km before and after each full interval, because nobody arrives at the exact kilometre.
function status({ everyKm, everyYears, fuels }) {
  if (fuels && !state.fuel) return { part: 0, text: "Yakıt türünü seçin" };
  if (!everyKm) {
    const first = state.year && state.year + everyYears;
    return first > THIS_YEAR ? { part: 0, text: `${first} yılında` } : { check: true, part: 1, text: `Son ${everyYears} yılda değişmediyse baktırın` };
  }
  const into = state.km % everyKm, margin = Math.min(4000, everyKm * 0.3);
  const due = state.km >= everyKm - margin && (into <= margin || everyKm - into <= margin);
  const check = everyKm >= LONG && state.km >= everyKm;
  const text = check ? "Daha önce değişmediyse baktırın" : due ? "Sırası geldi" : `${number(state.km - into + everyKm)} km'de`;
  return { due, check, part: due || check ? 1 : into / everyKm, text };
}

const spanText = ({ everyKm, toKm, everyYears, toYears }) => {
  const range = (from, to) => (to ? `${number(from)} – ${number(to)}` : number(from));
  const km = everyKm && `${range(everyKm, toKm)} km'de`;
  const years = everyYears && `${everyYears === 1 && !toYears ? "" : `${range(everyYears, toYears)} `}yılda`;
  return `${[km, years].filter(Boolean).join(" veya ")} bir`;
};
const priceText = it => (it.price ? YT.money(it.price) : "");
const isSuggested = row => kmKnown() && !!status(row).due;
const isPicked = row => state.picked.get(row.item) ?? isSuggested(row);
const pickedJobs = () => intervals().filter(isPicked).map(row => row.item);

function titleText(rows) {
  if (!state.km) return "Kilometrenizi girin";
  const due = rows.filter(row => status(row).due).length;
  return `${kmKnown() ? "" : "Örneğin "}${number(state.km)} km'de ${due ? `sırası gelen ${due} bakım` : "baktırabilecekleriniz"}`;
}
function hintText(rows) {
  const oil = rows.find(row => row.item === "yag");
  if (!kmKnown()) return "Kilometrenizi girdiğinizde sırası gelen işler işaretlenir.";
  if (oil && !isPicked(oil)) return `Son bakımınızın üzerinden ${number(oil.everyKm)} km veya bir yıl geçtiyse yağ değişimini işaretleyin.`;
  return "Yakın zamanda yaptırdığınız iş varsa işaretini kaldırın.";
}

function buildJobs() {
  $("jobs").innerHTML = intervals().map(row => {
    const it = itemById(row.item);
    return `<li data-job="${esc(it.id)}"><label>
      <input type="checkbox"><i class="tick"></i>
      <b>${esc(it.name)}</b><span class="when"></span>
      <small>${esc(row.why)}${it.price ? ` <strong>${priceText(it)}</strong>` : ""}</small><small class="span">${spanText(row)}</small>
      <i class="gauge"><i></i></i></label></li>`;
  }).join("");
  updateJobs();
}

function updateJobs() {
  const rows = intervals();
  for (const row of rows) {
    const el = $("jobs").querySelector(`[data-job="${row.item}"]`);
    const { due, check, part, text } = status(row);
    el.classList.toggle("due", !!due);
    el.classList.toggle("check", !!check);
    el.querySelector("input").checked = isPicked(row);
    el.querySelector(".when").textContent = text;
    el.querySelector(".gauge i").style.transform = `scaleX(${part.toFixed(3)})`;
  }
  $("jobs-title").textContent = titleText(rows);
  $("jobs-hint").textContent = hintText(rows);
  renderButtons();
}

// Every "pick a day" button says the same. With a problem that must not be driven, calling comes first.
function renderButtons() {
  const n = jobIds().length, call = chosenFaults().some(f => f.stop);
  const label = n ? `${n} iş için gün seçin` : "Servis günü seçin";
  $("jobs-go").textContent = label;
  $("bar-go").textContent = call ? "Hemen arayın" : label;
  $("bar-go").href = call ? TEL : "#randevu";
  $("faults-go").classList.toggle("line", call);
}

// Model year and fuel stand in the tool and in the booking form; both always show the same.
function initCarFields() {
  const options = {
    year: Array.from({ length: 30 }, (_, i) => THIS_YEAR - i),
    fuel: FUELS,
  };
  for (const key of ["year", "fuel"]) for (const el of [$(key), $(`f-${key}`)]) {
    el.innerHTML = `<option value="">Seçin</option>${options[key].map(o => `<option>${o}</option>`).join("")}`;
    el.addEventListener("change", () => setCar(key, el.value, el.id.startsWith("f-")));
  }
}
function setCar(key, value, inForm) {
  const before = pickedJobs();
  state[key] = key === "year" ? Number(value) || "" : value;
  $(key).value = $(`f-${key}`).value = value;
  // In the form the list is out of sight: naming the fuel there must not add a job unseen.
  if (inForm) intervals().filter(row => isPicked(row) && !before.includes(row.item)).forEach(row => state.picked.set(row.item, false));
  buildJobs();
  renderChoice();
}

function initOdometer() {
  const input = $("km"), fix = $("km-fix");
  const write = text => { input.value = text; input.style.setProperty("--len", text ? Math.max(3, text.length) : 7); };
  let typing = false;   // while the visitor types, the field is theirs: rolling drums must not overwrite it
  const show = () => write(kmKnown() ? number(state.km) : "");
  const odometer = createOdometer($("odo"), {
    onValue(value, { settled, byHand }) {
      state.km = value;
      if (byHand) state.kmUsed = true;
      if (!typing) show();
      updateJobs();
      if (settled) { renderChoice(); $("jobs-live").textContent = kmKnown() ? $("jobs-title").textContent : ""; }
    },
  });

  // Keeps the caret where it was, counted in digits from the right, while the thousands dots move.
  input.addEventListener("input", () => {
    const right = onlyDigits(input.value.slice(input.selectionStart)).length;
    const n = Number(onlyDigits(input.value).slice(0, 6));
    typing = true;
    write(n ? number(n) : "");
    let caret = input.value.length;
    for (let seen = 0; caret > 0 && seen < right; caret--) if (/\d/.test(input.value[caret - 1])) seen++;
    input.setSelectionRange(caret, caret);
    state.kmUsed = n > 0;
    odometer.set(n || START_KM);
    // People say "87 bin" and type 87.
    fix.hidden = !(n > 0 && n < 1000);
    fix.textContent = `${number(n)} bin km mi demek istediniz?`;
    fix.value = n * 1000;
  });
  fix.addEventListener("click", () => { typing = false; odometer.set(Number(fix.value)); show(); fix.hidden = true; });
  input.addEventListener("focus", () => input.select());
  input.addEventListener("blur", () => { typing = false; show(); });
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") input.blur();
    const way = { ArrowUp: 1, ArrowDown: -1 }[e.key];
    if (!way) return;
    e.preventDefault();
    typing = false;
    odometer.nudge(way);
  });

  document.querySelectorAll("[data-nudge]").forEach(btn => {
    const way = Number(btn.dataset.nudge);
    btn.addEventListener("pointerdown", e => { if (e.button) return; btn.setPointerCapture(e.pointerId); odometer.press(way); });
    btn.addEventListener("lostpointercapture", () => odometer.release(way));
    btn.addEventListener("contextmenu", e => e.preventDefault());
    btn.addEventListener("click", e => { if (!e.detail) odometer.nudge(way); });   // keyboard
  });

  show();
  odometer.set(state.km, { spins: 1 });
}

$("jobs").addEventListener("change", e => {
  const id = e.target.closest("li").dataset.job, wish = e.target.checked;
  if (wish === isSuggested(intervals().find(row => row.item === id))) state.picked.delete(id);   // back to the suggestion: follow the mileage again
  else state.picked.set(id, wish);
  updateJobs();
  renderChoice();
});

// ---- faults, photo, note ----
function buildFaults() {
  $("faults").innerHTML = (SITE.faults || []).map(f => `<li><label><input type="checkbox" value="${esc(f.id)}"><i class="tick"></i><b>${esc(f.text)}</b></label></li>`).join("");
}
const chosenFaults = () => (SITE.faults || []).filter(f => state.faults.has(f.id));
function renderAdvice() {
  $("advice").innerHTML = chosenFaults().map(f => `<p><b>${esc(f.text)}.</b> ${esc(f.advice)}</p>${f.stop ? `<a class="btn" href="${TEL}">Hemen arayın, ${esc(B.phone)}</a>` : ""}`).join("");
}
$("faults").addEventListener("change", e => {
  state.faults[e.target.checked ? "add" : "delete"](e.target.value);
  renderAdvice();
  renderChoice();
});
$("note").addEventListener("input", () => renderChoice());

function renderPhotos() {
  $("photos").innerHTML = state.photos.map((src, i) => `<div><img src="${src}" alt="Eklediğiniz fotoğraf ${i + 1}"><button type="button" data-remove="${i}" aria-label="${i + 1}. fotoğrafı kaldır">×</button></div>`).join("");
  $("add-photo").hidden = state.photos.length >= 3;
  renderChoice();
}
$("add-photo").addEventListener("change", async e => {
  $("err-photo").textContent = "";
  for (const file of [...e.target.files].slice(0, 3 - state.photos.length)) {
    try { state.photos.push(await YT.photo(file)); } catch { $("err-photo").textContent = "Bu dosya açılamadı. Başka bir fotoğraf seçin."; }
  }
  e.target.value = "";
  renderPhotos();
});
$("photos").addEventListener("click", e => {
  const i = e.target.closest("[data-remove]")?.dataset.remove;
  if (i !== undefined) { state.photos.splice(i, 1); renderPhotos(); }
});

// ---- other works ----
const extraItems = () => YT.items().filter(it => it.id !== "ariza" && !(SITE.intervals || []).some(row => row.item === it.id));

function buildWorks() {
  const list = extraItems();
  $("isler").hidden = !list.length;
  $("works-help").textContent = `Eklemek istediğinize dokunun, randevu talebinize yazılır.${YT.items().some(it => it.price) ? "" : " Fiyat aracın marka ve modeline göre değişir, öğrenmek için yazın."}`;
  $("works").innerHTML = list.map(it => `<li><label><input type="checkbox" value="${esc(it.id)}" ${state.extras.has(it.id) ? "checked" : ""}><b>${esc(it.name)}</b>
    <span class="price">${priceText(it)}</span><small>${esc(it.about || "")}</small><span class="add"></span></label></li>`).join("");
}
$("works").addEventListener("change", e => {
  state.extras[e.target.checked ? "add" : "delete"](e.target.value);
  renderChoice();
});

// ---- what is chosen so far ----
const hasFault = () => state.faults.size > 0 || state.photos.length > 0 || !!$("note").value.trim();
const chosenIds = () => [...pickedJobs(), ...extraItems().filter(it => state.extras.has(it.id)).map(it => it.id), ...(hasFault() && itemById("ariza") ? ["ariza"] : [])];
const jobIds = () => chosenIds().filter(id => id !== "ariza");
const nameList = ids => ids.map(id => itemById(id).name).join(", ");
const dayText = ({ date, time }) => `${YT.fmt(date)}, saat\u00a0${time}`;
const faultText = () => chosenFaults().map(f => f.text).join(", ");
const minutesNeeded = () => Math.min(240, Math.max(60, Math.ceil(chosenIds().reduce((sum, id) => sum + (itemById(id).minutes || 30), 0) / 30) * 30));

// Jobs one below the other: a comma list of nine jobs is hard to check.
const rowsHtml = rows => `<dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v).replace(k === "İşler" ? /, /g : /$^/, "<br>")}</dd></div>`).join("")}</dl>`;

function choiceRows() {
  const jobs = jobIds();
  return [
    kmKnown() && ["Kilometre", `${number(state.km)} km`],
    jobs.length && ["İşler", nameList(jobs)],
    hasFault() && ["Sorun", [faultText(), $("note").value.trim(), state.photos.length && `${state.photos.length} fotoğraf`].filter(Boolean).join(", ")],
    state.time && ["Gün", dayText(state)],
  ].filter(Boolean);
}

function renderChoice() {
  const ids = chosenIds();
  const general = itemById("kontrol");
  $("order").innerHTML = (ids.length ? "" : `<p>Henüz iş seçmediniz. ${(SITE.intervals || []).length ? "Kilometrenize göre bakım seçebilir, sorunu" : "Sorunu"} yazabilir${general ? " veya genel kontrol isteyebilir" : ""}siniz.</p>`)
    + rowsHtml(choiceRows())
    + `<div class="order-links">${(SITE.intervals || []).length ? `<a href="#bakim">${ids.length ? "Bakımları değiştirin" : "Kilometreye göre seçin"}</a>` : ""}<a href="#ariza">Sorunu ${hasFault() ? "değiştirin" : "yazın"}</a>${!ids.length && general ? '<button type="button" data-general>Genel kontrol isteyin</button>' : ""}</div>`;
  if (ids.length) $("err-work").textContent = "";
  renderButtons();
  const text = ids.length
    ? `Merhaba, ${[kmKnown() && `aracım ${number(state.km)} km'de.`, `Şunlar için bilgi almak istiyorum: ${[nameList(jobIds()), faultText(), $("note").value.trim()].filter(Boolean).join(", ")}.`].filter(Boolean).join(" ")}`
    : "Merhaba, aracım için bilgi almak istiyorum.";
  document.querySelectorAll("[data-wa]").forEach(a => { a.href = YT.wa(B.whatsapp, text); });
  renderCalendar();
}
$("order").addEventListener("click", e => {
  if (!e.target.closest("[data-general]")) return;
  state.extras.add("kontrol");
  buildWorks();
  renderChoice();
});

// ---- day and hour ----
const slotsOf = date => YT.slots({ date, minutes: minutesNeeded(), step: 60 });
const freeCount = date => slotsOf(date).filter(s => s.free).length;

// Working days only; today drops out once its last hour has passed.
function openDays(from, count) {
  const days = [];
  for (let date = YT.today(), i = 0; days.length < from + count && i < 120; i++, date = YT.addDays(date, 1)) {
    if (YT.hoursFor(date) && (date !== YT.today() || freeCount(date))) days.push(date);
  }
  return days.slice(from);
}

function renderCalendar() {
  const days = openDays(state.page * DAYS_SHOWN, DAYS_SHOWN);
  if (state.date && !freeCount(state.date)) state.date = state.time = "";
  if (!state.date) state.date = days.find(freeCount) || "";
  const part = (date, opts) => YT.fmt(date, opts);
  $("days").innerHTML = days.map(date => {
    const free = freeCount(date);
    return `<button type="button" data-date="${date}" aria-pressed="${date === state.date}" ${free ? "" : "disabled"} aria-label="${part(date)}, ${free ? `${free} boş saat` : "dolu"}">
      <span>${date === YT.today() ? "Bugün" : part(date, { weekday: "short" })}</span><b>${part(date, { day: "numeric" })}</b><span>${part(date, { month: "short" })}</span><small>${free ? `${free} boş` : "dolu"}</small></button>`;
  }).join("") + `<div class="pager">${state.page ? '<button type="button" data-page="-1">Önceki günler</button>' : ""}${state.page < 5 ? '<button type="button" data-page="1">Sonraki günler</button>' : ""}</div>`;

  const slots = state.date ? slotsOf(state.date) : [];
  if (!slots.some(s => s.time === state.time && s.free)) state.time = "";
  $("times").innerHTML = slots.map(s => `<button type="button" data-time="${s.time}" aria-pressed="${s.time === state.time}" ${s.free ? "" : "disabled"} ${s.free ? "" : `aria-label="${s.time}, dolu"`}>${s.time}</button>`).join("");
  $("sample-note").hidden = !YT.list().some(r => r.sample);
}
$("days").addEventListener("click", e => {
  const { date, page } = e.target.closest("button")?.dataset || {};
  if (date) state.date = date;
  if (page) { state.page += Number(page); state.date = state.time = ""; }
  if (date || page) renderChoice();
  if (date) $("days").querySelector(`[data-date="${date}"]`).focus();
});
$("times").addEventListener("click", e => {
  const time = e.target.closest("button")?.dataset.time;
  if (!time) return;
  state.time = time;
  $("err-time").textContent = "";
  renderChoice();
  $("times").querySelector(`[data-time="${time}"]`).focus();
});

// ---- form ----
const isMobile = phone => /^905\d{9}$/.test(YT.digits(phone));
const plateText = s => s.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^(\d{2})([A-Z]+)(\d+)$/, "$1 $2 $3");

const CHECKS = {
  model: v => (v ? "" : "Aracın marka ve modelini yazın."),
  name: v => (v.length > 2 ? "" : "Adınızı ve soyadınızı yazın."),
  phone: v => (isMobile(v) ? "" : "Cep telefonunu 05xx xxx xx xx biçiminde yazın."),
};
function check(field) {
  const text = CHECKS[field.name]?.(field.value.trim()) || "";
  if (!CHECKS[field.name]) return true;
  $(`err-${field.name}`).textContent = text;
  field.setAttribute("aria-invalid", !!text);
  return !text;
}

$("form").addEventListener("input", e => { if (e.target.getAttribute("aria-invalid") === "true") check(e.target); });
$("form").addEventListener("focusout", e => {
  if (e.target.name === "plate") e.target.value = plateText(e.target.value);
  if (e.target.value) check(e.target);
});
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target.elements;
  const ids = chosenIds();
  $("err-work").textContent = ids.length ? "" : "Önce ne yapılacağını seçin.";
  $("err-time").textContent = state.time ? "" : "Aracı getireceğiniz saati seçin.";
  const wrong = [f.model, f.name, f.phone].filter(field => !check(field));
  const first = !ids.length ? $("order") : !state.time ? $("times") : wrong[0];
  if (first) {
    first.scrollIntoView({ block: "center", behavior: "smooth" });
    first.focus?.({ preventScroll: true });
    return;
  }
  const values = Object.fromEntries([...new FormData(e.target)].map(([k, v]) => [k, v.trim()]));
  showDone(YT.add({
    name: values.name, phone: values.phone, note: $("note").value.trim(), photos: state.photos,
    date: state.date, time: state.time, minutes: minutesNeeded(), items: ids,
    summary: [
      ["Araç", [values.model, state.year, state.fuel].filter(Boolean).join(", ")],
      kmKnown() && ["Kilometre", `${number(state.km)} km`],
      values.plate && ["Plaka", plateText(values.plate)],
      faultText() && ["Sorun", faultText()],
    ].filter(Boolean),
  }));
});

function showDone(rec) {
  const rows = [["Gün", dayText(rec)], ...rec.summary, ["İşler", nameList(rec.items)], rec.note && ["Not", rec.note], rec.photos.length && ["Fotoğraf", `${rec.photos.length} adet`]].filter(Boolean);
  const text = `Merhaba, ben ${rec.name}. Siteden randevu istedim.\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
  $("done").innerHTML = `<h2 tabindex="-1">Randevu talebiniz hazır</h2>
    <p class="preview-note">Bu bir önizleme, talebiniz işletmeye gönderilmedi. Yalnızca bu telefonda veya bilgisayarda görünür.</p>
    ${rowsHtml(rows)}
    <a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
    <a class="btn line" href="${YT.wa(B.whatsapp, text)}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan yazın</a>`;
  $("form").hidden = true;
  document.querySelector(".book-side").hidden = true;
  $("done").hidden = false;
  $("randevu").classList.add("is-done");
  $("done").scrollIntoView({ block: "center" });
  $("done").querySelector("h2").focus({ preventScroll: true });
}

// The bar steps aside where it would cover the form or repeat the footer's buttons.
function initBar() {
  const inView = new Set();
  const seen = new IntersectionObserver(entries => {
    for (const e of entries) inView[e.isIntersecting ? "add" : "delete"](e.target);
    $("bar").classList.toggle("away", inView.size > 0);
  }, { rootMargin: "0px 0px -25% 0px" });
  [$("randevu"), $("adres")].forEach(el => seen.observe(el));
}

// Sites without mileage intervals (e.g. an auto electrician) lose the odometer, not the page.
function hideToolIfEmpty() {
  const empty = !(SITE.intervals || []).length;
  document.querySelectorAll("[data-km]").forEach(el => { el.hidden = empty; });
  $("no-km").hidden = !empty;
  if (empty) $("works-title").textContent = "Yapılan işler";
  $("bakim").classList.toggle("no-tool", empty);
  document.querySelector('.top nav a[href="#bakim"]').hidden = empty;
  return empty;
}

fillTexts();
fillPhotos();
fillHighlight();
fillReviews();
fillHours();
buildFaults();
buildWorks();
hideEmptyNav();
initCarFields();
if (!hideToolIfEmpty()) { buildJobs(); initOdometer(); }
renderChoice();
initBar();
addEventListener("yt:change", () => { buildJobs(); buildWorks(); renderChoice(); });
