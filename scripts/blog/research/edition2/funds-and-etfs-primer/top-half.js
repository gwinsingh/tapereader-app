// Numbers added for the reader-first top half (27 Dec 2026). node top-half.js
const fs=require("fs"),R=s=>JSON.parse(fs.readFileSync(__dirname+"/data/"+s+".json")).rows,{M,days}=require("./wait.js");
const P=(a,d=1)=>(100*a).toFixed(d),X=R("SP500TR"),U=R("UPRO"),S=R("SPXU"),D=R("SSO");const mp=r=>new Map(r.map(x=>[x[0],x[2]])),mx=mp(X),mu=mp(U),ms=mp(S),md=mp(D);
const d=U.map(x=>x[0]).filter(x=>mx.has(x)&&ms.has(x)&&md.has(x));console.log("days",d.length,d[0],d[d.length-1],"raw row",U[0]);
// calendar months
const me={};d.forEach(x=>me[x.slice(0,7)]=x);const k=Object.keys(me),T=[];for(let i=1;i<k.length;i++){const a=me[k[i-1]],b=me[k[i]],g=m=>m.get(b)/m.get(a)-1;const w=d.filter(x=>x>=a&&x<=b);let v=0,up=0;for(let j=1;j<w.length;j++){const r=mx.get(w[j])/mx.get(w[j-1])-1;v+=r*r;if(r>0)up++}T.push([k[i],g(mx),g(md),g(mu),g(ms),g(mu)-3*g(mx),Math.sqrt(v/(w.length-1)),up,w.length-1])}
const pr=t=>console.log(t[0],t.slice(1,6).map(x=>P(x)).join("  "),"dayvol",P(t[6],2),"up",t[7]+"/"+t[8]);
console.log("month idx 2x 3x -3x gap");[...T].sort((a,b)=>b[5]-a[5]).slice(0,8).forEach(pr);console.log("flat");T.filter(t=>Math.abs(t[1])<.012).sort((a,b)=>a[5]-b[5]).slice(0,10).forEach(pr);console.log("worst gap");[...T].sort((a,b)=>a[5]-b[5]).slice(0,6).forEach(pr);
const N=T.length;console.log("months",N,"3x within 1 pt",T.filter(t=>Math.abs(t[5])<=.01).length,"idx up 3x down",T.filter(t=>t[1]>0&&t[3]<0).length);
// worst & best day
let w=[0],b=[0];for(let i=1;i<d.length;i++){const r=mu.get(d[i])/mu.get(d[i-1])-1,q=mx.get(d[i])/mx.get(d[i-1])-1,s=ms.get(d[i])/ms.get(d[i-1])-1;if(r<w[0])w=[r,d[i],q,s];if(r>b[0])b=[r,d[i],q,s]}console.log("UPRO worst",w,"best",b);
// back to even after a purchase at an index record
for(const a of ["2011-07-07","2018-09-20","2020-02-19","2021-12-31","2022-01-03","2025-02-19"]){const e=m=>{let lo=1;for(const x of d){if(x<=a)continue;const r=m.get(x)/m.get(a);lo=Math.min(lo,r);if(r>=1&&lo<.95)return [x,P(lo-1)]}return ["never",P(lo-1)]};const i=e(mx),u=e(mu);console.log(a,"index low/back",i,"3x",u,"3x when index is back",i[0]!=="never"?P(mu.get(i[0])/mu.get(a)-1):"","SPXU then",i[0]!=="never"?P(ms.get(i[0])/ms.get(a)-1):"","2x",P(md.get(i[0])/md.get(a)-1))}
// fees 30 years
for(const f of [0,.0004,.004,.0075,.009,.01,.0236])console.log("fee",f,(1e4*Math.pow(1.07*(1-f),30)).toFixed(0),"taken",P(1-Math.pow(1-f,30)));
// stopping the plan: $500 a month; stops at the first month start when the last close is 20% under the record, saves in bills, puts everything in once the index is at a record again
function stop(from,to,pay,lim){let u=0,v=0,c=0,off=false,log=[],n=0,skipped=0;for(let j=0;j<M.length;j++){const m=M[j];if(m.m<from||m.m>to)continue;const di=days.findIndex(x=>x[0].slice(0,7)===m.m),prev=days[di-1];if(!off&&prev[3]<=-lim){off=true;log.push("stop "+m.m)}if(off&&prev[3]>=0){off=false;log.push("back "+m.m)}
u+=pay/m.tr;c+=pay;n++;if(off)skipped++;if(!off){v+=c/m.tr;c=0}c*=1+m.rf}const E=days[days.length-1][2];return{n,skipped,sched:u*E,stop:v*E+c,cash:c,log}}
for(const f of ["2000-01","2005-01","2006-12","2007-01","2016-12"]){const r=stop(f,"2026-12",500,.2);console.log(f,JSON.stringify(r))}
// one episode: $500 a month for ten years from January 2007, valued on the first close of 2017
{const k=M.findIndex(m=>m.m==="2007-01"),e=M.find(m=>m.m==="2017-01");let u=0,v=0,c=0,sold=0;for(let j=k;j<k+120;j++){const m=M[j];u+=500/m.tr;c+=500;if(!(m.m>="2008-10"&&m.m<"2013-04")){v+=c/m.tr;c=0}else sold++;c*=1+m.rf}console.log("2007-2016: paid 60000; schedule",(u*e.tr).toFixed(0),"stopped Oct 2008, back Apr 2013",(v*e.tr+c).toFixed(0),"months off",sold)
for(const a of ["2008-10","2009-03","2013-04"])console.log(a,M.find(m=>m.m===a).px);}
// intraday size: index already 4% down, planned loss $500, stop 1% lower on the index (from the entry)
{const x=-.04,m=3*(1+x)/(1+3*x);console.log("multiple",m.toFixed(3),"position at 3x",(500/.03).toFixed(0),"real loss",(500/.03*m*.01).toFixed(0),"right position",(500/(m*.01)).toFixed(0))}
{const g=(m,a,b)=>P(m.get(b)/m.get(a)-1,1);console.log("Nov 2020",g(mx,"2020-10-30","2020-11-30"),"Apr 2025 dates",[...mu.keys()].filter(x=>x>="2025-03-28"&&x<="2025-04-30").filter((x,i,a)=>i<2||i>a.length-2));for(const [n,m] of [["idx",mx],["2x",md],["3x",mu],["-3x",ms]])console.log(n,"Nov20",(1e4*m.get("2020-11-30")/m.get("2020-10-30")).toFixed(0),"Apr25",(1e4*m.get("2025-04-30")/m.get("2025-03-31")).toFixed(0),"16Mar20",(1e4*m.get("2020-03-16")/m.get("2020-03-13")).toFixed(0),"24Mar20",(1e4*m.get("2020-03-24")/m.get("2020-03-23")).toFixed(0),"3Jan22-13Dec23",(1e4*m.get("2023-12-13")/m.get("2022-01-03")).toFixed(0),"low",(1e4*Math.min(...d.filter(x=>x>="2022-01-03"&&x<="2023-12-13").map(x=>m.get(x)))/m.get("2022-01-03")).toFixed(0))}
