// One real call, held day by day. data.rows: [day, share close, call (last trade), exercise value, change from the calendar, from the share, from implied volatility, implied volatility in %]; data.say: { row index: text }.
// Numbers from research/edition2/options-primer/3-micron.js. The future stays hidden until its day.
TR.custom("options-primer-hold", function (el, data, api) {
  var R = data.rows, N = R.length, K = data.strike, C0 = R[0][2], S0 = R[0][1], k = 0, sold = null, th = api.theme(), NS = "http://www.w3.org/2000/svg", TOP = R.reduce(function (a, r, i) { return r[2] > R[a][2] ? i : a; }, 0);
  el.innerHTML = '<div class="oph-pic" aria-hidden="true"></div><label class="oph-dial"><span class="sr">Evening</span><input type="range" min="0" max="' + (N - 1) + '" step="1" value="0"></label>' +
    '<div class="oph-now"><div><span data-d></span><b data-s></b></div><div><span>The contract</span><b data-c></b></div><div><span data-rl>Result</span><b data-r></b></div></div>' +
    '<p class="oph-say" aria-live="polite"></p><div class="oph-go"><button type="button" class="ibtn main" data-n>Next day</button><button type="button" class="ibtn" data-x>Sell it now</button><button type="button" class="ibtn" data-e>Skip to the end</button><button type="button" class="ibtn" data-0>Start again</button></div>' +
    '<div class="oph-why"><p data-wt></p>' + ["The share moved", "A day went by", "Movement repriced"].map(function (t) { return '<div class="oph-r"><span>' + t + '</span><div class="oph-bar"><i></i></div><b></b></div>'; }).join("") + "</div>";
  var $ = function (s) { return el.querySelector(s); }, pic = $(".oph-pic"), inp = $("input"), W = 0, bars = [].slice.call(el.querySelectorAll(".oph-r"));
  function usd(v, sign) { v = Math.round(v); return (v < 0 ? "−$" : sign && v > 0 ? "+$" : "$") + String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function pc(v) { return (v < 0 ? "−" : "+") + Math.abs(v).toFixed(0) + "%"; }
  function s(tag, a, txt) { var e = document.createElementNS(NS, tag), q; for (q in a) e.setAttribute(q, a[q]); if (txt != null) e.textContent = txt; return e; }
  function draw() {
    if (!W) return; var m = W < 560, L = m ? 48 : 58, RR = W - (m ? 6 : 12), H = m ? 350 : 400, A = [28, m ? 170 : 200], B = [m ? 216 : 250, H - 24], g = s("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H }), i, st = (RR - L) / N, bw = Math.max(5, st * 0.66);
    function X(i) { return L + st * (i + 0.5); } function Y(v) { return A[1] - (v - 570) / (890 - 570) * (A[1] - A[0]); } function Z(v) { return B[1] - v / 85 * (B[1] - B[0]); }
    function T(x, y, t, c, an, b) { g.appendChild(s("text", { x: x, y: y, fill: c || th.ink2, "text-anchor": an || "start", "font-size": m ? 13 : 14, "font-weight": b ? 650 : 400, "font-family": 'system-ui, "Segoe UI", sans-serif' }, t)); }
    function ln(x1, y1, x2, y2, c, d, w) { g.appendChild(s("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c, "stroke-width": w || 1, "stroke-dasharray": d || "none" })); }
    [600, 700, 800].forEach(function (v) { if (v !== K) ln(L, Y(v), RR, Y(v), th.line); T(L - 7, Y(v) + 4, "$" + v, th.muted, "end"); });
    [0, 25, 50, 75].forEach(function (v) { ln(L, Z(v), RR, Z(v), v ? th.line : th.axis); T(L - 7, Z(v) + 4, "$" + (v * 100).toLocaleString("en-US"), th.muted, "end"); });
    ln(L, Y(K), RR, Y(K), th.accent, "6 5", 1.6); T(L + 4, Y(K) - 7, "strike: $800", th.accent, "start", 1);
    T(L, 14, "One Micron share", th.ink, "start", 1); T(L, B[0] - 12, "The contract, for 100 shares", th.ink, "start", 1);
    var a = ""; for (i = 0; i <= k; i++) a += (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(R[i][1]).toFixed(1);
    g.appendChild(s("path", { d: a, fill: "none", stroke: th.ink, "stroke-width": 2.3, "stroke-linejoin": "round" })); g.appendChild(s("circle", { cx: X(k), cy: Y(R[k][1]), r: 4.5, fill: th.ink }));
    for (i = 0; i <= k; i++) { var v = R[i][2], x = R[i][3], hh = Z(0) - Z(v), dim = sold != null && i > sold ? 0.35 : 1; g.appendChild(s("rect", { x: X(i) - bw / 2, y: Z(v), width: bw, height: Math.max(1.5, hh), fill: th.accent, opacity: 0.42 * dim })); if (x > 0) g.appendChild(s("rect", { x: X(i) - bw / 2, y: Z(Math.min(x, v)), width: bw, height: Z(0) - Z(Math.min(x, v)), fill: th.accent, opacity: dim })); }
    ln(L, Z(C0), RR, Z(C0), th.ink2, "2 4", 1.2); if (k < 8) T(RR, Z(C0) - 7, "paid: $1,065", th.ink2, "end");
    if (sold != null) { ln(X(sold), B[0], X(sold), B[1], th.ink, "3 3", 1.2); T(X(sold) + (sold > N * 0.6 ? -6 : 6), B[0] + 11, "sold", th.ink, sold > N * 0.6 ? "end" : "start", 1); }
    [0, 5, 10, 15, N - 1].forEach(function (i) { T(X(i), H - 5, R[i][0], th.muted, i ? (i === N - 1 ? "end" : "middle") : "start"); });
    pic.textContent = ""; pic.appendChild(g);
  }
  function show(talk) {
    var r = R[k], at = sold != null && k >= sold ? sold : k, res = (R[at][2] - C0) * 100, end = k === N - 1, t;
    inp.value = k; inp.setAttribute("aria-valuetext", r[0] + ", share " + r[1].toFixed(2) + ", contract " + usd(r[2] * 100)); $("[data-d]").textContent = "Share, " + r[0]; $("[data-s]").textContent = "$" + r[1].toFixed(2); $("[data-c]").textContent = usd(r[2] * 100);
    $("[data-rl]").textContent = sold != null && k >= sold ? "Result, sold on " + R[sold][0] : "Result so far"; $("[data-r]").textContent = usd(res, 1) + (Math.round(res) ? " (" + pc(res / C0) + ")" : "");
    $("[data-wt]").textContent = k ? "Why the contract changed on " + r[0] : "Why it changes: press Next day"; var v = [r[5], r[4], r[6]], mx = 40;
    bars.forEach(function (b, i) { var x = k ? v[i] : 0, w = Math.min(50, Math.abs(x) / mx * 50), e = b.querySelector("i"); e.style.width = w + "%"; e.style.left = (x < 0 ? 50 - w : 50) + "%"; e.style.background = x < 0 ? th.neg : th.accent; b.querySelector("b").textContent = k ? usd(x * 100, 1) : ""; });
    if (end) { t = sold == null ? "Held to the end, the contract is worth nothing and the $1,065 is gone. The share closed 26% higher than on the evening of the purchase. The same money in shares made $282." : "Sold on " + R[sold][0] + " for " + usd(R[sold][2] * 100) + ", a result of " + usd((R[sold][2] - C0) * 100, 1) + ". Its best evening was " + R[TOP][0] + ", at " + usd(R[TOP][2] * 100) + ". Held to the end it was worth nothing. The same money in shares made $282."; }
    else if (sold === k) t = "Sold for " + usd(r[2] * 100) + ". The days go on: see what the contract does without its owner."; else t = data.say[k] || "Three forces pull on the price. The bars below show how much each one did.";
    $(".oph-say").textContent = t; $("[data-n]").disabled = end; $("[data-e]").disabled = end; $("[data-x]").disabled = end || sold != null || k === 0; draw();
  }
  $("[data-n]").onclick = function () { if (k < N - 1) { k++; show(); } }; $("[data-x]").onclick = function () { sold = k; show(); }; $("[data-e]").onclick = function () { k = N - 1; show(); }; $("[data-0]").onclick = function () { k = 0; sold = null; show(); };
  inp.addEventListener("input", function () { k = +inp.value; if (sold != null && k < sold) sold = null; show(); });
  api.size(function () { W = pic.clientWidth; draw(); }); api.onTheme(function (t) { th = t; show(); }); show();
});
