// Pulls the daily bars of his listed vehicles out of the price archive (Alpaca, every listed share, dead ones included).
// Raw rows go to the scratch folder given as argument, never into the repository.
const fs=require("fs"),p=require("path"),z=require("zlib");const root="D:/workspace/historical-data/alpaca/1d",out=process.argv[2];
const want=new Set("IPOA,SPCE,IPOB,OPEN,IPOC,CLOV,IPOD,IPOE,SOFI,IPOF,DNAA,AKLI,DNAB,DNAC,PROK,DNAD,AEXA,CLBR,SPY,IWM,IPOA.U,IPOB.U,IPOC.U,IPOD.U,IPOE.U,IPOF.U,DNAA.U,AEXA.U".split(","));
const r={};let n=0,h=null;for(const y of fs.readdirSync(root).filter(y=>+y>=2017)){for(const f of fs.readdirSync(p.join(root,y)).sort()){const d=f.slice(0,10);let t;try{t=z.gunzipSync(fs.readFileSync(p.join(root,y,f))).toString()}catch(e){console.log("bad",f);continue}
 for(const l of t.split("\n")){const i=l.indexOf(",");const s=l.slice(0,i);if(want.has(s)){const c=l.trim().split(",");(r[s]=r[s]||[]).push([d,+c[1],+c[2],+c[3],+c[4],+c[5]]);}}if(!h)h=t.split("\n")[0];n++;}}
fs.writeFileSync(p.join(out,"bars.json"),JSON.stringify(r));console.log(n,"days",h);for(const s in r)console.log(s,r[s].length,r[s][0].slice(0,5).join(" "),"...",r[s][r[s].length-1].slice(0,5).join(" "));
