// The balcony seen from inside, drawn to scale: panes hang in a rail, are pushed towards the wall and fold inwards there one by one.
// L and U balconies are drawn unfolded, the sides next to the front with a corner post in between. All lengths are in cm.
const Balcony = (() => {
  const PROFILE = { top: 7, bottom: 5.5, pane: 4.2, post: 7, jamb: 3.5 };
  const EYE = 420;      // distance of the viewer; folded panes stand out towards the viewer by this perspective
  const EYE_X = 0.4;    // viewer's position along a section, measured from the side where the panes are stacked
  const STOREY = 250;   // floor to ceiling; what the glazing leaves of it is drawn as the parapet below
  const KEEP = { top: 26, fold: 30, text: 30, names: 22, height: 44, grip: 48 }; // px kept free: above, below for folded panes, for the measures and side names, right for the height, left for the open handle (outside the back-swipe zone of phones)
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  // Splits every side into equal panes no wider than the configured maximum.
  function plan({ shape, side, width, left, right, height }) {
    const part = (name, cm, stack) => {
      const panes = Math.ceil(cm / SITE.glazing.maxPanel);
      return { name, cm, stack, panes, paneCm: cm / panes };
    };
    const parts = {
      duz: () => [part("", width, "left")],
      L: () => side === "sol" ? [part("Yan", right, "left"), part("Ön", width, "left")] : [part("Ön", width, "left"), part("Yan", right, "right")],
      U: () => [part("Sol yan", left, "left"), part("Ön", width, "left"), part("Sağ yan", right, "right")],
    }[shape]();
    const total = parts.reduce((sum, p) => sum + p.cm, 0);
    return { shape, side, parts, height, total, panes: parts.reduce((sum, p) => sum + p.panes, 0), area: (total * height) / 1e4 };
  }

  function create(stage, { onMove }) {
    stage.innerHTML = `
      <div class="parapet"></div>
      <div class="frame">
        <div class="sky"><img src="${YT.esc(SITE.images.view.src)}" alt="" draggable="false"></div>
        <div class="rail rail-top"></div><div class="rail rail-bottom"></div>
        <div class="runs"></div>
        <div class="grip" tabindex="0" role="slider" aria-label="Camların açıklığı" aria-valuemin="0" aria-valuemax="100"><i></i></div>
      </div>
      <div class="dims" aria-hidden="true"></div>
      ${SITE.images.view.sample ? '<span class="view-note">Örnek görsel</span>' : ""}`;
    const frame = stage.querySelector(".frame"), runs = stage.querySelector(".runs"), grip = stage.querySelector(".grip"), dims = stage.querySelector(".dims");
    const parapet = stage.querySelector(".parapet"), note = stage.querySelector(".view-note");
    let model = null, sections = [], open = 0;

    // ---- static drawing ----
    function draw(next) {
      model = next;
      const { parts, height, total, glassMm, glass, profile } = model;
      const W = stage.clientWidth, H = stage.clientHeight, small = stage.classList.contains("small");
      const wall = W * 0.07, side = parts[0].name === "Yan" || parts[0].name === "Sol yan" ? wall : Math.max(wall, KEEP.grip);
      const freeW = W - side - KEEP.height - (parts.at(-1).stack === "right" ? wall : 0), freeH = H - KEEP.top;
      const length = total + (parts.length - 1) * PROFILE.post, storey = Math.max(height, STOREY);
      // The measures stand completely on the parapet or, when it is too low for them, completely below it.
      const text = KEEP.text + (parts.length > 1 ? KEEP.names : 0), fits = Math.min(freeW / length, freeH / storey);
      const onParapet = (storey - height) * fits >= KEEP.fold + text;
      const s = small ? Math.min(freeW / length, (freeH - 16) / height)
        : onParapet ? fits : Math.min(fits, (freeH - 10 - text) / storey, (freeH - KEEP.fold - text) / height);
      const below = (storey - height) * s, lineAt = onParapet ? KEEP.fold : Math.max(KEEP.fold, below + 10);
      const box = { w: length * s, h: height * s };
      const x0 = side + (freeW - box.w) / 2, y0 = KEEP.top + (small ? 0 : (freeH - box.h - Math.max(below, lineAt + text)) * 0.35);
      const px = (cm, min) => Math.max(min, cm * s);
      const top = px(PROFILE.top, 5), bottom = px(PROFILE.bottom, 4);

      frame.style.cssText = `left:${x0}px;top:${y0}px;width:${box.w}px;height:${box.h}px;--profile:${profile.color};--rail-top:${top}px;--rail-bottom:${bottom}px;--jamb:${px(PROFILE.jamb, 2)}px;--pane-rail:${px(PROFILE.pane, 3)}px;--tint:${glass.color};--tint-a:${glass.opacity};--edge:${px(glassMm / 10, glassMm > 12 ? 2.4 : 1.4)}px`;

      let x = 0;
      sections = parts.map(p => {
        const section = { ...p, x, w: p.cm * s, pane: p.paneCm * s, pitch: (2.6 + glassMm / 10) * s, eye: EYE * s };
        x += section.w + PROFILE.post * s;
        return section;
      });
      runs.innerHTML = sections.map((p, i) => `
        ${i ? `<div class="post" style="left:${p.x - PROFILE.post * s}px;width:${PROFILE.post * s}px"></div>` : ""}
        <div class="run" data-run="${i}" data-stack="${p.stack}" style="left:${p.x}px;width:${p.w}px;perspective:${p.eye}px;perspective-origin:${EYE_X * 100}% 42%">
          <div class="space">${`<div class="pane" style="width:${p.pane}px"><i class="glass"></i><i class="depth"></i><i class="glare"></i><i class="edge"></i></div>`.repeat(p.panes)}</div>
        </div>`).join("");
      for (const [i, p] of sections.entries()) p.panesEl = [...runs.querySelectorAll(`[data-run="${i}"] .pane`)];

      parapet.style.cssText = `left:${x0}px;top:${y0 + box.h}px;width:${box.w}px;height:${below}px`;
      if (note) note.style.cssText = `right:${W - x0 - box.w}px;bottom:${H - y0 + 4}px`;

      const line = y0 + box.h + lineAt;
      dims.innerHTML = sections.map(p => `<span class="dim-x" style="left:${x0 + p.x}px;top:${line}px;width:${p.w}px"><b>${p.cm}${p.w > 60 ? "\u00a0cm" : ""}</b>${p.name ? `<i>${p.name}</i>` : ""}</span>`).join("")
        + `<span class="dim-y" style="left:${W - KEEP.height + 16}px;top:${y0}px;height:${box.h}px"><b>${height} cm</b></span>`;
      paint();
    }

    // ---- movement ----
    // Pushing the row of panes by d: the first closed pane turns around its wall-side edge exactly as fast as the next one moves up.
    function paint() {
      for (const p of sections) {
        const step = p.pane - p.pitch, d = open * p.panes * step;
        p.panesEl.forEach((el, i) => {
          const x = Math.max(i * p.pane - d, i * p.pitch);
          const cos = clamp(((i + 1) * p.pane - d - i * p.pitch) / p.pane, 0, 1);
          const angle = cos <= p.pitch / p.pane + 0.004 ? 89 : (Math.acos(cos) * 180) / Math.PI;
          el.style.transform = `translate3d(${x.toFixed(2)}px,0,0) rotateY(${(-angle).toFixed(2)}deg)`;
          const rad = (angle * Math.PI) / 180, [, depth, glare] = el.children;
          depth.style.opacity = (0.42 * Math.sin(rad) ** 2).toFixed(3);          // glass seen from the side shows its green
          glare.style.opacity = (0.55 + 0.45 * Math.sin(2 * rad)).toFixed(3);    // and flashes once while it turns through the light
          p.free = { x: x + p.pane * Math.cos(rad), z: p.pane * Math.sin(rad) };
        });
      }
      const front = sections.find(p => p.name === "Ön") || sections[0], eyeX = front.w * EYE_X;
      const gripX = front.x + eyeX + ((front.free.x - eyeX) * front.eye) / (front.eye - front.free.z);
      grip.style.transform = `translate3d(${gripX.toFixed(1)}px,0,0)`;
      grip.setAttribute("aria-valuenow", Math.round(open * 100));
      grip.setAttribute("aria-valuetext", `Yüzde ${Math.round(open * 100)} açık`);
      onMove(open);
    }

    // A critically damped spring gives the row some weight: it trails the finger a little and never overshoots.
    let target = 0, v = 0, stiffness = 420, raf = 0, last = 0;
    const tick = now => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      v += ((target - open) * stiffness - v * 2 * Math.sqrt(stiffness)) * dt;
      open = clamp(open + v * dt, 0, 1);
      if (Math.abs(target - open) < 0.0008 && Math.abs(v) < 0.004) { open = target; v = 0; raf = 0; return paint(); }
      paint();
      raf = requestAnimationFrame(tick);
    };
    function moveTo(value, k = 420) {
      target = clamp(value, 0, 1); stiffness = k;
      if (reduceMotion.matches) { open = target; return paint(); }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }
    const snap = value => { const n = (sections.find(p => p.name === "Ön") || sections[0]).panes; return Math.round(clamp(value, 0, 1) * n) / n; };
    const toggle = () => moveTo(target > 0.95 ? 0 : 1, 16);

    // ---- drag ----
    // The panes stay under the finger; near the end of the rail the ratio grows so one stroke always opens or closes everything.
    let drag = null;
    frame.addEventListener("pointerdown", e => {
      const box = frame.getBoundingClientRect(), at = e.clientX - box.left;
      const p = sections.find(q => at <= q.x + q.w) || sections.at(-1);
      const fromWall = p.stack === "left" ? at - p.x : p.x + p.w - at;
      drag = { x: e.clientX, from: target, dir: p.stack === "left" ? -1 : 1, toOpen: Math.max(80, fromWall - 10), toClose: Math.max(80, p.w - fromWall - 6), moved: false, speed: 0, t: e.timeStamp };
      frame.setPointerCapture(e.pointerId);
    });
    frame.addEventListener("pointermove", e => {
      if (!drag) return;
      const travel = (e.clientX - drag.x) * drag.dir; // positive = towards the wall
      if (!drag.moved && Math.abs(travel) < 5) return;
      if (!drag.moved) { drag.moved = true; frame.classList.add("dragging"); }
      const value = clamp(travel > 0 ? drag.from + (travel / drag.toOpen) * (1 - drag.from) : drag.from + (travel / drag.toClose) * drag.from, 0, 1);
      drag.speed = 0.6 * drag.speed + 0.4 * ((value - target) / Math.max(8, e.timeStamp - drag.t));
      drag.t = e.timeStamp;
      moveTo(value);
    });
    const release = e => {
      if (!drag) return;
      const { moved, speed } = drag;
      drag = null;
      frame.classList.remove("dragging");
      if (moved) moveTo(snap(target + speed * 160), 90);
      else if (e.type === "pointerup") toggle();
    };
    frame.addEventListener("pointerup", release);
    frame.addEventListener("pointercancel", release);
    grip.addEventListener("keydown", e => {
      const n = sections[0].panes;
      const to = { ArrowLeft: target + 1 / n, ArrowUp: target + 1 / n, ArrowRight: target - 1 / n, ArrowDown: target - 1 / n, Home: 0, End: 1, Enter: target > 0.95 ? 0 : 1, " ": target > 0.95 ? 0 : 1 }[e.key];
      if (to == null) return;
      e.preventDefault();
      moveTo(snap(to), 90);
    });
    new ResizeObserver(() => model && draw(model)).observe(stage);

    // Shows once by itself that the panes fold: half of them open, the rest stays closed.
    function introduce() {
      const go = () => { if (!drag && target === 0) moveTo(snap(0.5), reduceMotion.matches ? 420 : 9); };
      const img = stage.querySelector("img");
      img.decode().then(() => setTimeout(go, 500), go);
    }
    return { draw, toggle, introduce, close: () => moveTo(0, 16) };
  }

  // The same front view as a plain drawing with measures. It travels with the request, so the owner opens a job drawing instead of a sentence.
  function sketch({ parts, height, total, panes, glass, profile }) {
    const W = 640, font = px => `600 ${px}px "Encode Sans", system-ui, sans-serif`;
    const s = Math.min((W - 130) / total, 300 / height);
    const h = height * s, x0 = (W - 100 - total * s) / 2, y0 = 14;
    const c = Object.assign(document.createElement("canvas"), { width: W, height: Math.round(h + 132) });
    const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    const line = (a, b, x, y) => { g.beginPath(); g.moveTo(a, b); g.lineTo(x, y); g.stroke(); };
    let x = x0;
    for (const p of parts) {
      const w = p.cm * s;
      g.fillStyle = glass.color; g.globalAlpha = Math.max(0.35, glass.opacity); g.fillRect(x, y0, w, h); g.globalAlpha = 1;
      g.strokeStyle = "#333b40"; g.lineWidth = 2;
      for (let i = 1; i < p.panes; i++) line(x + i * p.paneCm * s, y0, x + i * p.paneCm * s, y0 + h);
      g.fillStyle = profile.color; g.fillRect(x, y0, w, 11); g.fillRect(x, y0 + h - 10, w, 10);
      g.lineWidth = 3; g.strokeRect(x, y0, w, h);
      g.lineWidth = 2; line(x + 3, y0 + h + 18, x + w - 3, y0 + h + 18); line(x + 3, y0 + h + 10, x + 3, y0 + h + 26); line(x + w - 3, y0 + h + 10, x + w - 3, y0 + h + 26);
      g.fillStyle = "#17242b"; g.textAlign = "center"; g.font = font(w > 90 ? 36 : 28);
      g.fillText(p.name && w > 150 ? `${p.name} ${p.cm}` : p.cm, x + w / 2, y0 + h + 58);
      x += w;
    }
    g.lineWidth = 2; line(x + 18, y0, x + 18, y0 + h); line(x + 10, y0, x + 26, y0); line(x + 10, y0 + h, x + 26, y0 + h);
    g.textAlign = "left"; g.font = font(36); g.fillText(height, x + 32, y0 + h / 2 + 12);
    g.textAlign = "center"; g.font = font(32); g.fillText(`${panes} kanat, ${glass.name.toLocaleLowerCase("tr")} cam`, W / 2, c.height - 14);
    return c.toDataURL("image/jpeg", 0.85);
  }

  return { plan, create, sketch };
})();
