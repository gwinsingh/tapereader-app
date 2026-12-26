// Cover: his listed shares as a hanging mobile. Disc area = dollars held on 30 Sept 2026 (Form 13F-HR of Pershing Square Inc., 16 Nov 2026; $bn).
// Every beam hangs from its true balance point: arm lengths are computed from the weights. Beam and string lengths were searched by
// research/edition2/bill-ackman/cover-layout.js so that nothing collides while it turns (one layout for wide screens, one for phones).
TR.custom("bill-ackman-cover", function (el, data, api) {
  // [left, right, beam length, string of the left end, string of the right end]; a leaf is [name, $bn]
  var WIDE = [0.537, 0.98, 0.078, [[[["ICE",1.01],["Meta",2.05],0.2,0.126,0.074],[[["Howard Hughes",2.05],[["Visa",1.03],[["Amazon",2.12],["S&P Global",1.02],0.11,0.231,0.09],0.11,0.231,0.109],0.303,0.164,0.33],["Mastercard",1.04],0.217,0.061,0.264],0.187,0.025,0.025],[[["Netflix",1.07],[[[["Brookfield",1.87],["Uber",2.35],0.11,0.265,0.025],["Alcon",0.95],0.231,0.051,0.206],["Burger King",1.56],0.149,0.214,0.068],0.43,0.222,0.176],["Microsoft",2.08],0.142,0.06,0.025],0.44,0.025,0.03]];
  var PHONE = [0.487, 0.84, 0.082, [[[["Alcon",0.95],[["S&P Global",1.02],["Visa",1.03],0.183,0.354,0.025],0.159,0.256,0.053],[["Uber",2.35],[[["Howard Hughes",2.05],["Microsoft",2.08],0.2,0.07,0.025],["Brookfield",1.87],0.11,0.36,0.025],0.176,0.194,0.025],0.203,0.053,0.074],[["Amazon",2.12],[["Mastercard",1.04],[[[["Netflix",1.07],["Meta",2.05],0.11,0.173,0.025],["Burger King",1.56],0.17,0.238,0.386],["ICE",1.01],0.182,0.176,0.176],0.132,0.036,0.025],0.27,0.025,0.054],0.391,0.12,0.025]];
  var c = api.canvas(), th = api.theme(), n; api.onTheme(function (t) { th = t; });
  function weigh(o) { if (o.length === 2) { o.leaf = 1; return (o.w = o[1]); } o.id = ++n; o.w = weigh(o[0]) + weigh(o[1]); return o.w; }
  [WIDE, PHONE].forEach(function (L) { n = 0; weigh(L[3]); });
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, S = m ? PHONE : WIDE, foot = m ? 30 : 34, U = Math.min(m ? w * 0.99 : w * 0.56, (h - foot) / S[1]), k = S[2] / Math.sqrt(2.35) * U, X0 = m ? (w - U) / 2 : w - U - Math.max(8, w * 0.012), discs = [];
    g.clearRect(0, 0, w, h); g.lineCap = "round"; g.textAlign = "center"; g.textBaseline = "middle";
    function string(x, y0, y1) { g.strokeStyle = th.ink2; g.globalAlpha = 0.6; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); }
    function hang(o, x, y, z) {
      if (o.leaf) { discs.push([o, x, y, z]); return; }
      var ph = 0.42 * Math.sin(t * (0.10 + 0.017 * o.id) + o.id * 1.9), L = o[2] * U, a = o[1].w / o.w * L, b = L - a, x0 = x - a * Math.cos(ph), x1 = x + b * Math.cos(ph), up = L * 0.045 + 2;
      g.strokeStyle = th.ink; g.globalAlpha = 0.92; g.lineWidth = m ? 1.5 : 2; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y - up * 2, x1, y); g.stroke();
      string(x0, y, y + o[3] * U); hang(o[0], x0, y + o[3] * U, z - a * Math.sin(ph)); string(x1, y, y + o[4] * U); hang(o[1], x1, y + o[4] * U, z + b * Math.sin(ph));
    }
    var X = X0 + S[0] * U; string(X, 0, 0.03 * U - 3); hang(S[3], X, 0.03 * U, 0);
    discs.sort(function (p, q) { return p[3] - q[3]; }).forEach(function (d) {
      var o = d[0], r = k * Math.sqrt(o.w), x = d[1], y = d[2] + r, f = m ? 9.5 : 12, parts = o[0].split(" ");
      g.globalAlpha = 1; g.fillStyle = th.page; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = th.accent; g.globalAlpha = 0.9 + 0.1 * Math.max(-1, Math.min(1, d[3] / (U * 0.12))); g.fill(); g.globalAlpha = 1;
      do { g.font = "600 " + f + 'px "Segoe UI", system-ui, sans-serif'; var wide = Math.max.apply(null, parts.map(function (s) { return g.measureText(s).width; })); if (wide < r * 1.84) break; f -= 0.5; } while (f > 7.5);
      g.fillStyle = th.page; parts.forEach(function (s, i) { g.fillText(s, x, y + (i - (parts.length - 1) / 2) * (f + 1.5)); });
    });
    g.fillStyle = th.ink2; g.font = '500 ' + (m ? 13 : 14) + 'px "Segoe UI", system-ui, sans-serif'; g.textAlign = m ? "center" : "right";
    g.fillText(m ? "Thirteen shares. Area = dollars held, Sept 2026" : "Thirteen shares, 30 September 2026. Area = dollars held", m ? w / 2 : w - 28, h - (m ? 13 : 18));
  }, 3);
});
