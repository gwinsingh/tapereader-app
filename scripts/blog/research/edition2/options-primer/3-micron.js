// One real call, day by day: Micron $800 call, last day 24 December 2026, bought on the evening of 25 November. Yahoo daily bars (last trade of the day) of the share and of the contract.
// Implied volatility is backed out of the two closing prices (Black-Scholes, 4% interest, no dividend, calendar days to 13:00 on 24 December). The last option trade can be minutes older than the share's close: part of a daily change in it is that.
// The day's change is split by repricing in this order: calendar first, then the share (at yesterday's volatility), and what is left is volatility. The split depends on the order.
const L=require("./lib"),fs=require("fs"),f=(x,d=2)=>x.toFixed(d);
const get=(K,t="C")=>new Map(L.yahoo(`MU261224${t}00${K}000_1d.json`).filter(b=>b.c!=null).map(b=>[b.d,b])),mu=new Map(L.yahoo("MU_1d.json").map(b=>[b.d,b])),E="2026-12-24";
const T=d=>Math.max(0,(L.days(d,E)-3/24))/365,S=d=>mu.get(d).c,days=[...mu.keys()].filter(d=>d>="2026-11-25"&&d<=E);
const O=[];const c=get(800);let p=null;for(const d of days){const o=c.get(d).c,t=T(d),v=d===E?null:L.iv("call",o,S(d),800,t,.04,0),g=v?L.bs("call",S(d),800,t,v,.04,0):null;const r={d,s:S(d),o,iv:v,delta:g&&g.delta,intr:Math.max(0,S(d)-800),vol:c.get(d).v};
if(p){const a=L.bs("call",p.s,800,t,p.iv,.04,0).p,b=L.bs("call",r.s,800,t,p.iv,.04,0).p;r.time=a-p.o;r.share=b-a;r.fear=o-b}O.push(r);p=r;
console.log(d,"share",f(r.s),"call",f(o),"iv",v?f(v*100,0):"-","delta",g?f(g.delta):"-","intrinsic",f(r.intr),r.time!=null?`| time ${f(r.time)} share ${f(r.share)} vol ${f(r.fear)}`:"","vol",r.vol)}
const sm=k=>O.reduce((a,b)=>a+(b[k]||0),0);console.log("sum time",f(sm("time")),"share",f(sm("share")),"vol",f(sm("fear")),"| share",f((S(E)/S(days[0])-1)*100,1)+"%");
// all strikes bought 25 November, worth at the end
const s0=S("2026-11-25"),s1=S(E),R=[];console.log("strikes: cost, volume, end value, return, iv");for(const K of [550,580,600,610,630,640,650,660,680,700,720,740,750,760,780,800,820,850,900,950]){const m=get(K).get("2026-11-25");if(!m)continue;const e=Math.max(0,s1-K);R.push([K,m.c,m.v,e,(e/m.c-1)*100]);console.log(K,f(m.c),m.v,f(e),f((e/m.c-1)*100,0)+"%","iv",f(L.iv("call",m.c,s0,K,T("2026-11-25"),.04,0)*100,0),"be",f(K+m.c))}
const put=get(600,"P").get("2026-11-25");console.log("600 put",put.c,put.v,"straddle",f(put.c+get(600).get("2026-11-25").c),"=",f((put.c+get(600).get("2026-11-25").c)/s0*100,1)+"% of the share");
const px=L.yahoo("MU_1d.json").filter(b=>b.d>="2026-11-25");let q=0;for(let i=1;i<px.length;i++)q+=Math.log(px[i].c/px[i-1].c)**2;console.log("realised vol over the holding time",f(Math.sqrt(q/(px.length-1)*252)*100,0),px.length-1);
// the evenings around the report, neighbours as a check on the $800 price
for(const K of [780,800,820,850,900])console.log(K,["2026-12-16","2026-12-17","2026-12-18"].map(d=>{const b=get(K).get(d);return b?f(b.c)+" iv "+f(L.iv("call",b.c,S(d),K,T(d),.04,0)*100,0):"-"}).join(" | "));
fs.writeFileSync("data/micron.json",JSON.stringify({O,R}));
