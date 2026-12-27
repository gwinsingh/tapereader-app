// node jumps.js : Costco's close on the day after each results evening, against the close before it. Dates: see facts.md
const https=require("https");
const get=s=>new Promise((ok,no)=>https.get(`https://query1.finance.yahoo.com/v8/finance/chart/${s}?period1=${Date.UTC(2023,8,1)/1e3}&period2=${Date.UTC(2026,11,26)/1e3}&interval=1d`,{headers:{"User-Agent":"research-notes helper"}},r=>{let b="";r.on("data",d=>b+=d).on("end",()=>r.statusCode===200?ok(JSON.parse(b).chart.result[0]):no(new Error("status "+r.statusCode)))}).on("error",no));
(async()=>{const q=await get("COST"),D=q.timestamp.map(t=>new Date(t*1000).toISOString().slice(0,10)),Q=q.indicators.quote[0];
const mv=i=>(Q.close[i]/Q.close[i-1]-1)*100;const E=process.argv.slice(2);
if(!E.length){D.map((d,i)=>[d,i&&mv(i),i&&(Q.open[i]/Q.close[i-1]-1)*100]).slice(1).filter(x=>Math.abs(x[1])>=4||Math.abs(x[2])>=3).forEach(x=>console.log(x[0],x[1].toFixed(1),"open",x[2].toFixed(1)));return}
const a=E.map(d=>{const i=D.indexOf(d)+1;console.log(d,"→",D[i],"close",mv(i).toFixed(1)+"%","open",((Q.open[i]/Q.close[i-1]-1)*100).toFixed(1)+"%","low",((Q.low[i]/Q.close[i-1]-1)*100).toFixed(1)+"%");return Math.abs(mv(i))}).sort((x,y)=>x-y);
console.log("mean size",(a.reduce((s,x)=>s+x,0)/a.length).toFixed(1),"middle",((a[(a.length-1)>>1]+a[a.length>>1])/2).toFixed(1),"largest",a[a.length-1].toFixed(1))})().catch(e=>console.log(String(e)));
