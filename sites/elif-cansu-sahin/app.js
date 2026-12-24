// Beauty salon template: fills the page from SITE (config.js), lays a treatment series out on the year and books its first visit.
(() => {
  const { esc, fmt, today, addDays, toMin, money } = YT;
  const B = SITE.business, P = SITE.panel || {};
  const STEP = 30;          // minutes between offered start times
  const START_RANGE = 91;   // days ahead the first visit can be moved
  const REPEATS = 5;        // later dates suggested for treatments without a fixed series
  const ROWS = 12;          // months the calendar shows at least
  const $ = id => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = { group: "", item: "", start: "", audience: SITE.audience?.[0]?.id || "kadin", areas: new Set(), time: null, heroImages: {} };

  // ---- small helpers ----
  const pressed = on => `aria-pressed="${Boolean(on)}"`;
  const monthName = d => fmt(d, { month: "long" });
  const dayMonth = d => fmt(d, { day: "numeric", month: "long" }).replace(" ", "\u00a0");
  // "25 Aralık'ta", "6 Eylül'de": the suffix follows the month name.
  const onDay = d => `${dayMonth(d)}'${["ta", "ta", "ta", "da", "ta", "da", "da", "ta", "de", "de", "da", "ta"][Number(d.slice(5, 7)) - 1]}`;
  const duration = min => {
    const h = Math.floor(min / 60), m = min % 60;
    return [h && `${h} saat`, m && `${m} dk`].filter(Boolean).join(" ");
  };
  const every = days => (days === 7 ? "haftada bir" : days % 7 === 0 ? `${days / 7} haftada bir` : days === 30 ? "ayda bir" : `${days} günde bir`);
  const sample = img => (img.sample ? `<span class="sample">Örnek görsel</span>` : "");
  const nowMin = () => new Date().getHours() * 60 + new Date().getMinutes();
  const goTo = el => el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  // Re-rendering replaces the buttons, so the one with keyboard focus is found again by its data-key.
  const paint = (el, html) => {
    const key = el.contains(document.activeElement) && document.activeElement.dataset.key;
    el.innerHTML = html;
    if (key) el.querySelector(`[data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
  };
  const setError = (id, text) => {
    $(`err-${id}`).textContent = text;
    $(`f-${id}`)?.setAttribute("aria-invalid", Boolean(text));
  };

  // ---- treatments ----
  const treatments = () => YT.items().filter(it => !it.of);
  const groups = () => SITE.groups.filter(g => treatments().some(it => it.group === g.name));
  const inGroup = name => treatments().filter(it => it.group === name);
  const current = () => treatments().find(it => it.id === state.item) || inGroup(state.group)[0] || treatments()[0];
  const areasOf = (it, all) => YT.items().filter(a => a.of === it.id && (all || !a.for || a.for === state.audience));
  const pickedAreas = () => areasOf(current()).filter(a => state.areas.has(a.id));
  const isSeries = it => it.sessions > 1;
  const rhythm = it => (isSeries(it) ? `${it.sessions} seans, ${every(it.everyDays)}` : it.everyDays ? `Genellikle ${every(it.everyDays)}` : "Tek seferlik");
  const minutes = () => pickedAreas().reduce((sum, a) => sum + a.minutes, 0) || current().minutes || STEP;
  const price = () => {
    const list = pickedAreas().length ? pickedAreas() : [current()];
    return list.every(x => x.price != null) ? list.reduce((sum, x) => sum + x.price, 0) : null;
  };

  // ---- days ----
  const isClosed = d => !YT.hoursFor(d) || YT.list().some(r => r.blocked && !r.time && r.date <= d && (r.endDate || r.date) >= d);
  const nextOpen = d => {
    for (let i = 0; i < 21; i++) if (!isClosed(addDays(d, i))) return addDays(d, i);
    return d;
  };
  // Days the first visit can be on. Rebuilt whenever the owner changes something in the panel.
  let startDays = [];
  const readStartDays = () => {
    const lateToday = nowMin() + STEP > (YT.hoursFor(today())?.[1] ?? 0) * 60;
    startDays = Array.from({ length: START_RANGE }, (_, i) => addDays(today(), i)).filter(d => !isClosed(d) && !(d === today() && lateToday));
  };
  const nearestStart = d => startDays.reduce((best, x) => (Math.abs(YT.parse(x) - YT.parse(d)) < Math.abs(YT.parse(best) - YT.parse(d)) ? x : best));

  // Every visit is counted from the first one, so a closed day never pushes the whole series back.
  const planOf = (it, start) => {
    const count = isSeries(it) ? it.sessions : it.everyDays ? 1 + REPEATS : 1;
    return Array.from({ length: count }, (_, i) => nextOpen(addDays(start, i * (it.everyDays || 0))));
  };

  const roomOf = it => (P.resources || []).find(r => r.id === it.room)?.id;
  const slotsOn = date => YT.slots({ date, minutes: minutes(), step: STEP, resource: roomOf(current()) }).filter(s => date > today() || toMin(s.time) > nowMin());
  const firstFreeDay = from => startDays.find(d => d >= from && slotsOn(d).some(s => s.free));

  // ---- page content that never changes ----
  const fillPage = () => {
    const read = path => path.split(".").reduce((o, k) => o?.[k], SITE);
    for (const el of document.querySelectorAll("[data-text]")) el.textContent = read(el.dataset.text) || "";
    $("brand").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}" height="40">` : `<b>${esc(B.shortName)}</b>${B.kind ? `<small>${esc(B.kind)}</small>` : ""}`;
    for (const a of document.querySelectorAll(".js-call")) a.href = `tel:+${YT.digits(B.phone)}`;
    for (const a of document.querySelectorAll(".js-wa")) a.href = YT.wa(B.whatsapp, "Merhaba, ");
    $("sample-note").hidden = !P.samples?.length;
    $("hours-note").hidden = Boolean(SITE.hours);
    fillPrep();
    fillReviews();
    fillPlace();
  };

  // The owner can hide a treatment in the panel: the sections that only concern it go with it.
  const offered = id => !id || treatments().some(it => it.id === id);
  const paintSections = () => {
    $("note").hidden = !SITE.highlight || !offered(SITE.highlight.item);
    $("gelmeden").hidden = !SITE.prep?.steps?.length || !offered(SITE.prep.item);
    for (const a of document.querySelectorAll(".top nav a")) a.hidden = document.querySelector(a.hash).hidden;
  };

  const fillPrep = () => {
    const { steps = [] } = SITE.prep || {};
    $("prep").innerHTML = steps.map(s => `<li${s.visit ? ' class="visit"' : ""}><b>${esc(s.when)}</b>${s.text ? `<p>${esc(s.text)}</p>` : ""}</li>`).join("");
  };

  const mapsUrl = B.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery || `${B.name} ${B.address}`)}`;

  // Without quotes the rating is one line under the address; with quotes it stands above them.
  const fillReviews = () => {
    const reviews = SITE.reviews || [];
    $("yorumlar").hidden = !reviews.length;
    const count = B.reviewCount ? `, ${B.reviewCount.toLocaleString("tr-TR")} yorum` : "";
    const line = B.rating ? `<span>Google puanı ${B.rating.toLocaleString("tr-TR")}${count}${B.ratingDate ? ` (${esc(B.ratingDate.replaceAll(" ", "\u00a0"))})` : ""}</span> <a href="${esc(mapsUrl)}" target="_blank" rel="noopener">Google yorumlarını okuyun</a>` : "";
    document.querySelectorAll(".rating").forEach(p => { p.innerHTML = line; });
    $("rating").hidden = !line || reviews.length > 0;
    $("reviews").innerHTML = reviews.map(r => `<figure><blockquote>${esc(r.text)}</blockquote><figcaption><b>${esc(r.who)}</b>${r.about ? ` <span>${esc(r.about)}</span>` : ""}</figcaption></figure>`).join("");
  };

  const fillPlace = () => {
    const photo = SITE.images.place;
    $("place-photo").hidden = !photo;
    $("adres").classList.toggle("bare", !photo);
    if (photo) $("place-photo").innerHTML = `<img src="${esc(photo.src)}" alt="${esc(photo.alt)}" width="1600" height="900" loading="lazy">${sample(photo)}`;
    $("address").textContent = B.address.replace(" / ", "\u00a0/\u00a0");
    $("open").textContent = SITE.hoursText || "";
    $("place-links").innerHTML = [
      `<a class="btn" href="${esc(mapsUrl)}" target="_blank" rel="noopener">Yol tarifi alın</a>`,
      `<a class="btn line" href="tel:+${YT.digits(B.phone)}">${esc(B.phone)}</a>`,
      `<a class="btn line" href="${YT.wa(B.whatsapp, "Merhaba, ")}" target="_blank" rel="noopener">WhatsApp'tan yazın</a>`,
      B.instagram && `<a class="btn line" href="https://instagram.com/${esc(B.instagram)}" target="_blank" rel="noopener">Instagram</a>`,
    ].filter(Boolean).join("");
  };

  // ---- hero ----
  const paintTabs = () => {
    const html = groups().map(g => `<button type="button" data-key="g${esc(g.name)}" data-group="${esc(g.name)}" ${pressed(g.name === state.group)}>${esc(g.tab || g.name)}</button>`).join("");
    paint($("hero-tabs"), html);
    paint($("plan-tabs"), html);
  };

  // Photos other than the first are fetched when their tab is opened, so the first load stays small.
  const showHeroPhoto = () => {
    const box = $("hero-photo");
    const { image } = SITE.groups.find(g => g.name === state.group);
    if (!state.heroImages[state.group]) {
      const fig = document.createElement("figure");
      fig.innerHTML = `<picture>${image.wide ? `<source media="(min-width: 900px)" srcset="${esc(image.wide)}">` : ""}<img src="${esc(image.src)}" alt="${esc(image.alt)}" width="1200" height="900" fetchpriority="high"${image.focus ? ` style="object-position:${esc(image.focus)}"` : ""}></picture>${sample(image)}`;
      box.append(fig);
      state.heroImages[state.group] = fig;
    }
    const fig = state.heroImages[state.group];
    fig.querySelector("img").decode().catch(() => {}).then(() => {
      if (state.heroImages[state.group] !== fig) return; // another tab was opened meanwhile
      for (const f of box.children) f.toggleAttribute("data-on", f === fig);
    });
  };

  const paintHero = () => {
    const it = current();
    const plan = planOf(it, state.start);
    $("thread").classList.toggle("loose", !isSeries(it));
    $("thread").innerHTML = plan.slice(0, 6).map(d => `<b>${fmt(d, { day: "numeric", month: "short" })}</b>`).join(" ") + ` <span class="vh">takvimde görün</span>`;
    const from = onDay(state.start);
    $("hero-caption").textContent = isSeries(it) ? `${from} başlarsanız ${it.sessions} seansın tarihleri bunlar.` : it.everyDays ? `${from} gelirseniz sonraki randevular için önerdiğimiz günler bunlar.` : "";
  };

  // ---- year calendar ----
  let rows = [];            // [{ month: "2027-01", days: 31 }]
  const buildYear = () => {
    const it = current();
    const reach = planOf(it, startDays.at(-1)).at(-1);
    rows = [];
    for (let d = YT.parse(`${today().slice(0, 7)}-01`); rows.length < ROWS || YT.iso(d) <= reach; d.setMonth(d.getMonth() + 1)) {
      const iso = YT.iso(d);
      rows.push({ month: iso.slice(0, 7), days: new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), name: monthName(iso), summer: it.summer && [5, 6, 7].includes(d.getMonth()) });
    }
    $("months").innerHTML = rows.map((r, i) => `
      ${!i || r.month.slice(0, 4) === rows[i - 1].month.slice(0, 4) ? "" : `<p class="yr">${r.month.slice(0, 4)}</p>`}
      <div class="month${r.summer ? " summer" : ""}" data-month="${r.month}"><b>${r.name}</b><div class="lane"><div class="track" style="--days:${r.days};--past:${i ? 0 : (Number(today().slice(8)) - 1) / r.days}"><i class="fill"></i></div></div></div>`).join("");
    const plan = planOf(it, state.start);
    $("marks").classList.toggle("loose", !isSeries(it));
    $("marks").innerHTML = plan.map((_, i) => `<div class="mark${i ? "" : " first"}"><span></span><em></em></div>`).join("");
    $("year").classList.add("still");      // no flight from the corner on the first paint
    placeMarks(plan);
    requestAnimationFrame(() => requestAnimationFrame(() => $("year").classList.remove("still")));
  };

  // Moves marks and fills to the dates of the plan. Positions are custom properties, styles.css turns them into transforms.
  const placeMarks = plan => {
    const years = rows.map(r => Number(r.month.slice(0, 4)));
    const at = plan.map(d => ({ row: rows.findIndex(r => r.month === d.slice(0, 7)), day: Number(d.slice(8)) }));
    [...$("marks").children].forEach((el, i) => {
      const { row, day } = at[i];
      el.style.setProperty("--row", row);
      el.style.setProperty("--gaps", years[row] - years[0]);
      el.style.setProperty("--at", (day - .5) / 31);
      el.style.setProperty("--end", rows[row].days / 31);
      el.firstElementChild.textContent = `${day} ${fmt(plan[i], { weekday: "short" })}`;
      el.lastElementChild.textContent = markLabel(i, plan.length);
      el.classList.toggle("flip", day > 17);
    });
    const [first, last] = [at[0], at.at(-1)];
    document.querySelectorAll("#months .track").forEach((el, i) => {
      const inside = isSeries(current()) && i >= first.row && i <= last.row;
      el.style.setProperty("--from", !inside || i > first.row ? 0 : (first.day - 1) / rows[i].days);
      el.style.setProperty("--to", !inside ? 0 : i < last.row ? 1 : last.day / rows[i].days);
    });
  };
  const markLabel = (i, count) => (i === 0 ? (isSeries(current()) ? "ilk" : "") : i === count - 1 && isSeries(current()) ? "son seans" : i === 1 && !isSeries(current()) ? "sonraki" : "");

  // The first mark can be dragged to another day, and a tap on a month row moves it there.
  const dayAt = (x, y) => {
    const lanes = [...document.querySelectorAll("#months .lane")];
    const box = lanes.map(el => el.getBoundingClientRect());
    const row = box.reduce((best, b, i) => (Math.abs(b.top + b.height / 2 - y) < Math.abs(box[best].top + box[best].height / 2 - y) ? i : best), 0);
    const day = Math.min(rows[row].days, Math.max(1, Math.ceil((x - box[row].left) / box[row].width * 31)));
    return `${rows[row].month}-${String(day).padStart(2, "0")}`;
  };
  const initYearDrag = () => {
    const year = $("year");
    let dragging = false;
    year.addEventListener("pointerdown", e => {
      if (!e.target.closest(".mark.first")) return;
      dragging = true;
      year.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    year.addEventListener("pointermove", e => { if (dragging) setStart(nearestStart(dayAt(e.clientX, e.clientY))); });
    for (const type of ["pointerup", "pointercancel"]) year.addEventListener(type, () => setTimeout(() => { dragging = false; }));
    year.addEventListener("click", e => {
      if (dragging) return;
      const day = dayAt(e.clientX, e.clientY);
      if (day <= startDays.at(-1)) setStart(nearestStart(day));
    });
  };

  // ---- what the plan means, in words ----
  const isSummer = d => ["06", "07", "08"].includes(d.slice(5, 7));
  // Same number of lines for every start day: text that grows would push the calendar down under a dragging finger.
  const summerLines = (it, plan) => {
    const hot = plan.filter(isSummer).length;
    const good = startDays.filter(d => !planOf(it, d).some(isSummer));
    const [target, advice] = !good.length ? ["", "Tatil planınız varsa ilk görüşmede söyleyin."]
      : good.length === startDays.length ? ["", "Önümüzdeki üç ayda hangi gün başlarsanız başlayın haziran gelmeden biter."]
      : good[0] === startDays[0] ? [good.at(-1), `En geç ${onDay(good.at(-1))} başlarsanız haziran gelmeden biter.`]
      : [good[0], `${onDay(good[0])} başlarsanız hiçbir seans yaza denk gelmez.`];
    return `<p>${hot ? `${hot} seans yaz aylarına denk geliyor.` : "Yaz aylarına denk gelen seans yok."}</p>
      ${hot && target ? `<button type="button" class="link" data-key="advice" data-start="${target}">${advice}</button>` : `<p class="advice">${advice}</p>`}`;
  };
  const paintSay = plan => {
    const it = current();
    const [label, date] = isSeries(it) ? ["Son seans", plan.at(-1)] : plan[1] ? ["Sonraki randevu", plan[1]] : ["Randevu", plan[0]];
    paint($("plan-say"), `<p class="big">${label} <b>${dayMonth(date)}</b></p>
      <p>${isSeries(it) ? `${rhythm(it)}.` : `Yaklaşık ${duration(minutes())} sürer${it.everyDays ? `, genellikle ${every(it.everyDays)} yapılır. Sonraki tarihler öneridir.` : "."}`}</p>
      ${it.summer ? summerLines(it, plan) : ""}`);
  };

  // ---- planner controls ----
  const paintKinds = () => {
    const list = inGroup(state.group);
    $("plan-kinds").hidden = list.length < 2;
    paint($("plan-kinds"), list.map(it => `<button type="button" data-key="k${esc(it.id)}" data-item="${esc(it.id)}" ${pressed(it.id === current().id)}>${esc(it.name)}</button>`).join(""));
  };
  const paintRange = () => {
    const input = $("start");
    input.max = startDays.length - 1;
    input.value = startDays.indexOf(state.start);
    input.setAttribute("aria-valuetext", fmt(state.start));
    input.style.setProperty("--done", input.value / input.max);
    $("start-text").textContent = fmt(state.start);
    const firsts = startDays.filter((d, i) => !i || d.slice(0, 7) !== startDays[i - 1].slice(0, 7));
    $("range-months").innerHTML = firsts.map(d => ({ d, at: startDays.indexOf(d) / (startDays.length - 1) })).filter(({ at }, i, all) => at < .9 && (i === all.length - 1 || all[i + 1].at - at > .15))
      .map(({ d, at }) => `<span style="left:${(at * 100).toFixed(1)}%">${monthName(d)}</span>`).join("");
    for (const b of document.querySelectorAll("[data-shift]")) b.disabled = !startDays[startDays.indexOf(state.start) + Number(b.dataset.shift)];
  };

  // For visitors who waxed lately: the first day that keeps the distance asked for in SITE.prep.
  const paintWait = () => {
    const { item, wait } = SITE.prep || {};
    const day = wait && item === current().id && startDays.find(d => d >= addDays(today(), wait.days));
    const text = day && esc(wait.text).replace("{gün}", dayMonth(day));
    for (const id of ["wait-plan", "wait-book"]) paint($(id), !day ? "" : state.start < day ? `<button type="button" class="link" data-key="wait" data-start="${day}">${text}</button>` : `<p>${text}</p>`);
  };

  const setStart = d => {
    if (!d || d === state.start) return;
    state.start = d;
    state.time = null;
    paintPlan();
    paintBooking();
  };
  const paintPlan = () => {
    const plan = planOf(current(), state.start);
    placeMarks(plan);
    paintSay(plan);
    paintRange();
    paintWait();
    paintHero();
    $("dates").innerHTML = plan.map((d, i) => `<li>${isSeries(current()) ? `${i + 1}. seans` : i ? "Önerilen gün" : "Randevu"}: ${fmt(d)}</li>`).join("");
  };

  const choose = (group, item) => {
    state.group = group;
    state.item = item || inGroup(group)[0].id;
    state.time = null;
    paintAll();
  };

  // ---- booking ----
  const paintAreas = () => {
    const it = current();
    const all = areasOf(it, true);
    $("step-areas").hidden = !all.length;
    if (!all.length) return;
    const audience = SITE.audience || [];
    $("audience").hidden = audience.length < 2;
    paint($("audience"), audience.map(a => `<button type="button" data-key="u${esc(a.id)}" data-audience="${esc(a.id)}" ${pressed(a.id === state.audience)}>${esc(a.name)}</button>`).join(""));
    const list = areasOf(it);
    paint($("areas"), [...new Set(list.map(a => a.area))].map(name => `
      <div class="part" role="group" aria-label="${esc(name)}"><h4>${esc(name)}</h4><div>${list.filter(a => a.area === name).map(a => `
        <button type="button" data-key="a${esc(a.id)}" data-area="${esc(a.id)}" ${pressed(state.areas.has(a.id))}><span>${esc(a.name)}</span><small>${a.minutes} dk${a.price != null ? `, ${money(a.price)}` : ""}</small></button>`).join("")}</div></div>`).join(""));
  };

  const paintDay = () => {
    const at = startDays.indexOf(state.start);
    const near = (d, text, shift) => `<button type="button" class="step${shift > 0 ? " plus" : ""}" data-key="d${shift}" data-start="${d || ""}" ${d ? "" : "disabled"} aria-label="${text}"></button>`;
    paint($("day"), `${near(startDays[at - 1], "Önceki açık gün", -1)}<b>${fmt(state.start)}</b>${near(startDays[at + 1], "Sonraki açık gün", 1)}`);
  };

  const paintTimes = () => {
    const slots = slotsOn(state.start);
    if (state.time && !slots.find(s => s.time === state.time)?.free) {
      setError("time", `${state.time} bu süre için uygun değil, başka bir saat seçin.`);
      state.time = null;
    }
    if (slots.some(s => s.free)) {
      paint($("times"), slots.map(s => `<button type="button" data-key="t${s.time}" data-time="${s.time}" ${pressed(s.time === state.time)} ${s.free ? "" : `disabled aria-label="${s.time} dolu"`}>${s.time}${s.free ? "" : "<small>dolu</small>"}</button>`).join(""));
      return;
    }
    const next = firstFreeDay(state.start);
    paint($("times"), `<p>Bu günde ${duration(minutes())} sürecek bir seans için boş saat kalmadı.</p>${next ? `<button type="button" class="link" data-key="next" data-start="${next}">İlk boş gün: ${fmt(next)}</button>` : ""}`);
  };

  const paintChosen = () => {
    const it = current(), areas = pickedAreas(), cost = price();
    $("chosen").innerHTML = `
      <p><b>${esc(it.name)}</b>${areas.length ? `<span>${esc(areas.map(a => a.name).join(", "))}</span>` : areasOf(it).length ? "<span>Bölge seçilmedi</span>" : ""}</p>
      <p><b>${fmt(state.start)}${state.time ? `, ${state.time}` : ""}</b><span>${state.time ? "" : "Saat seçilmedi, "}yaklaşık ${duration(minutes())}</span></p>
      ${cost != null ? `<p><b>${money(cost)}</b><span>${isSeries(it) ? "seans başına" : ""}</span></p>` : ""}`;
  };

  const paintBooking = () => {
    const it = current(), warn = SITE.prep?.item === it.id && SITE.prep.warn;
    $("book-title").textContent = isSeries(it) ? "İlk seansınızı ayırtın" : "Randevunuzu ayırtın";
    $("send-warn").textContent = warn || "";
    $("send-warn").hidden = !warn;
    paintAreas();
    paintDay();
    paintTimes();
    paintChosen();
  };

  // ---- treatment list ----
  const paintList = () => {
    const dots = it => {
      const count = isSeries(it) ? it.sessions : it.everyDays ? Math.floor(364 / it.everyDays) + 1 : 1;
      const pos = i => (i * (it.everyDays || 0) / 364 * 100).toFixed(2);
      return `<span class="beat${isSeries(it) ? " series" : ""}" aria-hidden="true">${isSeries(it) ? `<i style="width:${pos(count - 1)}%"></i>` : ""}${Array.from({ length: count }, (_, i) => `<s style="left:${pos(i)}%"></s>`).join("")}</span>`;
    };
    const amount = n => money(n).replace(" ", "\u00a0");
    const lowest = it => { const list = areasOf(it, true).map(a => a.price).filter(p => p != null); return list.length ? `${amount(Math.min(...list))}'den başlayan` : ""; };
    paint($("list"), groups().map(g => `
      <div class="kind" role="group" aria-label="${esc(g.name)}">
        <figure><img src="${esc(g.image.wide || g.image.src)}" alt="" width="1200" height="900" loading="lazy"${g.image.focus ? ` style="object-position:${esc(g.image.focus)}"` : ""}>${sample(g.image)}</figure>
        <div>${inGroup(g.name).map(it => `
        <button type="button" data-key="l${esc(it.id)}" data-show="${esc(it.id)}" ${pressed(it.id === current().id)}>
          <b>${esc(it.name)}</b><span class="how">${rhythm(it)}${areasOf(it, true).length ? "" : `, ${duration(it.minutes)}`}</span>${dots(it)}<span class="cost">${it.price != null ? amount(it.price) : lowest(it)}</span>${it.info && inGroup(g.name).length === 1 ? `<span class="more">${esc(it.info)}</span>` : ""}
        </button>`).join("")}</div></div>`).join(""));
    const unpriced = treatments().filter(it => it.price == null && !lowest(it)).length;
    $("price-note").innerHTML = !unpriced ? "" : `${unpriced === treatments().length ? "Fiyatları" : "Fiyatı yazmayan işlemleri"} <a href="${YT.wa(B.whatsapp, "Merhaba, fiyat sormak istiyorum: ")}" target="_blank" rel="noopener">WhatsApp'tan sorabilirsiniz</a>.`;
  };

  // ---- sending ----
  const validPhone = v => /^905\d{9}$/.test(YT.digits(v));
  const check = ({ name, phone }) => {
    const errors = {
      areas: areasOf(current()).length && !pickedAreas().length ? "En az bir bölge seçin." : "",
      time: state.time ? "" : "Bir saat seçin.",
      name: name.trim().length > 2 ? "" : "Adınızı ve soyadınızı yazın.",
      phone: validPhone(phone) ? "" : "Cep telefonunuzu 05xx xxx xx xx şeklinde yazın.",
    };
    for (const [id, text] of Object.entries(errors)) setError(id, text);
    return Object.keys(errors).find(id => errors[id]);
  };

  const send = ({ name, phone, note }) => {
    const it = current(), plan = planOf(it, state.start), areas = pickedAreas();
    const forWhom = areas.length && SITE.audience?.length > 1 && SITE.audience.find(a => a.id === state.audience)?.name;
    return YT.add({
      name: name.trim(), phone, note: note.trim(), date: state.start, time: state.time, minutes: minutes(), resource: roomOf(it),
      items: [it.id, ...areas.map(a => a.id)],
      ...(it.everyDays && { due: plan[1] }),   // the panel's call-back list uses the planned date of the second visit
      ...(isSeries(it) && { dates: plan }),    // the panel's "Plan" row, moved along when the owner changes the first date
      summary: [
        isSeries(it) && ["Seans", `1. seans (toplam ${it.sessions})`],
        forWhom && ["Kimin için", forWhom],
        ["Süre", `yaklaşık ${duration(minutes())}`],
        price() != null && ["Ücret", money(price()) + (isSeries(it) ? ", seans başına" : "")],
      ].filter(Boolean),
    });
  };

  const showSent = rec => {
    const it = current(), plan = planOf(it, rec.date), areas = pickedAreas().map(a => a.name).join(", ");
    const text = [
      `Merhaba, ${it.name} için randevu almak istiyorum.`, areas && `Bölgeler: ${areas}`,
      `${isSeries(it) ? "İlk seans" : "Gün"}: ${fmt(rec.date)}, ${rec.time}`, `Ad: ${rec.name}`, rec.note && `Not: ${rec.note}`,
    ].filter(Boolean).join("\n");
    $("sent").innerHTML = `
      <p class="warn">Bu sayfa bir önizleme. Talep işletmeye gönderilmedi, yalnızca bu cihazdaki panele yazıldı.</p>
      <p class="big">${esc(it.name)}<br>${fmt(rec.date)}, ${rec.time}</p>
      ${areas ? `<p>${esc(areas)}, yaklaşık ${duration(rec.minutes)}</p>` : ""}
      ${isSeries(it) ? `<p>Planlanan sonraki seanslar: ${plan.slice(1).map(dayMonth).join(", ")}.</p>` : ""}
      <div class="sent-links">
        <a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
        <a class="btn line" href="${YT.wa(B.whatsapp, text)}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan yazın</a>
      </div>
      <button type="button" class="link" data-again>Yeni bir randevu seçin</button>`;
    $("sent").hidden = false;
    $("book-title").textContent = "Talebiniz hazır";
    goTo($("randevu"));
    $("sent").focus({ preventScroll: true });
  };

  // ---- phone bar ----
  // Over the calendar the bar leads to the booking; inside the booking form it would only cover fields.
  const seen = { takvim: false, randevu: false };
  const paintBar = () => {
    $("bar").classList.toggle("away", seen.randevu);
    $("takvim").classList.toggle("live", seen.takvim);
    $("bar-main").textContent = seen.takvim ? $("to-book").textContent : "Seans günlerinizi görün";
    $("bar-main").hash = seen.takvim ? "#randevu" : "#takvim";
  };
  const initBar = () => {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) seen[e.target.id] = e.isIntersecting;
      paintBar();
    }, { rootMargin: "-35% 0px -35% 0px" });
    for (const id of Object.keys(seen)) io.observe($(id));
  };

  // ---- events ----
  const paintAll = () => {
    paintSections();
    paintTabs();
    showHeroPhoto();
    paintKinds();
    buildYear();
    paintPlan();
    paintBooking();
    paintList();
    $("to-book").textContent = isSeries(current()) ? "İlk seansı ayırtın" : "Randevu saati seçin";
    $("plan-info").textContent = current().info || "";
    paintBar();
  };

  const CLICK = {
    group: v => choose(v),
    item: v => choose(state.group, v),
    show: v => { choose(treatments().find(it => it.id === v).group, v); goTo($("takvim")); },
    start: v => { setError("time", ""); setStart(v); },
    shift: v => setStart(startDays[startDays.indexOf(state.start) + Number(v)]),
    audience: v => {
      state.audience = v;
      const valid = new Set(areasOf(current()).map(a => a.id));
      state.areas = new Set([...state.areas].filter(id => valid.has(id)));
      paintBooking();
    },
    area: v => {
      // "Tüm bacak" already contains "Yarım bacak": the last choice replaces the other one, so nothing is counted twice.
      const partsOf = id => YT.items().find(it => it.id === id)?.parts || [];
      if (!state.areas.delete(v)) state.areas = new Set([...state.areas].filter(id => !partsOf(v).includes(id) && !partsOf(id).includes(v)).concat(v));
      setError("areas", "");
      paintBooking();
    },
    time: v => { state.time = v; setError("time", ""); paintTimes(); paintChosen(); },
    again: () => { state.time = null; $("sent").hidden = true; $("form").hidden = false; paintAll(); goTo($("randevu")); },
  };
  document.addEventListener("click", e => {
    const el = e.target.closest("button");
    for (const [key, fn] of Object.entries(CLICK)) if (el && key in el.dataset) return fn(el.dataset[key]);
  });
  $("start").addEventListener("input", e => setStart(startDays[e.target.value]));
  $("form").addEventListener("input", e => { if (["name", "phone"].includes(e.target.name) && $(`err-${e.target.name}`).textContent) setError(e.target.name, ""); });
  $("form").addEventListener("submit", e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const wrong = check(data);
    if (wrong) {
      const field = $(`f-${wrong}`);
      if (field) field.focus();
      else goTo($(`step-${wrong}`));
      return;
    }
    $("form").hidden = true;                // before the store changes: the repaint would drop the hour that was just taken
    showSent(send(data));
  });
  addEventListener("yt:change", () => {
    readStartDays();
    if (!startDays.includes(state.start)) state.start = nearestStart(state.start);
    if (!groups().some(g => g.name === state.group)) state.group = groups()[0].name;
    if ($("form").hidden) return;            // the visitor is reading the success view
    paintAll();
  });

  fillPage();
  readStartDays();
  state.group = groups()[0].name;
  state.item = inGroup(state.group)[0].id;
  state.start = startDays.find(d => d > today()) || startDays[0];
  paintAll();
  initYearDrag();
  initBar();
})();
