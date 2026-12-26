// Cover: the S&P 500, weekly closes July 2019 to 24 December 2026, and Michael Burry's 19 warnings about the whole market. Each warning leaves a thread at the level where it was made.
// Coloured: weeks in which the index stood below his latest warning. Data made by research/edition2/michael-burry/make.js.
TR.custom("michael-burry-cover", function (el, data, api) {
  var W = /*W*/, C = /*C*/, n = W.length, c = api.canvas(), th = api.theme(), lo = 2150, hi = 8150;
  var last = []; (function () { var k = -1; for (var i = 0; i < n; i++) { while (k + 1 < C.length && C[k + 1][0] <= i) k++; last.push(k); } })();
  function draw(t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight; if (!g || !w) return; g.clearRect(0, 0, w, h);
    var small = w < 761, x0 = small ? 16 : w * 0.48, x1 = w - (small ? 16 : 34), y0 = small ? 30 : h * 0.12, y1 = h - (small ? 26 : h * 0.12);
    var X = function (i) { return x0 + i / (n - 1) * (x1 - x0); }, Y = function (v) { return y1 - (v - lo) / (hi - lo) * (y1 - y0); }, i, k;
    // weeks below the latest warning
    g.fillStyle = th.accent; g.globalAlpha = th.dark ? 0.62 : 0.5; g.beginPath();
    for (i = 1; i < n; i++) { k = last[i]; if (k < 0 || last[i - 1] < 0) continue; var a = Math.min(W[i - 1], C[k][1]), b = Math.min(W[i], C[k][1]); if (a >= C[k][1] && b >= C[k][1]) continue; g.moveTo(X(i - 1), Y(C[k][1])); g.lineTo(X(i) + 0.5, Y(C[k][1])); g.lineTo(X(i) + 0.5, Y(b)); g.lineTo(X(i - 1), Y(a)); g.closePath(); } g.fill();
    // threads
    g.strokeStyle = th.accent; g.lineWidth = 1; C.forEach(function (q) { g.globalAlpha = th.dark ? 0.5 : 0.42; g.beginPath(); g.moveTo(X(q[0]), Y(q[1])); g.lineTo(x1, Y(q[1])); g.stroke(); });
    // the index
    g.globalAlpha = 1; g.strokeStyle = th.ink; g.lineWidth = small ? 1.8 : 2.2; g.lineJoin = "round"; g.beginPath(); for (i = 0; i < n; i++) i ? g.lineTo(X(i), Y(W[i])) : g.moveTo(X(i), Y(W[i])); g.stroke();
    // one slow walker from the first warning to today, and its distance to the latest warning
    var s = C[0][0], p = (t * 9) % (n - s + 60), pos = Math.min(n - 1, s + p); if (t < 0.4 || api.still()) pos = n - 1; i = Math.floor(pos); k = last[i]; var v = W[i] + (W[Math.min(n - 1, i + 1)] - W[i]) * (pos - i);
    if (k >= 0) { g.strokeStyle = th.ink2; g.lineWidth = 1; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(X(pos), Y(v)); g.lineTo(X(pos), Y(C[k][1])); g.stroke(); g.setLineDash([]); }
    g.fillStyle = th.page; g.beginPath(); g.arc(X(pos), Y(v), small ? 5.5 : 6.5, 0, 7); g.fill(); g.strokeStyle = th.ink; g.lineWidth = 2; g.stroke();
    // the warnings
    C.forEach(function (q, j) { var on = j === k; g.fillStyle = th.page; g.beginPath(); g.arc(X(q[0]), Y(q[1]), (on ? 6.6 : 5) - (small ? 0.8 : 0), 0, 7); g.fill(); g.fillStyle = th.accent; g.beginPath(); g.arc(X(q[0]), Y(q[1]), (on ? 5 : 3.5) - (small ? 0.5 : 0), 0, 7); g.fill(); });
    g.font = "600 " + (small ? 12.5 : 14) + 'px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "alphabetic";
    function lab(s, x, y, col, al) { g.textAlign = al || "left"; g.lineWidth = 5; g.lineJoin = "round"; g.strokeStyle = th.page; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); }
    lab("S&P 500, 2019 to 2026", X(s) - (small ? 0 : 4), Y(5150), th.ink); lab("19 warnings, each a dot", X(s) - (small ? 0 : 4), Y(5150) + (small ? 17 : 20), th.accent);
    var z = C[11]; g.strokeStyle = th.accent; g.lineWidth = 1; g.beginPath(); g.moveTo(X(z[0]), Y(z[1]) + 6); g.lineTo(X(z[0]), Y(3250) - (small ? 12 : 14)); g.stroke(); lab("“Sell.”", X(z[0]) - 2, Y(3250), th.accent, "center");
  }
  api.onTheme(function (t) { th = t; draw(api.t); }); api.size(function () { draw(api.t); }); draw(0); api.loop(draw, 0);
});
