// Simulation. 200 trades that win 2R 40 times in 100 and lose 1R otherwise; one in four carries a strong feeling. Two plans with the SAME average risk, 1% of capital a trade:
// every trade equal, or `mult` times more on the strong ones. The hit rate of the strong trades is the reader's dial; the others make up the 40. No costs. Maths checked in research/edition2/stan-druckenmiller/sizing.js
TR.custom("stan-druckenmiller-size", function (el, data, api) {
  var N = 200, RUNS = 800, Q = 0.25, P = 0.4, ps = 50, mult = 3, STEP = 5, U = [], r = api.rng(41), i;
  for (i = 0; i < RUNS * N * 2; i++) U.push(r());
  el.innerHTML = '<div class="sdz-pre" role="group" aria-label="What the feeling is worth"></div><div class="sdz-dials"><label><span>Strong trades that win: <b class="sdz-a"></b></span><input class="sdz-p" type="range" min="25" max="60" step="1"></label>' +
    '<label><span>Size on strong trades: <b class="sdz-b"></b></span><input class="sdz-m" type="range" min="1" max="5" step="0.5"></label></div><div class="sdz-read" aria-live="polite"></div><div class="sdz-pic"></div>';
  var $ = function (q) { return el.querySelector(q); }, PRE = [["It knows something", 50], ["It is only a mood", 40], ["It is excitement", 30]];
  PRE.forEach(function (p) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = p[0]; b.onclick = function () { ps = p[1]; if (mult < 2) mult = 3; calc(); }; $(".sdz-pre").appendChild(b); });
  $(".sdz-p").oninput = function () { ps = +this.value; calc(); }; $(".sdz-m").oninput = function () { mult = +this.value; calc(); };
  function q(a, f) { return a[Math.min(a.length - 1, Math.floor(a.length * f))]; } function num(a, b) { return a - b; }
  var out;
  function calc() {
    var p1 = ps / 100, p0 = (P - Q * p1) / (1 - Q), lo = 0.01 / (Q * mult + 1 - Q), hi = mult * lo, K = N / STEP, E = [], S = [], fe = [], fs = [], k = 0, better = 0, j, t;
    for (t = 0; t <= K; t++) { E.push([]); S.push([]); }
    for (j = 0; j < RUNS; j++) { var a = 1, b = 1, pa = 1, pb = 1, da = 0, db = 0; E[0].push(1); S[0].push(1);
      for (t = 1; t <= N; t++) { var st = U[k++] < Q, w = U[k++] < (st ? p1 : p0) ? 2 : -1; a *= 1 + 0.01 * w; b *= 1 + (st ? hi : lo) * w; if (a > pa) pa = a; if (b > pb) pb = b; da = Math.max(da, 1 - a / pa); db = Math.max(db, 1 - b / pb); if (t % STEP === 0) { E[t / STEP].push(a); S[t / STEP].push(b); } }
      fe.push(da); fs.push(db); if (b > a) better++; }
    E.concat(S).forEach(function (x) { x.sort(num); }); fe.sort(num); fs.sort(num);
    out = { E: E, S: S, fe: q(fe, 0.5), fs: q(fs, 0.5), better: Math.round(100 * better / RUNS), p0: p0, hi: hi * 100, lo: lo * 100 }; show();
  }
  function pc(v, s) { v = Math.round(v * 100); return (v < 0 ? "−" : s ? "+" : "") + Math.abs(v) + "%"; }
  function show() {
    var o = out, W = Math.max(280, el.clientWidth), m = W < 600, H = m ? 250 : 300, L = 54, R = W - (m ? 12 : 128), T = 12, B = H - 26, K = N / STEP, HI = 3.4, LO = 0.68;
    function X(t) { return (L + (R - L) * t / K).toFixed(1); } function Y(v) { v = Math.max(LO, Math.min(HI, v)); return (B - (B - T) * Math.log(v / LO) / Math.log(HI / LO)).toFixed(1); }
    function path(A, f, back) { var z = A.map(function (x, t) { return X(t) + " " + Y(q(x, f)); }); if (back) z.reverse(); return z.join("L"); }
    var s = ""; [0.75, 1, 1.5, 2, 3].forEach(function (v) { s += '<line class="' + (v === 1 ? "sdz-z" : "sdz-g") + '" x1="' + L + '" x2="' + R + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/><text x="' + (L - 7) + '" y="' + Y(v) + '" dy="4.5" text-anchor="end">' + (v === 1 ? "start" : pc(v - 1, 1)) + "</text>"; });
    s += '<path class="sdz-band" d="M' + path(o.S, 0.1) + "L" + path(o.S, 0.9, 1) + 'Z"/><path class="sdz-eq" d="M' + path(o.E, 0.5) + '"/><path class="sdz-by" d="M' + path(o.S, 0.5) + '"/>';
    s += '<text x="' + L + '" y="' + (H - 6) + '">first trade</text><text x="' + R + '" y="' + (H - 6) + '" text-anchor="end">trade 200</text>';
    if (!m) { var ye = +Y(q(o.E[K], 0.5)), yb = +Y(q(o.S[K], 0.5)); if (Math.abs(ye - yb) < 18) { var up = yb <= ye ? 1 : -1, mid = (ye + yb) / 2; yb = mid - 9 * up; ye = mid + 9 * up; } s += '<text class="sdz-tb" x="' + (R + 9) + '" y="' + yb + '" dy="4.5">sized by feeling</text><text x="' + (R + 9) + '" y="' + ye + '" dy="4.5">all the same</text>'; }
    $(".sdz-pic").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Two middle results over 200 trades, and the range that holds eight of ten sized runs">' + s + "</svg>";
    var gap = ps - o.p0 * 100, say = mult === 1 ? "Both plans are the same plan. Move the second dial." : gap > 3 ? "The strong trades really are better, so the extra size finds the extra profit." : gap < -3 ? "The strong trades are worse than the rest. Size sends the most money where the edge is weakest." : "The feeling says nothing about the result. The average hardly changes, and the falls get deeper.";
    $(".sdz-read").innerHTML = '<table><thead><tr><th></th><th>Middle result</th><th>Worst fall on the way</th></tr></thead><tbody><tr class="sdz-r1"><th>Sized by feeling</th><td>' + pc(q(o.S[K], 0.5) - 1, 1) + "</td><td>" + pc(-o.fs) + '</td></tr><tr><th>Every trade the same</th><td>' + pc(q(o.E[K], 0.5) - 1, 1) + "</td><td>" + pc(-o.fe) + "</td></tr></tbody></table><p>" + say + (mult === 1 ? "" : " Sizing ended ahead in " + o.better + " of 100 runs.") + "</p>";
    $(".sdz-a").textContent = ps + " in 100, the rest " + Math.round(o.p0 * 100); $(".sdz-b").textContent = mult === 1 ? "the same" : api.fmt(mult, "", { dp: 1 }) + " times the others"; $(".sdz-p").value = ps; $(".sdz-m").value = mult;
    [].forEach.call($(".sdz-pre").children, function (b, k) { b.setAttribute("aria-pressed", String(PRE[k][1] === ps && mult > 1)); });
  }
  api.size(function () { if (out) show(); }); calc();
});
