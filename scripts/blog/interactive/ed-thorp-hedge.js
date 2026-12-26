// The Kaufman and Broad hedge of late 1970 (Thorp, "Portfolio choice and the Kelly criterion", 1971/1975, Fig. 2 and text): 15,000 warrants bought near $17,
// 11,200 shares sold short near $38. The price of the warrant follows the lines he fitted to its history
// (0.455 S up to 38, S - 21.67 from 44). Between them the ends are joined; the slope of that join, 0.84, is the slope he prints.
TR.custom("ed-thorp-hedge", function (el, data, api) {
  var S = 58, LO = 15, HI = 70, D = document, th = api.theme(), pic;
  function wp(s) { return s <= 38 ? 0.455 * s : s < 44 ? 17.29 + 0.84 * (s - 38) : s - 21.67; }
  function legs(s) { var a = 15000 * (wp(s) - 17), b = -11200 * (s - 38); return [a, b, a + b]; }
  function usd(v) { v = Math.round(v / 1000) * 1000; return (v < 0 ? "−$" : v > 0 ? "+$" : "$") + Math.abs(v).toLocaleString("en-US"); }
  el.classList.add("edt-mod");
  el.innerHTML = '<div class="edt-top"><div class="edt-n"><b></b><span><i class="edt-k1"></i>15,000 warrants, bought</span></div><div class="edt-n"><b></b><span><i class="edt-k2"></i>11,200 shares, sold short</span></div><div class="edt-n edt-hot"><b></b><span><i class="edt-k3"></i>both together</span></div></div><div class="edt-pic"></div>' +
    '<label class="islide"><span>Price of the stock</span><output></output><input type="range" min="15" max="70" step="0.5"></label><div class="edt-btn"><button type="button" class="ibtn">Half the price: $19</button><button type="button" class="ibtn">No change: $38</button><button type="button" class="ibtn">What happened: $58</button></div><p class="edt-say" aria-live="polite"></p>';
  var N = el.querySelectorAll(".edt-n b"), out = el.querySelector("output"), inp = el.querySelector("input"), say = el.querySelector(".edt-say"), B = el.querySelectorAll(".ibtn"), box = el.querySelector(".edt-pic"), cv = D.createElement("canvas"); cv.setAttribute("aria-hidden", "true"); box.appendChild(cv); var g = cv.getContext("2d");
  function draw() {
    var w = box.clientWidth, h = box.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), m = w < 560; if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var x0 = m ? 46 : 60, x1 = w - 8, y0 = 10, y1 = h - 26, T = 500000; function X(s) { return x0 + (x1 - x0) * (s - LO) / (HI - LO); } function Y(v) { return y0 + (y1 - y0) * (T - v) / (2 * T); }
    g.font = "500 13.5px 'Segoe UI', system-ui, sans-serif"; g.textBaseline = "middle"; g.lineWidth = 1;
    [-400, -200, 0, 200, 400].forEach(function (v) { g.strokeStyle = v ? th.line : th.axis; g.beginPath(); g.moveTo(x0, Y(v * 1000)); g.lineTo(x1, Y(v * 1000)); g.stroke(); g.fillStyle = th.ink2; g.textAlign = "right"; g.fillText((v < 0 ? "−" : v > 0 ? "+" : "") + Math.abs(v) + "k", x0 - 7, Y(v * 1000)); });
    g.textAlign = "center"; [20, 30, 40, 50, 60, 70].forEach(function (s) { g.fillText("$" + s, Math.min(X(s), x1 - 12), h - 10); });
    var COL = [th.blue, th.orange, th.accent]; [0, 1, 2].forEach(function (k) { g.strokeStyle = COL[k]; g.lineWidth = k === 2 ? 3.4 : 2; g.beginPath(); for (var s = LO; s <= HI; s += 0.5) g[s === LO ? "moveTo" : "lineTo"](X(s), Y(legs(s)[k])); g.stroke(); });
    g.strokeStyle = th.ink2; g.lineWidth = 1; g.beginPath(); g.moveTo(X(S), y0); g.lineTo(X(S), y1); g.stroke(); legs(S).forEach(function (v, k) { g.fillStyle = COL[k]; g.strokeStyle = th.surface; g.lineWidth = 2; g.beginPath(); g.arc(X(S), Y(v), k === 2 ? 7 : 5, 0, 7); g.fill(); g.stroke(); });
    pic = { x0: x0, x1: x1 };
  }
  function show() {
    var L = legs(S); L.forEach(function (v, k) { N[k].textContent = usd(v); }); out.textContent = "$" + S.toFixed(2).replace(".00", ""); inp.value = S; draw();
    say.textContent = S >= 56 && S <= 60 ? "The stock rose by half and the short sale lost more than $200,000. The warrants made more. Thorp reports about 20% of the $255,000 in warrants, closed in stages over six months; this last price alone gives about 26%." : S >= 37 && S <= 46 ? "Close to the starting price the two sides nearly cancel. This is the dull zone: the hedge earns next to nothing, and costs would eat it." : S < 37 ? "The stock falls and the short sale pays. The warrants lose less than that, if they keep to the prices of the past." : "The stock rises. The short sale loses on every dollar, and the 15,000 warrants gain more than the 11,200 shares lose.";
    [19, 38, 58].forEach(function (v, i) { B[i].setAttribute("aria-pressed", String(v === S)); });
  }
  inp.oninput = function () { S = +this.value; show(); }; [19, 38, 58].forEach(function (v, i) { B[i].onclick = function () { S = v; show(); }; });
  function at(x) { S = Math.max(LO, Math.min(HI, Math.round((LO + (x - pic.x0) / (pic.x1 - pic.x0) * (HI - LO)) * 2) / 2)); show(); } api.drag(box, { start: at, move: at });
  api.onTheme(function (t) { th = t; draw(); }); api.size(draw); show();
});
