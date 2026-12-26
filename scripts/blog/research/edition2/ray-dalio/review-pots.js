// reviewer: other stand-ins for the swing and day pots. node rv-pots.js <orb.json> <dir of trades_*.json>
const fs=require("fs"),{corr}=require("./bets.js");const SPY=JSON.parse(fs.readFileSync(__dirname+"/data/SPY.json")),D=SPY.map(r=>r[0]).filter(d=>d>="2016-01-04"),ix=new Map(D.map((d,i)=>[d,i]));
const wk=d=>{const x=new Date(d+"T00:00Z");return new Date(+x+((5-x.getUTCDay()+7)%7)*864e5).toISOString().slice(0,10)};const m=new Map(SPY.map((r,i)=>[r[0],i]));const END="2026-11-27",A="2016-04-01";
const idx={};D.forEach(d=>{if(d>END)return;const k=m.get(d),w=wk(d);idx[w]=(idx[w]||1)*SPY[k][3]/SPY[k-1][3]});const W=Object.keys(idx).filter(w=>w>=A).sort(),I=W.map(w=>idx[w]-1);
const O=JSON.parse(fs.readFileSync(process.argv[2])),cost=0.002;
function day(f,flt){const o={};O.forEach(t=>{if(flt&&!flt(t))return;const x=f(t);if(x==null)return;(o[t[0]]=o[t[0]]||[]).push(x-cost/t[3])});const w={};for(const d in o)if(d<=END)w[wk(d)]=(w[wk(d)]||0)+o[d].reduce((a,b)=>a+b)/o[d].length;return W.map(k=>w[k]||0)}
function swing(file){const T=JSON.parse(fs.readFileSync(file)),s=new Array(D.length).fill(0),n=new Array(D.length).fill(0);T.forEach(t=>{const e=ix.get(t.y);if(e==null)return;t.q.forEach((x,k)=>{if(e+k<D.length){s[e+k]+=x-(k?t.q[k-1]:0);n[e+k]++}})});const w={};D.forEach((d,i)=>{if(d<=END&&n[i])w[wk(d)]=(w[wk(d)]||0)+s[i]/n[i]});return[T.length,W.map(k=>w[k]||0)]}
const DV={"base to 15:55":day(t=>t[5]),"out after 15 min":day(t=>t[7]!=null?t[7]:t[5]),"out after 60 min":day(t=>t[9]!=null?t[9]:t[5]),"2R target":day(t=>t[4]>=2?2:t[5]),"no cost":day(t=>t[5]+cost/t[3])};
const eff=(a,b,c)=>3/(1+2*(a+b+c)/3);
for(const f of fs.readdirSync(process.argv[3]).filter(f=>/^trades_\d_\d+\.json$/.test(f))){const [n,S]=swing(process.argv[3]+"/"+f);for(const k in DV){const a=corr(I,S),b=corr(I,DV[k]),c=corr(S,DV[k]);console.log(f,n,"|",k,"| idx-sw",a.toFixed(2),"idx-day",b.toFixed(2),"sw-day",c.toFixed(2),"bets",eff(a,b,c).toFixed(2))}}
console.log("one account of five swing positions (0.52, 0.10, 0.08):",eff(.52,.10,.08).toFixed(2));
