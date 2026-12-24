// Mechanical odometer: digit drums as real CSS cylinders, ten faces each.
// Two kinds of motion:
//   geared: a finger or a button turns one drum; as in a car, a drum takes the next one along only while it goes from 9 to 0.
//   free:   for a typed number every drum spins to its own digit, otherwise the last drum would need thousands of turns.
function createOdometer(root, { digits = 6, step = 3, onValue }) {
  const MAX = 10 ** digits - 1;
  const DETENT = 150;                    // spring that holds a drum on its digit
  const REST = 220;                      // ms a finger rests on a drum before moving it up or down turns it
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  root.innerHTML = Array.from({ length: digits }, (_, i) => `<div class="drum" data-place="${digits - 1 - i}"><div class="cyl">${
    Array.from({ length: 10 }, (_, d) => `<b style="--d:${d}">${d}</b>`).join("")}</div></div>`).join("") + "<span>km</span>";
  const cylinders = [...root.querySelectorAll(".cyl")].reverse();   // index = place value: 0 is the units drum

  let value = 0;                         // the number the drums show or are rolling to
  let position = Array(digits).fill(0);  // turn of every drum, in digits
  let motion = null;                     // the running animation: (dt) => done
  let frame = 0, last = 0;

  const draw = () => cylinders.forEach((c, i) => c.style.setProperty("--turn", `${position[i] * 36}deg`));
  const digitAt = place => Math.floor(value / 10 ** place) % 10;
  const report = (settled, byHand = false) => onValue(value, { settled, byHand });

  const tick = now => {
    const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
    last = now;
    const done = motion?.(dt);
    draw();
    if (done) { motion = null; frame = 0; report(true); } else frame = requestAnimationFrame(tick);
  };
  const start = fn => {
    motion = fn;
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
  };

  // Heavy drum: it coasts without swinging (pull: how fast), then drops onto the digit with a short rock.
  const spring = (s, dt) => {
    const near = Math.abs(s.to - s.at) < 0.5;
    const pull = near ? DETENT : s.pull;
    const damping = 2 * Math.sqrt(pull) * (near ? 0.5 : 1);
    for (let i = 0; i < 4; i++) {
      s.speed += (pull * (s.to - s.at) - damping * s.speed) * dt / 4;
      s.at += s.speed * dt / 4;
    }
    if (Math.abs(s.to - s.at) < 0.003 && Math.abs(s.speed) < 0.05) { s.at = s.to; return true; }
    return false;
  };

  // ---- geared motion ----
  // turn: position of the driven drum counted from zero, e.g. 87.4 on the thousands drum is "87 thousand and a bit".
  const gear = { on: false, place: step, rest: 0, at: 0, speed: 0, to: 0, pull: DETENT };
  const isTurning = place => motion && gear.on && gear.place === place;
  const limit = () => (MAX - gear.rest) / 10 ** gear.place;
  const showGear = () => {
    const turn = Math.max(0, Math.min(Math.floor(limit()), gear.at));
    let whole = Math.floor(turn), carry = turn - whole;
    for (let p = gear.place; p < digits; p++) {
      position[p] = (whole % 10) + carry;
      if (whole % 10 !== 9) carry = 0;
      whole = Math.floor(whole / 10);
    }
    const next = Math.round(turn) * 10 ** gear.place + gear.rest;
    if (next !== value) { value = next; report(false, true); return true; }
    return false;
  };
  const grip = place => {
    const unit = 10 ** place;
    const moving = isTurning(place);   // keep the swing when the same drum is pushed again
    position = position.map((_, p) => digitAt(p));
    gear.rest = value % unit;
    gear.place = place;
    gear.on = true;
    if (!moving) { gear.at = Math.floor(value / unit); gear.speed = 0; }
  };
  const settle = (to, pull = DETENT) => {
    gear.pull = pull;
    gear.to = Math.max(0, Math.min(Math.floor(limit()), to));
    if (still) { gear.at = gear.to; motion = null; showGear(); draw(); report(true); return; }
    start(dt => { const done = spring(gear, dt); showGear(); return done; });
  };

  // ---- free motion ----
  const set = (number, { spins = 0 } = {}) => {
    const up = number >= value;
    gear.on = false;
    value = Math.max(0, Math.min(MAX, number));
    const drums = position.map((at, p) => {
      const from = ((at % 10) + 10) % 10, digit = digitAt(p);
      const way = up ? (digit - from + 10) % 10 : -((from - digit + 10) % 10);
      return { at: from, to: from + way + (up ? 10 : -10) * spins, speed: 0, pull: spins ? 40 : 110, wait: spins ? (digits - 1 - p) * 0.07 : 0 };
    });
    report(false);
    if (still) { position = drums.map(d => d.to); motion = null; draw(); report(true); return; }
    start(dt => {
      const done = drums.map(d => (d.wait > 0 ? ((d.wait -= dt), false) : spring(d, dt)));
      position = drums.map(d => d.at);
      return done.every(Boolean);
    });
  };

  const nudge = direction => {
    const target = isTurning(step) ? gear.to : Math.floor(value / 10 ** step);
    grip(step);
    settle(target + direction);
  };

  // ---- finger on a drum ----
  // A swipe up or down belongs to the page. A finger takes the drum when it moves sideways, or when it first rests on the digit
  // and then moves up or down. The mouse takes it at once.
  let held = false;
  const turn = (drum, start, axis) => {
    held = true;
    drum.classList.add("held");
    motion = null; cancelAnimationFrame(frame); frame = 0;
    grip(Number(drum.dataset.place));
    const face = drum.querySelector("b").offsetHeight;
    const along = axis === "x" ? ev => ev.clientX / (face * 0.5) : ev => -ev.clientY / face;
    const from = along(start), first = gear.at;
    let track = [[start.timeStamp, gear.at]];
    const move = ev => {
      gear.at = first + along(ev) - from;
      track = [...track.filter(([t]) => ev.timeStamp - t < 90), [ev.timeStamp, gear.at]];
      if (showGear()) navigator.vibrate?.(4);
      draw();
    };
    drum.addEventListener("pointermove", move);
    drum.addEventListener("lostpointercapture", ev => {
      held = false;
      drum.classList.remove("held");
      drum.removeEventListener("pointermove", move);
      const [t, at] = track[0];
      gear.speed = ev.timeStamp > t ? Math.max(-45, Math.min(45, (gear.at - at) / ((ev.timeStamp - t) / 1000))) : 0;
      settle(Math.round(gear.at + gear.speed * 0.28), 40);   // 0.28 s of coasting fits a pull of 40: the drum only ever slows down
    }, { once: true });
  };
  root.addEventListener("pointerdown", e => {
    const drum = e.target.closest(".drum");
    if (!drum || e.button || !e.isPrimary) return;
    drum.setPointerCapture(e.pointerId);
    if (e.pointerType !== "touch") { e.preventDefault(); turn(drum, e, "y"); return; }
    let now = e;
    const wait = new AbortController();
    const take = axis => { wait.abort(); navigator.vibrate?.(8); turn(drum, now, axis); };
    const rest = setTimeout(take, REST, "y");
    wait.signal.addEventListener("abort", () => clearTimeout(rest));
    drum.addEventListener("pointermove", ev => {
      now = ev;
      const x = Math.abs(ev.clientX - e.clientX), y = Math.abs(ev.clientY - e.clientY);
      if (x > 8 && x > y) take("x");
    }, { signal: wait.signal });
    drum.addEventListener("lostpointercapture", () => wait.abort(), { signal: wait.signal });   // tapped, or the page scrolls
  });
  root.addEventListener("touchmove", e => { if (held && e.cancelable) e.preventDefault(); }, { passive: false });
  root.addEventListener("contextmenu", e => { if (held) e.preventDefault(); });

  // The wheel turns a drum only after the mouse was moved onto it on purpose; a page scroll that passes by goes on.
  let armed = false, notch = 0;
  root.addEventListener("pointermove", e => { armed = e.pointerType === "mouse"; });
  root.addEventListener("pointerleave", () => { armed = false; });
  addEventListener("scroll", () => { armed = false; }, { passive: true });
  root.addEventListener("wheel", e => {
    const drum = e.target.closest(".drum");
    if (!armed || !drum) return;
    e.preventDefault();
    notch += Math.sign(e.deltaY) * Math.min(1, Math.abs(e.deltaY) / 60);
    if (Math.abs(notch) < 1) return;
    const place = Number(drum.dataset.place);
    const target = isTurning(place) ? gear.to : Math.floor(value / 10 ** place);
    grip(place);
    settle(target + Math.sign(notch));
    notch = 0;
  }, { passive: false });

  // ---- button held down: the drums run and pick up speed ----
  let holding = 0;
  const run = direction => {
    let speed = 5;
    grip(step);
    start(dt => {
      speed = Math.min(26, speed + 14 * dt);
      gear.at = Math.max(0, Math.min(Math.floor(limit()), gear.at + direction * speed * dt));
      gear.speed = direction * speed;
      showGear();
      return false;
    });
  };
  const press = direction => {
    nudge(direction);
    if (!still) holding = setTimeout(() => { holding = -1; run(direction); }, 380);
  };
  const release = direction => {
    clearTimeout(holding);
    if (holding === -1) settle(direction > 0 ? Math.ceil(gear.at + 0.3) : Math.floor(gear.at - 0.3));
    holding = 0;
  };

  draw();
  return { set, nudge, press, release };
}
