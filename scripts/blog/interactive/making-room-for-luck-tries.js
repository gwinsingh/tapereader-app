// When do more tries help? Exact binomial arithmetic: chance of at least one hit, and chance of being ahead, after n tries. No simulation, no real data.
TR.custom("making-room-for-luck-tries", function (el, data, api) {
  var th = api.theme(), F = '"Segoe UI", system-ui, sans-serif', NM = 500;
  var CH = [0.1, 0.5, 1, 2, 3, 4, 5, 7, 10, 15, 20, 25, 30, 35, 40, 45, 50, 52, 55, 60], PR = [50, 100, 150, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 5000, 10000], CO = [1, 2, 5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 105, 110, 125, 150];
  var P = data.presets, cur = P[0].slice(1), lf = [0]; for (var i = 1; i <= NM; i++) lf.push(lf[i - 1] + Math.log(i));
  el.innerHTML = '<div class="mrt-pre">' + P.map(function (p, q) { return '<button type="button" class="ibtn" data-q="' + q + '">' + p[0] + "</button>"; }).join("") + '</div><div class="mrt-sl"><label><span>Chance of a hit: <b></b></span><input type="range" min="0" step="1" max="' + (CH.length - 1) + '"></label><label><span>A hit pays: <b></b></span><input type="range" min="0" step="1" max="' + (PR.length - 1) + '"></label><label><span>Each try costs: <b></b></span><input type="range" min="0" step="1" max="' + (CO.length - 1) + '"></label></div>' +
    '<p class="mrt-big"></p><div class="mrt-key"><span><i></i>At least one hit</span><span><i class="mrt-b"></i>Ahead in money</span></div><div class="mrt-pic"><canvas aria-hidden="true"></canvas></div><label class="mrt-n"><span>Number of tries: <b></b></span><input type="range" min="0" step="1" max="100"></label><p class="mrt-say"></p>';
  var $ = function (q) { return el.querySelector(q); }, $$ = function (q) { return [].slice.call(el.querySelectorAll(q)); }, R = $$(".mrt-sl input"), Bv = $$(".mrt-sl b"), nr = $(".mrt-n input"), hit = [], win = [], n = 100;
  function toN(s) { return Math.max(1, Math.round(Math.pow(NM, s / 100))); } function toS(v) { return Math.round(Math.log(v) / Math.log(NM) * 100); } function usd(v) { return api.fmt(v, "$", { dp: v % 1 ? 2 : 0, trim: false }); }
  function near(a, v) { var b = 0; a.forEach(function (x, q) { if (Math.abs(x - v) < Math.abs(a[b] - v)) b = q; }); return b; }
  function calc() { var p = cur[0] / 100, lp = Math.log(p), lq = Math.log(1 - p); hit = [0]; win = [0]; for (var m = 1; m <= NM; m++) { hit.push(1 - Math.pow(1 - p, m)); var need = Math.floor(m * cur[2] / cur[1] + 1e-9) + 1, s = 0; for (var k = need; k <= m; k++) { var t = Math.exp(lf[m] - lf[k] - lf[m - k] + k * lp + (m - k) * lq); s += t; if (k > m * p && t < 1e-10) break; } win.push(Math.min(1, s)); } }
  function pct(v) { v *= 100; return v > 99.5 ? "over 99%" : v < 0.5 ? "under 1%" : Math.round(v) + "%"; }
  function draw() {
    var box = $(".mrt-pic"), cv = box.firstChild, q = Math.min(2, window.devicePixelRatio || 1), w = box.clientWidth, h = box.clientHeight, g = cv.getContext("2d"); if (!w) return; cv.width = Math.round(w * q); cv.height = Math.round(h * q); g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h);
    var L = 46, Rt = w - 14, T = 12, Bt = h - 28; function X(m) { return L + (Rt - L) * Math.log(m) / Math.log(NM); } function Y(v) { return Bt - (Bt - T) * v; } g.font = "500 13px " + F; g.lineWidth = 1;
    [0, 0.25, 0.5, 0.75, 1].forEach(function (v) { g.strokeStyle = v ? th.line : th.axis; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(Rt, Y(v)); g.stroke(); g.fillStyle = th.muted; g.textAlign = "right"; g.textBaseline = "middle"; g.fillText(v * 100 + "%", L - 7, Y(v)); }); g.textBaseline = "alphabetic"; [1, 5, 20, 100, 500].forEach(function (m) { g.textAlign = m === 1 ? "left" : m === 500 ? "right" : "center"; g.fillText(m + (m === 1 ? " try" : ""), X(m), h - 7); });
    [[hit, th.muted, 2], [win, th.accent, 2.6]].forEach(function (a) { g.strokeStyle = a[1]; g.lineWidth = a[2]; g.lineJoin = "round"; g.beginPath(); for (var m = 1; m <= NM; m++) g.lineTo(X(m), Y(a[0][m])); g.stroke(); });
    g.strokeStyle = th.ink; g.lineWidth = 1; g.beginPath(); g.moveTo(X(n), T); g.lineTo(X(n), Bt); g.stroke(); [[hit, th.muted], [win, th.accent]].forEach(function (a) { g.fillStyle = a[1]; g.beginPath(); g.arc(X(n), Y(a[0][n]), 5.5, 0, 7); g.fill(); g.strokeStyle = th.surface; g.lineWidth = 2; g.stroke(); });
  }
  function text() {
    var worth = cur[0] / 100 * cur[1], net = worth - cur[2]; Bv[0].textContent = cur[0] + "%"; Bv[1].textContent = usd(cur[1]); Bv[2].textContent = usd(cur[2]); R[0].value = near(CH, cur[0]); R[1].value = near(PR, cur[1]); R[2].value = near(CO, cur[2]); nr.value = toS(n); $(".mrt-n b").textContent = n;
    $$("[data-q]").forEach(function (b) { b.setAttribute("aria-pressed", String(P[+b.dataset.q].slice(1).join() === cur.join())); });
    var e = Math.abs(net) < 1e-9; $(".mrt-big").innerHTML = "One try is worth <b>" + usd(Math.round(worth * 100) / 100) + "</b> and costs <b>" + usd(cur[2]) + "</b>. " + (e ? "It breaks even." : net > 0 ? "It pays its way." : "It does not pay its way.");
    $(".mrt-say").textContent = "After " + n + (n === 1 ? " try" : " tries") + ": " + pct(hit[n]) + " chance of at least one hit, " + pct(win[n]) + " chance of being ahead. Average result: " + (e ? "$0" : (net > 0 ? "+" : "") + usd(Math.round(net * n)).replace("−", "−\u2060")) + ".";
  }
  function all(c) { if (c) calc(); text(); draw(); }
  $$("[data-q]").forEach(function (b) { b.onclick = function () { cur = P[+b.dataset.q].slice(1); all(1); api.say($(".mrt-say").textContent); }; });
  R.forEach(function (r, q) { r.oninput = function () { cur[q] = [CH, PR, CO][q][+r.value]; all(1); }; }); nr.oninput = function () { n = toN(+nr.value); text(); draw(); };
  api.onTheme(function (t) { th = t; draw(); }); api.size(draw); all(1);
});
