// Every other number of the note. node 3-numbers.js
const fs=require("fs"),D=__dirname+"/data/";const J=(f,adj)=>{const r=JSON.parse(fs.readFileSync(D+f+".json")).chart.result[0],q=r.indicators.quote[0].close,m=new Map();r.timestamp.forEach((t,i)=>q[i]&&m.set(new Date(t*1000).toISOString().slice(0,10),q[i]));return m};
const at=(m,d)=>{let v;for(const[k,x]of m){if(k>d)break;v=x}return v},pc=(m,a,b)=>((at(m,b)/at(m,a)-1)*100).toFixed(1)+"%",E="2026-12-24";
const Y=fs.readFileSync(D+"yhoo.csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>{const c=l.split(",");return{d:c[0],o:+c[1],h:+c[2],l:+c[3],c:+c[4],v:+c[5],a:+c[6]}}).filter(x=>/^\d{4}-/.test(x.d)).reverse();
// post-February-2000-split basis = adjusted close x 2 (one later 2:1 split, May 2004; no dividends)
const y=Y.map(x=>({d:x.d,c:x.a*2,f:x.a*2/x.c})),yw=(a,b)=>y.filter(x=>x.d>=a&&x.d<=b),M=new Map(y.map(x=>[x.d,x.c])),SH=14.6e6;
console.log("7 Oct 1999",at(M,"1999-10-07"),"peak",yw("1999-01-01","2002-12-31").reduce((a,x)=>x.c>a.c?x:a),"low close",yw("1999-01-01","2002-12-31").reduce((a,x)=>x.c<a.c?x:a));
const ab=yw("1999-10-07","2002-10-07").filter(x=>x.c>205);console.log("closes above 205:",ab.length,ab.map(x=>x.d+" "+x.c.toFixed(2)).join(", "));const la=yw("1999-10-07","2002-10-07").filter(x=>x.c>=85);console.log("last close >=85",la[la.length-1]);
console.log("given up at peak $m",(237.5-205)*SH/1e6,"floor",85*SH/1e9,"ceiling",205*SH/1e9,"start",95.12*SH/1e9,"low",at(M,"2001-09-26")*SH/1e6,"7 Oct 2002",at(M,"2002-10-07"),at(M,"2002-10-07")*SH/1e6);
console.log("Sept 2000 price",at(M,"2000-09-01"),"6 Sep 2001",at(M,"2001-09-06"),"net on ceiling after 20% tax",205*SH*.8/1e9,"floor after tax",85*SH*.8/1e9,"when Yahoo touched 205 first",ab[0].d,"3 yrs after 9 Oct 1999..");
const R=[];const w=yw("1998-10-07","1999-10-07");for(let i=1;i<w.length;i++)R.push(Math.log(w[i].c/w[i-1].c));const mu=R.reduce((a,b)=>a+b)/R.length;console.log("realised vol year to 7 Oct 1999",Math.sqrt(R.reduce((a,b)=>a+(b-mu)**2,0)/R.length*252).toFixed(2),"up in that year x",(w[w.length-1].c/w[0].c).toFixed(1));
const sp=J("sptr"),dj=J("dji"),g=J("gold"),fb=J("meta"),eth=J("eth"),btc=J("btc");
const tb=fs.readFileSync(D+"dtb3.csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(",")).filter(x=>+x[1]);const bill=(a,b)=>{let v=1,p=null;for(const[d,r]of tb){if(d<a)continue;if(d>b)break;if(p)v*=1+(+p[1]/100)*(Date.parse(d)-Date.parse(p[0]))/864e5/365;p=[d,r]}return v};
const five=(d)=>(+d.slice(0,4)+5)+d.slice(4);
console.log("Mavericks 285 -> 3500:",(3500/285).toFixed(1),"x, yearly",((3500/285)**(1/((Date.parse("2023-12-27")-Date.parse("2000-01-04"))/864e5/365.25))-1).toFixed(4),"S&P TR",(at(sp,"2023-12-27")/at(sp,"2000-01-04")).toFixed(2));
for(const d of["2005-06-06","2006-01-02","2008-10-08","2010-08-20","2012-05-23","2021-01-31"])console.log(d,"S&P TR 5y",pc(sp,d,five(d)),"to now",(at(sp,E)/at(sp,d)).toFixed(2)+"x","worst after within 5y",(Math.min(...[...sp].filter(([k])=>k>=d&&k<=five(d)).map(x=>x[1]))/at(sp,d)-1).toFixed(3),"| bills 5y",((bill(d,five(d))-1)*100).toFixed(1)+"%","to now",bill(d,E).toFixed(2)+"x");
console.log("gold 6 Jun 2005",at(g,"2005-06-06"),"now",at(g,E),"x",(at(g,E)/at(g,"2005-06-06")).toFixed(2),"5y",pc(g,"2005-06-06","2010-06-06"));
console.log("Yahoo Jan 31 2008",Y.find(x=>x.d==="2008-01-31").c,"1 Feb",Y.find(x=>x.d==="2008-02-01").c,"low 2008",Y.filter(x=>x.d>"2008-02-03"&&x.d<"2009-02-01").reduce((a,x)=>x.c<a.c?x:a),"first close >=31 after",(Y.find(x=>x.d>"2008-02-04"&&x.c>=31)||{}).d,"file ends",Y[Y.length-1].d);
console.log("Dow 8 Oct 2008",at(dj,"2008-10-08"),"low",[...dj].filter(([k])=>k>"2008-10-08"&&k<"2009-12-31").reduce((a,x)=>x[1]<a[1]?x:a),"first close >=11000 after 14 Oct",[...dj].filter(([k,v])=>k>"2008-10-15"&&v>=11000)[0],"S&P TR 1y",pc(sp,"2008-10-08","2009-10-08"));
console.log("META 23 May 2012",at(fb,"2012-05-23"),"low",[...fb].filter(([k])=>k<"2013-06-01").reduce((a,x)=>x[1]<a[1]?x:a),"now",at(fb,E),(at(fb,E)/at(fb,"2012-05-23")).toFixed(1));
console.log("ETH 31 Jan 2021",at(eth,"2021-01-31"),"now",at(eth,"2026-12-26"),"BTC",at(btc,"2021-01-31"),at(btc,"2026-12-26"));
