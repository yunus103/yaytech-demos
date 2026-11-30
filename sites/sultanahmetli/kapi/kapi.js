/* Gate entrance: the footage plays once and holds on the sign; scrolling walks through the doorway. */
(() => {
  const gate = document.querySelector("[data-gate]");
  if (!gate) return;
  const video = gate.querySelector("[data-gate-video]");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce) video.poster = "/kapi/img/kapi-son.webp";
  else video.play().catch(() => { video.poster = "/kapi/img/kapi-son.webp"; });
  if (reduce) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const span = gate.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, scrollY / span));
    const q = Math.min(1, Math.max(0, (p - 0.15) / 0.4));
    gate.style.setProperty("--p", p.toFixed(4));
    gate.style.setProperty("--q", q.toFixed(4));
    gate.classList.toggle("is-through", p > 0.3);
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
})();
