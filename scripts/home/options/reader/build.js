// node build.js : src.html + app.js + the kit's weekly S&P closes -> index.html (one file)
const fs=require("fs"),path=require("path"),d=__dirname;
const rows=JSON.parse(fs.readFileSync(path.join(d,"../../kit/data/spx-weekly.json"))).rows;
let pk=0;const m=new Map();for(const [dt,c] of rows){pk=Math.max(pk,c);const k=dt.slice(0,7),v=c/pk;if(!m.has(k)||v<m.get(k))m.set(k,v)}
const s=[...m.values()].map(v=>Math.round(v*1000).toString(36).padStart(2,"0")).join("");
const html=fs.readFileSync(d+"/src.html","utf8").replace("/*DATA*/",()=>`/* One value a month, Dec 1927 to Dec 2026: the lowest weekly S&P 500 close of the month as a share (per mille, base 36) of the highest weekly close up to then. Yahoo Finance, price only. */\nvar MONTHS="${s}";`).replace("/*APP*/",()=>fs.readFileSync(d+"/app.js","utf8"));
fs.writeFileSync(d+"/index.html",html);console.log(m.size,"months",(html.length/1024).toFixed(0)+" KB");
