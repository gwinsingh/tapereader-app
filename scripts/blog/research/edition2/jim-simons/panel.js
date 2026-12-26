// Step 1 of the daily contrarian test: a small panel (symbol, open, close, dollar volume) of US common stocks and ADRs from the local Alpaca archive,
// stocks trading over $5m a day only. Usage: node panel.js <out.ndjson>. About 3 minutes.
const fs=require("fs"),zlib=require("zlib"),R=process.env.HISTDATA||"D:/workspace/historical-data",D=R+"/alpaca/1d/";
const names=JSON.parse(fs.readFileSync(R+"/alpaca/meta/names.json","utf8")),etf=new Set(JSON.parse(fs.readFileSync(R+"/alpaca/meta/etf.json","utf8")).symbols);
const ok=s=>{if(etf.has(s))return false;const n=names[s];return !n||n.some(x=>/^(CS|ADRC|OS|GDR|NYRS)$/.test(x.type||""))};
const out=fs.createWriteStream(process.argv[2]);let n=0,days=0,unk=new Set();
for(const y of fs.readdirSync(D).filter(x=>/^\d{4}$/.test(x)))for(const f of fs.readdirSync(D+y).sort()){
  const t=zlib.gunzipSync(fs.readFileSync(D+y+"/"+f)).toString().split("\n"),o=[];
  for(const l of t){const a=l.split(",");const c=+a[4],v=+a[5];if(!(c*v>5e6)||c<3||!ok(a[0]))continue;if(!names[a[0]])unk.add(a[0]);o.push(a[0],+a[1],c,Math.round(c*v/1e4)/100)}
  out.write(JSON.stringify([f.slice(0,10),o])+"\n");days++;n+=o.length/4;
}
out.end(()=>console.log(days,"days",n,"stock-days; no reference entry:",unk.size));
