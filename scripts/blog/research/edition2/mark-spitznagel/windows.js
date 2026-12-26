// The same cartoon, but the insurance year may start in any month. Two data sets: (A) Shiller monthly average prices with dividends, 1917-2016, as his
// Part Two describes ("100 years of annual data, rolled monthly"); (B) month-end closes of the S&P 500 with Shiller's dividends, 1928-2025.
const fs=require("fs");const sh=fs.readFileSync(__dirname+"/data/shiller.csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(",")).map(r=>[r[0].slice(0,7),+r[1],r[2]?+r[2]:null]);
let last=null;sh.forEach(r=>{if(r[2]==null)r[2]=last;else last=r[2]});
const spx=require("./data/spx.json"),sptr=require("./data/sptr.json");
const me={};spx.forEach(r=>me[r[0].slice(0,7)]=r[1]);const mt={};sptr.forEach(r=>mt[r[0].slice(0,7)]=r[1]);
const div={};sh.forEach(r=>div[r[0]]=r[2]);
// monthly total returns
const retA=[];for(let i=1;i<sh.length;i++)retA.push([sh[i][0],(sh[i][1]+sh[i][2]/12)/sh[i-1][1]]);
const ks=Object.keys(me).sort(),retB=[];for(let i=1;i<ks.length;i++){const a=ks[i-1],b=ks[i];retB.push([b,mt[a]&&mt[b]?mt[b]/mt[a]:(me[b]+(div[b]||last)/12)/me[a]])}
module.exports={retA,retB,me,mt,div};
if(require.main===module){
 const run=(ret,y0,y1,share,m,lim,k)=>{ // years starting in month k (1..12)
  const o=[];let i=ret.findIndex(r=>r[0]===y0+"-"+String(k).padStart(2,"0"));for(;i>=0&&i+12<=ret.length;i+=12){let x=1;for(let j=0;j<12;j++)x*=ret[i+j][1];if(ret[i+11][0].slice(0,4)>y1)break;o.push(x)}
  let s=0,b=0,h=0;o.forEach(x=>{const hit=x<=1-lim;h+=hit;s+=Math.log((1-share)*x+(hit?share*(1+m):0));b+=Math.log(x)});return{n:o.length,h,x:(Math.exp(s/o.length)-1)*100,b:(Math.exp(b/o.length)-1)*100,o}};
 const need=(ret,a,b,k,share,lim)=>{let lo=0,hi=500;for(let i=0;i<60;i++){const m=(lo+hi)/2,q=run(ret,a,b,share,m,lim,k);q.x<q.b?lo=m:hi=m}return hi>499?null:hi};
 for(const [nm,ret,a,b] of [["A Shiller 1917-2016",retA,"1917","2016"],["B month-end 1928-2025",retB,"1928","2025"],["B 1928-2016",retB,"1928","2016"],["B 1950-2025",retB,"1950","2025"]]){
  console.log("\n"+nm);const d9=[],d10=[],nd=[];let H=0,N=0;
  for(let k=1;k<=12;k++){const q=run(ret,a,b,.03,9,.15,k),t=run(ret,a,b,.03,10,.15,k),n=need(ret,a,b,k,.03,.15);H+=q.h;N+=q.n;d9.push(q.x-q.b);d10.push(t.x-t.b);nd.push(n);console.log("start month",k,"n",q.n,"hits",q.h,"index",q.b.toFixed(2),"9x",(q.x-q.b).toFixed(2),"10x",(t.x-t.b).toFixed(2),"need",n&&n.toFixed(1))}
  const av=z=>z.reduce((s,v)=>s+v,0)/z.length;console.log("avg",av(d9).toFixed(2),av(d10).toFixed(2),"share of years in bucket",(H/N*100).toFixed(1)+"%","median need",nd.slice().sort((x,y)=>x-y)[5].toFixed(1),nd.slice().sort((x,y)=>x-y)[6].toFixed(1))
 }}
