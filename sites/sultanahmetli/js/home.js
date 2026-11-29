(() => {
  const { reduceMotion } = window.SA;
  const hasIO = "IntersectionObserver" in window;

  /* ---------- Zones: objects are set down when a zone reaches the light ---------- */
  const zones = document.querySelectorAll("[data-zone]");
  if (hasIO && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-set"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -18% 0px", threshold: 0.05 });
    zones.forEach((z) => io.observe(z));
    // the first zone is already under the lamp; wait a beat for fonts so the title doesn't jump
    const first = zones[0];
    const setFirst = () => requestAnimationFrame(() => first?.classList.add("is-set"));
    Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 700))]).then(setFirst);
  } else {
    zones.forEach((z) => z.classList.add("is-set"));
  }

  /* ---------- Lamp, shadows and depth ----------
     The lamp sits a little above centre (desktop: it eases towards the cursor).
     Every object casts its shadow away from the lamp, so shadows swing as the
     table scrolls under the light. Rotated objects get the vector counter-rotated,
     because CSS filters and box-shadows are drawn in the element's own frame. */
  const root = document.documentElement;
  const casters = [...document.querySelectorAll(".cast, .cast-box")];
  const deep = [...document.querySelectorAll("[data-depth]")];
  const finePointer = window.matchMedia("(pointer: fine) and (min-width: 960px)").matches;
  const lamp = { x: 0.5, y: 0.44, tx: 0.5, ty: 0.44 };
  const readLampBase = () => {
    const cs = getComputedStyle(root);
    lamp.bx = parseFloat(cs.getPropertyValue("--lx")) / 100 || 0.5;
    lamp.by = parseFloat(cs.getPropertyValue("--ly")) / 100 || 0.44;
  };
  const totalRotation = (el) => {
    let deg = 0;
    for (let n = el; n && !n.classList?.contains("zone"); n = n.parentElement) {
      const r = getComputedStyle(n).rotate;
      if (r && r !== "none") deg += parseFloat(r) || 0;
    }
    return (deg * Math.PI) / 180;
  };
  let rotations = new Map();
  const measure = () => {
    readLampBase();
    if (!finePointer) { lamp.x = lamp.tx = lamp.bx; lamp.y = lamp.ty = lamp.by; }
    rotations = new Map(casters.map((el) => [el, totalRotation(el)]));
  };

  let frame = 0;
  const render = () => {
    frame = 0;
    const vw = window.innerWidth, vh = window.innerHeight;
    if (finePointer) {
      lamp.x += (lamp.tx - lamp.x) * 0.08;
      lamp.y += (lamp.ty - lamp.y) * 0.08;
      root.style.setProperty("--lx", `${(lamp.x * 100).toFixed(2)}%`);
      root.style.setProperty("--ly", `${(lamp.y * 100).toFixed(2)}%`);
    }
    const lx = lamp.x * vw, ly = lamp.y * vh;
    casters.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const dx = (r.left + r.width / 2 - lx) / vw;
      const dy = (r.top + r.height / 2 - ly) / vh;
      const sx = dx * 34, sy = 10 + dy * 30;
      const a = -(rotations.get(el) || 0);
      const rx = sx * Math.cos(a) - sy * Math.sin(a);
      const ry = sx * Math.sin(a) + sy * Math.cos(a);
      el.style.setProperty("--sx", `${rx.toFixed(1)}px`);
      el.style.setProperty("--sy", `${ry.toFixed(1)}px`);
    });
    if (!reduceMotion) {
      deep.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const offset = (r.top + r.height / 2 - vh / 2) * -Number(el.dataset.depth);
        el.style.setProperty("--py", `${offset.toFixed(1)}px`);
      });
    }
    if (finePointer && (Math.abs(lamp.tx - lamp.x) > 0.001 || Math.abs(lamp.ty - lamp.y) > 0.001)) request();
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(render); };

  measure();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", () => { measure(); request(); });
  if (finePointer && !reduceMotion) {
    window.addEventListener("pointermove", (e) => {
      lamp.tx = lamp.bx + (e.clientX / window.innerWidth - 0.5) * 0.3;
      lamp.ty = lamp.by + (e.clientY / window.innerHeight - 0.5) * 0.24;
      request();
    }, { passive: true });
  }
  render();

  /* ---------- Hero pour ---------- */
  const pour = document.querySelector("[data-pour]");
  if (pour && !reduceMotion) pour.play().catch(() => {});

  /* ---------- Menu book opens when it reaches the light ---------- */
  const book = document.querySelector("[data-book]");
  if (book) {
    const open = () => { book.classList.add("is-open"); setTimeout(() => { measure(); request(); }, 1700); };
    book.querySelector("[data-book-cover]")?.addEventListener("click", open);
    if (hasIO && !reduceMotion) {
      const io = new IntersectionObserver((en) => {
        if (en.some((e) => e.isIntersecting)) { open(); io.disconnect(); }
      }, { rootMargin: "0px 0px -65% 0px" }); // cover top has passed 35% of the screen, so it was seen closed
      io.observe(book.querySelector("[data-book-cover]"));
    } else {
      open();
    }
  }

  /* ---------- Serpme spread ---------- */
  const spread = document.querySelector("[data-table]");
  if (spread) {
    const dishes = [...spread.querySelectorAll(".dish")];
    let settleTimer;
    const serve = () => {
      spread.classList.remove("is-settled");
      spread.classList.add("is-served");
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => spread.classList.add("is-settled"), 1100 + dishes.length * 120);
    };
    // keep the label on screen for dishes that sit at the table's edge
    const clampTag = (tag) => {
      tag.style.transition = "none";
      tag.style.setProperty("--shift", "0px");
      const r = tag.getBoundingClientRect();
      const pad = 10, vw = document.documentElement.clientWidth;
      const shift = r.left < pad ? pad - r.left : r.right > vw - pad ? vw - pad - r.right : 0;
      tag.style.setProperty("--shift", `${shift.toFixed(1)}px`);
      void tag.offsetWidth;
      tag.style.transition = "";
    };
    const clearFocus = () => {
      spread.classList.remove("has-focus");
      dishes.forEach((d) => d.classList.remove("is-active"));
    };

    if (hasIO && !reduceMotion) {
      const io = new IntersectionObserver((en) => {
        if (en.some((e) => e.isIntersecting)) { serve(); io.disconnect(); }
      }, { threshold: 0.3 });
      io.observe(spread);
    } else {
      spread.classList.add("is-served", "is-settled");
    }

    dishes.forEach((d) => d.addEventListener("click", () => {
      const already = d.classList.contains("is-active");
      clearFocus();
      if (!already) {
        spread.classList.add("has-focus");
        dishes.forEach((x) => x.classList.toggle("is-active", x.dataset.dish === d.dataset.dish));
        spread.querySelectorAll(".dish.is-active .dish-tag").forEach(clampTag);
      }
    }));
    document.addEventListener("click", (e) => { if (!e.target.closest("[data-table]")) clearFocus(); });

  }

  /* ---------- Kitchen: plates and menu-card lines point at each other ---------- */
  const board = document.querySelector("[data-kitchen]");
  if (board) {
    const items = [...board.querySelectorAll("[data-cat]")];
    const focus = (cat) => {
      board.classList.toggle("has-focus", !!cat);
      items.forEach((el) => el.classList.toggle("is-active", el.dataset.cat === cat));
    };
    items.forEach((el) => {
      el.addEventListener("mouseenter", () => focus(el.dataset.cat));
      el.addEventListener("focus", () => focus(el.dataset.cat));
      el.addEventListener("mouseleave", () => focus(null));
      el.addEventListener("blur", () => focus(null));
    });
  }

  /* ---------- Map: load when it comes near the viewport ---------- */
  const map = document.querySelector("[data-map]");
  if (map) {
    const load = () => {
      if (map.querySelector("iframe")) return;
      const f = document.createElement("iframe");
      f.title = "Sultanahmetli konumu";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.src = "https://maps.google.com/maps?q=Sultanahmetli%20Cafe%20Restaurant%2C%20Ortaçgil%20Sk%20No%3A2%2C%20Başakşehir%2C%20İstanbul&z=16&output=embed";
      map.appendChild(f);
      f.addEventListener("load", () => map.querySelector("[data-map-load]")?.remove());
    };
    map.querySelector("[data-map-load]")?.addEventListener("click", load);
    if (hasIO) {
      const io = new IntersectionObserver((en) => {
        if (en.some((e) => e.isIntersecting)) { load(); io.disconnect(); }
      }, { rootMargin: "400px 0px" });
      io.observe(map);
    }
  }

  /* ---------- Reservation card (sends a prefilled WhatsApp message) ---------- */
  const rsv = document.querySelector("[data-reserve]");
  if (rsv) {
    const peopleOut = rsv.querySelector("[data-people]");
    const daysEl = rsv.querySelector("[data-days]");
    const timeSel = rsv.querySelector("[data-time]");
    const nameIn = rsv.querySelector("#rsv-name");
    const noteIn = rsv.querySelector("#rsv-note");
    const errEl = rsv.querySelector("[data-reserve-error]");
    const WA = "905330523853";
    let people = 2;
    let dayIndex = 0;
    let days = [];

    const istNow = () => { const n = new Date(); return new Date(n.getTime() + (n.getTimezoneOffset() + 180) * 60000); };
    const dayName = new Intl.DateTimeFormat("tr-TR", { weekday: "short" });
    const longDate = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", weekday: "long" });

    const buildDays = () => {
      const base = istNow();
      days = Array.from({ length: 7 }, (_, i) => { const d = new Date(base); d.setDate(base.getDate() + i); return d; });
      daysEl.innerHTML = days.map((d, i) => `<button type="button" class="chip" role="radio" aria-checked="${i === dayIndex}" data-day="${i}"><b>${i === 0 ? "Bugün" : i === 1 ? "Yarın" : dayName.format(d)}</b><span>${d.getDate()}</span></button>`).join("");
    };
    const slotLabel = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    const buildTimes = () => {
      const groups = [["Kahvaltı", 540, 690], ["Öğle", 720, 990], ["Akşam", 1020, 1410], ["Gece", 1440, 1500]];
      const now = istNow();
      const minAllowed = dayIndex === 0 ? now.getHours() * 60 + now.getMinutes() + 30 : 0;
      const prev = timeSel.value;
      let html = "";
      groups.forEach(([label, from, to]) => {
        let opts = "";
        for (let m = from; m <= to; m += 30) if (m >= minAllowed) opts += `<option value="${slotLabel(m)}">${slotLabel(m)}</option>`;
        if (opts) html += `<optgroup label="${label}">${opts}</optgroup>`;
      });
      timeSel.innerHTML = html || `<option value="">Bugün için saat kalmadı, yarını seçin</option>`;
      if ([...timeSel.options].some((o) => o.value === prev)) timeSel.value = prev;
      else if ([...timeSel.options].some((o) => o.value === "19:30")) timeSel.value = "19:30";
    };
    const setPeople = (n) => {
      people = Math.min(30, Math.max(1, n));
      peopleOut.textContent = String(people);
      rsv.querySelector('[data-step="-1"]').disabled = people <= 1;
    };

    /* Place card mirrors the form, so the guest sees their own table being set */
    const card = document.querySelector(".placecard");
    const pcName = card?.querySelector("[data-pc-name]");
    const pcWhen = card?.querySelector("[data-pc-when]");
    const pcParty = card?.querySelector("[data-pc-party]");
    const shortDate = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", weekday: "long" });
    const counts = ["Tek", "İki", "Üç", "Dört", "Beş", "Altı", "Yedi", "Sekiz", "Dokuz", "On", "On bir", "On iki"];
    let lastName = "";
    const updateCard = () => {
      if (!card) return;
      const name = nameIn.value.trim();
      pcName.textContent = name ? `Sayın ${name}` : "Sayın Misafirimiz";
      if (name !== lastName && name.length <= 1) { card.classList.remove("is-bump"); void card.offsetWidth; card.classList.add("is-bump"); }
      lastName = name;
      const day = dayIndex === 0 ? "Bugün" : dayIndex === 1 ? "Yarın" : shortDate.format(days[dayIndex]);
      pcWhen.textContent = timeSel.value ? `${day}, saat ${timeSel.value.replace(":", ".")}` : day;
      pcParty.textContent = `${counts[people - 1] || people} kişilik masanız hazırlanacak.`;
    };

    buildDays(); buildTimes(); setPeople(people); updateCard();
    nameIn.addEventListener("input", updateCard);
    timeSel.addEventListener("change", updateCard);

    rsv.addEventListener("click", (e) => {
      const step = e.target.closest("[data-step]");
      if (step) setPeople(people + Number(step.dataset.step));
      const chip = e.target.closest("[data-day]");
      if (chip) {
        dayIndex = Number(chip.dataset.day);
        daysEl.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-checked", String(c === chip)));
        buildTimes();
      }
      if (step || chip) updateCard();
    });

    // "Masa ayırt" links scroll to the card and give it a short glow
    document.querySelectorAll("[data-reserve-open]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      document.body.classList.remove("nav-open");
      rsv.closest("[data-zone]")?.classList.add("is-set");
      rsv.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      rsv.classList.remove("is-flash");
      setTimeout(() => rsv.classList.add("is-flash"), 500);
    }));

    rsv.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = nameIn.value.trim();
      if (!name || !timeSel.value) {
        errEl.textContent = !name ? "Lütfen adınızı yazın." : "Lütfen bir saat seçin.";
        errEl.hidden = false;
        nameIn.classList.toggle("is-invalid", !name);
        (!name ? nameIn : timeSel).focus();
        return;
      }
      errEl.hidden = true;
      nameIn.classList.remove("is-invalid");
      const lines = [
        "Merhaba, rezervasyon yapmak istiyorum.",
        `İsim: ${name}`,
        `Kişi sayısı: ${people}`,
        `Tarih: ${longDate.format(days[dayIndex])}`,
        `Saat: ${timeSel.value}`,
      ];
      if (noteIn.value.trim()) lines.push(`Not: ${noteIn.value.trim()}`);
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    });
  }
})();
