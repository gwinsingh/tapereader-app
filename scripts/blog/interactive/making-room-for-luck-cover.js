// Cover: four days of chart paper from the Cambridge radio telescope of 1967, 384 feet of it (96 feet a day), laid out in strips and drawn to scale.
// The marked spot is a quarter of an inch: the space the first pulsar took up. The wiggles are drawn, not the original record. The mark beats at the pulsar's own period, 1.337 seconds.
// 384 ft = 18,432 quarter inches. Sources: Bell Burnell 1977 (96 feet a day, the sky once every four days); University of Cambridge interview (quarter inch).
TR.custom("making-room-for-luck-cover", function (el, data, api) {
  var c = api.canvas(), th = api.theme(), UNITS = 18432, off = document.createElement("canvas"), M = null, F = '"Segoe UI", system-ui, sans-serif';
  function layout() {
    var w = el.clientWidth, h = el.clientHeight, s = w < 761, L = s ? 16 : w * 0.5, R = s ? w - 16 : w - 44, T = s ? 54 : Math.max(76, h * 0.18), B = h - (s ? 18 : 60), wide = R - L, u = s ? 1.05 : 1.9, rows = Math.ceil(UNITS * u / wide), gap = (B - T) / rows;
    while (gap < (s ? 4.4 : 6) && u > 0.5) { u *= 0.95; rows = Math.ceil(UNITS * u / wide); gap = (B - T) / rows; }
    u = rows * wide / UNITS; return { w: w, h: h, s: s, L: L, R: R, T: T, B: B, u: u, rows: rows, gap: gap, wide: wide, row: Math.round(rows * 0.6), x: L + wide * 0.64 };
  }
  function paper() {
    M = layout(); if (!M.w || !M.h) return; var q = Math.min(2, window.devicePixelRatio || 1), g = off.getContext("2d"), r = api.rng(1919); off.width = Math.round(M.w * q); off.height = Math.round(M.h * q); g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, M.w, M.h);
    var src = []; for (var i = 0; i < 44; i++) src.push([Math.floor(r() * M.rows), r(), 0.012 + r() * 0.03, 0.6 + r() * 1.15]); g.strokeStyle = th.ink2; g.lineWidth = M.s ? 0.6 : 0.75; g.globalAlpha = th.dark ? 0.6 : 0.55;
    for (var n = 0; n < M.rows; n++) { var y = M.T + (n + 0.5) * M.gap, v = 0; g.beginPath(); for (var x = 0; x <= M.wide; x += 1.5) { v = v * 0.7 + (r() - 0.5) * 0.5; var a = 0.55; src.forEach(function (k) { if (k[0] === n) { var d = (x / M.wide - k[1]) / k[2]; a += k[3] * 3.2 * Math.exp(-d * d); } }); if (n === M.row && Math.abs(M.L + x - M.x) < 9) a = 0.3; g.lineTo(M.L + x, y + v * a * M.gap * 0.62); } g.stroke(); }
    g.globalAlpha = 1;
  }
  api.onTheme(function (t) { th = t; paper(); }); api.size(paper);
  api.loop(function (t) {
    var g = c.g; if (!M || M.w !== el.clientWidth) paper(); if (!M.w) return; g.clearRect(0, 0, M.w, M.h); g.drawImage(off, 0, 0, M.w, M.h);
    var y = M.T + (M.row + 0.5) * M.gap, ph = (t % 1.337) / 1.337, beat = api.still() ? 0.35 : Math.exp(-ph * 4), Ry = M.s ? 15 : 20, u = Math.max(M.u, 1.2), run = (M.row * M.wide + (M.x - M.L) + t * 34) % (M.rows * M.wide), rn = Math.floor(run / M.wide), rx = M.L + run % M.wide;
    if (!api.still()) { g.fillStyle = th.accent; g.globalAlpha = 0.35; g.fillRect(Math.max(M.L, rx - 26), M.T + (rn + 0.5) * M.gap - M.gap * 0.45, Math.min(26, rx - M.L), M.gap * 0.9); g.globalAlpha = 1; }
    g.fillStyle = th.page; g.globalAlpha = 0.86; g.beginPath(); g.arc(M.x, y, Ry, 0, 7); g.fill(); g.globalAlpha = 1; g.save(); g.beginPath(); g.arc(M.x, y, Ry, 0, 7); g.clip(); g.strokeStyle = th.ink2; g.lineWidth = 1; g.globalAlpha = 0.6; g.beginPath(); g.moveTo(M.x - Ry, y); g.lineTo(M.x + Ry, y); g.stroke(); g.restore(); g.globalAlpha = 1;
    g.fillStyle = th.accent; g.fillRect(M.x - u / 2, y - M.gap * 0.9, u, M.gap * 1.8); g.strokeStyle = th.accent; g.lineWidth = 2; g.beginPath(); g.arc(M.x, y, Ry, 0, 7); g.stroke(); g.globalAlpha = 0.5 * beat; g.lineWidth = 1.5; g.beginPath(); g.arc(M.x, y, Ry + 3 + (1 - beat) * 11, 0, 7); g.stroke(); g.globalAlpha = 1;
    var fs = M.s ? 14 : 15, tx = M.s ? "the first pulsar: ¼ inch" : "the first pulsar: a quarter of an inch"; g.font = "600 " + fs + "px " + F; var tw = g.measureText(tx).width, lx = M.x - Ry - 12 - tw; g.fillStyle = th.page; g.globalAlpha = 0.93; g.fillRect(lx - 7, y - 13, tw + 14, 26); g.globalAlpha = 1; g.fillStyle = th.accent; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(tx, lx, y + 0.5);
    g.textBaseline = "alphabetic"; g.fillStyle = th.ink; g.fillText(M.s ? "Cambridge, 1967: 384 feet of chart, to scale" : "Cambridge, 1967: four days of chart paper, 384 feet, drawn to scale", M.L, M.T - 31); g.font = "500 13px " + F; g.fillStyle = th.muted; g.fillText("The length is real, the wiggles are invented", M.L, M.T - 13);
  }, 0);
});
