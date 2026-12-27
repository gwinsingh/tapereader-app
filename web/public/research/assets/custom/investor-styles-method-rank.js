// Twelve yearly returns, sorted on the left by size and on the right by the measure the reader picks. data.r: [name, return, lead, years, worst, checkable, label of worst]
TR.custom("investor-styles-method-rank", function (el, data, api) {
  var R = data.r, N = R.length, H = 36, key = 3, pick = 5, pos = [], raf = 0, NS = "http://www.w3.org/2000/svg";
  var T = [[3, "Years covered"], [4, "Worst year"], [2, "Lead over the index"]], O = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "last"];
  function sgn(v) { return (v < 0 ? "−" : v > 0 ? "+" : "") + Math.abs(v); }
  function val(r) { return key === 3 ? r[3] + " y" : key === 4 ? r[6] || sgn(r[4]) + "%" : sgn(r[2]); }
  function place(k) { var o = R.map(function (r, i) { return i; }).sort(function (a, b) { return R[b][k] - R[a][k]; }), p = []; o.forEach(function (i, j) { p[i] = j; }); return p; }
  el.innerHTML = '<div class="ismr-t" role="group" aria-label="Sort the right side by">' + T.map(function (t) { return '<button type="button" class="ibtn" data-k="' + t[0] + '">' + t[1] + "</button>"; }).join("") + '</div><p class="ismr-s" aria-live="polite"></p><div class="ismr-h"><span>Return a year</span><span class="ismr-hr"></span></div><div class="ismr-b" style="height:' + N * H + 'px"><svg aria-hidden="true"></svg>' +
    R.map(function (r, i) { return '<button type="button" class="ismr-l' + (r[5] ? " ismr-ck" : "") + '" data-i="' + i + '" style="top:' + i * H + 'px"><span>' + r[0] + "</span><b>" + r[1] + "%</b></button>"; }).join("") +
    R.map(function (r, i) { return '<div class="ismr-r' + (r[5] ? " ismr-ck" : "") + '" data-r="' + i + '"><b></b><span>' + r[0] + "</span></div>"; }).join("") + '</div><p class="ismr-k"><span><i class="ismr-ck"></i>checkable from outside</span><span><i></i>press reports or the firm’s own figure</span></p>';
  var svg = el.querySelector("svg"), box = el.querySelector(".ismr-b"), rows = [].slice.call(el.querySelectorAll(".ismr-r")), lefts = [].slice.call(el.querySelectorAll(".ismr-l")), paths = R.map(function (r) { var p = document.createElementNS(NS, "path"); p.setAttribute("class", r[5] ? "ismr-ck" : ""); svg.appendChild(p); return p; });
  function draw() {
    var w = box.clientWidth, a = lefts[0].offsetWidth + 6, b = w - rows[0].offsetWidth - 6, d = (b - a) * 0.5; svg.setAttribute("viewBox", "0 0 " + w + " " + N * H);
    R.forEach(function (r, i) { var y0 = i * H + H / 2, y1 = pos[i] * H + H / 2; paths[i].setAttribute("d", "M" + a + " " + y0 + "C" + (a + d) + " " + y0 + " " + (b - d) + " " + y1 + " " + b + " " + y1); rows[i].style.top = pos[i] * H + "px"; });
  }
  function text() {
    var pl = place(3)[pick], pw = place(4)[pick], pd = place(2)[pick]; el.querySelector(".ismr-s").innerHTML = "<b>" + R[pick][0] + "</b> is " + O[pick] + " of twelve by yearly return, " + O[pl] + " by years covered, " + O[pw] + " by worst year and " + O[pd] + " by lead over the index.";
    lefts.forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === pick)); rows[i].classList.toggle("ismr-on", i === pick); paths[i].classList.toggle("ismr-on", i === pick); }); svg.appendChild(paths[pick]);
  }
  function sort(k, now) {
    key = k; var to = place(k), from = pos.slice(), t0 = 0; cancelAnimationFrame(raf); el.querySelector(".ismr-hr").textContent = k === 3 ? "Years covered" : k === 4 ? "Worst year" : "Lead, points a year";
    [].forEach.call(el.querySelectorAll("[data-k]"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.k === k)); }); rows.forEach(function (r, i) { r.querySelector("b").textContent = val(R[i]); });
    if (now || api.still()) { pos = to; draw(); return; }
    (function step(t) { if (!t0) t0 = t; var e = Math.min(1, (t - t0) / 700); e = e * e * (3 - 2 * e); pos = to.map(function (v, i) { return from[i] + (v - from[i]) * e; }); draw(); if (e < 1) raf = requestAnimationFrame(step); })(performance.now());
  }
  el.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.dataset.k) sort(+b.dataset.k); else { pick = +b.dataset.i; text(); } });
  sort(3, true); text(); api.size(draw);
});
