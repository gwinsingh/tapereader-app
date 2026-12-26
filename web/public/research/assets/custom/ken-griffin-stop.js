// What a market order in and a stop order out do to a trade measured in R. data.b[broker].d[group] = [entry, stop], cost from the middle price in percent of the order.
// A losing trade pays both; a winning trade pays the entry only and is assumed to leave by a limit order at its target. The way in can be a market order or a stop order (a breakout entry).
// Assumes that the middle price stands at the stop price when the stop is triggered; a gap through the stop comes on top.
TR.custom("ken-griffin-stop", function (el, data, api) {
  var B = 0, G = 0, E = 0, D = [0.3, 0.5, 0.75, 1, 1.5, 2, 3, 5], di = 3, T = 2, W = 40;
  function set(n, l, a) { return '<div class="kgs-set" role="group" aria-label="' + l + '"><span>' + l + "</span><div>" + a.map(function (t, i) { return '<button type="button" class="ibtn" data-g="' + n + '" data-v="' + i + '">' + t + "</button>"; }).join("") + "</div></div>"; }
  el.innerHTML = '<div class="kgs-top">' + set("G", "Share in", data.groups) + set("B", "Broker", data.b.map(function (x) { return x.name; })) + set("E", "Way in", ["Market order", "Stop order"]) + '</div><div class="kgs-sl"><label><span>Stop <b data-o="d"></b> away</span><input type="range" data-k="d" min="0" max="7" step="1" value="3"></label><label><span>Target <b data-o="t"></b></span><input type="range" data-k="t" min="1" max="6" step="0.5" value="2"></label></div>' +
    '<div class="kgs-pic" aria-hidden="true"><div class="kgs-lane"><i class="kgs-loss"></i><i class="kgs-more"></i><i class="kgs-win"></i><i class="kgs-less"></i><u></u></div><div class="kgs-ax"><span class="kgs-a1">planned loss, 1R</span><span class="kgs-a2">in</span><span class="kgs-a3"></span></div></div>' +
    '<div class="kgs-out"><div><b data-o="l"></b><span>a losing trade</span></div><div><b data-o="w"></b><span>a winning trade</span></div><div><b data-o="be"></b><span data-o="be0"></span></div></div><p class="kgs-say" aria-live="polite"></p>';
  var $ = function (q) { return el.querySelector(q); }; function out(k, v) { $('[data-o="' + k + '"]').textContent = v; }
  function show() {
    var c = data.b[B].d[G], d = D[di], e = c[E] / d, x = c[1] / d, L = 1 + e + x, w = T - e, be = L / (L + w) * 100, be0 = 100 / (1 + T), lo = Math.max(1.7, L * 1.05), hi = T * 1.04, P = function (v) { return (v + lo) / (lo + hi) * 100; };
    function put(q, a, b) { var s = $(q).style; s.left = P(a) + "%"; s.width = Math.max(0, P(b) - P(a)) + "%"; }
    put(".kgs-loss", -1, 0); put(".kgs-more", -L, -1); put(".kgs-win", 0, w); put(".kgs-less", w, T); $(".kgs-lane u").style.left = P(0) + "%"; $(".kgs-a1").style.left = P(-1) + "%"; $(".kgs-a2").style.left = P(0) + "%"; $(".kgs-a3").style.right = 100 - P(T) + "%"; $(".kgs-a3").textContent = "target, " + T + "R";
    out("d", d + "%"); out("t", T + "R"); out("l", "−" + L.toFixed(2) + "R"); out("w", (w < 0 ? "−" : "+") + Math.abs(w).toFixed(2) + "R"); out("be", be.toFixed(1) + "%"); out("be0", "wins needed to break even (" + be0.toFixed(1) + "% without costs)");
    var tot = 200 * (e + x * (1 - W / 100)); $(".kgs-say").textContent = "200 such trades with " + W + "% winners cost " + (tot < 9.95 ? tot.toFixed(1) : Math.round(tot)) + "R in fills. " + (E ? "The way in now costs as much as the way out." : "The stop alone takes " + Math.round(x / (e + x) * 100) + "% of the cost of a losing trade.");
    [].forEach.call(el.querySelectorAll("[data-g]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-v") === { G: G, B: B, E: E }[b.getAttribute("data-g")])); });
  }
  [].forEach.call(el.querySelectorAll("[data-g]"), function (b) { b.onclick = function () { var k = b.getAttribute("data-g"), v = +b.getAttribute("data-v"); if (k === "G") G = v; else if (k === "E") E = v; else B = v; show(); }; });
  [].forEach.call(el.querySelectorAll("input"), function (i) { i.oninput = function () { if (i.getAttribute("data-k") === "d") di = +i.value; else T = +i.value; show(); }; }); show();
});
