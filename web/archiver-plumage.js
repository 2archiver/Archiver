/* Arkven — the plumage on the start page.

   A raven's feathers are black until light catches them. Here the light is the model:
   feathers take on their sheen as it downloads and starts, and all of them have it once
   it is ready. So the picture is the progress bar.

   It costs nothing while the model works: a frame is drawn only when the picture
   changes, and never while the page is hidden or a chat is open. */
(function () {
  'use strict';
  const STOPS = [[0, [62, 198, 214]], [0.34, [58, 116, 235]], [0.62, [91, 108, 255]], [1, [150, 112, 255]]];
  const clamp = (x) => Math.max(0, Math.min(1, x));
  function sheen(t) {
    t = clamp(t);
    for (let i = 1; i < STOPS.length; i++) {
      if (t > STOPS[i][0]) continue;
      const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i], k = (t - a) / (b - a);
      return ca.map((v, j) => Math.round(v + (cb[j] - v) * k));
    }
    return STOPS[STOPS.length - 1][1];
  }

  function create(canvas) {
    const g = canvas.getContext('2d');
    if (!g) return null;
    const still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let W = 0, H = 0, feathers = [], level = 0, goal = 0, light = [0.3, 0.2], aim = [0.72, 0.42], frame = 0, last = 0, wide = false;

    function layout() {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return false;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height; wide = W > 620;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = wide ? 74 : 54, h = w * 1.72, dx = w * 0.86, dy = h * 0.34;
      feathers = [];
      let row = 0;
      for (let y = H + h * 0.2; y > -h; y -= dy, row++) {
        for (let x = -w + (row % 2 ? dx / 2 : 0); x < W + w; x += dx) {
          /* The whole wing leans, and each row turns a little more than the last. */
          const px = x + y * 0.16, n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453, j = n - Math.floor(n);
          feathers.push({ x: px, y, w, h, a: 0.30 + 0.16 * Math.sin(px / W * 2.1) + (j - 0.5) * 0.07, rank: clamp((px / W) * 0.55 + (1 - y / H) * 0.45) * 0.9 + j * 0.1 });
        }
      }
      const order = feathers.slice().sort((p, q) => p.rank - q.rank);
      order.forEach((f, i) => { f.rank = i / order.length; });
      return true;
    }

    function feather(f) {
      const on = clamp((level - f.rank) * 14);
      const cx = f.x / W, cy = f.y / H;
      const d = Math.hypot((cx - light[0]) * (wide ? 1 : 0.8), (cy - light[1]) * 1.05);
      const glow = Math.exp(-d * d * 5.5) * on;
      const c = sheen(0.5 + (cx - light[0]) * 0.9 - (cy - light[1]) * 0.55);
      const rgba = (a) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')';
      const { w, h } = f, k = w / 2;
      g.save(); g.translate(f.x, f.y); g.rotate(f.a);
      const vane = new Path2D();
      vane.moveTo(-k * 0.72, 0);
      vane.bezierCurveTo(-k * 1.08, h * 0.34, -k * 0.92, h * 0.74, 0, h);
      vane.bezierCurveTo(k * 0.98, h * 0.70, k * 1.02, h * 0.3, k * 0.72, 0);
      vane.closePath();
      g.fillStyle = '#000'; g.fill(vane);
      const lit = g.createLinearGradient(-k, h * 0.25, k * 0.9, h);
      lit.addColorStop(0, 'rgba(255,255,255,' + (0.012 + 0.012 * on).toFixed(3) + ')');
      lit.addColorStop(0.5, rgba(0.05 + glow * 0.34)); lit.addColorStop(0.8, rgba(0.02 + glow * 0.62)); lit.addColorStop(1, rgba(glow * 0.18));
      if (on > 0) { g.fillStyle = lit; g.fill(vane); }
      /* barbs, then the shaft, then the rim that separates one feather from the next */
      g.save(); g.clip(vane); g.lineWidth = 0.6; g.strokeStyle = on > 0 ? rgba(0.05 + glow * 0.42) : 'rgba(255,255,255,.028)';
      g.beginPath();
      for (let y = h * 0.30; y < h * 1.25; y += 4.2) { g.moveTo(0, y - h * 0.06); g.lineTo(-k, y - h * 0.30); g.moveTo(0, y - h * 0.06); g.lineTo(k, y - h * 0.32); }
      g.stroke(); g.restore();
      g.lineWidth = 1; g.strokeStyle = on > 0 ? rgba(0.12 + glow * 0.7) : 'rgba(255,255,255,.07)';
      g.beginPath(); g.moveTo(0, h * 0.18); g.quadraticCurveTo(k * 0.05, h * 0.6, 0, h * 0.97); g.stroke();
      g.strokeStyle = on > 0 ? rgba(0.10 + glow * 0.5) : 'rgba(255,255,255,.075)';
      g.stroke(vane);
      g.restore();
    }

    const showing = () => document.visibilityState !== 'hidden' && canvas.offsetParent !== null;
    function draw(now) {
      frame = 0;
      if (!showing() || (!W && !layout())) return;
      const dt = Math.min(100, now - last || 16); last = now;
      const ease = still ? 1 : 1 - Math.exp(-dt / 420);
      level += (goal - level) * ease;
      light[0] += (aim[0] - light[0]) * ease; light[1] += (aim[1] - light[1]) * ease;
      g.clearRect(0, 0, W, H);
      for (const f of feathers) feather(f);
      if (Math.abs(goal - level) > 0.002 || Math.hypot(aim[0] - light[0], aim[1] - light[1]) > 0.004) ask();
    }
    function ask() { if (!frame && showing()) frame = requestAnimationFrame(draw); }

    window.addEventListener('resize', () => { if (showing() && layout()) ask(); });
    document.addEventListener('visibilitychange', ask);
    if (!still && window.matchMedia && window.matchMedia('(hover: hover)').matches) {
      window.addEventListener('pointermove', (e) => {
        if (!showing()) return;
        const r = canvas.getBoundingClientRect();
        aim = [0.25 + clamp((e.clientX - r.left) / r.width) * 0.6, 0.15 + clamp((e.clientY - r.top) / r.height) * 0.7];
        ask();
      }, { passive: true });
    }
    return {
      /* 0 = nothing loaded, 1 = the model is ready */
      set(value) { value = clamp(value); if (Math.abs(value - goal) < 0.004) return; goal = value; ask(); },
      refresh() { if (showing() && layout()) ask(); }
    };
  }
  window.ArkvenPlumage = { create };
})();
