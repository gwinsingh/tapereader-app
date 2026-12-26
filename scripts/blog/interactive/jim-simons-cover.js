// Cover: 10,000 trades by a model that is right 50.75% of the time (the reported remark). 5,075 squares right, 4,925 wrong, in random order.
// Pairs of one right and one wrong cancel; 150 squares remain and drop into the strip below. The first frame shows field and strip complete.
TR.custom("jim-simons-cover", function (el, data, api) {
  var c = api.canvas(), th = api.theme(); api.onTheme(function (t) { th = t; });
  var N = 10000, R = api.rng(1988), order = [], i, j, t; for (i = 0; i < N; i++) order.push(i);
  for (i = N - 1; i > 0; i--) { j = Math.floor(R() * (i + 1)); t = order[i]; order[i] = order[j]; order[j] = t; }
  // the first 150 of the shuffle are the surplus; after them right and wrong alternate, so each neighbouring two are a pair
  var kind = new Uint8Array(N), when = new Float32Array(N), sur = []; // kind: 2 surplus, 1 right, 0 wrong
  order.forEach(function (cell, k) { if (k < 150) { kind[cell] = 2; sur.push(cell); } else { var p = (k - 150) >> 1; kind[cell] = (k - 150) % 2 ? 0 : 1; when[cell] = p / 4925; } });
  sur.sort(function (a, b) { return a - b; });
  var HOLD = 6, CANCEL = 11, REST = 6, BACK = 2, ROUND = HOLD + CANCEL + REST + BACK;
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  api.loop(function (time) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761; g.clearRect(0, 0, w, h); if (!w) return;
    var top = m ? 30 : Math.max(34, h * 0.09), low = m ? 62 : 84, cols = m ? 125 : 100, rows = N / cols;
    var maxW = m ? w - 28 : w * 0.47, s = Math.min(maxW / cols, (h - top - low) / rows), gap = s * 0.2, x0 = m ? (w - s * cols) / 2 : Math.min(w * 0.76 - s * cols / 2, w - s * cols - 24), y0 = top;
    var u = time % ROUND, p = u < HOLD ? 0 : u < HOLD + CANCEL ? (u - HOLD) / CANCEL : u < HOLD + CANCEL + REST ? 1 : 1 - ease((u - HOLD - CANCEL - REST) / BACK), back = u > HOLD + CANCEL + REST;
    var a, k, x, y, q = s - gap, gone = Math.round(4925 * p);
    function cells(want, colour, alpha) {
      g.fillStyle = colour;
      for (var b = 0; b < 5; b++) { // five steps of fading, so the colour changes only a few times a frame
        g.globalAlpha = alpha * (1 - b / 5) + 0.0001; g.beginPath(); var any = false;
        for (k = 0; k < N; k++) { if (kind[k] !== want) continue; a = (p * 1.04 - when[k]) / 0.04; a = back ? p * 5 : a <= 0 ? 0 : a >= 1 ? 5 : a * 5; if (Math.floor(a) !== b) continue; g.rect(x0 + (k % cols) * s, y0 + Math.floor(k / cols) * s, q, q); any = true; }
        if (any) g.fill();
      }
    }
    cells(0, th.ink2, th.dark ? 0.42 : 0.36); cells(1, th.accent, 0.62);
    g.globalAlpha = 1; g.fillStyle = th.accent; g.beginPath(); for (k = 0; k < 150; k++) g.rect(x0 + (sur[k] % cols) * s, y0 + Math.floor(sur[k] / cols) * s, q, q); g.fill();
    // the strip: 150 squares at the same scale, two rows
    var sy = y0 + rows * s + (m ? 24 : 32), per = cols === 125 ? 75 : 75; g.beginPath(); for (k = 0; k < 150; k++) g.rect(x0 + (k % per) * s, sy + Math.floor(k / per) * s, q, q); g.fill();
    g.font = '500 ' + (m ? 14 : 15) + 'px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "alphabetic"; g.textAlign = "left"; g.fillStyle = th.ink2;
    g.fillText(p <= 0 ? "10,000 trades, 50.75% of them right" : back ? "10,000 trades" : p >= 1 ? "Every loss is paid for" : gone.toLocaleString("en-US") + " pairs cancel", x0, y0 - 10);
    g.fillStyle = th.ink; g.fillText("What is left: 150 trades", x0, sy + s * 2 + (m ? 19 : 22));
  }, 0);
});
