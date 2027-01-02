// Pet grooming: size line-up, services per size, grooming and hotel booking.
// Bookings go to the shared demo store (YT, /_shared/booking.js); nothing is sent to the business.
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const { esc, fmt, today, addDays, money } = YT;
const B = SITE.business;
const P = SITE.panel;
const get = path => path.split(".").reduce((o, k) => o?.[k], SITE);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const resource = id => (P.resources?.some(r => r.id === id) ? id : undefined);
const GROOM = resource("kuafor");
const HOTEL = resource("otel");
const DAYS_PER_PAGE = 5;

const state = {
  kind: "bakim",
  size: (SITE.sizes.find(s => s.selected) || SITE.sizes[0]).id,
  service: SITE.services[0].id,
  answers: {},                  // question id -> option index
  date: "", time: "",
  days: DAYS_PER_PAGE,
  openDays: new Set(),          // days whose full list of hours is shown
  stayDate: addDays(today(), 1), nights: 2, vaccine: "",
  photos: {},
  sent: null                    // id of the booking just made
};

// ---- small helpers ----
const sizeOf = id => SITE.sizes.find(s => s.id === id);
const serviceName = item => SITE.services.find(s => s.id === item.service).name;
const duration = min => [Math.floor(min / 60) && `${Math.floor(min / 60)} saat`, min % 60 && `${min % 60} dk`].filter(Boolean).join(" ");
const dayName = (date, opts) => (date === today() ? "Bugün, " : date === addDays(today(), 1) ? "Yarın, " : "") + fmt(date, opts);
// "25 – 28 Aralık", or "29 Aralık – 2 Ocak" across two months.
const dayRange = (from, to) => `${fmt(from, from.slice(0, 7) === to.slice(0, 7) ? { day: "numeric" } : { day: "numeric", month: "long" })} – ${fmt(to, { day: "numeric", month: "long" })}`;
const picture = (img, cls = "", loading = "lazy") => `<figure class="${cls}"><img src="${esc(img.src)}" alt="${esc(img.alt)}" loading="${loading}" decoding="async">${img.sample ? "<figcaption>Örnek görsel</figcaption>" : ""}</figure>`;
const goTo = el => { el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }); el.focus({ preventScroll: true }); };
const pageWa = () => YT.wa(B.whatsapp, `Merhaba ${B.name}, bir sorum var: `);

// The item rows behind the services of one size, with the owner's prices from the panel.
const servicesOf = size => YT.items().filter(i => i.service && (!i.size || i.size === size));
const chosenItem = () => servicesOf(state.size).find(i => i.service === state.service);
const questionsOf = service => SITE.questions.filter(q => !q.services || q.services.includes(service));
const extraMinutes = () => questionsOf(state.service).reduce((sum, q) => sum + (q.options[state.answers[q.id]]?.extraMinutes || 0), 0);
const minutesNeeded = () => (chosenItem()?.minutes || 0) + extraMinutes();
// The van needs time between two doors: the hour is blocked for the care and the drive, the visitor is told both.
const minutesBlocked = () => minutesNeeded() + SITE.travelMinutes;
const stayEnd = () => addDays(state.stayDate, state.nights);
const stayFree = () => YT.isFree({ date: state.stayDate, endDate: stayEnd(), resource: HOTEL });

// ---- fixed content ----
function fillStatic() {
  $$("[data-text]").forEach(el => { const v = get(el.dataset.text); el.textContent = v || ""; if (!v) el.hidden = true; });
  const shown = { hotel: SITE.hotel, reviews: SITE.reviews.length, works: SITE.works.length, samples: P.samples?.length };
  $$("[data-needs]").forEach(el => { el.hidden = !shown[el.dataset.needs]; });
  // " / " in an address must not start a new line.
  $(".contact address").textContent = B.address.replace(/ \/ /g, "\u00a0/\u00a0");
  $("[data-brand]").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.shortName);
  $("#highlight").hidden = !SITE.highlight;
  fillLinks();
  fillWorks();
  if (SITE.hotel) fillHotel();
  $("#reviews").innerHTML = SITE.reviews.map(r => `<blockquote><p>${esc(r.text)}</p><cite>${esc(r.who)}</cite></blockquote>`).join("");
}

function fillLinks() {
  const maps = B.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery || B.address)}`;
  $$("[data-tel]").forEach(a => { a.href = `tel:${B.phone.replace(/[^\d+]/g, "")}`; });
  $$("[data-wa]").forEach(a => { a.href = pageWa(); });
  $$("[data-maps]").forEach(a => { a.href = maps; });
  $$("[data-insta]").forEach(a => { a.hidden = !B.instagram; a.href = `https://www.instagram.com/${B.instagram}/`; });
  if (!B.rating || !B.reviewCount) return;
  $("#rating").hidden = false;
  $("#rating").innerHTML = `Google puanı ${B.rating.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}, ${B.reviewCount.toLocaleString("tr-TR")} yorum${B.ratingDate ? ` (${esc(B.ratingDate).replaceAll(" ", "&nbsp;")})` : ""}. <a href="${esc(maps)}" target="_blank" rel="noopener">Google yorumlarını okuyun</a>`;
}

function fillWorks() {
  $("#works").innerHTML = SITE.works.map(w => `<article>${picture(w.image)}<div><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div></article>`).join("");
}

function fillHotel() {
  $("#hotel-photo").innerHTML = picture(SITE.images.otel);
  $("#bring").hidden = !SITE.hotel.bring.length;
  $("#bring ul").innerHTML = SITE.hotel.bring.map(b => `<li>${esc(b)}</li>`).join("");
}

// ---- size line-up ----
// Widths in cm come from the pictures; the stylesheet turns cm into pixels, so every animal shares one scale.
function buildLineup() {
  const widths = SITE.sizes.map(({ image, heightCm }) => heightCm * image.width / image.height);
  const root = $("#lineup");
  root.style.setProperty("--sum", widths.slice(0, -1).reduce((a, b) => a + b, 0).toFixed(1));
  root.style.setProperty("--last", widths.at(-1).toFixed(1));
  root.style.setProperty("--gaps", widths.length - 1);
  root.style.setProperty("--tallest", Math.max(...SITE.sizes.map(s => s.heightCm)));
  // The heading may use the free wall above the smaller half of the row.
  root.style.setProperty("--low", Math.max(...SITE.sizes.slice(0, Math.ceil(SITE.sizes.length / 2)).map(s => s.heightCm)));
  root.insertAdjacentHTML("beforeend", `<div class="row">${SITE.sizes.map((s, i) => `
    <label class="animal" style="--w:${widths[i].toFixed(1)};--h:${s.heightCm};z-index:${SITE.sizes.length - i}">
      <input type="radio" name="hero-size" value="${s.id}" class="sr" ${s.id === state.size ? "checked" : ""}>
      <img src="${esc(s.image.src)}" width="${s.image.width}" height="${s.image.height}" alt="" fetchpriority="high">
      <span>${esc(s.short)}</span>
    </label>`).join("")}${SITE.sizes.some(s => s.image.sample) ? "<small>Örnek görseller</small>" : ""}</div>`);
}

function renderCare() {
  const size = sizeOf(state.size);
  const rows = servicesOf(state.size);
  const longest = Math.max(...SITE.items.map(i => i.minutes || 0));
  // The answer to the tap stands in the heading: on a short phone screen the first row is below the bar.
  $("#care-title").textContent = `${size.name} için ${[serviceName(rows[0]).toLocaleLowerCase("tr"), duration(rows[0].minutes)].map(t => t.replaceAll(" ", "\u00a0")).join(" ")} sürer`;
  $("#care-example").innerHTML = [size.weight && `<b>${esc(size.weight)}</b>`, esc(size.example)].filter(Boolean).join(", ");
  const list = $("#services");
  // Rows are kept between sizes so the bars grow from the old length to the new one.
  if ($$("li", list).map(li => li.dataset.service).join() !== rows.map(r => r.service).join()) {
    list.innerHTML = rows.map(r => {
      const s = SITE.services.find(x => x.id === r.service);
      return `<li data-service="${s.id}"><div class="what"><b>${esc(s.name)}</b><span>${esc(s.text)}</span></div>
        <div class="time"><span></span><i></i></div><span class="price"></span><button type="button" class="btn line" data-pick="${s.id}" aria-label="${esc(s.name)} seçin">Seçin</button></li>`;
    }).join("");
  }
  rows.forEach((r, i) => {
    const li = list.children[i];
    $(".time i", li).style.setProperty("--part", (r.minutes / longest).toFixed(3));
    $(".time span", li).textContent = duration(r.minutes);
    $(".price", li).textContent = r.price == null ? "" : money(r.price);
  });
  const ask = YT.wa(B.whatsapp, `Merhaba ${B.name}, bakım fiyatını öğrenmek istiyorum. Hayvanımın boyu: ${size.name}.`);
  list.classList.toggle("priced", rows.some(r => r.price != null));
  $("#care-note").innerHTML = `${SITE.sampleMinutes ? "Önizleme: süreler örnektir, işletmenin verdiği sürelerle değiştirilir." : "Süreler yaklaşıktır, tüyün durumuna göre değişir."}${rows.some(r => r.price == null) ? ` <a href="${ask}" target="_blank" rel="noopener">Fiyat için yazın</a>` : ""}`;
}

// ---- booking: choices ----
const chip = (name, value, label, checked, small = "") => `<label class="chip"><input type="radio" class="sr" name="${name}" value="${esc(value)}" ${checked ? "checked" : ""}><span>${esc(label)}${small ? `<small>${esc(small)}</small>` : ""}</span></label>`;

function renderChoices() {
  $("#f-kind .chips").innerHTML = chip("kind", "bakim", "Kuaför", state.kind === "bakim", "Yıkama, tıraş, tırnak") + chip("kind", "otel", "Pet oteli", state.kind === "otel", "Gece konaklama");
  $("#f-size .chips").innerHTML = SITE.sizes.map(s => chip("size", s.id, s.short, s.id === state.size)).join("");
  $("#f-service .chips").innerHTML = servicesOf(state.size).map(i => chip("service", i.service, serviceName(i), i.service === state.service)).join("");
  $("#f-vaccine .chips").innerHTML = ["Var", "Yok"].map(v => chip("vaccine", v, v, v === state.vaccine)).join("");
  $("#questions").innerHTML = questionsOf(state.service).map(q => `
    <fieldset class="group"><legend>${esc(q.label)}</legend>${q.hint ? `<p class="hint">${esc(q.hint)}</p>` : ""}
      <div class="chips">${q.options.map((o, i) => chip(`q-${q.id}`, i, o.name, state.answers[q.id] === i)).join("")}</div></fieldset>`).join("");
  $$("[data-kind]").forEach(el => { el.hidden = el.dataset.kind !== state.kind; });
  $("#send").textContent = state.kind === "bakim" ? "Randevu isteğini gönderin" : "Otel isteğini gönderin";
}

// ---- booking: day and hour ----
const slotsOf = date => YT.slots({ date, minutes: minutesBlocked(), step: 30, resource: GROOM });
// Four free hours spread over the day say more than the first four of the morning.
const spread = list => (list.length <= 4 ? list : [0, 1, 2, 3].map(i => list[Math.round(i * (list.length - 1) / 3)]));

function dayRow(date) {
  const all = slotsOf(date);
  const free = all.filter(s => s.free);
  const open = state.openDays.has(date);
  const shown = open ? free : spread(free);
  if (state.date === date && state.time && !shown.some(s => s.time === state.time)) shown.push({ time: state.time });
  shown.sort((a, b) => a.time.localeCompare(b.time));
  const gap = () => YT.slots({ date, minutes: 15, step: 30, resource: GROOM }).some(s => s.free);
  const why = !YT.hoursFor(date) ? "Kapalı" : free.length ? "" : gap() ? "Bu süreye uygun boş saat yok" : date === today() ? "Bugün için boş saat kalmadı" : "Dolu";
  const rest = free.length - shown.length;
  return `<li class="${free.length ? "" : "none"}"><b>${esc(dayName(date, { day: "numeric", month: "long", weekday: "long" }))}</b>
    ${free.length ? `<div class="hours">${shown.map(s => `<label class="chip hour"><input type="radio" class="sr" name="hour" value="${date} ${s.time}" ${state.date === date && state.time === s.time ? "checked" : ""}><span>${s.time}</span></label>`).join("")}</div>
      ${rest > 0 ? `<button type="button" class="text" data-open-day="${date}">${rest} boş saat daha</button>` : ""}` : `<p>${why}</p>`}</li>`;
}

function renderDays() {
  if (state.time && !YT.isFree({ date: state.date, time: state.time, minutes: minutesBlocked(), resource: GROOM })) {
    state.date = state.time = "";
    $("#e-time").textContent = "Seçtiğiniz saat bu süreye yetmiyor, yeni bir saat seçin.";
  }
  $("#time-hint").textContent = `Bakım için ${duration(minutesNeeded())}, yol için ${duration(SITE.travelMinutes)} ayrılıyor. Aşağıdaki saatler bu süreye uygun ve boş.`;
  $("#days").innerHTML = Array.from({ length: state.days }, (_, i) => dayRow(addDays(today(), i))).join("");
  $("#more-days").hidden = state.days >= 40;
}

function renderStay() {
  if (!SITE.hotel) return;
  const input = $("#stay-date");
  input.min = today();
  input.value = state.stayDate;
  $("#nights").textContent = `${state.nights} gece`;
  $('[data-nights="-1"]').disabled = state.nights === 1;
  const free = stayFree();
  $("#stay-info").dataset.free = free;
  $("#stay-info").textContent = free
    ? `Yer var. ${fmt(state.stayDate)} günü bırakın, ${fmt(stayEnd())} günü alın.`
    : "Bu günlerde yer yok. Başka bir gün veya daha az gece deneyin.";
  const price = YT.items().find(i => i.id === "otel")?.price;
  $("#hotel-price").hidden = price == null;
  $("#hotel-price").textContent = price == null ? "" : `Gecesi ${money(price)}`;
}

// ---- booking: what is chosen so far ----
function chosenRows() {
  const size = sizeOf(state.size).name;
  const { price } = state.kind === "otel" ? YT.items().find(i => i.id === "otel") || {} : chosenItem();
  const cost = n => (price == null ? [] : [["Fiyat", money(price * n)]]);
  if (state.kind === "otel") return [["Hayvan", size], ["Günler", dayRange(state.stayDate, stayEnd())], ["Konaklama", `${state.nights} gece`], ...cost(state.nights)];
  return [["Hayvan", size], ["İş", serviceName(chosenItem())], ["Süre", duration(minutesNeeded())], ...cost(1), ["Gün ve saat", state.time ? `${fmt(state.date)}, ${state.time}` : ""]];
}

function renderSlip() {
  $("#slip").innerHTML = `<h3>Seçtikleriniz</h3><dl>${chosenRows().map(([k, v]) => `<div class="${v ? "" : "empty"}"><dt>${k}</dt><dd>${esc(v || "Seçilmedi")}</dd></div>`).join("")}</dl>`;
}

function render() {
  if (!chosenItem()) state.service = servicesOf(state.size)[0]?.service;
  renderCare();
  renderChoices();
  renderDays();
  renderStay();
  renderSlip();
  renderMine();
  if (state.sent) renderDone();
}

// ---- booking: send ----
const showError = (id, text) => { $(`#e-${id}`).textContent = text; $(`#${id}`)?.setAttribute("aria-invalid", Boolean(text)); };

function check() {
  const mobile = YT.digits($("#phone").value).slice(2);
  const errors = {
    time: state.kind === "bakim" && !state.time ? "Bir saat seçin." : "",
    vaccine: state.kind === "otel" && !state.vaccine ? "Var veya Yok seçin." : "",
    pet: $("#pet").value.trim() ? "" : "Hayvanınızın adını yazın.",
    address: $("#address").value.trim().length > 9 ? "" : "Aracın geleceği adresi yazın.",
    name: $("#name").value.trim().length > 1 ? "" : "Adınızı yazın.",
    phone: /^5\d{9}$/.test(mobile) ? "" : "Cep numaranızı 05 ile başlayarak yazın."
  };
  for (const [id, text] of Object.entries(errors)) showError(id, text);
  return Object.keys(errors).find(id => errors[id]);
}

function bookingRecord() {
  const base = { name: $("#name").value.trim(), phone: $("#phone").value.trim(), note: $("#note").value.trim() };
  const animal = [["Hayvan", $("#pet").value.trim()], ["Cinsi", $("#breed").value.trim()], ["Adres", $("#address").value.trim().replace(/\s+/g, " ")]];
  if (state.kind === "otel") {
    return { ...base, resource: HOTEL, items: ["otel"], date: state.stayDate, endDate: stayEnd(),
      summary: [...animal, ["Boy", sizeOf(state.size).name], ["Süre", `${state.nights} gece`], ["Beslenme", $("#feeding").value.trim()], ["Aşı karnesi", state.vaccine]].filter(([, v]) => v) };
  }
  const photos = [["now", "bugünkü hali"], ["wish", "istenen kesim"]].filter(([k]) => state.photos[k]);
  return { ...base, resource: GROOM, items: [chosenItem().id], date: state.date, time: state.time, minutes: minutesBlocked(),
    photos: photos.map(([k]) => state.photos[k]),
    // "İş" repeats the service without the size for the messages to the customer.
    summary: [...animal, ["İş", serviceName(chosenItem()).toLocaleLowerCase("tr")], ["Süre", duration(minutesNeeded())], ...questionsOf(state.service).map(q => [q.row, q.options[state.answers[q.id]]?.name]), ["Fotoğraflar", photos.map(([, label]) => label).join(", ")]].filter(([, v]) => v) };
}

function send() {
  const wrong = check();
  if (wrong) {
    goTo($(`#f-${wrong}`) || $(`#${wrong}`).closest("label"));
    $(`#${wrong}`)?.focus({ preventScroll: true });
    return;
  }
  if (state.kind === "otel" && !stayFree()) return goTo($("#stay-info").closest(".group"));
  state.sent = YT.add(bookingRecord()).id;
  render();
  goTo($("#done h2"));
}

// ---- after the booking ----
const itemName = r => r.items.map(id => SITE.items.find(i => i.id === id)?.name).filter(Boolean).join(", ");
const jobOf = r => r.summary.find(([k]) => k === "İş")?.[1];
const petOf = r => r.summary.find(([k]) => k === "Hayvan")?.[1] || r.name;
const STATUS = { new: "Onay bekliyor", ok: "Onaylandı", done: "Tamamlandı", off: "İptal edildi" };
const HEADLINE = { new: "için isteğiniz onay bekliyor", ok: "listeye yazıldı", done: "listeye yazıldı", off: "için isteğiniz iptal edildi" };
const NEXT_STEP = {
  new: "İşletme onayladığında bu sayfada \"Onaylandı\" yazar. Araç ancak onaydan sonra yola çıkar.",
  ok: "Randevunuz onaylandı, araç bu saatte kapınızda olacak.",
  done: "Bu iş tamamlandı.",
  off: "Araç bu saatte gelmeyecek. Başka bir gün isteyebilirsiniz."
};
const whenOf = r => (r.endDate ? `${fmt(r.date)} gününden ${fmt(r.endDate)} gününe kadar` : `${fmt(r.date)}, saat ${r.time}`);

// The visitor's own bookings on this phone. The status is the one the owner sets in the panel.
function renderMine() {
  const mine = YT.list().filter(r => !r.sample && !r.manual && !r.blocked && (r.endDate || r.date) >= today() && r.status !== "done").sort((a, b) => a.date.localeCompare(b.date));
  $("#mine").hidden = !mine.length;
  $("#mine").innerHTML = mine.map(r => `<p class="wrap"><span><b>${esc(petOf(r))}</b>, ${esc(whenOf(r))}</span><strong data-status="${r.status}">${STATUS[r.status]}</strong></p>`).join("");
}

// The day as the business sees it: the visitor's own row is written out, the others only say "Dolu".
function dayList(rec) {
  const rows = YT.list().filter(r => r.date === rec.date && r.time && r.status !== "off" && !r.blocked && r.resource === rec.resource).sort((a, b) => a.time.localeCompare(b.time));
  return `<div class="daylist"><h3>${esc(fmt(rec.date))} listesi</h3><ol>${rows.map(r => `<li class="${r.id === rec.id ? "own" : ""}"><b>${r.time}</b><span>${r.id === rec.id ? esc([petOf(r), jobOf(r), r.status === "new" && "onay bekliyor"].filter(Boolean).join(", ")) : "Dolu"}</span></li>`).join("")}</ol></div>`;
}

const requestText = r => [`Merhaba ${B.name}, ${r.endDate ? "otel için yer" : "randevu"} istiyorum.`, whenOf(r), itemName(r), ...r.summary.filter(([k]) => !["Fotoğraflar", "İş"].includes(k)).map(([k, v]) => `${k}: ${v}`), r.note && `Not: ${r.note}`, `${r.name}, ${r.phone}`].filter(Boolean).join("\n");

function renderDone() {
  const r = YT.list().find(x => x.id === state.sent);
  $("#book-live").hidden = Boolean(r);
  $("#done").hidden = !r;
  if (!r) { state.sent = null; return; }
  $("#done").innerHTML = `
    <div>
      <h2 tabindex="-1">${esc(petOf(r))} ${HEADLINE[r.status]}</h2>
      <p class="done-when">${esc(whenOf(r))}</p>
      <p class="done-status">${r.endDate && r.status === "ok" ? "Yeriniz onaylandı, bu günlerde bırakabilirsiniz." : NEXT_STEP[r.status]}</p>
      <p class="preview-note">Bu bir önizlemedir. İsteğiniz işletmeye gönderilmedi, yalnızca bu cihazda duruyor.</p>
      <div class="done-links">
        <a class="btn solid" href="panel?yeni=${r.id}" data-yt-action="panel">İşletme bunu panelinde böyle görür</a>
        <a class="btn line" href="${esc(YT.wa(B.whatsapp, requestText(r)))}" target="_blank" rel="noopener">WhatsApp'tan gönderin</a>
        <button type="button" class="text" data-again>Başka bir randevu isteyin</button>
      </div>
    </div>
    ${r.time ? dayList(r) : ""}`;
}

function startAgain() {
  Object.assign(state, { sent: null, date: "", time: "", answers: {}, photos: {} });
  for (const id of ["pet", "breed", "note", "feeding"]) $(`#${id}`).value = "";
  $$(".photo").forEach(resetPhoto);
  $("#done").hidden = true;
  $("#book-live").hidden = false;
  render();
  goTo($("#book-title"));
}

// ---- photos ----
function resetPhoto(label) {
  label.style.backgroundImage = "";
  label.classList.remove("has");
  $("b", label).textContent = "Fotoğraf ekleyin";
}

async function addPhoto(input) {
  const label = input.closest("[data-photo]");
  const file = input.files[0];
  if (!file) return;
  try {
    state.photos[label.dataset.photo] = await YT.photo(file);
    label.style.backgroundImage = `url(${state.photos[label.dataset.photo]})`;
    label.classList.add("has");
    $("b", label).textContent = "Değiştirin";
    $("#e-photo").textContent = "";
  } catch {
    $("#e-photo").textContent = "Bu dosya açılamadı, başka bir fotoğraf deneyin.";
  }
}

// ---- events ----
const PICK = {
  "hero-size": v => { state.size = v; },
  size: v => { state.size = v; $(`#lineup [value="${v}"]`).checked = true; },
  service: v => { state.service = v; },
  kind: v => { state.kind = v; },
  vaccine: v => { state.vaccine = v; },
  hour: v => { [state.date, state.time] = v.split(" "); }
};

document.addEventListener("change", e => {
  const { name, value, id, type } = e.target;
  if (type === "file") return addPhoto(e.target);
  if (id === "stay-date") state.stayDate = value >= today() ? value : today();
  else if (name?.startsWith("q-")) state.answers[name.slice(2)] = Number(value);
  else if (PICK[name]) PICK[name](value);
  else return;
  $("#e-time").textContent = "";
  if (name === "vaccine") showError("vaccine", "");
  render();
  // The chips were drawn again: give the keyboard its place back.
  if (type === "radio") $(`input[name="${name}"][value="${value}"]`)?.focus({ preventScroll: true });
});

document.addEventListener("click", e => {
  const el = e.target.closest("button");
  if (!el) return;
  const { pick, nights, openDay } = el.dataset;
  if (pick) { Object.assign(state, { service: pick, kind: "bakim" }); startFrom("#f-service"); }
  if ("bookHotel" in el.dataset) { state.kind = "otel"; startFrom("#f-size"); }
  if (nights) { state.nights = Math.min(60, Math.max(1, state.nights + Number(nights))); render(); }
  if (openDay) { state.openDays.add(openDay); renderDays(); }
  if (el.id === "more-days") { state.days += 7; renderDays(); }
  if ("again" in el.dataset) startAgain();
});

// Coming from a service row or the hotel section: the choice is already made, continue right there.
function startFrom(sel) {
  state.sent = null;
  $("#done").hidden = true;
  $("#book-live").hidden = false;
  render();
  goTo($(sel));
}

$("#form").addEventListener("submit", e => { e.preventDefault(); send(); });
$("#form").addEventListener("input", e => { if (["pet", "address", "name", "phone"].includes(e.target.id)) showError(e.target.id, ""); });
addEventListener("yt:change", render);

// The bottom bar leads to the booking; inside the booking it would only cover the form.
new IntersectionObserver(([e]) => $("#bar").classList.toggle("away", e.isIntersecting), { rootMargin: "0px 0px -30% 0px" }).observe($("#randevu"));

fillStatic();
buildLineup();
render();
