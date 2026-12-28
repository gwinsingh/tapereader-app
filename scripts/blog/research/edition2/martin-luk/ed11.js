const fs = require("fs"), f = __dirname + "/../../../posts/2026-12-28-martin-luk.md"; let s = fs.readFileSync(f, "utf8");
const R = [
  ['> On 7 January 2026 he said he had no course and was [not fit to teach](https://www.youtube.com/watch?v=IgiOMLGVD_A&t=5297s) yet. On 30 November 2026 he announced a "swing trading school" as [coming soon](https://www.youtube.com/watch?v=QGPxe8TH27Y&t=4743s). From the context it may be a series of teaching streams; whether it will be paid is not known. We found no course, paid community or signal service of his own.',
   '> On 7 January 2026 he said he had no teaching offer and was [not fit to teach](https://www.youtube.com/watch?v=IgiOMLGVD_A&t=5297s) yet. On 30 November 2026 he said a "swing trading school" was [coming soon](https://www.youtube.com/watch?v=QGPxe8TH27Y&t=4743s) and asked viewers for topics, which reads as a teaching stream. Whether anything will be paid is not known. We found no course, paid community or signal service of his own.'],
  ["He called it pure accident, and dangerous.", "He called it an accident, lucky, and dangerous."],
];
R.forEach(([a, b]) => { if (!s.includes(a)) throw new Error("not found: " + a.slice(0, 70)); s = s.replace(a, b); });
fs.writeFileSync(f, s); console.log(R.length + " edits");
