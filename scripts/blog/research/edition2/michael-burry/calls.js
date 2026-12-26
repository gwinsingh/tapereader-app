// What the S&P 500 did after every market-wide warning by Michael Burry since 2019. Rules in facts.md (written before the first run).
// node calls.js           prints the table, the base rates and the priced puts
const fs=require('fs'),path=require('path'),D=JSON.parse(fs.readFileSync(path.join(__dirname,'data/market.json'))),C=JSON.parse(fs.readFileSync(path.join(__dirname,'data/calls.json')));
const S=D.spx,ix=(d)=>S.findIndex(r=>r[0]>=d),last=S.length-1;
const add=(d,m)=>{const [y,mo,da]=d.split('-').map(Number);const t=new Date(Date.UTC(y,mo-1+m,1));const dim=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1,0)).getUTCDate();return t.getUTCFullYear()+'-'+String(t.getUTCMonth()+1).padStart(2,'0')+'-'+String(Math.min(da,dim)).padStart(2,'0')};
const fwd=(i,m)=>{const j=ix(add(S[i][0],m));return j<0?null:j};
const pct=(a,b)=>(S[b][1]/S[a][1]-1)*100,f=(x)=>x==null?'   n/a':((x>=0?'+':'')+x.toFixed(1)).padStart(6);
const cdf=(x)=>{const t=1/(1+.2316419*Math.abs(x)),d=.3989423*Math.exp(-x*x/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return x>0?1-p:p};
const look=(a,d)=>{let v=null;for(const r of a){if(r[0]>d)break;v=r[1]}return v};
function put(i,m,adj){const s=(look(D.vix3m,S[i][0])+(adj||0))/100,r=look(D.tbill,S[i][0])/100,T=m/12,q=.014,K=1,d1=((r-q+s*s/2)*T)/(s*Math.sqrt(T)),d2=d1-s*Math.sqrt(T);return (Math.exp(-r*T)*cdf(-d2)-Math.exp(-q*T)*cdf(-d1))*100}
function study(list,adj){return list.map(c=>{const i=ix(c[0]),o={d:c[0],t:c[1],s:S[i][1],start:S[i][0]};for(const m of [1,3,12]){const j=fwd(i,m);o['m'+m]=j==null?null:pct(i,j)}
 const e=fwd(i,12),end=e==null?last:e;let hi=-99,lo=99,first=null,up=null,dn=null;for(let k=i+1;k<=end;k++){const p=pct(i,k);if(p>hi){hi=p;o.hiD=S[k][0]}if(p<lo){lo=p;o.loD=S[k][0]}if(first==null&&p<0)first=k-i;if(up==null&&p>=10)up=k-i;if(dn==null&&p<=-10)dn=k-i}
 o.hi=hi;o.lo=lo;o.full=e!=null;o.up=up;o.dn=dn;o.first=first;
 o.prem=put(i,3,adj);if(o.m3!=null)o.pay=Math.max(0,-o.m3);
 // four puts in a row, each bought at the money when the last one ends
 let k=i,pr=0,pay=0,ok=true;for(let n=0;n<4;n++){const j=fwd(k,3);if(j==null){ok=false;break}pr+=put(k,3,adj)*S[k][1]/S[i][1];pay+=Math.max(0,S[k][1]-S[j][1])/S[i][1]*100;k=j}if(ok){o.yp=pr;o.yv=pay}
 return o})}
module.exports={study,S,ix,fwd,pct,C,put};
if(require.main===module){
 const R=study(C);
 console.log('date        start     +1m    +3m    +12m | highest / lowest within 12 months (full?) | first -10 vs +10 (days) | put prem, payoff | 4 puts');
 R.forEach(o=>console.log(o.start,String(o.s).padStart(8),f(o.m1),f(o.m3),f(o.m12),'|',f(o.hi),o.hiD,f(o.lo),o.loD,o.full?'full ':'part ','| dn',o.dn,'up',o.up,'|',o.prem.toFixed(2),o.pay==null?'n/a':o.pay.toFixed(2),'|',o.yp?o.yp.toFixed(1)+' '+o.yv.toFixed(1):'n/a',' ',o.t.slice(0,40)));
 const i0=ix('2019-08-28');
 for(const m of [1,3,12]){const h=R.filter(o=>o['m'+m]!=null),low=h.filter(o=>o['m'+m]<0).length,avg=h.reduce((a,o)=>a+o['m'+m],0)/h.length;let n=0,l=0,s=0;const base=[];for(let i=i0;i<=last;i++){const j=fwd(i,m);if(j==null)break;const p=pct(i,j);base.push(p);n++;s+=p;if(p<0)l++}
  // chance: the same pattern of gaps, slid along the period (wrapping round)
  const off=h.map(o=>ix(o.d)-i0);let ge=0,geA=0,N=base.length;for(let k=0;k<N;k++){const v=off.map(x=>base[(x+k)%N]);if(v.filter(x=>x<0).length>=low)ge++;if(v.reduce((a,b)=>a+b,0)/v.length<=avg)geA++}
  console.log(`after ${m} months: lower in ${low} of ${h.length} (${(low/h.length*100).toFixed(0)}%), average ${avg.toFixed(1)}% | any day since Aug 2019: lower in ${(l/n*100).toFixed(1)}% of ${n}, average ${(s/n).toFixed(1)}% | slid pattern as good: count ${(ge/N*100).toFixed(0)}%, average ${(geA/N*100).toFixed(0)}%`)}
 const full=R.filter(o=>o.full);console.log('full 12 months:',full.length,' fell 10% first:',full.filter(o=>o.dn&&(!o.up||o.dn<o.up)).length,' rose 10% first:',full.filter(o=>o.up&&(!o.dn||o.up<o.dn)).length,' below start at some close:',full.filter(o=>o.lo<0).length,' median highest',full.map(o=>o.hi).sort((a,b)=>a-b)[Math.floor(full.length/2)].toFixed(1),' median lowest',full.map(o=>o.lo).sort((a,b)=>a-b)[Math.floor(full.length/2)].toFixed(1));
 for(const a of [0,-3]){const Q=study(C,a),p=Q.filter(o=>o.pay!=null),P=p.reduce((x,o)=>x+o.prem,0),V=p.reduce((x,o)=>x+o.pay,0);console.log(`3-month puts, vol ${a}: ${p.length} bought, premium ${P.toFixed(1)}, paid ${V.toFixed(1)}, kept ${(V/P*100).toFixed(0)}%, winners ${p.filter(o=>o.pay>o.prem).length}`);const y=Q.filter(o=>o.yp!=null),YP=y.reduce((x,o)=>x+o.yp,0),YV=y.reduce((x,o)=>x+o.yv,0);console.log(`  a year of them: ${y.length}, premium ${YP.toFixed(1)} (avg ${(YP/y.length).toFixed(1)}% of the index), paid ${YV.toFixed(1)}, kept ${(YV/YP*100).toFixed(0)}%, winners ${y.filter(o=>o.yv>o.yp).length}`);
  let bp=0,bv=0;for(let i=i0;i<=last;i++){const j=fwd(i,3);if(j==null)break;bp+=put(i,3,a);bv+=Math.max(0,-pct(i,j))}console.log(`  any day: kept ${(bv/bp*100).toFixed(0)}%`)}
}
if(require.main===module){ // the same path measures for every ordinary day with a full year after it
 const i0=ix('2019-08-28');let n=0,b=0,u=0,d=0,H=[],L=[];for(let i=i0;i<=last;i++){const e=fwd(i,12);if(e==null)break;n++;let hi=-99,lo=99,up=null,dn=null;for(let k=i+1;k<=e;k++){const p=pct(i,k);hi=Math.max(hi,p);lo=Math.min(lo,p);if(up==null&&p>=10)up=k;if(dn==null&&p<=-10)dn=k}if(lo<0)b++;if(up&&(!dn||up<dn))u++;if(dn&&(!up||dn<up))d++;H.push(hi);L.push(lo)}
 const med=a=>a.sort((x,y)=>x-y)[a.length>>1].toFixed(1);console.log(`any day: closed below the start at some point within a year ${(b/n*100).toFixed(1)}%, rose 10% first ${(u/n*100).toFixed(0)}%, fell 10% first ${(d/n*100).toFixed(0)}%, median highest ${med(H)}, median lowest ${med(L)}, days ${n}`);
 // one assumption changed: gap of 14 days instead of 30 would add the clustered posts below
 const extra=['2021-06-17','2022-05-03','2022-09-07','2023-02-07','2025-11-24','2026-05-11','2026-10-06','2026-10-18','2022-11-29'].map(x=>[x,'also said']);study(extra).forEach(o=>console.log('extra',o.start,f(o.m1),f(o.m3),f(o.m12)));
}
