// Results of halved.js by period, and again without events that fell more than 45% in one day (mergers, spin-offs and reused tickers hide among them).
const L=require('../mark-minervini/lib.js'),fs=require('fs');const E=JSON.parse(fs.readFileSync(__dirname+'/data/halved.json'));const pos={};L.days.forEach((d,i)=>pos[d]=i);const by={};L.I.forEach((x,k)=>(by[x[0]]=by[x[0]]||[]).push(k));
for(const e of E)for(const k of by[e[0]]){const q=L.load(k);for(let j=1;j<q.n;j++)if(q.d[j]===pos[e[2]]){if(Math.abs(q.c[j]-e[4])<.02)e.j=q.c[j]/q.c[j-1]-1;break}}
const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[a.length>>1]};
function row(n,f){f=f.filter(e=>e[7]!=null);const p=g=>(f.filter(g).length/f.length*100).toFixed(0)+'%';console.log(n,f.length,'halved again',p(e=>e[10]!=null),'old high',p(e=>e[9]!=null),'up after 3y',p(e=>e[7]>1),'beat index',p(e=>e[7]>e[8]),'median',(med(f.map(e=>e[7]))-1).toFixed(2),'2x',p(e=>e[7]>=2),'both',p(e=>e[9]!=null&&e[10]!=null))}
const P=[['2017 to Feb 2020','2016','2020-02-20'],['Feb 2020 to Feb 2021','2020-02-20','2021-02-13'],['Feb to Dec 2021','2021-02-13','2022-01-01'],['Jan to Jun 2022','2022-01-01','2022-07-01'],['Jul 2022 to Nov 2023','2022-07-01','2024']];
for(const C of [E,E.filter(e=>!(e.j<-.45))]){row('all',C);P.forEach(([n,a,b])=>row(n,C.filter(e=>e[2]>=a&&e[2]<b)))}
