// Cover: Berkshire's share price as a tree trunk. One ring per year-end, 1964 to 2025; the AREA inside a ring is what $1 of 1964 had become
// (yearly table, 2025 letter; research/edition2/warren-buffett/table.js). Same outline for every ring, so areas stay true.
TR.custom("warren-buffett-cover", function (el, data, api) {
  var W = [1,1.495,1.4442,1.6362,2.9092,3.4736,3.3138,5.9814,6.4659,6.3043,3.2341,3.3149,7.6011,11.158,12.776,25.872,34.358,45.283,62.672,105.92,103.06,199.62,227.97,238.45,379.86,701.21,539.23,731.2,949.09,1318.3,1647.9,2593.7,2754.5,3715.9,5655.6,4530.1,5735.1,6107.9,5875.8,6804.2,7096.8,7153.5,8877.5,11425,7792.1,8002.5,9715,9258.4,10814,14350,18225,15947,19678,23988,24660,27372,28029,36326,37779,43748,54903,60888];
  var N = W.length - 1, c = api.canvas(), th = api.theme(), top = W[N];
  api.onTheme(function (t) { th = t; });
  function shape(a) { return 1 + 0.020 * Math.sin(2 * a + 0.7) + 0.013 * Math.sin(3 * a + 2.1) + 0.006 * Math.sin(5 * a + 0.4); }
  function ring(g, x, y, r) { g.beginPath(); for (var i = 0; i <= 90; i++) { var a = i / 90 * 2 * Math.PI, q = r * shape(a); g[i ? "lineTo" : "moveTo"](x + q * Math.cos(a), y + q * Math.sin(a)); } g.closePath(); }
  function money(v) { v *= 1000; return v >= 1e6 ? "$" + (v / 1e6).toFixed(v >= 1e7 ? 0 : 1) + " million" : "$" + Math.round(v).toLocaleString("en-US"); }
  function at(p) { var i = Math.min(N - 1, Math.floor(p)), f = p - i; return W[i] * Math.pow(W[i + 1] / W[i], f); }
  // One round: the finished tree (HOLD s), a fold back to the pith (FOLD s), 61 years of growth (GROW s), and again. The finished tree stays visible underneath as a pale print.
  var HOLD = 13, FOLD = 1.2, GROW = 17, ROUND = HOLD + FOLD + GROW;
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, f = '500 ' + (m ? 14 : 15) + 'px "Segoe UI", system-ui, sans-serif';
    var R = m ? Math.min(h * 0.36, w * 0.42) : Math.min(h * 0.43, w * 0.215), x = m ? w * 0.5 : w * 0.745, y = m ? h * 0.51 : h * 0.47;
    g.clearRect(0, 0, w, h); g.lineJoin = "round";
    var u = t % ROUND, q = u - HOLD, p = N, now, done, k, r, a, hot = -1;
    if (q > 0 && q < FOLD) { q /= FOLD; p = N * (1 - q * q * (3 - 2 * q)); } else if (q >= FOLD) { q -= FOLD; p = Math.min(N, q < 5 ? q * 6 : 30 + (q - 5) * 31 / (GROW - 5)); }
    done = p >= N; now = at(p);
    if (done && t > 6 && u > (t < ROUND ? 6 : 3)) hot = 34 + Math.floor((u - (t < ROUND ? 6 : 3)) / 0.24); // a glint walks outwards over the rings since 1998
    function rad(v) { return R * Math.sqrt(v / top); }
    // the wood
    ring(g, x, y, R); g.fillStyle = th.accent; g.globalAlpha = th.dark ? 0.07 : 0.06; g.fill(); g.strokeStyle = th.accent; g.lineWidth = 1; g.globalAlpha = 0.34; g.stroke();
    if (!done) { for (k = 1; k < N; k++) { ring(g, x, y, rad(W[k])); g.globalAlpha = 0.2; g.stroke(); } ring(g, x, y, rad(W[34])); g.globalAlpha = 0.14; g.fill(); }
    ring(g, x, y, rad(now)); g.fillStyle = th.accent; g.globalAlpha = th.dark ? 0.13 : 0.11; g.fill();
    // the wood that grew after his 90th birthday (August 2020)
    if (p > 56) { ring(g, x, y, rad(now)); ring2(g, x, y, rad(W[56])); g.globalAlpha = th.dark ? 0.12 : 0.10; g.fill("evenodd"); }
    // the heart: 1964 to 1998
    ring(g, x, y, rad(Math.min(now, W[34]))); g.globalAlpha = 0.88; g.fill();
    // the rings
    for (k = 1; k <= Math.floor(p + 0.001); k++) {
      r = rad(W[k]); ring(g, x, y, r); g.strokeStyle = k <= 34 ? th.page : th.accent; a = k <= 34 ? 0.34 : 0.62;
      g.globalAlpha = k === hot ? 1 : a; g.lineWidth = k === hot ? 2.4 : k <= 34 ? 0.7 : W[k] < W[k - 1] ? 0.8 : 1.25; g.stroke();
    }
    if (!done) { ring(g, x, y, rad(now)); g.strokeStyle = th.accent; g.globalAlpha = 1; g.lineWidth = 2; g.stroke(); }
    // words
    g.font = f; g.textBaseline = "middle"; g.globalAlpha = 1; g.textAlign = "center";
    var yr = hot >= 1 && hot <= N ? hot : Math.round(p), v = hot >= 1 && hot <= N ? W[hot] : now;
    g.fillStyle = th.ink2; g.fillText("$1,000 in Berkshire, 1964 to " + (1964 + yr) + ": " + money(v), x, y + R * 1.06 + (m ? 20 : 26));
    if (p > 34) {
      var s = Math.min(1, (p - 34) / 3), rx = x - rad(W[34]) * 0.7, ry = y - rad(W[34]) * 0.55, lx = m ? x - R * 0.98 : x - R * 1.0, ly = m ? 15 : y - R * 1.0;
      g.globalAlpha = s; line(g, lx + 44, ly + 32, rx, ry); g.textAlign = "left"; g.fillStyle = th.ink; g.fillText("Lead over the index:", m ? 14 : lx - 26, ly); g.fillText("won by 1998", m ? 14 : lx - 26, ly + 19);
    }
    if (p > 58) {
      s = Math.min(1, (p - 58) / 3); g.globalAlpha = s; var ox = x + R * 0.62, oy = y - R * 0.60, tx = m ? w - 14 : Math.min(w - 22, x + R * 1.12);
      line(g, m ? w - 50 : tx - 60, m ? 47 : y - R * 1.0 + 13, ox, oy); g.textAlign = "right"; g.fillStyle = th.ink; if (m) { g.fillText("Half the money:", tx, 15); g.fillText("after 2020", tx, 34); } else g.fillText("Half the money: after 2020", tx, y - R * 1.0);
    }
    g.globalAlpha = 1;
  }, 0);
  function ring2(g, x, y, r) { for (var i = 90; i >= 0; i--) { var a = i / 90 * 2 * Math.PI, q = r * shape(a); g[i < 90 ? "lineTo" : "moveTo"](x + q * Math.cos(a), y + q * Math.sin(a)); } g.closePath(); }
  function line(g, x0, y0, x1, y1) { g.strokeStyle = th.ink2; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.beginPath(); g.arc(x1, y1, 2.6, 0, 7); g.fillStyle = th.ink; g.fill(); }
});
