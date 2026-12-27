// One $50,000 account, 100 trades that pay 2 to 1, four sizes. Exact arithmetic: the number of winners (45 or 40) is fixed, only their order is drawn, so the end values are
// 50000·(1 + 2f)^w·(1 − f)^(100 − w) and do not depend on the order. Checked in research/edition2/ed-thorp/fifty.js.
TR.custom("ed-thorp-fifty", function (el, data, api) {
  var S = [["1%", 0.01], ["8.75%, half Kelly", 0.0875], ["17.5%, Kelly", 0.175], ["35%, twice Kelly", 0.35]], w = 40, seed = 1961, th = api.theme(), D = document, paths, falls;
  el.classList.add("edt-mod");
  el.innerHTML = '<div class="edt-btn"><button type="button" class="ibtn">40 winners in 100</button><button type="button" class="ibtn">45, as the log said</button><button type="button" class="ibtn">Shuffle the order</button></div><div class="edt-pic edf-pic"></div><div class="edf-key"></div><p class="edt-say" aria-live="polite"></p>';
  var B = el.querySelectorAll(".ibtn"), box = el.querySelector(".edt-pic"), key = el.querySelector(".edf-key"), say = el.querySelector(".edt-say"), cv = D.createElement("canvas"); cv.setAttribute("aria-hidden", "true"); box.appendChild(cv); var g = cv.getContext("2d");
  function usd(v) { return "$" + (v >= 1000 ? Math.round(v / 100) * 100 : Math.round(v / 10) * 10).toLocaleString("en-US"); }
  function col(i) { return [th.ink2, th.blue, th.orange, th.accent][i]; }
  function deal() {
    var r = api.rng(seed), a = [], i, j, t; for (i = 0; i < 100; i++) a.push(i < w); for (i = 99; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    falls = []; paths = S.map(function (s) { var e = 50000, top = e, d = 0, p = [e]; a.forEach(function (x) { e *= x ? 1 + 2 * s[1] : 1 - s[1]; top = Math.max(top, e); d = Math.max(d, 1 - e / top); p.push(e); }); falls.push(d); return p; });
  }
  function draw() {
    var W = box.clientWidth, H = box.clientHeight, q = Math.min(2, window.devicePixelRatio || 1); if (!W) return; cv.width = W * q; cv.height = H * q; g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, W, H);
    var lo = 1e9, hi = 0; paths.forEach(function (p) { p.forEach(function (v) { lo = Math.min(lo, v); hi = Math.max(hi, v); }); }); lo = Math.log10(Math.min(500, lo)) - 0.1; hi = Math.log10(Math.max(200000, hi)) + 0.1;
    var x0 = 54, x1 = W - 74, y0 = 8, y1 = H - 30; function X(i) { return x0 + (x1 - x0) * i / 100; } function Y(v) { return y1 - (y1 - y0) * (Math.log10(v) - lo) / (hi - lo); }
    g.font = "500 13.5px 'Segoe UI', system-ui, sans-serif"; g.textBaseline = "middle"; g.lineWidth = 1;
    [100, 1000, 10000, 100000, 1000000, 10000000].forEach(function (v) { var y = Y(v); if (y < y0 || y > y1) return; g.strokeStyle = th.line; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); g.fillStyle = th.ink2; g.textAlign = "right"; g.fillText(v >= 1e6 ? "$" + v / 1e6 + "m" : v >= 1000 ? "$" + v / 1000 + "k" : "$" + v, x0 - 7, y); });
    g.strokeStyle = th.ink2; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(x0, Y(50000)); g.lineTo(x1, Y(50000)); g.stroke(); g.setLineDash([]);
    g.fillStyle = th.ink2; g.textAlign = "center"; [0, 50].forEach(function (i) { g.fillText(i ? i : "trade 0", Math.max(X(i), 26), H - 11); }); g.fillText("100", x1, H - 11);
    paths.forEach(function (p, i) { g.strokeStyle = col(i); g.lineWidth = i === 3 ? 3 : 2.2; g.lineJoin = "round"; g.beginPath(); p.forEach(function (v, k) { g[k ? "lineTo" : "moveTo"](X(k), Y(v)); }); g.stroke(); });
    var L = paths.map(function (p, i) { return { i: i, v: p[100], y: Y(p[100]) }; }).sort(function (a, b) { return a.y - b.y; }); L.forEach(function (o, k) { if (k) o.y = Math.max(o.y, L[k - 1].y + 18); }); var over = L[3].y - (y1 - 4); if (over > 0) { L[3].y -= over; for (var k = 2; k >= 0; k--) L[k].y = Math.min(L[k].y, L[k + 1].y - 18); }
    g.textAlign = "left"; L.forEach(function (o) { g.fillStyle = col(o.i); g.font = "700 13.5px 'Segoe UI', system-ui, sans-serif"; g.fillText(usd(o.v), x1 + 6, o.y); });
    key.innerHTML = S.map(function (s, i) { return '<div><i style="background:' + col(i) + '"></i><span>Risk ' + s[0] + "</span><b>" + usd(paths[i][100]) + "</b><em>worst fall " + (falls[i] > 0.99 ? (Math.floor(falls[i] * 1000) / 10).toFixed(1) : Math.round(falls[i] * 100)) + "%</em></div>"; }).join("");
  }
  function show() {
    deal(); B[0].setAttribute("aria-pressed", String(w === 40)); B[1].setAttribute("aria-pressed", String(w === 45));
    say.textContent = w === 40 ? "Five winners fewer than the log promised. The half size ends above the full size, and twice the full size is ruin." : "The log was exactly right. Even so, twice the best size ends below the account that risked 1%.";
    draw();
  }
  B[0].onclick = function () { w = 40; show(); }; B[1].onclick = function () { w = 45; show(); }; B[2].onclick = function () { seed++; show(); };
  api.onTheme(function (t) { th = t; draw(); }); api.size(draw); show();
});
