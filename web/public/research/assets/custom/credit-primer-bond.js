// One real bond: Frontier Communications, 11% notes due 15 September 2025. Price in cents on the dollar, right after the coupon date of 15 March 2020; 11 half-yearly payments left.
// Yield = the yearly rate (compounded twice a year, as bond yields are quoted) at which the promised payments are worth the price. Marks: see facts.md. Script check: research/edition2/credit-primer/bond.js
TR.custom("credit-primer-bond", function (el, data, api) {
  var th = api.theme(), n = 11, P = 100, B = [["Sold in 2015: 100", 100], ["A worried market: 80", 80], ["March 2020: 38", 38]], box = document.createElement("div"); box.className = "cpb";
  function pv(y) { var v = 0; for (var k = 1; k <= n; k++) v += 55 / Math.pow(1 + y / 2, k); return v + 1000 / Math.pow(1 + y / 2, n); }
  function yld(p) { var a = 0, b = 8, m; for (var i = 0; i < 60; i++) { m = (a + b) / 2; if (pv(m) > p * 10) a = m; else b = m; } return a * 100; }
  box.innerHTML = '<div class="cpb-pre">' + B.map(function (b) { return '<button type="button" class="ibtn" data-p="' + b[1] + '">' + b[0] + "</button>"; }).join("") + '</div><label class="cpb-sl"><span>Price: <b></b> cents on the dollar</span><input type="range" min="0" max="80" step="1" aria-label="Price of the bond, falling to the right"></label>' +
    '<div class="cpb-pic"><canvas aria-hidden="true"></canvas></div><div class="cpb-n"><div><b data-k="c"></b><span>the price of a $1,000 bond</span></div><div><b data-k="i"></b><span>interest in a year, on that price</span></div><div><b data-k="y"></b><span>yield, if every payment is made</span></div></div><p class="cpb-say" aria-live="polite"></p>';
  (el.querySelector(".fbody") || el).appendChild(box);
  var q = function (s) { return box.querySelector(s); }, pic = q(".cpb-pic"), cv = q("canvas"), g = cv.getContext("2d"), inp = q("input");
  function geo() { var W = pic.clientWidth, H = pic.clientHeight, l = 42, r = 14, t = 16, b = 40; return { W: W, H: H, l: l, r: r, t: t, x: function (p) { return l + (100 - p) / 80 * (W - l - r); }, y: function (v) { return t + (1 - v / 80) * (H - t - b); } }; }
  function paint() {
    var z = geo(), d = Math.min(2, window.devicePixelRatio || 1), p; if (!z.W) return; cv.width = Math.round(z.W * d); cv.height = Math.round(z.H * d); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, z.W, z.H); g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "alphabetic";
    [0, 20, 40, 60].forEach(function (v) { g.strokeStyle = th.line; g.lineWidth = 1; g.beginPath(); g.moveTo(z.l, z.y(v) + 0.5); g.lineTo(z.W - z.r, z.y(v) + 0.5); g.stroke(); g.fillStyle = th.muted; g.textAlign = "right"; g.fillText(v + "%", z.l - 7, z.y(v) + 4); });
    g.textAlign = "center"; [100, 80, 60, 40, 20].forEach(function (v) { g.fillText(v, z.x(v), z.y(0) + 18); }); g.textAlign = "left"; g.fillStyle = th.ink2; g.fillText("Price, falling →", z.l, z.H - 4); g.fillText("Yield", z.l + 4, z.t + 2);
    g.beginPath(); for (p = 100; p >= P; p--) { p === 100 ? g.moveTo(z.x(p), z.y(yld(p))) : g.lineTo(z.x(p), z.y(yld(p))); } g.lineTo(z.x(P), z.y(0)); g.lineTo(z.x(100), z.y(0)); g.closePath(); g.fillStyle = th.accent; g.globalAlpha = th.dark ? 0.3 : 0.16; g.fill(); g.globalAlpha = 1;
    g.strokeStyle = th.accent; g.lineWidth = 2.6; g.beginPath(); for (p = 100; p >= 20; p--) { p === 100 ? g.moveTo(z.x(p), z.y(yld(p))) : g.lineTo(z.x(p), z.y(yld(p))); } g.stroke();
    var x = z.x(P), y = z.y(yld(P)); g.strokeStyle = th.ink; g.lineWidth = 1.2; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(x, y); g.lineTo(x, z.y(0)); g.moveTo(x, y); g.lineTo(z.l, y); g.stroke(); g.setLineDash([]); g.beginPath(); g.arc(x, y, 7, 0, 7); g.fillStyle = th.page; g.fill(); g.strokeStyle = th.ink; g.lineWidth = 2.4; g.stroke();
  }
  function show() {
    var y = yld(P); inp.value = 100 - P; q(".cpb-sl b").textContent = P; q('[data-k="c"]').textContent = "$" + P * 10; q('[data-k="i"]').textContent = (1100 / P).toFixed(0) + "%"; q('[data-k="y"]').textContent = y.toFixed(0) + "%";
    q(".cpb-say").textContent = P === 38 ? "A bond that lenders expected to be repaid would not cost 38. The buyer is asking what each $1,000 will bring in court. Here it brought cash, new notes and new shares worth $581 by the plan's own values." : P >= 95 ? "The lender gets about the coupon. The price is still a view on interest rates and a little doubt." : P >= 70 ? "The same $110 a year now costs less, so it returns more. The extra yield is the market's fee for doubt." : P >= 50 ? "The yield looks like a gift. It counts payments that lenders have begun to doubt." : "Down here the yield has stopped meaning much. The price is a guess at what will be recovered.";
    [].forEach.call(box.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.p === P)); }); paint();
  }
  inp.addEventListener("input", function () { P = 100 - +inp.value; show(); }); box.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { P = +b.dataset.p; show(); } });
  api.onTheme(function (t) { th = t; paint(); }); new ResizeObserver(paint).observe(pic); P = 38; show();
});
