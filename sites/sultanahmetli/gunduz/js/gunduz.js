(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Istanbul time (UTC+3, no DST); the head script already applied any ?saat= override.
  const istNow = () => { const n = new Date(); return new Date(n.getTime() + (n.getTimezoneOffset() + 180) * 60000); };
  const h = Number(root.dataset.saat);
  const clockText = `${String(Math.floor(h)).padStart(2, "0")}.${String(Math.floor((h % 1) * 60 + 1e-6)).padStart(2, "0")}`;
  const isOpen = h >= 9 || h < 2;

  /* ---------- Open / closed status ---------- */
  const statusText = isOpen ? "Şu an açığız, gece 02.00'ye kadar buradayız." : "Şu an kapalıyız, sabah 09.00'da açıyoruz.";
  document.querySelectorAll("[data-status]").forEach((el) => el.classList.toggle("is-closed", !isOpen));
  document.querySelectorAll("[data-status-text]").forEach((el) => { el.textContent = statusText; });
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(istNow().getFullYear()); });

  /* ---------- Where the current hour falls in the day ---------- */
  const hh = h < 2 ? h + 24 : h;
  const bands = [
    ["s0900", 9, 12, ""],
    ["s1230", 12, 16, "öğle yemeği bölümüne"],
    ["s1600", 16, 20, "ikindi bölümüne"],
    ["s2000", 20, 23, "ocakbaşı bölümüne"],
    ["s2300", 23, 26, "gece bölümüne"],
  ];
  const band = bands.find(([, from, to]) => hh >= from && hh < to);
  const nowId = band ? band[0] : "s0200";
  const nowSec = document.getElementById(nowId);
  const nowEl = nowSec?.querySelector("[data-now]");
  if (nowEl) {
    nowEl.querySelector("[data-now-text]").textContent = isOpen ? `Şimdi saat ${clockText}.` : `Saat ${clockText}, şu an kapalıyız.`;
    nowEl.hidden = false;
    nowEl.classList.toggle("is-closed", !isOpen);
    nowSec.classList.add("is-now");
  }
  const jump = document.querySelector("[data-jump]");
  if (jump && band && band[3]) {
    jump.href = `#${nowId}`;
    jump.querySelector("[data-jump-text]").textContent = `Saat ${clockText}, ${band[3]} geçin.`;
    jump.hidden = false;
  }

  /* ---------- Scroll: header and dock follow the tone under them, the window light fades ---------- */
  const hd = document.querySelector("[data-hd]");
  const dock = document.querySelector("[data-dock]");
  const sections = [...document.querySelectorAll(".cover-sec, .hour")];
  if (root.dataset.vakit === "aksam") document.querySelector(".cover-sec").dataset.tone = "dark";
  const form = document.querySelector("#rezervasyon");
  const toneAt = (y) => sections.find((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom > y; })?.dataset.tone || "dark";
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    hd.classList.toggle("is-solid", y > 12);
    hd.dataset.tone = toneAt(hd.offsetHeight);
    const fr = form.getBoundingClientRect();
    const nearForm = fr.top < vh * 0.9 && fr.bottom > 0;
    dock.classList.toggle("is-on", y > vh * 0.7 && !nearForm);
    dock.dataset.tone = toneAt(vh - 40);
    if (!reduceMotion) root.style.setProperty("--drift", Math.min(1, y / (vh * 3)).toFixed(4));
    root.style.setProperty("--sun", Math.max(0, 1 - y / (vh * 2.6)).toFixed(3));
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ---------- Plates settle onto the table (text is never hidden) ---------- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    root.classList.add("js-rv");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px 25% 0px" });
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
  }

  /* ---------- Map: loads only when asked ---------- */
  const map = document.querySelector("[data-map]");
  map?.querySelector("[data-map-load]")?.addEventListener("click", () => {
    if (map.querySelector("iframe")) return;
    const f = document.createElement("iframe");
    f.title = "Sultanahmetli konumu";
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.src = "https://maps.google.com/maps?q=Sultanahmetli%20Cafe%20Restaurant%2C%20Orta%C3%A7gil%20Sk%20No%3A2%2C%20Ba%C5%9Fak%C5%9Fehir%2C%20%C4%B0stanbul&z=16&output=embed";
    map.appendChild(f);
    map.classList.add("is-loaded");
  });

  /* ---------- Reservation: builds a prefilled WhatsApp message ---------- */
  const rsv = document.querySelector("[data-rsv]");
  if (!rsv) return;
  const WA = "905330523853";
  const peopleOut = rsv.querySelector("[data-people]");
  const daysEl = rsv.querySelector("[data-days]");
  const timeSel = rsv.querySelector("[data-time]");
  const nameIn = rsv.querySelector("#rsv-name");
  const noteIn = rsv.querySelector("#rsv-note");
  const errEl = rsv.querySelector("[data-rsv-error]");
  const dayName = new Intl.DateTimeFormat("tr-TR", { weekday: "short" });
  const longDate = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", weekday: "long" });
  let people = 2;
  let dayIndex = 0;
  let days = [];

  const buildDays = () => {
    const base = istNow();
    days = Array.from({ length: 7 }, (_, i) => { const d = new Date(base); d.setDate(base.getDate() + i); return d; });
    daysEl.innerHTML = days.map((d, i) => `<button type="button" role="radio" aria-checked="${i === dayIndex}" data-day="${i}"><b>${i === 0 ? "Bugün" : i === 1 ? "Yarın" : dayName.format(d)}</b><span>${d.getDate()}</span></button>`).join("");
  };

  const slot = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const buildTimes = () => {
    const groups = [["Kahvaltı", 540, 690], ["Öğle", 720, 990], ["Akşam", 1020, 1410], ["Gece", 1440, 1500]];
    const minAllowed = dayIndex === 0 ? Math.floor(h * 60) + 30 : 0;
    const prev = timeSel.value;
    let html = "";
    groups.forEach(([label, from, to]) => {
      let opts = "";
      for (let m = from; m <= to; m += 30) if (m >= minAllowed) opts += `<option value="${slot(m)}">${slot(m)}</option>`;
      if (opts) html += `<optgroup label="${label}">${opts}</optgroup>`;
    });
    timeSel.innerHTML = html || `<option value="">Bugün için saat kalmadı, yarını seçin</option>`;
    const preferred = [prev, root.dataset.vakit === "sabah" ? "10:00" : "20:00"].find((v) => v && [...timeSel.options].some((o) => o.value === v));
    if (preferred) timeSel.value = preferred;
  };

  const setPeople = (n) => {
    people = Math.min(30, Math.max(1, n));
    peopleOut.textContent = String(people);
    rsv.querySelector('[data-step="-1"]').disabled = people <= 1;
  };

  buildDays(); buildTimes(); setPeople(people);

  rsv.addEventListener("click", (e) => {
    const step = e.target.closest("[data-step]");
    if (step) setPeople(people + Number(step.dataset.step));
    const chip = e.target.closest("[data-day]");
    if (chip) {
      dayIndex = Number(chip.dataset.day);
      daysEl.querySelectorAll("[data-day]").forEach((c) => c.setAttribute("aria-checked", String(c === chip)));
      buildTimes();
    }
  });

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
})();
