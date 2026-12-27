// First minutes after a scheduled Fed statement against the rest of the day (SPY 1-min, 2016-2026); the VIX the evening before against the size of the day; the case of 18 Dec 2024.
const L=require("./load.js"),fs=require("fs"),P=__dirname+"/data/",R=JSON.parse(fs.readFileSync(P+"fed-spy-1m.json")),C=JSON.parse(fs.readFileSync(P+"case-1m.json"));
const f=(x,d=2)=>(x>=0?"+":"")+x.toFixed(d),px=(b,h)=>{let c=null;for(const x of b){if(x[0]>h)break;c=x[4]}return c};
const wil=(k,n)=>{const p=k/n,z=1.96,c=(p+z*z/2/n)/(1+z*z/n),w=z*Math.sqrt(p*(1-p)/n+z*z/4/n/n)/(1+z*z/n);return (100*(c-w)).toFixed(0)+"-"+(100*(c+w)).toFixed(0)+"%"};
console.log("FIRST SPIKE: from the 13:59 close; days",Object.keys(R).length);
for(const [t,n] of [[1404,"5 min"],[1414,"15 min"],[1429,"30 min"]])for(const min of [0,0.2,0.3]){let k=0,N=0,cs=0,rest=[];for(const d in R){const b=R[d],p0=px(b,1359),p1=px(b,t),p2=px(b,1559),a=100*(p1/p0-1),r=100*(p2/p1-1),w=100*(p2/p0-1);if(!a||Math.abs(a)<min)continue;N++;if(a*r>0)k++;if(a*w>0)cs++;rest.push(Math.sign(a)*r)}const s=L.st(rest);
 console.log(n,"move>="+min+"%","n",N,"rest of day went on same way",k,wil(k,N),"| close on the same side of 13:59",cs,wil(cs,N),"| mean follow-through",f(s.m,3)+"% ±"+(1.96*s.se).toFixed(3))}
{let y=0,big=[],r5=[],ro=[];for(const d in R){const b=R[d],p0=px(b,1359);const aft=b.filter(x=>x[0]>=1400&&x[0]<=1559),mor=b.filter(x=>x[0]>=1200&&x[0]<=1359),g=a=>100*(Math.max(...a.map(x=>x[2]))-Math.min(...a.map(x=>x[3])))/p0;r5.push(g(aft));ro.push(g(mor));const hi=100*(Math.max(...aft.map(x=>x[2]))/p0-1),lo=100*(Math.min(...aft.map(x=>x[3]))/p0-1);if(hi>=.3&&lo<=-.3)y++}
 console.log("range 14-16 mean/median",L.st(r5).m.toFixed(2),L.st(r5).med.toFixed(2),"12-14",L.st(ro).m.toFixed(2),L.st(ro).med.toFixed(2),"| at least 0.3% on BOTH sides of the 13:59 price:",y,"of",r5.length)}
// VIX the evening before
const spx=L.yahoo("GSPC"),v=L.vix(),ix=new Map(spx.map((x,i)=>[x.d,i])),V=new Map(v.map(x=>[x.d,x.c])),m=JSON.parse(fs.readFileSync(P+"fomc-meetings.json")).filter(m=>m.kind==="meeting"&&m.date>="1994-02"&&m.date<"2026-12-25").map(m=>m.date);
const E=m.map(d=>{const i=ix.get(d);return{d,v:V.get(spx[i-1].d),r:100*(spx[i].c/spx[i-1].c-1)}}).filter(x=>x.v);
console.log("\nVIX EVE, Fed days",E.length);for(const [a,b] of [[0,15],[15,20],[20,30],[30,99]]){const g=E.filter(x=>x.v>=a&&x.v<b),s=L.st(g.map(x=>Math.abs(x.r)));console.log("VIX",a,b,"n",s.n,"mean |move|",s.m.toFixed(2),"±"+(1.96*s.se).toFixed(2),"median",s.med.toFixed(2),"over 1%:",g.filter(x=>Math.abs(x.r)>=1).length,"up",g.filter(x=>x.r>0).length)}
{const z=E.map(x=>Math.abs(x.r)/(x.v/16));console.log("move over VIX/16: median",L.st(z).med.toFixed(2),"more than 1:",z.filter(x=>x>1).length,"more than 2:",z.filter(x=>x>2).length,"more than 3:",z.filter(x=>x>3).length,"of",z.length)}
// the case
for(const d in C){console.log("\n"+d);for(const s in C[d]){const b=C[d][s];console.log(s.padEnd(4),[930,1000,1100,1200,1300,1359,1401,1404,1414,1429,1459,1514,1529,1559].map(h=>h+" "+px(b,h)).join("  "))}}
for(const s of ["GSPC","GLD","DXY","VIX"])console.log(s,L.yahoo(s).filter(x=>x.d>="2024-12-13"&&x.d<="2025-03-20").map(x=>x.d.slice(2)+" "+x.c.toFixed(2)).join(" "));
console.log("10y/2y",L.tsy().filter(x=>x.d>="2024-12-13"&&x.d<="2025-03-20").map(x=>x.d.slice(2)+" "+x.y10+"/"+x.y2).join(" "));
