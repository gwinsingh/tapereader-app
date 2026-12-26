// Every base breakout in US common stocks and ADRs, Dec 2015 to Dec 2026, from the local archive (Alpaca daily bars, delisted companies included).
//   node breakouts.js scan   -> %TEMP%/oneil/signals.json and control.json (one row per purchase, with the result of each stop and exit); too big for the repo
// Rules are in RULES below and were fixed before the results were seen. Prices are raw in the archive; splits: archive list, then Yahoo for unexplained jumps.
const fs=require("fs"),path=require("path"),zlib=require("zlib"),{execFileSync}=require("child_process");
const B="D:/workspace/historical-data/alpaca/",OUT=path.join(__dirname,"data");
const names=JSON.parse(fs.readFileSync(B+"meta/names.json")),etf=new Set(JSON.parse(fs.readFileSync(B+"meta/etf.json")).symbols);
const files=[];for(let y=2015;y<=2026;y++)for(const f of fs.readdirSync(B+"1d/"+y).sort())if(f.endsWith(".csv.gz"))files.push([f.slice(0,10),B+"1d/"+y+"/"+f]);
const days=files.map(f=>f[0]),D=days.length;
const stock=s=>{const e=names[s];if(!e)return /^[A-Z]{1,4}$/.test(s)&&!etf.has(s)&&false;return e.some(x=>x.type==="CS"||x.type==="ADRC");};
const RULES={price:10,dollar:20e6,vol:1.4,chase:1.05,prior:1.3,horizon:120,target:0.20,stops:[3,5,8,10,15,20,99],cost:0.002};
function read(f,cb){const t=zlib.gunzipSync(fs.readFileSync(f)).toString("latin1");let i=t.indexOf("\n")+1;while(i<t.length){let j=t.indexOf("\n",i);if(j<0)j=t.length;const v=t.slice(i,j).split(",");if(v.length>5)cb(v[0],+v[1],+v[2],+v[3],+v[4],+v[5]);i=j+1;}}
function eligible(){const c=path.join(OUT,"universe.json");if(fs.existsSync(c))return JSON.parse(fs.readFileSync(c));const m={};for(let k=0;k<D;k+=10)read(files[k][1],(s,o,h,l,cl,v)=>{if(cl*v>=RULES.dollar&&stock(s))m[s]=(m[s]||0)+1;});const u=Object.keys(m).filter(s=>m[s]>=2).sort();fs.writeFileSync(c,JSON.stringify(u));return u;}
const ycache=path.join(OUT,"ysplits.json"),ys=fs.existsSync(ycache)?JSON.parse(fs.readFileSync(ycache)):{};
function yahooSplits(s){if(ys[s])return ys[s];let r=[];try{const j=JSON.parse(execFileSync("curl",["-s","--compressed","--max-time","8","-A","Mozilla/5.0",`https://query1.finance.yahoo.com/v8/finance/chart/${s}?period1=1448900000&period2=1798400000&interval=3mo&events=split`],{encoding:"utf8"}));const e=j.chart.result[0].events;if(e&&e.splits)r=Object.values(e.splits).map(x=>({ex_date:new Date(x.date*1000).toISOString().slice(0,10),old_rate:x.denominator,new_rate:x.numerator}));}catch(e){r=null;}ys[s]=r||[];fs.writeFileSync(ycache,JSON.stringify(ys));return ys[s];}
const max=(a,i,j)=>{let m=-1,k=i;for(;i<=j;i++)if(a[i]>m){m=a[i];k=i;}return k;},min=(a,i,j)=>{let m=1e12,k=i;for(;i<=j;i++)if(a[i]<m){m=a[i];k=i;}return k;};
function trade(o,h,l,c,i,n,stop,mode,entry){ // bought at c[i] or at entry; returns [result, bars, how]
 const e=entry||c[i],s=e*(1-stop/100),t=e*(1+RULES.target);let strong=false;const end=Math.min(n-1,i+RULES.horizon);
 for(let k=i+1;k<=end;k++){ if(l[k]<=s)return [Math.min(o[k],s)/e-1,k-i,"stop"];
  if(mode==="target"&&h[k]>=t)return [Math.max(o[k],t)/e-1,k-i,"goal"];
  if(mode==="eight"&&!strong&&h[k]>=t){if(k-i>15)return [Math.max(o[k],t)/e-1,k-i,"goal"];strong=true;}
  if(mode==="eight"&&strong&&k-i>=40)return [c[k]/e-1,k-i,"eight"];
  if(mode==="trail"&&k>=50){let q=0;for(let z=k-49;z<=k;z++)q+=c[z];if(c[k]<q/50)return [c[k]/e-1,k-i,"line"];}}
 return [c[end]/e-1,end-i,"time"];}
function scan(){const u=eligible(),S=4,sig=[],ctl=[],mon=[];for(let k=0;k<D;k++)if(k===D-1||days[k].slice(0,7)!==days[k+1].slice(0,7))mon.push(k);
 const mr=u.map(()=>null);let unresolved=0,fixed=0,asked=0;
 for(let sh=0;sh<S;sh++){const ids=new Map();u.forEach((s,i)=>{if(i%S===sh)ids.set(s,ids.size)});const N=ids.size,A=[0,1,2,3,4].map(()=>new Float32Array(N*D));
  const cf=k=>path.join(require("os").tmpdir(),"oneil-shard-"+sh+"-"+k+".f32");if(fs.existsSync(cf(4))&&fs.statSync(cf(4)).size===N*D*4)A.forEach((a,k)=>{const b=fs.readFileSync(cf(k));new Uint8Array(a.buffer).set(b);});else{files.forEach((f,d)=>read(f[1],(s,o,h,l,c,v)=>{const q=ids.get(s);if(q===undefined)return;const p=q*D+d;A[0][p]=o;A[1][p]=h;A[2][p]=l;A[3][p]=c;A[4][p]=v;}));A.forEach((a,k)=>fs.writeFileSync(cf(k),Buffer.from(a.buffer)));}
  console.log("shard",sh,"symbols",N,new Date().toISOString());
  for(const [s,q] of ids){ // compact series; a hole of more than 15 sessions starts a new company
   let segs=[],cur=[];for(let d=0;d<D;d++)if(A[3][q*D+d]>0){if(cur.length&&d-cur[cur.length-1]>15){segs.push(cur);cur=[];}cur.push(d);}segs.push(cur);
   const sp=(()=>{const f=B+"splits/"+s+".json";return fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):null;})();
   for(const g of segs){const n=g.length;if(n<220)continue;const [o,h,l,c,v]=[0,1,2,3,4].map(k=>Float64Array.from(g,d=>A[k][q*D+d]));
    let list=sp;const jump=[];for(let i=1;i<n;i++){const r=o[i]/c[i-1];if(r<0.7||r>1.45)jump.push(i);}
    const near=jump.filter(i=>{const r=o[i]/c[i-1];return [2,3,4,5,6,8,10,15,20,25,30,40,50,1.5,1/2,1/3,1/4,1/5,1/6,1/7,1/8,1/10,1/12,1/15,1/20,1/25,1/30,1/40,1/50].some(k=>Math.abs(r*k-1)<0.08)&&Math.abs(c[i]/o[i]-1)<0.2;});if(!list){asked+=near.length?1:0;list=near.length?yahooSplits(s):[];}
    for(const x of list){const r=x.new_rate/x.old_rate;if(!(r>0)||r===1)continue;let e=g.findIndex(d=>days[d]>=x.ex_date);if(e<=0)continue;for(let i=0;i<e;i++){o[i]/=r;h[i]/=r;l[i]/=r;c[i]/=r;v[i]*=r;}fixed++;}
    // a jump that is still there and sits on a split ratio, with no list for it: treat as a split
    for(let i=1;i<n;i++){const r=o[i]/c[i-1];if(r<0.7||r>1.45){for(const k of [2,3,4,5,10,20,1.5,1/2,1/3,1/4,1/5,1/8,1/10,1/15,1/20,1/25,1/30])if(!list.length&&Math.abs(r*k-1)<0.025&&Math.abs(c[i]/o[i]-1)<0.08){for(let z=0;z<i;z++){o[z]/=k;h[z]/=k;l[z]/=k;c[z]/=k;v[z]*=k;}unresolved++;break;}}}
    // strength: IBD-like weighted return (last quarter twice), month ends
    const R=new Float32Array(mon.length);mon.forEach((md,m)=>{let i=-1,lo=0,hi=n-1;while(lo<=hi){const z=lo+hi>>1;if(g[z]<=md){i=z;lo=z+1;}else hi=z-1;}if(i<200||md-g[i]>5)return;const w=[63,126,189,252].map(k=>c[i]/c[Math.max(0,i-k)]);R[m]=2*w[0]+w[1]+w[2]+w[3];});
    const id=u.indexOf(s);if(!mr[id])mr[id]=R;else for(let m=0;m<R.length;m++)if(R[m])mr[id][m]=R[m];
    let av=0,dv=0;for(let i=0;i<50;i++){av+=v[i];dv+=v[i]*c[i];}let busyB=-1,busyC=-1,busyT=-1,busyU=-1;
    for(let i=50;i<n;i++){const a=av/50,dd=dv/50;av+=v[i]-v[i-50];dv+=v[i]*c[i]-v[i-50]*c[i-50];if(i<205)continue;
     const raw=A[3][q*D+g[i]];if(raw<RULES.price||dd<RULES.dollar)continue;
     const row=(kind,P,extra)=>{const x=Object.assign({k:kind,s,d:days[g[i]],i:g[i],P:+(P/c[i]*raw).toFixed(3),c:+raw.toFixed(2),x:+(c[i]/P-1).toFixed(4),vx:+(v[i]/a).toFixed(2),dd:Math.round(dd/1e6)},extra);
      if(i+20>=n&&g[n-1]===D-1)x.fresh=1; x.r={};for(const st of RULES.stops)x.r[st]=trade(o,h,l,c,i,n,st,"target").map((z,k)=>k?z:+z.toFixed(4));x.e8=trade(o,h,l,c,i,n,8,"eight").map((z,k)=>k?z:+z.toFixed(4));x.tr=trade(o,h,l,c,i,n,8,"trail").map((z,k)=>k?z:+z.toFixed(4));
      const p=[];for(let k=1;k<=60&&i+k<n;k++)p.push(+((c[i+k]/c[i]-1)*100).toFixed(1));x.f=p.length>=60?p[59]:null;
      let lo=1e9,hi=0;for(let k=i+1;k<=Math.min(n-1,i+60);k++){lo=Math.min(lo,l[k]);hi=Math.max(hi,h[k]);}x.mae=+((lo/c[i]-1)*100).toFixed(1);x.mfe=+((hi/c[i]-1)*100).toFixed(1);
      if(kind==="cup"){x.path=p;const st=x.L[0];x.pre=[];for(let k=Math.max(0,st-10);k<=i;k++)x.pre.push(+((c[k]/P-1)*100).toFixed(1));delete x.L;}
      return x;};
     // 1. any base: pivot = highest high of the last 200 sessions, at least 25 sessions old; 10 to 35% deep; 30% above the low of the 130 sessions before it
     if(i>busyB){const p=max(h,i-200,i-1);if(i-p>=25&&c[i]>h[p]&&c[i]<=h[p]*RULES.chase&&c[i-1]<=h[p]){const lo=min(l,p,i-1),dp=1-l[lo]/h[p],pl=min(l,Math.max(0,p-130),p);if(dp>=0.10&&dp<=0.35&&h[p]>=l[pl]*RULES.prior){const x=row("base",h[p],{len:i-p,dep:+dp.toFixed(3)});sig.push(x);busyB=i+(v[i]>=RULES.vol*a?x.r[8][1]:0);}}}
     // 2. cup with handle: left rim 35 to 325 sessions ago, 12 to 33% deep; right rim (= pivot) 5 to 30 sessions ago, within 10% of the left rim;
     //    handle falls 3 to 15%, stays in the upper half of the cup; the low is at least 10 sessions from both rims; 30% rise before the left rim
     if(i>busyC){let ok=false;const r0=max(h,i-30,i-1),P0=h[r0];const go=i-r0>=5&&c[i]>P0&&c[i]<=P0*RULES.chase&&c[i-1]<=P0&&(()=>{const z=1-l[min(l,r0,i-1)]/P0;return z>=0.03&&z<=0.15;})();if(go)for(let L=Math.max(0,i-325);!ok&&L<=i-35;L=L+1){ if(h[L]<P0/1.02||h[L]>P0/0.9)continue; if(h[L]<c[i]*0.93)continue; const L2=max(h,L,i-35);if(L2!==L)continue; const bt=min(l,L,i-1),dp=1-l[bt]/h[L];if(dp<0.12||dp>0.33||bt-L<10)continue; const r=max(h,bt,i-1);if(i-r<5||i-r>30||r-bt<10)continue;const P=h[r];if(P>h[L]*1.02||P<h[L]*0.90)continue;if(!(c[i]>P&&c[i]<=P*RULES.chase&&c[i-1]<=P))continue;
       const hl=min(l,r,i-1),hd=1-l[hl]/P;if(hd<0.03||hd>0.15||l[hl]<(h[L]+l[bt])/2)continue;const pl=min(l,Math.max(0,L-130),L);if(h[L]<l[pl]*RULES.prior)continue;
       ok=true;const x=row("cup",P,{len:i-L,dep:+dp.toFixed(3),hd:+hd.toFixed(3),hn:i-r,L:[L]});sig.push(x);busyC=i+(v[i]>=RULES.vol*a?x.r[8][1]:0);}}
     // 2b. the same two shapes bought by an order at the pivot during the day (volume not known); if the day closes under the stop it is out at the close
     const touch=(kind,P)=>{const e=Math.max(o[i],P);if(e>P*RULES.chase)return;const z={k:kind,s,d:days[g[i]],i:g[i],r:{}};if(i+20>=n&&g[n-1]===D-1)z.fresh=1;z.r[8]=c[i]<=e*0.92?[c[i]/e-1,0,"stop"]:trade(o,h,l,c,i,n,8,"target",e);z.r[8][0]=+z.r[8][0].toFixed(4);sig.push(z);return z.r[8][1];};
     if(i>busyT){const p=max(h,i-200,i-1);if(i-p>=25&&h[i]>h[p]){const lo=min(l,p,i-1),dp=1-l[lo]/h[p],pl=min(l,Math.max(0,p-130),p);if(dp>=0.10&&dp<=0.35&&h[p]>=l[pl]*RULES.prior){const q=touch("baseT",h[p]);if(q!=null)busyT=i+q;}}}
     if(i>busyU){const r0=max(h,i-30,i-1),P0=h[r0];if(i-r0>=5&&h[i]>P0){const hl=min(l,r0,i-1),hd=1-l[hl]/P0;if(hd>=0.03&&hd<=0.15){let ok=false;for(let L=Math.max(0,i-325);!ok&&L<=i-35;L++){if(h[L]<P0/1.02||h[L]>P0/0.9)continue;const L2=max(h,L,i-35);if(L2!==L)continue;const bt=min(l,L,i-1),dp=1-l[bt]/h[L];if(dp<0.12||dp>0.33||bt-L<10)continue;const r=max(h,bt,i-1);if(r!==r0||r-bt<10||l[hl]<(h[L]+l[bt])/2)continue;const pl=min(l,Math.max(0,L-130),L);if(h[L]<l[pl]*RULES.prior)continue;ok=true;}if(ok){const q=touch("cupT",P0);if(q!=null)busyU=i+q;}}}}
     // 3. control: any day of the same kind of share (every 97th stock-day), no pattern asked
     if((i*31+id*17)%97===0)ctl.push(row("any",c[i],{}));
    }}}
 }
 // strength rank 1-99 at the month end before the signal
 const rank=mon.map((_,m)=>{const a=[];mr.forEach(R=>{if(R&&R[m]>0)a.push(R[m]);});return Float32Array.from(a).sort();});
 const rs=x=>{let m=-1;while(m+1<mon.length&&mon[m+1]<x.i)m++;const R=mr[u.indexOf(x.s)];if(m<0||!R||!R[m])return null;const a=rank[m];let lo=0,hi=a.length;while(lo<hi){const z=lo+hi>>1;if(a[z]<R[m])lo=z+1;else hi=z;}return Math.min(99,Math.max(1,Math.round(100*lo/a.length)));};
 for(const x of sig)if(!/T$/.test(x.k))x.rs=rs(x);for(const x of ctl)x.rs=rs(x);
 fs.writeFileSync(ycache,JSON.stringify(ys));const BIG=path.join(require("os").tmpdir(),"oneil");fs.mkdirSync(BIG,{recursive:true});fs.writeFileSync(path.join(BIG,"signals.json"),"["+sig.map(x=>JSON.stringify(x)).join(",\n")+"]");fs.writeFileSync(path.join(BIG,"control.json"),"["+ctl.map(x=>JSON.stringify(x)).join(",\n")+"]");
 console.log("days",D,days[0],days[D-1],"universe",u.length,"signals",sig.length,"control",ctl.length,"split adjustments",fixed,"guessed",unresolved,"asked Yahoo",asked);}
if(process.argv[2]==="scan")scan();
module.exports={RULES};
