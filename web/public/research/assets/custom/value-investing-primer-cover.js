// Cover: one share of Costco valued 756 ways. Each dot is one setting of the three dials (growth 2 to 15%, 5 to 30 years, wanted return 7 to 11%); left to right: the value, log scale.
// Profit a share $21.19, price $1,051.81 on 24 December 2026. Same sum as research/edition2/value-investing-primer/dials.js
TR.custom("value-investing-primer-cover", function (el, data, api) {
  var E = 21.19, P = 1051.81, A = [], g, n, r, i, c = api.canvas(), th = api.theme(); api.onTheme(function (t) { th = t; });
  function worth(g, n, r) { g /= 100; r /= 100; var v = 0, c = E, d = 1; for (var k = 1; k <= n; k++) { c *= 1 + g; d *= 1 + r; v += c / d; } return v + c * 1.03 / (r - 0.03) / d; }
  for (g = 2; g <= 15; g++) for (n = 5; n <= 30; n += 5) for (r = 7; r <= 11; r += 0.5) A.push([worth(g, n, r), g, n, r]);
  A.sort(function (a, b) { return a[0] - b[0]; }); var LO = Math.log(230), HI = Math.log(7400), D = null, key = "", order = [], rnd = api.rng(7);
  for (i = 0; i < 40; i++) order.push(Math.floor(A.length * (0.04 + 0.92 * rnd()))); order[0] = 377;
  function lay(w, h) {
    var m = w < 761, x0 = m ? 14 : w * 0.49, x1 = m ? w - 14 : w - 34, base = h * (m ? 0.84 : 0.8), bins = m ? 40 : 50, s = (x1 - x0) / bins, cnt = [], top = 0, dots = [];
    A.forEach(function (a) { var b = Math.min(bins - 1, Math.floor((Math.log(a[0]) - LO) / (HI - LO) * bins)); cnt[b] = (cnt[b] || 0) + 1; top = Math.max(top, cnt[b]); dots.push([b, cnt[b]]); });
    var v = Math.min(s, (base - h * (m ? 0.2 : 0.17)) / top); return { m: m, x0: x0, x1: x1, base: base, s: s, v: v, rad: Math.min(s, v) * 0.42, dots: dots };
  }
  api.loop(function (t) {
    var x = c.g, w = el.clientWidth, h = el.clientHeight; if (key !== w + "x" + h) { D = lay(w, h); key = w + "x" + h; }
    var X = function (v) { return D.x0 + (Math.log(v) - LO) / (HI - LO) * (D.x1 - D.x0); }, px = X(P), step = Math.floor(t / 4.2), f = t / 4.2 - step, hot = order[step % order.length], a, y;
    x.clearRect(0, 0, w, h); x.font = '500 ' + (D.m ? 14 : 15) + 'px "Segoe UI", system-ui, sans-serif'; x.textBaseline = "middle";
    A.forEach(function (q, i) { var d = D.dots[i], cx = D.x0 + (d[0] + 0.5) * D.s, cy = D.base - (d[1] - 0.5) * D.v, wave = 0.5 + 0.5 * Math.sin(t * 0.55 - d[0] * 0.28); x.fillStyle = th.accent; x.globalAlpha = q[0] < P ? 0.3 + 0.16 * wave : 0.86; x.beginPath(); x.arc(cx, cy, D.rad, 0, 7); x.fill(); });
    x.globalAlpha = 1; x.strokeStyle = th.axis; x.lineWidth = 1; x.beginPath(); x.moveTo(D.x0, D.base + 3); x.lineTo(D.x1, D.base + 3); x.stroke();
    x.strokeStyle = th.ink; x.lineWidth = 2; x.beginPath(); y = h * (D.m ? 0.15 : 0.16); x.moveTo(px, y); x.lineTo(px, D.base + 3); x.stroke(); x.fillStyle = th.ink; x.textAlign = "left"; x.fillText("The price: $1,052", px + 9, y + 6);
    x.fillStyle = th.ink2; x.textAlign = "left"; x.fillText("$250", X(250), D.base + 18); x.textAlign = "center"; x.fillText("$500", X(500), D.base + 18); x.fillText("$2,000", X(2000), D.base + 18); x.textAlign = "right"; x.fillText("$7,000", X(7000), D.base + 18);
    // one setting at a time
    a = A[hot]; var d = D.dots[hot], cx = D.x0 + (d[0] + 0.5) * D.s, cy = D.base - (d[1] - 0.5) * D.v, o = api.still() || step === 0 && f < 0.85 ? 1 : Math.min(1, f / 0.12, (1 - f) / 0.12); x.globalAlpha = o; x.beginPath(); x.arc(cx, cy, D.rad + 4, 0, 7); x.strokeStyle = th.page; x.lineWidth = 5; x.stroke(); x.strokeStyle = th.ink; x.lineWidth = 2; x.stroke();
    x.fillStyle = th.ink; x.textAlign = "center"; x.fillText((D.m ? "" : "One Costco share: ") + a[1] + "% growth, " + a[2] + " years, " + a[3] + "% wanted = $" + Math.round(a[0]).toLocaleString("en-US"), (D.x0 + D.x1) / 2, D.base + 42); x.globalAlpha = 1;
  }, 1);
});
