// The 200-day rule on the S&P 500, 1928-2026. node ma.js gspc.csv shiller.csv TB3MS.csv [out.json]
// Rule: after a close under the simple average of the last 200 closes the money goes to Treasury bills; after a close above it, back to the index.
// Traded at the NEXT session's close (lag 1). Dividends: Shiller's yearly dividend, spread over the days. Cash: 3-month bills (FRED TB3MS from 1934; Damodaran's
// yearly figures 1928-33). Cost: 0.1% of the money each time it is moved. No tax.
const fs=require("fs"),[,,P,SH,TB,OUT]=process.argv,rows=fs.readFileSync(P,"utf8").trim().split("\n").map(l=>l.split(",")),d=rows.map(r=>r[0]),c=rows.map(r=>+r[1]),N=c.length;
const div={},rf={};fs.readFileSync(SH,"utf8").trim().split("\n").slice(1).forEach(l=>{const a=l.split(",");if(+a[2]>0)div[a[0].slice(0,7)]=a[2]/a[1]});fs.readFileSync(TB,"utf8").trim().split("\n").slice(1).forEach(l=>{const a=l.split(",");rf[a[0].slice(0,7)]=+a[1]});
const early={1927:3.08,1928:3.08,1929:3.16,1930:4.55,1931:2.31,1932:1.07,1933:.96};let ld=0,lr=0;
const day=d.map((x,i)=>i?(Date.parse(x)-Date.parse(d[i-1]))/864e5/365.25:0),y=d.map(x=>{const k=x.slice(0,7);if(div[k])ld=div[k];return ld}),r=d.map(x=>{const k=x.slice(0,7);if(rf[k]!=null)lr=rf[k];else if(early[x.slice(0,4)])lr=early[x.slice(0,4)];return lr/100});
function sma(n){const o=[];let s=0;for(let i=0;i<N;i++){s+=c[i];if(i>=n)s-=c[i-n];o.push(i>=n-1?s/n:null)}return o}
function run({n=200,lag=1,cost=.001,band=0,a="1928-12-31",b="2099",short=false,monthly=false,cash=true,divs=true}={}){const m=sma(n);let st=null,sig=[];
 for(let i=0;i<N;i++){if(m[i]==null){sig.push(null);continue}const ok=!monthly||i===N-1||d[i].slice(0,7)!==d[i+1].slice(0,7);if(st===null)st=c[i]>=m[i]?1:0;else if(ok){if(st&&c[i]<m[i]*(1-band))st=0;else if(!st&&c[i]>m[i]*(1+(band&&0)))st=1}sig.push(st)}
 let i0=d.findIndex(x=>x>=a);if(d[i0]>a&&i0>0&&d[i0-1]>=a)i0--;let pos=sig[i0-lag]==null?sig[i0]:sig[i0-lag],R=1,H=1,rp=1,hp=1,rd=0,hd=0,rdw,hdw,sw=0,tin=0,cnt=0,E=[[d[i0],1,1,pos]],tr=[],ex=pos?null:{d:d[i0],p:c[i0]};let vr=[],vh=[];
 for(let i=i0+1;i<N&&d[i]<=b;i++){const h=c[i]/c[i-1]-1+(divs?y[i]*day[i]:0),f=cash?Math.pow(1+r[i],day[i])-1:0;let g=pos?h:f;cnt++;tin+=pos;H*=1+h;const w=lag?sig[i-lag]:sig[i];R*=1+g;if(w!==pos){R*=1-cost;sw++;if(pos)ex={d:d[i],p:c[i],s:d[i-lag]};else{if(ex)tr.push({out:ex.d,back:d[i],p0:ex.p,p1:c[i],ch:c[i]/ex.p-1});ex=null}pos=w}
  vr.push(Math.log(1+g));vh.push(Math.log(1+h));if(R>rp)rp=R;if(H>hp)hp=H;if(R/rp-1<rd){rd=R/rp-1;rdw=d[i]}if(H/hp-1<hd){hd=H/hp-1;hdw=d[i]}E.push([d[i],R,H,pos])}
 const yrs=(Date.parse(E[E.length-1][0])-Date.parse(E[0][0]))/864e5/365.25,sd=v=>{const m=v.reduce((a,b)=>a+b,0)/v.length;return Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/v.length*cnt/yrs)*100};
 return{E,tr,sum:{from:E[0][0],to:E[E.length-1][0],yrs:+yrs.toFixed(1),rule:+((R**(1/yrs)-1)*100).toFixed(2),hold:+((H**(1/yrs)-1)*100).toFixed(2),R:+R.toFixed(2),H:+H.toFixed(2),ddR:+(rd*100).toFixed(1),rdw,ddH:+(hd*100).toFixed(1),hdw,volR:+sd(vr).toFixed(1),volH:+sd(vh).toFixed(1),inMkt:+(100*tin/cnt).toFixed(1),switches:sw,trips:tr.length,higher:tr.filter(t=>t.ch>0).length,avgHigher:+(100*tr.filter(t=>t.ch>0).reduce((s,t)=>s+t.ch,0)/tr.filter(t=>t.ch>0).length).toFixed(2)}}}
module.exports={d,c,sma,run,N};if(require.main!==module)return;
const show=(k,o)=>{const x=run(o).sum;console.log(k.padEnd(26),JSON.stringify(x))};
show("base",{});show("same close",{lag:0});show("no cost",{cost:0});show("cost .25%",{cost:.0025});show("band 1%",{band:.01});show("band 2%",{band:.02});show("band 3%",{band:.03});show("month ends",{monthly:true});show("150",{n:150});show("250",{n:250});show("100",{n:100});show("50",{n:50});show("cash 0",{cash:false});
show("1928-49",{b:"1949-12-31"});show("since 1950",{a:"1949-12-30"});show("since 1980",{a:"1979-12-31"});show("since Nov 2014",{a:"2014-11-18"});show("since 2009-03",{a:"2009-03-09"});show("since 2009-03 band1",{a:"2009-03-09",band:.01});show("since 1932-06",{a:"1932-06-01"});show("1987",{a:"1986-12-31",b:"1989-07-26"});
for(let q=1930;q<2030;q+=10)show(q+"s",{a:(q===1930?"1928-12-31":(q-1)+"-12-31"),b:(q+9)+"-12-31"});
const b=run();const t=b.tr.slice().sort((p,q)=>p.ch-q.ch);console.log("best exits",t.slice(0,12).map(x=>x.out+">"+x.back+" "+(x.ch*100).toFixed(1)).join(" | "));console.log("worst exits",t.slice(-8).map(x=>x.out+">"+x.back+" "+(x.ch*100).toFixed(1)).join(" | "));
console.log("trips saving >10%",t.filter(x=>x.ch<-.1).length,">5%",t.filter(x=>x.ch<-.05).length);
// which side of the line do the wild days fall on? (signal of the evening before)
const m=sma(200);let A={n:0,s:0,s2:0},B={n:0,s:0,s2:0},ds=[];for(let i=200;i<N;i++){const x=c[i]/c[i-1]-1,k=c[i-1]>=m[i-1]?A:B;k.n++;k.s+=x;k.s2+=x*x;ds.push([d[i],x,k===A?1:0])}
for(const[k,q]of[["above",A],["below",B]])console.log(k,q.n,"mean/yr %",(q.s/q.n*252*100).toFixed(1),"daily sd",(Math.sqrt(q.s2/q.n-(q.s/q.n)**2)*100).toFixed(2));
for(const a of["1928","1950"]){const z=ds.filter(x=>x[0]>=a);for(const k of[20,50]){const s=z.slice().sort((p,q)=>p[1]-q[1]);console.log(a,k,"worst under line",s.slice(0,k).filter(x=>!x[2]).length,"best under line",s.slice(-k).filter(x=>!x[2]).length)}console.log("share of days under",(100*z.filter(x=>!x[2]).length/z.length).toFixed(1));if(a==="1950")console.log(z.slice().sort((p,q)=>p[1]-q[1]).slice(0,10).map(x=>x[0]+" "+(x[1]*100).toFixed(1)+(x[2]?" ABOVE":" below")).join(" | "))}
if(OUT){fs.writeFileSync(OUT,JSON.stringify({sum:b.sum,tr:b.tr.map(x=>[x.out,x.back,+(x.ch*100).toFixed(2)])}))}
