// Data for the interactive figures: hourly NVDA bars of the ten days; 1,000 other fortnights of NVDA and 1,000 of other shares (seven multiples each, coin already tossed);
// the shares of accounts per bucket for the crowd figure; simulated paths for the cover. Usage: node 7-pack.js <folder>. Fixed seeds.
const fs=require("fs"),L=require("./lib"),D=process.argv[2],A=L.load(D),{BETS}=require("./2-bets");
const {R}=JSON.parse(fs.readFileSync(D+"/bets.json")),b=fs.readFileSync(D+"/bets.bin"),ab=b.buffer.slice(b.byteOffset,b.byteOffset+b.length),h=new Uint16Array(ab,0,R*2),M=new Float32Array(ab,R*4,R*14);
const F=BETS.map(x=>x[4]),off=BETS.map(x=>x[5]),nv=A.I.findIndex(e=>e[0]==="NVDA");
function rng(s){s|=0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
// ---- hourly bars
// the 5-minute file has a few impossible highs and lows: every bar is held inside the day's official range
const dy=JSON.parse(fs.readFileSync(__dirname+"/data/NVDA_1d.json")).chart.result[0],DR={};dy.timestamp.forEach((t,i)=>{const z=dy.indicators.quote[0];DR[new Date((t-18000)*1000).toISOString().slice(0,10)]=[z.low[i],z.high[i]]});
const y=JSON.parse(fs.readFileSync(__dirname+"/data/NVDA_5m.json")).chart.result[0],q=y.indicators.quote[0],off5=-18000,H=[];
y.timestamp.forEach((t,i)=>{if(q.close[i]==null)return;const d=new Date((t+off5)*1000),day=d.toISOString().slice(0,10),m=d.getUTCHours()*60+d.getUTCMinutes();if(m<570||m>=960||day<"2026-11-09"||day>"2026-11-25")return;const k=day+" "+Math.floor((m-570)/60);const hi=Math.min(DR[day][1],q.high[i]),lo=Math.max(DR[day][0],q.low[i]);if(hi<q.high[i]-.05||lo>q.low[i]+.05)console.log('held inside the day',day,k,q.high[i],q.low[i],DR[day]);const z=H[H.length-1];if(z&&z.k===k){z.h=Math.max(z.h,hi);z.l=Math.min(z.l,lo);z.c=q.close[i]}else H.push({k,o:q.open[i],h:hi,l:lo,c:q.close[i]})});
const bars=H.map(z=>[z.k,+z.o.toFixed(2),+z.h.toFixed(2),+z.l.toFixed(2),+z.c.toFixed(2)]);console.log("hourly bars",bars.length);["2026-11-09","2026-11-10","2026-11-11","2026-11-12","2026-11-13","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-23","2026-11-24","2026-11-25"].forEach(d=>{const i=bars.findIndex(z=>z[0].startsWith(d)),z=bars.filter(z=>z[0].startsWith(d));console.log(d,"first",i,"n",z.length,"o",z[0][1],"c",z[z.length-1][4])});
// ---- starts that hold a whole fortnight
const ok=(r)=>{if(r+10>=R||h[(r+10)*2]!==h[r*2]||h[(r+10)*2+1]!==h[r*2+1]+10)return false;for(let j=0;j<7;j++)if(!(M[(r+off[j])*14+j*2]>=0))return false;return true};
const code=(m)=>{const v=Math.min(8099,Math.round(400*Math.log2(1+8*m)));return String.fromCharCode(35+Math.floor(v/90)%90)+String.fromCharCode(35+v%90)}; // two characters, no quote or backslash problem: 34 and 92 handled below
const esc=(s)=>s.replace(/\\/g,"~");// 92 becomes 126 (never produced: 35+89=124)
const pick=(cond,n,seed)=>{const g=rng(seed),all=[];for(let r=0;r<R;r++)if(cond(r)&&ok(r))all.push(r);const out=[];for(let i=0;i<n;i++)out.push(all[Math.floor(g()*all.length)]);return out.map(r=>BETS.map((_,j)=>M[(r+off[j])*14+j*2+(g()<.5?0:1)]))};
const nvS=pick(r=>h[r*2]===nv&&A.days[h[r*2+1]]<"2026-10-20",1000,11),otS=pick(r=>h[r*2]!==nv,1000,12);
const fin=(S)=>S.map(x=>x.reduce((v,m,j)=>v*(1-F[j]+F[j]*m),2636)).sort((a,b)=>a-b);for(const [n,s] of [["NVDA",nvS],["other",otS]]){const f=fin(s);console.log(n,"sample median",L.q(f,.5).toFixed(0),"under 500",f.filter(v=>v<500).length,"best",f[f.length-1].toFixed(0))}
const enc=(S)=>esc(S.map(x=>x.map(code).join("")).join(""));
// ---- buckets of the crowd figure: a million touched, then the last value
const E=[0,250,500,1000,2636,5000,10000,25000,100000,1e99];
const crowd={};for(const [who,cond] of [["all",()=>true],["nv",r=>h[r*2]===nv]])for(const s of [1,.5,.1])for(const back of [1,.9,.75]){const c=new Float64Array(10);let w=0;const fine=new Float64Array(4000);for(let r=0;r<R;r++){if(!cond(r)||!ok(r))continue;w++;const g=F.map((f,j)=>{const x=(r+off[j])*14+j*2;return[1-f*s+f*s*M[x]*back,1-f*s+f*s*M[x+1]*back]});for(let m=0;m<128;m++){let v=2636,t=0;for(let j=0;j<7;j++){v*=g[j][(m>>j)&1];if(v>t)t=v}if(t>=1e6)c[9]++;else{let k=0;while(v>=E[k+1])k++;c[k]++}fine[Math.min(3999,Math.floor(Math.log10(Math.max(1,v))*500))]++}}let acc=0,mi=0;while(acc+fine[mi]<w*64)acc+=fine[mi++];const med=Math.round(Math.pow(10,(mi+(w*64-acc)/fine[mi])/500));crowd[who+"|"+s+"|"+back]={p:[...c].map(x=>+(x/w/128).toFixed(9)),med};console.log(who,s,back,"median",med,[...c].map(x=>(1e4*x/w/128).toFixed(1)).join(" "))}
// ---- cover: 90 paths of other shares
const g=rng(5),cov=pick(r=>h[r*2]!==nv,90,24).map(x=>{let v=2636;return[v].concat(x.map((m,j)=>v*=1-F[j]+F[j]*m)).map(v=>+Math.log10(v).toFixed(2))});console.log("cover: ends above start",cov.filter(p=>p[7]>3.42).length,"best",Math.max(...cov.map(p=>p[7])));
fs.writeFileSync(__dirname+"/data/pack.json",JSON.stringify({bars,nv:enc(nvS),ot:enc(otS),crowd,cov}));
// ---- into the modules
const J=(x)=>JSON.stringify(x),src=(f)=>fs.readFileSync(__dirname+"/"+f+".src.js","utf8"),put=(f,s)=>fs.writeFileSync(__dirname+"/../../../interactive/nvda-options-500-to-1-million-"+f+".js",s);
put("seat",src("seat").replace("/*BARS*/[]",()=>J(bars)).replace('/*NV*/""',()=>J(enc(nvS))).replace('/*OT*/""',()=>J(enc(otS))));
put("crowd",src("crowd").replace("/*CROWD*/{}",()=>J(crowd)));put("cover",src("cover").replace("/*COV*/[]",()=>J(cov)));
