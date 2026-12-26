// Cover: real cups with handle in US shares, 2016 to 2026 (research/edition2/william-oneil/breakouts.js). Left of the pivot: the closes of each base, stretched to one width.
// Right of it, against the buying price: the 60 sessions after the breakout, each line stopped where the method stops it (8% down, 20% up) or after 60 sessions.
TR.custom("william-oneil-cover", function (el, data, api) {
  var P = /*DATA*/null, c = api.canvas(), th = api.theme(), N = P.length, A = P[0].a.length; // a: base, b: after, r: result, n: ticker, y: year
  api.onTheme(function (t) { th = t; });
  function orange() { return th.dark ? "#e8925c" : "#c45c28"; }
  var mean = P[0].a.map(function (_, k) { return P.reduce(function (s, p) { return s + p.a[k]; }, 0) / N; });
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, x0 = m ? 0 : w * 0.478, xp = m ? w * 0.46 : w * 0.715, x1 = m ? w - 8 : w - 24, top = m ? 34 : h * 0.13, bot = h - (m ? 26 : h * 0.12), hi = 24, lo = -31;
    var Y = function (v) { return top + (hi - Math.max(lo, Math.min(hi, v))) / (hi - lo) * (bot - top); }, XA = function (k) { return x0 + k / (A - 1) * (xp - x0); }, XB = function (k) { return xp + k / 60 * (x1 - xp); };
    g.clearRect(0, 0, w, h); g.lineJoin = "round"; g.lineCap = "round";
    var hot = Math.floor(t / 4.2) % N, u = (t % 4.2) / 4.2, i, k, p, col;
    for (i = 0; i < N; i++) { p = P[i];
      g.beginPath(); for (k = 0; k < A; k++) g[k ? "lineTo" : "moveTo"](XA(k), Y(p.a[k])); g.strokeStyle = th.ink; g.globalAlpha = th.dark ? 0.10 : 0.075; g.lineWidth = 1; g.stroke();
      g.beginPath(); g.moveTo(xp, Y(0)); for (k = 0; k < p.b.length; k++) g.lineTo(XB(k + 1), Y(p.b[k])); col = p.r === 1 ? th.accent : p.r === 0 ? orange() : th.muted; g.strokeStyle = col; g.globalAlpha = p.r === 2 ? 0.16 : 0.3; g.stroke();
      if (p.r !== 2) { g.beginPath(); g.arc(XB(p.b.length), Y(p.b[p.b.length - 1]), m ? 1.7 : 2.1, 0, 7); g.fillStyle = col; g.globalAlpha = 0.75; g.fill(); } }
    // the average base
    g.globalAlpha = 1; g.beginPath(); for (k = 0; k < A; k++) g[k ? "lineTo" : "moveTo"](XA(k), Y(mean[k])); g.strokeStyle = th.ink; g.lineWidth = m ? 2.5 : 3; g.stroke();
    // the three levels of the plan
    g.setLineDash([2, 5]); g.lineWidth = 1.2; g.strokeStyle = th.ink2; g.globalAlpha = 0.55; [20, 0, -8].forEach(function (v) { g.beginPath(); g.moveTo(v ? xp : x0 + (xp - x0) * 0.05, Y(v)); g.lineTo(x1, Y(v)); g.stroke(); }); g.setLineDash([]); g.globalAlpha = 1;
    // one trade at a time, walked by a dot
    p = P[hot]; var total = A + p.b.length, at = Math.min(total - 1, u * 1.25 * total), fade = u > 0.92 ? (1 - u) / 0.08 : Math.min(1, u / 0.05); col = p.r === 1 ? th.accent : p.r === 0 ? orange() : th.ink2;
    var pt = function (z) { return z < A ? [XA(z), Y(p.a[z])] : [XB(z - A + 1), Y(p.b[z - A])]; }, q, f = Math.floor(at), last = pt(f), nx = pt(Math.min(total - 1, f + 1));
    g.globalAlpha = fade; g.beginPath(); for (k = 0; k <= f; k++) { q = pt(k); g[k ? "lineTo" : "moveTo"](q[0], q[1]); } q = [last[0] + (nx[0] - last[0]) * (at - f), last[1] + (nx[1] - last[1]) * (at - f)]; g.lineTo(q[0], q[1]); g.strokeStyle = col; g.lineWidth = m ? 2.2 : 2.4; g.stroke();
    g.beginPath(); g.arc(q[0], q[1], m ? 4.5 : 5.5, 0, 7); g.fillStyle = col; g.fill(); g.strokeStyle = th.page; g.lineWidth = 2; g.stroke();
    // words
    g.font = '500 ' + (m ? 13.5 : 14.5) + 'px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "alphabetic"; g.fillStyle = th.ink; g.textAlign = "left"; g.globalAlpha = fade; g.fillText(p.n + ", " + p.y, m ? 12 : x0 + 8, m ? h - 8 : bot + h * 0.055);
    g.globalAlpha = 1; g.textAlign = "right"; g.fillStyle = th.accent; g.fillText("20% up: sell", x1, top - (m ? 12 : 14)); g.fillStyle = orange(); g.fillText("8% down: out", x1, Y(-8) + (m ? 34 : 40)); g.fillStyle = th.ink2; g.textAlign = m ? "left" : "right"; g.fillText(m ? "the base" : "the breakout", m ? 12 : xp - 10, m ? 20 : Y(0) - 12);
  }, 3.0);
});
