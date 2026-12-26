// Whole-market daily bars (Alpaca SIP, 2016-2026, delisted included) → one compact file per batch of symbols.
// node prep.js <archive> <outdir>   Keeps US shares (no funds) that traded $20m a day at $10 or more on at least 20 days.
const fs=require("fs"),path=require("path"),zlib=require("zlib");
const A=process.argv[2]||"D:/workspace/historical-data/alpaca",OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
const etf=new Set(JSON.parse(fs.readFileSync(A+"/meta/etf.json")).symbols);
const files=[];for(let y=2016;y<=2026;y++)fs.readdirSync(`${A}/1d/${y}`).sort().forEach(f=>/\.csv\.gz$/.test(f)&&files.push(`${A}/1d/${y}/${f}`));
const days=files.map(f=>path.basename(f).slice(0,10));
const rd=(f)=>zlib.gunzipSync(fs.readFileSync(f)).toString("latin1").split("\n");
const cnt=new Map();const cache=OUT+"/syms.json";let syms;
if(fs.existsSync(cache))syms=JSON.parse(fs.readFileSync(cache));else{
 files.forEach((f,i)=>{const L=rd(f);for(let k=1;k<L.length;k++){const p=L[k].split(",");if(p.length<6||etf.has(p[0]))continue;if(+p[4]>=10&&p[4]*p[5]>=2e7)cnt.set(p[0],(cnt.get(p[0])||0)+1)}if(i%250==0)console.log(days[i],cnt.size)});
 syms=[...cnt].filter(x=>x[1]>=20).map(x=>x[0]).sort();fs.writeFileSync(cache,JSON.stringify(syms));fs.writeFileSync(OUT+"/days.json",JSON.stringify(days));}
console.log("symbols",syms.length,"days",days.length);
const B=1200,N=days.length;
for(let b=0;b*B<syms.length;b++){const S=syms.slice(b*B,(b+1)*B),ix=new Map(S.map((s,i)=>[s,i])),a=new Float32Array(S.length*N*5);
 files.forEach((f,d)=>{const L=rd(f);for(let k=1;k<L.length;k++){const l=L[k],s=l.slice(0,l.indexOf(","));const i=ix.get(s);if(i==null)continue;const p=l.split(",");const o=(i*N+d)*5;for(let j=0;j<5;j++)a[o+j]=+p[j+1]}});
 fs.writeFileSync(`${OUT}/b${b}.bin`,Buffer.from(a.buffer));fs.writeFileSync(`${OUT}/b${b}.json`,JSON.stringify(S));console.log("batch",b,S.length);}
