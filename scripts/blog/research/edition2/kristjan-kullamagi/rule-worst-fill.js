// His recorded LONG entries, priced by us, with his own published exit rules run mechanically.
// Entry: 1-min close at the recorded minute (recorded to about 2 min). Stop: low of the regular session up to that minute.
// Exit: stop (intraday, at stop or worse open) ; option: sell 1/3 at the close of session 4 and lift stop to entry ; rest at first close under SMA(n).
const fs=require('fs'),zlib=require('zlib');const {P}=require('./sample.js');
const TM='C:/TradingMedia/TimeMachine/bars/',H='D:/workspace/historical-data/alpaca/1d/';
const dc={},mc={},rc={};const daily=s=>{if(!(s in dc)){try{dc[s]=JSON.parse(fs.readFileSync(TM+'daily/'+s+'.json')).bars}catch{dc[s]=null}}return dc[s]};
const rawClose=(s,d)=>{if(!rc[d]){rc[d]={};try{for(const l of zlib.gunzipSync(fs.readFileSync(H+d.slice(0,4)+'/'+d+'.csv.gz')).toString().split('\n')){const x=l.split(',');rc[d][x[0]]=[+x[1],+x[2],+x[3],+x[4]]}}catch{}}return rc[d][s]};
const min1=(s,d)=>{try{return JSON.parse(fs.readFileSync(TM+'1m/'+s+'/'+d+'.json'))}catch{return null}};
const mod=t=>{const x=new Date(t*1000);return x.getUTCHours()*60+x.getUTCMinutes()};
const sma=(b,i,n)=>{let s=0;for(let k=i-n+1;k<=i;k++)s+=b[k][4];return s/n};
const cost=0.001; // 0.10% each way: spread and slippage for liquid names, our assumption
const L=P.filter(p=>p.side=='long'&&/^\d\d:\d\d$/.test(p.o.ny_time));const why={},out=[];const w=k=>{why[k]=(why[k]||0)+1};
for(const p of L){const s=p.ticker,d=p.o.date,t=+p.o.ny_time.slice(0,2)*60+ +p.o.ny_time.slice(3);if(t<570||t>=960){w('outside session');continue}
 const b=daily(s);if(!b){w('no daily');continue}const i=b.findIndex(x=>x[0]==d);if(i<21){w('no history');continue}
 const m=min1(s,d);if(!m||!m.length){w('no minutes');continue}const raw=rawClose(s,d);if(!raw){w('no raw');continue}const f=b[i][4]/raw[3];
 const r=m.map(x=>[mod(x[0]),...x.slice(1)]).filter(x=>x[0]>=570&&x[0]<960);const pre=r.filter(x=>x[0]<=t),post=r.filter(x=>x[0]>t);if(!pre.length||!post.length){w('no bars at time');continue}
 const e0=Math.max(...pre.slice(-3).map(x=>x[2]))*f,stop=Math.min(...pre.map(x=>x[3]))*f;const e=e0;let sd=(e-stop)/e;if(sd<=0.001){w('stop under 0.1%');continue}
 const run=(n,third)=>{let q=1,ret=0,st=stop,j;const sell=(fr,px)=>{ret+=fr*(px/e-1);q-=fr};for(const x of post)if(x[3]*f<=st){sell(q,Math.min(st,x[1]*f));return{ret,days:0,why:'stop',end:d}}
  for(j=i+1;j<b.length;j++){if(b[j][3]<=st){sell(q,Math.min(st,b[j][1]));return{ret,days:j-i,why:'stop',end:b[j][0]}}if(third&&j-i==4&&b[j][4]>e){sell(1/3,b[j][4]);st=Math.max(st,e)}if(b[j][4]<sma(b,j,n)){sell(q,b[j][4]);return{ret,days:j-i,why:'ma',end:b[j][0]}}}
  sell(q,b[b.length-1][4]);return{ret,days:b.length-1-i,why:'data end',end:b[b.length-1][0]}};
 const o={s,d,t,sd,status:p.status,src:p.o.sources,conf:p.o.confidence};for(const [k,n,th] of [['ma10',10,0],['ma20',20,0],['ma10third',10,1],['ma20third',20,1]]){const x=run(n,th);x.ret-=2*cost;o[k]=x}
 // his own final exit, if seen
 if(p.c&&/^\d\d:\d\d$/.test(p.c.ny_time)){const m2=min1(s,p.c.date),raw2=rawClose(s,p.c.date),b2=b.find(x=>x[0]==p.c.date);if(m2&&raw2&&b2){const t2=+p.c.ny_time.slice(0,2)*60+ +p.c.ny_time.slice(3);const q2=m2.filter(x=>mod(x[0])<=t2);if(q2.length)o.his={date:p.c.date,ret:q2[q2.length-1][4]*(b2[4]/raw2[3])/e-1-2*cost,action:p.c.action,src:p.c.sources}}}
 out.push(o)}
fs.writeFileSync(__dirname+'/rule-worst-fill.json',JSON.stringify(out));console.log('long entries with a time',L.length,'priced',out.length,'left out',why);
