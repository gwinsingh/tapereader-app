// Cover: one idea, 150 trades. Microsoft, 4 and 5 November 2026. Every line is the running result, in R, of one way to trade the same morning (rules in research/edition2/trading-styles-primer/engine.js).
// Built by pack.js from cover.src.js: edit the source, not this file.
TR.custom("trading-styles-primer-cover", function (el, data, api) {
  var F = /*FIVE*/, P = /*PLANS*/, seen = {}, L = [], i;
  P.forEach(function (p) { var k = JSON.stringify(p[1]); if (seen[k]) { seen[k].n++; return; } var f = p[1], e = f[0][2], r0 = 0, out = [], q = 0, c = 0, j = 0, end = f[f.length - 1][0];
    // R of the plan from its result: money made divided by the result; plans with result 0 use the stop distance found from the losing twin
    var m = 0; f.forEach(function (x) { m -= x[3] * x[2]; }); r0 = Math.abs(p[0]) > 0.02 ? m / p[0] : null; seen[k] = { n: 1 }; L.push(seen[k]); seen[k].f = f; seen[k].r = p[0]; seen[k].e = e; seen[k].r0 = r0; seen[k].end = end; });
  L.forEach(function (o) { if (o.r0 == null) { var t = L.filter(function (z) { return z.r0 && z.e === o.e && (z.f[1][2] === o.f[1][2] || z.r < -0.9); })[0]; o.r0 = t ? t.r0 : 5.71; }
    var q = 0, c = 0, j = 0; o.y = []; for (var b = 0; b < 156; b++) { while (j < o.f.length && o.f[j][0] <= b) { q += o.f[j][3]; c -= o.f[j][3] * o.f[j][2]; j++; } o.y.push((c + q * F[b][3]) / o.r0); } });
  L.sort(function (a, b) { return a.r - b.r; }); var n = L.length, c = api.canvas(), th = api.theme(), back = document.createElement("canvas"), dirty = true, order = [], rnd = api.rng(11);
  for (i = 0; i < n; i++) order.push(i); for (i = n - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
  var first = 0; L.forEach(function (o, k) { if (Math.abs(o.r - 1.398) < 0.002) first = k; }); order.splice(order.indexOf(first), 1); order.unshift(first);
  function G(w, h) { var s = w < 761; return { s: s, L: s ? 14 : w * 0.5, R: s ? w - 68 : w - 84, T: s ? h * 0.15 : h * 0.2, B: s ? h * 0.87 : h * 0.86, w: w, h: h }; }
  function X(g, b) { return g.L + (g.R - g.L) * b / 155; } function sc(v) { return v < 0 ? -Math.pow(-v, 0.62) : Math.pow(v, 0.62); } var S0 = sc(-2.3), S1 = 0; L.forEach(function (o) { o.y.forEach(function (v) { S1 = Math.max(S1, sc(v)); }); }); function Y(g, v) { return g.B - (g.B - g.T) * (sc(v) - S0) / (S1 - S0); } // the scale is compressed upward so that small results can be told apart
  function path(q, g, o, to) { q.beginPath(); for (var b = 0; b <= to; b++) { var x = X(g, b), y = Y(g, o.y[b]); b ? q.lineTo(x, y) : q.moveTo(x, y); } q.stroke(); }
  function still(g) {
    var r = Math.min(2, window.devicePixelRatio || 1), q = back.getContext("2d"), f = (g.s ? "13px" : "14px") + ' "Segoe UI", system-ui, sans-serif'; back.width = Math.round(g.w * r); back.height = Math.round(g.h * r); q = back.getContext("2d"); q.setTransform(r, 0, 0, r, 0, 0); q.lineJoin = "round";
    q.strokeStyle = th.axis; q.lineWidth = 1; q.beginPath(); q.moveTo(g.L, Y(g, 0)); q.lineTo(g.R, Y(g, 0)); q.stroke(); q.setLineDash([3, 5]); q.beginPath(); q.moveTo(X(g, 77.5), g.T - 4); q.lineTo(X(g, 77.5), g.B + 4); q.stroke(); q.setLineDash([]);
    L.forEach(function (o) { q.strokeStyle = o.r > 0.001 ? th.accent : th.dark ? "#a5a39b" : "#6f6d66"; q.globalAlpha = o.r > 0.001 ? 0.42 : 0.34; q.lineWidth = Math.min(3, 0.8 + o.n * 0.12); path(q, g, o, 155); }); q.globalAlpha = 1;
    q.font = "500 " + f; q.fillStyle = th.ink2; q.textBaseline = "alphabetic"; q.textAlign = "left"; var by = g.h - (g.s ? 10 : 24); q.fillText(g.s ? "Wed 4 Nov" : "Wednesday 4 November", g.L, by); q.textAlign = "right"; q.fillText("Thursday", g.R, by);
    q.font = "600 " + f; q.fillStyle = th.ink; q.textAlign = "left"; q.fillText(g.s ? "One morning, 150 ways to trade it" : "One share, one morning, 150 ways to trade it", g.L, g.T - (g.s ? 13 : 26));
  }
  api.onTheme(function (t) { th = t; dirty = true; }); api.size(function () { dirty = true; }); var EACH = 4.6;
  api.loop(function (t) {
    var w = el.clientWidth, h = el.clientHeight, q = c.g; if (!w || !q) return; var g = G(w, h); if (dirty) { still(g); dirty = false; } q.clearRect(0, 0, w, h); q.drawImage(back, 0, 0, w, h);
    var k = Math.floor(t / EACH), u = (t % EACH) / EACH, o = L[order[k % n]], run = k === 0 ? 1 : Math.min(1, u / 0.62), fade = u > 0.92 ? 1 - (u - 0.92) / 0.08 : 1, to = Math.max(1, Math.round(155 * (1 - Math.pow(1 - run, 1.6)))), v = o.y[to], x = X(g, to), y = Y(g, v), good = v > 0.001;
    q.lineJoin = "round"; q.lineCap = "round"; q.globalAlpha = fade; q.strokeStyle = th.page; q.lineWidth = g.s ? 6 : 8; path(q, g, o, to); q.strokeStyle = th.ink; q.lineWidth = g.s ? 2.4 : 3; path(q, g, o, to);
    o.f.forEach(function (z) { if (z[0] > to) return; var b = z[0]; q.beginPath(); q.arc(X(g, b), Y(g, o.y[b]), g.s ? 4 : 5, 0, 7); q.fillStyle = z[3] > 0 ? th.accent : th.ink; q.fill(); q.strokeStyle = th.page; q.lineWidth = 2; q.stroke(); });
    q.font = "500 " + (g.s ? 13 : 15) + 'px "Segoe UI", system-ui, sans-serif'; q.textAlign = "left"; q.textBaseline = "middle"; q.fillStyle = th.ink2; [L[n - 1].r, L[0].r].forEach(function (e) { q.globalAlpha = Math.abs(Y(g, e) - y) < 26 && x > g.R - 60 ? 0 : 1; q.fillText((e > 0 ? "+" : "−") + Math.abs(e).toFixed(e > 0 ? 1 : 2) + "R", g.R + 8, Y(g, e)); }); q.globalAlpha = fade; q.font = "700 " + (g.s ? 18 : 24) + 'px "Segoe UI", system-ui, sans-serif'; q.textAlign = "left"; q.textBaseline = "middle"; q.fillStyle = th.ink; q.fillText((v > 0.04 ? "+" : v < -0.04 ? "−" : "") + Math.abs(v).toFixed(1) + "R", Math.min(x + 10, g.R + 8), y); q.globalAlpha = 1;
  }, 0);
});
