// 29,656 bitcoin from the auction to today: falls of half, falls over 70%, time under water, and the arithmetic of the forecasts. Yahoo daily closes (from 17 Sep 2014; before that only the purchase price).
const fs=require('fs');const r=JSON.parse(fs.readFileSync(process.argv[2]+'/btc.json')).chart.result[0],q=r.indicators.quote[0];const m={};r.timestamp.forEach((t,i)=>{if(q.close[i])m[new Date(t*1000).toISOString().slice(0,10)]=[q.close[i],q.high[i]]});
const END='2026-12-24';const D=Object.keys(m).filter(d=>d<=END).sort();const N=29656,C=632;let pk=C,pd='2014-06-27',lo=1e9,ld,in50=false;const ep=[];let cur=null;
for(const d of D){const c=m[d][0];if(c>pk){if(cur){cur.back=d;ep.push(cur);cur=null}pk=c;pd=d}else if(c<=pk/2){if(!cur)cur={pk,pd,h:d,lo:c,ld:d};else if(c<cur.lo){cur.lo=c;cur.ld=d}}}if(cur)ep.push(cur);
const days=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
for(const e of ep)console.log(e.pd,e.pk.toFixed(0),'→half',e.h,'→low',e.ld,e.lo.toFixed(0),(100*(e.lo/e.pk-1)).toFixed(1)+'%','back',e.back,'days',e.back?days(e.pd,e.back):days(e.pd,END),'value $m',(e.pk*N/1e6).toFixed(1),(e.lo*N/1e6).toFixed(1));
let u=0,o=0,h=0,p=C;for(const d of D){const c=m[d][0];if(c>p)p=c;if(c<=p*.5)h++;if(c<C)u++;if(c<=p*.3)o++}console.log('days',D.length,'at least half below peak',h,(100*h/D.length).toFixed(1)+'%','70% below',o,(100*o/D.length).toFixed(1),'below 632',u,'last below',D.filter(d=>m[d][0]<C).pop());
const e=m[END][0];console.log(END,e,(e*N/1e6).toFixed(0),'x',(e/C).toFixed(1),'cagr',(100*(Math.pow(e/C,1/(days('2014-06-27',END)/365.25))-1)).toFixed(1),'from peak',(100*(e/124753-1)).toFixed(1));
// first 100x
console.log('first >=100x',D.find(d=>m[d][0]>=100*C),'peak x',(Math.max(...D.map(d=>m[d][0]))/C).toFixed(0));
// year ends
console.log(D.filter(d=>/12-31$/.test(d)).map(d=>d.slice(0,4)+':'+m[d][0].toFixed(0)).join(' '));
// forecasts: [made, target, deadline, text]
const F=[['2014-09-23',10000,'2017-09-23'],['2018-04-12',250000,'2022-12-31'],['2019-08-09',250000,'2023-03-31'],['2022-11-04',250000,'2023-06-30'],['2023-07-11',250000,'2025-12-31'],['2024-04-11',250000,'2024-12-31'],['2025-03-10',250000,'2025-12-31'],['2026-01-07',250000,'2026-12-31'],['2026-03-31',250000,'2028-03-31'],['2026-04-14',250000,'2027-10-14'],['2026-07-04',250000,'2027-07-04'],['2026-09-10',250000,'2028-09-10']];
for(const f of F){const p0=m[f[0]][0],n=days(f[0],f[2]),need=f[1]/p0;let w=0,k=0,b=0,sinceN=0;for(let i=0;i+n<D.length;i++){if(D[i+n]>f[0])break;const g=m[D[i+n]][0]/m[D[i]][0];w++;if(g>=need)k++;b=Math.max(b,g)}
 const dl=f[2]<=END?m[f[2]][0]:null;let hi=0,hd;for(const d of D)if(d>f[0]&&d<=f[2]&&m[d][0]>hi){hi=m[d][0];hd=d}
 console.log(f[0],'price',p0.toFixed(0),'need x',need.toFixed(2),'in days',n,'per yr',(100*(Math.pow(need,365.25/n)-1)).toFixed(0)+'%','| past windows',w,'reached',k,(w?100*k/w:0).toFixed(1)+'%','best',b.toFixed(1),'| deadline',f[2],dl&&dl.toFixed(0),dl&&(100*dl/f[1]).toFixed(1)+'%','| best close before',hi.toFixed(0),hd,(100*hi/f[1]).toFixed(1)+'%');}
