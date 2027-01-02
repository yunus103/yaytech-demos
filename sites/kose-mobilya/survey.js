// Survey request: rooms, scope and size, photos and start, visit day, contact. The visitor sees the same
// summary the owner gets in the panel. Nothing is sent anywhere: the finished request goes to YT.add().
// Survey.start(id, size) opens the form with a room, Survey.toggle(id) adds or removes one; "survey:rooms" fires on change.
const Survey = (() => {
  const { esc } = YT;
  const form = document.getElementById("survey-form");
  const sheet = document.getElementById("sheet");
  const { minutes, step: slotStep, start: startOptions } = SITE.survey;
  const MAX_PHOTOS = 4;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  // rooms: { mutfak: { tasks: ["Dolap"], size: 3.2, measured: 3.2 } }. size: undefined = not answered, null = visitor does not know;
  // measured keeps the last reading, so "Ölçüyü bilmiyorum" can be taken back.
  const blank = () => ({ rooms: {}, photos: [], start: "", date: "", time: "", name: "", phone: "", area: "", note: "" });
  let req = blank();
  let step = 0;
  let record = null; // the finished request; while set, the success view is shown

  // ---- reading the request ----
  const chosen = () => YT.items().filter(i => req.rooms[i.id]);
  const amount = (it, size) => `${measureText(size, it.measure.unit)}\u00a0${it.measure.unit}`;
  const sizeText = (it, size) => size === undefined || !it.measure ? "" : size === null
    ? `${it.measure.label} keşifte ölçülecek`
    : `${it.measure.label} ${amount(it, size)}`;
  const roomText = it => [req.rooms[it.id].tasks.join(", "), sizeText(it, req.rooms[it.id].size)].filter(Boolean).join(". ");
  const priceText = it => {
    const { size } = req.rooms[it.id];
    return it.price != null && size ? `${amount(it, size)} × ${YT.money(it.price)} = ${YT.money(Math.round(size * it.price))}` : "";
  };
  const visitText = () => req.date ? `${YT.fmt(req.date)}${req.time ? `, saat ${req.time}` : ""}` : "";
  const summary = () => [
    ...chosen().map(it => [it.name, roomText(it) || "Ayrıntı keşifte konuşulacak"]),
    ["Ne zaman başlansın", req.start],
    ["Mahalle", req.area],
  ].filter(([, v]) => v);

  const whatsappText = () => [
    "Merhaba, keşif talebim:",
    ...summary().map(([k, v]) => `${k}: ${v}`),
    `Keşif günü: ${visitText()}`,
    `Ad: ${req.name}`,
    `Telefon: ${req.phone}`,
    req.note && `Not: ${req.note}`,
    req.photos.length && `${req.photos.length} fotoğraf var, bu mesajın altına ekliyorum.`,
  ].filter(Boolean).join("\n");

  // ---- summary sheet ----
  const row = (label, value, empty = "Henüz seçilmedi") => `<div class="${value ? "" : "todo"}"><dt>${label}</dt><dd>${value || empty}</dd></div>`;
  function sheetRows() {
    const rooms = chosen().map(it => row(esc(it.name), `${esc(roomText(it) || "Seçildi")}${priceText(it) ? `<br>${priceText(it)}` : ""}`)).join("");
    const contact = [req.name, req.phone, req.area].filter(Boolean).map(esc).join("<br>");
    return `
      <dl>
        ${rooms || row("Yapılacak işler", "")}
        ${row("Fotoğraf", req.photos.length ? req.photos.map(p => `<img src="${p}" alt="Eklediğiniz fotoğraf" width="56" height="56">`).join("") : "", step > 2 || record ? "Eklenmedi" : "Henüz eklenmedi")}
        ${row("Ne zaman başlansın", esc(req.start))}
        ${row("Keşif günü", esc(visitText()))}
        ${row("İletişim", contact, "Henüz yazılmadı")}
        ${req.note ? row("Not", esc(req.note)) : ""}
      </dl>
      ${chosen().some(priceText) ? "<p>Tutarlar birim fiyatla hesaplanır, kesin tutar keşiften sonra belli olur.</p>" : ""}`;
  }
  const briefText = () => [chosen().map(it => {
    const { size } = req.rooms[it.id];
    return `${it.name}${size ? ` ${amount(it, size)}` : ""}`;
  }).join(", "), req.date && YT.fmt(req.date, { day: "numeric", month: "long" }), req.time].filter(Boolean).join(", ") || "Henüz iş seçilmedi";

  function renderSheet() {
    sheet.innerHTML = `<h3>Keşif özeti</h3>${sheetRows()}`;
    const brief = form.querySelector(".brief");
    if (!brief) return;
    brief.querySelector("summary span").textContent = briefText();
    brief.querySelector("div").innerHTML = sheetRows();
  }

  // ---- steps: view returns the markup, mount wires controls, check returns an error text or "" ----
  const option = (attr, value, label, on, extra = "") =>
    `<button type="button" class="option" data-${attr}="${esc(value)}" aria-pressed="${on}">${esc(label)}${extra}</button>`;

  const STEPS = [
    {
      short: "İşler", title: "Ne yaptırmak istiyorsunuz?", hint: "Birden fazla seçebilirsiniz.",
      view: () => `<div class="rooms">${YT.items().map(it => option("room", it.id, it.name, !!req.rooms[it.id])).join("")}</div>`,
      check: () => (chosen().length ? "" : "Devam etmek için en az bir mobilya seçin."),
    },
    {
      short: "Ölçü", title: "Ne yapılacak, ölçüsü ne kadar?", hint: "Yaklaşık ölçü yeterli, keşifte yeniden ölçeriz.",
      view: () => chosen().map(it => `
        <fieldset class="room" data-in="${esc(it.id)}">
          <legend>${esc(it.name)}</legend>
          ${it.tasks?.length ? `<div class="chips">${it.tasks.map(t => option("task", t, t, req.rooms[it.id].tasks.includes(t))).join("")}</div>` : ""}
          ${it.measure ? `
            ${it.measure.unit === "adet" ? counterView(it) : `<div data-tape></div>`}
            <div class="room-foot">
              ${it.measure.unit === "adet" ? "" : `<p class="tape-hint">Şeridi sola çekin veya sayıya dokunup yazın.</p>`}
              ${option("unknown", it.id, it.measure.unit === "adet" ? "Sayıyı bilmiyorum" : "Ölçüyü bilmiyorum", req.rooms[it.id].size === null)}
            </div>` : ""}
        </fieldset>`).join(""),
      mount: () => {
        for (const box of form.querySelectorAll("[data-tape]")) {
          const it = chosen().find(i => i.id === box.closest("[data-in]").dataset.in);
          createTape(box, { measure: it.measure, value: req.rooms[it.id].measured, onChange: v => setSize(it.id, v) });
        }
      },
      check: () => {
        const missing = chosen().filter(it => it.measure && req.rooms[it.id].size === undefined);
        if (!missing.length) return "";
        for (const it of missing) {
          // The tape may already say why it refused the typed number.
          if (!roomBox(it.id).querySelector(".size-error").textContent) sizeError(it.id, `${it.measure.unit === "adet" ? "Sayıyı" : "Ölçüyü"} girin veya bilmediğinizi işaretleyin.`);
        }
        const first = roomBox(missing[0].id).querySelector(".tape, .counter");
        first.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "center" });
        first.querySelector('.tape-track, [data-count="1"]').focus({ preventScroll: true });
        return "İşaretli alanları tamamlayın.";
      },
    },
    {
      short: "Fotoğraf", title: "Örnek resim ve fotoğraf", hint: "Beğendiğiniz modelin resmini ve mobilyanın duracağı yerin fotoğrafını ekleyin. Eklemeden de devam edebilirsiniz.",
      view: () => `
        <div class="photos" id="photos">${photosView()}</div>
        <h4 id="start-label">Ne zaman başlansın?</h4>
        <div class="chips" role="group" aria-labelledby="start-label">${startOptions.map(s => option("start", s, s, req.start === s)).join("")}</div>`,
      check: () => (req.start ? "" : "İşin ne zaman başlamasını istediğinizi seçin."),
    },
    {
      short: "Gün", title: "Keşif için gün ve saat", hint: "",
      view: () => `<div id="visit">${visitView()}</div>`,
      check: () => (!req.date ? "Bir gün seçin." : !req.time ? "Bir saat seçin." : ""),
    },
    {
      short: "İletişim", title: "Size nasıl ulaşalım?", hint: "",
      view: () => `
        ${field("name", "Ad soyad", { autocomplete: "name" })}
        ${field("phone", "Cep telefonu", { type: "tel", inputmode: "tel", autocomplete: "tel", placeholder: "05xx xxx xx xx" })}
        ${field("area", "Mahalle ve site adı", { autocomplete: "address-level3" })}
        <label class="field">Eklemek istedikleriniz (isteğe bağlı)<textarea name="note" rows="3">${esc(req.note)}</textarea></label>`,
      check: checkContact,
    },
  ];

  const counterView = it => `
    <div class="counter" role="group" aria-label="${esc(it.measure.label)}">
      <span>${esc(it.measure.label)}</span>
      <button type="button" data-count="-1" aria-label="Azalt">−</button>
      <output aria-live="polite">${req.rooms[it.id].measured || 0}</output>
      <button type="button" data-count="1" aria-label="Artır" aria-describedby="err-${esc(it.id)}">+</button>
    </div>
    <small class="error size-error" id="err-${esc(it.id)}"></small>`;
  const roomBox = id => form.querySelector(`[data-in="${id}"]`);
  const sizeError = (id, text) => {
    roomBox(id).querySelector(".size-error").textContent = text;
    roomBox(id).querySelector("input")?.setAttribute("aria-invalid", !!text);
  };

  const photosView = () => `
    ${req.photos.map((p, i) => `<div class="photo"><img src="${p}" alt="Eklediğiniz fotoğraf ${i + 1}"><button type="button" data-remove="${i}" aria-label="${i + 1}. fotoğrafı kaldır">×</button></div>`).join("")}
    ${req.photos.length < MAX_PHOTOS ? `<label class="photo-add"><input type="file" accept="image/*" multiple>Fotoğraf ekleyin<small>${req.photos.length} / ${MAX_PHOTOS}</small></label>` : ""}`;

  const field = (name, label, attrs) => `
    <label class="field">${label}
      <input name="${name}" value="${esc(req[name])}" aria-describedby="err-${name}" ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(" ")}>
      <small class="error" id="err-${name}"></small>
    </label>`;

  // ---- visit day: four weeks from this Monday, then the free hours of the picked day ----
  const freeTimes = date => YT.slots({ date, minutes, step: slotStep }).filter(s => s.free);
  function visitView() {
    const today = YT.today();
    const monday = YT.addDays(today, -((YT.parse(today).getDay() + 6) % 7));
    const cells = Array.from({ length: 28 }, (_, i) => {
      const date = YT.addDays(monday, i);
      const day = YT.parse(date).getDate();
      const month = i === 0 || day === 1 ? `<small>${YT.fmt(date, { month: "short" })}</small>` : "";
      const why = date < today ? "geçti" : !YT.hoursFor(date) ? "kapalı" : freeTimes(date).length ? "" : "dolu";
      return `<button type="button" data-date="${date}" aria-pressed="${date === req.date}" aria-label="${YT.fmt(date)}${why ? `, ${why}` : ""}" ${why ? "disabled" : ""} ${why === "geçti" ? 'class="past"' : ""}>${month}${day}</button>`;
    });
    const times = req.date ? YT.slots({ date: req.date, minutes, step: slotStep }) : [];
    const notes = [
      SITE.panel.samples?.length && "Önizleme: dolu görünen zamanlar örnektir.",
      !SITE.hours && "Çalışma saatleri henüz girilmedi, saatler örnektir.",
    ].filter(Boolean);
    return `
      <div class="days"><i>Pzt</i><i>Sal</i><i>Çar</i><i>Per</i><i>Cum</i><i>Cmt</i><i>Paz</i>${cells.join("")}</div>
      ${req.date ? `<h4 id="times-label">${esc(YT.fmt(req.date))}</h4>
        <div class="times" role="group" aria-labelledby="times-label">${times.map(s =>
          `<button type="button" data-time="${s.time}" aria-pressed="${s.time === req.time}" ${s.free ? "" : "disabled"}>${s.time}${s.free ? "" : "<small>dolu</small>"}</button>`).join("")}</div>`
        : `<p class="tape-hint">Önce gün, sonra saat seçin.</p>`}
      ${notes.map(n => `<p class="tape-hint">${n}</p>`).join("")}`;
  }
  function renderVisit() {
    if (req.date && req.time && !freeTimes(req.date).some(s => s.time === req.time)) req.time = "";
    const box = document.getElementById("visit");
    if (box) box.innerHTML = visitView();
  }

  // ---- contact ----
  const CONTACT = {
    name: v => (v.trim().length > 1 ? "" : "Adınızı yazın."),
    phone: v => (/^905\d{9}$/.test(YT.digits(v)) ? "" : "Cep telefonunuzu 05 ile başlayan 11 hane olarak yazın."),
    area: v => (v.trim().length > 1 ? "" : "Keşif için hangi mahalleye geleceğimizi yazın."),
  };
  const showError = (name, text) => {
    document.getElementById(`err-${name}`).textContent = text;
    form.elements[name].setAttribute("aria-invalid", !!text);
  };
  function checkContact() {
    const bad = Object.keys(CONTACT).filter(name => { const e = CONTACT[name](req[name]); showError(name, e); return e; });
    if (bad.length) form.elements[bad[0]].focus();
    return bad.length ? "İşaretli alanları tamamlayın." : "";
  }

  // ---- rendering ----
  function render() {
    if (record) return renderDone();
    const s = STEPS[step];
    form.innerHTML = `
      <ol class="steps">${STEPS.map((x, i) => `<li><button type="button" data-go="${i}" ${i === step ? 'aria-current="step"' : i > step ? "disabled" : ""}>${x.short}</button></li>`).join("")}</ol>
      <h3 tabindex="-1">${s.title}</h3>
      ${s.hint ? `<p class="step-hint">${s.hint}</p>` : ""}
      ${s.view()}
      <p class="error" id="step-error" role="alert"></p>
      <details class="brief"><summary>Özet: <span></span></summary><div></div></details>
      <div class="step-nav">
        ${step ? `<button type="button" class="btn btn-line" data-go="${step - 1}">Geri</button>` : ""}
        <button class="btn btn-main">${step < STEPS.length - 1 ? "Devam" : "Talebi tamamlayın"}</button>
      </div>`;
    s.mount?.();
    renderSheet();
  }
  function renderDone() {
    form.innerHTML = `
      <div class="done">
        <h3 tabindex="-1">Keşif talebi hazır</h3>
        <p>Bu bir önizleme sitesidir, talep işletmeye gönderilmedi. Özet, işletmenin panelinde görünecek kaydın aynısıdır.</p>
        <a class="btn btn-main" href="panel?yeni=${record.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
        <a class="btn btn-line" href="${YT.wa(SITE.business.whatsapp, whatsappText())}" target="_blank" rel="noopener">Talebi WhatsApp mesajı olarak açın</a>
        <button type="button" class="text-btn" data-again>Yeni talep oluşturun</button>
      </div>
      <details class="brief" open><summary>Özet: <span></span></summary><div></div></details>`;
    renderSheet();
  }

  const scrollToForm = target => target.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "start" });
  function go(n) {
    step = n;
    render();
    form.querySelector("h3").focus({ preventScroll: true });
    if (form.getBoundingClientRect().top < 0) scrollToForm(form);
  }
  const fail = text => { document.getElementById("step-error").textContent = text; };

  function finish() {
    if (!YT.isFree({ date: req.date, time: req.time, minutes })) {
      req.time = "";
      go(3);
      return fail("Seçtiğiniz saat bu arada doldu. Başka bir saat seçin.");
    }
    record = YT.add({
      name: req.name.trim(), phone: req.phone.trim(), note: req.note.trim(), date: req.date, time: req.time, minutes,
      items: chosen().map(i => i.id), summary: summary(), photos: req.photos,
    });
    go(step);
  }

  // ---- changes ----
  const roomsChanged = () => dispatchEvent(new CustomEvent("survey:rooms"));
  function toggle(id) {
    if (record) reset();
    if (req.rooms[id]) delete req.rooms[id];
    else req.rooms[id] = { tasks: [] };
    if (step > 1) step = 1; // a new room still needs its scope
    render();
    roomsChanged();
  }
  function setSize(id, size) {
    const room = req.rooms[id];
    room.size = size;
    if (size !== null) room.measured = size;
    renderSheet();
    if (!roomBox(id)) return; // the blade can still be gliding after the visitor moved on
    roomBox(id).querySelector("[data-unknown]").setAttribute("aria-pressed", size === null);
    if (size !== undefined) sizeError(id, "");
    fail("");
  }
  function reset() {
    req = blank();
    step = 0;
    record = null;
  }
  async function addPhotos(files) {
    for (const file of [...files].slice(0, MAX_PHOTOS - req.photos.length)) {
      try { req.photos.push(await YT.photo(file)); } catch { fail(`${file.name} açılamadı. JPG veya PNG bir fotoğraf seçin.`); }
    }
    document.getElementById("photos").innerHTML = photosView();
    renderSheet();
  }

  // Buttons update in place, so keyboard focus and the tapes survive a tap.
  const press = (button, group) => {
    if (group) for (const b of form.querySelectorAll(`[data-${group}]`)) b.setAttribute("aria-pressed", b === button);
    else button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") !== "true");
  };
  const CLICK = {
    room: (id, b) => {
      if (req.rooms[id]) delete req.rooms[id]; else req.rooms[id] = { tasks: [] };
      press(b);
      roomsChanged();
    },
    task: (task, b) => {
      const { tasks } = req.rooms[b.closest("[data-in]").dataset.in];
      if (tasks.includes(task)) tasks.splice(tasks.indexOf(task), 1); else tasks.push(task);
      press(b);
    },
    unknown: id => setSize(id, req.rooms[id].size === null ? req.rooms[id].measured : null),
    count: (delta, b) => {
      const it = chosen().find(i => i.id === b.closest("[data-in]").dataset.in);
      const n = Math.min(it.measure.max, Math.max(0, (req.rooms[it.id].measured || 0) + Number(delta)));
      setSize(it.id, n || undefined);
      b.parentElement.querySelector("output").textContent = n;
    },
    start: (value, b) => { req.start = value; press(b, "start"); },
    date: value => { req.date = value; renderVisit(); form.querySelector(`[data-date="${value}"]`).focus(); },
    time: (value, b) => { req.time = value; press(b, "time"); },
    remove: i => { req.photos.splice(i, 1); document.getElementById("photos").innerHTML = photosView(); },
    go: n => go(Number(n)),
    again: () => { reset(); roomsChanged(); go(0); },
  };
  form.addEventListener("click", e => {
    const button = e.target.closest("button");
    const key = button && Object.keys(CLICK).find(k => k in button.dataset);
    if (!key) return;
    CLICK[key](button.dataset[key], button);
    if (!record && key !== "go") { fail(""); renderSheet(); }
  });
  form.addEventListener("input", e => {
    const { name, value, type } = e.target;
    if (type === "file" || !(name in req)) return;
    req[name] = value;
    if (CONTACT[name]) showError(name, "");
    fail("");
    renderSheet();
  });
  form.addEventListener("change", e => { if (e.target.type === "file") { fail(""); addPhotos(e.target.files); } });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const error = STEPS[step].check();
    if (error) return fail(error);
    if (step < STEPS.length - 1) go(step + 1); else finish();
  });
  // The owner changed prices, visible works or the calendar in another tab.
  addEventListener("yt:change", () => {
    if (record) return;
    if (step === 0) return render();
    if (step === 3) renderVisit();
    renderSheet();
  });

  render();

  return {
    has: id => !!req.rooms[id],
    picked: () => chosen().map(i => i.name),
    toggle,
    start(id, size) {
      if (record) reset();
      req.rooms[id] = { tasks: [], ...req.rooms[id], size, measured: size };
      step = 0;
      render();
      roomsChanged();
      scrollToForm(document.getElementById("kesif"));
    },
  };
})();
