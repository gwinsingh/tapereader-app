// How many separate bets are in a basket: correlations of weekly returns of 15 funds in five periods (research/edition2/ray-dalio/export.js), equal risk in each fund.
TR.custom("ray-dalio-bets", function (el, data, api) {
  var NAMES = data.names, S = NAMES.length, M = data.corr, PER = data.periods, on = NAMES.map(function () { return true; }), sel = 0;
  var SETS = [["All fifteen", null], ["The four share funds", [0, 3, 1, 2]], ["Shares and long Treasuries", [0, 7]], ["Shares, Treasuries, gold, commodities", [0, 7, 9, 10]]];
  function at(p, i, j) { if (i > j) { var t = i; i = j; j = t; } return M[p][i * S - i * (i + 1) / 2 + j - i - 1] / 100; }
  function calc(p) { var I = [], s = 0, c = 0, hi = [-2], lo = [2]; on.forEach(function (o, i) { if (o) I.push(i); }); for (var a = 0; a < I.length; a++) for (var b = a + 1; b < I.length; b++) { var r = at(p, I[a], I[b]); s += r; c++; if (r > hi[0]) hi = [r, I[a], I[b]]; if (r < lo[0]) lo = [r, I[a], I[b]]; } var n = I.length, m = c ? s / c : 0; return { n: n, bets: n < 2 ? n : n / Math.max(0.02, 1 + (n - 1) * m), hi: hi, lo: lo }; }
  el.innerHTML = '<div class="rdb-sets" role="group" aria-label="Ready-made baskets"></div><div class="rdb-chips" role="group" aria-label="What is in the basket"></div><div class="rdb-read" aria-live="polite"></div><div class="rdb-bars"></div><p class="rdb-pair"></p>';
  var $ = function (q) { return el.querySelector(q); }, sb = [], cb = [], rows = [];
  SETS.forEach(function (x) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = x[0]; b.onclick = function () { on = NAMES.map(function (_, i) { return !x[1] || x[1].indexOf(i) >= 0; }); show(); }; $(".rdb-sets").appendChild(b); sb.push(b); });
  NAMES.forEach(function (x, i) { var b = document.createElement("button"); b.type = "button"; b.className = "rdb-chip"; b.textContent = x; b.onclick = function () { on[i] = !on[i]; show(); }; $(".rdb-chips").appendChild(b); cb.push(b); });
  PER.forEach(function (x, i) { var b = document.createElement("button"); b.type = "button"; b.className = "rdb-row"; b.innerHTML = '<span class="rdb-l"></span><span class="rdb-t"><i></i></span><b></b>'; b.querySelector(".rdb-l").textContent = x; b.onclick = function () { sel = i; show(); }; $(".rdb-bars").appendChild(b); rows.push(b); });
  function r2(v) { return (v < 0 ? "−" : "") + Math.abs(v).toFixed(2); }
  function show() {
    var R = PER.map(function (_, p) { return calc(p); }), q = R[sel], mx = Math.max(q.n, 1);
    cb.forEach(function (b, i) { b.setAttribute("aria-pressed", String(on[i])); });
    SETS.forEach(function (x, k) { var same = NAMES.every(function (_, i) { return on[i] === (!x[1] || x[1].indexOf(i) >= 0); }); sb[k].setAttribute("aria-pressed", String(same)); });
    $(".rdb-read").innerHTML = q.n < 2 ? "<p>Choose at least two.</p>" : "<p><b>" + q.bets.toFixed(1) + "</b> separate bets in a basket of " + q.n + "<span>" + PER[sel] + "</span></p>";
    rows.forEach(function (b, p) { b.setAttribute("aria-pressed", String(p === sel)); b.querySelector("i").style.width = (q.n < 2 ? 0 : Math.min(100, 100 * R[p].bets / mx)) + "%"; b.querySelector("b").textContent = q.n < 2 ? "–" : R[p].bets.toFixed(1); });
    $(".rdb-pair").textContent = (q.n >= 2 && q.bets > q.n + 0.04 ? "More bets than funds: they tended to move in opposite directions, so each cancelled part of the other's swings. " : "") + (q.n < 2 ? "" : q.n === 2 ? "Correlation of the two in this period: " + r2(q.hi[0]) + "." : "Closest pair: " + NAMES[q.hi[1]] + " and " + NAMES[q.hi[2]] + ", " + r2(q.hi[0]) + ". Furthest apart: " + NAMES[q.lo[1]] + " and " + NAMES[q.lo[2]] + ", " + r2(q.lo[0]) + ".");
  }
  show();
});
