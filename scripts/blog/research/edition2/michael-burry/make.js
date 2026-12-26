// data for the interactives: node make.js > writes interactive/michael-burry-calls.data (spliced into the module by build-modules) and prints checks
const fs=require('fs'),path=require('path'),{S,ix,fwd,pct,C}=require('./calls.js');
const short={'2019-08-28':'Index funds a bubble','2020-03-13':'Not yet the worst','2021-02-21':"On a knife's edge",'2021-06-15':'Greatest bubble ever','2021-09-19':'A parabola','2021-11-11':'More than the 1920s','2022-04-11':'Too dear against sales','2022-05-24':'A plane crash','2022-06-30':'About halfway down','2022-08-12':'Winter is coming','2022-10-02':'Like late 2000','2023-01-31':'Sell.','2025-10-30':'We see bubbles','2025-12-02':'Bad years ahead'};
const calls=C.filter(c=>short[c[0]]).map(c=>{const i=ix(c[0]),e=fwd(i,12),p=[];for(let k=i;k<=e;k++)p.push(Math.round(pct(i,k)*10));return{d:S[i][0],t:short[c[0]],p}});
const LO=3,HI=20;function run(p,st,tg){for(let k=1;k<p.length;k++){if(p[k]>=st*10)return[-1,k,-p[k]/10/st];if(p[k]<=-tg*10)return[1,k,-p[k]/10/tg*tg/st]}return[0,p.length-1,-p[p.length-1]/10/st]}
const i0=ix('2019-08-28'),paths=[];for(let i=i0;;i++){const e=fwd(i,12);if(i>=S.length||e==null)break;const p=[];for(let k=i;k<=e;k++)p.push(pct(i,k)*10);paths.push(p)}
const win=[],stop=[],avg=[];for(let s=LO;s<=HI;s++)for(let t=LO;t<=HI;t++){let w=0,l=0,r=0;for(const p of paths){const o=run(p,s,t);if(o[0]>0)w++;else if(o[0]<0)l++;r+=o[2]}win.push(Math.round(w/paths.length*100));stop.push(Math.round(l/paths.length*100));avg.push(+(r/paths.length).toFixed(2))}
fs.writeFileSync('data/calls-module.json',JSON.stringify({calls,win,stop,avg,n:paths.length}));
for(const [s,t] of [[3,10],[5,5],[5,10],[5,15],[10,10],[10,20],[20,20],[20,5]]){const r=calls.map(c=>run(c.p,s,t));const k=(s-LO)*(HI-LO+1)+t-LO;console.log('stop',s,'target',t,'his: hit',r.filter(x=>x[0]>0).length,'stopped',r.filter(x=>x[0]<0).length,'neither',r.filter(x=>!x[0]).length,'avg R',(r.reduce((a,x)=>a+x[2],0)/r.length).toFixed(2),'| any day %',win[k],stop[k],avg[k])}
// how many of the 324 settings make money, for him and for any day
let hp=0,ap=0,hb=0;for(let s=LO;s<=HI;s++)for(let t=LO;t<=HI;t++){const h=calls.reduce((a,c)=>a+run(c.p,s,t)[2],0)/calls.length,k=(s-LO)*(HI-LO+1)+t-LO;if(h>0)hp++;if(avg[k]>0)ap++;if(h>avg[k])hb++}console.log('settings with a profit: his',hp,'any day',ap,'his better',hb,'of',win.length);
// cover: weekly closes from July 2019 and the weeks of the calls
const w=[],wd=[];let cur='';S.filter(r=>r[0]>='2019-07-01').forEach(r=>{const t=new Date(r[0]+'T00:00:00Z'),k=Math.floor((t/864e5+3)/7);if(k!==cur){w.push(r[1]);wd.push(r[0]);cur=k}else{w[w.length-1]=r[1];wd[wd.length-1]=r[0]}});
const cc=C.map(c=>{const i=ix(c[0]);return[wd.findIndex(d=>d>=S[i][0]),Math.round(S[i][1])]});fs.writeFileSync('data/cover.json',JSON.stringify({w:w.map(x=>Math.round(x)),wd,c:cc}));console.log(w.length,'weeks',wd[0],wd[wd.length-1]);
// share of days since the first call on which the index stood below the level of the latest warning
let bel=0,tot=0;for(let i=ix(C[0][0])+1;i<S.length;i++){const l=C.filter(c=>S[ix(c[0])][0]<S[i][0]).pop();if(!l)continue;tot++;if(S[i][1]<S[ix(l[0])][1])bel++}console.log('days below the latest warning',bel,tot,(bel/tot*100).toFixed(1)+'%');
C.forEach(c=>{const i=ix(c[0]);let j=null;for(let k=i+1;k<S.length;k++)if(S[k][1]<S[i][1])j=k;console.log(S[i][0],S[i][1],'last close below:',j?S[j][0]:'never')});
