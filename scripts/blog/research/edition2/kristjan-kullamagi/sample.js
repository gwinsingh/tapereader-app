// Draws ONE random sample (fixed seed) of closed positions from the stream ledger, to be checked by hand against the transcripts.
const fs=require('fs'),csv=require('./csv.js');const A=csv('C:/TradingMedia/Qulla/trades/actions.csv');
// relink like traderstreams/combine.js but keep the opening and closing action
const open=new Map(),P=[];for(const a of A){const k=a.ticker+'|'+a.side;if(a.action=='entry'){if(open.has(k))P.push({...open.get(k),status:'re-entered'});open.set(k,{ticker:a.ticker,side:a.side,o:a,mid:[],c:null,status:'open'})}
 else if(!open.has(k))continue;else if(/^(add|trim|stop_move)$/.test(a.action))open.get(k).mid.push(a);else if(/^(exit|stop_out)$/.test(a.action)){const p=open.get(k);p.c=a;p.status=a.action=='stop_out'?'stopped':'closed';P.push(p);open.delete(k)}}
for(const p of open.values())P.push(p);module.exports={A,P};
if(require.main===module){const F=P.filter(p=>p.c&&/long|short/.test(p.side)).sort((a,b)=>(a.o.date+a.o.ny_time+a.ticker+a.side).localeCompare(b.o.date+b.o.ny_time+b.ticker+b.side));
let s=20261227;const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};const pick=new Set();while(pick.size<30)pick.add(Math.floor(rnd()*F.length));
const f=__dirname+'/sample.json';if(!fs.existsSync(f))fs.writeFileSync(f,JSON.stringify([...pick].map((i,n)=>({n:n+1,i,...F[i]})),null,1));console.log('frame',F.length)}
