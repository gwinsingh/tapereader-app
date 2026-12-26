// The nine models of the `sim` figure: pure functions, no drawing. One source for node (the table without JavaScript, the
// checks) and for the page. Percent parameters are plain percents (win 40 means 40%). Checked in research/edition2/checks/sim-check.js.
//   TRSim.MODELS[name] = { params: { key: { value, min, max, step, label, unit, hidden? } }, seed, draws(P, seed), run(p, d, extra), stats(r, p), note(p) }
//   Random numbers are drawn once per seed and stored by time step, so a moved dial bends the same paths.
(function (root, make) {
  if (typeof module === "object" && module.exports) module.exports = make();
  else { root.TRSim = make(); if (root.TRSimReady) root.TRSimReady(); }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var N = 1000, START = 10000, M = {};
  function rng(seed) { var s = seed | 0; return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function uniforms(len, seed) { var f = rng(seed), a = new Float32Array(len); for (var i = 0; i < len; i++) a[i] = f(); return a; }
  function normals(len, seed) { var f = rng(seed), a = new Float32Array(len); for (var i = 0; i < len; i += 2) { var r = Math.sqrt(-2 * Math.log(1 - f())), t = 2 * Math.PI * f(); a[i] = r * Math.cos(t); if (i + 1 < len) a[i + 1] = r * Math.sin(t); } return a; }
  function sorted(a) { return Float64Array.from(a).sort(); }
  function quant(s, q) { var k = (s.length - 1) * q, i = Math.floor(k), f = k - i; return f ? s[i] * (1 - f) + s[i + 1] * f : s[i]; }
  // the middle: mean of the middle twentieth, so that a model with few possible results still moves smoothly
  // midOf does the same for an unsorted list, without sorting all of it (it runs dozens of times while a dial moves)
  function part(a, k, l, r) { while (l < r) { var x = a[k], i = l, j = r; do { while (a[i] < x) i++; while (x < a[j]) j--; if (i <= j) { var t = a[i]; a[i] = a[j]; a[j] = t; i++; j--; } } while (i <= j); if (j < k) l = i; if (k < i) r = j; } }
  var TMP = new Float64Array(N);
  function midOf(v) { TMP.set(v); var a = Math.floor(N * 0.475), b = Math.ceil(N * 0.525), t = 0; part(TMP, a, 0, N - 1); part(TMP, b, a, N - 1); for (var i = a; i < b; i++) t += TMP[i]; return t / (b - a); }
  function mid(s) { var a = Math.floor(s.length * 0.475), b = Math.ceil(s.length * 0.525), t = 0; for (var i = a; i < b; i++) t += s[i]; return t / (b - a); }
  function group(s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function num(v, dp) { var a = Math.abs(v), s = a.toFixed(dp == null ? (a >= 100 ? 0 : a >= 10 ? 1 : 2) : dp); if (s.indexOf(".") > 0) s = s.replace(/\.?0+$/, ""); var k = s.split("."); k[0] = group(k[0]); s = k.join("."); return (v < 0 && +s !== 0 ? "−" : "") + s; }
  function pct(v, dp) { v *= 100; return num(v, dp == null ? (Math.abs(v) >= 10 ? 0 : 1) : dp) + "%"; }
  // simulated money in three figures: a longer number would claim more than chance allows
  function money(v, exact) { var a = Math.abs(v); if (a >= 1e12) return num(v / 1e12, 1).replace(/^(−?)/, "$1$") + "tn"; if (!exact && a > 0) { var e = Math.pow(10, Math.floor(Math.log10(a)) - 2); v = Math.round(v / e) * e; a = Math.abs(v); } var u = a >= 1e9 ? [1e9, "bn"] : a >= 1e6 ? [1e6, "m"] : [1, ""], x = a / u[0]; return (v < 0 ? "−" : "") + "$" + num(x, u[1] ? (x >= 100 ? 0 : x >= 10 ? 1 : 2) : 0) + u[1]; }
  function show(v, unit) { unit = unit || ""; if (unit === "$") return "$" + num(v, 0); if (unit === "year") return String(v); return num(v, Math.abs(v) >= 100 ? 0 : 2) + (/^[a-z]/i.test(unit) ? " " + (v === 1 ? unit.replace(/s$/, "") : unit) : unit); }
  function steps(T, k) { var o = [], s = Math.max(1, T / k); for (var x = 0; x < T - s / 2; x += s) o.push(Math.round(x)); o.push(T); return o; }

  // ---------- trades: the same trade again and again, at a fixed share of the account
  M.trades = {
    params: {
      win: { value: 40, min: 20, max: 80, step: 1, label: "Trades that win", unit: "%" },
      payoff: { value: 2, min: 0.5, max: 5, step: 0.1, label: "Average win, against a loss of 1", unit: " to 1" },
      risk: { value: 2, min: 0.25, max: 25, step: 0.25, label: "Account risked on each trade", unit: "%" },
      n: { value: 200, min: 20, max: 500, step: 10, label: "Number of trades", unit: "" },
      halve: { value: 0, min: 0, max: 6, step: 1, label: "Halve the size after losses in a row (0: never)", unit: "", hidden: 1 },
    }, seed: 211,
    draws: function (P, seed) { return { u: uniforms(N * Math.round(P.n), seed), T: Math.round(P.n) }; },
    run: function (p, d) {
      var T = Math.min(d.T, Math.round(p.n)), w = p.win / 100, r = Math.min(0.99, p.risk / 100), hv = Math.round(p.halve || 0);
      var a = Math.log(1 + r * p.payoff), b = Math.log(1 - r), a2 = Math.log(1 + r * p.payoff / 2), b2 = Math.log(1 - r / 2);
      var K = 240, e = new Float64Array(N), pk = new Float64Array(N), dd = new Float64Array(N), run = new Int16Array(N), long = new Float64Array(N), path = new Float32Array(K * (T + 1));
      var at = steps(T, 40), k = 1, m = [0];
      for (var t = 0; t < T; t++) {
        for (var i = 0, o = t * N; i < N; i++) {
          var h = hv && run[i] >= hv;
          if (d.u[o + i] < w) { e[i] += h ? a2 : a; run[i] = 0; if (e[i] > pk[i]) pk[i] = e[i]; }
          else { e[i] += h ? b2 : b; if (++run[i] > long[i]) long[i] = run[i]; if (pk[i] - e[i] > dd[i]) dd[i] = pk[i] - e[i]; }
          if (i < K) path[i * (T + 1) + t + 1] = e[i];
        }
        if (t + 1 === at[k]) { m.push(midOf(e)); k++; }
      }
      var s = sorted(e), below = 0; for (i = 0; i < N; i++) if (e[i] < -1e-9) below++;
      return { T: T, K: K, path: path, at: at, mid: m, ends: s, below: below / N, end: mid(s), fall: 1 - Math.exp(-midOf(dd)), losing: Math.round(quant(sorted(long), 0.5)), lo: quant(s, 0.02), hi: quant(s, 0.98) };
    },
    stats: function (r) { return [
      { v: money(START * Math.exp(r.end)), t: "is what $10,000 becomes on the middle path", h: "Middle result of $10,000" },
      { v: pct(r.below), t: "of the paths end below the start", h: "Paths that end below the start", bad: 1 },
      { v: "−" + pct(r.fall), t: "is the typical worst fall on the way", h: "Typical worst fall" },
      { v: r.losing + " in a row", t: "is the typical longest losing run", h: "Typical longest losing run" }]; },
    note: function (p) { return "A simulation of 1,000 accounts. Each trade is independent, every loss costs exactly the share risked, and costs are left out." + (p.halve ? " After " + p.halve + " losses in a row the size is halved until the next win." : ""); },
  };

  // ---------- kelly: growth against the size of the bet
  M.kelly = {
    params: {
      win: { value: 60, min: 35, max: 90, step: 1, label: "Chance to win a bet", unit: "%" },
      payoff: { value: 1, min: 0.5, max: 5, step: 0.1, label: "A win pays, against a loss of 1", unit: " to 1" },
      fraction: { value: 40, min: 0, max: 60, step: 1, label: "Share of the money on each bet", unit: "%" },
      bets: { value: 100, min: 10, max: 500, step: 10, label: "Number of bets", unit: "", hidden: 1 },
    }, seed: 5,
    draws: function (P, seed) { return { u: uniforms(N * Math.round(P.bets), seed), T: Math.round(P.bets) }; },
    g: function (f, w, b) { return w * Math.log(1 + f * b) + (1 - w) * Math.log(1 - Math.min(f, 0.9999)); },
    run: function (p, d) {
      var w = p.win / 100, b = p.payoff, f = Math.min(0.9999, p.fraction / 100), T = Math.min(d.T, Math.round(p.bets)), g = M.kelly.g;
      var best = Math.max(0, w - (1 - w) / b), up = Math.log(1 + f * b), dn = Math.log(1 - f), e = new Float64Array(N), hit = new Uint8Array(N), c = 0, half = Math.log(0.5) + 1e-9;
      if (f > 0) for (var t = 0; t < T; t++) for (var i = 0, o = t * N; i < N; i++) if (!hit[i]) { e[i] += d.u[o + i] < w ? up : dn; if (e[i] <= half) { hit[i] = 1; c++; } }
      return { best: best, f: f, w: w, b: b, g: g(f, w, b), gbest: g(best, w, b), halved: c / N, T: T, end: T * g(f, w, b), x2: M.kelly.zero(w, b, best) };
    },
    // the size at which growth is back to nothing
    zero: function (w, b, best) { if (best <= 0) return 0; var a = best, z = 0.9999; for (var i = 0; i < 50; i++) { var m = (a + z) / 2; if (M.kelly.g(m, w, b) > 0) a = m; else z = m; } return a; },
    stats: function (r) { return [
      { v: money(START * Math.exp(r.end)), t: "is what $10,000 typically becomes after " + r.T + " bets", h: "Typical result of $10,000 after " + r.T + " bets", bad: r.end < -1e-9 },
      { v: r.best > 0 ? pct(r.best) : "No bet", t: r.best > 0 ? "of the money is the size that grows fastest (Kelly)" : "is the best size: the odds are against you", h: "Fastest-growing size" },
      { v: pct(r.halved), t: "is the chance of losing half on the way", h: "Chance of losing half on the way" }]; },
    note: function (p) { return "The curve is exact arithmetic for a bet repeated with the same odds. The chance of losing half comes from a simulation of 1,000 players. The true odds are assumed to be known, which in markets they never are."; },
  };

  // ---------- leverage: a market bought with borrowed money
  M.leverage = {
    params: {
      lever: { value: 2, min: 1, max: 4, step: 0.1, label: "Invested for each $1 of your own", unit: "×" },
      drift: { value: 10, min: 0, max: 20, step: 0.5, label: "Average market return in a year", unit: "%" },
      vol: { value: 18, min: 5, max: 60, step: 1, label: "Volatility in a year", unit: "%" },
      years: { value: 20, min: 1, max: 40, step: 1, label: "Years", unit: "years", hidden: 1 },
      margin: { value: 25, min: 0, max: 50, step: 5, label: "Margin call when your share of the position falls to", unit: "%", hidden: 1 },
      borrow: { value: 5, min: 0, max: 15, step: 0.5, label: "Interest on the loan in a year", unit: "%", hidden: 1 },
    }, seed: 21,
    draws: function (P, seed) { // zm: the middle of the summed shocks after each month, which gives the unborrowed middle path at once
      var T = 12 * Math.round(P.years), z = normals(N * T, seed), s = new Float64Array(N), zm = [0]; for (var t = 0; t < T; t++) { for (var i = 0; i < N; i++) s[i] += z[t * N + i]; zm.push(midOf(s)); } return { z: z, T: T, zm: zm }; },
    run: function (p, d) {
      var T = Math.min(d.T, 12 * Math.round(p.years)), L = Math.max(1, p.lever), s = p.vol / 100, mu = (Math.log(1 + p.drift / 100) - s * s / 2) / 12, sd = s / Math.sqrt(12), mg = p.margin / 100, loan = L - 1, ib = Math.pow(1 + p.borrow / 100, 1 / 12);
      var K = 200, e = new Float64Array(N).fill(1), a = new Float64Array(N).fill(L), plain = new Float64Array(N), v = new Float64Array(N), call = new Int16Array(N).fill(-1), path = new Float32Array(K * (T + 1)), at = steps(T, 40), k = 1, m = [0], m1 = [0], calls = 0, l = loan;
      for (var t = 0; t < T; t++) {
        if (t % 12 === 0) { l = loan; a.fill(L); }
        l *= ib; var last = t % 12 === 11, need = t + 1 === at[k];
        for (var i = 0, o = t * N; i < N; i++) {
          var x = mu + sd * d.z[o + i]; plain[i] += x;
          if (call[i] < 0) {
            a[i] *= Math.exp(x); var q = a[i] - l;
            if (loan > 0 && (q <= 0 || q < mg * a[i])) { call[i] = t + 1; calls++; e[i] *= Math.max(0.0001, q); v[i] = Math.log(e[i]); }
            else { if (need || i < K) v[i] = Math.log(e[i] * q); if (last) e[i] *= q; }
          }
          if (i < K) path[i * (T + 1) + t + 1] = v[i];
        }
        if (need) { m.push(midOf(v)); m1.push(mu * (t + 1) + sd * d.zm[t + 1]); k++; }
      }
      var sv = sorted(v), worse = 0; for (i = 0; i < N; i++) if (v[i] < plain[i]) worse++;
      return { T: T, K: K, path: path, at: at, mid: m, mid1: m1, ends: sv, call: call, calls: calls / N, worse: worse / N, end: mid(sv), end1: mu * T + sd * d.zm[T], lo: quant(sv, 0.04), hi: quant(sv, 0.96), L: L };
    },
    stats: function (r) { return [
      { v: money(START * Math.exp(r.end)), t: "is the middle result of $10,000 with the loan", h: "Middle result of $10,000 with the loan", bad: r.end < r.end1 - 1e-9 },
      { v: money(START * Math.exp(r.end1)), t: "is the middle result without it", h: "Without the loan" },
      { v: pct(r.calls), t: "get a margin call and are sold out", h: "Sold out by a margin call", bad: 1 },
      { v: pct(r.worse), t: "would have done better without borrowing", h: "Better off without the loan" }]; },
    note: function (p) { return "A simulation of 1,000 markets with bell-curve months and no crashes beyond that, which is kind to the borrower. The loan is set back to the chosen level each January and costs " + show(p.borrow, "%") + " a year. When your own share of the position falls below " + show(p.margin, "%") + " the broker sells, and what is left stays in cash."; },
  };

  // ---------- fees: one investment, two piles
  M.fees = {
    params: {
      gross: { value: 12, min: 2, max: 25, step: 0.5, label: "Return in a year, before fees", unit: "%" },
      mgmt: { value: 2, min: 0, max: 5, step: 0.1, label: "Fee on the whole sum, each year", unit: "%" },
      perf: { value: 20, min: 0, max: 50, step: 1, label: "Share of the profit", unit: "%" },
      years: { value: 40, min: 5, max: 60, step: 1, label: "Years", unit: "years" },
      hurdle: { value: 0, min: 0, max: 10, step: 0.5, label: "Return that carries no profit share", unit: "%", hidden: 1 },
    },
    run: function (p) {
      var T = Math.round(p.years), g = 1 + p.gross / 100, inv = [1], man = [0], all = [1], V = 1, F = 0;
      for (var t = 0; t < T; t++) { var x = V * g, fee = x * p.mgmt / 100; x -= fee; var pf = Math.max(0, x - V * (1 + p.hurdle / 100)) * p.perf / 100; V = x - pf; F = F * g + fee + pf; inv.push(V); man.push(F); all.push(V + F); }
      return { T: T, inv: inv, man: man, all: all, net: inv[1] - 1, share: (F / Math.max(1e-9, V + F - 1)) };
    },
    stats: function (r) { var T = r.T; return [
      { v: money(START * r.inv[T]), t: "for the investor, from $10,000", h: "Investor's pile from $10,000", c: 0 },
      { v: money(START * r.man[T]), t: "for the manager, who put in nothing", h: "Manager's pile", c: 1 },
      { v: pct(r.net, 1), t: "is what the investor earns in a year after fees", h: "Investor's yearly return" }]; },
    note: function (p) { return "Arithmetic, not a forecast: the same return every year. Fees are taken at the end of each year" + (p.hurdle ? ", the profit share only on what is above " + show(p.hurdle, "%") : "") + ", and the manager leaves them in the fund, where they grow without fees."; },
  };

  // ---------- portfolio: many small companies, a few of them huge
  M.portfolio = {
    params: {
      n: { value: 100, min: 5, max: 200, step: 5, label: "Companies bought", unit: "" },
      lose: { value: 55, min: 10, max: 90, step: 1, label: "Companies that return nothing", unit: "%" },
      big: { value: 2, min: 0, max: 10, step: 0.5, label: "Chance of a big winner", unit: "%" },
      mult: { value: 50, min: 5, max: 200, step: 5, label: "A big winner returns", unit: "×" },
    }, seed: 17,
    draws: function (P, seed) { var T = Math.round(P.n); return { u: uniforms(N * T, seed), v: uniforms(N * T, seed + 7919), T: T }; },
    run: function (p, d) {
      var T = Math.min(d.T, Math.round(p.n)), a = p.lose / 100, b = 1 - Math.min(p.big / 100, 1 - a), sum = new Float64Array(N), one = [];
      for (var t = 0; t < T; t++) for (var i = 0, o = t * N; i < N; i++) { var u = d.u[o + i], x = u < a ? 0 : u >= b ? p.mult : 0.5 + 2 * d.v[o + i]; sum[i] += x; if (!i) one.push(x); }
      var s = sorted(sum), lost = 0; for (i = 0; i < N; i++) if (sum[i] < T) lost++;
      var top = Math.max.apply(null, one);
      return { T: T, one: one, fund: sum[0] / T, top: top, topShare: sum[0] ? top / sum[0] : 0, without: T > 1 ? (sum[0] - top) / (T - 1) : 0, lost: lost / N, mid: mid(s) / T, zero: one.filter(function (x) { return !x; }).length, bigs: one.filter(function (x) { return x >= p.mult; }).length };
    },
    stats: function (r) { return [
      { v: num(r.fund, 2) + "×", t: "is this fund's return on the money put in", h: "This fund returns", bad: r.fund < 1 },
      { v: num(r.without, 2) + "×", t: "is what is left without its best company", h: "Without its best company" },
      { v: pct(r.lost), t: "of funds like this lose money", h: "Funds like this that lose money", bad: 1 }]; },
    note: function () { return "A simulation: one fund is drawn, 1,000 are counted. The same sum goes into each company, results are independent, and companies that neither die nor win big return between half and two and a half times the money. Fees and years are left out."; },
  };

  // ---------- premium: selling insurance on the market
  M.premium = {
    params: {
      premium: { value: 1.5, min: 0.25, max: 6, step: 0.25, label: "Premium earned in a calm month", unit: "%" },
      crash: { value: 2, min: 0, max: 10, step: 0.25, label: "Chance of a crash in any month", unit: "%" },
      loss: { value: 50, min: 5, max: 100, step: 1, label: "Loss in a crash month", unit: "%" },
      size: { value: 1, min: 0.25, max: 3, step: 0.25, label: "Size of the position", unit: "×" },
      years: { value: 8, min: 1, max: 30, step: 1, label: "Years", unit: "years", hidden: 1 },
    }, seed: 149,
    draws: function (P, seed) { return { u: uniforms(N * 12 * Math.round(P.years), seed), T: 12 * Math.round(P.years) }; },
    run: function (p, d) {
      var T = Math.min(d.T, 12 * Math.round(p.years)), c = p.crash / 100, up = 1 + p.premium * p.size / 100, dn = Math.max(0, 1 - p.loss * p.size / 100), K = 90, e = new Float64Array(N).fill(1), path = new Float32Array(K * (T + 1)), hits = [], none = new Uint8Array(N).fill(1);
      for (var i = 0; i < K; i++) path[i * (T + 1)] = 1;
      for (var t = 0; t < T; t++) for (i = 0; i < N; i++) { if (d.u[t * N + i] < c) { e[i] *= dn; none[i] = 0; if (!i) hits.push(t + 1); } else e[i] *= up; if (i < K) path[i * (T + 1) + t + 1] = e[i]; }
      var s = sorted(e), calm = 0, below = 0; for (i = 0; i < N; i++) { calm += none[i]; if (e[i] < 1 - 1e-9) below++; }
      return { T: T, K: K, path: path, hits: hits, calm: calm / N, below: below / N, end: quant(s, 0.5), hi: quant(s, 0.97), one: e[0], back: dn > 0 && up > 1 ? Math.ceil(-Math.log(dn) / Math.log(up) - 1e-9) : Infinity, mean: (1 - c) * (up - 1) + c * (dn - 1) };
    },
    stats: function (r) { return [
      { v: isFinite(r.back) ? r.back + " months" : "Never", t: isFinite(r.back) ? "of premium are needed to repair one crash" : "is when the account recovers: one crash ends it", h: "Calm months to repair one crash", bad: 1 },
      { v: pct(r.calm), t: "of sellers saw no crash at all in " + r.T / 12 + (r.T === 12 ? " year" : " years"), h: "Sellers who saw no crash" },
      { v: pct(r.below), t: "of sellers end with less than they started", h: "Sellers who end below the start", bad: 1 },
      { v: (r.mean > 0 ? "+" : "") + pct(r.mean, 2), t: "is the average month, crashes counted", h: "Average month, crashes counted" }]; },
    note: function (p) { return "A simulation of 1,000 sellers. Months are independent, a calm month always pays the same, and a crash month always costs the same share of the account. Premiums are left in the account. Costs are left out."; },
  };

  // ---------- hedge: a small share spent on insurance each year
  M.hedge = {
    params: {
      spend: { value: 3, min: 0, max: 15, step: 0.25, label: "Share spent on puts each year", unit: "%" },
      payoff: { value: 8, min: 0, max: 30, step: 0.5, label: "The puts pay in a crash", unit: "×" },
      crash: { value: 10, min: 0, max: 40, step: 1, label: "Chance of a crash in any year", unit: "%" },
      rest: { value: 12, min: 0, max: 25, step: 0.5, label: "Return of the rest in a calm year", unit: "%" },
      fall: { value: 40, min: 10, max: 80, step: 1, label: "Fall of the rest in a crash", unit: "%", hidden: 1 },
      years: { value: 30, min: 5, max: 60, step: 1, label: "Years", unit: "years", hidden: 1 },
    }, seed: 278,
    draws: function (P, seed) { return { u: uniforms(N * Math.round(P.years), seed), T: Math.round(P.years) }; },
    run: function (p, d) {
      var T = Math.min(d.T, Math.round(p.years)), c = p.crash / 100, s = p.spend / 100, L = Math.log, tiny = 1e-6;
      var hu = L((1 - s) * (1 + p.rest / 100)), hd = L(Math.max(tiny, (1 - s) * (1 - p.fall / 100) + s * p.payoff)), nu = L(1 + p.rest / 100), nd = L(Math.max(tiny, 1 - p.fall / 100));
      var a = [0], b = [0], hits = [], e = new Float64Array(N), f = new Float64Array(N), pe = new Float64Array(N), pf = new Float64Array(N), de = new Float64Array(N), df = new Float64Array(N), wins = 0;
      for (var t = 0; t < T; t++) for (var i = 0; i < N; i++) {
        var x = d.u[t * N + i] < c; e[i] += x ? hd : hu; f[i] += x ? nd : nu; if (e[i] > pe[i]) pe[i] = e[i]; if (f[i] > pf[i]) pf[i] = f[i]; de[i] = Math.max(de[i], pe[i] - e[i]); df[i] = Math.max(df[i], pf[i] - f[i]);
        if (!i) { a.push(e[0]); b.push(f[0]); if (x) hits.push(t + 1); }
      }
      for (i = 0; i < N; i++) if (e[i] > f[i] + 1e-9) wins++;
      return { T: T, a: a, b: b, hits: hits, ga: Math.exp((1 - c) * hu + c * hd) - 1, gb: Math.exp((1 - c) * nu + c * nd) - 1, fa: 1 - Math.exp(-midOf(de)), fb: 1 - Math.exp(-midOf(df)), wins: wins / N, back: c * p.payoff };
    },
    stats: function (r, p) { return [
      { v: pct(r.ga, 1), t: "a year is the typical growth with the insurance", h: "Typical growth a year, insured", c: 0 },
      { v: pct(r.gb, 1), t: "a year is the typical growth without it", h: "Typical growth a year, not insured", c: 1 },
      { v: p.spend ? "$" + r.back.toFixed(2) : "No puts", t: p.spend ? "comes back on average for each $1 spent on puts" : "are bought at this setting", h: "Back for each $1 spent on puts" },
      { v: "−" + pct(r.fa), t: "is the typical worst fall with it, against −" + pct(r.fb) + " without", h: "Typical worst fall, insured" }]; },
    note: function (p) { return "A simulation. One history is drawn, 1,000 are counted. In a crash year the rest falls " + show(p.fall, "%") + "; in every other year the puts expire worthless. The balance is restored each January. The price of the puts is what you set: in real markets it rises when many people want them."; },
  };

  // ---------- bets: risk falls as bets are added, down to a floor
  M.bets = {
    params: {
      n: { value: 15, min: 1, max: 40, step: 1, label: "Number of bets", unit: "" },
      corr: { value: 30, min: 0, max: 100, step: 5, label: "Correlation between them", unit: "%" },
      ret: { value: 8, min: 0, max: 20, step: 0.5, label: "Return expected from each in a year", unit: "%" },
      risk: { value: 20, min: 2, max: 40, step: 1, label: "Risk of each (volatility)", unit: "%" },
    },
    vol: function (n, c, s) { return s * Math.sqrt(c + (1 - c) / n); },
    run: function (p) { var n = Math.max(1, Math.round(p.n)), c = p.corr / 100, v = M.bets.vol(n, c, p.risk); return { n: n, c: c, s: p.risk, vol: v, floor: p.risk * Math.sqrt(c), same: 1 / (c + (1 - c) / n), lose: phi(-p.ret / v), lose1: phi(-p.ret / p.risk) }; },
    stats: function (r) { return [
      { v: num(r.vol, 1) + "%", t: "is the risk of all the bets together, against " + num(r.s, 1) + "% for one", h: "Risk of all together" },
      { v: r.floor ? num(r.floor, 1) + "%" : "No floor", t: r.floor ? "is the floor: more bets cannot take risk below it" : "while the bets have nothing in common", h: "Floor under the risk" },
      { v: pct(r.lose), t: "is the chance of a losing year, against " + pct(r.lose1) + " with one bet", h: "Chance of a losing year" },
      { v: num(r.same, 1), t: "truly separate bets would do the same work", h: "Worth this many separate bets" }]; },
    note: function () { return "Exact arithmetic for equal bets with the same return, risk and correlation, and results on a bell curve. Real correlations move: in some bad years, such as 2022, they rose and the floor came up with them."; },
  };

  // ---------- dca: the same sum every month into the real index
  M.dca = {
    params: {
      monthly: { value: 500, min: 50, max: 5000, step: 50, label: "Paid in each month", unit: "$" },
      from: { value: 2000, min: 1928, max: 2026, step: 1, label: "First year", unit: "year" },
      to: { value: 2025, min: 1928, max: 2026, step: 1, label: "Last year", unit: "year" },
    },
    // x = { y0: first year in the series, c: monthly closes from January of y0 }
    run: function (p, d, x) {
      var a = (Math.round(p.from) - x.y0) * 12, z = Math.min(x.c.length, (Math.round(p.to) - x.y0 + 1) * 12), u = 0, val = [], paid = [], under = 0, y;
      for (var i = a; i < z; i++) { u += p.monthly / x.c[i]; paid.push(p.monthly * (i - a + 1)); y = u * x.c[i]; val.push(y); if (y < paid[paid.length - 1] - 1e-6) under++; }
      var T = val.length, lo = -0.5, hi = 0.5; // the monthly rate that turns the payments into the end value
      for (var k = 0; k < 80; k++) { var m = (lo + hi) / 2, s = 0, q = 1; for (i = 0; i < T; i++) { s += q; q *= 1 + m; } if (s * p.monthly < val[T - 1]) lo = m; else hi = m; }
      return { T: T, y0: Math.round(p.from), val: val, paid: paid, under: under, rate: T > 1 ? Math.pow(1 + lo, 12) - 1 : 0 };
    },
    stats: function (r) { var e = r.val[r.T - 1], d = r.paid[r.T - 1]; return [
      { v: money(d, 1), t: "paid in over " + num(r.T / 12, 0) + " years", h: "Paid in", c: 1 },
      { v: money(e), t: "is what it was worth at the end", h: "Worth at the end", c: 0, bad: e < d },
      { v: pct(r.rate, 1), t: "a year is what the money earned", h: "Earned a year" },
      { v: r.under >= 24 ? num(r.under / 12, 1) + " years" : r.under + (r.under === 1 ? " month" : " months"), t: "were spent with less than had been paid in", h: "Time below the sum paid in" }]; },
    note: function () { return "Real prices, not a simulation: the S&P 500 (the S&P 90 before 1957), bought at the last weekly close of each month. Inflation, taxes, costs and dividends are left out; dividends would have added about 2 points a year since 1990 and more before."; },
  };

  function phi(x) { var t = 1 / (1 + 0.2316419 * Math.abs(x)), y = 0.3989422804 * Math.exp(-x * x / 2) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x > 0 ? 1 - y : y; }
  function values(P) { var o = {}; Object.keys(P).forEach(function (k) { o[k] = P[k].value; }); return o; }
  function tops(P) { var o = {}; Object.keys(P).forEach(function (k) { o[k] = P[k].fixed ? P[k].value : Math.max(P[k].max, P[k].value); }); return o; }
  function draws(name, P, seed) { return M[name].draws ? M[name].draws(tops(P), seed) : null; }
  // the parameters without a dial, in words (those the model's own line already states are skipped)
  var NOTED = { leverage: ["borrow", "margin"], hedge: ["fall"] };
  function held(name, P, p) {
    var o = Object.keys(P).filter(function (k) { return P[k].fixed && (NOTED[name] || []).indexOf(k) < 0 && !((k === "halve" || k === "hurdle") && !p[k]); }).map(function (k) { var q = P[k], v = show(+(+p[k]).toFixed(4), q.unit); return q.unit === "years" ? v : q.label.charAt(0).toLowerCase() + q.label.slice(1) + " " + v; });
    return o.length ? "Fixed here: " + o.join("; ") + "." : "";
  }
  return { MODELS: M, held: held, N: N, START: START, values: values, draws: draws, show: show, money: money, pct: pct, num: num, sorted: sorted, quant: quant, phi: phi };
});
