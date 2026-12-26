// Writes the packed data into the two modules: node make.js pack.json
const fs=require("fs"),path=require("path"),p=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),I=path.join(__dirname,"../../../interactive");
const put=(f,k,v)=>{const q=path.join(I,f);let t=fs.readFileSync(q,"utf8");t=t.replace(new RegExp("/\\*"+k+"\\*/[^;]*;"),()=>"/*"+k+"*/ "+v+";");fs.writeFileSync(q,t)};
put("paul-tudor-jones-overlay.js","DATA","var P = "+JSON.stringify({l0:p.l0,n:p.n,e87:p.e87,s:p.s,m:p.m}));put("paul-tudor-jones-cover.js","DATA","var F = "+JSON.stringify(p.F)+", X = "+JSON.stringify(p.X));
