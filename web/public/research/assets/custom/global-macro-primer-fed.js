// Every scheduled Fed decision since 1994 as one dot, sorted by what the Fed did or by what the two-year yield did that day (research/edition2/global-macro-primer/feddays.js, pack.js).
// data: { d: [[yyyymmdd, 0 raised / 1 held / 2 cut, change of the 2-year yield, S&P %, 10-year yield, dollar %, gold %]], say: { "market|sort": text } }
TR.custom("global-macro-primer-fed", function (el, data, api) {
  var D = data.d, th = api.theme(), mk = 0, by = 0, pos = null, raf = 0, hot = -1;
  var M = [["S&P 500", "%", 5.4, [5, 2.5, 0, -2.5, -5]], ["10-year yield", "", 0.26, [0.2, 0.1, 0, -0.1, -0.2]], ["Dollar", "%", 2.8, [2, 1, 0, -1, -2]], ["Gold", "%", 4.6, [4, 2, 0, -2, -4]]];
  var C = [["Fed raised", "Fed held", "Fed cut"], ["2-year yield fell", "Hardly moved", "2-year yield rose"]];
  el.innerHTML = '<div class="gmf-pick" role="group" aria-label="Market"><span>Market</span></div><div class="gmf-pick" role="group" aria-label="Sort the days by"><span>Sort by</span></div><div class="gmf-pic"><canvas role="img"></canvas></div><div class="gmf-sums"></div><p class="gmf-say" aria-live="polite"></p>';
  var P = el.querySelectorAll(".gmf-pick"), pic = el.querySelector(".gmf-pic"), cv = el.querySelector("canvas"), g = cv.getContext("2d"), sums = el.querySelector(".gmf-sums"), say = el.querySelector(".gmf-say");
  function btn(p, t, f) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = t; b.onclick = f; p.appendChild(b); }
  M.forEach(function (m, i) { btn(P[0], m[0], function () { mk = i; show(); }); }); ["The Fed's decision", "The surprise"].forEach(function (s, i) { btn(P[1], s, function () { by = i; show(); }); });
  function val(r) { return mk === 1 ? (r[4] == null ? null : r[4] / 100) : r[mk === 0 ? 3 : mk + 3]; }
  function col(r) { return by ? (r[2] <= -5 ? 0 : r[2] >= 5 ? 2 : 1) : r[1]; }
  function num(v, u) { var a = Math.abs(v).toFixed(2); return (+a === 0 ? "" : v < 0 ? "−" : "+") + a + (mk === 1 ? " pt" : u); }
  function day(n) { var s = String(n); return +s.slice(6) + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+s.slice(4, 6) - 1] + " " + s.slice(0, 4); }
  function goal() { // a bee swarm in each column: a dot moves sideways until it is free
    var w = pic.clientWidth, h = pic.clientHeight, L = w < 520 ? 42 : 46, cw = (w - L) / 3, m = M[mk], rad = w < 520 ? 2.6 : 3.4, out = [], put = [[], [], []];
    D.map(function (r, i) { return [val(r), col(r), i]; }).sort(function (a, b) { return Math.abs(a[0]) - Math.abs(b[0]); }).forEach(function (q) {
      if (q[0] == null) { out[q[2]] = null; return; }
      var v = Math.max(-m[2], Math.min(m[2], q[0])), y = 8 + (h - 16) * (m[2] - v) / (2 * m[2]), cx = L + cw * (q[1] + 0.5), k = 0, x = cx, s = rad * 1.05, lim = cw / 2 - rad - 2;
      for (k = 0; k < 90; k++) { x = cx + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * s; if (Math.abs(x - cx) > lim) { x = cx + ((q[2] * 37) % 100 / 50 - 1) * lim; break; } if (!put[q[1]].some(function (p) { var dx = p[0] - x, dy = p[1] - y; return dx * dx + dy * dy < 4.1 * rad * rad; })) break; }
      put[q[1]].push([x, y]); out[q[2]] = [x, y];
    });
    return out;
  }
  function stats() { return [0, 1, 2].map(function (k) { var a = D.filter(function (r) { return col(r) === k && val(r) != null; }).map(val); return { n: a.length, m: a.reduce(function (s, x) { return s + x; }, 0) / a.length, up: a.filter(function (x) { return x > 0; }).length }; }); }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), m = M[mk], L = w < 520 ? 42 : 46, cw = (w - L) / 3, rad = w < 520 ? 2.6 : 3.4; if (!w || !pos) return;
    cv.width = Math.round(w * r); cv.height = Math.round(h * r); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; g.textAlign = "right";
    function Y(v) { return 8 + (h - 16) * (m[2] - v) / (2 * m[2]); }
    m[3].forEach(function (v) { g.strokeStyle = v ? th.line : th.axis; g.lineWidth = v ? 1 : 1.5; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(w, Y(v)); g.stroke(); g.fillStyle = th.ink2; g.fillText((v < 0 ? "−" : v > 0 ? "+" : "") + Math.abs(v) + (mk === 1 ? "" : "%"), L - 5, Y(v)); });
    [1, 2].forEach(function (k) { g.strokeStyle = th.line; g.lineWidth = 1; g.beginPath(); g.moveTo(L + cw * k, 0); g.lineTo(L + cw * k, h); g.stroke(); });
    D.forEach(function (d, i) { var p = pos[i]; if (!p) return; var v = val(d); g.beginPath(); g.arc(p[0], p[1], i === hot ? rad + 2.4 : rad, 0, 7); g.fillStyle = v > 0 ? th.accent : th.dark ? "#a3a29a" : "#77756d"; g.globalAlpha = i === hot ? 1 : 0.78; g.fill(); }); g.globalAlpha = 1;
    stats().forEach(function (s, k) { var y = Y(s.m), x = L + cw * (k + 0.5); g.strokeStyle = th.surface; g.lineWidth = 6; g.beginPath(); g.moveTo(x - cw * 0.3, y); g.lineTo(x + cw * 0.3, y); g.stroke(); g.strokeStyle = th.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(x - cw * 0.3, y); g.lineTo(x + cw * 0.3, y); g.stroke(); });
    if (hot >= 0 && pos[hot]) { var t = day(D[hot][0]) + "  " + num(val(D[hot]), m[1]), tw = g.measureText(t).width + 16, tx = Math.max(L, Math.min(w - tw, pos[hot][0] - tw / 2)), ty = pos[hot][1] < 44 ? pos[hot][1] + 12 : pos[hot][1] - 38; g.fillStyle = th.ink; g.fillRect(tx, ty, tw, 26); g.fillStyle = th.page; g.textAlign = "left"; g.fillText(t, tx + 8, ty + 13); }
  }
  function show(first) {
    [P[0], P[1]].forEach(function (p, j) { [].forEach.call(p.querySelectorAll("button"), function (b, i) { b.setAttribute("aria-pressed", String(i === (j ? by : mk))); }); }); hot = -1;
    var s = stats(); sums.innerHTML = s.map(function (q, k) { return "<div><i>" + C[by][k] + "</i><b>" + num(q.m, M[mk][1]) + "</b>up on " + q.up + " of " + q.n + "</div>"; }).join(""); say.textContent = data.say[mk + "|" + by];
    cv.setAttribute("aria-label", M[mk][0] + " on Fed days: " + s.map(function (q, k) { return C[by][k] + " average " + num(q.m, M[mk][1]) + ", up on " + q.up + " of " + q.n; }).join("; "));
    var to = goal(), from = pos; cancelAnimationFrame(raf); if (first || api.still() || !from) { pos = to; paint(); return; }
    var t0 = 0; (function step(t) { if (!t) { raf = requestAnimationFrame(step); return; } if (!t0) t0 = t; var f = Math.min(1, (t - t0) / 520); f = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2; pos = to.map(function (p, i) { if (!p) return null; var q = from[i] || p; return [q[0] + (p[0] - q[0]) * f, q[1] + (p[1] - q[1]) * f]; }); paint(); if (f < 1) raf = requestAnimationFrame(step); })(0);
  }
  function near(e) { var b = pic.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, k = -1, q = 400; pos.forEach(function (p, i) { if (!p) return; var d = (p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y); if (d < q) { q = d; k = i; } }); if (k !== hot) { hot = k; paint(); } }
  pic.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") near(e); }); pic.addEventListener("click", near); pic.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse" && hot >= 0) { hot = -1; paint(); } });
  api.onTheme(function (t) { th = t; paint(); }); api.size(function () { pos = goal(); paint(); }); show(true);
});
