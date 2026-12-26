// What an owner of S&P 500 shares (dividends in), of 20/30-year Treasuries, of Treasury bills and of gold got after each dated public statement; and the outcome of the 1982 testimony.
const {ret,bond}=require("./recipe.js"),fs=require("fs"),J=f=>JSON.parse(fs.readFileSync(__dirname+"/data/"+f+".json"));
const V=J("VFINX"),G=J("_GSPC"),U=J("VUSTX");const wb=J("wb");const csv=f=>fs.readFileSync(__dirname+"/data/fred_"+f+".csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(",")).filter(r=>r[1]&&r[1]!==".").map(r=>[r[0],+r[1]]);
const d30=csv("DGS30"),d10=csv("DGS10"),tb=csv("TB3MS"),cpi=csv("CPIAUCSL"),gdp=csv("A191RL1A225NBEA"),d20=csv("DGS20");
const at=(a,d,k)=>{let x=null;for(const r of a){if(r[0]<=d)x=r;else break}return x?x[k]:null};const add=(d,y)=>(+d.slice(0,4)+y)+d.slice(4);
const last="2026-12-24";
console.log("S&P close: low 1982-08-12",at(G,"1982-08-12",2),"testimony",at(G,"1982-10-20",2),"gain",((at(G,"1982-10-20",2)/at(G,"1982-08-12",2)-1)*100).toFixed(1));
let mn=1e9,md;G.filter(r=>r[0]>"1982-10-20").forEach(r=>{if(r[2]<mn){mn=r[2];md=r[0]}});console.log("lowest close after the testimony",md,mn,((mn/139.23-1)*100).toFixed(1));
console.log("10y / 30y yield 1982-08-12",at(d10,"1982-08-12",1),at(d30,"1982-08-12",1),"| 10-20",at(d10,"1982-10-20",1),at(d30,"1982-10-20",1),"| peak after",Math.max(...d30.filter(r=>r[0]>"1982-10-20").map(r=>r[1])),d30.filter(r=>r[0]>"1982-10-20").sort((a,b)=>b[1]-a[1])[0][0],"| 1986-08-29",at(d30,"1986-08-29",1));
console.log("3m bill avg",tb.filter(r=>r[0]>="1982-07"&&r[0]<"1983-03").map(r=>r.join(" ")).join("; "));
console.log("CPI yoy Dec",[1981,1982,1983,1984,1985].map(y=>y+":"+((at(cpi,y+"-12-01",1)/at(cpi,(y-1)+"-12-01",1)-1)*100).toFixed(1)).join(" "),"GDP",gdp.filter(r=>r[0]>="1980"&&r[0]<"1987").map(r=>r[0].slice(0,4)+":"+r[1]).join(" "));
console.log("gold avg",["1982-06","1982-10","1983-02","1983-12","1984-12"].map(k=>k+":"+(wb.find(r=>r[0]===k)||[])[1]).join(" "));
// long bond bought 20 Oct 1982 at the 30-year yield, rolled every month end (constant maturity)
function longTR(a,b){const pts=[a];let[y,m]=a.split("-").map(Number);for(;;){const e=new Date(Date.UTC(y,m,0)).toISOString().slice(0,10);if(e>=b)break;if(e>a)pts.push(e);if(++m>12){m=1;y++}}pts.push(b);let v=1;for(let i=1;i<pts.length;i++){const y0=at(d30,pts[i-1],1),y1=at(d30,pts[i],1),t=(new Date(pts[i])-new Date(pts[i-1]))/864e5/365.25;const r=y1/200,c=y0/200;let p=c*(1-Math.pow(1+r,-60))/r+Math.pow(1+r,-60);p*=Math.pow(1+r,2*t);v*=p}return v}
function bills(a,b){let v=1,d=new Date(a);while(d.toISOString().slice(0,10)<b){v*=1+at(tb,d.toISOString().slice(0,7)+"-01",1)/36500;d=new Date(+d+864e5)}return v}
const vf=(a,b)=>at(V,b,3)/at(V,a,3);
for(const n of [1,2,5,10]){const b=add("1982-10-20",n);console.log("from 1982-10-20,",n,"y: stocks",((vf("1982-10-20",b)-1)*100).toFixed(0)+"%","30y Treasury",((longTR("1982-10-20",b)-1)*100).toFixed(0)+"%","bills",((bills("1982-10-20",b)-1)*100).toFixed(0)+"%","gold",(((wb.find(r=>r[0]===b.slice(0,7))[1])/422.15-1)*100).toFixed(0)+"%")}
console.log("March to mid-1983 call: 30y from 1982-03-31 to 1983-06-30",((longTR("1982-03-31","1983-06-30")-1)*100).toFixed(0)+"%", "to 1983-05-04",((longTR("1982-03-31","1983-05-04")-1)*100).toFixed(0)+"%");
const C=JSON.parse(fs.readFileSync(__dirname+"/calls.json"));
console.log("\ncalls");for(const c of C){const o=[c.d,c.t];const f=y=>{const b=add(c.d,y);if(b>last)return"n/a";const n=y;return((Math.pow(vf(c.d,b),1/n)-1)*100).toFixed(1)};let lo=1,pk=0;const x0=at(V,c.d,3);V.filter(r=>r[0]>c.d&&r[0]<=add(c.d,1)).forEach(r=>lo=Math.min(lo,r[3]/x0));
 console.log(c.d,"|",c.t,"| 1y",f(1),"3y/yr",f(3),"5y/yr",f(5),"| worst in 1y",((lo-1)*100).toFixed(1),"| to date total",((vf(c.d,last)-1)*100).toFixed(0)+"%","| bills 1y",add(c.d,1)<=last?((bills(c.d,add(c.d,1))-1)*100).toFixed(1):"-","| gold 1y",(()=>{const g=J("GC_F");return at(g,add(c.d,1),2)&&add(c.d,1)<=last&&c.d>"2001"?((at(g,add(c.d,1),2)/at(g,c.d,2)-1)*100).toFixed(1):"-"})())}
// every start: how often does the market rise over the next 1, 3, 5 years?
for(const n of [1,3,5]){let u=0,t=0;V.forEach(r=>{const b=add(r[0],n);if(b<=last){t++;if(at2(b)>r[3])u++}});console.log("share of all days since 1980 with a higher value",n,"years later",(100*u/t).toFixed(0)+"%")}
function at2(d){let lo=0,hi=V.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(V[m][0]<=d)lo=m;else hi=m-1}return V[lo][3]}
