// Tables from data/signals.json and data/control.json (made by breakouts.js scan). All results per trade, before the index, minus 0.2% cost.
const fs=require("fs"),path=require("path"),D=path.join(__dirname,"data"),BIG=path.join(require("os").tmpdir(),"oneil");const {run,load}=require("./ftd.js"),{counts}=require("./dist.js");
const S=JSON.parse(fs.readFileSync(BIG+"/signals.json")),C=JSON.parse(fs.readFileSync(BIG+"/control.json"));const COST=0.002;
const g=load("GSPC"),q=load("IXIC");const at={};
// market states on each date
for(const [n,b] of [["g",g],["q",q]]){const {c}=counts(b);const E=run(b,{th:1.25,from:n==="g"?"1950-01-04":"1984-10-12"});const corr=new Uint8Array(b.length),sig=new Uint8Array(b.length);
 for(const e of E){for(let k=e.start;k<e.end;k++)corr[k]=1;for(const s of e.signals)for(let k=s.i;k<=Math.min(s.end,b.length-1);k++)sig[k]=1;}
 // the switch: off when the count reaches 6 or the correction is declared or a signal fails; on at a signal
 let on=1,since=0;const sw=new Uint8Array(b.length);const sigDay=new Set([].concat(...E.map(e=>e.signals.map(s=>s.i)))),fail=new Set([].concat(...E.map(e=>e.signals.filter(s=>s.res==="failed").map(s=>s.end))));let lo=null,day=0;
 for(let i=1;i<b.length;i++){ if(on){let k=0;for(let z=Math.max(since+1,i-24);z<=i;z++)if((b[z][4]/b[z-1][4]-1)*100<=-0.2&&b[z][5]>b[z-1][5])k++;if(k>=6||(corr[i]&&!corr[i-1])||fail.has(i)){on=0;lo=i;day=0;}}
  else{if(b[i][3]<b[lo][3]){lo=i;day=b[i][4]>b[i-1][4]?1:0;}else if(!day){if(b[i][4]>b[i-1][4])day=1;}else day++;if(day>=4&&(b[i][4]/b[i-1][4]-1)*100>=1.25&&b[i][5]>b[i-1][5]){on=1;since=i;}}sw[i]=on;}
 b.forEach((x,i)=>{const m=at[x[0]]=at[x[0]]||{};let s=0,s2=0;for(let k=Math.max(0,i-49);k<=i;k++)s+=b[k][4];for(let k=Math.max(0,i-199);k<=i;k++)s2+=b[k][4];m[n]={sw:sw[i],a50:x[4]>s/50?1:0,a200:x[4]>s2/200?1:0,c:c[i],corr:corr[i],sig:sig[i],i};});}
const f60=(b,d)=>{const i=at[d].g.i;return i+60<g.length?g[i+60][4]/g[i][4]-1:null;};
const st=(a,f=x=>x.r[8])=>{const z=a.filter(x=>!(x.fresh&&f(x)[2]==="time")).map(f);const n=z.length;if(!n)return "n 0";const m=z.reduce((s,x)=>s+x[0]-COST,0)/n,w=z.filter(x=>x[2]==="goal").length,l=z.filter(x=>x[2]==="stop").length;const sd=Math.sqrt(z.reduce((s,x)=>s+(x[0]-COST-m)**2,0)/n);return `n ${n} goal ${(100*w/n).toFixed(1)}% stop ${(100*l/n).toFixed(1)}% resolved-win ${(100*w/(w+l)).toFixed(1)}% avg ${(100*m).toFixed(2)}% ±${(100*sd/Math.sqrt(n)).toFixed(2)} days ${(z.reduce((s,x)=>s+x[1],0)/n).toFixed(0)}`;};
module.exports={S,C,at,st,COST,g,q};
if(require.main===module){
 const vol=x=>x.vx>=1.4,sets={"base+vol":S.filter(x=>x.k==="base"&&vol(x)),"base+vol RS80":S.filter(x=>x.k==="base"&&vol(x)&&x.rs>=80),"base low vol":S.filter(x=>x.k==="base"&&!vol(x)),"cup+vol":S.filter(x=>x.k==="cup"&&vol(x)),"cup+vol RS80":S.filter(x=>x.k==="cup"&&vol(x)&&x.rs>=80),"cup low vol":S.filter(x=>x.k==="cup"&&!vol(x)),"any day":C,"any day RS80":C.filter(x=>x.rs>=80)};
 for(const k in sets)console.log(k.padEnd(16),st(sets[k]),"| 60d fwd",(100*sets[k].filter(x=>x.f!=null).reduce((s,x)=>s+x.f,0)/sets[k].filter(x=>x.f!=null).length/100).toFixed(2));
 console.log("\nSTOPS (goal 20%, 120 sessions)");for(const k of ["base+vol RS80","cup+vol","any day RS80"])for(const s of [3,5,8,10,15,20,99])console.log(k.padEnd(16),String(s).padStart(3),st(sets[k],x=>x.r[s]));
 console.log("\nEXITS with an 8% stop");for(const k of ["base+vol RS80","cup+vol","any day RS80"]){console.log(k.padEnd(16),"goal ",st(sets[k]));console.log(k.padEnd(16),"eight",st(sets[k],x=>x.e8));console.log(k.padEnd(16),"trail",st(sets[k],x=>x.tr));}
 console.log("\nMARKET");for(const k of ["base+vol","base+vol RS80","cup+vol","any day RS80"])for(const n of ["g","q"])for(const m of ["sw","a50","a200"])for(const v of [1,0])console.log(k.padEnd(16),n,m,v,st(sets[k].filter(x=>at[x.d]&&at[x.d][n][m]===v)));
 for(const n of ["g","q"])for(const [a,z] of [[0,2],[3,4],[5,5],[6,30]])console.log("base+vol count",n,a+"-"+z,st(sets["base+vol"].filter(x=>at[x.d]&&at[x.d][n].c>=a&&at[x.d][n].c<=z)));
 console.log("\nYEARS");for(let y=2016;y<=2026;y++)console.log(y,"base",st(sets["base+vol RS80"].filter(x=>x.d.slice(0,4)==y)),"| any",st(sets["any day RS80"].filter(x=>x.d.slice(0,4)==y)));
 console.log("\nFEATURES of cups+vol");const cu=sets["cup+vol"];const cut=(n,f,b)=>b.slice(0,-1).forEach((a,i)=>console.log(n,a+"-"+b[i+1],st(cu.filter(x=>f(x)>=a&&f(x)<b[i+1]))));
 cut("depth",x=>x.dep*100,[12,18,24,34]);cut("handle",x=>x.hd*100,[3,6,10,16]);cut("weeks",x=>x.len/5,[7,15,30,66]);cut("volume x",x=>x.vx,[1.4,2,3,99]);cut("RS",x=>x.rs||0,[1,60,80,90,100]);cut("above pivot %",x=>x.x*100,[0,1.5,3,5.1]);
}
