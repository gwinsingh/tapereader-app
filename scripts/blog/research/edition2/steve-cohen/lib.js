// Reads the compact table made by load.js; adjusts splits; yields one symbol at a time.
const fs = require("fs"), path = require("path");
exports.open = function (dir) {
  const dates = JSON.parse(fs.readFileSync(path.join(dir, "dates.json"))), idx = JSON.parse(fs.readFileSync(path.join(dir, "index.json"))), fd = fs.openSync(path.join(dir, "bars.bin"), "r");
  let splits = 0; const SP = process.env.SPLITS; function file(sym) { const p = SP && path.join(SP, sym + ".json"); return p && fs.existsSync(p) ? JSON.parse(fs.readFileSync(p)) : null; }
  function get([sym, off, n]) {
    const b = Buffer.alloc(n * 24); fs.readSync(fd, b, 0, b.length, off); const f = new Float32Array(b.buffer, b.byteOffset, n * 6), s = { sym, n, d: [], o: [], h: [], l: [], c: [], v: [], cut: [] };
    for (let k = 0; k < n; k++) { s.d.push(f[k * 6]); s.o.push(f[k * 6 + 1]); s.h.push(f[k * 6 + 2]); s.l.push(f[k * 6 + 3]); s.c.push(f[k * 6 + 4]); s.v.push(f[k * 6 + 5]); }
    s.raw = s.c.slice();
    // Splits: the archive's own split file where there is one (about 1,400 symbols), else a rule: the open jumps by a simple ratio on ordinary
    // dollar volume (a real collapse comes with several times the usual volume). splitcheck.js measures the rule against the files.
    const Q = [2, 3, 4, 5, 6, 7, 8, 10, 15, 20, 25, 30, 50]; let m = 1; const F = new Array(n).fill(1), known = !exports.ruleOnly && file(sym);
    for (let k = n - 1; k > 0; k--) { F[k] = m; let f = 1;
      if (known) { for (const x of known) if (dates[s.d[k]] >= x.ex_date && dates[s.d[k - 1]] < x.ex_date) f *= x.old_rate / x.new_rate; }
      if (f === 1) { const r = s.o[k] / s.raw[k - 1]; if (r < 0.7 || r > 1.8) { let av = 0, q = 0; for (let j = Math.max(0, k - 20); j < k; j++) { av += s.v[j]; q++; } av /= q; const calm = s.v[k] < 3 * av;
        if (known) { const i = Math.round(r > 1 ? r : 1 / r); if (i > 1 && Math.abs((r > 1 ? r : 1 / r) / i - 1) < 0.03 && s.v[k] < 1.5 * av) f = r > 1 ? i : 1 / i; } else if (r > 1.8) { if (calm) f = Math.round(r); } else { const near = Q.find(a => Math.abs(r * a - 1) < 0.07); if (near && calm) f = 1 / near; else if (Math.abs(r * 1.5 - 1) < 0.02 && s.v[k] < 1.5 * av) f = 2 / 3; } } }
      if (f !== 1) splits++; m *= f; }
    F[0] = m; for (let k = 0; k < n; k++) { s.o[k] *= F[k]; s.h[k] *= F[k]; s.l[k] *= F[k]; s.c[k] *= F[k]; } s.F = F;
    // A symbol that goes silent for more than 10 sessions may have been reused by another company: cut there.
    for (let k = 1; k < n; k++) if (s.d[k] - s.d[k - 1] > 10) s.cut.push(k);
    return s;
  }
  return { dates, idx, get, splits: () => splits };
};
exports.pct = (a, p) => a[Math.min(a.length - 1, Math.max(0, Math.round(p / 100 * (a.length - 1))))];
exports.mean = a => a.reduce((x, y) => x + y, 0) / a.length;
