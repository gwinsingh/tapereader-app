// node teams.js <folder with gl/ (Retrosheet game logs 1980-2025), nba.csv (FiveThirtyEight nbaallelo.csv), nfl.csv (nflverse games.csv)>
const fs=require("fs");
function corr(p){const n=p.length,mx=p.reduce((s,q)=>s+q[0],0)/n,my=p.reduce((s,q)=>s+q[1],0)/n;let a=0,b=0,c=0;for(const[x,y]of p){a+=(x-mx)*(y-my);b+=(x-mx)**2;c+=(y-my)**2}return a/Math.sqrt(b*c)}
function run(name,seasons,ns){ // seasons: {key:[results in order 1/0/.5]}
 const K=Object.keys(seasons);console.log(name,"team seasons",K.length);
 // centre within season: win rates average .5 already
 for(const n of ns){const p=[];for(const k of K){const r=seasons[k];if(r.length<2*n)continue;const a=r.slice(0,n),b=r.slice(n,2*n);p.push([a.reduce((x,y)=>x+y)/n,b.reduce((x,y)=>x+y)/n])}
  // odd-even too
  const q=[];for(const k of K){const r=seasons[k].slice(0,2*n);if(r.length<2*n)continue;let a=0,b=0;r.forEach((v,i)=>i%2?b+=v:a+=v);q.push([a/n,b/n])}
  if(p.length>50){const r=corr(p),z=Math.atanh(r),se=1.96/Math.sqrt(p.length-3);const s=p.slice().sort((x,y)=>y[0]-x[0]),t=s.slice(0,Math.round(s.length/10));const m=(v,i)=>(v.reduce((x,y)=>x+y[i],0)/v.length*100).toFixed(1);console.log(n,"games N",p.length,"r",r.toFixed(3),"["+Math.tanh(z-se).toFixed(2)+","+Math.tanh(z+se).toFixed(2)+"]","odd/even",corr(q).toFixed(3),"top10% then",m(t,0),"next",m(t,1))}}
}
const push=(o,k,v)=>(o[k]=o[k]||[]).push(v);
let S={};for(const f of fs.readdirSync((process.argv[2]||".")+"/gl")){const y=+f.replace(/\D/g,"");if(!y)continue;fs.readFileSync((process.argv[2]||".")+"/gl/"+f,"latin1").trim().split("\n").forEach(l=>{const c=l.split(",").map(s=>s.replace(/"/g,""));const vr=+c[9],hr=+c[10];if(vr===hr)return;push(S,y+c[3],vr>hr?1:0);push(S,y+c[6],hr>vr?1:0)})}
const short=Object.values(S).filter(r=>r.length<150).length;console.log("mlb short",short,Object.keys(S).slice(0,2),Object.keys(S).pop());run("MLB",S,[5,10,20,40,80,81]);
let N={};fs.readFileSync((process.argv[2]||".")+"/nba.csv","utf8").trim().split("\n").slice(1).forEach(l=>{const c=l.split(",");const y=+c[4];if(c[7]==="1"||y<1980||c[2]!=="NBA")return;push(N,y+c[8],[+c[6],c[20]==="W"?1:0])});for(const k in N)N[k]=N[k].sort((a,b)=>a[0]-b[0]).map(x=>x[1]);run("NBA 1980-2015",N,[5,10,20,40,41]);
let F={};fs.readFileSync((process.argv[2]||".")+"/nfl.csv","utf8").trim().split("\n").slice(1).forEach(l=>{const c=l.split(",");if(c[2]!=="REG"||c[8]===""||c[8]==="NA")return;const a=+c[8],h=+c[10],v=a>h?1:a<h?0:.5;push(F,c[1]+c[7],v);push(F,c[1]+c[9],1-v)});run("NFL 1999-",F,[4,8]);console.log(Object.keys(F).pop());
