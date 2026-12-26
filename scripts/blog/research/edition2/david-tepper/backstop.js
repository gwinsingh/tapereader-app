// The backstop test. Rule: rule.md. node backstop.js > backstop-results.txt
const fs=require('fs'),L=s=>JSON.parse(fs.readFileSync(__dirname+'/data/'+s+'.json'));
const IDX={US:L('GSPC'),EU:L('STOXX50E'),HK:L('HSI'),CN:L('000001SS')},EV=require('./events.js'),HY=L('VWEHX'),XLF=L('XLF');const H=[21,63,252];
const f=x=>x==null?'  n/a':((x>=0?'+':'')+x.toFixed(1)).padStart(6),avg=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null,med=a=>{a=a.slice().sort((x,y)=>x-y);return a.length?(a[(a.length-1)>>1]+a[a.length>>1])/2:null},pos=a=>a.length?100*a.filter(x=>x>0).length/a.length:null;
const at=(R,d)=>{let i=R.findIndex(r=>r[0]>=d);return i};
const dd=(R,i)=>{let h=-1;for(let k=Math.max(0,i-251);k<=i;k++)h=Math.max(h,R[k][1]);return(R[i][1]/h-1)*100};
const DD={};for(const a in IDX){DD[a]=IDX[a].map((r,i)=>i<200?0:dd(IDX[a],i))}
const r3=(a,i)=>{for(let k=i-20;k<i;k++)if(DD[a][k]<=-10)return true;return false};
const fw=(R,i,h,c)=>i+h<R.length?(R[i+h][c||1]/R[i][c||1]-1)*100:null;
const low=(R,i,h)=>{let m=0;for(let k=i+1;k<=Math.min(R.length-1,i+h);k++)m=Math.min(m,(R[k][1]/R[i][1]-1)*100);return m};
const out=[];for(const [d,a,c,n,ep] of EV){const R=IDX[a],i=at(R,d);const ok=R[i][0]===d;const o={d,a,c,n,ep,ok,i,r3:r3(a,i),dd:DD[a][i-1],day:(R[i][1]/R[i-1][1]-1)*100,f:H.map(h=>fw(R,i,h)),low:low(R,i,63),low252:low(R,i,252)};
 if(a==='US'){const j=at(HY,d);o.b=H.map(h=>fw(HY,j,h,2));const k=at(XLF,d);o.x=XLF[k][0]===d?H.map(h=>fw(XLF,k,h)):null;o.xlow=low(XLF,k,63)}out.push(o)}
module.exports={out,IDX,DD,r3,fw,low,H,avg,med,pos,L};
if(require.main===module){
console.log('date       area cl dd   day    1m    3m   12m  low63  floor | bonds 1/3/12 | financials 1/3/12 low');
for(const o of out)console.log(o.d,o.a,o.c,f(o.dd),f(o.day),...o.f.map(f),f(o.low),o.low>-5?'FLOOR':'  -  ','|',o.b?o.b.map(f).join(' '):'','|',o.x?o.x.map(f).join(' ')+' '+f(o.xlow):'',o.r3?'':'** EXCLUDED R3',o.ok?'':'** NOT A SESSION',o.n);
const A=out.filter(o=>o.r3);const line=(t,s)=>console.log(t.padEnd(34),'n',s.length,H.map((h,k)=>{const v=s.map(o=>o.f[k]).filter(x=>x!=null);return h+'d mean '+f(avg(v))+' med '+f(med(v))+' up '+Math.round(pos(v))+'%'}).join(' | '),'low63 mean',f(avg(s.map(o=>o.low))),'floors',s.filter(o=>o.low>-5).length);
console.log();line('All listed',A);line('Money',A.filter(o=>o.c==='M'));line('Outline',A.filter(o=>o.c==='O'));for(const a of ['US','EU'])line(a,A.filter(o=>o.a===a));line('China+HK',A.filter(o=>/CN|HK/.test(o.a)));
for(const e of [...new Set(A.map(o=>o.ep))]){const s=A.filter(o=>o.ep===e);line('ep '+e,s);console.log('    first',s[0].d,s[0].f.map(f).join(' '),f(s[0].low))}
line('First of each episode',[...new Set(A.map(o=>o.ep))].map(e=>A.find(o=>o.ep===e)));line('First outside 2007-09,2010-12',A.filter(o=>!/2007|2010/.test(o.ep)));
line('jump day >=3%',A.filter(o=>o.day>=3));line('day <3%',A.filter(o=>o.day<3));
// bonds
for(const c of ['M','O']){const s=A.filter(o=>o.b&&o.c===c);console.log('bonds',c,s.length,H.map((h,k)=>f(avg(s.map(o=>o.b[k]).filter(x=>x!=null)))+'/'+Math.round(pos(s.map(o=>o.b[k]).filter(x=>x!=null)))+'%').join(' '))}
// A: same-condition sessions without event
const evi={};for(const a in IDX)evi[a]=out.filter(o=>o.a===a).map(o=>o.i);
const base={};for(const a in IDX){const R=IDX[a];base[a]=[];for(let i=252;i<R.length;i++){if(R[i][0]<'1998-01-01'||!r3(a,i))continue;if(evi[a].some(e=>i-e>=0&&i-e<=63||e-i>=0&&e-i<=10))continue;base[a].push({i,dd:DD[a][i-1],day:(R[i][1]/R[i-1][1]-1)*100,f:H.map(h=>fw(R,i,h)),low:low(R,i,63)})}}
console.log();for(const a in base)line('A no-event sessions '+a,base[a]);
// matched by depth: per event, sessions within 5 points of the same drawdown
const M=[];for(const o of A){const s=base[o.a].filter(b=>Math.abs(b.dd-o.dd)<=5);M.push({n:s.length,o,m:H.map((h,k)=>avg(s.map(b=>b.f[k]).filter(x=>x!=null))),low:avg(s.map(b=>b.low)),fl:s.length?s.filter(b=>b.low>-5).length/s.length:null})}
const MM=M.filter(m=>m.n>=20);console.log('matched events',MM.length,'of',M.length,'; diff event-match',H.map((h,k)=>f(avg(MM.map(m=>m.o.f[k]).filter(x=>x!=null)))+' vs '+f(avg(MM.map(m=>m.m[k])))).join(' | '),'low',f(avg(MM.map(m=>m.o.low))),f(avg(MM.map(m=>m.low))),'floor share',(MM.filter(m=>m.o.low>-5).length/MM.length).toFixed(2),avg(MM.map(m=>m.fl)).toFixed(2));
// B: strong days
console.log();const B={y:[],n:[]};for(const a of ['US','EU','CN','HK']){const R=IDX[a];for(let i=252;i<R.length;i++){if(R[i][0]<'1998-01-01'||!r3(a,i))continue;const day=(R[i][1]/R[i-1][1]-1)*100;if(day<3)continue;const e=out.some(o=>o.a===a&&(o.i===i||o.i===i-1));B[e?'y':'n'].push({a,d:R[i][0],day,f:H.map(h=>fw(R,i,h)),low:low(R,i,63)})}}
line('B strong day WITH backstop',B.y);line('B strong day WITHOUT',B.n);for(const a of ['US','EU','CN','HK']){line(' with '+a,B.y.filter(o=>o.a===a));line(' without '+a,B.n.filter(o=>o.a===a))}
line(' US with, 1st per 21d',B.y.filter(o=>o.a==='US').filter((o,k,l)=>!k||(new Date(o.d)-new Date(l[k-1].d))/864e5>30));line(' US without, 1st per 30 days',B.n.filter(o=>o.a==='US').reduce((l,o)=>{if(!l.length||(new Date(o.d)-new Date(l[l.length-1].d))/864e5>30)l.push(o);return l},[]));
console.log(B.y.map(o=>o.a+' '+o.d+' '+o.day.toFixed(1)).join('; '))}
