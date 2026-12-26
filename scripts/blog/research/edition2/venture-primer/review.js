// Reviewer's independent check of data/listings.json: ranges by listing month and by listing year, also for the median and the share that beat the index. Run: node review.js data/listings.json
const R=JSON.parse(require("fs").readFileSync(process.argv[2])).filter(r=>r.y3!=null);
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,med=a=>{a=a.slice().sort((x,y)=>x-y);const n=a.length;return n%2?a[n>>1]:(a[n/2-1]+a[n/2])/2};
let s=1;const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
console.log(R.length,R[0].d,R.map(r=>r.d).sort().slice(-1)[0],"dups",R.length-new Set(R.map(r=>r.n)).size, new Set(R.map(r=>r.s)).size);
function boot(R,key,f){const g={};R.forEach(r=>(g[key(r)]=g[key(r)]||[]).push(r));const k=Object.keys(g),o=[];for(let q=0;q<4000;q++){let a=[];for(let j=0;j<k.length;j++)a=a.concat(g[k[Math.floor(rnd()*k.length)]]);o.push(f(a));}o.sort((a,b)=>a-b);return [k.length,o[100].toFixed(3),o[3899].toFixed(3)]}
const S={gap:a=>mean(a.map(r=>r.y3-r.s3)),gapG:a=>mean(a.map(r=>r.y3-r.g3)),mean:a=>mean(a.map(r=>r.y3)),median:a=>med(a.map(r=>r.y3)),beat:a=>a.filter(r=>r.y3>r.s3).length/a.length,loss:a=>a.filter(r=>r.y3<1).length/a.length};
for(const n in S)console.log(n,S[n](R).toFixed(3),"month",boot(R,r=>r.d.slice(0,7),S[n]).join(" "),"year",boot(R,r=>r.d.slice(0,4),S[n]).join(" "));
const O=R.filter(r=>!/^202[01]/.test(r.d));for(const n in S)console.log("other six",n,S[n](O).toFixed(3),"month",boot(O,r=>r.d.slice(0,7),S[n]).join(" "),"year",boot(O,r=>r.d.slice(0,4),S[n]).join(" "));
const split=(m,h)=>a=>{const u=a.filter(r=>r.path[m]>1),d=a.filter(r=>r.path[m]<=1);const f=x=>mean(x.map(r=>r.path[h]/r.path[m]-r.spath[h]/r.spath[m]));return f(u)-f(d)};
for(const [m,h] of [[3,36],[6,12],[6,24],[6,36],[9,36],[12,36]])console.log("split",m,h,split(m,h)(R).toFixed(2),"month",boot(R,r=>r.d.slice(0,7),split(m,h)).join(" "),"year",boot(R,r=>r.d.slice(0,4),split(m,h)).join(" "));
const g=R.filter(r=>r.gone&&r.y3c&&true);const T=R.map(r=>r.gone);console.log("gone any",T.filter(Boolean).length);
// harsh: gone at below $1-equivalent (loss >50%) → 0
console.log("harsh mean",mean(R.map(r=>r.gone&&r.y3c<0.5?0:r.y3)).toFixed(3), "gone list low",R.filter(r=>r.gone&&r.y3c<0.5).length);
