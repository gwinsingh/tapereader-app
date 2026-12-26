// Screenshot a local page, one browser at a time (small laptop: agents share this lock).
//   node shot.js <page.html> <out.png> [width=1440] [height=900] [query, e.g. t=6]
const fs=require("fs"),path=require("path"),os=require("os"),{execFileSync}=require("child_process"),{pathToFileURL}=require("url");
const [page,out,w=1440,h=900,q=""]=process.argv.slice(2),W=+w,H=+h,lock=path.join(os.tmpdir(),"home-shot.lock");
const nap=(ms)=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,ms);
for(let i=0;;i++){try{fs.mkdirSync(lock);break}catch(e){try{if(Date.now()-fs.statSync(lock).mtimeMs>60000){fs.rmdirSync(lock);continue}}catch(_){ }if(i>400){console.error("lock busy");process.exit(1)}nap(500)}}
const prof=path.join(os.tmpdir(),"home-shot-profile");
try{
  let u=pathToFileURL(path.resolve(page)).href+(q?"?"+q:"");
  if(W<520){const f=path.join(os.tmpdir(),"home-shot-frame.html");fs.writeFileSync(f,`<!doctype html><style>body{margin:0;background:#888}iframe{border:0;display:block}</style><iframe src="${u}" width="${W}" height="${H}"></iframe>`);u=pathToFileURL(f).href}
  const o=path.resolve(out);fs.mkdirSync(path.dirname(o),{recursive:true});try{fs.unlinkSync(o)}catch(_){}
  const r=execFileSync("C:/Program Files/Google/Chrome/Application/chrome.exe",["--headless=new","--disable-gpu","--no-first-run","--no-default-browser-check","--disable-extensions","--hide-scrollbars","--allow-file-access-from-files","--enable-logging=stderr","--v=0","--user-data-dir="+prof,`--window-size=${Math.max(W,520)},${H}`,"--virtual-time-budget=4000","--screenshot="+o,u],{timeout:45000,stdio:["ignore","pipe","pipe"]});
  console.log(fs.existsSync(o)?"saved "+o:"no file");
}catch(e){console.error("failed: "+String(e.message).slice(0,300));process.exitCode=1}
finally{try{fs.rmdirSync(lock)}catch(_){}}
