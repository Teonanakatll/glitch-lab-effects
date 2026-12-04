// Neon Border: fires on click. CSS draws the tube and its highlights;
// a click lights the tube up and two fires run along it. They are
// drawn on a <canvas> laid over the button: every frame works out how
// hot each pixel of the tube is (a hot core and a tail each side),
// paints it white → yellow → a little darker than the tube, and blurs
// the same strokes twice for the glow. Time comes only from
// performance.now(). Without the script it's the same neon border,
// just without fires.
(() => {
  const RUN = 7 / 6;   // seconds the fires run to meet
  const LONG = 1.75;   // the whole burn: run, flash where they meet, fade
  const DIM = 0.8;     // the cool end of a fire: the tube colour, darker
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const smooth = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const mod = (a, n) => ((a % n) + n) % n;

  document.querySelectorAll(".nb-btn").forEach((btn) => {
    const cv = document.createElement("canvas");
    cv.className = "nb-flame";
    cv.setAttribute("aria-hidden", "true");
    cv.hidden = true;
    btn.append(cv);
    const ctx = cv.getContext("2d");
    const glow = document.createElement("canvas");   // off screen
    const gctx = glow.getContext("2d");
    let start = 0, running = false, em, dpr, W, H, path, end, ramp;

    // The colours a fire goes through as it gets hotter, from the CSS
    // variables: [heat, [r, g, b]]
    function colours() {
      const css = getComputedStyle(btn);
      const rgb = (name) => {
        ctx.fillStyle = "#000";
        ctx.fillStyle = css.getPropertyValue(name).trim() || "#fff";
        const c = ctx.fillStyle;   // the canvas hands it back as #rrggbb
        return c[0] === "#"
          ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))
          : c.match(/[\d.]+/g).slice(0, 3).map(Number);
      };
      const tube = rgb("--nb-color").map((c) => c * DIM);
      const fire = rgb("--nb-fire");
      const hot = fire.map((c) => c + (255 - c) * 0.75);
      return [[0, tube], [0.3, fire], [0.9, fire], [1.25, hot],
        [1.6, [255, 255, 255]]];
    }
    function colour(v) {
      for (let k = 1; k < ramp.length; k++) {
        if (v <= ramp[k][0]) {
          const [a, ca] = ramp[k - 1], [b, cb] = ramp[k];
          const f = Math.max(0, (v - a) / (b - a));
          return ca.map((c, n) => Math.round(c + (cb[n] - c) * f));
        }
      }
      return ramp[ramp.length - 1][1];
    }

    // The canvas: the button plus room for the glow. The path runs
    // along the middle of the tube, 1px apart, from the bottom left
    // corner to the right and round.
    function setup() {
      const css = getComputedStyle(btn);
      em = parseFloat(css.fontSize);
      dpr = Math.min(2, devicePixelRatio || 1);
      const pad = Math.ceil(0.8 * em), b = btn.clientLeft;
      W = btn.offsetWidth + 2 * pad;
      H = btn.offsetHeight + 2 * pad;
      Object.assign(cv.style, {
        left: `${-pad - b}px`, top: `${-pad - b}px`,
        width: `${W}px`, height: `${H}px`,
      });
      cv.width = glow.width = Math.round(W * dpr);
      cv.height = glow.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = (btn.offsetWidth - 1.5) / 2;
      const h = (btn.offsetHeight - 1.5) / 2;
      // the radius as drawn: a capsule's is cut to half the height
      const r = Math.max(0, Math.min(w, h,
        parseFloat(css.borderTopLeftRadius) - 0.75));
      const cx = w - r, cy = h - r, ox = W / 2, oy = H / 2;
      const pts = [];
      // each corner: its centre and the angles it turns through
      [[-cx, cy, 135, 90], [cx, cy, 90, 0], [cx, -cy, 0, -90],
       [-cx, -cy, -90, -180], [-cx, cy, 180, 135]].forEach(([x, y, a, z]) => {
        for (let i = 0; i <= 16; i++) {
          const t = ((a + ((z - a) * i) / 16) * Math.PI) / 180;
          const p = { x: ox + x + r * Math.cos(t), y: oy + y + r * Math.sin(t) };
          const q = pts[pts.length - 1];
          p.s = q ? q.s + Math.hypot(p.x - q.x, p.y - q.y) : 0;
          pts.push(p);
        }
      });
      const len = pts[pts.length - 1].s, n = Math.round(len);
      // the big fire stops just short of the bottom right corner
      end = 0.93 * pts[17].s;
      path = { len, n, step: len / n, xs: [], ys: [] };
      for (let k = 0, i = 1; k < n; k++) {
        const s = k * path.step;
        while (pts[i].s < s) i++;
        const a = pts[i - 1], z = pts[i], f = (s - a.s) / (z.s - a.s || 1);
        path.xs.push(a.x + (z.x - a.x) * f);
        path.ys.push(a.y + (z.y - a.y) * f);
      }
      ramp = colours();
    }

    // Heat along the tube: a white core (a narrow bell) and a tail the
    // same length ahead and behind (it falls off exponentially)
    function fire(I, s, env, core, tail) {
      const { len, n, step } = path;
      for (let k = 0; k < n; k++) {
        const d = mod(k * step - s + len / 2, len) - len / 2;
        I[k] += env * (1.25 * Math.exp(-(d * d) / (2 * core * core)) +
          0.5 * Math.exp(-Math.abs(d) / tail));
      }
    }

    // A flash at s along the tube, `since` seconds after it went off
    function flash(I, s, since, fade, power) {
      if (since < -0.03) return;
      const { len, n, step } = path;
      const fl = 1.3 * power * Math.exp(-Math.max(0, since) / fade) *
        smooth(0, 0.06, since + 0.03);
      const r = (0.15 + 0.6 * Math.max(0, since)) * em;
      for (let k = 0; k < n; k++) {
        const d = mod(k * step - s + len / 2, len) - len / 2;
        I[k] += fl * Math.exp(-(d * d) / (2 * r * r));
      }
    }

    function draw(t) {
      const { len, n, step, xs, ys } = path;
      const f = t / RUN, run = Math.min(f, 1);
      // they light up over the first 0.23 s and go out over 0.6 s
      // after they meet; a light breath while they burn
      let env = Math.min(1, f / 0.2, Math.max(0, (1.5 - f) / 0.5));
      env *= 1 + 0.07 * Math.sin(t * 17) * Math.sin(t * 6.3 + 1);
      const I = new Float32Array(n);
      // the small spark runs round the other way to meet the big one;
      // both start longer and shrink smoothly till they meet: the big
      // one from about 1.2em, the spark from about 0.6em
      const shrink = 1 - run * run * (3 - 2 * run);
      fire(I, -(len - end) * run, env, 0.06 * em, (0.2 + 0.06 * shrink) * em);
      fire(I, end * run, env, (0.06 + 0.1 * shrink) * em,
        (0.2 + 0.3 * shrink) * em);
      // a flash where they start, and a small one where they meet:
      // it spreads and fades
      flash(I, 0, t, 0.3, 1);
      flash(I, end, t - RUN, 0.55, Math.min(1, env));

      // strokes grouped by heat: a few draw calls a frame
      const B = 128, groups = Array.from({ length: B }, () => new Path2D());
      for (let k = 0; k < n; k++) {
        const j = (k + 1) % n, v = (I[k] + I[j]) / 2;
        if (v < 0.02) continue;
        const g = groups[Math.min(B - 1, Math.floor(v * 64))];
        g.moveTo(xs[k], ys[k]);
        g.lineTo(xs[j], ys[j]);
      }
      ctx.clearRect(0, 0, W, H);
      gctx.clearRect(0, 0, W, H);
      ctx.lineCap = gctx.lineCap = "butt";
      gctx.globalCompositeOperation = "lighter";
      groups.forEach((g, q) => {
        const v = (q + 0.5) / 64;
        // the fire paints over the tube, its core a little thicker
        ctx.strokeStyle = `rgb(${colour(v).join(" ")} / ${smooth(0, 0.35, v)})`;
        ctx.lineWidth = 1.5 * (1 + Math.min(1.2, v * 0.8));
        ctx.stroke(g);
        gctx.strokeStyle =
          `rgb(${colour(v * 0.8).join(" ")} / ${Math.min(1, v)})`;
        gctx.lineWidth = 0.16 * em;
        gctx.stroke(g);
      });
      // the glow: the same strokes blurred twice, close and far
      ctx.globalCompositeOperation = "lighter";
      ctx.filter = `blur(${0.07 * em * dpr}px)`;
      ctx.drawImage(glow, 0, 0, W, H);
      ctx.filter = `blur(${0.22 * em * dpr}px)`;
      ctx.globalAlpha = 0.8;
      ctx.drawImage(glow, 0, 0, W, H);
      ctx.globalAlpha = 1;
      ctx.filter = "none";
      ctx.globalCompositeOperation = "source-over";
    }

    function frame() {
      const t = (performance.now() - start) / 1000;
      if (t >= LONG) {
        running = false;
        cv.hidden = true;
        ctx.clearRect(0, 0, W, H);
        btn.classList.remove("nb-burn");   // the highlights come back
        return;
      }
      draw(t);
      requestAnimationFrame(frame);
    }

    // every press starts the fires again from the corner
    function burn() {
      if (still.matches) return;
      setup();
      start = performance.now();
      btn.classList.add("nb-burn");   // the tube lights up, highlights fade
      cv.hidden = false;
      if (!running) {
        running = true;
        requestAnimationFrame(frame);
      }
    }
    btn.addEventListener("pointerdown", burn);
    btn.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !e.repeat) burn();
    });
  });
})();
