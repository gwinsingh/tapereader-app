// What follows a first close under $1? Second version, rewritten in the reader-first review of 27 December 2026.
// Run in this folder: node --max-old-space-size=700 under-a-dollar.js   (about 3 minutes; writes data/under-a-dollar.json and .txt)
// Data: local daily archive (all US-listed shares, delisted ones included, raw prices, 2016-01 to 2026-12).
// Case: first close from $0.50 to $0.99 after at least 60 sessions in a row at $1 or more, average daily trading at least $100,000. One open case per symbol.
// Followed 252 sessions THROUGH reverse splits, or until the share leaves (20 sessions without a bar or without a trade).
// The split list covers only a quarter of these symbols. An unlisted overnight jump of 3x or more counts as a reverse split only when the number of
// shares traded stays under 10 times the average of the ten sessions before; on heavier trading it is news and stays a gain. (Spot check against Yahoo:
// 14 of 16 low-volume jumps were splits, 13 of 19 heavy ones were not.) The first version stopped every case at a split and took news jumps for splits.
const fs=require("fs"),z=require("zlib"),B="D:/workspace/historical-data/alpaca/";
const etf=new Set([].concat(...[JSON.parse(fs.readFileSync(B+"meta/etf.json"))].map(x=>Array.isArray(x)?x:(x.symbols||Object.keys(x)))));
const names=JSON.parse(fs.readFileSync(B+"meta/names.json"));
const nm=(s,d)=>{const r=(names[s]||[]).filter(x=>(x.delisted?x.delisted.slice(0,10):"9999")>=d);return r.length?r[0].name:((names[s]||[])[0]||{}).name||"";};
const FUND=/\b(warrants?|rights?|units?|preferred|funds?|etf|etn)\b/i;
// new shares after a bankruptcy under the same symbol: the old share ends there
const NEW={WLL:"2020-09-02",CRC:"2020-10-28",WOLF:"2025-09-29"};
const sp={};for(const f of fs.readdirSync(B+"splits")){const a=JSON.parse(fs.readFileSync(B+"splits/"+f));if(a.length)sp[f.slice(0,-5)]=Object.fromEntries(a.map(x=>[x.ex_date,x.old_rate/x.new_rate]));}
const days=[];for(const y of fs.readdirSync(B+"1d"))for(const f of fs.readdirSync(B+"1d/"+y))if(/\.csv\.gz$/.test(f))days.push(y+"/"+f);days.sort();
const st={},ev=[],act={},keep={FTR:[],HTZ:[]};
days.forEach((p,i)=>{const d=p.slice(5,15),L=z.gunzipSync(fs.readFileSync(B+"1d/"+p)).toString().split("\n");
 for(let k=1;k<L.length;k++){const v=L[k].split(",");if(v.length<6)continue;const s=v[0],o=+v[1],h=+v[2],l=+v[3],c=+v[4],vol=+v[5];
  if(keep[s]&&d>="2020-01-01"&&d<"2020-12-31")keep[s].push([d,o,h,l,c,vol]);
  if(etf.has(s)||/\./.test(s)||(s.length>=5&&/[WRUPQ]$/.test(s)))continue;
  const f=(sp[s]&&sp[s][d])||0;
  if(act[s]){act[s]=act[s].filter(e=>i-e.i0<=252);for(const e of act[s])e.b.push([i-e.i0,o,c,vol,f]);if(!act[s].length)delete act[s];}
  let q=st[s];if(!q||i-q.i>20)q=st[s]={run:0,dv:0,i,pc:c,e:null};
  const split=f>1||o>=3*q.pc;
  if(q.e){q.e.n++;if(split||q.e.n>=252)q.e=null;}
  else if(!split&&vol>0&&c<1&&c>=.5&&q.run>=60&&q.dv>=1e5&&!FUND.test(nm(s,d))){q.e={s,d,i0:i,p:c,n:0,b:[]};ev.push(q.e);(act[s]=act[s]||[]).push(q.e);}
  q.run=c>=1?q.run+1:0;q.dv=q.dv*.95+c*vol*.05;q.pc=c;q.i=i;}});
const D=days.map(x=>x.slice(5,15)),lim=D[D.length-253],E=ev.filter(e=>e.d<=lim);
function walk(e,{stop=false,heavy=10}={}){let f=1,pc=e.p,pt=0,pv=[],r={s:e.s,d:e.d,p:e.p,min:1,max:1,last:1,end:"gone",cut:0},zero=0;
 for(const[t,o,c,v,L]of e.b){if(t-pt>20||NEW[e.s]===D[e.i0+t])break;zero=v?0:zero+1;if(zero>=20)break;
  const j=o/pc,avg=pv.reduce((x,y)=>x+y,0)/(pv.length||1),k=L>1?(j>L/2.5?L:j):!L&&j>=3&&(!avg||v/avg<=heavy)?j:0;
  if(k){r.cut=1;if(stop){r.end="split";break}f/=k}
  const x=c*f/e.p;r.last=x;r.min=Math.min(r.min,x);r.max=Math.max(r.max,x);pc=c;pt=t;pv.push(v);if(pv.length>10)pv.shift();if(t>=252){r.end="year";break}}
 return r}
const pc=(A,f)=>(100*A.filter(f).length/A.length).toFixed(1),med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1],mean=a=>(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2),out=[];
const rep=(n,A)=>{const l=A.map(x=>x.last).sort((a,b)=>b-a);out.push([n,A.length,"halved",pc(A,x=>x.min<=.5),"doubled",pc(A,x=>x.max>=2),"both",pc(A,x=>x.min<=.5&&x.max>=2),"lower at the end",pc(A,x=>x.last<1),"median end",med(l).toFixed(2),"mean",mean(l),"without best 30",mean(l.slice(30)),"| full year",pc(A,x=>x.end==="year"),"left",pc(A,x=>x.end==="gone"),"split on the way",pc(A,x=>x.cut)].join(" "))};
const R=E.map(e=>walk(e)),seen=new Set();
out.push("sessions "+D.length+", cases to "+lim+", symbols "+new Set(E.map(e=>e.s)).size);
rep("ALL",R);rep("first case of each symbol",R.filter(x=>!seen.has(x.s)&&seen.add(x.s)));rep("stopped at a split",E.map(e=>walk(e,{stop:true})));rep("news limit 3x",E.map(e=>walk(e,{heavy:3})));rep("news limit 100x",E.map(e=>walk(e,{heavy:100})));
rep("without 2020",R.filter(x=>x.d.slice(0,4)!=="2020"));
for(let y=2016;y<2026;y++)rep(y,R.filter(x=>+x.d.slice(0,4)===y));
fs.writeFileSync("data/under-a-dollar.txt",out.join("\n")+"\n");fs.writeFileSync("data/under-a-dollar.json",JSON.stringify({cases:R,keep}));console.log(out.join("\n"));
