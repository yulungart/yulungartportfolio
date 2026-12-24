// Ejderha: arada bir uğrayan baş (V) ve bütün oyunların sonundaki halka (CH[8]).
// ---- göz: k=0 kapalı, 1 açık
function goz(x,y,w,k,lx=0,ly=0,al=1){cx.save();cx.globalAlpha*=al;cx.translate(x,y);
 if(k<.06){cx.strokeStyle=NV;cx.lineWidth=w*.1;cx.lineCap='round';cx.beginPath();cx.moveTo(-w*.5,0);cx.quadraticCurveTo(0,w*.36,w*.5,0);cx.stroke()}
 else{const h=w*.52*k,p=()=>{cx.beginPath();cx.moveTo(-w*.56,w*.06);cx.quadraticCurveTo(-w*.05,-h*1.35,w*.56,-w*.02);cx.quadraticCurveTo(0,h*1.15,-w*.56,w*.06);cx.closePath()};p();cx.fillStyle='#FBFDF6';cx.fill();cx.save();cx.clip();const X=lx*w*.13,Y=ly*w*.09;cx.save();cx.translate(X,Y);cx.scale(w/270*.36,w/270*.36);cx.drawImage(IM.iris,-270,-270,540,540);cx.restore();dot(X,Y,w*.155,NV);dot(X-w*.07,Y-w*.08,w*.052,'#fff');cx.fillStyle=rg(NV,.16);cx.fillRect(-w,-w,w*2,w-h*.52);cx.restore();p();cx.strokeStyle=NV;cx.lineWidth=w*.055;cx.lineJoin='round';cx.stroke()}
 cx.restore()}
// ---- uğrayan baş. Her gelişinde biraz daha görünür, ne olduğu hiç söylenmez.
const V={on:0,seen:{},
 come(id,s,o={}){if(this.on||this.seen[id]===C)return false;this.seen[id]=C;Object.assign(this,{on:1,t:0,s,o,said:0,ans:0,out:0,lx:0,ly:0});P.lock=1;P.target=null;P.v=0;hint('');Snd.hush(.8);Snd.flute(98,.12,6);Snd.flute(147,.06,6,.6);Snd.sigh(.5,.6);return true},
 guide(){return this.o.a&&this.said&&!this.ans&&this.t>6.4?{a:this.o.a,b:this.o.b,hot:1,bf:()=>this.reply(0)}:{}},
 reply(k){if(this.ans)return;this.ans=1;mem.g.ejder=k;say(this.o.r[k?0:1],4);Snd.bell(k?293.7:196,.1);this.hap=k;after(4.2,()=>{this.out=.01;Snd.sigh(.6,.7)})},
 up(dt){if(!this.on)return;this.t+=dt;const t=this.t;inp.idle=Math.min(inp.idle,5);
  if(t>3.4&&!this.said){this.said=1;say(this.s,5.4);Snd.flute(220,.07,3);if(!this.o.a)after(5.6,()=>{this.out=.01;Snd.sigh(.6,.7)})}
  if(this.o.a&&this.said&&!this.ans&&inp.btn&&t>6.4)this.reply(1);
  if(this.out){this.out+=dt;if(this.out>3.4){this.on=0;P.lock=0;Snd.hush(0);if(this.o.f)this.o.f()}}
  this.lx=ease(this.lx,-.8,2,dt);this.ly=ease(this.ly,.7,2,dt)},
 draw(){if(!this.on)return;const t=this.t,g=this.o.g||1,k=ss(0,3.6,t)*(1-ss(0,3.2,this.out)),s=Math.min(.62,VW/1150)*(.92+g*.05),fx=this.o.x?this.o.x():P.x,fy=this.o.y?this.o.y():P.y;
  const rest=fx+90+(3-g)*30+850*s-196*s,X=lerp(camX+VW+980*s,rest,k),Y=fy-40-30*s-(B-.5)*16+Math.sin(T*.5)*5+lerp(110,0,k);
  cx.fillStyle=rg('#DCEBE4',.34*k);cx.fillRect(camX,camY,VW,VH);
  for(let i=0;i<5;i++)glow(X+(i-1)*230*s*1.4,Y+250*s+Math.sin(T*.6+i)*16,300*s+60,'#ffffff',.5*k);
  cx.save();cx.translate(X,Y);cx.rotate(-.05+Math.sin(T*.42)*.018);cx.scale(s,s*(1+.012*(B-.5)));cx.translate(-850,-550);
  // bıyıklar
  const by=(x,y,l,p,w)=>{cx.strokeStyle='#3B9C76';cx.lineCap='round';let a=[x,y];for(let i=1;i<=14;i++){const u=i/14,n=[x-l*u,y+Math.sin(T*1.1+u*4.6+p)*46*u+u*u*60];cx.lineWidth=w*(1-u*.8);cx.beginPath();cx.moveTo(...a);cx.lineTo(...n);cx.stroke();a=n}};
  by(236,610,g>1?330:250,0,13);cx.drawImage(IM.bighead,0,0,1700,1100);by(300,640,g>1?380:290,1.7,14);
  const bl=t%4.3>4.12?.05:1,op=g<2?0:ss(2.6,4.4,t)*(g<3?.5:.92)*bl*(1-(this.hap?ss(0,1,this.out?1:(this.hq=(this.hq||0)+.012)):0));goz(708,490,150,op,this.lx,this.ly);if(!this.hap)this.hq=0;
  cx.restore();
  // soluk: söz söylenirken burundan çıkan sis
  if(t>3&&!this.out)for(let i=0;i<9;i++){const u=(T*.23+i/9)%1;glow(X-(570+u*330)*s,Y-(74-u*u*150)*s+Math.sin(i*4+T)*14,24+u*80,'#ffffff',.5*(1-u)*k)}
  for(let i=0;i<7;i++){const u=(T*.2+i/7)%1;im('leaf1',camX+VW*(1.05-u*1.2),camY+VH*(.25+.08*i)+Math.sin(u*9+i)*50,.24,{r:u*9+i,a:k*.8})}}};
// ---- halka. Birim: ejderhanın yarıçapı 1. Bütün oyunlarda yürünen yol bu çemberin dış kenarı.
const A0=-.62,ASP=TAU-.5,RW=2900,ra=t=>A0+t*ASP,rh=t=>.012+.108*Math.pow(Math.sin(cl(t/.72)*Math.PI/2),.9)*(1-.22*Math.max(0,(t-.72)/.28));
const YER={
 S:[{t:.07,n:'Sis',c:'#DCEBE4',d:['radio','clock','lamp']},{t:.225,n:'Eşik',c:'#F4C4B5',d:['lab','kapi','key','seed']},{t:.385,n:'Nehir',c:'#A5E3E2',d:['nehir','cloud','mercan','bowl']},{t:.555,n:'Dans',c:'#C6B8E8',d:['dans','shy','mask']},{t:.715,n:'İz',c:'#C4D8EA',d:['iz','moon','tek','clock2']},{t:.875,n:'Nefes',c:'#F6DFA4',d:['agac']}]};
const SPR=['clock','lamp','key','cloud','bowl','shy','mask','moon','clock2','seed','tirtil'];
function halkaCiz(o={}){// gövde ve baş, birim uzayda
 cx.save();const n=1+.010*(B-.5);cx.scale(n,n);cx.save();cx.globalAlpha*=o.a==null?1:o.a;cx.drawImage(IM.ring2,-1.4,-1.4,2.8,2.8);cx.restore();
 cx.save();cx.globalAlpha*=o.ha==null?1:o.ha;const a=A0+ASP;cx.translate(Math.cos(a),Math.sin(a));cx.rotate(a+Math.PI/2+.27+Math.sin(T*.6)*.012);cx.translate(.055*(o.yut||0),0);const h=.00118;cx.scale(h,h);
 for(const f of[1,-1]){let p=[290,30*f];cx.strokeStyle='#3B9C76';cx.lineCap='round';for(let i=1;i<=10;i++){const u=i/10,q=[290+u*40-u*u*120,(30+u*170)*f+Math.sin(T+u*5)*16*u];cx.lineWidth=9*(1-u*.7);cx.beginPath();cx.moveTo(...p);cx.lineTo(...q);cx.stroke();p=q}}
 cx.drawImage(IM.rhead,-330,-400,900,800);for(const f of[1,-1]){cx.save();cx.translate(96,82*f);cx.rotate(-Math.PI/2+.27*f*0);goz(0,0,74,o.eye||0,o.lx||0,o.ly||0);cx.restore()}cx.restore();cx.restore()}
function yerCiz(id,X,s,v){// bir durağın işaretleri, y=0 zemin
 if(v<=0)return;cx.save();cx.translate(X,(1-v)*30);cx.scale(v,v);
 if(SPR.includes(id)){const g=mem.g[id];np(id,0,0,id=='shy'||id=='mask'||id=='clock'||id=='clock2'||id=='moon'||s.game=='S'?1:g==0?0:.7,{dim:1,ns:1})}
 else if(id=='radio')radioM(0,0,1,0,0,{n:6});else if(id=='turtle')im('turtle',0,0,.7,{f:-1});else if(id=='mercan')im('mercan',0,0,.75);else if(id=='tek')im('tek',0,0,.8);
 else if(id=='kapi'){im('horn',62,14,.62);im('horn',-62,14,.62,{f:-1});glow(0,-150,120,'#FFF3D4',.8)}
 else if(id=='lab'){cx.save();cx.translate(-20,-70);for(let i=0;i<4;i++){cx.strokeStyle=i%2?'#2F8E6B':'#46AA82';cx.lineWidth=9;cx.beginPath();cx.arc(0,0,14+i*16,i*1.7,i*1.7+5.4);cx.stroke()}cx.restore()}
 else if(id=='agac'){im('tree',0,4,1.7);im('bush',70,4,.6)}
 else if(id=='nehir'){cx.strokeStyle='#8FDCDD';cx.lineCap='round';for(let i=0;i<3;i++){cx.lineWidth=36-i*11;cx.globalAlpha*=.8;cx.beginPath();cx.moveTo(-20,-6);cx.bezierCurveTo(30,70,-50,170,10+Math.sin(T+i)*6,300);cx.stroke()}im('stone1',-18,-8,1)}
 else if(id=='dans'){for(let i=0;i<4;i++)im('dan'+i,-66+i*44,-Math.abs(Math.sin(T*2.4+i*.8))*10,.72,{r:Math.sin(T*2.4+i)*.07})}
 else if(id=='iz'){for(let i=0;i<9;i++){cx.fillStyle=rg(NV,.6);cx.beginPath();cx.ellipse(-90+i*22,i%2?14:22,7,3.6,0,0,TAU);cx.fill()}for(let i=0;i<3;i++){line([-60+i*40,4,-60+i*40,-30],3,JD);im(i%2?'fwhite':'fpink',-60+i*40,-32,1.2)}}
 else if(id=='cicek'){for(let i=0;i<5;i++){const h=30+(i*37)%34,w=Math.sin(T+i)*3;line([-70+i*34,4,-70+i*34,-h*.5,-70+i*34+w,-h],3.4,JD);im(i%2?'fwhite':'fpink',-70+i*34+w,-h,1.35)}}
 else if(id=='lamba')im('n_lamp',0,0,1);
 else if(id=='cizgi'){cx.strokeStyle=mix(JD,NV,.3);cx.lineWidth=9;cx.lineCap='round';cx.beginPath();for(let i=0;i<=20;i++)cx.lineTo(-90+i*9,-20-Math.sin(i*.5+T*.4)*22);cx.stroke()}
 cx.restore()}
// uzaklaşma: önce ayağının altı, sonra geçtiğin yerler geriye doğru, en son hepsi birden
CH[8]={noTitle:1,fadeC:'#FBFDFC',guide(){return this.e>5&&this.e<22&&inp.hold<=0&&inp.idle>5&&mem.done?{f:'Basılı tut, hızlansın.'}:{}},
init(){Object.assign(this,{e:0,eye:0,sat:0,shown:{},bitti:0,fig:0},this.set);P.lock=1;P.vis=1;snd.music=false;camX=0;Snd.flute(196,.12,5);after(2.4,()=>Snd.song(6,.8))},
up8(dt){const s=this;const hiz=inp.hold>.3&&s.e<19?2.6:1;s.e+=dt*hiz;const e=s.e;snd.breath=1.7;snd.stat=0;
 const Zf=Math.min(VW/2.86,VH/2.95),T0=s.t0,u=ss(3,13.6,e),c=ss(13,19,e);s.c=c;s.t=lerp(T0,.055,u);const z1=e<3?lerp(RW,2350,ss(0,3,e)):lerp(2350,VW<800?1250:1050,ss(3,6.5,e));s.z=Math.exp(lerp(Math.log(z1),Math.log(Zf),c));
 const a=ra(s.t),r=1+rh(s.t)+VH*.16/s.z;s.x=lerp(Math.cos(a)*r,0,c);s.y=lerp(Math.sin(a)*r,0,c);s.rot=lerp(a+Math.PI/2,0,c);if(s.rot0==null)s.rot0=s.rot;
 for(const p of s.yer)if(!s.shown[p.t]&&s.t<p.t+.045&&e>3){s.shown[p.t]=1;if(p.n){say(p.n,1.5);Snd.pluck(Snd.N[(p.t*7|0)%6],.15)}}
 s.eye=ss(20.5,22.2,e)*(s.goz==null?1:s.goz);
 if(e>15&&!s.pul){s.pul=1;$('mid').classList.add('yol');mid('Her adım bir pul olmuş.',4.6)}
 if(e>19.5&&!s.m1){s.m1=1;say('');Snd.bell(196,.14);if(s.satir)after(3.1,()=>{$('mid').classList.add('yol');mid(s.satir,5.6)})}
 if(e>30.2&&!s.m2){s.m2=1;if(s.satir2)mid(s.satir2,4.6);Snd.flute(293.7,.08,4)}
 s.fig=ss(27,29,e);if(e>36&&!s.bitti){s.bitti=1;mid('');bitir(s.son)}},
draw(){const s=this,T0=s.t0,e=s.e,c=s.c||0,z=s.z||RW,g=ss(2,9,e);let pc=s.yer[s.yer.length-1].c,best=9;for(const p of s.yer){const d=Math.abs(p.t-s.t);if(d<best){best=d;pc=p.c}}s.pc=s.pc?mix(s.pc,pc,.04):pc;
 sky(mix(mix('#FBF6E6',s.pc,.5),'#FBF3DC',c),mix(mix(FOG,s.pc,.35),mix(AQ,FOG,.35),c));const X=camX+VW/2,Y=camY+VH/2;glow(X,Y,Math.max(VW,VH)*.6,'#FBE3A8',.55*c);kuslar(.12);
 cx.save();cx.translate(X,Y);cx.rotate(-s.rot);cx.scale(z,z);cx.translate(-s.x,-s.y);
 // her bölümün kendi göğü, yerinin üstünde kalır
 for(const p of s.yer){const a=ra(p.t);glow(Math.cos(a)*1.12,Math.sin(a)*1.12,.62,p.c,.62*ss(1,5,e))}
 if(c>.2)for(const p of s.yer){const a=ra(p.t);glow(Math.cos(a)*.9,Math.sin(a)*.9,.4,p.c,.3*c)}
 // sivri dikenler ve gövde
 halkaCiz({eye:s.eye,ha:1,yut:ss(24,29,e),lx:Math.sin(T*.4)*.5,ly:.3});
 // yakınken pullar keskin kalsın
 const near=ss(620,1500,z);if(near>0){const da=(VW/z)*.75,ac=ra(s.t);cx.save();cx.globalAlpha*=near;const p=()=>{cx.beginPath();for(let i=0;i<=60;i++){const a=ac-da+i/60*da*2,t=cl((a-A0)/ASP);cx.lineTo(Math.cos(a)*(1+rh(t)),Math.sin(a)*(1+rh(t)))}for(let i=60;i>=0;i--){const a=ac-da+i/60*da*2,t=cl((a-A0)/ASP);cx.lineTo(Math.cos(a)*(1-rh(t)),Math.sin(a)*(1-rh(t)))}cx.closePath()};p();cx.fillStyle=mix(mix(AQ,JD,.24),'#46AA82',ss(.6,5,e));cx.fill();cx.clip();cx.lineWidth=2/RW*1.4;const st=52/RW;for(let a=Math.floor((ac-da)/st)*st,j=0;a<ac+da;a+=st,j++){const k=Math.round(a/st),t=cl((a-A0)/ASP),R=1+rh(t);for(let q=0;q<12;q++){const rr=R-(20+q*34+(k&1)*17)/RW;if(rr<R-rh(t)*2)break;cx.strokeStyle=`rgba(225,250,236,${.6-q*.03})`;cx.beginPath();cx.arc(Math.cos(a)*rr,Math.sin(a)*rr,st*.5,a+Math.PI*.55,a+Math.PI*1.45);cx.stroke()}}
  cx.strokeStyle='rgba(255,255,255,.6)';cx.lineWidth=5/RW;cx.beginPath();for(let i=0;i<=60;i++){const a=ac-da+i/60*da*2,t=cl((a-A0)/ASP);cx.lineTo(Math.cos(a)*(1+rh(t)),Math.sin(a)*(1+rh(t)))}cx.stroke();cx.restore()}
 const E=lerp(1.25,3.3,ss(1100,300,z))*(VW<800?1.05:1),at=(t,f,dx=0)=>{const a=ra(t)+dx*E/RW,tt=cl((a-A0)/ASP);cx.save();cx.rotate(a);cx.translate(1+rh(tt)*(1+.01*(B-.5)),0);cx.rotate(Math.PI/2);cx.scale(E/RW,E/RW);f();cx.restore()};
 for(const p of s.yer){const n=p.d.length;p.d.forEach((id,i)=>at(p.t,()=>yerCiz(id,0,s,ss(.6+i*.2,2.2+i*.2,e)),(i-(n-1)/2)*(n>3?112:132)))}
 // bütün yolun ayak izleri kuyruktan başa yanar
 const L=ss(16.5,21.5,e);if(L>0)for(let i=0;i<110;i++){const u=i/110;if(u>L)break;const t=.012+u*(T0-.02),a=ra(t),r=1+rh(t)*(.62+(i%2)*.16);const x=Math.cos(a)*r,y=Math.sin(a)*r,h=Math.max(0,1-Math.abs(L-u)*9)*(L<1?1:0);if(h>0)glow(x,y,.05,SUN,h);dot(x,y,.0062+.005*h,'#FFF3CF')}
 // sen, başa yakın; kuyrukta yeniden uyanan biri
 at(T0,()=>filiz({x:0,y:0,dir:1,yap:1,leaf:1,v:0,wave:ss(24,25,e)*(1-ss(28,29,e))},{ns:1}));sonFx(s,at,e,z);
 if(s.fig>0){const a=ra(.02);glow(Math.cos(a)*1.05,Math.sin(a)*1.05,.2,SUN,.8*s.fig);at(.02,()=>filiz({x:0,y:0,dir:1,leaf:1,v:0,lie:1-ss(30,33,e),stone:1},{a:s.fig,ns:1}))}
 // durak adları halkanın içinde
 if(c>.6)for(const p of s.yer)if(p.n){const a=ra(p.t);cx.save();cx.globalAlpha*=ss(.7,1,c)*.9;cx.translate(Math.cos(a)*.755,Math.sin(a)*.755);cx.scale(1/(VW<800?205:300),1/(VW<800?205:300));cx.font=`italic ${VW<800?19:20}px Ov,sans-serif`;cx.textAlign='center';cx.fillStyle=NV;cx.fillText(p.n,0,5);cx.restore()}
 cx.restore();
 for(let i=0;i<10;i++)glow(X+Math.cos(i*2.4+T*.03)*VW*.5,Y+Math.sin(i*2.4)*VH*.5,260,'#ffffff',.5*(1-c)*(1-g*.55));toz(14)}};
function halka(set){CH[8].set={satir2:'',goz:1,rot0:null,m1:0,m2:0,pul:0,pc:null,t0:.955,...set};CH[8].set.yer=YER[set.game];go(8);C.fin=0;fade=1;fadeK=.45}
// ---- sonlar: Uyan / Kal, sonra yaprakların rengi, sonra taşın kimde kaldığı
const SONLAR=['Işık','Ağaç','Kelebek','Ateş','Orman','Sonbahar','Ev','Nöbet'];
function sonSec(kal){const l=YP.list().map(e=>e[1]),a=l.filter(k=>k=='a').length,b=l.length-a,ani=tasTur()=='isik',ver=mem.g.ver!==0;let s;
 if(kal)s=mem.g.cikar!==0?['Ev','Burada kaldın.\nYol sana ev oldu.']:['Nöbet','Burada kaldın.\nYeni geleni sen bekleyeceksin.'];
 else if(l.length>7&&!b)s=['Orman','Herkese iyi geldin.\nYol ormana döndü.'];
 else if(l.length>7&&!a)s=['Sonbahar','Herkesi olduğu gibi bıraktın.\nYol sonbahara döndü.'];
 else if(ver)s=ani?['Işık','Anını paylaştın.\nHerkese ışık oldu.']:['Kelebek','Korkunu elinden bıraktın.\nKanatlandı.'];
 else s=ani?['Ağaç','Anını sakladın.\nKök saldı, ağaç oldu.']:['Ateş','Korkunu sakladın.\nİçinde ateş oldu.'];
 halka({game:'S',son:s[0],satir:s[1],satir2:'O küçük, baştaki sendin.\nOna yol açan da sendin.'})}
function sonFx(s,at,e,z){const u=ss(17,23,e),ad=s.son;if(u<=0)return;
 if(ad=='Işık')for(let i=0;i<26;i++){const t=.03+i*.036,a=ra(t),r=1.13+.05*Math.sin(T+i*2);glow(Math.cos(a)*r,Math.sin(a)*r,.11*u,'#FFE9A8',.95);dot(Math.cos(a)*r,Math.sin(a)*r,.012*u,'#fff')}
 else if(ad=='Ağaç')at(.79,()=>{cx.scale(u,u);im('tree',0,8,3.6,{r:Math.sin(T*.6)*.02});for(let i=0;i<7;i++)im(i%2?'fpink':'fwhite',Math.sin(i*2.4)*90,-190-Math.cos(i*1.7)*130,1.2*u)});
 else if(ad=='Kelebek')for(let i=0;i<16;i++){const a=i*TAU/16+T*.09,r=1.27+.07*Math.sin(T*.8+i*2);cx.save();cx.translate(Math.cos(a)*r,Math.sin(a)*r);cx.scale(1/520,1/520);bfly(0,0,u,{r:a+Math.PI,hz:6+i%3});cx.restore()}
 else if(ad=='Ateş'){glow(0,0,.95,'#F6B26B',.75*u);for(let i=0;i<44;i++){const q=(T*.16+i*.618)%1,a=i*2.4;dot(Math.cos(a)*(.12+q*.6),.5-q*1.15+Math.sin(a)*.1,.011*(1-q)*u,i%2?'#F2A25C':'#FFE0A0')}for(let i=0;i<9;i++){const t=.08+i*.1,a=ra(t);glow(Math.cos(a)*1.1,Math.sin(a)*1.1,.2,'#F2A25C',.55*u)}}
 else if(ad=='Orman')for(let i=0;i<22;i++)at(.045+i*.04,()=>{const v=ss(17+i*.2,19+i*.2,e);im('tree',0,6,(1.1+(i%3)*.35)*v);if(i%2)im('fpink',26,-22*v,1.2*v)});
 else if(ad=='Sonbahar'){glow(0,0,1.45,'#F6C95A',.42*u);for(let i=0;i<40;i++){const q=(T*.07+i*.618)%1,x=((i*.377)%1-.5)*3;cx.save();cx.translate(x+Math.sin(T+i)*.05,-1.4+q*2.8);cx.scale(1/480,1/480);im('yapB',0,0,u,{r:T*.7+i});cx.restore()}}
 else if(ad=='Ev'){for(let i=0;i<7;i++)at(.1+i*.125,()=>{im('n_lamp',44,0,.6*u);glow(44,-74,80,'#FFE9A8',.9*u)});glow(0,0,.8,'#FFE3B0',.55*u)}
 else if(ad=='Nöbet')at(.955,()=>{cx.save();cx.globalAlpha=u;im('cloak',0,2,1.12);cx.restore();glow(0,-70,150,'#ffffff',.6*u)})}
const AD_K={clock:'Saat',lamp:'Fener',seed:'Tohum',key:'Anahtar',cloud:'Bulut',mercan:'Mercan',bowl:'Kâse',shy:'Utangaç',mask:'Maskeli'};
function sonYazi(ad,n){const l=YP.list(),a=l.filter(e=>e[1]=='a').length,b=l.length-a,bos=Object.keys(AD_K).filter(k=>mem.yl[k]!='a').map(k=>AD_K[k]);
 $('son').innerHTML=(a?`<p class="yp"><i></i>${a} yeşil yaprak: ${a} kez birine iyi geldin.</p>`:'')+(b?`<p class="yp"><i class="b"></i>${b} sarı yaprak: ${b} kez birini olduğu gibi bıraktın.</p>`:'')+`<p>${bos.length?`Dansta yeri boş kalanlar: ${bos.join(', ')}.<br>Bir daha yürürsen belki gelirler.`:'Dansta herkes vardı.'}</p><p>Vardığın son: <b>${ad}</b>. ${SONLAR.length} sondan ${n} tanesini gördün.</p>`}
function bitir(ad){const f=mem.s.S=mem.s.S||{};f[ad]=1;mem.done=(mem.done||0)+1;mem.ch=0;save();const n=Object.keys(f).filter(k=>SONLAR.includes(k)).length;$('mid').classList.remove('yol');fadeTo=1;fadeK=.6;
 after(2,()=>{const l=$('list');l.innerHTML='';NAMES.forEach((n,i)=>{const d=document.createElement('div');d.innerHTML=`<b>${n[0]}</b><span>${n.slice(1)}</span>`;d.style.opacity=0;d.style.transition='opacity 1s';l.append(d);after(.3+i*.7,()=>{d.style.opacity=1;Snd.pluck(Snd.N[i],.16)})});sonYazi(ad,n);$('end').classList.add('s');after(7.5,()=>{$('end').classList.add('r');Snd.bell(196,.12)})})}
$('kr').onclick=()=>go(7);
