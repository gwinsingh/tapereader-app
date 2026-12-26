// node pack.js : puts Shiller's months into interactive/value-investing-primer-horizon.js (from horizon.src.js)
const fs=require("fs"),M=require("./horizon.js"),A=M.filter(x=>x.c!=null);
const src=fs.readFileSync(__dirname+"/horizon.src.js","utf8").replace("/*CAPE*/",A.map(x=>Math.round(x.c*10)).join(",")).replace("/*TR*/",A.map(x=>Math.round(Math.log(x.tr/A[0].tr)*1000)).join(","));
fs.writeFileSync(__dirname+"/../../../interactive/value-investing-primer-horizon.js",src);console.log(A[0].t,A[A.length-1].t,A.length,src.length);
