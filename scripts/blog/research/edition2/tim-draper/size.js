// $50,000, 2/10/50% in bitcoin; loss in each fall of half; and a 2% stake left alone against one cut back to 10% each year end. Yahoo daily closes.
const https=require("https");https.get("https://query1.finance.yahoo.com/v8/finance/chart/BTC-USD?period1=1410912000&period2=1798156800&interval=1d",{headers:{"User-Agent":"research-notes helper"}},r=>{let s="";r.on("data",d=>s+=d).on("end",()=>{
const j=JSON.parse(s).chart.result[0],c=j.timestamp.map((t,i)=>[new Date(t*1e3).toISOString().slice(0,10),j.indicators.quote[0].close[i]]).filter(x=>x[1]);
console.log(c.length,c[0],c[c.length-1]);
const falls=[[632,178.1],[19497.4,3236.8],[63503.5,29807.3],[67566.8,15787],[124753,43018]];
falls.forEach(([a,b])=>console.log(((1-b/a)*100).toFixed(1),[1000,5000,25000].map(x=>Math.round(x*(1-b/a)))));
for(const cap of [null,.1,.2,.05]){let coin=1000/632,cash=49000,pk=5e4,dd=0,ddw="",pd="2014-06-27",dl=0,pw=0,o=[],tr=0;
c.forEach(([d,p],i)=>{const v=coin*p+cash;if(v>pk){pk=v;pd=d;}if(1-v/pk>dd){dd=1-v/pk;ddw=pd+">"+d;dl=pk-v;}pw=Math.max(pw,coin*p/v);
if(["2017-12-16","2018-12-15","2025-10-06","2026-12-05","2026-12-24"].includes(d))o.push(d+" coin "+Math.round(coin*p)+" tot "+Math.round(v)+" w "+(coin*p/v*100).toFixed(0));
if(cap&&d.endsWith("12-31")&&coin*p/v>cap){const sell=(coin*p-cap*v)/p;coin-=sell;cash+=sell*p;tr++;}});
console.log("cap",cap,"trims",tr,"maxDD",(dd*100).toFixed(1),ddw,Math.round(dl),"\n  ",o.join("\n   "));}
})});
