// Numbers for the figures, from daily.js and intraday.js output.   node figures.js <folder> <out folder>
const fs=require("fs"),[,,D,O]=process.argv,avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
const T=JSON.parse(fs.readFileSync(D+"/daily.out")).trades,G=T.filter(t=>t.grp==="dow"&&t.setup==="GRAIL"),W=G.filter(t=>t.mode==="worst").sort((a,b)=>a.d<b.d?-1:1);
const yrs=[];for(let y=1963;y<=2026;y++)yrs.push(String(y));
for(const m of["worst","best"]){let c=0;console.log("cumulative R per share",m,JSON.stringify(yrs.map(y=>{G.filter(t=>t.mode===m&&t.d.startsWith(y)).forEach(t=>c+=t.r/22);return+c.toFixed(1)})))}
console.log("trades",W.length,"rows a year",(W.length/64).toFixed(0));
{let c=0,pk=-9,pd;W.forEach(t=>{c+=t.r/22;if(c>pk){pk=c;pd=t.d}});console.log("exact peak",pk.toFixed(2),pd,"end",c.toFixed(2))}
const tr=v=>`n ${v.length} win ${(100*v.filter(t=>t.g>0).length/v.length).toFixed(1)} R ${avg(v.map(t=>t.r)).toFixed(3)} gross% ${(100*avg(v.map(t=>t.gross))).toFixed(3)} median risk ${(100*v.map(t=>t.R).sort((a,b)=>a-b)[v.length>>1]).toFixed(2)}`;
for(const m of["worst","best"]){const s=T.filter(t=>t.sym==="SPY"&&t.setup==="GRAIL"&&t.mode===m);console.log("SPY GRAIL Sep 2005 - Sep 2021",m,tr(s.filter(t=>t.d>="2005-09"&&t.d<"2021-10")));
 console.log("Dow GRAIL 1963-1990",m,tr(G.filter(t=>t.mode===m&&t.d<"1991")),"| 1991-95",tr(G.filter(t=>t.mode===m&&t.d>="1991"&&t.d<"1996")));
 for(const dir of[1,-1])console.log("  ",dir>0?"long":"short","before 1996",tr(G.filter(t=>t.mode===m&&t.dir===dir&&t.d<"1996")),"| since",tr(G.filter(t=>t.mode===m&&t.dir===dir&&t.d>="1996")))
 const by={};G.filter(t=>t.mode===m).forEach(t=>{const k=t.sym;by[k]=by[k]||[[],[]];by[k][t.d<"1996"?0:1].push(t.r)});const K=Object.keys(by);console.log("  shares with a positive average: before",K.filter(k=>avg(by[k][0])>0).length,"since",K.filter(k=>avg(by[k][1])>0).length,"of",K.length);
 const s2=T.filter(t=>t.grp==="dow"&&t.setup==="SOUP6"&&t.mode===m);console.log("  SOUP stop on entry day",m,s2.filter(t=>t.d>="1996"&&t.why==="stop0").length,"/",s2.filter(t=>t.d>="1996").length)}
// cover: every trade as (month since Jan 1963, result in tenths of R, clipped to -1.5 .. 6)
const pts=W.map(t=>[(+t.d.slice(0,4)-1963)*12+(+t.d.slice(5,7))-1,Math.max(-15,Math.min(60,Math.round(t.r*10)))]);let s="";pts.forEach(([m,r])=>{s+=String.fromCharCode(35+Math.floor(m/88))+String.fromCharCode(35+m%88)+String.fromCharCode(48+r+15)});fs.writeFileSync(O+"/cover.txt",JSON.stringify(s));console.log("cover chars",s.length);
// dial: first-hour breakout on SPY, worst point after entry and result at 15:59, in 1/100 of a percent
if(fs.existsSync(D+"/intra.json.paths.json")){const P=JSON.parse(fs.readFileSync(D+"/intra.json.paths.json")).filter(p=>p.sym==="SPY");const o={};for(const w of[60,5]){o["m"+w]=P.filter(p=>p.w===w).map(p=>{let a=Math.min(0,p.p[0]);for(let j=1;j<p.l.length;j++)a=Math.min(a,p.l[j]);return[Math.round(-a),Math.round(p.p[p.p.length-1])]})}
 fs.writeFileSync(O+"/dial.json",JSON.stringify(o));for(const w of[60,5])for(const st of[5,10,15,20,25,30,40,50,75,100,150,999]){const v=o["m"+w].map(([a,f])=>(a>=st?-st:f)-2);let run=0,mx=0;v.forEach(x=>{run=x>0?0:run+1;mx=Math.max(mx,run)});const wn=v.filter(x=>x>0),l=v.filter(x=>x<=0);console.log("dial",w,st,"n",v.length,"win",(100*wn.length/v.length).toFixed(1),"avg",(avg(v)/100).toFixed(4),"avgW",(avg(wn)/100).toFixed(2),"avgL",(avg(l)/100).toFixed(2),"run",mx)}}
