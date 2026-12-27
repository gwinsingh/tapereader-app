// The road to a hundredfold. For every current S&P 500 member whose daily close reached 100 times its first close on Yahoo Finance (split-adjusted, no dividends):
// how often did it fall by half or more from its highest close before it got there? A fall counts once; the count is armed again only by a new high.
// node hundred.js <temp folder>
const fs=require("fs"),p=require("path");const T=process.argv[2],X=JSON.parse(fs.readFileSync(p.join(T,"sp_x.json"))),R=[],near=[];const iso=t=>new Date(t*1000).toISOString().slice(0,10),yrs=(a,b)=>(Date.parse(b)-Date.parse(a))/864e5/365.25;
function road(D,base,mult,lim){let pk=base,pd=D[0][0],n=0,armed=true,worst=0,wd,hit=null,long=0,ld,n70=0,a70=true;for(const [d,c] of D){if(c>=pk){pk=c;pd=d;armed=true;a70=true}else{const f=1-c/pk;if(f>=lim-1e-9&&armed){n++;armed=false}if(f>=.7&&a70){n70++;a70=false}if(f>worst){worst=f;wd=d}const y=yrs(pd,d);if(y>long){long=y;ld=pd}}if(c>=base*mult){hit=d;break}}return {hit,n,n70,worst,wd,long,ld};}
// left out: series with a price error or a split-off that Yahoo did not adjust (Franklin Resources, Hubbell, NVR, Tractor Supply, Lennar)
const OUT=["BEN","HUBB","NVR","TSCO","LEN"];
for(const f of fs.readdirSync(p.join(T,"d"))){const j=JSON.parse(fs.readFileSync(p.join(T,"d",f)));if(OUT.includes(j.s))continue;let D=j.t.map((t,i)=>[iso(t),j.c[i]]).filter(x=>x[1]>0&&x[0]<="2026-12-24");
 // single-day spikes that vanish next day are data errors
 for(let i=1;i<D.length-1;i++){const a=D[i-1][1],b=D[i][1],c=D[i+1][1];if((b/a>2.5&&b/c>2.5)||(b/a<.4&&b/c<.4)){console.log("SPIKE",j.s,D[i][0],a,b,c);D[i][1]=a;}if(b/a<.45||b/a>2.2)console.log("JUMP",j.s,D[i-1][0],a.toFixed(4),D[i][0],b.toFixed(4));}
 const r=road(D,D[0][1],100,.5);const o={s:j.s,name:j.name,first:D[0][0],b:D[0][1],...r};if(r.hit){o.y=yrs(o.first,r.hit);R.push(o)}else near.push(j.s);}
const med=a=>{a=a.slice().sort((x,y)=>x-y);const n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2};const K=Object.values(X).length;
console.log("members read",K,"reached 100x",R.length,"60x+ but not 100x on daily closes",near.length);
const h={};R.forEach(r=>h[r.n]=(h[r.n]||0)+1);console.log("falls of half on the way:",JSON.stringify(h),"median",med(R.map(r=>r.n)),"none",R.filter(r=>!r.n).map(r=>r.s+" worst "+(100*r.worst).toFixed(0)).join(", "));
console.log("share with >=1",(100*R.filter(r=>r.n).length/R.length).toFixed(1),">=2",(100*R.filter(r=>r.n>1).length/R.length).toFixed(1),"with a fall >=70%",(100*R.filter(r=>r.n70).length/R.length).toFixed(1),R.filter(r=>r.n70).length,"median worst",(100*med(R.map(r=>r.worst))).toFixed(1),"median years to 100x",med(R.map(r=>r.y)).toFixed(1),"fastest",R.slice().sort((a,b)=>a.y-b.y).slice(0,6).map(r=>r.s+" "+r.y.toFixed(1)).join(", "),"median longest wait below a high, years",med(R.map(r=>r.long)).toFixed(1));
const v=R.filter(r=>r.first>="1970");console.log("first price after 1970:",v.length,"median falls",med(v.map(r=>r.n)),"median worst",(100*med(v.map(r=>r.worst))).toFixed(0));
for(const L of [.4,.6]){const q=R.map(r=>{const j=JSON.parse(fs.readFileSync(p.join(T,"d",r.s+".json")));const D=j.t.map((t,i)=>[iso(t),j.c[i]]).filter(x=>x[1]>0);return road(D,D[0][1],100,L).n});console.log("falls of",L*100+"%: median",med(q),"none",q.filter(x=>!x).length);}
R.sort((a,b)=>b.n-a.n||b.worst-a.worst);R.forEach(r=>console.log([r.s,r.name,r.first,"→",r.hit,r.y.toFixed(1)+"y","half:"+r.n,"70:"+r.n70,"worst "+(100*r.worst).toFixed(0)+"% "+r.wd,"longest "+r.long.toFixed(1)+"y from "+r.ld].join(" | ")));
fs.writeFileSync(p.join(__dirname,"data/hundred.json"),JSON.stringify(R.map(r=>({s:r.s,name:r.name,first:r.first,hit:r.hit,n:r.n,worst:+r.worst.toFixed(3),y:+r.y.toFixed(1),long:+r.long.toFixed(1)}))));
