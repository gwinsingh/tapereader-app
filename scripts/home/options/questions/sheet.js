// contact sheet: node sheet.js out.png w h cols scale "query" "query"...
const fs=require("fs"),{execFileSync}=require("child_process"),{pathToFileURL}=require("url");const[,,out,w,h,cols,sc,...q]=process.argv;
const u=pathToFileURL(__dirname+"/index.html").href,W=w*sc+8,H=h*sc+8;
const p=__dirname+"/shots/_sheet.html";fs.writeFileSync(p,`<!doctype html><style>body{margin:0;background:#777}div{position:absolute;overflow:hidden}iframe{border:0;transform-origin:0 0;transform:scale(${sc})}</style>`+q.map((x,i)=>`<div style="left:${i%cols*W}px;top:${Math.floor(i/cols)*H}px;width:${w*sc}px;height:${h*sc}px"><iframe src="${u}?${x}" width=${w} height=${h}></iframe></div>`).join(""));
console.log(execFileSync("node",[__dirname+"/../../kit/shot.js",p,out,String(Math.round(cols*W)),String(Math.round(Math.ceil(q.length/cols)*H))]).toString().trim());fs.unlinkSync(p);
