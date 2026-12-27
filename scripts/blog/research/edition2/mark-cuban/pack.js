// Puts the data into the modules: node pack.js
const fs=require("fs"),D=__dirname+"/data/",O=__dirname+"/../../../interactive/";const wk=JSON.parse(fs.readFileSync(D+"weekly.json")).map(x=>x[1]);wk[0]=95.1;wk[wk.length-1]=9.1;
const short=s=>s.replace(/,? (American Deposit\w+|Common Stock|Class [A-C]\b|Ordinary|Subordinate|Each representing|ADS|ADR|Common Shares?|Sponsored).*$/i,"").replace(/,? (Inc|Corp|Corporation|Incorporated|Ltd|Limited|plc|N\.?V|S\.?A|Holdings?|Company|Co|Group|LLC|L\.P)\.?$/i,"").replace(/,? (Inc|Corp|Corporation|Ltd|Limited|Holdings?|Co)\.?$/i,"").replace(/,$/,"").trim();
const FIX={"KORS>CPRI":"Capri","OMI>ACH":"Owens & Minor","SCSS>SNBR":"Sleep Number","SWHC>AOBC>SWBI":"Smith & Wesson","QRTEA>QVCGA":"Qurate Retail","SBE>CHPT":"ChargePoint","DMYI>IONQ":"IonQ","SVFC>SYM":"Symbotic"};
const tidy=s=>FIX[s]||short(s).replace(/ (Inc +NEW \(DE\)|Corporation New|Holding AG|Public|S\. ?A\.?(-PETROBRAS)?)$/i,"").replace(/\b[A-Z]{6,}\b/g,w=>w[0]+w.slice(1).toLowerCase());
const af=JSON.parse(fs.readFileSync(D+"after.json")).map(r=>[tidy(r[1]),r[2],r[3],r[4],r[5],r[6]]);
for(const n of["cover","fence","after"]){let s=fs.readFileSync(__dirname+`/${n}.src.js`,"utf8").replace("/*WEEKLY*/[]",JSON.stringify(wk)).replace("/*AFTER*/[]",JSON.stringify(af));fs.writeFileSync(O+`mark-cuban-${n}.js`,s)}
console.log(af.map(x=>x[0]).filter(x=>x.length>28).join(" | "));console.log(af.slice(100,120).map(x=>x[0]).join(" | "));
