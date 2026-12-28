// What the stop distance does: stop distance and risk per trade in, three numbers out.
// position = risk / stop; a 25% move pays 25 / stop times the risk; an opening 20% against the position costs position x 20%.
// Presets: his gold short of 29 January 2026 by his own December figures (1% at risk, stop "less than 0.5%"), a normal trade of 2025
// (0.5% at risk, positions of 25 to 30%) and of late 2026 (0.3% at risk, positions of 21 to 22%). Checked by research/edition2/martin-luk/stop-check.js.
TR.custom("martin-luk-stop", function (el, data, api) {
  function calc(stop, risk) { var pos = risk / stop * 100; return { pos: pos, r25: 25 / stop, pay25: pos * 0.25, gap20: pos * 0.2, gapR: 20 / stop, gap5: pos * 0.05 }; }
  var PRE = [["His gold short, January 2026", 0.5, 1, "His own figures: 1% of the account at risk and a stop less than half a percent away. A gold fund does not open 20% away, but at this size an opening 3% against him would have cost about 6% of the account."],
    ["A normal trade of his, 2025", 1.8, 0.5, "Half a percent at risk and a stop under 2% away give the 25 to 30% positions he describes for 2025."],
    ["A normal trade, late 2026", 1.4, 0.3, "He cut the risk to 0.3% during 2026. His normal position fell to 21 or 22% of the account."]];
  var stop = PRE[1][1], risk = PRE[1][2], pre = 1;
  el.innerHTML = '<div class="mls-btn" role="group" aria-label="Examples"></div>' +
    '<label class="mls-dial"><span>Stop distance from the entry: <b class="mls-sv"></b></span><input class="mls-s" type="range" min="0.3" max="5" step="0.1"></label>' +
    '<label class="mls-dial"><span>Risk per trade, share of the account: <b class="mls-rv"></b></span><input class="mls-r" type="range" min="0.3" max="1" step="0.1"></label>' +
    '<div class="mls-out" aria-live="polite"></div><div class="mls-pic" aria-hidden="true"></div><p class="mls-say"></p>';
  var $ = function (s) { return el.querySelector(s); }, btn = $(".mls-btn"), is = $(".mls-s"), ir = $(".mls-r");
  PRE.forEach(function (p, k) { var b = document.createElement("button"); b.type = "button"; b.className = "ibtn"; b.textContent = p[0]; b.onclick = function () { stop = p[1]; risk = p[2]; pre = k; show(); }; btn.appendChild(b); });
  is.oninput = function () { stop = +this.value; pre = -1; show(); }; ir.oninput = function () { risk = +this.value; pre = -1; show(); };
  function n(v, d) { return api.fmt(v, "", { dp: d == null ? (v >= 100 ? 0 : 1) : d }); }
  function show() {
    var c = calc(stop, risk), W = Math.max(260, el.clientWidth), H = 74, L = 2, R = W - 2, MAX = 350, x = function (p) { return L + (R - L) * Math.min(p, MAX) / MAX; }, s = "";
    is.value = stop; ir.value = risk; $(".mls-sv").textContent = n(stop, 1) + "%"; $(".mls-rv").textContent = n(risk, 1) + "%";
    [].forEach.call(btn.children, function (b, k) { b.setAttribute("aria-pressed", String(k === pre)); });
    $(".mls-out").innerHTML =
      '<div class="mls-tile"><b>' + n(c.pos) + '%</b><span>of the account in one position' + (c.pos > 100 ? ", so partly with borrowed money" : "") + "</span></div>" +
      '<div class="mls-tile"><b>' + n(c.r25) + ' ×</b><span>the risk, if the stock moves 25% his way: ' + n(c.pay25) + "% on the account</span></div>" +
      '<div class="mls-tile mls-bad"><b>−' + n(c.gap20) + '%</b><span>of the account, if it opens 20% against him: ' + n(c.gapR) + " times the planned loss. No stop controls this number</span></div>";
    // the picture: the account as one block, the position as a bar on the same scale
    s += '<rect class="mls-acc" x="' + x(0) + '" y="30" width="' + (x(100) - x(0)).toFixed(1) + '" height="16" rx="3"/>';
    s += '<rect class="mls-pos" x="' + x(0) + '" y="52" width="' + Math.max(2, x(c.pos) - x(0)).toFixed(1) + '" height="16" rx="3"/>';
    if (c.pos > 100) s += '<rect class="mls-bor" x="' + x(100).toFixed(1) + '" y="52" width="' + (x(c.pos) - x(100)).toFixed(1) + '" height="16"/>';
    [100, 200, 300].forEach(function (p) { s += '<line class="mls-tk" x1="' + x(p).toFixed(1) + '" x2="' + x(p).toFixed(1) + '" y1="22" y2="72"/><text x="' + (x(p) - 4).toFixed(1) + '" y="16" text-anchor="end">' + p + "%</text>"; });
    s += '<text x="' + (x(0) + 6) + '" y="42" class="mls-in">The account</text>';
    var px = x(c.pos), inside = px - x(0) > 150; s += '<text x="' + (inside ? x(0) + 6 : px + 7).toFixed(1) + '" y="64" class="' + (inside ? "mls-in" : "") + '">The position' + (c.pos > 100 ? ": " + n(c.pos - 100) + "% borrowed" : "") + "</text>";
    $(".mls-pic").innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '">' + s + "</svg>";
    $(".mls-say").textContent = pre >= 0 ? PRE[pre][3] : c.pos > 100 ? "At this size a second such position cannot be opened without borrowing more." : c.gap20 >= 5 ? "The planned loss is " + n(risk, 1) + "%. One bad opening is " + n(c.gapR) + " planned losses at once." : "A wide stop makes a small position. The price is the pay: " + n(c.r25) + " times the risk on a 25% move.";
    api.say("Position " + n(c.pos) + " percent of the account. A 25 percent move pays " + n(c.r25) + " times the risk. An opening 20 percent against it costs " + n(c.gap20) + " percent of the account.");
  }
  api.size(show); show();
});
