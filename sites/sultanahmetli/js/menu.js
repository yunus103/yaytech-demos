(() => {
  const data = window.MENU || [];
  const I18N = window.MENU_I18N || {};
  const { reduceMotion } = window.SA;
  const root = document.querySelector("[data-menu]");
  const catsNav = document.querySelector("[data-cats]");
  const bar = document.querySelector("[data-bar]");
  const emptyMsg = document.querySelector("[data-empty]");
  const input = document.querySelector("[data-search-input]");
  const nf = new Intl.NumberFormat("tr-TR");
  const price = (n) => `₺${nf.format(n)}`;
  const UI_TR = { vejetaryen: "Vejetaryen", acili: "Acılı", paylasim: "Paylaşımlık" };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Language ---------- */
  const LANGS = ["tr", "en", "ar"];
  const readLang = () => {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    try { const s = localStorage.getItem("sa-lang"); if (LANGS.includes(s)) return s; } catch (e) { /* storage unavailable */ }
    return "tr";
  };
  let lang = readLang();
  const pack = () => (lang === "tr" ? null : I18N[lang]);
  const ui = (key, fallback) => pack()?.ui?.[key] ?? fallback;
  const tagLabel = (t) => ui(t, UI_TR[t] || t);
  const catText = (cat, field) => pack()?.cats?.[cat.id]?.[field] ?? cat[field];
  const itemText = (it, field) => pack()?.items?.[it.id]?.[field] ?? it[field];
  const tagsHtml = (tags = []) => tags.length
    ? `<span class="m-tags">${tags.map((t) => `<span class="m-tag t-${t}">${esc(tagLabel(t))}</span>`).join("")}</span>`
    : "";

  let arabicFontsLoaded = false;
  const applyStaticText = () => {
    const html = document.documentElement;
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

  const render = () => {
    byId.clear();
    let html = "";
    data.forEach((cat) => {
      const catName = catText(cat, "name");
      const note = catText(cat, "note");
      const withImg = cat.items.filter((i) => i.img);
      const without = cat.items.filter((i) => !i.img);
      const reg = (it) => {
        const entry = { ...it, name: itemText(it, "name"), desc: itemText(it, "desc"), portion: itemText(it, "portion"), cat: catName, trName: it.name };
        byId.set(it.id, entry);
        return entry;
      };
      html += `<section class="m-cat" id="${cat.id}" aria-labelledby="h-${cat.id}">
        <header class="m-cat-head"><h2 class="display" id="h-${cat.id}">${esc(catName)}</h2>${note ? `<p>${esc(note)}</p>` : ""}</header>
        <div class="m-cards">${withImg.map((raw) => {
          const it = reg(raw);
          return `<button class="m-card" type="button" data-item="${it.id}">
            <span class="m-card-media${it.cut ? " is-cut" : ""}"><img src="${it.img}" alt="${esc(it.name)}" loading="lazy" decoding="async" width="1400" height="1050">${it.portion ? `<span class="m-card-portion">${esc(it.portion)}</span>` : ""}</span>
            <span class="m-card-top"><span class="m-name">${esc(it.name)}</span><span class="m-price">${price(it.price)}</span></span>
            <span class="m-desc">${esc(it.desc)}</span>
            ${tagsHtml(it.tags?.filter((t) => t !== "paylasim"))}
          </button>`;
        }).join("")}</div>
        <ul class="m-list">${without.map((raw) => {
          const it = reg(raw);
          return `<li class="m-row" data-item-row="${it.id}">
            <div class="m-row-top"><span class="m-name">${esc(it.name)}</span><span class="m-lead" aria-hidden="true"></span><span class="m-price">${price(it.price)}</span></div>
            <p class="m-desc">${esc(it.desc)}${it.portion ? ` <span class="m-portion">${esc(it.portion)}</span>` : ""}</p>
            ${tagsHtml(it.tags)}
          </li>`;
        }).join("")}</ul>
      </section>`;
    });
    root.querySelectorAll(".m-cat").forEach((s) => s.remove());
    root.insertAdjacentHTML("beforeend", html);
    catsNav.innerHTML = data.map((c) => `<a href="#${c.id}" data-cat-link="${c.id}">${esc(catText(c, "name"))}</a>`).join("");

    // A photo that fails to load drops its media block instead of showing a broken image
    root.querySelectorAll(".m-card img").forEach((img) => {
      img.addEventListener("error", () => img.closest(".m-card-media")?.remove(), { once: true });
    });

    sections = [...root.querySelectorAll(".m-cat")];
    links = [...catsNav.querySelectorAll("a")];
    current = null;
    if (input.value) runSearch();
    track();
  };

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
          catsNav.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
        }
      } else a.removeAttribute("aria-current");
    });
  };
  let ticking = false;
  const track = () => {
    const line = bar.getBoundingClientRect().bottom + window.innerHeight * 0.25;
    let id = sections[0]?.id;
    for (const sec of sections) {
      if (sec.hidden) continue;
      if (sec.getBoundingClientRect().top <= line) id = sec.id; else break;
    }
    if (id !== current) { current = id; setActive(id); }
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(track); ticking = true; } }, { passive: true });

  const scrollToCat = (id, smooth) => {
    const target = document.getElementById(id);
    if (!target) return;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - bar.offsetHeight - 8, behavior: smooth && !reduceMotion ? "smooth" : "auto" });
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
      sec.querySelectorAll("[data-item], [data-item-row]").forEach((el) => {
        const it = byId.get(el.dataset.item || el.dataset.itemRow);
        const hit = !q || norm(`${it.name} ${it.desc} ${it.trName}`).includes(q);
        el.hidden = !hit;
        if (hit) secAny = true;
      });
      sec.hidden = !secAny;
      if (secAny) any = true;
    });
    emptyMsg.hidden = any;
  }
  input.addEventListener("input", runSearch);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") input.blur(); });
  document.querySelector("[data-search-open]").addEventListener("click", () => {
    bar.classList.add("is-searching");
    input.focus();
  });
  document.querySelector("[data-search-close]").addEventListener("click", () => {
    input.value = "";
    runSearch();
    bar.classList.remove("is-searching");
  });

  /* ---------- Detail sheet ---------- */
  const sheet = document.querySelector("[data-sheet]");
  const sMedia = sheet.querySelector("[data-sheet-media]");
  const sCat = sheet.querySelector("[data-sheet-cat]");
  const sTitle = sheet.querySelector("[data-sheet-title]");
  const sDesc = sheet.querySelector("[data-sheet-desc]");
  const sPrice = sheet.querySelector("[data-sheet-price]");
  const sTags = sheet.querySelector("[data-sheet-tags]");

  const openSheet = (id) => {
    const it = byId.get(id);
    if (!it) return;
    sMedia.className = `m-sheet-media${it.cut ? " is-cut" : ""}`;
    sMedia.innerHTML = it.img ? `<img src="${it.img}" alt="${esc(it.name)}">` : "";
    sCat.textContent = it.portion ? `${it.cat}, ${it.portion.toLocaleLowerCase(lang)}` : it.cat;
    sTitle.textContent = it.name;
    sDesc.textContent = it.desc;
    sPrice.textContent = price(it.price);
    sTags.innerHTML = (it.tags || []).map((t) => `<span class="m-tag t-${t}">${esc(tagLabel(t))}</span>`).join("");
    sheet.querySelector(".m-sheet-inner").scrollTop = 0;
    sheet.showModal();
  };
  const closeSheet = () => {
    if (!sheet.open || sheet.classList.contains("is-closing")) return;
    if (reduceMotion) { sheet.close(); return; }
    sheet.classList.add("is-closing");
    sheet.addEventListener("animationend", () => { sheet.classList.remove("is-closing"); sheet.close(); }, { once: true });
  };

  root.addEventListener("click", (e) => {
    const card = e.target.closest("[data-item]");
    if (card) openSheet(card.dataset.item);
  });
  sheet.querySelector("[data-sheet-close]").addEventListener("click", closeSheet);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeSheet(); });
  sheet.addEventListener("cancel", (e) => { e.preventDefault(); closeSheet(); });

  // Swipe down to dismiss on touch screens
  let startY = null;
  const inner = sheet.querySelector(".m-sheet-inner");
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
      try { localStorage.setItem("sa-lang", lang); } catch (e) { /* storage unavailable */ }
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
