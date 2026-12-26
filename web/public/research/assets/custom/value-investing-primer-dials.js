// What is one share worth? Three dials (growth, years, wanted return), three real cases. The formula is dials.js in research/edition2/value-investing-primer.
// data.cases: [[button, profit a share, price, growth, years, wanted, what came]]
TR.custom("value-investing-primer-dials", function (el, data, api) {
  var C = data.cases, k = 0, g = 10, n = 15, r = 9, tried = [], th = api.theme(), TAIL = 0.03;
  function parts(e, g, n, r) { var v = 0, c = e, d = 1, L = []; g /= 100; r /= 100; for (var i = 1; i <= 40; i++) { if (i <= n) { c *= 1 + g; } else c *= 1 + TAIL; d *= 1 + r; L.push([c, c / d]); if (i <= n) v += c / d; } var cn = e * Math.pow(1 + g, n); return { near: v, far: cn * (1 + TAIL) / (r - TAIL) / Math.pow(1 + r, n), L: L }; }
  function worth(e, g, n, r) { var p = parts(e, g, n, r); return p.near + p.far; }
  el.innerHTML = '<div class="vpd-tabs"></div><div class="vpd-out" aria-live="polite"><div><span>One share is worth</span><b></b></div><p></p></div><div class="vpd-sl"><label>Profit grows <b></b> a year<input type="range" min="0" max="20" step="0.5"></label><label>That lasts <b></b><input type="range" min="1" max="30" step="1"></label><label>The buyer wants <b></b> a year<input type="range" min="6" max="14" step="0.5"></label></div>' +
    '<div class="vpd-pic"><canvas aria-hidden="true"></canvas></div><div class="vpd-key"><span><i class="vpd-pale"></i>profit in that year</span><span><i></i>what it is worth today</span></div><div class="vpd-rule"><canvas aria-hidden="true"></canvas></div><div class="vpd-bar"><button class="ibtn" type="button">Find the growth that fits the price</button><button class="ibtn" type="button">Clear the marks</button></div><p class="vpd-came"></p>';
  var $ = function (q) { return el.querySelector(q); }, I = el.querySelectorAll(".vpd-sl input"), B = el.querySelectorAll(".vpd-sl b"), T = $(".vpd-tabs"), pic = $(".vpd-pic"), rule = $(".vpd-rule"), btn = el.querySelectorAll(".vpd-bar button");
  function usd(v) { return "$" + (v >= 100 ? Math.round(v).toLocaleString("en-US") : v.toFixed(v < 10 ? 2 : 0)); }
  function fit(box) { var cv = box.querySelector("canvas"), w = box.clientWidth, h = box.clientHeight, q = Math.min(2, window.devicePixelRatio || 1), c = cv.getContext("2d"); cv.width = w * q; cv.height = h * q; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); c.font = '500 13px "Segoe UI", system-ui, sans-serif'; c.textBaseline = "middle"; return [c, w, h]; }
  function paint() {
    var c = C[k], e = c[1], P = parts(e, g, n, r), f = fit(pic), x = f[0], w = f[1], h = f[2]; if (!w) return;
    var top = Math.max(e * 1.8, Math.max.apply(0, P.L.map(function (a) { return a[1]; })) * 1.5), bw = w / 40, base = h - 22, i;
    for (i = 0; i < 40; i++) { var H = Math.min(1, P.L[i][0] / top) * (base - 8), S = P.L[i][1] / top * (base - 8); var cut = P.L[i][0] > top, gr = x.createLinearGradient(0, base - H, 0, base - H + 70); gr.addColorStop(0, cut ? th.surface : th.accent); gr.addColorStop(1, th.accent); x.fillStyle = gr; x.globalAlpha = 0.18; x.fillRect(i * bw + 1, base - H, bw - 2, H); x.fillStyle = th.accent; x.globalAlpha = i < n ? 0.95 : 0.5; x.fillRect(i * bw + 1, base - S, bw - 2, S); }
    x.globalAlpha = 1; x.strokeStyle = th.axis; x.beginPath(); x.moveTo(0, base + 0.5); x.lineTo(w, base + 0.5); x.stroke(); x.fillStyle = th.ink2; x.textAlign = "left"; x.fillText("next year", 0, base + 13); x.textAlign = "center"; x.fillText("year 20", bw * 19.5, base + 13); x.textAlign = "right"; x.fillText("year 40", w, base + 13);
    if (n < 40) { x.strokeStyle = th.ink; x.setLineDash([3, 4]); x.globalAlpha = 0.6; x.beginPath(); x.moveTo(n * bw, 6); x.lineTo(n * bw, base); x.stroke(); x.setLineDash([]); x.globalAlpha = 1; x.fillStyle = th.ink; var right = n > 20; x.textAlign = right ? "right" : "left"; var lab = right ? "fast growth ends" : "from here 3% a year", lw = x.measureText(lab).width, lx = n * bw + (right ? -7 : 7); x.fillStyle = th.surface; x.globalAlpha = 0.85; x.fillRect(right ? lx - lw - 3 : lx - 3, 4, lw + 6, 19); x.globalAlpha = 1; x.fillStyle = th.ink; x.fillText(lab, lx, 14); }
    // the ruler: every answer so far
    f = fit(rule); x = f[0]; w = f[1]; var lo = c[2] / 8, hi = c[2] * 8, X = function (v) { return 8 + (w - 16) * Math.min(1, Math.max(0, Math.log(v / lo) / Math.log(hi / lo))); }, y = 44;
    x.strokeStyle = th.axis; x.lineWidth = 1; x.beginPath(); x.moveTo(8, y); x.lineTo(w - 8, y); x.stroke();
    var all = tried.map(function (a) { return a; }), now = P.near + P.far; if (all.length > 1) { var a0 = X(Math.min.apply(0, all)), a1 = X(Math.max.apply(0, all)); x.fillStyle = th.accent; x.globalAlpha = 0.14; x.fillRect(a0, y - 11, a1 - a0, 22); x.globalAlpha = 1; }
    x.fillStyle = th.accent; all.forEach(function (v) { x.globalAlpha = 0.55; x.fillRect(X(v) - 1, y - 11, 2, 22); }); x.globalAlpha = 1; x.beginPath(); x.arc(X(now), y, 7, 0, 7); x.fill(); x.strokeStyle = th.surface; x.lineWidth = 2; x.stroke();
    x.strokeStyle = th.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(X(c[2]), y - 20); x.lineTo(X(c[2]), y + 14); x.stroke(); x.fillStyle = th.ink; x.textAlign = "center"; x.fillText("the price, " + usd(c[2]), X(c[2]), 12); x.fillStyle = th.ink2; x.textAlign = "left"; x.fillText(usd(lo), 8, y + 28); x.textAlign = "right"; x.fillText(usd(hi), w - 8, y + 28);
    if (all.length > 1) { x.textAlign = "center"; x.fillStyle = th.ink2; x.fillText((w < 420 ? "so far " : "your answers so far: ") + usd(Math.min.apply(0, all)) + " to " + usd(Math.max.apply(0, all)), w / 2, y + 28); }
  }
  function say() {
    var c = C[k], P = parts(c[1], g, n, r), v = P.near + P.far, d = (c[2] / v - 1) * 100; I[0].value = g; I[1].value = n; I[2].value = r;
    B[0].textContent = (Math.round(g * 10) / 10) + "%"; B[1].textContent = n + (n === 1 ? " year" : " years"); B[2].textContent = r + "%"; $(".vpd-out b").textContent = usd(v);
    $(".vpd-out p").textContent = (Math.abs(d) < 1.5 ? "That is about the price of " + usd(c[2]) + "." : "The price of " + usd(c[2]) + " is " + (d >= 300 ? (c[2] / v).toFixed(1) + " times that." : Math.round(Math.abs(d)) + "% " + (d > 0 ? "higher." : "lower."))) + " " + Math.round(P.far / v * 100) + "% of the value lies after year " + n + ".";
  }
  function show() { say(); paint(); }
  function mark() { var c = C[k]; tried.push(worth(c[1], g, n, r)); if (tried.length > 60) tried.shift(); paint(); }
  function pick(i) { k = i; g = C[i][3]; n = C[i][4]; r = C[i][5]; tried = []; [].forEach.call(T.children, function (b, j) { b.setAttribute("aria-pressed", String(j === i)); }); $(".vpd-came").textContent = C[i][6]; tried.push(worth(C[i][1], g, n, r)); show(); }
  C.forEach(function (c, i) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = c[0]; b.onclick = function () { pick(i); }; T.appendChild(b); });
  [].forEach.call(I, function (q, i) { q.oninput = function () { if (i === 0) g = +q.value; else if (i === 1) n = +q.value; else r = +q.value; show(); }; q.onchange = mark; });
  btn[0].onclick = function () { var c = C[k], a = -20, b = 5000, i, m; for (i = 0; i < 70; i++) { m = (a + b) / 2; if (worth(c[1], m, n, r) < c[2]) a = m; else b = m; } g = Math.round(a * 10) / 10; show(); B[0].textContent = g + "%"; $(".vpd-out p").textContent = "At the price of " + usd(c[2]) + " a buyer who wants " + r + "% needs profit to grow " + g + "% a year for " + n + (n === 1 ? " year." : " years."); mark(); api.say($(".vpd-out p").textContent); };
  btn[1].onclick = function () { tried = [worth(C[k][1], g, n, r)]; paint(); };
  api.onTheme(function (t) { th = t; paint(); }); api.size(paint); pick(0);
});
