// node data.js && node build.js -> index.html
const fs=require("fs"),P=(f)=>__dirname+"/"+f,D=JSON.parse(fs.readFileSync(P("data.json")));delete D._m;
const esc=(s)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const fix={"ai-buildout-atlas":"The AI build-out atlas","anatomy-of-a-drop":"Anatomy of a drop","making-room-for-luck":"Making room for luck","year-2026":"2026, seen from a distance","nvda-options-500-to-1-million":"$2,600 to $1 million on NVDA options","investor-styles-method":"Six questions for any record","trader-styles-synthesis":"Eleven traders on one page"};
const N=D.notes.map(n=>({s:n.s,t:n.t,n:fix[n.s]||n.n||n.t.split(":")[0].replace(/ \(.*/,""),x:n.x,g:n.g,c:n.c,h:n.s==="year-2026"?"/studies/year-2026":n.s==="anatomy-of-a-drop"?"/studies/market-drops":"/research/"+n.s}));
const primer=(n)=>/primer$|method$|synthesis$/.test(n.s);
const G=[["Markets and luck",n=>["market-studies","year-in-review","options","reading-notes"].includes(n.c)&&!primer(n)],["Traders",n=>n.c==="trader-styles"&&!primer(n)],["Investors",n=>n.c==="investor-styles"&&!primer(n)],["Start here if a word is new",primer]];
let k=0;const order=[];
const idx=G.map(([h,f])=>{const L=N.filter(f);return`<p><b>${h}</b>`+L.map(n=>{order.push(n);return`<a href="${n.h}" data-i="${k++}">${esc(n.n)}</a>`}).join("<i>, </i>")+"</p>"}).join("\n");
if(order.length!==D.notes.length)throw Error("notes "+order.length);
const KEY={"jesse-livermore":"1929 crash bear market","anatomy-of-a-drop":"crash bear market bottom low rally correction","nvda-options-500-to-1-million":"nvidia reddit calls puts","options-primer":"calls puts theta gamma delta","cathie-wood":"ark arkk etf","warren-buffett":"berkshire hathaway","masayoshi-son":"softbank","ed-thorp":"kelly position size bet","kristjan-kullamagi":"qullamaggie kullamagi swing breakout momentum","martin-luk":"luk pullback tight stop championship swing momentum","trading-styles-primer":"opening range breakout vwap stop"};
D.notes=order.map(({s,t,x,g,h,n})=>({t,x,g,h,n,k:KEY[s]||""}));
const first=["anatomy-of-a-drop","nvda-options-500-to-1-million"].map(s=>N.find(n=>n.s===s));
const res=first.map(n=>`<li><a href="${n.h}"><strong>${esc(n.t)}</strong><span>${esc(n.x)}</span></a></li>`).join("");
let h=fs.readFileSync(P("template.html"),"utf8");
const put=(a,b)=>{if(!h.includes(a))throw Error(a);h=h.split(a).join(b)};
put("<!--RES-->",res);put("<!--IDX-->",idx);put("/*DATA*/0",JSON.stringify(D).replace(/</g,"\\u003c"));put("/*JS*/",fs.readFileSync(P("page.js"),"utf8"));
fs.writeFileSync(P("index.html"),h);console.log("index.html",(h.length/1024|0)+" KB");
