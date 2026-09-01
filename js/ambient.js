/* ============================================================
   AMBIENT BACKGROUND — lightweight 2D canvas replacement
   Floating embers + faint drifting web lines. No WebGL.
   Usage: <canvas id="c"></canvas> + <script src="js/ambient.js">
   ============================================================ */
(function () {
  'use strict';

  var canvas = document.getElementById('c');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');

  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);

  var W = 0, H = 0;

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * DPR;
    canvas.height = H * DPR;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  /* ── Palette (matches :root vars) ── */
  var COLORS = [
    [196, 0, 0],     // blood
    [255, 69, 0],    // ember
    [197, 160, 40]   // amber
  ];

  /* ── Ember particles ── */
  var EMBER_COUNT = Math.min(70, Math.floor((W * H) / 18000));
  var embers = [];

  function makeEmber(seedY) {
    return {
      x: Math.random() * W,
      y: seedY !== undefined ? seedY : Math.random() * H,
      r: 0.6 + Math.random() * 1.8,
      vy: -(0.08 + Math.random() * 0.35),
      vx: (Math.random() - 0.5) * 0.18,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      a: 0.05 + Math.random() * 0.5,
      tw: Math.random() * Math.PI * 2,
      ts: 0.008 + Math.random() * 0.02
    };
  }
  for (var i = 0; i < EMBER_COUNT; i++) embers.push(makeEmber());

  /* ── Drifting web strands (long faint curves) ── */
  var STRANDS = 5;
  var strands = [];
  for (var s = 0; s < STRANDS; s++) {
    strands.push({
      x: Math.random() * W,
      y: Math.random() * H,
      len: 120 + Math.random() * 260,
      ang: Math.random() * Math.PI * 2,
      va: (Math.random() - 0.5) * 0.0012,
      dx: (Math.random() - 0.5) * 0.12,
      dy: (Math.random() - 0.5) * 0.05
    });
  }

  /* ── Subtle mouse parallax ── */
  var mx = 0, my = 0, tmx = 0, tmy = 0;
  if (!REDUCED) {
    document.addEventListener('mousemove', function (e) {
      tmx = (e.clientX / W - 0.5) * 2;
      tmy = (e.clientY / H - 0.5) * 2;
    }, { passive: true });
  }

  function drawEmber(e) {
    var tw = 0.55 + Math.sin(e.tw) * 0.45;
    var alpha = e.a * tw;
    if (alpha <= 0.01) return;

    var px = e.x + mx * 8;
    var py = e.y + my * 8;

    ctx.beginPath();
    ctx.arc(px, py, e.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(' + e.c[0] + ',' + e.c[1] + ',' + e.c[2] + ',' + alpha.toFixed(3) + ')';
    ctx.fill();

    if (e.r > 1.4) {
      ctx.beginPath();
      ctx.arc(px, py, e.r * 2.6, 0, Math.PI * 2);
      var g = ctx.createRadialGradient(px, py, 0, px, py, e.r * 2.6);
      g.addColorStop(0, 'rgba(' + e.c[0] + ',' + e.c[1] + ',' + e.c[2] + ',' + (alpha * 0.28).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + e.c[0] + ',' + e.c[1] + ',' + e.c[2] + ',0)');
      ctx.fillStyle = g;
      ctx.fill();
    }
  }

  function drawStrand(st) {
    var cx = st.x + mx * 22;
    var cy = st.y + my * 22;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(st.ang);
    ctx.beginPath();
    ctx.moveTo(-st.len / 2, 0);
    ctx.quadraticCurveTo(0, st.len * 0.12, st.len / 2, st.len * 0.05);
    ctx.strokeStyle = 'rgba(139,0,0,0.055)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);

    // ease mouse
    mx += (tmx - mx) * 0.04;
    my += (tmy - my) * 0.04;

    for (var i = 0; i < strands.length; i++) {
      var st = strands[i];
      st.ang += st.va;
      st.x += st.dx;
      st.y += st.dy;
      if (st.x < -st.len) st.x = W + st.len;
      if (st.x > W + st.len) st.x = -st.len;
      if (st.y < -st.len) st.y = H + st.len;
      if (st.y > H + st.len) st.y = -st.len;
      drawStrand(st);
    }

    for (var j = 0; j < embers.length; j++) {
      var e = embers[j];
      e.x += e.vx;
      e.y += e.vy;
      e.tw += e.ts;
      if (e.y < -10) { embers[j] = makeEmber(H + 10); continue; }
      if (e.x < -10) e.x = W + 10;
      if (e.x > W + 10) e.x = -10;
      drawEmber(embers[j]);
    }

    if (!REDUCED) requestAnimationFrame(frame);
  }

  if (REDUCED) {
    // Single static render for reduced-motion users
    frame();
  } else {
    requestAnimationFrame(frame);
  }

  /* Pause when tab hidden */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden || REDUCED) return;
    requestAnimationFrame(frame);
  });
})();
