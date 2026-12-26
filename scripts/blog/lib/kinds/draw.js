// The reader draws what came next, then sees it. The browser half is site/assets/kinds/draw.js.
// Fields: see research/edition2/KINDS.md. Without JavaScript: the whole line, its marks and the reveal text.
const own = /\{(guess|gap|glow|glowx)\}/;
// the reveal text for a reader who did not draw: sentences that speak of the guess are left out
const without = (t) => String(t).split(/(?<=[.!?])\s+(?=[A-Z0-9{*“"])/).filter((q) => !own.test(q)).join(" ").trim();

function solve(s, H) {
  const bad = (t) => { throw new Error(`draw "${s.title || ""}": ${t}`); };
  const v = s.values, n = v && v.length;
  if (!Array.isArray(s.x) || !n || s.x.length !== n) bad('"x" and "values" must have the same length');
  if (v.some((q) => typeof q !== "number")) bad('"values" may hold numbers only');
  if (!(s.known >= 2 && s.known <= n - 2)) bad(`"known" must lie between 2 and ${n - 2}`);
  if (s.log && Math.min.apply(null, v) <= 0) bad('"log" needs values above 0');
  if (!s.reveal) bad('"reveal" is missing (what the reader learns, with {guess} and {truth})');
  const x = s.x.map(String);
  (s.marks || []).forEach((m) => { if (x.indexOf(String(m[0])) < 0) bad(`mark "${m[0]}" is not one of the x labels`); });
  const dec = Math.max.apply(null, v.map((q) => (String(q).split(".")[1] || "").length));
  const big = Math.max.apply(null, v.map(Math.abs)), dp = s.dp != null ? s.dp : Math.min(dec, big >= 100 ? 0 : big >= 10 ? 1 : 2);
  const f = (q) => H.fmt(q, s.unit || "", false, dp);
  let lo = s.known; for (let i = s.known; i < n; i++) if (v[i] < v[lo]) lo = i;
  const truths = (t) => String(t).replace(/\{truth\}/g, f(v[n - 1])).replace(/\{low\}/g, f(v[lo])).replace(/\{lowx\}/g, x[lo]);
  const unknown = String(s.reveal).match(/\{(?!guess\}|truth\}|gap\}|low\}|lowx\}|glow\}|glowx\})[^}]*\}/);
  if (unknown) bad(`unknown placeholder ${unknown[0]} in "reveal"`);
  return { x, v, n, dp, truths, plain: truths(without(s.reveal) || `It ended at {truth}.`) };
}

module.exports = {
  kind: "draw",
  render(s, H) {
    const r = solve(s, H);
    const mine = /\{(guess|gap)\}/.test(s.reveal) ? s.reveal : `You ended at {guess}, the real line at {truth}. ${s.reveal}`;
    const data = { x: r.x, v: r.v, k: s.known, u: s.unit || "", dp: r.dp, log: !!s.log, min: s.min, max: s.max, p: H.inl(s.prompt || "Take the point and draw what came next."), r: H.inl(r.truths(mine)), r0: H.inl(r.plain), mk: (s.marks || []).map((m) => [r.x.indexOf(String(m[0])), H.inl(m[1])]), h: s.height || 0 };
    const still = H.render({ kind: "line", x: r.x, series: [{ name: s.yName || "Value", values: r.v }], unit: s.unit, log: s.log, min: s.log ? undefined : s.min, marks: s.marks, height: s.height || 300 });
    const cut = still.indexOf('<details class="fig-data">');
    return `<div class="dw" data-kind="draw" data-spec="${H.esc(JSON.stringify(data))}"><div class="dw-still">${still.slice(0, cut)}<p class="isay">${H.inl(r.plain)}</p></div></div>${still.slice(cut)}`;
  },
  md(s, H) {
    const r = solve(s, H);
    return `${s.prompt ? s.prompt + "\n\n" : ""}${H.mdTable([s.xName || " ", s.yName || "Value"], r.x.map((q, i) => [q, H.fmt(r.v[i], s.unit || "", false, r.dp)]))}\n\n${r.plain}${(s.marks || []).length ? "\n\n" + s.marks.map((m) => `- ${m[0]}: ${m[1]}`).join("\n") : ""}`;
  },
};
