// Independent second version of the ladder test, written by the reviewer (26 Dec 2026) without reusing pyramid.js's trade loop.
//   node review.js <dir with d1/, yh.json, gspc.json, base.json>
// Same data and signal. New: adds allowed on the entry day, a front-loaded ladder, adds on a pullback, a stop 1R under the last add, a fixed-time exit,
// only strong markets, only strong shares, the adds judged as trades of their own, exposure, errors clustered by month.
const fs=require("fs"),J=process.argv[2],DIR=J+"/d1",ARCH="D:/workspace/historical-data/alpaca",C0=0.001;
const days=JSON.parse(fs.readFileSync(DIR+"/days.json")),N=days.length,YH=JSON.parse(fs.readFileSync(J+"/yh.json"));
const base=JSON.parse(fs.readFileSync(J+"/base.json")).trades,B=new Map(base.map(t=>[t[0]+" "+t[1],t]));
const mk={};{const r=JSON.parse(fs.readFileSync(J+"/gspc.json")).chart.result[0],q=r.indicators.quote[0].close,w=[];r.timestamp.forEach((t,i)=>{if(q[i]==null)return;w.push(q[i]);const n=w.length,s=m=>w.slice(-m).reduce((a,b)=>a+b,0)/m;if(n>220&&t>1.45e9){const a=s(200),b=s(50);mk[new Date(t*1000).toISOString().slice(0,10)]=q[i]>a?(q[i]>b&&b>a?2:1):0}})}
// --strict 1: on the entry day a share bought at the open is stopped when its low touches the stop, whatever the close. 2: every share is.
const SI=process.argv.indexOf("--strict"),STRICT=SI>0?+process.argv[SI+1]:0;
// 3: gaps, and the others where minute bars show it (entryday.js). 4: as 3, and where there are no minute bars every share that had opened above the stop.
const ED=fs.existsSync(__dirname+"/entryday.json")?JSON.parse(fs.readFileSync(__dirname+"/entryday.json")):{};
const RAT=[2,3,4,5,6,7,8,10,15,20,25,30,40,50,1.5];
function adj(sym,o,c){let ev=[];const p=`${ARCH}/splits/${sym}.json`;if(fs.existsSync(p))try{ev=JSON.parse(fs.readFileSync(p)).filter(x=>x.new_rate&&x.old_rate).map(x=>[x.ex_date,x.new_rate/x.old_rate])}catch(e){}
 const near=(d,L)=>L.some(x=>Math.abs(Date.parse(x[0])-Date.parse(d))<5*864e5);(YH[sym]||[]).forEach(e=>{if(!near(e[0],ev))ev.push(e)});const kn=ev.slice();let last=-1;
 for(let i=0;i<N;i++){if(!c[i])continue;if(last>=0&&i-last<30&&YH[sym]===null){const r=c[last]/o[i];if((r>1.45||r<0.6)&&!near(days[i],kn)){const R=r>1?r:1/r,k=RAT.find(x=>Math.abs(R/x-1)<0.035);if(k>=2&&Math.abs(R/k-1)<0.025)ev.push([days[i],r>1?k:1/k])}}last=i}
 const f=new Float64Array(N).fill(1);for(const[d,r]of ev)for(let i=0;i<N&&days[i]<d;i++)f[i]*=r;return f}
// one plan: returns {r, lots:[[price,units,day]], x, day out, exposure}
function sim(b,i0,e,R,P){const{o,h,l,c,ix,n}=b;let stop=e-R,hc=0,x=null,k,lots=[[e,P.first,i0]],nx=0,pull=0,lastTop=0,expo=0,pk=-9,have=()=>lots.reduce((s,q)=>s+q[1],0);const sm=k=>{let s=0;for(let j=k-49;j<=k;j++)s+=c[j];return s/50};
 for(k=i0;k<n;k++){if(k>i0){if(ix[k]-ix[k-1]>5){x=c[k-1];k--;break}if(o[k]<=stop){x=o[k];break}if(l[k]<=stop){x=stop;break}}
  else if(l[k]<=stop&&(c[k]<=stop||STRICT===2||(STRICT===1&&P.gap)||(STRICT===3&&(P.gap||ED[P.key]===1))||(STRICT===4&&(P.gap||(ED[P.key]===undefined?P.und:ED[P.key]===1))))){x=stop;break}
  if(k>i0||P.same){ // rungs
   while(P.adds&&nx<P.adds.length&&h[k]>=e+P.adds[nx][0]*R){const p=Math.max(k>i0?o[k]:0,e+P.adds[nx][0]*R);lots.push([p,P.adds[nx][1],k]);nx++;if(P.under)stop=Math.max(stop,p-R)}
   if(P.pull&&lots.length===1&&k>i0){if(pull&&h[k]>h[k-1]){lots.push([Math.max(o[k],h[k-1]),P.pull,k])}else if(hc>=e+0.5*R&&l[k]<=hc-0.5*R)pull=1}}
  hc=Math.max(hc,c[k]);expo+=have();pk=Math.max(pk,lots.reduce((s,q)=>s+(c[k]-q[0])*q[1],0)/R/5);
  if(P.exit==="ma"){if(c[k]<sm(k)&&c[k]>stop){x=c[k];break}}else if(P.exit==="time"){if(k-i0>=60){x=c[k];break}}else stop=Math.max(stop,hc-P.trail*R);
  if(k-i0>=252||k===n-1){x=c[k];break}}
 k=Math.min(k,n-1);const lr=lots.map(q=>((x-q[0])-C0*(x+q[0]))/R);return{lots,r:lots.reduce((s,q,i)=>s+lr[i]*q[1]/5,0),lr,k,expo:expo/5,x,pk}}
const LAD=[[.5,1],[1,1],[1.5,1],[2,1]],W={};
for(const[en,ex]of Object.entries({trail15:{trail:1.5},trail25:{trail:2.5},ma50:{exit:"ma"},time60:{exit:"time"}})){
 W[en]={all:{first:5},lad:{first:1,adds:LAD},sameday:{first:1,adds:LAD,same:1},front:{first:2.5,adds:[[.5,1.25],[1,1.25]]},halfadd1:{first:2.5,adds:[[1,2.5]]},under:{first:1,adds:LAD,under:1},pull:{first:2.5,pull:2.5}};for(const p in W[en])Object.assign(W[en][p],ex)}
const AMB=[],T=[],skip={thin:0,jump:0,entryday:0};
for(const bf of fs.readdirSync(DIR).filter(f=>/^b\d+\.bin$/.test(f))){const S=JSON.parse(fs.readFileSync(DIR+"/"+bf.replace(".bin",".json"))),bb=fs.readFileSync(DIR+"/"+bf),A=new Float32Array(bb.buffer,bb.byteOffset,bb.length/4);
 S.forEach((sym,si)=>{const g=(d,k)=>A[(si*N+d)*5+k],O=new Float64Array(N),CC=new Float64Array(N),ix=[];for(let d=0;d<N;d++){O[d]=g(d,0);CC[d]=g(d,3);if(CC[d]>0)ix.push(d)}const n=ix.length;if(n<254)return;const f=adj(sym,O,CC),a=k=>Float64Array.from(ix,d=>g(d,k)/f[d]),o=a(0),h=a(1),l=a(2),c=a(3),raw=Float64Array.from(ix,d=>CC[d]),dv=Float64Array.from(ix,d=>CC[d]*g(d,4)),b={o,h,l,c,ix,n};
  const tr=i=>i?Math.max(h[i]-l[i],Math.abs(h[i]-c[i-1]),Math.abs(l[i]-c[i-1])):h[i]-l[i];let busy=0;
  for(let i=253;i<n;i++){if(i<=busy||raw[i-1]<10||ix[i]-ix[i-252]>260)continue;let mh=0,mi=0;for(let k=i-252;k<i;k++)if(h[k]>=mh){mh=h[k];mi=k}if(h[i]<=mh||i-mi<60)continue;let v=0,at=0;for(let k=i-20;k<i;k++){v+=dv[k];at+=tr(k)}if(v/20<2e7)continue;
   const e=Math.max(o[i],mh*1.0001),R=2*at/20;if(!(R>0)||R/e<0.005){skip.thin++;continue}if(e/mh>1.5){skip.jump++;continue}
   const res={},xd={};for(const en in W)for(const p in W[en]){const P=W[en][p];P.gap=o[i]>=e;P.key=sym+" "+days[ix[i]];P.und=o[i]>e-R}for(const en in W){res[en]={};for(const p in W[en])res[en][p]=sim(b,i,e,R,W[en][p]);xd[en]=days[ix[res[en].all.k]];res[en].lad.ld=res[en].lad.lots.map(q=>days[ix[q[2]]])}busy=res.trail15.all.k;const key=sym+" "+days[ix[i]];if(l[i]<=e-R&&c[i]>e-R){skip.entryday++;if(o[i]>=e)skip.gap=(skip.gap||0)+1;const q=raw[i]/c[i];AMB.push({key,gap:o[i]>=e,o:o[i],stop:e-R,eRaw:e*q,stopRaw:(e-R)*q,hRaw:h[i]*q})}
   if(!B.has(key)&&n<300)continue;T.push({key,m:days[ix[i]].slice(0,7),mk:mk[days[ix[i]-1]],rs:c[i-1]/c[i-127]-1,res,xd})}})}
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;const cl=(t,f)=>{const v=t.map(f),m=mean(v),g={};t.forEach((x,i)=>g[x.m]=(g[x.m]||0)+v[i]-m);return[m,Math.sqrt(Object.values(g).reduce((s,x)=>s+x*x,0))/t.length]};
const F=x=>(x>=0?"+":"")+x.toFixed(3);
function show(name,t){console.log(`\n## ${name}: ${t.length} trades`);for(const en in W){for(const p in W[en]){const L=t.map(x=>x.res[en][p]),r=L.map(x=>x.r),lo=r.filter(x=>x<=0),al=t.map(x=>x.res[en].all.r),k=mean(lo)/mean(al.filter(x=>x<=0)),[m,se]=cl(t,x=>x.res[en][p].r),[dm,ds]=cl(t,x=>k*x.res[en].all.r-x.res[en][p].r);
  const g=L.filter((x,i)=>t[i].res[en].all.pk>=1);const srt=[...r].sort((a,b)=>a-b);const adds=L.flatMap(x=>x.lr.slice(1));
  console.log(en.padEnd(8),p.padEnd(9),F(m),"±"+se.toFixed(3),"win",(100*r.filter(x=>x>0).length/r.length).toFixed(1),"avgL",mean(lo).toFixed(2),"p1",srt[Math.floor(srt.length/100)].toFixed(2),"lost after +1R",(100*g.filter(x=>x.r<=0).length/g.length).toFixed(0)+"%","expo",mean(L.map(x=>x.expo)).toFixed(1),"| lump at same avg loss",F(k*mean(al)),"lead",F(dm),"±"+ds.toFixed(3),adds.length?"| each add "+F(mean(adds))+" win "+(100*adds.filter(x=>x>0).length/adds.length).toFixed(0)+"% n"+adds.length:"")}}}
console.log("trades",T.length,"in base",base.length,"missing",base.filter(t=>!T.some(x=>x.key===t[0]+" "+t[1])).length,JSON.stringify(skip));
let d1=0,d2=0;const T0=T.filter(t=>B.has(t.key));T0.forEach(t=>{const b=B.get(t.key);d1=Math.max(d1,Math.abs(b[3]-t.res.trail15.all.r));d2=Math.max(d2,Math.abs(b[4]-t.res.trail15.lad.r))});console.log("largest difference from pyramid.js, all / ladder:",d1.toFixed(4),d2.toFixed(4));
show("All trades",T0);show("Index above rising averages (close > 50-day > 200-day)",T0.filter(t=>t.mk===2));show("Index below its 200-day average",T0.filter(t=>t.mk===0));
const s=T0.map(t=>t.rs).sort((a,b)=>a-b),q=s[Math.floor(s.length*.8)];show("Strongest fifth by 6-month rise, over "+(100*q).toFixed(0)+"%",T0.filter(t=>t.rs>q));show("Strongest fifth in a rising index",T0.filter(t=>t.rs>q&&t.mk===2));
// ---- three further checks ----
{const spx={};let lastq=null;const r=JSON.parse(fs.readFileSync(J+"/gspc.json")).chart.result[0];r.timestamp.forEach((t,i)=>{const q=r.indicators.quote[0].close[i];if(q!=null)lastq=q;spx[new Date(t*1000).toISOString().slice(0,10)]=lastq});
 {let v=null;const miss=[];days.forEach(d=>{if(spx[d]==null){spx[d]=v;miss.push(d)}else v=spx[d]});console.log("\nindex closes filled from the day before:",miss.join(" "))}
 console.log("\n## Ladders that were themselves 1R (of the full position) ahead at a close");for(const en in W){const g=T0.filter(t=>t.res[en].lad.pk>=1);console.log(en,g.length,"ended as losses",(100*g.filter(t=>t.res[en].lad.r<=0).length/g.length).toFixed(1)+"%","| lump sum, same trades",(100*g.filter(t=>t.res[en].all.r<=0).length/g.length).toFixed(1)+"%")}
 console.log("\n## Does more room pay? difference against the main exit, all at once, errors by month");for(const en in W){const[m,s]=cl(T0,t=>t.res[en].all.r-t.res.trail15.all.r);console.log(en,F(m),"±"+s.toFixed(3))}
 // The trade is bought during the day, so the index is measured two ways: from the close before the entry (kind to the index) and from the close of the entry day (harsh to it). Price only, no dividends on either side.
 for(const from of[-1,0]){console.log("\n## The index over the same days, in R of the trade, from the close of "+(from?"the day before":"the entry day"));for(const en in W)for(const pl of["all","lad"]){const f=t=>{const b=B.get(t.key),i=days.indexOf(b[1]);if(pl==="lad"){let v=0;t.res[en].lad.ld.forEach(d=>{const a=spx[days[days.indexOf(d)+from]],z=spx[t.xd[en]];v+=(z/a-1)/b[9]/5});return v}return(spx[t.xd[en]]/spx[days[i+from]]-1)/b[9]};const[m]=cl(T0,f),[dm,ds]=cl(T0,t=>t.res[en][pl].r-f(t));console.log(en,pl,"trade",F(cl(T0,t=>t.res[en][pl].r)[0]),"index",F(m),"difference",F(dm),"±"+ds.toFixed(3))}}
 const typ={};try{const p=JSON.parse(fs.readFileSync(ARCH+"/meta/polygon-tickers.json"));const L=p.records;const m=Array.isArray(L)?new Map(L.map(x=>[x.sym,x.type])):new Map(Object.entries(L).map(([k,v])=>[k,v.type||v]));T0.forEach(t=>{const y=m.get(t.key.split(" ")[0])||"?";typ[y]=(typ[y]||0)+1})}catch(e){console.log(String(e))}console.log("\n## security types",JSON.stringify(typ).slice(0,600))}

fs.writeFileSync(J+"/amb.json",JSON.stringify(AMB));
