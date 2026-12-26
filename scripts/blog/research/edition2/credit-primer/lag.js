// Reviewer: base rates, neighbours of the half point, and the rule acted on one or two months late.
const fs=require("fs"),p=__dirname+"/data/";
const gz=fs.readFileSync(p+"ebp.csv","utf8").trim().split("\n").slice(1).map(l=>{const c=l.split(",");return{m:c[0].slice(0,7),s:+c[1]}});
const px=JSON.parse(fs.readFileSync(p+"GSPC.json")).map(r=>({d:r[0],c:r[1]})),me={};px.forEach((r,i)=>me[r.d.slice(0,7)]=i);const gi=new Map(gz.map((g,i)=>[g.m,i]));
function falls(D,U){const o=[];let hi=0,lo=-1;for(let i=0;i<px.length;i++){if(lo<0){if(px[i].c>=px[hi].c)hi=i;else if(px[i].c<=px[hi].c*(1-D))lo=i}else if(px[i].c<px[lo].c)lo=i;else if(px[i].c>=px[lo].c*(1+U)){o.push([hi,lo]);hi=i;lo=-1}}if(lo>=0)o.push([hi,lo]);return o}
const lit=X=>gz.map((g,i)=>i<12?null:g.s-Math.min(...gz.slice(i-12,i).map(a=>a.s))>=X-1e-9);
const al=L=>{const A=[];for(let i=12;i<gz.length;i++){if(!L[i])continue;let ok=1;for(let k=1;k<=6;k++)if(L[i-k])ok=0;if(ok)A.push(i)}return A};
for(const lag of [0,1,2])for(const X of [.3,.4,.45,.5,.55,.75]){const L=lit(X),A=al(L);const st=i=>gz[i+lag]?me[gz[i+lag].m]:null;const ev=i=>{const e=st(i);if(e==null||e+252>=px.length)return null;let mn=1e9;for(let k=e+1;k<=e+252;k++)mn=Math.min(mn,px[k].c);return[mn/px[e].c-1<=-.15,(px[e+252].c/px[e].c-1)*100]};
const r=A.map(ev).filter(Boolean);const F=falls(.15,.25).filter(f=>gi.get(px[f[0]].d.slice(0,7))>=12);
const top=F.filter(f=>{const ih=gi.get(px[f[0]].d.slice(0,7));return L[ih-lag]}).length;
const g=on=>{const x=[];for(let i=12;i<gz.length;i++){const e=ev(i);if(e&&(on==null||L[i]===on))x.push(e)}return x.length+":"+(x.filter(e=>e[0]).length/x.length*100).toFixed(0)+"% mean "+(x.reduce((a,e)=>a+e[1],0)/x.length).toFixed(1)};
console.log("lag",lag,"X",X,"alarms",r.length,"hit",r.filter(e=>e[0]).length,"mean",(r.reduce((a,e)=>a+e[1],0)/r.length).toFixed(1),"top",top,"| all",g(null),"lit",g(true),"dark",g(false))}
const F=falls(.15,.15).filter(f=>px[f[0]].d>="1974");console.log("15/15 falls",F.length);const L=lit(.5);console.log(F.filter(f=>L[gi.get(px[f[0]].d.slice(0,7))]).map(f=>px[f[0]].d));
const h=px.findIndex(r=>r.d=="2026-10-06");console.log(px[h],px[px.length-1], (px[px.length-1].c/px[h].c-1)*100, (6893.46/px[h].c-1)*100);
// monthly low sets
[["2002-10"],["2008-11"],["2020-03"]].forEach(([m])=>console.log(m,gz[gi.get(m)].s));
const e=me["2000-02"];const lo=px.find(r=>r.d=="2002-10-09").c;console.log("Feb 2000 to low",(lo/px[e].c-1)*100, px[e]);
for(const [a,b] of [["1996-01","2026-11"]]){const z=gz.filter(g=>g.m>=a&&g.m<=b).sort((x,y)=>y.s-x.s).slice(0,22).map(g=>g.m+":"+g.s.toFixed(2));console.log(z.join(" "))}
const lows=gz.filter(g=>g.m>="1984-07");console.log(gz.filter(g=>g.s<.8349).map(g=>g.m).slice(-5));
