// Cover: SoftBank's share price since January 2000 as a sea bed. The water stands at the closing high of 18 February 2000, so the depth is the loss of whoever bought that day.
// Month-end closes as a percent of that high (split-adjusted, no dividends; the lows and highs of seven months are the extreme closes). Log scale. research/edition2/masayoshi-son/hold.js
TR.custom("masayoshi-son-cover", function (el, data, api) {
  var P = [57.7,100,50.3,43.8,27.2,23.7,15.1,23.2,16.6,10.8,9.54,6.54,11.5,8.64,7.75,7.75,7.45,6.74,5.18,3.81,3.48,4.32,4.42,3.49,3.26,2.97,3.91,3.21,3.21,2.74,2.23,2.04,1.94,1.54,1.37,2.23,2.54,2.57,2.27,2.2,2.63,3.75,5.74,5.64,7.78,9.31,6.84,5.41,6.18,6.66,8.03,8.24,7.75,7.91,6.46,7.71,8.42,7.91,8.37,8.23,8.08,7.47,7.29,6.96,6.45,7.17,7.6,9.25,10.4,10.8,15.9,24.6,19.5,17.8,17.1,14.5,13.5,12.7,10.4,10.1,12.1,12.7,12,11.4,14,14.8,15,12.8,13.3,13.2,12.4,11,10.5,13.2,12.6,11.4,9.59,10.3,8.94,10.4,9.2,8.85,9.83,8.98,6.64,3.21,6.44,7.93,6.99,5.93,6.21,7.66,8.58,9.31,9.96,10.3,9.76,10.8,10.2,10.7,11.4,11.5,11.4,10.4,10.8,11.7,12.8,11.9,13.5,12.8,14.4,13.9,14,16.6,16.4,16.8,15.6,15,14.9,12.5,11.3,12.8,12.6,11.2,10.5,12,12.1,11.8,12.1,14.6,14.9,15.8,15.6,12.5,15.3,15.5,16.1,17,21.5,23.9,25.6,28.6,30.9,30.6,33.6,36.1,41,45.5,37.4,37.9,38.6,37.5,36.3,37.3,37.4,37.1,38,39.3,39.4,35.7,34.4,36.4,34.5,37.1,36.8,35.6,34,34.9,27.1,33.6,32.3,30.4,26,27.6,26.5,29.6,30.8,28.6,28.2,33.4,32.3,32.6,33.2,38.4,43,41.4,38.9,41.7,44.5,45,44.3,44.1,44.9,49.2,46.9,44.1,44.4,44,39.3,42,38.4,39.4,45.8,50.9,56.7,44.7,47.1,36.1,42.2,50.8,53.1,57.1,50.7,51.1,55.7,47.7,41.9,41.4,42.1,47,44.7,49.6,26.6,45.8,47.8,53.9,65.2,65.3,64,67.2,71.9,79.7,80.2,97.9,105,97.8,81.7,76.9,67.6,61.1,64.1,61,59.6,53.7,49.6,50.7,55,52.1,53.2,51.8,55.4,55,48.5,63.3,58.9,55.8,60.8,54.6,51.3,50.4,54.1,67,71.6,64.7,62.7,60.6,59.5,62.2,63.9,86.9,88.4,78.3,89.4,103,90.6,83.1,83.3,93.9,88.4,90.8,93.1,81.8,74,70.9,75.3,104,117,161,185,268,166,174,168,162,141,206,296,341,208,206,254,177,107,176], N = P.length, c = api.canvas(), th = api.theme(), F = '"Segoe UI", system-ui, sans-serif';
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
