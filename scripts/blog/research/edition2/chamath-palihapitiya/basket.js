// Equal money in each vehicle, day by day. Not yet bought = 1 (cash). Tests "if you own them all equally, maybe you're almost at breakeven" (Axios Show, June 2026).
const fs=require("fs"),dir=process.argv[2];const B=JSON.parse(fs.readFileSync(dir+"/bars.json")),Y=JSON.parse(fs.readFileSync(dir+"/yahoo.json")),R=JSON.parse(fs.readFileSync(__dirname+"/buyers.json"));
const post={IPOA:"SPCE",IPOB:"OPEN",IPOC:"CLOV",IPOE:"SOFI",DNAC:"PROK",DNAA:"AKLI"};const days=Y.SPY.map(r=>r[0]).filter(d=>d>="2017-09-13"&&d<="2026-12-24");
const spy={};Y.SPY.forEach(r=>spy[r[0]]=r[2]);const P={};
for(const v of R){const m={};for(const r of B[v.id])if((!v.C||r[0]<v.C.d)&&r[0]<"2023-07-05")m[r[0]]=r[4];if(v.C)for(const r of B[post[v.id]])if(r[0]>=v.C.d)m[r[0]]=v.id==="IPOA"&&r[0]>="2024-06-17"?r[4]/20:r[4];
 let q=10;P[v.id]=days.map(d=>{if(v.end.d<="2024-07-02"&&v.id!=="IPOA"&&d>=v.end.d&&!["OPEN","CLOV","SOFI","PROK"].includes(post[v.id]))return v.end.p;if(d>=v.A.d&&m[d])q=m[d];return q})}
const six=R.filter(v=>v.C),four=six.slice(0,4),sixH=R.filter(v=>/^IPO/.test(v.id));
const val=(L,k,i)=>L.reduce((a,v)=>a+(days[i]>=v[k].d?P[v.id][i]/v[k].p:1),0)/L.length;
const idx=(L,k,i)=>L.reduce((a,v)=>a+(days[i]>=v[k].d?spy[days[i]]/spy[v[k].d]:1),0)/L.length;
const at=d=>{let i=days.length-1;while(days[i]>d)i--;return i};
const S=[["ten",R,"A"],["six mergers",six,"A"],["six mergers",six,"B"],["six mergers",six,"C"],["first six IPOA-F",sixH,"A"],["first four mergers",four,"A"],["first four mergers",four,"B"],["first four mergers",four,"C"]];
for(const [n,L,k] of S){const s=days.map((d,i)=>val(L,k,i));const from=at(L.map(v=>v[k].d).sort().pop());let last=null,cnt=0,mx=[0];for(let i=from;i<s.length;i++){if(s[i]>=1){last=days[i];cnt++}if(s[i]>mx[0])mx=[s[i],days[i]]}
 console.log(n,k,"now",s[s.length-1].toFixed(3),"index",idx(L,k,s.length-1).toFixed(3),"| 24 Jun 2026",s[at("2026-06-24")].toFixed(3),"index",idx(L,k,at("2026-06-24")).toFixed(3),"| all bought",days[from],"last >=1",last,"days>=1",cnt+"/"+(s.length-from),"max",mx[0].toFixed(2),mx[1],"| 11 Feb 2021",s[at("2021-02-11")].toFixed(2),"| best in 2026",Math.max(...s.slice(at("2025-12-31"))).toFixed(3));}
const SP=["2021-02-11","2025-12-04","2026-06-24"];const wk=days.filter((d,i)=>SP.includes(d)||i===days.length-1||new Date(d).getUTCDay()>new Date(days[i+1]).getUTCDay()).filter(d=>d>="2019-06-28");
// What goes public: the averages of each basket (own totals) and, for eleven named dates, what a dollar in each deal had become. No price rows.
const L={six,four,ten:R},K=[["six","A"],["six","B"],["six","C"],["four","A"],["four","B"],["four","C"],["ten","A"]],ii=wk.map(at);const o={w:wk,s:{}};
for(const [n,k] of K)o.s[n+k]=[ii.map(i=>+val(L[n],k,i).toFixed(3)),ii.map(i=>+idx(L[n],k,i).toFixed(3))];
const NM=["2019-12-31","2020-12-31","2021-02-11","2021-12-31","2022-12-30","2023-12-29","2024-12-31","2025-12-04","2025-12-31","2026-06-24","2026-12-24"];o.d=NM;
o.v=R.map(v=>{const r={id:v.id,co:v.co};for(const k of ["A","B","C"])if(v[k])r[k]=NM.map(d=>d<v[k].d?null:+(P[v.id][at(d)]/v[k].p).toPrecision(3));return r});
fs.writeFileSync(__dirname+"/totals.json",JSON.stringify(o));console.log(wk.length,"weeks",JSON.stringify(o).length);
