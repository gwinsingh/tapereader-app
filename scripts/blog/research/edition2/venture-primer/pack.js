// Builds the data of the cover and of the listings figure from data/listings.json and writes them into interactive/. Run: node pack.js
const fs=require("fs"),p=require("path");const I=p.join(__dirname,"../../../interactive");const R=JSON.parse(fs.readFileSync(p.join(__dirname,"data/listings.json"))).filter(r=>r.y3!=null);
let sd=5;const rnd=()=>{sd=(sd+0x6D2B79F5)|0;let t=Math.imul(sd^(sd>>>15),1|sd);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};
const nm=s=>s.replace(/\s+/g," ").replace(/,? ?\b(Inc|Corp|Ltd|LTD|Plc|PLC|Llc|LLC|N\.?V|S\.?A|Holdings?|Hldgs?|Group|Co|AG|SE|Technologies|Technology|Therapeutics|Pharmaceuticals?|Pharma|Biosciences|BioTherapeutics|Biopharma)\.?$/g,"").replace(/,? ?\b(Inc|Corp|Ltd|Plc|Holdings?|Hldgs?)\.?$/g,"").replace(/[,.]$/,"").trim();
const names=R.map(r=>nm(r.n));const cnt={};names.forEach(n=>cnt[n]=(cnt[n]||0)+1);
// cover: relax circles in a box of 1.22 to 1
const C=R.map((r,i)=>({i,r:Math.max(1,Math.sqrt(r.y3))+0.14}));let area=C.reduce((a,c)=>a+Math.PI*c.r*c.r,0)/0.80;const H=Math.sqrt(area/1.22),W=H*1.22;
C.sort((a,b)=>b.r-a.r).forEach((c,k)=>{if(k<30){let best=null,bd=-1;for(let q=0;q<400;q++){const x=(rnd()-.5)*(W-2*c.r),y=(rnd()-.5)*(H-2*c.r);let d=9e9;for(let j=0;j<k;j++)d=Math.min(d,Math.hypot(C[j].x-x,C[j].y-y)-C[j].r-c.r);if(d>bd){bd=d;best=[x,y];}}c.x=best[0];c.y=best[1];}else{c.x=(rnd()-.5)*(W-2);c.y=(rnd()-.5)*(H-2);}});
for(let it=0;it<5000;it++){let ov=0;for(let a=0;a<C.length;a++)for(let b=a+1;b<C.length;b++){const A=C[a],B=C[b],dx=B.x-A.x,dy=B.y-A.y,m=A.r+B.r;if(Math.abs(dx)>=m||Math.abs(dy)>=m)continue;const d=Math.hypot(dx,dy)||1e-3;if(d<m){const s=(m-d)/d*0.5,wa=B.r*B.r/(A.r*A.r+B.r*B.r);A.x-=dx*s*2*wa;A.y-=dy*s*2*wa;B.x+=dx*s*2*(1-wa);B.y+=dy*s*2*(1-wa);ov=Math.max(ov,m-d);}}
 for(const c of C){c.x=Math.max(-W/2+c.r,Math.min(W/2-c.r,c.x));c.y=Math.max(-H/2+c.r,Math.min(H/2-c.r,c.y));}if(ov<0.06){console.log("packed after",it);break;}if(it===4999)console.log("overlap left",ov.toFixed(3));}
const ch=v=>String.fromCharCode(35+Math.min(90,Math.max(0,Math.round(v)))).replace("\\","]");const P=C.map(c=>{const r=R[c.i];let s="";for(let m=0;m<=36;m+=3)s+=ch(Math.sqrt(r.path[m])*15);return [Math.round(c.x*20),Math.round(c.y*20),r.y3>r.s3?1:0,s];});
const top=C.slice(0,3).map((c,k)=>[k,names[c.i]]);console.log("box",W.toFixed(1),H.toFixed(1),"top",top.map(t=>t[1]+" "+R[C[t[0]].i].y3.toFixed(1)).join(", "),"beat",P.filter(q=>q[2]).length);
let src=fs.readFileSync(p.join(__dirname,"cover.src.js"),"utf8");fs.writeFileSync(p.join(I,"venture-primer-cover.js"),src.replace("/*DATA*/",()=>`var W=${W.toFixed(2)},H=${H.toFixed(2)},P=${JSON.stringify(P)},TOP=${JSON.stringify(top)};`));
// field: name, months since Jan 2016 (with day), result x1000, one-year x1000, S&P x100
const L=R.map((r,i)=>[cnt[names[i]]>1?names[i]+" ("+r.s+")":names[i],r.d.slice(2).replace(/-/g,""),+r.y3.toFixed(3),+r.y1.toFixed(2),+r.s3.toFixed(2)]);
src=fs.readFileSync(p.join(__dirname,"field.src.js"),"utf8");fs.writeFileSync(p.join(I,"venture-primer-field.js"),src.replace("/*DATA*/",()=>"var L="+JSON.stringify(L)+";"));
for(const f of ["cover","field"])console.log(f,fs.statSync(p.join(I,"venture-primer-"+f+".js")).size);
