// Eight real cups with handle, drawn by lot from the breakout study (research/edition2/william-oneil/eye-build.js): four worked, four failed. The reader decides before the rest is shown.
TR.custom("william-oneil-eye", function (el, data, api) {
  var Q = /*DATA*/null, N = Q.length, k = 0, res = [], prog = 0, open = false, t0 = 0, run = false; // each: n name, d date, i index of the breakout bar, b bars [o,h,l,c,v] in tenths of a percent of the pivot, r 1/0, m move text
  el.innerHTML = '<div class="woe-top"><span class="woe-n"></span><span class="woe-pips">' + Q.map(function () { return "<i></i>"; }).join("") + '</span></div><div class="woe-pic"><canvas aria-hidden="true"></canvas></div><p class="woe-say" tabindex="-1" aria-live="polite"></p><div class="woe-btns"></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".woe-pic"), g = pic.firstChild.getContext("2d"), INK = "#131722", GOOD = "#1c4f9c", BAD = "#b0480f";
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), cv = g.canvas; if (!w) return; cv.width = Math.round(w * r); cv.height = Math.round(h * r); g.setTransform(r, 0, 0, r, 0, 0);
    var q = Q[k], c0 = 1 + q.b[q.i][3] / 1000, up20 = (c0 * 1.2 - 1) * 1000, dn8 = (c0 * 0.92 - 1) * 1000, n = q.b.length, i, last = open ? Math.min(n - 1, Math.round(q.i + (n - 1 - q.i) * prog)) : q.i, L = 6, R = w < 520 ? 44 : 54, vh = h * 0.15, T = 22, B = h - vh - 14, lo = 1e9, hi = -1e9, vm = 0;
    for (i = 0; i < n; i++) { if (i <= q.i || open) { lo = Math.min(lo, q.b[i][2]); hi = Math.max(hi, q.b[i][1]); } vm = Math.max(vm, i <= q.i || open ? q.b[i][4] : 0); } hi = Math.max(hi, up20 + 15); lo = Math.min(lo, dn8 - 15);
    var cw = (w - L - R) / n, X = function (i) { return L + (i + 0.5) * cw; }, Y = function (v) { return T + (hi - v) / (hi - lo) * (B - T); };
    g.clearRect(0, 0, w, h); g.fillStyle = "rgba(19,23,34,0.045)"; g.fillRect(X(q.i) + cw / 2, 0, w, h);
    g.font = '600 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; g.textAlign = "left"; g.lineWidth = 1.2;
    [[up20, "+20%", GOOD], [0, "pivot", INK], [dn8, "−8%", BAD]].forEach(function (z) { g.strokeStyle = z[2]; g.globalAlpha = 0.75; g.setLineDash(z[0] ? [5, 4] : []); g.beginPath(); g.moveTo(z[0] ? X(q.i) : L, Y(z[0])); g.lineTo(w - R + 2, Y(z[0])); g.stroke(); g.globalAlpha = 1; g.fillStyle = z[2]; g.fillText(z[1], w - R + 6, Y(z[0])); }); g.setLineDash([]);
    var bw = Math.max(1, Math.min(9, cw * 0.68));
    for (i = 0; i <= last; i++) { var b = q.b[i], x = X(i), up = b[3] >= b[0], y0 = Y(Math.max(b[0], b[3])), y1 = Y(Math.min(b[0], b[3])); g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.moveTo(x, Y(b[1])); g.lineTo(x, y0); g.moveTo(x, y1); g.lineTo(x, Y(b[2])); g.stroke(); g.fillStyle = up ? "#fff" : INK; g.fillRect(x - bw / 2, y0, bw, Math.max(1, y1 - y0)); if (bw > 2.2) g.strokeRect(x - bw / 2, y0, bw, Math.max(1, y1 - y0));
      var v = b[4] / vm * vh; g.fillStyle = i === q.i ? INK : "rgba(19,23,34,0.38)"; g.fillRect(x - bw / 2, h - 5 - v, bw, v); }
    if (!open) { g.fillStyle = "rgba(19,23,34,0.6)"; g.font = '600 ' + (w < 520 ? 26 : 34) + 'px "Segoe UI", system-ui, sans-serif'; g.textAlign = "center"; g.fillText("?", (X(q.i) + w - R) / 2, Y((up20 + dn8) / 2)); }
  }
  function btn(list) { var B = $(".woe-btns"); B.innerHTML = ""; list.forEach(function (z) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn" + (z[2] ? " main" : ""); b.textContent = z[0]; b.onclick = z[1]; B.appendChild(b); }); }
  function pips() { [].forEach.call(el.querySelectorAll(".woe-pips i"), function (p, i) { p.className = i < res.length ? (res[i] ? "y" : "n") : i === k ? "now" : ""; }); }
  function ask() { open = false; prog = 0; $(".woe-n").innerHTML = "Chart <b>" + (k + 1) + "</b> of " + N; $(".woe-say").innerHTML = (k ? "" : "The share has just closed above the pivot on heavy volume. ") + "Which line does it reach first?"; btn([["+20% first", function () { answer(1); }], ["−8% first", function () { answer(0); }]]); pips(); paint(); }
  function answer(a) { var q = Q[k], ok = a === q.r; res.push(ok ? 1 : 0); open = true; run = !api.still(); prog = run ? 0 : 1; t0 = api.t; $(".woe-say").innerHTML = "<b>" + (ok ? "Right. " : "Wrong. ") + "</b>" + q.n + ", " + q.d + ". " + q.m; pips(); paint(); btn([[k < N - 1 ? "Next chart" : "See the score", next, 1]]); }
  function next() { if (k < N - 1) { k++; ask(); return; } var s = res.reduce(function (a, b) { return a + b; }, 0); $(".woe-n").innerHTML = "Score: <b>" + s + " of " + N + "</b>"; $(".woe-say").innerHTML = "<b>" + s + " of 8.</b> " + data.end; btn([["Start again", function () { k = 0; res = []; ask(); }]]); }
  api.loop(function (t) { if (!run) return; prog = Math.min(1, (t - t0) / 2.4); paint(); if (prog >= 1) run = false; });
  api.size(paint); api.onTheme(paint); ask();
});
