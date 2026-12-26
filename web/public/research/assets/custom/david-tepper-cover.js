// Cover: Bank of America, daily closes 16 January to 31 December 2009 (Yahoo Finance), and the share price implied by the Treasury's paper of 25 February 2009:
// $6.24 = the average close of the 20 sessions to 9 February, less 10%. Coloured: the gap while the share stood below the paper. Data line made by research/edition2/david-tepper/export.js.
TR.custom("david-tepper-cover", function (el, data, api) {
  var P = /*DATA*/[7.18,5.1,6.68,5.71,6.24,6,6.5,7.39,6.78,6.58,6,5.3,4.7,4.84,6.13,6.89,5.56,6.07,5.87,5.57,4.9,4.57,3.93,3.79,3.91,4.73,5.16,5.32,3.95,3.63,3.65,3.59,3.17,3.14,3.75,4.79,4.93,5.85,5.76,6.18,6.27,7.67,6.93,6.19,7.8,7.22,7.7,7.58,7.34,6.03,6.82,7.05,7.24,7.6,7.48,7.36,7.06,9.55,11.02,10.09,10.44,10.34,10.6,8.02,8.76,8.26,8.82,9.1,8.92,8.15,8.68,8.93,8.7,10.38,10.84,12.69,13.51,14.17,12.94,12.26,11.01,11.31,10.67,11.73,11.25,11.49,11.41,11.07,10.98,10.91,11.3,11.27,11.21,11.41,11.21,11.87,11.86,12.06,12.06,11.98,12.97,13.72,13.33,12.73,12.3,12.9,13.22,11.94,12.23,12.35,12.35,12.75,13.19,13.2,13.05,12.64,12.15,12.15,11.84,11.97,11.88,12.99,12.91,13.42,13.17,12.89,12.24,12.19,12.23,12.69,12.51,13.09,13.34,13.52,13.97,14.79,15.32,15.64,16.66,16.7,16.42,16.68,15.85,15.93,17,17.39,16.56,16.9,16.75,17.14,17.46,17.35,17.75,17.79,17.92,17.98,17.59,16.46,16.27,16.84,17.09,17.02,17.04,17.22,16.97,16.99,16.79,17.25,17.61,17.63,17.25,17.61,17.5,16.98,16.6,17.22,17.16,16.92,16.21,16.34,16.96,17,17.35,17.33,17.5,18.03,17.81,18.59,18.1,17.26,17.16,17.01,16.51,16.52,16.22,15.4,15.45,15.01,15.73,14.58,14.63,14.8,14.7,15.13,15.05,15.77,16.03,16.43,16.06,15.98,15.87,15.77,16.35,16.08,16.09,16.29,16.1,15.95,15.47,15.85,15.9,15.65,15.76,16.28,15.89,15.41,15.39,15.21,15.63,15.63,15.19,15.28,14.86,15.03,15.28,15.33,15.19,15.25,15.29,15.12,15.07,15.06]/*END*/, K = 6.24, D = 26, n = P.length, lo = 2.2, hi = 21, c = api.canvas(), th = api.theme(), X, Y;
  var cross = 0; for (var q = D + 1; q < n; q++) if (P[q] > K) { cross = q; break; }
  function lab(g, s, x, y, col, al, f) { g.font = f; g.textAlign = al; g.lineWidth = 5; g.lineJoin = "round"; g.strokeStyle = th.page; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); }
  function draw(t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight; if (!g || !w) return; g.clearRect(0, 0, w, h);
    var m = w < 761, x0 = m ? 14 : w * 0.49, x1 = w - (m ? 14 : 36), y0 = m ? 26 : h * 0.13, y1 = h - (m ? 34 : h * 0.13), i;
    X = function (k) { return x0 + k / (n - 1) * (x1 - x0); }; Y = function (v) { return y1 - Math.log(v / lo) / Math.log(hi / lo) * (y1 - y0); };
    // the gap below the paper, from the day it was published
    g.fillStyle = th.accent; g.globalAlpha = th.dark ? 0.6 : 0.5; g.beginPath(); g.moveTo(X(D), Y(K)); for (i = D; i < cross; i++) g.lineTo(X(i), Y(Math.min(K, P[i]))); g.lineTo(X(cross - 0.5), Y(K)); g.closePath(); g.fill();
    // the paper
    g.globalAlpha = 1; g.strokeStyle = th.accent; g.lineWidth = m ? 2 : 2.5; g.beginPath(); g.moveTo(X(D), Y(K)); g.lineTo(x1, Y(K)); g.stroke(); g.fillStyle = th.accent; g.beginPath(); g.arc(X(D), Y(K), m ? 4 : 5, 0, 7); g.fill();
    // the share
    g.strokeStyle = th.ink; g.lineWidth = m ? 1.9 : 2.4; g.lineJoin = "round"; g.beginPath(); for (i = 0; i < n; i++) i ? g.lineTo(X(i), Y(P[i])) : g.moveTo(X(i), Y(P[i])); g.stroke();
    // a slow walker, and its distance to the paper
    var pos = t < 0.3 || api.still() ? 33 : 33 + (t * 7) % (n - 1 - 33 + 30); if (pos > n - 1) pos = n - 1; i = Math.floor(pos); var v = P[i] + (P[Math.min(n - 1, i + 1)] - P[i]) * (pos - i), r = m ? 5 : 6;
    g.strokeStyle = th.ink2; g.lineWidth = 1.2; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(X(pos), Y(v)); g.lineTo(X(pos), Y(K)); g.stroke(); g.setLineDash([]);
    g.fillStyle = th.page; g.beginPath(); g.arc(X(pos), Y(v), r, 0, 7); g.fill(); g.strokeStyle = th.ink; g.lineWidth = 2; g.stroke();
    var F = (m ? "600 13px " : "600 15px ") + '"Segoe UI", system-ui, sans-serif', fs = m ? 13 : 15;
    lab(g, "$" + v.toFixed(2), X(pos) + (pos > n - 24 ? -12 : 0), v < K ? Y(3.14) + fs + 12 : Y(v) - 14, th.ink, pos > n - 24 ? "right" : "center", F);
    lab(g, "The price in the government's paper: $6.24", x1, Y(K) + fs + 9, th.accent, "right", F);
    lab(g, "Bank of America, 2009", x1, Y(hi) + (m ? -2 : 0), th.ink, "right", F);
  }
  api.onTheme(function (t) { th = t; draw(api.t); }); api.size(function () { draw(api.t); }); draw(0); api.loop(draw, 0);
});
