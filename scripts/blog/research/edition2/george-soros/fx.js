// Daily rates as { date: value }, 1984 to 1994, from data/h10.json (made by slim.js). Foreign currency per US dollar; for uk and ir dollars per pound. boe.csv: DM per pound (XUDLDMS), dollars per pound, dealing rate.
const fs=require("fs"),path=require("path"),O=JSON.parse(fs.readFileSync(path.join(__dirname,"data","h10.json"),"utf8"));
const M={Jan:"01",Feb:"02",Mar:"03",Apr:"04",May:"05",Jun:"06",Jul:"07",Aug:"08",Sep:"09",Oct:"10",Nov:"11",Dec:"12"};
exports.boe=()=>{const r=[];fs.readFileSync(path.join(__dirname,"data","boe.csv"),"utf8").trim().split(/\r?\n/).slice(1).forEach(l=>{const [d,dm,usd,rt]=l.split(",");const [a,b,c]=d.split(" ");r.push({d:`${c}-${M[b]}-${a}`,dm:+dm,usd:+usd,rate:+rt});});return r;};

exports.h10=c=>O[c];exports.fred=c=>O[c];