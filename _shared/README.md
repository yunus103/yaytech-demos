# Shared booking and owner panel

`booking.js` (global `YT`) stores bookings in the visitor's browser. `panel.js` + `panel.css` render the owner panel from the same data.
Templates own their booking UI; only the store and the panel are shared. Nothing is sent to the business: say so on the success screen.

## Files a template needs
- `config.js` with `SITE.items` and `SITE.panel` (below).
- `index.html`: `<script src="/_shared/booking.js" defer></script>` before the template's own `app.js`.
- `panel.html`: copy it from `templates/kuafor/panel.html`, it is identical in every template. Served at `/panel`.

## Config
```js
items: [ // services, packages or cars; the owner edits price and visibility in the panel
  { id: "kesim", name: "Saç kesimi", price: null, minutes: 45, unit: "kişi başı" }
],
panel: {
  noun: "randevu",              // lowercase, used in sentences: "Bugün için onaylı randevu yok."
  mode: "time",                 // "time": date + time, "day": whole day, "range": date to endDate
  capacity: 1,                  // jobs that may overlap on the same resource
  holdNew: true,                // false: a new request does not take the date until the owner confirms it (quotes)
  resourceLabel: "Çalışan",     // what a resource is
  resources: [{ id: "a", name: "…" }],   // staff, halls or cars; [] if none. capacity on one of them overrides the general one;
                                // times: [{ label: "Akşam", time: "19:00", minutes: 300 }] makes "Kayıt ekle" ask for a session
  itemLabel: "Hizmet", itemsTitle: "Hizmetler ve fiyatlar", itemsTab: "Fiyatlar",
  dateLabel: "etkinlik tarihi", // optional, Müşteriler tab; default "son <noun>"
  rowFields: ["Araç", "Plaka"], // optional, summary labels shown in every record row
  rangeWords: ["Araç gelecek", "Araç teslim edilecek"],   // optional, "range" only: what happens on the first and last day
  messages: {                   // WhatsApp texts; placeholders {ad} {tarih} {bitis} {saat} {hizmet} {isletme}
    confirm: { label: "Onay mesajı", text: "Merhaba {ad}, …" },   // after "Onayla"; decline: after "Reddet" or "İptal et" (has a default)
    remind: { label: "Hatırlatma", text: "…" },
    ready: { label: "Araç hazır", text: "…" },  // any other key shows on confirmed and completed records
    care: { label: "Bakım kontrolü", on: ["done"], text: "…" }   // on: the statuses it shows for ("new", "ok", "done"); resources: ["gezi"] limits it to records of those resources
  },
  samples: [                    // shown as "örnek" in the panel; inDays is relative to today, days > 1 makes a range
    { name: "Ayşe K.", inDays: 0, time: "14:00", minutes: 45, resource: "a", items: ["kesim"], status: "ok" }
  ]
}
```

## API used by templates
- `YT.items()` visible items with the owner's prices. Listen to `yt:change` on `window` and re-render prices and availability.
- `YT.slots({ date, minutes, step, resource })` → `[{ time, free }]`; `YT.isFree({ date, time?, minutes?, endDate?, resource? })`; `YT.hoursFor(date)` → `[open, close]` or `null`.
- `const rec = YT.add({ name, phone, note, date, time?, minutes?, endDate?, resource?, items: [id], summary: [["Kişi sayısı", "250"]], photos? })`, then link to `panel?yeni=${rec.id}` with `data-yt-action="panel"`.
- Helpers: `today addDays fmt money wa(phone, text) digits esc photo(file)`.
