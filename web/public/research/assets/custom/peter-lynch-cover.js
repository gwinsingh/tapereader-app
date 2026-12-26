// Cover: twelve calendar years of Magellan under Peter Lynch, 1978 to 1989. Height = the fund's return minus the index's return that year, in points
// (prospectus and yearly table; index: NYU Stern). AREA of a disc = the size of the fund at that year's end (dated points from filings and the press;
// years between them estimated, research/edition2/peter-lynch/money.js; 1978 to 1980 known only to lie between $20m and $100m).
TR.custom("peter-lynch-cover", function (el, data, api) {
  var Y = [["1978", 25.2, 0.03], ["1979", 33.2, 0.04], ["1980", 38.2, 0.06], ["1981", 21.2, 0.23], ["1982", 27.6, 0.68], ["1983", 16.2, 1.5], ["1984", -4.1, 2.3], ["1985", 11.9, 4.1], ["1986", 5.2, 7.4], ["1987", -4.8, 8.3], ["1988", 6.2, 8.9], ["1989", 3.1, 13.0]];
  var N = Y.length, c = api.canvas(), th = api.theme(); api.onTheme(function (t) { th = t; });
  // one speck = $100m of new money, in the year it came (net, estimated): 1981 to 1987
  var IN = [[3, 2], [4, 3], [5, 6], [6, 7], [7, 7], [8, 23], [9, 19]], P = [], r = api.rng(5); IN.forEach(function (k) { for (var j = 0; j < k[1]; j++) P.push([k[0], r(), r(), r()]); });
  function usd(v) { return v < 0.095 ? "under $100 million" : v < 1 ? "$" + Math.round(v * 100) * 10 + " million" : "$" + v.toFixed(1) + " billion"; }
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, x0 = m ? 26 : w * 0.49, x1 = m ? w - 50 : w - Math.max(96, w * 0.075), yT = m ? 50 : h * 0.17, yB = m ? h * 0.7 : h * 0.72;
    var S = (m ? Math.min(h * 0.115, w * 0.112) : Math.min(h * 0.14, w * 0.06)) / Math.sqrt(13), X = function (i) { return x0 + (x1 - x0) * Math.pow(i / (N - 1), 1.12); }, Yv = function (v) { return yB - v / 38.2 * (yB - yT); }, R = function (v) { return Math.max(m ? 3 : 3.6, S * Math.sqrt(v)); };
    g.clearRect(0, 0, w, h); g.font = '500 ' + (m ? 13.5 : 15) + 'px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle";
    // the index
    g.strokeStyle = th.ink2; g.lineWidth = 1.2; g.globalAlpha = 0.8; g.beginPath(); g.moveTo(m ? 14 : x0 - 24, yB); g.lineTo(w - 14, yB); g.stroke(); g.globalAlpha = 1;
    // stems and discs
    var hot = Math.floor(t / 2.2 + 2) % N, i, x, y;
    g.strokeStyle = th.accent; g.lineWidth = 1; for (i = 0; i < N; i++) { g.globalAlpha = 0.35; g.beginPath(); g.moveTo(X(i), yB); g.lineTo(X(i), Yv(Y[i][1])); g.stroke(); }
    // money on its way in
    g.fillStyle = th.accent; P.forEach(function (p) { var u = (t * 0.055 + p[1]) % 1, tx = X(p[0]), ty = Yv(Y[p[0]][1]), sx = tx + (p[2] - 0.5) * (m ? 26 : 60), sy = m ? 34 : h * 0.12, e = u * u, rr = R(Y[p[0]][2]), yy = sy + (ty - rr * 0.6 - sy) * e, xx = sx + (tx + (p[3] - 0.5) * rr - sx) * e; g.globalAlpha = 0.5 * Math.min(1, u * 6) * Math.min(1, (1 - u) * 8); g.beginPath(); g.arc(xx, yy, m ? 1.5 : 1.9, 0, 7); g.fill(); });
    for (i = 0; i < N; i++) { x = X(i); y = Yv(Y[i][1]); g.beginPath(); g.arc(x, y, R(Y[i][2]), 0, 7); g.fillStyle = th.page; g.globalAlpha = 0.5; g.fill(); g.fillStyle = th.accent; g.globalAlpha = i === hot ? 0.95 : i < 4 ? 0.9 : th.dark ? 0.5 : 0.46; g.fill(); g.globalAlpha = 1; g.strokeStyle = th.accent; g.lineWidth = i === hot ? 2.4 : 1.1; g.stroke(); }
    // words
    g.globalAlpha = 1; g.fillStyle = th.ink2; g.textAlign = "left"; g.fillText("the index", m ? 14 : x0 - 24, yB + (m ? 15 : 18));
    g.textAlign = "center"; var q = Y[hot], up = q[1] > 0;
    g.fillStyle = th.ink; g.font = '600 ' + (m ? 14 : 16) + 'px "Segoe UI", system-ui, sans-serif'; var s = q[0] + ": " + Math.abs(q[1]).toFixed(0) + " points " + (up ? "ahead" : "behind") + ", with " + usd(q[2]), mid = m ? w / 2 : (x0 + x1) / 2; g.fillText(s, mid, m ? h - 14 : h * 0.93);
    g.font = '500 ' + (m ? 13 : 14.5) + 'px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.ink2; g.textAlign = "right"; g.fillText(m ? "Height: lead over the index. Disc: fund size. Dot: new money." : "Height: lead over the index that year. Disc: size of the fund. Dot: $100m coming in.", w - 14, m ? 16 : h * 0.075);
  }, 0);
});
