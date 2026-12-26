// Five free gauges on one board: when each was on, what the next month was like, and what it said at eight tops (research/edition2/global-macro-primer/board.js, pack.js).
// data: { p: [weekly S&P closes], y: [[index, year]], g: [{ name, rule, on: "0101…", vol: [on, off], p5: [on, off], ret: [on, off], falls: [text], say }], f: [[year, fall]] }
TR.custom("global-macro-primer-board", function (el, data, api) {
  var k = 0, th = api.theme(), P = data.p.map(function (v) { return Math.log(v); }), N = P.length, lo = Math.min.apply(null, P), hi = Math.max.apply(null, P);
  el.innerHTML = '<div class="gmb-pick" role="group" aria-label="Gauge"></div><p class="gmb-rule"></p><p class="gmb-stamp"></p><div class="gmb-pic"><canvas role="img"></canvas></div><div class="gmb-two"></div><div class="gmb-falls"><p class="gmb-h">The eight largest falls: was it on at the top, or how far down did it come on?</p><div class="gmb-tops"></div></div><p class="gmb-say" aria-live="polite"></p>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".gmb-pic"), cv = $("canvas"), g = cv.getContext("2d");
  data.g.forEach(function (q, i) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = q.name; b.onclick = function () { k = i; show(); }; $(".gmb-pick").appendChild(b); });
  function pair(t, a, mx, f) { return '<div><p class="gmb-h">' + t + "</p>" + ["on", "off"].map(function (n, i) { return '<p class="gmb-line' + (i ? "" : " gmb-lit") + '"><span>' + n + '</span><i style="width:' + Math.max(1, 100 * Math.max(0, a[i]) / mx).toFixed(0) + '%"></i><b>' + f(a[i]) + "</b></p>"; }).join("") + "</div>"; }
  function show() {
    var q = data.g[k]; [].forEach.call(el.querySelectorAll(".gmb-pick button"), function (b, i) { b.setAttribute("aria-pressed", String(i === k)); });
    $(".gmb-rule").textContent = q.rule; $(".gmb-stamp").innerHTML = "<b>History, not a live signal.</b> " + q.end;
    $(".gmb-two").innerHTML = pair("Chance of a 5% fall within a month", q.p5, 40, function (v) { return v + "%"; }) + pair("Swings over that month, as a yearly rate", q.vol, 32, function (v) { return v.toFixed(1) + "%"; }) + pair("Average gain over that month", q.ret, 2.4, function (v) { return "+" + v.toFixed(1) + "%"; });
    $(".gmb-tops").innerHTML = q.falls.map(function (s, i) { return '<div class="' + (s === "on" ? "gmb-yes" : "") + '"><b>' + data.f[i][0] + "</b><span>" + s + "</span></div>"; }).join("");
    $(".gmb-say").textContent = q.say; cv.setAttribute("aria-label", "S&P 500 since 1990 with the weeks shaded in which this was true: " + q.rule); paint();
  }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), on = data.g[k].on, i, j; if (!w) return; cv.width = Math.round(w * r); cv.height = Math.round(h * r); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var L = 4, R = w < 520 ? 44 : 52, T = 8, B = 24, X = function (n) { return L + (w - L - R) * n / (N - 1); }, Y = function (v) { return T + (h - T - B) * (hi - v) / (hi - lo); };
    g.fillStyle = th.accent; g.globalAlpha = th.dark ? 0.34 : 0.24; for (i = 0; i < N; i++) if (on[i] === "1") { j = i; while (on[j + 1] === "1") j++; g.fillRect(X(i), T, Math.max(1, X(j + 1) - X(i)), h - T - B); i = j; } g.globalAlpha = 1;
    for (i = 0; i < N; i++) if (on[i] === "x") { j = i; while (on[j + 1] === "x") j++; g.save(); g.beginPath(); g.rect(X(i), T, Math.max(3, X(Math.min(N - 1, j + 1)) - X(i)), h - T - B); g.clip(); g.strokeStyle = th.ink2; g.lineWidth = 1; g.beginPath(); for (var z = X(i) - h; z < X(j) + 12; z += 5) { g.moveTo(z, h); g.lineTo(z + h, 0); } g.stroke(); g.restore(); i = j; }
    g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; [500, 1000, 2000, 4000, 7000].forEach(function (v) { var y = Y(Math.log(v)); g.strokeStyle = th.line; g.lineWidth = 1; g.beginPath(); g.moveTo(L, y); g.lineTo(w - R, y); g.stroke(); g.fillStyle = th.ink2; g.textAlign = "left"; g.fillText(v.toLocaleString("en-US"), w - R + 7, y); });
    g.textAlign = "center"; data.y.forEach(function (y) { if (w < 520 && y[1] % 10) return; g.fillText(y[1], Math.max(18, X(y[0])), h - 9); });
    g.strokeStyle = th.ink; g.lineWidth = 1.7; g.lineJoin = "round"; g.beginPath(); for (i = 0; i < N; i++) g[i ? "lineTo" : "moveTo"](X(i), Y(P[i])); g.stroke();
  }
  api.onTheme(function (t) { th = t; paint(); }); api.size(paint); show();
});
