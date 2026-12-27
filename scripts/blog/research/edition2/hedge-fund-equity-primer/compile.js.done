// Fills post.tpl.md with the results of si-test.js and writes the post.
const fs=require('fs'),J=JSON.parse(fs.readFileSync(__dirname+'/data/si-20-10.json')),G=Object.values(J);const sg=(x,d)=>(x<0&&+Math.abs(x).toFixed(d)?'−':x>0&&+x.toFixed(d)?'+':'')+Math.abs(x).toFixed(d);
const txt=fs.readFileSync(__dirname+'/data/out/t1.txt','utf8');const me=[...txt.matchAll(/mean (-?[\d.]+) ± ([\d.]+)/g)].map(m=>[+m[1],+m[2]]);
const nice=n=>n[0].toUpperCase()+n.slice(1);
const groups=G.map(g=>({name:nice(g.name),n:g.n,bins:g.bins,med:g.med,mean:g.mean,up:g.up,down:g.down,r:g.r,re:g.re,bad:g.bad}));
const table={head:['Days to cover','Middle share','Rose 30% or more','Fell 30% or more','Average short trade'],rows:groups.map(g=>[g.name,sg(g.med,1)+'%',g.up.toFixed(1)+'%',g.down.toFixed(1)+'%',sg(g.r,2)+'R ± '+g.re.toFixed(2)])};
const rows=groups.map((g,i)=>'| '+[g.name,g.n.toLocaleString('en-US'),sg(me[i][0],2)+'% ± '+me[i][1].toFixed(2),sg(g.r,2)+'R ± '+g.re.toFixed(2)].join(' | ')+' |').join('\n> ');
let t=fs.readFileSync(__dirname+'/post.tpl.md','utf8');t=t.replace('%%CROWD%%',()=>JSON.stringify({groups})).replace('%%TABLE%%',()=>JSON.stringify(table)).replace('%%ROWS%%',()=>rows);
fs.writeFileSync(__dirname+'/../../../posts/2026-11-24-hedge-fund-equity-primer.md',t);console.log(JSON.stringify(table.rows),'\n'+rows);
