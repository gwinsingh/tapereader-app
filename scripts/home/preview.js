// Puts the options side by side in preview/ : one folder that works from disk, from serve.js or as a published page.
// Links go to the research where it lives today (tapereader.us/blog), because /research does not exist yet.
const fs=require("fs"),path=require("path"),D=__dirname,O=path.join(D,"preview");
const ids=["horizon","longtape","wild","prints","reader","questions"];
fs.mkdirSync(O,{recursive:true});
for(const id of ids){
  let h=fs.readFileSync(path.join(D,"options",id,"index.html"),"utf8");
  h=h.replace('q.slug[0]==="/"?','/^(\\/|https:)/.test(q.slug)?');
  h=h.replace(/(["'`])\/research(?=["'`\/#?])/g,"$1https://tapereader.us/blog").replace(/(["'`])\/studies\//g,"$1https://tapereader.us/studies/");
  h=h.replace(/href="\/"/g,'href="#"').replace(/location\.href\s*=\s*([^;}\n]+)/g,"__go($1)");
  const helper='<script>function __go(u){var a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()}document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&/^https?:/.test(a.getAttribute("href"))){a.target="_blank";a.rel="noopener"}},true)</script>';
  h=h.replace(/<\/head>/i,helper+"</head>");
  fs.writeFileSync(path.join(O,id+".html"),h);
  const left=(h.match(/["'`]\/(research|studies)/g)||[]).length;
  console.log(id,Math.round(h.length/1024)+" KB","links out:",(h.match(/https:\/\/tapereader\.us\/(blog|studies)/g)||[]).length,left?"LEFT "+left:"");
}
