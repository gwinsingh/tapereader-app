// Cover: Martin Luk's month-end standings in the United States Investing Championship, January 2025 to November 2026, as one staircase on a log scale.
// V = growth of 1 since the start of 2025: the organiser's cumulative figure for each month end, 2026 chained on the end of 2025 (our arithmetic on percentages, not money).
// null = month not listed by the organiser: drawn as an outline between its neighbours. October 2026 (second hand, +2,115.4%) is an outline too.
// Data: research/edition2/martin-luk/figure-data.js.
TR.custom("martin-luk-cover", function (el, data, api) {
  var V = [null,1.116,1.462,1.695,2.784,2.836,3.45,3.603,6.81,9.415,14.582,10.698,null,null,21,34.03,47.67,55.76,103.62,101.04,94.76,null,398.51], OCT = 237, N = V.length;
  var LAB = [[22, "+3,625.1%", "2026, after eleven months"], [11, "−26.6%", "December 2025. The year: +969.8%"], [8, "+89.0%", "September 2025, in one month"], [20, "−6.2%", "September 2026, after −2.5% in August"]];
  var c = api.canvas(), th = api.theme(); api.onTheme(function (t) { th = t; });
  // every month gets a height: listed months their own, the others a point between their neighbours on the log scale
  var Hh = V.map(function (v, i) { if (v != null) return v; if (i === 21) return OCT; var a = i - 1, b = i + 1; while (a >= 0 && V[a] == null) a--; while (b < N && V[b] == null) b++; var va = a < 0 ? 1 : V[a], vb = V[b]; return Math.exp(Math.log(va) + (Math.log(vb) - Math.log(va)) * (i - a) / (b - a)); });
  function rgb(h) { var q = /^#(..)(..)(..)$/.exec(h) || [0, "a8", "43", "0f"]; return [1, 2, 3].map(function (i) { return parseInt(q[i], 16); }); }
  function mix(a, b, k) { a = rgb(a); b = rgb(b); return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(",") + ")"; }
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; g.clearRect(0, 0, w, h);
    var m = w < 761, x0 = m ? 16 : w * 0.5, x1 = w - (m ? 16 : Math.max(24, w * 0.035)), yB = h - (m ? 44 : 78), yT = m ? 66 : 118, gapY = m ? 8 : 14, cw = (x1 - x0 - gapY) / N, LO = Math.log(0.82), HI = Math.log(430), F = 'px "Segoe UI", system-ui, sans-serif', d = th.dark, a = th.accent, i;
    function X(i) { return x0 + i * cw + (i > 11 ? gapY : 0); } function Yv(v) { return yB - (yB - yT) * (Math.log(v) - LO) / (HI - LO); }
    var D = 4.6, n = Math.floor(t / D) % LAB.length, u = t / D - Math.floor(t / D), on = Math.min(1, t < D ? 1 : u * 5, (1 - u) * 5), lit = LAB[n][0];
    // the start line: where both years began
    g.strokeStyle = th.axis; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, yB + 0.5); g.lineTo(x1, yB + 0.5); g.stroke();
    for (i = 0; i < N; i++) {
      var x = X(i) + 1, bw = Math.max(2, cw - (m ? 2 : 3)), y = Yv(Hh[i]), listed = V[i] != null, down = listed && i > 0 && V[i - 1] != null && V[i] < V[i - 1], hot = i === lit ? on : 0;
      if (!listed) { g.strokeStyle = mix(a, th.page, 0.35); g.lineWidth = 1.2; g.setLineDash([3, 3]); g.strokeRect(x + 0.6, y + 0.6, bw - 1.2, yB - y - 0.6); g.setLineDash([]); continue; }
      var top = down ? th.ink : a, grad = g.createLinearGradient(0, y, 0, yB); grad.addColorStop(0, hot ? mix(top, th.ink, 0.35 * hot) : top); grad.addColorStop(1, mix(top, th.page, d ? 0.62 : 0.72)); g.fillStyle = grad; g.fillRect(x, y, bw, yB - y);
      g.fillStyle = down ? th.ink : mix(a, d ? "#ffffff" : "#000000", 0.18); g.fillRect(x, y, bw, 2.5);
    }
    // the years under the line
    g.fillStyle = th.ink2; g.font = "600 " + (m ? 12.5 : 14) + F; g.textBaseline = "alphabetic"; g.textAlign = "left"; g.fillText("2025", X(0) + 1, yB + (m ? 17 : 21)); g.fillText("2026", X(12) + 1, yB + (m ? 17 : 21));
    g.textAlign = "right"; g.font = "500 " + (m ? 12.5 : 14) + F; g.fillText(m ? "Contest month ends, log scale. Outlined: not listed" : "US Investing Championship, month ends, log scale. Outlined: not listed", x1, yB + (m ? 34 : 42));
    // the label over the lit month
    var A = LAB[n][1], Bt = LAB[n][2]; g.font = "500 " + (m ? 13.5 : 15) + F; var hw = Math.max(g.measureText(Bt).width, 80) / 2 + 4, cx = X(lit) + cw / 2, tx = Math.max(x0 + hw, Math.min(x1 - hw, cx)), ty = Yv(Hh[lit]);
    for (i = 0; i < N; i++) { var xc = X(i) + cw / 2; if (xc > tx - hw - cw / 2 && xc < tx + hw + cw / 2) ty = Math.min(ty, Yv(Hh[i])); }
    g.globalAlpha = on; g.textAlign = "center"; g.fillStyle = th.ink2; g.fillText(Bt, tx, ty - (m ? 10 : 13)); g.fillStyle = A[0] === "−" ? th.ink : a; g.font = "700 " + (m ? 19 : 23) + F; g.fillText(A, tx, ty - (m ? 29 : 35));
    g.strokeStyle = th.ink2; g.lineWidth = 1; if (Math.abs(tx - cx) > 6 || ty < Yv(Hh[lit]) - 4) { g.globalAlpha = 0.5 * on; g.beginPath(); g.moveTo(cx, ty - 4); g.lineTo(cx, Yv(Hh[lit]) - 3); g.stroke(); }
    g.globalAlpha = 1;
  }, 1);
});
