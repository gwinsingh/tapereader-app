// World Bank Pink Sheet monthly: gold ($/oz) and the total commodity price index -> data/wb.json [[YYYY-MM, gold, index]]
// Input: unzip https://thedocs.worldbank.org/en/doc/18675f1d1639c7a34d463f59263ba0a2-0050012025/related/CMO-Historical-Data-Monthly.xlsx into data/wbx (deleted after use)
const fs=require("fs"),p=__dirname+"/data/wbx/xl/";
const ss=[...fs.readFileSync(p+"sharedStrings.xml","utf8").matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m=>m[1].replace(/<[^>]*>/g,""));
function sheet(n){const x=fs.readFileSync(p+"worksheets/"+n,"utf8"),R=[];for(const r of x.matchAll(/<row [^>]*?>([\s\S]*?)<\/row>/g)){const o={};for(const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)){const v=(/<v>([\s\S]*?)<\/v>/.exec(c[3]||"")||[])[1];if(v!=null)o[c[1]]=/t="s"/.test(c[2])?ss[+v]:v}R.push(o)}return R}
const out={};for(const n of fs.readdirSync(p+"worksheets").filter(f=>/xml$/.test(f))){const R=sheet(n);
 for(let i=0;i<14&&i<R.length;i++)for(const k in R[i]){const s=String(R[i][k]).trim();if(/^Gold$/i.test(s))out.gold=[R,k];if(/^(Total Index|iTOTAL)$/i.test(s)||/Total index/i.test(s))out.idx=out.idx||[R,k]}}
const g={},ix={};for(const r of out.gold[0])if(/^\d{4}M\d\d$/.test(r.A))g[r.A]=+r[out.gold[1]];for(const r of out.idx[0])if(/^\d{4}M\d\d$/.test(r.A))ix[r.A]=+r[out.idx[1]];
const a=Object.keys(g).sort().map(k=>[k.replace("M","-"),g[k],ix[k]]);fs.writeFileSync(__dirname+"/data/wb.json",JSON.stringify(a));console.log(a.length,a[0],a[a.length-1],a.find(r=>r[0]=="1982-10"),a.find(r=>r[0]=="1984-12"));
