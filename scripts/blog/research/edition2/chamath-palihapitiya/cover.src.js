// Cover: his ten listed shells as ink running down from the $10 line. Width = square root of the share of trading days spent near each price since the listing (log scale, smoothed). Dot = the price.
// Built by research/edition2/chamath-palihapitiya/pack.js from cover.src.js: edit the source, not this file.
TR.custom("chamath-palihapitiya-cover", function (el, data, api) {
  var D = /*DATA*/, LO = Math.log(0.04), HI = Math.log(66), F = '"Segoe UI", system-ui, sans-serif', c = api.canvas(), th = api.theme(); api.onTheme(function (t) { th = t; }); api.size(function () {});
  function ease(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function when(t) { var u = t % 34; if (u < 8) return 1; if (u < 9.5) return 1 - ease((u - 8) / 1.5); if (u < 27) return (u - 9.5) / 17.5; return 1; } // today first, then the nine years once more
  function price(o, q) { var w = o.w, i = 0; if (q <= w[0][0]) return null; if (q >= w[w.length - 1][0]) return o.end; while (w[i + 1][0] < q) i++; var a = w[i], b = w[i + 1], f = (q - a[0]) / (b[0] - a[0] || 1); return Math.exp(Math.log(a[1]) + (Math.log(b[1]) - Math.log(a[1])) * f); }
  api.loop(function (t) {
    var w = el.clientWidth, h = el.clientHeight, g = c.g; if (!w || !g) return; var s = w < 761, x0 = s ? 14 : w * 0.5, x1 = s ? w - 14 : w - 40, top = s ? 12 : 30, bot = h - (s ? 48 : 64), q = when(t), n = D.length, step = (x1 - x0) / n, i, j;
    function Y(p) { return bot - (bot - top) * (Math.log(p) - LO) / (HI - LO); } var y10 = Y(10); g.clearRect(0, 0, w, h);
    D.forEach(function (o, k) {
      var cx = x0 + step * (k + 0.5), M = o.h.length, half = step * 0.47, dead = !o.m, col = dead ? (th.dark ? "#8f8d85" : "#8b897f") : th.accent; g.fillStyle = col; g.globalAlpha = dead ? 0.55 : 0.9; g.beginPath(); var st = 0, en = M - 1; while (st < M && o.h[st] < 0.02) st++; while (en > 0 && o.h[en] < 0.02) en--;
      function yy(z) { return bot - (bot - top) * (z + 0.5) / M; } for (j = st; j <= en; j++) { var r = Math.max(0.8, o.h[j] * half); j === st ? g.moveTo(cx - r, yy(j)) : g.lineTo(cx - r, yy(j)); } for (j = en; j >= st; j--) g.lineTo(cx + Math.max(0.8, o.h[j] * half), yy(j)); g.closePath(); g.fill(); g.globalAlpha = 1;
    });
    g.strokeStyle = th.ink; g.lineWidth = s ? 1.6 : 2; g.beginPath(); g.moveTo(x0 - (s ? 6 : 14), y10); g.lineTo(x1 + (s ? 6 : 14), y10); g.stroke();
    D.forEach(function (o, k) { var p = price(o, q), cx = x0 + step * (k + 0.5); if (p == null) return; g.beginPath(); g.arc(cx, Y(p), s ? 4.6 : 6.4, 0, 7); g.fillStyle = th.page; g.fill(); g.lineWidth = s ? 2 : 2.6; g.strokeStyle = th.ink; g.stroke(); });
    g.textBaseline = "middle"; g.font = "600 " + (s ? 13 : 15) + "px " + F; g.fillStyle = th.ink; g.textAlign = "right"; if (!s) g.fillText("$10", x0 - 20, y10); else { g.textAlign = "left"; g.font = "600 12.5px " + F; }
    if (q === 1) { g.font = "600 " + (s ? 12.5 : 14) + "px " + F; D.forEach(function (o, k) { if (!o.lab) return; var cx = x0 + step * (k + 0.5), M = o.h.length, en = M - 1; while (en > 0 && o.h[en] < 0.02) en--; g.fillStyle = th.ink; if (o.end > 10) { g.textAlign = "center"; g.fillText(o.lab, cx, bot - (bot - top) * (en + 0.5) / M - (s ? 11 : 14)); } else { g.textAlign = "left"; g.fillText(o.lab, cx + (s ? 11 : 16), Y(o.end)); } }); }
    var by = h - (s ? 28 : 34); g.textAlign = "left"; g.font = "600 " + (s ? 14 : 15) + "px " + F; g.fillStyle = th.ink; var yr = new Date(Date.UTC(2017, 8, 13) + q * 292809600000); g.fillText(q === 1 ? "Ten shares, each sold to the public at $10" : String(yr.getUTCFullYear()), x0 - (s ? 0 : 14), by);
    g.font = "400 " + (s ? 12.5 : 14) + "px " + F; g.fillStyle = th.ink2; g.fillText(q !== 1 ? "Wider: more time at that price. Dot: the price in that year" : s ? "Wider: more time there. Dot: 24 Dec 2026. Grey: money returned" : "Wider: more time at that price. Dot: 24 December 2026. Grey: money returned", x0 - (s ? 0 : 14), by + (s ? 18 : 20));
  }, 0);
});
