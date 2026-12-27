const fs=require("fs"),p=require("path"),I=p.join(__dirname,"../../../interactive");const rd=f=>JSON.parse(fs.readFileSync(p.join(__dirname,f)));
const lab={IPOA:"Virgin Galactic $0.06",IPOE:"SoFi $13.36"};const c=rd("drips.json").map(o=>({m:o.co!=="nothing"?1:0,end:+o.end.toPrecision(4),lab:lab[o.id],h:o.h,w:o.w}));
fs.writeFileSync(p.join(I,"chamath-palihapitiya-cover.js"),fs.readFileSync(p.join(__dirname,"cover.src.js"),"utf8").replace("/*DATA*/",()=>JSON.stringify(c)));
const T=rd("totals.json"),nm={IPOD:"IPOD, no deal",IPOF:"IPOF, no deal",DNAB:"DNAB, no deal",DNAD:"DNAD, no deal"},back={IPOD:"2022-10-14",IPOF:"2022-10-14",DNAB:"2023-06-30",DNAD:"2023-06-30",DNAA:"2024-07-02"};
const b={w:T.w,s:T.s,d:T.d,v:T.v.map(v=>({n:nm[v.id]||v.co,A:v.A,B:v.B,C:v.C,back:back[v.id],how:v.id==="DNAA"?"bought out":"cash back"}))};
fs.writeFileSync(p.join(I,"chamath-palihapitiya-basket.js"),fs.readFileSync(p.join(__dirname,"basket.src.js"),"utf8").replace("/*DATA*/",()=>JSON.stringify(b)));console.log("packed");
