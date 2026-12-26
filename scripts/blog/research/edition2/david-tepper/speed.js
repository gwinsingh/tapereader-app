// How long do Appaloosa's big listed positions last? 43 quarterly 13F lists (13f.info copies of the SEC filings), Q1 2016 to Q3 2026.
const fs=require('fs'),D=__dirname+'/data/f13/';let html=fs.readFileSync(__dirname+'/data/f13-list.html','utf8');
const list=[...new Set([...html.matchAll(/\/13f\/(\d+)-appaloosa-(?:management-)?lp-q(\d)-(\d{4})/g)].map(m=>m[1]+' '+m[3]+'Q'+m[2]))].map(s=>s.split(' ')).sort((a,b)=>a[1]<b[1]?-1:1);
const Q=list.map(([id,q])=>{const d=JSON.parse(fs.readFileSync(D+id+'.json')).data;const m={};let tot=0;d.forEach(r=>{tot+=r[4];const k=r[3].slice(0,8)+(r[7]||r[8]?':'+(r[8]||r[7]):'');m[k]=m[k]||{t:r[0],n:r[1],v:0,s:0,o:!!(r[8]||r[7])};m[k].v+=r[4];m[k].s+=r[6]});return{q,tot,m,n:d.length}});
module.exports=Q;if(require.main===module){console.log(Q.map(x=>x.q+' '+Math.round(x.tot/1000)+'m n'+x.n+' '+Object.values(x.m).sort((a,b)=>b.v-a.v).slice(0,4).map(z=>z.t+(z.o?'*':'')+' '+(z.v/x.tot*100).toFixed(1)).join(', ')).join('\n'))}
