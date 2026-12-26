// Writes interactive/william-oneil-bell.js from bell.src.js and data/lab.json
const fs=require("fs"),path=require("path");const d=fs.readFileSync(path.join(__dirname,"data","lab.json"),"utf8");
fs.writeFileSync(path.join(__dirname,"../../../interactive/william-oneil-bell.js"),fs.readFileSync(path.join(__dirname,"bell.src.js"),"utf8").replace("/*DATA*/null",()=>d));
