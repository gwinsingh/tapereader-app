// Month-end standings of the United States Investing Championship for Martin Luk, 2025 and 2026, as the organiser lists them (percent since the start of each year).
// Log scale, both years from the same starting line. data = { y25: [12 values or null], y26: [...], oct26: second-hand figure }. null = not listed.
// Numbers: research/edition2/martin-luk/figure-data.js (facts.md section 4).
TR.custom("martin-luk-months", function (el, data, api) {
  var MQ = window.matchMedia("(max-width: 700px)"), BIG = window.matchMedia("(min-width: 1100px)"), MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], Y = [data.y25, data.y26], OCT = data.oct26, sel = 11;
  el.innerHTML = '<div class="mlm-read" aria-live="polite"></div><div class="mlm-pic"></div><label class="mlm-dial"><span>Move through the months</span><input type="range" min="0" max="23" step="1" value="11" aria-label="Month, from January 2025 to December 2026"></label>';
  var $ = function (s) { return el.querySelector(s); }, inp = $("input"), pic = $(".mlm-pic");
  function pct(v) { return (v < 0 ? "−" : "+") + api.fmt(Math.abs(v), "", { dp: 1 }) + "%"; }
  function mult(y, i) { var v = Y[y][i]; return v == null ? null : 1 + v / 100; }
  function chg(y, i) { var a = mult(y, i), b = i ? mult(y, i - 1) : null; return a == null || b == null ? null : (a / b - 1) * 100; }
  function show() {
    var m = MQ.matches, W = m ? 360 : BIG.matches ? 940 : 720, H = m ? 330 : BIG.matches ? 410 : 380, L = m ? 52 : 64, R = W - (m ? 12 : 20), T = 16, B = H - 30, LO = Math.log(0.9), HI = Math.log(48), s = "", y, i;
    function X(k) { return L + (R - L) * k / 12; } function Yv(v) { return T + (B - T) * (HI - Math.log(v)) / (HI - LO); }
    [[1, "start"], [2, "+100%"], [5, "+400%"], [10, "+900%"], [20, "+1,900%"], [40, "+3,900%"]].forEach(function (g) { s += '<line class="mlm-g" x1="' + L + '" x2="' + R + '" y1="' + Yv(g[0]).toFixed(1) + '" y2="' + Yv(g[0]).toFixed(1) + '"/><text x="' + (L - 7) + '" y="' + (Yv(g[0]) + 4.5).toFixed(1) + '" text-anchor="end">' + g[1] + "</text>"; });
    for (i = 1; i <= 12; i++) s += '<text x="' + X(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + (m ? MON[i - 1][0] : MON[i - 1].slice(0, 3)) + "</text>";
    var sy = Math.floor(sel / 12), si = sel % 12; s += '<line class="mlm-sel" x1="' + X(si + 1).toFixed(1) + '" x2="' + X(si + 1).toFixed(1) + '" y1="' + T + '" y2="' + B + '"/>';
    for (y = 0; y < 2; y++) {
      var pts = [[0, 1, 1]]; for (i = 0; i < 12; i++) { var v = mult(y, i); if (v != null) pts.push([i + 1, v, 1]); else if (y === 1 && i === 9) pts.push([10, 1 + OCT / 100, 0]); }
      for (i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i], solid = a[2] && b[2] && b[0] - a[0] === 1 && a[0] > 0; s += '<line class="mlm-l mlm-y' + y + (solid ? "" : " mlm-d") + '" x1="' + X(a[0]).toFixed(1) + '" y1="' + Yv(a[1]).toFixed(1) + '" x2="' + X(b[0]).toFixed(1) + '" y2="' + Yv(b[1]).toFixed(1) + '"/>'; }
      pts.forEach(function (p) { if (!p[0]) return; var on = y === sy && p[0] === si + 1; s += '<circle class="mlm-p mlm-y' + y + (p[2] ? "" : " mlm-h") + (on ? " mlm-on" : "") + '" cx="' + X(p[0]).toFixed(1) + '" cy="' + Yv(p[1]).toFixed(1) + '" r="' + (on ? 6 : 3.6) + '"/>'; });
    }
    // the marks
    if (m) s += '<text class="mlm-m mlm-t0" x="' + X(12).toFixed(1) + '" y="' + Yv(1.62).toFixed(1) + '" text-anchor="end">2025: +969.8%</text><text class="mlm-m mlm-t0" x="' + X(12).toFixed(1) + '" y="' + (Yv(1.62) + 16).toFixed(1) + '" text-anchor="end">December: −26.6%</text>';
    else s += '<text class="mlm-m mlm-t0" x="' + X(12).toFixed(1) + '" y="' + Yv(1.6).toFixed(1) + '" text-anchor="end">2025: +969.8%, after −26.6% in December</text>';
    s += '<text class="mlm-m mlm-t1" x="' + (X(11) + 4).toFixed(1) + '" y="' + (Yv(mult(1, 10)) - 11).toFixed(1) + '" text-anchor="end">2026 to November: +3,625.1%</text>';
    s += '<text class="mlm-m mlm-t1" x="' + X(m ? 6.9 : 7.2).toFixed(1) + '" y="' + (Yv(9.7) - (m ? 30 : 14)).toFixed(1) + '" text-anchor="end">' + (m ? "Aug, Sep: down" : "August and September: down") + "</text>";
    s += '<text class="mlm-m" x="' + (X(0) + 6).toFixed(1) + '" y="' + (Yv(40) + 16).toFixed(1) + '">Dashed: not listed</text>';
    s += '<text class="mlm-m" x="' + (X(0) + 6).toFixed(1) + '" y="' + (Yv(40) + 31).toFixed(1) + '">Hollow: second hand</text>';
    pic.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Two lines on a logarithmic scale: 2025 and 2026 by month end">' + s + "</svg>";
    var name = MON[si] + " " + (2025 + sy), v0 = Y[sy][si], c = chg(sy, si), t;
    if (sy === 1 && si === 9) t = "<b>" + name + "</b> Second hand: " + pct(OCT) + " for the year, from a profile that read the organiser's page in November. The page itself now shows November.";
    else if (sy === 1 && si === 11) t = "<b>" + name + "</b> Not out. The final standings of 2025 were posted on 24 January 2026.";
    else if (v0 == null) t = "<b>" + name + "</b> Not listed. Monthly reporting is optional, so a missing month is not a reported loss." + (sy === 0 ? " He says he lost about 18% that month." : si === 1 ? " He says he traded badly that month, apart from his shorts in metals." : " His gold short of 29 January falls in this month.");
    else t = "<b>" + name + "</b> " + pct(v0) + " since the start of the year." + (c == null ? " The month alone cannot be worked out: the month before is not listed." : " The month alone: <b" + (c < 0 ? ' class="mlm-dn"' : "") + ">" + pct(c) + "</b> (our arithmetic).");
    $(".mlm-read").innerHTML = "<p>" + t + "</p>";
  }
  inp.oninput = function () { sel = +this.value; show(); };
  pic.addEventListener("click", function (e) { var r = pic.getBoundingClientRect(), m = MQ.matches, W = m ? 360 : BIG.matches ? 940 : 720, L = m ? 52 : 64, R = W - (m ? 12 : 20), k = Math.round(((e.clientX - r.left) / r.width * W - L) / (R - L) * 12); if (k < 1 || k > 12) return; var same = sel % 12 === k - 1, yr = Math.floor(sel / 12); sel = (same ? 1 - yr : yr) * 12 + k - 1; inp.value = sel; show(); });
  if (MQ.addEventListener) { MQ.addEventListener("change", show); BIG.addEventListener("change", show); } show(); // the drawing has two fixed layouts and scales with the column: nothing is measured
});
