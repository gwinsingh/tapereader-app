// Cover: the real base in Netflix, 1 April to 13 November 2009, daily bars (bars/NFLX_1d_2009-04-01_2009-11-13.json). Three pullbacks, each about half the last,
// drawn as three bands that get thinner, like a string that is coming to rest. His 2013 book says that he was buying in October 2009.
TR.custom("mark-minervini-cover", function (el, data, api) {
  var H = [44,43.9,43.9,44.6,44.9,44.7,47,50.2,48.8,47.7,48.6,49.1,49.7,49.5,47.8,46,43.8,46.8,47.6,46,47,45.4,45.8,45.5,45.5,43.3,40.6,40,40.6,40,37.5,39.4,39.4,40.3,41.8,40.6,39.9,40.4,40.4,39.3,39.6,41.2,41.9,41.2,40.9,40.3,39.2,39.6,39.6,38.9,38,38.5,38.5,41.1,41.6,42.8,41.4,40.2,40.2,41.2,42.7,41.8,41.8,42.5,41,40.4,40.3,38.9,40.1,40.4,43.1,43.5,44.4,44.3,44.6,45,45,45.8,47.7,44.6,42.3,42.5,43.2,44.1,44.4,45,44.9,44.5,44.5,45.2,45.9,46.3,46.6,46.7,46.2,43.8,43.6,45.8,45.6,45.6,45.9,44.9,44.8,44,44.9,44.6,44.4,42.4,41.5,41.1,41.8,44,44.8,43.9,43.4,45,47,47,47.5,47.9,48.2,48,47.1,46.9,46.9,47.2,47.1,45.9,45.8,45.7,46.3,46.6,46.9,46.9,47.8,47,48.1,50.9,49.9,50.4,50.7,49.5,49.7,57.5,56.8,55.4,55.3,55.4,56,54.4,54.3,55,56.8,56,57.5,59.4,59.9,59.8,59.4],
    L = [42.1,43,42.6,42.7,43.6,43.9,44.2,46.4,47.5,45.6,46.3,47.5,47.9,44.8,45.3,43.5,42.1,43.6,45,45,45.2,44.2,44.1,44.5,41.8,38.7,37.8,38.2,38.8,36.8,36.3,36.5,38,38.9,40,38.5,38.6,38.5,38.9,37.7,38,39.7,40.1,39.8,39.5,38.6,38,38.9,37.6,37.4,37,37,37.5,39.1,40.2,41.4,39.5,39,39.3,39.1,40.4,40.2,39.9,40.5,39.7,39.2,38.7,37.9,39.1,39.4,39.9,41.8,43.3,43.1,43.7,43.6,43.3,44.5,45.5,41.9,40.9,40.8,42,42.5,43.4,43.8,43.6,43.7,43.4,43.8,44.6,45.6,45.4,45.1,44.2,42.5,42.9,43.7,44.6,45,44.3,44.2,43.8,42.9,44,43.2,41.7,41.6,39.3,40,40.8,41.4,43,42.5,41.9,43.2,45.3,46.1,45.7,46.6,47.3,46.8,46.2,46,45.5,45.7,45.5,44.3,44.3,44.8,45.5,45.9,45.9,46.1,46,45.9,46.6,47.3,48,49.1,48.8,47.8,47.6,49.7,55,54.1,53,53,53.3,52.6,52.6,54,53.6,54,55.5,56.8,58.4,58,57.5],
    C = [42.9,43.1,43.1,44.5,43.7,44.3,47,49.4,47.8,46.6,48.3,48.8,49.6,46.6,45.9,45.3,42.7,46.4,46.2,45.2,45.3,44.5,44.9,45.1,43,40,40.2,39.6,40.3,37.6,37.1,38.5,38.8,39.6,40.3,39.1,38.8,40.1,38.9,38.5,39.4,40.9,41.2,40.5,40.7,39.2,38.8,39,37.9,37.7,37.8,38.2,37.8,40.4,41.3,41.6,40.5,39.6,39.6,41.1,40.4,41.2,41.3,40.6,39.9,39.8,38.8,38.7,40,40.1,42.2,43.3,44.4,44.1,44.1,44.8,44.8,45.3,46.5,42.2,41.7,42.3,42.7,43.6,43.9,45,44.2,44.3,43.5,45,45.8,46.1,46.3,46.3,44.5,43.1,43.5,44.9,45,45.1,44.3,44.5,44,43.8,44.2,43.6,42.1,41.8,40.3,41,41.5,43.2,43.5,42.7,43.3,45,46.8,46.4,47.4,47.5,47.7,46.9,46.6,46.3,46,46.3,46.2,44.6,44.7,45.4,46.2,46.3,46,46.9,46.1,46.5,48.1,50.4,49,49.8,49,47.9,49.6,54.9,55.2,54.2,53.5,55.3,53.5,53.8,53.8,54.2,56.4,55.9,57.2,58.4,59.4,58.2,59.3];
  var N = C.length, P = [[7, 30, 50.24, 36.25, "27.8%"], [78, 108, 47.69, 39.27, "17.7%"], [120, 128, 48.2, 44.3, "8.1%"]], BUY = 137, c = api.canvas(), th = api.theme(), LOOP = 26;
  api.onTheme(function (t) { th = t; });
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, x0 = m ? 14 : w * 0.49, x1 = m ? w - 16 : w * 0.965, top = m ? 34 : h * 0.13, bot = h - (m ? 44 : h * 0.15), lo = 35, hi = 61, i, k;
    function X(i) { return x0 + (x1 - x0) * i / (N - 1); } function Y(p) { return bot - (bot - top) * (p - lo) / (hi - lo); }
    g.clearRect(0, 0, w, h); g.lineJoin = "round"; g.lineCap = "round"; g.textBaseline = "middle";
    // the first frame is the finished picture; after three seconds a light walks along the price once in a while
    var q = t < 3 ? -1 : ((t - 3) % LOOP) / 15 * (N - 1), at = q >= 0 && q <= N - 1 ? q : -1, bw = (x1 - x0) / N;
    // the three bands, from the high of each pullback to its low, held until the next one begins
    P.forEach(function (p, n) {
      var a = X(p[0]), b = X(n < 2 ? P[n + 1][0] : BUY), y0 = Y(p[2]), y1 = Y(p[3]), on = at >= p[0] && at < (n < 2 ? P[n + 1][0] : BUY), s = at < 0 ? 0 : on ? Math.min(1, (at - p[0]) / 6, 1) : 0;
      var br = 0.5 + 0.5 * Math.sin(t * 1.1 - n * 0.9), al = (th.dark ? [0.17, 0.27, 0.42] : [0.12, 0.21, 0.34])[n] + 0.015 * br + 0.10 * s;
      g.globalAlpha = al; g.fillStyle = th.accent; g.fillRect(a, y0, b - a, y1 - y0);
      g.globalAlpha = 0.85; g.strokeStyle = th.accent; g.lineWidth = 1.4; g.beginPath(); g.moveTo(a, y0); g.lineTo(b, y0); g.moveTo(a, y1); g.lineTo(b, y1); g.stroke();
    });
    // the bars
    for (i = 0; i < N; i++) { var past = i >= BUY, near = at >= 0 ? Math.max(0, 1 - Math.abs(at - i) / 7) : 0; g.globalAlpha = past ? 1 : 0.62 + 0.38 * near; g.strokeStyle = past ? th.accent : th.ink; g.lineWidth = Math.max(1, bw * (past ? 0.62 : 0.42)); g.beginPath(); g.moveTo(X(i), Y(H[i])); g.lineTo(X(i), Y(L[i])); g.stroke(); }
    // the pivot, from the last high to the day it breaks
    g.globalAlpha = 1; g.strokeStyle = th.ink; g.setLineDash([2, 5]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(120), Y(48.2)); g.lineTo(X(N - 1), Y(48.2)); g.stroke(); g.setLineDash([]);
    // the light
    if (at >= 0) { i = Math.min(N - 2, Math.floor(at)); k = C[i] + (C[i + 1] - C[i]) * (at - i); var lx = X(at), ly = Y(k), G = g.createRadialGradient(lx, ly, 0, lx, ly, 26); G.addColorStop(0, th.accent); G.addColorStop(1, "transparent"); g.globalAlpha = 0.5; g.fillStyle = G; g.beginPath(); g.arc(lx, ly, 26, 0, 7); g.fill(); g.globalAlpha = 1; g.fillStyle = th.accent; g.beginPath(); g.arc(lx, ly, 4.5, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = th.page; g.stroke(); }
    // words
    g.globalAlpha = 1; g.font = '600 ' + (m ? 14 : 16) + 'px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.ink; g.textAlign = "center";
    P.forEach(function (p, n) { var cx = (X(p[0]) + X(n < 2 ? P[n + 1][0] : BUY)) / 2; g.fillText("−" + p[4], n === 2 ? cx + 2 : cx, Y(p[3]) + (m ? 14 : 17)); });
    g.textAlign = "right"; g.fillStyle = th.accent; g.fillText("15 October: through the top", X(BUY) - (m ? 6 : 10), Y(m ? 55 : 54.5));
    g.fillStyle = th.ink2; g.font = '500 ' + (m ? 13 : 14) + 'px "Segoe UI", system-ui, sans-serif'; g.textAlign = m ? "center" : "right"; g.fillText("Netflix, April to November 2009", m ? w / 2 : x1, bot + (m ? 34 : h * 0.07));
  }, 0);
});
