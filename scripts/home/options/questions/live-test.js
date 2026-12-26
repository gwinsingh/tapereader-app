// Drives the live page with a fake frame clock: node live-test.js  -> shots/live.png (log at the bottom)
const fs=require("fs"),{execFileSync}=require("child_process"),S=__dirname+"/shots/";
const inj=`<script>window.__q=[];window.__pt=0;const _n=performance.now.bind(performance);performance.now=()=>_n()+__pt;window.requestAnimationFrame=(cb)=>{__q.push(cb);return 1};window.__run=(sec)=>{for(let i=0;i<sec*20;i++){const p=__q;__q=[];if(!p.length)return "stopped at "+i/20;__pt+=50;const t=performance.now();p.forEach(c=>c(t))}return "ran "+sec}</script>`;
fs.writeFileSync(S+"_page.html",fs.readFileSync(__dirname+"/index.html","utf8").replace("<head>","<head>"+inj));
const fr=["a","b","c","e"].map((i,k)=>`<iframe id=${i} src="_page.html" width=1440 height=900 style="left:${k%2*872}px;top:${(k>>1)*548}px"></iframe>`).join("");
fs.writeFileSync(S+"_live.html",`<!doctype html><style>body{margin:0;background:#777}iframe{border:0;position:absolute;transform-origin:0 0;transform:scale(.6)}pre{position:absolute;top:1096px;font:12px monospace;color:#fff;white-space:pre-wrap}</style>${fr}<pre id=o></pre><script>
const lg=[];function L(x){lg.push(x);o.textContent=lg.join("\\n")}
const G=(f,id)=>f.contentWindow.document.getElementById(id),txt=(f)=>G(f,"voice").textContent+" -> "+G(f,"ctat").textContent;
const D=(f)=>{f.contentWindow.onerror=(m,s,l)=>L("ERR "+f.id+" "+m+" "+l);return(s)=>f.contentWindow.__run(s)};
const ev=(f,t,x,y)=>G(f,"pad").dispatchEvent(new f.contentWindow.PointerEvent(t,{clientX:x,clientY:y,bubbles:true,cancelable:true,pointerId:1,pointerType:"mouse",button:0}));
setTimeout(()=>{try{
 const A=D(a);L("a "+A(4));ev(a,"pointerdown",560,560);for(let i=0;i<35;i++)ev(a,"pointermove",560+i*24,560+i*3+Math.sin(i/3)*30);L("a "+A(6)+": "+txt(a));
 const B=D(b),seen=[];for(let i=0;i<11;i++){B(16.5);seen.push(G(b,"num").textContent.slice(9)+" "+G(b,"q").textContent.slice(0,16))}L("b "+seen.join(" | "));
 const C=D(c);C(3);G(c,"next").click();G(c,"next").click();C(4);ev(c,"pointerdown",500,600);ev(c,"pointermove",620,640);L("c "+txt(c));ev(c,"pointerup",620,640);C(5);L("c "+txt(c));
 const tp=(id,t,x,y)=>G(e,id).dispatchEvent(new e.contentWindow.PointerEvent(t,{clientX:x,clientY:y,bubbles:true,cancelable:true,pointerId:2,pointerType:"touch",button:0})),S=()=>G(e,"show").textContent;
 const E=D(e);E(5);tp("pad","pointerdown",800,560);for(let i=0;i<8;i++)tp("pad","pointermove",802,560+i*9);tp("pad","pointercancel",802,640);L("touch vertical: "+S());
 tp("pad","pointerdown",800,560);for(let i=0;i<8;i++)tp("pad","pointermove",800+i*9,562);tp("pad","pointerup",870,562);L("touch horizontal: "+S());
 G(e,"next").click();G(e,"prev").click();E(5);tp("grab","pointerdown",556,540);tp("grab","pointermove",560,600);tp("grab","pointerup",560,600);L("touch grab, vertical: "+S());G(e,"next").click();G(e,"prev").click();E(3);for(let i=0;i<4;i++)G(e,"next").click();E(4);const k=(x)=>G(e,"pad").dispatchEvent(new e.contentWindow.KeyboardEvent("keydown",{key:x,bubbles:true}));for(let i=0;i<5;i++)k("ArrowRight");k("ArrowDown");k("ArrowDown");for(let i=0;i<6;i++)k("ArrowRight");k("Enter");E(6);L("e "+txt(e));
}catch(z){L("X "+z.stack)}},1500)</script>`);
console.log(execFileSync("node",[__dirname+"/../../kit/shot.js",S+"_live.html",S+"live.png","1740","1240"]).toString().trim());fs.unlinkSync(S+"_live.html");fs.unlinkSync(S+"_page.html");
