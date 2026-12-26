// Cover: GameStop, daily closes, 4 January to 26 February 2021 (Yahoo Finance, prices as traded then). The line at $39.36 is the close of 19 January, when Citron said $20 was next.
// Below the line: all a short seller could win. Above it: what the price did.
TR.custom("hedge-fund-equity-primer-cover", function (el, data, api) {
  var C = [17.25,17.37,18.36,18.08,17.69,19.94,19.95,31.40,39.91,35.50,39.36,39.12,43.03,65.01,76.79,147.98,347.51,193.60,325.00,225.00,90.00,92.41,53.50,63.77,60.00,50.31,51.20,51.10,52.40,49.51,45.94,40.69,40.59,46.00,44.97,91.71,108.73,101.74], s0 = 10, E = C[s0], n = C.length, th = api.theme(), c = api.canvas();
  function at(p) { var i = Math.floor(p), f = p - i; return C[i] + ((C[Math.min(n - 1, i + 1)]) - C[i]) * f; }
  function draw(t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight; if (!g || !w) return; g.clearRect(0, 0, w, h);
    var small = w < 761, x0 = small ? 16 : w * 0.5, x1 = w - (small ? 16 : 36), top = small ? 26 : h * 0.1, bot = h - (small ? 34 : h * 0.14), hi = 362;
    var X = function (i) { return x0 + i / (n - 1) * (x1 - x0); }, Y = function (v) { return bot - v / hi * (bot - top); }, i, y = Y(E), F = '"Segoe UI", system-ui, sans-serif';
    // everything that could be won
    g.fillStyle = th.good; g.globalAlpha = th.dark ? 0.42 : 0.3; g.fillRect(X(s0), y, x1 - X(s0), Y(0) - y);
    // what was lost on paper
    g.globalAlpha = th.dark ? 0.5 : 0.36; g.fillStyle = th.accent; g.beginPath(); g.moveTo(X(s0), y); for (i = s0; i < n; i++) g.lineTo(X(i), Math.min(y, Y(C[i]))); g.lineTo(X(n - 1), y); g.closePath(); g.fill(); g.globalAlpha = 1;
    g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, Y(0) + 0.5); g.lineTo(x1, Y(0) + 0.5); g.stroke();
    g.strokeStyle = th.ink; g.lineWidth = 1.2; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(X(s0), y); g.lineTo(x1, y); g.stroke(); g.setLineDash([]);
    g.strokeStyle = th.ink; g.lineWidth = small ? 2 : 2.6; g.lineJoin = "round"; g.beginPath(); C.forEach(function (v, k) { k ? g.lineTo(X(k), Y(v)) : g.moveTo(X(k), Y(v)); }); g.stroke();
    // a slow walker: result for each share sold short at $39.36
    var span = n - 1 - s0, p = api.still() || t < 0.6 ? 16 : s0 + ((t - 0.6) * 1.15 + 6) % (span + 4); p = Math.min(n - 1, p); var v = at(p), r = E - v;
    g.strokeStyle = r < 0 ? th.accent : th.good; g.lineWidth = 2; g.beginPath(); g.moveTo(X(p), y); g.lineTo(X(p), Y(v)); g.stroke();
    g.fillStyle = th.page; g.beginPath(); g.arc(X(p), Y(v), small ? 6 : 7, 0, 7); g.fill(); g.strokeStyle = th.ink; g.lineWidth = 2.2; g.stroke();
    function lab(s, x, yy, col, al, sz) { g.font = "600 " + sz + "px " + F; g.textAlign = al || "left"; g.lineWidth = 5; g.lineJoin = "round"; g.strokeStyle = th.page; g.strokeText(s, x, yy); g.fillStyle = col; g.fillText(s, x, yy); }
    var z = small ? 12.5 : 14, right = p > n - 14;
    lab((r < 0 ? "−$" : "+$") + Math.abs(Math.round(r)) + " a share", X(p) + (right ? -13 : 13), Math.max(top + 4, Math.min(y - 14, Y(v) + 5)), r < 0 ? th.accent : th.ink, right ? "right" : "left", small ? 15 : 18);
    if (small) lab("sold at $39", X(s0) - 5, y - 12, th.ink, "right", z); else lab("sold short at $39", X(s0) - 7, y - 11, th.ink, "right", z);
    g.font = "600 " + z + "px " + F; g.textAlign = "center"; g.fillStyle = th.ink; g.fillText("all that could be won", (X(s0) + x1) / 2, (y + Y(0)) / 2 + 5);
    lab("GameStop, Jan and Feb 2021", x0, Y(0) + (small ? 18 : 21), th.ink2, "left", z);
  }
  api.onTheme(function (t) { th = t; draw(api.t); }); api.size(function () { draw(api.t); }); draw(0); api.loop(draw, 0);
});
