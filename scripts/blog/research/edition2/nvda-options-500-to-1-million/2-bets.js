// The seven bets of the post, laid over every session of the 300 most traded US shares, 2016 to 2026: what one dollar in each option became.
// Usage: node 2-bets.js <folder with clean.bin> . Writes bets.bin (multiples) and prints the calibration.
// Price: Black-Scholes in trading time (252 days, a night = half a day, a session = the other half), volatility = the formula of 1-implied.js times one factor per bet,
// chosen so that a buyer who tosses a coin between call and put gets back exactly one dollar per dollar on average over all share-days.
const fs=require("fs"),L=require("./lib"),D=process.argv[2],A=L.load(D),TOP=+(process.argv[3]||300);
const B=[8.868,.147,.217,.414];
// name, night or day, trading days to the end at the purchase, delta, stake, day offset in the fortnight
exports.BETS=[["1",1,2,.06,.19,0],["2a",1,2,.26,.71,5],["2b",0,2.5,.32,.55,6],["3",1,3,.14,.48,7],["4a",1,3,.10,.21,8],["4b-e",0,2.5,.20,.61,9],["5",1,2,.10,.54,9]];
const N=(x)=>{const t=1/(1+.2316419*Math.abs(x)),d=.3989422804014327*Math.exp(-x*x/2),p=d*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x>0?1-p:p};
const inv=(p)=>{let a=-8,b=8;for(let i=0;i<60;i++){const m=(a+b)/2;N(m)<p?a=m:b=m}return(a+b)/2};
// price of a call or put, zero interest (a few days)
const call=(S,K,s)=>{if(s<1e-9)return Math.max(0,S-K);const a=(Math.log(S/K)+s*s/2)/s;return S*N(a)-K*N(a-s)},put=(S,K,s)=>call(S,K,s)-S+K;
const mult=(b,v,S0,S1)=>{const s=v*Math.sqrt(b[2]/252),s1=v*Math.sqrt((b[2]-.5)/252),z=b.z,Kc=S0*Math.exp(z*s+s*s/2),Kp=S0*Math.exp(-z*s+s*s/2);return[call(S1,Kc,s1)/call(S0,Kc,s),put(S1,Kp,s1)/put(S0,Kp,s)]};
exports.BETS.forEach(b=>b.z=-inv(b[3]));
if(require.main===module){
const days=A.days.length,dv=[],cnt=new Uint16Array(days);
// rank by 50-day average dollar volume
const per=Array.from({length:days},()=>[]);
for(let k=0;k<A.I.length;k++){const q=A.get(k),a=new Float32Array(q.N);let s=0;for(let i=0;i<q.N;i++){s+=q.x[i*5+3]*q.x[i*5+4];if(i>=50)s-=q.x[(i-50)*5+3]*q.x[(i-50)*5+4];a[i]=i>=251&&q.raw[i]>=12?s/50:0;if(a[i]>3e7)per[q.d[i]].push(a[i])}dv.push(a)}
const thr=per.map(p=>{if(p.length<TOP)return p.length?Math.min(...p):Infinity;p.sort((a,b)=>b-a);return p[TOP-1]});
const rows=[];let odd=[];
for(let k=0;k<A.I.length;k++){const q=A.get(k),n=q.N,r2=new Float64Array(n+1);for(let i=1;i<n;i++){const r=L.action(q.s,A.days[q.d[i]])?0:Math.log(q.x[i*5+3]/q.x[(i-1)*5+3]);r2[i+1]=r2[i]+r*r}
 for(let i=251;i<n-1;i++){if(!(dv[k][i]>=thr[q.d[i]])&&!(q.s==="NVDA"))continue;const rv=(m)=>Math.sqrt((r2[i+1]-r2[i+1-m])/m*252)*100;const next=q.d[i+1]-q.d[i]===1&&!L.action(q.s,A.days[q.d[i+1]]);
  // for the day bets: bought at the open of day i with the volatility known the evening before
  const v0=(B[0]+B[1]*rv(5)+B[2]*rv(20)+B[3]*rv(250))/100;const rvp=(m)=>Math.sqrt((r2[i]-r2[i-m])/m*252)*100,vd=i>251?(B[0]+B[1]*rvp(5)+B[2]*rvp(20)+B[3]*rvp(250))/100:v0;
  const c=q.x[i*5+3],o=q.x[i*5],o1=next?q.x[(i+1)*5]:NaN;if(next&&Math.abs(Math.log(o1/c))>.3)odd.push([q.s,A.days[q.d[i+1]],(100*(o1/c-1)).toFixed(0)]);
  rows.push(k,q.d[i],c,o1,o,c,v0,vd)}}
const R=rows.length/8;console.log("share-days",R,"companies",new Set(rows.filter((_,i)=>i%8===0)).size,"nights over 30%",odd.length);fs.writeFileSync(__dirname+"/data/odd.json",JSON.stringify(odd));
const out=new Float32Array(R*14),cal=[];
exports.BETS.forEach((b,j)=>{const mean=(m,step)=>{let s=0,n=0;for(let r=0;r<R;r+=step){const x=r*8,S0=b[1]?rows[x+2]:rows[x+4],S1=b[1]?rows[x+3]:rows[x+5],v=(b[1]?rows[x+6]:rows[x+7])*m;if(!(S1>0))continue;const y=mult(b,v,S0,S1);s+=(y[0]+y[1])/2;n++}return s/n};
 let lo=.3,hi=4;for(let i=0;i<14;i++){const m=(lo+hi)/2;mean(m,i<8?5:1)>1?lo=m:hi=m}const m=(lo+hi)/2;let sc=0,sp=0,n=0,lose=0,dbl=0,ten=0;const all=[];
 for(let r=0;r<R;r++){const x=r*8,S0=b[1]?rows[x+2]:rows[x+4],S1=b[1]?rows[x+3]:rows[x+5],v=(b[1]?rows[x+6]:rows[x+7])*m;if(!(S1>0)){out[r*14+j*2]=out[r*14+j*2+1]=NaN;continue}const y=mult(b,v,S0,S1);out[r*14+j*2]=y[0];out[r*14+j*2+1]=y[1];sc+=y[0];sp+=y[1];n++;for(const u of y){if(u<1)lose++;if(u>=2)dbl++;if(u>=10)ten++}if(r%9===0)all.push(y[0],y[1])}
 all.sort((a,b)=>a-b);cal.push(m);console.log("bet",b[0],b[1]?"night":"day","delta",b[3],"factor",m.toFixed(2),"call",(sc/n).toFixed(2),"put",(sp/n).toFixed(2),"| loses",(50*lose/n).toFixed(0)+"%","doubles",(50*dbl/n).toFixed(1)+"%","ten times",(50*ten/n).toFixed(2)+"%","median",L.q(all,.5).toFixed(2),"p99",L.q(all,.99).toFixed(1))});
const h=new Uint16Array(R*2);for(let r=0;r<R;r++){h[r*2]=rows[r*8];h[r*2+1]=rows[r*8+1]}
fs.writeFileSync(D+"/bets.bin",Buffer.concat([Buffer.from(h.buffer),Buffer.from(out.buffer)]));fs.writeFileSync(D+"/bets.json",JSON.stringify({R,cal}));}
