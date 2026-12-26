// Puts the nine ridges (S&P 500 weekly closes, as % of the peak close) into src.html and writes index.html.
//   node build.js
const fs=require("fs"),path=require("path"),K=path.join(__dirname,"../../kit/data/");
const rows=JSON.parse(fs.readFileSync(K+"spx-weekly.json")).rows,falls=JSON.parse(fs.readFileSync(K+"falls.json")).falls;
// p = where the peak stands across the picture (0..1), T = years across the picture
const spec=[["1929",.35,4.6],["1973",.60,5],["1987",.832,3],["2000",.17,4.2],["2007",.47,3.6],["2020",.27,2.4],["2022",.66,2.7],["2025",.905,1.7],["2026",40/51,51*7/365.25]];
const out=spec.map(([id,p,T])=>{
  const f=falls.find(x=>x.id===id);const peakClose=f.peakClose,peakDate=f.peak;
  const near=rows.findIndex(r=>r[0]>=peakDate);let k=near;for(let i=Math.max(0,near-3);i<=near+2;i++)if(rows[i]&&rows[i][1]>rows[k][1])k=i;
  let lo=k;for(let i=k;i<rows.length&&rows[i][0]<=new Date(Date.parse(f.low)+9*864e5).toISOString().slice(0,10);i++)if(rows[i][1]<rows[lo][1])lo=i;
  const wk=T*365.25/7,a=Math.max(0,Math.floor(k-(p+.06)*wk)),b=Math.min(rows.length-1,Math.ceil(k+(1.06-p)*wk));
  console.log(id,rows[a][0],"→",rows[b][0],"peak",rows[k][0],"low",rows[lo][0],"daily fall",f.lowPct,f.low,f.tradingDaysToLow,"start ok",a>0||k-(p+.02)*wk>=-1);
  return {id,p,T:+T.toFixed(4),k:k-a,lo:lo-a,v:rows.slice(a,b+1).map(r=>+(r[1]/peakClose*100).toFixed(1))};
});
const src=fs.readFileSync(path.join(__dirname,"src.html"),"utf8");
fs.writeFileSync(path.join(__dirname,"index.html"),src.replace("/*RIDGES*/[]",JSON.stringify(out)));
console.log("index.html",fs.statSync(path.join(__dirname,"index.html")).size);
