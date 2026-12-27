// The credit hedge of March 2020 as a position: choose where the price of insurance goes and how long it takes. Arithmetic: research/edition2/bill-ackman/bet.js
TR.custom("bill-ackman-bet", function (el, data, api) {
  var T = 4.8, R = 0.01, S0 = 50, WK = [1, 2, 2.5, 4, 8, 13, 26, 39, 52, 78, 104, 156, 208, 249], s = 140, wi = 2, th = api.theme(), W = 0, H = 0, shown = null;
  function A(x, t) { var k = R + x / 1e4 / 0.6; return (1 - Math.exp(-k * Math.max(0, t))) / k; }
  function unit(x, w) { return (x - S0) / 1e4 * A(x, T - w / 52) - S0 / 1e4 * w / 52; }
  var N = 2.75e9 / (90 / 1e4 * A(140, T - 2.5 / 52)); function pl(x, w) { return N * unit(x, w); }
  var P = [["12 March 2020", 140, 2], ["Nothing happens", 50, 3], ["The fear fades", 40, 3], ["A year of waiting", 50, 8], ["Five years, no crisis", 50, 13]];
  function when(w) { return w === 2.5 ? "17 days" : w < 9 ? w + (w === 1 ? " week" : " weeks") : w < 52 ? Math.round(w / 4.345) + " months" : w === 249 ? "to the end, 4.8 years" : w === 78 ? "18 months" : w / 52 + (w === 52 ? " year" : " years"); }
  function money(v) { var a = Math.abs(v); return (v < 0 ? "−$" : "+$") + (a >= 9.95e8 ? (a / 1e9).toFixed(2).replace(/0$/, "") + " billion" : Math.round(a / 1e6) + " million"); }
  var body = el.querySelector(".fbody") || el, box = document.createElement("div"); box.className = "bab";
  box.innerHTML = '<div class="bab-pre" role="group" aria-label="Examples">' + P.map(function (p, i) { return '<button type="button" data-i="' + i + '">' + p[0] + "</button>"; }).join("") + "</div>" +
    '<div class="bab-out" aria-live="polite"><b></b><span></span></div><div class="bab-plot"><canvas></canvas></div>' +
    '<label><span>Yearly price of insurance goes from 0.50% to <b class="bab-s"></b></span><input type="range" min="30" max="200" step="1" class="bab-r1"></label>' +
    '<label><span>Time that passes: <b class="bab-w"></b></span><input type="range" min="0" max="' + (WK.length - 1) + '" step="1" class="bab-r2"></label>';
  body.appendChild(box); var q = function (x) { return box.querySelector(x); }, cv = q("canvas"), g = cv.getContext("2d"), plot = q(".bab-plot"), r1 = q(".bab-r1"), r2 = q(".bab-r2");
  function X(v) { return 46 + (W - 58) * (v - 30) / 170; } function Y(v) { return 14 + (H - 42) * (1 - (v + 2.3e9) / 6.9e9); }
  function draw() {
    if (!W) return; var w = WK[wi], v = pl(s, w), i; g.clearRect(0, 0, W, H); g.font = '500 12px "Segoe UI", system-ui, sans-serif'; g.lineJoin = "round";
    g.strokeStyle = th.line; g.lineWidth = 1; [-2e9, 2e9, 4e9].forEach(function (k) { g.beginPath(); g.moveTo(46, Y(k)); g.lineTo(W - 12, Y(k)); g.stroke(); g.fillStyle = th.muted; g.textAlign = "right"; g.fillText((k < 0 ? "−$" : "+$") + Math.abs(k / 1e9) + "bn", 42, Y(k) + 4); });
    function area(sign, col) { g.beginPath(); g.moveTo(X(30), Y(0)); for (i = 30; i <= 200; i += 2) g.lineTo(X(i), Y(sign * Math.max(0, sign * pl(i, w)))); g.lineTo(X(200), Y(0)); g.closePath(); g.fillStyle = col; g.globalAlpha = 0.16; g.fill(); g.globalAlpha = 1; }
    area(1, th.accent); area(-1, th.neg); g.strokeStyle = th.axis; g.beginPath(); g.moveTo(46, Y(0)); g.lineTo(W - 12, Y(0)); g.stroke();
    g.strokeStyle = th.ink; g.lineWidth = 2; g.beginPath(); for (i = 30; i <= 200; i += 2) g[i > 30 ? "lineTo" : "moveTo"](X(i), Y(pl(i, w))); g.stroke();
    g.setLineDash([3, 3]); g.lineWidth = 1; g.strokeStyle = th.ink2; g.beginPath(); g.moveTo(X(50), 14); g.lineTo(X(50), H - 28); g.stroke(); g.setLineDash([]); g.fillStyle = th.ink2; g.textAlign = "left"; g.fillText(W < 480 ? "bought" : "bought here", X(50) + 5, 22);
    g.lineWidth = Math.max(7, 0); g.strokeStyle = v < 0 ? th.neg : th.accent; g.beginPath(); g.moveTo(X(s), Y(0)); g.lineTo(X(s), Y(v)); g.stroke(); g.fillStyle = v < 0 ? th.neg : th.accent; g.beginPath(); g.arc(X(s), Y(v), 7, 0, 7); g.fill();
    g.fillStyle = th.ink2; g.textAlign = "center"; [50, 100, 150, 200].forEach(function (k) { g.fillText((k / 100).toFixed(1) + "%", Math.min(X(k), W - 20), H - 8); });
  }
  function put() {
    var w = WK[wi], v = pl(s, w), x = Math.abs(v) / 27e6; r1.value = s; r2.value = wi; q(".bab-s").textContent = (s / 100).toFixed(2) + "%"; q(".bab-w").textContent = when(w); q(".bab-out b").textContent = money(v); q(".bab-out").classList.toggle("bab-neg", v < 0);
    q(".bab-out span").textContent = Math.abs(v) < 5e6 ? "About level." : Math.round(Math.abs(v) / 1e6) === 27 && v < 0 ? "Four weeks of insurance: about the $27 million he reported." : v > 0 ? "A gain of " + Math.round(v / 66e6) + "% of the firm’s money." : "A loss of " + (x < 1.5 ? "about the $27 million he paid" : (x < 10 ? x.toFixed(1).replace(/\.0$/, "") : Math.round(x)) + " times the $27 million he paid") + ", or " + (v / -66e6).toFixed(1).replace(/\.0$/, "") + "% of the firm’s money.";
    box.querySelectorAll("[data-i]").forEach(function (b) { var p = P[+b.getAttribute("data-i")]; b.setAttribute("aria-pressed", p[1] === s && p[2] === wi ? "true" : "false"); }); draw();
  }
  function glide(ts, tw) { wi = tw; if (api.still()) { s = ts; put(); return; } var a = s, t0 = performance.now(); (function f(now) { var k = Math.min(1, Math.max(0, (now - t0) / 450)); s = Math.round(a + (ts - a) * (1 - Math.pow(1 - k, 3))); put(); if (k < 1) requestAnimationFrame(f); })(t0); }
  box.addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) { var p = P[+b.getAttribute("data-i")]; glide(p[1], p[2]); } });
  r1.addEventListener("input", function () { s = +r1.value; put(); }); r2.addEventListener("input", function () { wi = +r2.value; put(); });
  api.onTheme(function (t) { th = t; draw(); }); new ResizeObserver(function () { var w = plot.clientWidth, h = plot.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!w) return; W = w; H = h; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); draw(); }).observe(plot);
  put();
});
