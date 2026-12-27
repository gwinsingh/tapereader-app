// node lottery.js <ny.csv>
const fs=require("fs");const L=fs.readFileSync(process.argv[2]||"ny.csv","utf8").trim().split("\n").slice(1).map(l=>l.replace(/"/g,"").split(","));
const D=[];let bad=0,firstMid=null;const seen={};let prev=null,gaps=[];
for(const r of L){const d=r[0].slice(0,10);if(seen[d])console.log("dup",d);seen[d]=1;if(prev){const g=(new Date(d)-new Date(prev))/864e5;if(g!=1)gaps.push(prev+">"+d)}prev=d;
 if(r[1]!==""){if(!firstMid)firstMid=d;D.push([d,"m",+r[1],r[1]])}if(r[3]!=="")D.push([d,"e",+r[3],r[3]])}
console.log("days",L.length,"draws",D.length,"firstMid",firstMid,"gaps",gaps.length,gaps.slice(0,20).join(" "),"odd",D.filter(x=>!(x[2]>=0&&x[2]<1000)||x[3].length!=3).length);
const noE=L.filter(r=>r[3]==="").map(r=>r[0].slice(0,10)),noM=L.filter(r=>r[1]===""&&r[0].slice(0,10)>firstMid).map(r=>r[0].slice(0,10));console.log("missing eve",noE.length,noE.slice(0,8).join(),"missing mid",noM.length,noM.slice(0,8).join());
const w=new Array(1000).fill(0);let k=0;const at=[7,30,100,365,730,1000,1826,3652,7305,10000,14610,20000,D.length];const out=[];
for(const x of D){w[x[2]]++;k++;if(at.includes(k)){const net=w.map(v=>v*500-k);const ahead=net.filter(v=>v>0).length;const s=net.slice().sort((a,b)=>a-b);out.push([k,x[0],ahead,s[0],s[500],s[999],w.filter(v=>v==0).length])}}
console.log("draws date ahead worst median best neverhit");out.forEach(o=>console.log(o.join("\t")));
const n=D.length;const ord=[...w.keys()].sort((a,b)=>w[b]-w[a]);console.log("best",ord.slice(0,8).map(i=>[String(i).padStart(3,0),w[i],w[i]*500-n]).join(" | "),"worst",ord.slice(-5).map(i=>[i,w[i]]).join("|"));
const chi=w.reduce((s,v)=>s+(v-n/1000)**2/(n/1000),0);console.log("chi2 (999 df)",chi.toFixed(1));
// last date at which any number was ahead
const c=new Array(1000).fill(0);let last=null,lastWho=null;D.forEach((x,i)=>{c[x[2]]++;const m=c[x[2]]*500-(i+1);});
c.fill(0);let mx=0;const hist=[];D.forEach((x,i)=>{c[x[2]]++;let any=0;if(i%50==0||i>n-3){for(const v of c)if(v*500>i+1)any++;hist.push([i+1,x[0],any])}});
const la=hist.filter(h=>h[2]>0).pop();console.log("last ahead check",la);
// split half
const h=n>>1,a=new Array(1000).fill(0),b=new Array(1000).fill(0);D.forEach((x,i)=>{(i<h?a:b)[x[2]]++});
const m=v=>v.reduce((p,q)=>p+q)/v.length;const ma=m(a),mb=m(b);let sab=0,sa=0,sb=0;for(let i=0;i<1000;i++){sab+=(a[i]-ma)*(b[i]-mb);sa+=(a[i]-ma)**2;sb+=(b[i]-mb)**2}
const o2=[...a.keys()].sort((p,q)=>a[q]-a[p]);console.log("split r",(sab/Math.sqrt(sa*sb)).toFixed(3),"top100 1st",m(o2.slice(0,100).map(i=>a[i])),"2nd",m(o2.slice(0,100).map(i=>b[i])),"mean",ma,mb,"bottom100 2nd",m(o2.slice(-100).map(i=>b[i])),"split date",D[h][0]);
// exact last time any number was ahead; count ahead at every year end; first-year leaders later
{const c=new Array(1000).fill(0);const need=k=>Math.floor(k/500)+1;let ahead=0,cnt=new Array(200).fill(0);cnt[0]=1000;let last=null,yr={};let k=0;
for(const x of D){k++;const v=c[x[2]]++;cnt[v]--;cnt[v+1]++;const nd=need(k);let a=0;for(let j=nd;j<200;j++)a+=cnt[j];/* ahead: v*500>k */if(k%500==0){a=0;for(let j=k/500+1;j<200;j++)a+=cnt[j]}
 if(a>0)last=[k,x[0],a,c.map((q,i)=>[i,q]).filter(q=>q[1]*500>k).map(q=>q[0]).join()];yr[x[0].slice(0,4)]=[a,k]}
console.log("last ahead",last);console.log(Object.entries(yr).map(([y,v])=>y+":"+v[0]+"("+v[1]+")").join(" "));
// first 365 draws ahead group -> next
const f=new Array(1000).fill(0),g=new Array(1000).fill(0);D.forEach((x,i)=>{if(i<365)f[x[2]]++;else if(i<730)g[x[2]]++});const A=[...f.keys()].filter(i=>f[i]*500>365),B=[...f.keys()].filter(i=>f[i]*500<=365);
console.log("yr1 winners",A.length,"avg wins next yr",A.reduce((s,i)=>s+g[i],0)/A.length,"ahead next",A.filter(i=>g[i]*500>365).length/A.length,"others ahead",B.filter(i=>g[i]*500>365).length/B.length,"max yr1",Math.max(...f),[...f.keys()].filter(i=>f[i]==Math.max(...f)));
console.log("fair odds expectation P(ahead) n=365",1-0.999**365,"total staked by all",n*1000,"paid",n*500);}
