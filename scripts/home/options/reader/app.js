(function(){
"use strict";
var $=function(i){return document.getElementById(i)},qs=new URLSearchParams(location.search);
var hero=$("hero"),cv=$("tape"),g=cv.getContext("2d"),go=$("go"),ring=go.querySelector("i"),stage=$("stage"),keyEl=$("key"),keyBox=keyEl.parentNode,KEY=keyEl.textContent;
var lis=[].slice.call($("seen").children),TAU=Math.PI*2;
var N=MONTHS.length/2,val=new Float32Array(N);
for(var i=0;i<N;i++)val[i]=parseInt(MONTHS.substr(i*2,2),36)/1000;
var LEAD=16,L=N+LEAD;                                  // blank leader between two runs of the tape
function mi(s){return (+s.slice(0,4)-1927)*12+(+s.slice(5,7))-12}
var clamp=function(x,a,b){return x<a?a:x>b?b:x},smooth=function(x){x=clamp(x,0,1);return x*x*x*(x*(x*6-15)+10)};

/* a run: gentle start, one steady pace, gentle stop */
function glide(p){var a=.24,k=1/(1-a),e=function(x){return a*k*(x*x*x-x*x*x*x/2)};return p<=0?0:p>=1?1:p<a?e(p/a):p>1-a?1-e((1-p)/a):k*(p-a/2)}
/* ---------- the score: when the tape runs, when it stops */
var CREEP=.22,HOLD=9,M=[],T0=0;
lis.forEach(function(li,k){M.push({li:li,m:mi(li.dataset.at),a:mi(li.dataset.a),b:mi(li.dataset.b)})});
M.forEach(function(m,k){var p=M[(k+M.length-1)%M.length].m-(k?0:L),d=m.m-p;m.from=p;m.D=Math.max(4.8,1.6+d*.036);m.t0=T0;T0+=m.D+HOLD});
var START=M[0].D-2.3,ch=CREEP*HOLD/2;
function at(T,o){var c=Math.floor(T/T0),x=T-c*T0,k=0;while(k<M.length-1&&x>=M[k+1].t0)k++;
  var m=M[k],y=x-m.t0;o.k=k;o.y=y;
  if(y<m.D){var A=m.from+ch,B=m.m-ch,s=CREEP*m.D/(B-A),p=y/m.D;o.O=A+(B-A)*(s*p+(1-s)*glide(p));o.h=-1}
  else{o.h=y-m.D;o.O=m.m-ch+CREEP*o.h}
  o.O+=c*L;return o}
var S={},S2={};
function offset(T){return at(T,S2).O}
function timeFor(O,T){var a=T-T0,b=T+T0;for(var i=0;i<44;i++){var c=(a+b)/2;if(offset(c)<O)a=c;else b=c}return (a+b)/2}

/* ---------- geometry: a straight strip that eases (clothoid) into a logarithmic spiral round the eye */
var W,H,DPR,R0,cx,cy,YL,DY,YE,mob,U0,NU,PX,PY,NX,NY,SC,Q=8,SP,BH,BW,ex=[],exN,nIn,col={},rGo,rSeen,gateX,gateY;
function spiral(q,r1,r0,dir,run,emit){                  // integrate outward from r1; past r0 the curvature fades to zero
  var b=-Math.log(q)/TAU,K=Math.sqrt(1+b*b),a=b/K,ds=.5,s0=(r0-r1)/a,Lf=r0*1.15,x=r1,y=0,f=dir*(Math.PI/2-Math.atan(b)),s=0,n=0;
  var end=s0+Lf+run;
  while(s<=end){emit(x,y,f,s<s0?r1+a*s:r0,s);var k=1/(K*(r1+a*s));if(s>s0)k*=1-smooth((s-s0)/Lf);
    var fm=f+dir*k*ds/2;x+=Math.cos(fm)*ds;y+=Math.sin(fm)*ds;f+=dir*k*ds;s+=ds;n++}
  return f}
function build(){
  var hr=hero.getBoundingClientRect();W=hr.width;H=hr.height;DPR=Math.min(2,window.devicePixelRatio||1);mob=W<=820;
  cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);
  var cs=getComputedStyle(document.documentElement);["page","ink","ink2","tape","dot","spot","muted"].forEach(function(n){col[n]=cs.getPropertyValue("--"+n).trim()});
  var rel=function(e){var r=e.getBoundingClientRect();return{x:r.left-hr.left,y:r.top-hr.top,w:r.width,h:r.height}};
  rGo=rel(go);var st=rel(stage);
  if(mob){DY=18;YL=st.y+st.h-DY;R0=Math.min((YL-st.y-20)/1.93,W*.385);cx=W*.5}
  else{YL=rGo.y+rGo.h/2;DY=0;YL=rGo.y+rGo.h/2;DY=Math.min(46,W*.034);YL-=DY;R0=Math.min((YL-68)/1.93,W*.215);cx=W*.645}
  var q=.735,r1=R0*.3;SP=Math.max(2.5,R0*.0158);BH=(1-q)*R0*.68;BW=.56;
  /* tape */
  var tx=[],ty=[],tf=[],tr=[],run=Math.max(W-cx,60)+80,fe=spiral(q,r1,R0,-1,run,function(x,y,f,r){tx.push(x);ty.push(y);tf.push(f);tr.push(r)});
  var c=Math.cos(-fe),s=Math.sin(-fe),n=tx.length,i,yl=tx[n-1]*s+ty[n-1]*c;cy=YL-yl;
  var u=0,us=new Float32Array(n),gate=0,gx=R0*.48;
  for(i=1;i<n;i++){us[i]=us[i-1]+.5/(SP*Math.pow(tr[i]/R0,.6));if(!gate&&tr[i]>=R0&&(tx[i]*c-ty[i]*s)>gx&&(tx[i]*s+ty[i]*c)>R0*.8)gate=i}
  U0=us[gate];NU=Math.floor(us[n-1]*Q);PX=new Float32Array(NU);PY=new Float32Array(NU);NX=new Float32Array(NU);NY=new Float32Array(NU);SC=new Float32Array(NU);
  for(i=0,u=0;i<NU;i++){while(u<n-2&&us[u+1]*Q<i)u++;var X=tx[u],Y=ty[u],F=tf[u]-fe;PX[i]=cx+X*c-Y*s;PY[i]=cy+X*s+Y*c;NX[i]=Math.sin(F);NY[i]=-Math.cos(F);SC[i]=tr[u]/R0}
  gateX=PX[Math.round(U0*Q)];gateY=PY[Math.round(U0*Q)];
  /* the reading line: leaves the eye, opens out over the tape, straightens and runs to the button */
  YE=YL+DY;var th=function(turn,out){var b=-Math.log(.012)/TAU,K=Math.sqrt(1+b*b),r=.19*R0,f=Math.PI-turn,x,y,ds=1,k,turnAt=1.98,k1=0,s1=0,p0=f-Math.PI/2+Math.atan(b);
    x=Math.cos(p0)*r;y=Math.sin(p0)*r;
    for(var q=0;q<6000&&f<Math.PI-.0005;q++){if(out)out.push(cx+x,cy+y);
      if(f<turnAt&&!k1){r=.19*R0+q*ds*b/K;k=1/(K*r);if(f+k*ds>=turnAt)k1=k}else{s1+=ds;k=Math.min(k1+(1/(.55*R0)-k1)*smooth(s1/(.3*R0)),1/(.55*R0));k*=Math.min(1,.06+(Math.PI-f)/.5)}
      var fm=f+k*ds/2;x+=Math.cos(fm)*ds;y+=Math.sin(fm)*ds;f+=k*ds}
    return cy+y};
  var lo=2.2,hi=6.2,md;for(i=0;i<26;i++){md=(lo+hi)/2;if(th(md)<YE)lo=md;else hi=md}
  var raw=[];th(md,raw);ex=[];for(i=0;i<raw.length;i+=6)ex.push(raw[i],raw[i+1]);
  var lx=ex[ex.length-2],x,yy;nIn=Math.round(ex.length/2*.45);
  if(mob){var rail=rGo.x+16,rr=22;for(x=lx-3;x>rail+rr;x-=3)ex.push(x,YE);for(i=0;i<=14;i++){var t=i/14*Math.PI/2;ex.push(rail+rr-Math.sin(t)*rr,YE+rr-Math.cos(t)*rr)}for(yy=YE+rr+3;yy<rGo.y;yy+=3)ex.push(rail,yy);ex.push(rail,rGo.y+1)}
  else{for(x=lx-3;x>rGo.x+rGo.w;x-=3)ex.push(x,YE);ex.push(rGo.x+rGo.w-1,YE)}
  exN=ex.length/2;
  var se=$("seen");if(!mob){se.style.left=(gateX-1)+"px";se.style.top=(YL+34)+"px";var low=W<1240,kx=low?cx-R0*.8:cx+R0*.8+50;keyBox.style.left=kx+"px";keyBox.style.top=low?(YE+20)+"px":"";keyBox.style.width=((low?gateX-28:W-rGo.x)-kx)+"px";se.style.width=Math.min(390,rGo.x>0?W-rGo.x-gateX:390)+"px"}else{se.style.left=se.style.top=se.style.width=keyBox.style.left=keyBox.style.top=keyBox.style.width=""}
  rSeen=rel(lis[0].firstElementChild);
}

/* ---------- where the eye looks. Times are seconds after the tape has stopped. */
var ptr={x:0,y:0,sx:0,sy:0,t:-99,on:0},over="",G=[0,0];
var SCORE=[[0,"gate"],[.75,"t",.05,.42],[1.05,"t",.38,.42],[1.32,"t",.72,.45],[1.66,"t",.06,.62],[1.94,"t",.42,.62],[2.24,"t",.7,.66],[2.75,"gate"],[3.35,"me"],[4.15,"go"],[6.55,"me"],[7.5,"go"],[8.35,"gate"]];
function look(name,a,b,o){var x,y;
  if(name==="gate"){x=gateX+(a||0);y=gateY-BH*.5}
  else if(name==="t"){x=rSeen.x+rSeen.w*a;y=rSeen.y+rSeen.h*b}
  else if(name==="go"){x=rGo.x+rGo.w*.75;y=rGo.y+rGo.h*.4}
  else if(ptr.on>.01){x=ptr.sx;y=ptr.sy}else{o[0]=0;o[1]=0;return o}
  var dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1,m=(1-Math.exp(-d/(R0*.62)))/d;if(name==="me")m*=ptr.on;o[0]=dx*m;o[1]=dy*m;return o}
var A=[0,0],B=[0,0];
function hash(n){var x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)}
function mix(o,k){k=1-Math.exp(-k/.034);o[0]=A[0]+(B[0]-A[0])*k;o[1]=A[1]+(B[1]-A[1])*k;return o}
function gaze(st,T){
  if(over==="go")return look("go",0,0,G);
  if(over==="tape")return look("me",0,0,G);
  if(st.h>=0){var i=SCORE.length-1;while(i&&SCORE[i][0]>st.h)i--;var c=SCORE[i],p=SCORE[Math.max(0,i-1)];look(p[1],p[2],p[3],A);look(c[1],c[2],c[3],B);return mix(G,st.h-c[0])}
  /* the tape is running: follow a stretch of it, snap back, follow the next one */
  var D=M[st.k].D,y=st.y;if(ptr.on>.5&&y>.5&&y<D-1.5){look("me",0,0,B);return G[0]=B[0],G[1]=B[1],G}
  if(y>.7&&y<1.9)return look("go",0,0,B),look("gate",0,0,A),mix(G,y-.7);
  if(y>=1.9&&y<2.0)return look("go",0,0,A),look("gate",R0*.5,0,B),mix(G,y-1.9);
  var P=.62,n=Math.floor(y/P),f=(y-n*P)/P,e=1-smooth((y-D+1.4)/1.4),amp=R0*(.55+.3*hash(n))*e;
  look("gate",amp*(.8-1.5*(n?f>0?1:0:1)),0,A);look("gate",amp*(.8-1.5*f),0,B);return mix(G,f*P)}
function blink(st,T){var y=st.h>=0?st.h:-1,b=0;
  [3.62,6.42].forEach(function(t){var d=(y-t)/.085;b=Math.max(b,Math.exp(-d*d))});
  if(st.h<0){var d=(st.y-.62)/.085;b=Math.max(b,Math.exp(-d*d))}return b}

/* ---------- drawing */
var hot=-1;
function strokeEx(a,b,w,c){a=Math.max(0,Math.floor(a));b=Math.min(exN-1,Math.ceil(b));if(b<=a)return;g.beginPath();g.moveTo(ex[a*2],ex[a*2+1]);for(var i=a+1;i<=b;i++)g.lineTo(ex[i*2],ex[i*2+1]);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function draw(T,age){
  var st=at(T,S),O=st.O,v=Math.abs(offset(T+.01)-offset(T-.01))/.02*SP/60*(drag?0:frozen!==null||still?1:rate),i,u,j,m,x,y,h,s;
  g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);
  /* the edge of the tape */
  g.beginPath();g.moveTo(PX[0],PY[0]);for(i=4;i<NU;i+=4)g.lineTo(PX[i],PY[i]);g.lineTo(PX[NU-1],PY[NU-1]);g.lineWidth=mob?1:1.4;g.strokeStyle=col.tape;g.lineCap="butt";g.lineJoin="round";g.stroke();
  /* one bar a month; while the tape runs the bars turn a lighter grey */
  var blur=smooth((v-.3)/1.5),w=BW-.08*blur,first=Math.ceil(O-U0),last=Math.floor(O+NU/Q-U0-.2),mo=M[st.k],lit=st.h>=0?smooth((st.h+.05)/.45)*(1-smooth((st.h-HOLD+.5)/.5)):0;
  var BIN=6,taper=70;
  for(var b=0;b<BIN;b++){
    g.beginPath();var any=0,wid=0;
    for(i=first;i<=last;i++){u=i-O+U0;j=(u*Q)|0;if(j<0||j>=NU)continue;s=SC[j];if(Math.min(BIN-1,((s-.3)/.7*BIN)|0)!==b)continue;
      m=i%L;if(m<0)m+=L;if(m>=N)continue;if(lit>0&&m>=mo.a&&m<=mo.b)continue;
      h=BH*s*val[m]*(u<taper?smooth(u/taper):1);x=PX[j];y=PY[j];var fr=u*Q-j;if(j<NU-1){x+=(PX[j+1]-x)*fr;y+=(PY[j+1]-y)*fr}
      g.moveTo(x,y);g.lineTo(x+NX[j]*h,y+NY[j]*h);any=1}
    if(any){s=.3+.7*(b+.5)/BIN;g.lineWidth=SP*Math.pow(s,.6)*w;g.strokeStyle=col.tape;g.globalAlpha=1-.42*blur;g.stroke();g.globalAlpha=1}
  }
  /* decades: always upright, on the outer turn */
  var fs=mob?11.5:13.5;g.fillStyle=col.ink2;g.font="600 "+fs+"px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";g.textAlign="center";g.textBaseline="middle";
  for(i=first;i<=last;i++){m=i%L;if(m<0)m+=L;if(m>=N||(m-25)%120)continue;u=i-O+U0;j=(u*Q)|0;if(j<0||j>=NU||SC[j]<.8)continue;
    x=PX[j];y=PY[j];var clear=y>YL-8?1-smooth((x-cx+R0*.12)/14)*(1-smooth((x-cx-R0*.27-14)/14)):1;if(mob&&y>YL-8&&x<cx)clear=0;if(clear<.01)continue;
    var d=5+Math.abs(NX[j])*fs*1.15+Math.abs(NY[j])*fs*.55;x-=NX[j]*d;y-=NY[j]*d;
    if(lit>0&&y>YL){var gap=x-gateX,mn=(fs*1.15+7)*lit;if(Math.abs(gap)<mn)x=gateX+(gap<0?-mn:mn)}
    g.globalAlpha=clamp((SC[j]-.8)/.012,0,1)*clear;g.fillText(1930+Math.round((m-25)/12),x,y)}
  g.globalAlpha=1;
  /* the bars it stopped for */
  if(lit>0){g.strokeStyle=col.dot;for(i=first;i<=last;i++){m=i%L;if(m<0)m+=L;if(m<mo.a||m>mo.b)continue;u=i-O+U0;j=(u*Q)|0;if(j<0||j>=NU)continue;s=SC[j];h=BH*s*val[m];
      g.lineWidth=SP*Math.pow(s,.6)*(w+(.86-BW)*lit);g.beginPath();g.moveTo(PX[j],PY[j]);g.lineTo(PX[j]+NX[j]*h,PY[j]+NY[j]*h);g.globalAlpha=1;g.stroke()}
    {g.beginPath();g.moveTo(gateX,YL+3);g.lineTo(gateX,YL+3+(mob?12:25)*lit);g.lineWidth=1.5;g.stroke()}}
  if(hot>=0&&hot<NU){h=BH*SC[hot];g.strokeStyle=col.dot;g.lineWidth=2;g.beginPath();g.moveTo(PX[hot]-NX[hot]*5,PY[hot]-NY[hot]*5);g.lineTo(PX[hot]+NX[hot]*(h+4),PY[hot]+NY[hot]*(h+4));g.stroke()}
  /* reading line */
  g.lineCap="round";var grow=smooth(age/1.6),lw=mob?1.8:2.4;
  strokeEx(nIn*.45,exN*grow,lw+(mob?2:3),col.page);g.lineCap='butt';for(i=0;i<24;i++)strokeEx(nIn*i/24,Math.min(nIn*(i+1)/24+.5,exN*grow),lw*(.12+.88*smooth((i+1)/24)),col.dot);g.lineCap='round';strokeEx(nIn,exN*grow,lw,col.dot);
  var pu=-1,ringv=0;if(st.h>=0){pu=(st.h-4.05)/1.35;ringv=smooth((st.h-5.25)/.25)*(1-smooth((st.h-5.6)/1.3))}
  if(over==="go"){ringv=1}
  if(pu>0&&pu<1.15){var hd=smooth(pu/1.15*.5+.0)*2*exN*1.12,len=exN*.10;for(i=0;i<5;i++)strokeEx(hd-len*(1-i*.17),hd-len*i*.1,lw+1.1*(i+1)*(mob?.7:1),col.dot)}
  ring.style.setProperty("opacity",ringv.toFixed(3));
  /* the eye */
  gaze(st,T);var gm=Math.hypot(G[0],G[1]),keen=st.h>=0?smooth(st.h/.4)*(1-smooth((st.h-3)/1.2)):0;if(over)keen=1;
  var R=R0*.118*(1+.022*Math.sin(T*1.55))*(1+.13*keen),off=R0*.088,open=1-.93*blink(st,T);open*=smooth(age/.5)*.94+.06;
  var px=cx+G[0]*off+Math.sin(T*2.3)*.4,py=cy+G[1]*off+Math.sin(T*1.7+1)*.4;
  g.save();g.translate(px,py);g.scale(1,open);var an=Math.atan2(G[1],G[0]);g.rotate(an);g.scale(1-.1*gm*gm,1);
  g.beginPath();g.arc(0,0,R,0,TAU);g.fillStyle=col.dot;g.fill();
  g.beginPath();g.arc(gm*R*.46,0,R*.29*(1+.2*keen),0,TAU);g.fillStyle=col.spot;g.fill();g.restore();
  /* the words beside it */
  var show=st.h>=0?smooth((st.h-.35)/.5)*(1-smooth((st.h-HOLD+.55)/.5)):0;
  for(i=0;i<lis.length;i++){var on=i===st.k&&show>.001;if(lis[i]._on!==on){lis[i]._on=on;lis[i].classList.toggle("on",on)}if(on){lis[i].style.opacity=show.toFixed(3);lis[i].style.transform="translateY("+((1-show)*(st.h<4?8:-4)).toFixed(2)+"px)"}}
}

/* ---------- clock */
var frozen=qs.has("t")?parseFloat(qs.get("t"))||0:null,still=matchMedia("(prefers-reduced-motion: reduce)").matches,T=START,age=0,last=0,raf=0,vis=true,user=false,rate=1,fling=0,drag=null,hold=false;
function frame(now){raf=0;var dt=Math.min(.05,(now-last)/1000||0);last=now;
  age+=dt;var want=user||hold?0:over==="tape"?.12:1;rate+=(want-rate)*(1-Math.exp(-dt*6));
  if(drag){}else if(Math.abs(fling)>.4){T=timeFor(offset(T)+fling*dt,T);fling*=Math.exp(-dt*3.2)}else T+=dt*rate;
  var idle=now/1000-ptr.t>4&&!over;ptr.on+=((idle?0:1)-ptr.on)*(1-Math.exp(-dt*7));var k=1-Math.exp(-dt*14);ptr.sx+=(ptr.x-ptr.sx)*k;ptr.sy+=(ptr.y-ptr.sy)*k;
  draw(T,age);kick()}
function kick(){if(!raf&&vis&&!document.hidden&&frozen===null&&!still)raf=requestAnimationFrame(frame)}
function wake(){last=performance.now();kick()}
function render(){build();if(frozen!==null)draw(START+frozen,frozen);else if(still){T=START+2.3+5.4;draw(T,9)}else draw(T,age)}
if(frozen!==null||still)document.querySelector(".key button").style.display="none";
render();wake();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(render);
var rz;addEventListener("resize",function(){if(frozen!==null||still)return render();clearTimeout(rz);rz=setTimeout(render,80)});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",render);
document.addEventListener("visibilitychange",wake);
if("IntersectionObserver" in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;wake()}).observe(hero);
$("pause").addEventListener("click",function(){user=!user;document.documentElement.classList.toggle("paused",user);this.setAttribute("aria-label",user?"Play the tape":"Pause the tape")});

/* ---------- pointer: it looks at you; the tape can be read bar by bar and pulled by hand */
var MN=["January","February","March","April","May","June","July","August","September","October","November","December"];
function pick(x,y){var best=1e9,bj=-1,d;for(var j=0;j<NU;j+=4){var h=BH*SC[j]*.5,X=PX[j]+NX[j]*h-x,Y=PY[j]+NY[j]*h-y;d=X*X+Y*Y;if(d<best){best=d;bj=j}}return bj>=0&&best<Math.pow(BH*SC[bj]*.62+4,2)?bj:-1}
function read(j){hot=j;if(j<0){if(keyEl._r){keyEl.textContent=KEY;keyEl._r=0}return}
  var i=Math.round(j/Q-U0+offset(T)),m=((i%L)+L)%L;keyEl._r=1;if(m>=N){keyEl.textContent="Blank leader. The tape starts again in 1927.";return}
  var a=m+11,p=Math.round((1-val[m])*100);keyEl.textContent=MN[a%12]+" "+(1927+Math.floor(a/12))+": "+(p<1?"at or within 1% of a record.":p+"% below the record.")}
hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();ptr.x=e.clientX-r.left;ptr.y=e.clientY-r.top;if(ptr.on<.02){ptr.sx=ptr.x;ptr.sy=ptr.y}ptr.t=performance.now()/1000;
  if(drag){var dx=e.clientX-drag.x;drag.x=e.clientX;var n=performance.now(),d=-dx/SP;T=timeFor(offset(T)+d,T);drag.v=.7*drag.v+.3*d/Math.max(.008,(n-drag.n)/1000);drag.n=n;read(-1);return}
  if(e.target===cv&&frozen===null&&!still){var j=pick(ptr.x,ptr.y);over=j>=0?"tape":over==="go"?"go":"";cv.style.cursor=j>=0?"grab":"";read(j)}else if(over==="tape"){over="";read(-1)}});
hero.addEventListener("pointerleave",function(){if(over==="tape")over="";read(-1)});
cv.addEventListener("pointerdown",function(e){var r=hero.getBoundingClientRect(),j=pick(e.clientX-r.left,e.clientY-r.top);if(j<0||still||frozen!==null)return;drag={x:e.clientX,n:performance.now(),v:0};fling=0;over="tape";cv.setPointerCapture(e.pointerId);cv.style.cursor="grabbing"});
["pointerup","pointercancel"].forEach(function(n){cv.addEventListener(n,function(e){if(!drag)return;fling=performance.now()-drag.n<80?clamp(drag.v,-420,420):0;drag=null;cv.style.cursor="";if(e.pointerType!=="mouse"){over="";read(-1)}})});
["pointerenter","focus"].forEach(function(n){go.addEventListener(n,function(){over="go"})});["pointerleave","blur"].forEach(function(n){go.addEventListener(n,function(){over=""})});
lis.forEach(function(li){var a=li.firstElementChild;["pointerenter","focus"].forEach(function(n){a.addEventListener(n,function(){hold=true})});["pointerleave","blur"].forEach(function(n){a.addEventListener(n,function(){hold=false})})});

/* ---------- the small mark beside the questions looks at the one you are on */
var mini=$("mini"),side=mini.ownerSVGElement;mini.style.transition="transform .22s cubic-bezier(.2,.9,.3,1)";mini.style.transform="translate(1.6px,-.4px)";
function mlook(x,y){var r=side.getBoundingClientRect(),dx=x-r.left-r.width*.53,dy=y-r.top-r.height*.5,d=Math.hypot(dx,dy)||1,m=2.4*(1-Math.exp(-d/160))/d;mini.style.transform="translate("+(dx*m).toFixed(2)+"px,"+(dy*m).toFixed(2)+"px)"}
if(!still){$("ask").addEventListener("pointermove",function(e){mlook(e.clientX,e.clientY)});$("ask").addEventListener("focusin",function(e){var r=e.target.getBoundingClientRect();mlook(r.left,r.top+r.height/2)})}
})();
