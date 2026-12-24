// Demo booking store shared by every template that has an owner panel.
// Records live in this browser's localStorage only: nothing reaches the business. A sold site swaps this file for a real backend.
//
// Record: { id, status, createdAt, name, phone, note, date, endDate?, time?, minutes?, resource?, items: [id], summary: [[label, value]], photos?: [dataURL], due?, dates?, weekly?, sample?, blocked? }
//   status: "new" | "ok" | "done" | "off". blocked: true marks time the owner closed (no customer).
//   due is the day to call this customer back (next vaccine, next service); without it the panel uses repeatDays of the items.
//   date/endDate are "YYYY-MM-DD", time is "HH:MM". Without a time the record takes the whole day; endDate makes it a range (inclusive).
const YT = (() => {
  const KEY = `yt_book_${SITE.business.name}`;
  const CONF = SITE.panel || {};
  const pad = n => String(n).padStart(2, "0");

  // ---- dates ----
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const today = () => iso(new Date());
  const fmt = (s, opts = { day: "numeric", month: "long", weekday: "long" }) => parse(s).toLocaleDateString("tr-TR", opts);
  const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + (m || 0); };
  const toTime = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  const money = n => `${Number(n).toLocaleString("tr-TR", { minimumFractionDigits: n % 1 ? 2 : 0 })} TL`;

  // ---- store ----
  // Sample bookings make the panel and the calendar readable on first open; both places label them "örnek".
  const nextOpenDay = date => {
    for (let i = 0; i < 7; i++) if (hoursFor(addDays(date, i))) return addDays(date, i);
    return date;
  };
  const sampleDates = ({ inDays = 0, days, dueInDays }) => {
    const date = nextOpenDay(addDays(today(), inDays));
    return { date, ...(days > 1 && { endDate: addDays(date, days - 1) }), ...(dueInDays != null && { due: addDays(today(), dueInDays) }) };
  };
  const seed = () => ({
    records: (CONF.samples || []).map((sample, i) => {
      const { inDays, days, ...r } = sample;
      return {
        items: [], summary: [], status: "ok", phone: "", note: "", ...r,
        id: `s${i}`, sample: true, createdAt: Date.now() - (i + 1) * 36e5, ...sampleDates(sample),
      };
    }),
    items: {},
    day: today(),
  });
  // Owners reopen a demo weeks later: samples move along with the calendar, real test bookings keep their dates.
  const refresh = data => {
    for (const r of data.records.filter(r => r.sample)) Object.assign(r, sampleDates(CONF.samples?.[r.id.slice(1)] || {}));
    data.day = today();
    return data;
  };
  // memory doubles as a parse cache (a time grid asks for the list dozens of times) and as the store in private mode.
  let memory = null, raw = null;
  const read = () => {
    let stored = null;
    try { stored = localStorage.getItem(KEY); } catch {}
    if (!memory || stored !== raw) {
      try { memory = JSON.parse(stored) || memory || seed(); } catch { memory = memory || seed(); }
      raw = stored;
    }
    return memory.day === today() ? memory : refresh(memory);
  };
  const write = data => {
    memory = data;
    raw = JSON.stringify(data);
    try { localStorage.setItem(KEY, raw); } catch { raw = null; }
    dispatchEvent(new CustomEvent("yt:change"));
  };
  const update = fn => { const data = read(); const out = fn(data); write(data); return out; };

  const list = () => read().records;
  const add = rec => {
    const record = { items: [], summary: [], status: "new", note: "", phone: "", ...rec, id: Math.random().toString(36).slice(2, 8), createdAt: Date.now() };
    update(d => { d.records.push(record); });
    if (!record.blocked && !record.manual) dispatchEvent(new CustomEvent("yt:booking", { detail: record }));
    return record;
  };
  const patch = (id, changes) => update(d => { Object.assign(d.records.find(r => r.id === id) || {}, changes); });
  const remove = id => update(d => { d.records = d.records.filter(r => r.id !== id); });
  const clearSamples = () => update(d => { d.records = d.records.filter(r => !r.sample); });

  // SITE.items with the owner's own price and visibility edits from the panel on top.
  const items = ({ all = false } = {}) => {
    const edits = read().items;
    return (SITE.items || []).map(it => ({ ...it, ...edits[it.id] })).filter(it => all || !it.hidden);
  };
  const editItem = (id, changes) => update(d => { d.items[id] = { ...d.items[id], ...changes }; });

  // ---- availability ----
  const span = r => {
    const day = parse(r.date).getTime() / 6e4;
    if (r.time) return [day + toMin(r.time), day + toMin(r.time) + (r.minutes || 60)];
    return [day, parse(addDays(r.endDate || r.date, 1)).getTime() / 6e4];
  };
  // weekly: true also covers the same weekday in every later week.
  const covers = (r, day) => r.date <= day && (day <= (r.endDate || r.date) || (Boolean(r.weekly) && parse(day).getDay() === parse(r.date).getDay()));
  const overlapping = ({ resource, ...slot }) => {
    const [a, b] = span(slot);
    return list().filter(r => {
      if (r.id === slot.id || r.status === "off" || (r.status === "new" && CONF.holdNew === false) || (resource && r.resource && r.resource !== resource)) return false;
      const [c, d] = span(r.weekly && covers(r, slot.date) ? { ...r, date: slot.date } : r);
      return a < d && c < b;
    });
  };
  // slot: { date, time?, minutes?, endDate?, resource? }. SITE.panel.capacity allows several jobs at once (default 1), a resource can set its own;
  // holdNew: false keeps a date open until the owner confirms (quote requests).
  const isFree = slot => {
    const limit = CONF.resources?.find(r => r.id === slot.resource)?.capacity || CONF.capacity || 1;
    if (slot.date < today()) return false;
    if (slot.time && slot.date === today() && toMin(slot.time) <= new Date().getHours() * 60 + new Date().getMinutes()) return false;
    // Whole days are checked one by one: jobs on different days of a range must not add up.
    for (let date = slot.date; date <= (slot.endDate || slot.date); date = addDays(date, 1)) {
      const hits = overlapping({ ...slot, date, endDate: undefined });
      if (hits.some(r => r.blocked) || hits.length >= limit) return false;
    }
    return true;
  };

  // SITE.hours is Monday-first: [open, close] in whole hours or null for a closed day. Unknown hours fall back to 10-19.
  const hoursFor = date => (Array.isArray(SITE.hours) ? SITE.hours[(parse(date).getDay() + 6) % 7] : [10, 19]);
  const slots = ({ date, minutes = 60, step = 30, resource }) => {
    const open = hoursFor(date);
    if (!open) return [];
    const out = [];
    for (let m = open[0] * 60; m + minutes <= open[1] * 60; m += step) {
      const time = toTime(m);
      out.push({ time, free: isFree({ date, time, minutes, resource }) });
    }
    return out;
  };

  // ---- contact ----
  const digits = phone => {
    const d = String(phone || "").replace(/\D/g, "").replace(/^00/, "");
    return d.length === 12 && d.startsWith("90") ? d : d.length === 11 && d.startsWith("0") ? `9${d}` : d.length === 10 ? `90${d}` : "";
  };
  const wa = (phone, text) => `https://wa.me/${digits(phone)}?text=${encodeURIComponent(text)}`;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  // Shrinks a picked photo so several fit into localStorage.
  const photo = async file => {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 640 / Math.max(bmp.width, bmp.height));
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.6);
  };

  // Another tab (site and panel side by side) changed the store.
  addEventListener("storage", e => { if (e.key === KEY) dispatchEvent(new CustomEvent("yt:change")); });

  return { iso, parse, addDays, today, fmt, toMin, toTime, money, list, add, patch, remove, clearSamples, items, editItem, isFree, overlapping, covers, hoursFor, slots, digits, wa, esc, photo };
})();
