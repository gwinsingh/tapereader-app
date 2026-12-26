// node review-check.js : the reviewer's own tests of the calculations (assumptions changed one at a time)
const fs=require("fs"),{B,S}=require("./table.js"),f=(x,d=1)=>x.toFixed(d);
function pairs(b,s,label){const n=b.length,wb=[1],ws=[1];for(let i=0;i<n;i++){wb.push(wb[i]*(1+b[i]/100));ws.push(ws[i]*(1+s[i]/100))}
 const row=[];let e=[0,0],l=[0,0];for(let i=0;i+10<=n;i++){let w=0,k=0;for(let j=i+10;j<=n;j++){k++;if(wb[j]/wb[i]>ws[j]/ws[i])w++}const t=1964+i<1998?e:l;t[0]+=w;t[1]+=k;if(1964+i>=1994)row.push((1964+i)+":"+w+"/"+k)}
 console.log(label,"bought 1964-97",e.join("/"),"bought 1998 on",l.join("/"),f(100*l[0]/l[1])+"%",row.join(" "))}
pairs(B,S,"base");pairs(B.concat(16.9),S.concat(9.8),"with 2026 to 24 Dec");
// a yearly cost of 0.2 points for the index fund
pairs(B,S.map(x=>x-0.2),"index fund cost 0.2");
// ratio from the printed totals of the 2025 letter
console.log("printed totals: lead at end 2025",f((60992.94+1)/(460.61+1)));
// waiting test with the true all-time high (data before 1950 kept for the high only)
const csv=(n)=>{const o={};fs.readFileSync(__dirname+"/data/"+n+".csv","utf8").trim().split(/\r?\n/).slice(1).forEach(l=>{const p=l.split(",");o[p[0].slice(0,7)]=p.slice(1).map(Number)});return o},tb=csv("TB3MS"),sh=csv("shiller");
const M=Object.keys(sh).filter(m=>m<="2026-11"),z=M.indexOf("1950-01"),tr=[1];let ld=0;for(let i=1;i<M.length;i++){const d=sh[M[i]][1]||null;if(d)ld=d/sh[M[i]][0];tr.push(tr[i-1]*(sh[M[i]][0]/sh[M[i-1]][0]+(d?d/12/sh[M[i-1]][0]:ld/12)))}
console.log("Shiller data from",M[0]);
for(const [y,look] of [[10,600],[20,600],[10,60]])for(const X of [10,20,30]){let n=0,l=0,s=[];for(let i=z;i+y*12<M.length;i++){let u=0,c=0,v=0;for(let k=0;k<y*12;k++){const j=i+k;c=c*(1+tb[M[j]][0]/1200)+100;u+=100/tr[j];let hi=0;for(let q=Math.max(0,j-look);q<=j;q++)hi=Math.max(hi,sh[M[q]][0]);if(sh[M[j]][0]<=hi*(1-X/100)){v+=c/tr[j];c=0}}const e=i+y*12,A=u*tr[e],W=v*tr[e]+c;n++;if(W<A)l++;s.push(W/A-1)}s.sort((a,b)=>a-b);console.log(y+"y wait "+X+"% high of last "+look/12+" years:",n,"lower",f(100*l/n)+"%","median",f(100*s[s.length>>1])+"%")}
