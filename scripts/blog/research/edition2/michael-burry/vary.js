// Reviewer's variations: horizon, and the list
const R=require('path').join(__dirname,'calls.js'); // node vary.js
const {S,ix,fwd,pct,C}=require(R);const i0=ix('2019-08-28');
function t(name,list){const L=[...new Set(list.map(d=>ix(d)))];for(const m of [1,3,6,12,18,24]){const b=[];for(let i=i0;i<S.length;i++){const j=fwd(i,m);if(j==null)break;b.push(pct(i,j))}
const h=L.map(i=>({i,j:fwd(i,m)})).filter(o=>o.j!=null).map(o=>pct(o.i,o.j)),lo=h.filter(x=>x<0).length,off=L.map(i=>i-i0).filter(o=>o<b.length);let ge=0;for(let k=0;k<b.length;k++)if(off.map(o=>b[(o+k)%b.length]).filter(x=>x<0).length>=lo)ge++;
console.log(name,m+'m',lo+'/'+h.length,(lo/h.length*100).toFixed(0)+'%','base',(b.filter(x=>x<0).length/b.length*100).toFixed(1)+'%','avg',(h.reduce((a,x)=>a+x,0)/h.length).toFixed(1),'base avg',(b.reduce((a,x)=>a+x,0)/b.length).toFixed(1),'slid as good',(ge/b.length*100).toFixed(0)+'%')}}
const D=C.map(c=>c[0]);t('as is',D);
t('+Sep29,Nov10 2022',D.concat(['2022-09-29','2022-11-10']));
t('first of cluster Sep29 & Jan23',D.filter(d=>!['2022-10-02','2023-01-31'].includes(d)).concat(['2022-09-29','2023-01-23']));
t('explicit only (no 2019 idx funds, Mar20, Sep21, Apr22, Oct25)',D.filter(d=>!['2019-08-28','2020-03-13','2021-09-19','2022-04-11','2025-10-30'].includes(d)));
t('60 day gap',D.filter((d,i)=>{let l=null;for(let k=0;k<=i;k++){if(!l||(new Date(D[k])-new Date(l))/864e5>=60){l=D[k]}}return l===d}));
// effective independence
console.log('gaps',D.map((d,i)=>i?Math.round((new Date(d)-new Date(D[i-1]))/864e5):0).join(' '));
for(const d of ['2022-05-03','2022-09-29','2022-11-10','2023-01-23'])console.log(d,S[ix(d)],[1,3,12].map(m=>pct(ix(d),fwd(ix(d),m)).toFixed(1)));
const y=S.filter(r=>r[0]>='2022-05-03'&&r[0]<'2023-05-03');console.log('low',y.reduce((a,b)=>b[1]<a[1]?b:a));
console.log(S.slice(-9));
