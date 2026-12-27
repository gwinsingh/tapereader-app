// Cover: twelve yearly returns from the notes, sorted on the left by size. On the right the same twelve, sorted another way: by years covered, by the worst
// calendar year, by the lead over the index. Each ribbon is one investor; full colour = the record can be checked from outside. Numbers: research/edition2/investor-styles-method/rank.js
TR.custom("investor-styles-method-cover", function (el, data, api) {
  // left order: Simons, Druckenmiller, Lynch, Burry, Tepper, Buffett, Griffin, Ackman, Wood, Thiel, O'Leary, Dalio. Values: place on the right in each sorting
  var R = [[2, 4, 7, 11, 3, 0, 1, 5, 8, 10, 9, 6], [2, 1, 0, 5, 8, 9, 10, 6, 11, 7, 3, 4], [0, 2, 4, 1, 3, 5, 6, 8, 9, 7, 10, 11]], CK = [0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0],
    L = ["by years covered", "by worst year", "by lead over the index"], O = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"], N = 12, BUF = 5, HOLD = 6, MOVE = 2.2;
  var c = api.canvas(), th = api.theme(), F = '"Segoe UI", system-ui, sans-serif'; api.onTheme(function (t) { th = t; });
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761; if (!w) return; g.clearRect(0, 0, w, h);
    var x0 = m ? 24 : w * 0.53, x1 = m ? w - 24 : w * 0.945, top = m ? 50 : h * 0.17, bot = h - (m ? 24 : h * 0.12), st = (bot - top) / (N - 1), lw = Math.min(m ? 11 : 17, st * 0.5);
    var P = HOLD + MOVE, k = Math.floor(t / P), u = t - k * P, a = R[k % 3], b = R[(k + 1) % 3], e = u < HOLD ? 0 : (u - HOLD) / MOVE; e = e * e * (3 - 2 * e);
    function Y(i) { return top + st * i; } function right(i) { return Y(a[i] + (b[i] - a[i]) * e); }
    function ribbon(i) { var y0 = Y(i), y1 = right(i), d = (x1 - x0) * 0.46; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + d, y0, x1 - d, y1, x1, y1); }
    g.lineCap = "round";
    [0, 1].forEach(function (on) { for (var i = 0; i < N; i++) { if (CK[i] !== on || i === BUF) continue; ribbon(i); g.globalAlpha = on ? 0.62 : th.dark ? 0.24 : 0.17; g.strokeStyle = on ? th.accent : th.ink; g.lineWidth = lw; g.stroke(); } });
    ribbon(BUF); g.globalAlpha = 1; g.strokeStyle = th.page; g.lineWidth = lw + 5; g.stroke(); ribbon(BUF); g.strokeStyle = th.accent; g.lineWidth = lw + 1; g.stroke();
    // a slow bead runs along Buffett's ribbon
    var q = (t * 0.11 + 0.36) % 1, y0 = Y(BUF), y1 = right(BUF), p = 1 - q, d = (x1 - x0) * 0.46, bx = p * p * p * x0 + 3 * p * p * q * (x0 + d) + 3 * p * q * q * (x1 - d) + q * q * q * x1, by = (p * p * p + 3 * p * p * q) * y0 + (3 * p * q * q + q * q * q) * y1;
    g.fillStyle = th.page; g.beginPath(); g.arc(bx, by, lw * 0.28, 0, 7); g.fill();
    g.textBaseline = "alphabetic"; g.font = "500 " + (m ? 13.5 : 15) + "px " + F; g.fillStyle = th.ink2; g.textAlign = "left"; g.fillText("Sorted by yearly return", x0 - lw / 2, top - (m ? 20 : 26));
    g.textAlign = "right"; g.globalAlpha = e ? Math.abs(1 - 2 * e) : 1; g.fillText(L[(k + (e > 0.5 ? 1 : 0)) % 3], x1 + lw / 2, top - (m ? 20 : 26));
    g.globalAlpha = 1; g.lineJoin = "round"; g.lineWidth = 5; g.strokeStyle = th.page; g.fillStyle = th.ink; g.font = "600 " + (m ? 13.5 : 15) + "px " + F;
    function tag(s, x, y, al) { g.textAlign = al; g.strokeText(s, x, y); g.fillText(s, x, y); }
    tag("Buffett, 6th", x0 + 2, y0 - lw * 0.5 - (m ? 6 : 9), "left");
    if (e < 0.02 || e > 0.98) { var r = (e > 0.5 ? b : a)[BUF]; tag(O[r], x1 - 4, Y(r) + (r ? -lw * 0.5 - 7 : lw * 0.5 + 18), "right"); }
  }, 2);
});
