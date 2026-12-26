const fs=require("fs"),D=process.argv[2];function L(f,c){const o={};let on=0;for(const l of fs.readFileSync(D+"/ff/"+f,"utf8").split("\n")){const p=l.trim().split(",");if(/^\d{6}$/.test(p[0].trim())){on=1;c.forEach((k,i)=>{if(k)(o[k]=o[k]||{})[p[0].trim()]=+p[i+1]})}else if(on)break}return o}
const G=L("F-F_Research_Data_5_Factors_2x3.csv",["mk","s","v","p","i","rf"]),H=L("F-F_Research_Data_Factors.csv",["mk","s","v","rf"]),M=L("F-F_Momentum_Factor.csv",["m"]);
const yr=(o,y)=>{let w=1;for(let m=1;m<=12;m++){const k=y+String(m).padStart(2,"0");if(o[k]!=null)w*=1+o[k]/100}return ((w-1)*100).toFixed(1)};
console.log("HML3",[2018,2019,2020,2021,2022].map(y=>yr(H.v,y)),"HML5",[2018,2019,2020,2021,2022].map(y=>yr(G.v,y)));console.log("Mar20",H.v["202003"],G.v["202003"],H.mk["202003"]);
let w=100,c=100,rows=[];const ys={};Object.keys(G.s).sort().forEach(k=>{if(k<"196401")return;const r=(G.s[k]+G.v[k]+G.p[k]+G.i[k]+M.m[k])/500;w*=1+r;c*=1+r+G.rf[k]/100;ys[k.slice(0,4)]=[w,c]});
console.log("2006",ys[2006],"2026",ys[2026]);let p=100;const los=[];for(const y in ys){if(ys[y][0]<p)los.push(y+":"+((ys[y][0]/p-1)*100).toFixed(1));p=ys[y][0]}console.log("losing years",los.join(" "));
let sm=[0,0,0,0,0],n=0;Object.keys(G.s).forEach(k=>{if(k>="200701"){[G.s,G.v,G.p,G.i,M.m].forEach((o,i)=>sm[i]+=o[k]);n++}});console.log("since 2007 pts/yr",sm.map(x=>(x/n*12).toFixed(1)));
let a=100;const z={};Object.keys(G.s).sort().forEach(k=>{if(k<"196401")return;a*=1+(G.s[k]+G.v[k]+M.m[k])/300;z[k]=a});console.log("three known by 2006: end 2006",z["200612"].toFixed(0),"now",z["202610"].toFixed(0));
