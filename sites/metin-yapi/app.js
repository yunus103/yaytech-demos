// Page rendering from config.js. The request form lives in survey.js, the tape control in tape.js.
(() => {
  const { esc } = YT;
  const $ = id => document.getElementById(id);
  const B = SITE.business;
  const hide = (id, empty) => {
    $(id).hidden = empty;
    for (const a of document.querySelectorAll(`.nav a[href="#${id}"]`)) a.hidden = empty;
  };
  const sampleNote = img => (img.sample ? "<figcaption>Örnek görsel</figcaption>" : "");

  // ---- text and links ----
  for (const el of document.querySelectorAll("[data-text]")) {
    el.textContent = el.dataset.text.split(".").reduce((o, k) => o?.[k], SITE) ?? "";
  }
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapsQuery)}`;
  const telUrl = `tel:+${YT.digits(B.phone)}`;
  const waUrl = YT.wa(B.whatsapp, `Merhaba, ${B.name} sitesinden yazıyorum. `);
  for (const [cls, url] of [["js-maps", mapsUrl], ["js-call", telUrl], ["js-wa", waUrl]]) {
    for (const a of document.getElementsByClassName(cls)) a.href = url;
  }
  $("brand").innerHTML = SITE.images.logo ? `<img src="${esc(SITE.images.logo)}" alt="${esc(B.name)}">` : esc(B.shortName);
  $("year").textContent = new Date().getFullYear();

  // ---- hero ----
  const { hero, heroMobile } = SITE.images;
  $("hero-photo").innerHTML = `
    <picture>${heroMobile ? `<source media="(max-width: 899px)" srcset="${esc(heroMobile.src)}">` : ""}<img src="${esc(hero.src)}" alt="${esc(hero.alt)}" fetchpriority="high"></picture>${sampleNote(hero)}`;

  for (const [id, img] of [["works-photo", SITE.images.works], ["process-photo", SITE.images.process]]) {
    $(id).hidden = !img;
    if (img) $(id).innerHTML = `<img src="${esc(img.src)}" alt="${esc(img.alt)}" width="1200" height="896" loading="lazy">${sampleNote(img)}`;
  }

  const heroItem = SITE.items.find(i => i.id === SITE.copy.hero.measureItem) || SITE.items.find(i => i.measure && i.measure.unit !== "adet");
  let heroSize = heroItem.measure.value;
  const heroTape = createTape($("hero-tape"), {
    measure: { ...heroItem.measure, label: SITE.copy.hero.question },
    value: heroItem.measure.min,
    onChange: v => { heroSize = v; },
  });
  // The one moment of motion on load: the blade comes out of the case to a typical length.
  requestAnimationFrame(() => heroTape.set(heroItem.measure.value));
  $("hero-start").addEventListener("click", () => {
    if (heroSize === undefined) return $("hero-tape").querySelector("input").focus();
    Survey.start(heroItem.id, heroSize);
  });

  // ---- highlight and reviews ----
  $("highlight").hidden = !SITE.highlight;
  hide("yorumlar", !SITE.reviews.length);
  const count = B.reviewCount ? `, ${B.reviewCount} yorum` : "";
  $("rating").innerHTML = B.rating
    ? `<a href="${mapsUrl}" target="_blank" rel="noopener">Google'da ${B.rating.toLocaleString("tr-TR")} puan${count}</a>` : "";
  $("reviews").innerHTML = SITE.reviews.map(r => `
    <li><blockquote>${esc(r.text)}</blockquote><p><b>${esc(r.who)}</b>${r.job ? `<span>${esc(r.job)}</span>` : ""}</p></li>`).join("");

  // ---- before and after ----
  hide("once-sonra", !SITE.comparisons.length);
  $("comparisons").innerHTML = SITE.comparisons.map((c, i) => `
    <article class="pair" data-show="before">
      <div class="pair-head">
        <h3>${esc(c.title)}</h3>
        <div class="toggle" role="group" aria-label="${esc(c.title)}: önce veya sonra">
          <button type="button" data-side="before" aria-pressed="true">Önce</button>
          <button type="button" data-side="after" aria-pressed="false">Sonra</button>
        </div>
      </div>
      <figure>
        <div class="pair-stage">
          <img src="${esc(c.after.src)}" alt="${esc(c.after.alt)}" width="1600" height="1200" loading="lazy">
          <img class="pair-before" src="${esc(c.before.src)}" alt="${esc(c.before.alt)}" width="1600" height="1200" loading="lazy">
          <i class="pair-edge"></i>
        </div>
        ${sampleNote(c.after)}
      </figure>
      <div class="pair-side">
        <p id="changes-${i}">${c.after.sample ? "Bu örnekte değişenler" : "Değişenler"}</p>
        <ul aria-labelledby="changes-${i}">${c.changes.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>
    </article>`).join("");

  const showSide = (pair, side) => {
    pair.dataset.show = side;
    for (const b of pair.querySelectorAll("[data-side]")) b.setAttribute("aria-pressed", b.dataset.side === side);
  };
  $("comparisons").addEventListener("click", e => {
    const pair = e.target.closest(".pair");
    const button = e.target.closest("[data-side]");
    if (button) showSide(pair, button.dataset.side);
    else if (e.target.closest(".pair-stage")) showSide(pair, pair.dataset.show === "before" ? "after" : "before");
  });
  // Each pair wipes to the finished room once, when most of the photo is in view. After that only the visitor switches it.
  const reveal = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) if (isIntersecting) {
      reveal.unobserve(target);
      setTimeout(() => showSide(target.closest(".pair"), "after"), 700);
    }
  }, { threshold: 0.7 });
  for (const stage of document.querySelectorAll(".pair-stage")) reveal.observe(stage);

  // ---- works: each row adds itself to the survey request ----
  function renderWorks() {
    const items = YT.items();
    hide("isler", !items.length);
    $("price-note").textContent = items.some(i => i.price != null) ? "Kesin tutar keşiften sonra belli olur." : "Fiyat keşiften sonra belli olur.";
    $("works").innerHTML = items.map(it => `
      <li>
        <h3>${esc(it.name)}</h3>
        <p>${esc(it.text)}${it.price != null ? ` <b>${YT.money(it.price)}, ${esc(it.unit)} başına</b>` : ""}</p>
        <button type="button" class="pick" data-item="${esc(it.id)}" aria-pressed="${Survey.has(it.id)}" aria-label="${esc(it.name)} keşfe ekle">${Survey.has(it.id) ? "Eklendi" : "Keşfe ekle"}</button>
      </li>`).join("");
    renderPicked();
  }
  function renderPicked() {
    const names = Survey.picked();
    $("works-next").innerHTML = names.length ? `Seçtikleriniz: ${esc(names.join(", "))}. <a class="btn btn-main" href="#kesif">Keşif talebine geçin</a>` : "";
    $("mbar-start").textContent = names.length ? `Keşif isteyin (${names.length} iş)` : "Keşif isteyin";
  }
  $("works").addEventListener("click", e => {
    const button = e.target.closest("[data-item]");
    if (button) Survey.toggle(button.dataset.item);
  });
  addEventListener("survey:rooms", () => {
    for (const b of $("works").querySelectorAll("[data-item]")) {
      const on = Survey.has(b.dataset.item);
      b.setAttribute("aria-pressed", on);
      b.textContent = on ? "Eklendi" : "Keşfe ekle";
    }
    renderPicked();
  });
  addEventListener("yt:change", renderWorks);
  renderWorks();

  // ---- process ----
  hide("surec", !SITE.process.length);
  $("process").innerHTML = SITE.process.map(s => `<li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");
  $("offer").hidden = !SITE.offerList.length;
  $("offer-list").innerHTML = SITE.offerList.map(o => `<div><dt>${esc(o.title)}</dt><dd>${esc(o.text)}</dd></div>`).join("");

  // ---- contact ----
  const rows = [
    ["Adres", esc(B.address).replaceAll(" / ", "&nbsp;/&nbsp;")],
    ["Telefon", `<a href="${telUrl}">${esc(B.phone)}</a>`],
    ["Çalışma saatleri", esc(SITE.hoursText).replace(/[\d:]+ – [\d:]+/g, "<span>$&</span>").replace(/ (\S+)$/, "&nbsp;$1")],
    ["Çalıştığımız yerler", esc(B.areas)],
    ["Instagram", B.instagram && `<a href="https://instagram.com/${esc(B.instagram)}" target="_blank" rel="noopener">@${esc(B.instagram)}</a>`],
  ].filter(([, v]) => v);
  $("contact").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

  // ---- phone action bar: away while the hero button or the form itself is on screen ----
  const inView = new Set();
  const barWatch = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) inView[isIntersecting ? "add" : "delete"](target);
    $("mbar").classList.toggle("away", inView.size > 0);
  }, { rootMargin: "-60px 0px" }); // what the header or the bar itself would cover does not count
  barWatch.observe($("hero-start"));
  barWatch.observe($("kesif"));
})();
