// node fetch.js <folder>   daily bars from the Yahoo chart endpoint: [date, o, h, l, c, v] (adjusted for splits, not for dividends) + adjusted close.
const {execFileSync}=require("child_process"),fs=require("fs"),OUT=process.argv[2];
// Index funds, and the 30 Dow members of 31 December 1995 (the year the book was published). Not on Yahoo under a usable history: listed as missing by the script.
const L=("SPY QQQ DIA IWM ^GSPC ES=F "+"AA HON AXP BA BS CAT CVX DD DIS EK GE GM GT IBM IP JPM KO MCD MMM MO MRK PG S T TX UK RTX WX XOM Z").split(" ");
for(const s of L){const f=`${OUT}/${s.replace(/[^A-Z]/g,"")}.json`;if(fs.existsSync(f)){continue}
 try{const j=JSON.parse(execFileSync("curl",["-s","--max-time","60","-A","Mozilla/5.0",`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s)}?period1=-252460800&period2=1798200000&interval=1d`],{encoding:"utf8",maxBuffer:64e6}));
  const r=j.chart.result[0],q=r.indicators.quote[0],a=r.indicators.adjclose&&r.indicators.adjclose[0].adjclose,o=[];
  r.timestamp.forEach((t,i)=>{if(q.close[i]==null||q.high[i]==null)return;o.push([new Date((t+(r.meta.gmtoffset||0))*1000).toISOString().slice(0,10),q.open[i],q.high[i],q.low[i],q.close[i],q.volume[i],a?a[i]:q.close[i]])});
  fs.writeFileSync(f,JSON.stringify({s,name:r.meta.longName,bars:o}));console.log(s,r.meta.longName,o.length,o[0][0],o[o.length-1][0])}catch(e){console.log(s,"MISSING",String(e.message).slice(0,80))}
 execFileSync(process.execPath,["-e","setTimeout(()=>{},700)"])}
