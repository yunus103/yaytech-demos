// Page logic: the week program with its two questions, the trial lesson sheet, and the sections filled from config.js.
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const { esc, fmt, today, addDays } = YT;
const B = SITE.business;
const DAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
const DAY_NAMES = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
const WEEKS_AHEAD = 5;
const PHONE_DAYS = 2;   // days shown on a phone before anything is chosen

const state = { group: "", branch: "", wholeWeek: false, sheet: null };

// ---- text helpers ----
const lower = s => s === s.toLocaleUpperCase("tr") ? s : s.toLocaleLowerCase("tr");   // MMA keeps its capitals
const cap = s => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);
const list = words => words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} ve ${words.at(-1)}`;
const dayMonth = date => fmt(date, { day: "numeric", month: "long" });
const weekday = date => fmt(date, { weekday: "long" });
const near = date => date === today() ? "bugün" : date === addDays(today(), 1) ? "yarın" : "";
const dateText = date => [near(date), `${dayMonth(date)} ${weekday(date)}`].filter(Boolean).join(", ");

// ---- program ----
const branchOf = id => SITE.branches.find(b => b.id === id);
const groupOf = id => SITE.groups.find(g => g.id === id);
const classes = () => YT.items();   // groups of students the owner has not switched off
const agesOf = cls => cls.groups.map(id => groupOf(id).name).join(", ");
const className = cls => `${branchOf(cls.branch).name}, ${agesOf(cls)}`;
const dayIndex = date => (YT.parse(date).getDay() + 6) % 7;
const isOpen = n => !Array.isArray(SITE.hours) || SITE.hours[n] !== null;

// One row per weekly lesson of a class: { cls, day: 0-6, time }.
const lessonsOf = cls => cls.when
  .flatMap(w => DAYS.map((name, day) => ({ cls, day, time: w.time, on: w.days.includes(name) && isOpen(day) })))
  .filter(l => l.on);

const hasStarted = (date, time) => {
  const now = new Date();
  return date === today() && YT.toMin(time) <= now.getHours() * 60 + now.getMinutes();
};
const placesLeft = ({ cls, date, time }) => {
  const slot = { date, time, minutes: cls.minutes, resource: cls.id };
  return YT.isFree(slot) ? Math.max(1, cls.places - YT.overlapping(slot).length) : 0;
};
// Dated lessons of a class for the next weeks, earliest first. Lessons that already started are left out.
const upcoming = cls => {
  const lessons = lessonsOf(cls), out = [];
  for (let i = 0; i < WEEKS_AHEAD * 7; i++) {
    const date = addDays(today(), i);
    for (const l of lessons) if (l.day === dayIndex(date) && !hasStarted(date, l.time)) out.push({ ...l, date, left: placesLeft({ ...l, date }) });
  }
  return out.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
};
const firstFree = list => list.flatMap(upcoming).filter(l => l.left).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];

const chosen = () => Boolean(state.group || state.branch);
const fits = cls => (!state.group || cls.groups.includes(state.group)) && (!state.branch || cls.branch === state.branch);
const fitting = () => classes().filter(fits);

// "Pazartesi, Çarşamba ve Cuma 17:00"
const weekText = cls => cls.when
  .map(w => [DAY_NAMES.filter((_, n) => w.days.includes(DAYS[n]) && isOpen(n)), w.time])
  .filter(([days]) => days.length).map(([days, time]) => `${list(days)} ${time}`).join(", ");

// ---- questions ----
const option = (name, value, label, { checked, disabled, small = "", type = "radio" } = {}) => `
  <label class="opt"><input type="${type}" name="${name}" value="${esc(value)}" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""}>
    <span><b>${esc(label)}</b>${small ? `<small>${esc(small)}</small>` : ""}</span></label>`;

const taught = (group, branch) => classes().some(c => (!group || c.groups.includes(group)) && (!branch || c.branch === branch));
const singleBranch = () => SITE.branches.filter(b => taught("", b.id)).length < 2;
function renderQuestions() {
  $("#group-opts").innerHTML = SITE.groups.filter(g => taught(g.id)).map(g => option("group", g.id, g.name, { checked: state.group === g.id })).join("");
  const branches = SITE.branches.filter(b => taught("", b.id));
  $(".ask-branch").hidden = branches.length < 2;
  $("#branch-opts").innerHTML = branches.map(b => option("branch", b.id, b.name, { checked: state.branch === b.id, disabled: !taught(state.group, b.id) })).join("")
    + option("branch", "", "Fark etmez", { checked: !state.branch });
}

function renderAnswer() {
  const fit = fitting(), first = firstFree(fit);
  // With several groups left, name what the visitor has not chosen yet.
  const which = first && fit.length > 1 ? `, ${lower(state.branch ? agesOf(first.cls) : branchOf(first.cls.branch).name)}` : "";
  const firstText = first ? `İlk boş yer ${dayMonth(first.date)} ${weekday(first.date)} ${first.time}${which}` : "Önümüzdeki haftalarda boş deneme yeri yok";
  $("#answer").innerHTML = !chosen()
    ? `${SITE.sampleProgram ? "" : `Haftada ${classes().flatMap(lessonsOf).length} ders var. `}${singleBranch() ? "Yaşı" : "Yaşı ve branşı"} seçin, size uyan dersler öne çıksın.`
    : `<b>${fit.length === 1 ? `${esc(className(fit[0]))}: ${esc(weekText(fit[0]))}` : `Size uyan ${fit.length} grup var`}</b> <span class="first">${esc(firstText)}</span>`;
  // On a phone the bar says it: the answer itself can lie below the first screen.
  $("#bar-answer").hidden = !chosen();
  $("#bar-answer").textContent = firstText;
  const label = chosen() && first ? fit.length === 1 ? "Bu derse yer ayırın" : "İlk derse yer ayırın" : "";
  $("#answer-go").hidden = !label;
  $("#answer-go").textContent = label;
  $("#bar-go").textContent = label || "Deneme dersi seçin";
}

const bookFirst = () => {
  const first = chosen() && firstFree(fitting());
  if (first) return openSheet(first);
  $("#secim").scrollIntoView({ block: "start" });
};

// ---- week ----
// The next seven days as columns: a weekday moves to next week once all of its lessons have started.
const weekColumns = () => DAYS.map((_, day) => {
  const lessons = classes().flatMap(lessonsOf).filter(l => l.day === day).sort((a, b) => a.time.localeCompare(b.time));
  let date = addDays(today(), (day - dayIndex(today()) + 7) % 7);
  if (lessons.length && lessons.every(l => hasStarted(date, l.time))) date = addDays(date, 7);
  return { date, lessons };
}).filter(c => c.lessons.length).sort((a, b) => a.date.localeCompare(b.date));

// A lesson that is full or over this week offers its next free date on the same weekday.
const nextOn = (lesson, date) => {
  for (let i = 0; i < WEEKS_AHEAD; i++) {
    const on = addDays(date, i * 7), left = hasStarted(on, lesson.time) ? 0 : placesLeft({ ...lesson, date: on });
    if (left) return { date: on, left };
  }
  return null;
};

const tile = (lesson, date) => {
  const { cls, time } = lesson, next = nextOn(lesson, date);
  const full = next?.date !== date;
  const status = !full ? `${next.left} yer` : `${hasStarted(date, time) ? "Başladı" : "Dolu"}${next ? `<small>${esc(dayMonth(next.date))}: ${next.left} yer</small>` : ""}`;
  const fit = chosen() && fits(cls);
  return `<li class="${fit ? "fit" : chosen() ? "back" : ""} ${full ? "full" : ""}"><button type="button" class="tile" data-lesson="${cls.id}|${(next || {}).date || ""}|${time}" ${next ? "" : "disabled"}>
    <time>${time}</time>
    <span class="tile-what"><b>${esc(branchOf(cls.branch).name)}</b> <span>${esc(agesOf(cls))}</span></span>
    <span class="tile-left">${status}</span></button></li>`;
};

function renderWeek() {
  const columns = weekColumns(), most = Math.max(0, ...columns.map(c => c.lessons.length));
  const shown = c => !chosen() || c.lessons.some(l => fits(l.cls));
  $("#week").style.setProperty("--days", columns.length);
  $("#week").innerHTML = columns.map(({ date, lessons }, i) => `
    <section class="day ${shown({ lessons }) ? "" : "none"} ${!chosen() && !state.wholeWeek && i >= PHONE_DAYS ? "later" : ""}" style="--i:${i}">
      <h3>${esc(weekday(date))} <small>${esc([near(date), dayMonth(date)].filter(Boolean).join(", "))}</small></h3>
      <ul>${lessons.map(l => tile(l, date)).join("")}${`<li class="bare" aria-hidden="true"></li>`.repeat(most - lessons.length)}</ul>
    </section>`).join("");
  $("#more").hidden = chosen() || state.wholeWeek || columns.length <= PHONE_DAYS;
  $("#clear").hidden = !chosen();
  const samples = YT.list().some(r => r.sample);
  $("#preview-note").hidden = !samples && !SITE.sampleProgram;
  $("#preview-note").innerHTML = SITE.sampleProgram ? "<b>Örnek program.</b> Saatler ve boş yerler temsilidir." : "Dolu görünen dersler örnektir.";
}

function renderProgram() {
  renderAnswer();
  renderWeek();
}

const choose = changes => {
  Object.assign(state, changes);
  // A branch without a lesson for this age would leave the page empty.
  if (state.branch && !fitting().length) state.branch = "";
  renderQuestions();
  renderProgram();
};

// ---- booking sheet ----
const sheet = $("#sheet");

function openSheet({ cls, date, time }) {
  const group = cls.groups.includes(state.group) ? state.group : cls.groups.length === 1 ? cls.groups[0] : "";
  state.sheet = { cls, date, time, group, sent: null };
  drawSheet();
  sheet.showModal();
  $("#sheet-title").focus();
  sheet.scrollTop = 0;
}

const dateOptions = () => {
  const { cls, date, time } = state.sheet, all = upcoming(cls);
  const picked = all.find(l => l.date === date && l.time === time);
  const rows = all.slice(0, 4);
  if (picked && !rows.includes(picked)) rows.splice(3, 1, picked);
  return rows.map(l => option("lesson", `${l.date}|${l.time}`, dayMonth(l.date), {
    small: `${DAYS[l.day]} ${l.time}, ${l.left ? `${l.left} yer` : "dolu"}`, checked: l === picked && l.left > 0, disabled: !l.left,
  })).join("");
};

const ages = group => Array.from({ length: group.to - group.from + 1 }, (_, i) => group.from + i);

function drawSheet() {
  const { cls, group, sent } = state.sheet;
  if (sent) return drawSent(sent);
  const who = groupOf(group);
  sheet.innerHTML = `
    <button type="button" class="close" data-close aria-label="Kapatın">×</button>
    <h2 id="sheet-title" tabindex="-1">${esc(className(cls))}</h2>
    <p class="sheet-week">${esc(weekText(cls))}${cls.minutes ? `, ${cls.minutes} dakika` : ""}${cls.price != null ? `<br>Aylık ücret ${esc(YT.money(cls.price))}` : ""}</p>
    <form id="book" novalidate>
      <fieldset><legend>Hangi gün deneyeceksiniz?</legend><div class="opts two" id="date-opts">${dateOptions()}</div><p class="err" id="e-lesson" role="alert"></p></fieldset>
      ${cls.groups.length > 1 ? `<fieldset><legend>Kim için?</legend><div class="opts two">${cls.groups.map(id => option("who", id, groupOf(id).name, { checked: id === group })).join("")}</div><p class="err" id="e-who" role="alert"></p></fieldset>` : ""}
      <div id="age-field">${ageField(who)}</div>
      <div class="field"><label for="f-name" id="l-name">${nameLabel(who)}</label><input id="f-name" name="name" autocomplete="name" aria-describedby="e-name"><p class="err" id="e-name" role="alert"></p></div>
      <div class="field"><label for="f-phone">Cep telefonunuz</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xx xxx xx xx" aria-describedby="e-phone"><p class="err" id="e-phone" role="alert"></p></div>
      <div class="sheet-end"><p id="picked" aria-live="polite"></p><button class="btn">Deneme dersi isteyin</button></div>
      <p class="note">Ön kayıttır, ödeme alınmaz. Yeriniz onay mesajıyla kesinleşir.</p>
    </form>`;
  drawPicked();
}

const nameLabel = who => who?.child ? "Veli adı soyadı" : "Adınız soyadınız";
const ageField = who => !who?.child ? "" : `
  <fieldset><legend>Çocuğunuz kaç yaşında?</legend><div class="opts ages">${ages(who).map(n => option("age", n, String(n))).join("")}</div><p class="err" id="e-age" role="alert"></p></fieldset>`;

const drawPicked = () => {
  const { cls, date, time } = state.sheet;
  $("#picked").innerHTML = date ? `<b>${esc(dayMonth(date))} ${esc(weekday(date))} ${time}</b> ${esc(className(cls))}` : "Bir gün seçin";
};

const ageOf = rec => rec.summary.find(([k]) => k === "Yaş")?.[1];
const waText = rec => [
  `Merhaba, ${dayMonth(rec.date)} ${weekday(rec.date)} saat ${rec.time} için deneme dersi istiyorum.`,
  `Ders: ${className(SITE.items.find(c => c.id === rec.resource))}`,
  ageOf(rec) ? `Çocuğum ${ageOf(rec)}.` : "Kendim için.",
  `Ad soyad: ${rec.name}`,
].join("\n");

function drawSent(rec) {
  const cls = SITE.items.find(c => c.id === rec.resource);
  const rows = [["Ders", className(cls)], ["Gün", `${dayMonth(rec.date)} ${weekday(rec.date)}, ${rec.time}`], ...(ageOf(rec) ? [["Çocuğunuz", ageOf(rec)]] : []), ["Ad soyad", rec.name], ["Telefon", rec.phone]];
  sheet.innerHTML = `
    <button type="button" class="close" data-close aria-label="Kapatın">×</button>
    <h2 id="sheet-title" tabindex="-1">Deneme dersi talebiniz hazır</h2>
    <p class="preview-only">Bu site bir önizleme. Talep işletmeye gönderilmedi, yalnızca bu cihazda duruyor.</p>
    <dl class="sent">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
    ${YT.digits(B.whatsapp) ? `<a class="btn line" href="${YT.wa(B.whatsapp, waText(rec))}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan yazın</a>` : ""}
    <button type="button" class="link" data-close>Programa dönün</button>`;
  sheet.scrollTop = 0;
  $("#sheet-title").focus();
}

// ---- validation and submit ----
const CHECKS = {
  lesson: f => f.lesson ? "" : "Bir gün seçin.",
  who: f => f.who ? "" : "Dersin kim için olduğunu seçin.",
  age: f => f.age ? "" : "Çocuğunuzun yaşını seçin.",
  name: f => f.name.trim().length >= 3 ? "" : "Adınızı ve soyadınızı yazın.",
  phone: f => /^905\d{9}$/.test(YT.digits(f.phone)) ? "" : "Cep telefonunu 05 ile başlayan 11 hane olarak yazın.",
};
const values = () => Object.fromEntries(new FormData($("#book")));
const showError = (key, text) => {
  const el = $(`#e-${key}`);
  if (el) el.textContent = text;
  for (const input of sheet.querySelectorAll(`[name="${key}"]`)) input.toggleAttribute("aria-invalid", Boolean(text));
};

function submit() {
  const f = values(), { cls } = state.sheet;
  const bad = Object.keys(CHECKS).filter(key => {
    const text = $(`#e-${key}`) ? CHECKS[key](f) : "";
    showError(key, text);
    return text;
  });
  if (bad.length) return sheet.querySelector(`[name="${bad[0]}"]:not(:disabled)`)?.focus();
  const [date, time] = f.lesson.split("|");
  if (!placesLeft({ cls, date, time })) {
    $("#date-opts").innerHTML = dateOptions();
    return showError("lesson", "Bu ders az önce doldu. Başka bir gün seçin.");
  }
  const child = groupOf(state.sheet.group)?.child;
  state.sheet.sent = YT.add({
    name: f.name.trim(), phone: f.phone.trim(), date, time, minutes: cls.minutes, resource: cls.id,
    summary: child ? [["Kim için", "Çocuğu"], ["Yaş", `${f.age} yaşında`]] : [["Kim için", "Kendisi"]],
  });
  drawSheet();
}

function onSheetInput(e) {
  const { name, value } = e.target;
  if (name === "lesson") {
    [state.sheet.date, state.sheet.time] = value.split("|");
    drawPicked();
  }
  if (name === "who") {
    state.sheet.group = value;
    $("#age-field").innerHTML = ageField(groupOf(value));
    $("#l-name").textContent = nameLabel(groupOf(value));
  }
  if (name in CHECKS && $(`#e-${name}`)?.textContent) showError(name, CHECKS[name](values()));
}

// ---- sections from config ----
const read = path => path.split(".").reduce((o, k) => o?.[k], SITE);
const photo = (image, sizes = "") => image ? `<img src="${esc(image.src)}" alt="${esc(image.alt)}" ${sizes} loading="lazy" decoding="async">${image.sample ? "<figcaption>Örnek görsel</figcaption>" : ""}` : "";
const showSection = (id, visible) => {
  $(`#${id}`).hidden = !visible;
  for (const a of $$(`a[href="#${id}"]`)) a.hidden = !visible;
};

function fillContact() {
  for (const el of $$("[data-text]")) el.textContent = read(el.dataset.text) ?? "";
  const maps = B.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`;
  $("#contact-title").textContent = SITE.hoursText ? "Telefon ve saatler" : "Telefon";
  // "12:00 – 22:30" never breaks inside.
  $("#hours").textContent = (SITE.hoursText || "").replace(/ – /g, "\u00a0–\u00a0");
  // Every part between commas stays together, so a street name is not cut in two.
  $("#address").innerHTML = B.address.split(", ").map((part, i, all) => `<span>${esc(part)}${i < all.length - 1 ? "," : ""}</span>`).join(" ");
  const links = {
    "[data-tel]": `tel:${B.phone.replace(/[^\d+]/g, "")}`,
    "[data-maps]": maps,
    "[data-wa]": YT.digits(B.whatsapp) && YT.wa(B.whatsapp, "Merhaba, dersler hakkında bilgi almak istiyorum."),
    "[data-instagram]": B.instagram && `https://www.instagram.com/${B.instagram}`,
  };
  for (const [selector, href] of Object.entries(links)) for (const a of $$(selector)) href ? a.href = href : a.remove();
  $("#brand").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.shortName)}">` : esc(B.shortName);
  $("#rating").hidden = !B.rating || !B.reviewCount;
  if (B.rating) $("#rating").innerHTML = `Google puanı ${B.rating.toLocaleString("tr-TR")}, ${B.reviewCount} yorum${B.ratingDate ? ` (${esc(B.ratingDate)})` : ""}. <a href="${esc(maps)}" target="_blank" rel="noopener">Google yorumlarını okuyun</a>`;
}

function fillHero() {
  const { hero, heroTall = hero } = SITE.images;
  const wide = matchMedia("(min-width: 900px)");
  $("#hero-photo").innerHTML = `<picture><source media="(min-width: 900px)" srcset="${esc(hero.src)}"><img src="${esc(heroTall.src)}" alt="${esc(hero.alt)}" fetchpriority="high"></picture>`;
  const fit = () => {
    const image = wide.matches ? hero : heroTall;
    $("#hero").classList.toggle("on-wall", Boolean(image.wall));
    $("#hero").classList.toggle("sample", Boolean(image.sample));
  };
  wide.addEventListener("change", fit);
  fit();
}

const hasFee = cls => cls.price != null;
// The ages in one line, or one line per group as soon as one of them has a fee.
const agesAndFees = branch => {
  const groups = classes().filter(c => c.branch === branch.id);
  if (!groups.some(hasFee)) return esc(cap(list(SITE.groups.filter(g => taught(g.id, branch.id)).map(g => lower(g.name)))));
  return groups.map(c => esc(`${agesOf(c)}${hasFee(c) ? `: aylık ${YT.money(c.price)}` : ""}`)).join("<br>");
};

function renderBranches() {
  const rows = SITE.branches.filter(b => taught("", b.id));
  $("#title").textContent = SITE.copy.hero.title.replace("{branslar}", list(rows.map(b => lower(b.name).replace(/ /g, "\u00a0"))) || "spor dersleri");
  $("#branch-list").innerHTML = rows.map(b => `
    <li><h3>${esc(b.name)}</h3>
      <div class="branch-text"><p>${esc(b.text)}</p>${b.coach ? `<p>Antrenör: ${esc(b.coach)}</p>` : ""}<p class="for">${agesAndFees(b)}</p></div>
      <button type="button" class="btn line" data-show="${esc(b.id)}" aria-label="${esc(b.name)} derslerini görün">Dersleri görün</button></li>`).join("");
  $("#price-note").hidden = classes().every(hasFee) || !YT.digits(B.whatsapp);
  $("#price-note").innerHTML = `${classes().some(hasFee) ? "Ücreti yazmayan gruplar" : "Aylık ücretler"} için <a href="${YT.wa(B.whatsapp, `Merhaba, aylık ücretleri öğrenmek istiyorum. ${singleBranch() ? "Yaş" : "Branş ve yaş"}: `)}" target="_blank" rel="noopener">WhatsApp'tan yazın</a>.`;
  const { kids } = SITE;
  showSection("cocuklar", kids && SITE.groups.some(g => g.child && taught(g.id, kids.branch)));
  $("#kids-go").textContent = kids ? `${branchOf(kids.branch)?.name} derslerini görün` : "";
}

function fillSections() {
  const { highlight, kids, faq = [], reviews = [], images } = SITE;
  $("#fact").hidden = !highlight;
  $("#kids-photo").innerHTML = photo(images.kids);
  $("#branches-photo").innerHTML = photo(images.branches);
  $("#place-photo").innerHTML = photo(images.place);
  $("#belts").hidden = !kids?.belts?.length;
  $("#belt-list").innerHTML = (kids?.belts || []).map(b => `<li><span>${esc(b.name)}</span><i style="--a:${esc(b.colors[0])};--b:${esc(b.colors[1] || b.colors[0])}"></i></li>`).join("");
  $("#faq-list").innerHTML = faq.map(f => `<div><dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd></div>`).join("");
  showSection("sorular", faq.length);
  $("#review-list").innerHTML = reviews.map(r => `<li><blockquote>${esc(r.text)}</blockquote><cite>${esc(r.who)}</cite></li>`).join("");
  showSection("yorumlar", reviews.length);
}

const showBranch = id => {
  choose({ branch: id, group: "" });
  $("#secim").scrollIntoView({ block: "start" });
};

// ---- events ----
$("#secim").addEventListener("change", e => {
  const { name, value } = e.target;
  choose({ [name]: value });
  $(`#secim [name="${name}"][value="${CSS.escape(state[name])}"]`)?.focus();
});
$("#secim").addEventListener("submit", e => e.preventDefault());
$("#answer-go").addEventListener("click", bookFirst);
$("#bar-go").addEventListener("click", bookFirst);
$("#clear").addEventListener("click", () => choose({ group: "", branch: "", wholeWeek: true }));
$("#more").addEventListener("click", () => { state.wholeWeek = true; renderWeek(); });
$("#kids-go").addEventListener("click", () => showBranch(SITE.kids.branch));
$("#week").addEventListener("click", e => {
  const button = e.target.closest("[data-lesson]");
  if (!button) return;
  const [id, date, time] = button.dataset.lesson.split("|");
  openSheet({ cls: classes().find(c => c.id === id), date, time });
});
$("#branch-list").addEventListener("click", e => {
  const button = e.target.closest("[data-show]");
  if (button) showBranch(button.dataset.show);
});
sheet.addEventListener("click", e => { if (e.target === sheet || e.target.closest("[data-close]")) sheet.close(); });
sheet.addEventListener("submit", e => { e.preventDefault(); submit(); });
sheet.addEventListener("input", onSheetInput);

// The owner changed fees, groups or bookings in the panel (another tab).
addEventListener("yt:change", () => {
  if (chosen() && !fitting().length) Object.assign(state, { group: "", branch: "" });
  renderQuestions();
  renderProgram();
  renderBranches();
  if (sheet.open && !state.sheet.sent && $("#date-opts")) $("#date-opts").innerHTML = dateOptions();
});

fillContact();
fillHero();
fillSections();
renderQuestions();
renderProgram();
renderBranches();
