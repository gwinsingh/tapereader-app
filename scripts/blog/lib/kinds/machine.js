// How money, risk or cause flows: labelled boxes joined by channels with dots running through them; scenes are tabs.
// { "kind": "machine", "nodes": [{ "id", "x": 0-100, "y": 0-100, "title", "text"? }], "links": [{ "from", "to", "label"?, "size"?: 1-5, "tone"?: "in"|"out"|"risk" }],
//   "scenes": [{ "name", "say", "on": [link index or [link index, size in this scene]], "values"?: { id: text }, "hot"?: [ids], "speed"?: 1 }] }
// x and y are positions on a wide screen; on a phone the same graph is laid out top to bottom by the browser half.
const TONES = { in: 1, out: 1, risk: 1 };
function check(s) {
  const ids = (s.nodes || []).map((n) => n.id), bad = (m) => { throw new Error("machine: " + m); };
  if (ids.length < 2 || ids.length > 9) bad("give 3 to 8 nodes");
  s.nodes.forEach((n) => { if (!n.id || !n.title || !(n.x >= 0 && n.x <= 100) || !(n.y >= 0 && n.y <= 100)) bad(`node "${n.id || n.title}" needs id, title, and x and y from 0 to 100`); if (ids.indexOf(n.id) !== ids.lastIndexOf(n.id)) bad(`two nodes are called "${n.id}"`); });
  (s.links || []).forEach((l, i) => { [l.from, l.to].forEach((e) => { if (ids.indexOf(e) < 0) bad(`link ${i} names a node "${e}" that does not exist`); }); if (l.from === l.to) bad(`link ${i} starts and ends at "${l.from}"`); if (l.tone && !TONES[l.tone]) bad(`link ${i}: tone is "in", "out" or "risk"`); });
  if (!s.links || !s.links.length) bad("links are missing");
  if (!s.scenes || !s.scenes.length || s.scenes.length > 6) bad("give 2 to 6 scenes");
  s.scenes.forEach((c) => {
    if (!c.name || !c.say) bad("every scene needs a name and a say");
    (c.on || []).forEach((o) => { if (!s.links[[].concat(o)[0]]) bad(`scene "${c.name}" switches on link ${[].concat(o)[0]}; links are counted from 0 to ${s.links.length - 1}`); });
    Object.keys(c.values || {}).concat(c.hot || []).forEach((k) => { if (ids.indexOf(k) < 0) bad(`scene "${c.name}" names a node "${k}" that does not exist`); });
  });
}
const flows = (s, c, name) => (c.on || []).map((o) => { const l = s.links[[].concat(o)[0]]; return `${name(l.from)} → ${name(l.to)}${l.label ? ` (${l.label})` : ""}`; });
module.exports = {
  kind: "machine",
  render(s, H) {
    check(s);
    const T = {}; s.nodes.forEach((n) => { T[n.id] = n.title; });
    const strip = (t) => String(t).replace(/\*\*/g, "");
    const spec = {
      n: s.nodes.map((n) => ({ id: n.id, x: n.x, y: n.y, t: H.inl(n.title), s: n.text ? H.inl(n.text) : "" })),
      l: s.links.map((l) => ({ a: l.from, b: l.to, t: l.label ? H.inl(l.label) : "", z: Math.max(1, Math.min(5, l.size || 2)), c: l.tone || "" })),
      s: s.scenes.map((c) => ({ t: H.inl(c.name), say: H.inl(c.say), on: (c.on || []).map((o) => [].concat(o)), v: Object.keys(c.values || {}).reduce((a, k) => { a[k] = H.inl(c.values[k]); return a; }, {}), h: c.hot || [], sp: c.speed || 1 })),
    };
    const plain = s.scenes.map((c) => `<li><b>${H.inl(c.name)}.</b> ${H.inl(c.say)}<ul>${flows(s, c, (k) => T[k]).map((f) => `<li>${H.esc(strip(f))}</li>`).join("")}${Object.keys(c.values || {}).map((k) => `<li>${H.inl(T[k])}: ${H.inl(c.values[k])}</li>`).join("")}</ul></li>`).join("");
    return `<div class="machine" data-kind="machine" data-spec="${H.esc(JSON.stringify(spec))}"><ol class="mc-plain">${plain}</ol></div>`;
  },
  md(s) {
    check(s);
    const T = {}; s.nodes.forEach((n) => { T[n.id] = n.title; });
    return s.nodes.map((n) => `- **${n.title}**${n.text ? `: ${n.text}` : ""}`).join("\n") + "\n\n" + s.scenes.map((c, i) => `${i + 1}. **${c.name}.** ${c.say}\n${flows(s, c, (k) => T[k]).map((f) => `   - ${f}`).join("\n")}${Object.keys(c.values || {}).map((k) => `\n   - ${T[k]}: ${c.values[k]}`).join("")}`).join("\n");
  },
};
