// Cover: one real trade handled in ten ways. Boeing, bought at $394.32 on 4 February 2019, handled by the ten sets of rules in research/edition2/trader-styles-synthesis/hands.js.
// Ten threads follow the closing price. A thread is as thick as the position is large and ends where the last of it was sold. Blue: ended with a gain. Orange: with a loss.
TR.custom("trader-styles-synthesis-cover", function (el, data, api) {
  var D = /*DATA*/{"i":14,"c":[-237,-227,-228,-190,-160,-196,-193,-194,-162,-169,-159,-36,-47,-37,14,86,91,59,57,52,89,88,84,128,118,147,125,160,176,175,222,246,250,207,193,163,152,152,31,-102,-93,-113,-83,-119,-113,-98,-117,-173,-129,-129,-108,-107,-70,-15,-19,-52,8,-13,-107],"h":[{"r":-2.28,"n":24,"ev":[[0,0.2,0],[1,0.2,0.5],[2,0.2,1],[12,0.2,1.5],[16,0.2,2],[24,-1,-1.24]]},{"r":2.23,"n":17,"ev":[[0,0.5,0],[1,0.325,0.37],[1,0.175,0.6],[17,-1,2.5]]},{"r":0.34,"n":24,"ev":[[0,1,0],[16,-0.5,2],[24,-0.5,-1.24]]},{"r":-1.78,"n":24,"ev":[[0,0.5,0],[2,0.5,1],[24,-1,-1.24]]},{"r":1.05,"n":10,"ev":[[0,1,0],[2,-0.5,1],[10,-0.5,1.18]]},{"r":1.89,"n":20,"ev":[[0,1,0],[20,-1,1.93]]},{"r":-1.56,"n":25,"ev":[[0,0.5,0],[2,0.5,1],[25,-1,-1.02]]},{"r":-1.28,"n":24,"ev":[[0,1,0],[24,-1,-1.24]]},{"r":0.56,"n":10,"ev":[[0,1,0],[10,-1,1.18]]},{"r":0.46,"n":1,"ev":[[0,1,0],[1,-1,0.5]]}]}/*END*/, C = D.c, I0 = D.i, N = C.length, c = api.canvas(), th = api.theme(), q = document.createElement("canvas"), stale = true, G;
  api.onTheme(function (t) { th = t; stale = true; });
  var H = D.h.map(function (h) { var s = [], z = 0, k, end = Math.min(h.n, N - 1 - I0); for (k = 0; k <= end; k++) { h.ev.forEach(function (e) { if (e[0] === k && (k < h.n || e[1] > 0)) z += e[1]; }); s.push(Math.max(z, 0.06)); } return { r: h.r, s: s, n: end, open: h.n > end }; }).sort(function (a, b) { return b.r - a.r; });
  var LO = Math.min.apply(0, C), HI = Math.max.apply(0, C);
  function geo() {
    var w = el.clientWidth, h = el.clientHeight, m = w < 761, L = m ? 0 : w * 0.49, R = m ? w - 14 : w * 0.965, sp = m ? h * 0.026 : h * 0.0225, T = (m ? h * 0.12 : h * 0.15) + 5 * sp, B = (m ? h * 0.83 : h * 0.83) - 5 * sp;
    G = { w: w, h: h, m: m, sp: sp, L: L, R: R, T: T, B: B, X: function (i) { return L + (R - L) * i / (N - 1); }, Y: function (i) { var a = Math.max(0, Math.floor(i)), b = Math.min(N - 1, a + 1), v = C[a] + (C[b] - C[a]) * (i - a); return T + (B - T) * (HI - v) / (HI - LO); } };
  }
  function off(j, i) { var f = Math.max(0, Math.min(1, (i - I0 + 1.2) / 4)); f = f * f * (3 - 2 * f); return (j - 4.5) * G.sp * f; }
  function thread(g, j, from, to, w, col, al) { // from, to in sessions after the purchase; drawn piece by piece so that the width can change
    var t = H[j], a, b; g.strokeStyle = col; g.lineCap = "round"; g.lineJoin = "round";
    var k = Math.max(0, from), run = null; g.globalAlpha = al;
    while (k < to) { var s = t.s[Math.min(t.n, Math.floor(k))], e = Math.min(to, Math.floor(k) + 1), wd = w(s); if (run !== wd) { if (run != null) g.stroke(); g.beginPath(); g.lineWidth = wd; g.moveTo(G.X(I0 + k), G.Y(I0 + k) + off(j, I0 + k)); run = wd; } for (b = 1; b <= 3; b++) { a = k + (e - k) * b / 3; g.lineTo(G.X(I0 + a), G.Y(I0 + a) + off(j, I0 + a)); } k = e; }
    if (run != null) g.stroke();
  }
  function width(s) { return (G.m ? 0.9 : 1.2) + s * G.sp * 0.56; }
  function still() {
    var r = Math.min(2, window.devicePixelRatio || 1), g = q.getContext("2d"), i, j; geo(); q.width = Math.round(G.w * r); q.height = Math.round(G.h * r); g.setTransform(r, 0, 0, r, 0, 0); stale = false;
    g.strokeStyle = th.ink2; g.globalAlpha = th.dark ? 0.5 : 0.45; g.lineWidth = 1.3; g.lineJoin = "round"; g.beginPath(); for (i = 0; i <= I0 - 1; i++) g[i ? "lineTo" : "moveTo"](G.X(i), G.Y(i)); g.lineTo(G.X(I0), G.Y(I0)); g.stroke();
    g.setLineDash([1.5, 5]); g.beginPath(); for (i = I0; i < N; i++) g[i > I0 ? "lineTo" : "moveTo"](G.X(i), G.Y(i)); g.globalAlpha = 0.3; g.stroke(); g.setLineDash([]);
    for (j = 0; j < 10; j++) { var t = H[j], col = t.r > 0 ? th.accent : th.orange; thread(g, j, 0, t.n, function (s) { return width(s) + (G.m ? 1.6 : 2.4); }, th.page, 1); thread(g, j, 0, t.n, width, col, 0.92); }
    for (j = 0; j < 10; j++) { t = H[j]; col = t.r > 0 ? th.accent : th.orange; if (!t.open) { g.globalAlpha = 1; g.fillStyle = col; g.beginPath(); g.arc(G.X(I0 + t.n), G.Y(I0 + t.n) + off(j, I0 + t.n), G.sp * 0.46, 0, 7); g.fill(); g.fillStyle = th.page; g.beginPath(); g.arc(G.X(I0 + t.n), G.Y(I0 + t.n) + off(j, I0 + t.n), G.sp * 0.17, 0, 7); g.fill(); } }
    g.globalAlpha = 1; g.font = "500 " + (G.m ? 14 : 15) + 'px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "alphabetic"; g.fillStyle = th.ink; g.textAlign = "left";
    g.fillText("One share, bought once, held in ten ways", G.m ? 16 : G.X(I0 - 6), G.m ? 22 : G.h * 0.1); g.fillStyle = th.ink2; g.textAlign = G.m ? "left" : "right"; g.fillText(G.m ? "Boeing, 2019. Blue ends in profit, orange in loss" : "Boeing, spring 2019. A thread ends at the sale: blue in profit, orange in loss", G.m ? 16 : G.R, G.h * (G.m ? 0.965 : 0.93));
  }
  function paint(t) {
    if (!el.clientWidth) return; if (stale) still(); var g = c.g, u = t < 2 ? -1 : (t - 2) % 14, head = u < 0 ? -9 : u * 4.4, j; g.clearRect(0, 0, G.w, G.h); g.globalAlpha = 1; g.drawImage(q, 0, 0, G.w, G.h);
    if (head > 0 && head < N) for (j = 0; j < 10; j++) { var e = H[j].n, a = Math.max(0, head - 3.2), b = Math.min(e, head); if (b > a) thread(g, j, a, b, function (s) { return Math.max(1.1, width(s) * 0.34); }, th.page, 0.85); if (!H[j].open && head > e && head < e + 4) { var f = (head - e) / 4; g.globalAlpha = 0.6 * (1 - f); g.strokeStyle = H[j].r > 0 ? th.accent : th.orange; g.lineWidth = 1.6; g.beginPath(); g.arc(G.X(I0 + e), G.Y(I0 + e) + off(j, I0 + e), G.sp * (0.5 + f), 0, 7); g.stroke(); } }
    g.globalAlpha = 1;
  }
  api.size(function () { stale = true; paint(0); }); api.loop(paint, 0);
});
