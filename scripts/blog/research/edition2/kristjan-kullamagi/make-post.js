// post.tpl.txt + sorted results -> the post. First assembly only: afterwards the post is edited directly.
const fs=require('fs'),v=fs.readFileSync(process.argv[2],'utf8').trim();fs.writeFileSync(process.argv[3],fs.readFileSync(__dirname+'/post.tpl.txt','utf8').replace('/*V*/',v));
