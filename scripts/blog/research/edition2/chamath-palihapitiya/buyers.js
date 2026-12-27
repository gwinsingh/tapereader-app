// Three buyers of each vehicle, against the S&P 500 fund with dividends (Yahoo adjusted close of SPY).
// A: $10 at the listing. B: close of the day the merger was announced. C: close of the first day as the merged company.
// End: 24 Dec 2026, or the day the money came back. No costs, no tax. Warrants that came with the $10 units are left out.
const fs=require("fs"),dir=process.argv[2];const B=JSON.parse(fs.readFileSync(dir+"/bars.json")),Y=JSON.parse(fs.readFileSync(dir+"/yahoo.json"));
const END=process.argv[3]||"2026-12-24";
const V=[
 {id:"IPOA",co:"Virgin Galactic",pre:"IPOA",post:"SPCE",ipo:"2017-09-13",ann:"2019-07-09",first:"2019-10-28",split:["2024-06-17",20]},
 {id:"IPOB",co:"Opendoor",pre:"IPOB",post:"OPEN",ipo:"2020-04-27",ann:"2020-09-15",first:"2020-12-21"},
 {id:"IPOC",co:"Clover Health",pre:"IPOC",post:"CLOV",ipo:"2020-04-21",ann:"2020-10-06",first:"2021-01-08"},
 {id:"IPOE",co:"SoFi",pre:"IPOE",post:"SOFI",ipo:"2020-10-08",ann:"2021-01-07",first:"2021-06-01"},
 {id:"DNAC",co:"ProKidney",pre:"DNAC",post:"PROK",ipo:"2021-06-29",ann:"2022-01-18",first:"2022-07-12"},
 {id:"DNAA",co:"Akili",pre:"DNAA",post:"AKLI",ipo:"2021-06-29",ann:"2022-01-26",first:"2022-08-22",end:["2024-07-02",0.434]},
 {id:"IPOD",co:"nothing",pre:"IPOD",ipo:"2020-10-08",end:["2022-10-14",10.01]},
 {id:"IPOF",co:"nothing",pre:"IPOF",ipo:"2020-10-08",end:["2022-10-14",10.01]},
 {id:"DNAB",co:"nothing",pre:"DNAB",ipo:"2021-06-29",end:["2023-06-30",10.35]},
 {id:"DNAD",co:"nothing",pre:"DNAD",ipo:"2021-06-29",end:["2023-06-30",10.36]}];
const sp=d=>{let v;for(const r of Y.SPY){if(r[0]<=d)v=r[2];else break}return v};
const out=[];
for(const v of V){const pre=(B[v.pre]||[]).filter(r=>!v.first||r[0]<v.first).filter(r=>v.pre!=="IPOD"||r[0]<"2022-11-01");
 let post=v.post?(B[v.post]||[]).filter(r=>r[0]>=v.first).map(r=>v.split&&r[0]>=v.split[0]?[r[0],...r.slice(1,5).map(x=>x/v.split[1]),r[5]*v.split[1]]:r):[];
 const all=pre.concat(post).filter(r=>r[0]<=END);const px=d=>{let q;for(const r of all)if(r[0]<=d)q=r;return q};
 const fin=v.end&&v.end[0]<=END?{d:v.end[0],p:v.end[1]}:{d:all[all.length-1][0],p:all[all.length-1][4]};
 const cell=(d,p)=>{const m=fin.p/p,i=sp(fin.d)/sp(d);return{d,p:+p.toFixed(2),mult:+m.toFixed(4),spy:+i.toFixed(4)}};
 const o={id:v.id,co:v.co,end:fin,A:cell(v.ipo,10)};
 if(v.first){const b=px(v.ann),c=post[0];o.B=cell(b[0],b[4]);o.C=cell(c[0],c[4]);}
 const hi=all.reduce((a,r)=>r[4]>a[4]?r:a),lo=all.reduce((a,r)=>r[4]<a[4]?r:a);o.hi=[hi[0],+hi[4].toFixed(2)];o.lo=[lo[0],+lo[4].toFixed(3)];
 if(v.first){o.over10=[post.filter(r=>r[4]>10&&r[0]<=END).length,post.filter(r=>r[0]<=END).length];
  const yr=new Date(Date.parse(v.ann)+365*864e5).toISOString().slice(0,10);const w=all.filter(r=>r[0]>=v.ann&&r[0]<=yr);const sv=w.reduce((a,r)=>a+r[5],0);o.vwap1y=+(w.reduce((a,r)=>a+r[5]*(r[2]+r[3]+r[4])/3,0)/sv).toFixed(2);}
 out.push(o);}
const m=out.filter(o=>o.B),f=x=>x.toFixed(3);
const avg=(L,k,z)=>L.reduce((a,o)=>a+o[k][z],0)/L.length;
console.log("END",END);for(const o of out)console.log(o.id,o.co,"| end",o.end.d,o.end.p.toFixed(3),"|A",o.A.mult,o.A.spy,o.B?"|B "+o.B.d+" "+o.B.p+" "+o.B.mult+" "+o.B.spy+" |C "+o.C.d+" "+o.C.p+" "+o.C.mult+" "+o.C.spy+" over10 "+o.over10+" vwap "+o.vwap1y:"","| hi",o.hi,"lo",o.lo);
for(const k of ["A","B","C"])console.log("six mergers",k,f(avg(m,k,"mult")),"index",f(avg(m,k,"spy")));
console.log("ten vehicles A",f(avg(out,"A","mult")),"index",f(avg(out,"A","spy")));
console.log("four Hedosophia mergers A",f(avg(m.slice(0,4),"A","mult")),"B",f(avg(m.slice(0,4),"B","mult")),"C",f(avg(m.slice(0,4),"C","mult")));
if(END==="2026-12-24")fs.writeFileSync(__dirname+"/buyers.json",JSON.stringify(out,null,1));
