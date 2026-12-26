// Scores the 33 finished calls by one rule and writes the paths for interactive/stan-druckenmiller-calls.js. node export.js
// Rule: price at the horizon he named, else 12 months later. Right / wrong = moved at least 3% his way / against him (yields: 0.15 point). Between = neither;
// also "neither" when the price went at least 10% his way first and then came back, or went his way without reaching the level he named.
const fs=require("fs");const Y=n=>JSON.parse(fs.readFileSync("data/y_"+n+".json")).map(r=>[r[0],r[1],r[2]]);const F=n=>fs.readFileSync("data/"+n+".csv","utf8").trim().split(/\r?\n/).slice(1).map(l=>l.split(",")).filter(r=>r[1]&&r[1]!==".").map(r=>[r[0],+r[1],+r[1]]);
const g=(a,d)=>a.filter(r=>r[0]<=d).pop(),plus=(d,m)=>{const t=new Date(d+"T00:00:00Z");t.setUTCMonth(t.getUTCMonth()+m);return t.toISOString().slice(0,10)};
const SPX=Y("GSPC"),cpi=F("CPIAUCSL"),cy=cpi.slice(12).map((r,i)=>[r[0],+((r[1]/cpi[i][1]-1)*100).toFixed(2)]);const tr=Y("SP500TR"),tl=Y("TLT"),rel=tl.map(r=>{const s=g(tr,r[0]);return s?[r[0],r[2]/s[2]]:null}).filter(Boolean);
const y30=F("DGS30"),y2=F("DGS2"),curve=y30.filter(r=>r[0]>"2023-09").map(r=>{const t=y2.find(q=>q[0]===r[0]);return t?[r[0],+(r[1]-t[1]).toFixed(2)]:null}).filter(Boolean);
// [date, group, series, dir, months, kind, forced class, asset, what he said]
const C=[["2013-09-11","s",SPX,-1,12,"%",0,"US stocks","The market is topping."],
["2015-01-20","o",F("DEXUSEU"),-1,24,"%","n","Euro","One euro will cost less than a dollar within a year or two."],
["2015-04-15","o",Y("HSCE"),1,12,"%",0,"Chinese shares","A boom in China within 6 to 12 months is very likely."],
["2015-04-15","s",SPX,1,12,"%",0,"US stocks","US shares will keep climbing."],
["2015-04-15","o",Y("N225"),1,12,"%",0,"Japanese shares","Japanese shares will keep climbing."],
["2015-04-15","o",F("DEXUSEU"),-1,12,"%",0,"Euro","Bets that the dollar keeps rising against the euro."],
["2015-04-15","o",F("FEDFUNDS"),-1,12,"lvl","w","Fed rate","No confidence that the Fed will raise rates in 2015."],
["2015-04-15","o",F("DCOILWTICO"),1,12,"%",0,"Oil","The price will rise by next year."],
["2015-11-03","s",SPX,-1,12,"%",0,"US stocks","Works on the assumption that a bear market began in July."],
["2015-11-03","o",F("DEXUSEU"),-1,12,"%",0,"Euro","Still betting against the euro."],
["2015-11-03","o",Y("AMZN"),1,12,"%",0,"Amazon","Praises the company, which he had just bought."],
["2016-05-04","s",SPX,-1,12,"%",0,"US stocks","Get out of the stock market."],
["2016-05-04","o",Y("GCF"),1,12,"%",0,"Gold","His largest currency holding."],
["2016-11-10","s",SPX,1,12,"%",0,"US stocks","A large bet on economic growth."],
["2016-11-10","o",F("DGS10"),1,12,"pt",0,"US bond yields","Bets that bonds fall and yields rise."],
["2016-11-10","o",Y("GCF"),-1,12,"%",0,"Gold","Sold it all on election night."],
["2016-11-10","o",F("DEXUSEU"),-1,12,"%",0,"Euro","Likes the dollar, above all against the euro."],
["2018-12-18","o",F("DGS10"),-1,12,"pt",0,"US bond yields","Even at these yields he likes Treasuries."],
["2019-06-03","o",rel,1,12,"%",0,"Bonds against stocks","Has sold his stocks and bought Treasuries."],
["2020-05-12","s",SPX,-1,12,"%",0,"US stocks","Risk and reward may be the worst of his career."],
["2020-06-08","s",SPX,1,12,"%",0,"US stocks","The breadth of the rally could carry shares higher."],
["2020-09-09","s",SPX,-1,60,"%",0,"US stocks","The next three to five years will be very, very challenging."],
["2020-09-01","o",cy,1,60,"lvl","r","US inflation","Could reach 5% to 10% in four or five years."],
["2021-02-03","o",Y("DXYNYB"),-1,12,"%",0,"Dollar","Has a very, very short dollar position."],
["2021-02-03","o",F("DGS10"),1,12,"pt",0,"US bond yields","Is short long-term Treasuries."],
["2021-02-03","o",F("DCOILWTICO"),1,12,"%",0,"Commodities","Holds commodities against inflation (scored on US crude)."],
["2021-05-11","s",SPX,-1,12,"%",0,"US stocks","Would be surprised to own any at the end of the year."],
["2022-06-09","s",SPX,-1,12,"%",0,"US stocks","The bear market has a ways to run."],
["2022-09-28","o",F("UNRATE"),1,15,"lvl","w","US economy","A hard landing by the end of 2023."],
["2023-04-25","o",Y("DXYNYB"),-1,12,"%",0,"Dollar","His one trade with high conviction: the dollar falls."],
["2023-06-07","o",Y("NVDA"),1,12,"%",0,"Nvidia","Could own it for two or three more years."],
["2023-10-26","o",curve,1,12,"pt",0,"Short against long bonds","Buys two-year notes, sells 30-year bonds."],
["2024-05-07","o",Y("NVDA"),-1,12,"%",0,"Nvidia","AI may be a little overhyped for now. He has cut his shares."]];
const out=C.map(([d,gr,S,dir,m,k,force,asset,said])=>{const e=plus(d,m),a=g(S,d),W=[a].concat(S.filter(r=>r[0]>d&&r[0]<=e)),b=W[W.length-1];const v=r=>k==="%"?100*(r[1]/a[1]-1):k==="pt"?r[1]-a[1]:r[1];const end=v(b),lim=k==="%"?3:.15,best=Math.max(...W.map(r=>dir*v(r)));
let c=force||(dir*end>=lim?"r":dir*end<=-lim?(k==="%"&&best>=10?"n":"w"):"n");const P=[];const n=36;for(let i=0;i<=n;i++)P.push(+v(W[Math.round(i*(W.length-1)/n)]).toFixed(k==="%"?1:2));return{d,g:gr,dir,m,k,c,asset,said,end:+end.toFixed(k==="%"?1:2),best:+best.toFixed(1),P}});
out.forEach(o=>console.log(o.d,o.asset.padEnd(24),o.c,o.end,"best",o.best));const n=c=>out.filter(o=>o.c===c).length;console.log("right",n("r"),"wrong",n("w"),"neither",n("n"),"all",out.length);fs.writeFileSync("data/calls.json",JSON.stringify(out));
