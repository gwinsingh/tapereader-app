// Cover: fifteen funds, each a different kind of asset, 2008 to 2026, drawn as the strands of a rope. How far the strands stand apart is how many separate bets
// they really were over the last 26 weeks (a curved scale); each strand also bends with its own fund's move. research/edition2/ray-dalio/bets.js, export.js, make.js
TR.custom("ray-dalio-cover", function (el, data, api) {
  var B = @@B@@, T = @@T@@, W = @@W@@;
  var c = api.canvas(), th = api.theme(), N = B.length, S = W.length, lo = 0; api.onTheme(function (t) { th = t; });
  B.forEach(function (b, i) { if (T[i] > 2021 && b < B[lo] || lo === 0) lo = i; });
  var KIND = [0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 1, 1]; // shares and property, bonds, the rest
  var ORDER = [0, 3, 1, 2, 4, 5, 13, 6, 8, 14, 7, 9, 12, 11, 10], lane = []; ORDER.forEach(function (s, k) { lane[s] = (k - (S - 1) / 2) / ((S - 1) / 2); });
  function cr(a, p) { var i = Math.max(0, Math.min(a.length - 2, Math.floor(p))), f = p - i, y0 = a[Math.max(0, i - 1)], y1 = a[i], y2 = a[i + 1], y3 = a[Math.min(a.length - 1, i + 2)]; return y1 + 0.5 * f * (y2 - y0 + f * (2 * y0 - 5 * y1 + 4 * y2 - y3 + f * (3 * (y1 - y2) + y3 - y0))); }
  function soft(a, n) { return a.map(function (_, i) { var s = 0, k = 0; for (var j = -n; j <= n; j++) { var q = Math.max(0, Math.min(a.length - 1, i + j)), v = n + 1 - Math.abs(j); s += a[q] * v; k += v; } return s / k; }); }
  var raw = B.map(function (b) { return Math.pow((b - 1) / 7, 0.8); }), LB = soft(raw, 4), WS = W.map(function (a) { return soft(a, 3); }); // smoothed over about half a year for the eye; the number in the label is not
  for (var i0 = -4; i0 <= 4; i0++) { var a0 = (1 + Math.cos(i0 / 5 * Math.PI)) / 2; LB[lo + i0] = LB[lo + i0] * (1 - a0) + raw[lo] * a0; }
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, x0 = m ? -4 : w * 0.40, x1 = w + 4, y = h * (m ? 0.5 : 0.5), H = h * (m ? 0.5 : 0.56), s, k, P = m ? 200 : 420;
    g.clearRect(0, 0, w, h); g.lineCap = "round"; g.lineJoin = "round";
    function X(p) { return x0 + (x1 - x0) * p / (N - 1); }
    function Y(q, p) { var hw = Math.max(0.05, cr(LB, p)); return y + H * (lane[q] * hw + cr(WS[q], p) / 10 * 0.06 * Math.min(1, 0.25 + hw)); }
    var fade = g.createLinearGradient(x0, 0, x0 + (m ? 1 : w * 0.16), 0), col = [th.accent, th.blue, th.ink2];
    for (s = 0; s < S; s++) {
      g.beginPath(); for (k = 0; k <= P; k++) { var p = k / P * (N - 1); g[k ? "lineTo" : "moveTo"](X(p), Y(s, p)); }
      g.strokeStyle = col[KIND[s]]; g.globalAlpha = KIND[s] === 2 ? 0.5 : 0.72; g.lineWidth = m ? 1.5 : 2; g.stroke();
    }
    // a bead on every strand, all at the same date, travelling slowly: they crowd together where the fifteen had become one or two
    var q = ((t * 2.2) + lo) % (N - 1);
    for (s = 0; s < S; s++) { g.beginPath(); g.arc(X(q), Y(s, q), m ? 2.6 : 3.4, 0, 7); g.globalAlpha = 1; g.fillStyle = col[KIND[s]]; g.fill(); g.lineWidth = 1.2; g.strokeStyle = th.page; g.stroke(); }
    if (!m) { g.globalCompositeOperation = "destination-out"; fade.addColorStop(0, "rgba(0,0,0,1)"); fade.addColorStop(1, "rgba(0,0,0,0)"); g.globalAlpha = 1; g.fillStyle = fade; g.fillRect(0, 0, x0 + w * 0.16, h); g.globalCompositeOperation = "source-over"; }
    // words
    g.globalAlpha = 1; g.font = '500 ' + (m ? 14 : 15) + 'px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "alphabetic";
    var lx = X(lo), ly = y + h * (m ? 0.37 : 0.355); g.strokeStyle = th.ink2; g.lineWidth = 1; g.beginPath(); g.moveTo(lx, y + H * 0.16); g.lineTo(lx, ly - 18); g.stroke();
    function word(a, x, yy, al, ink) { g.textAlign = al; g.lineWidth = 5; g.strokeStyle = th.page; g.lineJoin = "round"; g.strokeText(a, x, yy); g.fillStyle = ink; g.fillText(a, x, yy); }
    word(m ? "Second half of 2022:" : "Second half of 2022: 15 kinds of asset,", lx, ly, "center", th.ink); word(m ? "15 assets, 1.6 bets" : "worth " + B[lo].toFixed(1) + " separate bets", lx, ly + 19, "center", th.ink);
    var yr = Math.floor(cr(T, q)); word(String(yr), Math.max(24, Math.min(w - 24, X(q))), y - h * (m ? 0.42 : 0.39), "center", th.ink2);
  }, 0);
});
