// What followed a high or low number of days to cover: the next 20 sessions of US shares, June 2021 to December 2026. Data and rules: research/edition2/hedge-fund-equity-primer/si-test.js
// data: { groups: [{ name, n, bins[33] (counts, 5-point steps from -80%), med, mean, up, down, r, re, bad }] }
TR.custom("hedge-fund-equity-primer-crowd", function (el, data, api) {
  var G = data.groups, th = api.theme(), k = G.length - 1, cur = null, raf = 0, box = document.createElement("div"); box.className = "hcr";
  var F = G.map(function (q) { return q.bins.map(function (b) { return b / q.n * 100; }); }), top = Math.max.apply(null, [].concat.apply([], F));
  box.innerHTML = '<p class="hcr-l" id="hcr-l">Days to cover</p><div class="hcr-pre" role="group" aria-labelledby="hcr-l">' + G.map(function (q, i) { return '<button type="button" class="ibtn" data-i="' + i + '">' + q.name + "</button>"; }).join("") + '</div><div class="hcr-out"><div><b data-o="med"></b><span>the middle share</span></div><div><b data-o="up"></b><span>rose 30% or more</span></div><div><b data-o="down"></b><span>fell 30% or more</span></div><div><b data-o="r"></b><span>average short trade, stop 10% above</span></div></div><div class="hcr-pic"><canvas aria-hidden="true"></canvas></div><p class="hcr-say" aria-live="polite"></p>';
  (el.querySelector(".fbody") || el).appendChild(box);
  var $ = function (q) { return box.querySelector(q); }, pic = $(".hcr-pic"), cv = $("canvas"), g = cv.getContext("2d");
  function sg(v, d, u) { return (v < 0 && +Math.abs(v).toFixed(d) ? "−" : v > 0 && +v.toFixed(d) ? "+" : "") + Math.abs(v).toFixed(d) + u; }
  function paint() {
    var W = pic.clientWidth, H = pic.clientHeight, q = Math.min(2, window.devicePixelRatio || 1); if (!W || !cur) return; cv.width = Math.round(W * q); cv.height = Math.round(H * q); g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, W, H);
    var a = 6, z = 30, n = z - a, L = 4, B = H - 26, T = 22, bw = (W - 2 * L) / n, Y = function (v) { return B - v / top * (B - T); }, i, X = function (r) { return L + ((r + 80) / 5 - a) * bw; };
    function val(f, i) { if (i === a) { var s = 0; for (var j = 0; j <= a; j++) s += f[j]; return s; } if (i === z - 1) { var u = 0; for (j = z - 1; j < f.length; j++) u += f[j]; return u; } return f[i]; }
    for (i = a; i < z; i++) { var v = val(cur, i); g.fillStyle = i < 16 ? th.accent : th.muted; g.globalAlpha = i < 16 ? 0.88 : 0.5; g.fillRect(L + (i - a) * bw + 0.5, Y(v), bw - 1, B - Y(v)); } g.globalAlpha = 1;
    if (k) { g.strokeStyle = th.ink; g.lineWidth = 1.6; g.beginPath(); for (i = a; i < z; i++) { var y = Y(val(F[0], i)); g[i === a ? "moveTo" : "lineTo"](L + (i - a) * bw, y); g.lineTo(L + (i - a + 1) * bw, y); } g.stroke(); }
    g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(L, B + 0.5); g.lineTo(W - L, B + 0.5); g.moveTo(X(0), T - 6); g.lineTo(X(0), B); g.stroke();
    g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "alphabetic"; g.fillStyle = th.muted; g.textAlign = "center"; [-40, -20, 0, 20, 40, 60].forEach(function (r) { g.fillText((r > 0 ? "+" : r < 0 ? "−" : "") + Math.abs(r) + "%", X(r), B + 18); });
    g.font = '600 13.5px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.accent; g.textAlign = "right"; g.fillText("the short seller gains", X(0) - 8, 12); g.fillStyle = th.ink2; g.textAlign = "left"; g.fillText("and loses", X(0) + 8, 12);
  }
  function show(now) {
    var q = G[k], o = function (n, v) { $('[data-o="' + n + '"]').textContent = v; }; o("med", sg(q.med, 1, "%")); o("up", q.up.toFixed(1) + "%"); o("down", q.down.toFixed(1) + "%"); o("r", sg(q.r, 2, "R"));
    $(".hcr-say").textContent = q.n.toLocaleString("en-US") + " cases. The average short trade is known to within ±" + q.re.toFixed(2) + "R, before borrowing fees; " + q.bad.toFixed(1) + "% of them lost more than 1.5R because the price jumped past the stop." + (k ? " The black outline shows the shares with under two days to cover." : "");
    [].forEach.call(box.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.i === k)); });
    cancelAnimationFrame(raf); if (now || api.still()) { cur = F[k].slice(); paint(); return; } var a = cur, t0 = performance.now(); (function f(t) { var u = Math.min(1, Math.max(0, (t - t0) / 420)); u = u * (2 - u); cur = a.map(function (v, i) { return v + (F[k][i] - v) * u; }); paint(); if (u < 1) raf = requestAnimationFrame(f); })(t0);
  }
  box.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; k = +b.dataset.i; show(); });
  api.onTheme(function (t) { th = t; paint(); }); new ResizeObserver(paint).observe(pic); show(true);
});
