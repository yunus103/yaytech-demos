(() => {
  const { esc, fmt, today, addDays, money, toMin, toTime } = YT;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const get = path => path.split(".").reduce((o, k) => o?.[k], SITE);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const business = SITE.business;
  const places = SITE.places?.length ? SITE.places : [{ id: "ofis", name: "Ofis" }];
  const dialog = $("#dates");
  const hasWa = !!YT.digits(business.whatsapp);

  // ---- Turkish dates ----
  const MONTHS_FROM = ["Ocak'tan", "Şubat'tan", "Mart'tan", "Nisan'dan", "Mayıs'tan", "Haziran'dan", "Temmuz'dan", "Ağustos'tan", "Eylül'den", "Ekim'den", "Kasım'dan", "Aralık'tan"];
  const dayMonth = day => fmt(day, { day: "numeric", month: "long" });
  const fromDay = day => `${YT.parse(day).getDate()} ${MONTHS_FROM[YT.parse(day).getMonth()]}`;
  const weekday = day => fmt(day, { weekday: "long" });
  const rangeText = (a, b) => a === b ? dayMonth(a) : `${a.slice(0, 7) === b.slice(0, 7) ? YT.parse(a).getDate() : dayMonth(a)} – ${dayMonth(b)}`;
  const daysBetween = (a, b) => Math.round((YT.parse(b) - YT.parse(a)) / 864e5);

  // ---- office days and hours ----
  // A day the owner closes in the panel only stops pick-up and return; a rental may run across it, like a Sunday.
  const blockedDay = day => YT.list().some(r => r.blocked && r.date <= day && (r.endDate || r.date) >= day);
  const timesFor = day => {
    const open = YT.hoursFor(day);
    if (!open || blockedDay(day)) return [];
    const now = new Date();
    const first = day === today() ? now.getHours() * 60 + now.getMinutes() + 30 : 0;
    const out = [];
    for (let m = open[0] * 60; m <= Math.min(open[1] * 60, 1410); m += 30) if (m >= first) out.push(toTime(m));
    return out;
  };
  const canPick = day => day >= today() && timesFor(day).length > 0;
  const nextOpen = (day, step = 1) => {
    for (let i = 0; i < 60; i++, day = addDays(day, step)) if (canPick(day)) return day;
    return null;
  };
  const closedWeekdays = Array.isArray(SITE.hours)
    ? ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"].filter((_, i) => !SITE.hours[i]) : [];

  // ---- state ----
  const monday = day => addDays(day, -((YT.parse(day).getDay() + 6) % 7));
  const start = nextOpen(addDays(today(), 1));
  const state = {
    start, end: nextOpen(addDays(start, 3)), from: "10:00", to: "10:00",
    pick: null,                   // which end the next tap sets; null = a tap starts a new range
    view: monday(today()),        // first day shown in the calendar
    notice: "", place: places[0].id, car: null, carNotice: "", done: null,
    atFleet: false,               // the visitor has scrolled to the cars or past them
  };
  const fixTimes = () => {
    for (const [day, key] of [["start", "from"], ["end", "to"]]) {
      const times = state[day] ? timesFor(state[day]) : [];
      if (times.length && !times.includes(state[key])) state[key] = times.find(t => t >= state[key]) || times.at(-1);
    }
  };
  fixTimes();

  // A rental day is 24 hours from pick-up; returning later than the pick-up hour adds one.
  const isLate = () => toMin(state.to) > toMin(state.from);
  const rentalDays = () => Math.max(1, daysBetween(state.start, state.end) + (isLate() ? 1 : 0));
  const addedDay = () => isLate() && state.end > state.start;
  const lengthText = () => `${rentalDays()} gün${addedDay() ? " (dönüş saati alıştan geç olduğu için)" : ""}`;

  // ---- cars ----
  const isBusy = (id, date, endDate) => YT.overlapping({ resource: id, date, endDate }).some(r => !r.blocked);
  const shiftedTo = day => ({ start: day, end: nextOpen(addDays(day, daysBetween(state.start, state.end))) });
  const nextFree = id => {
    for (let i = 1; i <= 120; i++) {
      const day = addDays(state.start, i);
      if (!canPick(day)) continue;
      const trip = shiftedTo(day);
      if (trip.end && !isBusy(id, trip.start, trip.end)) return day;
    }
    return null;
  };
  const cars = () => YT.items().map(car => ({ ...car, busy: isBusy(car.id, state.start, state.end) }));
  const total = car => car.price ? car.price * rentalDays() : null;
  const specs = car => [car.gear, car.fuel?.toLocaleLowerCase("tr"), car.seats && `${car.seats} kişi`, car.bags && `${car.bags} bavul`].filter(Boolean).join(", ");
  const photo = (image, extra = "") => `<img src="${esc(image.src)}" alt="${esc(image.alt)}" width="1200" height="800" ${extra}>`;
  const askPrice = car => {
    const text = `Merhaba, araç kiralamak istiyorum, fiyatı öğrenebilir miyim?\nAraç: ${car.name}\nAlış: ${tripText("start")}\nDönüş: ${tripText("end")}`;
    return hasWa ? `<a class="ask" href="${esc(YT.wa(business.whatsapp, text))}" target="_blank" rel="noopener" data-yt-action="whatsapp">Fiyat için sorun<span class="sr">: ${esc(car.name)}</span></a>` : `<a class="ask" href="tel:+${YT.digits(business.phone)}">Fiyat için arayın</a>`;
  };
  const caption = image => image.sample ? `<small class="sample">Örnek görsel</small>` : "";

  // Re-rendering replaces the focused control; put focus back on its twin.
  const keepFocus = render => {
    const el = document.activeElement;
    const key = el && ["day", "pick", "time", "move", "step", "select", "shift", "open"].find(k => k in el.dataset);
    const root = el?.closest("[data-picker], .car, #datebar, #chosen");
    render();
    if (key && !el.isConnected) $(`[data-${key}="${el.dataset[key]}"]`, root)?.focus({ preventScroll: true });
  };

  // ---- calendar ----
  const chevron = d => `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3"/></svg>`;
  const LEFT = chevron("M15 5l-7 7 7 7"), RIGHT = chevron("M9 5l7 7-7 7");
  const WEEKS = 5;

  const endCell = (day, key, label) => `
    <div class="end" data-active="${state.pick === day}">
      <button type="button" class="end-day" data-pick="${day}">
        <span>${label}</span><b>${state[day] ? dayMonth(state[day]) : "Gün seçin"}</b><small>${state[day] ? weekday(state[day]) : "&nbsp;"}</small>
      </button>
      <label><span class="sr">${label} saati</span><select data-time="${key}" ${state[day] ? "" : "disabled"}>${(state[day] ? timesFor(state[day]) : []).map(t => `<option ${t === state[key] ? "selected" : ""}>${t}</option>`).join("")}</select></label>
    </div>`;

  const dayCell = (day, tabStop) => {
    const n = YT.parse(day).getDate();
    const past = day < today();
    const open = canPick(day);
    const mark = n === 1 ? fmt(day, { month: "short" }) : day === today() ? "bugün" : "";
    return `<button type="button" data-day="${day}" class="${n <= 7 ? "new-month" : ""} ${n === 1 ? "first" : ""} ${open ? "" : "shut"}" ${past ? "disabled" : ""} ${open ? "" : 'aria-disabled="true"'} tabindex="${day === tabStop ? 0 : -1}" aria-label="${fmt(day)}${open || past ? "" : ", kapalı"}">${n}${mark ? `<i>${mark}</i>` : ""}</button>`;
  };

  const viewTitle = () => {
    const last = addDays(state.view, WEEKS * 7 - 1);
    const first = state.view < today() ? today() : state.view;
    const month = (day, year) => fmt(day, { month: "long", ...(year && { year: "numeric" }) });
    return first.slice(0, 7) === last.slice(0, 7) ? month(last, true) : `${month(first, first.slice(0, 4) !== last.slice(0, 4))} – ${month(last, true)}`;
  };

  const resultText = () => {
    if (state.pick === "end") return "Şimdi dönüş gününü seçin.";
    if (state.pick === "start") return "Alış gününü seçin.";
    const free = cars().filter(c => !c.busy).length;
    return `${rentalDays()} gün için ${free ? `${free} araç boş` : "boş araç yok"}.${addedDay() ? " Dönüş saati alıştan geç, bir gün eklendi." : ""}`;
  };
  const hint = () => state.notice || `${resultText()}${closedWeekdays.length && !addedDay() ? ` ${closedWeekdays.join(" ve ")} kapalı.` : ""}`;

  // One day of the grid is in the tab order; arrow keys reach the others.
  const tabStopDay = () => state.start >= state.view && state.start < addDays(state.view, WEEKS * 7) ? state.start : nextOpen(state.view < today() ? today() : state.view);

  const pickerHTML = () => `
    <div class="ends">${endCell("start", "from", "Alış")}${endCell("end", "to", "Dönüş")}</div>
    <div class="cal-head">
      <button type="button" data-move="-1" aria-label="Önceki haftalar" ${state.view <= today() ? "disabled" : ""}>${LEFT}</button>
      <b aria-live="polite">${viewTitle()}</b>
      <button type="button" data-move="1" aria-label="Sonraki haftalar" ${daysBetween(today(), state.view) > 300 ? "disabled" : ""}>${RIGHT}</button>
    </div>
    <div class="cal" role="group" aria-label="Takvim">
      ${["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map(d => `<span aria-hidden="true">${d}</span>`).join("")}
      ${Array.from({ length: WEEKS * 7 }, (_, i) => dayCell(addDays(state.view, i), tabStopDay())).join("")}
    </div>
    <p class="hint" role="status">${hint()}</p>`;
  const placeSelect = () => places.length < 2 ? "" : `
    <label class="place-pick">Teslim yeri<select data-place>${places.map(p => `<option value="${esc(p.id)}" ${p.id === state.place ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label>`;

  const paintRange = hover => {
    const end = state.end || (hover > state.start ? hover : state.start);
    for (const el of $$("[data-day]")) {
      const day = el.dataset.day;
      el.classList.toggle("in", !!state.start && day > state.start && day < end);
      el.classList.toggle("from", day === state.start);
      el.classList.toggle("to", day === end && !!state.start);
      el.toggleAttribute("data-soft", !state.end && day === end && day !== state.start);
      if (day === state.start || day === state.end) el.setAttribute("aria-pressed", "true");
      else el.removeAttribute("aria-pressed");
    }
  };
  const renderPickers = () => {
    for (const el of $$("[data-picker]")) {
      el.innerHTML = pickerHTML() + placeSelect() + (el.dataset.picker === "sheet" ? `<button type="button" class="btn invert" data-close>Tamam</button>` : "");
    }
    paintRange();
  };

  const pickDay = day => {
    if (!canPick(day)) {
      state.notice = `${dayMonth(day)} ${weekday(day)} kapalı. Alış ve dönüş için başka bir gün seçin.`;
      return render();
    }
    state.notice = "";
    if (state.pick === "end" && day >= state.start) { state.end = day; state.pick = null; }
    else if (state.pick === "start" && state.end && day <= state.end) { state.start = day; state.pick = null; }
    else { state.start = day; state.end = null; state.pick = "end"; }
    render();
  };

  // ---- fleet ----
  const priceHTML = car => car.price ? `<p class="price">${rentalDays()} gün × ${money(car.price)}<b>${money(total(car))}</b></p>` : askPrice(car);
  const carInfo = car => {
    const next = car.busy && nextFree(car.id);
    return `
      <h3>${esc(car.name)}</h3>
      <p class="specs">${esc(specs(car))}</p>
      ${car.busy ? `
        <p class="taken"><span class="tag">Dolu</span>${next ? `${fromDay(next)} itibaren boş` : ""}</p>
        ${next ? `<button type="button" class="btn line small" data-shift="${next}">Alışı ${dayMonth(next)} yapın</button>` : ""}`
      : `${priceHTML(car)}<button type="button" class="btn" data-select="${esc(car.id)}" aria-pressed="${state.car === car.id}">${state.car === car.id ? "Seçildi, bilgileri girin" : "Bu aracı seçin"}</button>`}`;
  };
  const carNodes = new Map();
  const carNode = car => {
    if (!carNodes.has(car.id)) {
      const li = document.createElement("li");
      li.className = "car";
      li.dataset.id = car.id;
      li.innerHTML = `<figure class="car-photo">${photo(car.image, 'loading="lazy"')}${caption(car.image)}</figure><div class="car-info"></div>`;
      carNodes.set(car.id, li);
    }
    return carNodes.get(car.id);
  };

  // FLIP: measure, reorder, then play the difference with transforms. The photo also changes size between free and taken.
  const measure = li => ({ row: li.getBoundingClientRect(), img: $(".car-photo", li).getBoundingClientRect() });
  const play = (li, before) => {
    const after = measure(li);
    const dy = before.row.top - after.row.top;
    const scale = before.img.width / after.img.width;
    if (Math.abs(dy) < 1 && Math.abs(scale - 1) < .01) return;
    const timing = { duration: 560, easing: "cubic-bezier(.22,.8,.24,1)" };
    const z = dy > 0 ? 2 : 1;
    li.animate([{ transform: `translateY(${dy}px)`, zIndex: z }, { transform: "none", zIndex: z }], timing);
    const dx = (before.img.left - before.row.left) - (after.img.left - after.row.left);
    const diy = (before.img.top - before.row.top) - (after.img.top - after.row.top);
    $(".car-photo", li).animate([{ transform: `translate(${dx}px,${diy}px) scale(${scale})` }, { transform: "none" }], timing);
    $(".car-info", li).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, delay: 120, fill: "backwards" });
  };
  const renderFleet = () => {
    if (!state.end || dialog.open) return;
    const list = $("#cars");
    const all = cars();
    const sorted = [...all.filter(c => !c.busy), ...all.filter(c => c.busy)];
    const before = new Map([...list.children].map(li => [li, measure(li)]));
    for (const li of list.children) if (!all.some(c => c.id === li.dataset.id)) li.remove();
    sorted.forEach((car, i) => {
      const li = carNode(car);
      li.classList.toggle("busy", car.busy);
      $(".car-info", li).innerHTML = carInfo(car);
      if (list.children[i] !== li) list.insertBefore(li, list.children[i] || null);
    });
    if (!calm.matches) for (const [li, rects] of before) if (li.isConnected) play(li, rects);
    renderFleetHead(all);
  };
  const renderFleetHead = all => {
    const free = all.filter(c => !c.busy).length;
    $("#fleet-title").textContent = free ? `${free} araç boş${free < all.length ? `, ${all.length - free} araç dolu` : ""}` : "Bu tarihlerde boş araç yok";
    const noPrice = all.every(c => !c.price);
    const sampleDays = YT.list().some(r => r.sample);
    const samples = SITE.sampleFleet ? `Araç listesi${sampleDays ? " ve dolu günler" : ""}` : sampleDays ? "Dolu günler" : "";
    $("#fleet-note").innerHTML = samples && `${samples} örnektir${noPrice ? `, günlük fiyatları işletme <a href="panel" data-yt-action="panel">kendi panelinden</a> girer` : ""}.`;
  };
  const tripText = day => `${dayMonth(state[day])} ${weekday(state[day])} ${state[day === "start" ? "from" : "to"]}`;

  const renderDatebar = () => {
    const days = state.end ? rentalDays() : 0;
    const free = state.end ? cars().filter(c => !c.busy).length : 0;
    $("#datebar").innerHTML = `
      <button type="button" class="datebar-range" data-open="dates"><span class="sr">Tarihi değiştirin: </span><b>${state.end ? rangeText(state.start, state.end) : "Tarih seçin"}</b><small>${free ? `${free} araç boş` : "Boş araç yok"}</small></button>
      <button type="button" class="step" data-step="-1" aria-label="Bir gün kısaltın" ${days <= 1 || state.end === state.start ? "disabled" : ""}>−</button>
      <span class="days">${days} gün${state.end && addedDay() ? "<small>geç dönüş</small>" : ""}</span>
      <button type="button" class="step" data-step="1" aria-label="Bir gün uzatın">+</button>`;
  };

  // ---- booking ----
  const place = () => places.find(p => p.id === state.place);
  const row = (label, value) => `<div><dt>${label}</dt><dd>${value}</dd></div>`;
  const renderBooking = () => {
    if (state.done || !state.end) return;
    const all = cars();
    if (state.car && !all.some(c => c.id === state.car && !c.busy)) {
      state.car = null;
      state.carNotice = "Seçtiğiniz araç bu tarihlerde dolu. Boş araçlardan birini seçin.";
    }
    const car = all.find(c => c.id === state.car);
    $("#chosen").innerHTML = `
      ${car ? `<figure class="car-photo">${photo(car.image)}${caption(car.image)}</figure>` : ""}
      <div class="field">
        <label for="car">Araç</label>
        <select id="car" data-car aria-describedby="car-error">
          <option value="">Araç seçin</option>
          ${all.map(c => `<option value="${esc(c.id)}" ${c.id === state.car ? "selected" : ""} ${c.busy ? "disabled" : ""}>${esc(c.name)}${c.busy ? " (bu tarihlerde dolu)" : ""}</option>`).join("")}
        </select>
        <p class="error" id="car-error" role="alert">${state.carNotice}</p>
      </div>
      <dl>
        ${row("Alış", tripText("start"))}${row("Dönüş", tripText("end"))}
        ${row("Teslim yeri", esc(place().name))}
        ${row("Süre", lengthText())}
        ${car ? row("Tutar", car.price ? `<b>${money(total(car))}</b> <small>(${rentalDays()} gün × ${money(car.price)})</small>` : askPrice(car)) : ""}
      </dl>
      <button type="button" class="btn line small" data-open="dates">Tarihi değiştirin</button>`;
    $("#address-field").hidden = !place().ask;
    $("#address-label").textContent = place().ask || "";
  };
  const selectCar = id => { state.car = id || null; state.carNotice = ""; state.done = null; showForm(); render(); };

  const { minAge, licenceYears, deposit, km, card } = SITE.terms || {};
  const ruleQuestion = [minAge && `${minAge} yaşını doldurdum`, licenceYears && `ehliyetim en az ${licenceYears} yıllık`].filter(Boolean).join(", ");
  const renderRules = () => {
    const rules = [
      minAge && ["Sürücü yaşı", `En az ${minAge}`], licenceYears && ["Ehliyet", `En az ${licenceYears} yıllık`],
      deposit && ["Depozito", deposit], km && ["Kilometre", km], card && ["Ödeme", card],
    ].filter(Boolean);
    const { handover } = SITE.images;
    $("#rules-info").innerHTML = `
      ${handover ? `<figure class="handover">${photo(handover, 'loading="lazy"')}${caption(handover)}</figure>` : ""}
      <div>${SITE.bring?.length ? `<h3>Teslim alırken yanınızda olsun</h3><ul class="bring">${SITE.bring.map(b => `<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5.5 5.5L20 6.5" fill="none" stroke="currentColor" stroke-width="4"/></svg>${esc(b)}</li>`).join("")}</ul>` : ""}
      ${rules.length ? `<h3>Kiralama şartları</h3><dl>${rules.map(([k, v]) => row(k, esc(v))).join("")}</dl>` : ""}</div>`;
    $("#rules-info").hidden = !SITE.bring?.length && !rules.length;
    $("#rules-field").hidden = !ruleQuestion;
    $("#rules-text").textContent = `${ruleQuestion}.`;
  };

  const FIELDS = {
    car: () => state.car ? "" : state.carNotice || "Önce bir araç seçin.",
    name: v => v.trim().length > 1 ? "" : "Adınızı ve soyadınızı yazın.",
    phone: v => /^905\d{9}$/.test(YT.digits(v)) ? "" : "05 ile başlayan 11 haneli cep numaranızı yazın.",
    address: v => !place().ask || v.trim().length > 5 ? "" : "Aracın teslim edileceği adresi yazın.",
    rules: () => !ruleQuestion || $("#rules").checked ? "" : "Devam etmek için bu kutuyu işaretleyin.",
  };
  const check = id => {
    const el = $(`#${id}`), message = FIELDS[id](el.value);
    $(`#${id}-error`).textContent = message;
    el.setAttribute("aria-invalid", !!message);
    return !message;
  };

  const requestText = rec => [
    "Merhaba, araç kiralamak istiyorum.",
    ...[["Araç", rec.carName], ...rec.rows, ["Ad soyad", rec.name], ["Telefon", rec.phone], rec.note && ["Not", rec.note]].filter(Boolean).map(([k, v]) => `${k}: ${v}`),
  ].join("\n");

  const submit = form => {
    const bad = Object.keys(FIELDS).filter(id => !check(id));
    if (bad.length) return $(`#${bad[0]}`).focus();
    const car = cars().find(c => c.id === state.car);
    const rest = [
      ["Teslim yeri", place().name],
      place().ask && [place().ask, form.address.value.trim()], ruleQuestion && ["Sürücü onayı", ruleQuestion], car.price && ["Tutar", money(total(car))],
    ].filter(Boolean);
    // The panel already shows the dates and the car, so the record adds only the rest.
    const summary = [["Süre", lengthText()], ["Alış saati", state.from], ["Dönüş saati", state.to], ...rest];
    const rows = [["Alış", tripText("start")], ["Dönüş", tripText("end")], ["Süre", lengthText()], ...rest];
    // No time field: the store would then treat the rental as a one hour slot instead of a date range.
    const booking = { name: form.name.value.trim(), phone: form.phone.value.trim(), note: form.note.value.trim(), date: state.start, endDate: state.end, resource: car.id, summary };
    state.car = null;
    const rec = YT.add(booking);
    state.done = { ...rec, rows, carName: car.name, image: car.image };
    form.reset();
    showDone();
  };
  const showForm = () => { $("#booking-title").textContent = "Rezervasyon talebi"; $("#driver").hidden = false; $("#done").hidden = true; };
  const showDone = () => {
    const rec = state.done;
    $("#booking-title").textContent = "Rezervasyon talebiniz hazır";
    $("#driver").hidden = true;
    $("#chosen").innerHTML = `<figure class="car-photo">${photo(rec.image)}${caption(rec.image)}</figure><h3>${esc(rec.carName)}</h3><dl>${rec.rows.map(([k, v]) => row(esc(k), esc(v))).join("")}</dl>`;
    $("#done").innerHTML = `
      <p>Bu site bir önizleme olduğu için talep işletmeye gitmedi. Site yayına alındığında talepler işletme paneline düşer.</p>
      <a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">Talebi işletme panelinde görün</a>
      ${hasWa ? `<a class="btn line" href="${esc(YT.wa(business.whatsapp, requestText(rec)))}" target="_blank" rel="noopener">Talebi WhatsApp'tan gönderin</a>` : ""}
      <button type="button" class="link" data-again>Yeni talep oluşturun</button>`;
    $("#done").hidden = false;
    $("#done").focus({ preventScroll: true });
    $("#rezervasyon").scrollIntoView();
  };

  // ---- contact and static content ----
  const renderContactLinks = () => {
    const when = state.end ? `${tripText("start")} ile ${tripText("end")} arasında araç kiralamak istiyorum.` : "araç kiralamak istiyorum.";
    for (const a of $$(".js-wa")) a.href = YT.wa(business.whatsapp, `Merhaba, ${when}`);
  };
  const renderMonthly = () => {
    $("#monthly-link").href = YT.wa(business.whatsapp, `Merhaba, ${$("#monthly-length").value} süreyle araç kiralamak istiyorum. Araç: ${$("#monthly-car").value}. Fiyat alabilir miyim?`);
  };
  const renderBar = () => {
    const free = state.end ? cars().filter(c => !c.busy).length : 0;
    const main = $("#bar-main");
    const [label, target] = !state.end ? ["Dönüş gününü seçin", "tarih"]
      : state.car || state.atFleet ? ["Rezervasyon yapın", "rezervasyon"]
      : [free ? `${free} boş aracı görün` : "Araçları görün", "araclar"];
    main.textContent = label;
    main.href = `#${target}`;
  };
  const hoursRow = (open, i) => {
    const label = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"][i];
    const now = i === (new Date().getDay() + 6) % 7;
    return `<div ${now ? 'aria-current="date"' : ""}><dt>${label}${now ? ", bugün" : ""}</dt><dd>${!open ? "Kapalı" : open[1] - open[0] >= 24 ? "24 saat açık" : `${toTime(open[0] * 60)} – ${toTime(open[1] * 60)}`}</dd></div>`;
  };
  const fillStatic = () => {
    for (const el of $$("[data-text]")) el.textContent = (get(el.dataset.text) || "").replaceAll(" / ", "\u00a0/ ");
    for (const el of $$("[data-if]")) el.hidden = !get(el.dataset.if);
    for (const el of $$("[data-wa]")) el.hidden = !hasWa;
    for (const a of $$(".js-call")) a.href = `tel:+${YT.digits(business.phone)}`;
    for (const a of $$(".js-map")) a.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapsQuery)}`;
    const { logo, hero } = SITE.images;
    $("#brand").innerHTML = logo ? `<img src="${esc(logo)}" alt="${esc(business.name)}">` : esc(business.shortName || business.name);
    $("#hero").classList.toggle("scrim", !!hero.scrim);
    $("#hero-photo").innerHTML = `<picture>${hero.mobile ? `<source media="(max-width: 999px)" srcset="${esc(hero.mobile)}">` : ""}<img src="${esc(hero.src)}" alt="${esc(hero.alt)}" fetchpriority="high"></picture>${caption(hero)}`;
    $("#instagram").textContent = `Instagram: ${business.instagram}`;
    $("#instagram").href = `https://www.instagram.com/${encodeURIComponent(business.instagram)}/`;
    $("#hours").innerHTML = Array.isArray(SITE.hours) ? `<h2>Çalışma saatleri</h2><dl>${SITE.hours.map(hoursRow).join("")}</dl>` : SITE.hoursText ? `<h2>Çalışma saatleri</h2><p>${esc(SITE.hoursText)}</p>` : "";
    $("#hours").hidden = !$("#hours").innerHTML;
    $("#monthly").hidden = !SITE.monthly || !hasWa;
    const reviews = SITE.reviews || [];
    $("#rating").textContent = business.rating && business.reviewCount ? `${business.reviewCount} yorumda ortalama ${business.rating.toLocaleString("tr-TR")} puan.` : "";
    $("#quotes").innerHTML = reviews.map(r => `<blockquote><p>${esc(r.text)}</p><cite>${esc(r.who)}</cite></blockquote>`).join("");
    $("#monthly-car").innerHTML = `<option>Fark etmez</option>${YT.items().map(c => `<option>${esc(c.name)}</option>`).join("")}`;
    renderMonthly();
    renderRules();
  };

  const render = () => keepFocus(() => {
    fixTimes();
    renderPickers();
    renderDatebar();
    renderFleet();
    renderBooking();
    renderContactLinks();
    renderBar();
  });

  // ---- events ----
  const CLICK = {
    day: pickDay,
    pick: v => { state.pick = v === "end" && !state.start ? "start" : v; state.notice = ""; render(); },
    move: v => { state.view = addDays(state.view, Number(v) * 28); if (state.view < monday(today())) state.view = monday(today()); render(); },
    step: v => {
      const end = nextOpen(addDays(state.end, Number(v)), Number(v));
      if (end && end >= state.start) { state.end = end; state.notice = ""; render(); }
    },
    shift: (v, el) => {
      const li = el.closest(".car");
      Object.assign(state, shiftedTo(v), { view: monday(v), pick: null, notice: "" });
      render();
      // offsetTop ignores the running reorder animation, getBoundingClientRect would not.
      scrollTo({ top: li.offsetTop + li.offsetParent.offsetTop - 90 });
    },
    select: v => { selectCar(v); $("#rezervasyon").scrollIntoView(); },
    open: () => { dialog.showModal(); render(); },
    close: () => dialog.close(),
    again: () => { state.done = null; showForm(); render(); $("#araclar").scrollIntoView(); },
  };
  document.addEventListener("click", e => {
    if (e.target === dialog) return dialog.close();
    const el = e.target.closest("button");
    for (const [key, fn] of Object.entries(CLICK)) if (el && key in el.dataset) return fn(el.dataset[key], el);
  });
  document.addEventListener("change", e => {
    const { time, car, place: placeEl } = e.target.dataset;
    if (time) { state[time] = e.target.value; state.notice = ""; render(); }
    if (placeEl !== undefined) { state.place = e.target.value; render(); }
    if (car !== undefined) selectCar(e.target.value);
    if (e.target.id in FIELDS && e.target.getAttribute("aria-invalid") === "true") check(e.target.id);
  });
  document.addEventListener("mouseover", e => {
    const day = e.target.closest("[data-day]")?.dataset.day;
    if (state.pick === "end" && !state.end) paintRange(day);
  });
  // Arrow keys move through the calendar grid.
  document.addEventListener("keydown", e => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    const day = e.target.dataset?.day;
    if (!step || !day) return;
    e.preventDefault();
    $(`[data-day="${addDays(day, step)}"]:not(:disabled)`, e.target.closest("[data-picker]"))?.focus();
  });
  $("#driver").addEventListener("submit", e => { e.preventDefault(); submit(e.target); });
  $("#monthly").addEventListener("change", renderMonthly);
  // Dates chosen in the sheet reach the list when it closes, so the reorder is seen.
  dialog.addEventListener("close", () => {
    if (!state.end) { state.end = nextOpen(addDays(state.start, 1)); state.pick = null; }
    render();
  });
  // The request form has its own button; the bottom bar would only cover it.
  new IntersectionObserver(([entry]) => $("#bar").classList.toggle("away", entry.isIntersecting), { rootMargin: "-40% 0px -20% 0px" }).observe($("#rezervasyon"));
  new IntersectionObserver(([entry]) => { state.atFleet = entry.isIntersecting || entry.boundingClientRect.top < 0; renderBar(); }, { rootMargin: "0px 0px -40% 0px" }).observe($("#araclar"));
  addEventListener("yt:change", render);

  fillStatic();
  render();
})();
