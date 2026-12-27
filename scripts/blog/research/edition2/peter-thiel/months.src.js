// Every month-end buyer of Palantir from September 2020 to November 2026: what $1,000 had become by 24 December 2026, and the worst it had looked on the way.
// Built by research/edition2/peter-thiel/pack.js from months.src.js: edit the source, not this file. Row: month, close, multiple, multiple of the Nasdaq-100 fund, lowest later close / price paid.
TR.custom("peter-thiel-months", function (el, data, api) {
  var D = /*PLTR*/null, th = api.theme(), i = data.start || 4, N = D.length, F = '"Segoe UI", system-ui, sans-serif', M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  el.innerHTML = '<div class="ptm-read" aria-live="polite"></div><div class="ptm-pic"><canvas aria-hidden="true"></canvas></div><input type="range" min="0" max="' + (N - 1) + '" step="1" aria-label="Month of purchase"><div class="ptm-set">' + data.pick.map(function (p) { return '<button type="button" class="ibtn" data-m="' + p[1] + '">' + p[0] + "</button>"; }).join("") + "</div>";
  var $ = function (q) { return el.querySelector(q); }, pic = $(".ptm-pic"), cv = $("canvas"), g = cv.getContext("2d"), inp = $("input");
  function usd(v) { return "$" + Math.round(v * 1000).toString().replace(/\B(?=(\d{3})+$)/g, ","); }
  function geo() { var w = pic.clientWidth, s = w < 520; return { w: w, h: pic.clientHeight, x0: s ? 56 : 62, x1: w - 6, s: s }; }
  function paint() {
    var G = geo(), w = G.w, h = G.h, r = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var y0 = 10, y1 = h - 24, lo = Math.log(0.15), hi = Math.log(36), bw = (G.x1 - G.x0) / N, X = function (k) { return G.x0 + bw * k; }, Y = function (v) { return y1 - (y1 - y0) * (Math.log(v) - lo) / (hi - lo); };
    g.font = "500 " + (G.s ? 12.5 : 13.5) + "px " + F; g.textBaseline = "middle"; g.textAlign = "right"; [[0.25, "$250"], [1, "$1,000"], [4, "$4,000"], [16, "$16,000"]].forEach(function (q) { g.strokeStyle = q[0] === 1 ? th.ink2 : th.line; g.lineWidth = 1; g.beginPath(); g.moveTo(G.x0, Y(q[0])); g.lineTo(G.x1, Y(q[0])); g.stroke(); g.fillStyle = q[0] === 1 ? th.ink : th.muted; g.fillText(q[1], G.x0 - 6, Y(q[0])); });
    D.forEach(function (q, k) { var on = k === i, p = Math.max(0.8, bw * 0.16); g.globalAlpha = on ? 1 : 0.55; g.fillStyle = th.accent; g.fillRect(X(k) + p, Y(Math.max(1, q[2])), bw - 2 * p, Y(1) - Y(Math.max(1, q[2]))); g.fillStyle = on ? th.ink : th.muted; g.fillRect(X(k) + p, Y(1), bw - 2 * p, Y(Math.min(1, q[4])) - Y(1)); });
    g.globalAlpha = 1; g.fillStyle = th.muted; g.textBaseline = "alphabetic"; g.textAlign = "left"; D.forEach(function (q, k) { if (/-01$/.test(q[0]) && (!G.s || +q[0].slice(2, 4) % 2)) g.fillText(q[0].slice(0, 4), X(k), h - 5); });
  }
  function show() { var q = D[i], f = Math.round(100 * (1 - q[4])); $(".ptm-read").innerHTML = "<span>Bought at the end of " + M[+q[0].slice(5) - 1] + " " + q[0].slice(0, 4) + ", at $" + q[1].toFixed(2) + "</span><b>" + usd(q[2]) + "</b><em>" + (f >= 1 ? "On its worst day it had shown <strong>" + usd(q[4]) + "</strong>, " + f + "% down." : "It never closed below the price paid.") + " The Nasdaq-100 fund: " + usd(q[3]) + ".</em>"; inp.value = i; inp.setAttribute("aria-valuetext", M[+q[0].slice(5) - 1] + " " + q[0].slice(0, 4)); [].forEach.call(el.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.m === q[0])); }); paint(); }
  function pick(x) { var G = geo(); i = Math.max(0, Math.min(N - 1, Math.floor((x - G.x0) / ((G.x1 - G.x0) / N)))); show(); }
  inp.oninput = function () { i = +inp.value; show(); }; cv.addEventListener("pointerdown", function (e) { pick(e.offsetX); }); cv.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") pick(e.offsetX); });
  [].forEach.call(el.querySelectorAll("button"), function (b) { b.onclick = function () { D.forEach(function (q, k) { if (q[0] === b.dataset.m) i = k; }); show(); }; });
  api.onTheme(function (t) { th = t; paint(); }); api.size(function () { paint(); }); show();
});
