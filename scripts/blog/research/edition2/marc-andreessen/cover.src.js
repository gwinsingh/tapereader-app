// Cover: $1,000 in each of the 17 companies that one essay of August 2011 named as winners. One line each; the thick line is the S&P 500 fund.
// Built by research/edition2/marc-andreessen/pack.js from cover.src.js: edit the source, not this file.
TR.custom("marc-andreessen-cover", function (el, data, api) {
  var D = /*DATA*/, N = D.d.length, c = api.canvas(), th = api.theme(), F = '"Segoe UI", system-ui, sans-serif', T0 = Date.parse(D.d[0]), T1 = Date.parse(D.d[N - 1]), end = D.s[N - 1], TOP = 1.02 * Math.max.apply(null, D.w.map(function (q) { return Math.max.apply(null, q[1]); }));
  var X01 = D.d.map(function (d) { return (Date.parse(d) - T0) / (T1 - T0); }); api.onTheme(function (t) { th = t; }); api.size(function () {});
  function ease(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function pos(t) { var u = t % 30; if (u < 9) return 1; if (u < 10.4) return 1 - ease((u - 9) / 1.4) * 0.985; if (u < 23) return 0.015 + 0.985 * (u - 10.4) / 12.6; return 1; }
  api.loop(function (t) {
    var w = el.clientWidth, h = el.clientHeight, g = c.g; if (!w || !g) return; var s = w < 761, p = pos(t), done = p >= 1, x0 = s ? 16 : w * 0.49, x1 = w - (s ? 84 : 116), y0 = s ? 18 : 40, y1 = h - (s ? 62 : 74), max = TOP;
    var X = function (u) { return x0 + (x1 - x0) * u; }, Y = function (v) { return y1 - (y1 - y0) * v / max; }; g.clearRect(0, 0, w, h); g.lineJoin = "round"; g.lineCap = "round";
    function line(v, a, upto) { g.beginPath(); for (var i = 0; i < N; i++) { if (X01[i] > upto) { if (i) { var f = (upto - X01[i - 1]) / (X01[i] - X01[i - 1]), y = v[i - 1] + (v[i] - v[i - 1]) * f; g.lineTo(X(upto), Y(y)); } break; } i ? g.lineTo(X(X01[i]), Y(v[i])) : g.moveTo(X(X01[i]), Y(v[i])); } g.globalAlpha = a; g.stroke(); }
    function val(v, u) { for (var i = 1; i < N; i++) if (X01[i] >= u) return v[i - 1] + (v[i] - v[i - 1]) * (u - X01[i - 1]) / (X01[i] - X01[i - 1]); return v[N - 1]; }
    g.strokeStyle = th.axis; g.lineWidth = 1; g.globalAlpha = 1; g.beginPath(); g.moveTo(x0, y1 + 0.5); g.lineTo(x1, y1 + 0.5); g.stroke();
    var L = D.w.map(function (q) { return { n: q[0], v: q[1], e: q[1][N - 1], win: q[1][N - 1] > end }; }).sort(function (a, b) { return a.win - b.win || a.e - b.e; });
    if (!done) L.forEach(function (q) { g.strokeStyle = q.win ? th.accent : th.muted; g.lineWidth = 1.2; line(q.v, 0.16, 1); });
    L.forEach(function (q) { g.strokeStyle = q.win ? th.accent : th.muted; g.lineWidth = q.e > 20 ? (s ? 2.2 : 2.8) : (s ? 1.4 : 1.7); line(q.v, q.win ? (q.e > 20 ? 0.95 : 0.6) : 0.7, p); });
    g.strokeStyle = th.ink; g.lineWidth = s ? 3 : 3.6; line(D.s, 1, p);
    g.globalAlpha = 1; L.forEach(function (q) { var y = Y(val(q.v, p)); g.fillStyle = q.win ? th.accent : th.muted; g.beginPath(); g.arc(X(p), y, q.e > 20 ? 4 : 2.8, 0, 7); g.fill(); }); g.fillStyle = th.ink; g.beginPath(); g.arc(X(p), Y(val(D.s, p)), 4.6, 0, 7); g.fill();
    if (done) { g.textAlign = "left"; g.textBaseline = "middle"; var tags = L.filter(function (q) { return q.e > 20; }).map(function (q) { return [q.n, Y(q.e), th.accent, 600]; }).concat([["S&P 500", Y(end), th.ink, 700], ["Groupon", Y(0) - 5, th.muted, 500]]).sort(function (a, b) { return a[1] - b[1]; }), gap = s ? 15 : 18; for (var i = tags.length - 2; i >= 0; i--) if (tags[i][1] > tags[i + 1][1] - gap) tags[i][1] = tags[i + 1][1] - gap; tags.forEach(function (q, i) { if (i && q[1] < tags[i - 1][1] + gap) q[1] = tags[i - 1][1] + gap; });
      tags.forEach(function (q) { g.font = q[3] + " " + (s ? 13 : 15) + "px " + F; g.fillStyle = q[2]; g.fillText(q[0], x1 + 10, q[1]); }); }
    g.textAlign = "left"; g.textBaseline = "alphabetic"; g.font = "500 " + (s ? 12.5 : 13.5) + "px " + F; g.fillStyle = th.muted; [2012, 2016, 2020, 2024].forEach(function (y) { var u = (Date.UTC(y, 0, 1) - T0) / (T1 - T0); g.textAlign = "center"; g.fillText(y, X(u), y1 + (s ? 16 : 19)); });
    g.textAlign = "left"; g.font = "600 " + (s ? 14 : 15) + "px " + F; g.fillStyle = th.ink; g.fillText(done ? "17 companies he named, $1,000 in each" : "17 companies he named: " + new Date(T0 + (T1 - T0) * p).getUTCFullYear(), x0, h - (s ? 26 : 30)); g.font = "400 " + (s ? 13 : 14) + "px " + F; g.fillStyle = th.ink2; g.fillText(s ? "Since 22 August 2011. In colour: ahead of the index" : "Since 22 August 2011. In colour: ahead of the S&P 500 at the end", x0, h - (s ? 8 : 10));
  }, 0);
});
