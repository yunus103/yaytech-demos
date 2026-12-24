// Balloon garland on canvas: shaded spheres packed along a curve. The seed is fixed, so the shape never changes, only the colours do.
// Balloons.mount(canvas, { seed, runs, colors }) -> { paint(colors) }
// Coordinates are fractions of the square "set" the canvas belongs to; PAD is how far the canvas reaches outside of it.
const Balloons = (() => {
  const PAD = 0.14;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  const random = seed => () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // ---- packing ----
  // run: { cx, cy, r, from, to, a, b }: an arc in degrees whose half thickness goes from a to b, rounded off at the start.
  const along = (run, t) => {
    const deg = (run.from + (run.to - run.from) * t) * Math.PI / 180;
    return { nx: Math.cos(deg), ny: Math.sin(deg), half: (run.a + (run.b - run.a) * t) * (0.72 + 0.28 * Math.min(1, t / 0.14)) };
  };
  const place = (run, t, off) => {
    const p = along(run, t);
    return { x: run.cx + p.nx * (run.r + off), y: run.cy + p.ny * (run.r + off), half: p.half };
  };
  const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  // Three sizes like a real garland: large ones carry it, medium ones fill in, small ones sit in front of the joints.
  const TIERS = [
    { size: [0.62, 0.8], reach: 0.62, touch: 0.86, depth: 0, tries: 900 },
    { size: [0.42, 0.54], reach: 0.86, touch: 0.8, depth: 1, tries: 1200 },
    { size: [0.2, 0.28], reach: 0.98, touch: 0.84, depth: 2, tries: 1500 },
  ];
  function pack(run, rnd) {
    const out = [];
    for (const [k, tier] of TIERS.entries()) {
      for (let i = 0; i < tier.tries; i++) {
        const t = rnd();
        const half = along(run, t).half;
        const r = half * (tier.size[0] + rnd() * (tier.size[1] - tier.size[0]));
        const b = { ...place(run, t, (rnd() * 2 - 1) * half * tier.reach), r, t, tier: k, z: tier.depth + rnd() * 1.1 };
        const clash = out.some(o => gap(o, b) < (o.tier === k ? tier.touch * (o.r + r) : o.r * (k === 2 ? 0.82 : 0.78) + (k === 2 ? r * 0.35 : 0)));
        if (!clash) out.push(b);
      }
    }
    // Anything the eye could look through gets a balloon behind it.
    for (let t = 0; t <= 1; t += 0.01) for (const off of [-0.45, 0, 0.45]) {
      const half = along(run, t).half;
      const p = place(run, t, off * half);
      if (!out.some(o => gap(o, p) < o.r * 0.9)) out.push({ ...p, r: half * 0.56, t, tier: 1, z: -1 });
    }
    return out;
  }

  // First colour leads, the others follow; neighbours of the same size avoid sharing a colour when they can.
  function assign(balloons, count, rnd) {
    const share = [[1], [0.6, 0.4], [0.44, 0.34, 0.22]][count - 1];
    balloons.forEach((b, i) => {
      const near = balloons.slice(0, i).filter(o => o.tier === b.tier && gap(o, b) < (o.r + b.r) * 1.15).map(o => o.c);
      const roll = rnd();
      let c = 0, sum = share[0];
      while (roll > sum && c < count - 1) sum += share[++c];
      if (near.filter(n => n === c).length > 1) c = (c + 1) % count;
      b.c = c;
    });
  }

  // ---- shading ----
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const css = (c, a = 1) => `rgba(${c.map(v => Math.round(Math.min(255, Math.max(0, v)))).join(",")},${a})`;
  // Latex gets darker and more saturated in shadow, never grey; white falls to a cool grey.
  const shadeOf = c => [c[0] * c[0] / 255 * 0.5, c[1] * c[1] / 255 * 0.52, c[2] * c[2] / 255 * 0.64];
  const WHITE = [255, 255, 255];

  function sprite(color, size, tilt, tone) {
    const cv = Object.assign(document.createElement("canvas"), { width: size, height: size });
    const g = cv.getContext("2d");
    const R = size * 0.47;
    const base = mix(rgb(color.hex), tone > 0 ? WHITE : shadeOf(rgb(color.hex)), Math.abs(tone));
    const dark = shadeOf(base);
    g.translate(size / 2, size / 2);

    // Slightly longer than wide, narrower towards the knot.
    g.save();
    g.rotate(tilt);
    g.beginPath();
    g.moveTo(0, -R);
    g.bezierCurveTo(R * 0.58, -R, R * 0.97, -R * 0.52, R * 0.97, -R * 0.02);
    g.bezierCurveTo(R * 0.97, R * 0.52, R * 0.52, R, 0, R);
    g.bezierCurveTo(-R * 0.52, R, -R * 0.97, R * 0.52, -R * 0.97, -R * 0.02);
    g.bezierCurveTo(-R * 0.97, -R * 0.52, -R * 0.58, -R, 0, -R);
    g.restore();
    g.clip();

    const glow = (x, y, r, stops) => {
      const grad = g.createRadialGradient(x * R, y * R, 0, x * R, y * R, r * R);
      for (const [at, c] of stops) grad.addColorStop(at, c);
      g.fillStyle = grad;
      g.fillRect(-size / 2, -size / 2, size, size);
    };
    const lit = t => css(mix(base, WHITE, t));
    const low = t => css(mix(base, dark, t));

    if (color.metal) {
      glow(-0.3, -0.38, 1.62, [[0, lit(0.8)], [0.14, lit(0.5)], [0.34, lit(0.05)], [0.5, low(0.62)], [0.66, low(0.15)], [0.8, lit(0.35)], [0.92, low(0.4)], [1, low(0.8)]]);
      glow(0, 0, 1.04, [[0, css(dark, 0)], [0.78, css(dark, 0)], [1, css(dark, 0.6)]]);
    } else {
      glow(-0.3, -0.38, 1.6, [[0, lit(0.36)], [0.22, lit(0.16)], [0.46, css(base)], [0.74, low(0.46)], [1, low(0.95)]]);
      glow(0, 0, 1.04, [[0, css(dark, 0)], [0.7, css(dark, 0)], [1, css(dark, 0.42)]]);
      // Light coming back from the wall and through the latex.
      glow(0.46, 0.6, 0.62, [[0, css(mix(base, WHITE, 0.3), 0.55)], [1, css(base, 0)]]);
    }
    glow(-0.36, -0.44, 0.5, [[0, css(WHITE, 0.42)], [1, css(WHITE, 0)]]);

    // Window reflection.
    g.save();
    g.translate(-0.4 * R, -0.48 * R);
    g.rotate(-0.75);
    g.scale(1, 0.52);
    const spot = g.createRadialGradient(0, 0, 0, 0, 0, R * 0.2);
    spot.addColorStop(0, css(WHITE, 0.95));
    spot.addColorStop(0.5, css(WHITE, 0.8));
    spot.addColorStop(1, css(WHITE, 0));
    g.fillStyle = spot;
    g.fillRect(-R, -R, R * 2, R * 2);
    g.restore();
    return cv;
  }

  const shadowSprite = (() => {
    const size = 128;
    const cv = Object.assign(document.createElement("canvas"), { width: size, height: size });
    const g = cv.getContext("2d");
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(22,26,48,.62)");
    grad.addColorStop(0.6, "rgba(22,26,48,.4)");
    grad.addColorStop(0.82, "rgba(22,26,48,.12)");
    grad.addColorStop(1, "rgba(22,26,48,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return cv;
  })();

  const VARIANTS = [[-0.5, 0], [0.4, 0.07], [1.5, -0.1]];
  const cache = new Map();
  const spritesFor = (color, size) => {
    const key = `${color.hex}${color.metal ? "m" : ""}${size}`;
    if (!cache.has(key)) cache.set(key, VARIANTS.map(([tilt, tone]) => sprite(color, size, tilt, tone)));
    return cache.get(key);
  };

  // ---- drawing ----
  function mount(canvas, { seed = 7, runs, colors }) {
    const rnd = random(seed);
    const balloons = runs.flatMap((run, i) => pack(run, rnd).map(b => ({ ...b, t: i ? 1 : b.t, v: Math.floor(rnd() * VARIANTS.length) }))).sort((a, b) => a.z - b.z);
    const g = canvas.getContext("2d");
    let now = colors, before = colors, frame = 0, side = 0;

    const recolour = count => assign(balloons, count, random(seed + 1));

    function draw(scaleOf, colorOf) {
      const unit = side / (1 + PAD * 2);
      const size = Math.max(48, Math.ceil(Math.max(...balloons.map(b => b.r)) * unit * 2 / 0.94));
      g.clearRect(0, 0, side, side);
      for (const b of balloons) {
        const k = scaleOf(b);
        if (k <= 0) continue;
        const x = (b.x + PAD) * unit, y = (b.y + PAD) * unit, r = b.r * unit * k;
        const s = r * 1.32;
        g.drawImage(shadowSprite, x - s + r * 0.14, y - s + r * 0.24, s * 2, s * 2);
        const d = r / 0.47;
        g.drawImage(spritesFor(colorOf(b), size)[b.v], x - d / 2, y - d / 2, d, d);
      }
    }
    const still = () => draw(() => 1, b => now[b.c % now.length]);

    // Each balloon shrinks, swaps its colour and pops back, running along the garland.
    function pop() {
      cancelAnimationFrame(frame);
      const from = before, start = performance.now(), LENGTH = 300, SPREAD = 420;
      const old = new Map(balloons.map(b => [b, b.old]));
      const step = time => {
        const at = b => Math.min(1, Math.max(0, (time - start - b.t * SPREAD) / LENGTH));
        draw(b => { const p = at(b); return p < 0.4 ? 1 - p : p < 0.8 ? 0.6 + (p - 0.4) * 1.12 : 1.048 - (p - 0.8) * 0.24; },
          b => (at(b) < 0.4 ? from[old.get(b) % from.length] : now[b.c % now.length]));
        if (time - start < LENGTH + SPREAD) frame = requestAnimationFrame(step); else still();
      };
      frame = requestAnimationFrame(step);
    }

    function resize() {
      const width = Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio || 1));
      if (!width || width === side) return;
      side = canvas.width = canvas.height = width;
      still();
    }

    recolour(now.length);
    new ResizeObserver(resize).observe(canvas);
    resize();
    return {
      paint(next) {
        if (next.map(c => c.id).join() === now.map(c => c.id).join()) return;
        balloons.forEach(b => { b.old = b.c; });
        before = now;
        now = next;
        recolour(now.length);
        if (!side) return;
        if (reduced.matches) still(); else pop();
      },
    };
  }

  return { mount, PAD };
})();
