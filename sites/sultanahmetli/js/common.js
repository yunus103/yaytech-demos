(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.SA = { reduceMotion };

  // Header: solid after scrolling, hides on scroll down, returns on scroll up
  const header = document.querySelector("[data-header]");
  const dock = document.querySelector("[data-dock]");
  let lastY = window.scrollY;
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("is-solid", y > 24);
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      if (goingDown && y > 520 && !document.body.classList.contains("nav-open")) header.classList.add("is-hidden");
      else if (goingUp || y < 200) header.classList.remove("is-hidden");
    }
    if (dock) dock.classList.toggle("is-on", y > window.innerHeight * 0.6);
    lastY = y;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  // Mobile nav
  const toggle = document.querySelector("[data-nav-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  if (toggle && mobileNav) {
    const setOpen = (open) => {
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menüyü kapatın" : "Menüyü açın");
      if (open) header?.classList.remove("is-hidden");
    };
    toggle.addEventListener("click", () => setOpen(!document.body.classList.contains("nav-open")));
    mobileNav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  // Open / closed status, computed in Istanbul time (UTC+3, no DST)
  const OPEN_H = 9, CLOSE_H = 2;
  const now = new Date();
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 180) * 60000);
  const h = ist.getHours() + ist.getMinutes() / 60;
  const isOpen = h >= OPEN_H || h < CLOSE_H;
  const statusText = isOpen ? "Şu an açığız, gece 02.00'ye kadar" : "Şu an kapalıyız, sabah 09.00'da açıyoruz";
  document.querySelectorAll("[data-open-status]").forEach((el) => el.classList.toggle("is-closed", !isOpen));
  document.querySelectorAll("[data-open-text]").forEach((el) => { el.textContent = statusText; });

  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(now.getFullYear()); });

  root.classList.add("js");
})();
