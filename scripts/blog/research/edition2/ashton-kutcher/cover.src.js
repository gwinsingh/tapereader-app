// Cover: the price of one Uber share on a log scale. Left of the door only invited investors could buy; right of it, anyone.
// Built by research/edition2/ashton-kutcher/pack.js from cover.src.js: edit the source, not this file. Private prices: Uber's filings and press reports; public ones: week-end closes.
TR.custom("ashton-kutcher-cover", function (el, data, api) {
  var W = __UBER__, V = [[287, 0.0090625], [410, 0.07303], [700, 0.354475], [1330, 3.5635], [1618, 15.5125], [2273, 48.77], [2888, 32.96]], T0 = 250, T1 = 6201, D0 = W[0][0];
  var c = api.canvas(), th = api.theme(), F = '"Segoe UI", system-ui, sans-serif', lo = Math.log(0.0055), hi = Math.log(130); api.onTheme(function (t) { th = t; }); api.size(function () {});
  var P = V.concat(W);
  api.loop(function (t) {
    var w = el.clientWidth, h = el.clientHeight, g = c.g; if (!w || !g) return; var s = w < 761, x0 = s ? 16 : w * 0.5, x1 = w - (s ? 66 : 104), y0 = s ? 26 : 62, y1 = h - (s ? 34 : 66);
    function X(d) { return x0 + (x1 - x0) * (d - T0) / (T1 - T0); } function Y(v) { return y1 - (y1 - y0) * (Math.log(v) - lo) / (hi - lo); }
    var xd = X(D0), k; g.clearRect(0, 0, w, h); g.lineJoin = g.lineCap = "round";
    // the closed room
    g.globalAlpha = th.dark ? 0.16 : 0.09; g.fillStyle = th.accent; g.fillRect(x0, y0 - 14, xd - x0, y1 - y0 + 14); g.globalAlpha = 1;
    // under the private climb
    g.globalAlpha = th.dark ? 0.26 : 0.17; g.beginPath(); g.moveTo(X(V[0][0]), y1); V.forEach(function (p, i) { if (i) g.lineTo(X(p[0]), Y(V[i - 1][1])); g.lineTo(X(p[0]), Y(p[1])); }); g.lineTo(xd, Y(V[6][1])); g.lineTo(xd, y1); g.closePath(); g.fill(); g.globalAlpha = 1;
    g.strokeStyle = th.accent; g.lineWidth = s ? 2.8 : 3.6; g.beginPath(); V.forEach(function (p, i) { if (i) g.lineTo(X(p[0]), Y(V[i - 1][1])); i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); }); g.lineTo(xd, Y(V[6][1])); g.lineTo(xd, Y(W[0][1])); g.stroke();
    // the door
    g.strokeStyle = th.ink; g.lineWidth = s ? 2 : 2.6; g.beginPath(); g.moveTo(xd, y0 - 14); g.lineTo(xd, y1); g.stroke();
    // the public years
    g.strokeStyle = th.ink; g.lineWidth = s ? 1.7 : 2.1; g.beginPath(); W.forEach(function (p, i) { i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); }); g.stroke();
    V.forEach(function (p) { g.fillStyle = th.page; g.beginPath(); g.arc(X(p[0]), Y(p[1]), s ? 5 : 6.6, 0, 7); g.fill(); g.fillStyle = th.accent; g.beginPath(); g.arc(X(p[0]), Y(p[1]), s ? 3.4 : 4.6, 0, 7); g.fill(); });
    // a slow light walks from the first cheque to today, then rests
    var q = (t % 20) / 15, i = 0, d = q < 1 && t > 0 ? P[0][0] + (P[P.length - 1][0] - P[0][0]) * q : P[P.length - 1][0]; while (i < P.length - 1 && P[i + 1][0] <= d) i++; var v = P[i][1], col = d < D0 ? th.accent : th.ink;
    g.globalAlpha = 0.22; g.fillStyle = col; g.beginPath(); g.arc(X(d), Y(v), s ? 11 : 15, 0, 7); g.fill(); g.globalAlpha = 1; g.fillStyle = th.page; g.beginPath(); g.arc(X(d), Y(v), s ? 6 : 7.6, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(X(d), Y(v), s ? 4 : 5.2, 0, 7); g.fill();
    var e = W[W.length - 1][1]; g.textBaseline = "middle"; g.textAlign = "left"; g.fillStyle = th.ink; g.font = "700 " + (s ? 16 : 22) + "px " + F; g.fillText("$" + e.toFixed(2), x1 + (s ? 9 : 20), Y(e)); g.font = "500 " + (s ? 12.5 : 13.5) + "px " + F; g.fillStyle = th.muted; g.fillText("Dec 2026", x1 + (s ? 9 : 20), Y(e) + (s ? 17 : 23));
    g.textBaseline = "alphabetic"; g.fillStyle = th.accent; g.font = "600 " + (s ? 13 : 15) + "px " + F; g.fillText(s ? "One Uber share," : "One Uber share, by invitation", x0 + (s ? 7 : 12), y0 + (s ? 2 : 6)); g.fillText(s ? "by invitation (log scale)" : "(log scale)", x0 + (s ? 7 : 12), y0 + (s ? 18 : 25)); g.fillText("$0.009", X(V[1][0]) + (s ? 6 : 9), Y(V[0][1]) + 4);
    g.fillStyle = th.ink; g.fillText(s ? "Open to all" : "Open to anyone", xd + (s ? 7 : 12), y1 - (s ? 26 : 34)); g.font = "400 " + (s ? 12.5 : 14) + "px " + F; g.fillStyle = th.ink2; g.fillText(s ? "from $41.57" : "first close $41.57", xd + (s ? 7 : 12), y1 - (s ? 10 : 14));
    g.fillStyle = th.muted; g.font = "500 " + (s ? 12.5 : 13.5) + "px " + F; g.fillText("2010", X(V[0][0]) - (s ? 4 : 6), y1 + 19); g.textAlign = "center"; g.fillText("May 2019", xd, y1 + 19);
  }, 0);
});
