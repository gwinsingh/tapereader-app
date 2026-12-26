// sim: turns the dials of a model (sim-models.js) and draws what they do. One canvas, redrawn only when something changed.
(function () {
  "use strict";
  var W = window, D = document, F = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function alpha(hex, a) { var h = hex.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&"); return "rgba(" + parseInt(h.slice(0, 2), 16) + "," + parseInt(h.slice(2, 4), 16) + "," + parseInt(h.slice(4, 6), 16) + "," + a + ")"; }

  function go() { TR.kind("sim", function (el, spec, api) {
    var S = W.TRSim, M = S.MODELS[spec.model], P = spec.params, keys = Object.keys(P), start = S.values(P), p = Object.assign({}, start);
    var pic = el.querySelector(".sim-pic"), cv = pic.querySelector("canvas"), g = cv.getContext("2d"), nums = el.querySelector(".sim-nums"), note = el.querySelector("[data-note]"), held = el.querySelector("[data-held]"), reset = el.querySelector("[data-reset]");
    var ranges = [].slice.call(el.querySelectorAll("input[data-p]")), pres = [].slice.call(el.querySelectorAll("[data-preset]"));
    var seed = spec.seed, draws = null, res = null, w = 0, h = 0, th = api.theme(), dirty = true, raf = 0, shown = false, t0 = 0, rev = 1, tw = null, sayT = 0, bubbles = null, small = false;

    // ---------- drawing helpers
    function text(s, x, y, o) { o = o || {}; g.font = (o.b ? "650 " : "400 ") + (o.s || (small ? 12 : 12.5)) + "px " + F; g.textAlign = o.a || "left"; g.textBaseline = o.v || "alphabetic"; if (o.halo !== false) { g.lineWidth = 4; g.lineJoin = "round"; g.strokeStyle = th.surface; g.strokeText(s, x, y); } g.fillStyle = o.c || th.ink2; g.fillText(s, x, y); return g.measureText(s).width; }
    function line(x1, y1, x2, y2, c, lw, dash) { g.beginPath(); g.setLineDash(dash || []); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = c; g.lineWidth = lw || 1; g.stroke(); g.setLineDash([]); }
    function poly(xs, ys, c, lw, dash) { g.beginPath(); for (var i = 0; i < xs.length; i++) i ? g.lineTo(xs[i], ys[i]) : g.moveTo(xs[i], ys[i]); g.strokeStyle = c; g.lineWidth = lw; g.lineJoin = "round"; g.lineCap = "round"; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]); }
    function dot(x, y, r, c) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); g.lineWidth = 2; g.strokeStyle = th.surface; g.stroke(); }
    function short(v) { return v >= 1e12 ? "$" + S.num(v / 1e12, 1) + "tn" : v >= 1e9 ? "$" + S.num(v / 1e9, v < 1e10 ? 1 : 0) + "bn" : v >= 1e6 ? "$" + S.num(v / 1e6, v < 1e7 ? 1 : 0) + "m" : v >= 10000 ? "$" + S.num(v / 1000, 0) + "k" : v >= 1 ? S.money(v) : "$0"; }
    // the frame: b = plot box; X, Y map values. lg: Y takes the log of a multiple of the start
    function box(l, r, t, b, x0, x1, y0, y1) { var B = { l: l, r: w - r, t: t, b: h - b }; B.X = function (x) { return B.l + (x - x0) / (x1 - x0) * (B.r - B.l); }; B.Y = function (y) { return B.b - (y - y0) / (y1 - y0) * (B.b - B.t); }; B.y0 = y0; B.y1 = y1; B.x0 = x0; B.x1 = x1; return B; }
    function logMoney(B) { // gridlines at round sums of money
      var last = 1e9; for (var e = Math.floor(Math.log10(S.START * Math.exp(B.y0))); e < 16; e++) [1, 2, 5].forEach(function (k) {
        var v = k * Math.pow(10, e), y = Math.log(v / S.START); if (y < B.y0 || y > B.y1) return; var Y = B.Y(y), span = B.y1 - B.y0; if (span > 7 && k !== 1 || span > 3.6 && k === 2 && B.b - B.t < 330 || last - Y < 26 || (Math.abs(v - S.START) > 1 && Math.abs(Y - B.Y(0)) < 20)) return;
        if (Math.abs(v - S.START) > 1) { line(B.l, Y, B.r, Y, th.line); text(short(v), B.l - 8, Y + 4, { a: "right", c: th.muted, halo: false }); } last = Y; });
      if (B.y0 < 0 && B.y1 > 0) { line(B.l, B.Y(0), B.r, B.Y(0), th.ink2, 1); text("$10k", B.l - 8, B.Y(0) + 4, { a: "right", c: th.ink, b: 1, halo: false }); }
    }
    function nice(max, k) { var r = max / k, m = Math.pow(10, Math.floor(Math.log10(r))), f = r / m; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * m; }
    function xTicks(B, unit, per) { per = per || 1; var T = B.x1 / per, s = Math.max(1, nice(T, small ? 4 : 6)); if (s === 2.5) s = 5; for (var x = 0; x <= T + 1e-9; x += s) { var l = x + s > T + 1e-9; text(S.num(x, 0) + (l ? " " + (x === 1 ? unit.replace(/s$/, "") : unit) : ""), B.X(x * per), B.b + 19, { a: "center", c: th.muted, halo: false }); } }
    function ends(B, list) { // labels to the right of the last points, pushed apart
      list.sort(function (a, b) { return a.y - b.y; }); var gap = 34; for (var i = 1; i < list.length; i++) if (list[i].y - list[i - 1].y < gap) { var m = (list[i].y + list[i - 1].y) / 2; list[i - 1].y = m - gap / 2; list[i].y = m + gap / 2; }
      var over = list.length ? list[list.length - 1].y + 16 - B.b : 0; if (over > 0) list.forEach(function (q) { q.y -= over; });
      list.forEach(function (q) { text(q.a, B.r + 9, q.y - 2, { c: q.c, b: 1 }); text(q.b, B.r + 9, q.y + 13, { c: th.ink2 }); }); }
    function clip(B, x2, fn) { g.save(); g.beginPath(); g.rect(B.l - 1, B.t - 8, Math.max(0, x2 - B.l + 2), B.b - B.t + 8); g.clip(); fn(); g.restore(); }
    function fan(B, r, val, opt) { // many faint paths; opt.bad(i), opt.stop(i): last step drawn
      var K = Math.min(r.K, small ? 110 : r.K, opt.k || 1e9), T1 = r.T + 1, s = Math.max(1, Math.ceil(r.T / (small ? 90 : 170)));
      for (var pass = 0; pass < 2; pass++) for (var i = 0; i < K; i++) { var bad = opt.bad(i); if (+bad !== pass) continue; var z = opt.stop ? opt.stop(i) : r.T; g.beginPath(); for (var t = 0; ; t += s) { if (t > z) t = z; var X = B.X(t), Y = B.Y(val(i * T1 + t)); if (opt.step && t) g.lineTo(X, py); t ? g.lineTo(X, Y) : g.moveTo(X, Y); var py = Y; if (t >= z) break; } g.strokeStyle = bad ? opt.cb : opt.c; g.lineWidth = 1; g.stroke(); }
    }
    function hist(B, s, cut) { // where all 1,000 end, lying against the right edge
      var n = small ? 22 : 34, c = new Array(n).fill(0), lo = B.y0, st = (B.y1 - lo) / n, mx = 0, ww = small ? 40 : 74; for (var i = 0; i < s.length; i++) { var k = Math.floor((s[i] - lo) / st); if (k >= 0 && k < n) c[k]++; } c.forEach(function (x) { mx = Math.max(mx, x); });
      for (k = 0; k < n; k++) { if (!c[k]) continue; var y1 = B.Y(lo + (k + 1) * st), y2 = B.Y(lo + k * st), z = B.Y(cut), len = Math.max(1.5, c[k] / mx * ww);
        [[Math.max(y1, z), y2, th.neg], [y1, Math.min(y2, z), th.blue]].forEach(function (q) { if (q[1] - q[0] > 0.6) { g.fillStyle = alpha(q[2], 0.72); g.fillRect(B.r + 5, q[0] + 0.5, len, q[1] - q[0] - 1); } }); }
    }

    // ---------- one picture for each model
    var draw = {
      trades: function (r) {
        var pad = 0.08, lo = Math.min(r.lo, Math.log(0.55)), hi = Math.max(r.hi, Math.log(2)), sp = hi - lo, B = box(small ? 42 : 48, small ? 48 : 86, 16, 28, 0, r.T, lo - sp * pad, hi + sp * pad);
        logMoney(B); xTicks(B, "trades");
        clip(B, B.X(r.T * rev), function () {
          fan(B, r, function (k) { return r.path[k]; }, { bad: function (i) { return r.path[i * (r.T + 1) + r.T] < -1e-9; }, c: alpha(th.blue, small ? 0.2 : 0.17), cb: alpha(th.neg, small ? 0.34 : 0.3) });
          var X = r.at.map(B.X), Y = r.mid.map(B.Y), one = [], ox = []; for (var t = 0; t <= r.T; t++) { ox.push(B.X(t)); one.push(B.Y(r.path[t])); } // the first account, to show how rough a normal one is
          poly(ox, one, th.surface, 4); poly(ox, one, r.path[r.T] < -1e-9 ? th.neg : th.blue, 1.8); poly(X, Y, th.surface, 7); poly(X, Y, th.ink, 3.2);
        });
        if (rev >= 1) { hist(B, r.ends, 0); var q = Math.round(r.T * 0.78), up = r.path[q] > r.mid[Math.round((r.mid.length - 1) * 0.78)], my = B.Y(r.mid[Math.round((r.mid.length - 1) * 0.3)]), k = Math.round(r.T * 0.3), hi = Math.min(my, B.Y(r.path[k]));
          text("the middle of all", B.X(k), Math.max(24, hi - 30), { a: "center", c: th.ink, b: 1, s: 13 }); line(B.X(k), Math.max(24, hi - 30) + 6, B.X(k), my - 3, th.ink, 1); text("one account", B.X(q), clamp(B.Y(r.path[q]) + (up ? -20 : 30), 20, B.b - 8), { a: "center", c: r.path[r.T] < -1e-9 ? th.neg : th.blue, b: 1, s: 13 }); }
      },
      leverage: function (r) {
        var lo = Math.min(r.lo, Math.log(0.4), r.end1), hi = Math.max(r.hi, Math.log(3), r.end1), sp = hi - lo, B = box(small ? 42 : 48, small ? 74 : 104, 16, 28, 0, r.T, lo - sp * 0.05, hi + sp * 0.05), T1 = r.T + 1;
        logMoney(B); xTicks(B, "years", 12);
        clip(B, B.X(r.T * rev), function () {
          fan(B, r, function (k) { return r.path[k]; }, { bad: function (i) { return r.call[i] >= 0; }, stop: function (i) { return r.call[i] >= 0 ? r.call[i] : r.T; }, c: alpha(th.blue, 0.15), cb: alpha(th.neg, 0.17), k: 140 });
          for (var i = 0; i < (small ? 110 : 140); i++) if (r.call[i] >= 0) { g.beginPath(); g.arc(B.X(r.call[i]), B.Y(r.path[i * T1 + r.call[i]]), small ? 2.6 : 3.2, 0, 7); g.fillStyle = th.neg; g.fill(); }
          var X = r.at.map(B.X), a = r.mid.map(B.Y), b = r.mid1.map(B.Y); poly(X, b, th.surface, 6); poly(X, b, th.orange, 2.8, [8, 6]); poly(X, a, th.surface, 7); poly(X, a, th.ink, 3.2);
        });
        if (rev >= 1) { ends(B, [{ y: B.Y(r.end), a: "borrowed", b: short(S.START * Math.exp(r.end)), c: th.ink }, { y: B.Y(r.end1), a: small ? "own" : "own money", b: short(S.START * Math.exp(r.end1)), c: th.orange }]); if (r.calls > 0.004) { dot(B.l + 12, B.t + 2, 4.5, th.neg); text("margin call: sold out", B.l + 22, B.t + 6, { c: th.neg, b: 1 }); } }
      },
      kelly: function (r) {
        var fx = Math.max(P.fraction.max / 100, r.f, 0.05), base = Math.max(r.gbest, 0.004), top = base * 1.3, low = clamp(r.g * 1.25, -3 * base, -0.9 * base), B = box(small ? 46 : 54, 14, 20, 42, 0, fx, low * r.T, top * r.T), G = M.g, i, n = 140, X = [], Y = [];
        for (i = 0; i <= n; i++) { var f = Math.min(0.9995, fx * i / n); X.push(B.X(f)); Y.push(Math.min(B.b + 60, B.Y(G(f, r.w, r.b) * r.T))); }
        logMoney(B); var z = B.Y(0);
        [[B.t - 8, z, th.blue, 0.16], [z, B.b, th.neg, 0.15]].forEach(function (q) { g.save(); g.beginPath(); g.rect(B.l, q[0], B.r - B.l, Math.max(0, q[1] - q[0])); g.clip(); g.beginPath(); g.moveTo(X[0], z); X.forEach(function (x, j) { g.lineTo(x, Y[j]); }); g.lineTo(X[n], z); g.fillStyle = alpha(q[2], q[3]); g.fill(); g.restore(); });
        g.save(); g.beginPath(); g.rect(B.l, 0, B.r - B.l + 2, B.b); g.clip(); poly(X, Y, th.ink, 2.6); g.restore();
        for (var k = 0, st = nice(fx, small ? 4 : 6); k <= fx + 1e-9; k += st) text(S.num(k * 100, 0) + "%", B.X(k), B.b + 18, { a: "center", c: th.muted, halo: false }); text("share of the money on each bet", (B.l + B.r) / 2, B.b + 36, { a: "center", c: th.ink2 });
        if (r.best > 0 && r.best <= fx) { var kx = B.X(r.best), ky = B.Y(r.gbest * r.T); line(kx, ky, kx, B.b, th.axis, 1, [3, 4]); dot(kx, ky, 4.5, th.ink); if (Math.abs(B.X(r.f) - kx) > 60) text("Kelly: " + S.pct(r.best), kx, ky - 11, { a: "center", c: th.ink, b: 1 }); }
        if (r.best > 0 && r.x2 < fx) { var zx = B.X(r.x2); dot(zx, z, 3.6, th.neg); if (B.r - zx > 110) text("money shrinks", B.r - 8, z + 19, { a: "right", c: th.neg, b: 1 }); }
        var x = B.X(r.f), y = B.Y(r.g * r.T), off = y > B.b - 6; if (off) y = B.b - 12; line(x, y, x, B.b, th.accent, 1.5); dot(x, y, 9, th.accent); if (off) { g.beginPath(); g.moveTo(x - 4, y - 2); g.lineTo(x, y + 4); g.lineTo(x + 4, y - 2); g.strokeStyle = th.surface; g.lineWidth = 2; g.stroke(); }
        var lab = "your size: " + S.pct(r.f), half = 46; text(lab, clamp(x, B.l + half, B.r - half), Math.max(12, y - 17), { a: "center", c: th.accent, b: 1, s: 13.5 });
      },
      fees: function (r) {
        var top = r.all[r.T] * S.START, B = box(small ? 44 : 52, small ? 74 : 98, 14, 28, 0, r.T, 0, top * 1.04), n = Math.max(1, Math.floor(r.T * rev)), i, X = [], a = [], b = []; moneyGrid(B, top);
        for (i = 0; i <= n; i++) { X.push(B.X(i)); a.push(B.Y(r.inv[i] * S.START)); b.push(B.Y(r.all[i] * S.START)); }
        area(X, b, a, alpha(th.orange, 0.3)); area(X, a, X.map(function () { return B.b; }), alpha(th.blue, 0.3)); poly(X, b, th.orange, 3); poly(X, a, th.blue, 3); line(B.l, B.b, B.r, B.b, th.axis);
        xTicks(B, "years");
        if (rev >= 1) ends(B, [{ y: r.man[r.T] ? (a[n] + b[n]) / 2 : b[n] - 20, a: "manager", b: short(r.man[r.T] * S.START), c: th.orange }, { y: (a[n] + B.b) / 2, a: "investor", b: short(r.inv[r.T] * S.START), c: th.blue }]);
      },
      dca: function (r) {
        var top = Math.max.apply(null, r.val.concat(r.paid)), B = box(small ? 44 : 52, small ? 74 : 98, 14, 28, 0, Math.max(1, r.T), 0, top * 1.04), n = Math.max(2, Math.floor(r.T * rev)), X = [], v = [], q = [], i; moneyGrid(B, top);
        for (i = 0; i < Math.min(n, r.T); i++) { X.push(B.X(i + 1)); v.push(B.Y(r.val[i])); q.push(B.Y(r.paid[i])); }
        area(X, q, X.map(function () { return B.b; }), alpha(th.orange, 0.22)); // red where the pile is below what was paid in
        for (i = 1; i < X.length; i++) if (r.val[i] < r.paid[i] || r.val[i - 1] < r.paid[i - 1]) area([X[i - 1], X[i]], [Math.min(v[i - 1], 1e9), v[i]], [Math.min(q[i - 1], v[i - 1]), Math.min(q[i], v[i])], alpha(th.neg, 0.55));
        poly(X, q, th.orange, 2.4); poly(X, v, th.blue, 2.8); line(B.l, B.b, B.r, B.b, th.axis);
        var yrs = r.T / 12, st = Math.max(1, nice(yrs, small ? 4 : 6)); if (st === 2.5) st = 5; for (var y = Math.ceil(r.y0 / st) * st; y <= r.y0 + yrs; y += st) text(String(y), B.X((y - r.y0) * 12), B.b + 19, { a: "center", c: th.muted, halo: false });
        if (rev >= 1) ends(B, [{ y: v[v.length - 1], a: "worth", b: short(r.val[r.T - 1]), c: th.blue }, { y: q[q.length - 1], a: "paid in", b: short(r.paid[r.T - 1]), c: th.orange }]);
      },
      premium: function (r) {
        var L = function (v) { return Math.log(Math.max(v, 1e-9)); }, T1 = r.T + 1, one = r.path.subarray(0, T1), mn = 1, mx = r.hi, i; for (i = 0; i < T1; i++) { mn = Math.min(mn, one[i]); mx = Math.max(mx, one[i]); }
        var lo = Math.min(Math.log(0.45), Math.max(Math.log(0.08), L(mn))), hi = Math.max(L(mx), Math.log(2)), sp = hi - lo, B = box(small ? 42 : 48, small ? 24 : 20, 20, 28, 0, r.T, lo - sp * 0.1, hi + sp * 0.07), X = [], Y = [];
        logMoney(B); xTicks(B, "years", 12);
        clip(B, B.X(r.T * rev), function () {
          fan(B, r, function (k) { return Math.max(B.y0, L(r.path[k])); }, { bad: function (i) { return r.path[i * T1 + r.T] < 1 - 1e-9; }, c: alpha(th.blue, 0.16), cb: alpha(th.neg, 0.2), step: 1, k: 45 });
          for (i = 0; i < T1; i++) { var x = B.X(i), y = B.Y(Math.max(B.y0, L(one[i]))); if (i) { X.push(x); Y.push(Y[Y.length - 1]); } X.push(x); Y.push(y); } poly(X, Y, th.surface, 7); poly(X, Y, th.ink, 2.8);
          r.hits.forEach(function (k) { var x = B.X(k), a = B.Y(Math.max(B.y0, L(one[k - 1]))), b = B.Y(Math.max(B.y0, L(one[k]))); line(x, a, x, b, th.neg, 5); });
        });
        if (rev >= 1) { if (r.hits.length) { var k = r.hits[0], x0 = B.X(k), right = x0 < B.r - (one[r.T] <= 0 ? small ? 100 : 210 : 110); var gone = one[r.T] <= 0; text(gone ? (small ? "account gone" : "one crash: the account is gone") : small ? "the crash" : "one crash month", x0 + (right ? (gone ? 12 : 2) : -10), gone ? B.Y(0) + 40 : Math.min(B.b - 6, B.Y(L(one[k])) + 24), { a: right ? "left" : "right", c: th.neg, b: 1, s: 13.5 }); }
          else text("no crash yet", B.X(r.T * 0.8), B.Y(L(one[Math.round(r.T * 0.8)])) - 14, { a: "right", c: th.ink, b: 1, s: 13.5 }); }
      },
      hedge: function (r) {
        var all = r.a.concat(r.b), lo = Math.min(Math.log(0.85), Math.min.apply(null, all)), hi = Math.max(Math.log(2), Math.max.apply(null, all)), sp = hi - lo, B = box(small ? 42 : 48, small ? 74 : 98, 24, 28, 0, r.T, lo - sp * 0.06, hi + sp * 0.06), X = r.a.map(function (_, i) { return B.X(i); }), yw = B.X(1) - B.X(0);
        r.hits.forEach(function (k, i) { g.fillStyle = alpha(th.neg, 0.13); g.fillRect(B.X(k) - yw, B.t - 8, yw, B.b - B.t + 8); if (!i) text(r.hits.length > 1 ? "crash years" : "crash year", clamp(B.X(k) - yw / 2, B.l + 34, B.r - 34), B.t - 13, { a: "center", c: th.neg, b: 1 }); });
        logMoney(B); xTicks(B, "years");
        clip(B, B.X(r.T * rev), function () { var a = r.a.map(B.Y), b = r.b.map(B.Y); poly(X, b, th.surface, 6); poly(X, b, th.orange, 3); poly(X, a, th.surface, 6); poly(X, a, th.blue, 3.2); });
        if (rev >= 1) ends(B, [{ y: B.Y(r.a[r.T]), a: "insured", b: short(S.START * Math.exp(r.a[r.T])), c: th.blue }, { y: B.Y(r.b[r.T]), a: small ? "not" : "not insured", b: short(S.START * Math.exp(r.b[r.T])), c: th.orange }]);
      },
      bets: function (r) {
        var nx = Math.max(2, P.n.fixed ? Math.max(20, r.n) : P.n.max), B = box(small ? 38 : 44, small ? 40 : 52, 18, 42, 1, nx, 0, r.s * 1.08), st = nice(r.s, 4), V = M.vol, k;
        for (k = 0; k <= r.s * 1.08; k += st) { line(B.l, B.Y(k), B.r, B.Y(k), k ? th.line : th.axis); text(S.num(k, 1) + "%", B.l - 8, B.Y(k) + 4, { a: "right", c: th.muted, halo: false }); }
        function curve(c) { var X = [], Y = []; for (var i = 0; i <= 120; i++) { var n = Math.pow(nx, i / 120); X.push(B.X(n)); Y.push(B.Y(V(n, c, r.s))); } return [X, Y]; }
        [0, 0.2, 0.4, 0.6, 0.8].forEach(function (c) { var q = curve(c); poly(q[0], q[1], alpha(th.muted, 0.55), 1.3); if (Math.abs(q[1][120] - B.Y(V(nx, r.c, r.s))) > 15) text(c * 100 + "%", B.r + 6, q[1][120] + 4, { c: th.muted, halo: false }); });
        if (r.floor) { g.fillStyle = alpha(th.neg, 0.09); g.fillRect(B.l, B.Y(r.floor), B.r - B.l, B.b - B.Y(r.floor)); line(B.l, B.Y(r.floor), B.r, B.Y(r.floor), th.neg, 1.8, [6, 5]); if (B.b - B.Y(r.floor) > 26) text("the floor", B.r - 8, B.Y(r.floor) + 19, { a: "right", c: th.neg, b: 1 }); }
        var q = curve(r.c); poly(q[0], q[1], th.surface, 7); poly(q[0], q[1], th.accent, 3.4); text(S.num(r.c * 100, 0) + "%", B.r + 6, q[1][120] + 4, { c: th.accent, b: 1 });
        for (k = nx > 25 ? 10 : 5, st = k; k <= nx; k += st) text(String(k), B.X(k), B.b + 18, { a: "center", c: th.muted, halo: false }); text("1", B.l, B.b + 18, { a: "center", c: th.muted, halo: false }); text("number of bets", (B.l + B.r) / 2, B.b + 36, { a: "center", c: th.ink2 });
        var x = B.X(r.n), y = B.Y(r.vol); line(x, y, x, B.b, th.accent, 1.5); dot(x, y, 9, th.accent); text("risk " + S.num(r.vol, 1) + "%", clamp(x, B.l + 34, B.r - 34), y - 17, { a: "center", c: th.accent, b: 1, s: 13.5 });
      },
      portfolio: function (r) {
        var foot = 30, H = h - foot, i, busy = false; if (!bubbles || bubbles.r !== r || bubbles.w !== w || bubbles.h !== h) pack(r, H);
        var a = bubbles.now, b = bubbles.to, still = api.still();
        for (i = 0; i < b.length; i++) { if (!a[i]) a[i] = { x: w / 2, y: H / 2, r: 0 }; var q = still ? 1 : 0.16; ["x", "y", "r"].forEach(function (k) { var d = b[i][k] - a[i][k]; if (Math.abs(d) > 0.15) { a[i][k] += d * q; busy = true; } else a[i][k] = b[i][k]; }); }
        a.length = b.length; var z = 0, m = 0, big = null;
        for (i = 0; i < a.length; i++) { var o = a[i], v = r.one[i]; g.beginPath(); g.arc(o.x, o.y, Math.max(0.5, o.r), 0, 7); if (!v) { z++; g.strokeStyle = th.muted; g.lineWidth = 1.3; g.stroke(); } else { var B = v >= p.mult; B ? 0 : m++; g.fillStyle = B ? th.orange : alpha(th.blue, 0.8); g.fill(); if (B && (!big || o.r > big.r)) big = o; if (B && o.r > 19) text(S.num(v, 0) + "×", o.x, o.y + o.r * 0.13, { a: "center", c: th.dark ? "#0d0d0d" : "#ffffff", b: 1, s: clamp(o.r * 0.42, 13, 34), halo: false }); } }
        var y = h - 8, x = 6, n = r.bigs, parts = [[th.muted, z + " returned nothing", 1], [th.blue, m + (small ? " modest" : " returned something")], [th.orange, n + (small ? " huge" : n === 1 ? " big winner" : " big winners")]];
        parts.forEach(function (q) { g.beginPath(); g.arc(x + 5, y - 4, 4.6, 0, 7); if (q[2]) { g.strokeStyle = q[0]; g.lineWidth = 1.5; g.stroke(); } else { g.fillStyle = q[0]; g.fill(); } x += 16 + text(q[1], x + 16, y, { c: th.ink, halo: false }) + (small ? 14 : 24); });
        if (!small) { text("area = money that came back", w - 4, y, { a: "right", c: th.muted, halo: false }); }
        if (busy) wake();
      },
    };
    function moneyGrid(B, top) { var st = nice(top, small ? 3 : 4); for (var v = 0; v <= top * 1.04; v += st) { if (v) line(B.l, B.Y(v), B.r, B.Y(v), th.line); text(v ? v >= 1000 && v < 1e6 ? "$" + S.num(v / 1000, 1) + "k" : short(v) : "$0", B.l - 8, B.Y(v) + 4, { a: "right", c: th.muted, halo: false }); } }
    function area(X, a, b, c) { g.beginPath(); X.forEach(function (x, i) { i ? g.lineTo(x, a[i]) : g.moveTo(x, a[i]); }); for (var i = X.length - 1; i >= 0; i--) g.lineTo(X[i], b[i]); g.closePath(); g.fillStyle = c; g.fill(); }
    // the largest in the middle, the dead ones round the rim; areas in proportion to the money that came back
    function pack(r, H) {
      var sum = 0, zr = small ? 3.4 : 4.6, order = r.one.map(function (v, i) { sum += v; return i; }).sort(function (a, b) { return r.one[b] - r.one[a] || a - b; }), k = Math.min(Math.sqrt(0.5 * w * H / Math.PI / Math.max(sum, 12)), small ? 24 : 34), asp = Math.min(2.2, w / H), to, tries = 0;
      do { to = []; var ok = true, placed = []; for (var o = 0; o < order.length && ok; o++) { var i = order[o], v = r.one[i], R = v ? Math.max(1.5, k * Math.sqrt(v)) : zr, found = false; for (var j = 0; j < 2600 && !found; j++) { var q = 4.2 * Math.sqrt(j), t = j * 2.39996, x = w / 2 + q * Math.cos(t) * Math.sqrt(asp), y = H / 2 + q * Math.sin(t) / Math.sqrt(asp); if (x < R + 2 || y < R + 2 || x > w - R - 2 || y > H - R - 2) continue; found = true; for (var n = 0; n < placed.length; n++) { var c = placed[n], dx = c.x - x, dy = c.y - y, m = c.r + R + (v ? 1.6 : 4); if (dx * dx + dy * dy < m * m) { found = false; break; } } if (found) { c = { x: x, y: y, r: R }; placed.push(c); to[i] = c; } } if (!found) ok = false; } k *= 0.9; } while (!ok && ++tries < 14);
      for (i = 0; i < r.one.length; i++) if (!to[i]) to[i] = { x: w / 2, y: H / 2, r: 0 };
      bubbles = { r: r, w: w, h: h, to: to, now: bubbles ? bubbles.now : [] };
    }

    // ---------- the loop: only while something moves
    function frame(now) {
      raf = 0; if (!w) return;
      if (t0 < 0) t0 = now; if (tw && !tw.t) tw.t = now;
      if (tw) { var k = Math.min(1, (now - tw.t) / 480), e = 1 - Math.pow(1 - k, 3); keys.forEach(function (n) { p[n] = tw.a[n] + (tw.b[n] - tw.a[n]) * e; }); if (k >= 1) { p = Object.assign({}, tw.b); tw = null; } dirty = true; inputs(); }
      if (t0) { rev = Math.min(1, (now - t0) / 1100); rev = 1 - Math.pow(1 - rev, 2); if (rev >= 0.9999) { rev = 1; t0 = 0; } }
      if (dirty) { if (!draws && M.draws) draws = S.draws(spec.model, P, seed); res = M.run(p, draws, spec.spx); dirty = false; words(); }
      g.clearRect(0, 0, w, h); draw[spec.model](res); if (tw || t0) wake();
    }
    function wake() { if (api.still()) frame(0); else if (!raf) raf = requestAnimationFrame(frame); }
    var cols = ["--s1", "--s2"];
    function words() {
      var st = M.stats(res, p); while (nums.children.length < st.length) nums.appendChild(D.createElement("div"));
      st.forEach(function (q, i) { var n = nums.children[i], b = n.firstChild, s = n.lastChild; n.className = "sim-n" + (q.bad ? " bad" : ""); if (b.textContent !== q.v || !b.__k) { b.textContent = q.v; if (q.c != null) { var d = D.createElement("i"); d.style.background = "var(" + cols[q.c] + ")"; b.insertBefore(d, b.firstChild); } b.__k = 1; } if (s.textContent !== q.t) s.textContent = q.t; });
      note.textContent = M.note(p); if (held) held.textContent = S.held(spec.model, P, p); clearTimeout(sayT); sayT = setTimeout(function () { var s = st.map(function (q) { return q.v + " " + q.t; }).join(". "); if (pic.getAttribute("aria-label") !== s) { pic.setAttribute("aria-label", s); if (shown) api.say(s); } }, 700);
    }
    function same(q) { return keys.every(function (k) { return Math.abs((q[k] == null ? start[k] : q[k]) - (tw ? tw.b[k] : p[k])) < 1e-9; }); }
    function inputs() {
      ranges.forEach(function (r) { var k = r.getAttribute("data-p"), q = P[k], v = tw ? Math.round(p[k] / q.step) * q.step : p[k], s = S.show(+v.toFixed(4), q.unit); if (D.activeElement !== r || +r.value !== v) r.value = v; r.style.setProperty("--f", (q.max > q.min ? (p[k] - q.min) / (q.max - q.min) * 100 : 0) + "%"); r.setAttribute("aria-valuetext", s); r.previousElementSibling.textContent = s; });
      pres.forEach(function (b, i) { b.setAttribute("aria-pressed", same(spec.presets[i][1]) ? "true" : "false"); }); reset.hidden = same(start);
    }
    function to(v) { if (api.still()) { p = v; tw = null; dirty = true; inputs(); wake(); } else { tw = { a: Object.assign({}, p), b: v, t: 0 }; inputs(); wake(); } }
    ranges.forEach(function (r) { r.addEventListener("input", function () {
      var k = r.getAttribute("data-p"); tw = null; p[k] = +r.value; if (k === "from" && p.from > p.to) { p.to = Math.min(P.to.max, p.from); p.from = Math.min(p.from, p.to); } if (k === "to" && p.to < p.from) { p.from = Math.max(P.from.min, p.to); p.to = Math.max(p.to, p.from); }
      dirty = true; rev = 1; t0 = 0; inputs(); wake(); }); });
    pres.forEach(function (b, i) { b.addEventListener("click", function () { to(Object.assign({}, start, spec.presets[i][1])); }); });
    reset.addEventListener("click", function () { to(Object.assign({}, start)); ranges[0].focus({ preventScroll: true }); });
    var again = el.querySelector("[data-again]"); if (again) again.addEventListener("click", function () { seed = (seed * 16807 + 11) % 2147483647; draws = null; dirty = true; play(); });
    function play() { if (api.still() || spec.model === "kelly" || spec.model === "bets") { rev = 1; t0 = 0; } else { rev = 0; t0 = -1; } wake(); }
    api.onTheme(function () { th = api.theme(); if (shown) wake(); });
    new ResizeObserver(function () { var a = pic.clientWidth, b = pic.clientHeight; if (a === w && b === h) return; w = a; h = b; small = w < 520; var r = Math.min(2, W.devicePixelRatio || 1); cv.width = Math.round(w * r); cv.height = Math.round(h * r); g.setTransform(r, 0, 0, r, 0, 0); if (shown) wake(); }).observe(pic);
    if (api.still()) shown = true; else new IntersectionObserver(function (e, o) { if (!e[e.length - 1].isIntersecting) return; o.disconnect(); shown = true; play(); }, { rootMargin: "0px 0px -12% 0px" }).observe(pic);
    inputs();
  }); }
  if (W.TRSim) go(); else W.TRSimReady = go;
})();
