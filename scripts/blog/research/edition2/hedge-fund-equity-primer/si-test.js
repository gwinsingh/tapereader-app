// What heavy short interest was followed by, June 2021 to December 2026. Rules were written before the first run.
// Universe: common shares and ADRs of US exchanges, at least $5 at the sale and $5m of trading a day (FINRA's average volume x the close on the date of the list; an
// earlier version used the later price, which let shares in whose reverse split fell between the two dates: Lyra, "-48R"). FINRA's list of a settlement date
// is assumed readable nine sessions later; the test starts at that day's close and lasts 20 sessions. Groups by days to cover: under 2, 2 to 5, 5 to 10, 10 and more.
// Short trade: sold at that close, stop 10% above (filled at the stop, or at the open when the open is beyond it), else covered at the close of session 20. Mirror for the long.
// node --max-old-space-size=700 si-test.js <scratch> [hold] [stop%] [lag]
const fs=require('fs'),zlib=require('zlib');const SCR=process.argv[2],HOLD=+(process.argv[3]||20),STOP=+(process.argv[4]||10)/100,LAG=+(process.argv[5]||9);const A='D:/workspace/historical-data/alpaca/';
const etf=new Set(require(A+'meta/etf.json').symbols),names=require(A+'meta/names.json');const ok=s=>!etf.has(s)&&(names[s]||[]).some(r=>r.type==='CS'||r.type==='ADRC');
const files=[];for(let y=2021;y<=2026;y++)files.push(...fs.readdirSync(A+'1d/'+y).filter(f=>f.endsWith('.csv.gz')&&f>='2021-06-10'));const T=files.length,days=files.map(f=>f.slice(0,10));
// bars, cached as typed arrays
const C=SCR+'/bars.bin',I=SCR+'/bars.json';let syms,B;
if(fs.existsSync(I)&&JSON.parse(fs.readFileSync(I)).T===T){syms=JSON.parse(fs.readFileSync(I)).syms;const b=fs.readFileSync(C);B=new Float32Array(b.buffer,b.byteOffset,b.length/4)}
else{const all=new Set();for(const f of fs.readdirSync(SCR+'/si'))fs.readFileSync(SCR+'/si/'+f,'utf8').split('\n').forEach(l=>{const s=l.split(',')[0];if(ok(s))all.add(s)});syms=[...all].sort();const ix=new Map(syms.map((s,i)=>[s,i]));B=new Float32Array(syms.length*T*4);
 files.forEach((f,t)=>{for(const l of zlib.gunzipSync(fs.readFileSync(A+'1d/'+f.slice(0,4)+'/'+f)).toString().split('\n').slice(1)){const c=l.split(','),i=ix.get(c[0]);if(i===undefined)continue;const p=(i*T+t)*4;B[p]=+c[1];B[p+1]=+c[2];B[p+2]=+c[3];B[p+3]=+c[4]}});
 fs.writeFileSync(C,Buffer.from(B.buffer));fs.writeFileSync(I,JSON.stringify({T,syms}))}
const ix=new Map(syms.map((s,i)=>[s,i])),N=syms.length;
// splits: FINRA's flag in a list, or a jump overnight that sits on a split ratio; factor applied inside a window
const sets=fs.readdirSync(SCR+'/si').sort().map(f=>({d:f.slice(0,10),L:fs.readFileSync(SCR+'/si/'+f,'utf8').split('\n').map(l=>l.split(','))}));
const flag=new Map();sets.forEach((s,k)=>s.L.forEach(c=>{if(/S/.test(c[4])){const a=flag.get(c[0])||[];a.push(k);flag.set(c[0],a)}}));
const R=[1.5,2,2.5,3,4,5,6,7,8,10,12,15,20,25,30,40,50];const setAt=t=>{let k=sets.findIndex(s=>s.d>=days[t]);return k<0?sets.length-1:k};
const HAND={'UHAL 2022-11-10':10,'SITM 2026-12-07':3},SI=sets.map(s=>new Map(s.L.map(c=>[c[0],+c[1]])));function split(i,t,prev){const o=B[(i*T+t)*4];const q=prev/o,r=q>1?q:1/q;if(r<1.35)return 1;const m=R.reduce((a,b)=>Math.abs(b/r-1)<Math.abs(a/r-1)?b:a);if(Math.abs(m/r-1)>.12)return 1;const f=flag.get(syms[i]),k=setAt(t),one=q>1?m:1/m;if(f&&f.some(x=>x===k||x===k+1))return one;const h=HAND[syms[i]+' '+days[t]];if(h)return h;
 // no flag: accept when the open sits within 6% of the ratio and the number of shares sold short moved by about the same factor between the two lists
 if(Math.abs(m/r-1)>.06||k<1)return 1;const a=SI[k-1].get(syms[i]),b=SI[k].get(syms[i]);return a&&b&&Math.abs(Math.log(b/a/one))<.3&&m>=2?one:1}
const G=['under 2','2 to 5','5 to 10','10 or more'],g=d=>d<2?0:d<5?1:d<10?2:3;// the ticker passed to another company, or the shares were exchanged, on that day: follow the case only to the day before
const MIN=+(process.env.MIN||5e6),EVERY=+(process.env.EVERY||1);let cut=0,back=[];const SWAP=new Set(fs.existsSync(__dirname+'/data/swaps.txt')?fs.readFileSync(__dirname+'/data/swaps.txt','utf8').split('\n').map(x=>x.split('#')[0].trim()):[]),jumps=new Map();const rows=[];let nosplit=0,ns=0;
for(const s of sets){const t0=days.indexOf(s.d);if(t0<0)continue;const e=t0+LAG;if(e+HOLD>=T)continue;const per={d:s.d,x:[]};
 for(const c of s.L){const i=ix.get(c[0]);if(i===undefined)continue;const p0=B[(i*T+e)*4+3],pl=B[(i*T+t0)*4+3];if(!(p0>=5)||!(pl*(+c[2])>=MIN))continue;if(EVERY>1&&sets.indexOf(s)%EVERY)continue;
  let f=1,last=p0,ret=0,sh=null,lo=null,mx=0,end=0,miss=0;
  for(let k=1;k<=HOLD;k++){const p=(i*T+e+k)*4;if(!B[p]){if(++miss>2){cut++;for(let j=k+1;j<=HOLD;j++){const z=(i*T+e+j)*4;if(B[z]){back.push([(B[z]/last).toFixed(2),c[0],days[e+j]]);break}}break}continue}miss=0;const key=c[0]+' '+days[e+k];if(SWAP.has(key))break;const m=split(i,e+k,last);if(m===1){const q=B[p]/last;if(q>2.5||q<.4)jumps.set(key,last.toFixed(2)+'>'+B[p].toFixed(2))}if(m!==1)ns++;f*=m;const o=B[p]*f/p0-1,h=B[p+1]*f/p0-1,l=B[p+2]*f/p0-1,cl=B[p+3]*f/p0-1;last=B[p+3];end=cl;mx=Math.max(mx,h);
   if(sh===null&&h>=STOP)sh=-Math.max(o,STOP)/STOP;if(lo===null&&l<=-STOP)lo=Math.min(o,-STOP)/STOP}
  if(sh===null)sh=-end/STOP;if(lo===null)lo=end/STOP;per.x.push([g(+c[3]),end,sh,lo,mx,c[0],+c[3]])}
 if(per.x.length)rows.push(per)}console.log('cases that end early because the prices stop:',cut,'of them trading again inside the window:',back.length,back.sort((a,b)=>b[0]-a[0]).map(x=>x.join(' ')).join('; '));
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,med=(a,q=.5)=>{const b=Float64Array.from(a).sort();return b[Math.floor(q*(b.length-1))]};
function nw(a,L=2){const m=mean(a),n=a.length;let v=a.reduce((s,x)=>s+(x-m)**2,0)/n;for(let l=1;l<=L;l++){let c=0;for(let i=l;i<n;i++)c+=(a[i]-m)*(a[i-l]-m);v+=2*(1-l/(L+1))*c/n}return[m,Math.sqrt(v/n)]}
const pc=x=>(100*x).toFixed(2);console.log('hold',HOLD,'stop',STOP,'lag',LAG,'| lists',rows.length,rows[0].d,rows[rows.length-1].d,'symbols',N,'cases',rows.reduce((a,r)=>a+r.x.length,0),'split adjustments',ns);
const out={};for(let k=0;k<4;k++){const all=[].concat(...rows.map(r=>r.x.filter(x=>x[0]===k)));const col=j=>all.map(x=>x[j]);const pm=j=>rows.map(r=>mean(r.x.filter(x=>x[0]===k).map(x=>x[j]))),ex=rows.map(r=>mean(r.x.filter(x=>x[0]===k).map(x=>x[1]))-mean(r.x.map(x=>x[1])));const sp=nw(pm(2)),lp=nw(pm(3)),xx=nw(ex),rr=nw(pm(1));
 const e=col(1),s=col(2),l=col(3);const sh=(a,f)=>pc(a.filter(f).length/a.length);
 console.log('\n'+G[k],'n',all.length,'per list',(all.length/rows.length).toFixed(0),'| mean',pc(rr[0]),'±',pc(2*rr[1]),'vs all',pc(xx[0]),'±',pc(2*xx[1]),'| median',pc(med(e)),'p5',pc(med(e,.05)),'p95',pc(med(e,.95)));
 console.log('  fell',sh(e,x=>x<0),' up30+',sh(e,x=>x>=.3),' down30+',sh(e,x=>x<=-.3),' up50+',sh(e,x=>x>=.5),' high50+',sh(col(4),x=>x>=.5));
 console.log('  short R',sp[0].toFixed(3),'±',(2*sp[1]).toFixed(3),'win',sh(s,x=>x>0),'worse than -1.5R',sh(s,x=>x<-1.5),'worse -2R',sh(s,x=>x<-2),'worst',Math.min(...s.slice(0,1e5)).toFixed(1),'| long R',lp[0].toFixed(3),'±',(2*lp[1]).toFixed(3),'win',sh(l,x=>x>0),'worse -1.5R',sh(l,x=>x<-1.5),'worst',Math.min(...l.slice(0,1e5)).toFixed(1));
 const bins=Array(33).fill(0);e.forEach(x=>bins[Math.max(0,Math.min(32,Math.floor((x+.8)/.05)))]++);const f=(x,d)=>+x.toFixed(d);out[G[k]]={name:G[k],n:all.length,bins,med:f(100*med(e),1),mean:f(100*rr[0],2),up:+sh(e,x=>x>=.3),down:+sh(e,x=>x<=-.3),r:f(sp[0],3),re:f(2*sp[1],2),bad:+sh(s,x=>x<-1.5)}}
// difference heavy minus light, and by half
for(const [a,b] of [[3,0],[2,0]]){const d=rows.map(r=>mean(r.x.filter(x=>x[0]===a).map(x=>x[1]))-mean(r.x.filter(x=>x[0]===b).map(x=>x[1])));const h=d.length>>1;console.log('\n'+G[a]+' minus '+G[b],[d,d.slice(0,h),d.slice(h)].map(q=>{const z=nw(q);return pc(z[0])+' ± '+pc(2*z[1])}).join(' | '))}
const big=[].concat(...rows.map(r=>r.x.filter(x=>x[0]===3).map(x=>[x[2].toFixed(1),x[5],r.d]))).sort((a,b)=>a[0]-b[0]).slice(0,12);{const w=(j)=>[].concat(...rows.map(r=>r.x.map(x=>[x[j].toFixed(1),x[5],r.d,G[x[0]]]))).sort((a,b)=>a[0]-b[0]).slice(0,10).map(x=>x.join(' ')).join('; ');console.log('worst shorts, all:',w(2));console.log('worst longs, all:',w(3));const A2=[].concat(...rows.map(r=>r.x)),b=(j)=>{const q=A2.filter(x=>x[j]<-1.5);return (100*q.length/A2.length).toFixed(2)+'% average '+mean(q.map(x=>x[j])).toFixed(2)+'R'};console.log('beyond 1.5R, all groups: short',b(2),'long',b(3));const z=j=>{const q=nw(rows.map(r=>mean(r.x.map(x=>x[j]))));return q[0].toFixed(3)+' ± '+(2*q[1]).toFixed(3)};console.log('all cases R: short',z(2),'long',z(3))}console.log('worst shorts, 10+:',big.map(x=>x.join(' ')).join('; '));
if(MIN===5e6&&EVERY===1&&LAG===9)fs.writeFileSync(__dirname+'/data/si-'+HOLD+'-'+(STOP*100)+'.json',JSON.stringify(out));

if(process.argv[6])console.log('jumps',[...jumps].map(x=>x.join(' ')).join('; '));
