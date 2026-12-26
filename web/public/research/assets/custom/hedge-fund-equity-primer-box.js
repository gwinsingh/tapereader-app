// One account, one price: the same sum bought and sold short. Outline = what is left of the account, filled box = the size of the position (areas are money).
// Arithmetic only: account $10,000; maintenance for a short 30% of its value (FINRA Rule 4210, shares at $16.67 or more), for a long 25%.
TR.custom("hedge-fund-equity-primer-box", function (el, data, api) {
  var th = api.theme(), A = 10000, P = [["Price halves", -50], ["Up 25%", 25], ["Doubles", 100], ["GameStop, five sessions", 276]], S = { x: 100, w: 50 }, cur = { x: 100, w: 50 }, raf = 0, box = document.createElement("div"); box.className = "hbx";
  box.innerHTML = '<div class="hbx-pre">' + P.map(function (p, i) { return '<button type="button" class="ibtn" data-i="' + i + '">' + p[0] + "</button>"; }).join("") + '</div><div class="hbx-sl"><label><span>The price moves by <b data-o="x"></b></span><input type="range" min="-100" max="300" step="1" data-k="x"></label><label><span>Position at the start: <b data-o="w"></b> of the account</span><input type="range" min="10" max="100" step="5" data-k="w"></label></div>' +
    '<div class="hbx-pic"><canvas aria-hidden="true"></canvas></div><div class="hbx-two">' + ["l", "s"].map(function (k) { return '<div><b data-o="' + k + 'r"></b><span data-o="' + k + 'p"></span><em data-o="' + k + 'm"></em></div>'; }).join("") + '</div><p class="hbx-say" aria-live="polite"></p>';
  (el.querySelector(".fbody") || el).appendChild(box);
  var $ = function (q) { return box.querySelector(q); }, pic = $(".hbx-pic"), cv = $("canvas"), g = cv.getContext("2d");
  function usd(v) { return (v < -0.5 ? "−" : v > 0.5 ? "+" : "") + "$" + Math.round(Math.abs(v)).toLocaleString("en-US"); } function out(k, v) { $('[data-o="' + k + '"]').textContent = v; }
  function calc(x, w, short) { var p = A * w / 100, v = p * (1 + x / 100), r = (short ? -1 : 1) * p * x / 100, e = A + r, m = short ? 0.3 : 0.25; return { p: p, v: v, r: r, e: e, call: v > 0 && e < m * v, gone: e <= 0, of: e > 0 ? v / e * 100 : null }; }
  function paint() {
    var W = pic.clientWidth, H = pic.clientHeight, q = Math.min(2, window.devicePixelRatio || 1); if (!W) return; cv.width = Math.round(W * q); cv.height = Math.round(H * q); g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, W, H);
    var top = 26, bot = H - 6, half = W / 2, wm = cur.w / 100, s = Math.min(bot - top, half - 14) / Math.max(2 * Math.sqrt(wm), Math.sqrt(1 + 3 * wm)) * 0.985; g.textBaseline = "alphabetic"; g.font = '600 15px "Segoe UI", system-ui, sans-serif';
    [0, 1].forEach(function (k) {
      var c = calc(cur.x, cur.w, k === 1), x0 = k * half + (k ? 10 : 0), a = Math.sqrt(Math.max(0, c.e) / A) * s, b = Math.sqrt(Math.max(0, c.v) / A) * s;
      g.fillStyle = th.ink; g.textAlign = "left"; g.fillText(k ? "Sold short" : "Bought", x0, 15);
      g.strokeStyle = th.line; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, bot + 0.5); g.lineTo(x0 + half - 14, bot + 0.5); g.stroke();
      g.fillStyle = c.call || c.gone ? th.neg : th.accent; g.globalAlpha = 0.78; g.fillRect(x0, bot - b, b, b); g.globalAlpha = 1;
      if (a > 0) { g.strokeStyle = th.ink; g.lineWidth = 2.4; g.setLineDash([]); g.strokeRect(x0 + 1.2, bot - a + 1.2, Math.max(0, a - 2.4), Math.max(0, a - 2.4)); }
      g.font = '600 13px "Segoe UI", system-ui, sans-serif';
      var p0 = Math.sqrt(cur.w / 100) * s; if (Math.abs(p0 - b) > 6) { g.strokeStyle = th.muted; g.lineWidth = 1.4; g.setLineDash([3, 4]); g.strokeRect(x0 + 0.7, bot - p0, p0, p0 - 0.7); g.setLineDash([]); }
      if (b > 58) { g.fillStyle = th.dark ? "#0d0d0d" : "#ffffff"; g.fillText("position", x0 + 9, bot - b + (Math.abs(a - b) < 20 && a <= b ? 34 : 18)); }
      if (a > b + 18) { g.fillStyle = th.ink; g.fillText("account", x0 + 9, bot - a + 18); } else if (a > 58 && b > a + 18) { g.fillStyle = th.dark ? "#0d0d0d" : "#ffffff"; g.fillText("account", x0 + 9, bot - a + 19); }
      g.font = '600 15px "Segoe UI", system-ui, sans-serif';
    });
  }
  function show(now) {
    out("x", (S.x > 0 ? "+" : S.x < 0 ? "−" : "") + Math.abs(S.x) + "%"); out("w", S.w + "%"); var L = calc(S.x, S.w, false), K = calc(S.x, S.w, true);
    [["l", L], ["s", K]].forEach(function (q) { var c = q[1], k = q[0]; out(k + "r", usd(c.r)); out(k + "p", c.gone ? "The account is gone" + (c.e < -0.5 ? ", and $" + Math.round(-c.e).toLocaleString("en-US") + " is owed" : "") : c.v < 1 ? "The shares are worth nothing" : "The position is " + Math.round(c.of) + "% of what is left"); var m = $('[data-o="' + k + 'm"]'); m.textContent = c.gone ? "" : c.call ? "Margin call" : ""; });
    var p = S.w / 100, callx = ((1 + p) / (1.3 * p) - 1) * 100, txt = S.x > 0 ? "The buyer’s gain and the short seller’s loss are the same sum. The difference is what is still at stake: " + (K.gone ? "nothing is left to carry the short." : "the short began at " + S.w + "% of the account and is now " + Math.round(K.of) + "%.") : S.x < 0 ? "Going right, the short position shrinks. The most it can ever make is $" + Math.round(K.p).toLocaleString("en-US") + ", if the price goes to zero." : "At the start both positions are the same size.";
    $(".hbx-say").textContent = txt + " With this size the short gets its margin call at " + (callx > 0 ? "+" : "") + Math.round(callx) + "%.";
    [].forEach.call(box.querySelectorAll(".hbx-pre button"), function (b) { b.setAttribute("aria-pressed", String(P[+b.dataset.i][1] === S.x)); });
    [].forEach.call(box.querySelectorAll("input"), function (i) { i.value = S[i.dataset.k]; });
    cancelAnimationFrame(raf); if (now || api.still()) { cur = { x: S.x, w: S.w }; paint(); return; } var a = cur, t0 = performance.now(); (function f(t) { var u = Math.min(1, Math.max(0, (t - t0) / 420)); u = u * (2 - u); cur = { x: a.x + (S.x - a.x) * u, w: a.w + (S.w - a.w) * u }; paint(); if (u < 1) raf = requestAnimationFrame(f); })(t0);
  }
  box.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; S.x = P[+b.dataset.i][1]; show(); });
  box.addEventListener("input", function (e) { S[e.target.dataset.k] = +e.target.value; show(true); });
  api.onTheme(function (t) { th = t; paint(); }); new ResizeObserver(paint).observe(pic); show(true);
});
