const L=s=>JSON.parse(require('fs').readFileSync(__dirname+'/data/'+s+'.json'));
const {out,avg}=require('./backstop.js');const S=L('SPY'),V=L('VWEHX'),H=L('HYG');
const A=out.filter(o=>o.r3&&o.a==='US');
const r=(R,d,n,c)=>{const i=R.findIndex(x=>x[0]>=d);return (R[i+n][c]/R[i][c]-1)*100};
const lo=(R,d,c)=>{const i=R.findIndex(x=>x[0]>=d);let m=0;for(let k=1;k<=63;k++)m=Math.min(m,(R[i+k][c]/R[i][c]-1)*100);return m};
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[a.length>>1]};
for(const [n,R,c] of [['SPY div',S,2],['SPY price',S,1],['VWEHX inc',V,2],['VWEHX price',V,1]]){const y=A.map(o=>r(R,o.d,252,c));console.log(n,'12m',avg(y).toFixed(1),'med',med(y).toFixed(1),'3m',avg(A.map(o=>r(R,o.d,63,c))).toFixed(1),'low',avg(A.map(o=>lo(R,o.d,c))).toFixed(1))}
const ep={};A.forEach(o=>{const e=o.d.slice(0,4)<='2001'?'2001':o.d<'2010'?'07-09':o.d.slice(0,4);(ep[e]=ep[e]||[]).push(o)});
for(const e in ep)console.log(e,ep[e].length,'SPY',avg(ep[e].map(o=>r(S,o.d,252,2))).toFixed(1),'bonds',avg(ep[e].map(o=>r(V,o.d,252,2))).toFixed(1),'lows',avg(ep[e].map(o=>lo(S,o.d,2))).toFixed(1),avg(ep[e].map(o=>lo(V,o.d,2))).toFixed(1));
console.log('bond higher than shares in',A.filter(o=>r(V,o.d,252,2)>r(S,o.d,252,2)).length);
const B=L('BAC'),P=L('BACPL');const g=(R,d)=>R.find(x=>x[0]>=d);
const n=Math.floor(500/(5.16-2.53));console.log(n,n*5.16,n*(3.14-5.16),n*(13.51-5.16),25000*(1-3.14/5.16));
console.log('BABA',(()=>{const b=L('BABA');return ['2024-09-26','2025-09-26','2025-09-30','2026-12-24'].map(d=>d+' '+g(b,d)[1])})());
console.log(B.filter(x=>x[0]>='2009-02-17'&&x[0]<='2009-03-20').map(x=>x[0].slice(5)+' '+x[1]).join(', '));
