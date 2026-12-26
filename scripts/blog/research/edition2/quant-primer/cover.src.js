// Cover: the 100 best of 4,109 filters, searched on real opening range breakouts of 2016 to 2022, and what the same filters did from 2023 to 24 Dec 2026. Running total in R, quarter by quarter, after costs.
// Real results; rules in research/edition2/quant-primer/hunt.js. Built by pack.js from cover.src.js: edit the source, not this file.
TR.custom("quant-primer-cover", function (el, data, api) {
  var P = /*LINES*/[], Q = P[0].length - 1, CUT = 28, c = api.canvas(), th = api.theme(), hi = 0, lo = 0; api.onTheme(function (t) { th = t; });
  P.forEach(function (a) { a.forEach(function (v) { hi = Math.max(hi, v); lo = Math.min(lo, v); }); });
  var FULL = 7, FADE = 1.2, HOLD = 4, DRAW = 7, ALL = FULL + FADE + HOLD + DRAW;
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  api.loop(function (time) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, s = w < 761; g.clearRect(0, 0, w, h); if (!w) return; var L = s ? 14 : w * 0.5, R = s ? w - 14 : w - 40, T = s ? 44 : h * 0.17, B = h - (s ? 34 : 60), t = time % ALL, to, al = 1;
    if (t < FULL) to = Q; else if (t < FULL + FADE) { to = Q; al = 1 - ease((t - FULL) / FADE); } else if (t < FULL + FADE + HOLD) { to = CUT; } else to = CUT + (Q - CUT) * ease((t - FULL - FADE - HOLD) / DRAW);
    function X(q) { return L + (R - L) * q / Q; } function Y(v) { return T + (B - T) * (hi - v) / (hi - lo); } var m = X(CUT);
    g.fillStyle = th.accent; g.globalAlpha = 0.06; g.fillRect(m, T - 14, R - m, B - T + 14); g.globalAlpha = 1; g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Y(0)); g.lineTo(R, Y(0)); g.stroke(); g.setLineDash([3, 5]); g.beginPath(); g.moveTo(m, T - 14); g.lineTo(m, B); g.stroke(); g.setLineDash([]); g.lineJoin = "round"; g.lineCap = "round";
    function seg(a, from, end) { g.beginPath(); g.moveTo(X(from), Y(a[from])); for (var q = from + 1; q <= Math.floor(end); q++) g.lineTo(X(q), Y(a[q])); var k = Math.floor(end); if (end > k && k < Q) g.lineTo(X(end), Y(a[k] + (a[k + 1] - a[k]) * (end - k))); g.stroke(); }
    for (var i = P.length - 1; i >= 0; i--) { var top = i === 0; g.lineWidth = top ? 3 : 1.1; g.strokeStyle = th.accent; g.globalAlpha = top ? 1 : 0.3; seg(P[i], 0, CUT); if (to > CUT) { g.strokeStyle = top ? th.ink : th.ink2; g.globalAlpha = (top ? 1 : 0.3) * al; seg(P[i], CUT, to); } }
    g.globalAlpha = 1; g.font = "600 " + (s ? 14 : 15) + 'px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "alphabetic"; g.fillStyle = th.ink; g.textAlign = "left"; g.fillText(s ? "The 100 best of 4,109 filters" : "The 100 best of 4,109 trading filters", L, T - 24); g.font = "500 14px \"Segoe UI\", system-ui, sans-serif"; g.fillStyle = th.ink2; g.fillText("2016 to 2022, searched", L, B + 22); g.textAlign = "right"; g.fillText(s ? "2023 on, new" : "2023 to 2026, new", R, B + 22);
  }, 0);
});
