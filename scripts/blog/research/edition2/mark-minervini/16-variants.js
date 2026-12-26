// Step 16 (reviewer): the pattern read more loosely, repeated purchases left out, higher costs, wider and tighter stops. Own walk of the bars.
const fs=require("fs"),L=require("./lib.js"),{days,I}=L;
const T0=JSON.parse(fs.readFileSync(L.D+"/trades.json"));T0.sort((a,b)=>a.k-b.k||a.i-b.i);
const con=t=>t.n>=2&&t.ratio<=0.5&&t.dry<1;const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
let sd=77;const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};
// full base recomputed per trade
let last=-1,q,m50;const X=[];
for(const t of T0){if(t.k!==last){q=L.load(t.k);m50=L.sma(q.c,50);last=t.k;}
 const b=L.base(q,t.i-1);t.pivotDay=b.P[b.P.length-1][0];t.pivot=b.pivot;t.P=b.P;
 // own walk
 t.w=(sl,stopPct,be,g,fr,maxd=252,forg=false)=>null;X.push(t);}
function walk(q,m50,t,{sl=0.001,stop=0.05,be=0,g=2,fr=0,p=t.p}){const R=stop*p;let S=p-R,left=1,res=0,armed=false;const out=(px)=>(px*(1-sl)-p)/R;
 for(let i=t.i;i<Math.min(q.n,t.i+252);i++){const f=i===t.i;if(armed)S=Math.max(S,p);if(!f&&q.o[i]<=S)return res+left*out(q.o[i]);if(q.l[i]<=S)return res+left*out(S);
  if(fr&&left===1&&q.h[i]>=p+g*R){const px=!f&&q.o[i]>p+g*R?q.o[i]:p+g*R;res+=fr*out(px);left-=fr;if(left<1e-9)return res;}
  if(be&&q.h[i]>=p+be*R)armed=true;if(q.c[i]<m50[i]&&i+1<q.n)return res+left*out(q.o[i+1]);}
 const i=Math.min(q.n,t.i+252)-1;return res+left*out(q.c[i]);}
const V={hold:{},half2:{g:2,fr:.5},all2:{g:2,fr:1},be1:{be:1},be3:{be:3},third3:{g:3,fr:1/3}};
const SC={base:{},"cost 0.3% each side":{sl:.003,pm:1.002},"stop 8%":{stop:.08},"stop 3%":{stop:.03}};
last=-1;for(const t of X){if(!(con(t)&&t.d<days.length-252))continue;if(t.k!==last){q=L.load(t.k);m50=L.sma(q.c,50);last=t.k;}t.r={};for(const s in SC)for(const v in V)t.r[s+v]=walk(q,m50,t,{...SC[s],p:t.p*(SC[s].pm||1),...V[v]});
 // duration of hold
 let S=t.p*.95,e=Math.min(q.n,t.i+252)-1;for(let i=t.i;i<=e;i++){if(q.l[i]<=S){e=i;break}if(q.c[i]<m50[i]){e=Math.min(q.n-1,i+1);break}}t.end=e;}
const E=X.filter(t=>t.r);const show=(n,A)=>{for(const s in SC){if(n!=="all"&&s!=="base")continue;console.log(n.padEnd(34),s.padEnd(20),A.length,Object.keys(V).map(v=>v+" "+mean(A.map(t=>t.r[s+v])).toFixed(3)).join(" | "));}};
show("all",E);
let u=[],le={},sp={};for(const t of E){const k=t.k+"_"+t.pivotDay;if(sp[k])continue;sp[k]=1;u.push(t);}show("one entry per pivot",u);
let nv=[];for(const t of E){if(le[t.k]!==undefined&&t.i<=le[t.k])continue;le[t.k]=t.end;nv.push(t);}show("no second buy while held",nv);
const top=E.slice().sort((a,b)=>b.r.basehold-a.r.basehold).slice(0,12);console.log(top.map(t=>I[t.k][0]+" "+days[t.d]+" "+t.r.basehold.toFixed(1)).join("; "));
const tot=E.reduce((a,t)=>a+t.r.basehold,0);console.log("total",tot,"top2",(top[0].r.basehold+top[1].r.basehold)/tot);
const w2=E.filter(t=>t!==top[0]&&t!==top[1]);show("without 2 best",w2);
const up=E.filter(t=>t.r.basehold);console.log("Lumentum trades:",E.filter(t=>/LITE|CIEN/.test(I[t.k][0])&&days[t.d]>"2025-04").map(t=>I[t.k][0]+" "+days[t.d]+" "+t.r.basehold.toFixed(1)).join("; "));
// pattern alternatives on 5/10 bracket
const U=X.filter(t=>t.d<=days.length-121);
const shrink=(t,r)=>t.P.length>=2&&t.P.every((p,i)=>!i||p[2]<=r*t.P[i-1][2]);
const st=(n,A)=>{const m={};A.forEach(t=>{const k=days[t.d].slice(0,7);(m[k]=m[k]||[]).push(t)});const K=Object.values(m),b=[];for(let z=0;z<400;z++){let s=0,c=0;for(let i=0;i<K.length;i++){const a=K[Math.floor(rnd()*K.length)];s+=a.reduce((x,t)=>x+t.R,0);c+=a.length}b.push(s/c)}b.sort((x,y)=>x-y);console.log(n.padEnd(60),A.length,(100*A.filter(t=>t.why==="target").length/A.length).toFixed(1)+"%",mean(A.map(t=>t.R)).toFixed(3),"["+b[10].toFixed(2)+", "+b[389].toFixed(2)+"]");};
st("all",U);st("published tightening",U.filter(con));
const one=(A)=>{const s={};return A.filter(t=>{const k=t.k+"_"+t.pivotDay;if(s[k])return 0;s[k]=1;return 1})};const U1=one(U);st("one per pivot: tight",U1.filter(con));st("one per pivot: other",U1.filter(t=>!con(t)));
for(const r of [.6,.7,.8]){st("last<= "+r+" of previous, dry",U.filter(t=>t.n>=2&&t.ratio<=r&&t.dry<1));st("   rest",U.filter(t=>!(t.n>=2&&t.ratio<=r&&t.dry<1)));}
const book=t=>shrink(t,.7)&&t.deep>=.1&&t.deep<=.35&&t.dep<=.1&&t.dry<1&&t.len>=15;st("each <=.7 of prev, first 10-35%, last<=10%, dry",U.filter(book));st("   rest",U.filter(t=>!book(t)));st("   same with 3+ pullbacks",U.filter(t=>book(t)&&t.n>=3));
const near=t=>book(t)&&t.dep<=.06&&t.rs>=80;st("   same, last<=6%, rank 80+",U.filter(near));
st("steady or widening only (2+ pb, ratio>.8)",U.filter(t=>t.n>=2&&t.ratio>.8));
// back
const h=E.map(t=>t.r.basehold).sort((a,b)=>b-a);console.log("exact min result half2 when 2R was reached etc: half2<=0 share",(E.filter(t=>t.r.basehalf2<=0).length/E.length).toFixed(3));
const sdv=a=>{const m=mean(a);return Math.sqrt(mean(a.map(x=>(x-m)**2)))};for(const v in V)console.log(v,"sd",sdv(E.map(t=>t.r["base"+v])).toFixed(2),"mean winner",mean(E.map(t=>t.r["base"+v]).filter(x=>x>0)).toFixed(2));
