// Reviewer's check of draws.js: another seed, other periods, a dividend allowance for the shares that left, and yearly gaps against SPY.
const M=JSON.parse(require('fs').readFileSync(__dirname+'/data/members.json'));const names=Object.keys(M.g),G=names.map(s=>M.g[s]);
let sd=4242;const rnd=()=>{sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=(n,N)=>{const s=new Set();while(s.size<n)s.add(Math.floor(rnd()*N));return[...s]};
const ix=k=>M.mon.indexOf(k);console.log(M.mon[0],M.mon[M.mon.length-1],M.mon.length);
function run(lbl,F,spy){const mean=F.reduce((a,b)=>a+b)/F.length;console.log('\n'+lbl,'N',F.length,'mean',mean.toFixed(2),'spy',spy.toFixed(2),'beat',F.filter(x=>x>spy).length,'above mean',F.filter(x=>x>mean).length);
 for(const n of[1,3,5,10,20,50]){let b=0,h=0;const R=20000;const a=[];for(let r=0;r<R;r++){let v=0;for(const i of pick(n,F.length))v+=F[i];v/=n;a.push(v);if(v>spy)b++;if(v<spy/2)h++}a.sort((x,y)=>x-y);console.log(n,'beat',(b/R*100).toFixed(0)+'%','half',(h/R*100).toFixed(1)+'%',a[R*.05|0].toFixed(2),a[R*.95|0].toFixed(2))}}
function per(a,b){const A=ix(a),B=ix(b);const F=[];G.forEach((g,i)=>{if(g[A]>0&&!(M.end[names[i]]&&M.end[names[i]]<=a))F.push(g[B]/g[A])});run(a+' to '+b,F,M.spy[B]/M.spy[A])}
per('2015-12','2026-12');per('2015-12','2020-12');per('2020-12','2026-12');per('2015-12','2019-12');per('2021-12','2026-12');
// dividend sensitivity: +2.5%/yr for shares that left, up to end
const T=M.mon.length-1;run('with 2.5% a year added to the leavers',G.map((g,i)=>g[T]*(M.end[names[i]]?Math.pow(1.025,ix(M.end[names[i]])/12):1)),M.spy[T]);console.log('leavers',Object.keys(M.end).length,'zero',G.filter(g=>g[T]===0).length);
// yearly gap ten random vs SPY
const E=[0];for(let i=1;i<=T;i++)if(M.mon[i].endsWith('-12'))E.push(i);
for(const n of[1,5,10,20,50]){let c=0,t=0,sq=0,s=0;const py=[];for(let y=1;y<E.length;y++){const al=[];G.forEach((g,i)=>{if(g[E[y-1]]>0&&!(M.end[names[i]]&&M.end[names[i]]<=M.mon[E[y-1]]))al.push(g[E[y]]/g[E[y-1]]-1)});const m=M.spy[E[y]]/M.spy[E[y-1]]-1;let cy=0;for(let r=0;r<4000;r++){let v=0;for(const i of pick(n,al.length))v+=al[i];const d=(v/n-m)*100;s+=d;sq+=d*d;t++;if(Math.abs(d)>=20){c++;cy++}}py.push((cy/40).toFixed(0))}console.log('vs SPY one year n',n,'sd',Math.sqrt(sq/t-(s/t)**2).toFixed(1),'beyond20',(c/t*100).toFixed(1)+'%',py.join(' '))}
console.log('NVDA etc',Object.keys(M.end).map(k=>k+' '+M.end[k]).join(', ').slice(0,1500));
