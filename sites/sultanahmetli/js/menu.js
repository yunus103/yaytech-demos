(() => {
  const data = window.MENU || [];
  const I18N = window.MENU_I18N || {};
  const { reduceMotion } = window.SA;
  const html = document.documentElement;
  const root = document.querySelector("[data-menu]");
  const catsNav = document.querySelector("[data-cats]");
  const bar = document.querySelector("[data-bar]");
  const emptyMsg = document.querySelector("[data-empty]");
  const input = document.querySelector("[data-search-input]");
  const UI_TR = { vejetaryen: "Vejetaryen", acili: "Acılı", paylasim: "Paylaşımlık" };
  const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const TILT = [-9, 7, -4, 11, -6, 5];
  // Intrinsic sizes of the cutouts, so lazy images reserve their space and nothing jumps
  const DIMS = { adana: [890, 384], baklava: [744, 743], "bal-kaymak": [616, 620], borek: [761, 562], burger: [786, 524], coffee: [564, 538], kunefe: [746, 748], lahmacun: [692, 691], menemen: [896, 606], peynir: [611, 625], pide: [500, 900], recel: [810, 330], salata: [810, 575], simit: [692, 692], "sucuk-egg": [815, 616], "tea-glass": [680, 719], zeytin: [700, 701] };
  const dims = (src) => { const d = DIMS[src.split("/").pop().replace(".webp", "")]; return d ? ` width="${d[0]}" height="${d[1]}"` : ""; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Day theme: menu links keep ?tema=gunduz, home links go to the Gündüz page ---------- */
  const isDay = html.dataset.theme === "day";
  if (isDay) {
    // Gündüz's simplified footer: the big wordmark and plain lines (the preview slot below stays as is)
    document.querySelector(".site-footer .f-top")?.insertAdjacentHTML("afterend", `
      <p class="ft-word" aria-hidden="true">Sultanahmetli</p>
      <div class="ft-lines">
        <p>Ortaçgil Sk. No:2, 34480 Başakşehir, İstanbul</p>
        <p>Her gün 09.00 ile 02.00 arası açığız.</p>
        <p><a href="tel:+902124859495">0212 485 94 95</a></p>
        <p><a href="https://wa.me/905330523853" target="_blank" rel="noopener">WhatsApp 0533 052 38 53</a></p>
        <p><a href="https://www.instagram.com/sultanahmetlirestaurant/" target="_blank" rel="noopener">Instagram</a></p>
        <p><a href="index.html">Ana sayfa</a></p>
      </div>`);
    document.querySelector(".site-footer .f-top")?.remove();
    const DAY_ANCHORS = { serpme: "s0900", mutfak: "s1230", keyif: "s2000", ziyaret: "s0200", rezervasyon: "rezervasyon" };
    document.querySelectorAll('a[href^="index.html"], a[href^="menu.html"]').forEach((a) => {
      const [path, hash] = a.getAttribute("href").split("#");
      const href = path === "index.html"
        ? `/gunduz/${hash ? `#${DAY_ANCHORS[hash] || hash}` : ""}`
        : `${path}?tema=gunduz${hash ? `#${hash}` : ""}`;
      a.setAttribute("href", href);
    });
  }

  /* ---------- Language ---------- */
  const LANGS = ["tr", "en", "ar"];
  const readLang = () => {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    // only this browsing session remembers a choice, so a shared demo device always starts in Turkish
    try { const s = sessionStorage.getItem("sa-lang"); if (LANGS.includes(s)) return s; } catch (e) { /* storage unavailable */ }
    return "tr";
  };
  let lang = readLang();
  const pack = () => (lang === "tr" ? null : I18N[lang]);
  const ui = (key, fallback) => pack()?.ui?.[key] ?? fallback;
  const tagLabel = (t) => ui(t, UI_TR[t] || t);
  const catText = (cat, field) => pack()?.cats?.[cat.id]?.[field] ?? cat[field];
  const itemText = (it, field) => pack()?.items?.[it.id]?.[field] ?? it[field];

  // Portion and tags read as one natural phrase: "2 kişilik, paylaşımlık"
  const sep = () => (lang === "ar" ? "، " : ", ");
  const words = (it, withVeg) => {
    const parts = [];
    if (it.portion) parts.push(`<span>${esc(it.portion.toLocaleLowerCase(lang))}</span>`);
    (it.tags || []).filter((t) => withVeg || t !== "vejetaryen").forEach((t) => parts.push(`<span class="t-${t}">${esc(tagLabel(t).toLocaleLowerCase(lang))}</span>`));
    return parts.join(sep());
  };
  // On the page the marker sits where a price would; vegetarian is a leaf, explained in the legend
  const markHtml = (it) => {
    const w = words(it, false);
    const leaf = it.tags?.includes("vejetaryen") ? `<svg class="m-leaf" role="img" aria-label="${esc(tagLabel("vejetaryen"))}"><use href="#i-leaf"/></svg>` : "";
    return w || leaf ? `<span class="m-mark">${w ? `<span>${w}</span>` : ""}${leaf}</span>` : "";
  };

  let arabicFontsLoaded = false;
  const applyStaticText = () => {
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    if (lang === "ar" && !arabicFontsLoaded) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500&display=swap";
      document.head.appendChild(l);
      arabicFontsLoaded = true;
    }
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (!el.dataset.tr) el.dataset.tr = el.textContent;
      el.textContent = ui(el.dataset.i18n, el.dataset.tr);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      if (!el.dataset.tr) el.dataset.tr = el.placeholder;
      el.placeholder = ui(el.dataset.i18nPh, el.dataset.tr);
    });
    document.querySelectorAll("[data-i18n-label]").forEach((el) => {
      if (!el.dataset.trLabel) el.dataset.trLabel = el.getAttribute("aria-label");
      el.setAttribute("aria-label", ui(el.dataset.i18nLabel, el.dataset.trLabel));
    });
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  };

  /* ---------- Render ---------- */
  const byId = new Map();
  let sections = [];
  let links = [];

  const itemHtml = (it, plateNo) => {
    const body = `<span class="m-line"><span class="m-name">${esc(it.name)}</span>${markHtml(it)}</span><span class="m-desc">${esc(it.desc)}</span>`;
    if (it.sig) return `<li class="m-item is-sig" data-row="${it.id}">${body}</li>`;
    if (!it.img) return `<li class="m-item" data-row="${it.id}">${body}</li>`;
    const flip = plateNo % 2 === 1 ? " is-flip" : "";
    return `<li class="m-item has-plate${flip}" data-row="${it.id}">
      <button class="m-item-btn" type="button" data-item="${it.id}"><span class="m-text">${body}</span>
        <span class="m-plate" aria-hidden="true"><img class="cast" src="${it.img}"${dims(it.img)} alt="" loading="lazy" decoding="async" style="--r:${TILT[plateNo % TILT.length]}deg"></span>
      </button>
    </li>`;
  };

  const render = () => {
    byId.clear();
    let plateNo = 0;
    const pages = data.map((cat, i) => {
      const catName = catText(cat, "name");
      const note = catText(cat, "note");
      const rows = cat.items.map((raw) => {
        const it = { ...raw, name: itemText(raw, "name"), desc: itemText(raw, "desc"), portion: itemText(raw, "portion"), trName: raw.name };
        it.sheetMeta = words(it, true);
        byId.set(it.id, it);
        return { html: itemHtml(it, it.img ? plateNo++ : plateNo), h: it.sig ? 3 : it.img ? 1.7 : 1 };
      });
      // Two columns for the open-book spread; the left one also carries the page title
      const total = rows.reduce((n, r) => n + r.h, 0) + 1.5;
      let acc = 1.5, cut = rows.length;
      for (let k = 0; k < rows.length; k++) { if (acc + rows[k].h / 2 > total / 2) { cut = k; break; } acc += rows[k].h; }
      const col = (list) => list.map((r) => r.html).join("");
      return `<section class="m-page" id="${cat.id}" aria-labelledby="h-${cat.id}">
        <header class="m-page-head">
          <h2 class="display" id="h-${cat.id}"><span class="m-num">${ROMAN[i]}</span>${esc(catName)}</h2>
          ${note ? `<p class="m-note">${esc(note)}</p>` : ""}
        </header>
        <ul class="m-items m-col-a">${col(rows.slice(0, cut))}</ul>
        <ul class="m-items m-col-b">${col(rows.slice(cut))}</ul>
      </section>`;
    }).join("");
    root.querySelectorAll(".m-page").forEach((s) => s.remove());
    root.insertAdjacentHTML("beforeend", pages);
    catsNav.innerHTML = data.map((c, i) => `<a href="#${c.id}" data-cat-link="${c.id}"><span class="m-cat-num" aria-hidden="true">${ROMAN[i]}</span>${esc(catText(c, "name"))}</a>`).join("");

    // A cutout that fails to load takes its plate with it, leaving a plain typographic row
    root.querySelectorAll(".m-plate img").forEach((img) => {
      img.addEventListener("error", () => {
        const li = img.closest(".m-item");
        li.classList.remove("has-plate", "is-flip");
        li.innerHTML = li.querySelector(".m-item-btn").innerHTML;
        li.querySelector(".m-plate")?.remove();
      }, { once: true });
    });

    sections = [...root.querySelectorAll(".m-page")];
    root.hidden = false;
    links = [...catsNav.querySelectorAll("a")];
    current = null;
    if (input.value) runSearch();
    watchPlates();
    track();
    requestShadows();
  };

  /* ---------- Plates are set down as they reach the light ---------- */
  let plateIO = null;
  const watchPlates = () => {
    const rows = root.querySelectorAll(".m-item.has-plate");
    if (!("IntersectionObserver" in window) || reduceMotion) { rows.forEach((r) => r.classList.add("is-set")); return; }
    plateIO?.disconnect();
    plateIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-set"); plateIO.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    rows.forEach((r) => plateIO.observe(r));
  };

  /* ---------- Shadows fall away from the lamp (same model as the homepage) ---------- */
  let shadowFrame = 0;
  const updateShadows = () => {
    shadowFrame = 0;
    if (isDay) return; // daylight shadows are fixed in CSS
    const vw = window.innerWidth, vh = window.innerHeight;
    const cs = getComputedStyle(html);
    const lx = (parseFloat(cs.getPropertyValue("--lx")) / 100 || 0.5) * vw;
    const ly = (parseFloat(cs.getPropertyValue("--ly")) / 100 || 0.4) * vh;
    document.querySelectorAll(".m-table .cast").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const sx = ((r.left + r.width / 2 - lx) / vw) * 34;
      const sy = 10 + ((r.top + r.height / 2 - ly) / vh) * 30;
      // drop-shadow is drawn in the element's rotated frame, so counter-rotate the vector
      const a = (-(parseFloat(getComputedStyle(el).rotate) || 0) * Math.PI) / 180;
      el.style.setProperty("--sx", `${(sx * Math.cos(a) - sy * Math.sin(a)).toFixed(1)}px`);
      el.style.setProperty("--sy", `${(sx * Math.sin(a) + sy * Math.cos(a)).toFixed(1)}px`);
    });
  };
  const requestShadows = () => { if (!shadowFrame) shadowFrame = requestAnimationFrame(updateShadows); };
  window.addEventListener("resize", requestShadows);

  /* ---------- Active category tracking ---------- */
  let current = null;
  const setActive = (id) => {
    links.forEach((a) => {
      const on = a.dataset.catLink === id;
      a.classList.toggle("is-active", on);
      if (on) {
        a.setAttribute("aria-current", "true");
        const r = a.getBoundingClientRect(), nr = catsNav.getBoundingClientRect();
        if (r.left < nr.left || r.right > nr.right - 40) {
          const left = lang === "ar" ? a.offsetLeft - nr.width + a.offsetWidth + 16 : a.offsetLeft - 16;
          catsNav.scrollTo({ left, behavior: reduceMotion ? "instant" : "smooth" });
        }
      } else a.removeAttribute("aria-current");
    });
  };
  const headerH = () => document.querySelector("[data-header]")?.offsetHeight || 0;
  const track = () => {
    // once the bar reaches the header it takes over, so the header can't shift it around
    document.body.classList.toggle("bar-stuck", bar.getBoundingClientRect().top <= headerH() && window.scrollY > 0);
    const line = bar.getBoundingClientRect().bottom + window.innerHeight * 0.25;
    let id = sections[0]?.id;
    for (const sec of sections) {
      if (sec.hidden) continue;
      if (sec.getBoundingClientRect().top <= line) id = sec.id; else break;
    }
    if (id !== current) { current = id; setActive(id); }
  };
  let ticking = false;
  window.addEventListener("scroll", () => {
    requestShadows();
    if (!ticking) { requestAnimationFrame(() => { track(); ticking = false; }); ticking = true; }
  }, { passive: true });

  const scrollToCat = (id, smooth) => {
    const target = document.getElementById(id);
    if (!target) return;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - bar.offsetHeight - 14, behavior: smooth && !reduceMotion ? "smooth" : "instant" });
    // the observer can lag behind a jump; settle the active tab on the target
    current = id; setActive(id);
  };
  catsNav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    scrollToCat(a.dataset.catLink, true);
    history.replaceState(null, "", `${location.search}#${a.dataset.catLink}`);
  });

  /* ---------- Search ---------- */
  const norm = (s) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
  function runSearch() {
    const q = norm(input.value.trim());
    let any = false;
    sections.forEach((sec) => {
      let secAny = false;
      sec.querySelectorAll("[data-row]").forEach((el) => {
        const it = byId.get(el.dataset.row);
        const hit = !q || norm(`${it.name} ${it.desc} ${it.trName}`).includes(q);
        el.hidden = !hit;
        if (hit) secAny = true;
      });
      sec.hidden = !secAny;
      if (secAny) any = true;
    });
    emptyMsg.hidden = any;
    root.hidden = !any;
    requestShadows();
  }
  // Results (or the empty message) always start right under the bar
  const body = document.querySelector("#menu-body");
  const toResults = () => {
    const top = body.getBoundingClientRect().top + window.scrollY - bar.offsetHeight;
    window.scrollTo({ top, behavior: "instant" });
    track();
  };
  // Remember where the guest was, and go back there when the search is cleared
  let preSearchY = null;
  const endSearch = () => {
    if (preSearchY !== null) window.scrollTo({ top: preSearchY, behavior: "instant" });
    preSearchY = null;
  };
  input.addEventListener("input", () => {
    if (!input.value.trim()) { runSearch(); endSearch(); return; }
    if (preSearchY === null) preSearchY = window.scrollY;
    runSearch();
    toResults();
  });
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") input.blur(); });
  document.querySelector("[data-search-open]").addEventListener("click", () => {
    bar.classList.add("is-searching");
    input.focus({ preventScroll: true });
  });
  const clearSearch = () => {
    input.value = "";
    runSearch();
    bar.classList.remove("is-searching");
    endSearch();
  };
  document.querySelector("[data-search-close]").addEventListener("click", clearSearch);
  document.querySelector("[data-search-clear]").addEventListener("click", clearSearch);

  /* ---------- Detail sheet ---------- */
  const sheet = document.querySelector("[data-sheet]");
  const inner = sheet.querySelector(".m-sheet-inner");
  const sStage = sheet.querySelector("[data-sheet-stage]");
  const sTitle = sheet.querySelector("[data-sheet-title]");
  const sDesc = sheet.querySelector("[data-sheet-desc]");
  const sMeta = sheet.querySelector("[data-sheet-meta]");

  const openSheet = (id) => {
    const it = byId.get(id);
    if (!it?.img) return;
    sStage.innerHTML = `<img src="${it.img}" alt="${esc(it.name)}">`;
    sTitle.textContent = it.name;
    sDesc.textContent = it.desc;
    sMeta.className = "m-sheet-meta";
    sMeta.innerHTML = it.sheetMeta;
    inner.scrollTop = 0;
    sheet.showModal();
  };
  const closeSheet = () => {
    if (!sheet.open || sheet.classList.contains("is-closing")) return;
    if (reduceMotion) { sheet.close(); return; }
    sheet.classList.add("is-closing");
    sheet.addEventListener("animationend", () => { sheet.classList.remove("is-closing"); sheet.close(); track(); }, { once: true });
  };

  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-item]");
    if (btn) openSheet(btn.dataset.item);
  });
  sheet.querySelector("[data-sheet-close]").addEventListener("click", closeSheet);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeSheet(); });
  sheet.addEventListener("cancel", (e) => { e.preventDefault(); closeSheet(); });

  // Swipe down to dismiss on touch screens
  let startY = null;
  sheet.addEventListener("touchstart", (e) => { startY = inner.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
  sheet.addEventListener("touchmove", (e) => {
    if (startY === null) return;
    const dy = e.touches[0].clientY - startY;
    if (dy > 0) sheet.style.transform = `translateY(${dy}px)`;
  }, { passive: true });
  sheet.addEventListener("touchend", (e) => {
    if (startY === null) return;
    const dy = e.changedTouches[0].clientY - startY;
    sheet.style.transform = "";
    startY = null;
    if (dy > 110) closeSheet();
  });

  /* ---------- Language switch ---------- */
  document.querySelectorAll("[data-lang]").forEach((b) => {
    b.addEventListener("click", () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      try { sessionStorage.setItem("sa-lang", lang); } catch (e) { /* storage unavailable */ }
      const url = new URL(location.href);
      if (lang === "tr") url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
      const keep = current;
      applyStaticText();
      render();
      if (keep && window.scrollY > bar.offsetTop) scrollToCat(keep, false);
    });
  });

  applyStaticText();
  render();
  // Deep links like menu.html#tatli land below the sticky bar
  if (location.hash) requestAnimationFrame(() => scrollToCat(location.hash.slice(1), false));
})();
