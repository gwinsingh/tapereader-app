// Checks and afterthoughts. node extra.js
const {out,IDX,DD,r3,fw,low,H,avg,med,pos}=require('./backstop.js');const A=out.filter(o=>o.r3),R=IDX.US;const f=x=>(x>=0?'+':'')+x.toFixed(1);
// 1. enlargements added
const X=["2008-09-15","2008-09-18","2008-09-29","2008-10-21","2008-11-10","2009-03-02"].map(d=>{const i=R.findIndex(r=>r[0]>=d);return{d:R[i][0],a:'US',i,f:H.map(h=>fw(R,i,h)),low:low(R,i,63)}});
const l=(t,s)=>console.log(t,s.length,H.map((h,k)=>f(avg(s.map(o=>o.f[k]).filter(x=>x!=null)))).join(' '),'low',f(avg(s.map(o=>o.low))),'floors',s.filter(o=>o.low>-5).length);
l('listed',A);X.forEach(x=>console.log(' ',x.d,x.f.map(f).join(' '),f(x.low)));l('listed+enlargements',A.concat(X));
// 2. leave one crisis out
for(const e of [...new Set(A.map(o=>o.ep))])l('without '+e,A.filter(o=>o.ep!==e));
// 3. wait 10 sessions: is the close above the entry close?
const wait=(s)=>{const u=[],d=[];s.forEach(o=>{const Z=IDX[o.a],j=o.i+10;if(j+63>=Z.length)return;const g={f:H.map(h=>fw(Z,j,h)),low:low(Z,j,63)};(Z[j][1]>Z[o.i][1]?u:d).push(g)});l('  after 10 sessions higher',u);l('  after 10 sessions lower ',d)};
console.log('wait test, events');wait(A);
const base=[];for(const a of ['US','EU','CN','HK']){const Z=IDX[a];for(let i=252;i<Z.length;i++){if(Z[i][0]<'1998-01-01'||!r3(a,i))continue;if((Z[i][1]/Z[i-1][1]-1)<0.03)continue;if(out.some(o=>o.a===a&&(o.i===i||o.i===i-1)))continue;base.push({a,i})}}
console.log('wait test, strong days without a step',base.length);wait(base);
// 4. order inside 2007-09 (US)
A.filter(o=>o.a==='US'&&o.ep==='2007-09').forEach((o,k)=>console.log(k+1,o.d,o.c,f(o.f[1]),f(o.low),o.n));
// 5. median depth reached and time to the low within a year
const T=A.map(o=>{const Z=IDX[o.a];let m=o.i;for(let k=o.i;k<=Math.min(Z.length-1,o.i+252);k++)if(Z[k][1]<Z[m][1])m=k;return m-o.i});T.sort((a,b)=>a-b);console.log('sessions to the lowest close of the next year: median',T[T.length>>1],'zero:',T.filter(x=>!x).length,T.join(','));
// 6. random dates: how unusual is the 3-month mean of 43? shift the whole pattern
