// Reviewer. Usage: node review-check.js <panel.ndjson from panel.js>
// Independent: 500 most traded, bet against today's move; a) cross-check hit rate, b) enter next open instead of same close, c) null from shuffled pairing,
// d) monthly turnover of a 30/40/30 sort and of a decile sort on prior-month return.
const fs=require("fs"),rl=require("readline").createInterface({input:fs.createReadStream(process.argv[2])});
const RAT=[];for(const x of [1.5,2,3,4,5,6,7,8,10,15,20,25,30,40,50])RAT.push(x,1/x);
let days=[],prev=null,H={},pick=null,A=[],N=0,K=0,Ko=0,months={},lastM=null,cum={},short=0,below=0,below2=0;
rl.on("line",l=>{const [d,a]=JSON.parse(l);const P={};for(let i=0;i<a.length;i+=4)P[a[i]]={o:a[i+1],c:a[i+2],v:a[i+3]};
 const f=s=>{for(const k of RAT)if(Math.abs(P[s].c/prev[s].c/k-1)<.06&&Math.abs(P[s].o/prev[s].c/k-1)<.06)return k;return 1};
 const m=d.slice(0,7);if(lastM&&m!==lastM){months[lastM]=cum;cum={}}lastM=m;
 if(prev){for(const s in P)if(prev[s]){cum[s]=(cum[s]||1)*P[s].c/(prev[s].c*f(s))}
  if(pick){let r=pick.filter(b=>P[b.s]).map(b=>({x:b.x,cc:P[b.s].c/(prev[b.s].c*f(b.s))-1,oc:P[b.s].c/P[b.s].o-1}));const n=r.length,mc=r.reduce((t,q)=>t+q.cc,0)/n,mo=r.reduce((t,q)=>t+q.oc,0)/n;
   let k=0,ko=0,e=0,eo=0;for(const q of r){const g=-Math.sign(q.x);if(g*(q.cc-mc)>0)k++;if(g*(q.oc-mo)>0)ko++;e+=g*(q.cc-mc)/n;eo+=g*(q.oc-mo)/n;if(q.x<0)below++;if(q.cc<mc)below2++}
   N+=n;K+=k;Ko+=ko;A.push([d,k/n,ko/n,e*1e4,eo*1e4])}}
 const C=[];for(const s in P){const h=H[s]||(H[s]=[]);if(h.length>=20&&prev&&prev[s])C.push([s,h.reduce((x,y)=>x+y,0)/h.length]);h.push(P[s].v);if(h.length>20)h.shift()}
 for(const s in H)if(!P[s])delete H[s];
 C.sort((x,y)=>y[1]-x[1]);if(C.length>=500){const T=C.slice(0,500).map(([s])=>({s,x:P[s].c/(prev[s].c*f(s))-1}));const mm=T.reduce((t,q)=>t+q.x,0)/500;T.forEach(q=>q.x-=mm);pick=T}else pick=null;prev=P});
rl.on("close",()=>{const st=i=>{const a=A.map(x=>x[i]),n=a.length,m=a.reduce((x,y)=>x+y,0)/n,sd=Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(n-1));return [m.toFixed(4),"se",(sd/Math.sqrt(n)).toFixed(4)]};
 console.log(A.length,"days",A[0][0],A[A.length-1][0],N,K,(K/N*100).toFixed(3),"open entry right",(Ko/N*100).toFixed(3));console.log("hit cc",st(1),"hit oc",st(2),"equal bp cc",st(3),"equal bp oc",st(4));
 const pb=below/N,p2=below2/N;console.log("share below mean today",pb,"next",p2,"hit rate expected without any link",pb*(1-p2)+(1-pb)*p2);
 for(const q of [.3,.1]){let pr=null,o=[];for(const m of Object.keys(months)){const e=Object.entries(months[m]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]),k=Math.floor(e.length*q),lo=new Set(e.slice(0,k)),hi=new Set(e.slice(-k));if(pr&&k>30){let a=0,b=0;lo.forEach(s=>{if(!pr[0].has(s))a++});hi.forEach(s=>{if(!pr[1].has(s))b++});o.push((a+b)/(2*k))}pr=[lo,hi]}console.log("turnover of outer",q,(o.reduce((x,y)=>x+y,0)/o.length).toFixed(3),"months",o.length)}});
