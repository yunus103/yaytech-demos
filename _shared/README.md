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
  { id: "kesim", name: "Saç kesimi", price: null, minutes: 45, unit: "kişi başı",
    group: "Saç",               // optional heading in the panel's price list; keep items of one group together
    repeatDays: 180 }           // optional: call the customer back this many days later (see recall)
],
panel: {
  noun: "randevu",              // lowercase, used in sentences: "Bugün için onaylı randevu yok."
  mode: "time",                 // "time": date + time, "day": whole day, "range": date to endDate
  capacity: 1,                  // jobs that may overlap on the same resource
  holdNew: true,                // false: a new request does not take the date until the owner confirms it (quotes)
  resourceLabel: "Çalışan",     // what a resource is
  resources: [{ id: "a", name: "…" }],   // staff, halls or cars; [] if none. call: true marks a request that needs somebody to come (waiter, bill): one "İlgilenildi" button instead of an approval; capacity on one of them overrides the general one;
                                // times: [{ label: "Akşam", time: "19:00", minutes: 300 }] makes "Kayıt ekle" ask for a session
  itemLabel: "Hizmet", itemsTitle: "Hizmetler ve fiyatlar", itemsTab: "Fiyatlar", prices: true, // false: no price fields, only the on/off switch
  dateLabel: "etkinlik tarihi", // optional, Müşteriler tab; default "son <noun>"
  rowFields: ["Araç", "Plaka"], // optional, summary labels shown in every record row; "Kayıt ekle" asks for them too, or for addFields: [...] if given
  arrival: 180,                 // optional, home visits: the time is the start of an arrival window of so many minutes, shown as "09:00 – 12:00", {aralik} in messages. A record can carry its own `window` text for {aralik} instead
  weekly: true,                 // optional: "Kayıt ekle" offers "Her hafta aynı saat"
  rangeWords: ["Araç gelecek", "Araç teslim edilecek"],   // optional, "range" only: what happens on the first and last day
  messages: {                   // WhatsApp texts; placeholders {ad} {tarih} {bitis} {saat} {aralik} {hizmet} {sonraki} {isletme} {adres} and any summary label, e.g. {Araç}
    confirm: { label: "Onay mesajı", text: "Merhaba {ad}, …" },   // after "Onayla"; decline: after "Reddet" or "İptal et" (has a default)
    remind: { label: "Hatırlatma", text: "…" },
    ready: { label: "Araç hazır", text: "…" },  // any other key shows on confirmed and completed records
    care: { label: "Bakım kontrolü", on: ["done"], text: "…" }   // on: the statuses it shows for ("new", "ok", "done"); resources: ["gezi"] or items: ["kesim"] limits it to records with those
  },
  recall: {                     // optional list at the end of "Talepler": past customers whose repeatDays or own `due` date is near (14 days) or past
    title: "Bakım zamanı gelenler", hint: "Son bakımı üzerinden 6 ay geçen müşteriler. Dokunun, mesajı gönderin.", message: "care"   // care: a key of messages, sent only from this list
    // early: 0, days before the date a customer is listed (default 14). every: 30, the reminder returns every 30 days (fees);
    // start: "Üye oldu", with every: a button on the record that starts the reminder, so guests who never joined are not listed
  },
  samples: [                    // shown as "örnek" in the panel; inDays is relative to today (negative = past, for recall), days > 1 makes a range, dueInDays sets `due`
    { name: "Ayşe K.", inDays: 0, time: "14:00", minutes: 45, resource: "a", items: ["kesim"], status: "ok" }
  ]
}
```

## API used by templates
- `YT.items()` visible items with the owner's prices. Listen to `yt:change` on `window` and re-render prices and availability.
- `YT.slots({ date, minutes, step, resource })` → `[{ time, free }]`; `YT.isFree({ date, time?, minutes?, endDate?, resource? })`; `YT.hoursFor(date)` → `[open, close]` or `null`.
- `const rec = YT.add({ name, phone, note, date, time?, minutes?, endDate?, resource?, items: [id], summary: [["Kişi sayısı", "250"]], photos?, due?, dates?, weekly? })` (`weekly: true` repeats on the same weekday, for regular teams or classes; `dates` are the visits of a series: the panel shows them as the row "Plan", also `{Plan}` in messages, and moves them with the date), then link to `panel?yeni=${rec.id}` with `data-yt-action="panel"`.
- A summary row labelled `Adres` opens Google Maps from the panel: use exactly this label for the customer's address.
- `panel?sekme=fiyat` opens the price list directly (also `takvim`, `musteri`).
- Helpers: `today addDays fmt money wa(phone, text) digits esc photo(file)`.
