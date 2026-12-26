// Trading rules tried on prices without any pattern. Every day's change is drawn from a bell curve (average 0, spread 1%): 10 old years to search, 5 new years to check. No costs, no compounding.
// The rule family is the one of research/edition2/quant-primer/noise.js, which plays the game 10,000 times: keep the two in step.
TR.custom("quant-primer-noise", function (el, data, api) {
  var D0 = 2520, D1 = 1260, W = 200, N = W + D0 + D1, th = api.theme(), DAY = ["Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays"], r, p, tried, best, faint, opened, many = false, tally = [0, 0, 0], R, seedN = 761;
  el.classList.add("qpn");
  el.innerHTML = '<div class="qpn-read"><div><b></b><span>rules tried on this market</span></div><div class="qpn-hot"><b></b><span>best rule, old prices, a year</span></div><div><b></b><span>same rule, new prices, a year</span></div></div><div class="qpn-plot"></div><p class="qpn-say" aria-live="polite"></p>' +
    '<div class="qpn-btn"><button type="button" class="ibtn main">Trade it on new prices</button><button type="button" class="ibtn">Try 20 more rules</button><button type="button" class="ibtn">New market, 20 rules</button><button type="button" class="ibtn">Play 100 rounds</button></div><p class="qpn-tally"></p>';
  var O = el.querySelectorAll(".qpn-read b"), box = el.querySelector(".qpn-plot"), say = el.querySelector(".qpn-say"), B = el.querySelectorAll(".ibtn"), tal = el.querySelector(".qpn-tally"), cv = document.createElement("canvas"), g = cv.getContext("2d");
  cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%"; cv.setAttribute("aria-hidden", "true"); box.appendChild(cv);
  function pick(a) { return a[Math.floor(R() * a.length)]; }
  function market(s) { R = api.rng(s); r = new Float64Array(N); p = new Float64Array(N); for (var i = 0, c = 0; i < N; i++) { r[i] = Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R()); c += r[i]; p[i] = c; } tried = 0; best = null; faint = []; opened = false; }
  function rule() { var k = Math.floor(R() * 6); return { k: k, n: k < 2 ? pick([10, 20, 50]) : k < 4 ? pick([2, 3, 4]) : pick([20, 50, 200]), h: pick([1, 2, 3, 5, 10, 20]), s: R() < 0.5 ? 1 : -1, w: R() < 0.5 ? -1 : Math.floor(R() * 5) }; }
  function words(u) { return (u.s > 0 ? "Buy" : "Sell short") + " " + ["at a new " + u.n + "-day high", "at a new " + u.n + "-day low", "after " + u.n + " falling days in a row", "after " + u.n + " rising days in a row", "above the " + u.n + "-day average", "below the " + u.n + "-day average"][u.k] + (u.w < 0 ? "" : ", " + DAY[u.w] + " only") + ", and close after " + (u.h === 1 ? "one day" : u.h + " days") + "."; }
  function run(u) {
    var T = [], free = W, i, j, ok, sum = 0; if (u.k > 3) for (j = W - u.n; j < W; j++) sum += p[j];
    for (i = W; i < N - 1; i++) { if (u.k > 3) sum += p[i] - p[i - u.n]; if (i < free || (u.w >= 0 && i % 5 !== u.w)) continue; ok = 1;
      if (u.k === 0) { for (j = 1; j <= u.n; j++) if (p[i - j] >= p[i]) { ok = 0; break; } } else if (u.k === 1) { for (j = 1; j <= u.n; j++) if (p[i - j] <= p[i]) { ok = 0; break; } } else if (u.k === 2) { for (j = 0; j < u.n; j++) if (r[i - j] >= 0) { ok = 0; break; } } else if (u.k === 3) { for (j = 0; j < u.n; j++) if (r[i - j] <= 0) { ok = 0; break; } } else ok = u.k === 4 ? p[i] > sum / u.n : p[i] < sum / u.n;
      if (!ok) continue; j = Math.min(N - 1, i + u.h); T.push([i, j, u.s * (p[j] - p[i])]); free = j; }
    var a = 0, na = 0, w = 0, z = 0; T.forEach(function (t) { if (t[1] < W + D0) { a += t[2]; na++; if (t[2] > 0) w++; } else if (t[0] >= W + D0) z += t[2]; }); return { u: u, T: T, a: a / 10, n: na, win: 100 * w / na, z: z / 5 };
  }
  function tries(k) { while (k--) { var q; do q = run(rule()); while (q.n < 30); tried++; if (!best || q.a > best.a) { if (best) faint.push(best); best = q; } else faint.push(q); if (faint.length > 60) faint.shift(); } }
  function pc(x) { return api.fmt(x, "%", { sign: 1, dp: 1, trim: false }); }
  function count(b) { tally[0]++; tally[1] += b.a; tally[2] += b.z; }
  function show() {
    O[0].textContent = tried; O[1].textContent = pc(best.a); O[2].textContent = opened ? pc(best.z) : "hidden"; B[0].disabled = opened; B[1].disabled = opened;
    say.innerHTML = "<b>" + words(best.u) + "</b> " + best.n + " trades, " + Math.round(best.win) + "% won. " + (many ? "This was the last of 100 rounds. What counts is the average of all of them, below." : !opened ? "It is the best of " + tried + ". There is nothing to find in these prices, because they were made by chance." : best.z < -0.3 ? "The new years took money away." : best.z < 0.8 ? "The new years brought next to nothing." : "This time the new years were kind as well. That is a coin landing on heads: play more rounds.");
    tal.innerHTML = tally[0] ? "Average of " + (tally[0] === 1 ? "one round" : tally[0] + " rounds") + ": <b>" + pc(tally[1] / tally[0]) + "</b> a year on the old prices, <b>" + pc(tally[2] / tally[0]) + "</b> on the new ones." : "The averages of all rounds appear here."; draw();
  }
  function draw() {
    var w = box.clientWidth, h = box.clientHeight, q = Math.min(2, window.devicePixelRatio || 1); if (!w || !best) return; cv.width = w * q; cv.height = h * q; g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h); var L = 2, rr = w - 8, t = 26, b = h - 26, hi = 10, lo = -10, all = faint.concat(best);
    function line(o, end) { var c = 0, a = [[W, 0]]; o.T.forEach(function (x) { if (x[1] < W + D0 || (end && x[0] >= W + D0)) { c += x[2]; a.push([x[1], c]); } }); return a; }
    var F = faint.map(function (o) { return line(o, false); }), M = line(best, opened); F.concat([M]).forEach(function (a) { a.forEach(function (x) { if (x[1] > hi) hi = x[1]; if (x[1] < lo) lo = x[1]; }); }); hi *= 1.06; lo *= 1.06;
    function X(d) { return L + (rr - L) * (d - W) / (N - W); } function Y(v) { return t + (b - t) * (hi - v) / (hi - lo); } var m = X(W + D0);
    g.fillStyle = th.accent; g.globalAlpha = 0.07; g.fillRect(m, t - 20, rr - m, b - t + 20); g.globalAlpha = 1; g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Y(0)); g.lineTo(rr, Y(0)); g.stroke(); g.setLineDash([3, 4]); g.beginPath(); g.moveTo(m, t - 20); g.lineTo(m, b); g.stroke(); g.setLineDash([]); g.lineJoin = "round";
    function path(a, from) { g.beginPath(); var on = 0; a.forEach(function (x) { if (from && x[0] < from) { on = [X(x[0]), Y(x[1])]; return; } if (on && on !== 1) g.moveTo(on[0], on[1]); g[on ? "lineTo" : "moveTo"](X(x[0]), Y(x[1])); on = 1; }); g.stroke(); }
    g.strokeStyle = th.ink2; g.globalAlpha = 0.24; F.forEach(function (a) { path(a); }); g.globalAlpha = 1; g.strokeStyle = th.accent; g.lineWidth = 2.6; path(M.filter(function (x) { return x[0] < W + D0; })); if (opened) { g.strokeStyle = th.ink; path(M, W + D0); }
    g.font = '500 14px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.ink2; g.textBaseline = "alphabetic"; g.textAlign = "left"; g.fillText(w < 500 ? "10 old years" : "Ten years of old prices", L + 2, h - 6); g.fillText(w < 500 ? "5 new" : "Five new years", m + 6, h - 6); if (!opened) { g.textAlign = "center"; g.font = '700 26px "Segoe UI", system-ui, sans-serif'; g.fillText("?", (m + rr) / 2, (t + b) / 2); }
  }
  B[0].onclick = function () { opened = true; count(best); show(); }; B[1].onclick = function () { tries(20); show(); };
  B[2].onclick = function () { many = false; market(Math.floor(Math.random() * 1e9)); tries(20); show(); };
  B[3].onclick = function () { B[3].disabled = true; many = true; var k = 0; (function part() { for (var i = 0; i < 10; i++, k++) { market(Math.floor(Math.random() * 1e9)); tries(20); count(best); } opened = true; show(); if (k < 100) setTimeout(part, 30); else B[3].disabled = false; })(); };
  api.onTheme(function (t) { th = t; draw(); }); new ResizeObserver(draw).observe(box);
  market(seedN); tries(20); show();
});
