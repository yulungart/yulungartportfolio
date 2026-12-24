const $=i=>document.getElementById(i),cv=$('c'),cx=cv.getContext('2d'),TAU=Math.PI*2;
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},ease=(v,to,k,dt)=>v+(to-v)*(1-Math.exp(-k*dt));
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,t)=>{const p=hx(a),q=hx(b);return'#'+p.map((v,i)=>Math.round(lerp(v,q[i],t)).toString(16).padStart(2,'0')).join('')},rg=(h,a)=>{const p=hx(h);return`rgba(${p[0]},${p[1]},${p[2]},${a})`};
const FOG='#EEF4F0',AQ='#BFE3D5',JD='#3FA77C',NV='#24406B',CU='#C9804F',SUN='#F6DFA4',BODY=mix(CU,SUN,.38),LEG=mix(NV,JD,.25);
let W,H,VW,VH,vs,dpr,camX=0,camY=0,T=0,B=0,fade=1,fadeTo=1,fadeK=.7,ch=-1,C=null,chunks={},tiles={};
const IM={},P={x:0,y:0,v:0,dir:1,ph:0,leaf:1,pop:0,stone:0,cloak:0,arm:0,wave:0,target:null,sit:0,lie:0,vis:1,min:0,max:1e9,sp:155};
const inp={down:false,t:0,hold:0,x:0,y:0,key:0,taps:0,idle:0};
// ---- kayıt: iki oyun arasında yaşayan tek şey
const mem={rec:null,nrec:null,done:0,ch:0,open:0,g:{},s:{},w:{},yl:{},tas:{},film:0};
try{Object.assign(mem,JSON.parse(localStorage.getItem('bbg')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('bbg',JSON.stringify(mem))}catch(e){}};
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;vs=Math.min(H/720,W/560);VW=W/vs;VH=H/vs;chunks={};tiles={}}
addEventListener('resize',size);size();
{const g=document.createElement('canvas');g.width=g.height=180;const q=g.getContext('2d'),d=q.createImageData(180,180);for(let i=0;i<d.data.length;i+=4){const v=128+(Math.random()-.5)*120;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=130}q.putImageData(d,0,0);$('grain').style.backgroundImage=`url(${g.toDataURL()})`;$('grain').style.backgroundSize='130px'}
// ---- yazılar
const txt={};function put(id,s,d){const e=$(id);clearTimeout(txt[id]);if(!s){e.classList.remove('on');return}e.textContent=s;e.classList.add('on');txt[id]=d}
const say=(s,d=5)=>put('say',s,d),mid=(s,d=4)=>put('mid',s,d);let hintS='';const setHint=(s,p)=>{const k=s+(p||'');if(k===hintS)return;hintS=k;put('hint',s,1e9);if(s&&p){const d=document.createElement('i');for(let i=0;i<p[1];i++){const b=document.createElement('b');if(i<p[0])b.className='f';d.append(b)}$('hint').append(d)}};
const hint=s=>{if(!(C&&C.guide))setHint(s)};
// ---- yönerge ve tek düğme: her bölümün guide() işlevi o an ne yapılabileceğini söyler
let gKey='',actL=null,altL=null,altF=null;
function guideUp(){const o=(C&&C.guide&&!C.fin&&C.age>(C.quick?.6:ch>8?4.2:2.8)&&(V.on?V.guide():C.guide()))||{};const top=(txt.say>0&&txt.say<1e8)||(txt.mid>0&&txt.mid<1e8);setHint(top?'':o.t||(inp.idle>7&&!(inp.hold>0)?o.f||'':''),o.p);const k=(o.a||'')+'|'+(o.k||'');if(k!==gKey){gKey=k;inp.latch=0;inp.btn=0;if(!inp.down)inp.hold=0}
 if(o.a!==actL){actL=o.a;if(o.a)$('act').textContent=o.a;$('act').classList.toggle('s',!!o.a)}if(o.b!==altL){altL=o.b;if(o.b)$('alt').textContent=o.b;$('alt').classList.toggle('s',!!o.b);$('acts').classList.toggle('iki',!!o.b)}$('hint').classList.toggle('dus',!o.a);altF=o.bf;const e=$('act').classList;e.toggle('hot',!!o.hot&&!(inp.hold>0));e.toggle('go',!!o.a&&inp.hold>0)}
function alt(){Snd.init();inp.idle=0;if(!altF||!altL)return;const f=altF;altF=null;P.target=null;inp.latch=0;inp.hold=0;f()}
function act(){Snd.init();inp.idle=0;if(C&&C.press&&C.press())return;if(!actL&&ch>=0)return;P.target=null;inp.btn=1;inp.latch=1;inp.hold=Math.max(inp.hold,.01)}
// ---- zaman çizelgesi
let q=[];const after=(t,f)=>q.push({t,f});
// ---- giriş
const wx=x=>x/vs+camX,wy=y=>y/vs+camY;
function press(x,y){Snd.init();inp.latch=0;inp.hold=0;inp.down=true;inp.t=0;inp.x=x;inp.y=y;inp.idle=0;inp.used=C&&C.press&&C.press()}
function release(){if(!inp.down)return;inp.down=false;if(inp.used){inp.hold=0;return}if(inp.t<.28){inp.taps++;if(C&&C.tap)C.tap(wx(inp.x),wy(inp.y));else if(P.vis)P.target=wx(inp.x);inp.hold=0}else inp.latch=1}
cv.addEventListener('pointerdown',e=>{e.preventDefault();cv.focus({preventScroll:true});press(e.clientX,e.clientY)});
addEventListener('pointermove',e=>{inp.x=e.clientX;inp.y=e.clientY});addEventListener('pointerup',()=>{Snd.init();release()});addEventListener('pointercancel',()=>{if(inp.down&&inp.t>.28)inp.latch=1;inp.down=false});addEventListener('blur',()=>{inp.down=false});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.target.tagName=='BUTTON')return;if(e.code=='Space'){e.preventDefault();if(!e.repeat)act()}const k={ArrowRight:1,ArrowLeft:-1}[e.key];const ky={ArrowDown:1,ArrowUp:-1}[e.key];if(e.key=='Enter'&&!e.repeat)alt();if(ky){inp.ky=ky;inp.idle=0;e.preventDefault()}if(k){inp.key=k;inp.latch=0;inp.hold=0;inp.idle=0;e.preventDefault()}});
addEventListener('keyup',e=>{if(e.key.startsWith('Arrow'))inp.key=inp.ky=0});
document.addEventListener('visibilitychange',()=>{Snd.pause(document.hidden);inp.down=false;inp.latch=0;inp.hold=0});
// ---- çizim yardımcıları
function im(n,x,y,s=1,o={}){const i=IM[n],m=META[n];if(!i)return;const a=o.a==null?1:o.a;if(a<=0)return;cx.save();cx.globalAlpha*=a;cx.translate(x,y);if(o.r)cx.rotate(o.r);cx.scale(s*(o.f||1),s*(o.sy||1));cx.drawImage(i,-m[2],-m[3],m[0],m[1]);cx.restore()}
function line(p,w,c){cx.strokeStyle=c;cx.lineWidth=w;cx.lineCap=cx.lineJoin='round';cx.beginPath();cx.moveTo(p[0],p[1]);p.length==6?cx.quadraticCurveTo(p[2],p[3],p[4],p[5]):cx.lineTo(p[2],p[3]);cx.stroke()}
function dot(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill()}
function glow(x,y,r,c,a){if(a<=0)return;const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rg(c,a));g.addColorStop(.45,rg(c,a*.45));g.addColorStop(1,rg(c,0));cx.fillStyle=g;cx.fillRect(x-r,y-r,r*2,r*2)}
function sky(a,b){const g=cx.createLinearGradient(0,camY,0,camY+VH*.8);g.addColorStop(0,a);g.addColorStop(1,b);cx.fillStyle=g;cx.fillRect(camX,camY,VW,VH)}
function band(y,h,c,a){const g=cx.createLinearGradient(0,y-h,0,y+h);g.addColorStop(0,rg(c,0));g.addColorStop(.5,rg(c,a));g.addColorStop(1,rg(c,0));cx.fillStyle=g;cx.fillRect(camX,y-h,VW,h*2)}
function stip(g,x0,w,fy,n,k,d0=17){for(let i=0;i<n;i++){const x=Math.random()*w,d=-Math.log(Math.random()+1e-6)*d0,y=fy(x0+x)+d+1;g.fillStyle=`rgba(255,255,255,${.25+Math.random()*.4})`;g.fillRect(x,y,1.25,1.25)}for(let i=0;i<n*.5;i++){const x=Math.random()*w,d=60+Math.random()*420;g.fillStyle=`rgba(20,60,70,${.10*d/480})`;g.fillRect(x,fy(x0+x)+d,1.4,1.4)}}
function hillTile(key,fy,c,c2,top,h=940){const k=Math.min(dpr*vs,1.6),w=2048,t=document.createElement('canvas');t.width=w*k;t.height=h*k;const g=t.getContext('2d');g.scale(k,k);g.translate(0,-top);g.beginPath();g.moveTo(0,top+h);for(let x=0;x<=w+6;x+=6)g.lineTo(x,fy(x));g.lineTo(w,top+h);g.closePath();const l=g.createLinearGradient(0,top,0,top+h*.8);l.addColorStop(0,c);l.addColorStop(.7,c2);g.fillStyle=l;g.fill();stip(g,0,w,fy,9000,k);return tiles[key]={t,top,h}}
const wave=(b,a,n,p)=>x=>b+a*Math.sin(x/2048*TAU*n+p)+a*.45*Math.sin(x/2048*TAU*(n*2+1)+p*2.3);
function layer(i,L,dy=0){const t=tiles[ch+'_'+i]||hillTile(ch+'_'+i,L.f,L.c,L.c2,L.f.top||150),ox=camX*(1-L.p);cx.save();cx.translate(0,dy);for(let k=Math.floor((camX-ox)/2048);k*2048+ox<camX+VW;k++)cx.drawImage(t.t,k*2048+ox,t.top,2049,t.h);cx.restore()}
// ---- zemin bir ejderhanın sırtı: B ile birlikte kabarır, üstünden yavaş bir dalga geçer
let BR=1;const br=x=>BR*((.5-B)*15+9*Math.sin(x*.0032-T*.63)),sw=f=>{const g=x=>f(x)+br(x);g.b=f;return g};
function pullar(g,x0,w,fy,a){g.lineWidth=1.8;for(let r=0;r<9;r++){const d=46+r*30,sz=58+r*5;g.strokeStyle=`rgba(255,255,255,${a*(1-r/10)})`;for(let k=Math.floor(x0/sz)-1;k*sz<x0+w+sz;k++){const x=k*sz+(r%2)*sz/2;g.beginPath();g.arc(x-x0,fy(x)+d,sz*.5,.3,2.84);g.stroke()}}}
function ground(gy,c,c2,o={}){gy=gy.b||gy;const cw=768,h=940,top=280,k=Math.min(dpr*vs,1.7);for(let n=Math.floor(camX/cw);n*cw<camX+VW;n++){const key=ch+'g'+n;let t=chunks[key];if(!t){t=document.createElement('canvas');t.width=Math.ceil(cw*k);t.height=h*k;const g=t.getContext('2d');g.scale(k,k);g.translate(0,-top);const fy=x=>Math.min(gy(x),1e4);g.beginPath();g.moveTo(-2,top+h);for(let x=-4;x<=cw+4;x+=3)g.lineTo(x,fy(n*cw+x));g.lineTo(cw+4,top+h);g.closePath();const l=g.createLinearGradient(0,500,0,1000);l.addColorStop(0,c);l.addColorStop(1,c2);g.fillStyle=l;g.fill();g.save();g.clip();stip(g,n*cw,cw,fy,5200,k);if(!o.duz)pullar(g,n*cw,cw,x=>Math.min(gy(x),1e4),.2);g.restore();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2.4;g.beginPath();for(let x=-4;x<=cw+4;x+=4)g.lineTo(x,fy(n*cw+x)+1);g.stroke();const ks=Object.keys(chunks);if(ks.length>9)delete chunks[ks[0]];chunks[key]=t}for(let i=0;i<12;i++){const x=n*cw+i*64;if(x>camX+VW||x+64<camX)continue;const a=br(x),b=(br(x+64)-a)/64,sx=i*64*k,sW=Math.min(64.8*k,t.width-sx);cx.save();cx.transform(1,b,0,1,0,a-b*x);cx.drawImage(t,sx,0,sW,t.height,x,top,sW/k,h);cx.restore()}}}
function fogHole(x,y,f,c=FOG){if(f<=.01)return;const r=lerp(1000,230,f),g=cx.createRadialGradient(x,y,r*.25,x,y,r*1.25);g.addColorStop(0,rg(c,0));g.addColorStop(.6,rg(c,f*.62));g.addColorStop(1,rg(c,Math.min(1,f*1.02)));cx.fillStyle=g;cx.fillRect(camX,camY,VW,VH)}
const PF=[...Array(9)].map((_,i)=>({x:i*337%1500,y:430+(i*97%200),r:190+(i*53%130),s:6+i%4*4}));
function puffs(a,c='#ffffff',dy=0){for(const p of PF){const X=((p.x+T*p.s-camX*.25)%(VW+700)+VW+700)%(VW+700)-350+camX;glow(X,p.y+dy,p.r,c,a)}}
function ferns(sp=900,off=0){const p=1.35,ox=camX*(1-p);for(let k=Math.floor((camX-ox)/sp)-1;k*sp+ox<camX+VW+200;k++){const h=Math.sin(k*12.9)*.5+.5;im('fern',k*sp+h*400+ox+off,camY+VH+16,1.05+h*.5,{f:h>.5?1:-1,r:Math.sin(T*.6+k)*.03})}}
// ---- ayrıntılar: gölge, çimen, ışık, toz
function golge(x,y,w,a=.2){cx.save();cx.translate(x,y+3);cx.scale(1,.2);glow(0,0,w,NV,a);cx.restore()}
function cimen(gy,c,c2,sp=38,o={}){for(let k=Math.floor(camX/sp)-1;k*sp<camX+VW+sp;k++){const h=Math.abs(Math.sin(k*91.7)*43758.5)%1;if(h<(o.sey||.3))continue;const x=k*sp+h*sp,y=gy(x);if(y>900)continue;const d=x-P.x,it=Math.abs(d)<46?Math.sign(d||1)*(46-Math.abs(d))*.32:0;for(let i=-1;i<2;i++){const l=(9+h*15)*(i?0.72:1),s=Math.sin(T*1.1+x*.02+i)*2.6+it;line([x+i*4,y+4,x+i*5,y-l*.5,x+i*7+s,y-l],2.6,(k+i)%3?c:c2)}}}
function isik(x,y,c='#FFF6DC',a=.16){cx.save();cx.translate(x,y);for(let i=0;i<6;i++){const r=1.05+i*.23+Math.sin(T*.11+i*2)*.07,w=.05+.03*Math.sin(i*5+T*.2),L=VH*1.25,g=cx.createLinearGradient(0,0,Math.cos(r)*L,Math.sin(r)*L);g.addColorStop(0,rg(c,a));g.addColorStop(1,rg(c,0));cx.fillStyle=g;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(r-w)*L,Math.sin(r-w)*L);cx.lineTo(Math.cos(r+w)*L,Math.sin(r+w)*L);cx.fill()}cx.restore()}
function toz(n=16,c='#FFF8DE'){for(let i=0;i<n;i++){const X=((i*197.3+T*(5+i%5*3)-camX*.5)%(VW+60)+VW+60)%(VW+60)-30+camX,Y=camY+VH*(.18+.56*((i*.618)%1))+Math.sin(T*.5+i)*18;glow(X,Y,5+i%4*2.4,c,.4+.4*Math.sin(T*.8+i*1.7))}}
function kuslar(y=.2){for(let i=0;i<4;i++){const u=(T*.012+i*.045)%1.25,X=camX+VW*(1.1-u*1.15)+(i%2)*26,Y=camY+VH*y+i*13+Math.sin(T*.4+i)*7,f=Math.sin(T*3+i)*5;line([X-11,Y-f,X-5,Y-4,X,Y],2,'#ffffffd0');line([X,Y,X+5,Y-4,X+11,Y-f],2,'#ffffffd0')}}
// ---- Filiz
function filiz(p,o={}){const s=(o.s||1.12),x=p.x,y=p.y,w=Math.min(1,Math.abs(p.v||0)/90),sw=Math.sin(p.ph||0)*w,b=(B-.5)*2;cx.save();cx.globalAlpha*=o.a==null?1:o.a;if(!o.ns&&!(ch==2&&x>RX[0]&&x<RX[1]))golge(x-52*(p.lie||0)*s,y,(34+30*(p.lie||0))*s,.22);cx.translate(x,y+(p.sit||0)*24*s);if(p.lie)cx.translate(-20*p.lie,-10*p.lie);cx.rotate((p.lie||0)*-1.38);cx.scale(s*p.dir,s);const bob=-Math.abs(Math.cos(p.ph||0))*w*3.2;
 if(p.sit>.5){line([-6,-30,8,-34,22,-26],10,LEG);line([4,-30,18,-34,32,-26],10,LEG)}else if(p.cloak>.5){}else{line([-8,-34+bob,-9+sw*8,-16,-11+sw*17,-3-Math.max(0,-Math.cos(p.ph||0))*w*6],10.5,LEG);line([8,-34+bob,9-sw*8,-16,11-sw*17,-3-Math.max(0,Math.cos(p.ph||0))*w*6],10.5,LEG)}
 cx.translate(0,bob+b*.7);
 if(!(p.cloak>.5)){const Y=p.yap;if(Y)yapraklar();im('leaf'+(Y?1:cl(p.leaf||1,1,6)),0,-84,1+(p.gs||0)+Math.sin(cl(p.pop||0)*Math.PI)*.28,{r:Math.sin(T*1.3)*.035-(p.v||0)*p.dir*.0006,a:p.cloak>.5?0:1})}
 if(!(p.cloak>.5))im('fbody',0,0,1,{sy:1+b*.008});
 if(p.cloak>.02)im('cloak',0,2,1,{a:p.cloak});
 else{const a=p.arm||0,W2=p.wave||0;if(p.ip){line([-13,-72,-24,-62,-31,-50],8.5,BODY);yumak(-33,-46,11)}else if(p.stone){line([-12,-72,-8,-52,lerp(10,20,a),lerp(-50,-64,a)],8.5,BODY)}else line([-13,-72,-20,-58+sw*2,-18-sw*9,-42],8.5,BODY);
  if(p.stone){const X=lerp(16,30,a),Y=lerp(-50,-66,a);tasCiz(p.stone==2?tasTur():0,X,Y);if(p.tas2)im('stone1',X+5,Y-19,.85)}
  if(W2>.02)line([13,-73,lerp(22,30,W2),lerp(-58,-90,W2),lerp(18,34,W2)+Math.sin(T*5)*3*W2,lerp(-46,-116,W2)],8.5,BODY);else if(p.stone)line([13,-72,24,-60,lerp(20,28,a),lerp(-46,-58,a)],8.5,BODY);else line([13,-72,20,-58-sw*2,lerp(18+sw*9,34,a),lerp(-42,-66,a)],8.5,BODY)}
 cx.restore()}
const yumak=(x,y,r)=>{dot(x,y,r,'#D9705C');cx.strokeStyle='#F2B3A2';cx.lineWidth=r*.14;for(let i=0;i<3;i++){cx.beginPath();cx.ellipse(x,y,r*.93,r*(.33+i*.2),i*.9,0,TAU);cx.stroke()}};
function radioM(x,y,dir,v,ph,o={}){const w=Math.min(1,Math.abs(v)/80),sw=Math.sin(ph)*w;cx.save();cx.globalAlpha*=o.a==null?1:o.a;golge(x,y,48,.22);cx.translate(x,y);cx.scale(.98*dir,.98);line([-11,-40,-12+sw*8,-20,-13+sw*16,-3],12,NV);line([11,-40,12-sw*8,-20,13-sw*16,-3],12,NV);cx.translate(0,-Math.abs(Math.cos(ph))*w*3);im('radio',0,0,1,{r:(o.r||0)});if(o.n){cx.save();cx.scale(dir,1);cx.fillStyle=NV;cx.font='15px Ov,sans-serif';cx.textAlign='center';cx.fillText(o.n,dir*25,-153);cx.restore()}cx.restore()}
const ringP=(x,y,k)=>{if(k<=.02)return;for(let i=0;i<3;i++){const u=((T*.32+i/3)%1);cx.strokeStyle=`rgba(255,255,255,${(1-u)*.75*k})`;cx.lineWidth=2.4;cx.beginPath();cx.arc(x,y,26+u*78,0,TAU);cx.stroke()}};
function moveP(dt,gy){let want=0;if(inp.hold>0)P.target=null;if(inp.key){want=inp.key;P.target=null}else if(P.target!=null){const d=P.target-P.x;if(Math.abs(d)<7)P.target=null;else want=Math.sign(d)*Math.min(1,Math.abs(d)/36+.25)}if(P.lock||inp.hold>0)want=0;P.v=ease(P.v,want*P.sp,7,dt);if(Math.abs(P.v)<2&&!want)P.v=0;P.x+=P.v*dt;if(P.x<P.min){P.x=P.min;P.v=0;P.target=null}if(P.x>P.max){P.x=P.max;P.v=0;P.target=null}if(want)P.dir=Math.sign(want);P.ph+=Math.abs(P.v)*dt*.062;if(gy)P.y=gy(P.x);P.pop=Math.max(0,P.pop-dt*.8)}
const camGo=(x,dt,k=2.2)=>{camX=ease(camX,x-VW/2,k,dt)},camSet=x=>{camX=x-VW/2};
// ---- döngü
let steps=0,snd={breath:.6,water:0,stat:0,music:true};
function step(dt){T+=dt;steps++;const u=(T%10);B=u<4?ss(0,4,u):1-ss(4,10,u);
 if(inp.down){inp.t+=dt;inp.hold=inp.used?0:Math.max(0,inp.t-.28)}else{inp.idle+=dt;if(inp.latch)inp.hold+=dt}
 for(const id in txt)if(txt[id]<1e8){txt[id]-=dt;if(txt[id]<=0){$(id).classList.remove('on');txt[id]=1e9}}
 const due=[];q=q.filter(e=>(e.t-=dt)>0||(due.push(e),false));due.forEach(e=>e.f());
 fade+=cl(fadeTo-fade,-dt*fadeK,dt*fadeK);camY=520-VH*.71+Math.sin(T*.63)*2+(ch==2?(C.wet||0)*(1-(C.fl||0))*105:0);if(C){C.age+=dt;V.up(dt);YP.up(dt);C.up8(dt);guideUp()}Snd.tick(dt,B,snd)}
function draw(){cx.setTransform(dpr*vs,0,0,dpr*vs,0,0);cx.translate(-camX,-camY);if(C){if(YP.z>.01&&(P.vis||ch>11)&&ch!=8){const z=1+YP.z*(ch==12?.12:.2),[a,b]=YP.hub();cx.translate(a,b+40);cx.scale(z,z);cx.translate(-a,-b-40)}C.draw();YP.draw();V.draw()}cx.setTransform(1,0,0,1,0,0);if(fade>.003){cx.fillStyle=rg(C&&C.fadeC||'#F8FBF9',fade);cx.fillRect(0,0,cv.width,cv.height)}}
let last=0,paused=false;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(window.__stop)return;if(!paused)step(dt);draw()}
const CH=[],AD=i=>NAMES[i]||'';const NAMES=['Sis','Eşik','Nehir','Dans','İz','Nefes'];
function go(i){ch=i;V.on=0;V.seen={};V.hap=0;BR=1;YP.u=null;YP.p=-9;document.body.classList.remove('film','baslik');$('mid').classList.remove('ust','yol');$('yap').classList.toggle('s',i>=0&&i<6||i==12||i==13);YP.sayac();txt.mid=txt.say=1e9;P.gone=0;P.gs=0;Snd.hush(0);q=[];chunks={};tiles={};hint('');say('');mid('');$('say').classList.remove('l');twoOff();$('end').classList.remove('s','r');$('cont').classList.remove('s');
 Object.assign(P,{v:0,dir:1,target:null,lock:0,sit:0,lie:0,vis:1,arm:0,wave:0,cloak:0,min:40,max:1e9,sp:155,yap:1,leaf:1});inp.hold=0;inp.down=false;inp.idle=0;snd={breath:.5,water:0,stat:0,music:true};
 P.tas2=P.ip=0;if(i==-1){mem.yl={};mem.g={};mem.tas={}}C=CH[i<0?6:i];if(i>6)P.stone=0;if(i==0)P.stone=1;C.age=0;inp.latch=0;document.body.classList.toggle('gece',!!C.gece);if(i>=0&&i<6){if(i==0){mem.g={};mem.yl={};mem.tas={};YP.sayac()}mem.ch=i;mem.open=Math.max(mem.open,i);save()}C.init();fade=1;fadeTo=0;fadeK=.55;if(i>=0&&!C.noTitle)mid(AD(i),3.2)}
// ---- yol karakterleri: her biri bölümün mesajını taşır
const NP={
clock:{a:'Yavaşlat',b:'Yanında koş',s1:'“Geç kaldım, geç kaldım!”',s2:'“Durmak ne güzelmiş.”',s3:'“Koştuk, koştuk. Nereye vardık?”'},
lamp:{a:'Kıs',b:'Parlat',s1:'“O kadar parlıyorum ki kimse yüzümü göremiyor.”',s2:'“Az ışık da yetiyormuş. Şimdi seni görüyorum.”',s3:'“Her yer bembeyaz oldu!”'},
seed:{a:'İpi al',b:'İpsiz git',s1:'“Kapının ardında küçük biri kayboldu.”',s2:'“İp sana yolu gösterir.”',s3:'“Işıklara dikkat et.”'},
key:{a:'Birlikte yürü',b:'Bir anahtar dene',s1:'“Hiçbir anahtar açmıyor.”',s2:'“Hadi, yürüyelim.”',s3:'“Bu da açmadı. Yoruldum.”'},
cloud:{a:'Bırak',b:'Sıkı tut',s1:'“Bırakırsam gider.”',s2:'“Ne güzel uçuyor.”',s3:'“Hem gitti hem de kolum yoruldu.”'},
mercan:{a:'Bir taş al',b:'Taşlarını öv',s1:'“Hepsi bir gün lazım olur. Ama çok ağırlar.”',s2:'“Oh, hafifledim.”',s3:'“Değil mi? Daha da toplayacağım.”',w:150},
bowl:{a:'Elini ver',b:'Gerek yok',s1:'“Elin boş mu? Ben tutarım.”',s2:'“Elin sıcakmış.”',s3:'“Peki. Ben yine buradayım.”'},
shy:{a:'Çağır',b:'Sen bilirsin',s1:'“Ben dans etmeyi bilmiyorum.”',s2:'“Yine de geleyim.”',s3:'“Peki. Ben buradan izlerim.”'},
mask:{a:'Maskesini çıkart ve gülümse',b:'Maskeyi beğen',s1:'“Onlara benzersem beni severler.”',s2:'“Böyle de sevdiler.”',s3:'“O zaman hiç çıkarmam.”'},
moon:{a:'Durdur',b:'Birlikte süpür',s1:'“Yanlış adımlarımı siliyorum.”',s2:'“Burada çiçek açmış.”',s3:'“Bak, hiç geçmemişsin gibi.”'},
clock2:{a:'Selam ver',b:'Saati sor',s1:'“Artık hiç acelem yok.”',s2:'“Selam. Seni hatırlıyorum.”',s3:'“Saat şimdi. Hep şimdi.”'},
tek:{a:'Haritayı aç',b:'Haritasız git',s1:'“Senin haritanı çizdim.”',s2:'',s3:'“Kaybolmak da bir yoldur.”'}};
const npMk=(...l)=>l.map(([id,x])=>({id,x,g:0,d:0,e:0,h:0}));
const npNear=s=>s.np.find(n=>!n.d&&Math.abs(n.x-P.x)<(NP[n.id].w||120));
function npUp(s,dt){for(const n of s.np){const D=Math.abs(n.x-P.x),K=NP[n.id];if(!n.g&&D<(K.w||120)-12){n.g=1;P.target=null;n.dir=P.x<n.x?-1:1;say(K.s1,4);Snd.pluck(Snd.N[(n.x|0)%5]/2,.16)}if(n.g&&!n.d&&D<(K.w||120)+10&&inp.hold>0){n.h+=dt;P.arm=ease(P.arm,1,4,dt);if(n.h>1){n.d=1;mem.g[n.id]=1;YP.ekle(n.id,'a',n.x,P.y-90);P.pop=1;say(K.s2,3.6);Snd.pluck(Snd.N[1],.16);Snd.pluck(Snd.N[3],.14,.2,.22);Snd.flute(Snd.N[4],.06,2.6,.45);if(s.onNp)s.onNp(n)}}else n.h=0;if(n.d&&(!n.pass||n.id=='cloud'))n.e=Math.min(n.id=='key'?.25:1,n.e+dt*.4);else if(!inp.hold&&!s.keepArm)P.arm=ease(P.arm,0,3,dt)}}
const npPass=(s,n)=>{if(n.id=='key'){n.den=1;say(NP.key.s3,3.8);[0,3,1,4].forEach((k,i)=>Snd.pluck(Snd.N[k],.13,.3,i*.16));return}n.d=1;n.pass=1;mem.g[n.id]=0;YP.ekle(n.id,'b',n.x,P.y-90);say(NP[n.id].s3,3.8);if(n.id=='clock')after(.4,()=>{P.target=P.x+200});if(n.id=='lamp'){fade=.9;fadeTo=0;fadeK=.45}Snd.pluck(Snd.N[0]/2,.14);if(s.onPass)s.onPass(n)};
const npGuide=s=>{const n=npNear(s);return n&&n.g?{a:NP[n.id].a,k:n.id+(n.den||''),hot:1,f:NP[n.id].h,...(NP[n.id].b&&!n.den?{b:NP[n.id].b,bf:()=>npPass(s,n)}:{})}:null};
// bir karakteri çiz: e=0 dertli, e=1 rahatlamış
function np(id,x,y,e,o={}){const z=o.s||1,al=o.a==null?1:o.a;if(al<=.01)return;e=ss(0,1,e);cx.save();cx.globalAlpha*=al;cx.translate(x,y);cx.scale(z,z);if(!o.ns)golge(0,0,46,.2);const b=(B-.5)*2,sy=1+b*.012;
 if(id=='clock'||id=='clock2'){const w=1-e,ph=T*11,sw=Math.sin(ph)*w,X=Math.sin(T*1.5)*44*w,f=Math.cos(T*1.5)>0?1:-1;cx.translate(X,0);line([-10,-36,-10+sw*8,-18,-11+sw*17,-3],11,NV);line([10,-36,10-sw*8,-18,11-sw*17,-3],11,NV);cx.translate(0,-Math.abs(Math.cos(ph))*4*w);im('n_clock',0,0,1,{r:.06*w*f});const t1=id=='clock2'?.5:T*lerp(9,.12,e),t2=id=='clock2'?-1.1:T*lerp(1.6,.02,e);line([0,-134,Math.cos(t2)*13,-134+Math.sin(t2)*13],4.5,NV);line([0,-134,Math.cos(t1)*21,-134+Math.sin(t1)*21],3,CU)}
 else if(id=='lamp'){const k=lerp(1,.34,e)*(1+.05*Math.sin(T*7)*(1-e));if(!o.dim){glow(0,-122,230*k,'#FFFDF2',lerp(.98,.35,e));glow(0,-122,110*k+30,SUN,.6)}im('n_lamp',0,0,1,{sy})}
 else if(id=='key'){im('n_key',0,0,1,{sy});const y0=lerp(-52,-3,e*e),x0=lerp(42,58,e);cx.strokeStyle=CU;cx.lineWidth=3;cx.beginPath();cx.ellipse(x0,y0-(e<1?9:0),11,lerp(11,4,e),0,0,TAU);cx.stroke();for(let i=0;i<5;i++){const an=lerp(1.57+(i-2)*.42+Math.sin(T*6+i)*.12*(1-e),i*1.25,e);line([x0,y0,x0+Math.cos(an)*22,y0+Math.sin(an)*lerp(24,5,e)],3.4,i%2?SUN:CU)}}
 else if(id=='cloud'){const u=e,kx=lerp(78,430,u)+Math.sin(T*1.2)*8,ky=lerp(-205,-420,u)+Math.sin(T*1.7)*7,ka=1-ss(.75,1,u)*(o.far?1:.0);cx.save();cx.globalAlpha*=o.noK?0:ka;if(u<.05){cx.strokeStyle='#24406B90';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(38,-106);cx.quadraticCurveTo(44,-150,kx,ky+48);cx.stroke()}else{cx.strokeStyle='#24406B90';cx.lineWidth=1.8;cx.beginPath();cx.moveTo(kx,ky+44);cx.bezierCurveTo(kx-24,ky+80,kx-6,ky+100,kx-34,ky+136);cx.stroke()}im('n_kite',kx,ky,1,{r:.35+Math.sin(T*1.3)*.12});cx.restore();im('n_cloud',0,0,1,{sy,r:.05*(1-e)})}
 else if(id=='seed'){im('n_seed',0,0,1,{sy});if(e<1){dot(50,-54,15,'#D9705C');cx.strokeStyle='#F2B3A2';cx.lineWidth=2;for(let i=0;i<3;i++){cx.beginPath();cx.ellipse(50,-54,14,5+i*3,i*.9,0,TAU);cx.stroke()}}}
  else if(id=='bowl'){im('n_bowl',0,0,1,{sy});if(e>0)glow(0,-60,90,SUN,e*.5)}
 else if(id=='shy'){im('n_shy',0,lerp(10,0,e),1,{sy:sy*lerp(.86,1,e)})}
 else if(id=='mask'){im('n_mask',0,0,1,{sy});const m=ease(0,1,e*3,1);im('n_mask2',lerp(0,42,e),lerp(-118,-46,e),1,{r:e*1.1});line([lerp(16,20,e),-74,lerp(26,34,e),lerp(-72,-58,e),lerp(4,40,e),lerp(-66,-36,e)],9,'#D3AECB')}
 else if(id=='moon'){im('n_moon',0,0,1,{sy});const s2=Math.sin(T*3.4)*(1-e);im('n_broom',lerp(44+s2*16,66,e),lerp(-30,-6,e),.92,{r:lerp(-s2*.35,1.45,e)});if(!e)for(let i=0;i<4;i++)dot(60+s2*22+i*9,-4-((T*30+i*9)%16),2.6,'#ffffffc0');for(let i=0;i<4;i++){const v=ss(i*.18,i*.18+.4,e),X=-44-i*34;if(v>0){line([X,3,X+2,-13*v,X,-26*v],3,JD);im(i%2?'fwhite':'fpink',X+Math.sin(T+i)*2,-26*v,1.05*v)}}}
 cx.restore()}
const npDraw=(s,gy,o)=>{for(const n of s.np)if(n.id!='mercan'&&n.x>camX-520&&n.x<camX+VW+200)np(NP[n.id].im||n.id,n.x,gy(n.x)+2-(n.yr?Math.abs(Math.sin(T*8))*6:0),n.e,o)};
let twoF=null;const twoOff=()=>{twoF=null;$('two').classList.remove('s')};
function two(a,b,f){$('ta').textContent=a;$('tb').textContent=b;twoF=f;$('two').classList.add('s')}
const tw=i=>{Snd.init();const f=twoF;if(!f)return;twoOff();Snd.pluck(Snd.N[i?3:1],.16);f(i)};$('ta').onclick=()=>tw(0);$('tb').onclick=()=>tw(1);
function finish(qs,next){if(C.fin)return;C.fin=1;const c=ch;P.lock=1;P.pop=1;hint('');Snd.song(c<6?c+1:2);next=next||(()=>go(c+1));after(1.6,()=>{fadeTo=1;fadeK=.6});after(3.6,()=>{say('');mid(qs,5)});after(9.6,next)}
// ---- düğmeler
$('act').addEventListener('pointerdown',e=>{e.preventDefault();act()});$('act').onclick=e=>{if(e.detail===0)act()};
$('alt').addEventListener('pointerdown',e=>{e.preventDefault();alt()});$('alt').onclick=e=>{if(e.detail===0)alt()};
$('snd').onclick=()=>{Snd.init();$('wv').style.opacity=Snd.toggle()?0:1};
$('mn').onclick=()=>{const p=$('panel');paused=!p.classList.contains('s');p.innerHTML='';if(paused){const t=document.createElement('p');t.textContent='Ekrana dokun, Filiz oraya yürür. Alttaki düğmeler o anki seçeneklerin.';p.append(t);const add=(n,f)=>{const b=document.createElement('button');b.className='ch';b.textContent=n;b.onclick=()=>{p.classList.remove('s');paused=false;Snd.init();f()};p.append(b)};add('Oyuna dön',()=>{});if(ch!=7)add('Ana ekran',()=>go(7));if(ch!=9)add('Filmi izle',()=>go(9));{for(let i=0;i<=mem.open&&mem.open>0;i++)add(NAMES[i],()=>go(i));if(mem.open>0)add('En baştan',()=>go(-1))}}p.classList.toggle('s',paused)};
Promise.all([new Promise(r=>document.readyState=='complete'?r():addEventListener('load',r)),...Object.keys(META).map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r()};i.onerror=r;i.src='img/'+n+'.webp'}))]).then(()=>{const m=/b=(\d+)/.exec(location.hash);go(m?+m[1]-1:7);requestAnimationFrame(loop)});
