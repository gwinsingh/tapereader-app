// Cover: 742 purchases read from Kristjan Kullamägi's streams, October 2019 to November 2022, run by his written rules (our test, not his results).
// One tile per purchase, in order of time along the rows. A loss lies flat, a gain stands as a tower, height true to scale (% of the account, half a percent at risk).
// Data: research/edition2/kristjan-kullamagi/figure-data.js.
TR.custom("kristjan-kullamagi-cover", function (el, data, api) {
  var V = [-0.5,-0.4,-0.5,-0.5,-0.2,-0.5,1.5,-0.3,-0.6,-0.1,1.2,-0.5,-0.2,-0.4,-0.3,-0.2,-0.8,-0.6,-0.5,-0.2,-0.5,-0.4,-0.1,-0.3,0.4,0.1,-0.2,-0.3,-0.5,1.7,-0.5,-0.5,-0.2,6.4,6.2,6.3,-0.5,0.3,-0.5,-0.2,-0.5,-0.5,-0.5,1.4,0.1,-0.5,1,2.1,-0.1,-0.5,-0.5,0.2,-0.5,-0.1,-0.5,2,-0.5,1.1,-0.5,-0.5,-0.6,-0.5,-0.5,-0.5,0.4,-0.5,-0.3,0.2,-0.5,-0.5,-0.2,-0.5,-0.5,-0.4,-0.5,-0.1,-0.5,5,-0.2,-0.2,2,-0.4,-0.4,-0.5,-0.4,-0.3,0.2,-0.9,-0.5,-0.3,-0.5,-0.5,2.6,2.1,-0.5,-0.5,-0.5,-0.5,-0.6,-0.5,-0.5,-0.5,-0.6,-0.5,-0.5,2.5,-0.5,-0.5,-0.5,0.6,-0.5,-0.5,-0.5,-0.5,1.8,-0.5,-0.5,1.5,0.6,1,-0.5,-0.5,-0.1,-0.5,0.7,-1.2,0.8,1.5,0.4,-0.5,-0.5,1,0.1,-0.4,-0.1,-0.5,-0.5,-0.4,-0.5,11.5,1,-0.3,-0.5,2.2,48.3,-0.5,3.3,-0.4,-0.5,-0.5,12.2,-0.5,-1.2,-0.5,1.1,-0.5,0.1,-0.5,-0.5,-0.5,-0.5,-0.3,0.6,-0.5,0.6,-0.5,-0.7,1.8,-0.1,1.2,-0.6,-0.5,0.2,-0.5,-0.5,1.4,-0.2,1.9,-0.4,-0.5,-0.2,9,-0.5,-0.5,-0.5,0.7,-0.4,-0.5,-0.3,-0.2,-0.5,3.9,2.6,1.1,1.2,-0.3,-0.5,-0.5,-0.5,-0.5,6.5,0.3,4.4,-0.5,-0.5,-0.5,-0.2,-0.5,-1.7,0.1,-0.5,-0.5,1.6,-0.5,6.5,1.4,1,-0.5,4.3,-0.2,-0.3,-0.5,-0.5,-0.5,-0.5,-0.5,6.6,0.1,-0.1,-0.5,1.2,-0.4,-0.5,-0.5,-0.5,-0.5,-0.4,-0.6,-0.5,4.1,-0.3,1.3,-0.5,0.2,-0.5,-0.5,-0.5,-0.5,3.6,-0.3,0.6,-0.5,-0.3,-0.2,-0.3,-0.5,-0.5,-0.1,-0.1,-0.2,-0.5,0.1,2,-0.5,-0.5,2.8,1,-0.4,-0.3,-0.5,-0.4,-0.4,-0.5,-1.5,0.3,1,0.8,-0.3,-0.3,-0.2,-0.2,-0.5,-0.5,-0.3,-0.3,0.1,0.1,-0.2,-0.5,-0.3,-0.5,-0.5,-0.5,-0.5,-0.4,-0.7,-0.5,-0.2,-0.3,0.1,2,-0.3,-0.5,-0.3,0.7,1.3,1.5,3.6,-0.4,1.1,1.2,-0.5,-0.3,-0.5,-0.3,-0.5,-0.5,-0.5,-0.5,-0.3,-0.8,-0.4,0.1,-0.5,-0.3,-0.5,-0.5,-0.4,-0.5,-0.5,-0.4,-0.3,-0.3,-0.4,-0.5,16.8,-0.5,-0.1,-0.9,-0.3,-0.5,2.6,3.5,-0.5,-0.5,-0.5,0.6,-0.4,-0.1,-0.3,-0.4,1.2,1.4,-0.5,-0.4,-0.1,-0.1,0.4,-0.5,-0.5,-0.3,-0.5,-0.5,-0.5,-0.5,1.6,1.6,1,-0.5,-0.5,-0.5,-0.5,-0.4,-0.4,-0.5,0.2,-0.5,-0.5,0.5,0.5,0.5,-0.4,-0.5,3.7,-0.2,-0.5,-0.5,-0.5,-0.5,-0.5,-0.5,2.2,8.5,3.7,-0.3,-0.5,2.8,-0.5,-0.5,0.1,0.2,-0.5,-0.2,-0.3,4.2,-0.5,-0.5,-0.5,-0.5,-0.4,4.3,-0.2,-0.5,-0.1,-0.5,-0.2,-0.5,7.1,2.1,3.4,1,2.2,2.4,-0.5,0.8,2,-0.5,3.4,2,1.9,-0.5,3.8,1.4,-0.6,0.2,-0.5,-0.4,-0.5,0.1,-0.5,-0.5,-0.5,2,-0.5,-0.5,0.7,-0.5,2.7,-0.5,-0.5,-0.5,-0.2,-0.8,-0.5,0.4,-0.3,9.8,2.7,0.1,-0.4,-0.5,0.7,3.4,-0.5,-0.5,-0.5,-0.1,-0.5,-0.5,-0.1,-0.5,0.1,-0.2,-0.5,0.2,2.6,-0.5,-0.5,-0.5,-0.5,1.6,-0.5,-0.5,-0.5,-0.2,-0.4,-0.2,-0.1,-0.4,-0.5,-0.1,43.7,-0.3,-0.5,-0.5,0.7,-0.4,-0.5,-0.5,-0.5,-0.5,-0.5,-0.5,-0.5,-0.5,-0.5,-0.5,2.4,0.4,0.1,0.1,-0.2,-0.5,0.3,-0.5,-0.1,-0.2,-0.5,-0.2,-0.5,2.4,-0.5,-0.5,-0.2,-0.3,-0.3,-0.5,-0.5,-0.5,9.7,-0.3,-0.5,-0.5,-0.3,-0.5,-0.5,-0.4,-0.3,-0.8,-0.5,3,2.6,-0.5,0.1,0.2,-0.5,0.4,2.7,-0.5,1.3,3.4,-0.3,0.9,-0.5,-0.1,-0.5,-0.5,-0.4,-0.3,0.7,-0.2,-0.3,-0.3,-0.4,0.5,-0.1,-0.5,-0.5,-0.3,0.8,0.1,-0.5,-0.3,-0.3,-0.2,0.9,-0.4,-0.1,-0.5,-0.5,-0.5,-0.5,-0.5,-0.5,-0.4,-0.5,-0.3,-0.3,-0.5,-0.2,1.2,-0.5,-0.2,0.2,-0.3,1.1,-0.5,1.1,0.9,-0.3,0.3,-0.1,-0.4,-0.5,0.5,0.3,-0.5,-0.5,-0.5,-0.5,-0.5,0.9,-0.5,-0.5,-0.4,4.2,0.3,-0.5,-0.5,0.1,0.2,0.5,-0.5,-0.5,-0.4,1.6,-0.5,2.8,2.6,2.4,0.1,5.6,-0.5,-0.1,-0.5,-0.1,-0.5,-0.5,-0.5,-0.3,-0.5,-0.3,-0.7,14.7,0.3,-0.3,1.2,-0.4,-0.5,5.3,-0.5,3.7,0.8,0.7,1.5,-0.5,-0.5,2.7,0.3,-0.1,-0.1,2,-0.5,-0.9,-0.5,0.1,0.1,-0.5,-0.6,-0.1,-0.3,-0.1,-0.5,-0.5,-0.5,-0.1,-0.2,-0.5,0.2,-0.5,-0.5,-0.5,-0.3,-0.5,-0.5,-0.5,-0.5,-0.5,-0.5,-0.5,-0.3,-0.3,-0.5,-0.4,-0.5,-0.5,-0.6,-0.3,-0.5,0.8,-0.5,-0.5,-0.4,-0.5,-0.5,-0.5,-0.5,-0.4,-0.5,-0.5,-0.5,-0.5,-0.5,1.9,0.4,0.1,-0.5,-0.1,-0.2,-0.2,-0.5,-0.4,-0.5,-0.5,1.9,2.4,-0.5,-0.5,-0.5,-0.2,1.1,-0.1,-0.3,-0.3,-0.2,-0.5,-0.5,-0.5,0.6,-0.4,-0.4,-0.5], C = 28, N = V.length, R = Math.ceil(N / C), c = api.canvas(), th = api.theme(), base = document.createElement("canvas"), key = "";
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], TOP = [[144,"2020-05-07"],[491,"2021-02-24"],[335,"2020-11-04"],[643,"2021-10-25"],[150,"2020-05-11"],[139,"2020-05-05"]];
  api.onTheme(function (t) { th = t; key = ""; });
  function rgb(h) { var q = /^#(..)(..)(..)$/.exec(h) || [0, "4d", "6b", "12"]; return [1, 2, 3].map(function (i) { return parseInt(q[i], 16); }); }
  function mix(a, b, k) { a = rgb(a); b = rgb(b); return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(",") + ")"; }
  var G = {};
  function geo(w, h) {
    var m = w < 761, x0 = m ? 14 : w * 0.49, x1 = m ? w - 14 : w - Math.max(20, w * 0.03), tw = (x1 - x0) / ((C + R) / 2), low = m ? 40 : 74, topPad = m ? 62 : 104, fh = (C + R) * tw / 4;
    var y0 = h - low - fh; if (!m && y0 > h * 0.56) y0 = h * 0.56; // back corner of the field
    var i0 = TOP[0][0], cy = y0 + ((i0 % C) + Math.floor(i0 / C)) * tw / 4, k = (cy - topPad) / 48.3; if (!m) k = Math.min(k, 7.2);
    G = { m: m, tw: tw, x: x0 + R * tw / 2, y: y0, k: k, fh: fh, x0: x0, x1: x1 };
  }
  function at(i) { var a = i % C, b = Math.floor(i / C); return [G.x + (a - b) * G.tw / 2, G.y + (a + b) * G.tw / 4]; }
  function cell(g, i, hot) {
    var v = V[i], p = at(i), s = G.tw * 0.43, q = s / 2, H = v > 0 ? Math.max(1.5, v * G.k) : 0, x = p[0], y = p[1] + G.tw / 4, d = th.dark, a = th.accent;
    function rh(yy, f) { g.fillStyle = f; g.beginPath(); g.moveTo(x, yy - q); g.lineTo(x + s, yy); g.lineTo(x, yy + q); g.lineTo(x - s, yy); g.closePath(); g.fill(); }
    if (!H) { rh(y, d ? mix(th.page, "#ffffff", 0.17) : mix(th.page, "#3a3f33", 0.2)); return; }
    g.fillStyle = hot ? mix(a, th.ink, 0.28) : mix(a, d ? "#000000" : "#ffffff", d ? 0.42 : 0.12); g.beginPath(); g.moveTo(x - s, y); g.lineTo(x, y + q); g.lineTo(x, y + q - H); g.lineTo(x - s, y - H); g.closePath(); g.fill();
    g.fillStyle = hot ? mix(a, th.ink, 0.5) : mix(a, "#000000", d ? 0.22 : 0.26); g.beginPath(); g.moveTo(x + s, y); g.lineTo(x, y + q); g.lineTo(x, y + q - H); g.lineTo(x + s, y - H); g.closePath(); g.fill();
    rh(y - H, hot ? th.ink : mix(a, "#ffffff", d ? 0.12 : 0.42));
  }
  var order = V.map(function (_, i) { return i; }).sort(function (a, b) { return (a % C + Math.floor(a / C)) - (b % C + Math.floor(b / C)); });
  function ground(w, h) {
    var k = [w, h, th.dark, th.accent].join(); if (k === key) return; key = k; geo(w, h);
    var r = Math.min(2, window.devicePixelRatio || 1); base.width = Math.round(w * r); base.height = Math.round(h * r); var g = base.getContext("2d"); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); order.forEach(function (i) { cell(g, i, false); });
  }
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; ground(w, h); g.clearRect(0, 0, w, h); g.drawImage(base, 0, 0, w, h);
    var D = 4.5, n = Math.floor(t / D) % TOP.length, u = t / D - Math.floor(t / D), on = Math.min(1, (t < D ? 1 : u * 6), (1 - u) * 6), T = TOP[n], i = T[0], p = at(i), a0 = i % C, b0 = Math.floor(i / C), y = p[1] + G.tw / 4 - V[i] * G.k, m = G.m, F = 'px "Segoe UI", system-ui, sans-serif';
    g.globalAlpha = on; cell(g, i, true); g.globalAlpha = 1;
    order.forEach(function (j) { var a = j % C, b = Math.floor(j / C); if (a + b > a0 + b0 && Math.abs((a - b) - (a0 - b0)) < 2) cell(g, j, false); });
    // the label over the lit tower
    var A = "+" + Math.round(V[i]) + "% of the account", B = "one purchase, " + MON[+T[1].slice(5, 7) - 1] + " " + T[1].slice(0, 4), hw = m ? 78 : 92, tx = Math.max(G.x0 + hw, Math.min(G.x1 - hw, p[0])), q0 = at(TOP[0][0]), dx = p[0] - q0[0], up = m ? 28 : 34;
    if (n) { // the words stay in the empty sky beside the tallest tower, a thin line leads down
      tx = dx < 0 ? Math.min(q0[0] - hw - 12, Math.max(G.x0 + hw, p[0])) : Math.max(q0[0] + hw + 12, Math.min(G.x1 - hw, p[0])); var ly = q0[1] + G.tw / 4 - V[TOP[0][0]] * G.k + up + 12, lx = Math.max(tx - hw, Math.min(tx + hw, p[0]));
      g.globalAlpha = 0.55 * on; g.strokeStyle = th.ink2; g.lineWidth = 1; g.beginPath(); g.moveTo(lx, ly - 4); g.lineTo(p[0], y - G.tw / 4 - 2); g.stroke(); y = ly;
    }
    g.globalAlpha = on; g.textAlign = "center"; g.textBaseline = "alphabetic";
    g.fillStyle = th.ink; g.font = "650 " + (m ? 15.5 : 18) + F; g.fillText(A, tx, y - (m ? 28 : 34)); g.fillStyle = th.ink2; g.font = "500 " + (m ? 13.5 : 15) + F; g.fillText(B, tx, y - (m ? 11 : 14)); g.globalAlpha = 1;
    // what the field is
    g.fillStyle = th.ink2; g.font = "500 " + (m ? 13.5 : 15) + F; var yb = Math.min(h - 14, G.y + G.fh + (m ? 26 : 38)); g.fillText("Our test of 742 purchases: 535 lie flat as losses", (G.x0 + G.x1) / 2, yb);
  }, 1);
});
