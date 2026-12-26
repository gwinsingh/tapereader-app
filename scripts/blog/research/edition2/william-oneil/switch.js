// The market rule as a switch for an index holder: in at the close of a follow-through day, out at the close of the session when (a) the low of the attempt is
// undercut, or (b) the distribution count reaches K. Buy and hold and a 200-day line as comparisons. Price only (no dividends), cash earns three-month Treasury bills (FRED TB3MS); both stated.
const {load}=require("./ftd.js");const {counts}=require("./dist.js");
const fsx=require("fs"),TB={};fsx.readFileSync(require("path").join(__dirname,"data","TB3MS.csv"),"utf8").trim().split("\n").slice(1).forEach(l=>{const [d,v]=l.split(",");TB[d.slice(0,7)]=+v;});let lastTB=4;const bill=d=>{const v=TB[d.slice(0,7)];if(v!=null)lastTB=v;return Math.pow(1+lastTB/100,1/252);};
function stats(b,st,pos,sw){let e=1,pk=1,dd=0,inn=0,on=1,off=1;for(let i=st+1;i<b.length;i++){const m=b[i][4]/b[i-1][4];if(pos[i-1]){e*=m;on*=m;inn++;}else{e*=bill(b[i][0]);off*=m;}pk=Math.max(pk,e);dd=Math.min(dd,e/pk-1);}
 const y=(Date.parse(b[b.length-1][0])-Date.parse(b[st][0]))/31557600000;return {cagr:((Math.pow(e,1/y)-1)*100).toFixed(1),dd:(dd*100).toFixed(0),inn:(100*inn/(b.length-st-1)).toFixed(0)+"%",trades:sw,mult:e.toFixed(1),onYr:((Math.pow(on,252/Math.max(1,inn))-1)*100).toFixed(1),offYr:((Math.pow(off,252/Math.max(1,b.length-st-1-inn))-1)*100).toFixed(1)};}
function sw(b,st,{th=1.25,K=6,fallExit=true}={}){const {c}=counts(b);const pos=new Array(b.length).fill(0);let on=1,lo=null,day=0,n=0,since=st;
 for(let i=st;i<b.length;i++){ if(on){ let hit=false; if(lo!=null&&b[i][3]<b[lo][3])hit=true; let k=0; if(K<90){k=c[i];if(i-since<25){k=0;for(let q=since+1;q<=i;q++)if((b[q][4]/b[q-1][4]-1)*100<=-0.2&&b[q][5]>b[q-1][5])k++;}} if(k>=K)hit=true;
   if(hit){on=0;n++;lo=i;day=0;}}
  else { if(b[i][3]<b[lo][3]){lo=i;day=b[i][4]>b[i-1][4]?1:0;} else if(day===0){if(b[i][4]>b[i-1][4])day=1;} else day++;
   if(day>=4&&(b[i][4]/b[i-1][4]-1)*100>=th&&b[i][5]>b[i-1][5]){on=1;since=i;}}
  pos[i]=on;}
 return [pos,n];}
for(const s of ["GSPC","IXIC"])for(const f of s==="GSPC"?["1951-01-02","1989-01-03","2010-01-04"]:["1985-10-01","2010-01-04"]){const b=load(s),st=b.findIndex(x=>x[0]>=f);
 console.log(s,b[st][0]);console.log("  hold       ",JSON.stringify(stats(b,st,b.map(()=>1),0)));
 for(const K of [5,6,99])for(const th of [1.25,1.7]){const [p,n]=sw(b,st,{K,th});console.log("  switch K",K,"th",th,JSON.stringify(stats(b,st,p,n)));}
 let n=0;const p=b.map((x,i)=>{if(i<200)return 0;let q=0;for(let k=i-199;k<=i;k++)q+=b[k][4];return x[4]>q/200?1:0;});for(let i=st+1;i<b.length;i++)if(p[i]<p[i-1])n++;console.log("  200-day    ",JSON.stringify(stats(b,st,p,n)));}
