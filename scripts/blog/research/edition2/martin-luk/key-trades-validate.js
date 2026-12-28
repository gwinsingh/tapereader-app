// Validates key-trades.json: every replay goes through the build's own figure renderer (lib/figures.js -> lib/kinds/replay.js -> lib/price.js),
// as a figure in a post would. Prints each resolved step (placeholders filled from the stored Yahoo bars) and simple checks.
// node key-trades-validate.js [id] [--quiet]
const F = require("../../../lib/figures"), P = require("../../../lib/price");
const T = require("./key-trades.json"), only = process.argv[2] && process.argv[2][0] !== "-" ? process.argv[2] : null, quiet = process.argv.includes("--quiet");
let bad = 0;
for (const t of T) {
  if (only && t.id !== only) continue;
  const s = t.replay, problems = [];
  try {
    const html = F.render(JSON.parse(JSON.stringify(s)), 1), md = F.toMarkdown(JSON.parse(JSON.stringify(s)), 1);
    if (/\{[a-z=][^}]*\}/.test(md)) problems.push("an unresolved placeholder is left in the text");
    if (!html || html.length < 2000) problems.push("the rendered figure is suspiciously short");
    const D = P.load(s), days = new Set(D.bars.map((b) => b[0]));
    s.steps.forEach((q, k) => { if (!days.has(q.at)) problems.push(`step ${k + 1}: ${q.at} is not a bar`); const w = q.say.split(/\s+/).length; if (w > 40) problems.push(`step ${k + 1}: ${w} words`); });
    if (D.bars.length > 200) problems.push("more than 200 bars");
    const asks = s.steps.filter((q) => q.ask).length; if (asks < 2 || asks > 3) problems.push(asks + " ask steps");
    if (s.steps.length < 6 || s.steps.length > 9) problems.push(s.steps.length + " steps");
    if (t.lesson.split(/\s+/).length >= 12) problems.push("lesson has 12 words or more");
    console.log(`\n== ${t.id}: ${s.title} | ${D.bars.length} bars | ${s.steps.length} steps, ${asks} asks | html ${html.length} chars ${problems.length ? "| PROBLEMS: " + problems.join("; ") : "| ok"}`);
    if (!quiet) console.log(md);
  } catch (e) { problems.push(e.message); console.log(`\n== ${t.id}: FAILED: ${e.message}`); }
  bad += problems.length;
}
console.log(`\n${only ? 1 : T.length} replay(s), ${bad} problem(s).`);
process.exitCode = bad ? 1 : 0;
