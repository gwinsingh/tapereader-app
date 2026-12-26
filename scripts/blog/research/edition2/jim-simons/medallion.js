// The yearly table (Zuckerman 2019, Appendix 1, as reproduced by Guo and Liu, arXiv 2405.10917) and what follows from it. $m; net after 5% and 20/36/44%.
const T=`1988 20 3;1989 20 0;1990 30 23;1991 42 23;1992 74 35;1993 122 66;1994 276 258;1995 462 244;1996 637 283;1997 829 261;1998 1100 628;1999 1540 549;2000 1900 2434;2001 3800 2149;2002 5240 2676;2003 5090 2245;2004 5200 2572;2005 5200 2999;2006 5200 4374;2007 5200 7104;2008 5200 7911;2009 5200 3881;2010 10000 5750;2011 10000 7107;2012 10000 5679;2013 10000 8875;2014 9500 7125;2015 9500 6582;2016 9500 6514;2017 10000 8536;2018 10000 7643`.split(";").map(s=>s.split(" ").map(Number));
const net=[8.8,-4.1,55.9,39.4,34.0,39.1,71.0,38.3,31.5,21.2,41.7,24.5,98.5,33.0,25.8,21.9,24.9,29.5,44.3,73.7,82.4,39.0,29.4,37.0,29.0,46.9,39.2,36.0,35.6,45.0,40.0];
const S=a=>{const n=a.length,m=a.reduce((x,y)=>x+y,0)/n;return[m,Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(n-1))]};
const g=T.map(r=>r[2]/r[1]*100),sum=(a,b)=>T.filter(r=>r[0]>=a&&r[0]<=b).reduce((x,r)=>x+r[2],0);
console.log("gross avg, sd",S(g).map(x=>x.toFixed(1)),"net",S(net).map(x=>x.toFixed(1)));
console.log("profit $m total",sum(1988,2018),"1988-99",sum(1988,1999),"2000-09",sum(2000,2009),"2010-18",sum(2010,2018),"share before 2000",(sum(1988,1999)/sum(1988,2018)*100).toFixed(1));
console.log("gross",g.map(x=>x.toFixed(1)).join(", "));
for(const [a,b] of [[2002,2009],[2010,2018],[1988,1999]]){const q=T.filter(r=>r[0]>=a&&r[0]<=b).map(r=>r[2]/r[1]*100);console.log(a,b,"avg gross",S(q)[0].toFixed(1),"avg profit",(sum(a,b)/(b-a+1)/1000).toFixed(2)+"bn")}
console.log("2008 profit per order if all 129m orders were Medallion's: $",(7911/129).toFixed(0));
console.log("2000-13 profit",sum(2000,2013),"options 34.2bn share",(34200/sum(2000,2013)*100).toFixed(0)+"%");
const nd=(e,s)=>Math.pow(2*s/e,2);for(const [n,w,p] of [["50.75% even",.5075,1],["45% 2R",.45,2],["40% 2R",.40,2],["50% 1.1R",.50,1.1],["45% 1.5R",.45,1.5],["48% 1.2R",.48,1.2],["52% 1R",.52,1]]){const e=w*p-(1-w),s=Math.sqrt(w*p*p+(1-w)-e*e);console.log(n,"edge",e.toFixed(3),"sd",s.toFixed(2),"trades",Math.round(nd(e,s)))}
const y=(r,t)=>10000*Math.pow(1+r/100,t);console.log("RIEF Aug 2005-Dec 2020",y(8.05,15.4).toFixed(0),"index",y(9.6,15.4).toFixed(0));
console.log("minutes for 17,776 trades at 100,000 in a 390-minute day",(17776/100000*390).toFixed(0),"; years at 2 trades a day, 250 days",(17776/500).toFixed(1));
