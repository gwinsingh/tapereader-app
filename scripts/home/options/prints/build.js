// Builds index.html from src.html and the kit data:  node build.js
const fs=require("fs"),path=require("path"),K=path.join(__dirname,"../../kit/data/"),rd=f=>JSON.parse(fs.readFileSync(K+f+".json"));
const w=rd("spx-weekly").rows.map(r=>r[1]),fl={},DAY="2026-11-25";
for(const f of rd("falls").falls)fl[f.id]=f.pct.slice(0,251).map(v=>Math.round(v*100));
const spy=rd("spy-5m").days[DAY].filter(b=>b[0]>="09:30"&&b[0]<"16:00").map(b=>[b[1],b[2],b[3],b[4],Math.round(b[5]/1000)]);
let up=0,dn=0,flat=0;for(let i=1;i<w.length;i++){const d=w[i]-w[i-1];d>0?up++:d<0?dn++:flat++}
console.log({weeks:w.length,up,dn,flat,share:up/(w.length-1),spyBars:spy.length,vol:spy.reduce((a,b)=>a+b[4],0),jun32:Math.min(...w)});
const data={spx:w,falls:fl,spy,up,dn};
const caps=[
["One day of SPY, print by print","On 25 November SPY made its low of the day within the first twenty minutes. It closed $21 higher.","SPY, the S&amp;P 500 fund, in <span class='lg'>5</span><span class='sm'>15</span>-minute candles. In the volume, one dot is 35,000 shares.","/research/trading-styles-primer","See one idea traded 150 ways"],
["A century of weeks","Warren Buffett’s record covers 61 of these 99 years. Nearly all of his lead over the index was built before 1999.","Each dot is one week of the S&amp;P 500, 1927 to 2026. Dark weeks closed 10% or more below the highest week before them.","/research/warren-buffett","Read the Buffett record"],
["The same weeks, sorted","The index rose in 56% of these weeks. Jim Simons’s fund is reported to have been right 50.75% of the time.","The same weeks, sorted by how far the index moved in each.","/research/jim-simons","Read why that was enough"],
["Eleven falls","Eleven big falls, each from its own peak. The gap in the pale line is one session: 20.5%, on 19 October 1987.","Each dot is one day of the S&amp;P 500.","/studies/market-drops","See how falls end"]];
const capHtml=caps.map(([n,a,k,h,l],i)=>`<div class="cap${i?"":" on"}" data-name="${n}"><p>${a}</p><p class="key">${k}</p><a href="${h}">${l}</a></div>`).join("\n    ");
const G=[["Traders",{"jesse-livermore":"Jesse Livermore","paul-tudor-jones":"Paul Tudor Jones","george-soros":"George Soros","william-oneil":"William O’Neil","mark-minervini":"Mark Minervini","linda-raschke":"Linda Raschke","steve-cohen":"Steve Cohen","ed-thorp":"Ed Thorp","mark-spitznagel":"Mark Spitznagel","karen-bruton":"Karen Bruton","kristjan-kullamagi":"Kristjan Kullamägi","martin-luk":"Martin Luk","trader-styles-synthesis":"All eleven on one page"}],
["Investors",{"warren-buffett":"Warren Buffett","peter-lynch":"Peter Lynch","stan-druckenmiller":"Stan Druckenmiller","jim-simons":"Jim Simons","ray-dalio":"Ray Dalio","ken-griffin":"Ken Griffin","bill-ackman":"Bill Ackman","michael-burry":"Michael Burry","david-tepper":"David Tepper","cathie-wood":"Cathie Wood","masayoshi-son":"Masayoshi Son","peter-thiel":"Peter Thiel","marc-andreessen":"Marc Andreessen","chamath-palihapitiya":"Chamath Palihapitiya","mark-cuban":"Mark Cuban","kevin-oleary":"Kevin O’Leary","tim-draper":"Tim Draper","alexis-ohanian":"Alexis Ohanian","ashton-kutcher":"Ashton Kutcher","investor-styles-method":"Six questions for any record"}],
["Falls, booms and one year",{"anatomy-of-a-drop":"Anatomy of a drop","ai-buildout-atlas":"AI Buildout Atlas","year-2026":"2026, seen from a distance"}],
["Primers",{"trading-styles-primer":"Trading styles","options-primer":"Options","value-investing-primer":"Value investing","global-macro-primer":"Global macro","quant-primer":"Quant","hedge-fund-equity-primer":"Hedge funds and short selling","credit-primer":"Credit","funds-and-etfs-primer":"Funds and ETFs","venture-primer":"Venture capital"}],
["And two more",{"nvda-options-500-to-1-million":"From $2,600 to $1 million in two weeks","making-room-for-luck":"Making room for luck"}]];
const P=path.join(__dirname,"../../../blog/posts/");const have=new Set(fs.readdirSync(P).filter(f=>/^20/.test(f)&&!/^draft: true/m.test(fs.readFileSync(P+f,"utf8"))).map(f=>f.slice(11,-3)));
let n=0;for(const[,o]of G)for(const s in o){n++;if(!have.delete(s))throw s}console.log("notes",n,"left",[...have]);
const names=G.map(([t,o])=>`      <details open><summary>${t}</summary><div>${Object.entries(o).map(([s,l])=>`<a href="/research/${s}">${l}</a>`).join(" ")}</div></details>`).join("\n");
const out=fs.readFileSync(path.join(__dirname,"src.html"),"utf8").replace("<!--CAPS-->",()=>capHtml).replace("<!--NAMES-->",()=>names).replace("/*DATA*/",()=>JSON.stringify(data));
fs.writeFileSync(path.join(__dirname,"index.html"),out);console.log("index.html",(out.length/1024|0)+" KB");
