// Cover: one index enters, seven funds leave. $10,000 on 25 June 2009 in seven US funds on the S&P 500, month ends to 24 December 2026, distributions reinvested, log scale (Yahoo Finance).
// Left of the split: the index itself, 1999 to 2009. Data written by research/edition2/funds-and-etfs-primer/pack.js
TR.custom("funds-and-etfs-primer-cover", function (el, data, api) {
  var D = /*DATA*/null, th = api.theme(), c = api.canvas(), F = '"Segoe UI", system-ui, sans-serif';
  var T = [["$1.1 million", "3 times", "a"], ["$430,000", "2 times", "a"], ["$110,000", "fee 0.04%", "i"], ["$73,000", "fee 2.36%", "i"], ["$790", "opposite", "n"], ["$33", "2 times opposite", "n"], ["80 cents", "3 times opposite", "n"]];
  function draw(t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight; if (!g || !w) return; g.clearRect(0, 0, w, h);
    var small = w < 761, x0 = small ? 0 : w * 0.47, xs = small ? w * 0.2 : w * 0.57, x1 = w - (small ? 104 : 158), top = small ? 30 : h * 0.1, bot = h - (small ? 26 : h * 0.12), hi = 6.12, lo = -0.18, N = D.f[0].length, P = D.p.length;
    var Y = function (v) { return bot - (v - lo) / (hi - lo) * (bot - top); }, X = function (i) { return xs + i / (N - 1) * (x1 - xs); }, XP = function (i) { return x0 + i / (P - 1) * (xs - x0); };
    var col = function (k) { return k === "a" ? th.accent : k === "n" ? th.neg : th.ink; }, i, k;
    g.strokeStyle = th.axis; g.lineWidth = 1; g.setLineDash([2, 5]); g.beginPath(); g.moveTo(xs, Y(4)); g.lineTo(x1, Y(4)); g.stroke(); g.setLineDash([]);
    g.lineJoin = "round"; g.lineCap = "round";
    var gr = g.createLinearGradient(x0, 0, xs, 0); gr.addColorStop(0, th.page); gr.addColorStop(0.35, th.ink); gr.addColorStop(1, th.ink); g.strokeStyle = gr; g.lineWidth = small ? 5 : 7; g.beginPath(); for (i = 0; i < P; i++) i ? g.lineTo(XP(i), Y(D.p[i])) : g.moveTo(XP(i), Y(D.p[i])); g.stroke();
    for (k = 6; k >= 0; k--) { g.strokeStyle = col(T[k][2]); g.globalAlpha = k === 3 ? 0.55 : k === 4 || k === 5 || k === 1 ? 0.8 : 1; g.lineWidth = small ? 2 : 2.6; g.beginPath(); for (i = 0; i < N; i++) i ? g.lineTo(X(i), Y(D.f[k][i])) : g.moveTo(X(i), Y(D.f[k][i])); g.stroke(); } g.globalAlpha = 1;
    // the same day, seven times
    var q = api.still() || t < 1.5 ? 1 : ((t - 1.5) / 15) % 1.12, u = Math.min(1, q); 
    for (k = 0; k < 7; k++) { var fi = u * (N - 1), a = Math.floor(fi), v = D.f[k][a] + (D.f[k][Math.min(N - 1, a + 1)] - D.f[k][a]) * (fi - a); g.fillStyle = th.page; g.beginPath(); g.arc(X(fi), Y(v), small ? 4.5 : 5.5, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = col(T[k][2]); g.stroke(); }
    g.fillStyle = th.page; g.beginPath(); g.arc(xs, Y(4), small ? 6 : 8, 0, 7); g.fill(); g.strokeStyle = th.ink; g.lineWidth = 2.4; g.stroke();
    var ys = T.map(function (z, j) { return Y(D.f[j][N - 1]); }), gap = small ? 31 : 38; for (k = 1; k < 7; k++) if (ys[k] - ys[k - 1] < gap) ys[k] = ys[k - 1] + gap; if (ys[6] > h - 16) ys[6] = h - 16; for (k = 5; k >= 0; k--) if (ys[k + 1] - ys[k] < gap) ys[k] = ys[k + 1] - gap;
    g.textAlign = "left"; T.forEach(function (z, j) { g.fillStyle = col(z[2]); g.font = "700 " + (small ? 14 : 17) + "px " + F; g.fillText(z[0], x1 + 12, ys[j] + 1); g.fillStyle = th.ink2; g.font = "500 " + (small ? 11.5 : 13) + "px " + F; g.fillText(z[1], x1 + 12, ys[j] + (small ? 14 : 17)); });
    g.font = "600 " + (small ? 12.5 : 14) + "px " + F; g.lineWidth = 5; g.strokeStyle = th.page; g.fillStyle = th.ink; g.textAlign = small ? "left" : "right"; var lx = small ? 10 : xs - 14, ly = Y(4) + (small ? 36 : 40); (small ? ["$10,000", "each, in", "June 2009"] : ["$10,000 each,", "June 2009"]).forEach(function (s, j) { g.strokeText(s, lx, ly + j * 18); g.fillText(s, lx, ly + j * 18); });
  }
  api.onTheme(function (t) { th = t; draw(api.t); }); api.size(function () { draw(api.t); }); draw(0); api.loop(draw, 0);
});
