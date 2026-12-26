// Step 2: a one-day contrarian rule on the 500 most traded US stocks of each day, 2016-2026 (point in time, delisted names included).
// Each evening: rank by today's return against the average of the 500; bet against it, weight in proportion to the distance (Lehmann 1990, Lo & MacKinlay 1990 weights).
// One bet = one stock for one day. "Right" = the stock did the opposite of today against the average on the next day.
// Usage: node daily-rule.js <panel.ndjson> [number of stocks, default 500]. Also with equal-sized bets. Splits: a jump within 6% of a usual split ratio, both at the open and the close, is undone. Dividends are ignored (small, both sides).
const fs=require("fs"),rl=require("readline").createInterface({input:fs.createReadStream(process.argv[2]),crlfDelay:Infinity});
const RAT=[1.5,2,3,4,5,6,7,8,10,15,20,25,30,40,50],ALL=RAT.concat(RAT.map(x=>1/x));
const hist=new Map(),stats={},tot={bets:0,right:0,days:0},daily=[];let prev=null,splits=0,W=20;
const add=(y,n,r,d)=>{const s=stats[y]||(stats[y]={bets:0,right:0,cc:[],on:[],id:[],eq:[]});s.bets+=n;s.right+=r;s.cc.push(d.cc);s.on.push(d.on);s.id.push(d.id);s.eq.push(d.eq)};
const SZ={w:0,l:0,nw:0,nl:0},TOP=+(process.argv[3]||500);let pick=null; // pick: yesterday's bets
rl.on("line",l=>{if(!l)return;const [date,a]=JSON.parse(l),px=new Map();for(let i=0;i<a.length;i+=4)px.set(a[i],[a[i+1],a[i+2],a[i+3]]);
  const fac=s=>{const p=prev&&prev.get(s),q=px.get(s);if(!p||!q)return 1;const c=q[1]/p[1],o=q[0]/p[1];for(const k of ALL)if(Math.abs(c/k-1)<.06&&Math.abs(o/k-1)<.06){splits++;return k}return 1};
  if(prev&&pick){ // settle yesterday's bets
    const R=[];for(const b of pick){const p=prev.get(b.s),q=px.get(b.s);if(!q)continue;const f=fac(b.s),pc=p[1]*f;R.push({w:b.w,x:b.x,cc:q[1]/pc-1,on:q[0]/pc-1,id:q[1]/q[0]-1})}
    const n=R.length,m=k=>R.reduce((t,r)=>t+r[k],0)/n,mc=m("cc"),mo=m("on"),mi=m("id"),g=R.reduce((t,r)=>t+Math.abs(r.w),0);let right=0;const d={cc:0,on:0,id:0,eq:0};
    for(const r of R){if((r.cc-mc)*r.x<0){right++;SZ.w+=Math.abs(r.cc-mc);SZ.nw++}else{SZ.l+=Math.abs(r.cc-mc);SZ.nl++}d.eq-=Math.sign(r.x)*(r.cc-mc)/n;d.cc+=r.w*(r.cc-mc)/g;d.on+=r.w*(r.on-mo)/g;d.id+=r.w*(r.id-mi)/g}
    add(date.slice(0,4),n,right,d);tot.bets+=n;tot.right+=right;tot.days++;daily.push([date,d.cc*1e4,right/n]);
  }
  // choose tonight's bets: 500 highest 20-day average dollar volume, and a return for today
  const cand=[];for(const [s,q] of px){let h=hist.get(s);if(!h)hist.set(s,h=[]);if(h.length>=W&&prev&&prev.has(s)){cand.push([s,h.reduce((x,y)=>x+y,0)/h.length])}h.push(q[2]);if(h.length>W)h.shift()}
  for(const [s,h] of hist)if(!px.has(s))hist.delete(s);
  cand.sort((x,y)=>y[1]-x[1]);const top=cand.slice(0,TOP);
  if(top.length===TOP){const r=top.map(([s])=>px.get(s)[1]/(prev.get(s)[1]*fac(s))-1),m=r.reduce((x,y)=>x+y,0)/TOP;pick=top.map(([s],i)=>({s,x:r[i]-m,w:-(r[i]-m)}))}else pick=null;
  prev=px;
});
const st=a=>{const n=a.length,m=a.reduce((x,y)=>x+y,0)/n,sd=Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(n-1));return{m:m*1e4,t:m/sd*Math.sqrt(n),sd:sd*1e4,w:a.filter(x=>x>0).length/n*100}};
rl.on("close",()=>{const f=(x,d=2)=>x.toFixed(d);console.log("days",tot.days,daily[0][0],daily[daily.length-1][0],"bets",tot.bets,"right",tot.right,f(100*tot.right/tot.bets,3)+"%","splits undone",splits);
 const z=(tot.right/tot.bets-.5)*2*Math.sqrt(tot.bets),h=daily.map(x=>x[2]),hs=st(h.map(x=>x-.5));console.log("z if bets were independent",f(z,1)," t with days as the unit",f(hs.t,1));
 console.log("average move when right",f(100*SZ.w/SZ.nw,3)+"%","when wrong",f(100*SZ.l/SZ.nl,3)+"%");console.log("year   bets  right%   per $ of positions, hundredths of 1%: close-close  t  | overnight | next day open-close  t");
 const row=(k,s)=>{const c=st(s.cc),o=st(s.on),i=st(s.id);console.log(k,String(s.bets).padStart(8),f(100*s.right/s.bets).padStart(6),f(c.m).padStart(7),f(c.t,1).padStart(5),"|",f(o.m).padStart(6),f(o.t,1).padStart(5),"|",f(i.m).padStart(6),f(i.t,1).padStart(5),"  sd/day",f(c.sd,0)," equal bets",f(st(s.eq).m),f(st(s.eq).t,1))};
 const T={bets:0,right:0,cc:[],on:[],id:[],eq:[]};for(const y in stats){row(y,stats[y]);T.bets+=stats[y].bets;T.right+=stats[y].right;for(const k of ["cc","on","id","eq"])T[k].push(...stats[y][k])}row("all ",T);
 const c=st(T.cc);console.log("break-even round trip (hundredths of 1% per $ of position, all positions replaced every day):",f(c.m));daily.sort((a,b)=>a[1]-b[1]);console.log("worst days",daily.slice(0,5).map(x=>x[0]+" "+f(x[1],0)).join("; "),"best",daily.slice(-5).map(x=>x[0]+" "+f(x[1],0)).join("; "))});
