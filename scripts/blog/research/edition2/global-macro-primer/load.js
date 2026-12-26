// loaders: closes by date. Yahoo daily files, Treasury par yields, FRED files stored 19 Nov 2026, CBOE VIX
const fs=require("fs"),p=__dirname+"/data/",R=f=>fs.readFileSync(p+f,"utf8");
// date in the exchange's own time zone, summer time included
const fmt=tz=>{const F=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'});return t=>F.format(new Date(t*1000))};
exports.yahoo=(n,o={})=>{const r=JSON.parse(R(n+".y.json")).chart.result[0],q=r.indicators.quote[0],a=r.indicators.adjclose,dt=fmt(r.meta.exchangeTimezoneName),m=[];r.timestamp.forEach((t,i)=>{if(q.close[i]==null)return;const d=dt(t);const c=o.adj?a[0].adjclose[i]:q.close[i];const x={d,o:q.open[i],h:q.high[i],l:q.low[i],c};if(m.length&&m[m.length-1].d===d)m[m.length-1]=x;else m.push(x)});return m};
exports.tsy=()=>{const o=[];for(let y=1990;y<=2026;y++){const L=R(`tsy_${y}.csv`).trim().split("\n"),h=L[0].replace(/"/g,"").split(","),i=k=>h.indexOf(k);for(const l of L.slice(1)){const c=l.split(","),d=c[0].split("/");o.push({d:`${d[2]}-${d[0]}-${d[1]}`,m3:+c[i("3 Mo")],y2:+c[i("2 Yr")],y10:+c[i("10 Yr")],y30:+c[i("30 Yr")]})}}return o.sort((a,b)=>a.d<b.d?-1:1)};
exports.fred=n=>R("fred_"+n+".csv").trim().split("\n").slice(1).map(l=>l.split(",")).filter(x=>x[1]&&x[1]!=="."&&x[1]!="").map(x=>({d:x[0],c:+x[1]}));
exports.vix=()=>exports.yahoo("VIX");
exports.map=(a,k="c")=>new Map(a.map(x=>[x.d,x[k]]));
exports.st=a=>{const n=a.length,m=a.reduce((s,x)=>s+x,0)/n,sd=Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/(n-1)),b=[...a].sort((x,y)=>x-y),q=f=>b[Math.min(n-1,Math.floor(f*n))];return{n,m,sd,se:sd/Math.sqrt(n),med:q(.5),min:b[0],max:b[n-1],p10:q(.1),p90:q(.9),up:a.filter(x=>x>0).length}};
