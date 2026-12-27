// The seven bets in order, on every fortnight (11 sessions) of every share while it was among the 300 most traded, all 128 ways the coin can fall between call and put.
// Usage: node 3-fortnights.js <folder>. Writes data/fortnights.json (histograms) and prints the table of the note.
const fs=require("fs"),L=require("./lib"),D=process.argv[2],A=L.load(D),{BETS}=require("./2-bets");
const {R}=JSON.parse(fs.readFileSync(D+"/bets.json")),b=fs.readFileSync(D+"/bets.bin"),ab=b.buffer.slice(b.byteOffset,b.byteOffset+b.length),h=new Uint16Array(ab,0,R*2),M=new Float32Array(ab,R*4,R*14);
const START=2636,GOAL=1e6,F=BETS.map(x=>x[4]),off=BETS.map(x=>x[5]);
const nv=A.I.findIndex(e=>e[0]==="NVDA"),LO=0,W=.05,NB=160; // bins of 0.05 in log10 from $1
function run(o){ // o: scale of the stakes, back: cents per dollar, only: company, skip, right: direction always right
 const H=new Float64Array(NB),r={n:0,w:0,mil:0,gone:0,up:0,ten:0,sum:0,yrs:{},milShare:{}};
 for(let r0=0;r0+10<R;r0++){const k=h[r0*2],d=h[r0*2+1];if(o.only!=null&&k!==o.only)continue;if(o.not!=null&&k===o.not)continue;if(h[(r0+10)*2]!==k||h[(r0+10)*2+1]!==d+10)continue;
  let ok=true;const g=[];for(let j=0;j<7;j++){const x=(r0+off[j])*14+j*2,c=M[x],p=M[x+1];if(!(c>=0&&p>=0)){ok=false;break}g.push([1-F[j]*o.s+F[j]*o.s*c*o.back,1-F[j]*o.s+F[j]*o.s*p*o.back])}if(!ok)continue;r.n++;
  const N=o.right?1:128;let hit=0;for(let m=0;m<N;m++){let v=START,top=0;for(let j=0;j<7;j++){v*=o.right?Math.max(g[j][0],g[j][1]):g[j][(m>>j)&1];if(v>top)top=v}
   const w=1/N;r.w+=w;r.sum+=v*w;if(top>=GOAL){r.mil+=w;hit+=w}if(v<500)r.gone+=w;if(v>START)r.up+=w;if(v>=START*10)r.ten+=w;H[Math.max(0,Math.min(NB-1,Math.floor(Math.log10(Math.max(v,1))/W)))]+=w}
  if(hit){const y=A.days[d].slice(0,4);r.yrs[y]=(r.yrs[y]||0)+hit;const s=A.I[k][0];r.milShare[s]=(r.milShare[s]||0)+hit}}
 r.H=[...H].map(x=>x/r.w);let a=0;r.q={};for(const p of [.05,.1,.25,.5,.75,.9,.95,.99,.999]){a=0;for(let i=0;i<NB;i++){if(a+r.H[i]>=p){r.q[p]=Math.pow(10,(i+(p-a)/r.H[i])*W);break}a+=r.H[i]}}return r}
const out={},line=(n,r)=>console.log(n.padEnd(34),"fortnights",r.n,"| million 1 in",r.mil?Math.round(r.w/r.mil):"never","("+(100*r.mil/r.w).toFixed(4)+"%)","| under $500",(100*r.gone/r.w).toFixed(1)+"%","| ahead",(100*r.up/r.w).toFixed(1)+"%","| x10",(100*r.ten/r.w).toFixed(2)+"%","| median",r.q[.5].toFixed(0),"p25",r.q[.25].toFixed(0),"p75",r.q[.75].toFixed(0),"p90",r.q[.9].toFixed(0),"p99",r.q[.99].toFixed(0),"mean",(r.sum/r.w).toFixed(0));
for(const [n,o] of [["all, fair",{s:1,back:1}],["all, 90 cents",{s:1,back:.9}],["all, 75 cents",{s:1,back:.75}],["NVDA, fair",{s:1,back:1,only:nv}],["NVDA, 90 cents",{s:1,back:.9,only:nv}],["others, fair",{s:1,back:1,not:nv}],["all, half stakes",{s:.5,back:1}],["all, tenth",{s:.1,back:1}],["all, tenth, 90",{s:.1,back:.9}],["always the right side, fair",{s:1,back:1,right:1}],["always right, NVDA",{s:1,back:1,right:1,only:nv}]]){const r=run(o);line(n,r);out[n]={n:r.n,H:r.H.map(x=>+x.toFixed(7)),q:r.q,mil:r.mil/r.w,gone:r.gone/r.w,up:r.up/r.w};if(n==="all, fair"||n==="NVDA, fair"){console.log("  by year",JSON.stringify(Object.fromEntries(Object.entries(r.yrs).map(([k,v])=>[k,+v.toFixed(1)]))));console.log("  by share",Object.entries(r.milShare).sort((a,b)=>b[1]-a[1]).slice(0,14).map(x=>x[0]+" "+(100*x[1]/r.mil).toFixed(0)+"%").join(", "))}}
fs.writeFileSync(__dirname+"/data/fortnights.json",JSON.stringify(out));
// the fortnight itself, with the directions of the post: put, call, put, call, put, put, put
for(let r0=0;r0<R;r0++)if(h[r0*2]===nv&&A.days[h[r0*2+1]]==="2026-11-11"){const dir=[1,0,1,0,1,1,1];let v=START;console.log("the fortnight itself:",dir.map((d,j)=>{const m=M[(r0+off[j])*14+j*2+d];v*=1-F[j]+F[j]*m;return BETS[j][0]+" x"+m.toFixed(2)+" -> $"+v.toFixed(0)}).join("; "))}
