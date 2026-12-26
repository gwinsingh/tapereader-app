// Growth of an account against the share risked on each trade, for a method that pays 2.5 to 1. Grey hill: the win rate the trader believes (40%). Coloured hill: the
// true one. Exact arithmetic, g = w·ln(1 + 2.5f) + (1 − w)·ln(1 − f); checked against research/edition2/ed-thorp/sizing.js.
TR.custom("ed-thorp-hump", function (el, data, api) {
  var W = 0.35, F = 0.16, b = 2.5, th = api.theme(), pic, D = document;
  function G(w, f) { return w * Math.log(1 + b * f) + (1 - w) * Math.log(1 - f); } function pct(w, f) { return (Math.exp(G(w, f)) - 1) * 100; } function kelly(w) { return Math.max(0, w - (1 - w) / b); }
  el.classList.add("edt-mod");
  el.innerHTML = '<div class="edt-top"><div class="edt-n edt-hot"><b></b><span>what $10,000 becomes in 100 trades, middle case</span></div><div class="edt-n"><b></b><span>the same, if the log were right</span></div><div class="edt-n"><b></b><span>Kelly size for the true win rate</span></div></div><div class="edt-pic"></div>' +
    '<div class="edt-dials"><label class="islide"><span>True win rate (the log says 40%)</span><output></output><input type="range" min="28" max="42" step="1"></label><label class="islide"><span>Share of the account risked on a trade</span><output></output><input type="range" min="0.5" max="40" step="0.5"></label></div>' +
    '<div class="edt-btn"><button type="button" class="ibtn">Risk 1%</button><button type="button" class="ibtn">Half Kelly, 8%</button><button type="button" class="ibtn">Kelly, 16%</button><button type="button" class="ibtn">Twice Kelly, 32%</button></div><p class="edt-say" aria-live="polite"></p>';
  var N = el.querySelectorAll(".edt-n b"), O = el.querySelectorAll("output"), I = el.querySelectorAll("input"), Bn = el.querySelectorAll(".ibtn"), SZ = [0.01, 0.08, 0.16, 0.32], say = el.querySelector(".edt-say"), box = el.querySelector(".edt-pic"), cv = D.createElement("canvas"); cv.setAttribute("aria-hidden", "true"); box.appendChild(cv); var g = cv.getContext("2d");
  function usd(v) { return v < 1 ? "under $1" : "$" + (v >= 1000 ? Math.round(v / 100) * 100 : v >= 100 ? Math.round(v / 10) * 10 : Math.round(v)).toLocaleString("en-US"); }
  function draw() {
    var w = box.clientWidth, h = box.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var x0 = 44, x1 = w - 10, y0 = 14, y1 = h - 28, T = 4, L = -3; function X(f) { return x0 + (x1 - x0) * f / 0.4; } function Y(v) { return y0 + (y1 - y0) * (T - Math.max(L, v)) / (T - L); } pic = { x0: x0, x1: x1 };
    g.font = "500 13.5px 'Segoe UI', system-ui, sans-serif"; g.textBaseline = "middle"; g.lineWidth = 1; g.textAlign = "right";
    [-2, 0, 2, 4].forEach(function (v) { g.strokeStyle = v ? th.line : th.ink2; g.beginPath(); g.moveTo(x0, Y(v)); g.lineTo(x1, Y(v)); g.stroke(); g.fillStyle = th.ink2; g.fillText((v < 0 ? "−" : v > 0 ? "+" : "") + Math.abs(v) + "%", x0 - 7, Y(v)); });
    g.textAlign = "center"; [0, 0.1, 0.2, 0.3, 0.4].forEach(function (f) { g.fillText(Math.round(f * 100) + "%", Math.min(X(f), x1 - 10), h - 11); });
    function hill(w0, fill, line, lw, a) { g.beginPath(); var f, on = true; for (f = 0; f <= 0.4001; f += 0.004) { var v = pct(w0, f); g[f ? "lineTo" : "moveTo"](X(f), Y(v)); if (v < L) break; } g.strokeStyle = line; g.lineWidth = lw; g.stroke(); if (fill) { g.beginPath(); g.moveTo(X(0), Y(0)); for (f = 0; f <= 0.4001; f += 0.004) { v = pct(w0, f); if (f > 0 && v < 0) break; g.lineTo(X(f), Y(v)); } g.lineTo(X(Math.min(f, 0.4)), Y(0)); g.closePath(); g.globalAlpha = a; g.fillStyle = fill; g.fill(); g.globalAlpha = 1; } }
    hill(0.4, null, th.muted, 2, 0); hill(W, th.accent, th.accent, 3, 0.13);
    var a = Y(pct(0.4, F)), c = Y(pct(W, F)); g.strokeStyle = th.ink2; g.setLineDash([3, 4]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(X(F), y0); g.lineTo(X(F), y1); g.stroke(); g.setLineDash([]);
    g.fillStyle = th.surface; g.strokeStyle = th.muted; g.lineWidth = 2; g.beginPath(); g.arc(X(F), a, 5, 0, 7); g.fill(); g.stroke(); g.fillStyle = th.accent; g.strokeStyle = th.surface; g.beginPath(); g.arc(X(F), c, 8, 0, 7); g.fill(); g.stroke();
    g.textAlign = "left"; g.fillStyle = th.ink2; var gx = X(0.20); if (Math.abs(W - 0.4) > 0.015) g.fillText("the log: 40%", gx + 8, Y(pct(0.4, 0.2)) - 13); 
  }
  function show() {
    var t = pct(W, F), k = kelly(W), v = 10000 * Math.exp(100 * G(W, F)); N[0].textContent = usd(v); N[1].textContent = usd(10000 * Math.exp(100 * G(0.4, F))); N[2].textContent = k > 0.0005 ? (k * 100).toFixed(1).replace(".0", "") + "%" : "No bet";
    O[0].textContent = Math.round(W * 100) + "%"; O[1].textContent = (F * 100).toFixed(1).replace(".0", "") + "%"; I[0].value = Math.round(W * 100); I[1].value = F * 100; SZ.forEach(function (s, i) { Bn[i].setAttribute("aria-pressed", String(Math.abs(s - F) < 1e-6)); });
    say.textContent = k <= 0.0005 ? "At this win rate the method has no edge. Every size loses in the long run; a small one loses slowly enough to find out." : F > 2 * k && t < 0 ? "The method still has an edge, and the account shrinks. The bet is more than twice the size this edge can carry." : F > k * 1.02 ? "Too large for this edge: a smaller bet would grow faster and fall less." : F < 0.3 * k ? "Far below the top of the hill. The growth is slow, and the win rate can be badly wrong before it turns to loss." : F < 0.8 * k ? "On the safe side of the hill: most of the growth, smaller falls." : "At the top of the hill, with nothing left for error.";
    draw();
  }
  I[0].oninput = function () { W = this.value / 100; show(); }; I[1].oninput = function () { F = this.value / 100; show(); }; SZ.forEach(function (s, i) { Bn[i].onclick = function () { F = s; show(); }; });
  function at(x) { F = Math.max(0.005, Math.min(0.4, Math.round((x - pic.x0) / (pic.x1 - pic.x0) * 80) / 200)); show(); } api.drag(box, { start: at, move: at }); api.onTheme(function (t) { th = t; draw(); }); api.size(draw); show();
});
