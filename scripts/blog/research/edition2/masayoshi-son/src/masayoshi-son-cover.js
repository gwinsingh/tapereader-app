// Cover: SoftBank's share price since January 2000 as a sea bed. The water stands at the closing high of 18 February 2000, so the depth is the loss of whoever bought that day.
// Month-end closes as a percent of that high (split-adjusted, no dividends; the lows and highs of seven months are the extreme closes). Log scale. research/edition2/masayoshi-son/hold.js
TR.custom("masayoshi-son-cover", function (el, data, api) {
  var P = /*COVER*/[], N = P.length, c = api.canvas(), th = api.theme(), F = '"Segoe UI", system-ui, sans-serif';
  api.onTheme(function (t) { th = t; });
  var lo = Math.log(0.95), hi = Math.log(520), WL = Math.log(100);
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761; if (!w) return; g.clearRect(0, 0, w, h);
    var x0 = m ? 0 : w * 0.47, x1 = w, top = m ? 16 : h * 0.13, bot = h - (m ? 26 : 34), k, i;
    function X(q) { return x0 + (x1 - x0) * q / (N - 1); } function Y(v) { return bot - (bot - top) * (Math.log(v) - lo) / (hi - lo); }
    var wl = bot - (bot - top) * (WL - lo) / (hi - lo);
    function wave(x) { return wl + Math.sin(x / 46 + t * 0.7) * 1.7 + Math.sin(x / 19 - t * 0.5) * 0.9; }
    function bed() { g.moveTo(X(0), h + 2); for (i = 0; i < N; i++) g.lineTo(X(i), Y(P[i])); g.lineTo(X(N - 1), h + 2); g.closePath(); }
    // water: from the first high on, down to the bed
    g.save(); g.beginPath(); g.moveTo(X(1), h); for (k = X(1); k <= x1 + 6; k += 6) g.lineTo(k, wave(k)); g.lineTo(x1 + 6, h); g.closePath(); g.clip();
    var a = g.createLinearGradient(0, wl, 0, bot); a.addColorStop(0, th.accent); a.addColorStop(1, th.accent); g.fillStyle = a; g.globalAlpha = th.dark ? 0.26 : 0.17; g.fillRect(x0, 0, x1 - x0, h);
    // deeper water is darker, in four soft steps
    for (k = 1; k < 5; k++) { g.globalAlpha = th.dark ? 0.085 : 0.07; g.beginPath(); var yy = wl + (bot - wl) * k * 0.2; g.moveTo(x0, h); for (i = Math.floor(x0); i <= x1 + 12; i += 12) g.lineTo(i, yy + Math.sin(i / 90 + t * 0.22 + k * 1.7) * 5); g.lineTo(x1 + 12, h); g.closePath(); g.fill(); }
    g.restore();
    // the bed and the hills
    g.beginPath(); bed(); g.globalAlpha = 1; g.fillStyle = th.page; g.fill(); g.fillStyle = th.ink; g.globalAlpha = th.dark ? 0.2 : 0.13; g.fill();
    g.beginPath(); for (i = 0; i < N; i++) g[i ? "lineTo" : "moveTo"](X(i), Y(P[i])); g.globalAlpha = 0.9; g.strokeStyle = th.ink; g.lineWidth = m ? 1.5 : 1.8; g.lineJoin = "round"; g.stroke();
    // the surface, drawn only where there is water under it
    g.strokeStyle = th.accent; g.lineWidth = 2; g.globalAlpha = 1; g.beginPath(); var on = false; for (k = X(1); k <= x1; k += 3) { i = (k - x0) / (x1 - x0) * (N - 1); var p = Math.exp(Math.log(P[Math.floor(i)]) * (1 - i % 1) + Math.log(P[Math.min(N - 1, Math.floor(i) + 1)]) * (i % 1)); if (p < 100) { g[on ? "lineTo" : "moveTo"](k, wave(k)); on = true; } else on = false; } g.stroke();
    // a diver walks along the bed, one year in about 1.6 seconds; the first picture finds him at the bottom, November 2002
    var u = (34 + Math.max(0, t - 3) * 7.5) % (N - 1 + 40); u = Math.min(N - 1, u); i = Math.floor(u); var f = u - i, v = Math.exp(Math.log(P[i]) * (1 - f) + Math.log(P[Math.min(N - 1, i + 1)]) * f), dx = X(u), dy = Y(v), s = m ? 14 : 15;
    g.globalAlpha = 1; g.fillStyle = th.page; g.beginPath(); g.arc(dx, dy, 8, 0, 7); g.fill(); g.fillStyle = th.accent; g.beginPath(); g.arc(dx, dy, 5.5, 0, 7); g.fill();
    var left = dx > x0 + (x1 - x0) * 0.72, tx = dx + (left ? -13 : 13), ch = Math.round(v - 100), ty = Math.min(h - 9, dy + 24); g.textAlign = left ? "right" : "left"; g.textBaseline = "alphabetic"; g.font = "600 " + s + "px " + F; g.lineJoin = "round"; g.lineWidth = 4; g.strokeStyle = th.page;
    var lab = (2000 + Math.floor(i / 12)) + ": " + (ch < 0 ? "−" + (ch < -98 ? "99" : Math.abs(ch)) : "+" + ch) + "%"; g.globalAlpha = 1; g.fillStyle = th.ink; g.fillText(lab, tx, ty);
    // the one fixed label
    g.font = "500 " + (m ? 13 : 14) + "px " + F; g.textAlign = "left"; g.fillStyle = th.accent; g.fillText(m ? "Price of February 2000" : "The price of February 2000", X(1) + 10, wl - 9);
  }, 3);
});
