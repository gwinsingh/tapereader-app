// The four basic positions under one dial. data: { strike, call, put (prices per share on the evening of the trade), start, end (share prices), min, max }.
TR.custom("options-primer-four", function (el, data, api) {
  var K = data.strike, C = data.call, P = data.put, S = data.end, th = api.theme(), NS = "http://www.w3.org/2000/svg", LIM = 19500;
  function up(s) { return (Math.max(0, s - K) - C) * 100; } function dn(s) { return (Math.max(0, K - s) - P) * 100; }
  var Q = [["Buy the call", "Pays $6,700 for the right to buy at $600", up], ["Sell the call", "Takes $6,700 and must deliver at $600", function (s) { return -up(s); }], ["Buy the put", "Pays $6,600 for the right to sell at $600", dn], ["Sell the put", "Takes $6,600 and must buy at $600", function (s) { return -dn(s); }]];
  el.innerHTML = '<label class="op4-dial"><span>Micron on the last day: <b data-o></b></span><input type="range" min="' + data.min + '" max="' + data.max + '" step="1"></label><div class="op4-pre"></div><div class="op4-g">' + Q.map(function (q) { return '<div class="op4-c"><h4>' + q[0] + "</h4><p>" + q[1] + '</p><b class="op4-v"></b><svg aria-hidden="true"></svg></div>'; }).join("") + '</div><p class="op4-say" aria-live="polite"></p>';
  var $ = function (s) { return el.querySelector(s); }, inp = $("input"), V = el.querySelectorAll(".op4-v"), G = el.querySelectorAll("svg");
  [["Unchanged: $601", 601], ["A quarter lower: $451", 451], ["What happened: $760", data.end]].forEach(function (p) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = p[0]; b.onclick = function () { S = p[1]; show(); }; $(".op4-pre").appendChild(b); });
  function s(tag, a) { var e = document.createElementNS(NS, tag), q; for (q in a) e.setAttribute(q, a[q]); return e; }
  function usd(v) { v = Math.round(v); return (v < 0 ? "−$" : v > 0 ? "+$" : "$") + String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function show() {
    inp.value = S; $("[data-o]").textContent = "$" + Math.round(S); inp.setAttribute("aria-valuetext", "$" + Math.round(S));
    Q.forEach(function (q, i) {
      var v = q[2](S), g = G[i], w = g.clientWidth || 200, h = g.clientHeight || 110, good = th.good || th.green; V[i].textContent = usd(v); V[i].style.color = v < 0 ? th.neg : good; g.setAttribute("viewBox", "0 0 " + w + " " + h); g.textContent = "";
      function X(x) { return 2 + (w - 4) * (x - data.min) / (data.max - data.min); } function Y(y) { return h / 2 - y / LIM * (h / 2 - 5); }
      var pts = [data.min, K - (i > 1 ? P : 0), K, K + (i < 2 ? C : 0), data.max].sort(function (a, b) { return a - b; }), d = pts.map(function (x, j) { return (j ? "L" : "M") + X(x).toFixed(1) + " " + Y(q[2](x)).toFixed(1); }).join(""), id = "op4" + i + Math.random().toString(36).slice(2, 6), df = s("defs", {}), c1 = s("clipPath", { id: id + "a" }), c2 = s("clipPath", { id: id + "b" });
      c1.appendChild(s("rect", { x: 0, y: 0, width: w, height: h / 2 })); c2.appendChild(s("rect", { x: 0, y: h / 2, width: w, height: h / 2 })); df.appendChild(c1); df.appendChild(c2); g.appendChild(df);
      var area = d + "L" + X(data.max) + " " + h / 2 + "L" + X(data.min) + " " + h / 2 + "Z"; g.appendChild(s("path", { d: area, fill: good, opacity: 0.2, "clip-path": "url(#" + id + "a)" })); g.appendChild(s("path", { d: area, fill: th.neg, opacity: 0.2, "clip-path": "url(#" + id + "b)" }));
      g.appendChild(s("line", { x1: 0, x2: w, y1: h / 2, y2: h / 2, stroke: th.axis })); g.appendChild(s("path", { d: d, fill: "none", stroke: th.ink, "stroke-width": 2.2, "stroke-linejoin": "round" })); g.appendChild(s("line", { x1: X(S), x2: X(S), y1: 2, y2: h - 2, stroke: th.accent, "stroke-width": 1.4, "stroke-dasharray": "3 3" })); g.appendChild(s("circle", { cx: X(S), cy: Y(v), r: 5, fill: v < 0 ? th.neg : good, stroke: th.surface || th.page, "stroke-width": 1.5 }));
    });
    var a = up(S), b = dn(S); $(".op4-say").textContent = a < 0 && b < 0 ? "Between $534 and $667 both buyers lose and both sellers gain. The share has moved, only not far enough." : a > 0 ? "Above $667 the buyer of the call gains, and whoever sold it loses the same sum. That loss has no upper limit." : a < 0 && b > 0 ? "Below $534 the buyer of the put gains, and whoever sold it loses the same sum: up to $53,400, if the share goes to zero." : "At this price one of the buyers gets exactly the money back.";
  }
  inp.addEventListener("input", function () { S = +inp.value; show(); }); api.size(show); api.onTheme(function (t) { th = t; show(); });
});
