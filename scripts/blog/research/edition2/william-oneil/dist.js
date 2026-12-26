// Distribution days: close down 0.2% or more on more volume than the day before. Count over the last 25 sessions (a day drops out after 25 sessions,
// or once the index closes 5% above that day's close, as the newspaper's later rule has it: option gain5).
const {load}=require("./ftd.js");
function counts(b,{win=25,min=0.2,gain5=true}={}){const c=new Array(b.length).fill(0),d=b.map((x,i)=>i&&x[5]>0&&b[i-1][5]>0&&(x[4]/b[i-1][4]-1)*100<=-min&&x[5]>b[i-1][5]);
 for(let i=0;i<b.length;i++){let n=0,mx=0;for(let k=i;k>i-win&&k>0;k--){if(d[k]&&!(gain5&&mx>=b[k][4]*1.05))n++;mx=Math.max(mx,b[k][4]);}c[i]=n;}return {c,d};}
module.exports={counts};
if(require.main===module)for(const s of ["GSPC","IXIC"]){const b=load(s),st=b.findIndex(x=>x[0]>=(s==="GSPC"?"1950-03-01":"1984-12-01"));
 for(const gain5 of [true,false]){const {c}=counts(b,{gain5});
 // tops: closing highs followed by a fall of 10% before a new high
 const tops=[];let p=st;for(let i=st+1;i<b.length;i++){if(b[i][4]>=b[p][4]){p=i;}else if(b[i][4]<=b[p][4]*0.9&&(!tops.length||tops[tops.length-1]!==p)){tops.push(p);let lo=i;/* move on after 10% rise from low */for(;i<b.length;i++){if(b[i][4]<b[lo][4])lo=i;if(b[i][4]>=b[lo][4]*1.1)break;}p=i;}}
 const at=tops.map(t=>c[t]),m10=tops.map(t=>{let m=0;for(let k=t;k<=t+10&&k<b.length;k++)m=Math.max(m,c[k]);return m;});
 const base=new Array(26).fill(0);let n=0;for(let i=st;i<b.length;i++){base[c[i]]++;n++;}
 const ge=(a,k)=>a.filter(x=>x>=k).length;
 console.log(s,"gain5",gain5,"tops",tops.length,"count at top day >=5:",ge(at,5),">=6:",ge(at,6),"| within 10 sessions after top >=5:",ge(m10,5),">=6:",ge(m10,6),"| all days >=5:",(100*base.slice(5).reduce((a,x)=>a+x,0)/n).toFixed(0)+"%",">=6",(100*base.slice(6).reduce((a,x)=>a+x,0)/n).toFixed(0)+"%");
 // alarms: count reaches 5 (6) while within 5% of the highest close of a year, fresh (not at that level in the 25 sessions before); what follows in 60 sessions
 for(const K of [5,6]){let last=-99,al=[],all=[];for(let i=st+250;i+60<b.length;i++){let hi=0;for(let k=i-250;k<=i;k++)hi=Math.max(hi,b[k][4]);if(b[i][4]<hi*0.95)continue;let mn=1e9,h2=b[i][4];for(let k=i+1;k<=i+60;k++)mn=Math.min(mn,b[k][4]);const r=[(mn/b[i][4]-1)*100,(b[i+60][4]/b[i][4]-1)*100];all.push(r);if(c[i]>=K&&c[i-1]<K&&i-last>25){al.push(r.concat(b[i][0]));last=i;}}
  const f=(a,q)=>(100*a.filter(x=>x[0]<=-q).length/a.length).toFixed(0)+"%",av=a=>(a.reduce((x,y)=>x+y[1],0)/a.length).toFixed(1);
  console.log("   alarm at",K,"n",al.length,"fell 5% within 60:",f(al,5),"10%:",f(al,10),"avg 60d",av(al)," | ordinary day near high n",all.length,"5%:",f(all,5),"10%:",f(all,10),"avg",av(all));
  for(const [a0,a1] of [["1950","1989"],["1989","2010"],["2010","2027"]]){const q=al.filter(x=>x[2]>=a0&&x[2]<a1);if(q.length)console.log("      ",a0,a1,"n",q.length,f(q,5),f(q,10),av(q));}}
 }}
