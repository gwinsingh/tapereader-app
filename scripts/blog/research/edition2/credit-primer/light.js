// The final count for the note. A big fall: S&P 500 closes 15% or more under its last high; it is over once the index has closed 25% above its low.
// The light in month i: spread(i) - lowest spread of months i-12..i-1 >= X. An alarm: first lit month after 6 dark ones. Output data/light.json for the interactive.
const fs=require("fs"),p=__dirname+"/data/";
const gz=fs.readFileSync(p+"ebp.csv","utf8").trim().split("\n").slice(1).map(l=>{const c=l.split(",");return{m:c[0].slice(0,7),s:+c[1]}}),gi=new Map(gz.map((g,i)=>[g.m,i]));
const px=JSON.parse(fs.readFileSync(p+"GSPC.json")).map(r=>({d:r[0],c:r[1]})),me={};px.forEach((r,i)=>me[r.d.slice(0,7)]=i);
function falls(D,U){const o=[];let hi=0,lo=-1;for(let i=0;i<px.length;i++){if(lo<0){if(px[i].c>=px[hi].c)hi=i;else if(px[i].c<=px[hi].c*(1-D))lo=i}else if(px[i].c<px[lo].c)lo=i;else if(px[i].c>=px[lo].c*(1+U)){o.push([hi,lo]);hi=i;lo=-1;}}if(lo>=0)o.push([hi,lo]);return o}
const lit=(X,rel)=>gz.map((g,i)=>{if(i<12)return null;const w=Math.min(...gz.slice(i-12,i).map(a=>a.s));return rel?g.s/w-1>=X:g.s-w>=X-1e-9});
const alarms=(L,Q=6)=>{const A=[];for(let i=12;i<gz.length;i++){if(!L[i])continue;let ok=1;for(let k=1;k<=Q;k++)if(L[i-k])ok=0;if(ok)A.push(i)}return A};
function study(D,U,X,rel,Q,v){const F=falls(D,U).filter(f=>px[f[0]].d>="1974"||(px[f[0]].d>="1973"));const L=lit(X,rel),A=alarms(L,Q);let before=0,n=0,never=0;const T=[];
F.forEach(([h,l])=>{const ih=gi.get(px[h].d.slice(0,7)),il=Math.min(gz.length-1,gi.get(px[l].d.slice(0,7))||gz.length-1);const r={hi:px[h].d,lo:px[l].d,f:(px[l].c/px[h].c-1)*100,sH:gz[ih].s,known:ih>=12};
if(ih>=12){n++;r.on=!!L[ih];r.low12=Math.min(...gz.slice(ih-12,ih).map(g=>g.s));}
let first=null;for(let k=ih;k<=il;k++)if(L[k]){first=k;break}r.first=first==null?null:gz[first].m;if(r.on)before++;if(first==null&&ih>=12)never++;if(first!=null){const e=Math.min(l,me[gz[first].m]);r.done=(px[e].c/px[h].c-1)*100;r.share=r.done/r.f*100}
const w=gz.slice(ih,il+1);const pk=w.reduce((a,g)=>g.s>a.s?g:a,w[0]);r.pk=pk.m;r.pks=pk.s;T.push(r)});
const R=A.map(i=>{const e=me[gz[i].m],end=Math.min(px.length-1,e+252);let mn=1e9;for(let k=e+1;k<=end;k++)mn=Math.min(mn,px[k].c);let pkk=0;for(let k=Math.max(0,e-251);k<=e;k++)pkk=Math.max(pkk,px[k].c);return{m:gz[i].m,s:+gz[i].s.toFixed(2),dd:(px[e].c/pkk-1)*100,worst:(mn/px[e].c-1)*100,yr:e+252<px.length?(px[e+252].c/px[e].c-1)*100:null}});
const full=R.filter(r=>r.yr!=null);const mean=full.reduce((a,r)=>a+r.yr,0)/full.length,sd=Math.sqrt(full.reduce((a,r)=>a+(r.yr-mean)**2,0)/(full.length-1));
console.log(`falls ${D*100}%/${U*100}% light ${rel?"+"+X*100+"%":X} Q${Q}: falls testable ${n}, lit in month of high ${before}, never lit ${never} | alarms ${R.length}; then 15% lower within a year ${R.filter(r=>r.worst<=-15).length}, 10% ${R.filter(r=>r.worst<=-10).length}; already 10%+ down at alarm ${R.filter(r=>r.dd<=-10).length}; higher after a year ${full.filter(r=>r.yr>0).length}/${full.length}, mean ${mean.toFixed(1)} se ${(sd/Math.sqrt(full.length)).toFixed(1)}`);
if(v){T.forEach(r=>console.log(" ",r.hi,r.lo,r.f.toFixed(1)+"%","spread at high",r.sH.toFixed(2),"12m low before",r.low12&&r.low12.toFixed(2),"lit at high",r.known?r.on:"n/a","| first lit",r.first,r.done!=null?"done "+r.done.toFixed(1)+"% = "+r.share.toFixed(0)+"%":"","| peak",r.pk,r.pks.toFixed(2)));R.forEach(r=>console.log("   alarm",r.m,r.s,"dd",r.dd.toFixed(1),"worst",r.worst.toFixed(1),"yr",r.yr&&r.yr.toFixed(1)))}return{T,R}}
const main=study(.15,.25,.5,0,6,1);
for(const a of [[.15,.25,.3,0,6],[.15,.25,.4,0,6],[.15,.25,.75,0,6],[.15,.25,1,0,6],[.15,.25,.3,1,6],[.15,.25,.4,1,6],[.15,.25,.5,1,6],[.15,.25,.5,0,3],[.15,.25,.5,0,12],[.2,.25,.5,0,6],[.12,.2,.5,0,6]])study(...a,0);
// how much warning: months on, size of monthly swings
const L=lit(.5,0);const r=on=>{const x=[];for(let i=12;i<gz.length-1;i++)if(!!L[i]===on){const a=me[gz[i].m],b=me[gz[i+1].m];x.push(Math.abs(px[b].c/px[a].c-1)*100)}x.sort((a,b)=>a-b);return x.length+" months, median move next month "+x[x.length>>1].toFixed(1)+"%, over 5% in "+(x.filter(v=>v>5).length/x.length*100).toFixed(0)+"%"};console.log("lit:",r(true),"| dark:",r(false));
// monthly S&P closes for the interactive
fs.writeFileSync(p+"light.json",JSON.stringify({start:"1973-01",s:gz.map(g=>+g.s.toFixed(2)),px:gz.map(g=>me[g.m]==null?null:+px[me[g.m]].c.toFixed(1)),mn:gz.map((g,i)=>{const a=me[g.m];let m=1e9;for(let k=a+1;k<=Math.min(px.length-1,a+252);k++)m=Math.min(m,px[k].c);return+((m/px[a].c-1)*100).toFixed(1)}),falls:main.T.map(t=>[t.hi.slice(0,7),t.lo.slice(0,7),+t.f.toFixed(0),+t.f.toFixed(1)])}));
