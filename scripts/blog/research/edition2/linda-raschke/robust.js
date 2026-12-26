// Does the break in the Holy Grail result survive other choices?  node robust.js <folder of fetch.js> <folder with the other large companies> 
// Sample 2 was listed before it was run: 39 large (38 had data) US companies with prices since about 1980 or earlier that were not in the Dow at the end of 1995. All of them still trade today, a bias that sample 1 (index members of 1995) has less of.
const {execFileSync}=require("child_process"),fs=require("fs"),path=require("path"),[,,A,Z]=process.argv;const src=fs.readFileSync(path.join(__dirname,"daily.js"),"utf8");
function variant(name,edit,dir,all){const t=path.join(A,"_v.js"),o=path.join(A,"_v.out");let s=edit(src);if(all)s=s.replace(/DOW="[^"]*"\.split\(" "\)\.filter\([\s\S]*?\);/,'DOW='+JSON.stringify(all)+';').replace('for(const s of IDX)','for(const s of [])');fs.writeFileSync(t,s);execFileSync(process.execPath,["--max-old-space-size=1500",t,dir,o],{stdio:"ignore",maxBuffer:1e8});
 const All=JSON.parse(fs.readFileSync(o)).trades.filter(t=>t.grp==="dow");for(const W of["GRAIL"].concat(name==="other large companies"?["SOUP6"]:[])){const T=All.filter(t=>t.setup===W);const f=(m,a,z)=>{const v=T.filter(t=>t.mode===m&&t.d>=a&&t.d<z),n=v.length,mu=v.reduce((s,t)=>s+t.r,0)/n,by={};v.forEach(t=>by[t.d.slice(0,7)]=(by[t.d.slice(0,7)]||0)+t.r-mu);return`n ${n} win ${(100*v.filter(t=>t.g>0).length/n).toFixed(1)}% R ${mu.toFixed(3)} (se ${(Math.sqrt(Object.values(by).reduce((s,x)=>s+x*x,0))/n).toFixed(3)})`};
 console.log(name,W);for(const m of["worst","best"])console.log("  ",m,"1963-95",f(m,"1963","1996"),"| 1980-95",f(m,"1980","1996"),"| 1996-2010",f(m,"1996","2011"),"| 2011-26",f(m,"2011","2027"),"| 1996-2026",f(m,"1996","2027"))}fs.unlinkSync(t);fs.unlinkSync(o)}
const id=s=>s;
const ONLY=process.argv[4]==="other";if(!ONLY){variant("as published",id,A);
variant("ADX above 25",s=>s.replace("A[i-1]>30?0:","A[i-1]>25?0:"),A);
variant("ADX above 40",s=>s.replace("A[i-1]>30?0:","A[i-1]>40?0:"),A);
variant("no objective, out after 10 sessions",s=>s.replace('e,st,hh,10,b[i][0],mode,{rr','e,st,null,10,b[i][0],mode,{rr'),A);
variant("order good for one session only",s=>s.replace("j<=i+5&&j<N","j<=i+1&&j<N"),A);
variant("no costs",s=>s.replace("load(s),0.001","load(s),0"),A);}
if(Z){const L=fs.readdirSync(Z).map(f=>f.replace(".json",""));console.log(L.length,"other companies:",L.join(" "));variant("other large companies",id,Z,L)}
