// Frontier 11% senior notes due 15 Sep 2025, $1,000 face. Half-yearly coupons 15 Mar / 15 Sep.
const T0=new Date("2020-03-13"),pay=[];for(let y=2020;y<=2025;y++)for(const m of [2,8]){const d=new Date(Date.UTC(y,m,15));if(d>T0&&d<=new Date(Date.UTC(2025,8,15)))pay.push(d)}
const cf=pay.map((d,i)=>[(d-T0)/864e5/365.25,55+(i===pay.length-1?1000:0)]);
const pv=(y)=>cf.reduce((a,[t,c])=>a+c/Math.pow(1+y/2,2*t),0);const ytm=P=>{let a=0,b=20;for(let i=0;i<200;i++){const m=(a+b)/2;pv(m)>P?a=m:b=m}return a*100};
// price quoted without the interest already built up (55 for the half-year about to be paid): a buyer pays quote + accrued
const acc=55*(178/180);console.log("payments left",cf.length,"accrued",acc.toFixed(1));
for(const q of [100,90,80,69,60,50,38,32.5,25.5])console.log(q,"yield if every payment is made",ytm(q*10+acc).toFixed(1)+"%","coupon/price",(11/q*100).toFixed(1)+"%");
const sh=22.38784503,nt=68.70247040,ca=135.70116116;const st=1000*.11*(209/360);
for(const [n,p] of [["plan value 30 Apr 2021",4108/244.401],["30 Jun 2021 (at least)",6450/244.401],["Verizon 20 Jan 2026",38.5]]){const v=sh*p+nt+ca;console.log(n,"share",p.toFixed(2),"shares worth",(sh*p).toFixed(1),"package",v.toFixed(1),"on 380:",(v/380).toFixed(2)+"x","on 380+accrued unpaid 54:",(v/(380+acc)).toFixed(2)+"x")}
console.log("plan, all notes average:",((1313+750+4108)/10949*1000).toFixed(1));
// loan-loss arithmetic
console.log("expected loss avg",(3.88*.51).toFixed(2),"2009",(9.89*.51).toFixed(2),"GZ to",);
// break-even at 38: recovery needed if default certain now = 38; chance of failure if recovery 25/58
console.log("CTF years: yield over years:",[2,10,30].map(n=>{let v=0;for(let i=1;i<=n;i++)v+=60/1.08**i;return(v+1000/1.08**n).toFixed(2)}).join(" "));
console.log("annualised 380+54 -> 2021-06-30:",((((sh*6450/244.401+nt+ca)/(380+acc))**(1/1.3)-1)*100).toFixed(0)+"%","-> Jan 2026 (no interest on notes):",((((sh*38.5+nt+ca)/(380+acc))**(1/5.86)-1)*100).toFixed(1)+"%");
