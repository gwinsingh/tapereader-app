// Puts the study's bars and results into the two modules. node make.js <dir with picked.json, all.b64>
const fs=require("fs"),path=require("path"),D=process.argv[2],I=path.join(__dirname,"..","..","..","interactive");
const P=JSON.parse(fs.readFileSync(D+"/picked.json"));const by=(k)=>P.find(p=>p.s+" "+p.d===k);
const cut=(p,before)=>{const o=45-before;return Object.assign({},p,{i:before,xi:p.xi-o,b:p.b.slice(o)})};
const put=(f,mark,v)=>{const p=path.join(I,f);let s=fs.readFileSync(p,"utf8");const re=new RegExp(`/\\*${mark}\\*/[\\s\\S]*?/\\*END\\*/`);if(!re.test(s))throw new Error(f+": no "+mark);fs.writeFileSync(p,s.replace(re,()=>`/*${mark}*/${JSON.stringify(v)}/*END*/`));console.log(f,(fs.statSync(p).size/1024).toFixed(1)+" KB")};
const cov=(k,t)=>{const p=cut(by(k),24);return{t,i:p.i,xi:p.xi,lad:p.lad,b:p.b}};
put("jesse-livermore-cover.js","DATA",[cov("META 2023-03-16","Meta, spring 2023: five purchases, each one higher"),cov("AMD 2023-05-23","AMD, spring 2023: the same ladder, too close behind the price")]);
if(fs.existsSync(path.join(I,"jesse-livermore-ladder.js"))){const sample=JSON.parse(fs.readFileSync(D+"/pick.json")).slice(0,24).map(by).map(p=>cut(p,30)).map(p=>({s:p.s,d:p.d,i:p.i,xi:p.xi,u:p.u,all:p.all,lad:p.lad,b:p.b}));
 put("jesse-livermore-ladder.js","SAMPLE",sample);put("jesse-livermore-ladder.js","ALL",fs.readFileSync(D+"/all.b64","utf8"))}
