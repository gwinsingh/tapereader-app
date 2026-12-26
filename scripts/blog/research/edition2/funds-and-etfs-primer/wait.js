// S&P 500 with dividends, daily since 30 Dec 1927: $100 a month on a schedule, against waiting for falls of 10% or 20%; lump sum against a year of instalments. node wait.js
// Prices: Yahoo ^GSPC daily closes. Dividends: Shiller (yearly rate, spread over the days of the month). Cash: one-month Treasury bills (Ken French data library).
const fs=require("fs"),D=__dirname+"/data/",g=JSON.parse(fs.readFileSync(D+"gspc.json")).chart.result[0];
const px=[];g.timestamp.forEach((t,i)=>{const c=g.indicators.quote[0].close[i];if(c!=null){const d=new Date(t*1000).toISOString().slice(0,10);if(!px.length||px[px.length-1][0]!==d)px.push([d,c])}});
const div={};fs.readFileSync(__dirname+"/../warren-buffett/data/shiller.csv","utf8").trim().split(/\r?\n/).slice(1).forEach(l=>{const p=l.split(",");if(+p[2])div[p[0].slice(0,7)]=+p[2]});
const rf={};fs.readFileSync(D+"ff_m.csv","utf8").split(/\r?\n/).forEach(l=>{const m=/^(\d{4})(\d\d),/.exec(l);if(m)rf[m[1]+"-"+m[2]]=+l.split(",")[4]/100});
const cnt={};px.forEach(p=>{const m=p[0].slice(0,7);cnt[m]=(cnt[m]||0)+1});
let tr=1,hi=0,ld=0,lr=0;const days=[];px.forEach((p,i)=>{const m=p[0].slice(0,7);if(div[m])ld=div[m];if(i)tr*=(p[1]+ld/12/cnt[m])/px[i-1][1];hi=Math.max(hi,p[1]);days.push([p[0],p[1],tr,p[1]/hi-1])});
const M=[];days.forEach(d=>{const m=d[0].slice(0,7);if(m<"1928-01")return;let o=M[M.length-1];if(!o||o.m!==m){if(rf[m]!=null)lr=rf[m];M.push(o={m,tr:d[2],px:d[1],rf:lr,b10:null,b20:null})}if(o.b10==null&&d[3]<=-.1)o.b10=d[2];if(o.b20==null&&d[3]<=-.2)o.b20=d[2];o.last=d[2]});
const md=a=>[...a].sort((x,y)=>x-y)[a.length>>1],pc=x=>(100*x).toFixed(1);
// one window of n months from month i, valued at the first close after it; pay = 100 a month
function win(i,n,k){let u=0,v=0,c=0,e=M[i+n].tr,idle=0;for(let j=i;j<i+n;j++){u+=100/M[j].tr;c+=100;if(M[j][k]!=null){v+=c/M[j][k];c=0}else idle++;c*=1+M[j].rf}return{s:u*e,w:v*e+c,idle:idle/n,c}}
function sweep(k,n,from="1928-01",to="9999",ret=false){const r=[];for(let i=0;i+n<M.length;i++)if(M[i].m>=from&&M[i].m<=to){const x=win(i,n,k);r.push([x.w/x.s-1,M[i].m,x.s/(100*n),x.idle])}if(ret)return r;const a=r.map(x=>x[0]),s=[...r].sort((x,y)=>x[0]-y[0]);return`${k} ${n/12}y n=${r.length} waiting behind ${pc(a.filter(x=>x<0).length/a.length)}% median ${pc(md(a))}% mean ${pc(a.reduce((x,y)=>x+y,0)/a.length)}% worst ${pc(s[0][0])}% (${s[0][1]}) best +${pc(s[s.length-1][0])}% (${s[s.length-1][1]}) idle months ${pc(r.reduce((x,y)=>x+y[3],0)/r.length)}%`}
module.exports={M,days,win,sweep,md};
if(require.main===module){
const last=days[days.length-1];console.log(days[0],last,"months",M.length);
{const T=JSON.parse(fs.readFileSync(D+"SP500TR.json")).rows,a=days.find(d=>d[0]==="1988-01-04"),y=(new Date(last[0])-new Date("1988-01-04"))/864e5/365.25;console.log("check since 1988: rebuilt",pc(Math.pow(last[2]/a[2],1/y)-1),"official",pc(Math.pow(T[T.length-1][2]/T[0][2],1/y)-1));const y2=(new Date(last[0])-new Date(days[0][0]))/864e5/365.25;console.log("since 1927-12-30",pc(Math.pow(last[2],1/y2)-1),"%/y; $1 ->",last[2].toFixed(0))}
for(const n of [120,240,360])for(const k of ["b10","b20"])console.log(sweep(k,n));
console.log("starts from 1950");for(const n of [120,240])for(const k of ["b10","b20"])console.log(sweep(k,n,"1950-01"));
console.log("20y starts by decade");for(let d=1928;d<2007;d=d==1928?1930:d+10)for(const k of ["b10","b20"])console.log(d,sweep(k,240,d+"-01",(d==1928?1929:d+9)+"-12"));
for(const k of ["b10","b20"]){const n=M.length-1,x=win(0,n,k);console.log("whole period",k,n,"months schedule",x.s.toFixed(0),"wait",x.w.toFixed(0),pc(x.w/x.s-1));}
{const s=sweep("b20",240,"1928-01","9999",true).map(x=>x[2]);console.log("20y schedule: money out/in min",Math.min(...s).toFixed(2),"median",md(s).toFixed(2),"max",Math.max(...s).toFixed(2),"below 1:",s.filter(x=>x<1).length)}
{const s=sweep("b20",120,"1928-01","9999",true).map(x=>x[2]);console.log("10y schedule: min",Math.min(...s).toFixed(2),"median",md(s).toFixed(2),"below 1:",s.filter(x=>x<1).length,"of",s.length)}
// longest waits
for(const k of ["b10","b20"]){let run=0,b=0,e="";M.forEach(o=>{run=o[k]==null?run+1:0;if(run>b){b=run;e=o.m}});console.log("longest wait",k,b,"months to",e);const t=M.filter(o=>o[k]!=null).length;console.log(" months with a buying day",t,"of",M.length)}
// lump sum against 12 instalments
for(const n of [12]){const r=[];for(let i=0;i+n<M.length;i++){let u=0,c=1;for(let j=0;j<n;j++){u+=1/n/M[i+j].tr;c-=1/n;if(c<1e-12)c=0;c*=1+M[i+j].rf}/*bill interest is left in cash*/r.push([M[i+n].tr/M[i].tr,(u*M[i+n].tr+c),M[i].m])}const x=r.map(a=>a[0]/a[1]-1);console.log("lump vs",n,"instalments: lump ahead",pc(x.filter(v=>v>0).length/x.length)+"% of",x.length,"mean",pc(x.reduce((a,b)=>a+b)/x.length),"median",pc(md(x)),"worst",pc(Math.min(...x)),"best",pc(Math.max(...x)))}
// $1,200 once a year for 20 years: first day, best day, worst day of the year
{const Y={};days.forEach(d=>{const y=d[0].slice(0,4);if(y<"1928")return;const o=Y[y]=Y[y]||{f:d[2],lo:d,hi:d};if(d[1]<o.lo[1])o.lo=d;if(d[1]>o.hi[1])o.hi=d;o.l=d[2]});const a=[],b=[],rl=[],rh=[],rf2=[];const irr=(fv,n)=>{let lo=-.5,hi=1;for(let k=0;k<80;k++){const m=(lo+hi)/2;let s=0;for(let j=0;j<n;j++)s+=1200*Math.pow(1+m,n-j);s>fv?hi=m:lo=m}return lo};for(let y=1928;y+19<=2025;y++){let f=0,l=0,h=0;for(let j=y;j<y+20;j++){f+=1200/Y[j].f;l+=1200/Y[j].lo[2];h+=1200/Y[j].hi[2]}const e=Y[y+19].l;a.push(l/f-1);b.push(h/f-1);rf2.push(irr(f*e,20));rl.push(irr(l*e,20));rh.push(irr(h*e,20))}console.log("yearly buyer, 20y windows",a.length,"best day vs first day median",pc(md(a)),"worst day",pc(md(b)),"yearly rate if all bought 1 Jan: first",pc(md(rf2)),"best",pc(md(rl)),"worst",pc(md(rh)))}
// after a 20% fall: wait from the record to the buying day in price terms
{let hi=0,hd,arm=true;const ev=[];days.forEach(d=>{if(d[1]>=hi){hi=d[1];hd=d;arm=true}if(arm&&d[1]<=.8*hi){ev.push([hd[0],d[0],hi,d[1]]);arm=false}});console.log("20% falls from a record",ev.length,ev.map(e=>e[0]+">"+e[1]).join("  "))}
}
