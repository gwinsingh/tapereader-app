// $1,000 at the close of the first day in each listed company that Kutcher or his firms had backed, against the S&P 500 fund.
// Built by research/edition2/ashton-kutcher/pack.js from names.src.js: edit the source, not this file.
TR.custom("ashton-kutcher-names", function (el, data, api) {
  var L = __NAMES__; // [name, first day, first close, [value, index] after one year, after three, at Christmas 2026, left the exchange]
  var H = [["After one year", 3, "after one year"], ["After three years", 4, "after three years"], ["Christmas 2026", 5, "on 24 December 2026"]], h = data.start || 0, sel = -1, M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var TOP = [1.7, 2.1, 4.5]; function X(v) { return 100 * Math.min(v, TOP[h]) / TOP[h]; } // linear, one scale for each stretch of time
  function pc(v) { var x = (v - 1) * 100; return (Math.round(x) < 0 ? "−" : Math.round(x) > 0 ? "+" : "") + Math.abs(Math.round(x)) + "%"; }
  function usd(v) { return "$" + Math.round(v * 1000).toString().replace(/\B(?=(\d{3})+$)/g, ","); }
  function day(s) { var a = s.split("-"); return +a[2] + " " + M[a[1] - 1] + " " + a[0]; }
  el.innerHTML = '<div class="akn-set">' + H.map(function (q, i) { return '<button type="button" class="ibtn" data-i="' + i + '">' + q[0] + "</button>"; }).join("") + '</div><div class="akn-out"><div><b data-o="b"></b><span>beat the index</span></div><div><b data-o="m"></b><span>the typical one</span></div><div><b data-o="a"></b><span>average of all</span></div><div><b data-o="s"></b><span>the index</span></div></div><div class="akn-rows"></div><div class="akn-ax" aria-hidden="true"><i></i><div>' + "" + '</div><i></i></div><p class="akn-say" aria-live="polite"></p>';
  var $ = function (q) { return el.querySelector(q); }, box = $(".akn-rows");
  function show() {
    var k = H[h][1], a = L.map(function (r, i) { return { r: r, i: i, v: r[k] }; }).filter(function (o) { return o.v; }).sort(function (x, y) { return y.v[0] - x.v[0]; }), n = a.length, v = a.map(function (o) { return o.v[0]; }), mean = function (j) { return a.reduce(function (s, o) { return s + o.v[j]; }, 0) / n; };
    $('[data-o="b"]').textContent = a.filter(function (o) { return o.v[0] > o.v[1]; }).length + " of " + n; $('[data-o="m"]').textContent = pc(n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2); $('[data-o="a"]').textContent = pc(mean(0)); $('[data-o="s"]').textContent = pc(mean(1));
    $(".akn-ax div").innerHTML = [[[0, "$0"], [0.5, "$500"], [1, "$1,000"], [1.5, "$1,500"]], [[0, "$0"], [1, "$1,000"], [2, "$2,000"]], [[0, "$0"], [1, "$1,000"], [2.5, "$2,500"], [4, "$4,000"]]][h].map(function (t) { return '<span style="left:' + X(t[0]) + '%">' + t[1] + "</span>"; }).join(""); box.innerHTML = a.map(function (o) { var x = X(o.v[0]), z = X(1); return '<button type="button" class="akn-row" data-n="' + o.i + '" aria-pressed="' + (o.i === sel) + '"><span>' + o.r[0] + '</span><span class="akn-bar' + (o.v[0] > o.v[1] ? " win" : "") + '"><u style="left:' + z + '%"></u><i style="left:' + Math.min(x, z) + "%;width:" + Math.max(0.6, Math.abs(x - z)) + '%"></i><s style="left:' + X(o.v[1]) + '%"></s></span><em>' + pc(o.v[0]) + "</em></button>"; }).join("");
    [].forEach.call(box.children, function (b) { b.onclick = function () { sel = +b.getAttribute("data-n") === sel ? -1 : +b.getAttribute("data-n"); show(); var f = box.querySelector('[data-n="' + b.getAttribute("data-n") + '"]'); if (f) f.focus({ preventScroll: true }); }; });
    [].forEach.call(el.querySelectorAll(".akn-set button"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.i === h)); });
    var r = sel >= 0 && L[sel][k] ? L[sel] : null;
    $(".akn-say").textContent = r ? r[0] + " closed its first day, " + day(r[1]) + ", at $" + r[2].toFixed(2) + ". $1,000 paid then was " + usd(r[k][0]) + " " + H[h][2] + ", and " + usd(r[k][1]) + " in the index." + (r[6] && r[6] < (h === 2 ? "2026-12-24" : "9") && h > 0 ? " It left the exchange on " + day(r[6]) + "; from then on the money is counted in the index." : "") : "Each bar runs from the $1,000 paid to what it became. The black mark is the index over the same time. In colour: ahead of the index. Tap a company.".replace("black", api.theme().dark ? "white" : "black");
  }
  [].forEach.call(el.querySelectorAll(".akn-set button"), function (b) { b.onclick = function () { h = +b.dataset.i; show(); }; });
  api.onTheme(show); show();
});
