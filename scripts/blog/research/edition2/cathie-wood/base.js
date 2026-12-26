const fs=require('fs'),path=require('path');
// ARK funds: total return rebuilt from closes and distributions; the September 2023 entry of the price feed is left out (the audited accounts show no ARKK distribution after December 2021)
const L=s=>{const j=JSON.parse(fs.readFileSync(path.join(__dirname,'data',s+'.json')));if(!/^ARK/.test(s))return j.rows;const dv=j.divs.filter(x=>x[0].slice(0,7)!=='2023-09');let k=1;const out=[];for(let i=0;i<j.rows.length;i++){const r=j.rows[i];if(i)for(const d of dv)if(d[0]>j.rows[i-1][0]&&d[0]<=r[0])k*=1/(1-d[1]/j.rows[i-1][1]);out.push([r[0],r[1],r[1]*k])}const e=out[out.length-1][2]/out[out.length-1][1];return out.map(r=>[r[0],r[1],r[2]/e])};
const at=(r,d)=>{let x=null;for(const q of r){if(q[0]<=d)x=q;else break}return x};const yrs=(a,b)=>(new Date(b)-new Date(a))/864e5/365.25;
module.exports={L,at,yrs};
if(require.main===module){const A=L('ARKK'),S=L('SP500TR'),Q=L('QQQ');const E='2026-12-24';
const show=(a,b)=>{const y=yrs(a,b);const f=(r)=>{const k=at(r,b)[2]/at(r,a)[2];return k.toFixed(3)+'x '+((Math.pow(k,1/y)-1)*100).toFixed(2)+'%/y'};console.log(a,b,y.toFixed(2),'ARKK',f(A),'SPTR',f(S),'QQQ',f(Q))};
for(const x of [['2014-10-31',E],['2014-10-31','2021-02-12'],['2021-02-12',E],['2021-12-17','2026-12-17'],['2021-02-12','2022-12-28'],['2022-12-28',E],['2025-12-31',E],['2014-10-31','2026-07-31']])show(...x);
for(const s of ['ARKK','ARKW','ARKG','ARKQ','ARKF']){const r=L(s);const a=at(r,'2021-12-17'),b=at(r,'2026-12-17');console.log(s,a.map(String).join(' '),b.map(String).join(' '),(b[2]/a[2]).toFixed(3),((Math.pow(b[2]/a[2],1/5)-1)*100).toFixed(1))}
const y=['2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024','2025','2026'].map(y=>y+'-12-31');for(let i=1;i<y.length;i++)console.log(y[i].slice(0,4),[A,S,Q].map(r=>((at(r,y[i])[2]/at(r,y[i-1])[2]-1)*100).toFixed(1)).join('  '));
let h=0;for(const x of A)if(x[1]>h)h=x[1];const n=at(A,E);console.log('high',h,'now',n[1],(n[1]/h-1).toFixed(3),'needs',(h/n[1]-1).toFixed(3),'x low',(n[1]/29.64).toFixed(2))}
