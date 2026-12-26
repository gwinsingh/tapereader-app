// Daily bars (open, close, dividend-adjusted close) from the Yahoo chart endpoint into data/<sym>.json : [[date,o,c,adj]]
const https=require("https"),fs=require("fs"),path=require("path");
function get(u){return new Promise((r,j)=>https.get(u,{headers:{"User-Agent":"research-notes helper"}},s=>{let b="";s.on("data",d=>b+=d);s.on("end",()=>r(b))}).on("error",j).setTimeout(25000,function(){this.destroy(new Error("timeout"))}))}
(async()=>{for(const s of process.argv.slice(2)){try{
 const j=JSON.parse(await get(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?period1=-1500000000&period2=${Math.floor(Date.now()/1000)}&interval=1d&events=div%2Csplit`));
 const r=j.chart.result[0],q=r.indicators.quote[0],a=(r.indicators.adjclose||[{}])[0].adjclose||q.close,g=r.meta.gmtoffset||0;
 const o=[];r.timestamp.forEach((t,i)=>{if(q.close[i]!=null)o.push([new Date((t+g)*1000).toISOString().slice(0,10),+(q.open[i]||0).toFixed(4),+q.close[i].toFixed(4),+(a[i]).toFixed(5)])});
 fs.writeFileSync(path.join(__dirname,"data",s.replace(/[^\w-]/g,"_")+".json"),JSON.stringify(o));console.log(s,o.length,o[0][0],o[o.length-1][0],o[o.length-1][2])}catch(e){console.log(s,"FAIL",String(e.message).slice(0,80))}}})()
