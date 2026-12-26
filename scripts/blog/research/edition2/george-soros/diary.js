// The currency bet of the diary, position by position. Position values and closing rates: The Alchemy of Finance (2003 edition), tables on pages 154 to 204.
const F=require("./fx");
const T=[["1985-08-16",647,4379,467,244],["1985-09-06",627,4238,491,308],["1985-09-27",675,4561,550,458],["1985-10-18",721,4868,680,546],["1985-11-01",759,5115,630,813],["1985-11-08",782,5267,654,806],["1985-11-22",841,5669,668,827],["1985-12-06",867,5841,729,826],["1985-12-09",890,5998,693,828],["1986-01-10",942,6350,609,612],["1986-01-20",1006,6775,559,612]];
const ge=F.h10("ge"),jp=F.fred("jp");const near=(o,d)=>{let x=new Date(d);for(let i=0;i<6;i++){const k=x.toISOString().slice(0,10);if(o[k])return o[k];x=new Date(+x-864e5);}};
let act=0,stat=0,full=0;const E0=647;const d0=T[0];console.log("date equity bet% NAV% 5%-shock%   | currency result since start, $m: as traded / first position left alone / 190% from the first day");
T.forEach((t,i)=>{const [d,eq,nav,dm,y]=t;if(i){const p=T[i-1],g=near(ge,p[0])/near(ge,d)-1,j=near(jp,p[0])/near(jp,d)-1;act+=p[3]*g+p[4]*j;}
 const G=near(ge,d0[0])/near(ge,d)-1,J=near(jp,d0[0])/near(jp,d)-1;stat=d0[3]*G+d0[4]*J;full=stat*(1.901/((467+244)/647));
 console.log(d,eq,((dm+y)/eq*100).toFixed(1),((nav/4379-1)*100).toFixed(1),((dm+y)*.05/eq*100).toFixed(1),"|",act.toFixed(0),stat.toFixed(0),full.toFixed(0),"mark",(G*100).toFixed(1),"yen",(J*100).toFixed(1));});
// did the risk really shrink?
const sd=a=>{const m=a.reduce((x,y)=>x+y,0)/a.length;return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1));};
const days=Object.keys(ge).filter(d=>jp[d]).sort();const w=.6;const R=[];for(let i=1;i<days.length;i++)R.push([days[i],w*Math.log(ge[days[i-1]]/ge[days[i]])+(1-w)*Math.log(jp[days[i-1]]/jp[days[i]])]);
for(const [a,b] of [["1985-01-02","1985-05-31"],["1985-06-03","1985-08-16"],["1985-08-19","1985-09-20"],["1985-09-24","1985-10-31"],["1985-11-01","1985-12-09"],["1985-12-10","1986-02-28"]]){const x=R.filter(r=>r[0]>=a&&r[0]<=b).map(r=>r[1]);console.log(a,b,x.length,"daily sd",(sd(x)*100).toFixed(2)+"%","worst day",(Math.min(...x)*100).toFixed(1));}
console.log("23 Sep",R.find(r=>r[0]==="1985-09-23"));
// daily path for the figure: value of 100 of the basket (467 mark, 244 yen) from 16 Aug to 9 Dec
const P=days.filter(d=>d>="1985-08-16"&&d<="1985-12-09").map(d=>[d,+(((467*(near(ge,"1985-08-16")/ge[d]-1)+244*(near(jp,"1985-08-16")/jp[d]-1))/711*100).toFixed(2))]);
require("fs").writeFileSync(__dirname+"/data/basket.json",JSON.stringify(P));console.log(P.length,"low",P.reduce((a,b)=>b[1]<a[1]?b:a),"end",P[P.length-1]);
