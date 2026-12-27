// Deal ten strong shares of a real quarter and hold them for three years. Two rules side by side: never sell, or sell each one at twice its price.
// Built by research/edition2/peter-thiel/pack.js from ten.src.js: edit the source, not this file. Each case: ticker, value of $1 when held, value when sold at the double (the money then follows the S&P 500).
TR.custom("peter-thiel-ten", function (el, data, api) {
  var D = /*TEN*/null, th = api.theme(), R = api.rng(data.seed || 7), hand = null, T = { n: 0, h: 0, d: 0, x: 0, half: 0, up: 0, hb: 0, db: 0 }, F = '"Segoe UI", system-ui, sans-serif';
  el.innerHTML = '<div class="ptt-head" aria-live="polite"></div><div class="ptt-pic"><canvas aria-hidden="true"></canvas></div><div class="ptt-res"></div><div class="ptt-b"><button type="button" class="ibtn" data-n="1">Deal ten</button><button type="button" class="ibtn" data-n="100">Deal 100 times</button></div><p class="ptt-sum"></p>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".ptt-pic"), cv = $("canvas"), g = cv.getContext("2d");
  function usd(v) { return "$" + Math.round(v * 1000).toString().replace(/\B(?=(\d{3})+$)/g, ","); }
  function deal(fix) { var q = D[fix != null ? fix : Math.floor(R() * D.length)], s = {}, a = []; while (a.length < 10) { var j = Math.floor(R() * q[2].length), c = q[2][j]; if (!s[c[0]]) { s[c[0]] = 1; a.push(c); } } a.sort(function (u, v) { return v[1] - u[1]; }); hand = { d: q[0], x: q[1], a: a, h: a.reduce(function (u, v) { return u + v[1]; }, 0) / 10, s: a.reduce(function (u, v) { return u + v[2]; }, 0) / 10 };
    T.n++; T.h += hand.h; T.d += hand.s; T.x += hand.x; if (hand.h > 1) { T.up++; if ((a[0][1] - 1) / 10 / (hand.h - 1) >= 0.5) T.half++; } if (hand.h > hand.x) T.hb++; if (hand.s > hand.x) T.db++; }
  function paint() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!w || !hand) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var a = hand.a, s = w < 520, x0 = s ? 52 : 64, x1 = w - (s ? 62 : 74), row = h / 10, max = Math.max(3, a[0][1], Math.max.apply(null, a.map(function (c) { return c[2]; }))), X = function (v) { return x0 + (x1 - x0) * Math.min(max, v) / max; };
    a.forEach(function (c, i) { var y = i * row, m = y + row / 2, up = c[1] >= 1; g.fillStyle = up ? th.accent : th.muted; g.globalAlpha = up ? 0.9 : 0.55; g.fillRect(x0, y + 4, Math.max(2, X(c[1]) - x0), row - 8); g.globalAlpha = 1; g.font = "600 " + (s ? 13 : 14) + "px " + F; g.textBaseline = "middle"; g.textAlign = "right"; g.fillStyle = th.ink; g.fillText(c[0], x0 - 8, m); g.textAlign = "left"; g.font = "500 " + (s ? 13 : 14) + "px " + F; g.fillStyle = th.ink2; var lx = X(c[1]) + 7, mk = X(c[2]); if (c[2] !== c[1] && mk > lx - 9 && mk < lx + 40) lx = mk + 7; g.fillText("$" + Math.round(c[1] * 100), lx, m); if (c[2] !== c[1]) { g.strokeStyle = th.ink; g.lineWidth = 2.4; g.beginPath(); g.moveTo(X(c[2]), y + 2); g.lineTo(X(c[2]), y + row - 2); g.stroke(); } });
    g.strokeStyle = th.ink; g.globalAlpha = 0.45; g.setLineDash([3, 4]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(X(1), 0); g.lineTo(X(1), h); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
  }
  function show() {
    var y = +hand.d.slice(0, 4), q = ["January", "April", "July", "October"][Math.floor((+hand.d.slice(5, 7) - 1) / 3)]; $(".ptt-head").textContent = "Bought in " + q + " " + y + ", $100 each. Three years later:";
    $(".ptt-res").innerHTML = "<div><b>" + usd(hand.h) + "</b><span>never sold</span></div><div><b>" + usd(hand.s) + "</b><span>each sold at the double</span></div><div><b>" + usd(hand.x) + "</b><span>S&amp;P 500</span></div>";
    $(".ptt-sum").textContent = T.n < 2 ? "A black mark: the share doubled on the way, was sold there, and the money followed the index to the end.".replace("black", th.dark ? "white" : "black") : "After " + T.n + " hands, on average: never sold " + usd(T.h / T.n) + ", sold at the double " + usd(T.d / T.n) + ", index " + usd(T.x / T.n) + ". In " + Math.round(100 * T.half / Math.max(1, T.up)) + "% of the winning hands one share made half the profit or more."; paint();
  }
  [].forEach.call(el.querySelectorAll("button"), function (b) { b.onclick = function () { for (var k = 0; k < +b.dataset.n; k++) deal(); show(); }; });
  api.onTheme(function (t) { th = t; show(); }); api.size(function () { paint(); }); deal(data.first); show();
});
