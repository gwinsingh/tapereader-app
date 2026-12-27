// node pack.js : puts the numbers of 1-sold.js into the two modules and prints the rows for the figure in the post
const fs=require("fs"),O=__dirname+"/../../../interactive/",S=JSON.parse(fs.readFileSync(__dirname+"/sold.json")),W=fs.readFileSync(__dirname+"/rddt-weekly.json","utf8");
fs.writeFileSync(O+"alexis-ohanian-cover.js",fs.readFileSync(__dirname+"/cover.src.js","utf8").replace("/*SOLD*/[]",JSON.stringify(S)).replace("/*WEEK*/[]",W));
fs.writeFileSync(O+"alexis-ohanian-slice.js",fs.readFileSync(__dirname+"/slice.src.js","utf8"));
console.log(JSON.stringify(S.slice().sort((a,b)=>b[3]-a[3]).map(x=>[x[0],x[3],x[4]])));
