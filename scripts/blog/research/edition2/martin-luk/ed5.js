const fs = require("fs"), f = __dirname + "/../../../interactive/martin-luk-cover.js"; let s = fs.readFileSync(f, "utf8");
const a = `    g.textAlign = "right"; g.font = "500 " + (m ? 12.5 : 14) + F; g.fillText(m ? "Contest month ends, log scale" : "Month-end standings in the US Investing Championship, log scale", x1, yB + (m ? 17 : 21));
    g.fillText("Outlined: month not listed", x1, yB + (m ? 33 : 40));`;
const b = `    g.textAlign = "right"; g.font = "500 " + (m ? 12.5 : 14) + F; g.fillText(m ? "Contest month ends, log scale. Outlined: not listed" : "US Investing Championship, month ends, log scale. Outlined: not listed", x1, yB + (m ? 34 : 42));`;
if (!s.includes(a)) throw new Error("not found"); fs.writeFileSync(f, s.replace(a, b)); console.log("cover caption moved");
