// Reviewer: what the 200-day line and his switch cost and saved, by period, both indexes (from switch.js). Also the 200-day line with a 0.1% cost per change.
const {execSync}=require("child_process");const o=execSync("node switch.js",{cwd:__dirname}).toString().split("\n");console.log(o.filter(x=>/^(GSPC|IXIC)|hold|K 6 th 1.25|K 5 th 1.25|200-day/.test(x)).join("\n"));
