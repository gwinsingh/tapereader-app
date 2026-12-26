// Puts the kit data into template.html -> index.html.   node make.js [first-day ...]
const fs=require("fs"),path=require("path"),K=path.join(__dirname,"../../kit/data/");
const days=require(K+"spy-5m.json").days,falls=require(K+"falls.json").falls;
const pick=process.argv.length>2?process.argv.slice(2):["2026-12-23","2026-12-10","2026-11-25","2026-12-16","2026-11-20","2026-12-22","2026-12-15","2026-12-14","2026-11-24","2026-12-11"];
const nice=(d,wk)=>{const x=new Date(d+"T12:00:00Z");return x.toLocaleDateString("en-GB",{timeZone:"UTC",...(wk?{weekday:"long"}:{}),day:"numeric",month:"long",year:"numeric"}).replace(",","")};
const D=pick.map(d=>{const r=days[d].filter(b=>b[0]>="09:30"&&b[0]<"16:00");if(r.length!==78||r.some(b=>!b[5]))throw Error(d+" is not a full session");
  const z=Math.floor(Math.min(...r.map(b=>b[3])));return{n:nice(d,true),z,b:r.flatMap(b=>[...[b[1],b[2],b[3],b[4]].map(v=>Math.round((v-z)*100)),Math.round(b[5]/1e4)])}});
const F=["1929","1973","1987","2000","2007","2020"].map(id=>{const f=falls.find(x=>x.id===id),n=f.tradingDaysToLow,p=[];
  for(let i=0;i<=48;i++)p.push(+(100+f.pct[Math.round(i/48*n)]).toFixed(1));return{y:id,d:n,l:f.lowPct,a:nice(f.peak),z:nice(f.low),p}});
let h=fs.readFileSync(path.join(__dirname,"template.html"),"utf8");
h=h.replace("/*FIRST*/",()=>D[0].n).replace("/*DAYS*/",()=>JSON.stringify(D)).replace("/*FALLS*/",()=>JSON.stringify(F));
fs.writeFileSync(path.join(__dirname,"index.html"),h);console.log("index.html",(h.length/1024).toFixed(0)+" KB",D.map(d=>d.n).join(" | "),F.map(f=>f.y+" "+f.d+" "+f.p[48]).join(", "));
