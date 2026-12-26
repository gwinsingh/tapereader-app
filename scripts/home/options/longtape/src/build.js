// node src/build.js : puts the kit data into src/page.html and writes index.html (nothing to build at run time)
const fs=require("fs"),p=require("path"),kit=p.join(__dirname,"../../../kit/data/");
const rows=JSON.parse(fs.readFileSync(kit+"spx-weekly.json")).rows,falls=JSON.parse(fs.readFileSync(kit+"falls.json")).falls;
const D=864e5,t0=Date.parse(rows[0][0]);
const dev=rows.map((r,i)=>Math.round((Date.parse(r[0])-t0)/D)-i*7);           // days off the 7-day grid
if(dev.some(d=>d<-6||d>7))throw Error("grid "+Math.min(...dev)+" "+Math.max(...dev));
const yr=d=>{const y=+d.slice(0,4),a=Date.UTC(y,0,1),b=Date.UTC(y+1,0,1);return y+(Date.parse(d)-a)/(b-a)};
// the whole century as one small path, 1000 x 100
const L=rows.map(r=>Math.log(r[1])),lo=Math.min(...L),hi=Math.max(...L),x0=yr(rows[0][0]),x1=yr(rows.at(-1)[0]);
let mini="";rows.forEach((r,i)=>{if(i%6&&i!==rows.length-1)return;mini+=(mini?"L":"M")+((yr(r[0])-x0)/(x1-x0)*1000).toFixed(1)+" "+(96-(L[i]-lo)/(hi-lo)*92).toFixed(1)});
// eleven falls from the same starting point, first 252 sessions
let fp="";for(const f of falls){const a=f.pct.slice(0,253).map(v=>Array.isArray(v)?v[1]:(v&&v.p!==undefined?v.p:v));let d="";a.forEach((v,i)=>{if(i%2&&i!==a.length-1)return;d+=(d?"L":"M")+(i/252*600).toFixed(1)+" "+(-v*4.1).toFixed(1)});
 fp+=`<path d="${d}"${f.id==="2026"?' class="this"':""}/>`;if(f.id==="2026"){const i=a.length-1;fp+=`<circle cx="${(i/252*600).toFixed(1)}" cy="${(-a[i]*4.1).toFixed(1)}" r="5"/>`}}
let h=fs.readFileSync(p.join(__dirname,"page.html"),"utf8");
const put=(k,v)=>{h=h.split("/*"+k+"*/").join(v)};
put("CLOSES",rows.map(r=>r[1]).join(" "));put("DEV",dev.map(d=>String.fromCharCode(103+d)).join(""));put("MINI",mini);put("FALLS",fp);
fs.writeFileSync(p.join(__dirname,"../index.html"),h);console.log("index.html",(h.length/1024).toFixed(0)+" KB");
