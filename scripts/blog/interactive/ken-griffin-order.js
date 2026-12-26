// One market order, followed from the quoted price to the last cent. data.b[broker].d[group] = [half the quoted spread, paid above the middle price, moved against the wholesaler
// within a minute, payment to the broker], all in cents per $1,000, from research/edition2/ken-griffin/calc.js.
TR.custom("ken-griffin-order", function (el, data, api) {
  var B = 0, G = 0, usd = 1000, SZ = [500, 1000, 2000, 5000, 10000, 20000, 50000];
  var R = [["q", "Half the gap between bid and offer", "What the quoted price would have cost"], ["g", "Given back", "The price improvement"], ["p", "Paid by the customer", "The distance from the middle price"], ["m", "Lost as the price moved", "Against the wholesaler, in one minute"], ["b", "Sent on to the broker", "Payment for order flow"], ["w", "Left for the wholesaler", "Before its own costs"]];
  function set(n, l, a) { return '<div class="kgo-set" role="group" aria-label="' + l + '"><span>' + l + "</span><div>" + a.map(function (t, i) { return '<button type="button" class="ibtn" data-g="' + n + '" data-v="' + i + '">' + t + "</button>"; }).join("") + "</div></div>"; }
  el.innerHTML = '<div class="kgo-top">' + set("G", "Share in", data.groups) + set("B", "Broker", data.b.map(function (x) { return x.name; })) + '<label class="kgo-sl"><span>Order of <b></b></span><input type="range" min="0" max="' + (SZ.length - 1) + '" step="1" value="1" aria-label="Order size"></label></div><div class="kgo-rows">' +
    R.map(function (r) { return '<div class="kgo-row kgo-' + r[0] + '"><div class="kgo-l"><strong>' + r[1] + "</strong><span>" + r[2] + '</span></div><div class="kgo-bar"><i></i><u></u></div><b class="kgo-v"></b></div>'; }).join("") + '</div><p class="kgo-say" aria-live="polite"></p>';
  function money(c) { var v = c * usd / 1000, a = Math.abs(v), s; if (a < 0.05) return "0¢"; s = a < 99.95 ? (a < 9.95 ? a.toFixed(1) : usd <= 1000 ? a.toFixed(1) : Math.round(a)) + "¢" : "$" + (a / 100).toFixed(2); return (v < 0 ? "−" : "") + s; }
  function show() {
    var d = data.b[B].d[G], half = d[0], paid = d[1], mv = d[2], pay = d[3], left = paid - mv - pay, lo = Math.min(0, left), span = half - lo, P = function (v) { return (v - lo) / span * 100; };
    var seg = [[0, half], [paid, half], [0, paid], [left + pay, paid], [left, left + pay], [Math.min(0, left), Math.max(0, left)]], val = [half, half - paid, paid, mv, pay, left];
    [].forEach.call(el.querySelectorAll(".kgo-row"), function (r, i) { var b = r.querySelector("i"), s = seg[i]; b.style.left = P(s[0]) + "%"; b.style.width = Math.max(0.6, P(s[1]) - P(s[0])) + "%"; r.querySelector("u").style.left = P(0) + "%"; r.querySelector(".kgo-v").textContent = (i === 1 || i === 3 || i === 4 ? "−" : "") + money(val[i]); r.classList.toggle("kgo-neg", i === 5 && left < 0); });
    [].forEach.call(el.querySelectorAll("[data-g]"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-v") === (b.getAttribute("data-g") === "G" ? G : B))); });
    el.querySelector(".kgo-sl b").textContent = "$" + String(usd).replace(/\B(?=(\d{3})+$)/g, ",");
    el.querySelector(".kgo-say").textContent = "The customer paid " + money(paid) + ". The broker received about " + money(pay) + ", " + Math.round(pay / paid * 100) + "% of that. " + (left < -0.05 ? "One minute later the wholesalers were behind on these orders, on average." : left < 1 ? "One minute later almost nothing was left for the wholesalers." : "One minute later the wholesalers kept " + money(left) + ", before their own costs.");
  }
  [].forEach.call(el.querySelectorAll("[data-g]"), function (b) { b.onclick = function () { if (b.getAttribute("data-g") === "G") G = +b.getAttribute("data-v"); else B = +b.getAttribute("data-v"); show(); }; });
  el.querySelector("input").oninput = function () { usd = SZ[+this.value]; show(); }; show();
});
