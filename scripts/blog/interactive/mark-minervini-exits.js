// The same real breakouts, 104 ways out. data.G: rows [trail, be, target, fraction, mean R, winners %, gave back %, histogram[8], yearly %, worst fall %, longest losing run]
// from research/edition2/mark-minervini/6-exits.js. The outline in the picture is the reference: never sell early, stop stays, rest leaves under the 50-day line.
TR.custom("mark-minervini-exits", function (el, data, api) {
  var G = data.G, th = api.theme(), S = { tr: 1, be: 0, g: 2, f: 0.5 }, BIN = ["worse than −1½R", "about −1R", "about zero", "½ to 1½R", "1½ to 2½R", "2½ to 4R", "4 to 7R", "over 7R"], bs = ["<−1½", "−1", "0", "1", "2", "3", "5", "7+"];
  function find(s) { var f = s.f; return G.filter(function (r) { return r[0] === s.tr && r[1] === s.be && Math.abs(r[3] - f) < 0.02 && (f === 0 || r[2] === s.g); })[0]; }
  var REF = find({ tr: 1, be: 0, g: 1, f: 0 });
  var rows = [["f", "Sell early", [[0, "nothing"], [0.33, "a third"], [0.5, "half"], [1, "all"]]], ["g", "at a gain of", [[1, "1R"], [2, "2R"], [3, "3R"], [5, "5R"]]], ["be", "Stop to the entry price after", [[0, "never"], [1, "1R"], [2, "2R"], [3, "3R"]]], ["tr", "The rest leaves on a close under the", [[0, "20-day line"], [1, "50-day line"]]]];
  el.innerHTML = '<div class="mmx-pre"></div><div class="mmx-top"><div class="mmx-big" aria-live="polite"></div><dl class="mmx-nums"></dl></div><div class="mmx-pic" role="img"></div><div class="mmx-dials"></div>';
  var $ = function (q) { return el.querySelector(q); };
  rows.forEach(function (r) { var d = document.createElement("div"); d.className = "mmx-row"; d.setAttribute("role", "group"); d.setAttribute("aria-label", r[1]); d.innerHTML = "<span>" + r[1] + "</span><div></div>"; r[2].forEach(function (o) { var b = document.createElement("button"); b.type = "button"; b.textContent = o[1]; b.dataset.k = r[0]; b.dataset.v = o[0]; b.onclick = function () { S[r[0]] = o[0]; draw(); }; d.lastChild.appendChild(b); }); $(".mmx-dials").appendChild(d); });
  data.presets.forEach(function (p) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = p[0]; b.onclick = function () { S = { f: p[1], g: p[2], be: p[3], tr: p[4] }; draw(); }; b.dataset.p = [p[1], p[2], p[3], p[4]].join(); $(".mmx-pre").appendChild(b); });
  function n(v, d) { if (+Math.abs(v).toFixed(d) === 0) return (0).toFixed(d); return (v < 0 ? "−" : v > 0 && d === 2 ? "+" : "") + Math.abs(v).toFixed(d); }
  function draw() {
    var r = find(S), H = r[7], tot = H.reduce(function (a, b) { return a + b; }, 0), rt = REF[7].reduce(function (a, b) { return a + b; }, 0), mx = 0;
    G.forEach(function (x) { var t = x[7].reduce(function (a, b) { return a + b; }, 0); x[7].forEach(function (v) { mx = Math.max(mx, v / t); }); });
    $(".mmx-big").innerHTML = "<b>" + n(r[4], 2) + "R</b><span>average result of a trade</span>";
    $(".mmx-nums").innerHTML = [["Trades that made money", n(r[5], 0) + "%"], ["Were up 2R and ended with nothing or a loss", (r[6] > 0 && r[6] < 1 ? "under 1" : n(r[6], 0)) + "%"], ["Longest run of losers", r[10] + " in a row"], ["Account: gain a year", n(r[8], 1) + "%"], ["Account: worst fall", "−" + n(r[9], 0) + "%"]].map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + x[1] + "</dd></div>"; }).join("");
    $(".mmx-pic").innerHTML = H.map(function (v, i) { var p = v / tot, q = REF[7][i] / rt; return '<div class="mmx-col' + (i < 2 ? " mmx-minus" : i === 2 ? " mmx-nil" : "") + '"><div class="mmx-bar"><u style="height:' + (100 * q / mx).toFixed(1) + '%"></u><i style="height:' + (100 * p / mx).toFixed(1) + '%"></i><em style="bottom:' + (100 * Math.max(p, q) / mx).toFixed(1) + '%">' + (100 * p).toFixed(p < 0.095 ? 1 : 0) + "%</em></div><span title=\"" + BIN[i] + '">' + bs[i] + "</span></div>"; }).join("");
    $(".mmx-pic").setAttribute("aria-label", "Share of trades by result: " + H.map(function (v, i) { return BIN[i] + " " + (100 * v / tot).toFixed(0) + "%"; }).join(", "));
    [].forEach.call(el.querySelectorAll(".mmx-row button"), function (b) { b.setAttribute("aria-pressed", String(Math.abs(+b.dataset.v - S[b.dataset.k]) < 0.02)); if (b.dataset.k === "g") b.disabled = S.f === 0; if (b.dataset.k === "tr" || b.dataset.k === "be") b.disabled = false; });
    [].forEach.call(el.querySelectorAll(".mmx-pre button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.p === [S.f, S.g, S.be, S.tr].join())); });
  }
  draw();
});
