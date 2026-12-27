// DONE 27 Dec 2026. Do not run again: the post itself is now the source.
const fs=require('fs');const o=fs.readFileSync('before-reader-first.md','utf8').replace(/\r\n/g,'\n');let n=fs.readFileSync('new.src.md','utf8').replace(/\r\n/g,'\n');
const L=o.split('\n'),folds=[],figs=[];for(let i=0;i<L.length;i++){if(/^> \[!(evidence|more)\]/.test(L[i])){let j=i;while(j<L.length&&L[j][0]==='>')j++;folds.push(L.slice(i,j).join('\n'));i=j}else if(L[i]==='```figure'){let j=i+1;while(L[j]!=='```')j++;figs.push(L.slice(i,j+1).join('\n'));i=j}}
const u={};const pick=(a,k,w)=>{const m=a.filter(x=>w==='fig'?(x.match(/"title": *"([^"]*)/)||[])[1].startsWith(k):x.split('\n')[0].includes('] '+k));if(m.length!==1)throw k+' '+m.length;u[k]=1;return m[0]};
n=n.replace(/\{\{FIG:(.*?)\}\}/g,(m,k)=>pick(figs,k,'fig')).replace(/\{\{FOLD:(.*?)\}\}/g,(m,k)=>pick(folds,k));
console.log(figs.length,folds.length,Object.keys(u).length);fs.writeFileSync('../../../posts/2026-11-29-cathie-wood.md',n);
