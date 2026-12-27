// Cover: every close of the Nasdaq Composite from 4 January 1999 to 31 October 2000 (Yahoo Finance; research/edition2/stan-druckenmiller/fetch.js).
// Colour = what he held in technology shares by his own accounts (2009, 2015, 2026), dated to the month: long from about September 1999, "the summer wore on" before he bought (talk of 2009; his short sale of February and March 1999 is left out),
// out at the end of January 2000, in again on 10 March, gone on 28 April. Pale = no such bet. Heights are the index level, from zero.
TR.custom("stan-druckenmiller-cover", function (el, data, api) {
  var V = [221,225,232,233,234,238,232,232,228,235,241,242,234,234,237,243,241,248,251,251,246,249,241,237,240,231,231,241,232,231,225,226,228,234,238,234,233,229,230,226,227,229,234,240,239,241,241,238,243,244,243,246,242,240,232,237,243,242,249,248,246,249,256,256,254,257,259,260,258,251,252,248,235,241,249,256,259,265,260,255,253,254,254,249,253,247,250,253,257,261,258,253,256,256,258,254,252,245,238,243,242,247,241,243,240,248,252,247,252,248,245,240,241,252,254,256,263,258,260,255,255,260,264,269,271,274,274,274,277,279,279,278,282,284,286,283,273,276,268,269,262,268,271,264,264,262,259,254,257,255,252,249,256,255,264,265,267,266,262,265,272,275,281,277,276,271,274,275,273,284,284,281,285,289,284,287,281,281,287,289,282,286,275,274,276,276,273,275,274,280,280,286,286,289,292,287,280,281,273,269,269,279,280,282,282,281,280,288,297,297,298,303,306,310,314,313,316,320,322,322,330,327,335,337,339,334,342,345,342,334,335,345,352,355,359,359,359,362,366,357,362,372,375,378,391,394,397,398,397,404,404,407,413,390,388,373,388,405,392,385,396,406,413,415,419,424,410,417,407,404,389,394,405,407,421,424,432,443,436,449,440,442,442,443,455,441,438,455,462,459,458,470,478,475,491,490,485,490,505,505,491,471,458,472,480,461,471,486,494,496,496,483,464,446,457,422,415,417,427,445,419,406,377,368,332,354,379,371,364,348,371,363,377,386,396,379,371,372,382,367,359,338,350,353,361,372,364,354,339,336,316,327,321,321,346,340,358,381,382,376,384,383,387,377,385,380,385,386,399,401,406,394,385,391,386,394,388,397,399,386,396,402,398,396,410,417,425,427,418,406,418,409,398,403,399,384,366,377,369,366,376,379,386,385,385,376,379,385,385,386,394,393,395,396,401,405,404,407,408,410,421,423,414,401,410,398,390,385,389,391,384,373,387,390,383,380,374,369,366,378,367,357,346,352,347,336,336,324,317,307,332,329,321,317,342,348,347,342,323,327,328,319,337];
  var N = V.length, L0 = 167, L1 = 271, B0 = 299, B1 = 333, TOP = 505, c = api.canvas(), th = api.theme();
  api.onTheme(function (t) { th = t; });
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, L = m ? 0 : w * 0.495, R = m ? w : w * 0.985, T = m ? 74 : h * 0.24, D = h - (m ? 0 : 0), i, sp = (R - L) / N, bw = Math.max(0.8, sp * 0.56);
    var X = function (k) { return L + sp * (k + 0.5); }, Y = function (v) { return D - (D - T) * v / TOP; };
    g.clearRect(0, 0, w, h); g.globalAlpha = 1;
    // a slow light walks along the two years; bars under it stand up a little and brighten
    var p = t < 3 ? -99 : ((t - 3) * 21) % (N + 120) - 30;
    for (i = 0; i < N; i++) {
      var on = i >= L0 && i <= L1 || i >= B0 && i <= B1, d = (i - p) / 16, lift = Math.exp(-d * d), y = Y(V[i]) - lift * (m ? 5 : 8);
      g.fillStyle = on ? th.accent: th.ink2; g.globalAlpha = Math.min(1, (on ? 0.9 : th.dark ? 0.24 : 0.2) + lift * 0.25);
      g.fillRect(X(i) - bw / 2, y, bw, h);
    }
    g.globalAlpha = 1; g.font = "500 " + (m ? 13.5 : 15) + "px \"Segoe UI\", system-ui, sans-serif"; g.textBaseline = "alphabetic"; g.fillStyle = th.ink;
    function tag(k, a, b, lift, al) { var x = X(k), y = Y(V[k]) - 6, q = y - lift; g.strokeStyle = th.ink2; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x, q); g.stroke(); g.textAlign = al; g.fillStyle = th.ink; var dx = al === "right" ? 5 : -5; g.fillText(a, x + dx, q - 22); g.fillStyle = th.ink2; g.fillText(b, x + dx, q - 5); }
    tag(L1, "January 2000: he sells", "Nasdaq 3,940", m ? 50 : 74, "right"); tag(B0, m ? "10 March: buys back" : "10 March 2000: he buys back", "Nasdaq 5,049", m ? 8 : 16, "left");
    g.globalAlpha = 1;
  }, 0);
});
