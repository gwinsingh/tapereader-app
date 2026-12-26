// Cover: 549 venture-backed companies listed in the United States from 2016 to 2023. Ring: $1,000 at the close of the first day. Disc: what it was three years later, by area.
// Built by research/edition2/venture-primer/pack.js from cover.src.js: edit the source, not this file.
TR.custom("venture-primer-cover", function (el, data, api) {
  /*DATA*/
  var c = api.canvas(), th = api.theme(), N = P.length; P.forEach(function (p) { var a = []; for (var i = 0; i < 13; i++) a.push((p[3].charCodeAt(i) - 35) / 15); p.r = a; });
  var F = '"Segoe UI", system-ui, sans-serif'; api.onTheme(function (t) { th = t; }); api.size(function () {});
  function ease(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
  function month(t) { var u = t % 26; if (u < 7) return 36; if (u < 9) return 36 * (1 - ease((u - 7) / 2)); if (u < 10.6) return 0; if (u < 19) return 36 * (u - 10.6) / 8.4; return 36; }
  api.loop(function (t) {
    var w = el.clientWidth, h = el.clientHeight, g = c.g; if (!w || !g) return; var s = w < 761, cap = s ? 46 : 54, x0 = s ? 8 : w * 0.485, bw = (s ? w - 8 : w - 28) - x0, y0 = s ? 6 : 26, bh = h - y0 - cap, k = Math.min(bw / W, bh / H), cx = x0 + bw / 2, cy = y0 + bh / 2, m = month(t), q = m / 3, i0 = Math.min(11, Math.floor(q)), f = q - i0;
    var kx = Math.min(bw / W, k * 1.18), ky = Math.min(bh / H, k * 1.18); g.clearRect(0, 0, w, h);
    g.lineWidth = 1; g.strokeStyle = th.dark ? "#55534c" : "#c4c2b9"; g.beginPath(); P.forEach(function (p) { var x = cx + p[0] / 20 * kx, y = cy + p[1] / 20 * ky; g.moveTo(x + k, y); g.arc(x, y, k, 0, 7); }); g.stroke();
    [0, 1].forEach(function (z) { g.fillStyle = z ? th.accent : th.dark ? "#8f8d85" : "#77756d"; g.globalAlpha = z ? 1 : 0.72; g.beginPath(); P.forEach(function (p) { if (p[2] !== z) return; var r = (p.r[i0] + (p.r[i0 + 1] - p.r[i0]) * f) * k; if (r < 0.5) r = 0.5; var x = cx + p[0] / 20 * kx, y = cy + p[1] / 20 * ky; g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); }); g.fill(); });
    g.globalAlpha = 1; g.textAlign = "center"; g.textBaseline = "middle"; if (m > 33 && k * 3.8 > 24) { g.globalAlpha = (m - 33) / 3; g.fillStyle = th.page; g.font = "600 " + (k > 9.4 ? 13 : 12) + "px " + F; TOP.forEach(function (o) { var p = P[o[0]], tw = g.measureText(o[1]).width; if (tw < p.r[12] * k * 1.8) g.fillText(o[1], cx + p[0] / 20 * kx, cy + p[1] / 20 * ky); }); g.globalAlpha = 1; }
    var by = h - (s ? 32 : 36), l = s ? 14 : x0 + (bw - W * kx) / 2 + 4; g.textAlign = "left"; g.font = "600 " + (s ? 14 : 15) + "px " + F; g.fillStyle = th.ink; g.fillText(m < 0.5 ? "549 first days, $1,000 on each" : m > 35.5 ? "549 new listings, three years later" : "Month " + Math.round(m), l, by);
    g.font = "400 " + (s ? 13 : 14) + "px " + F; g.fillStyle = th.ink2; g.fillText(s ? "Ring: $1,000 paid. Disc: what is left. Colour: beat the index" : "Ring: $1,000 paid. Disc: what it became. In colour: it beat the S&P 500", l, by + (s ? 18 : 20));
  }, 0);
});
