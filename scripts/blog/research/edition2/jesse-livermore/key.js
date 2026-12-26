// "Sit through the move", 1926-2026: the swing rule of his Market Key on the whole US market, in percent.
// Data: Kenneth French daily factors (CRSP value-weighted market with dividends; T-bill return when out). node key.js <F-F_Research_Data_Factors_daily.csv>
// Rule, for a swing size w (his 6 points) and a confirmation w/2 (his 3 points):
//   Long.  A fall of w or more from the last high starts a reaction; its lowest close is the pivotal point. New high by w/2 above the old one: the trend resumes, forget the reaction.
//          After a rally of w or more off that low (a "natural rally" that fails): sold when the market closes w/2 below the low. Also sold when it simply falls 2w from the high (no rally ever came).
//   Out.   Mirror image: bought when it closes w/2 above the last rally high after a reaction of w held, or 2w above the low.
//   Dealt at the next day's close (one day late). Cost per switch 0.1% (and 0.5% as a stress).
const fs=require("fs");const L=fs.readFileSync(process.argv[2],"utf8").split(/\r?\n/).filter(l=>/^\d{8},/.test(l)).map(l=>l.split(",").map(s=>s.trim()));
const D=L.map(l=>l[0]),M=L.map(l=>(+l[1]+ +l[4])/100),F=L.map(l=>+l[4]/100),n=D.length;const P=[];let p=100;for(const r of M){p*=1+r;P.push(p)}
const T=(d)=>Date.parse(d.replace(/(....)(..)(..)/,"$1-$2-$3")),Y=(a,b)=>(T(D[b-1])-T(D[a]))/31557600000;
function run(w,cost,from=0,to=n){let long=true,hi=P[from],lo=null,rh=null,want=true,pos=true,eq=1,pk=1,dd=0,sw=0,inn=0;const sell=[];
 for(let i=from+1;i<to;i++){const r=pos?M[i]:F[i];eq*=1+r;if(pos)inn++;if(want!==pos){eq*=1-cost;pos=want;sw++}pk=Math.max(pk,eq);dd=Math.min(dd,eq/pk-1);
  const c=P[i];if(long){if(lo==null){if(c>hi)hi=c;else if(c<=hi*(1-w)){lo=c;rh=null}}else{if(rh==null){if(c<lo)lo=c;else if(c>=lo*(1+w))rh=c}else rh=Math.max(rh,c);if(c>hi*(1+w/2)||(c>hi&&rh==null)){hi=c;lo=null;rh=null}}
    if(lo!=null&&((rh!=null&&c<=lo*(1-w/2))||c<=hi*(1-2*w))){long=false;want=false;lo=c;hi=null;rh=null}}
  else{if(hi==null){if(c<lo)lo=c;else if(c>=lo*(1+w)){hi=c;rh=null}}else{if(rh==null){if(c>hi)hi=c;else if(c<=hi*(1-w))rh=c}else rh=Math.min(rh,c);if(c<lo*(1-w/2)||(c<lo&&rh==null)){lo=c;hi=null;rh=null}}
    if(hi!=null&&((rh!=null&&c>=hi*(1+w/2))||c>=lo*(1+2*w))){long=true;want=true;hi=c;lo=null;rh=null}}}
 return{eq,cagr:Math.pow(eq,1/Y(from,to))-1,dd,sw,inn:inn/(to-from)}}
function hold(from=0,to=n){let eq=1,pk=1,dd=0;for(let i=from+1;i<to;i++){eq*=1+M[i];pk=Math.max(pk,eq);dd=Math.min(dd,eq/pk-1)}return{eq,cagr:Math.pow(eq,1/Y(from,to))-1,dd}}
const pc=x=>(100*x).toFixed(1)+"%";const at=(d)=>D.findIndex(x=>x>=d);
console.log("days",n,D[0],D[n-1]);
for(const[a,b]of[[0,n],[at("19290903"),at("19400101")],[at("19400101"),at("19800101")],[at("19800101"),n],[at("20000101"),n]]){const h=hold(a,b);console.log("\n"+D[a],D[b-1],"hold: x"+h.eq.toFixed(1),pc(h.cagr),"worst",pc(h.dd));
 for(const w of[0.03,0.04,0.06,0.08,0.10,0.12,0.15,0.20]){const r=run(w,0.001,a,b),s=run(w,0.005,a,b);console.log(" w",(w*100)+"%","x"+r.eq.toFixed(1),pc(r.cagr),"worst",pc(r.dd),"switches",r.sw,"in market",pc(r.inn),"| at 0.5% cost",pc(s.cagr))}}
