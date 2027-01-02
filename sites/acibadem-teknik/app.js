// Page logic: fills the page from SITE, connects the gauge to the service request and stores the request with YT.
const { esc, money, fmt, today, addDays } = YT;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const get = path => path.split(".").reduce((o, k) => o?.[k], SITE);
const lower = s => s.charAt(0).toLocaleLowerCase("tr") + s.slice(1);
const tr = n => n.toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const B = SITE.business;

const state = { device: "", item: "", faults: [], photos: [], slot: "", gauge: null };

// ---- offer ----
const jobsOf = id => YT.items().filter(i => i.device === id);
const devices = () => SITE.devices.filter(d => jobsOf(d.id).length);
const device = () => devices().find(d => d.id === state.device);
const item = () => jobsOf(state.device).find(i => i.id === state.item);
const priceText = i => i.price ? `${money(i.price)} ${i.unit || ""}`.trim() : "";

// ---- page ----
const photo = (img, attrs = 'loading="lazy"') => `<img src="${esc(img.src)}" alt="${esc(img.alt)}" ${attrs}>${img.sample ? "<figcaption>Örnek görsel</figcaption>" : ""}`;

const fillPage = () => {
  for (const el of $$("[data-text]")) { const v = get(el.dataset.text); el.textContent = v ?? ""; el.hidden = !v; }
  $("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.shortName);
  for (const el of $$("[data-tel]")) { el.href = `tel:+${YT.digits(B.phone)}`; if (el.classList.contains("number")) el.setAttribute("aria-label", `${B.phone} numarasını arayın`); }
  for (const el of $$("[data-wa]")) el.href = YT.wa(B.whatsapp, "Merhaba, servis için yazıyorum.");
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`;
  for (const el of $$("[data-maps]")) el.href = maps;
  if (B.instagram) { $("[data-insta-row]").hidden = false; $("[data-insta]").href = `https://www.instagram.com/${B.instagram}/`; }

  const hour = new Date().getHours();
  document.documentElement.classList.toggle("call-first", !!SITE.emergency && (hour >= 21 || hour < 7));
  $("#urgent").hidden = !SITE.emergency;
  $("#sample-note").hidden = !SITE.panel.samples?.length;

  $("#ipucu").hidden = !SITE.highlight;
  if (SITE.highlight?.image) $("#tip-photo").innerHTML = photo(SITE.highlight.image, 'loading="lazy" width="1200" height="896"');

  const { hero, heroTall } = SITE.images;
  $("#status-photo").innerHTML = `<picture>${heroTall ? `<source media="(max-width: 899px)" srcset="${esc(heroTall.src)}" width="868" height="1163">` : ""}<img src="${esc(hero.src)}" alt="${esc(hero.alt)}" loading="lazy" width="1280" height="714"></picture>${hero.sample ? "<figcaption>Örnek görsel</figcaption>" : ""}`;

  $("#care-photos").innerHTML = (SITE.images.care || []).map(img => `<figure>${photo(img, 'loading="lazy" width="1200" height="896"')}</figure>`).join("");

  $("#brands").hidden = !SITE.brands?.length;
  if (SITE.brands?.length) $("#brands").textContent = `Şu markaların cihazlarına bakıyoruz: ${SITE.brands.join(", ")}. Bu markaların yetkili servisi değiliz.`;
  $("#areas").hidden = !SITE.areas?.length;
  if (SITE.areas?.length) $("#areas").textContent = `Gittiğimiz yerler: ${SITE.areas.join(", ")}.`;

  if (B.rating && B.reviewCount) {
    $("#rating").hidden = false;
    $("#rating").innerHTML = `<h2>Google puanı</h2><p>${tr(B.rating)} puan, ${B.reviewCount.toLocaleString("tr-TR")} yorum${B.ratingDate ? `<small>${esc(B.ratingDate)} tarihinde bakıldı.</small>` : ""}</p><a class="btn line" href="${esc(B.mapsUrl || maps)}" target="_blank" rel="noopener">Google yorumlarını okuyun</a>`;
  }
  $("#yorumlar").hidden = !SITE.reviews?.length;
  $("#quotes").innerHTML = (SITE.reviews || []).map(r => `<blockquote><p>${esc(r.text)}</p><cite>${esc(r.who)}</cite></blockquote>`).join("");
};

// ---- gauge ----
/* Safety texts, checked against manufacturer guidance (see TEMPLATE.md). They are the same for every business: do not edit them in a demo. */
const NO_TOUCH = "Kapağını açmayın, gaz ayarına dokunmayın.";
const READINGS = [
  { id: "low", upTo: 0.9, title: "Basınç düşük",
    html: `<p>Kombi soğukken 1 ile 2 bar arası normaldir. Su eklemek için:</p>
      <ol><li>Kombinin altındaki doldurma musluğunu yavaşça açın.</li><li>İbre 1,5 bara gelince musluğu sıkıca kapatın.</li></ol>
      <p>Kombi çalışırsa servise gerek yok. Basınç kısa sürede yine düşüyorsa veya su damlıyorsa kombiyi kapatın ve servis isteyin. ${NO_TOUCH}</p>`,
    action: "Yine düşüyor, servis isteyin" },
  { id: "normal", upTo: 2, title: "Basınç normal",
    html: "<p>Su eklemeyin, sorun basınçtan kaynaklanmıyor. Size uyanı seçin, servis talebinize yazalım.</p>", faults: true },
  { id: "raised", upTo: 2.4, title: "Basınç biraz yüksek",
    html: `<p>Su eklemeyin. Kombi çalışırken basınç biraz yükselir, soğuyunca ibreye yeniden bakın.</p><p>Soğukken de 2 barın üstünde kalıyorsa servis isteyin. ${NO_TOUCH}</p>`,
    action: "Soğukken de yüksek, servis isteyin" },
  { id: "high", upTo: 4, title: "Basınç yüksek",
    html: `<p>Su eklemeyin. Doldurma musluğunun kapalı olduğuna bakın, kombiyi kapatın ve servis isteyin.</p><p>${NO_TOUCH}</p>`,
    action: "Basınç yüksek, servis isteyin" },
];
const readingOf = bar => READINGS.find(r => bar <= r.upTo);
const PRESSURE_FAULT = /^Basınç/;

const initGauge = () => {
  const kombi = devices().find(d => d.id === "kombi");
  $("#meter").hidden = $("#gaz").hidden = !kombi;
  if (!kombi) {
    $("#hero-photo").hidden = false;
    $("#hero-photo").innerHTML = photo(SITE.images.hero, "");
    $("#status-photo").hidden = true;  // the same photo, once is enough
    return;
  }
  $("#answers").innerHTML = READINGS.map(r => `
    <div class="answer" data-reading="${r.id}">${r.html}
      ${r.faults ? `<div class="quick">${kombi.faults.filter(f => !PRESSURE_FAULT.test(f)).map(f => `<button type="button" data-fault="${esc(f)}">${esc(f)}</button>`).join("")}</div>` : `<button type="button" class="btn" data-fault="">${r.action}</button>`}
    </div>`).join("");
  state.gauge = Gauge($("#gauge"), {
    value: 1.5,
    label: "Kombi basınç göstergesi",
    valueText: bar => `${tr(bar)} bar, ${lower(readingOf(bar).title)}`,
    onChange: bar => {
      $("#bar-value").textContent = tr(bar);
      $("#verdict").textContent = readingOf(bar).title;
      $("#result").dataset.reading = readingOf(bar).id;
      for (const el of $$(".answer")) el.classList.toggle("on", el.dataset.reading === readingOf(bar).id);
    },
    onSettle: bar => { $("#meter-live").textContent = `${tr(bar)} bar. ${readingOf(bar).title}.`; drawDraft(); },
  });
  $("#answers").addEventListener("click", e => {
    const fault = e.target.closest("button")?.dataset.fault;
    if (fault === undefined) return;
    choose("kombi", jobsOf("kombi").find(i => !i.care)?.id, fault || kombi.faults.find(f => PRESSURE_FAULT.test(f)));
    openForm("#c-fault");
  });
};

// ---- request form ----
const tick = (type, name, value, checked, text, extra = "") => `
  <label class="tick"><input type="${type}" name="${name}" value="${esc(value)}" ${checked ? "checked" : ""}><i></i><span>${esc(text)}${extra ? `<small>${esc(extra)}</small>` : ""}</span></label>`;

const choose = (id, itemId, fault) => {
  if (state.device !== id) state.faults = [];
  state.device = id;
  const jobs = jobsOf(id);
  state.item = jobs.some(i => i.id === itemId) ? itemId : jobs.length === 1 ? jobs[0].id : "";
  if (fault && !state.faults.includes(fault)) state.faults.push(fault);
  drawChoices();
};
const openForm = target => {
  $("#done").hidden = true;
  $("#form").hidden = $("#draft").hidden = false;
  $(target).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
};

const drawChoices = () => {
  const d = device();
  if (!d) Object.assign(state, { device: "", item: "", faults: [] });
  const jobs = jobsOf(state.device);
  if (state.item && !item()) state.item = jobs.length === 1 ? jobs[0].id : "";
  $("#devices").innerHTML = devices().map(x => tick("radio", "device", x.id, x.id === state.device, x.name, jobsOf(x.id).length === 1 ? priceText(jobsOf(x.id)[0]) : "")).join("");
  $("#c-job").hidden = jobs.length < 2;
  $("#jobs").innerHTML = jobs.map(i => tick("radio", "item", i.id, i.id === state.item, i.care ? "Yıllık bakım" : "Arıza var", priceText(i))).join("");
  $("#c-fault").hidden = !item() || (item().care && jobs.length > 1);
  $("#faults").innerHTML = (d?.faults || []).map(f => tick("checkbox", "fault", f, state.faults.includes(f), f)).join("");
  $("#gas-line").hidden = state.device !== "kombi";
  $("#c-brand").hidden = !d?.label;
  $("#label-hint").textContent = d?.label || "";
  drawDraft();
};

const shownFaults = () => $("#c-fault").hidden ? [] : [...state.faults, $("#f-note").value.trim()].filter(Boolean);
const hourText = h => YT.toTime(h * 60);
const slotOf = () => { if (!state.slot) return null; const [date, i] = state.slot.split("|"); const [from, to] = SITE.windows[i]; return { date, time: hourText(from), minutes: (to - from) * 60, text: `${hourText(from)}\u00a0–\u2060\u00a0${hourText(to)}` }; };
const dayName = date => date === today() ? "Bugün" : date === addDays(today(), 1) ? "Yarın" : fmt(date, { weekday: "long" });
const pressure = () => state.device === "kombi" && state.gauge?.used ? `${tr(state.gauge.value)} bar` : "";

const drawTimes = () => {
  const inHours = (date, [from, to]) => { if (!Array.isArray(SITE.hours)) return true; const open = YT.hoursFor(date); return !!open && from >= open[0] && to <= open[1]; };
  const past = (date, [from]) => date === today() && from * 60 <= new Date().getHours() * 60 + new Date().getMinutes();
  const cell = (date, w, i) => {
    const label = `${dayName(date)} ${hourText(w[0])} – ${hourText(w[1])}`;
    const id = `${date}|${i}`;
    const why = !inHours(date, w) ? "kapalı" : past(date, w) ? "geçti" : YT.isFree({ date, time: hourText(w[0]), minutes: (w[1] - w[0]) * 60 }) ? "" : "dolu";
    if (why && state.slot === id) state.slot = "";
    return why ? `<td><span class="off">${why}</span></td>` : `<td><label class="tick slot"><input type="radio" name="slot" value="${id}" ${state.slot === id ? "checked" : ""} aria-label="${label}"><i></i></label></td>`;
  };
  // Today drops out once its last window has started, fully closed days are left out.
  const days = Array.from({ length: 14 }, (_, n) => addDays(today(), n)).filter(d => SITE.windows.some(w => inHours(d, w) && !past(d, w))).slice(0, 5);
  // A window that is closed on all of these days gets no column.
  const cols = SITE.windows.map((w, i) => [w, i]).filter(([w]) => days.some(d => inHours(d, w)));
  $("#times").innerHTML = `<table><thead><tr><td></td>${cols.map(([w]) => `<th scope="col">${hourText(w[0])}<br>${hourText(w[1])}</th>`).join("")}</tr></thead><tbody>${days.map(d => `
    <tr><th scope="row">${dayName(d)}<small>${fmt(d, { day: "numeric", month: "long" })}</small></th>${cols.map(([w, i]) => cell(d, w, i)).join("")}</tr>`).join("")}</tbody></table>`;
};

// What the visitor has chosen so far: beside the form on wide screens, one line at the top of the form on phones.
const draftRows = () => {
  const slot = slotOf();
  const f = id => $(`#f-${id}`).value.trim();
  return [
    ["Cihaz", device()?.name],
    ["İş", item() && $("#c-job").hidden === false && (item().care ? "Yıllık bakım" : "Arıza")],
    ["Sorun", shownFaults().join(", ")],
    ["Su basıncı", pressure()],
    ["Marka", $("#c-brand").hidden ? "" : [f("brand"), f("model")].filter(Boolean).join(", ")],
    ["Fotoğraf", $("#c-brand").hidden || !state.photos.length ? "" : `${state.photos.length} fotoğraf`],
    ["Geliş", slot && `${dayName(slot.date)}, ${slot.text}`],
    ["Adres", f("address")],
  ].filter(([, v]) => v);
};
const drawDraft = () => {
  const rows = draftRows();
  $("#draft-rows").innerHTML = rows.length ? rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("") : "<div><dd>Henüz bir şey seçmediniz.</dd></div>";
  const slot = slotOf();
  const line = [item()?.name || device()?.name, slot && `${lower(dayName(slot.date))} ${slot.text}`, ...shownFaults().map(lower)].filter(Boolean).join(", ");
  $("#sofar").hidden = !device();
  $("#sofar").textContent = line;
};

const drawPhotos = () => {
  $("#photos").innerHTML = state.photos.map((p, i) => `<span><img src="${p}" alt="Eklediğiniz fotoğraf ${i + 1}"><button type="button" data-drop="${i}">Kaldır</button></span>`).join("");
  $("#add-photo").hidden = state.photos.length >= 3;
  drawDraft();
};
const addPhotos = async files => {
  $("#err-photo").textContent = "";
  for (const file of [...files].slice(0, 3 - state.photos.length)) {
    try { state.photos.push(await YT.photo(file)); } catch { $("#err-photo").textContent = "Bu dosya açılamadı. Telefonun kamerasıyla çekilmiş bir fotoğraf seçin."; }
  }
  drawPhotos();
};

// ---- sending ----
const errors = () => {
  const f = id => $(`#f-${id}`).value.trim();
  return Object.entries({
    device: !item() && (device() ? "Arıza mı bakım mı, seçin." : "Cihazı seçin."),
    fault: item() && !item().care && !shownFaults().length && "Sorunu işaretleyin veya yazın.",
    time: !state.slot && "Size uyan aralığı seçin.",
    address: f("address").length < 8 && "Ustanın geleceği adresi yazın.",
    name: f("name").length < 3 && "Adınızı ve soyadınızı yazın.",
    phone: !/^905\d{9}$/.test(YT.digits(f("phone"))) && "Cep telefonunu 05xx xxx xx xx biçiminde yazın.",
  }).filter(([, text]) => text);
};
const showErrors = list => {
  for (const id of ["device", "fault", "time", "address", "name", "phone"]) {
    const text = list.find(([k]) => k === id)?.[1] || "";
    $(`#err-${id}`).textContent = text;
    $(`#f-${id}`)?.setAttribute("aria-invalid", !!text);
  }
  if (!list.length) return;
  const [id] = list[0];
  const focus = $(`#f-${id}`) || { device: $(device() ? "#jobs input" : "#devices input"), fault: $("#faults input"), time: $("#times input") }[id];
  focus?.focus({ preventScroll: true });
  (focus?.closest(".field") || focus?.closest("fieldset"))?.scrollIntoView({ block: "center" });
};

const clearError = id => {
  if ($(`#err-${id}`)) $(`#err-${id}`).textContent = "";
  $(`#f-${id}`)?.removeAttribute("aria-invalid");
};

const send = () => {
  const list = errors();
  showErrors(list);
  if (list.length) return;
  const f = id => $(`#f-${id}`).value.trim();
  const slot = slotOf();
  const withBrand = !$("#c-brand").hidden;
  const summary = [
    ["Marka", withBrand && f("brand")], ["Model", withBrand && f("model")], ["Sorun", !$("#c-fault").hidden && state.faults.join(", ")],
    ["Su basıncı", pressure()], ["Adres", f("address")],
  ].filter(([, v]) => v);
  const rec = YT.add({
    name: f("name"), phone: f("phone"), note: $("#c-fault").hidden ? "" : f("note"), date: slot.date, time: slot.time, minutes: slot.minutes,
    items: [state.item], summary, ...(withBrand && state.photos.length && { photos: state.photos }),
  });
  showDone(rec, slot);
};

const showDone = (rec, slot) => {
  const rows = [["İş", item().name], ...rec.summary, rec.note && ["Not", rec.note], rec.photos && ["Fotoğraf", `${rec.photos.length} fotoğraf`],
    ["Geliş", `${fmt(slot.date, { day: "numeric", month: "long", weekday: "long" })}, ${slot.text}`], ["Ad soyad", rec.name], ["Telefon", rec.phone]].filter(Boolean);
  const text = `Merhaba, servis istiyorum.\n${rows.filter(([k]) => k !== "Fotoğraf").map(([k, v]) => `${k}: ${v}`).join("\n")}`;
  $("#done").innerHTML = `
    <header class="slip-head"><h2 tabindex="-1">Talebiniz böyle görünüyor</h2><p>Bu bir önizleme, talep ${esc(B.name)} işletmesine gönderilmedi. Yalnızca bu telefonda veya bilgisayarda duruyor.</p></header>
    <dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <div class="slip-end">
      <a class="btn" href="panel?yeni=${rec.id}" data-yt-action="panel">İşletme panelinde görün</a>
      <a class="btn line" href="${YT.wa(B.whatsapp, text)}" target="_blank" rel="noopener">Aynı talebi WhatsApp'tan yazın</a>
      <button type="button" class="link" id="again">Yeni talep yazın</button>
    </div>`;
  $("#form").hidden = $("#draft").hidden = true;
  $("#done").hidden = false;
  $("#servis").scrollIntoView({ block: "start" });
  $("#done h2").focus({ preventScroll: true });
};
const startOver = () => {
  Object.assign(state, { device: "", item: "", faults: [], photos: [], slot: "" });
  $("#form").reset();
  drawChoices(); drawTimes(); drawPhotos();
  openForm("#servis");
};

// ---- maintenance ----
const drawCare = () => {
  const list = YT.items().filter(i => i.care && i.text && SITE.devices.some(d => d.id === i.device));
  $("#bakim").hidden = !list.length;
  $('nav a[href="#bakim"]').hidden = !list.length;
  $("#care-title").textContent = list.length > 1 ? "Arıza çıkmadan yapılan işler" : "Bakım";
  $("#care").innerHTML = list.map(i => `<li><h3>${esc(i.name)}</h3><p>${esc(i.text)}</p>${priceText(i) ? `<p class="price">${esc(priceText(i))}</p>` : ""}<button type="button" class="link" data-care="${i.id}" data-device="${i.device}">${esc(i.name)} için gün seçin</button></li>`).join("");
};

// ---- events ----
$("#form").addEventListener("change", e => {
  const { name, value, checked } = e.target;
  if (e.target.type === "file") { addPhotos(e.target.files); e.target.value = ""; return; }
  if (name === "device") choose(value);
  if (name === "item") { state.item = value; drawChoices(); }
  if (name === "fault") state.faults = checked ? [...state.faults, value] : state.faults.filter(f => f !== value);
  if (name === "slot") state.slot = value;
  // Redrawing replaced the pressed radio: give the keyboard its place back.
  if (["device", "item"].includes(name)) $(`#form input[name="${name}"][value="${value}"]`)?.focus({ preventScroll: true });
  clearError({ item: "device", slot: "time" }[name] || name);
  drawDraft();
});
// While typing, not on blur: an error line that disappears on blur would move the send button away from the finger.
$("#form").addEventListener("input", e => {
  if (!e.target.matches("textarea, input:not([type=radio], [type=checkbox])")) return;
  clearError(e.target.name === "note" ? "fault" : e.target.name);
  drawDraft();
});
$("#form").addEventListener("click", e => { const i = e.target.dataset.drop; if (i !== undefined) { state.photos.splice(i, 1); drawPhotos(); } });
$("#form").addEventListener("submit", e => { e.preventDefault(); send(); });
$("#done").addEventListener("click", e => { if (e.target.id === "again") startOver(); });
$("#care").addEventListener("click", e => {
  const { care, device: id } = e.target.dataset;
  if (!care) return;
  choose(id, care);
  openForm("#c-time");
});
// "Servis isteyin" after a finished request starts from the form again.
for (const a of $$('a[href="#servis"]')) a.addEventListener("click", () => { if (!$("#done").hidden) startOver(); });
addEventListener("yt:change", () => { drawChoices(); drawTimes(); drawCare(); });

fillPage();
drawCare();
initGauge();
drawChoices();
drawTimes();
drawPhotos();

// The bar on phones leaves while the form is on screen, so it never covers a field.
new IntersectionObserver(([e]) => $("#bar").classList.toggle("away", e.isIntersecting), { rootMargin: "-35% 0px -12% 0px" }).observe($("#servis"));
