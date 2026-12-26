// Writes the numbers that are embedded in the cover and in the size figure.
const F=require("./fx"),b=F.boe().filter(x=>x.d>="1992-02-03"&&x.d<="1992-12-31");console.log("COVER",b.length,b[0].d,"break index",b.findIndex(x=>x.d==="1992-09-16"));console.log(JSON.stringify(b.map(x=>Math.round(x.dm*1000)-2000)));
const s=JSON.parse(require("fs").readFileSync(__dirname+"/data/basket.json"));console.log("SIZE",s.length);console.log(JSON.stringify(s.map(x=>x[1])));console.log(JSON.stringify(s.map(x=>x[0].slice(5))));
