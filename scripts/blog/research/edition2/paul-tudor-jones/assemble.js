// DO NOT RUN: the drafts are gone and the post has been edited by hand since the review of 26 Dec 2026.
// Puts the drafts together (used while writing): node assemble.js out.md part… ; fills the story figure with year-end values from more.js
const fs=require("fs"),[,,o,Y,...p]=process.argv,y=JSON.parse(fs.readFileSync(Y,"utf8"));let t=p.map(f=>fs.readFileSync(f,"utf8")).join("");t=t.replace("@X@",JSON.stringify(y.x)).replace("@R@",JSON.stringify(y.rule)).replace("@H@",JSON.stringify(y.hold));fs.writeFileSync(o,t);
