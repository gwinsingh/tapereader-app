// Cover: every month of the one Jones fund whose monthly results are on file at the SEC (Tudor Fund For Employees, July 1990 to May 2004, after fees).
// Above the waterline a month's gain, below it a month's loss, on one scale. The dashed floor is his promise of 1988: never 10% down in a month. The light stops
// at the ten worst months of the S&P 500 in that time and shows both. Data: research/edition2/paul-tudor-jones/fund.js and pack.js.
TR.custom("paul-tudor-jones-cover", function (el, data, api) {
  /*DATA*/ var F = [-9.62,13.44,2.46,17.19,-1.87,3.83,3.96,-8.01,0.47,5.96,-0.75,7.95,-4.41,0.1,1.55,5.78,9.07,-1.76,9.61,6.07,8.13,3.02,-4.03,-6.88,-4.3,1.11,13.23,10.13,-3.1,-0.98,-2.8,-0.83,-1.45,-1.39,-2.99,0.98,1.59,0.05,1.23,2.57,1.02,4.12,4.61,-2.24,-0.23,-1.28,-1.64,5.62,-4.37,1.04,8.29,-3.58,2.04,-0.79,4.12,3.59,12.14,0.53,-3.96,-3.19,0.18,5.5,1.49,4.73,0.5,2.08,9.92,0.69,1.7,7.93,-2.5,-1.42,0.54,-0.99,-3.67,-0.34,-2.26,0.42,2.69,8.65,4.96,0.48,1.65,-0.4,3.49,3.94,-5.13,-1.55,4.33,1.74,-0.35,1.27,4.23,-4.32,-0.74,1.07,2.72,11.29,12.82,-0.2,-2.15,5.46,-4.05,6.31,-6.03,-2.46,-0.94,-1.46,3.39,2.05,0.07,4.52,4.49,2.01,-0.85,5.1,-7.98,-0.43,5.69,-3.87,-0.95,1.81,6.54,-1.92,8.34,11.7,-0.64,2.38,8.21,-4.11,1.26,3.2,4.45,5.87,4.07,2.05,-4.19,1.4,1.55,0.64,1.24,2.71,4.88,5.76,-2.26,-1.12,1.57,-0.54,4.08,1.31,-1.05,-2.71,-1.55,1.89,0.59,3.38,-2.15,2.56,8.3,-3.88,0.66,3.57,-0.14,0.58,7.67,0.39,-1.34], X = [-0.5,-9.4,-5.1,-0.7,6,2.5,4.2,6.7,2.2,0,3.9,-4.8,4.5,2,-1.9,1.2,-4.4,11.2,-2,1,-2.2,2.8,0.1,-1.7,3.9,-2.4,0.9,0.2,3,1,0.7,1,1.9,-2.5,2.3,0.1,-0.5,3.4,-1,1.9,-1.3,1,3.3,-3,-4.6,1.2,1.2,-2.7,3.1,3.8,-2.7,2.1,-4,1.2,2.4,3.6,2.7,2.8,3.6,2.1,3.2,0,4,-0.5,4.1,1.7,3.3,0.7,0.8,1.3,2.3,0.2,-4.6,1.9,5.4,2.6,7.3,-2.2,6.1,0.6,-4.3,5.8,5.9,4.3,7.8,-5.7,5.3,-3.4,4.5,1.6,1,7,5,0.9,-1.9,3.9,-1.2,-14.6,6.2,8,5.9,5.6,4.1,-3.2,3.9,3.8,-2.5,5.4,-3.2,-0.6,-2.9,6.3,1.9,5.8,-5.1,-2,9.7,-3.1,-2.2,2.4,-1.6,6.1,-5.3,-0.5,-8,0.4,3.5,-9.2,-6.4,7.7,0.5,-2.5,-1.1,-6.4,-8.2,1.8,7.5,0.8,-1.6,-2.1,3.7,-6.1,-0.9,-7.2,-7.9,0.5,-11,8.6,5.7,-6,-2.7,-1.7,0.8,8.1,5.1,1.1,1.6,1.8,-1.2,5.5,0.7,5.1,1.7,1.2,-1.6,-1.7,1.2];
  var wash = document.createElement("canvas"), washKey = "", N = F.length, c = api.canvas(), th = api.theme(), MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  api.onTheme(function (t) { th = t; });
  var stops = X.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 10).map(function (q) { return q[1]; }), first = stops[0];
  stops.sort(function (a, b) { return a - b; }); var k0 = stops.indexOf(first); stops = stops.slice(k0).concat(stops.slice(0, k0));
  function name(i) { var m = 6 + i; return MON[m % 12] + " " + (1990 + Math.floor(m / 12)); }
  function pc(v) { return (v < 0 ? "−" : "+") + Math.abs(v).toFixed(1) + "%"; }
  function tint(a) { var q = /^#(..)(..)(..)$/.exec(th.accent) || [0, "1d", "4e", "89"]; return "rgba(" + parseInt(q[1], 16) + "," + parseInt(q[2], 16) + "," + parseInt(q[3], 16) + "," + a + ")"; }
  function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, i, fs = m ? 13.5 : 15, font = 'px "Segoe UI", system-ui, sans-serif';
    var L = m ? 16 : w * 0.5, R = m ? w - 16 : w - Math.max(24, w * 0.035), step = (R - L) / N, bw = Math.max(1.2, step * 0.66), top = m ? 66 : 110, bot = m ? 34 : 70, u = (h - top - bot) / (17.2 + 14.8), y0 = top + 17.2 * u;
    g.clearRect(0, 0, w, h);
    // sky and water
    var x0 = m ? 0 : w * 0.38, d = th.dark, grd;
    var key = [w, h, d, th.accent].join(); if (key !== washKey) { // sky and water once per size, faded out towards the title
      washKey = key; wash.width = Math.ceil(w); wash.height = Math.ceil(h); var q0 = wash.getContext("2d");
      grd = q0.createLinearGradient(0, y0 - 11 * u, 0, y0); grd.addColorStop(0, tint(0)); grd.addColorStop(1, tint(d ? 0.16 : 0.10)); q0.fillStyle = grd; q0.fillRect(0, y0 - 11 * u, w, 11 * u);
      grd = q0.createLinearGradient(0, y0, 0, h); grd.addColorStop(0, tint(d ? 0.13 : 0.10)); grd.addColorStop(1, tint(d ? 0.30 : 0.24)); q0.fillStyle = grd; q0.fillRect(0, y0, w, h - y0);
      if (!m) { q0.globalCompositeOperation = "destination-in"; grd = q0.createLinearGradient(x0, 0, L + 60, 0); grd.addColorStop(0, "rgba(0,0,0,0)"); grd.addColorStop(0.5, "rgba(0,0,0,0.3)"); grd.addColorStop(1, "rgba(0,0,0,1)"); q0.fillStyle = grd; q0.fillRect(0, 0, w, h); q0.globalCompositeOperation = "source-over"; }
    }
    g.drawImage(wash, 0, 0, w, h);
    g.strokeStyle = th.dark ? th.accent : "#ffffff"; g.lineCap = "round"; g.lineWidth = 1.2; for (i = 0; i < 34; i++) { var dd = Math.pow((i * 0.618034) % 1, 1.5), yy = y0 + 5 + dd * (h - y0 - 14), len = 8 + 46 * dd, span = R - L + 60, xx = L - 20 + ((i * 97.3 + t * (3 + 7 * dd) * (i % 2 ? 1 : -1)) % span + span) % span; g.globalAlpha = (d ? 0.20 : 0.75) * (0.55 + 0.45 * Math.sin(t * 0.7 + i * 1.7)); g.beginPath(); g.moveTo(xx, yy); g.lineTo(Math.min(w - 4, xx + len), yy); g.stroke(); } g.lineCap = "butt"; g.globalAlpha = 1;
    // the light: which stop
    var D = 4.2, q = t / D, a = Math.floor(q) % stops.length, b = (a + 1) % stops.length, f = ease((q - Math.floor(q) - 0.72) / 0.28), lx = stops[a] + (stops[b] - stops[a]) * f, on = 1 - Math.min(1, f * 3) + Math.max(0, f * 3 - 2), hot = stops[f < 0.5 ? a : b];
    // months
    for (i = 0; i < N; i++) {
      var x = L + i * step + (step - bw) / 2, near = Math.exp(-Math.pow((i - lx) / 2.6, 2)), v = F[i]; g.fillStyle = th.accent;
      if (v >= 0) { g.globalAlpha = Math.min(1, 0.8 + 0.2 * near); g.fillRect(x, y0 - v * u, bw, v * u); if (near > 0.05) { g.fillStyle = th.ink; g.globalAlpha = 0.55 * near; g.fillRect(x, y0 - v * u, bw, v * u); } }
      else { var H = -v * u, cx = x + bw / 2; grd = g.createLinearGradient(0, y0, 0, y0 + 10 * u); grd.addColorStop(0, tint(0.95)); grd.addColorStop(1, tint(d ? 0.55 : 0.5)); g.strokeStyle = grd; g.globalAlpha = 1; g.lineWidth = bw; g.beginPath(); g.moveTo(cx, y0); for (var s = 3; s < H + 3; s += 3) { var sd = Math.min(s, H); g.lineTo(cx + Math.sin(sd * 0.11 - t * 1.6 + i * 0.5) * Math.min(1.1, sd * 0.014), y0 + sd); } g.stroke(); }
    }
    g.globalAlpha = 0.85; g.strokeStyle = th.accent; g.lineWidth = 1.2; g.beginPath(); g.moveTo(m ? 0 : L - 34, y0); g.lineTo(m ? w : R + 10, y0); g.stroke();
    // the floor
    var yf = y0 + 10 * u; g.setLineDash([6, 5]); g.globalAlpha = 0.8; g.strokeStyle = th.ink2; g.lineWidth = 1.2; g.beginPath(); g.moveTo(m ? 0 : L - 34, yf); g.lineTo(m ? w : R + 10, yf); g.stroke(); g.setLineDash([]);
    g.font = "500 " + fs + font; g.textBaseline = "top"; g.textAlign = "left"; g.fillStyle = th.ink2; g.globalAlpha = 1; g.fillText(m ? "−10%, his limit" : "−10%: his limit for any month", m ? 16 : L - 34, yf + 6);
    // the index's month, falling beside the fund's
    var hx = L + (hot + 0.5) * step, iv = X[hot], fv = F[hot]; g.globalAlpha = on; g.strokeStyle = th.orange; g.lineWidth = 2.6; g.beginPath(); g.moveTo(hx, y0); g.lineTo(hx, y0 - iv * u); g.stroke(); g.fillStyle = th.orange; g.beginPath(); g.arc(hx, y0 - iv * u, 4.2, 0, 7); g.fill();
    g.fillStyle = th.ink; g.beginPath(); g.arc(hx, y0 - fv * u, 3.6, 0, 7); g.fill();
    // words
    var tx = Math.max(L + (m ? 108 : 124), Math.min(R - (m ? 108 : 124), hx)), ty = m ? 10 : top - 74; g.textAlign = "center"; g.font = "650 " + (m ? 15 : 17) + font; g.fillText(name(hot), tx, ty);
    g.font = "500 " + fs + font; var A = "staff fund " + pc(fv), B = "S&P 500 " + pc(iv), wa = g.measureText(A).width, wb = g.measureText(B).width, G = 14, s0 = tx - (wa + wb + G) / 2; g.textAlign = "left"; g.fillStyle = th.accent; g.fillText(A, s0, ty + 23); g.fillStyle = th.orange; g.fillText(B, s0 + wa + G, ty + 23);
    g.globalAlpha = 0.25 * on; g.strokeStyle = th.ink; g.lineWidth = 1; g.beginPath(); g.moveTo(hx, ty + 44); g.lineTo(hx, y0 - Math.max(0, fv) * u - 6); g.stroke();
    // years
    g.globalAlpha = 1; g.fillStyle = th.ink2; g.textAlign = "center"; g.font = "500 " + (m ? 12 : 13) + font; (m ? [1992, 1996, 2000, 2004] : [1991, 1993, 1995, 1997, 1999, 2001, 2003]).forEach(function (y) { var p = L + ((y - 1990) * 12 - 6 + 0.5) * step; if (p < R - 12) g.fillText(y, p, h - (m ? 20 : 34)); });
    g.globalAlpha = 1;
  }, 0.5);
});
