// Salon template: fills the page from SITE (config.js) and runs the booking on top of the shared store (YT).
(() => {
  const { esc, fmt, today, addDays, toMin, toTime, money } = YT;
  const B = SITE.business;
  const TEAM = SITE.team || [];
  const TONES = SITE.tones || [];
  const STEP = 30;        // minutes between offered start times
  const DAYS = 14;        // length of the day strip
  const MAX_PHOTOS = 2;
  const $ = id => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = { items: new Set(), person: "any", allItems: false, day: null, dayPicked: false, time: null, tone: null, toneService: null, photos: [], notice: "" };
  let shownTone = TONES[Math.floor(TONES.length / 2)]?.id;

  // ---- small helpers ----
  const duration = min => {
    const h = Math.floor(min / 60), m = min % 60;
    return [h && (m ? `${h} sa` : `${h} saat`), m && `${m} dk`].filter(Boolean).join(" ");
  };
  const clock = h => toTime(Math.round(h * 60)); // 9.5 -> "09:30"
  const nowMin = () => new Date().getHours() * 60 + new Date().getMinutes();
  const dayWord = d => (d === today() ? "Bugün" : d === addDays(today(), 1) ? "Yarın" : fmt(d));
  const shortDay = d => (d <= addDays(today(), 1) ? dayWord(d) : fmt(d, { day: "numeric", month: "short" }));
  const personName = id => TEAM.find(p => p.id === id)?.name || "";
  const image = (img, attrs = 'loading="lazy"') => `<img src="${esc(img.src)}" alt="${esc(img.alt)}" ${attrs}${img.focus ? ` style="object-position:${esc(img.focus)}"` : ""}>`;
  const sampleTag = img => (img.sample ? `<span class="sample">Örnek görsel</span>` : "");
  const goTo = el => el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  const setError = (id, text) => {
    $(`e-${id}`).textContent = text;
    $(`f-${id}`)?.setAttribute("aria-invalid", Boolean(text));
  };

  // Re-rendering replaces the buttons, so the one with keyboard focus is found again by its data-key.
  const paint = (el, html) => {
    const key = el.contains(document.activeElement) && document.activeElement.dataset.key;
    el.innerHTML = html;
    if (key) el.querySelector(`[data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
  };

  // ---- selection ----
  const chosen = () => YT.items().filter(it => state.items.has(it.id));
  const minutes = () => chosen().reduce((sum, it) => sum + (it.minutes || 30), 0);
  const total = () => { const list = chosen(); return list.length && list.every(it => it.price != null) ? list.reduce((s, it) => s + it.price, 0) : null; };
  const priceText = it => (it.price == null ? "" : `${money(it.price)}${it.from ? "'den" : ""}`);
  const totalText = () => (total() == null ? "" : `${money(total())}${chosen().some(it => it.from) ? "'den" : ""}`);

  // ---- availability ----
  const staffIds = (person = state.person) => (!TEAM.length ? [undefined] : person === "any" ? TEAM.map(p => p.id) : [person]);
  // YT.slots reads the whole store (photos included) for every slot, so results are kept until the store changes.
  const grids = new Map();
  const slotsFor = (date, min, resource) => {
    const key = `${date} ${min} ${resource}`;
    if (!grids.has(key)) grids.set(key, YT.slots({ date, minutes: min, step: STEP, resource }));
    return grids.get(key);
  };
  // [{ time, who }]: who lists the people free for the whole duration, empty when the time is taken.
  const timesOn = (date, min, staff) => {
    const perPerson = staff.map(resource => slotsFor(date, min, resource));
    return perPerson[0]
      .map((slot, i) => ({ time: slot.time, who: staff.filter((_, k) => perPerson[k][i].free) }))
      .filter(slot => date > today() || toMin(slot.time) > nowMin());
  };
  const firstFree = (min, staff, from = today()) => {
    for (let date = from; date < addDays(today(), DAYS); date = addDays(date, 1)) {
      const free = timesOn(date, min, staff).filter(s => s.who.length);
      if (free.length) return { date, times: free.map(s => s.time) };
    }
    return null;
  };
  // What a day tile says instead of the month when the day cannot be picked.
  const dayNote = (date, min, staff) => {
    const open = YT.hoursFor(date);
    const over = date === today() && open && nowMin() >= open[1] * 60;
    if (!open || over || staff.every(resource => YT.overlapping({ date, resource }).some(r => r.blocked && !r.time))) return "Kapalı";
    return timesOn(date, min, staff).some(s => s.who.length) ? "" : "Dolu";
  };
  const quickItem = () => YT.items().find(it => it.id === SITE.quickItem) || YT.items()[0];
  // "Fark etmez": whoever is free then and has the fewest bookings that day.
  const assign = who => {
    const load = id => YT.list().filter(r => r.resource === id && r.date === state.day && r.status !== "off").length;
    return [...who].sort((a, b) => load(a) - load(b))[0];
  };

  // ---- page content that never changes ----
  const fillPage = () => {
    for (const el of document.querySelectorAll("[data-text]")) el.textContent = el.dataset.text.split(".").reduce((o, k) => o?.[k], SITE)?.replace(" / ", "\u00a0/\u00a0") || "";

    const { logo, hero } = SITE.images;
    $("brand").innerHTML = logo ? image(logo, "") : esc(B.shortName);
    $("hero-photo").innerHTML = `<picture>${hero.wide ? `<source media="(min-width: 600px)" srcset="${esc(hero.wide)}">` : ""}${image(hero, 'fetchpriority="high"')}</picture>${sampleTag(hero)}`;

    for (const a of document.querySelectorAll(".js-call")) a.href = `tel:+${YT.digits(B.phone)}`;
    $("highlight").hidden = !SITE.highlight;

    const photos = SITE.images.photos || [];
    $("salon").hidden = !photos.length;
    $("salon").dataset.count = photos.length;
    $("salon").insertAdjacentHTML("beforeend", photos.map(p => `<figure>${image(p)}${sampleTag(p)}</figure>`).join(""));

    fillReviews();
    fillVisit();
    for (const a of document.querySelectorAll(".top nav a")) a.hidden = document.querySelector(a.hash).hidden;
  };

  const fillReviews = () => {
    const reviews = SITE.reviews || [];
    $("yorumlar").hidden = !reviews.length;
    $("rating").textContent = B.rating ? `5 üzerinden ${B.rating.toLocaleString("tr-TR")} puan${B.reviewCount ? `, ${B.reviewCount.toLocaleString("tr-TR")} yorum` : ""}` : "";
    $("reviews").innerHTML = reviews.map(r => `
      <figure><blockquote>${esc(r.text)}</blockquote>
        <figcaption>${esc(r.who)}${personName(r.person) ? `<button type="button" class="link" data-with="${esc(r.person)}">${esc(personName(r.person))} ile randevu al</button>` : ""}</figcaption></figure>`).join("");
  };

  const fillVisit = () => {
    const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery || `${B.name} ${B.address}`)}`;
    $("visit-links").innerHTML = [
      `<a class="btn btn-accent" href="${maps}" target="_blank" rel="noopener">Haritada aç</a>`,
      `<a class="btn btn-line" href="tel:+${YT.digits(B.phone)}">${esc(B.phone)}</a>`,
      B.whatsapp && `<a class="btn btn-line" href="${YT.wa(B.whatsapp, "Merhaba, ")}" target="_blank" rel="noopener">WhatsApp'tan yaz</a>`,
      B.instagram && `<a class="btn btn-line" href="https://instagram.com/${esc(B.instagram)}" target="_blank" rel="noopener">Instagram</a>`,
    ].filter(Boolean).join("");

    $("hours-box").hidden = !SITE.hours && !SITE.hoursText;
    $("open-state").textContent = SITE.hours ? openState() : SITE.hoursText;
    if (!SITE.hours) return;
    const names = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
    const now = (new Date().getDay() + 6) % 7;
    $("hours").innerHTML = SITE.hours.map((h, i) => `<div${i === now ? ' aria-current="date"' : ""}><dt>${names[i]}${i === now ? ", bugün" : ""}</dt><dd>${h ? `${clock(h[0])} – ${clock(h[1])}` : "Kapalı"}</dd></div>`).join("");
  };

  const openState = () => {
    const h = YT.hoursFor(today());
    if (h && nowMin() >= h[0] * 60 && nowMin() < h[1] * 60) return `Şu an açık, kapanış ${clock(h[1])}`;
    for (let n = 0; n <= 7; n++) {
      const next = YT.hoursFor(addDays(today(), n));
      if (next && (n || nowMin() < next[0] * 60)) return `Şu an kapalı, açılış ${n > 1 ? fmt(addDays(today(), n), { weekday: "long" }) : ["bugün", "yarın"][n]} ${clock(next[0])}`;
    }
    return "";
  };

  // ---- hero: the next free times ----
  const paintHero = () => {
    const item = quickItem();
    const next = SITE.hours && item && firstFree(item.minutes, staffIds("any"));
    const near = next && { Bugün: "bugünkü", Yarın: "yarınki" }[dayWord(next.date)];
    paint($("hero-free"), next ? `
      <p class="free-title">${esc(item.name)} için ${near ? `${near} boş saatler` : `boş saatler, ${dayWord(next.date)}`}</p>
      <div class="free">${next.times.slice(0, 5).map(t => `<button type="button" data-key="h${t}" data-quick="${t}" data-on="${next.date}">${t}</button>`).join("")}<a href="#randevu">Diğer</a></div>`
      : `<a class="btn btn-invert" href="#randevu">Randevu al</a>`);
  };

  // ---- colour chart ----
  const buildFan = () => {
    $("renkler").hidden = !TONES.length;
    if (!TONES.length) return;
    const fan = $("fan");
    fan.style.setProperty("--n", TONES.length);
    fan.innerHTML = TONES.map((t, i) => `<button type="button" class="strip" style="--i:${i}" data-tone="${esc(t.id)}">${image({ ...t.image, alt: "" })}<span>${esc(t.name)}</span></button>`).join("");
    showTone(shownTone);
    sweepFan(fan);

    if (calm) return;
    // The book opens once, when it scrolls into view.
    fan.classList.add("shut");
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { fan.classList.remove("shut"); io.disconnect(); } }, { threshold: .35 }).observe(fan);
  };

  const showTone = id => {
    shownTone = id;
    const at = TONES.findIndex(t => t.id === id);
    [...$("fan").children].forEach((el, i) => {
      el.setAttribute("aria-pressed", i === at);
      el.classList.toggle("after", i > at);
    });
    paintTonePick();
  };

  const paintTonePick = () => {
    const tone = TONES.find(t => t.id === shownTone);
    if (!tone) return;
    const added = state.tone === tone.id;
    paint($("tone-pick"), `
      <p class="tone-name" aria-live="polite">${esc(tone.name)}</p>
      <button type="button" class="btn ${added ? "btn-line" : "btn-accent"}" data-key="use-tone" data-use-tone="${esc(tone.id)}">${added ? "Randevuya eklendi, devam et" : "Bu tonla randevu al"}</button>
      ${TONES.some(t => t.image.sample) ? `<small>Örnek görseller</small>` : ""}`);
  };

  // A finger drawn sideways across the chart leafs through the tones.
  const sweepFan = fan => {
    let start = null;
    fan.addEventListener("pointerdown", e => { start = e.clientX; });
    addEventListener("pointerup", () => { start = null; });
    addEventListener("pointercancel", () => { start = null; });
    fan.addEventListener("pointermove", e => {
      if (start === null || Math.abs(e.clientX - start) < 14) return;
      const box = fan.getBoundingClientRect();
      const tone = TONES[Math.min(TONES.length - 1, Math.max(0, Math.floor((e.clientX - box.left) / box.width * TONES.length)))];
      if (tone.id !== shownTone) showTone(tone.id);
    });
  };

  // ---- price list ----
  const paintPrices = () => {
    const items = YT.items();
    const groups = [...new Set(items.map(it => it.group || ""))];
    paint($("price-list"), groups.map(g => `
      <div class="group" role="group" aria-label="${esc(g || "Hizmetler")}">${g ? `<h3>${esc(g)}</h3>` : ""}<ul>${items.filter(it => (it.group || "") === g).map(it => `
        <li><button type="button" class="svc${it.price != null ? " priced" : ""}" data-key="p${esc(it.id)}" data-item="${esc(it.id)}" aria-pressed="${state.items.has(it.id)}">
          <i class="box"></i><span class="svc-name">${esc(it.name)}</span><span class="dots"></span>
          <span class="svc-time">${duration(it.minutes)}</span>${it.price != null ? `<b class="svc-price">${priceText(it)}</b>` : ""}</button></li>`).join("")}</ul></div>`).join(""));

    const unpriced = items.filter(it => it.price == null).length;
    const ask = B.whatsapp ? `<a href="${YT.wa(B.whatsapp, "Merhaba, fiyat sormak istiyorum: ")}" target="_blank" rel="noopener">WhatsApp'tan sorabilirsiniz</a>` : "telefonla sorabilirsiniz";
    $("price-note").innerHTML = !unpriced ? "" : `${unpriced === items.length ? "Fiyatları" : "Fiyatı yazmayan hizmetleri"} ${ask}.`;

    paint($("services-total"), state.items.size ? `<p>${chosen().length} hizmet, ${duration(minutes())}${totalText() ? `<b>${totalText()}</b>` : ""}</p><a class="btn btn-accent" data-key="total" href="#step-day">Gün ve saat seç</a>` : "");
  };

  // ---- booking steps ----
  const chip = (attr, id, label, on) => `<button type="button" class="chip" data-key="${attr}${esc(id)}" data-${attr}="${esc(id)}" aria-pressed="${on}">${esc(label)}</button>`;

  // Until the visitor picks a day, the first one with room for the selected services is offered.
  const suggestDay = () => {
    if (!state.dayPicked && !state.time) state.day = firstFree(minutes() || STEP, staffIds())?.date || today();
  };

  const paintSteps = () => {
    // Services picked from the price list, a tone or the hero arrive as a short list; the full one opens on request.
    const short = state.items.size > 0 && !state.allItems;
    paint($("b-items"), (short ? chosen() : YT.items()).map(it => chip("item", it.id, it.name, state.items.has(it.id))).join("")
      + (short ? `<button type="button" class="chip" data-key="more" data-more>Başka hizmet ekle</button>` : ""));
    $("step-person").hidden = !TEAM.length;
    paint($("b-person"), [{ id: "any", name: "Fark etmez" }, ...TEAM].map(p => chip("person", p.id, p.name, state.person === p.id)).join(""));
    paint($("b-days"), Array.from({ length: DAYS }, (_, i) => addDays(today(), i)).map(d => {
      const note = dayNote(d, minutes() || STEP, staffIds());
      const label = d === today() ? "Bugün" : fmt(d, { weekday: "short" });
      return `<button type="button" class="day" data-key="d${d}" data-day="${d}" aria-pressed="${d === state.day}" aria-label="${fmt(d)}${note && `, ${note.toLocaleLowerCase("tr")}`}" ${note && "disabled"}><small>${label}</small><b>${Number(d.slice(8))}</b><small>${note || fmt(d, { month: "short" })}</small></button>`;
    }).join(""));
    paintTimes();
  };

  const PARTS = [["Öğleden önce", 0, 720], ["Öğleden sonra", 720, 1020], ["Akşam", 1020, 1440]];
  const paintTimes = () => {
    const min = minutes() || STEP;
    const slots = timesOn(state.day, min, staffIds());
    if (state.time && !slots.find(s => s.time === state.time)?.who.length) {
      state.notice = `${state.time} artık uygun değil, başka bir saat seçin.`;
      state.time = null;
    }
    const from = state.time ? toMin(state.time) : -1;
    const cell = s => {
      const at = toMin(s.time);
      const inside = from >= 0 && at > from && at < from + min;
      return `<button type="button" class="time${inside ? " inside" : ""}" data-key="t${s.time}" data-time="${s.time}" aria-pressed="${s.time === state.time}" ${s.who.length ? "" : `disabled aria-label="${s.time} dolu"`}>${s.time}</button>`;
    };
    const next = slots.some(s => s.who.length) ? null : firstFree(min, staffIds(), state.day);
    paint($("b-times"), !slots.some(s => s.who.length)
      ? `<p class="empty">${dayNote(state.day, min, staffIds()) === "Kapalı" ? "Seçtiğiniz gün kapalıyız." : `Seçtiğiniz günde ${duration(min)} sürecek bir randevu için yer yok.`}</p>${next ? `<button type="button" class="btn btn-invert" data-key="next" data-day="${next.date}">İlk boş gün: ${dayWord(next.date)}</button>` : ""}`
      : PARTS.map(([name, a, b]) => [name, slots.filter(s => toMin(s.time) >= a && toMin(s.time) < b)]).filter(([, list]) => list.length)
        .map(([name, list]) => `<div class="part" role="group" aria-label="${name}"><p>${name}</p><div class="times">${list.map(cell).join("")}</div></div>`).join(""));
    $("e-time").textContent = state.notice;
    $("samples-note").hidden = !SITE.hours || !YT.list().some(r => r.sample);
    $("hours-note").hidden = Boolean(SITE.hours);
  };

  const whenText = () => `${dayWord(state.day)} ${state.time} – ${toTime(toMin(state.time) + (minutes() || STEP))}`;
  const paintSummary = () => {
    const who = state.person !== "any" ? personName(state.person) : TEAM.length && state.time && "fark etmez";
    const sum = state.items.size && [`Toplam ${duration(minutes())}`, totalText()].filter(Boolean).join(", ");
    const tone = TONES.find(t => t.id === state.tone);
    const drop = (attr, id, label) => `<button type="button" class="drop" data-key="x${esc(id)}" data-${attr}="${esc(id)}" aria-label="${esc(label)} çıkar">×</button>`;
    paint($("summary"), `<ul>
      ${chosen().map(it => `<li><span>${esc(it.name)}</span><span>${priceText(it) || duration(it.minutes)}</span>${drop("item", it.id, it.name)}</li>`).join("") || `<li class="todo">Hizmet seçilmedi</li>`}
      ${tone ? `<li><img src="${esc(tone.image.src)}" alt=""><span>${esc(tone.name)} ton</span>${drop("drop-tone", tone.id, tone.name)}</li>` : ""}
      </ul>
      <p class="when${state.time ? "" : " todo"}">${state.time ? whenText() : "Saat seçilmedi"}</p>
      <p>${[who && `Çalışan: ${who}`, sum].filter(Boolean).map(esc).join(". ")}</p>`);

    paint($("b-photos"), state.photos.map((p, i) => `<span class="shot"><img src="${p}" alt="Eklediğiniz fotoğraf ${i + 1}">${drop("drop-photo", String(i), "Fotoğrafı")}</span>`).join("")
      + (state.photos.length < MAX_PHOTOS ? `<label class="add" data-key="add-photo"><input type="file" accept="image/*" id="f-photo" aria-labelledby="photo-label">${esc(SITE.copy.photoHint)}</label>` : ""));
  };

  // ---- fixed bar on phones: what is chosen and the next step ----
  let inBooking = false;
  const nextStep = () => {
    if (!state.items.size) return [inBooking ? "Hizmet seç" : "Randevu al", "step-items"];
    if (!state.time) return ["Saat seç", "step-day"];
    return ["Bilgileri gir", "step-contact"];
  };
  const paintBar = () => {
    const [label, target] = nextStep();
    const picked = state.items.size || state.time;
    paint($("bar"), `
      ${picked ? `<p><b>${state.time ? `${shortDay(state.day)} ${state.time}` : `${chosen().length} hizmet`}</b><span>${state.items.size ? duration(minutes()) : "hizmet seçilmedi"}${totalText() ? `, ${totalText()}` : ""}</span></p>` : ""}
      <a class="btn btn-accent" data-key="bar" href="#${target}">${label}</a>
      ${B.whatsapp ? `<a class="wa" href="${YT.wa(B.whatsapp, "Merhaba, randevu almak istiyorum. ")}" target="_blank" rel="noopener" aria-label="WhatsApp'tan yaz"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>${picked ? "" : "WhatsApp"}</a>` : ""}`);
  };
  // The form has its own button; the bar steps aside while that one is on screen, and after sending.
  const watchBar = () => {
    const seen = new Set();
    const io = new IntersectionObserver(entries => {
      for (const e of entries) seen[e.isIntersecting ? "add" : "delete"](e.target);
      $("bar").classList.toggle("away", seen.size > 0);
    });
    io.observe($("submit"));
    io.observe($("done"));
    // The middle of the screen decides whether the visitor is in the booking section.
    new IntersectionObserver(([e]) => { inBooking = e.isIntersecting; paintBar(); }, { rootMargin: "-50% 0px" }).observe($("randevu"));
  };

  const render = () => {
    suggestDay();
    paintHero();
    paintTonePick();
    paintPrices();
    paintSteps();
    paintSummary();
    paintBar();
  };

  // ---- sending ----
  const errors = () => {
    const name = $("f-name").value.trim(), phone = $("f-phone").value;
    return {
      items: state.items.size ? "" : "En az bir hizmet seçin.",
      time: state.time ? "" : "Bir saat seçin.",
      name: name.length > 1 ? "" : "Adınızı yazın.",
      phone: /^905\d{9}$/.test(YT.digits(phone)) ? "" : "Numaranızı 05xx xxx xx xx şeklinde yazın.",
    };
  };
  const send = () => {
    const found = errors();
    for (const [id, text] of Object.entries(found)) setError(id, text);
    const first = Object.keys(found).find(id => found[id]);
    if (first) {
      if ($(`f-${first}`)) $(`f-${first}`).focus();
      else goTo($(`step-${first}`));
      return;
    }
    const slot = timesOn(state.day, minutes(), staffIds()).find(s => s.time === state.time);
    const tone = TONES.find(t => t.id === state.tone);
    const rec = YT.add({
      name: $("f-name").value.trim(), phone: $("f-phone").value.trim(), note: $("f-note").value.trim(),
      date: state.day, time: state.time, minutes: minutes(), items: chosen().map(it => it.id),
      ...(TEAM.length && { resource: assign(slot.who) }),
      summary: [["Süre", duration(minutes())], tone && ["İstenen ton", tone.name], TEAM.length && state.person === "any" && ["Çalışan tercihi", "Fark etmez"]].filter(Boolean),
      photos: state.photos,
    });
    showDone(rec);
  };

  const requestText = r => [
    `Merhaba, ${fmt(r.date)} saat ${r.time} için randevu almak istiyorum.`,
    `Hizmet: ${chosen().map(it => it.name).join(", ")}`,
    state.person !== "any" && `Çalışan: ${personName(r.resource)}`,
    ...r.summary.filter(([k]) => k === "İstenen ton").map(([k, v]) => `${k}: ${v}`),
    r.note && `Not: ${r.note}`,
    `Ad: ${r.name}`,
    `Telefon: ${r.phone}`,
  ].filter(Boolean).join("\n");

  const showDone = rec => {
    const rows = [
      ["Hizmet", chosen().map(it => it.name).join(", ")],
      ...rec.summary.filter(([k]) => k !== "Çalışan tercihi"),
      rec.resource && ["Çalışan", personName(rec.resource)],
      ["Ad", rec.name],
    ].filter(Boolean);
    $("done").innerHTML = `
      <div class="slip">
        <p class="slip-date"><b>${esc(fmt(rec.date, { day: "numeric", month: "long" }))}</b><span>${esc(fmt(rec.date, { weekday: "long" }))}</span><b>${rec.time}</b></p>
        <dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      </div>
      <div class="done-text">
        <h3 tabindex="-1" id="done-title">Talep hazır, ama bu bir önizleme</h3>
        <p>Bu deneme talebi ${esc(B.name)} işletmesine gönderilmedi. Site yayına alındığında talepler işletme paneline düşer ve oradan onaylanır.</p>
        <a class="btn btn-invert" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
        ${B.whatsapp ? `<a class="btn btn-outline" href="${YT.wa(B.whatsapp, requestText(rec))}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan gönder</a>` : ""}
        <button type="button" class="link" data-again>Yeni bir randevu dene</button>
      </div>`;
    $("book").hidden = true;
    $("done").hidden = false;
    goTo($("randevu"));
    $("done-title").focus({ preventScroll: true });
  };

  const startOver = () => {
    Object.assign(state, { allItems: false, dayPicked: false, time: null, tone: null, toneService: null, photos: [], notice: "" });
    state.items.clear();
    $("book").reset();
    $("book").hidden = false;
    $("done").hidden = true;
    render();
    goTo($("randevu"));
  };

  const addPhoto = async file => {
    try {
      state.photos.push(await YT.photo(file));
      setError("photo", "");
    } catch {
      setError("photo", "Bu dosya açılamadı. JPG veya PNG bir fotoğraf seçin.");
    }
    paintSummary();
  };

  // A tone brings its own service (Platin takes twice as long as Boya) or the general one.
  // Another colour service the visitor picked stays: röfle can be done in any tone.
  const useTone = id => {
    const service = [TONES.find(t => t.id === id).item, SITE.toneItem].map(key => YT.items().find(it => it.id === key)).find(Boolean);
    state.tone = id;
    state.items.delete(state.toneService); // added for the previous tone
    if (service && service.id !== SITE.toneItem) state.items.delete(SITE.toneItem);
    if (service && !chosen().some(it => it.group === service.group)) {
      state.items.add(service.id);
      state.toneService = service.id;
    }
    render();
    goTo($("randevu"));
  };

  // ---- events ----
  const CLICK = {
    more: () => { state.allItems = true; paintSteps(); },
    item: (id, el) => { if (el.closest("#b-items")) state.allItems = true; if (!state.items.delete(id)) state.items.add(id); $("e-items").textContent = ""; state.notice = ""; render(); },
    person: id => { state.person = id; state.notice = ""; render(); },
    with: id => { state.person = id; render(); goTo($("randevu")); },
    day: d => { state.day = d; state.dayPicked = true; state.time = null; state.notice = ""; render(); },
    time: t => { state.time = t; state.notice = ""; render(); },
    quick: (t, el) => { state.items = new Set([quickItem().id]); Object.assign(state, { person: "any", day: el.dataset.on, dayPicked: true, time: t, notice: "" }); render(); goTo($("randevu")); },
    tone: id => showTone(id),
    useTone: id => useTone(id),
    dropTone: () => { state.tone = null; render(); },
    dropPhoto: i => { state.photos.splice(Number(i), 1); paintSummary(); },
    again: () => startOver(),
  };
  document.addEventListener("click", e => {
    const el = e.target.closest("button");
    for (const [key, fn] of Object.entries(CLICK)) if (el && key in el.dataset) return fn(el.dataset[key], el);
  });
  document.addEventListener("change", e => { if (e.target.id === "f-photo" && e.target.files[0]) addPhoto(e.target.files[0]); });
  for (const id of ["name", "phone"]) {
    $(`f-${id}`).addEventListener("input", () => { if ($(`e-${id}`).textContent) setError(id, errors()[id]); });
  }
  $("book").addEventListener("submit", e => { e.preventDefault(); send(); });
  addEventListener("yt:change", () => { grids.clear(); render(); });

  // ---- start ----
  buildFan();
  fillPage();
  render();
  watchBar();
})();
