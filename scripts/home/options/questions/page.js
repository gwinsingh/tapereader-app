(()=>{
const $=(i)=>document.getElementById(i),doc=document.documentElement;doc.classList.add("js");
const P=new URLSearchParams(location.search),FT=P.has("t")?+P.get("t"):null,RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,io=(k)=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,out=(k)=>1-Math.pow(1-k,3);
const nf=(v)=>Math.round(v).toLocaleString("en-US"),sg=(v,d=0)=>(v<0?"−":"+")+Math.abs(v).toFixed(d);
const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
const my=(s)=>MON[+s.slice(5,7)-1]+" "+s.slice(0,4);
const seq=(a,n)=>a.map((y,i)=>[i/n,y]);
const NB=120;                                   // resolution of a drawn guess

/* ---------- the questions ---------- */
const TOP=31.86,CD=D.crash.d;
const Q=[
{t:"How long does a crash take to reach the bottom?",kind:"draw",pts:seq(D.crash.y,CD.length-1),tip:97,y:[-1.6,33.5],
 v:"This is 1929. Nine weeks from the top, more than a third is gone. <b>Take the orange point and draw what came next.</b>",
 ax:["January 1928","December 1932"],tags:[[87,"September 1929",0,-1]],tipl:"−36%",side:1,end:[235,"−86%"],
 ans(g){const a=" came 32 months after the top, 86% down, after four rallies of 26% to 47%.";if(!g)return"<b>The bottom"+a+"</b>";
  let m=0;g.forEach((v,i)=>{if(v<g[m])m=i});const p=Math.round((Math.max(.6,g[m])/TOP-1)*100),x=lerp(97/(CD.length-1),1,m/(NB-1)),d=my(CD[Math.round(x*(CD.length-1))]);
  return(Math.abs(p+86)<=6?`You put it at ${sg(p)}% in ${d}, very near the depth of it. `:`You put the bottom at ${sg(p)}%, in ${d}. `)+"<b>It"+a+"</b>"},
 see:(v)=>v<18.8?"So it was not over.":v>21.8?"So the worst was over.":"So it went quiet.",
 demo:(k)=>lerp(20.3,14.5,Math.min(1,k*5))+k*13+Math.sin(k*17)*.8,slug:"jesse-livermore",link:"Read about Livermore in 1929"},
{t:"How does $2,600 become $1 million in two weeks?",kind:"stop",log:1,y:[1700,2.2e6],tip:7,
 pts:[0,1,5.6,6,7,8,8.7,9,10].map((x,i)=>[x/10,D.acct[i]]),dots:1,
 v:"By the last evening it stands at $473,514, after the last bet lost about half its value in an afternoon. <b>One morning is missing.</b>",
 ax:["11 November 2026","25 November"],tags:[[0,"$2,600",-1,0],[1,"$24,337",0,-1],[3,"$77,655",0,-1],[4,"about $40,000",0,1],[5,"$415,863",1,-1]],tipl:"$473,514",tipd:1,slug:"nvda-options-500-to-1-million",link:"See the last morning"},
{t:"How often was Steve Cohen right?",kind:"dots",truth:55,
 v:"A hundred trades by the man who ran SAC Capital. <b>Slide to the number you think made money.</b>",
 ans(g){const a="About 55 in 100, by Jack Schwager’s account. The best trader who worked for him managed 63.";return g==null?`<b>${a}</b>`:`You said ${g}. <b>${a}</b>`},
 see:(n)=>n>=70?"That often?":n<48?"Wrong more often than right?":n<60?"Not far from a coin.":"Comfortably more than half.",
 slug:"steve-cohen",link:"Read how 55 was enough"},
{t:"How can a fund make 12% a year while its holders lose billions?",kind:"draw",pts:seq(D.ark,8),tip:3,y:[-11.5,12],dots:1,
 v:"By July 2021 ARK Innovation had made $5.1bn for the people in it. <b>Draw the five years after that.</b>",
 ax:["July 2018","July 2026"],refs:[[0,"nothing made, nothing lost",1]],tipl:"+$5.1bn",end:[8,"−$4.9bn"],
 ans(g){const a="They are $4.9bn down. Most of the money arrived in the months before the peak.";if(!g)return`<b>${a}</b>`;const e=g[NB-1];
  return`You left them ${e<0?"$"+(-e).toFixed(1)+"bn down":"$"+e.toFixed(1)+"bn up"}. <b>${a}</b>`},
 see:(v)=>v<0?"So they lost all of it, and more.":v<4.6?"So they gave some of it back.":"So it kept growing.",
 demo:(k)=>5.1+k*3.2+Math.sin(k*9)*1.1,slug:"cathie-wood",link:"See when the money came in"},
{t:"Up 2.7 times your risk by ten o’clock. Do you hold?",kind:"draw",candles:D.msft,pts:D.msft.map((b,i)=>[(i+.5)/D.msft.length,b[4]]),tip:6,y:[486.5,507],
 v:"Microsoft, 20 November 2026, a breakout from the first five minutes. The target is three times the risk. <b>Draw the next two hours.</b>",
 ax:["9:30","noon"],refs:[[504.96,"target, 3R"],[494.4,"entry"],[490.88,"stop, −1R"]],tipl:"",end:[26,""],
 ans(g){const a="It never reached the target. By 11:30 it was back through the stop.";if(!g)return`<b>${a}</b>`;const e=(g[NB-1]-494.4)/3.52;return`You finished at ${sg(e,1)}R. <b>${a}</b>`},
 see:(v)=>v>=504.96?"So you held, and it paid.":v<=490.88?"So it failed.":"So it sat there.",
 demo:(k)=>502.8-Math.sin(k*3)*3.4+k*4.6+Math.sin(k*15)*.5,slug:"trading-styles-primer",link:"See the day the rule worked"},
{t:"How do you tell the low from one more failed rally?",kind:"stop",pts:seq(D.fall26,Math.round((D.fall26.length-1)/.74)),tip:D.fall26.length-1,y:[-15,1.5],refs:[[0,"the high, 6 October"]],
 v:"The fall of 2026: 11.8% down by 15 December, then a bounce. In 35 real lows and 91 failed rallies since 1950, <b>the first five days looked the same.</b>",
 ax:["October 2026",""],tags:[[D.fall26.indexOf(Math.min(...D.fall26)),"−11.8%",0,1]],tipl:"24 December",slug:"/studies/market-drops",link:"See what separated them"},
{t:"How much should you bet when the odds are on your side?",kind:"draw",pts:seq(D.kelly,20),tip:4,y:[-3.6,4.4],smooth:1,
 v:"This method wins 40% of the time and pays 2.5 to 1. Risk more and the account grows faster, up to a point. <b>Draw what comes after 8%.</b>",
 ax:["0% of the account at risk","40%"],refs:[[0,"no growth",1]],tipl:"8% a trade",end:[8,"16%"],
 ans(g){const a="Growth peaks at 16%. Above 33% the account shrinks, with the odds still on its side.";if(!g)return`<b>${a}</b>`;let m=0;g.forEach((v,i)=>{if(v>g[m])m=i});
  return`You put the best size at ${Math.round(lerp(8,40,m/(NB-1)))}%. <b>${a}</b>`},
 see:(v,g)=>v<Math.max(...g)-.25?"So there is such a thing as too much.":v<2.4?"So 8% was already enough.":"So more is better.",
 demo:(k)=>2.32+k*1.7+Math.sin(k*4)*.3,slug:"ed-thorp",link:"Read how Ed Thorp sized bets"},
{t:"When did Warren Buffett stop beating the market?",kind:"stop",log:1,y:[.7,420],pts:seq(D.buffett,61),tip:34,
 v:"One dollar in Berkshire from 1965, counted in dollars left in the index. By 1998 it was worth 113 of them. <b>Then the line changes.</b>",
 ax:["1965","2025"],tipl:"113 to 1",slug:"warren-buffett",link:"Read what changed"},
{t:"What is left of a pattern once everyone has read about it?",kind:"stop",pts:[[0,100],[.33,100],[.33,74],[.66,74]],tip:3,y:[0,122],refs:[[0,""]],
 v:"97 stock-market patterns from published studies, tried on new data: they kept 74% of the return. <b>Then the studies were printed.</b>",
 ax:["in the study","after publication"],tags:[[0,"100%",-1,-1]],tipl:"74%",slug:"quant-primer",link:"See what was left"},
{t:"How long is the way back from a 98.6% fall?",kind:"stop",log:1,y:[2.4,420],pts:seq(D.soft,27),tip:11,dots:1,refs:[[100,"January 2000",-1,16]],
 v:"SoftBank fell 98.6% from its high in February 2000. This is its line to the end of 2010. <b>A buyer at the top was still waiting.</b>",
 ax:["2000","2026"],tipl:"2010",slug:"masayoshi-son",link:"See how long it took"}
];
const DUR=17,OUT=.85;

/* ---------- layout ---------- */
const hero=$("hero"),qE=$("q"),stage=$("stage"),cv=$("cv"),cx=cv.getContext("2d"),pt=$("pt"),halo=pt.children[0],core=pt.children[1],home=$("home"),pad=$("pad"),grab=$("grab"),LBL=$("labels");
let qi=-1,q=null,W=0,H=0,SH=0,L=0,R=0,Rx=0,T0=0,B0=0,sx=0,sy=0,small=false,words=[],H0={x:0,y:0,r:6},qm=null,ctaX=0,ctaW=0,ctaY=0,X=[],Y=[],tipX=0,tipY=0,Tw=1.5,F=2.6;
const glyph={cx:.24,cy:-.05,r:.06,cut:.17,asc:.95,desc:.3};
function measureGlyph(){                       // where is the dot of this font's question mark?
 const c=document.createElement("canvas");c.width=c.height=300;const g=c.getContext("2d",{willReadFrequently:true}),fam=getComputedStyle(qE).fontFamily;
 g.font="200px "+fam;g.fillText("?",50,220);const m=g.measureText("?");if(m.fontBoundingBoxAscent){glyph.asc=m.fontBoundingBoxAscent/200;glyph.desc=m.fontBoundingBoxDescent/200}
 let d;try{d=g.getImageData(0,0,300,300).data}catch(e){return}
 const row=(y)=>{let a=-1,b=-1;for(let x=0;x<300;x++)if(d[(y*300+x)*4+3]>110){if(a<0)a=x;b=x}return a<0?null:[a,b]};
 let y=299;while(y>0&&!row(y))y--;const bot=y;let a=999,b=0;while(y>0&&row(y)){const r=row(y);a=Math.min(a,r[0]);b=Math.max(b,r[1]);y--}const top=y+1;let y2=y;while(y2>0&&!row(y2))y2--;
 if(bot-top<8||bot-top>60)return;
 glyph.cx=((a+b+1)/2-50)/200;glyph.cy=((top+bot+1)/2-220)/200;glyph.r=(bot-top+1)/400;glyph.cut=(220-(y2+top)/2)/200;
}
const rnd=(x)=>{const s=Math.sin(x*127.1)*43758.5453;return s-Math.floor(s)};
const nrm=(v)=>{const a=q.y[0],b=q.y[1];return q.log?Math.log(v/a)/Math.log(b/a):(v-a)/(b-a)};
const inv=(k)=>{const a=q.y[0],b=q.y[1];return q.log?a*Math.pow(b/a,k):a+k*(b-a)};
const px=(x)=>L+x*(R-L),py=(v)=>B0-nrm(v)*(B0-T0);
let dot=null;
function fit(){qE.style.fontSize="";if(innerWidth<=760)return;let z=1;const f0=parseFloat(getComputedStyle(qE).fontSize);while(qE.offsetHeight>f0*z*2.4&&z>.72){z-=.03;qE.style.fontSize=f0*z+"px"}}
function layout(){
 if(!q)return;fit();const hb=hero.getBoundingClientRect(),sb=stage.getBoundingClientRect(),cb=$("cta").getBoundingClientRect(),m=parseFloat(getComputedStyle(hero).paddingLeft);
 W=sb.width;H=sb.height;sx=sb.left-hb.left;sy=sb.top-hb.top;small=innerWidth<=760;ctaX=cb.left-sb.left;ctaW=cb.width;ctaY=(cb.top+cb.bottom)/2-sb.top;SH=Math.max(H,cb.bottom-sb.top);
 const dpr=Math.min(2,devicePixelRatio||1),cw=Math.round(W*dpr),ch=Math.round(SH*dpr);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch;cv.style.width=W+"px";cv.style.height=SH+"px"}cx.setTransform(dpr,0,0,dpr,0,0);
 L=m;Rx=W-m;R=Rx-(q.candles?(small?70:112):0);T0=small?30:34;B0=H-(small?22:26);
 const fs=parseFloat(getComputedStyle(qE).fontSize),lh=parseFloat(getComputedStyle(qE).lineHeight);
 words=[...qE.querySelectorAll(".w")].map(e=>{const r=e.getBoundingClientRect();return{e,x0:r.left-hb.left,x1:r.right-hb.left,y:r.top-hb.top+r.height*.62,n:e.textContent.length}});
 qm=qE.querySelector(".qm");const qr=qm.getBoundingClientRect(),base=(qr.height-(glyph.asc+glyph.desc)*fs)/2+glyph.asc*fs;
 H0={x:qr.left-hb.left+glyph.cx*fs,y:qr.top-hb.top+base+glyph.cy*fs,r:glyph.r*fs};
 qm.style.clipPath=`inset(-30% -20% ${(qr.height-base+glyph.cut*fs).toFixed(1)}px -20%)`;
 home.style.width=home.style.height=2*H0.r+"px";home.style.transform=`translate(${H0.x-H0.r}px,${H0.y-H0.r}px)`;
 let c=0,ln=null;for(const w of words){if(ln!==null&&Math.abs(w.y-ln)>8)c+=7;w.c0=c;c+=w.n;w.c1=c;c+=1.2;ln=w.y}
 Tw=.25+c*.034;F=Tw+1.05;words.forEach(w=>{w.a=.25+w.c0*.034;w.b=.25+w.c1*.034});
 if(q.kind==="dots"){const cols=small?10:20,rows=100/cols,p=Math.min((R-L)/cols,(B0-T0+(small?20:14))/rows),x0=small?(W-p*cols)/2:L;dot={cols,rows,p,x0,y0:T0-(small?16:14)+Math.max(0,((B0-T0+20)-p*rows)/2),r:p*.34};tipX=0;tipY=0}
 else{X=q.pts.map(p=>px(p[0]));Y=q.pts.map(p=>py(p[1]));tipX=X[q.tip];tipY=Y[q.tip]}
}

/* ---------- state ---------- */
let first=false,phase="wait",guess=null,gn=0,rv=0,own=false,cnt=null,u=0,T=0,held=false,over=false,vis=true,flyFrom=null;
const freshGuess=()=>{guess=new Float32Array(NB);gn=0};
function setQ(i){
 qi=(i+Q.length)%Q.length;q=Q[qi];phase="wait";own=false;cnt=null;rv=0;freshGuess();
 qE.innerHTML=q.t.split(" ").map((w,k,a)=>`<span class="w">${k===a.length-1?w.replace("?",'<span class="qm">?</span>'):w}</span>`).join(" ");
 $("num").textContent=`Question ${qi+1} of ${Q.length}`;
 $("cta").href=q.slug[0]==="/"?q.slug:"/research/"+q.slug;$("cta").classList.remove("call");
 const dr=q.kind!=="stop";pad.classList.toggle("on",dr);grab.style.display=grab._d=dr?"":"none";
 if(dr){pad.tabIndex=0;pad.setAttribute("role","slider");pad.setAttribute("aria-label",q.kind==="dots"?"Your guess, trades out of a hundred that made money. Arrow keys change it, Enter shows the answer.":"Your guess for the rest of the line. Right arrow draws on, up and down change the level, Enter shows the answer.");pad.setAttribute("aria-valuemin","0");pad.setAttribute("aria-valuemax","100");pad.setAttribute("aria-valuenow","0")}
 else{pad.removeAttribute("tabindex");pad.removeAttribute("role");pad.removeAttribute("aria-label")}
 say(q.v);chips();LBL.textContent="";lc.length=0;layout();
 pad.style.left=q.kind==="draw"?Math.max(0,tipX-34)+"px":"0";
}
let said="";function say(h){if(h!==said){said=h;$("voice").innerHTML=h}}
function chips(){const s=$("show");s.style.display=q.kind==="stop"?"none":"";s.style.visibility=phase==="rev"||phase==="done"?"hidden":"";s.textContent=phase==="wait"?"Just show me":"That is my guess";const l=q.kind==="stop"||phase==="done"?q.link:"Read the full answer";if($("ctat").textContent!==l)$("ctat").textContent=l}
function reveal(o){if(phase==="rev"||phase==="done")return;own=o;phase="rev";rv=0;chips();if(RM){rv=9}}
function finish(){phase="done";say(own?q.ans(q.kind==="dots"?cnt:Array.from(guess,inv)):q.ans(null));chips();$("cta").classList.add("call")}
const RT=()=>q.kind==="dots"?1.5:2.7;

/* ---------- labels (real text, moved about) ---------- */
const lc=[];let ln=0;
function label(s,x,y,ax,ay,c,o=1){                 // ax,ay: -1 text sits left of/above the spot .. handled by translate
 let e=lc[ln];if(!e){e=lc[ln]={n:document.createElement("span"),s:null,c:null,f:null,o:null};LBL.appendChild(e.n)}ln++;
 if(e.s!==s){e.n.textContent=s;e.s=s;e.w=e.n.offsetWidth;e.h=e.n.offsetHeight}
 const cl="lb "+(c||"");if(e.c!==cl){e.n.className=cl;e.c=cl;e.w=e.n.offsetWidth;e.h=e.n.offsetHeight}
 let X0=ax<0?x:ax>0?x-e.w:x-e.w/2;X0=clamp(X0,10,W-e.w-10);const Y0=ay<0?y-e.h:ay>0?y:y-e.h/2,f=`translate(${X0.toFixed(1)}px,${Y0.toFixed(1)}px)`;
 if(e.f!==f){e.n.style.transform=f;e.f=f}const oo=o.toFixed(2);if(e.o!==oo){e.n.style.opacity=oo;e.o=oo}
}

/* ---------- drawing ---------- */
const INK="#171716",BLUE="#2a78d6",ORG="#eb6834";let mx=-1e4,my0=-1e4;
const NP=54,FP=[];for(let i=0;i<NP;i++){const z=(i+.5)/NP*2-1;FP.push({z:Math.sign(z)*Math.pow(Math.abs(z),1.35),a:rnd(i+3)*6.283,b:rnd(i+91)*6.283,c:rnd(i+47)*6.283,w:.6+rnd(i+17)*.9,p:.42+rnd(i+71)*.22})}
let fx=0,fy=0,fD=1;                               // one possible ending: its height at a distance d from the point
function futY(p,d){const e=Math.min(1,d/fD),g=Math.pow(e,p.p),mid=(T0+B0)/2,hf=(B0-T0)/2-2,f=clamp(fD/(small?230:620),.3,1),k=d/fD*f;
 let y=lerp(fy,mid,.72*g*e*f)+p.z*hf*1.02*(.35+.65*f)*g+hf*.17*f*p.w*e*(Math.sin(k*9.5*p.w+p.a+T*.23)+.62*Math.sin(k*21+p.b-T*.31))+hf*.07*Math.sin(T*.55+p.c)*e;
 const m=(y-mid)/hf;return mid+hf*(Math.abs(m)<.7?m:Math.sign(m)*(.7+.3*Math.tanh((Math.abs(m)-.7)/.3)))}
function fan(x0,y0,front,al){                      // every thin line is one possible ending; all of them run on into the button
 const D=Rx-x0;if(al<=0||D<8)return 0;fx=x0;fy=y0;fD=Math.max(120,Rx-tipX);al*=Math.min(1,D/110);
 const st=small?9:14,n=Math.ceil(D/st),g=(W-Rx)*.86,bx=ctaX+ctaW-26,by=ctaY,per=4.6,cyc=Math.floor(T/per),hot=Math.floor(rnd(cyc+5)*NP),tr=clamp((T%per)/3.3,0,1.2);let hit=0;
 const tail=clamp((front-D)/260,0,1);cx.lineWidth=small?.9:1;cx.lineJoin="round";cx.strokeStyle=INK;
 for(let i=0;i<=NP;i++){const on=i===NP,p=FP[on?hot:i];cx.globalAlpha=on?.5*al*clamp((1.2-tr)*4,0,1)*Math.min(1,tr*6):(small?.17:.2)*al;if(on)cx.lineWidth=1.6;
  cx.beginPath();cx.moveTo(x0,y0);let y=y0;for(let j=1;j<=n;j++){const d=Math.min(D,j*st);if(d>front)break;y=futY(p,d);cx.lineTo(x0+d,y)}cx.stroke();
  if(tail>0){cx.globalAlpha*=.62*tail;cx.beginPath();cx.moveTo(Rx,y);cx.bezierCurveTo(Rx+g,y,Rx+g,by,bx,by);cx.stroke()}
  if(on&&tail>=1){const s0=tr/1*1,q0=.8;let X1,Y1;if(s0<q0){const d=D*s0/q0;X1=x0+d;Y1=futY(p,d)}else{const k=Math.min(1,(s0-q0)/(1-q0)),m=1-k;X1=m*m*m*Rx+3*m*m*k*(Rx+g)+3*m*k*k*(Rx+g)+k*k*k*bx;Y1=m*m*m*y+3*m*m*k*y+3*m*k*k*by+k*k*k*by}
   if(s0<1){cx.globalAlpha=al;cx.fillStyle=ORG;cx.beginPath();cx.arc(X1,Y1,small?3:3.6,0,6.2832);cx.fill()}else hit=clamp(1-(s0-1)/.2,0,1)}}
 cx.globalAlpha=1;return hit}
function path(a,b){cx.moveTo(X[a],Y[a]);for(let i=a+1;i<=b;i++)cx.lineTo(X[i],Y[i])}
function atX(x){let i=1;while(i<X.length-1&&X[i]<x)i++;const k=clamp((x-X[i-1])/((X[i]-X[i-1])||1),0,1);return Y[i-1]+(Y[i]-Y[i-1])*k}
function lineTo(xe,a){cx.beginPath();cx.moveTo(X[a],Y[a]);let i=a+1;for(;i<X.length&&X[i]<=xe;i++)cx.lineTo(X[i],Y[i]);if(i<X.length&&xe>X[i-1])cx.lineTo(xe,atX(xe))}
const stroke=(c,w)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.lineJoin="round";cx.lineCap="round";cx.stroke()};
const gx=(i)=>lerp(tipX,R,i/(NB-1)),gy=(i)=>B0-guess[i]*(B0-T0);
function candles(n,al){const b=q.candles,w=(R-L)/b.length*(small?.62:.56);for(let i=0;i<n;i++){const[,o,h,l,c]=b[i],x=X[i],k=clamp(n-i,0,1);cx.globalAlpha=al*k;cx.strokeStyle="#131722";cx.lineWidth=1.6;cx.beginPath();cx.moveTo(x,py(h));cx.lineTo(x,py(l));cx.stroke();
  const a=py(Math.max(o,c)),z=Math.max(2,py(Math.min(o,c))-a);cx.fillStyle=c>=o?"#fff":"#131722";cx.beginPath();cx.rect(x-w/2,a,w,z);cx.fill();cx.stroke()}cx.globalAlpha=1}

const pos={x:0,y:0,r:8};
function tipDrift(){pos.x=tipX+sx+Math.sin(T*.9)*1.6;pos.y=tipY+sy+Math.sin(T*1.3)*2.2;pos.r=small?9:10.5;
 if(q.kind==="draw"&&u>F+1.2){const k=(T%4.2)/1.1;if(k<1){const s=Math.sin(k*Math.PI)*Math.sin(k*Math.PI);pos.x+=s*26;pos.y+=s*3}}}
function pen(){                                     // where the orange point is while a question is being asked
 if(u<Tw){let w=words[0];for(const v of words)if(u>=v.a)w=v;const nx=words[words.indexOf(w)+1];
  if(u<=w.b||!nx){const k=clamp((u-w.a)/(w.b-w.a),0,1);pos.x=lerp(w.x0,w.x1,k);pos.y=w.y+Math.sin(u*21)*H0.r*.8}
  else{const k=io(clamp((u-w.b)/(nx.a-w.b),0,1));pos.x=lerp(w.x1,nx.x0,k);pos.y=lerp(w.y,nx.y,k)}
  const s=clamp((u-(Tw-.12))/.12,0,1);pos.x=lerp(pos.x,H0.x,s);pos.y=lerp(pos.y,H0.y,s);pos.r=lerp(H0.r*1.15,H0.r,s);return}
 if(u<Tw+.38){const k=(u-Tw)/.38;pos.x=H0.x;pos.y=H0.y;pos.r=H0.r*(1+.35*Math.sin(k*Math.PI)*(1-k));return}
 if(u<F){const k=(u-Tw-.38)/(F-Tw-.38),x=q.kind==="dots"?huntP().x:tipX+sx,y=q.kind==="dots"?huntP().y:tipY+sy;pos.x=lerp(H0.x,x,io(k));pos.y=lerp(H0.y,y,k*k);pos.r=lerp(H0.r,small?9:10.5,k);return}
 if(q.kind==="dots"){const h=huntP();pos.x=h.x;pos.y=h.y;pos.r=small?9:10.5}else tipDrift()}
const hunt=()=>54+22*Math.sin(T*.5)+7*Math.sin(T*1.13);
const dp=(n)=>({x:dot.x0+dot.p*(Math.floor(n/dot.rows)+.5),y:dot.y0+dot.p*(n%dot.rows+.5)});
const hp={x:0,y:0};
function huntP(){const n=phase==="wait"?hunt():cnt||0,c=n/dot.rows;hp.x=dot.x0+dot.p*c+sx;hp.y=dot.y0-12+sy;return hp}

function drawDots(al){
 const h=phase==="wait"?hunt():cnt,sh=phase==="rev"?clamp(rv/1.3,0,1):phase==="done"?1:0,tr=lerp(h||0,q.truth,io(sh)),r=dot.r;
 for(let i=0;i<100;i++){const c=Math.floor(i/dot.rows),row=i%dot.rows,x=dot.x0+dot.p*(c+.5);let y=dot.y0+dot.p*(row+.5);
  const t0=.35+c*(small?.07:.045)+(dot.rows-1-row)*.07+rnd(i)*.12,k=(u-t0)/.62;if(k<=0)continue;let a=1;if(k<1){const b=k<.72?(k/.72)*(k/.72):1-Math.sin((k-.72)/.28*Math.PI)*.07;y=lerp(-30,y,b);a=Math.min(1,k*3)}
  cx.globalAlpha=al*a;cx.beginPath();const n=phase==="wait"?h:tr,f=clamp(n-i,0,1),wob=phase==="wait"?1+.05*Math.sin(T*1.7-c*.5):1;cx.arc(x,y,r*wob,0,6.2832);
  if(f>.01){cx.globalAlpha=al*a*(phase==="wait"?.3:1)*f;cx.fillStyle=INK;cx.fill();cx.globalAlpha=al*a}
  const btw=own&&sh>=1&&(i<Math.max(cnt,q.truth)&&i>=Math.min(cnt,q.truth));cx.strokeStyle=btw?BLUE:f>.5&&phase!=="wait"?INK:"#8b887f";cx.lineWidth=btw?3:1.5;cx.stroke()}
 cx.globalAlpha=1}

function draw(){
 cx.clearRect(0,0,W,SH);ln=0;let hit=0;
 const ex=(!FT||!P.has("q"))&&u>DUR-OUT&&phase==="wait"?clamp((u-DUR+OUT)/(OUT*.7),0,1):0,al=1-ex;
 // question text, written by the point
 for(const w of words){const k=first?1:clamp((u-w.a)/(w.b-w.a),0,1),s=k>=1?"none":`inset(-30% ${((1-k)*102).toFixed(1)}% -30% -6%)`;if(w.s!==s){w.e.style.clipPath=s;w.s=s}}
 const op=al.toFixed(2);if(qE._o!==op){qE.style.opacity=op;qE._o=op}
 const vo=((first?1:clamp((u-Tw+.1)/.5,0,1))*al).toFixed(2),sayE=$("voice").parentNode;if(sayE._o!==vo){sayE.style.opacity=vo;sayE._o=vo}
 const hr=(u>Tw+.4&&phase!=="done"?al:0).toFixed(2);if(home._o!==hr){home.style.opacity=hr;home._o=hr}
 pen();
 if(q.kind==="dots"){drawDots(al);
  if(phase!=="wait"){const h=dot.p*Math.ceil(cnt/dot.rows)+dot.x0,sh=phase==="rev"?clamp(rv/1.3,0,1):phase==="done"?1:0;pos.x=lerp(h,dot.x0+dot.p*q.truth/dot.rows,io(sh))+sx;pos.y=dot.y0-12+sy;
   if(phase==="draw")label(cnt+" in 100",clamp(pos.x-sx+18,60,W-90),pos.y-sy,-1,0,"k");if(phase==="done"&&!small)label("55",pos.x-sx,dot.y0-14,0,-1,"k",clamp((rv-1.5)*3,0,1));}
 }else{
  const sh=first?lerp(.42,1,clamp((u-Tw)/(F-Tw),0,1)):clamp((u-.35)/(F-.35),0,1),known=lerp(X[0],tipX,io(sh)),done=phase==="rev"||phase==="done",hk=done?io(clamp(rv/2.4,0,1)):0,head=done?lerp(tipX,X[X.length-1],hk):tipX;
  // references and axis
  const ra=clamp((u-.6)/.6,0,1)*al;cx.globalAlpha=ra;cx.strokeStyle="#cfccc3";cx.lineWidth=1;cx.beginPath();
  cx.moveTo(L,B0+.5);cx.lineTo(Rx,B0+.5);(q.refs||[]).forEach(r=>{const y=Math.round(py(r[0]))+.5;cx.moveTo(L,y);cx.lineTo(Rx,y)});cx.stroke();cx.globalAlpha=1;
  label(q.ax[0],L,B0+6,-1,1,"",ra);if(q.ax[1])label(q.ax[1],R,B0+6,1,1,"",ra);
  (q.refs||[]).forEach(r=>{if(r[1])label(r[1],q.candles?Rx:L+(r[3]||0),py(r[0])+(r[2]>0?5:-3),q.candles?1:-1,r[2]||-1,q.candles?"r":"",ra)});
  // fog: thins to nothing ahead of the pen and the truth
  const pn=phase==="draw"&&gn?gx(gn-1):null;
  if(!done||hk<1)hit=fan(done?head:pn||tipX,done?atX(head):pn?gy(gn-1):tipY,Math.max(0,(u-F)*1100),al*(done?1-hk*.7:1));
  // your guess
  if(gn){if(done&&q.kind==="draw"&&hk>0){cx.beginPath();cx.moveTo(tipX,tipY);let i=1;const n=Math.floor(hk*(NB-1));for(;i<=Math.min(n,gn-1);i++)cx.lineTo(gx(i),gy(i));cx.lineTo(gx(i-1),atX(head));for(let j=X.length-1;j>=q.tip;j--)if(X[j]<=head)cx.lineTo(X[j],Y[j]);cx.closePath();cx.fillStyle=ORG;cx.globalAlpha=.13;cx.fill();cx.globalAlpha=1}
   cx.beginPath();cx.moveTo(tipX,tipY);for(let i=1;i<gn;i++)cx.lineTo(gx(i),gy(i));if(done)cx.setLineDash([2,8]);stroke(BLUE,small?3:3.5);cx.setLineDash([])}
  // what is known, and then what happened
  cx.globalAlpha=al;
  if(q.candles){const n=done?lerp(q.tip+1,q.candles.length,hk):io(sh)*(q.tip+1);candles(n,al)}
  else{lineTo(known,0);stroke(INK,small?3:4);if(done){lineTo(head,q.tip);stroke(INK,small?3:4)}
   if(q.dots){cx.fillStyle=INK;for(let i=0;i<X.length;i++){const vis=i<=q.tip?X[i]<=known:X[i]<=head&&done;if(vis&&i!==q.tip){cx.beginPath();cx.arc(X[i],Y[i],small?4:5.5,0,6.2832);cx.fill()}}}}
  cx.globalAlpha=1;
  (q.tags||[]).forEach(([i,s,ax,ay],k)=>{if(small&&k&&q.kind==="stop"&&(q.tags.length>2))return;if(X[i]<=known+1)label(s,X[i]+(ay===0?14:0),Y[i]+(ay<0?-9:ay>0?9:3),ax,ay,"",al*(known>=tipX-1?1:clamp((known-X[i])/30,0,1)))});
  const ta=clamp((u-F-.1)/.4,0,1)*al;
  if(phase==="wait"){const below=tipY<T0+50;if(q.tipl)label(q.tipl,...(small&&q.tipd?[tipX,tipY-20,0,-1]:[q.tipd?tipX-14:tipX-(q.side?20:0),q.tipd?tipY+14:q.side?tipY+2:tipY-(below?-20:20),q.side||q.tipd?1:0,q.tipd?1:q.side?0:below?1:-1]),"k",ta);
   if(q.kind==="draw")label("Drag me",tipX+26,tipY+(tipY>B0-60?-22:22),-1,tipY>B0-60?-1:1,"h",ta)}
  if(phase==="draw"){pos.x=(pn||tipX)+sx;pos.y=(gn?gy(gn-1):tipY)+sy;if(!down&&gn<NB)label("Keep going",pos.x-sx+20,pos.y-sy+16,-1,1,"h")}
  if(done){pos.x=head+sx;pos.y=atX(head)+sy;if(q.end&&phase==="done"){const e=q.end[0],o=clamp((rv-2.6)*3,0,1),up=Y[e]<T0+40||q.slug==="ed-thorp";if(q.end[1])label(q.end[1],X[e],Y[e]+(up?-12:12),e===X.length-1?1:0,up?-1:1,"k",o);if(own&&gn===NB)label("your guess",R,gy(NB-1)+(gy(NB-1)>py(q.pts[X.length-1][1])?10:-10),1,gy(NB-1)>py(q.pts[X.length-1][1])?1:-1,"g",o)}}
 }
 // finished: the point goes home and the question mark is whole
 if(phase==="done"){const k=clamp((rv-RT()-.5)/.8,0,1),e=io(k);if(q.kind!=="dots"&&!q.candles&&k>0){cx.fillStyle=INK;cx.beginPath();cx.arc(X[X.length-1],Y[Y.length-1],small?4:5.5,0,6.2832);cx.fill()}
  pos.x=lerp(pos.x,H0.x,e);pos.y=lerp(pos.y,H0.y,e)-Math.sin(k*Math.PI)*30;pos.r=lerp(small?9:10.5,H0.r,e)}
 else if(phase!=="wait")pos.r=small?11:13;
 if(ex){const k=io(clamp((u-DUR+OUT)/OUT,0,1)),w=words[0];pos.x=lerp(pos.x,w.x0,k);pos.y=lerp(pos.y,w.y,k)-Math.sin(k*Math.PI)*40;pos.r=lerp(pos.r,H0.r*1.15,k)}
 const hs=`scale(${(1+.45*hit).toFixed(2)})`,cd=$("ctad");if(cd._s!==hs){cd.style.transform=hs;cd._s=hs}
 if(!down&&q.kind!=="stop"){const g=`translate(${(pos.x-sx).toFixed(0)}px,${(pos.y-sy).toFixed(0)}px)`;if(grab._g!==g){grab.style.transform=g;grab._g=g}const gd=phase==="wait"||phase==="draw"?"":"none";if(grab._d!==gd){grab.style.display=gd;grab._d=gd}}
 // the point itself
 const land=clamp((u-F)/.7,0,1),br=.5+.5*Math.sin(T*2.1),at=u>F&&phase!=="done";
 pt.style.transform=`translate(${pos.x.toFixed(2)}px,${pos.y.toFixed(2)}px)`;core.style.transform=`scale(${(pos.r/10).toFixed(3)})`;
 halo.style.transform=`scale(${(pos.r/10*(at?1.75+br*.55+(land<1?Math.sin(land*Math.PI)*2.2:0):1.2+.5*br)).toFixed(3)})`;halo.style.opacity=(at?.24-br*.07:.12*br).toFixed(3);
 for(let i=ln;i<lc.length;i++)if(lc[i].o!=="0"){lc[i].n.style.opacity=0;lc[i].o="0"}
}

/* ---------- guessing ---------- */
let down=false,li=0,ask=null;
function put(cxp,cyp,first){const b=stage.getBoundingClientRect(),x=cxp-b.left,y=clamp(cyp-b.top,T0-16,B0);
 if(q.kind==="dots"){const c=(x-dot.x0)/dot.p,i=Math.floor(c),r=clamp(Math.floor((y-dot.y0)/dot.p)+1,1,dot.rows);cnt=clamp(c<0?0:i>=dot.cols?100:i*dot.rows+r,0,100);pad.setAttribute("aria-valuenow",cnt);pad.setAttribute("aria-valuetext",cnt+" in 100");return}
 const k=clamp((B0-y)/(B0-T0),0,1.05);let i=clamp(Math.round((x-tipX)/(R-tipX)*(NB-1)),0,NB-1);if(x>R-10)i=NB-1;
 if(gn===0){guess[0]=nrm(q.pts[q.tip][1]);gn=1;li=0}
 if(i>=gn){const a=gn-1,v=guess[a];for(let j=a+1;j<=i;j++)guess[j]=lerp(v,k,(j-a)/(i-a))}else if(i>0)guess[i]=k;
 gn=Math.max(1,i+1);pad.setAttribute("aria-valuenow",Math.round(gn/NB*100))}
let sawT=0;function notice(){if(phase!=="draw"||!q.see)return;const n=performance.now();if(n-sawT<420)return;if(q.kind==="draw"&&gn<10)return;sawT=n;const a=q.kind==="dots"?q.see(cnt):q.see(inv(guess[gn-1]),Array.from(guess.subarray(0,gn),inv));say(`<b>${a}</b> ${q.kind==="dots"?"Let go when you are sure.":gn<NB?"Go on, to the right edge.":""}`)}
function begin(){if(phase==="rev"||phase==="done")return false;if(phase==="wait"){phase="draw";u=Math.max(u,F+1);if(u>DUR-1)u=DUR-1.2;chips();if(q.kind==="dots")cnt=Math.round(hunt())}return true}
function take(e,el,x,y){if(!begin())return;down=true;pad.classList.add("down");try{el.setPointerCapture(e.pointerId)}catch(_){}put(x,y);kick()}
function press(e){if(q.kind==="stop"||e.button>0||phase==="rev"||phase==="done")return;
 if(e.pointerType==="touch"&&e.currentTarget===pad){ask={x:e.clientX,y:e.clientY};return}take(e,e.currentTarget,e.clientX,e.clientY);e.preventDefault()}
function drag(e){if(ask&&!down){const dx=Math.abs(e.clientX-ask.x),dy=Math.abs(e.clientY-ask.y);if(dy>10&&dy>=dx){ask=null;return}if(dx<8)return;const a=ask;ask=null;take(e,pad,a.x,a.y)}
 if(!down||phase!=="draw")return;const ev=e.getCoalescedEvents?e.getCoalescedEvents():[];if(ev.length)for(const v of ev)put(v.clientX,v.clientY);else put(e.clientX,e.clientY);if(q.kind==="draw"&&gn===NB)up();else notice()}
function up(){ask=null;if(!down)return;down=false;pad.classList.remove("down");if(phase==="draw"&&(q.kind==="dots"||gn===NB))reveal(true)}
function lost(){ask=null;down=false;pad.classList.remove("down")}
for(const el of[pad,grab]){el.addEventListener("pointerdown",press);el.addEventListener("pointermove",drag);el.addEventListener("pointerup",up);el.addEventListener("pointercancel",lost)}
pad.addEventListener("keydown",(e)=>{const k=e.key;if(!/^(Arrow|Enter)/.test(k)||q.kind==="stop"||!begin())return;e.preventDefault();kick();
 if(k==="Enter"){if(q.kind==="dots"||gn===NB)reveal(true);else $("show").click();return}
 if(q.kind==="dots"){cnt=clamp((cnt||50)+(k==="ArrowRight"||k==="ArrowUp"?1:-1),0,100);pad.setAttribute("aria-valuenow",cnt);pad.setAttribute("aria-valuetext",cnt+" in 100");return}
 if(!gn){guess[0]=nrm(q.pts[q.tip][1]);gn=1}const v=guess[gn-1];if(k==="ArrowRight"){for(let j=0;j<12&&gn<NB;j++)guess[gn++]=v}else if(k==="ArrowLeft")gn=Math.max(1,gn-12);
 else{const d=k==="ArrowUp"?.05:-.05,n=Math.min(12,gn-1);for(let j=0;j<n;j++)guess[gn-1-j]=clamp(guess[gn-1-j]+d*(1-j/n),0,1);if(!n)return}
 pad.setAttribute("aria-valuenow",Math.round(gn/NB*100))});
$("show").addEventListener("click",()=>{u=Math.max(u,F+1);if(q.kind==="draw"&&gn>1&&gn<NB){const v=guess[gn-1];while(gn<NB)guess[gn++]=v}if(phase==="draw")reveal(true);else{gn=0;cnt=Math.round(q.kind==="dots"?hunt():0);reveal(false)}kick()});
const go=(d)=>{first=false;setQ(qi+d);u=RM||held?F+3:0;kick()};$("next").onclick=()=>go(1);$("prev").onclick=()=>go(-1);
$("hold").onclick=()=>{held=!held;$("hold").setAttribute("aria-label",held?"Play":"Pause");$("holdp").setAttribute("d",held?"M5.5 3.5 12 8l-6.5 4.5Z":"M5.5 3.5v9M10.5 3.5v9");kick()};
hero.addEventListener("pointermove",(e)=>{if(e.pointerType!=="mouse")return;const b=stage.getBoundingClientRect();mx=e.clientX-b.left;my0=e.clientY-b.top;over=my0>0&&my0<H});
hero.addEventListener("pointerleave",()=>{mx=my0=-1e4;over=false});

/* ---------- clock ---------- */
let raf=0,last=0;
function step(now){raf=0;if(!q)return;const dt=clamp((now-last)/1000||0,0,.05);last=now;tick(dt);if(!RM&&!held&&vis&&!document.hidden||phase==="rev"||(phase==="done"&&rv<RT()+1.5)||down)raf=requestAnimationFrame(step)}
function tick(dt){if(!held&&!RM)T+=dt;if(RM&&u<F+3)u=F+3;
 if(phase==="rev"||phase==="done"){rv+=dt;if(phase==="rev"&&rv>RT())finish()}
 else if(!held&&!RM){u+=dt;if((phase==="draw"||over||document.activeElement===pad)&&u>DUR-OUT-.05)u=DUR-OUT-.05;if(u>=DUR){first=false;setQ(qi+1);u=0}}
 draw();ghost(T)}
function kick(){if(FT===null&&!raf){last=performance.now();raf=requestAnimationFrame(step)}}

/* ---------- the filter ---------- */
const f=$("f"),idx=$("idx"),as=[...idx.querySelectorAll("a")],gh=$("ghost"),SAMPLE=["crash","options","win rate","bitcoin","leverage","Buffett"];
const nz=(s)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
D.notes.forEach(n=>{n.T=nz(n.t+" "+n.n);n.X=nz(n.x+" "+n.g.replace(/-/g," ")+" "+n.k)});
const STOP=new Set("a an and the of in on to is are was what how do does did why when i my for with who it".split(" "));
function find(s){const w=nz(s).replace(/[?.,!]/g," ").split(/\s+/).filter(Boolean),k=w.filter(x=>!STOP.has(x)||w.length===1);if(!k.length)return null;
 const o=[];D.notes.forEach((n,i)=>{let sc=0;for(const x of k){const r=new RegExp("(^|[^a-z0-9])"+x.replace(/[^\w]/g,"\\$&"));if(r.test(n.T))sc+=5;else if(r.test(n.X))sc+=2;else if(x.length>3&&n.T.includes(x))sc+=1;else return}o.push([sc,i])});return o.sort((a,b)=>b[0]-a[0]).map(x=>x[1])}
const E=(s)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");let hush=false;const left=f.closest("div").parentNode;left.addEventListener("pointerenter",()=>hush=true);left.addEventListener("pointerleave",()=>hush=false);left.addEventListener("focusin",()=>hush=true);left.addEventListener("focusout",()=>hush=false);
function list(h,k,auto){$("res").className="res"+(auto?" auto":"");$("res").innerHTML=h.slice(0,3).map(i=>{const n=D.notes[i];return`<li><a href="${n.h}"><strong>${mk(n.t,k)}</strong><span>${mk(n.x,k)}</span></a></li>`}).join("")}
list([],[],true);
function mk(s,k){const r=E(s);return k.length?r.replace(new RegExp("(^|[^A-Za-z0-9])("+k.map(x=>x.replace(/[^\w]/g,"\\$&")).join("|")+")","gi"),"$1<mark>$2</mark>"):r}
function light(h){idx.classList.toggle("f",!!h);const S=new Set(h||[]);as.forEach((a,i)=>a.classList.toggle("y",S.has(i)))}
function search(){const s=f.value.trim(),h=s?find(s):null;gh.style.display=f.value||document.activeElement===f?"none":"";
 if(!h){light(null);$("count").textContent="Type a word to search the 45 notes.";if(gw)list(find(gw),[gw],true);else list([],[],true);return}
 light(h);$("count").textContent=h.length?(h.length===1?"1 note":h.length+" notes")+(h.length>3?", the closest three first":""):"Nothing on that. Try a name, or a word like crash.";
 const k=s.split(/\s+/).filter(x=>x&&!STOP.has(x.toLowerCase()));list(h,k,false)}
f.addEventListener("input",search);f.addEventListener("focus",()=>{gl="";search()});f.addEventListener("blur",search);
let gl=null,gw="";
function ghost(t){if(document.activeElement===f||f.value||hush)return;const per=5.2,i=Math.floor(t/per)%SAMPLE.length,k=t%per,w=SAMPLE[i],n=RM?w.length:k<4.4?clamp(Math.floor((k-.3)/.11),0,w.length):Math.max(0,w.length-Math.floor((k-4.4)/.05)),s=w.slice(0,n);
 if(s===gl)return;gl=s;gh.textContent=s;const full=n===w.length;if(full&&gw!==w){gw=w;const h=find(w);light(h);list(h,w.split(" "),true)}else if(!full&&gw){gw="";light(null)}}
f.addEventListener("keydown",(e)=>{if(e.key==="Enter"){const a=$("res").querySelector("a");if(a&&f.value)location.href=a.href}if(e.key==="Escape"){f.value="";search()}});

/* ---------- start ---------- */
function start(){
 measureGlyph();
 if(FT!==null){T=FT;let i=Math.floor(FT/DUR),l=FT%DUR;if(P.has("q")){i=+P.get("q")-1;l=FT}setQ(i);u=l;const a=P.get("act");
  if(a){u=F+3;phase="draw";own=true;const n=a==="guess"?Math.round(NB*.62):NB;if(q.kind==="dots")cnt=72;else if(q.demo){for(let j=0;j<n;j++)guess[j]=nrm(q.demo(j/(NB-1)));guess[0]=nrm(q.pts[q.tip][1]);gn=n}down=a==="guess";chips();sawT=-1e4;if(a==="guess")notice();if(a!=="guess"){phase="rev";rv=a==="rev"?1.3:9;if(a!=="rev")finish()}}
  layout();draw();gw="";ghost(T);return}
 setQ(0);if(RM){T=8;u=F+3}else{first=true;u=Tw}layout();draw();kick()}
const ro=()=>{layout();if(q)pad.style.left=q.kind==="draw"?Math.max(0,tipX-34)+"px":"0";draw()};
if("ResizeObserver"in window)new ResizeObserver(()=>{if(q&&Math.abs(stage.clientHeight-H)>1)ro()}).observe(stage);
let begun=false;const go0=()=>{if(begun)return;begun=true;start();addEventListener("resize",ro);
 if(document.fonts)document.fonts.ready.then(()=>{measureGlyph();ro()})};
const fr=document.fonts?Promise.all([document.fonts.load("400 60px 'Hedvig Letters Serif'"),document.fonts.load("400 20px 'Hedvig Letters Sans'")]).catch(()=>{}):Promise.resolve();
Promise.race([fr,new Promise(r=>setTimeout(r,1200))]).then(go0);
new IntersectionObserver(es=>{vis=true;const h=es[es.length-1].isIntersecting;heroOn=h;kick()},{threshold:0}).observe(hero);let heroOn=true;
document.addEventListener("visibilitychange",()=>{if(!document.hidden)kick()});
})();
