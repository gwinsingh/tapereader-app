// What the average dollar in Magellan earned, July 1981 to May 1990, and how much of the money stood below cost at the low of December 1987.
// Returns: the fund's own daily prices with the missing payouts put back (nav.js).
// Assets: dated points from filings and the press. Net money in or out between two points is spread evenly over the months. Estimate, net of withdrawals.
const fs=require('fs'),p=require('path');const {nav}=require('./nav.js');const adj={};nav.forEach(x=>adj[x[0].slice(0,7)]=x[1]);
const mon=[];for(let y=1980;y<=1990;y++)for(let m=1;m<=12;m++){const k=y+'-'+String(m).padStart(2,'0');if(k<='1990-05')mon.push(k)}
const ret={};for(let i=1;i<mon.length;i++)ret[mon[i]]=adj[mon[i]]/adj[mon[i-1]];
const idx={};let v=1;for(const k of mon){if(ret[k])v*=ret[k];idx[k]=v}
function run(A,quiet){const pts=Object.entries(A).sort();const flow={},assets={};flow[pts[0][0]]=pts[0][1];assets[pts[0][0]]=pts[0][1];
 for(let i=1;i<pts.length;i++){const ks=mon.filter(k=>k>pts[i-1][0]&&k<=pts[i][0]);let base=pts[i-1][1],g=0;for(const k of ks)base*=ret[k];ks.forEach(k=>g+=idx[pts[i][0]]/idx[k]);const f=(pts[i][1]-base)/g;let a=pts[i-1][1];for(const k of ks){a=a*ret[k]+f;flow[k]=f;assets[k]=a}}
 const last=pts[pts.length-1][0],ks=mon.filter(k=>k>=pts[0][0]&&k<=last);const N=ks.length-1;
 const npv=x=>ks.reduce((s,k,i)=>s+flow[k]*Math.pow(1+x,(N-i)/12),0)-assets[last];let lo=-.5,hi=1;for(let i=0;i<80;i++){const m=(lo+hi)/2;npv(m)>0?hi=m:lo=m}
 const tw=Math.pow(idx[last]/idx[pts[0][0]],12/N)-1;return{irr:lo,tw,flow,assets,ks}}
const y86=4.1;let a86;{ // 1986: $4.1bn at the start and $2.3bn of new money spread over the year
 const ks=mon.filter(k=>k.startsWith('1986'));let a=y86;for(const k of ks)a=a*ret[k]+2.3/12;a86=a}
const A={'1981-06':0.1,'1983-04':1.0,'1985-12':4.1,'1986-12':a86,'1987-03':9.89,'1987-09':12,'1988-03':8.44,'1989-03':9.63,'1990-03':13.16,'1990-05':14};
const B=run(A);console.log('assets end 1986 (derived)',a86.toFixed(2));console.log('money-weighted',(B.irr*100).toFixed(1),'fund',(B.tw*100).toFixed(1));
for(const [n,C] of [['crash assets 11',{...A,'1987-09':11}],['no Sept 87 point',(()=>{const c={...A};delete c['1987-09'];return c})()],['open 0.05',{...A,'1981-06':0.05}],['end 13.3',{...A,'1990-05':13.3}]]){const R=run(C);console.log(n,(R.irr*100).toFixed(1),(R.tw*100).toFixed(1))}
// S&P 500 with dividends: the same money
const SP={1981:-4.70,1982:20.42,1983:22.34,1984:6.15,1985:31.24,1986:18.49,1987:5.81,1988:16.54,1989:31.48};const g=JSON.parse(fs.readFileSync(p.join(__dirname,'data/gspc_d.json'))).chart.result[0];const gp={};g.timestamp.forEach((t,i)=>gp[new Date(t*1e3).toISOString().slice(0,7)]=g.indicators.quote[0].close[i]);
const sr={};for(let i=1;i<mon.length;i++)sr[mon[i]]=gp[mon[i]]/gp[mon[i-1]];for(const y in SP){const ks=mon.filter(k=>k.startsWith(y));const f=Math.pow((1+SP[y]/100)/ks.reduce((a,k)=>a*sr[k],1),1/12);ks.forEach(k=>sr[k]*=f)}mon.filter(k=>k.startsWith('1990')).forEach(k=>sr[k]*=1.0027);
const si={};v=1;for(const k of mon){if(sr[k])v*=sr[k];si[k]=v}const N=B.ks.length-1,L='1990-05';console.log('index same span',((Math.pow(si[L]/si['1981-06'],12/N)-1)*100).toFixed(1),'same money in the index ends at',B.ks.reduce((s,k)=>s+B.flow[k]*si[L]/si[k],0).toFixed(2),'vs fund',B.assets[L]);
{const end=B.ks.reduce((s,k)=>s+B.flow[k]*si[L]/si[k],0);let lo=-.5,hi=1;for(let i=0;i<80;i++){const m=(lo+hi)/2;B.ks.reduce((s,k,i)=>s+B.flow[k]*Math.pow(1+m,(N-i)/12),0)>end?hi=m:lo=m}console.log('index money-weighted',(lo*100).toFixed(1))}
// Low of 4 December 1987: daily index level relative to the end of November
const at=d=>nav.find(x=>x[0]===d)[1];const low=idx['1987-11']*at('1987-12-04')/at('1987-11-30');
let tot=0,un=0;const by={};for(const k of B.ks.filter(k=>k<='1987-10')){const f=Math.max(0,B.flow[k]);const y=k.slice(0,4);by[y]=by[y]||[0,0,0];by[y][0]+=f;tot+=f;const g=low/idx[k]-1;if(g<0){un+=f;by[y][1]+=f}by[y][2]=g}
console.log('first month whose month-end buyers were below cost',B.ks.find(k=>low/idx[k]<1&&B.ks.filter(q=>q>k&&q<='1987-10').every(q=>low/idx[q]<1.0)));
console.log('money in to Oct 1987',tot.toFixed(2),'below cost at the low',un.toFixed(2),(un/tot*100).toFixed(0)+'%');for(const y in by)console.log(y,'in',by[y][0].toFixed(2),'below',by[y][1].toFixed(2));
// entry table: each month-end purchase, held to May 1990, and at the low
const T=B.ks.filter((k,i)=>k.endsWith('-12')||k==='1981-06'||k==='1987-08').map(k=>[k,(low/idx[k]*100-100).toFixed(0),(idx[L]/idx[k]*100-100).toFixed(0),(si[L]/si[k]*100-100).toFixed(0)]);console.table(T);
fs.writeFileSync(p.join(__dirname,'data/money.json'),JSON.stringify({ks:B.ks,flow:B.flow,assets:B.assets,low:Object.fromEntries(B.ks.map(k=>[k,low/idx[k]-1])),end:Object.fromEntries(B.ks.map(k=>[k,idx[L]/idx[k]-1]))}));
