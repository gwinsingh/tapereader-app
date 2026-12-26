// One trade, eight decisions. Microsoft, 4 and 5 November 2026: Yahoo five-minute and daily bars. The 150 results come from research/edition2/trading-styles-primer/oneday.js (rules in engine.js).
// Built by pack.js from trade.src.js: edit the source, not this file.
TR.custom("trading-styles-primer-trade", function (el, data, api) {
  var F = /*FIVE*/, D = /*DAY*/, P = /*PLANS*/, AVG = /*AVG*/;
  var ACC = 100000, C = {}, step = 0, now = -1, tgt = -1, raf = 0, busy = false, H = 548, L = 542.3, done = false;
  function key(c) { var k = c.t * 50 + c.s * 25; return c.p === 2 ? k + 24 : k + c.p * 12 + c.m * 4 + c.a * 2 + c.o; }
  function full(c) { return { t: c.t || 0, s: c.s || 0, p: c.p || 0, m: c.m || 0, a: c.a || 0, o: c.o || 0 }; }
  function plan(c) { return P[key(full(c))]; }
  function f2(v) { return v.toFixed(2); } function usd(v) { return (v < 0 ? "−$" : "$") + Math.abs(Math.round(v)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function rr(v) { return (v < -0.004 ? "−" : v > 0.004 ? "+" : "") + Math.abs(v).toFixed(Math.abs(v) >= 9.95 ? 1 : 2).replace(/0$/, "") + "R"; }
  function clock(b) { var m = 570 + (b % 78) * 5; return ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + m % 60).slice(-2); }
  var E = function () { return plan({ t: C.t, s: C.s })[1][0][2]; }, R0 = function () { return E() - ST(); }, ST = function () { return C.s ? (E() + L) / 2 : L; };
  function hitBar(px, from) { for (var i = from; i < 78; i++) if (F[i][1] >= px) return i; return 78; }
  var DEC = [
    { k: "x", at: -1, time: "Wednesday 4 November 2026, 09:25", q: "Microsoft is about to open 4.4% higher, near its October high. Is there a trade here?", o: ["Yes, write a plan", "No, leave it alone"],
      a: ["This is a <b>setup</b>: conditions that make a share worth a plan. A gap up, three times the usual trading before the open, an old high close by, and an index above its 200-day average. It is a reason to look. It is no order yet.",
          "A fair answer. It costs nothing, and it is the result nobody records: 0R. Here is what a plan would have met."] },
    { k: "t", at: 0, time: "09:35", q: "In the first five minutes the price moved between $542.30 and $548.00. When do you buy?", o: ["Only if it trades above $548.00", "Now, at $546.82", "After a breakout, on the first dip to the day's average price"],
      a: ["The event that turns a plan into an order is the <b>trigger</b>. This one asks the market to prove something first, and pays $1.19 a share for the proof. The order fills at $548.01.",
          "Filled at $546.82. The price is better and nothing has been proved. On days when no breakout follows, this buyer is in and the patient one is not.",
          "The price breaks out, falls back at once, and touches the day's average price (<b>VWAP</b>) at $545.32. Buying such a <b>pullback</b> gets the best price of the three. On many strong days the dip never comes."] },
    { k: "s", at: 0, time: "09:35", q: "At which price is the idea wrong?", o: [], a: [] },
    { k: "z", at: 0, time: "09:35", q: "The account holds $100,000. How much of it may this trade lose?", o: ["$250, a quarter of a percent", "$1,000, one percent", "$5,000, five percent"], a: [] },
    { k: "p", time: "", q: "", o: ["Keep everything", "Sell half", "Sell everything"],
      a: ["The whole position stays on. If the price falls back to the stop, a gain of 1R becomes a loss of 1R.",
          "A <b>partial</b> exit. Half the trade is now +0.5R for certain. The other half has to earn the rest.",
          "A <b>target</b> at 1R, and the day is over. Whatever happens next belongs to somebody else."] },
    { k: "m", time: "", q: "The trade is ahead. What happens to the stop?", o: ["Leave it where it is", "Raise it to the entry price", "Leave it, and sell if a five-minute bar closes under VWAP"],
      a: ["The original risk stays open, and so does the room for an ordinary dip.",
          "At <b>break-even</b> the rest of the trade can no longer lose the planned amount. An ordinary dip can now end it for nothing.",
          "A <b>trailing</b> exit: the way out follows the price up. It will never sell the high."] },
    { k: "a", time: "", q: "", o: ["No", "Yes, buy half as much again"],
      a: ["The position stays as planned.",
          "Adding to a winner is called <b>pyramiding</b>. The average cost has just gone up, and the same stop now closes a larger position."] },
    { k: "o", at: 77, time: "15:55", q: "The close is five minutes away, at the top of the day's range. Go home with the shares?", o: ["Sell now", "Keep them one more day"],
      a: ["A <b>day trade</b> ends here, whatever the chart promises for tomorrow.",
          "From here it is a <b>swing trade</b>. No stop works while the market is closed. The next morning opens where it wants to."] }
  ];
  el.innerHTML = '<div class="tst-pic"><canvas aria-hidden="true"></canvas><div class="tst-pl" aria-live="off"></div></div><div class="tst-card"><div class="tst-top"><span class="tst-n"></span><span class="tst-dots" aria-hidden="true">' + DEC.map(function () { return "<i></i>"; }).join("") + '</span></div><div class="tst-body" aria-live="polite"></div></div>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".tst-pic"), cv = $("canvas"), g = cv.getContext("2d"), body = $(".tst-body"), pl = $(".tst-pl");
  function pos(b) { // open position and money so far, at the close of bar b
    var q = 0, c = 0; if (C.t == null || C.s == null) return null; plan(C)[1].forEach(function (f, i) { if (f[0] <= b && (i === 0 || f[4] !== 3 || C.a != null) && !(f[4] === 2 && C.p == null) && !(f[4] === 5 && C.o == null) && !(f[4] === 4 && C.m == null)) { q += f[3]; c -= f[3] * f[2]; } }); return { q: q, r: (c + q * F[Math.max(0, b)][3]) / R0() }; }
  function draw() {
    var w = pic.clientWidth, h = pic.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), dark = api.theme().dark; if (!w) return; cv.width = Math.round(w * r); cv.height = Math.round(h * r); g.setTransform(r, 0, 0, r, 0, 0);
    var paper = dark ? "#f1f0ec" : "#ffffff", ink = "#131722", grid = dark ? "#dfded8" : "#efeeea", soft = "#5c5b55", daily = now < 0, S = daily ? D : F, s = w < 520, k = Math.max(0, Math.floor(now)), from = 0, to, i;
    g.fillStyle = paper; g.fillRect(0, 0, w, h);
    if (daily) to = D.length + 3; else { to = k < 78 ? Math.max(24, Math.min(78, k + 10)) : 156; if (k >= 78) from = s ? 40 : 0; if (k > 14 && k < 78) to = 80; }
    var last = daily ? D.length - 1 : k, lo = 1e9, hi = -1e9; for (i = from; i <= last; i++) { lo = Math.min(lo, S[i][2]); hi = Math.max(hi, S[i][1]); }
    if (!daily) { lo = Math.min(lo, L); hi = Math.max(hi, 549.5); if (C.s != null) hi = Math.max(hi, E() + R0() * 1.25); } else hi = Math.max(hi, 556);
    var pd = (hi - lo) * 0.09, a = lo - pd, b = hi + pd, Lm = 8, Rm = s ? 56 : 66, T = !daily && step >= 3 ? 52 : 12, Bm = 26, cw = (w - Lm - Rm) / (to - from), X = function (j) { return Lm + (j - from + 0.5) * cw; }, Y = function (v) { return T + (h - T - Bm) * (b - v) / (b - a); };
    g.font = '500 12px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; g.textAlign = "left"; var st = nice((b - a) / 5), v;
    for (v = Math.ceil(a / st) * st; v < b; v += st) { ln(Lm, Y(v), w - Rm, Y(v), grid); g.fillStyle = soft; g.fillText(st < 1 ? f2(v) : v.toFixed(0), w - Rm + 7, Y(v)); }
    if (daily) { ln(Lm, Y(551.15), w - Rm, Y(551.15), "#8d8b84", [5, 4]); tag(Lm + 4, Y(551.15) - 10, "October high 551.15", soft); }
    if (daily) { var ox = X(D.length), oy = Y(543.7); g.beginPath(); g.arc(ox, oy, 5, 0, 7); g.fillStyle = "#1b7f4b"; g.fill(); if (!s) { g.textAlign = "left"; g.fillStyle = "#1b7f4b"; } ln(X(D.length - 1), Y(D[D.length - 1][3]), ox, oy, "#1b7f4b", [2, 3]); g.textAlign = "right"; g.fillStyle = "#1b7f4b"; g.fillText("about to open", w - Rm - 2, Y(556.5)); g.textAlign = "left"; }
    else {
      if (to > 78) { var x7 = X(78) - cw / 2; if (to > 90) { g.fillStyle = "rgba(41,98,255,0.05)"; g.fillRect(x7, T, w - Rm - x7, h - T - Bm); } }
      g.fillStyle = "rgba(92,91,85,0.10)"; g.fillRect(Lm, Y(H), w - Lm - Rm, Y(L) - Y(H));
      if (C.t == null) { tag(X(1) + 10, Y(H) + 10, "opening range", soft); }
    }
    for (i = from; i <= last; i++) { var q = S[i], x = Math.round(X(i)) + 0.5, up = q[3] >= q[0], y1 = Y(Math.max(q[0], q[3])), y2 = Y(Math.min(q[0], q[3])), bw = Math.max(1, Math.floor(cw * 0.62)); ln(x, Y(q[1]), x, Y(q[2]), ink); if (bw < 3) { if (cw >= 4) bw = 3; else { if (!up) { g.fillStyle = ink; g.fillRect(x - 1, y1, 2, Math.max(1, y2 - y1)); } continue; } } g.fillStyle = up ? "#ffffff" : ink; g.fillRect(x - bw / 2, y1, bw, Math.max(1, y2 - y1)); if (bw > 2) { g.strokeStyle = ink; g.lineWidth = 1; g.strokeRect(x - bw / 2, y1, bw, Math.max(1, y2 - y1)); } }
    if (!daily && C.s != null) { var e = E(), r0 = R0(), sy = ST(); rule(e, "#1b7f4b", "buy " + f2(e), Y(sy) - Y(e) < 19 ? 88 : 0); rule(sy, "#b3261e", "stop " + f2(sy)); [1, 2, 3, 4, 5, 6].forEach(function (m) { var p = e + m * r0; if (p < b - pd * 0.2) { ln(Lm, Y(p), w - Rm, Y(p), "rgba(27,127,75,0.45)", [2, 4]); if (Y(p - r0) - Y(p) > 15 && Y(e) - Y(p) > 24) { g.textAlign = "right"; g.fillStyle = "#1b7f4b"; g.fillText("+" + m + "R", w - Rm - 4, Y(p) - 8); g.textAlign = "left"; } } }); }
    else if (!daily && C.t != null) rule(E(), "#1b7f4b", "buy " + f2(E()));
    if (!daily && C.t != null) plan(C)[1].forEach(function (f, i) { if (f[0] > last || (i && C.s == null) || (f[4] === 2 && C.p == null) || (f[4] === 3 && C.a == null) || (f[4] === 5 && C.o == null) || (f[4] === 4 && C.m == null)) return; if (f[0] < from) return; badge(X(f[0]), Y(f[2]), f[3] > 0 ? "B" : "S", f[3] > 0 ? "#1b7f4b" : f[4] === 1 || f[4] === 6 ? "#b3261e" : "#131722"); });
    g.fillStyle = soft; g.textAlign = "left"; if (daily) { g.fillText("18 August", Lm, h - 11); g.textAlign = "right"; g.fillText("3 November", X(D.length - 1) + 20, h - 11); }
    else if (to > 90) { if (X(78) - Lm > 120) g.fillText("4 November", Lm, h - 11); g.fillText("5 November", X(78), h - 11); } else { g.fillText("09:30", Lm, h - 11); if (last > 6) { g.textAlign = "center"; g.fillText(clock(last), Math.max(80, X(last)), h - 11); } }
    function rule(p, col, txt, sh) { sh = sh || 0; ln(Lm, Y(p), w - Rm, Y(p), col, [6, 3]); g.font = '600 12px "Segoe UI", system-ui, sans-serif'; var tw = g.measureText(txt).width + 12; g.fillStyle = col; g.fillRect(w - Rm - tw - sh, Y(p) - 9, tw, 18); g.fillStyle = "#fff"; g.textAlign = "left"; g.fillText(txt, w - Rm - tw - sh + 6, Y(p)); g.font = '500 12px "Segoe UI", system-ui, sans-serif'; }
    function badge(x, y, t, col) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fillStyle = col; g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 2; g.stroke(); g.fillStyle = "#fff"; g.font = '700 11px "Segoe UI", system-ui, sans-serif'; g.textAlign = "center"; g.fillText(t, x, y + 0.5); g.textAlign = "left"; g.font = '500 12px "Segoe UI", system-ui, sans-serif'; }
    function tag(x, y, t, col) { g.fillStyle = col; g.textAlign = "left"; g.fillText(t, x, y); }
    var o = !daily && C.s != null ? pos(last) : null; pl.hidden = !o || step < 3; if (o && step === 8 && !busy) o.r = plan(C)[0]; if (o) { pl.innerHTML = "<b>" + rr(o.r) + "</b>" + (C.z != null ? "<span>" + usd(o.r * RISK()) + "</span>" : ""); pl.className = "tst-pl " + (o.r < -0.004 ? "dn" : o.r > 0.004 ? "up" : ""); }
  }
  function ln(x1, y1, x2, y2, c, d) { g.strokeStyle = c; g.lineWidth = 1; g.setLineDash(d || []); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); }
  function nice(v) { var m = Math.pow(10, Math.floor(Math.log10(v))), q = v / m; return m * (q < 1.5 ? 1 : q < 3.5 ? 2 : q < 7.5 ? 5 : 10); }
  function RISK() { return [250, 1000, 5000][C.z == null ? 1 : C.z]; }
  function runTo(b, then) { tgt = b; cancelAnimationFrame(raf); if (api.reduced || api.frozen !== null || b <= now) { now = b; draw(); then && then(); return; } if (now < 0) now = 0; busy = true; var a = now, t0 = 0, dur = Math.min(2600, 260 + (b - a) * 60); (function f(t) { if (!t) { raf = requestAnimationFrame(f); return; } if (!t0) t0 = t; var u = Math.min(1, (t - t0) / dur); now = a + (b - a) * u; draw(); if (u < 1) raf = requestAnimationFrame(f); else { busy = false; then && then(); } })(); }
  function dead() { return C.s === 1 && C.t < 2; } // stopped within the first minutes
  function prepq(i) {
    var d = DEC[i], e, r0, b;
    if (d.k === "s") { e = E(); d.o = ["Under the opening range, at $542.30", "Closer: halfway, at $" + f2((e + L) / 2)]; d.a = [0, 1].map(function (j) { var st = j ? (e + L) / 2 : L, r1 = e - st; return (j ? "A tight <b>stop</b> allows twice the shares for the same money. It also sits where the price has just been. " : "Below this price the opening range has failed and with it the reason to own the share. That is where a <b>stop</b> belongs. ") + "From the entry to the stop is $" + f2(r1) + " a share. This distance is <b>1R</b>, and every result below is counted in it."; }); }
    if (d.k === "z") { r0 = R0(); d.a = [250, 1000, 5000].map(function (m) { var n = Math.floor(m / r0), v = n * E(); return "$" + m.toLocaleString("en-US") + " ÷ $" + f2(r0) + " = <b>" + n.toLocaleString("en-US") + " shares</b>, worth " + usd(v) + ". " + (v > 2 * ACC ? "That is " + (v / ACC).toFixed(1) + " times the account, more than an ordinary margin account may keep overnight." + (m === 5000 ? " Four such losses in a row cost about a fifth of the money." : "") : v > ACC ? "That is more than the account holds, so part of it is borrowed. " + (m === 5000 ? "Four such losses in a row cost about a fifth of the money." : "The planned loss is still " + (m / ACC * 100) + "%.") : "The planned loss is " + (m / ACC * 100) + "% of the account. The <b>position size</b> came from the stop, and conviction played no part in it."); }); }
    if (d.k === "p") { b = hitBar(E() + R0(), 1); d.at = plan({ t: C.t, s: C.s, p: 2 })[1][1][0]; d.time = clock(d.at); d.q = "The price reaches $" + f2(E() + R0()) + ". The trade is ahead by 1R. Take something?"; }
    if (d.k === "m") { d.at = DEC[4].at; d.time = DEC[4].time; }
    if (d.k === "a") { var f = plan({ t: C.t, s: C.s, p: C.p, m: C.m, a: 1, o: 0 })[1].filter(function (q) { return q[4] === 3; })[0]; d.at = f[0]; d.time = clock(d.at); d.q = "The price reaches $" + f2(f[2]) + ", 1.5R ahead. Buy more?"; }
  }
  function ask(i) {
    step = i; prepq(i); var d = DEC[i]; head(i, d.time); body.innerHTML = '<p class="tst-q">' + d.q + '</p><div class="tst-o">' + d.o.map(function (t, j) { return '<button type="button" class="tst-b" data-j="' + j + '">' + t + "</button>"; }).join("") + "</div>"; draw();
    [].forEach.call(body.querySelectorAll("button"), function (b) { b.onclick = function () { pick(i, +b.dataset.j); }; });
  }
  function head(i, t) { $(".tst-n").innerHTML = i < 8 ? "Decision " + (i + 1) + " of 8 <span>" + t + "</span>" : "The review"; [].forEach.call(el.querySelectorAll(".tst-dots i"), function (x, j) { x.className = j < i ? "on" : j === i ? "cur" : ""; }); }
  function pick(i, j) {
    var d = DEC[i]; C[d.k] = j; if (d.k === "t") DEC[2].o = []; var end = (d.k === "z" && dead()) || (d.k === "p" && j === 2) || d.k === "o";
    body.innerHTML = '<p class="tst-c">' + d.o[j] + '</p><p class="tst-a">' + d.a[j] + '</p><div class="tst-r"><button type="button" class="ibtn main">' + (d.k === "z" ? "Run the clock" : end ? (d.k === "o" && j === 1 ? "See the next day" : "See the result") : i === 6 ? "Run to the close" : i === 3 ? "Run the clock" : "Next") + "</button></div>"; draw();
    var n = body.querySelector("button"); if (el.contains(document.activeElement) || document.activeElement === document.body) n.focus({ preventScroll: true });
    n.onclick = function () { if (busy) return; n.disabled = true; if (end) { step = 8; runTo(d.k === "o" && j === 1 ? 155 : d.k === "o" ? 77 : d.k === "p" ? d.at : 1, finish); } else { var nx = i + 1; prepq(nx); step = Math.max(step, i); if (DEC[nx].at > now) runTo(DEC[nx].at, function () { ask(nx); }); else { if (DEC[nx].at === 0 && now < 0) now = 0; ask(nx); } } };
  }
  var NAME = { t: "Trigger", s: "Stop", p: "At +1R", m: "Stop after that", a: "Adding", o: "At the close" }, SH = { t: ["above 548.00", "at once", "first dip to VWAP"], s: ["under the range", "halfway"], p: ["keep all", "sell half", "sell all"], m: ["left alone", "raised to entry", "exit under VWAP"], a: ["no", "yes"], o: ["sold", "kept overnight"] };
  function finish() {
    done = true; var me = plan(C), r = me[0], c = full(C), better = P.filter(function (p) { return p[0] > r + 0.001; }).length, worse = P.filter(function (p) { return p[0] < r - 0.001; }).length; head(8);
    var why = dead() ? "At 09:36 the price dipped to $544.55, touched the tight stop, and turned. The share then rose to $559.15 without this trade. The last four decisions never came." : C.p === 2 ? "Out at 1R within half an hour. The share went on to $559.15." : C.o ? "The next day the S&P 500 fell 4.4%, its worst day in a year and a half. The share went through every stop in the first hour and closed at $535.93." : "Sold at $555.99, five dollars above the old high. The next day the share fell to $532.68.";
    var alt = ""; Object.keys(NAME).forEach(function (k) { if (dead() && k !== "t" && k !== "s") return; if (c.p === 2 && (k === "m" || k === "a" || k === "o")) return; alt += "<tr><th>" + NAME[k] + "</th><td>" + SH[k].map(function (t, j) { var q = full(c); q[k] = j; var v = plan(q)[0], mine = j === c[k]; return '<span class="' + (mine ? "me" : "") + '">' + t + " <b>" + rr(v) + "</b></span>"; }).join("") + "</td></tr>"; });
    body.innerHTML = '<p class="tst-res ' + (r < 0 ? "dn" : r > 0 ? "up" : "") + '"><b>' + rr(r) + "</b> <span>" + usd(r * RISK()) + (C.x === 1 ? ", had you taken it" : "") + '</span></p><p class="tst-a">' + why + '</p><p class="tst-h">All 150 ways to trade this idea. Yours is marked.</p><div class="tst-strip"><canvas aria-hidden="true"></canvas></div><p class="tst-a">' + (better || "None") + " of them did better and " + (worse || "none") + ' did worse.</p><p class="tst-a"><b>This is one day.</b> Over 408 random days, further down the page, the same plan averaged ' + rr(AVG[key(c)][0]) + ", give or take " + AVG[key(c)][1].toFixed(2) + 'R, after small costs.</p><p class="tst-h">Change one decision, keep the rest</p><table class="tst-t"><tbody>' + alt + '</tbody></table><div class="tst-r"><button type="button" class="ibtn main">Trade it again</button></div>';
    strip(); draw(); body.querySelector(".tst-r button").onclick = function () { C = {}; now = -1; done = false; ask(0); }; api.say("Result " + rr(r));
  }
  function strip() {
    var box = body.querySelector(".tst-strip"); if (!box) return; var c = box.querySelector("canvas"), w = box.clientWidth, h = box.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), th = api.theme(), q = c.getContext("2d"); if (!w) return; c.width = Math.round(w * r); c.height = Math.round(h * r); q.setTransform(r, 0, 0, r, 0, 0); q.clearRect(0, 0, w, h);
    var X = function (v) { return 14 + (w - 28) * (v + 2.6) / 12.9; }, base = h - 24, bin = {}, me = plan(C)[0], max = 0; P.forEach(function (p) { var b = Math.round(p[0] * 4) / 4; bin[b] = (bin[b] || 0) + 1; max = Math.max(max, bin[b]); });
    q.font = '500 13px "Segoe UI", system-ui, sans-serif'; q.textAlign = "center"; q.textBaseline = "alphabetic"; [-2, 0, 2, 4, 6, 8, 10].forEach(function (v) { q.fillStyle = th.muted; q.fillText((v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v) + "R", X(v), h - 5); q.strokeStyle = v ? th.line : th.axis; q.beginPath(); q.moveTo(X(v), 4); q.lineTo(X(v), base); q.stroke(); });
    var bw = Math.max(4, (X(0.25) - X(0)) - 1.5), mb = Math.round(me * 4) / 4; Object.keys(bin).forEach(function (b) { b = +b; var hh = (base - 20) * bin[b] / max; q.fillStyle = b === mb ? th.accent : th.muted; q.globalAlpha = b === mb ? 1 : 0.45; q.fillRect(X(b) - bw / 2, base - hh, bw, hh); }); q.globalAlpha = 1;
    q.fillStyle = th.accent; var yy = base - (base - 20) * bin[mb] / max - 5, xx = X(mb); q.beginPath(); q.moveTo(xx, yy); q.lineTo(xx - 5, yy - 8); q.lineTo(xx + 5, yy - 8); q.fill();
  }
  api.onTheme(function () { draw(); if (done) strip(); }); api.size(function () { draw(); if (done) strip(); }); ask(0);
  if (data && data.demo) { C = { x: 0, t: 0, s: 0, z: 1, p: 1, m: 1, a: 0, o: 1 }; }
  // ?play=0,0,0,1,0,0,0,0 in the address answers for the reader (used for photographs and tests)
  var auto = /[?&]play=([\d,]+)/.exec(location.search); if (auto) auto[1].split(",").forEach(function (j) { if (done) return; var b = body.querySelectorAll(".tst-b")[+j]; if (!b) return; b.click(); var n = body.querySelector(".tst-r button"); if (n) n.click(); });
});
