// One deck of cards. Take cards out, or deal rounds, and see the edge and the bet move. The edge is a straight-line rule fitted to the ten altered decks in
// Table 1 of Thorp's 1961 paper (research/edition2/ed-thorp/edge-fit.js); when exactly four cards of one rank are gone, the paper's own figure is shown.
TR.custom("ed-thorp-deck", function (el, data, api) {
  var RK = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"], C = [39.88, -9.8, -15.44, -21.08, -32.24, -15.2, -7.76, 6.64, 18.16, 36.83], PAPER = [-2.72, 1.42, 1.89, 2.36, 3.29, 1.87, 1.25, 0.05, -0.91];
  var n, log = [], last = [], fresh = true, D = document;
  el.classList.add("edt-mod");
  el.innerHTML = '<div class="edt-top"><div class="edt-n edt-hot"><b></b><span>the player’s edge on the next hand</span></div><div class="edt-n"><b></b><span>the bet, with $10,000 in hand</span></div><div class="edt-n"><b></b><span>cards still in the deck</span></div></div>' +
    '<div class="edt-scale" aria-hidden="true"><i class="edt-zero"></i><i class="edt-pin"></i><span style="left:0">−6%</span><span style="left:50%">even</span><span style="left:100%">+6%</span></div><div class="edt-cards"></div>' +
    '<div class="edt-btn"><button type="button" class="ibtn main">Deal a round</button><button type="button" class="ibtn">Fresh deck</button><button type="button" class="ibtn">All fives gone</button><button type="button" class="ibtn">All aces gone</button></div><p class="edt-say" aria-live="polite"></p><div class="edt-log" aria-hidden="true"></div>';
  var N = el.querySelectorAll(".edt-n b"), pin = el.querySelector(".edt-pin"), cards = el.querySelector(".edt-cards"), B = el.querySelectorAll(".ibtn"), say = el.querySelector(".edt-say"), hist = el.querySelector(".edt-log");
  RK.forEach(function (r, i) { var b = D.createElement("button"); b.type = "button"; b.className = "edt-rank"; b.innerHTML = "<b>" + r + "</b><s>♠</s><s>♥</s><s>♦</s><s>♣</s>"; b.onclick = function () { last = []; if (n[i] > 0) { n[i]--; last = [i]; } else n[i] = 4; log = []; show(); }; cards.appendChild(b); });
  function left() { return n.reduce(function (a, b) { return a + b; }, 0); }
  function edge() { var L = left(), out = n.map(function (x) { return 4 - x; }), gone = 52 - L, e = -0.21, i; if (gone === 4) for (i = 0; i < 9; i++) if (out[i] === 4) return PAPER[i]; for (i = 0; i < 13; i++) e += C[Math.min(9, i)] * (n[i] / L - 1 / 13); return e; }
  function money(e) { var b = 10000 * e / 100 / 1.29; return b <= 50 ? 50 : b >= 500 ? 500 : Math.round(b / 5) * 5; }
  function deck(a) { n = [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]; a.forEach(function (i) { n[i] = 0; }); last = []; log = []; }
  function deal() { if (left() < 16) { deck([]); say.textContent = ""; fresh = true; show(); return; } var k = 4 + Math.floor(Math.random() * 4); last = []; while (k--) { var q = Math.floor(Math.random() * left()), i = 0; while (q >= n[i]) { q -= n[i]; i++; } n[i]--; last.push(i); } log.push(edge()); show(); }
  function show() {
    var e = edge(), m = money(e), L = left(), up = e > 0.05;
    N[0].textContent = (e < -0.004 ? "−" : e > 0.004 ? "+" : "") + Math.abs(e).toFixed(1) + "%"; N[0].style.color = up ? "" : "var(--ink)"; N[1].textContent = "$" + m; N[2].textContent = L;
    pin.style.left = Math.max(0, Math.min(100, 50 + e / 12 * 100)) + "%"; pin.className = "edt-pin" + (up ? " edt-up" : "");
    [].forEach.call(cards.children, function (b, i) { var c = 0; last.forEach(function (x) { if (x === i) c++; }); [].forEach.call(b.querySelectorAll("s"), function (s, k) { s.className = k < n[i] ? "" : k < n[i] + c ? "edt-new" : "edt-out"; }); b.setAttribute("aria-label", RK[i] + ": " + n[i] + " of 4 left. Take one out"); });
    var t = L === 52 ? "A full deck. The house has a small edge, so the player bets the least the table allows and waits." : L < 16 ? "The dealer shuffles now, and the edge is gone. Deal again for a fresh deck." :
      m >= 500 ? "Rare and rich. The edge would allow more than $500; the table does not." : m > 50 ? "The remaining cards favour the player. The bet follows the edge: about " + (m / 100).toFixed(1).replace(/\.0$/, "") + "% of the money." : e > 0 ? "A trace of an edge, too small to raise the bet." : "The remaining cards favour the house. Smallest bet, and wait.";
    if (52 - L === 4 && n[4] === 0) t = "The four fives are gone and nothing else has changed. The house edge of 0.2% has become a player’s edge of 3.3%, the figure in the 1961 paper."; if (52 - L === 4 && n[0] === 0) t = "Without its aces the same deck favours the house by 2.7%. The player bets the minimum."; say.textContent = t;
    hist.innerHTML = log.length > 1 ? "<span>This deck, round by round</span>" + log.map(function (x) { var h = Math.min(26, Math.abs(x) * 5); return '<i class="' + (x > 0.05 ? "edt-up" : "") + '"><u style="height:' + Math.max(2, h) + "px;" + (x > 0 ? "bottom:50%" : "top:50%") + '"></u></i>'; }).join("") : "";
  }
  B[0].onclick = deal; B[1].onclick = function () { deck([]); show(); }; B[2].onclick = function () { deck([4]); show(); }; B[3].onclick = function () { deck([0]); show(); };
  deck([4]); show();
});
