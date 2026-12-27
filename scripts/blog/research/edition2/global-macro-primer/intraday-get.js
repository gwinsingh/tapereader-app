// One-minute bars of the Fed days since 2016 (SPY) and of four funds on two of them. Alpaca SIP; kept only in ./data
const A=require("../../../../histdata/lib/alpaca.js"),fs=require("fs"),P=__dirname+"/data/";
const off=d=>new Date(d+"T12:00:00Z").toLocaleString("en-US",{timeZone:"America/New_York",timeZoneName:"short"}).includes("EDT")?4:5;
const hm=(t,o)=>{const x=new Date(new Date(t)-o*36e5);return x.getUTCHours()*100+x.getUTCMinutes()};
const day=async(S,d)=>{const o=off(d),b=await A.bars({symbols:S,timeframe:"1Min",start:`${d}T${String(9+o).padStart(2,"0")}:30:00Z`,end:`${d}T${16+o-0}:01:00Z`,adjustment:"raw"});return Object.fromEntries(Object.entries(b).map(([s,v])=>[s,v.map(x=>[hm(x.t,o),x.o,x.h,x.l,x.c,x.v])]))};
(async()=>{const m=JSON.parse(fs.readFileSync(P+"fomc-meetings.json")).filter(x=>x.kind==="meeting"&&x.date>="2016"&&x.date<"2026-12-25").map(x=>x.date),o={};
 for(const d of m)o[d]=(await day(["SPY"],d)).SPY;fs.writeFileSync(P+"fed-spy-1m.json",JSON.stringify(o));
 const f={};for(const d of ["2024-12-18","2026-12-09"])f[d]=await day(["SPY","IEF","TLT","GLD","UUP","FXE"],d);fs.writeFileSync(P+"case-1m.json",JSON.stringify(f));
 console.log(m.length,Object.entries(o).map(([d,v])=>d+":"+(v||[]).length).join(" "));})().catch(e=>console.log("ERR",e.message));
