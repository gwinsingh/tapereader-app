// The original calculation: buy every venture-backed company at the close of its first day, hold 1 year (252 sessions) and 3 years (756).
// List: Jay Ritter's file of US listings (VC flag = 1, no ADRs). Left out here: SPACs, first trade under $5. Prices: Alpaca daily bars, exchange-listed, delisted names included.
// A company that leaves the exchange early is valued at its last exchange price; from then on the money sits in the S&P 500 fund (variant: in cash).
// Dividends of the companies are ignored, those of the funds counted. No trading costs. Output: data/listings.json
const fs=require("fs"),p=require("path");const rd=f=>JSON.parse(fs.readFileSync(p.join(__dirname,"data",f)));
const D=rd("scan.json"),T=D.days,ix={};T.forEach((d,i)=>ix[d]=i);const m=rd("match.json").out,X=rd("extra.json");
const fund=s=>{const j=rd(s+".json").chart.result[0],a=j.indicators.adjclose[0].adjclose,o={};j.timestamp.forEach((t,i)=>o[new Date(t*1000).toISOString().slice(0,10)]=a[i]);let l=null;return T.map(d=>l=o[d]||l);};
const SPY=fund("SPY"),IWO=fund("IWO");
const NEXT={SVMK:["MNTV",1],MNLO:["VYNE",1],TORC:["ACET",7],UMRX:["COGT",1],PROG:["BIOR",1],IMRA:["ELVN",4],HAIR:["VERO",15],TALS:["TRML",10],GRPH:["LENZ",7],DNAY:["TBIO",1],BWV:["ONCO",1],BLI:["CELL",1],BNGOU:["BNGO",1]};
const KNOWN={ROOT:18,CYN:100,TRNR:0,SGN:48};const F=[2,3,4,5,6,7,8,10,12,13,15,16,17,18,20,25,30,35,40,45,48,50,60,75,80,100];
function bars(o){let b=D.bars[o.s].filter(r=>r[0]>=o.i&&r[0]<=o.end);const e=NEXT[o.s];if(e){const y=(e[0]==="TBIO"?D.bars.TBIO.map(r=>[r[0],r[1],r[2]]):(X[e[0]]||[]).map(r=>[ix[r[0]],r[1],r[2]])).filter(r=>r[0]>o.end&&r[0]<o.i+800);
  if(y.length){let f=1;const r=y[0][1]/b[b.length-1][2];if(r>2.2||r<0.45)f=F.reduce((a,c)=>Math.abs(Math.log(c/r))<Math.abs(Math.log(a/r))?c:a,1);b=b.concat(y.map(q=>[q[0],q[1]/f,q[2]/f]));console.log("follow",o.s,"→",e[0],"ratio",r.toFixed(2),"factor",f);}}
 let sp=[];const f="D:/workspace/historical-data/alpaca/splits/"+o.s+".json";if(fs.existsSync(f))sp=JSON.parse(fs.readFileSync(f));if(e){const f2="D:/workspace/historical-data/alpaca/splits/"+e[0]+".json";if(fs.existsSync(f2))sp=sp.concat(JSON.parse(fs.readFileSync(f2)).filter(z=>z.ex_date>T[o.end]));if(e[0]==="ELVN")sp.push({ex_date:"2023-02-24",old_rate:4,new_rate:1});}let k=1;const out=[[b[0][0],b[0][1],b[0][2]]];
 for(let j=1;j<b.length;j++){const r=b[j][1]/b[j-1][2],e2=sp.find(z=>z.ex_date===T[b[j][0]]&&!(Math.abs(Math.log(r))<0.25&&Math.abs(Math.log(z.old_rate/z.new_rate))>0.5));if(e2)k*=e2.old_rate/e2.new_rate;else if(r>=4.5&&b[j-1][2]<1.6){const g=KNOWN[o.s]||F.reduce((a,c)=>Math.abs(Math.log(c/r))<Math.abs(Math.log(a/r))?c:a,2);k*=g;}
  out.push([b[j][0],b[j][1]/k,b[j][2]/k]);}return out;}
const med=a=>{a=a.slice().sort((x,y)=>x-y);const n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2;},mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const R=[];for(const o of m){if(/Acq|Acquisition|Hedosophia/.test(o.n))continue;const b=bars(o);if(b[0][1]<5)continue;const i=b[0][0],c0=b[0][2],o0=b[0][1];const last=b[b.length-1];
 const at=(h,base,mode)=>{const e=i+h;if(e>=T.length)return null;let r=b[0];for(const q of b){if(q[0]<=e)r=q;else break;}let v=r[2]/base;if(last[0]<e&&mode!=="cash"&&last[0]<T.length-3)v*=SPY[e]/SPY[last[0]];return v;};
 const path=[];for(let h=0;h<=756;h+=21){const v=at(h,c0);path.push(v==null?null:+v.toFixed(4));}
 R.push({d:o.d,n:o.n,s:o.s,sh:o.sh,c0,o0,gone:last[0]<T.length-3?T[last[0]]:null,y1:at(252,c0),y3:at(756,c0),y3c:at(756,c0,"cash"),y1o:at(252,o0),y3o:at(756,o0),s1:i+252<T.length?SPY[i+252]/SPY[i]:null,s3:i+756<T.length?SPY[i+756]/SPY[i]:null,g3:i+756<T.length?IWO[i+756]/IWO[i]:null,path,spath:path.map((_,k)=>i+21*k<T.length?SPY[i+21*k]/SPY[i]:null)});}
const pc=x=>((x-1)*100).toFixed(1)+"%",sh=(a,f)=>(100*a.filter(f).length/a.length).toFixed(1)+"%";
function rep(name,A){const a=A.filter(r=>r.y3!=null);if(!a.length)return;const y=a.map(r=>r.y3);const srt=a.slice().sort((x,z)=>z.y3-x.y3),k=Math.round(a.length*0.05);
 console.log(`${name}: n ${a.length} | 1y mean ${pc(mean(a.map(r=>r.y1)))} med ${pc(med(a.map(r=>r.y1)))} spy ${pc(mean(a.map(r=>r.s1)))} beat ${sh(a,r=>r.y1>r.s1)} | 3y mean ${pc(mean(y))} med ${pc(med(y))} spy ${pc(mean(a.map(r=>r.s3)))} iwo ${pc(mean(a.map(r=>r.g3)))} beatSPY ${sh(a,r=>r.y3>r.s3)} loss ${sh(a,r=>r.y3<1)} lost50 ${sh(a,r=>r.y3<0.5)} lost90 ${sh(a,r=>r.y3<0.1)} 3x+ ${sh(a,r=>r.y3>=3)} 5x+ ${sh(a,r=>r.y3>=5)} | cash-variant mean ${pc(mean(a.map(r=>r.y3c)))} | from open mean ${pc(mean(a.map(r=>r.y3o)))} | w/o top5%(${k}) ${pc(mean(srt.slice(k).map(r=>r.y3)))} gone ${a.filter(r=>r.gone&&ix[r.gone]<ix[r.d]+756).length}`);}
rep("ALL 2016-2023",R);for(let y=2016;y<=2023;y++)rep(""+y,R.filter(r=>r.d.startsWith(y)));
const full=R.filter(r=>r.y3!=null);rep("no 2020-21",full.filter(r=>!/^202[01]/.test(r.d)));
const o24=R.filter(r=>r.y1!=null&&r.d>="2024");console.log("2024-25 one year: n",o24.length,"mean",pc(mean(o24.map(r=>r.y1))),"med",pc(med(o24.map(r=>r.y1))),"spy",pc(mean(o24.map(r=>r.s1))),"beat",sh(o24,r=>r.y1>r.s1));
for(const y of ["2024","2025"]){const a=o24.filter(r=>r.d.startsWith(y));console.log(y,a.length,pc(mean(a.map(r=>r.y1))),pc(med(a.map(r=>r.y1))),pc(mean(a.map(r=>r.s1))))}
// what the winners supplied
const s=full.slice().sort((a,b)=>b.y3-a.y3);const tot=s.reduce((x,r)=>x+r.y3,0);let c=0,k=0;while(c<tot/2){c+=s[k].y3;k++;}console.log("half of all end money from top",k,"of",s.length,(100*k/s.length).toFixed(1)+"%");
let g=s.reduce((x,r)=>x+r.y3-1,0);console.log("total gain per $1 each",g.toFixed(1));console.log("top 15:",s.slice(0,15).map(r=>r.n+" "+r.d+" "+r.y3.toFixed(2)).join(" | "));console.log("bottom:",s.slice(-5).map(r=>r.n+" "+r.y3.toFixed(4)).join(" | "));
// bootstrap by listing month for the mean gap to SPY
const mo={};full.forEach(r=>(mo[r.d.slice(0,7)]=mo[r.d.slice(0,7)]||[]).push(r.y3-r.s3));const ks=Object.keys(mo);let sd=12345;const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648;};const bs=[];for(let q=0;q<5000;q++){let a=0,n=0;for(let j=0;j<ks.length;j++){const z=mo[ks[Math.floor(rnd()*ks.length)]];a+=z.reduce((x,y)=>x+y,0);n+=z.length;}bs.push(a/n);}bs.sort((a,b)=>a-b);console.log("gap to SPY",(100*mean(full.map(r=>r.y3-r.s3))).toFixed(1),"points; 95% range by month blocks",(100*bs[125]).toFixed(1),(100*bs[4874]).toFixed(1));
// median and quartile paths
const H=[...Array(37).keys()];const q=(a,f)=>{a=a.slice().sort((x,y)=>x-y);return a[Math.round(f*(a.length-1))];};const mp=H.map(h=>+(100*med(full.map(r=>r.path[h]))).toFixed(1)),sp=H.map(h=>+(100*mean(full.map(r=>r.spath[h]))).toFixed(1)),av=H.map(h=>+(100*mean(full.map(r=>r.path[h]))).toFixed(1));console.log("median path",mp.join(","));console.log("mean path",av.join(","));console.log("spy path",sp.join(","));console.log("beat SPY by month",H.filter(h=>h%3==0).map(h=>h+":"+sh(full,r=>r.path[h]>r.spath[h])).join(" "));
fs.writeFileSync(p.join(__dirname,"data/listings.json"),JSON.stringify(R));
