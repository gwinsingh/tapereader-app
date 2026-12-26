// Pass 1: read every daily file once (2016 on), keep the bars of the listed companies, and note every symbol's first and last day
// (needed to follow ticker changes). Output: data/scan.json. Run: node --max-old-space-size=700 scan.js
const fs=require("fs"),z=require("zlib"),p=require("path");const R="D:/workspace/historical-data/alpaca/1d";
const list=JSON.parse(fs.readFileSync(p.join(__dirname,"data/ipoage.json"))).slice(1).filter(x=>x.A>="20160101"&&x.F==="1"&&x.E!=="2"&&x.C);
const want=new Set(list.map(x=>x.C.trim().replace(/[ \/]/g,".")));const days=[],bars={},seen={};
for(let y=2016;y<=2026;y++){const d=p.join(R,""+y);for(const f of fs.readdirSync(d).sort()){if(!/^\d{4}-\d\d-\d\d\.csv\.gz$/.test(f))continue;const day=f.slice(0,10),i=days.push(day)-1;
 const t=z.gunzipSync(fs.readFileSync(p.join(d,f))).toString().split("\n");
 for(let k=1;k<t.length;k++){const c=t[k].split(",");if(c.length<6)continue;const s=c[0],o=+c[1],cl=+c[4],v=+c[5];const e=seen[s];if(!e)seen[s]=[i,o,v,i,cl,v];else{if(i-e[3]>25){(e[6]=e[6]||[]).push([e[3],e[4],i,o]);}e[3]=i;e[4]=cl;e[5]=v;}
  if(want.has(s)){(bars[s]=bars[s]||[]).push([i,o,cl]);}}}
 console.log(y,days.length,Object.keys(bars).length);}
fs.writeFileSync(p.join(__dirname,"data/scan.json"),JSON.stringify({days,bars,seen}));console.log("wanted",want.size,"found",Object.keys(bars).length);
