// Pattern trainer: the reader sets the buy order and the stop on real bars, then the next bars run. data: { cases: [...], rules: { id: { name, look, buy, stop, out } } }
// A case (research/edition2/linda-raschke/cases.js): b = bars [o,h,l,c], d = labels, k = last bar shown at first, fill/xi = bars of entry and exit, e/s/x = entry, stop, exit price, r = result in R, ema, lo, split.
TR.custom("linda-raschke-trainer", function (el, data, api) {
  var C = data.cases, RU = data.rules, ids = Object.keys(RU), cur = 0, stage = 0, val = 0, shown = 0, done = {}, timer = 0, my = {}, geo, seen = {};
  el.innerHTML = '<div class="lrt-tabs" role="group" aria-label="Pattern">' + ids.map(function (p) { return '<button type="button" class="ibtn" data-p="' + p + '">' + RU[p].name + '</button>'; }).join("") + '</div>' +
    '<p class="lrt-look"></p><div class="lrt-pic"><canvas aria-hidden="true"></canvas><div class="lrt-tag" aria-hidden="true"></div></div><label class="lrt-sl"><span class="lrt-lab"></span><input type="range" min="0" max="1000" step="1"></label>' +
    '<div class="lrt-say" aria-live="polite"></div><div class="lrt-row"><button type="button" class="ibtn main lrt-go"></button><button type="button" class="ibtn lrt-next">Another chart</button><span class="lrt-score"></span></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".lrt-pic"), cv = $("canvas"), g = cv.getContext("2d"), sl = $("input"), tag = $(".lrt-tag");
  function K() { return C[cur]; } function f2(v) { return v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function dt(d) { var p = d.split("-"); return +p[2] + " " + ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][p[1] - 1] + " " + p[0]; }
  function rr(v) { return (v < 0 ? "−" : "+") + Math.abs(v).toFixed(1) + "R"; }
  function range() { var k = K(), lo = 1e9, hi = -1e9, n = stage < 3 ? k.k : k.b.length - 1, i; for (i = 0; i <= n; i++) { lo = Math.min(lo, k.b[i][2]); hi = Math.max(hi, k.b[i][1]); } lo = Math.min(lo, k.s); hi = Math.max(hi, k.e); var p = (hi - lo) * 0.08; return [lo - p, hi + p]; }
  var R = [0, 1], Rt = [0, 1];
  function draw() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), k = K(), dark = api.theme().dark; if (!w) return;
    cv.width = Math.round(w * r); cv.height = Math.round(h * r); g.setTransform(r, 0, 0, r, 0, 0);
    var paper = dark ? "#f1f0ec" : "#ffffff", ink = "#131722"; g.fillStyle = paper; g.fillRect(0, 0, w, h);
    var n = k.b.length, s = w < 520, from = s && k.split ? k.split - 14 : s ? 14 : 0, L = 8, Rr = s ? 54 : 64, T = 14, B = 26, cw = (w - L - Rr) / (n - from), X = function (i) { return L + (i - from + 0.5) * cw; }, Y = function (v) { return T + (h - T - B) * (R[1] - v) / (R[1] - R[0]); };
    geo = { Y: Y, inv: function (y) { return R[1] - (y - T) / (h - T - B) * (R[1] - R[0]); } };
    g.font = '500 12px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; g.textAlign = "left";
    var step = nice((R[1] - R[0]) / 5), v; for (v = Math.ceil(R[0] / step) * step; v < R[1]; v += step) { g.strokeStyle = dark ? "#dfded8" : "#efeeea"; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(w - Rr, Y(v)); g.stroke(); g.fillStyle = "#5c5b55"; g.fillText(f2(v), w - Rr + 7, Y(v)); }
    if (k.split) { g.fillStyle = "rgba(41,98,255,0.07)"; g.fillRect(X(k.split) - cw / 2, T, cw * 12, h - T - B); line(X(k.split) - cw / 2, T, X(k.split) - cw / 2, h - B, "#8d8b84", [3, 4]); }
    if (stage < 3) { g.fillStyle = dark ? "#e6e5df" : "#f5f4f0"; g.fillRect(X(k.k) + cw * 0.6, T, w - Rr - X(k.k) - cw * 0.6, h - T - B); }
    if (k.ema) { g.strokeStyle = "#2962ff"; g.lineWidth = 1.6; g.beginPath(); for (var i = from; i <= shown; i++) g[i === from ? "moveTo" : "lineTo"](X(i), Y(k.ema[i])); g.stroke(); }
    if (k.lo) { line(X(Math.max(from, k.k - 21)), Y(k.lo), stage < 3 ? w - Rr : X(Math.min(n - 1, k.fill + 2)), Y(k.lo), "#8d8b84", [5, 4]); }
    g.strokeStyle = ink; g.lineWidth = 1; for (i = from; i <= shown; i++) { var q = k.b[i], x = Math.round(X(i)) + 0.5, up = q[3] >= q[0], a = Y(Math.max(q[0], q[3])), b = Y(Math.min(q[0], q[3])), bw = Math.max(1, Math.floor(cw * 0.62)); line(x, Y(q[1]), x, Y(q[2]), ink); g.fillStyle = up ? "#ffffff" : ink; g.fillRect(x - bw / 2, a, bw, Math.max(1, b - a)); g.strokeStyle = ink; if (bw > 2) g.strokeRect(x - bw / 2, a, bw, Math.max(1, b - a)); }
    g.fillStyle = "#5c5b55"; g.textAlign = "left"; if (k.split) { if (!s) g.fillText("day before", L + 2, h - 11); g.fillText("09:30", X(k.split) - cw / 2 + 2, h - 11); } else { if (stage > 3) { g.fillText(dt(k.d[from]), L + 2, h - 11); g.textAlign = "right"; g.fillText(dt(k.d[shown]), w - Rr, h - 11); } }
    g.textAlign = "left"; if (stage >= 1) rule(k.e, "#1b7f4b", "buy " + f2(k.e)); if (stage >= 2) rule(k.s, "#b3261e", "stop " + f2(k.s));
    if (my.e != null && stage >= 1 && stage < 3) ghost(my.e); if (my.s != null && stage >= 2 && stage < 3) ghost(my.s);
    if (stage >= 3) { if (shown >= k.fill) badge(X(k.fill), Y(k.e), "B", "#1b7f4b"); if (shown >= k.xi) badge(X(k.xi), Y(k.x), "S", k.r > 0 ? "#1b7f4b" : "#b3261e"); }
    if (stage < 2) { line(L, Y(val), w - Rr, Y(val), stage ? "#b3261e" : "#2962ff", null, 2.2); tag.style.display = ""; tag.style.top = Y(val) + "px"; tag.textContent = f2(val); tag.style.background = stage ? "#b3261e" : "#2962ff"; } else tag.style.display = "none";
    function rule(v, c, t) { line(L, Y(v), w - Rr, Y(v), c, null, 1.6); g.font = '600 13px "Segoe UI", system-ui, sans-serif'; var tw = g.measureText(t).width; var yy = Y(v) + (t[0] === "b" ? -11 : 11); g.fillStyle = paper; g.globalAlpha = 0.86; g.fillRect(L + 2, yy - 9, tw + 8, 18); g.globalAlpha = 1; g.fillStyle = c; g.fillText(t, L + 6, yy); }
    function ghost(v) { line(L, Y(v), w - Rr, Y(v), "#5c5b55", [2, 5]); }
    function badge(x, y, t, c) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fillStyle = c; g.fill(); g.strokeStyle = paper; g.lineWidth = 2; g.stroke(); g.fillStyle = "#fff"; g.font = '700 11px "Segoe UI", system-ui, sans-serif'; g.textAlign = "center"; g.fillText(t, x, y + 0.5); g.textAlign = "left"; }
  }
  function line(a, b, c, d, col, dash, lw) { g.strokeStyle = col; g.lineWidth = lw || 1; g.setLineDash(dash || []); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); g.setLineDash([]); }
  function nice(s) { var p = Math.pow(10, Math.floor(Math.log10(s))), q = s / p; return (q < 1.5 ? 1 : q < 3.5 ? 2 : q < 7.5 ? 5 : 10) * p; }
  function put(v) { v = Math.max(Rt[0], Math.min(Rt[1], v)); val = v; sl.value = Math.round(1000 * (v - Rt[0]) / (Rt[1] - Rt[0])); sl.setAttribute("aria-valuetext", f2(v)); draw(); }
  function atr() { var k = K(), s = 0, i; for (i = k.k - 13; i <= k.k; i++) s += k.b[i][1] - k.b[i][2]; return s / 14; }
  function judge(v, t) { // how far from the rule, then what the reader's own choice would do
    var k = K(), d = v - t, a = Math.abs(d) / atr(), far = f2(Math.abs(d)) + (d > 0 ? " above" : " below") + " the rule.", why; if (a < 0.2) return "<b>Right on it.</b>";
    if (stage === 1) why = d > 0 ? "Waiting longer gives more proof and a worse price." : !k.split && v < k.b[k.k][3] ? "Down there the order buys while the price is still falling." : RU[k.p].early;
    else why = v >= k.e ? "A stop for a purchase must lie under the buying price." : d > 0 ? "A closer stop loses less each time and is hit more often." : "A wider stop is hit less often and loses more each time.";
    return "<b>" + (a < 0.6 ? "Close: " : "") + far + "</b> " + why; }
  function mine() { // what the reader's own stop would have changed; the day of purchase is left out, its order of prices is unknown
    var k = K(), i, lo = 1e9; if (my.s == null || my.s >= k.e || Math.abs(my.s - k.s) < 0.2 * atr()) return ""; for (i = k.fill + 1; i <= k.xi; i++) lo = Math.min(lo, k.b[i][2]);
    if (k.r > 0 || k.why === "time") return my.s > k.s && lo <= my.s ? " Your closer stop would have been hit before that." : " Your stop would not have been hit either.";
    return my.s > k.s ? " Your closer stop would have been hit too, for a smaller loss." : lo <= my.s ? " Your wider stop would have been hit too, for a larger loss." : " Your wider stop was still standing at that point, with more at risk."; }
  function ui() {
    var k = K(), r = RU[k.p], go = $(".lrt-go"), say = $(".lrt-say"), lab = $(".lrt-lab"); [].forEach.call(el.querySelectorAll(".lrt-tabs button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.p === k.p)); });
    $(".lrt-look").innerHTML = r.look; el.classList.toggle("lrt-set", stage >= 2); $(".lrt-next").style.display = stage === 4 ? "" : "none"; go.style.display = stage >= 3 ? "none" : "";
    if (stage === 0) { lab.textContent = "Move the blue line to where the buy order goes"; go.textContent = "Place the order"; say.innerHTML = "<p><b>Your move.</b> Drag the line on the chart, or use the slider.</p>"; }
    if (stage === 1) { lab.textContent = "Now move the red line to where the stop goes"; go.textContent = "Place the stop"; say.innerHTML = "<p>" + judge(my.e, k.e) + " " + r.buy + "</p>"; }
    if (stage === 2) { go.textContent = k.split ? "Run the rest of the day" : "Run the next days"; say.innerHTML = "<p>" + judge(my.s, k.s) + " " + r.stop + " The risk is " + f2(k.e - k.s) + " a share, " + (100 * (k.e - k.s) / k.e).toFixed(1) + "% of the price.</p>"; }
    if (stage === 3) say.innerHTML = "<p>" + r.out + "</p>";
    if (stage === 4) { var how = k.why === "obj" ? "The old high is reached and the trade is sold there." : k.why === "time" ? (k.split ? "Held to the close." : "Time is up and the trade is sold at the close.") : k.why === "gap" ? "The next open is under the stop. The order fills at the open, and the loss is larger than planned." : "The stop is hit."; say.innerHTML = "<p><b class='" + (k.r > 0 ? "up" : "dn") + "'>" + rr(k.r) + "</b> " + how + mine() + " This was " + k.name + ", " + dt(k.day || k.d[k.fill]) + ". Result after costs.</p>"; }
    var n = Object.keys(done).length, sum = 0, win = 0; Object.keys(done).forEach(function (i) { sum += C[i].r; if (C[i].r > 0) win++; }); $(".lrt-score").textContent = n ? n + " of " + C.length + " charts: " + win + (win === 1 ? " winner, " : " winners, ") + rr(sum) + " in all" + (n === C.length ? ". Twelve charts teach the orders, not the odds." : "") : "";
  }
  function open(i) { clearInterval(timer); cur = i; stage = 0; my = {}; var k = K(); shown = k.k; seen[k.p] = i; R = Rt = range(); val = 0; ui(); put(k.b[k.k][3] - atr() * (k.split ? 5 : 1.4)); }
  function go() {
    var k = K(); if (stage === 0) { my.e = val; stage = 1; ui(); put(k.e - atr() * (k.split ? 2 : 0.35)); } else if (stage === 1) { my.s = val; stage = 2; ui(); draw(); }
    else if (stage === 2) { stage = 3; var a = R, b = range(), t0 = shown; ui(); var ms = k.split ? 90 : 420, last = Math.min(k.b.length - 1, k.xi + (k.split ? 0 : 2)); if (api.reduced) { R = b; shown = last; end(); return; }
      timer = setInterval(function () { if (shown < last) shown++; var f = Math.min(1, (shown - t0) / 4); R = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; if (shown >= last) { R = b; clearInterval(timer); end(); } else draw(); }, ms); }
  }
  function end() { stage = 4; done[cur] = 1; ui(); draw(); }
  function next(p) { var L = C.map(function (c, i) { return i; }).filter(function (i) { return C[i].p === p; }), at = L.indexOf(seen[p] == null ? -1 : seen[p]); for (var j = 1; j <= L.length; j++) { var q = L[(at + j) % L.length]; if (!done[q]) return q; } return L[(at + 1) % L.length]; }
  $(".lrt-go").onclick = go; $(".lrt-next").onclick = function () { var p = K().p, left = C.some(function (c, i) { return c.p === p && !done[i]; }); if (!left) { var o = ids.filter(function (d) { return C.some(function (c, i) { return c.p === d && !done[i]; }); })[0]; if (o) p = o; } open(next(p)); };
  [].forEach.call(el.querySelectorAll(".lrt-tabs button"), function (b) { b.onclick = function () { open(next(b.dataset.p)); }; });
  sl.oninput = function () { if (stage < 2) put(Rt[0] + (Rt[1] - Rt[0]) * sl.value / 1000); };
  api.drag(pic, { near: function (x, y) { return stage < 2 && geo && Math.abs(y - geo.Y(val)) < 34; }, start: mv, move: mv, end: function (x, y, e, tap) { if (tap) mv(x, y); } });
  function mv(x, y) { if (stage < 2 && geo) put(geo.inv(y)); }
  api.onTheme(draw); api.size(draw); open(0);
});
