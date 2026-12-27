// node compile.js : fills the series into post.tpl.md and writes the post. Edit the template, then compile. Walmart's year-end prices are kept in data/wmt-yearend.json.
const fs=require("fs"),px=JSON.parse(fs.readFileSync(__dirname+"/data/wmt-yearend.json")).px;
const eps=[1.25,1.39,1.47,1.79,2.07,2.41,2.68,2.71,3.13,3.39,3.71,4.47,4.52];
const R=JSON.parse(fs.readFileSync(__dirname+"/data/ratio.json")),n=a=>a.map(x=>Math.round(x*10)/10).join(", ");
console.log("price",n(px),"P/E",n(px.map((p,i)=>p/eps[i])));
let t=fs.readFileSync(__dirname+"/post.tpl.md","utf8").replace("@@EPS@@",n(eps.map(x=>x/1.25*100))).replace("@@PRICE@@",n(px.map(x=>x/px[0]*100))).replace("@@RX@@",R.map(x=>`"${x[0]}"`).join(",")).replace("@@RV@@",R.map(x=>x[1]).join(","));
fs.writeFileSync(__dirname+"/../../../posts/2026-11-23-value-investing-primer.md",t);
