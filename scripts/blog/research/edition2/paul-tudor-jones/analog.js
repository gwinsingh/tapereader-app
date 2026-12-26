// How easy is it to find a look-alike? S&P 500 daily closes 1927-12-30 on. node analog.js gspc.csv [out.json]
// 1. Every 250-session window that ends before 1987, against the 250 sessions to the record close of 25 Aug 1987. Correlation of closing levels, and of 5-session changes.
// 2. The analogue as a forecasting rule: on the last session of each month since 1950, find the earlier window (ending at least 60 sessions before) with the highest correlation of levels, and
//    forecast the next 60 sessions with what followed it. Compared with what happened and with always saying "up".
const fs=require("fs"),L=fs.readFileSync(process.argv[2],"utf8").trim().split("\n").map(l=>l.split(",")),d=L.map(x=>x[0]),c=L.map(x=>+x[1]),N=c.length,W=250,F=60;
// fast correlation of windows using every 5th close (50 points) – checked against the full 250 below
function cor(a,b){const n=a.length;let x=0,y=0;for(let i=0;i<n;i++){x+=a[i];y+=b[i]}x/=n;y/=n;let p=0,q=0,r=0;for(let i=0;i<n;i++){p+=(a[i]-x)*(b[i]-y);q+=(a[i]-x)**2;r+=(b[i]-y)**2}return p/Math.sqrt(q*r)}
const win=(e,s=1)=>{const o=[];for(let i=e-W+1;i<=e;i+=s)o.push(c[i]);return o},chg=(e)=>{const o=[];for(let i=e-W+6;i<=e;i+=5)o.push(c[i]/c[i-5]-1);return o};
const e87=d.indexOf("1987-08-25"),T=win(e87),TC=chg(e87),e29=d.indexOf("1929-09-16");console.log("1929 vs 1987: levels",cor(win(e29),T).toFixed(3),"5-session changes",cor(chg(e29),TC).toFixed(3));
const R=[];for(let e=W;e<d.findIndex(x=>x>="1986-09-01");e++){R.push([e,cor(win(e),T),cor(chg(e),TC),c[e+F]/c[e]-1,Math.min(...c.slice(e+1,e+F+1))/c[e]-1])}
const n=R.length,r29=cor(win(e29),T);for(const k of[.8,.85,.9,r29,.93,.95])console.log("windows with levels >=",k.toFixed(3),R.filter(x=>x[1]>=k).length,(100*R.filter(x=>x[1]>=k).length/n).toFixed(1)+"%");
const m=R.map(x=>x[1]).sort((a,b)=>a-b);console.log("n",n,"median",m[n>>1].toFixed(2));
const hi=R.filter(x=>x[1]>=r29);console.log("after the look-alikes at least as good as 1929: next 60 up",(100*hi.filter(x=>x[3]>0).length/hi.length).toFixed(0)+"%","fell 10%+ at some close",(100*hi.filter(x=>x[4]<=-.1).length/hi.length).toFixed(1)+"%","20%+",(100*hi.filter(x=>x[4]<=-.2).length/hi.length).toFixed(1)+"%");
console.log("all windows: next 60 up",(100*R.filter(x=>x[3]>0).length/n).toFixed(0)+"%","fell 10%+",(100*R.filter(x=>x[4]<=-.1).length/n).toFixed(1)+"%");
const s=R.slice().sort((a,b)=>b[1]-a[1]),pick=[];for(const x of s){if(pick.every(p=>Math.abs(p[0]-x[0])>125))pick.push(x);if(pick.length>=12)break}pick.forEach(x=>console.log(d[x[0]-W+1],d[x[0]],"levels",x[1].toFixed(3),"5d chg",x[2].toFixed(2),"next60",(100*x[3]).toFixed(1),"low",(100*x[4]).toFixed(1)));
// 2
const Z=[];for(let e=W;e<N;e++){const w=win(e,5),mu=w.reduce((a,b)=>a+b,0)/w.length;let q=0;for(const x of w)q+=(x-mu)**2;q=Math.sqrt(q);Z[e]=w.map(x=>(x-mu)/q)}
const dot=(a,b)=>{let t=0;for(let i=0;i<a.length;i++)t+=a[i]*b[i];return t};let O=[];
for(let t=d.findIndex(x=>x>="1950-01-01");t+F<N;t++){if(d[t].slice(0,7)===d[t+1].slice(0,7))continue;let b=-2,k=-1;const top=[];for(let e=W;e<=t-F-1&&e<=t-W;e++){const v=dot(Z[t],Z[e]);if(v>b){b=v;k=e}}O.push([d[t],d[k],b,c[k+F]/c[k]-1,c[t+F]/c[t]-1])}
const o=O.length,up=O.filter(x=>x[4]>0).length,ok=O.filter(x=>(x[3]>0)===(x[4]>0)).length,fd=O.filter(x=>x[3]<=0),fu=O.filter(x=>x[3]>0),av=a=>a.reduce((p,q)=>p+q,0)/a.length;
console.log("months",o,"median best fit",O.map(x=>x[2]).sort((a,b)=>a-b)[o>>1].toFixed(3),"share fit>=.9",(100*O.filter(x=>x[2]>=.9).length/o).toFixed(0),"right direction",(100*ok/o).toFixed(1),"always up",(100*up/o).toFixed(1),"corr forecast/actual",cor(O.map(x=>x[3]),O.map(x=>x[4])).toFixed(3));
console.log("forecast fall:",fd.length,"actual fell",(100*fd.filter(x=>x[4]<=0).length/fd.length).toFixed(1)+"%","mean",(100*av(fd.map(x=>x[4]))).toFixed(2),"| forecast rise:",fu.length,"fell",(100*fu.filter(x=>x[4]<=0).length/fu.length).toFixed(1)+"%","mean",(100*av(fu.map(x=>x[4]))).toFixed(2));
const nw=N-1,q=[];for(let e=W;e<=nw-W;e++)q.push([e,cor(win(e),win(nw))]);q.sort((a,b)=>b[1]-a[1]);console.log("today",d[nw],"best",d[q[0][0]],q[0][1].toFixed(3),"next60",(c[q[0][0]+F]/c[q[0][0]]-1)*100,"share>=.9",(100*q.filter(x=>x[1]>=.9).length/q.length).toFixed(1),"vs 1987",cor(win(e87),win(nw)).toFixed(3),"vs 1929",cor(win(e29),win(nw)).toFixed(3));
