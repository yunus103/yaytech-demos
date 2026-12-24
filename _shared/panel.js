// Owner panel, rendered into <div id="panel"> of a template's panel.html. Needs config.js and booking.js.
// SITE.panel (see _shared/README.md) sets the wording, the resources and the WhatsApp messages per sector.
(() => {
  const P = { noun: "randevu", itemsTitle: "Fiyatlar", prices: true, resources: [], messages: {}, ...SITE.panel };
  P.messages = { decline: { label: "Başka gün öner", text: "Merhaba {ad}, {tarih} günü programımız dolu. Size uyan başka bir günü yazar mısınız? {isletme}" }, ...P.messages };
  const { esc, fmt, today, addDays, money, covers } = YT;
  const root = document.getElementById("panel");
  const cap = s => s.charAt(0).toLocaleUpperCase("tr") + s.slice(1);
  const state = { tab: "talep", day: today(), month: today().slice(0, 7), sheet: null };

  // Halls are booked a year ahead: far dates carry their year.
  const isFar = d => Math.abs(YT.parse(d) - YT.parse(today())) > 200 * 864e5;
  const short = d => fmt(d, { day: "numeric", month: "short", ...(isFar(d) && { year: "numeric" }) });
  const long = d => fmt(d, { day: "numeric", month: "long", weekday: "long", ...(isFar(d) && { year: "numeric" }) });
  // Rentals: every item is itself the resource (a car), so asking for both would be asking twice.
  const sameList = P.resources.length > 0 && P.resources.every(r => (SITE.items || []).some(i => i.id === r.id));
  // A call (waiter, bill) needs no approval, only somebody who goes there.
  const isCall = r => !!P.resources.find(x => x.id === r.resource)?.call;
  const stateText = r => ({ new: isCall(r) ? "Bekliyor" : "Onay bekliyor", ok: "Onaylandı", done: "Tamamlandı", off: r.was === "new" ? "Reddedildi" : "İptal edildi" })[r.status];
  const resName = id => P.resources.find(r => r.id === id)?.name || "";
  const itemNames = r => r.items.map(id => itemOf(id)?.name).filter(Boolean).join(", ");
  // Home visits come within a window: with P.arrival (minutes) the time reads "09:00 – 12:00".
  const span = r => `${r.time} – ${YT.toTime((YT.toMin(r.time) + (r.minutes || P.arrival || 60)) % 1440)}`;
  const when = r => [fmt(r.date, { day: "numeric", month: "long", weekday: "short", ...(isFar(r.date) && { year: "numeric" }) }), r.endDate && `– ${fmt(r.endDate, { day: "numeric", month: "long" })}`, r.time && P.arrival ? span(r) : r.time].filter(Boolean).join(" ");
  const people = () => YT.list().filter(r => !r.blocked);
  const byTime = (a, b) => (a.time || "").localeCompare(b.time || "");

  // Past customers to call back: a record's own `due` date, or its date plus the longest `repeatDays` of its items.
  const itemOf = id => (SITE.items || []).find(i => i.id === id);
  const dueOf = r => { const days = Math.max(0, ...r.items.map(id => itemOf(id)?.repeatDays || 0)); return r.due || (days ? addDays(r.endDate || r.date, days) : ""); };
  const sameCustomer = (a, b) => (YT.digits(a.phone) || a.name) === (YT.digits(b.phone) || b.name);
  const recalls = () => people().filter(r => ["ok", "done"].includes(r.status) && !r.recalled && !r.weekly && r.date < today() && dueOf(r) && dueOf(r) <= addDays(today(), P.recall.early ?? 14)
    && !people().some(x => x.date > r.date && x.status !== "off" && sameCustomer(x, r) && (!r.items.length || x.items.some(id => r.items.includes(id))))).sort((a, b) => dueOf(a).localeCompare(dueOf(b)));
  // Monthly fees: the reminder comes back `every` so many days instead of leaving the list.
  const nextDue = r => { let due = dueOf(r) || today(); do due = addDays(due, P.recall.every); while (due <= today()); return due; };
  const isRecall = r => recalls().some(x => x.id === r.id);

  // The visits planned with this one (`dates`) make a "Plan" row; like `due` they move along when the owner changes the date.
  const facts = r => [...r.summary, ...(r.dates ? [["Plan", r.dates.map(d => fmt(d, { day: "numeric", month: "long" })).join(", ")]] : [])];

  // {ad} {tarih} {bitis} {saat} {aralik} {hizmet} {sonraki} {isletme} {adres} and {<summary label>}, e.g. {Araç}, are the placeholders messages may use.
  // A weekly record is about its next date, not its first one.
  const nextDate = r => { let day = r.date; while (r.weekly && day < today()) day = addDays(day, 7); return day; };
  const message = (key, r) => (P.messages[key]?.text || "")
    .replace("{ad}", r.name).replace("{tarih}", long(nextDate(r))).replace("{saat}", r.time || "").replace("{aralik}", r.window || (r.time ? span(r) : "")).replace("{bitis}", long(r.endDate || r.date)).replace("{sonraki}", dueOf(r) ? long(dueOf(r)) : "").replace("{hizmet}", itemNames(r) || resName(r.resource)).replace("{isletme}", SITE.business.name).replace("{adres}", SITE.business.address || "")
    .replace(/\{([^{}]+)\}/g, (_, label) => facts(r).find(([k]) => k === label)?.[1] || "")
    .replace(/ {2,}/g, " ").replace(/ ([.,])(?!\.)/g, "$1");

  // ---- pieces ----
  // day: the day this list is about, so jobs over several days can say what happens on it (rangeWords).
  const mark = (r, day) => {
    const [start, end] = P.rangeWords || [];
    return [r.status !== "ok" && day && stateText(r).toLocaleLowerCase("tr"), r.status === "ok" && day === r.date && start, r.status === "ok" && day === r.endDate && end, r.sample && "örnek"].filter(Boolean).join(", ");
  };
  const row = (r, day) => {
    const extra = r.summary.filter(([k]) => P.rowFields?.includes(k)).map(([, v]) => v);
    return `
    <li class="rec" data-status="${r.status}">
      <button type="button" class="rec-main" data-open="${r.id}">
        <span class="rec-when">${r.time ? `<b>${r.time}</b>${P.arrival ? `<small>${span(r).slice(6)}</small>` : ""}` : ""}${!r.time || !day ? `<small>${short(r.date)}${r.endDate > r.date ? ` – ${short(r.endDate)}` : ""}</small>` : ""}</span>
        <span class="rec-body"><b>${esc(r.name)}</b><small>${esc([itemNames(r) || (!extra.length && r.summary[0]?.[1]), resName(r.resource), ...extra].filter(Boolean).join(", "))}</small></span>
        <span class="mark">${mark(r, day)}</span>
      </button>
    </li>`;
  };
  const listOf = (rows, empty, day) => rows.length ? `<ul class="recs">${rows.map(r => row(r, day)).join("")}</ul>` : `<p class="empty">${empty}</p>`;

  // ---- tabs ----
  const views = {
    talep() {
      const all = people();
      const fresh = all.filter(r => r.status === "new").sort((a, b) => b.createdAt - a.createdAt);
      const now = all.filter(r => r.status === "ok" && covers(r, today())).sort(byTime);
      const tomorrow = addDays(today(), 1);
      const next = all.filter(r => r.status === "ok" && covers(r, tomorrow)).sort(byTime);
      const later = all.filter(r => r.status === "ok" && r.date > tomorrow).sort((a, b) => a.date.localeCompare(b.date) || byTime(a, b));
      const due = P.recall ? recalls() : [];
      return `
        <section><h2>Onay bekleyenler${fresh.length ? ` (${fresh.length})` : ""}</h2>${listOf(fresh, `Şu an bekleyen ${P.noun} yok. Siteden gelen talepler buraya düşer.`)}</section>
        <section><h2>Bugün</h2>${listOf(now, `Bugün için onaylı ${P.noun} yok.`, today())}</section>
        <section><h2>Yarın</h2>${listOf(next, `Yarın için onaylı ${P.noun} yok.`, tomorrow)}
          ${next.length && P.messages.remind ? `<p class="hint">Hatırlatma göndermek için bir kayda dokunun.</p>` : ""}</section>
        ${later.length ? `<section><h2>Sonraki günler</h2>${listOf(later, "")}</section>` : ""}
        ${due.length ? `<section><h2>${esc(P.recall.title)}</h2><p class="hint">${esc(P.recall.hint)}</p><ul class="recs">${due.map(r => `
          <li class="rec"><button type="button" class="rec-main" data-open="${r.id}"><span class="rec-when"><small>${short(dueOf(r))}</small></span>
            <span class="rec-body"><b>${esc(r.name)}</b><small>${esc([itemNames(r), resName(r.resource), ...r.summary.filter(([k]) => P.rowFields?.includes(k)).map(([, v]) => v)].filter(Boolean).join(", "))}</small></span><span class="mark">${r.sample ? "örnek" : ""}</span></button></li>`).join("")}</ul></section>` : ""}`;
    },
    takvim() {
      const first = YT.parse(`${state.month}-01`);
      const lead = (first.getDay() + 6) % 7;
      const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      const recs = YT.list().filter(r => r.status !== "off");
      const cells = Array.from({ length: count }, (_, i) => {
        const day = `${state.month}-${String(i + 1).padStart(2, "0")}`;
        const n = recs.filter(r => !r.blocked && covers(r, day)).length;
        const closed = recs.some(r => r.blocked && covers(r, day)) || !YT.hoursFor(day);
        return `<button type="button" data-day="${day}" class="${closed ? "closed" : ""}" aria-pressed="${day === state.day}" ${day === today() ? 'aria-current="date"' : ""}><b>${i + 1}</b><i>${n || ""}</i></button>`;
      });
      const dayRecs = YT.list().filter(r => covers(r, state.day));
      const block = dayRecs.find(r => r.blocked);
      const booked = dayRecs.filter(r => !r.blocked && r.status === "ok").length;
      return `
        <section class="cal">
          <div class="cal-head"><button type="button" class="icon" data-month="-1" aria-label="Önceki ay">‹</button><b>${first.toLocaleDateString("tr-TR", { month: "long", year: "numeric" })}</b><button type="button" class="icon" data-month="1" aria-label="Sonraki ay">›</button></div>
          <div class="cal-grid">${["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"].map(d => `<span>${d}</span>`).join("")}${"<span></span>".repeat(lead)}${cells.join("")}</div>
        </section>
        <section><h2>${cap(fmt(state.day))}</h2>
          ${block ? `<p class="closed-note">Bu gün kapalı. Sitede müsait görünmüyor.${booked ? ` Bu günde ${booked} onaylı ${P.noun} var, müşterilere haber verin.` : ""}</p>` : ""}
          ${listOf(dayRecs.filter(r => !r.blocked).sort(byTime), `Bu gün için ${P.noun} yok.`, state.day)}
          <div class="actions"><button type="button" class="btn" data-add>Kayıt ekle</button>${block ? `<button type="button" class="btn line" data-unblock="${block.id}">Günü tekrar aç</button>` : `<button type="button" class="btn line" data-block>Günü kapat</button>`}</div>
          <p class="hint">Telefonla gelen ${P.noun} için "Kayıt ekle"yi kullanın. Buradaki değişiklik sitedeki müsaitliği hemen günceller.</p>
        </section>`;
    },
    musteri() {
      const map = new Map();
      for (const r of people()) {
        const key = YT.digits(r.phone) || r.name;
        const c = map.get(key) || { name: r.name, phone: r.phone, sample: r.sample, visits: 0, last: "", next: "" };
        if (r.status !== "off") c.visits++;
        if (r.date <= today() ? r.date > c.last : r.status !== "off" && (!c.next || r.date < c.next)) c[r.date <= today() ? "last" : "next"] = r.date;
        map.set(key, c);
      }
      const all = [...map.values()].sort((a, b) => a.name.localeCompare(b.name, "tr"));
      return `<section><h2>Müşteriler</h2>${all.length ? `<ul class="recs">${all.map(c => `
        <li class="rec person"><span class="rec-body"><b>${esc(c.name)}</b><small>${[`${c.visits} ${P.noun}`, c.last && `${P.dateLabel || `son ${P.noun}`} ${short(c.last)}`, c.next && `sıradaki ${short(c.next)}`].filter(Boolean).join(", ")}</small></span>
        <span class="mark">${c.sample ? "örnek" : ""}${YT.digits(c.phone) ? `<a class="btn small line" href="${YT.wa(c.phone, `Merhaba ${c.name}, `)}" target="_blank" rel="noopener">Mesaj yaz</a>` : ""}</span></li>`).join("")}</ul>` : `<p class="empty">Müşteri bilgileri gelen taleplerden kendiliğinden oluşur.</p>`}</section>`;
    },
    fiyat() {
      return `<section><h2>${P.itemsTitle}</h2><p class="hint">${P.prices ? "Yazdığınız fiyat sitede hemen görünür, boş bırakırsanız fiyat yazmaz. " : ""}Sağdaki anahtarı kapatırsanız o satır sitede görünmez.</p>
        <ul class="recs prices">${YT.items({ all: true }).map((it, i, all) => `${it.group && it.group !== all[i - 1]?.group ? `<li class="group">${esc(it.group)}</li>` : ""}
          <li class="rec"><span class="rec-body"><b>${esc(it.name)}</b>${it.unit ? `<small>${esc(it.unit)}</small>` : ""}</span>
            ${P.prices ? `<label class="price"><input inputmode="numeric" data-price="${it.id}" value="${it.price == null ? "" : money(it.price).replace(" TL", "")}" placeholder="Fiyat" aria-label="${esc(it.name)} fiyatı"><span>TL</span></label>` : ""}
            <label class="switch"><input type="checkbox" data-visible="${it.id}" ${it.hidden ? "" : "checked"} aria-label="${esc(it.name)} sitede görünsün"><i></i></label></li>`).join("")}</ul></section>`;
    },
  };
  const TABS = [["talep", "Talepler"], ["takvim", "Takvim"], ["musteri", "Müşteriler"], ...((SITE.items || []).length ? [["fiyat", P.itemsTab || "Fiyatlar"]] : [])];

  // ---- detail and add sheets ----
  const detail = id => {
    const r = YT.list().find(x => x.id === id);
    if (!r) return "";
    const rows = [["Tarih", when(r)], itemNames(r) && [P.itemLabel || "Hizmet", itemNames(r)], resName(r.resource) && [P.resourceLabel || "Kişi", resName(r.resource)], ...facts(r), r.note && ["Not", r.note]].filter(Boolean);
    const shown = { confirm: ["ok"], remind: ["ok"], decline: ["off"] };
    const keys = Object.keys(P.messages).filter(k => (P.messages[k].on || shown[k] || ["ok", "done"]).includes(r.status) && (!P.messages[k].resources || P.messages[k].resources.includes(r.resource)) && (!P.messages[k].items || r.items.some(i => P.messages[k].items.includes(i))));
    const recall = P.recall && isRecall(r);
    if (P.recall) keys.splice(0, keys.length, ...(recall ? [P.recall.message] : keys.filter(k => k !== P.recall.message)));
    const send = (k, main) => !YT.digits(r.phone) ? `<small>${r.sample ? "Örnek kayıt olduğu için telefon numarası yok." : "Telefon numarası girilmemiş."}</small>`
      : `<a class="btn ${main ? "" : "small line"}" href="${YT.wa(r.phone, message(k, r))}" target="_blank" rel="noopener">WhatsApp'tan gönder</a>`;
    const clash = r.status === "new" && !isCall(r) && !YT.isFree(r);
    return `
      <h2 tabindex="-1" autofocus>${esc(r.name)}</h2>
      <p class="state" data-status="${r.status}">${stateText(r)}${r.was ? `<button type="button" data-undo>Geri al</button>` : ""}</p>
      <dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${k === "Adres" ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v)}" target="_blank" rel="noopener">${esc(v)}</a>` : esc(v)}</dd></div>`).join("")}${r.phone ? `<div><dt>Telefon</dt><dd><a href="tel:${YT.digits(r.phone) ? `+${YT.digits(r.phone)}` : esc(r.phone.replace(/[^\d+]/g, ""))}">${esc(r.phone)}</a></dd></div>` : ""}</dl>
      ${r.photos?.length ? `<div class="photos">${r.photos.map(p => `<button type="button" data-zoom aria-expanded="false" aria-label="Fotoğrafı büyüt"><img src="${p}" alt="Müşterinin gönderdiği fotoğraf"></button>`).join("")}</div>` : ""}
      ${clash ? `<p class="closed-note">Bu zaman dolu, kapalı veya geçmişte. Onaylamadan önce takvime bakın.</p>` : ""}
      ${r.status === "new" && isCall(r) ? `<div class="actions"><button type="button" class="btn" data-set="done">İlgilenildi</button></div>` : r.status === "new" ? `<div class="actions"><button type="button" class="btn" data-set="ok">Onayla</button><button type="button" class="btn line" data-set="off">Reddet</button><button type="button" class="btn line" data-move>Tarihi değiştir</button></div>` : ""}
      ${keys.length ? `<h3>${r.status === "new" ? "Hazır mesaj" : "Müşteriye hazır mesaj"}</h3>${keys.map((k, i) => `
        <div class="msg"><b>${esc(P.messages[k].label)}</b><p>${esc(message(k, r))}</p>${send(k, i === 0)}</div>`).join("")}` : ""}
      ${recall ? `<div class="actions"><button type="button" class="btn line" data-recalled>${P.recall.every ? `Haber verdim, ${short(nextDue(r))} günü yine hatırlat` : "Haber verdim, listeden çıkar"}</button></div>` : ""}
      ${P.recall?.start && !r.due && !isCall(r) && ["ok", "done"].includes(r.status) ? `<div class="actions"><button type="button" class="btn line" data-start>${esc(P.recall.start)}</button></div>` : ""}
      ${r.status === "ok" ? `<div class="actions"><button type="button" class="btn line" data-move>Tarihi değiştir</button>${r.date <= today() ? `<button type="button" class="btn line" data-set="done">İşi tamamlandı say</button>` : ""}<button type="button" class="btn line" data-set="off">İptal et</button></div>` : ""}`;
  };
  // Halls work in sessions and visits in fixed times: a resource may list its own `times`.
  const timesOf = id => P.resources.find(r => r.id === id)?.times;
  const timeField = (id, current = "12:00") => {
    const times = timesOf(id);
    if (times) return `<label>${times[0].label ? "Seans" : "Saat"}<select name="slot">${times.map((t, i) => `<option value="${i}" ${t.time === current ? "selected" : ""}>${esc([t.label, t.time].filter(Boolean).join(", "))}</option>`).join("")}</select></label>`;
    return P.mode === "time" ? `<label>Saat<input name="time" type="time" step="900" value="${current}" required></label>` : "";
  };
  const moveForm = r => `
    <h2 tabindex="-1" autofocus>${esc(r.name)}</h2>
    <form id="move-form">
      <label>Yeni tarih<input name="date" type="date" value="${r.date}" min="${today()}" required></label>
      ${r.endDate ? `<label>Bitiş tarihi<input name="endDate" type="date" value="${r.endDate}" min="${today()}" required></label>` : ""}
      ${r.time ? timeField(r.resource, r.time) || `<label>Saat<input name="time" type="time" step="900" value="${r.time}" required></label>` : ""}
      <p class="error" role="alert"></p>
      <button class="btn">Kaydet</button>
    </form>`;
  // Proposes the first free hour; the rows the owner reads in every record can be typed here too.
  const firstFree = (date, resource) => YT.slots({ date, step: 60, resource }).find(s => s.free)?.time;
  const typed = (P.addFields || P.rowFields || []).filter(k => !(k === "Tekrar" && P.weekly) && !(k === "Saat" && P.mode === "time"));
  const addForm = () => {
    const res = P.resources[0]?.id;
    const over = P.mode === "time" && state.day === today() && !firstFree(today(), res);   // today has no hour left
    const day = over ? addDays(today(), 1) : state.day;
    return `
    <h2 tabindex="-1" autofocus>Kayıt ekle</h2>
    <form id="add-form">
      <label>Ad soyad<input name="name" required autocomplete="off"></label>
      <label>Telefon<input name="phone" type="tel" autocomplete="off" placeholder="05xx xxx xx xx"></label>
      <label>Tarih<input name="date" type="date" value="${day}" required></label>
      ${P.mode === "range" ? `<label>Bitiş tarihi<input name="endDate" type="date" value="${state.day}" required></label>` : ""}
      ${P.resources.length ? `<label>${esc(P.resourceLabel || "Kişi")}<select name="resource">${P.resources.map(r => `<option value="${r.id}">${esc(r.name)}</option>`).join("")}</select></label>` : ""}
      <div data-times>${timeField(res, firstFree(day, res))}</div>
      ${P.weekly ? `<label class="check"><input name="weekly" type="checkbox">Her hafta aynı saat</label>` : ""}
      ${(SITE.items || []).length && !sameList ? `<label>${esc(P.itemLabel || "Hizmet")}<select name="item"><option value="">Seçilmedi</option>${YT.items({ all: true }).map(i => `<option value="${i.id}">${esc(i.name)}</option>`).join("")}</select></label>` : ""}
      ${typed.map(k => `<label>${esc(k)}<input name="row:${esc(k)}" autocomplete="off"></label>`).join("")}
      <label>Not<input name="note" autocomplete="off"></label>
      <p class="error" role="alert"></p>
      <button class="btn">Kaydet</button>
    </form>`;
  };

  const dialog = document.createElement("dialog");
  dialog.className = "sheet";
  document.body.append(dialog);
  const drawSheet = () => {
    dialog.innerHTML = `<button type="button" class="icon close" data-close aria-label="Kapat">×</button>${state.sheet === "add" ? addForm() : state.move ? moveForm(YT.list().find(r => r.id === state.sheet)) : detail(state.sheet)}`;
    if (!dialog.open) dialog.showModal();
  };
  dialog.addEventListener("close", () => { state.sheet = null; state.move = false; });

  function render() {
    const fresh = people().filter(r => r.status === "new").length;
    const hasSamples = YT.list().some(r => r.sample);
    root.innerHTML = `
      <header class="top"><div><b>${esc(SITE.business.name)}</b><small>İşletme paneli</small></div><a class="btn small line" href="./">Siteyi aç</a></header>
      <p class="notice">Bu bir önizleme. Kayıtlar yalnızca bu cihazdaki tarayıcıda durur, kimseye iletilmez.${hasSamples ? ` <button type="button" data-clear>Örnek kayıtları sil</button>` : ""}</p>
      <nav class="tabs" aria-label="Panel bölümleri">${TABS.map(([id, label]) => `<button type="button" data-tab="${id}" aria-pressed="${id === state.tab}">${label}${id === "talep" && fresh ? `<i>${fresh}</i>` : ""}</button>`).join("")}</nav>
      <main>${views[state.tab]()}</main>`;
  }

  // ---- events ----
  const CLICK = {
    tab: v => { state.tab = v; render(); scrollTo(0, 0); },
    open: v => { state.sheet = v; drawSheet(); },
    day: v => { state.day = v; render(); },
    month: v => { const d = YT.parse(`${state.month}-01`); d.setMonth(d.getMonth() + Number(v)); state.month = YT.iso(d).slice(0, 7); render(); },
    add: () => { state.sheet = "add"; drawSheet(); },
    block: () => YT.add({ blocked: true, status: "ok", name: "Kapalı", date: state.day }),
    unblock: v => YT.remove(v),
    set: v => { YT.patch(state.sheet, { status: v, was: YT.list().find(r => r.id === state.sheet).status }); drawSheet(); },
    undo: () => { YT.patch(state.sheet, { status: YT.list().find(r => r.id === state.sheet).was, was: null }); drawSheet(); },
    move: () => { state.move = true; drawSheet(); },
    recalled: () => { YT.patch(state.sheet, P.recall.every ? { due: nextDue(YT.list().find(r => r.id === state.sheet)) } : { recalled: true }); dialog.close(); },
    start: () => { YT.patch(state.sheet, { due: addDays(today(), P.recall.every) }); drawSheet(); },
    zoom: (_, el) => el.setAttribute("aria-expanded", el.getAttribute("aria-expanded") === "false"),
    close: () => dialog.close(),
    clear: () => YT.clearSamples(),
  };
  document.addEventListener("click", e => {
    if (e.target === dialog) return dialog.close();
    const el = e.target.closest("button");
    for (const [key, fn] of Object.entries(CLICK)) if (el && key in el.dataset) return fn(el.dataset[key], el);
  });
  document.addEventListener("change", e => {
    const { price, visible } = e.target.dataset;
    if (e.target.name === "resource") dialog.querySelector("[data-times]").innerHTML = timeField(e.target.value, firstFree(e.target.form.elements.date.value, e.target.value));
    if (price) { // "1.750" is a thousand, "250,50" and "250.50" are kuruş
      const [, whole, cents] = e.target.value.trim().match(/^(.*?)(?:[.,](\d{1,2}))?\D*$/);
      const n = parseFloat(`${whole.replace(/\D/g, "")}.${cents || 0}`);
      YT.editItem(price, { price: Number.isNaN(n) || !/\d/.test(e.target.value) ? null : n });
    }
    if (visible) YT.editItem(visible, { hidden: !e.target.checked });
  });
  document.addEventListener("submit", e => {
    if (!["add-form", "move-form"].includes(e.target.id)) return;
    e.preventDefault();
    const moved = state.move && YT.list().find(r => r.id === state.sheet);
    const { item, slot, weekly, ...fields } = Object.fromEntries(new FormData(e.target));
    const isRow = ([k]) => k.startsWith("row:");
    const f = Object.fromEntries(Object.entries(fields).filter(x => !isRow(x)));
    const rows = Object.entries(fields).filter(x => isRow(x) && x[1].trim()).map(([k, v]) => [k.slice(4), v.trim()]);
    if (moved) Object.assign(f, { id: moved.id, resource: moved.resource });
    const chosen = timesOf(f.resource)?.[slot];
    if (chosen) f.time = chosen.time;
    const minutes = chosen?.minutes || moved?.minutes || (SITE.items || []).find(i => i.id === item)?.minutes || P.arrival;
    if (f.endDate && f.endDate < f.date) f.endDate = f.date;
    if (!YT.isFree({ ...f, minutes })) {
      e.target.querySelector(".error").textContent = "Bu zaman dolu, kapalı veya geçmişte. Başka bir zaman seçin.";
      return;
    }
    if (moved) {
      // Rows that repeat the old session or the old length would now be wrong; the date row shows the new range.
      const summary = moved.summary.map(row => row[0] === "Seans" && chosen?.label ? ["Seans", chosen.label] : row).filter(([k]) => !moved.endDate || !["Süre", "Teslim"].includes(k));
      const by = Math.round((YT.parse(f.date) - YT.parse(moved.date)) / 864e5);
      YT.patch(moved.id, { ...f, minutes, summary, window: "", ...(moved.due && { due: addDays(moved.due, by) }), ...(moved.dates && { dates: moved.dates.map(d => addDays(d, by)) }) });
      state.move = false;
      return drawSheet();
    }
    YT.add({ ...f, minutes, items: item ? [item] : [], weekly: Boolean(weekly), summary: [chosen?.label && ["Seans", chosen.label], ...rows, weekly && ["Tekrar", "Her hafta aynı saat"]].filter(Boolean), status: "ok", manual: true });
    state.day = f.date;
    state.month = f.date.slice(0, 7);
    dialog.close();
    render();
  });
  addEventListener("yt:change", render);

  document.title = `${SITE.business.name} işletme paneli`;
  // panel?sekme=fiyat opens a tab (ids in TABS), panel?yeni=<id> opens a booking just made on the site.
  const query = new URLSearchParams(location.search);
  if (TABS.some(([id]) => id === query.get("sekme"))) state.tab = query.get("sekme");
  render();
  const fresh = query.get("yeni");
  if (fresh && YT.list().some(r => r.id === fresh)) { state.sheet = fresh; drawSheet(); }
})();
