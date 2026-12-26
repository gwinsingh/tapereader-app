// Every month since 1881: the starting CAPE of US shares and the return a year, after inflation, over the next 1 to 20 years. Built by research/edition2/value-investing-primer/pack.js from Shiller's file of December 2026.
TR.custom("value-investing-primer-horizon", function (el, data, api) {
  var C = [/*CAPE*/], L = [/*TR*/]; // CAPE x 10; log of the real total return index x 1000
  var N = C.length, Y0 = 1881, NEW = (1990 - Y0) * 12, h = 1, sel = (1996 - Y0) * 12 + 11, th = api.theme(), LO = 4.5, HI = 48, TOP = 45, BOT = -40, geo, shown = 1, raf = 0;
  el.innerHTML = '<div class="vph-top" aria-live="polite"><b></b><span></span></div><label class="vph-sl">Money left in for <b></b><input type="range" min="1" max="20" step="1" value="1"></label><div class="vph-pic"><canvas aria-hidden="true"></canvas></div><div class="vph-key"><span><i class="vph-old"></i>started 1881 to 1989</span><span><i></i>started since 1990</span></div><div class="vph-pre"></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".vph-pic"), cv = $("canvas"), g = cv.getContext("2d"), inp = $("input");
  function ret(i, k) { return i + 12 * k < N ? (Math.exp((L[i + 12 * k] - L[i]) / 1000 / k) - 1) * 100 : null; }
  function mid(i, k) { var a = Math.floor(k), f = k - a, x = ret(i, Math.max(1, a)), y = f ? ret(i, a + 1) : x; return y == null ? (f > 0.5 ? null : x) : x == null ? null : x + (y - x) * f; }
  function date(i) { return ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][i % 12] + " " + (Y0 + Math.floor(i / 12)); }
  function pc(v) { return (v < 0 ? "−" : "+") + Math.abs(v).toFixed(1) + "%"; }
  function fitR2() { var n = 0, a = 0, b = 0, i, v, x; for (i = 0; i + 12 * h < N; i++) { a += Math.log(C[i]); b += ret(i, h); n++; } a /= n; b /= n; var s = 0, p = 0, q = 0; for (i = 0; i + 12 * h < N; i++) { x = Math.log(C[i]) - a; v = ret(i, h) - b; s += x * v; p += x * x; q += v * v; } return { r2: s * s / p / q, m: s / p, a: a, b: b, n: n }; }
  var F;
  function paint() {
    var w = pic.clientWidth, H = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), l = 44, bt = 40, i, v; if (!w) return; var z = Math.min(1, (shown - 1) / 9), z2 = Math.max(0, (shown - 10) / 10); TOP = 45 - 21 * z - 5 * z2; BOT = -40 + 29 * z + 6 * z2; cv.width = w * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, H);
    var X = function (c) { return l + (w - l - 10) * Math.log(c / LO) / Math.log(HI / LO); }, Y = function (u) { return 8 + (H - bt - 8) * (TOP - Math.max(BOT, Math.min(TOP, u))) / (TOP - BOT); }; geo = { X: X, Y: Y };
    g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle";
    (shown > 5 ? [20, 10, 0, -10] : [40, 20, 0, -20, -40]).forEach(function (u) { if (u > TOP || u < BOT) return; g.strokeStyle = u ? th.line : th.axis; g.lineWidth = u ? 1 : 1.5; g.beginPath(); g.moveTo(l, Y(u)); g.lineTo(w, Y(u)); g.stroke(); g.fillStyle = th.ink2; g.textAlign = "right"; g.fillText((u < 0 ? "−" + -u : u) + "%", l - 7, Y(u)); });
    g.textAlign = "center"; [5, 10, 15, 20, 30, 40].forEach(function (u) { g.fillText(u, X(u), H - bt + 14); }); g.fillText(w < 520 ? "CAPE at the start" : "Price at the start, as CAPE (price ÷ ten-year average profit)", l + (w - l) / 2, H - 8);
    for (i = 0; i < N; i++) { v = mid(i, shown); if (v == null) continue; g.fillStyle = i < NEW ? th.muted : th.accent; g.globalAlpha = i < NEW ? 0.3 : 0.6; g.beginPath(); g.arc(X(C[i] / 10), Y(v), w < 520 ? 2 : 2.5, 0, 7); g.fill(); }
    g.globalAlpha = 1; var now = C[N - 1] / 10; g.strokeStyle = th.ink; g.lineWidth = 1.5; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(now), 26); g.lineTo(X(now), H - bt); g.stroke(); g.setLineDash([]); g.fillStyle = th.ink; g.textAlign = "right"; g.fillText("December 2026: " + now.toFixed(0), Math.min(w - 2, X(now) + 26), 15);
    v = mid(sel, shown); if (v != null) { g.beginPath(); g.arc(X(C[sel] / 10), Y(v), 8, 0, 7); g.strokeStyle = th.surface; g.lineWidth = 5; g.stroke(); g.strokeStyle = th.ink; g.lineWidth = 2.5; g.stroke(); }
  }
  function say() {
    F = fitR2(); var v = ret(sel, h), p = Math.round(F.r2 * 100), yr = h === 1 ? "1 year" : h + " years"; inp.value = h; $(".vph-sl b").textContent = yr;
    $(".vph-top b").textContent = "After " + yr + " the starting price explains " + p + "% of the differences";
    $(".vph-top span").textContent = "Circled: " + date(sel) + ", CAPE " + (C[sel] / 10).toFixed(1) + ". " + (v == null ? "Those " + yr + " are not over yet." : "The next " + yr.replace("1 year", "year") + " returned " + pc(v) + (h > 1 ? " a year" : "") + " after inflation.") + " There have been " + (h < 4 ? "" : "only ") + "about " + (F.n / 12 / h).toFixed(0) + " separate spans of this length.";
    [].forEach.call($(".vph-pre").children, function (b) { b.setAttribute("aria-pressed", String(+b.dataset.i === sel)); });
  }
  function go() { cancelAnimationFrame(raf); say(); if (api.still()) { shown = h; return paint(); } (function step() { var d = h - shown; if (Math.abs(d) < 0.02) { shown = h; paint(); return; } shown += d * 0.22; paint(); raf = requestAnimationFrame(step); })(); }
  (data.presets || []).forEach(function (q) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = q[0]; b.dataset.i = (q[1] - Y0) * 12 + q[2] - 1; b.onclick = function () { sel = +b.dataset.i; say(); paint(); }; $(".vph-pre").appendChild(b); });
  inp.oninput = function () { h = +inp.value; go(); };
  function pick(x, y) { var best = 1e9, k = sel, i, v, d; for (i = 0; i < N; i++) { v = ret(i, h); if (v == null) continue; d = Math.pow(geo.X(C[i] / 10) - x, 2) + Math.pow(geo.Y(v) - y, 2); if (d < best) { best = d; k = i; } } sel = k; say(); paint(); }
  api.drag(pic, { start: pick, move: pick, end: function (x, y, e, tap) { if (tap) pick(x, y); } });
  api.onTheme(function (t) { th = t; paint(); }); api.size(paint); say();
});
