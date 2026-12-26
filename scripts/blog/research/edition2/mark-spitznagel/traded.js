// Real option indices (Cboe) against the index with dividends, less exposure, and a trend filter, on the same months.
const {retB,me}=require("./windows.js");const fs=require("fs"),A=require("./data/annual.json");
const J=n=>{const o={};require("./data/"+n+".json").forEach(r=>o[r[0].slice(0,7)]=r[1]);return o};
const bill={};fs.readFileSync(__dirname+"/data/TB3MS.csv","utf8").trim().split(/\r?\n/).slice(1).forEach(l=>{const [d,v]=l.split(",");bill[d.slice(0,7)]=+v});
const lastBill=Object.values(bill).pop();const rf=k=>Math.pow(1+(bill[k]!=null?bill[k]:+k.slice(0,4)<1934?(A.find(r=>r[0]==+k.slice(0,4))||[0,0,2])[2]:lastBill)/100,1/12);
const R={};retB.forEach(r=>R[r[0]]=r[1]);const M=retB.map(r=>r[0]);
const cost=k=>{const y=+k.slice(0,4);return y<1975?.01:y<2001?.005:.001};
// trend: hold the index in month t if the close of month t-1 is above the average of the last 10 month-end closes; else bills. Price index, one-way cost at each switch.
const K=Object.keys(me).sort();function trend(costf){const o={};let pos=1;for(let i=1;i<K.length;i++){let want=pos;if(i>=10){let a=0;for(let j=i-10;j<i;j++)a+=me[K[j]];want=me[K[i-1]]>a/10?1:0}let x=want?R[K[i]]:rf(K[i]);if(want!==pos)x*=1-costf(K[i]);pos=want;o[K[i]]=[x,want]}return o}
const T=trend(cost),T0=trend(()=>0);
const idx=o=>{const r={},k=Object.keys(o).sort();for(let i=1;i<k.length;i++)r[k[i]]=o[k[i]]/o[k[i-1]];return r};
const PP=idx(J("pput")),P3=idx(J("pput3m")),VX=idx(J("vxth")),CZ=idx(J("cllz")),TL=(()=>{const o={};require("./data/tail.json").forEach(r=>o[r[0].slice(0,7)]=r[2]);return idx(o)})();
const mix=w=>k=>w*R[k]+(1-w)*rf(k);
function st(f,a,b){let v=1,p=1,dd=0,ws=1,n=0,ks=M.filter(k=>k>=a&&k<=b);ks.forEach(k=>{const x=typeof f==="function"?f(k):f[k];if(x==null||isNaN(x))throw k;v*=x;n++;p=Math.max(p,v);dd=Math.min(dd,v/p-1);ws=Math.min(ws,x)});return{g:(Math.pow(v,12/n)-1)*100,dd:dd*100,ws:(ws-1)*100,v,n}}
const show=(n,f,a,b)=>{const s=st(f,a,b);console.log(n.padEnd(34),a,b,"growth",s.g.toFixed(2),"worst fall",s.dd.toFixed(1),"worst month",s.ws.toFixed(1),"$1→",s.v.toFixed(2));return s};
module.exports={R,rf,T,T0,PP,P3,VX,CZ,TL,mix,st,M,me,K};
if(require.main===module){
const E="2026-11";
for(const [a,b] of [["1986-07",E],["1986-07","2006-12"],["2007-01",E]]){console.log("");show("Index",R,a,b);show("PPUT 5% below, monthly",PP,a,b);show("CLLZ zero-cost collar",CZ,a,b);for(const w of [.5,.6,.7,.8,.9])show("Index "+w*100+"% + bills",mix(w),a,b);show("10-month filter, cost",k=>T[k][0],a,b);show("10-month filter, no cost",k=>T0[k][0],a,b)}
console.log("");for(const [a,b] of [["2006-04",E],["2004-04",E]]){show("Index",R,a,b);if(a=="2006-04")show("VXTH",VX,a,b);show("PPUT",PP,a,b);show("PPUT3M",P3,a,b);show("Index 80",mix(.8),a,b);show("filter",k=>T[k][0],a,b)}
console.log("");{const a="2017-05";show("Index",R,a,E);show("TAIL fund alone",TL,a,E);show("90/10 TAIL monthly",k=>.9*R[k]+.1*TL[k],a,E);show("90/10 bills",mix(.9),a,E);show("filter",k=>T[k][0],a,E);show("PPUT",PP,a,E)}
console.log("");for(const [a,b] of [["1928-01",E],["1928-11",E],["1950-01",E],["1928-11","1949-12"],["1950-01","1999-12"],["2000-01",E]]){show("Index",R,a,b);show("Index 80",mix(.8),a,b);show("Index 60",mix(.6),a,b);if(a!="1928-01"){show("filter cost",k=>T[k][0],a,b);show("filter no cost",k=>T0[k][0],a,b)}console.log("")}
let sw=0,p=1,inn=0,n=0;M.filter(k=>k>="1928-11"&&k<=E).forEach(k=>{n++;inn+=T[k][1];if(T[k][1]!=p)sw++;p=T[k][1]});console.log("switches",sw,"months",n,"invested",(inn/n*100).toFixed(0)+"%");
// year by year
console.log("\nyear index pput filter vxth tail");for(let y=1987;y<=2026;y++){const e=f=>{let v=1,ok=1;M.filter(k=>k.startsWith(y+"-")&&k<="2026-12").forEach(k=>{const x=typeof f==="function"?f(k):f[k];x==null?ok=0:v*=x});return ok?((v-1)*100).toFixed(1):"-"};console.log(y,e(R),e(PP),e(k=>T[k][0]),e(VX),e(TL))}}
