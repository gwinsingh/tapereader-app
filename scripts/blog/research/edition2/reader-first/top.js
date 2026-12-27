// node top.js <slug> : the top half as text, figures as titles
const fs=require("fs"),path=require("path"),d=path.join(__dirname,"../../../posts"),f=fs.readdirSync(d).find(x=>x.replace(/^\d{4}-\d\d-\d\d-/,"")===process.argv[2]+".md"),t=fs.readFileSync(d+"/"+f,"utf8").replace(/\r/g,"");
console.log(t.slice(0,t.indexOf("## Under the hood")).replace(/^(date|edition|tags|accent.*|cover.*|series|vault|updated|short|collection): .*\n/gm,"").replace(/```figure[\s\S]*?```/g,m=>"[FIGURE "+(m.match(/"title": *"([^"]*)/)||[])[1]+"]").replace(/\]\(https?:[^)]*\)/g,"](…)"));
