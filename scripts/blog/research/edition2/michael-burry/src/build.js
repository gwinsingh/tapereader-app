const fs=require('fs'),p=require('path'),I=p.join(__dirname,'../../../../interactive'),r=f=>fs.readFileSync(p.join(__dirname,f),'utf8'),cv=JSON.parse(r('../data/cover.json'));
fs.writeFileSync(p.join(I,'michael-burry-cover.js'),r('cover.js').replace('/*W*/',JSON.stringify(cv.w)).replace('/*C*/',JSON.stringify(cv.c)));
fs.writeFileSync(p.join(I,'michael-burry-calls.js'),r('calls.js').replace('/*D*/',()=>r('../data/calls-module.json')));
fs.writeFileSync(p.join(I,'michael-burry-wait.js'),r('wait.js'));
for(const f of ['calls.css','wait.css'])fs.writeFileSync(p.join(I,'michael-burry-'+f),r(f));
