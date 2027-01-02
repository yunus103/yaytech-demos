// The boiler pressure gauge: draws the instrument and lets the visitor turn the needle by its grip, by tapping the dial or with the arrow keys.
// const g = Gauge(element, { value, label, valueText: bar => "…", onChange: bar => {}, onSettle: bar => {} })
const Gauge = (el, { value, label, valueText, onChange, onSettle }) => {
  const MAX = 4, SWEEP = 270, START = -135;
  const angle = bar => START + bar / MAX * SWEEP;
  const point = (bar, r) => { const a = angle(bar) * Math.PI / 180; return [200 + r * Math.sin(a), 200 - r * Math.cos(a)].map(n => n.toFixed(2)).join(" "); };
  const arc = (from, to, r) => `M${point(from, r)} A${r} ${r} 0 ${(to - from) / MAX * SWEEP > 180 ? 1 : 0} 1 ${point(to, r)}`;

  const ticks = Array.from({ length: MAX * 10 + 1 }, (_, i) => {
    const [size, width] = i % 10 === 0 ? [22, 4.5] : i % 5 === 0 ? [16, 3] : [10, 1.6];
    return `<path d="M${point(i / 10, 134)} L${point(i / 10, 134 - size)}" stroke-width="${width}"/>`;
  }).join("");
  const numbers = Array.from({ length: MAX + 1 }, (_, bar) => { const [x, y] = point(bar, 90).split(" "); return `<text x="${x}" y="${y}" dy=".36em">${bar}</text>`; }).join("");
  const needle = "M200 62 L204.5 200 L206 232 L194 232 L195.5 200 Z";

  // Colours in here belong to the instrument (black housing, green and red zones) and do not follow the theme.
  el.innerHTML = `
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <linearGradient id="g-ring" x1=".15" y1=".05" x2=".85" y2=".95"><stop offset="0" stop-color="#5b6067"/><stop offset=".22" stop-color="#24272b"/><stop offset=".6" stop-color="#121417"/><stop offset="1" stop-color="#33373c"/></linearGradient>
        <linearGradient id="g-chrome" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#7d848b"/><stop offset=".35" stop-color="#dfe3e6"/><stop offset=".55" stop-color="#8f969c"/><stop offset="1" stop-color="#f4f6f7"/></linearGradient>
        <radialGradient id="g-face" cx=".5" cy=".5" r=".5" fx=".54" fy=".56"><stop offset=".8" stop-color="#fdfdfc"/><stop offset=".94" stop-color="#eceeee"/><stop offset="1" stop-color="#c3c8cb"/></radialGradient>
        <linearGradient id="g-glass" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <radialGradient id="g-hub" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#6a7077"/><stop offset=".5" stop-color="#22252a"/><stop offset="1" stop-color="#0c0e10"/></radialGradient>
      </defs>
      <circle cx="200" cy="200" r="170" fill="url(#g-ring)"/>
      <circle cx="200" cy="200" r="168.5" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.5"/>
      <circle cx="200" cy="200" r="149" fill="none" stroke="url(#g-chrome)" stroke-width="5"/>
      <circle cx="200" cy="200" r="146.5" fill="url(#g-face)"/>
      <path d="${arc(1, 2, 139)}" fill="none" stroke="#2c9152" stroke-width="7"/>
      <path d="${arc(2.5, 4, 139)}" fill="none" stroke="#c9302c" stroke-width="7"/>
      <g stroke="#15181b">${ticks}</g>
      <g font-size="34" font-weight="600" text-anchor="middle" fill="#15181b">${numbers}</g>
      <text x="200" y="298" font-size="25" font-weight="500" text-anchor="middle" fill="#15181b">bar</text>
      <g transform="translate(4 7)" opacity=".2"><path class="turn" d="${needle}"/><circle cx="200" cy="200" r="17"/></g>
      <path class="turn" d="${needle}" fill="#15181b"/>
      <circle cx="200" cy="200" r="17" fill="url(#g-hub)"/><circle cx="200" cy="200" r="4.5" fill="#0a0c0e"/>
      <path d="M84.3 138.5 A131 131 0 0 1 240.5 75.4 Q182.1 115.9 84.3 138.5 Z" fill="url(#g-glass)" opacity=".4"/>
    </svg>
    <div class="turn grip-arm"><span class="grip" id="grip" tabindex="0" role="slider" aria-label="${label}" aria-valuemin="0" aria-valuemax="${MAX}"><i></i></span></div>`;
  const grip = el.querySelector(".grip");
  let bar = value, dragging = false;

  const draw = (shown = bar) => el.style.setProperty("--turn", `${angle(shown).toFixed(1)}deg`);
  const set = next => {
    bar = Math.round(Math.min(MAX, Math.max(0, next)) * 10) / 10;
    draw();
    grip.setAttribute("aria-valuenow", bar);
    grip.setAttribute("aria-valuetext", valueText(bar));
    onChange(bar);
  };

  const fromPointer = e => {
    const box = el.getBoundingClientRect();
    const deg = Math.atan2(e.clientX - box.left - box.width / 2, box.top + box.height / 2 - e.clientY) * 180 / Math.PI;
    // The gap below the scale belongs to the nearer end, and a needle never jumps across it.
    const next = Math.abs(deg) > 135 ? (deg > 0 ? MAX : 0) : (deg - START) / SWEEP * MAX;
    return dragging && Math.abs(next - bar) > MAX / 2 ? bar : next;
  };
  const release = () => {
    if (!dragging) return;
    dragging = false;
    el.classList.remove("held");
    onSettle(bar);
  };
  const touched = () => el.classList.add("used");

  // The dial itself keeps vertical page scrolling (touch-action: pan-y), only the grip takes the finger at once.
  grip.addEventListener("pointerdown", e => {
    dragging = true;
    el.classList.add("held");
    touched();
    grip.setPointerCapture(e.pointerId);
  });
  grip.addEventListener("pointermove", e => dragging && set(fromPointer(e)));
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) grip.addEventListener(type, release);

  // Sideways swipe over the dial turns the needle too; a tap puts it where the finger is.
  let start = null;
  el.addEventListener("pointerdown", e => { if (!grip.contains(e.target)) start = [e.clientX, e.clientY]; });
  el.addEventListener("pointermove", e => {
    if (!start || dragging) return;
    const [x, y] = [Math.abs(e.clientX - start[0]), Math.abs(e.clientY - start[1])];
    if (x < 8 && y < 8) return;
    // Up or down first: the visitor is scrolling the page. A mouse does not scroll by dragging.
    if (y > x && e.pointerType === "touch") { start = null; return; }
    dragging = true;
    touched();
    el.classList.add("held");
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", e => start && dragging && set(fromPointer(e)));
  for (const type of ["pointerup", "pointercancel"]) el.addEventListener(type, e => {
    const tap = start && !dragging && type === "pointerup";
    start = null;
    if (tap) { touched(); set(fromPointer(e)); onSettle(bar); }
    release();
  });

  grip.addEventListener("keydown", e => {
    const next = { ArrowUp: bar + 0.1, ArrowRight: bar + 0.1, ArrowDown: bar - 0.1, ArrowLeft: bar - 0.1, PageUp: bar + 0.5, PageDown: bar - 0.5, Home: 0, End: MAX }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    touched();
    set(next);
    onSettle(bar);
  });

  set(value);
  // One sweep from zero, like a real gauge when the system is filled.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.classList.add("held");
    draw(0);
    el.getBoundingClientRect();
    el.classList.replace("held", "filling");
    requestAnimationFrame(() => draw());
    setTimeout(() => el.classList.remove("filling"), 1700);
  }
  return { get value() { return bar; }, get used() { return el.classList.contains("used"); } };
};
