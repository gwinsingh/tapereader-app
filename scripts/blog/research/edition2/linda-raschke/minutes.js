// node minutes.js <archive root> <backtest universe folder> <out folder>   one file per symbol: { "YYYY-MM-DD": [[minute, o, h, l, c, v] ...] } for 09:30-15:59 New York.
// Source 1: local archive of Alpaca consolidated-tape minute bars (days on which the fund was on the archive's list). Source 2: Polygon minute bars, 26 Mar to 10 Oct 2026.
const fs=require("fs"),zlib=require("zlib"),[,,ROOT,UNI,OUT]=process.argv;
for(const s of["SPY","QQQ"]){const o={};let n1=0,n2=0;
 for(let y=2015;y<=2026;y++)for(const d of fs.readdirSync(`${ROOT}/alpaca/1m/${y}`)){const p=`${ROOT}/alpaca/1m/${y}/${d}/${s}.csv.gz`;let z;try{z=fs.readFileSync(p)}catch(e){continue}
  const b=zlib.gunzipSync(z).toString().trim().split("\n").slice(1).map(l=>l.split(",").map(Number)).filter(b=>b[0]>=570&&b[0]<960).map(b=>b.slice(0,6));if(b.length>=200){o[d]=b;n1++}}
 for(const f of fs.readdirSync(UNI).filter(f=>f.startsWith(s+"_1m_"))){const j=JSON.parse(fs.readFileSync(UNI+"/"+f));const a=Array.isArray(j)?j:j.results||j.bars||[];
  for(const b of a){const t=new Date(b.t-4*3600e3),d=t.toISOString().slice(0,10),m=t.getUTCHours()*60+t.getUTCMinutes();if(m<570||m>=960||(o[d]&&!o[d].p))continue;if(!o[d]){o[d]=[];o[d].p=1;n2++}o[d].push([m,b.o,b.h,b.l,b.c,b.v])}}
 const k=Object.keys(o).sort(),r={};k.forEach(d=>r[d]=o[d]);fs.writeFileSync(`${OUT}/${s}_min.json`,JSON.stringify(r));
 const by={};k.forEach(d=>by[d.slice(0,7)]=(by[d.slice(0,7)]||0)+1);console.log(s,k.length,"days; archive",n1,"polygon",n2,JSON.stringify(by))}
