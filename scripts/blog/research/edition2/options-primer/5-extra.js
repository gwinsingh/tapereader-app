// Small checks used in the text: order of the split, the straddle over the report, BXM against the index, what the money did in shares, the model Greeks of the first evening, the same-day calls of 24 December.
const L=require("./lib"),fs=require("fs"),f=(x,d=2)=>x.toFixed(d),M=JSON.parse(fs.readFileSync("data/micron.json")).O,E="2026-12-24",T=d=>Math.max(0,(L.days(d,E)-3/24))/365;
let a={t:0,s:0,v:0},b={t:0,s:0,v:0},c={t:0,s:0,v:0};for(let i=1;i<M.length;i++){const p=M[i-1],q=M[i],P=(S,t,v)=>L.bs("call",S,800,t,v,.04,0).p,t0=T(p.d),t1=T(q.d),v0=p.iv,v1=q.iv||p.iv;
// a: calendar, share, volatility (as in the figure); b: share, calendar, volatility; c: volatility, share, calendar
a.t+=P(p.s,t1,v0)-p.o;a.s+=P(q.s,t1,v0)-P(p.s,t1,v0);a.v+=q.o-P(q.s,t1,v0);
b.s+=P(q.s,t0,v0)-p.o;b.t+=P(q.s,t1,v0)-P(q.s,t0,v0);b.v+=q.o-P(q.s,t1,v0);
c.v+=P(p.s,t0,v1)-p.o;c.s+=P(q.s,t0,v1)-P(p.s,t0,v1);c.t+=q.o-P(q.s,t0,v1);}
[a,b,c].forEach((x,i)=>console.log("order",i,"share",f(x.s),"calendar",f(x.t),"volatility",f(x.v)));
const y=(n,d)=>L.yahoo(n).find(z=>z.d===d).c,s=d=>y("MU_1d.json",d),C="MU261224C00860000_1d.json",Pp="MU261224P00860000_1d.json",A=y(C,"2026-12-17")+y(Pp,"2026-12-17"),B=y(C,"2026-12-18")+y(Pp,"2026-12-18");
console.log("860 straddle",f(A),"=",f(A/s("2026-12-17")*100,1)+"% →",f(B),f((B/A-1)*100,0)+"%","share",f((s("2026-12-18")/s("2026-12-17")-1)*100,1)+"%","| 16→18 Dec share",f((s("2026-12-18")/s("2026-12-16")-1)*100,2)+"%","call",f((27.16/45-1)*100,0)+"%");
console.log("1065 in shares gains",f(1065/s("2026-11-25")*(s(E)-s("2026-11-25")),0));
const v=M[0].iv,t=T("2026-11-25"),g=(S,t,v)=>L.bs("call",S,800,t,v,.04,0);console.log("first evening: delta",f(g(601.25,t,v).delta,3),"gamma per $1",f(g(602.25,t,v).delta-g(601.25,t,v).delta,4),"theta a day",f(g(601.25,t-1/365,v).p-g(601.25,t,v).p),"vega a point",f(g(601.25,t,v+.01).p-g(601.25,t,v).p));
const w=M.find(z=>z.d==="2026-12-17");console.log("17 Dec: delta",f(w.delta,3),"theta",f(g(w.s,T(w.d)-1/365,w.iv).p-w.o),"vega",f(g(w.s,T(w.d),w.iv+.01).p-w.o));
// 18 December with the old volatility
console.log("18 Dec at the volatility of 17 Dec:",f(g(806.37,T("2026-12-18"),w.iv).p),"actual 27.16");
const bx=L.csv("BXM.csv"),tr=new Map(L.yahoo("sptr.json").map(z=>[z.d,z.c])),d0="2002-03-22",yr=L.days(d0,E)/365.25,cg=(m)=>(Math.pow(m.get(E)/m.get(d0),1/yr)-1)*100;const dd=m=>{let p=0,q=0;[...m.keys()].filter(d=>d>=d0).sort().forEach(d=>{p=Math.max(p,m.get(d));q=Math.min(q,m.get(d)/p-1)});return q*100};console.log("BXM",f(cg(bx),1),f(dd(bx),0),"S&P TR",f(cg(tr),1),f(dd(tr),0),d0,E);
for(const k of [739,740,741])if(fs.existsSync(L.D+`/SPY261224C00${k}000_5m.json`)){const q=JSON.parse(fs.readFileSync(L.D+`/SPY261224C00${k}000_5m.json`)).chart.result[0].indicators.quote[0];console.log(k,"first",q.open[0],"high",Math.max(...q.high),"vol",q.volume.reduce((x,z)=>x+(z||0),0),"last",q.close.filter(z=>z!=null).slice(-1)[0])}
console.log(M.filter(z=>z.time!=null).reduce((x,z)=>x+z.time,0));
