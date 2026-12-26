// Puts the results into the cover, and into the figures of the post (post.tpl.md → posts/2026-11-27-options-primer.md). Run 1 to 5 first.
const fs=require("fs"),path=require("path"),L=require("./lib"),B=path.join(__dirname,"..","..",".."),J=(f)=>JSON.parse(fs.readFileSync(path.join(__dirname,"data",f)));
const M=J("micron.json"),mon=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],day=d=>+d.slice(8)+" "+mon[+d.slice(5,7)-1],r2=x=>Math.round(x*100)/100;
const rows=M.O.map(o=>[day(o.d),r2(o.s),r2(o.o),r2(o.intr),r2(o.time||0),r2(o.share||0),r2(o.fear||0),o.iv?Math.round(o.iv*100):null]);
fs.writeFileSync(path.join(B,"interactive","options-primer-cover.js"),fs.readFileSync(path.join(__dirname,"cover.src.js"),"utf8").replace("/*ROWS*/[]",JSON.stringify(rows.map(r=>r.slice(0,4)))));
const ret=k=>{const x=M.R.find(z=>z[0]===k);return Math.round(x[4])},K=[550,600,650,700,750,800,850,900];
const imp=J("implied.json"),calls=J("calls.json"),rf=L.asof(L.csv("DTB3.csv"));
// Only counts of months go into the post: Cboe's terms do not allow its values to be republished.
const miss=[["Over 10 points too high",-99,-10],["5 to 10 points too high",-10,-5],["Up to 5 points too high",-5,0],["Up to 5 points too low",0,5],["5 to 10 points too low",5,10],["10 to 20 points too low",10,20],["Over 20 points too low",20,99]].map(b=>[b[0],imp.filter(x=>x[2]-x[1]>=b[1]&&x[2]-x[1]<b[2]).length]);
const spx=J("SPY_5m.json").chart.result[0],op=J("SPY261224C00740000_5m.json").chart.result[0],g=(r,k)=>r.indicators.quote[0][k],hm=(r,i)=>new Date((r.timestamp[i]+r.meta.gmtoffset)*1000).toISOString().slice(11,16);
const X=[],A=[],C=[];op.timestamp.forEach((t,i)=>{const h=hm(op,i);if(h>"13:00")return;const j=spx.timestamp.indexOf(t);X.push(h);A.push(h==="13:00"||j<0?null:g(spx,"close")[j]==null?null:r2(g(spx,"close")[j]));C.push(["open","high","low","close"].map(k=>g(op,k)[i]==null?null:r2(g(op,k)[i])))});
const c2=C.map(c=>c.some(v=>v==null)?null:c),tk=X.map((h,i)=>/:00$|:30$/.test(h)&&h!=="13:00"?[i,h]:null).filter(Boolean);
const bins=[[-101,-95],[-95,-50],[-50,0],[0,50],[50,100],[100,200],[200,999]],cnt=j=>bins.map(b=>calls.filter(x=>x[j]>=b[0]&&x[j]<b[1]).length);
const V={ROWS:rows,STRIKES:[["The share itself",Math.round(760.19/601.25*100)]].concat(K.map(k=>["$"+k+" call",100+ret(k),"cost $"+Math.round(M.R.find(z=>z[0]===k)[1]*100).toLocaleString("en-US")])),MISS:miss,TX:X,TTICKS:tk,TSPY:A,TOPT:c2,BINC:cnt(4),BINS:cnt(3),MONTHS:calls.map(x=>[x[0],x[4],x[3],r2(rf(x[0]+"-15")||0)]),IVX:rows.slice(0,-1).map(r=>r[0]),IVV:rows.slice(0,-1).map(r=>r[7])};
let t=fs.readFileSync(path.join(__dirname,"post.tpl.md"),"utf8");t=t.replace(/"?\{\{(\w+)\}\}"?/g,(a,k)=>{if(!(k in V))throw new Error("no "+k);return JSON.stringify(V[k])});
fs.writeFileSync(path.join(B,"posts","2026-11-27-options-primer.md"),t);console.log("bins",V.BINC,V.BINS,"strikes",V.STRIKES,"miss",miss.map(x=>x[1]).join(" "));
X.forEach((h,i)=>{if(["09:30","10:30","12:45","12:55","13:00"].includes(h))console.log(h,A[i],c2[i])});
