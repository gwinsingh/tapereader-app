// Real S&P 500 history and a few SPY sessions for the home page. Yahoo Finance chart endpoint, run once.
const https=require("https"),fs=require("fs"),path=require("path");
const get=(u)=>new Promise((ok,no)=>https.get(u,{headers:{"User-Agent":"Mozilla/5.0"},timeout:20000},r=>{let b="";r.on("data",d=>b+=d);r.on("end",()=>{try{ok(JSON.parse(b))}catch(e){no(new Error(r.statusCode+" "+b.slice(0,80)))}})}).on("error",no).on("timeout",function(){this.destroy(new Error("timeout"))}));
const url=(s,i,a,b,x="")=>`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?interval=${i}&period1=${a}&period2=${b}${x}`;
const now=Math.floor(Date.now()/1000), out=(n,o)=>{fs.writeFileSync(path.join(__dirname,"data",n),JSON.stringify(o));console.log(n,fs.statSync(path.join(__dirname,"data",n)).size)};
(async()=>{
  const [d,s]=await Promise.all([get(url("^GSPC","1d",-1325635200,now)),get(url("SPY","5m",now-40*86400,now,"&includePrePost=true"))]);
  const r=d.chart.result[0],q=r.indicators.quote[0],day=r.timestamp.map((t,i)=>[new Date((t+r.meta.gmtoffset)*1000).toISOString().slice(0,10),q.close[i]]).filter(x=>x[1]!=null);
  const wk=[];let last=null;for(const [dt,c] of day){const w=Math.floor((Date.parse(dt)/864e5+3)/7);if(w===last)wk[wk.length-1]=[dt,+c.toFixed(2)];else wk.push([dt,+c.toFixed(2)]);last=w}
  out("spx-weekly.json",{what:"S&P 500 index (S&P 90 before 1957), last close of each week, price only",source:"Yahoo Finance",rows:wk});
  // big falls, daily closes from the peak to well after the low, as % from the peak
  const seg=[["1929-09-03","1932-12-30","1929"],["1937-03-01","1938-12-30","1937"],["1973-01-08","1975-12-31","1973"],["1987-08-25","1989-08-31","1987"],["2000-03-24","2003-12-31","2000"],["2007-10-09","2010-12-31","2007"],["2018-09-20","2019-06-28","2018"],["2020-02-19","2020-12-31","2020"],["2022-01-03","2024-01-31","2022"],["2025-02-19","2025-09-30","2025"],["2026-09-15","2026-12-31","2026"]];
  const falls=seg.map(([a,b,id])=>{let x=day.filter(y=>y[0]>=a&&y[0]<=b);const top=x.slice(0,40).reduce((m,y,i)=>y[1]>x[m][1]?i:m,0);x=x.slice(top);const p=x[0][1],pc=x.map(y=>+((y[1]/p-1)*100).toFixed(2)),lo=Math.min(...pc),li=pc.indexOf(lo);return{id,peak:x[0][0],peakClose:+p.toFixed(2),low:x[li][0],lowPct:lo,tradingDaysToLow:li,pct:pc}});
  out("falls.json",{what:"Daily S&P 500 closes as % from the peak close",source:"Yahoo Finance",falls});
  falls.forEach(f=>console.log(f.id,f.peak,f.low,f.lowPct,f.tradingDaysToLow));
  const R=s.chart.result[0],Q=R.indicators.quote[0],D={};R.timestamp.forEach((t,i)=>{if(Q.close[i]==null)return;const z=new Date(t*1000).toLocaleString("sv-SE",{timeZone:"America/New_York"});(D[z.slice(0,10)]=D[z.slice(0,10)]||[]).push([z.slice(11,16),+Q.open[i].toFixed(2),+Q.high[i].toFixed(2),+Q.low[i].toFixed(2),+Q.close[i].toFixed(2),Q.volume[i]])});
  const full=Object.entries(D).filter(([,b])=>b.filter(x=>x[0]>="09:30"&&x[0]<"16:00").length>=77);
  full.forEach(([k,b])=>{const g=b.filter(x=>x[0]>="09:30"&&x[0]<"16:00"),o=g[0][1],or=g.slice(0,6),h=Math.max(...or.map(x=>x[2])),l=Math.min(...or.map(x=>x[3]));console.log(k,"open",o,"30mOR",l,h,"hi",Math.max(...g.map(x=>x[2])),"lo",Math.min(...g.map(x=>x[3])),"close",g[g.length-1][4])});
  out("spy-5m.json",{what:"SPY 5-minute bars [New York time, open, high, low, close, volume], pre-market and after hours included (their volume is 0 or partial)",source:"Yahoo Finance",days:Object.fromEntries(full)});
  console.log("weekly",wk.length,wk[0],wk[wk.length-1]);
})().catch(e=>{console.error(e);process.exit(1)});
