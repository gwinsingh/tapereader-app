// Sensitivity of wait.js: which high counts, monthly averages instead of days, cash rate, a one-off rule, the two halves. node wait-vary.js
const {days,M,md}=require("./wait.js"),fs=require("fs"),pc=x=>(100*x).toFixed(1);
const first={};days.forEach((d,i)=>{const m=d[0].slice(0,7);if(first[m]==null)first[m]=i});
function trig(cut,look,mode){ // look in trading days (Infinity = record); returns per month the TR of the first buying day
  const out=M.map(()=>null),dq=[];let hi=0;const mi={};M.forEach((o,i)=>mi[o.m]=i);
  if(mode==="avg"){const s={},n={},t={};days.forEach(d=>{const m=d[0].slice(0,7);s[m]=(s[m]||0)+d[1];n[m]=(n[m]||0)+1;t[m]=(t[m]||0)+d[2]});let h=0;M.forEach((o,i)=>{const a=s[o.m]/n[o.m];h=Math.max(h,a);if(a<=h*(1-cut))out[i]=t[o.m]/n[o.m]});return out}
  for(let i=0;i<days.length;i++){const d=days[i];while(dq.length&&days[dq[dq.length-1]][1]<=d[1])dq.pop();dq.push(i);while(dq[0]<=i-look)dq.shift();const h=look===Infinity?(hi=Math.max(hi,d[1])):days[dq[0]][1],k=mi[d[0].slice(0,7)];if(k!=null&&out[k]==null&&d[1]<=h*(1-cut))out[k]=d[2]}return out}
function run(T,n,cash=0,from="1928-01",to="9999"){const r=[];for(let i=0;i+n<M.length;i++){if(M[i].m<from||M[i].m>to)continue;let u=0,v=0,c=0;for(let j=i;j<i+n;j++){u+=100/M[j].tr;c+=100;if(T[j]!=null){v+=c/T[j];c=0}c*=1+M[j].rf-cash/12}const e=M[i+n].tr;r.push([(v*e+c)/(u*e)-1,M[i].m])}const a=r.map(x=>x[0]),s=[...r].sort((x,y)=>x[0]-y[0]);return`n=${r.length} behind ${pc(a.filter(x=>x<0).length/a.length)}% median ${pc(md(a))} p5 ${pc(s[Math.floor(.05*s.length)][0])} p95 ${pc(s[Math.floor(.95*s.length)][0])} worst ${pc(s[0][0])} ${s[0][1]} best ${pc(s[s.length-1][0])} ${s[s.length-1][1]}`}
module.exports={trig,run,M,days};
if(require.main===module)for(const cut of [.1,.2,.3]){for(const [nm,l] of [["record",Infinity],["5-year high",1260],["1-year high",252]]){const T=trig(cut,l);for(const n of [120,240])console.log(cut,nm,n/12+"y",run(T,n));console.log("   from 1950 20y",run(T,240,0,"1950-01"))}
const A=trig(cut,0,"avg");console.log(cut,"monthly averages, from 1950, 10y",run(A,120,0,"1950-01"),"\n    20y",run(A,240,0,"1950-01"));
console.log(cut,"record, cash earns nothing-1pt",run(trig(cut,Infinity),240,.01));}
