const fs = require("fs"), f = __dirname + "/shot.js"; let s = fs.readFileSync(f, "utf8");
const a = '"--user-data-dir=" + path.join(os.tmpdir(), "martin-luk-shot-profile")', b = '"--user-data-dir=" + prof';
if (!s.includes(a)) throw new Error("a"); s = s.replace(a, b);
const c = "let ch;\n", d = `let ch;
// a new profile folder for every picture (a stopped Chrome keeps its old one locked for minutes); older ones are removed when they have come free
const rm = (p) => { try { (fs.rmSync || fs.rmdirSync)(p, { recursive: true, force: true }); } catch (_) {} };
fs.readdirSync(os.tmpdir()).filter((x) => /^martin-luk-shot-\\d+$/.test(x)).forEach((x) => rm(path.join(os.tmpdir(), x)));
const prof = path.join(os.tmpdir(), "martin-luk-shot-" + Date.now());
`;
if (!s.includes(c)) throw new Error("c"); s = s.replace(c, d);
fs.writeFileSync(f, s); console.log("ok");
