// The follow-through day on every fall of 10% or more, at four sizes of the day. Data and signals: research/edition2/william-oneil/ftd.js and lab.js.
TR.custom("william-oneil-bell", function (el, data, api) {
  var DB = /*DATA*/null;
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], TH = ["1", "1.25", "1.7", "2"], th = api.theme(), idx = "GSPC", bar = "1.25", sel = 0, prog = 1, t0 = 0, playing = false;
  Object.keys(DB).forEach(function (k) { // unpack closes and dates
    var q = DB[k], c = [], p = 0, i = 0, d = [], st = {}, day = 0; while (i < q.c.length) { if (q.c[i] === "!") { p += parseInt(q.c.substr(i + 1, 4), 36) - 5000; i += 5; } else { p += (q.c[i] === "~" ? 92 : q.c.charCodeAt(i)) - 79; i++; } c.push(Math.exp(p / 500)); }
    q.st.forEach(function (x) { st[x[0]] = x[1]; }); for (i = 0; i < q.d.length; i++) { day = st[i] != null ? st[i] : day + +q.d[i]; d.push(day); } q.px = c; q.day = d;
  });
  el.innerHTML = '<div class="wob-dials"><fieldset><legend>How big must the day be?</legend><div class="wob-seg wob-th">' + TH.map(function (v) { return '<button type="button" data-v="' + v + '">' + v + "%</button>"; }).join("") + '</div></fieldset><fieldset><legend>Index</legend><div class="wob-seg wob-ix"><button type="button" data-v="GSPC">S&amp;P 500</button><button type="button" data-v="IXIC">Nasdaq</button></div></fieldset></div>' +
    '<p class="wob-l" aria-live="polite"></p><p class="wob-s"></p><div class="wob-pic"><canvas aria-hidden="true"></canvas></div><div class="wob-nav"><button type="button" class="ibtn wob-p" aria-label="Previous fall">←</button><button type="button" class="ibtn wob-n" aria-label="Next fall">→</button><span>Every fall since <b class="wob-y"></b>, one column each. Tap a column.</span></div><div class="wob-all" tabindex="0" role="slider" aria-label="Choose a fall"><canvas aria-hidden="true"></canvas></div>' +
    '<p class="wob-key"><span><i class="g"></i>signal that held</span><span><i class="b"></i>false signal</span><span><i class="o"></i>not decided yet</span></p><p class="wob-tot"></p>';
  var $ = function (q) { return el.querySelector(q); }, pic = $(".wob-pic"), all = $(".wob-all"), g = pic.firstChild.getContext("2d"), a = all.firstChild.getContext("2d");
  function bad() { return th.dark ? "#e8925c" : "#c45c28"; }
  function date(n, y) { var d = new Date(n * 864e5); return y ? MON[d.getUTCMonth()] + " " + d.getUTCFullYear() : d.getUTCDate() + " " + MON[d.getUTCMonth()] + " " + d.getUTCFullYear(); }
  function eps() { return DB[idx].T[bar]; }
  function word(n) { return ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][n] || n; }
  function cap(s) { return s[0].toUpperCase() + s.slice(1); }
  function fit(cv, box) { var w = box.clientWidth, h = box.clientHeight, r = Math.min(2, window.devicePixelRatio || 1), c = cv.canvas; if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); } cv.setTransform(r, 0, 0, r, 0, 0); cv.clearRect(0, 0, w, h); return [w, h]; }
  function dot(c, x, y, r, kind) { c.beginPath(); c.arc(x, y, r, 0, 7); if (kind === 1) { c.fillStyle = th.accent; c.fill(); c.strokeStyle = th.surface; c.lineWidth = 1.5; c.stroke(); } else { c.fillStyle = th.surface; c.fill(); c.strokeStyle = kind === 0 ? bad() : th.accent; c.lineWidth = Math.min(2.5, r * 0.55); if (kind === 2) c.setLineDash([2, 2.5]); c.stroke(); c.setLineDash([]); } }
  function chart() {
    var z = fit(g, pic), w = z[0], h = z[1]; if (!w) return; var q = DB[idx], e = eps()[sel], i0 = Math.max(0, e[0] - 10), i1 = Math.min(q.px.length - 1, e[1] + 10), n = i1 - i0, L = 4, R = 8, T = 26, B = 28, lo = 1e9, hi = 0, i;
    while (i0 < e[0] && q.day[e[0]] - q.day[i0] > 40) i0++; while (i1 > e[1] && q.day[i1] - q.day[e[1]] > 40) i1--; n = i1 - i0;
    for (i = i0; i <= i1; i++) { lo = Math.min(lo, q.px[i]); hi = Math.max(hi, q.px[i]); }
    var X = function (i) { return L + (i - i0) / n * (w - L - R); }, Y = function (v) { return T + (Math.log(hi) - Math.log(v)) / (Math.log(hi) - Math.log(lo)) * (h - T - B - 14); }, end = i0 + n * prog;
    e[3].forEach(function (s) { if (s[0] > end) return; var x0 = X(s[0]), x1 = X(Math.min(end, s[5])); g.fillStyle = s[3] === 0 ? bad() : th.accent; g.globalAlpha = th.dark ? 0.2 : 0.12; g.fillRect(x0, T - 8, Math.max(2, x1 - x0), h - T - B + 8); g.globalAlpha = 1; });
    g.font = '500 13px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.ink2; g.textBaseline = "alphabetic"; // time marks
    var span = q.day[i1] - q.day[i0], last = -99; g.strokeStyle = th.line; g.lineWidth = 1;
    for (i = i0 + 1; i <= i1; i++) { var A = new Date(q.day[i - 1] * 864e5), C = new Date(q.day[i] * 864e5), m = C.getUTCMonth(); if (A.getUTCMonth() === m) continue; if (span > 900 ? m !== 0 : span > 330 ? m % 3 : 0) continue; var x = X(i); if (x - last < (span > 900 ? 46 : 62) || x > w - 34) continue; last = x; g.beginPath(); g.moveTo(x, T - 8); g.lineTo(x, h - B); g.stroke(); g.textAlign = x < 16 ? "left" : "center"; g.fillText(span > 900 || m === 0 ? C.getUTCFullYear() : MON[m], x, h - 9); }
    g.beginPath(); for (i = i0; i <= Math.min(i1, end); i++) g[i === i0 ? "moveTo" : "lineTo"](X(i), Y(q.px[i])); g.strokeStyle = th.ink; g.lineWidth = span > 900 ? 1.5 : 2; g.lineJoin = "round"; g.stroke();
    e[3].forEach(function (s) { if (s[0] <= end) dot(g, X(s[0]), Y(q.px[s[0]]), w < 520 ? 6.5 : 7.5, s[3]); });
    if (e[2] <= end) { var lx = X(e[2]), ly = Y(q.px[e[2]]), t = "−" + Math.round((1 - q.px[e[2]] / q.px[e[0]]) * 100) + "%"; g.font = '700 15px "Segoe UI", system-ui, sans-serif'; g.fillStyle = th.ink; g.textAlign = lx > w - 40 ? "right" : lx < 40 ? "left" : "center"; g.fillText(t, lx, ly + 19); }
  }
  function strip() {
    var z = fit(a, all), w = z[0], h = z[1], E = eps(), n = E.length, cw = w / n, mx = 1; if (!w) return; E.forEach(function (e) { mx = Math.max(mx, e[3].length); });
    var r = Math.min(cw * 0.36, (h - 28) / mx / 2.35, 6.5), step = Math.min(r * 2.5, (h - 26) / mx);
    a.fillStyle = th.accent; a.globalAlpha = th.dark ? 0.24 : 0.14; a.fillRect(sel * cw, 0, Math.max(cw, 8), h - 20); a.globalAlpha = 1; a.strokeStyle = th.axis; a.lineWidth = 1; a.beginPath(); a.moveTo(0, h - 20); a.lineTo(w, h - 20); a.stroke();
    var ly = -99; a.font = '500 13px "Segoe UI", system-ui, sans-serif'; a.fillStyle = th.ink2; a.textBaseline = "alphabetic";
    E.forEach(function (e, i) { var x = (i + 0.5) * cw; e[3].forEach(function (s, k) { dot(a, x, h - 20 - r - 3 - k * step, r, s[3]); }); if (e[4]) { a.strokeStyle = th.muted; a.lineWidth = 1.5; a.beginPath(); a.moveTo(x - 3, h - 28); a.lineTo(x + 3, h - 28); a.stroke(); }
      var y = new Date(DB[idx].day[e[0]] * 864e5).getUTCFullYear(); if (x - ly > (w < 520 ? 52 : 66) && x < w - 14) { a.fillStyle = th.ink2; a.textAlign = i ? "center" : "left"; a.fillText(y, i ? x : 0, h - 4); ly = x; } });
  }
  function text() {
    var q = DB[idx], E = eps(), e = E[sel], S = e[3], f = S.filter(function (s) { return s[3] === 0; }).length, last = S[S.length - 1], ok = last && last[3] === 1, open = last && last[3] === 2;
    $(".wob-l").textContent = ok ? (f ? cap(word(f)) + " false signal" + (f > 1 ? "s" : "") + ", then one that held" : "The first signal held") : open ? "A signal is live, and nobody knows yet" : "No signal came";
    var low = q.px[e[2]], s = "The fall that began on " + date(q.day[e[0]]) + ": " + Math.round((1 - low / q.px[e[0]]) * 100) + "% at the closing low. ";
    if (ok) s += (f ? "The signal that held" : "It") + " came on " + date(q.day[last[0]]) + ", day " + last[1] + " of the attempt: up " + last[2] + "%, " + Math.round((q.px[last[0]] / low - 1) * 100) + "% above that low."; else if (open) s += (f ? cap(word(f)) + " false signal" + (f > 1 ? "s" : "") + " so far. The latest" : "The signal") + " came on " + date(q.day[last[0]]) + ", up " + last[2] + "%. By the last bar, 24 Dec 2026, it had neither held nor failed."; else s += "The index went back to its old high without a day of this size on rising volume.";
    $(".wob-s").textContent = s; $(".wob-y").textContent = idx === "GSPC" ? "1950" : "1984";
    var hN = 0, fN = 0, miss = 0; E.forEach(function (x) { miss += x[4]; x[3].forEach(function (y) { if (y[3] === 1) hN++; if (y[3] === 0) fN++; }); });
    $(".wob-tot").innerHTML = "At " + bar + "%: <b>" + hN + " signals held, " + fN + " were false.</b> " + (miss ? cap(word(miss)) + (miss > 1 ? " recoveries" : " recovery") + " had no signal at all." : "No recovery was missed.");
    [].forEach.call(el.querySelectorAll(".wob-th button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.v === bar)); }); [].forEach.call(el.querySelectorAll(".wob-ix button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.v === idx)); });
    all.setAttribute("aria-valuemin", 1); all.setAttribute("aria-valuemax", E.length); all.setAttribute("aria-valuenow", sel + 1); all.setAttribute("aria-valuetext", $(".wob-l").textContent + ". " + s);
  }
  function show(i, run) { sel = Math.max(0, Math.min(eps().length - 1, i)); playing = !!run && !api.still(); prog = playing ? 0 : 1; t0 = api.t; text(); chart(); strip(); }
  function near(day) { var E = eps(), b = 0, d = 1e9; E.forEach(function (e, i) { var v = Math.abs(DB[idx].day[e[0]] - day); if (v < d) { d = v; b = i; } }); return b; }
  function dial(k, v) { var day = DB[idx].day[eps()[sel][0]]; if (k === "th") bar = v; else idx = v; show(near(day), false); }
  el.addEventListener("click", function (ev) { var b = ev.target.closest("button"); if (!b) return; if (b.parentNode.classList.contains("wob-th")) dial("th", b.dataset.v); else if (b.parentNode.classList.contains("wob-ix")) dial("ix", b.dataset.v); else show(sel + (b.classList.contains("wob-n") ? 1 : -1), true); });
  function pick(x) { var i = Math.max(0, Math.min(eps().length - 1, Math.floor(x / all.clientWidth * eps().length))); if (i !== sel) show(i, false); }
  api.drag(all, { start: pick, move: pick, end: function (x, y, e, tap) { if (tap) pick(x); } });
  all.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0; if (d) { e.preventDefault(); show(sel + d, false); } });
  api.loop(function (t) { if (!playing) return; prog = Math.min(1, (t - t0) / 2.2); if (prog >= 1) playing = false; chart(); });
  api.onTheme(function (t) { th = t; chart(); strip(); }); api.size(function () { chart(); strip(); });
  sel = near(Math.round(Date.parse(data.at || "1973-01-11") / 864e5)); show(sel, false);
});
