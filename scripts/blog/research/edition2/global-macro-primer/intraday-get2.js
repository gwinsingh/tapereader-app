// The same weekday one week before each Fed day (SPY 1-min) as the yardstick, and daily bars of four funds with distributions.
const A=require("../../../../histdata/lib/alpaca.js"),fs=require("fs"),P=__dirname+"/data/";
const off=d=>new Date(d+"T12:00:00Z").toLocaleString("en-US",{timeZone:"America/New_York",timeZoneName:"short"}).includes("EDT")?4:5;
const hm=(t,o)=>{const x=new Date(new Date(t)-o*36e5);return x.getUTCHours()*100+x.getUTCMinutes()};
(async()=>{const m=Object.keys(JSON.parse(fs.readFileSync(P+"fed-spy-1m.json"))),o={};
 for(const d0 of m){const d=new Date(new Date(d0+"T12:00Z")-7*864e5).toISOString().slice(0,10),z=off(d),b=await A.bars({symbols:["SPY"],timeframe:"1Min",start:`${d}T${12+z}:00:00Z`,end:`${d}T${16+z}:01:00Z`,adjustment:"raw"});o[d]=(b.SPY||[]).map(x=>[hm(x.t,z),x.o,x.h,x.l,x.c])}
 fs.writeFileSync(P+"week-before-spy-1m.json",JSON.stringify(o));
 fs.writeFileSync(P+"funds-1d.json",JSON.stringify(await A.bars({symbols:["SPY","IEF","TLT","GLD","UUP"],timeframe:"1Day",start:"2024-12-10",end:"2025-02-28",adjustment:"all"})));
 fs.writeFileSync(P+"funds-1d-raw.json",JSON.stringify(await A.bars({symbols:["SPY","IEF","TLT","GLD","UUP"],timeframe:"1Day",start:"2026-12-07",end:"2026-12-11",adjustment:"raw"})));
 console.log(Object.values(o).filter(x=>x.length>200).length);})().catch(e=>console.log("ERR",e.message));
