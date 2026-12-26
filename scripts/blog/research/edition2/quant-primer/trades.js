// Joins the 9,920 opening range breakouts of ../paul-tudor-jones/orb5r.js with what was known about each share that morning.
// node trades.js <orb.json from orb5r.js> <premarket folder> <out.json>     (orb5r.js: rules at its top, fixed on 26 Dec 2026 before this search was thought of)
// Row: date, symbol, minute of entry, risk as share of price, result in R before cost, gap %, last pre-market price, pre-market relative volume, pre-market dollars, average dollars a day, position in the pre-market range 0-1
const fs=require("fs"),[,,A,P,OUT]=process.argv,T=JSON.parse(fs.readFileSync(A)),C={},o=[];let miss=0;
for(const t of T){const d=t[0];if(!C[d]){for(const k in C)delete C[k];C[d]={};JSON.parse(fs.readFileSync(`${P}/${d.slice(0,4)}/${d}.json`)).rows.forEach(r=>C[d][r.sym]=r)}
 const r=C[d][t[1]];if(!r){miss++;continue}o.push([d,t[1],t[2],t[3],t[5],r.gapPct,r.last,r.pmRvol,r.pmDollarVol,r.avgDollarVol20,r.pmHigh>r.pmLow?+((r.last-r.pmLow)/(r.pmHigh-r.pmLow)).toFixed(3):0.5])}
fs.writeFileSync(OUT,JSON.stringify(o));const y={};o.forEach(t=>{(y[t[0].slice(0,4)]=y[t[0].slice(0,4)]||[]).push(t[4]-0.001*(2+t[3]*t[4])/t[3])});
for(const k in y)console.log(k,y[k].length,(y[k].reduce((s,x)=>s+x,0)/y[k].length).toFixed(3));console.log("rows",o.length,"miss",miss);
for(const c of[2,3,5,6,7,8,9,10]){const v=o.map(t=>t[c]).filter(x=>x!=null).sort((a,b)=>a-b);console.log("col",c,[.05,.2,.33,.5,.67,.8,.95].map(q=>v[Math.floor(q*v.length)]).join("  "))}
