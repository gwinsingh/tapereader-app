// One dial: the distance of the stop. Below it, the results of every first-hour breakout on the S&P 500 fund, sorted from worst to best (research/edition2/linda-raschke/intraday.js, figures.js).
// data: { sets: [{ name, t: [[worst point after entry, result at 15:59] in 1/100 %] }], cost, stops: [..in 1/100 %], presets: [[label, set, stop]] }
TR.custom("linda-raschke-dial", function (el, data, api) {
  var S = data.stops, set = 0, si = data.start, th = api.theme(), cur = null, tgt = null, raf = 0;
  el.innerHTML = '<div class="lrd-top"><div class="lrd-big"><b class="lrd-w"></b><span>of trades win</span></div><div class="lrd-big"><b class="lrd-a"></b><span>average trade, after costs</span></div><div class="lrd-big"><b class="lrd-r"></b><span>longest losing run</span></div></div>' +
    '<div class="lrd-pic"><canvas aria-hidden="true"></canvas></div><label class="lrd-sl"><span>Stop: <b class="lrd-s"></b></span><input type="range" min="0" max="' + (S.length - 1) + '" step="1"></label><p class="lrd-say" aria-live="polite"></p><div class="lrd-pre"></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".lrd-pic"), cv = $("canvas"), g = cv.getContext("2d"), sl = $("input");
  function pc(v, d) { return (v < 0 ? "−" : "") + Math.abs(v).toFixed(d == null ? 2 : d) + "%"; }
  function calc() { var s = S[si], v = data.sets[set].t.map(function (q) { return (s && q[0] >= s ? -s : q[1]) - data.cost; }), run = 0, mx = 0, w = 0, sw = 0, sl2 = 0, st = 0; v.forEach(function (x, i) { if (x > 0) { w++; sw += x; run = 0; } else { sl2 += x; run++; mx = Math.max(mx, run); } if (s && data.sets[set].t[i][0] >= s) st++; }); return { v: v.slice().sort(function (a, b) { return a - b; }), n: v.length, w: w, aw: sw / w / 100, al: sl2 / (v.length - w) / 100, a: (sw + sl2) / v.length / 100, run: mx, st: st }; }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!w || !cur) return; cv.width = Math.round(w * r); cv.height = Math.round(h * r); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var top = 250, bot = -250, L = 46, R = 6, T = 8, B = 8, Y = function (v) { return T + (h - T - B) * (top - Math.max(bot, Math.min(top, v))) / (top - bot); }, n = cur.length, cw = (w - L - R) / n, i;
    g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; g.textAlign = "right"; [200, 100, 0, -100, -200].forEach(function (v) { g.strokeStyle = v ? th.line : th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(w - R, Y(v)); g.stroke(); g.fillStyle = th.ink2; g.fillText((v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v / 100) + "%", L - 7, Y(v)); });
    [1, -1].forEach(function (sg) { var z = Y(0); g.fillStyle = sg > 0 ? th.accent : th.dark ? "#8a8982" : "#9a9890"; g.beginPath(); g.moveTo(L, z); for (i = 0; i < n; i++) { var y = cur[i] * sg > 0 ? Y(cur[i]) : z; g.lineTo(L + i * cw, y); g.lineTo(L + (i + 1) * cw, y); } g.lineTo(w - R, z); g.closePath(); g.fill(); });
    g.textAlign = "left"; g.fillStyle = th.ink2; g.fillText("916 trades side by side, worst to best", L + 6, T + 10);
  }
  function show(first) {
    var c = calc(); tgt = c.v; $(".lrd-w").textContent = Math.round(100 * c.w / c.n) + "%"; $(".lrd-a").textContent = pc(c.a); $(".lrd-r").textContent = c.run; $(".lrd-s").textContent = S[si] ? pc(S[si] / 100) + " from the entry" : "none, held to the close"; sl.value = si; sl.setAttribute("aria-valuetext", $(".lrd-s").textContent);
    $(".lrd-say").textContent = (S[si] ? "The stop closes " + c.st + " of " + c.n + " trades. " : "") + "An average win of " + pc(c.aw) + " pays for average losses of " + pc(-c.al) + ".";
    [].forEach.call(el.querySelectorAll(".lrd-pre button"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.k === set && +b.dataset.s === S[si])); });
    if (first || api.reduced || !cur || cur.length !== tgt.length) { cur = tgt.slice(); paint(); return; }
    cancelAnimationFrame(raf); var from = cur.slice(), t0 = 0; (function step(t) { if (!t) { raf = requestAnimationFrame(step); return; } if (!t0) t0 = t; var f = Math.min(1, (t - t0) / 260); f = f * (2 - f); for (var i = 0; i < tgt.length; i++) cur[i] = from[i] + (tgt[i] - from[i]) * f; paint(); if (f < 1) raf = requestAnimationFrame(step); })(0);
  }
  data.presets.forEach(function (p) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = p[0]; b.dataset.k = p[1]; b.dataset.s = p[2]; b.onclick = function () { set = p[1]; si = S.indexOf(p[2]); show(); }; $(".lrd-pre").appendChild(b); });
  sl.oninput = function () { si = +sl.value; show(); }; api.onTheme(function (t) { th = t; paint(); }); api.size(paint); show(true);
});
