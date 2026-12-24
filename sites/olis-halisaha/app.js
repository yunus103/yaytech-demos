// The pitch is the timetable: every hour is a band of turf, lit when free and dark when taken.
const $ = id => document.getElementById(id);
const { esc, fmt, today, addDays, toMin, toTime, money } = YT;
const B = SITE.business;

const DAYS = 14;
const pitches = SITE.panel.resources.filter(r => r.id !== "okul");
const SQUADS = SITE.squads || [];
const MAPS = B.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery || B.name)}`;
const WORDS = { free: "boş", taken: "dolu", past: "geçti", closed: "kapalı", mine: "sizin" };

const state = { date: today(), period: null, pick: null, squad: SQUADS[Math.floor(SQUADS.length / 2)], mine: null };

const capital = s => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);
const dayLong = date => capital(fmt(date));
const dayShort = date => fmt(date, { day: "numeric", month: "short" });
const dayName = date => date === today() ? "Bugün" : date === addDays(today(), 1) ? "Yarın" : fmt(date, { weekday: "short" });
const pitchName = id => pitches.find(p => p.id === id)?.name || "";

// ---- hours and availability ----
// Unknown hours: 09:00 to 24:00, what most pitches do. legend() then says that the hour is settled with the confirmation.
const hoursOf = date => (Array.isArray(SITE.hours) ? YT.hoursFor(date) : [9, 24]);

// Price groups with from/to double as the hour groups. A group switched off in the panel takes its hours off the site.
const periods = () => YT.items().filter(it => it.from != null);
const priceGroup = time => periods().find(p => toMin(time) >= p.from * 60 && toMin(time) < p.to * 60);

const timesOf = (date, period) => {
  const open = hoursOf(date);
  if (!open || !period) return [];
  const out = [];
  for (let m = open[0] * 60; m + 60 <= open[1] * 60; m += 60) if (m >= period.from * 60 && m < period.to * 60) out.push(toTime(m));
  return out;
};

const isPast = (date, time) => date === today() && toMin(time) <= new Date().getHours() * 60 + new Date().getMinutes();
const isBlocked = date => YT.list().some(r => r.blocked && r.date <= date && (r.endDate || r.date) >= date);

const statusOf = (date, time, resource) => {
  const mine = YT.list().find(r => r.id === state.mine);
  if (mine && mine.status !== "off" && mine.date === date && mine.time === time && mine.resource === resource) return "mine";
  if (isBlocked(date)) return "closed";
  if (isPast(date, time)) return "past";
  return YT.isFree({ date, time, minutes: 60, resource }) ? "free" : "taken";
};

const freeSlots = (date, period) => timesOf(date, period).flatMap(time =>
  pitches.filter(p => statusOf(date, time, p.id) === "free").map(p => ({ date, time, resource: p.id })));
const comingDays = () => Array.from({ length: DAYS }, (_, i) => addDays(today(), i));
const nextFree = (from, count) => comingDays().filter(d => d >= from).flatMap(d => freeSlots(d, state.period)).slice(0, count);

// Late in the evening most of today's pitch would be past hours: open tomorrow then, today stays one tap away.
const firstDay = () => {
  const times = timesOf(today(), state.period);
  const ahead = times.filter(t => !isPast(today(), t)).length;
  return nextFree(ahead * 2 < times.length ? addDays(today(), 1) : today(), 1)[0]?.date || today();
};

// ---- texts ----
const perPlayer = slot => {
  const price = priceGroup(slot.time)?.price;
  return price && state.squad ? Math.ceil(price / state.squad.players) : null;
};
const slotText = s => `${dayLong(s.date)}, ${s.time}`;

const squadMessage = ({ slot, name }) => {
  const each = perPlayer(slot);
  const lines = Array.from({ length: state.squad?.players || 14 }, (_, i) => `${i + 1}. ${i ? "" : name}`.trimEnd());
  return [
    `${slotText(slot)} maç var`,
    `${B.shortName}, ${pitchName(slot.resource)}`,
    [state.squad?.name, each && `kişi başı ${money(each)}`].filter(Boolean).join(", "),
    `Konum: ${MAPS}`,
    "",
    "Gelen adını yazıp listeyi tekrar göndersin:",
    ...lines
  ].join("\n");
};

const ownerMessage = rec => [
  `Merhaba, ${slotText(rec)} için ${pitchName(rec.resource)} boşsa ayırmak istiyoruz.`,
  ...rec.summary.map(([label, value]) => `${label}: ${value}`),
  `Ad: ${rec.name}`
].join("\n");

// ---- timetable ----
const renderDays = () => {
  $("days").innerHTML = comingDays().map(date => {
    const closed = !hoursOf(date) || isBlocked(date);
    const free = closed ? 0 : freeSlots(date, state.period).length;
    const over = timesOf(date, state.period).every(t => isPast(date, t));
    const word = closed ? "kapalı" : free ? `${free} boş` : over ? "geçti" : "dolu";
    return `<button type="button" data-date="${date}" aria-pressed="${date === state.date}" ${closed ? "disabled" : ""} data-free="${free}">
      <span>${dayName(date)}</span><b>${dayShort(date)}</b><small>${word}</small></button>`;
  }).join("");
};

const renderPeriods = () => {
  const open = hoursOf(state.date);
  const list = periods().filter(p => timesOf(state.date, p).length);
  $("periods").hidden = list.length < 2;
  $("periods").innerHTML = list.map(p => {
    const from = Math.max(p.from, open[0]), to = Math.min(p.to, open[1]);
    return `<button type="button" data-period="${esc(p.id)}" aria-pressed="${p.id === state.period?.id}"><b>${esc(p.short || p.name)}</b> <span>${toTime(from * 60)} – ${toTime(to * 60)}</span></button>`;
  }).join("");
};

const isPicked = (time, resource) => state.pick?.date === state.date && state.pick.time === time && state.pick.resource === resource;

const wordOf = (status, picked) => picked ? "seçildi" : WORDS[status];
const band = (time, pitch, i) => {
  const status = statusOf(state.date, time, pitch.id);
  const picked = isPicked(time, pitch.id);
  const free = status === "free";
  const attrs = free ? `type="button" data-time="${time}" data-pitch="${esc(pitch.id)}" aria-pressed="${picked}" aria-label="${esc(pitch.name)}, ${time}, boş"` : "";
  const tag = free ? "button" : "div";
  return `<${tag} class="hour" data-status="${status}" style="--i:${i}" ${attrs}><i aria-hidden="true"></i>${free ? "" : `<b class="vh">${time}</b> `}<span>${wordOf(status, picked)}</span></${tag}>`;
};
const pitchBox = (p, times, lightUp) => `
  <div class="pitch" role="group" aria-label="${esc(p.name)}, ${dayLong(state.date)}">
    <h2>${esc(p.name)}</h2>
    <div class="turf${lightUp ? " light-up" : ""}">
      <div class="lines" aria-hidden="true"><i class="box"></i><i class="box end"></i><i class="half"></i><i class="circle"></i></div>
      ${times.map((t, i) => band(t, p, i)).join("")}
    </div>
  </div>`;
const clockBox = times => `<div class="clock" aria-hidden="true">${times.map(t =>
  `<b data-clock="${t}" class="${pitches.some(p => statusOf(state.date, t, p.id) === "free") ? "" : "none"}">${t}</b>`).join("")}</div>`;
const markClock = () => { for (const el of document.querySelectorAll("[data-clock]")) el.classList.toggle("on", state.pick?.date === state.date && state.pick.time === el.dataset.clock); };

// Two pitches share one column of hours between them; with one, three or more it stands on the left.
// lightUp: the free hours switch on one after another, only when another day or hour group is opened.
const renderPitches = (lightUp = false) => {
  const times = timesOf(state.date, state.period);
  const boxes = pitches.map(p => pitchBox(p, times, lightUp));
  boxes.splice(pitches.length === 2 ? 1 : 0, 0, clockBox(times));
  $("pitches").style.setProperty("--pitches", pitches.length);
  $("pitches").style.setProperty("--rows", times.length);
  $("pitches").classList.toggle("facing", pitches.length === 2);
  $("pitches").classList.toggle("many", pitches.length > 2);
  $("pitches").innerHTML = times.length ? boxes.join("") : "";
  markClock();
  renderFull(times);
};

// A day without a free hour points to the next one instead of leaving the visitor at a dark pitch.
const renderFull = times => {
  const box = $("full");
  const next = times.length && !freeSlots(state.date, state.period).length && !state.mine ? nextFree(state.date, 1)[0] : null;
  box.hidden = !next;
  box.innerHTML = next ? `<p>Bu aralıkta boş saat kalmadı. En yakın boş saat: ${slotText(next)}, ${esc(pitchName(next.resource))}.</p>
    <button type="button" class="btn" ${slotAttrs(next)}>Bu saate geçin</button>` : "";
};

const slotAttrs = s => `data-go="${s.date}" data-time="${s.time}" data-pitch="${esc(s.resource)}"`;

const renderLegend = () => {
  const samples = YT.list().some(r => r.sample);
  $("legend").innerHTML = [
    "Aydınlık saatler boş, karanlık saatler dolu.",
    !Array.isArray(SITE.hours) && "Kesin saat onay mesajında yazılır.",
    samples && "Önizleme: dolu görünen saatler örnektir.",
    esc(SITE.copy.hoursNote || "")
  ].filter(Boolean).map(t => `<span>${t}</span>`).join(" ");
};

// ---- request form ----
const renderSoon = () => {
  $("soon").innerHTML = nextFree(today(), 40).filter((s, i, all) => i === all.findIndex(x => x.date === s.date && x.time === s.time)).slice(0, 4)
    .map(s => `<li><button type="button" ${slotAttrs(s)}><b>${s.time}</b><span>${dayName(s.date) === "Bugün" || dayName(s.date) === "Yarın" ? dayName(s.date) : dayLong(s.date)}, ${esc(pitchName(s.resource))}</span></button></li>`).join("");
};

const renderSquads = () => {
  $("squads").innerHTML = SQUADS.map(s => `<label><input type="radio" name="squad" value="${esc(s.name)}" ${s === state.squad ? "checked" : ""}><span>${esc(s.name)}</span></label>`).join("");
  document.querySelector(".squads").hidden = SQUADS.length < 2;
};

const renderPrice = () => {
  if (!state.pick) return;
  const price = priceGroup(state.pick.time)?.price;
  const each = perPlayer(state.pick);
  $("ask-price").innerHTML = price
    ? `${each ? `<b>Kişi başı ${money(each)}</b> ` : ""}<span>Saha ücreti ${money(price)}${state.squad ? `, ${state.squad.players} kişi` : ""}</span>`
    : `<a class="link" href="${YT.wa(B.whatsapp, `Merhaba, ${slotText(state.pick)} için saha ücreti ne kadar?`)}" target="_blank" rel="noopener">Saha ücretini WhatsApp'tan sorun</a>`;
};

// Tells a weekly team at once whether the same hour is free in the next weeks.
const renderWeekly = () => {
  const box = $("weekly");
  box.hidden = !$("ask").weekly.checked || !state.pick;
  if (box.hidden) return;
  const { date, time, resource } = state.pick;
  const weeks = [7, 14, 21].map(n => addDays(date, n));
  const taken = weeks.filter(d => statusOf(d, time, resource) !== "free" || !hoursOf(d));
  const names = list => list.map(d => fmt(d, { day: "numeric", month: "long" })).join(", ");
  box.textContent = taken.length ? `${time} şu tarihlerde uygun değil: ${names(taken)}.` : `Sonraki üç hafta da ${time} boş: ${names(weeks)}.`;
};

const renderAsk = () => {
  const { pick } = state;
  $("ask-empty").hidden = Boolean(pick) || Boolean(state.mine);
  $("ask").hidden = !pick;
  $("talep").dataset.open = Boolean(pick || state.mine);
  if (!pick) return;
  $("ask-when").textContent = slotText(pick);
  $("ask-where").textContent = `${pitchName(pick.resource)}, 1 saat`;
  renderPrice();
  renderWeekly();
};

// Before a choice the message shows the next free hour, so the visitor sees a real one.
const renderSheet = () => {
  const slot = state.pick || YT.list().find(r => r.id === state.mine) || nextFree(today(), 1)[0];
  $("kadro").hidden = !slot;
  if (!slot) return;
  const each = perPlayer(slot);
  const count = state.squad?.players || 14;
  $("sheet").innerHTML = `
    <p><b>${slotText(slot)} maç var</b><br>${esc(B.shortName)}, ${esc(pitchName(slot.resource))}<br>${[state.squad?.name, each && `kişi başı ${money(each)}`].filter(Boolean).map(esc).join(", ")}</p>
    <ol style="--rows:${Math.ceil(count / 2)}">${Array.from({ length: count }, (_, i) => `<li>${i ? "" : "Siz"}</li>`).join("")}</ol>`;
};

const renderBar = () => {
  const { pick } = state;
  $("bar").dataset.picked = Boolean(pick);
  $("bar-pick").innerHTML = pick ? `<b>${dayShort(pick.date)} ${fmt(pick.date, { weekday: "short" })}, ${pick.time}</b> ${esc(pitchName(pick.resource))}` : "";
  $("bar-main").textContent = pick ? "Devam edin" : "Boş saatleri görün";
  $("bar-main").href = pick ? "#talep" : "#boslar";
  $("bar-hint").textContent = freeSlots(state.date, state.period).length ? "Boş bir saate dokunun" : "Başka bir gün seçin";
};

const render = ({ lightUp = false } = {}) => {
  renderDays();
  renderPeriods();
  renderPitches(lightUp);
  renderLegend();
  renderSoon();
  renderAsk();
  renderSheet();
  renderBar();
  renderSchoolPrice();
};

// ---- choosing ----
const showDay = (date, lightUp = true) => {
  state.date = date;
  if (!timesOf(date, state.period).length) state.period = periods().find(p => timesOf(date, p).length) || state.period;
  render({ lightUp });
};

// Only the two bands change, so the light is a transition and the keyboard focus stays where it is.
const pick = slot => {
  state.pick = slot;
  state.mine = null;
  $("sent").hidden = true;
  $("e-slot").textContent = "";
  for (const el of $("pitches").querySelectorAll("button.hour")) {
    const on = isPicked(el.dataset.time, el.dataset.pitch);
    el.setAttribute("aria-pressed", on);
    el.querySelector("span").textContent = wordOf("free", on);
  }
  markClock();
  renderAsk();
  renderSheet();
  renderBar();
};

const goTo = (el, block = "start") => el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block });

const onPlayClick = e => {
  const el = e.target.closest("button");
  if (!el) return;
  const { date, period, go, time, pitch } = el.dataset;
  if (date) showDay(date);
  else if (period) { state.period = periods().find(p => p.id === period); render({ lightUp: true }); $("periods").querySelector("[aria-pressed=true]")?.focus({ preventScroll: true }); }
  else if (go) { state.period = priceGroup(time) || state.period; showDay(go); pick({ date: go, time, resource: pitch }); $("days").querySelector("[aria-pressed=true]")?.scrollIntoView({ block: "nearest", inline: "center" }); }
  else if (time) pick(isPicked(time, pitch) ? null : { date: state.date, time, resource: pitch });
  if (date) $("days").querySelector(`[data-date="${date}"]`)?.focus({ preventScroll: true });
};

// ---- sending ----
const setError = (input, id, text) => {
  $(id).textContent = text;
  input.setAttribute("aria-invalid", Boolean(text));
  return !text;
};
const checkName = (input, id) => setError(input, id, input.value.trim().length < 3 ? "Adınızı ve soyadınızı yazın." : "");
const checkPhone = (input, id) => setError(input, id, /^905\d{9}$/.test(YT.digits(input.value)) ? "" : "05 ile başlayan 11 haneli cep numaranızı yazın.");
const focusFirstError = form => form.querySelector('[aria-invalid="true"]')?.focus();

const previewNote = `Bu bir önizleme, talebiniz işletmeye gönderilmedi.`;
const panelLink = rec => `<a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>`;

const submitMatch = e => {
  e.preventDefault();
  const form = $("ask");
  const ok = [checkName(form.name, "e-name"), checkPhone(form.phone, "e-phone")].every(Boolean);
  if (!ok) return focusFirstError(form);
  const slot = state.pick;
  if (statusOf(slot.date, slot.time, slot.resource) !== "free") { $("e-slot").textContent = "Bu saat az önce doldu. Başka bir saat seçin."; return; }
  const price = priceGroup(slot.time)?.price;
  const weekly = form.weekly.checked;
  const rec = YT.add({
    ...slot, minutes: 60, weekly, name: form.name.value.trim(), phone: form.phone.value.trim(),
    due: addDays(slot.date, priceGroup(slot.time)?.repeatDays || 14),
    summary: [state.squad && ["Kadro", state.squad.name], weekly && ["Tekrar", "Her hafta aynı saat"], price && ["Saha ücreti", money(price)]].filter(Boolean)
  });
  state.mine = rec.id;
  state.pick = null;
  render();
  showSent(rec);
};

const showSent = rec => {
  const text = squadMessage({ slot: rec, name: rec.name });
  $("sent").innerHTML = `
    <h2 tabindex="-1">${previewNote}</h2>
    <p>Gerçek sitede işletme ${slotText(rec)}, ${esc(pitchName(rec.resource))} talebini görür ve size WhatsApp'tan onay yazar.</p>
    ${panelLink(rec)}
    <a class="link" href="${YT.wa(B.whatsapp, ownerMessage(rec))}" target="_blank" rel="noopener">Talebi WhatsApp'tan gönderin</a>
    <div class="sent-squad">
      <h3>Kadroya gönderin</h3>
      <p>WhatsApp açılır, arkadaş grubunuzu seçersiniz. Mesajda bunlar yazar:</p>
      <pre>${esc(text)}</pre>
      <a class="btn line" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">Mesajı gruba gönderin</a>
    </div>`;
  $("sent").hidden = false;
  $("sent").querySelector("h2").focus({ preventScroll: true });
  goTo($("talep"));
};

// ---- football school ----
const initSchool = () => {
  const box = $("okul");
  if (!SITE.school) return;
  box.hidden = false;
  const rows = [["Yaş", SITE.school.ages], ["Günler", SITE.school.days]].filter(([, v]) => v);
  $("school-facts").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("") + `<div id="school-price" hidden><dt>Ücret</dt><dd></dd></div>`;
  $("l-date").innerHTML = comingDays().slice(1).filter(hoursOf).map(d => `<option value="${d}">${dayLong(d)}</option>`).join("");
  $("lesson").addEventListener("submit", submitLesson);
};
const renderSchoolPrice = () => {
  const row = $("school-price");
  const item = YT.items().find(i => i.id === "okul");
  if (!row) return;
  row.hidden = !item?.price;
  if (item?.price) row.querySelector("dd").textContent = `${money(item.price)}${item.unit ? `, ${item.unit}` : ""}`;
};
const submitLesson = e => {
  e.preventDefault();
  const form = $("lesson");
  const age = Number(form.age.value);
  const ok = [
    setError(form.age, "e-age", age >= 3 && age <= 18 ? "" : "Yaşı rakamla yazın."),
    checkName(form.name, "e-lname"), checkPhone(form.phone, "e-lphone")
  ].every(Boolean);
  if (!ok) return focusFirstError(form);
  const rec = YT.add({ date: form.date.value, resource: "okul", name: form.name.value.trim(), phone: form.phone.value.trim(), summary: [["Yaş", `${age} yaşında`]] });
  const text = `Merhaba, ${age} yaşındaki çocuğum için ${dayLong(rec.date)} günü futbol okulunda deneme dersi istiyorum.\nAd: ${rec.name}`;
  $("lesson-sent").innerHTML = `
    <h3 tabindex="-1">${previewNote}</h3>
    <p>Gerçek sitede işletme ${dayLong(rec.date)} için deneme dersi talebini görür ve size WhatsApp'tan yazar.</p>
    ${panelLink(rec)}
    <a class="link" href="${YT.wa(B.whatsapp, text)}" target="_blank" rel="noopener">Talebi WhatsApp'tan gönderin</a>`;
  form.hidden = true;
  $("lesson-sent").hidden = false;
  $("lesson-sent").querySelector("h3").focus({ preventScroll: true });
  goTo($("lesson-sent"), "center");
};

// ---- static parts from config ----
const fillTexts = () => {
  for (const el of document.querySelectorAll("[data-text]")) {
    const value = el.dataset.text.split(".").reduce((o, k) => o?.[k], SITE);
    el.textContent = value || "";
    if (!value) el.hidden = true;
  }
};
const fillLinks = () => {
  const set = (attr, href) => document.querySelectorAll(`[${attr}]`).forEach(a => { a.href = href; });
  set("data-tel", `tel:${B.phone.replace(/[^\d+]/g, "")}`);
  set("data-wa", YT.wa(B.whatsapp, "Merhaba, halı saha için boş saat sormak istiyorum."));
  set("data-maps", MAPS);
  if (B.instagram) { set("data-instagram", `https://instagram.com/${B.instagram}`); document.querySelector("[data-instagram]").hidden = false; }
};
const caption = image => (image.sample ? "<figcaption>Örnek görsel</figcaption>" : "");
const fillFigure = (el, image) => {
  if (!image) return el.remove();
  el.innerHTML = `<img src="${esc(image.src)}" alt="${esc(image.alt)}" width="1200" height="900" loading="lazy">${caption(image)}`;
};
const fillPage = () => {
  const { logo, hero, heroTall, match, school } = SITE.images;
  $("brand").innerHTML = logo ? `<img src="${esc(logo)}" alt="${esc(B.name)}">` : esc(B.shortName);
  $("hero").innerHTML = `<source media="(min-width: 1180px)" srcset="${esc((heroTall || hero).src)}"><img src="${esc(hero.src)}" alt="${esc(hero.alt)}" width="1600" height="900" fetchpriority="high">${hero.sample ? "<span>Örnek görsel</span>" : ""}`;
  fillFigure($("match-photo"), match);
  fillFigure($("school-photo"), school);
  $("note").hidden = !SITE.highlight;
  $("hours-text").textContent = SITE.hoursText || "";
  $("terms").innerHTML = (SITE.terms || []).map(t => `<p>${esc(t)}</p>`).join("");
  $("rating").hidden = !(B.rating && B.reviewCount);
  $("rating").querySelector("span").textContent = `Google puanı ${String(B.rating).replace(".", ",")}, ${B.reviewCount} yorum${B.ratingDate ? ` (${B.ratingDate})` : ""}`;
  $("facts").textContent = SITE.facts || "";
  const reviews = SITE.reviews || [];
  $("yorumlar").hidden = !reviews.length;
  $("reviews").innerHTML = reviews.map(r => `<blockquote><p>${esc(r.text)}</p><footer>${esc(r.who)}</footer></blockquote>`).join("");
  for (const a of document.querySelectorAll('.links a[href^="#"]')) a.hidden = document.querySelector(a.getAttribute("href")).hidden;
};

// The bar would cover the form's fields, so it leaves while the request box is on screen.
const watchBar = () => {
  const seen = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
    $("bar").classList.toggle("away", seen.size > 0);
  }, { rootMargin: "0px 0px -120px 0px" });
  observer.observe($("talep"));
  observer.observe(document.querySelector(".school-box"));
  // With the hours already on screen the button would lead nowhere: a plain sentence takes its place.
  new IntersectionObserver(([e]) => $("bar").classList.toggle("here", e.isIntersecting), { rootMargin: "0px 0px -140px 0px" }).observe($("pitches"));
};

const init = () => {
  state.period = periods()[0];
  state.date = firstDay();
  fillTexts();
  fillLinks();
  initSchool();
  fillPage();
  renderSquads();
  render({ lightUp: true });
  $("saatler").addEventListener("click", onPlayClick);
  $("ask").addEventListener("submit", submitMatch);
  $("ask").addEventListener("change", e => {
    if (e.target.name === "squad") { state.squad = SQUADS.find(s => s.name === e.target.value); renderPrice(); renderSheet(); }
    if (e.target.name === "weekly") renderWeekly();
  });
  $("ask-change").addEventListener("click", () => goTo($("days")));
  watchBar();
};

addEventListener("yt:change", () => {
  const current = state.pick && statusOf(state.pick.date, state.pick.time, state.pick.resource);
  if (current && current !== "free") state.pick = null;
  state.period = periods().find(p => p.id === state.period?.id) || periods()[0];
  render();
});

init();
