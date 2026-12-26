// What a sum of money became, from any year to any year, against an index: yearly returns on a log chart with two handles.
// { "kind": "growth", "title": …, "years": [1965, 2025] or every year, "series": [{ "name": "Berkshire Hathaway", "values": [49.5, …, null] }], "amount": 10000, "log": true,
//   "from": 1965, "to": 2025, "presets": [["After he became famous", 1996, 2025]] }
// 1 to 3 series; the first is the subject, the second what it is measured against. Yearly returns in percent; null = no figure for that year.
// Money goes in at the start of "from" and is counted at the end of "to". The browser half: site/assets/kinds/growth.js.
const { money } = require("./_sim-models.js");

function plan(s) {
  const ss = s.series || [];
  if (!ss.length || ss.length > 3) throw new Error("growth: give one to three series");
  let years = (s.years || []).map(Number);
  const n = ss[0].values.length;
  if (years.length === 2 && n > 2) { const [a, z] = years; years = []; for (let y = a; y <= z; y++) years.push(y); }
  if (!years.length || years.some((y, i) => isNaN(y) || (i && y !== years[i - 1] + 1))) throw new Error("growth: years must run without a gap (use null in the values for a year without a figure)");
  ss.forEach((r) => {
    if (r.values.length !== years.length) throw new Error(`growth: "${r.name}" has ${r.values.length} values for ${years.length} years`);
    r.values.forEach((v, i) => { if (v !== null && (typeof v !== "number" || v < -100)) throw new Error(`growth: "${r.name}" ${years[i]}: ${v} is not a yearly return in percent`); });
  });
  const y0 = years[0], y1 = years[years.length - 1], from = s.from || y0, to = s.to || y1;
  const ok = (a, z, w) => { if (!(a >= y0 && z <= y1 && a <= z)) throw new Error(`growth: ${w} ${a} to ${z} is outside ${y0} to ${y1}`); };
  ok(from, to, "from, to");
  (s.presets || []).forEach((p) => ok(p[1], p[2], `preset "${p[0]}"`));
  return { years, y0, y1, from, to, amount: s.amount || 10000 };
}
// one series over a window: end value and yearly rate, or the years that are missing
function span(values, y0, a, z) {
  let m = 1; const gone = [];
  for (let y = a; y <= z; y++) { const v = values[y - y0]; if (v == null) gone.push(y); else m *= 1 + v / 100; }
  return gone.length ? { gone } : { m, rate: Math.pow(m, 1 / (z - a + 1)) - 1 };
}
function table(s, x) {
  const many = s.series.length > 1, head = ["Period"];
  s.series.forEach((r) => head.push(r.name, "Per year"));
  if (many) head.push("Gap, points a year");
  const row = (label, a, z) => {
    const q = s.series.map((r) => span(r.values, x.y0, a, z)), out = [`${label}, ${a === z ? a : a + "–" + z}`];
    q.forEach((c) => out.push(c.gone ? "no full record" : money(x.amount * c.m), c.gone ? "–" : (c.rate < 0 ? "−" : "") + Math.abs(c.rate * 100).toFixed(1) + "%"));
    if (many) { const d = q[0].gone || q[1].gone ? null : (q[0].rate - q[1].rate) * 100; out.push(d == null ? "–" : (d < 0 ? "−" : "+") + Math.abs(d).toFixed(1)); }
    return out;
  };
  const rows = [row("At the start", x.from, x.to)].concat((s.presets || []).filter((p) => p[1] !== x.from || p[2] !== x.to).map((p) => row(p[0], p[1], p[2])));
  if (x.from !== x.y0 || x.to !== x.y1) rows.push(row("Whole table", x.y0, x.y1));
  return { head, rows };
}

module.exports = {
  kind: "growth",
  span,
  render(s, H) {
    const x = plan(s), t = table(s, x);
    const spec = { y0: x.y0, y1: x.y1, from: x.from, to: x.to, amount: x.amount, log: s.log !== false, series: s.series.map((r) => ({ name: r.name, values: r.values })), presets: s.presets || [] };
    const cells = s.series.map((r, i) => { const q = span(r.values, x.y0, x.from, x.to); return `<div class="gr-n"><span class="gr-k"><i class="g${i + 1}"></i>${H.esc(r.name)}</span><b>${q.gone ? "No full record" : money(x.amount * q.m)}</b><span class="gr-r">${q.gone ? "" : `${H.fmt(q.rate * 100, "%", false, 1)} a year`}</span></div>`; }).join("");
    const btn = (s.presets || []).map((p, i) => `<button type="button" class="ibtn" data-preset="${i}" aria-pressed="false">${H.esc(p[0])}</button>`).join("");
    const grip = (k, label, v) => `<div class="gr-h" data-h="${k}" role="slider" tabindex="0" aria-label="${label}" aria-valuemin="${x.y0}" aria-valuemax="${x.y1}" aria-valuenow="${v}"><b></b><span>${v}</span></div>`;
    return `<div class="gr" data-kind="growth" data-spec="${H.esc(JSON.stringify(spec))}">
<noscript><style>.gr-pic,.gr-pre,.gr-gap{display:none!important}</style></noscript>
<div class="gr-nums">${cells}<div class="gr-n gr-gap" data-gap><span class="gr-k">${s.series.length > 2 ? H.esc(`${s.series[0].name} against ${s.series[1].name}`) : "The gap"}</span><b></b><span class="gr-r"></span></div></div>
<p class="gr-miss" data-miss hidden></p>
<div class="gr-pic" role="img" aria-label="${H.esc(t.rows[0].map((c, i) => (i ? t.head[i] + ": " : "") + c).join(", "))}"><canvas aria-hidden="true"></canvas></div>
<div class="gr-rail">${grip("from", "First year: money goes in at its start", x.from)}${grip("to", "Last year: money is counted at its end", x.to)}<i class="gr-bar"></i></div>
${btn ? `<div class="gr-pre" role="group" aria-label="Ready-made periods">${btn}</div>` : ""}
</div>${H.dataTable(t.head, t.rows)}`;
  },
  md(s, H) { const x = plan(s), t = table(s, x); return `$${H.num(x.amount)} put in at the start of the first year and counted at the end of the last.\n\n${H.mdTable(t.head, t.rows)}`; },
};
