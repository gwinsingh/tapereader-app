// Fills post.tpl.md and the cover from the computed data. node make.js
const fs=require("fs"),J=f=>JSON.parse(fs.readFileSync(__dirname+"/data/"+f+".json")),B=__dirname+"/../../../";
const R=require("./recipe.js"),{run,months,F,years,REC}=R;
const map={stocks:"VFINX",long:"VUSTX",mid:"VFITX",gold:"GLD",com:"PCRIX",agg:"VBMFX"},RF=(k,p)=>{const o={};for(const a in map)o[a]=F[map[a]][k]/F[map[a]][p]-1;return o},ms=months("2004-11","2026-12");
const Y=w=>years(run(ms,w,RF,w.stocks===1?0:.0005)).slice(1).map(x=>x[1]);
const pk=J("picker"),keep=[0,1,3,4,5];const pots=J("pots");const ord=pots.w.map((x,i)=>i).sort((a,b)=>pots.index[a]-pots.index[b]);const bits=a=>ord.map(i=>a[i]<0?1:0).join("");
const V={RECIPE:JSON.stringify(Y(REC)),SIXTY:JSON.stringify(Y({stocks:.6,agg:.4})),STOCKS:JSON.stringify(Y({stocks:1})),YEARS:JSON.stringify(Array.from({length:22},(_,i)=>2005+i)),PER:JSON.stringify(keep.map(k=>pk.per[k].replace('-','–'))),CORR:JSON.stringify(keep.map(k=>pk.m[k])),IDX:bits(pots.index),SWG:bits(pots.swing),DAY:bits(pots.day)};
let t=fs.readFileSync(__dirname+"/post.tpl.md","utf8");for(const k in V)t=t.split("@@"+k+"@@").join(V[k]);if(/@@/.test(t))throw "left over";fs.writeFileSync(B+"posts/2026-11-23-ray-dalio.md",t);
// cover: one point every 7 weeks: separate bets over the last 26 weeks, and each fund's own standardised move over the same weeks
const roll=J("roll"),z=J("z"),ix=[],low=roll.reduce((a,r,i)=>r[1]<roll[a][1]?i:a,0);for(let i=low%7;i<roll.length;i+=7)ix.push(i);if(ix[ix.length-1]<roll.length-1)ix.push(roll.length-1);
const bets=ix.map(i=>roll[i][1]),when=ix.map(i=>+(+roll[i][0].slice(0,4)+(+roll[i][0].slice(5,7)-1)/12+(+roll[i][0].slice(8))/365).toFixed(2));
const w=z.map(a=>ix.map(i=>{let s=0,n=0;for(let k=Math.max(0,i-12);k<=i;k++){s+=a[k];n++}return Math.round(10*s/Math.sqrt(n))}));
let c=fs.readFileSync(__dirname+"/cover.src.js","utf8").replace("@@B@@",JSON.stringify(bets)).replace("@@T@@",JSON.stringify(when)).replace("@@W@@",JSON.stringify(w));fs.writeFileSync(B+"interactive/ray-dalio-cover.js",c);console.log("points",ix.length,"min",Math.min(...bets),when[bets.indexOf(Math.min(...bets))],"max",Math.max(...bets),when[bets.indexOf(Math.max(...bets))]);
