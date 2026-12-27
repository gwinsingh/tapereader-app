// Did owning the companies with the highest profits, or those in the most concentrated industries, pay? US shares.
// A: Kenneth French, "Portfolios Formed on OP" (value-weighted, monthly) and the 5-factor file. B: Open Source Asset Pricing, October 2026 (value-weighted fifths; Herf, roavol).
// Range = 90% interval from a block bootstrap (24-month blocks, 4,000 draws, both sides drawn together). No trading costs, no tax.
const fs=require("fs"),dir=process.argv[2];
const mon=(f,start)=>{const L=fs.readFileSync(f,"utf8").split(/\r?\n/),o={};let on=!start,head=null;for(const l of L){if(start&&l.includes(start)){on=true;continue;}if(!on)continue;const c=l.split(",").map(s=>s.trim());if(/^\d{6}$/.test(c[0])){o[c[0].slice(0,4)+"-"+c[0].slice(4)]=c.slice(1).map(Number);}else if(!head&&c.length>3){head=c.slice(1);}else if(Object.keys(o).length&&l.trim()===""){break;}}return [head,o];};
const [h,op]=mon(dir+"/ff/x_Portfolios_Formed_on_OP_CSV/Portfolios_Formed_on_OP.csv","Average Value Weight Returns -- Monthly");const [h5,ff]=mon(dir+"/ff/x_F-F_Research_Data_5_Factors_2x3_CSV/F-F_Research_Data_5_Factors_2x3.csv");
const O=JSON.parse(fs.readFileSync(dir+"/osap.json"));const ser=k=>Object.fromEntries(O[k]);
const oc=n=>{const i=h.indexOf(n);const o={};for(const m in op)o[m]=op[m][i];return o;};const mk={};for(const m in ff)mk[m]=ff[m][h5.indexOf("Mkt-RF")]+ff[m][h5.indexOf("RF")];
let sd=7;const rnd=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296;};
const cg=a=>(Math.exp(a.reduce((x,y)=>x+Math.log(1+y/100),0)/a.length*12)-1)*100;
function cmp(name,A,B,from,to){const M=Object.keys(A).filter(m=>B[m]!=null&&m>=from&&m<=to).sort(),a=M.map(m=>A[m]),b=M.map(m=>B[m]),n=M.length,d=[];for(let r=0;r<4000;r++){let x=0,y=0,k=0;while(k<n){const s=Math.floor(rnd()*n);for(let j=0;j<24&&k<n;j++,k++){const i=(s+j)%n;x+=Math.log(1+a[i]/100);y+=Math.log(1+b[i]/100);}}d.push((Math.exp(x/n*12)-Math.exp(y/n*12))*100);}d.sort((p,q)=>p-q);
 let win=0,tot=0;for(let i=0;i+120<=n;i++){tot++;if(cg(a.slice(i,i+120))>cg(b.slice(i,i+120)))win++;}
 console.log(name.padEnd(44),M[0],M[n-1],cg(a).toFixed(1).padStart(6),cg(b).toFixed(1).padStart(6),"gap",(cg(a)-cg(b)).toFixed(1).padStart(5),"range",d[200].toFixed(1),"to",d[3800].toFixed(1),tot?`| 10-year stretches won ${(100*win/tot).toFixed(0)}% of ${tot}`:"");}
const hi=oc("Hi 20"),lo=oc("Lo 20"),h10=oc("Hi 10");
for(const [f,t] of [["1963-07","2026-10"],["1963-07","1984-12"],["1985-01","2004-12"],["2005-01","2026-10"],["2014-10","2026-10"]]){cmp("most profitable fifth v least",hi,lo,f,t);cmp("most profitable fifth v market",hi,mk,f,t);}
cmp("most profitable tenth v market",h10,mk,"1963-07","2026-10");
for(const [f,t] of [["1963-07","2025-12"],["1963-07","1984-12"],["1985-01","2004-12"],["2005-01","2025-12"],["2014-10","2025-12"]]){cmp("Herf: most concentrated (01) v least (05)",ser("Herf|01"),ser("Herf|05"),f,t);cmp("Herf: most concentrated (01) v market",ser("Herf|01"),mk,f,t);}
for(const k of ["HerfAsset"])cmp(k+" 01 v 05",ser(k+"|01"),ser(k+"|05"),"1963-07","2025-12");
cmp("GP top v bottom",ser("GP|05"),ser("GP|01"),"1963-07","2025-12");cmp("GP top v market",ser("GP|05"),mk,"1963-07","2025-12");
cmp("roavol 01 v 05 (equal weight)",ser("roavol|01"),ser("roavol|05"),"1970-01","2025-12");cmp("roavol 01 v 05",ser("roavol|01"),ser("roavol|05"),"2005-01","2025-12");cmp("PM 05 v 01 (equal weight)",ser("PM|05"),ser("PM|01"),"1963-07","2025-12");
// growth of $1 for the figure, year ends
const gr=(S,from)=>{let v=1;const o={};for(const m of Object.keys(mk).filter(m=>m>=from).sort()){if(S[m]==null)break;v*=1+S[m]/100;if(/-12$/.test(m)||m==="2026-10")o[m.slice(0,4)]=+v.toFixed(2);}return o;};
for(const [n,S] of [["profitable fifth",hi],["least profitable",lo],["market",mk],["concentrated",ser("Herf|01")],["competitive",ser("Herf|05")]]){const g=gr(S,"1963-07");console.log(n,g[2025],g[2026]||"");}
fs.writeFileSync(__dirname+"/data/moat.json",JSON.stringify({hi:gr(hi,"1963-07"),lo:gr(lo,"1963-07"),mk:gr(mk,"1963-07"),con:gr(ser("Herf|01"),"1963-07"),com:gr(ser("Herf|05"),"1963-07")}));
