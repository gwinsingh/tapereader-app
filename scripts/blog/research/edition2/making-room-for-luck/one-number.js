// node one-number.js <number> [ny.csv]: path of one number, and how many of 1,000 are ahead at three prizes
const fs=require("fs");const L=fs.readFileSync(process.argv[3]||"ny.csv","utf8").trim().split("\n").slice(1).map(l=>l.replace(/"/g,"").split(","));const D=[];for(const r of L){if(r[1]!=="")D.push([r[0].slice(0,4),+r[1]]);D.push([r[0].slice(0,4),+r[3]])}
const N=+process.argv[2];let k=0,w=0,mx=-1e9,o=[];for(const[y,v]of D){k++;if(v===N){w++;const n=w*500-k;o.push(y+":"+n);if(n>mx)mx=n}}console.log(N,w,"final",w*500-k,"peak",mx,o.join(" "));
for(const P of [500,1000,1200]){const c=new Array(1000).fill(0);k=0;const out=[];for(const[y,v]of D){k++;c[v]++;if([365,1000,3652,7305,14610,25983].includes(k))out.push(k+":"+c.filter(q=>q*P>k).length)}console.log(P,out.join(" "))}
