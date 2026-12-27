// Pulls a few signals out of Open Source Asset Pricing (Chen & Zimmermann, release of October 2026, CC BY 4.0). Run with deno (it can read zstd): deno run -A osap.cjs <folder with qvw.parquet, plac.parquet>
const P=require("./parquet.cjs"),fs=require("fs"),dir=process.argv[2];const out={};
for(const [f,s] of [["qvw.parquet",["Herf","HerfAsset","GP","OperProf","CBOperProf","RoE"]],["plac.parquet",["roavol","PM","EarningsPersistence"]]]){const c=P.read(dir+"/"+f,["signalname","port","date","ret"]);console.log(f,c.ret.length);
 c.signalname.forEach((n,i)=>{if(!s.includes(n))return;const k=n+"|"+c.port[i];(out[k]=out[k]||[]).push([new Date(c.date[i]*864e5).toISOString().slice(0,7),+c.ret[i].toFixed(5)]);});}
for(const k in out){const a=out[k];console.log(k,a.length,a[0][0],a[a.length-1][0],(a.reduce((x,y)=>x+y[1],0)/a.length).toFixed(3));}
fs.writeFileSync(dir+"/osap.json",JSON.stringify(out));
