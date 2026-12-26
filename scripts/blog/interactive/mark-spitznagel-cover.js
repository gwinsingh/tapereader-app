// Cover: every fall of the S&P 500 since 1927 and the climb it asks for. Below the line: how far the index stood under its last record (closing prices, deepest close in
// each of 330 equal slices of time). Above the line, on the same scale: the gain needed from there to get back. The marker falls into a pit and then climbs the hill
// that belongs to it, so the time it takes is in proportion to the way. Data: research/edition2/mark-spitznagel/cover-data.js.
TR.custom("mark-spitznagel-cover", function (el, data, api) {
  var D = [46,103,64,81,82,101,446,289,391,547,527,617,723,765,862,862,797,826,715,730,694,738,735,744,747,677,629,575,557,529,469,525,678,681,733,655,638,673,661,617,623,718,691,701,708,699,737,766,750,732,697,644,651,655,634,612,602,580,549,513,472,454,557,551,568,534,551,566,508,537,549,575,525,497,463,476,404,336,342,297,275,273,253,204,261,287,242,190,116,33,68,35,106,71,98,100,106,146,116,215,203,149,49,44,40,92,84,119,108,140,52,62,42,65,280,246,264,118,65,65,7,31,32,35,80,96,22,111,208,222,146,65,66,101,95,56,73,96,174,177,215,361,310,223,99,137,168,49,44,51,97,158,179,246,282,482,459,355,309,317,253,180,178,173,201,223,263,277,216,231,201,184,169,136,183,53,94,99,146,197,236,238,271,71,29,69,64,106,144,64,52,31,77,48,49,94,71,79,66,335,280,255,237,209,142,73,102,99,168,199,156,56,50,56,62,53,37,50,33,26,89,84,61,76,17,21,37,46,76,48,96,89,108,57,47,193,153,51,97,121,92,112,129,192,278,368,306,313,478,491,476,424,368,323,290,304,283,255,221,230,183,199,171,100,98,94,163,186,224,519,568,468,374,325,329,347,255,197,285,298,202,183,135,114,58,49,40,58,39,74,47,39,124,142,71,61,48,28,22,11,102,85,99,198,68,61,26,339,137,96,42,40,52,124,236,254,253,196,142,142,22,55,85,66,189,30,51,91,45,118];
  var S = [["9 March 2009", 0.8202, 0.568, "+131%"], ["23 March 2020", 0.9318, 0.339, "+51%"], ["1 June 1932", 0.0447, 0.862, "+624%"], ["3 October 1974", 0.4724, 0.482, "+93%"], ["9 October 2002", 0.7554, 0.491, "+97%"]];
  var c = api.canvas(), th = api.theme(), N = D.length; api.onTheme(function (t) { th = t; });
  function mix(hex, a) { var q = /^#(..)(..)(..)$/.exec(hex) || [0, "0f", "5e", "66"]; return "rgba(" + parseInt(q[1], 16) + "," + parseInt(q[2], 16) + "," + parseInt(q[3], 16) + "," + a + ")"; }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, i, f = 'px "Segoe UI", system-ui, sans-serif', fs = m ? 13.5 : 15;
    var L = m ? 14 : w * 0.5, R = m ? w - 14 : w - Math.max(24, w * 0.035), top = m ? 30 : 86, bot = m ? 26 : 56, u = (h - top - bot) / (6.24 + 0.9), y0 = top + 6.24 * u, bw = (R - L) / N, gr;
    function X(q) { return L + q * (R - L); }
    g.clearRect(0, 0, w, h);
    // hills: the climb still needed; pits: the fall
    function shape(fn) { g.beginPath(); g.moveTo(L, y0); for (i = 0; i < N; i++) { var y = fn(D[i] / 1000); g.lineTo(L + i * bw, y); g.lineTo(L + (i + 1) * bw, y); } g.lineTo(R, y0); g.closePath(); }
    gr = g.createLinearGradient(0, top, 0, y0); gr.addColorStop(0, mix(th.accent, 0.95)); gr.addColorStop(1, mix(th.accent, th.dark ? 0.5 : 0.62)); g.fillStyle = gr; shape(function (d) { return y0 - d / (1 - d) * u; }); g.fill();
    g.fillStyle = mix(th.orange, 0.92); shape(function (d) { return y0 + d * u; }); g.fill();
    g.strokeStyle = th.ink2; g.globalAlpha = 0.7; g.lineWidth = 1; g.beginPath(); g.moveTo(m ? 0 : L - 26, y0); g.lineTo(m ? w : R + 8, y0); g.stroke(); g.globalAlpha = 1;
    g.textBaseline = "middle"; g.textAlign = "left"; g.font = "500 " + (m ? 12.5 : 14) + f; g.lineWidth = 5; g.lineJoin = "round"; g.strokeStyle = th.page; [["the climb back", th.accent, y0 - 0.62 * u - 9], ["the fall", th.orange, y0 + 0.5 * u + 8]].forEach(function (z) { g.strokeText(z[0], X(0.285), z[2]); g.fillStyle = z[1]; g.fillText(z[0], X(0.285), z[2]); });
    // the marker: rest at the top of the climb, move on, fall, climb
    var P = 7.5, q = t / P, k = Math.floor(q) % S.length, a = (q - Math.floor(q)) * P, s = S[k], need = s[2] / (1 - s[2]), x = X(s[1]) + bw / 2, yp = y0 + s[2] * u, yt = y0 - need * u;
    var late = q >= 1, fall = late ? ease(a / 0.6) : 1, climb = late ? ease((a - 0.8) / (0.9 + need * 0.35)) : 1, y = climb > 0 ? yp + (yt - yp) * climb : y0 + (yp - y0) * fall, out = a > P - 0.5 ? (P - a) / 0.5 : 1, inn = late ? Math.min(1, a / 0.35) : 1, al = Math.min(out, inn);
    g.globalAlpha = al; g.lineCap = "round"; g.strokeStyle = th.orange; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + s[2] * u * fall); g.stroke();
    if (climb > 0) { g.strokeStyle = th.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(x, yp); g.lineTo(x, y); g.stroke(); }
    g.fillStyle = th.page; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); g.fillStyle = th.ink; g.beginPath(); g.arc(x, y, 4.4, 0, 7); g.fill();
    // words beside it, clear of the 1932 tower and of the edges
    var A = "fell " + Math.round(s[2] * 100) + "%", B = "needs " + s[3], big = m ? 15 : 18; g.font = "650 " + big + f; var wd = g.measureText(s[0]).width; g.font = "500 " + fs + f; var wb = g.measureText(A + "   " + B).width, W2 = Math.max(wd, wb), left = x + 12 + W2 > R, tx = need > 4 ? x + 26 : left ? Math.min(x + 6, R) - W2 : x - W2 / 2, ty = need > 4 ? top + 6 : Math.min(yt - 58, y0 - (m ? 92 : 150));
    g.textAlign = "left"; g.textBaseline = "top"; g.fillStyle = th.ink; g.font = "650 " + big + f; g.fillText(s[0], tx, ty); g.font = "500 " + fs + f; g.fillStyle = th.orange; g.fillText(A, tx, ty + big + 7); g.fillStyle = th.accent; g.globalAlpha = al * (climb > 0 ? 1 : 0); g.fillText(B, tx + g.measureText(A + "   ").width, ty + big + 7);
    if (need < 4) { g.globalAlpha = 0.3 * al; g.strokeStyle = th.ink; g.lineWidth = 1; g.beginPath(); g.moveTo(x, ty + big + fs + 14); g.lineTo(x, yt - 9); g.stroke(); }
    // years
    g.globalAlpha = 1; g.fillStyle = th.ink2; g.textAlign = "center"; g.font = "500 " + (m ? 12 : 13) + f; (m ? [1940, 1960, 1980, 2000, 2020] : [1930, 1945, 1960, 1975, 1990, 2005, 2020]).forEach(function (yr) { g.fillText(yr, X((yr - 1927.997) / 98.98), h - (m ? 18 : 30)); });
  }, 0.5);
});
