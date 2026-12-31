// Tape measure control. The case stays put and the blade is pulled out of it to the left; the value is read
// where the blade enters the case, as on a real tape. The number on the case is an input, so typing works too.
// createTape(root, { measure: { label, unit, min, max, step }, value, onChange }) -> { set(value) }
// Without a value the blade is in the case and the reading is empty. onChange runs for the visitor's changes only.
// Pulling moves in steps, a typed number is kept as typed. A number out of range is never corrected: it stays in the
// field with the limit written below it (.size-error) and onChange gets undefined.

const measureText = (value, unit) =>
  value.toLocaleString("tr-TR", unit === "m" ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 1 });

// major: distance between two printed numbers. px: length of one unit on screen.
function tapeScale({ unit, max }) {
  if (unit === "m") return { major: 0.1, px: 300, print: v => { const cm = Math.round(v * 100); return cm % 100 ? cm : `${cm / 100} m`; } };
  return max > 40 ? { major: 10, px: 6.6, print: v => Math.round(v) } : { major: 1, px: 66, print: v => Math.round(v) };
}

const HOOK_OUT = 34;   // blade showing when nothing is measured yet, in pixels
const GLIDE = 200;     // time constant of the glide after a flick, in ms
const FLICK = 0.35;    // slower releases stop where the finger stops, in px per ms

function createTape(root, { measure, value, onChange = () => {} }) {
  const { label, unit, min, max, step } = measure;
  const { major, px, print } = tapeScale(measure);
  const stepPx = step * px;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const id = `tape-${Math.random().toString(36).slice(2, 7)}`;

  const numbers = Array.from({ length: Math.round(max / major) }, (_, i) => {
    const text = print((i + 1) * major);
    return `<b class="${/m$/.test(text) ? "metre" : ""}" style="left:${(i + 1) * major * px}px">${text}</b>`;
  });
  root.classList.add("tape");
  root.innerHTML = `
    <span class="tape-label" id="${id}">${YT.esc(label)}</span>
    <div class="tape-track" role="slider" tabindex="0" aria-labelledby="${id}" aria-describedby="${id}-error" aria-valuemin="${min}" aria-valuemax="${max}">
      <div class="tape-blade" style="width:${max * px}px; --major:${major * px}px">${numbers.join("")}</div>
    </div>
    <label class="tape-case"><input inputmode="decimal" autocomplete="off" aria-labelledby="${id}" aria-describedby="${id}-error" maxlength="6" placeholder="0"><span>${unit}</span></label>
    <small class="error size-error" id="${id}-error" role="alert"></small>`;
  const track = root.querySelector(".tape-track");
  const blade = root.querySelector(".tape-blade");
  const input = root.querySelector("input");
  const error = root.querySelector(".size-error");

  const empty = value == null;
  let pos = empty ? HOOK_OUT : value * px; // blade length outside the case, in pixels
  let exact = empty ? null : value; // a given or typed number, shown as it is instead of the nearest step
  let measured = !empty;     // false until someone pulls the tape or types, and while the typed number is out of range
  let byVisitor = false;
  let current = null;        // last value shown
  let goal = empty ? min : value; // where the blade is or is heading
  let raf = 0;
  let drag = null;

  const clamp = v => Math.min(max, Math.max(min, v));
  const round = v => Number((Math.round(v / step) * step).toFixed(2));
  const snap = v => clamp(round(v));

  // The blade rests a little on every step before it moves on, so a pull feels notched.
  const notched = p => {
    const i = p / stepPx, base = Math.round(i), d = i - base;
    return (base + Math.sign(d) * 0.5 * Math.abs(2 * d) ** 1.7) * stepPx;
  };

  function draw() {
    blade.style.transform = `translate3d(${track.clientWidth - notched(pos)}px,0,0)`;
    const v = exact ?? round(Math.min(max, Math.max(0, pos / px)));
    if (!measured || v === current) return;
    current = v;
    if (document.activeElement !== input) input.value = measureText(v, unit);
    track.setAttribute("aria-valuenow", v);
    track.setAttribute("aria-valuetext", `${measureText(v, unit)} ${unit}`);
    if (drag?.touch) navigator.vibrate?.(4);
    if (byVisitor) onChange(v);
  }

  // Exponential glide: release() projects with the same time constant, so the blade leaves the finger at the finger's speed.
  function glideTo(v) {
    goal = clamp(v);
    const target = goal * px;
    cancelAnimationFrame(raf);
    if (calm.matches) { pos = target; return draw(); }
    const from = pos, t0 = performance.now();
    const tick = now => {
      const k = Math.exp(-(now - t0) / GLIDE);
      pos = target + (from - target) * k;
      if (Math.abs(pos - target) < 0.4) pos = target;
      draw();
      if (pos !== target) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  const showError = text => {
    error.textContent = text;
    input.setAttribute("aria-invalid", !!text);
  };
  const set = (v, typedValue = null) => { measured = true; exact = typedValue; showError(""); glideTo(v); };
  const visitorSet = (v, typedValue) => { byVisitor = true; set(v, typedValue); };
  function refuse(v) {
    measured = false;
    current = null;
    showError(v > max ? `En fazla ${max} ${unit} girebilirsiniz.` : `En az ${min} ${unit} girebilirsiniz.`);
    onChange(undefined);
  }

  track.addEventListener("pointerdown", e => {
    if (e.button) return;
    cancelAnimationFrame(raf);
    drag = { x: e.clientX, pos, last: e.clientX, time: e.timeStamp, speed: 0, touch: e.pointerType === "touch" };
    track.setPointerCapture(e.pointerId);
    root.classList.add("pulling");
  });
  track.addEventListener("pointermove", e => {
    if (!drag || (!measured && Math.abs(drag.x - e.clientX) < 4)) return;
    if (!measured) showError("");
    measured = byVisitor = true;
    exact = null;
    const wanted = drag.pos + drag.x - e.clientX;
    const inside = Math.min(max * px, Math.max(0, wanted));
    pos = inside + (wanted - inside) * 0.2; // springy beyond the ends
    const dt = e.timeStamp - drag.time;
    if (dt > 0) drag.speed = 0.6 * drag.speed + 0.4 * (drag.last - e.clientX) / dt;
    drag.last = e.clientX;
    drag.time = e.timeStamp;
    draw();
  });
  const release = e => {
    if (!drag) return;
    const speed = e.timeStamp - drag.time > 80 || Math.abs(drag.speed) < FLICK ? 0 : drag.speed;
    drag = null;
    root.classList.remove("pulling");
    if (measured) glideTo(snap((pos + speed * GLIDE) / px));
  };
  track.addEventListener("pointerup", release);
  track.addEventListener("pointercancel", release);

  const KEYS = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: major * 5, PageDown: -major * 5 };
  track.addEventListener("keydown", e => {
    const next = e.key === "Home" ? min : e.key === "End" ? max : KEYS[e.key] && goal + KEYS[e.key];
    if (next === undefined) return;
    e.preventDefault();
    visitorSet(snap(next));
  });

  // "320" typed into a metre field means centimetres.
  const typed = () => {
    const v = parseFloat(input.value.replace(",", "."));
    return Number((unit === "m" && v > max && v / 100 >= min ? v / 100 : v).toFixed(unit === "m" ? 2 : 1));
  };
  input.addEventListener("focus", () => input.select());
  input.addEventListener("input", () => {
    const v = typed();
    if (v > max) refuse(v);
    else if (v >= min) visitorSet(v, v);
    else showError(""); // still typing, checked on blur
  });
  input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); input.blur(); } });
  input.addEventListener("blur", () => {
    const v = Number.isNaN(typed()) ? current : typed();
    if (v === null) { input.value = ""; return; }
    if (v < min || v > max) return refuse(v);
    input.value = measureText(v, unit);
    visitorSet(v, v);
  });

  new ResizeObserver(draw).observe(track);
  draw();
  return { set };
}
