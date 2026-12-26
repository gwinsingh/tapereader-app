// Writes the data line of the two scenes: interactive/credit-primer-alarm.js and -cover.js (between /*D*/ marks).
const fs=require("fs"),p=__dirname+"/data/",L=JSON.parse(fs.readFileSync(p+"light.json"));
const px=JSON.parse(fs.readFileSync(p+"GSPC.json")).map(r=>({d:r[0],c:r[1]})),me={};px.forEach((r,i)=>me[r.d.slice(0,7)]=i);
const M=L.s.map((_,i)=>(1973+Math.floor(i/12))+"-"+String(i%12+1).padStart(2,"0"));
const dd=M.map(m=>{const e=me[m];let h=0;for(let k=Math.max(0,e-251);k<=e;k++)h=Math.max(h,px[k].c);return Math.round((px[e].c/h-1)*1000)});
const yr=M.map(m=>{const e=me[m];return e+252<px.length?Math.round((px[e+252].c/px[e].c-1)*1000):null});
const gz=fs.readFileSync(p+"ebp.csv","utf8").trim().split("\n").slice(1).map(l=>+l.split(",")[1]),D={s:gz.map(v=>Math.round(v*10000)),dd,mn:L.mn.map((v,i)=>i===M.length-1&&v>1e5?null:Math.round(v*10)),yr,f:L.falls.map(f=>[M.indexOf(f[0]),Math.min(M.length-1,M.indexOf(f[1])),f[3]])};
const line="/*D*/var D = "+JSON.stringify(D)+";/*D*/",cov="/*D*/var D = "+JSON.stringify({s:D.s,f:D.f})+";/*D*/";
for(const [f,l] of [["alarm",line],["cover",cov]]){const q=__dirname+"/../../../interactive/credit-primer-"+f+".js";if(fs.existsSync(q)){const t=fs.readFileSync(q,"utf8");fs.writeFileSync(q,t.replace(/\/\*D\*\/[\s\S]*?\/\*D\*\//,()=>l));console.log(f,t.length)}}
