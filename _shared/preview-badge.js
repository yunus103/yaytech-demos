// Marks the page as a design preview inside the template's footer slot:
// <span data-yt-preview>Tasarım: YayTech Studio</span>. Without this script the slot keeps its normal credit.
// Templates with an owner panel (SITE.panel) also get a slim bar on top that leads the owner to it.
(() => {
  const slot = document.querySelector("[data-yt-preview]");
  if (slot) slot.innerHTML = 'Tasarım önizlemesi: <a href="https://yaytechstudio.com" target="_blank" rel="noopener">YayTech Studio</a>';

  if (typeof SITE === "undefined" || !SITE.panel) return;
  const bar = document.createElement("div");
  bar.className = "yt-bar";
  bar.innerHTML = '<span>Size özel bir önizleme</span> <a href="panel" data-yt-action="panel">İşletme panelini gör</a>';
  bar.style.cssText = "display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:0 14px;padding:0 12px;background:#16181d;color:#fff;font:400 14px/1.35 system-ui,sans-serif;text-align:center";
  bar.lastElementChild.style.cssText = "display:inline-flex;align-items:center;min-height:44px;color:#fff;font-weight:600;text-decoration:underline;text-underline-offset:3px";
  document.body.prepend(bar);
})();
