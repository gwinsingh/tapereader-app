// The evening of Wednesday 8 August 2007 (the day Simons ordered the cut; the selling began on Thursday) with a public stand-in: French's daily short-term reversal factor (long last month's losers, short last month's winners).
// A fund with G dollars of positions per dollar of its own, half long and half short, earns G/2 times the factor each day. research/edition2/jim-simons/reversal-century.js
TR.custom("jim-simons-thursday", function (el, data, api) {
  var R = [-0.58, -0.35, -1.87, 0.03, -0.11, 0.58], D = ["31 Jul", "1", "2", "3", "6", "7", "8 Aug", "9", "10", "13 Aug"], REAL = [-1.21, 4.58, 1.88], BAD = [-1.21, -1.21, -1.21], act = -1, th = api.theme(), G = 12;
  el.classList.add("jst-mod");
  el.innerHTML = '<div class="jst-plot"></div><p class="jst-key"><span>as it happened</span><span>as it could have gone</span></p><div class="jst-row"><span>It is Wednesday evening. What happens to the positions?</span><button type="button" class="ibtn">Cut them by half</button><button type="button" class="ibtn">Keep them</button><button type="button" class="ibtn">Double them</button></div><p class="jst-say" aria-live="polite"></p><label class="jst-dial"><span>Dollars of positions for each dollar of the fund’s own</span><b></b><input type="range" min="2" max="18" step="1" value="12"></label>';
  var box = el.querySelector(".jst-plot"), B = el.querySelectorAll(".ibtn"), say = el.querySelector(".jst-say"), inp = el.querySelector("input"), lab = el.querySelector(".jst-dial b"), cv = document.createElement("canvas"), g = cv.getContext("2d"); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%"; cv.setAttribute("aria-hidden", "true"); box.appendChild(cv);
  var SIZE = [0.5, 1, 2], NAME = ["Half the positions", "The same positions", "Double the positions"];
  function run(v, a, k) { var o = [v]; a.forEach(function (r) { v = Math.max(0, v * (1 + G / 2 * k * r / 100)); o.push(v); }); return o; }
  function usd(x) { return "$" + Math.round(x); }
  function show() {
    lab.textContent = G + " to 1"; var p = run(100, R, 1), v = p[6], wipe = (100 / (G * (SIZE[act] || 1))).toFixed(1) + "%"; [].forEach.call(B, function (b, i) { b.setAttribute("aria-pressed", String(i === act)); });
    if (act < 0) say.textContent = "$100 on 31 July is " + usd(v) + " now. Nobody at the firm can explain the losses. Choose, then see two futures: the one that came and one that could have come."; else { var a = run(v, REAL, SIZE[act]), b = run(v, BAD, SIZE[act]); say.textContent = NAME[act] + ": " + usd(a[3]) + " by Monday, as it happened. Had Thursday’s loss come three days running: " + usd(b[3]) + ". " + ["Part of the rebound is given up. It now takes a loss of " + wipe + " on the positions to end the fund.", "A loss of " + wipe + " on the positions still ends the fund.", "More in one ending, and a loss of only " + wipe + " on the positions ends the fund. Lenders would step in before that."][act]; }
    draw();
  }
  function draw() {
    var w = box.clientWidth, h = box.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var p = run(100, R, 1), v = p[6], A = act < 0 ? null : run(v, REAL, SIZE[act]), C = act < 0 ? null : run(v, BAD, SIZE[act]), all = p.concat(A || [], C || []), hi = Math.max(112, Math.max.apply(null, all) * 1.05), lo = Math.min(60, Math.min.apply(null, all) * 0.88), L = 38, rr = w - (w < 500 ? 46 : 60), t = 14, b = h - 28;
    function X(i) { return L + (rr - L) * i / 9; } function Y(x) { return t + (b - t) * (hi - x) / (hi - lo); }
    g.font = '500 14px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; g.lineWidth = 1;
    var st = hi - lo > 130 ? 50 : hi - lo > 60 ? 20 : 10; for (var y = Math.ceil(lo / st) * st; y <= hi; y += st) { g.strokeStyle = y === 100 ? th.axis : th.line; g.beginPath(); g.moveTo(L, Y(y)); g.lineTo(rr, Y(y)); g.stroke(); g.fillStyle = th.ink2; g.textAlign = "right"; g.fillText("$" + y, L - 6, Y(y)); }
    g.fillStyle = th.ink2; g.textAlign = "center"; D.forEach(function (d, i) { if (w > 500 || i === 0 || i === 3 || i === 6 || i === 9) g.fillText(i === 3 && w <= 500 ? "3 Aug" : d, Math.max(24, X(i)), h - 10); });
    function line(o, i0, c, d) { g.beginPath(); o.forEach(function (x, i) { g[i ? "lineTo" : "moveTo"](X(i0 + i), Y(x)); }); g.setLineDash(d || []); g.strokeStyle = c; g.lineWidth = 2.8; g.lineJoin = "round"; g.stroke(); g.setLineDash([]); var n = o.length - 1; g.beginPath(); g.arc(X(i0 + n), Y(o[n]), 4.5, 0, 7); g.fillStyle = c; g.fill(); if (n < 6) { g.textAlign = "left"; g.font = '650 15px "Segoe UI", system-ui, sans-serif'; g.fillText(usd(o[n]), X(i0 + n) + 9, Y(o[n])); } }
    g.strokeStyle = th.axis; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(X(6), t); g.lineTo(X(6), b); g.stroke(); g.setLineDash([]);
    if (A) { line(C, 6, th.neg, [6, 5]); line(A, 6, th.accent); } line(p, 0, th.ink); if (!A) { g.textAlign = "left"; g.font = '650 15px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.ink; g.fillText(usd(v), X(6) + 9, Y(v)); }
  }
  [].forEach.call(B, function (b, i) { b.onclick = function () { act = i; show(); }; }); inp.oninput = function () { G = +inp.value; show(); };
  api.onTheme(function (t) { th = t; draw(); }); new ResizeObserver(draw).observe(box); show();
});
