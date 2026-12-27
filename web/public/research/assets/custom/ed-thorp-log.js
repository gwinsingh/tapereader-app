// What a trade log can say about its own edge. Two ways in: four numbers, or the list of results in R. Nothing is sent or stored.
// Range: average ± q standard errors, q from Student's t for n − 1 and widened (Šidák) when the log is the best of k setups. With four numbers the wins and losses are
// given the spread of 72,947 real breakouts (wins 0.90 of their average, losses 0.40). Kelly: two outcomes for the numbers, the growth-maximising fraction for a list.
// Ceiling: none while the range includes zero, under 30 trades or under 10 losing ones; else the smallest of three: Kelly at the low end of the range, half of the Kelly
// size shortened by t²/(1 + t²), and the size at which 1R, or the worst trade of the list if larger, costs 5% of the account. Checked in research/edition2/ed-thorp/log-check.js.
TR.custom("ed-thorp-log", function (el, data, api) {
  var MAXR = 0.05, P = { w: (data && data.w) || 40, b: (data && data.b) || 2.5, n: 100, k: 1, u: 1 }, list = null, bad = [], th = api.theme(), D = document, R;
  el.classList.add("edt-mod");
  function dial(id, t, a, z, s) { return '<label class="islide" data-i="' + id + '"><span>' + t + '</span><output></output><input type="range" min="' + a + '" max="' + z + '" step="' + s + '"></label>'; }
  el.innerHTML = '<div class="edt-btn edt-tabs"><button type="button" class="ibtn" aria-pressed="true">Four numbers</button><button type="button" class="ibtn" aria-pressed="false">Paste a list of results in R</button></div><div class="edt-top"><div class="edt-n"><b></b><span>average result of a trade in the log</span></div><div class="edt-n edt-hot"><b></b><span>where the true average probably lies</span></div><div class="edt-n"><b></b><span>trades until a log like this stands clear of zero</span></div></div>' +
    '<div class="edt-pic edt-bell"></div><p class="edt-say" aria-live="polite"></p><div class="edt-paste" hidden><label for="edt-list">One result per trade, in R, with spaces, commas or new lines between them. Nothing you type leaves this page: no request is sent and nothing is stored.</label><textarea id="edt-list" rows="4" autocomplete="off" spellcheck="false" placeholder="-1, 2.4, -1, -0.6, 3.1, -1 …"></textarea><p class="edt-read" aria-live="polite"></p></div>' +
    '<div class="edt-dials">' + dial("w", "Win rate", 15, 80, 1) + dial("b", "Average win ÷ average loss", 0.5, 8, 0.1) + dial("n", "Trades in the log", 20, 1000, 10) + dial("k", "Setups tried before keeping this one", 1, 20, 1) + dial("u", "Risk on each trade", 0.25, 10, 0.25) + "</div><dl class=\"edt-out\"></dl><p class=\"edt-cannot\"><b>What it cannot know:</b> which trades were left out of the log, whether the next market will be like the last, how far a gap can carry a loss beyond the stop, and how many of the trades were really one bet. Each of these makes the true range wider and the bearable size smaller.</p>";
  var N = el.querySelectorAll(".edt-n b"), say = el.querySelector(".edt-say"), out = el.querySelector(".edt-out"), tabs = el.querySelectorAll(".edt-tabs .ibtn"), paste = el.querySelector(".edt-paste"), read = el.querySelector(".edt-read"), ta = el.querySelector("textarea"), box = el.querySelector(".edt-pic"), cv = D.createElement("canvas"); cv.setAttribute("aria-hidden", "true"); box.appendChild(cv); var g = cv.getContext("2d"), mode = 0;
  function r2(v, plus) { return (v < -0.004 ? "−" : v > 0.004 && plus ? "+" : "") + Math.abs(v).toFixed(2); }
  function tail(z) { var t = 1 / (1 + 0.2316419 * Math.abs(z)), p = 0.39894228 * Math.exp(-z * z / 2) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z >= 0 ? p : 1 - p; }
  // Wallace's approximation ties Student's t to the normal curve, in both directions
  function toZ(t, v) { return (t < 0 ? -1 : 1) * (8 * v + 1) / (8 * v + 3) * Math.sqrt(v * Math.log(1 + t * t / v)); }
  function toT(z, v) { var u = z * (8 * v + 3) / (8 * v + 1); return Math.sqrt(v * (Math.exp(u * u / v) - 1)); }
  function zFor(k) { var p = 1 - Math.pow(0.975, 1 / k), a = 0, b = 6; for (var i = 0; i < 40; i++) { var x = (a + b) / 2; if (tail(x) > p) a = x; else b = x; } return a; }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  // Reads "-1, 2.4", "+2R", "-1,5; 2,4", "(1.2)", "− 1". Anything else is left out and shown.
  function parse(text) {
    var s = text.replace(/[\u2212\u2013\u2014]/g, "-").replace(/\(\s*(\d[\d.,]*)\s*r?\s*\)/gi, " -$1 ").replace(/(^|[\s,;])([-+])\s+(?=[\d.])/g, "$1$2").replace(/(\d)\s+r(?![a-z])/gi, "$1"), out = [], no = [];
    var lines = s.split("\n").filter(function (l) { return l.trim(); }), num = /^\s*\d+[.):]\s+(?=\S)/; if (lines.length > 1 && lines.every(function (l) { return num.test(l); })) s = lines.map(function (l) { return l.replace(num, ""); }).join("\n");
    var words = s.split(/[\s;]+/).map(function (w) { return w.replace(/^,+|,+$/g, ""); }).filter(Boolean), inner = words.filter(function (w) { return w.indexOf(",") > 0; });
    var dec = inner.length > 0 && !/\d\.\d/.test(s) && inner.every(function (w) { return /^[-+]?\d+,\d+r?$/i.test(w); });
    var mixed = !dec && words.length > inner.length; // "-1,5" among plain numbers: one result or two? Left out and shown
    words.forEach(function (w) { if (mixed && /^[-+]?\d+,\d+r?$/i.test(w)) { no.push(w); return; } (dec ? [w.replace(",", ".")] : w.split(",")).forEach(function (x) { if (!x) return; if (/^[-+]?(\d+\.?\d*|\.\d+)r?$/i.test(x)) out.push(parseFloat(x)); else no.push(x); }); });
    return { list: out, bad: no };
  }
  function calc() {
    var m, sd, n, f = 0, w, b, losers, worst = -1;
    if (mode) {
      n = list.length; m = sum(list) / n; sd = Math.sqrt(sum(list.map(function (x) { return (x - m) * (x - m); })) / (n - 1)); var W = list.filter(function (x) { return x > 0; }), L = list.filter(function (x) { return x < 0; });
      w = W.length / n; losers = L.length; b = losers && W.length ? -(sum(W) / W.length) / (sum(L) / losers) : 0; worst = Math.min.apply(null, list);
      if (m > 0 && losers) { var hi = Math.min(1, 0.999 / -worst), lo = 0; for (var i = 0; i < 50; i++) { var x = (lo + hi) / 2, d = 0; list.forEach(function (r) { d += r / (1 + x * r); }); if (d > 0) lo = x; else hi = x; } f = lo; }
    } else { w = P.w / 100; b = P.b; n = P.n; losers = Math.round(n * (1 - w)); m = w * b - (1 - w); sd = Math.sqrt(w * b * b * 1.81 + (1 - w) * 1.16 - m * m); f = Math.max(0, w - (1 - w) / b); }
    if (Math.abs(m) < 1e-9) m = 0;
    var blind = !(sd > 1e-9) || (mode && !losers), se = sd / Math.sqrt(n), t = blind ? 0 : m / se, q = toT(zFor(P.k), n - 1), lo1 = m - q * se, p = tail(toZ(t, n - 1)), s = t * t / (1 + t * t);
    var why = blind || m <= 0 ? "" : lo1 <= 0 ? "none: the range includes zero" : n < 30 ? "none: under 30 trades" : losers < 10 ? "none: under 10 losing trades" : "", c = blind || m <= 0 || why ? 0 : Math.min(f * lo1 / m, f * s / 2, MAXR / Math.max(1, -worst)), top = c > 0 && c === MAXR / Math.max(1, -worst);
    return { m: m, se: se, n: n, w: w, b: b, f: f, c: c, why: why, top: top, q: q, lo: lo1, hi: m + q * se, alone: m - toT(zFor(1), n - 1) * se, p: p, pk: 1 - Math.pow(1 - p, P.k), blind: blind, losers: losers, worst: worst, need: m > 0 ? Math.ceil(Math.pow(q * sd / m, 2)) : null };
  }
  function draw() {
    var w = box.clientWidth, h = box.clientHeight, r = Math.min(2, window.devicePixelRatio || 1); if (!w || !R || R.blind) return; cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h);
    var A = Math.min(-0.6, Math.floor((R.m - 3.2 * R.se) * 5) / 5), Z = Math.max(1, Math.ceil((R.m + 3.2 * R.se) * 5) / 5), y1 = h - 30, y0 = 26; function X(v) { return 8 + (w - 16) * (v - A) / (Z - A); } function bell(v) { return Math.exp(-Math.pow((v - R.m) / R.se, 2) / 2); } function Y(q) { return y1 - (y1 - y0) * q; }
    function area(a, z, col, al) { if (z <= a) return; g.beginPath(); g.moveTo(X(a), y1); for (var i = 0; i <= 120; i++) { var v = a + (z - a) * i / 120; g.lineTo(X(v), Y(bell(v))); } g.lineTo(X(z), y1); g.closePath(); g.globalAlpha = al; g.fillStyle = col; g.fill(); g.globalAlpha = 1; }
    area(Math.min(0, Math.max(A, R.m - 5 * R.se)), Math.min(0, Z), th.accent, 0.75); area(Math.max(0, A), Z, th.ink, th.dark ? 0.28 : 0.2);
    g.lineWidth = 1; g.strokeStyle = th.axis; g.beginPath(); g.moveTo(8, y1); g.lineTo(w - 8, y1); g.stroke(); g.strokeStyle = th.ink; g.lineWidth = 1.4; g.beginPath(); g.moveTo(X(0), y0 - 10); g.lineTo(X(0), y1 + 5); g.stroke();
    var lo = R.lo, hi = R.hi; g.lineWidth = 4; g.strokeStyle = th.accent; g.beginPath(); g.moveTo(X(Math.max(A, lo)), y1); g.lineTo(X(Math.min(Z, hi)), y1); g.stroke();
    g.font = "500 13.5px 'Segoe UI', system-ui, sans-serif"; g.fillStyle = th.ink2; g.textBaseline = "middle"; var st = Z - A > 6 ? 2 : Z - A > 3 ? 1 : 0.5; g.textAlign = "center"; for (var v = Math.ceil(A / st) * st; v <= Z + 1e-9; v += st) { var x = X(v); if (x > 18 && x < w - 20) g.fillText((v < -1e-9 ? "−" : v > 1e-9 ? "+" : "") + Math.abs(v).toFixed(st < 1 ? 1 : 0) + "R", x, h - 12); }
    g.fillStyle = th.ink; var left = X(0) > w * 0.55; g.textAlign = left ? "right" : "left"; g.fillText("no edge here or to the left", X(0) + (left ? -7 : 7), y0 - 12);
  }
  function in100(p) { var x = p * 100; return x < 0.1 ? "fewer than 1 in 1,000" : x < 1 ? "fewer than 1 in 100" : "about " + Math.round(x) + " in 100"; }
  function perc(f) { return (f * 100).toFixed(f < 0.1 ? 1 : 0).replace(".0", "") + "%"; }
  function show() {
    [].forEach.call(el.querySelectorAll(".islide"), function (l) { var i = l.getAttribute("data-i"), v = P[i]; l.querySelector("input").value = v; l.querySelector("output").textContent = i === "w" || i === "u" ? v + "%" : i === "b" ? v.toFixed(1) + " to 1" : v; l.hidden = !!mode && (i === "w" || i === "b" || i === "n"); });
    var stop = "", LS = mode && list ? list.filter(function (x) { return x < 0; }) : [], al = LS.length ? -sum(LS) / LS.length : 1;
    if (mode) {
      read.textContent = !list || (!list.length && !bad.length) ? "" : "Read " + list.length + (list.length === 1 ? " result" : " results") + (list.length ? ": " + list.slice(0, 6).map(function (x) { return r2(x, 1); }).join("; ") + (list.length > 6 ? " …" : ".") : ".") + (bad.length ? " Left out, not clear: " + bad.slice(0, 4).map(function (x) { return x.slice(0, 14); }).join("; ") + (bad.length > 4 ? " and " + (bad.length - 4) + " more." : ".") : "");
      if (!list || list.length < 10) stop = "Ten results are the least this needs; the figures below appear then."; else if (al > 5 || al < 0.1) stop = "The average loss in this list is " + (al >= 100 ? Math.round(al).toLocaleString("en-US") : al.toFixed(al < 0.1 ? 3 : 1)) + ". In R it is usually near 1. Divide each result by the amount risked on that trade, then paste again.";
    }
    el.classList.toggle("edt-wait", !!stop); if (stop) { say.textContent = stop; N[0].textContent = N[1].textContent = N[2].textContent = "…"; out.innerHTML = ""; R = null; g.clearRect(0, 0, cv.width, cv.height); return; }
    R = calc(); el.classList.toggle("edt-wait", R.blind); if (R.blind) g.clearRect(0, 0, cv.width, cv.height);
    N[0].textContent = r2(R.m, 1) + "R"; N[1].textContent = R.blind ? "cannot say" : r2(R.lo, 1) + " to " + r2(R.hi, 1) + "R"; N[2].textContent = R.m <= 0 ? "none" : R.blind ? "cannot say" : R.need > 20000 ? "20,000+" : Math.max(R.need, 10).toLocaleString("en-US");
    say.textContent = R.m <= 0 ? "This log shows no edge. No bet size turns a losing average into a winning one." : R.blind ? "There is no losing trade in this list. What a loss will cost, and how often it comes, cannot be read from it, so no range and no size are shown." :
      R.lo <= 0 ? (R.alone > 0 ? "Alone, this log would stand clear of zero. As the best of " + P.k + " setups it does not: luck gets " + P.k + " tries." : "The range still includes zero. A log of " + R.n + " trades with this spread cannot tell the method from luck." + (P.k > 1 ? " Choosing it from " + P.k + " setups makes a lucky log more likely still." : "")) :
      "The whole range is above zero. If the coming trades are like those in the log, the edge is probably real; its size is still uncertain." + (R.losers < 10 ? " With only " + R.losers + " losing trades the range is probably too narrow." : "");
    var ten = 1 - Math.pow(1 - P.u / 100, 10), rows = [], u = P.u / 100;
    if (!R.blind) rows.push(["Methods with nothing in them whose log would look this good", in100(R.p) + (P.k > 1 ? "; as the best of " + P.k + ", " + in100(R.pk) : "")]);
    if (mode) { rows.push(["Winners in the list", Math.round(R.w * 100) + "%" + (R.b ? ", average win " + R.b.toFixed(1) + " times the average loss" : "")]); if (R.m > 0) rows.push(["Average without the best trade", r2((R.m * R.n - Math.max.apply(null, list)) / (R.n - 1), 1) + "R"]); if (R.worst < -1.2) rows.push(["Worst trade, at a risk of " + P.u + "%", r2(R.worst, 1) + "R, or −" + (-R.worst * P.u).toFixed(1) + "% of the account"]); }
    if (R.m > 0 && !R.blind) { rows.push(["Kelly size if the log were the exact truth", perc(R.f)], ["The most this log can support", "<b>" + (R.c ? perc(R.c) + (R.top ? ", the highest shown here" : "") : R.why) + "</b>"]); if (R.c) rows.push(["A risk of " + P.u + "% is", u > R.c * 1.001 ? "above that" : R.c / u < 1.5 ? "close to that ceiling" : "about 1/" + Math.round(R.c / u) + " of that"]); else rows.push(["Until then", "the smallest size that can be traded"]); }
    rows.push(["Ten losses in a row at a risk of " + P.u + "%", "−" + (ten * 100).toFixed(ten < 0.1 ? 1 : 0) + "% of the account"]); out.innerHTML = rows.map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + x[1] + "</dd></div>"; }).join(""); draw();
  }
  [].forEach.call(el.querySelectorAll(".islide"), function (l) { l.querySelector("input").oninput = function () { P[l.getAttribute("data-i")] = +this.value; show(); }; });
  [].forEach.call(tabs, function (b, i) { b.onclick = function () { mode = i; tabs[0].setAttribute("aria-pressed", String(!i)); tabs[1].setAttribute("aria-pressed", String(!!i)); paste.hidden = !i; show(); }; });
  ta.oninput = function () { var q = parse(this.value); list = q.list; bad = q.bad; show(); };
  api.onTheme(function (t) { th = t; draw(); }); api.size(draw); show();
});
