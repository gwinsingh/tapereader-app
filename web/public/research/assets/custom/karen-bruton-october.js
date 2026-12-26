// One model put through October 2014, day by day, on an account of $1m. data.rows: [day, index close, index low, VIX, cost to buy the put back, chance in %]; data.roll: cost of the January 1,650 put from 15 October.
// The numbers come from research/edition2/karen-bruton/5-october.js. The reader sets the size, walks the days and has to answer on the evening of 15 October.
TR.custom("karen-bruton-october", function (el, data, api) {
  var R = data.rows, Q = data.roll, N = R.length, P0 = R[0][4], K = data.strike, STOP = R.findIndex(function (r) { return r[0] === "15 Oct"; }), V = R[STOP][4], k = 0, size = 33, ans = null, th = api.theme(), NS = "http://www.w3.org/2000/svg";
  el.innerHTML = '<div class="kbo-size" role="group" aria-label="Contracts sold on an account of $1m"></div><div class="kbo-pic" aria-hidden="true"></div>' +
    '<div class="kbo-now"><div><span data-d></span><b data-i></b></div><div><span>Cost to buy it back</span><b data-v></b></div><div><span>Account result</span><b data-a></b></div></div>' +
    '<label class="kbo-dial"><span class="sr">Day</span><input type="range" min="0" max="' + (N - 1) + '" step="1" value="0"></label><div class="kbo-go"><button type="button" class="ibtn" data-n>Next day</button><button type="button" class="ibtn" data-j>Go to 15 October</button><button type="button" class="ibtn" data-r>Start again</button></div>' +
    '<p class="kbo-say" aria-live="polite"></p><div class="kbo-ask" hidden><button type="button" class="ibtn" data-c="hold">Hold it</button><button type="button" class="ibtn" data-c="buy">Buy it back</button><button type="button" class="ibtn" data-c="roll">Move it to January</button></div>' +
    '<div class="kbo-books"><div><span>Closed trades</span><b data-p1></b></div><div><span>Open trades</span><b data-p2></b></div></div>';
  var $ = function (s) { return el.querySelector(s); }, pic = $(".kbo-pic"), inp = $("input"), W = 0;
  function usd(v) { v = Math.round(v); return (v < 0 ? "−$" : v > 0 ? "+$" : "$") + String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  data.sizes.forEach(function (s) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.innerHTML = s[0] + " contracts<small>" + s[1] + "</small>"; b.onclick = function () { size = s[0]; show(); }; b.setAttribute("data-s", s[0]); $(".kbo-size").appendChild(b); });
  // result per contract on day i, split into closed and open trades (points; one point is $100)
  function books(i) { if (ans === "buy" && i >= STOP) return [P0 - V, 0]; if (ans === "roll" && i >= STOP) return [P0 - V, Q[0] - Q[i - STOP]]; return i === N - 1 ? [P0, 0] : [0, P0 - R[i][4]]; }
  function bill(i) { return ans === "buy" && i > STOP ? 0 : ans === "roll" && i >= STOP ? Q[i - STOP] : R[i][4]; }
  function s(tag, a, txt) { var e = document.createElementNS(NS, tag), q; for (q in a) e.setAttribute(q, a[q]); if (txt != null) e.textContent = txt; return e; }
  function draw() {
    if (!W) return; var m = W < 560, L = m ? 44 : 56, RR = W - (m ? 8 : 14), H = m ? 330 : 360, A = [22, m ? 172 : 190], B = [m ? 218 : 236, H - 26], g = s("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H }), i;
    function X(i) { return L + (RR - L) * i / (N - 1); } function Y(v) { return A[1] - (v - 1770) / (2060 - 1770) * (A[1] - A[0]); } function Z(v) { return B[1] - v / 30 * (B[1] - B[0]); }
    function T(x, y, t, c, an, b) { g.appendChild(s("text", { x: x, y: y, fill: c || th.ink2, "text-anchor": an || "start", "font-size": m ? 13 : 14, "font-weight": b ? 650 : 400, "font-family": 'system-ui, "Segoe UI", sans-serif' }, t)); }
    function ln(x1, y1, x2, y2, c, d, w) { g.appendChild(s("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c, "stroke-width": w || 1, "stroke-dasharray": d || "none" })); }
    [1800, 1900, 2000].forEach(function (v) { if (v > 1800) ln(L, Y(v), RR, Y(v), th.line); T(L - 7, Y(v) + 4, v.toLocaleString("en-US"), th.muted, "end"); }); [0, 10, 20, 30].forEach(function (v) { ln(L, Z(v), RR, Z(v), v ? th.line : th.axis); T(L - 7, Z(v) + 4, "$" + (v ? v / 10 + ",000" : 0), th.muted, "end"); });
    ln(L, Y(K), RR, Y(K), th.accent, "6 5", 1.6); T(RR, Y(K) + 17, m ? "strike: 1,800" : "the strike, 1,800: the put pays out below this line", th.accent, "end", 1); T(L, 14, "S&P 500", th.ink2, "start", 1); T(L, B[0] - 9, m ? "Cost to buy one put back" : "What it costs to buy one put back", th.ink2, "start", 1);
    var a = "", b = ""; for (i = 0; i <= k; i++) { a += (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(R[i][1]).toFixed(1); b += (i ? "L" : "M") + X(i).toFixed(1) + " " + Z(bill(i)).toFixed(1); }
    g.appendChild(s("path", { d: b + "L" + X(k) + " " + Z(0) + "L" + X(0) + " " + Z(0) + "Z", fill: th.accent, opacity: 0.2 })); g.appendChild(s("path", { d: b, fill: "none", stroke: th.accent, "stroke-width": 2.4, "stroke-linejoin": "round" })); g.appendChild(s("path", { d: a, fill: "none", stroke: th.ink, "stroke-width": 2.2, "stroke-linejoin": "round" }));
    ln(L, Z(P0), RR, Z(P0), th.ink2, "2 4"); T(RR, Z(P0) - 6, "received: $224", th.ink2, "end"); if (k > STOP && ans) { ln(X(STOP), A[0], X(STOP), B[1], th.axis, "2 4"); }
    g.appendChild(s("circle", { cx: X(k), cy: Y(R[k][1]), r: 5, fill: th.ink })); g.appendChild(s("circle", { cx: X(k), cy: Z(bill(k)), r: 5, fill: th.accent })); [[0, "18 Sep", "start"], [STOP, "15 Oct", "middle"], [N - 1, "13 Nov", "end"]].forEach(function (q) { T(X(q[0]), H - 6, q[1], th.muted, q[2]); });
    pic.innerHTML = ""; pic.appendChild(g);
  }
  function show() {
    var r = R[k], b = books(k), n = size * 100, tot = (b[0] + b[1]) * n, v = bill(k), day = data.long[k]; inp.value = k; inp.setAttribute("aria-valuetext", day);
    $("[data-d]").textContent = day; $("[data-i]").textContent = "S&P 500 at " + r[1].toLocaleString("en-US"); $("[data-v]").textContent = ans === "buy" && k >= STOP ? "nothing owed" : "$" + Math.round(v * 100).toLocaleString("en-US"); var a = $("[data-a]"); a.textContent = usd(tot); a.className = tot < 0 ? "kbo-lo" : ""; $("[data-p1]").textContent = usd(b[0] * n); $("[data-p2]").textContent = usd(b[1] * n);
    [].forEach.call(el.querySelectorAll("[data-s]"), function (q) { q.setAttribute("aria-pressed", String(+q.getAttribute("data-s") === size)); }); [].forEach.call(el.querySelectorAll("[data-c]"), function (q) { q.setAttribute("aria-pressed", String(q.getAttribute("data-c") === ans)); });
    var ask = k === STOP; $(".kbo-ask").hidden = !ask; var wait = ask && !ans; $("[data-n]").style.display = $("[data-j]").style.display = wait ? "none" : ""; $("[data-n]").disabled = k === N - 1; $("[data-j]").textContent = k < STOP ? "Go to 15 October" : "Go to the end"; $("[data-j]").disabled = k === N - 1;
    var pc = Math.abs(tot / 1e4).toFixed(1) + "%", t = k === 0 ? data.say.start : k < STOP ? (r[5] >= 29.5 ? data.say.alarm : data.say.way.replace("{x}", (r[4] / P0).toFixed(1)).replace("{c}", r[5]).replace("{v}", r[3])) : k === STOP ? (ans ? data.say["at_" + ans] : data.say.ask) : k === N - 1 ? data.say["end_" + ans] : data.say["on_" + ans];
    $(".kbo-say").textContent = t.replace("{pc}", pc).replace("{tot}", usd(tot)); draw();
  }
  function go(j) { if (!ans && j > STOP) j = STOP; k = Math.max(0, Math.min(N - 1, j)); if (k < STOP) ans = null; show(); }
  inp.oninput = function () { go(+this.value); }; $("[data-n]").onclick = function () { go(k + 1); }; $("[data-j]").onclick = function () { go(k < STOP ? STOP : N - 1); }; $("[data-r]").onclick = function () { ans = null; go(0); };
  [].forEach.call(el.querySelectorAll("[data-c]"), function (b) { b.onclick = function () { ans = b.getAttribute("data-c"); show(); }; });
  api.onTheme(function (t) { th = t; draw(); }); api.size(function (w) { requestAnimationFrame(function () { W = pic.clientWidth || w; draw(); }); }); show();
});
