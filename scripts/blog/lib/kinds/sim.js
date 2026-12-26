// The dials of a method and what they do to money. The models: site/assets/kinds/sim-models.js; the drawing: site/assets/kinds/sim.js.
// { "kind": "sim", "model": "trades", "title": …, "params": { "win": { "value": 40, "min": 20, "max": 80, "step": 1, "label"?, "fixed"?: true } }, "presets": [["Ten times the size", { "risk": 20 }]], "say": "one line on what to try" }
// Parameters (value, range and wording come from the model when left out):
//   trades win payoff risk n [halve] · kelly win payoff fraction [bets] · fees gross mgmt perf years [hurdle] · portfolio n lose big mult
//   premium premium crash loss size [years] · hedge spend payoff crash rest [fall years] · leverage lever drift vol [years margin borrow]
//   bets n corr ret risk · dca monthly from to
// No "params": every parameter outside [ ] gets a slider. With "params": sliders for exactly those named (not "fixed"), the others keep the
// model's value and are listed under the figure. A preset starts from the opening values and changes what it names. "seed" picks another draw.
const S = require("./_sim-models.js");

function plan(s) {
  const m = S.MODELS[s.model], where = `sim ${s.model || ""}`;
  if (!m) throw new Error(`sim: model "${s.model}" is not one of ${Object.keys(S.MODELS).join(", ")}`);
  const names = Object.keys(m.params), known = (k) => { if (names.indexOf(k) < 0) throw new Error(`${where}: "${k}" is not a parameter; use ${names.join(", ")}`); };
  const given = s.params || {}, presets = s.presets || [], P = {};
  Object.keys(given).forEach(known);
  presets.forEach((q) => { if (!Array.isArray(q) || !q[1]) throw new Error(`${where}: a preset is [label, { name: value }]`); Object.keys(q[1]).forEach((k) => { known(k); if (typeof q[1][k] !== "number") throw new Error(`${where}: preset "${q[0]}": ${k} must be a number`); }); });
  names.forEach((k) => {
    const d = m.params[k], g = typeof given[k] === "number" ? { value: given[k] } : given[k];
    const q = { value: d.value, min: d.min, max: d.max, step: d.step, label: d.label, unit: d.unit };
    if (g) ["value", "min", "max", "step", "label", "unit"].forEach((f) => { if (g[f] != null) q[f] = g[f]; });
    ["value", "min", "max", "step"].forEach((f) => { if (typeof q[f] !== "number" || isNaN(q[f])) throw new Error(`${where}: ${k}.${f} must be a number`); });
    q.fixed = s.params ? !g || !!g.fixed : !!d.hidden;
    // every value a preset asks for must be reachable with the slider
    presets.map((x) => x[1][k]).concat(q.value).forEach((v) => { if (v != null) { q.min = Math.min(q.min, v); q.max = Math.max(q.max, v); } });
    P[k] = q;
  });
  if (names.every((k) => P[k].fixed)) throw new Error(`${where}: every parameter is fixed, so there is nothing to turn`);
  let spx = null;
  if (s.model === "dca") {
    const [a, z] = S.spxYears;
    if (P.from.min < a || P.to.max > z) throw new Error(`${where}: the index series runs from ${a} to ${z}`);
    if (P.from.value > P.to.value) throw new Error(`${where}: "from" is after "to"`);
    spx = S.spx(P.from.fixed ? P.from.value : P.from.min, P.to.fixed ? P.to.value : P.to.max);
  }
  const seed = s.seed || m.seed || 1, draws = S.draws(s.model, P, seed);
  const at = (o) => { const p = Object.assign(S.values(P), o); return { p, st: m.stats(m.run(p, draws, spx), p) }; };
  return { m, P, spx, seed, start: at({}), rows: presets.map((q) => [q[0], at(q[1])]), presets };
}
function table(x) {
  return { head: ["Setting"].concat(x.start.st.map((q) => q.h)), rows: [["At the start", x.start]].concat(x.rows).map((r) => [r[0]].concat(r[1].st.map((q) => q.v))) };
}

module.exports = {
  kind: "sim",
  uses: ["sim-models"],
  render(s, H) {
    const x = plan(s), t = table(x), slid = Object.keys(x.P).filter((k) => !x.P[k].fixed);
    const spec = { model: s.model, params: x.P, presets: x.presets, seed: x.seed, spx: x.spx || undefined };
    const nums = x.start.st.map((q) => `<div class="sim-n${q.bad ? " bad" : ""}"><b>${H.esc(q.v)}</b><span>${H.esc(q.t)}</span></div>`).join("");
    const dials = slid.map((k) => { const p = x.P[k]; return `<label class="islide"><span>${H.inl(p.label)}</span><output>${H.esc(S.show(p.value, p.unit))}</output><input type="range" data-p="${k}" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.value}" aria-valuetext="${H.esc(S.show(p.value, p.unit))}"></label>`; }).join("");
    const btn = x.presets.map((q, i) => `<button type="button" class="ibtn" data-preset="${i}" aria-pressed="false">${H.esc(q[0])}</button>`).join("");
    const again = x.m.draws && s.model !== "kelly" ? `<button type="button" class="ibtn main" data-again>Run it again</button>` : "";
    const h = S.held(s.model, x.P, x.start.p);
    return `<div class="sim m-${s.model}" data-kind="sim" data-spec="${H.esc(JSON.stringify(spec))}">
<noscript><style>.sim-pic,.sim-side{display:none!important}</style></noscript>
<div class="sim-main"><div class="sim-pic" role="img" aria-label="${H.esc(x.start.st.map((q) => q.v + " " + q.t).join(". "))}"><canvas aria-hidden="true"></canvas></div>
<div class="sim-nums">${nums}</div></div>
<div class="sim-side">${s.say ? `<p class="sim-say">${H.inl(s.say)}</p>` : ""}<div class="sim-dials">${dials}</div>${btn ? `<div class="sim-pre" role="group" aria-label="Ready-made settings">${btn}</div>` : ""}<div class="sim-act">${again}<button type="button" class="ibtn" data-reset hidden>Reset</button></div></div>
<p class="sim-note"><span data-note>${H.esc(x.m.note(x.start.p))}</span>${h ? ` <span data-held>${H.esc(h)}</span>` : ""}</p>
</div>${H.dataTable(t.head, t.rows)}`;
  },
  md(s, H) {
    const x = plan(s), t = table(x), all = Object.keys(x.P).map((k) => `${x.P[k].label}: ${S.show(x.P[k].value, x.P[k].unit)}`);
    return `At the start: ${all.join("; ")}.\n\n${H.mdTable(t.head, t.rows)}\n\n${x.m.note(x.start.p)}`;
  },
};
