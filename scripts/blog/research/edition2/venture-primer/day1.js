// First-day high of each of the 549 (daily bar), then: first print to first close; how many ever closed above that high within 756 sessions. Output data/day1.txt
const fs=require("fs"),z=require("zlib"),p=require("path");const src=fs.readFileSync(p.join(__dirname,"listings.js"),"utf8");
const cut=src.slice(0,src.indexOf("const R=[];for(const o of m)"));
const run=new Function("require","__dirname","console",cut+";return {T,m,bars,ix,SPY,med,mean};");const {T,m,bars,ix,SPY,med,mean}=run(require,__dirname,{log(){}});
const L=JSON.parse(fs.readFileSync(p.join(__dirname,"data/listings.json"))).filter(r=>r.y3!=null);const by={};m.forEach(o=>by[o.s+o.d]=o);
const cache={};const day=d=>cache[d]||(cache[d]=z.gunzipSync(fs.readFileSync("D:/workspace/historical-data/alpaca/1d/"+d.slice(0,4)+"/"+d+".csv.gz")).toString());
const out=[];for(const r of L){const o=by[r.s+r.d];const b=bars(o);const d=T[b[0][0]];const t=day(d),i=t.indexOf("\n"+r.s+",");const c=t.slice(i+1,t.indexOf("\n",i+1)).split(",");const hi=+c[2],lo=+c[3];
 const b3=b.filter(q=>q[0]<=b[0][0]+756);const cr=b3.slice(1).find(q=>q[2]>hi);const mx=Math.max(...b3.map(q=>q[2]));
 out.push({n:r.n,s:r.s,d,o:b[0][1],c:b[0][2],hi,lo,cross:cr?cr[0]-b[0][0]:null,end:r.y3*b[0][2]/hi,mx,oc:b[0][2]/b[0][1]-1});}
const N=out.length,q=(a,f)=>{a=a.slice().sort((x,y)=>x-y);return a[Math.round(f*(a.length-1))]};
console.log("n",N,"open>close",out.filter(x=>x.oc<0).length,"flat",out.filter(x=>x.oc===0).length,"mean oc",mean(out.map(x=>x.oc)),"med",med(out.map(x=>x.oc)));
console.log("range hi/lo-1 med",med(out.map(x=>x.hi/x.lo-1)),"close below high med",med(out.map(x=>x.c/x.hi-1)));
const C=out.filter(x=>x.cross!=null);console.log("ever closed above first-day high in 3y",C.length,"within 5",C.filter(x=>x.cross<=5).length,"21",C.filter(x=>x.cross<=21).length,"63",C.filter(x=>x.cross<=63).length,"126",C.filter(x=>x.cross<=126).length,"252",C.filter(x=>x.cross<=252).length,"med",med(C.map(x=>x.cross)));
console.log("never",N-C.length,"below high at 3y end",out.filter(x=>x.end<1).length,"med end/high",med(out.map(x=>x.end)));
const y=out.filter(x=>!/^202[01]/.test(x.d));console.log("other six: n",y.length,"never",y.filter(x=>x.cross==null).length);
const f=[];for(const x of out){const l=L.find(r=>r.s===x.s&&r.n===x.n);f.push([l.y3*x.c/x.o,l.s3])}console.log("from open y3 med",med(f.map(a=>a[0])),"beat",f.filter(a=>a[0]>a[1]).length);
console.log(out.filter(x=>x.s==="ABNB"));const a=L.find(r=>r.s==="ABNB");console.log(a.y1,a.y3,a.s3,JSON.stringify(a.path));
// Second chance: did it later close below its first close? within 21, 63, 252 sessions; also for the later index-beaters and five-baggers
const S=[];for(const r of L){const o=by[r.s+r.d],b=bars(o),c0=b[0][2];const f=b.slice(1).find(q=>q[2]<c0);S.push({k:f?f[0]-b[0][0]:1e9,beat:r.y3>r.s3,five:r.y3>=5,early:(()=>{let n=b.slice(1).filter(q=>q[0]<=b[0][0]+252);return Math.min(...n.map(q=>q[2]))/c0})()});}
for(const [n,A] of [["all",S],["beat",S.filter(x=>x.beat)],["five",S.filter(x=>x.five)]])console.log("later close below first close:",n,A.length,"in 21",A.filter(x=>x.k<=21).length,"63",A.filter(x=>x.k<=63).length,"252",A.filter(x=>x.k<=252).length,"median lowest close in year one vs first close",med(A.map(x=>x.early)).toFixed(3));
// Yardstick: the same count from the close of session 127 instead of the first close
{let a=0,n=0,h=0;for(const r of L){const o=by[r.s+r.d],b=bars(o);if(b.length<150)continue;const c=b[126][2];n++;if(b.slice(127,148).some(q=>q[2]<c))a++;}console.log("yardstick, start at session 127: below that close within 21 sessions",a,"of",n);}
