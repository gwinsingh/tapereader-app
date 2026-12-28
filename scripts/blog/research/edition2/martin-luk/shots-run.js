// Runs a list of pictures one after another (one browser at a time). node shots-run.js <set>
const { spawnSync } = require("child_process"), path = require("path");
const SETS = {
  figs: [
    ["f-trades-390", 390, 844, 20, "--at", ".bk"],
    ["f-trades2-390", 390, 844, -700, "--at", ".bk"],
    ["f-months-390", 390, 844, 90, "--at", "[data-custom=martin-luk-months]"],
    ["f-stop-1280", 1280, 900, 120, "--at", "[data-custom=martin-luk-stop]"],
    ["f-trades-1280", 1280, 900, 120, "--at", ".bk"],
    ["f-months-1280", 1280, 900, 120, "--at", "[data-custom=martin-luk-months]"],
  ],
  cover: [
    ["c-1280", 1280, 800, 0],
    ["c-1100", 1100, 800, 0],
    ["c-1280-dark", 1280, 800, 0, "--dark"],
    ["c-390-dark", 390, 844, 0, "--dark"],
    ["c-390", 390, 844, 0],
  ],
  walk: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((k) => ["w-" + String(k).padStart(2, "0"), 390, 844, 760 + k * 800]),
  dark: [
    ["d-stop-390", 390, 844, 90, "--at", "[data-custom=martin-luk-stop]", "--dark"],
    ["d-months-390", 390, 844, 90, "--at", "[data-custom=martin-luk-months]", "--dark"],
    ["d-trades-390", 390, 844, 20, "--at", ".bk", "--dark"],
  ],
};
const set = SETS[process.argv[2]] || [], only = process.argv[3];
set.filter((s) => !only || s[0] === only).forEach((s, i) => {
  for (let k = 0; k < 2; k++) { // a second try when the first leaves no picture
    const r = spawnSync(process.execPath, [path.join(__dirname, "shot.js")].concat(s.map(String), i || k ? ["--nobuild"] : []), { encoding: "utf8", timeout: 80000 });
    const line = (r.stdout || "").trim().split("\n").pop(); console.log(s[0] + ": " + (line || "no answer"));
    if (/^saved/.test(line)) break;
  }
});
