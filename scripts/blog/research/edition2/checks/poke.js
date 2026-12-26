window.__e=[];addEventListener('error',e=>__e.push(e.message));let n=0,r=0;document.querySelectorAll('details').forEach(d=>d.open=true);
document.querySelectorAll('figure button').forEach(b=>{if(b.disabled)return;try{b.click();n++}catch(e){__e.push(String(e))}});
document.querySelectorAll('input[type=range]').forEach(i=>{for(const v of [i.min,i.max,(+i.min+ +i.max)/2]){i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));r++}});
document.querySelectorAll('figure select').forEach(s=>{for(const o of s.options){s.value=o.value;s.dispatchEvent(new Event('change',{bubbles:true}));r++}});
const bad=(document.querySelector('main')||document.body).innerText.match(/.{0,20}(NaN|undefined|Infinity).{0,20}/g),t='clicked '+n+', slider and menu steps '+r+', errors '+JSON.stringify(__e)+', bad text '+JSON.stringify(bad)+', px too wide '+(document.documentElement.scrollWidth-innerWidth);
document.body.innerHTML='<pre style="font:16px monospace;white-space:pre-wrap;padding:20px">'+t.replace(/</g,'&lt;')+'</pre>'
