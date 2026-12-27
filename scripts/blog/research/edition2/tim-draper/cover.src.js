// Cover: the price of bitcoin since 2018, and every forecast of $250,000 drawn as a ray from the day it was made to the day it was due.
// Built by research/edition2/tim-draper/pack.js from cover.src.js: edit the source, not this file.
TR.custom("tim-draper-cover", function (el, data, api) {
  var P = /*P*/[], R = /*R*/[], END = /*END*/0, T0 = 2018, T1 = 2028.95, TOP = 250000, th = api.theme(), c = api.canvas(), F = '"Segoe UI", system-ui, sans-serif'; api.onTheme(function (t) { th = t; }); api.size(function () {});
  api.loop(function (t) {
    var w = el.clientWidth, h = el.clientHeight, g = c.g; if (!w || !g) return; var s = w < 761, x0 = s ? 16 : w * 0.49, x1 = w - (s ? 14 : 34), y0 = s ? 34 : 62, y1 = h - (s ? 62 : 78);
    var X = function (d) { return x0 + (x1 - x0) * (d - T0) / (T1 - T0); }, Y = function (v) { return y1 - (y1 - y0) * v / TOP; }; g.clearRect(0, 0, w, h); g.lineCap = "round"; g.lineJoin = "round";
    g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y1 + 0.5); g.lineTo(x1, y1 + 0.5); g.stroke(); g.setLineDash([2, 5]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y0); g.stroke(); g.setLineDash([]);
    R.forEach(function (r, i) {
      var a = X(r[0]), b = Y(r[1]), e = X(r[2]), open = r[2] > END; g.globalAlpha = open ? 0.95 : 0.55; g.strokeStyle = th.accent; g.lineWidth = s ? 1.5 : 1.9; if (open) g.setLineDash([5, 5]); g.beginPath(); g.moveTo(a, b); g.lineTo(e, y0); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
      if (!api.still()) { var u = ((t * 0.11 + i * 0.37) % 1.35); if (u <= 1) { g.fillStyle = th.accent; g.beginPath(); g.arc(a + (e - a) * u, b + (y0 - b) * u, s ? 2.4 : 3, 0, 7); g.fill(); } }
      g.fillStyle = th.page; g.strokeStyle = th.accent; g.lineWidth = s ? 1.8 : 2.2; g.beginPath(); g.arc(e, y0, s ? 4.2 : 5.6, 0, 7); g.fill(); g.stroke();
      if (!open) { var k = s ? 2 : 2.7; g.beginPath(); g.moveTo(e - k, y0 - k); g.lineTo(e + k, y0 + k); g.moveTo(e + k, y0 - k); g.lineTo(e - k, y0 + k); g.lineWidth = s ? 1.2 : 1.5; g.stroke(); }
    });
    g.beginPath(); P.forEach(function (p, i) { i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); }); g.strokeStyle = th.page; g.lineWidth = s ? 5 : 6; g.stroke(); g.strokeStyle = th.ink; g.lineWidth = s ? 2 : 2.6; g.stroke();
    var L = P[P.length - 1]; g.fillStyle = th.ink; g.beginPath(); g.arc(X(L[0]), Y(L[1]), s ? 3.4 : 4.4, 0, 7); g.fill();
    g.textBaseline = "alphabetic"; g.textAlign = "left"; g.font = "700 " + (s ? 14 : 16) + "px " + F; g.fillStyle = th.accent; g.fillText("$250,000", x0, y0 - (s ? 12 : 16)); g.fillStyle = th.ink; g.font = "600 " + (s ? 13 : 14.5) + "px " + F; g.fillText("$" + Math.round(L[1] / 1000) + ",000", X(L[0]) + 9, Y(L[1]) + 5);
    g.font = "500 " + (s ? 12.5 : 13.5) + "px " + F; g.fillStyle = th.muted; g.textAlign = "center"; [2018, 2020, 2022, 2024, 2026, 2028].forEach(function (y, i) { g.textAlign = i ? "center" : "left"; g.fillText(y, X(y), y1 + (s ? 16 : 19)); });
    g.textAlign = "left"; g.font = "600 " + (s ? 14 : 15) + "px " + F; g.fillStyle = th.ink; g.fillText("Bitcoin, and one target with " + R.length + " due dates", x0, h - (s ? 26 : 30)); g.font = "400 " + (s ? 13 : 14) + "px " + F; g.fillStyle = th.ink2; g.fillText("Each ray: from the day he said it to the day it was due", x0, h - (s ? 8 : 10));
  }, 0);
});
