// Cover: marks per pound, every fixing from 3 February to 31 December 1992 (Bank of England, series XUDLDMS). The ledge is the pound's floor in the
// exchange-rate mechanism, DM 2.7780. Grey: how far the pound stood above it. Below the ledge, after 16 September: what a seller gained.
TR.custom("george-soros-cover", function (el, data, api) {
  var V = [874,869,872,870,869,868,868,872,874,879,880,887,885,886,881,884,879,885,887,878,880,881,880,870,870,867,870,872,859,854,858,862,854,857,862,865,864,860,860,858,857,858,852,848,839,836,843,842,855,880,910,912,918,913,914,931,930,926,937,938,938,935,930,922,928,939,945,941,942,943,937,932,931,927,931,935,938,942,944,938,938,936,931,919,918,915,917,915,922,915,920,917,915,925,919,920,919,918,914,915,914,896,899,897,902,896,891,886,873,873,873,853,849,845,857,851,844,839,836,840,849,845,845,844,845,841,846,835,830,828,828,828,830,823,820,817,817,813,814,808,807,800,792,797,793,787,786,786,798,802,800,789,788,787,788,813,781,778,632,610,546,545,564,541,533,514,527,510,484,433,393,451,461,480,515,511,528,501,465,448,419,453,431,457,470,437,414,432,417,411,406,430,434,432,449,426,421,418,413,425,417,429,422,416,422,427,430,425,428,419,416,423,434,471,485,489,494,464,456,459,460,458,454,459,453,452,442,439,441,434,441,452], N = V.length, B = 157, FL = 778, c = api.canvas(), th = api.theme();
  api.onTheme(function (t) { th = t; });
  api.loop(function (t) {
    var g = c.g, w = el.clientWidth, h = el.clientHeight, m = w < 761, L = m ? 0 : w * 0.47, R = m ? w - 14 : w * 0.97, T = m ? 44 : h * 0.16, D = m ? h - 40 : h * 0.86, HI = 925, LO = 385, i;
    function X(k) { return L + (R - L) * k / (N - 1); } function Y(v) { return T + (D - T) * (HI - v) / (HI - LO); }
    function at(q) { var j = Math.min(N - 2, Math.floor(q)); return V[j] + (V[j + 1] - V[j]) * (q - j); }
    function path(a, b) { g.moveTo(X(a), Y(V[a])); for (var k = a + 1; k <= b; k++) g.lineTo(X(k), Y(V[k])); }
    g.clearRect(0, 0, w, h); g.lineJoin = "round"; g.lineCap = "round";
    // the room above the floor
    g.beginPath(); path(0, B); g.lineTo(X(B), Y(FL)); g.lineTo(X(0), Y(FL)); g.closePath(); g.fillStyle = th.ink2; g.globalAlpha = th.dark ? 0.2 : 0.14; g.fill();
    // the drop under the floor
    g.beginPath(); path(B, N - 1); g.lineTo(X(N - 1), Y(FL)); g.lineTo(X(B), Y(FL)); g.closePath(); g.fillStyle = th.accent; g.globalAlpha = th.dark ? 0.3 : 0.2; g.fill();
    // the ledge: solid while it was defended, a dashed memory afterwards
    g.globalAlpha = 1; g.strokeStyle = th.ink; g.lineWidth = m ? 5 : 7; g.lineCap = "butt"; g.beginPath(); g.moveTo(X(0), Y(FL) + g.lineWidth / 2); g.lineTo(X(B), Y(FL) + g.lineWidth / 2); g.stroke();
    g.globalAlpha = 0.45; g.lineWidth = 1; g.setLineDash([3, 6]); g.beginPath(); g.moveTo(X(B), Y(FL)); g.lineTo(X(N - 1), Y(FL)); g.stroke(); g.setLineDash([]); g.lineCap = "round";
    // the pound
    g.globalAlpha = 1; g.strokeStyle = th.accent; g.lineWidth = m ? 2 : 2.6; g.beginPath(); path(0, N - 1); g.stroke();
    // one point of light walks the year again: 14 s along the ledge, 4 s down, then rests at the bottom
    var q = t < 3 ? N - 1 : (t - 3) % 24, k = t < 3 ? N - 1 : q < 13 ? q / 13 * B : q < 18 ? B + (N - 1 - B) * (q - 13) / 5 : N - 1, v = at(k);
    g.beginPath(); g.moveTo(X(k), Y(v)); g.lineTo(X(k), Y(FL)); g.strokeStyle = k < B ? th.ink2 : th.accent; g.globalAlpha = 0.7; g.lineWidth = 1.4; g.stroke();
    g.globalAlpha = 0.18; g.fillStyle = th.accent; g.beginPath(); g.arc(X(k), Y(v), m ? 9 : 13, 0, 7); g.fill(); g.globalAlpha = 1; g.beginPath(); g.arc(X(k), Y(v), m ? 4 : 5.5, 0, 7); g.fill();
    // words
    g.font = '500 ' + (m ? 14 : 15) + 'px "Segoe UI", system-ui, sans-serif'; g.textBaseline = "middle"; g.textAlign = "left"; g.fillStyle = th.ink;
    g.fillText(m ? "The pound, 1992. Floor: DM 2.7780" : "The pound in marks, 1992. Its floor: DM 2.7780", m ? 14 : X(3), Y(FL) + (m ? 24 : 32));
    g.textAlign = "right"; g.fillStyle = th.ink2; g.fillText("16 September", X(B) - 10, Y(FL) + (m ? 46 : 58));
    g.globalAlpha = 1;
  }, 0);
});
