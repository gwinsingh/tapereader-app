// 10,000 accounts, each making the seven bets of the post on a fortnight drawn at random. One dot per account. The shares of accounts per bucket come from every fortnight of the
// 300 most traded US shares, 2016 to 2026 (research/edition2/nvda-options-500-to-1-million/3-fortnights.js, 7-pack.js); each press draws 10,000 new accounts from them.
TR.custom("nvda-options-500-to-1-million-crowd", function (el, data, api) {
  "use strict";
  var P = /*CROWD*/{}, who = "all", s = "1", back = "1", th = api.theme(), rnd = api.rng(2611), cnt = [], dots = [], seen = 0, won = 0, runs = 0, W = 0, at = 1;
  var NM = ["under $250", "$250 to $500", "$500 to $1,000", "$1,000 to $2,636", "to $5,000", "to $10,000", "to $25,000", "to $100,000", "to $1 million", "reached $1 million"];
  el.innerHTML = '<div class="nvc-dial">' + [["s", "Stakes", [["1", "as in the post"], ["0.5", "half"], ["0.1", "a tenth"]]], ["back", "A dollar in the average option gives back", [["1", "$1.00"], ["0.9", "90 cents"], ["0.75", "75 cents"]]], ["who", "Fortnights of", [["all", "300 shares"], ["nv", "Nvidia only"]]]].map(function (r) { return '<div><span>' + r[1] + '</span><div>' + r[2].map(function (o) { return '<button type="button" class="ibtn" data-g="' + r[0] + '" data-v="' + o[0] + '">' + o[1] + "</button>"; }).join("") + "</div></div>"; }).join("") +
    '</div><div class="nvc-body"><div class="nvc-pic"><canvas aria-hidden="true"></canvas></div><div class="nvc-side"><ol class="nvc-list"></ol><button type="button" class="ibtn main nvc-go">Open 10,000 new accounts</button><p class="nvc-tot"></p></div></div><p class="nvc-say" aria-live="polite"></p>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".nvc-pic"), cv = pic.firstChild, g = cv.getContext("2d"), list = $(".nvc-list");
  function cur() { return P[who + "|" + s + "|" + back]; }
  function deal() { var p = cur().p, c = p.map(function () { return 0; }), j, k, u; for (j = 0; j < 1e4; j++) { u = rnd(); for (k = 9; k > 0; k--) { if (u < p[k]) break; u -= p[k]; } c[k]++; } cnt = c; dots = []; for (k = 0; k < 10; k++) for (j = 0; j < c[k]; j++) dots.push(k); for (j = dots.length - 1; j > 0; j--) { u = Math.floor(rnd() * (j + 1)); k = dots[j]; dots[j] = dots[u]; dots[u] = k; } seen += 1e4; runs++; won += c[9]; at = api.still() ? 1 : 0; t0 = 0; show(); }
  function col(k) { return k === 9 ? th.accent : k >= 4 ? th.green : k === 3 ? th.axis : th.dark ? "#4a4a48" : "#d9d8d2"; }
  var t0 = 0, raf = 0;
  function draw(now) { raf = 0; if (!W) return; if (at < 1) { if (!t0) t0 = now; at = Math.min(1, (now - t0) / 900); } var c = W / 100, j, x, y, k, n = Math.floor(1e4 * at); g.clearRect(0, 0, W, W);
    for (k = 0; k < 10; k++) { if (k === 9) continue; g.fillStyle = col(k); for (j = 0; j < n; j++) if (dots[j] === k) { x = j % 100; y = (j - x) / 100; g.fillRect(x * c + c * 0.12, y * c + c * 0.12, c * 0.76, c * 0.76); } }
    for (j = 0; j < n; j++) if (dots[j] === 9) { x = (j % 100 + 0.5) * c; y = (Math.floor(j / 100) + 0.5) * c; g.fillStyle = th.surface; g.beginPath(); g.arc(x, y, Math.max(11, c * 2.6), 0, 7); g.fill(); g.strokeStyle = th.accent; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, Math.max(9, c * 2.1), 0, 7); g.stroke(); g.fillStyle = th.accent; g.beginPath(); g.arc(x, y, Math.max(3.5, c * 0.8), 0, 7); g.fill(); }
    if (at < 1) raf = requestAnimationFrame(draw); }
  function wake() { if (!raf) raf = requestAnimationFrame(draw); }
  function num(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function show() {
    [].forEach.call(el.querySelectorAll("[data-g]"), function (b) { var k = b.getAttribute("data-g"); b.setAttribute("aria-pressed", String((k === "s" ? s : k === "back" ? back : who) === b.getAttribute("data-v"))); });
    var mx = Math.max.apply(null, cnt); list.innerHTML = cnt.map(function (n, k) { return '<li class="' + (k === 9 ? "nvc-m" : "") + '"><span>' + NM[k] + '</span><i style="width:' + (n ? Math.max(1.2, n / mx * 100) : 0).toFixed(1) + "%;background:" + col(k) + '"></i><b>' + num(n) + "</b></li>"; }).reverse().join("");
    $(".nvc-tot").textContent = "Accounts opened with these settings: " + num(seen) + ". Reached a million: " + won + ".";
    var p = cur().p, q = p[9], left = p[0] + p[1], up = p.slice(4).reduce(function (a, b) { return a + b; }, 0);
    $(".nvc-say").innerHTML = "On all fortnights together the middle account ends at <strong>$" + num(cur().med) + "</strong>. " + (left > 0.0005 ? Math.round(left * 100) + " in 100 end under $500, " : "None ends under $500, ") + Math.round(up * 100) + " in 100 end ahead. " + (q * 2e6 < 1 ? "A million is out of reach at this size." : "A million: about 1 account in " + num(1 / q > 1e4 ? Math.round(1 / q / 1000) * 1000 : Math.round(1 / q / 100) * 100) + ".");
    wake();
  }
  [].forEach.call(el.querySelectorAll("[data-g]"), function (b) { b.onclick = function () { var k = b.getAttribute("data-g"), v = b.getAttribute("data-v"); if (k === "s") s = v; else if (k === "back") back = v; else who = v; seen = won = 0; deal(); }; }); $(".nvc-go").onclick = deal;
  api.size(function () { W = pic.clientWidth; var r = Math.min(2, window.devicePixelRatio || 1); cv.width = cv.height = Math.round(W * r); cv.style.height = W + "px"; g.setTransform(r, 0, 0, r, 0, 0); at = 1; if (raf) cancelAnimationFrame(raf); draw(0); });
  api.onTheme(function (t) { th = t; at = 1; show(); }); deal(); at = 1;
});
