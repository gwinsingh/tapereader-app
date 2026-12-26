// Guess first, then learn why. { "kind": "check", "items": [{ "q", "options": [], "answer": index, "why" }] } or a number:
// { "q", "min", "max", "step", "unit", "answer": number, "why" }. One to five questions, asked one at a time.
function check(s) {
  const L = s.items, bad = (i, m) => { throw new Error(`check: question ${i + 1}: ${m}`); };
  if (!Array.isArray(L) || !L.length || L.length > 5) throw new Error("check: give one to five items");
  L.forEach((q, i) => {
    if (!q.q || !q.why) bad(i, 'needs "q" and "why"');
    if (q.options) { if (q.options.length < 2 || q.options.length > 6) bad(i, "give 2 to 6 options"); if (!(q.answer >= 0 && q.answer < q.options.length)) bad(i, '"answer" is the position of the right option, counted from 0'); }
    else { ["min", "max", "answer"].forEach((k) => { if (typeof q[k] !== "number") bad(i, `needs options, or numbers for min, max and answer ("${k}" is missing)`); }); if (!(q.max > q.min) || q.answer < q.min || q.answer > q.max) bad(i, "the answer must lie between min and max"); }
  });
}
// the exact answer is shown even when the slider's step is coarser
const dps = (v) => (String(v).split(".")[1] || "").length;
const shown = (q, H) => (q.options ? q.options[q.answer] : H.fmt(q.answer, q.unit || "", false, Math.max(dps(q.answer), dps(q.step || 1))));
module.exports = {
  kind: "check",
  render(s, H) {
    check(s);
    const spec = s.items.map((q) => (q.options ? { q: H.inl(q.q), o: q.options.map(H.inl), a: q.answer, w: H.inl(q.why) } : { q: H.inl(q.q), min: q.min, max: q.max, st: q.step || (q.max - q.min) / 100, u: q.unit || "", a: q.answer, w: H.inl(q.why) }));
    return `<div class="check" data-kind="check" data-spec="${H.esc(JSON.stringify({ i: spec }))}"><ol class="ck-plain">${s.items.map((q) => `<li><p><b>${H.inl(q.q)}</b></p>${q.options ? `<ul>${q.options.map((o) => `<li>${H.inl(o)}</li>`).join("")}</ul>` : `<p>Between ${H.fmt(q.min, q.unit || "")} and ${H.fmt(q.max, q.unit || "")}.</p>`}<details><summary>Show the answer</summary><p><b>${H.inl(shown(q, H))}.</b> ${H.inl(q.why)}</p></details></li>`).join("")}</ol></div>`;
  },
  md(s, H) {
    check(s);
    return s.items.map((q, i) => `${i + 1}. ${q.q}${q.options ? "\n" + q.options.map((o) => `   - ${o}`).join("\n") : ` (between ${H.fmt(q.min, q.unit || "")} and ${H.fmt(q.max, q.unit || "")})`}\n   - **Answer: ${shown(q, H)}.** ${q.why}`).join("\n");
  },
};
