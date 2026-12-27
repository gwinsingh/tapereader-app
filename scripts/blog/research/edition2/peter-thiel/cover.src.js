// Cover: the price of one Facebook (Meta) share, month by month, and the 37 million shares that Thiel and the funds reported with him sold in 2012.
// Built by research/edition2/peter-thiel/pack.js from cover.src.js: edit the source, not this file. Prices: Yahoo Finance, month-end closes.
TR.custom("peter-thiel-cover", function (el, data, api) {
  var P = /*META*/null, th = api.theme(), c = api.canvas(), F = '"Segoe UI", system-ui, sans-serif', T0 = Date.parse("2012-05-18"), T1 = Date.parse("2026-12-24"), N = P.length, SOLD = Date.parse("2012-08-16"), PX = 19.73, MAX = 830;
  var U = P.map(function (q) { return (Date.parse(q[0]) - T0) / (T1 - T0); }); api.onTheme(function (t) { th = t; }); api.size(function () {});
  function at(u) { for (var i = 1; i < N; i++) if (U[i] >= u) return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * Math.max(0, Math.min(1, (u - U[i - 1]) / (U[i] - U[i - 1]))); return P[N - 1][1]; }
  api.loop(function (t) {
    var w = el.clientWidth, h = el.clientHeight, g = c.g; if (!w || !g) return; var s = w < 761, x0 = s ? 18 : w * 0.5, x1 = w - (s ? 64 : 84), y0 = s ? 22 : 46, y1 = h - (s ? 74 : 104), k;
    var X = function (u) { return x0 + (x1 - x0) * u; }, Y = function (v) { return y1 - (y1 - y0) * v / MAX; }, us = (SOLD - T0) / (T1 - T0); g.clearRect(0, 0, w, h); g.lineJoin = g.lineCap = "round";
    // everything the seller did not get
    var gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, th.accent); gr.addColorStop(1, th.accent); g.globalAlpha = th.dark ? 0.2 : 0.13; g.fillStyle = gr; g.beginPath(); g.moveTo(X(us), Y(PX)); for (k = 0; k < N; k++) if (U[k] >= us) g.lineTo(X(U[k]), Y(Math.max(PX, P[k][1]))); g.lineTo(X(1), Y(PX)); g.closePath(); g.fill();
    // a slow light that walks along the line from the sale to today, and rests there
    var q = (t % 16) / 12, u = q < 1 ? us + (1 - us) * q : 1, W = 0.085; g.save(); g.beginPath(); g.moveTo(X(us), Y(PX)); for (k = 0; k < N; k++) if (U[k] >= us) g.lineTo(X(U[k]), Y(Math.max(PX, P[k][1]))); g.lineTo(X(1), Y(PX)); g.closePath(); g.clip(); var b = g.createLinearGradient(X(u - W), 0, X(u), 0); b.addColorStop(0, "rgba(0,0,0,0)"); b.addColorStop(1, th.accent); g.globalAlpha = q < 1 && t > 0 ? 0.34 : 0; g.fillStyle = b; g.fillRect(X(u - W), y0, X(u) - X(u - W), y1 - y0); g.restore();
    g.globalAlpha = 1; g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y1 + 0.5); g.lineTo(x1, y1 + 0.5); g.stroke();
    g.strokeStyle = th.accent; g.lineWidth = s ? 2.6 : 3.4; g.beginPath(); P.forEach(function (p, i) { i ? g.lineTo(X(U[i]), Y(p[1])) : g.moveTo(X(U[i]), Y(p[1])); }); g.stroke();
    // 37 discs: one for each million shares sold in 2012 (17 at the listing, 20 in August)
    var r = s ? 2.9 : 4.1, d = r * 2.42, cols = s ? 13 : 13, bx = x0 + r, by = y1 + (s ? 12 : 42); for (k = 0; k < 37; k++) { g.fillStyle = k < 17 ? th.muted : th.ink; g.beginPath(); g.arc(bx + (k % cols) * d, by + Math.floor(k / cols) * d, r, 0, 7); g.fill(); }
    var tx = bx + cols * d + (s ? 6 : 10); g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillStyle = th.ink; g.font = "600 " + (s ? 13.5 : 15) + "px " + F; g.fillText(s ? "37 million shares sold in 2012" : "37 million Facebook shares sold in 2012", tx, by + (s ? 9 : 10)); g.fillStyle = th.ink2; g.font = "400 " + (s ? 13 : 14) + "px " + F; g.fillText(s ? "20 million of them at $19.73" : "20 million of them, the black discs, at $19.73".replace("black", th.dark ? "white" : "black"), tx, by + (s ? 26 : 30));
    var e = P[N - 1][1], pv = q < 1 && t > 0 ? at(u) : e, pu = q < 1 && t > 0 ? u : 1; g.fillStyle = th.page; g.beginPath(); g.arc(X(pu), Y(pv), s ? 6.5 : 8, 0, 7); g.fill(); g.fillStyle = th.accent; g.beginPath(); g.arc(X(pu), Y(pv), s ? 4.5 : 5.6, 0, 7); g.fill();
    g.fillStyle = th.accent; g.font = "700 " + (s ? 17 : 23) + "px " + F; g.textBaseline = "middle"; g.fillText("$" + Math.round(e), x1 + (s ? 9 : 12), Y(e)); g.fillStyle = th.muted; g.font = "500 " + (s ? 12.5 : 13.5) + "px " + F; g.fillText("Dec 2026", x1 + (s ? 3 : 12), Y(e) + (s ? 17 : 23));
    if (!s) { g.textBaseline = "alphabetic"; g.textAlign = "center"; [2014, 2017, 2020, 2023, 2026].forEach(function (y) { var v = (Date.UTC(y, 0, 1) - T0) / (T1 - T0); g.fillText(y, X(v), y1 + 20); }); }
  }, 0);
});
