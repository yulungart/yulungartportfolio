// Bölümler. Her birinin init / up8 (güncelle) / draw (çiz) işlevi var.
const L=(f,c,c2,p)=>({f,c,c2,p});
const GAP=[3060,3370],SP=[1000,1660,2320],SN=['damla','yaprak','nefes'];
const vgy=sw(x=>{let y=520+10*Math.sin(x*.004)+5*Math.sin(x*.011);const d=Math.min(x-GAP[0]+30,GAP[1]+30-x);if(d>0)y+=900*Math.pow(cl(d/70),1.8);return y});
const bridgeY=x=>520+30*Math.sin(cl((x-GAP[0]+30)/(GAP[1]-GAP[0]+60))*Math.PI)-2+br(x);
const VL=[L(wave(330,34,2,1),mix(AQ,FOG,.6),FOG,.12),L(wave(455,22,3,.4),mix(AQ,FOG,.25),mix(AQ,FOG,.7),.45)];
const compress=(r,k=20)=>{const o=[];let n=0;for(const e of r||[]){if(o.length&&Math.abs(o[o.length-1][0]-e[0])<1){if(++n>k)continue}else n=0;o.push(e)}return o};
function clusters(){const r=mem.rec&&mem.rec.length>50?mem.rec:defRec(),m={};let px=null;for(const[x]of r){if(px!=null&&Math.abs(x-px)<1){const k=Math.round(x/130);m[k]=(m[k]||0)+.1}px=x}return Object.entries(m).filter(([k,s])=>s>.7&&k*130>330&&k*130<2950).map(([k,s])=>({x:k*130,s})).sort((a,b)=>a.x-b.x)}
function defRec(){const o=[];let x=200;while(x<3020){x+=15;o.push([x,0]);for(const s of[620,...SP])if(Math.abs(x-s)<8)for(let i=0;i<26;i++)o.push([x,1])}for(let i=0;i<20;i++)o.push([x,0]);return o}
function veil(b){if(b<=0)return;const a=GAP[1]+26,z=lerp(a,GAP[0]-26,b);cx.beginPath();for(let i=0;i<=24;i++){const x=lerp(a,z,i/24);cx[i?'lineTo':'moveTo'](x,bridgeY(x)-2+Math.sin(i*.8+T*1.4)*1.6)}for(let i=24;i>=0;i--){const u=i/24,x=lerp(a,z,u);cx.lineTo(x,bridgeY(x)+8+34*Math.sin(u*Math.PI)+Math.sin(i*1.3+T)*3)}cx.closePath();const g=cx.createLinearGradient(0,510,0,585);g.addColorStop(0,'#ffffff');g.addColorStop(.35,'#F4F8F6');g.addColorStop(1,'#B4CCC4');cx.fillStyle=g;cx.fill()}
// dinlenecek yer: gökten inen ışık, yerde halkalar, üstünde sesin resmi. Ekranın dışındaysa kenarda ok.
const sesRozet=(n,x,y,r)=>{glow(x,y,r*2.4,SUN,.9);dot(x,y,r,'#FBFDFB');cx.strokeStyle='#E9B949';cx.lineWidth=3;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.stroke();const k=r/30;cx.save();cx.translate(x,y);cx.scale(k,k);if(n==0){cx.fillStyle='#4FB6C2';cx.beginPath();cx.moveTo(0,-17);cx.bezierCurveTo(6,-6,12,0,12,6);cx.arc(0,6,12,0,Math.PI);cx.bezierCurveTo(-12,0,-6,-6,0,-17);cx.fill()}else if(n==1)im('yapA',0,17,.68,{r:.35});else for(let i=-1;i<2;i++){const w=Math.sin(T*2+i)*2;cx.strokeStyle='#6F8FC0';cx.lineWidth=3.4;cx.lineCap='round';cx.beginPath();cx.moveTo(-14+w,i*8);cx.bezierCurveTo(-5+w,i*8-7,5+w,i*8+7,14+w,i*8);cx.stroke()}cx.restore()};
function sesYeri(n,x,p){const y=vgy(x),sag=camX+VW-54,sol=camX+54;
 if(x>sag+30||x<sol-30){const d=x>sag?1:-1,X=(d>0?sag:sol)+Math.sin(T*3)*5*d,Y=400;sesRozet(n,X-d*14,Y,28);cx.fillStyle='#E9B949';cx.beginPath();cx.moveTo(X+d*38,Y);cx.lineTo(X+d*20,Y-13);cx.lineTo(X+d*20,Y+13);cx.closePath();cx.fill();return}
 const v=.75+.25*Math.sin(T*2.2),g=cx.createLinearGradient(0,camY,0,y);g.addColorStop(0,'rgba(255,240,190,0)');g.addColorStop(1,`rgba(250,216,120,${.62*v})`);cx.fillStyle=g;cx.beginPath();cx.moveTo(x-34,camY);cx.lineTo(x+34,camY);cx.lineTo(x+92,y+6);cx.lineTo(x-92,y+6);cx.closePath();cx.fill();
 cx.save();cx.translate(x,y+8);cx.scale(1,.24);glow(0,0,150,'#F4C95A',.85*v);for(let i=0;i<3;i++){const u=(T*.4+i/3)%1;cx.strokeStyle=`rgba(226,170,50,${.9*(1-u)})`;cx.lineWidth=7;cx.beginPath();cx.arc(0,0,40+u*110,0,TAU);cx.stroke()}cx.restore();
 const Y=y-218+Math.sin(T*1.8)*7;sesRozet(n,x,Y,30);if(p>0){cx.strokeStyle=JD;cx.lineWidth=6;cx.lineCap='round';cx.beginPath();cx.arc(x,Y,37,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,p));cx.stroke()}}
// örtü: gökten tek başına süzülür (t), sonra yarığın üstüne serilip yol olur (k)
function ortu(t,k,o={}){const a=GAP[1]+26,z=GAP[0]-26,X0=lerp(o.x||GAP[1]+520,(a+z)/2,t),Y0=lerp(o.y||210,400,t)+Math.sin(T*1.3)*16*(1-k),pt=(u,alt)=>{const fx=X0+(.5-u)*190+Math.sin(T*1.5+u*2+alt)*10,fy=Y0+Math.sin(u*5.5-T*2.6)*17+alt*(92+Math.sin(u*9+T*2)*13),x=lerp(a,z,u);return[lerp(fx,x,k),lerp(fy,bridgeY(x)+(alt?8+34*Math.sin(u*Math.PI)+Math.sin(u*31+T)*3:-2+Math.sin(u*19+T*1.4)*1.6),k)]};glow(X0,Y0+45,190,'#ffffff',.75*Math.min(1,t*4)*(1-k));cx.save();cx.globalAlpha*=Math.min(1,t*5);cx.beginPath();for(let i=0;i<=24;i++)cx[i?'lineTo':'moveTo'](...pt(i/24,0));for(let i=24;i>=0;i--)cx.lineTo(...pt(i/24,1));cx.closePath();const y=lerp(Y0-10,510,k),g=cx.createLinearGradient(0,y,0,y+lerp(120,75,k));g.addColorStop(0,'#ffffff');g.addColorStop(.35,'#F4F8F6');g.addColorStop(1,'#B4CCC4');cx.fillStyle=g;cx.fill();for(let j=1;j<4;j++){const p=pt(j/4,.08),q=pt(j/4+.03,.9);line([...p,...q],2.4,rg('#9DBBB1',.45*(1-k)))}cx.restore()}
function valley(f){sky(mix('#F6FAF7','#F9F3DE',.4),mix(FOG,AQ,.4));glow(camX+VW*.28,camY+VH*.22,330,SUN,.75);kuslar();layer(0,VL[0]);const by=(B-.5)*9*(1-f*.6);im('ridge',camX+VW*.52-camX*.06+90,470-by,1.02,{sy:1+B*.02});band(500,120,FOG,.75);layer(1,VL[1],-by*.4);band(545,80,FOG,.55);isik(camX+VW*.28,camY+VH*.1)}
const mist=()=>{toz(14);band(600,120,'#ffffff',.35)};
// ============ açılış
CH[6]={fadeC:'#FBFDFC',up8(dt){const s=this;if(s.st==0){s.k=inp.hold>0?Math.min(1,s.k+dt/2.8):Math.max(0,s.k-dt*.25);fade=fadeTo=1-s.k*.86;P.lie=1;if(s.k>=1){s.ready=1;s.up();inp.latch=0}}
 else{s.t+=dt;P.lie=1-ss(1,3.4,s.t);fadeTo=s.t<7?.12:1}
 snd.music=s.st>0;snd.breath=1.5;P.y=vgy(P.x)-(P.lie*2)},
up(h){const s=this;if(s.st==0&&s.ready){s.st=1;s.t=0;hint('');Snd.pluck(392,.2);after(3.6,()=>{$('mid').classList.add('ust');mid('Buradan biri geçmiş.',4)});after(9,()=>go(0))}},tap(){inp.latch=1;setTimeout(()=>0)},quick:1,guide(){return this.st||this.k>.02?{}:{t:'Ekrana dokun.'}},
init(){Object.assign(this,{st:0,k:0,t:0,ready:0});P.x=200;P.stone=1;P.leaf=1;P.lie=1;camSet(200);setTimeout(()=>{if(ch==-1){fade=fadeTo=1}},0)},
draw(){valley(.5);ground(vgy,mix(AQ,JD,.24),mix(AQ,FOG,.3));filiz(P);fogHole(P.x,P.y-40,.75)}};
// ============ 1 SİS
const ECHO=[['cloud',1190],['mask',1500],['moon',2150],['key',2560],['shy',2800]];
CH[0]={guide(){const s=this,n=s.n;if(s.br>=1)return P.x<GAP[1]?{t:'Karşıya geç.'}:{f:'Sağa yürü.'};if(s.help)return{};if(s.rq==1)return{a:'Bir anı',b:'Bir korku',k:'rq',hot:1,bf:()=>s.tas(0)};const G=npGuide(s);if(G)return G;if(n<0)return{f:'Sağa yürü.'};
 if(!s.met)return s.walked<60?{t:'Ekrana dokun, yürüsün.'}:{f:'Sağa yürü.'};
 const near=Math.abs(SP[n]-P.x)<210,hd=s.heard==n,mv=Math.abs(P.v)>20;return{a:'Dinle',k:n+(near?'n':hd?'h':''),hot:near||!hd,f:near||!hd?'Dur ve dinle.':'Işığı takip et.',t:near?(mv?'Yavaşla.':''):SP[n]<P.x?'Geri dön.':hd?(n?'':'Işığı takip et.'):mv&&s.run>1?'Yavaşla.':''}},
init(){Object.assign(this,{fin:0,f:.8,got:[0,0,0],lk:0,br:0,gone:0,rec:[],rt:0,rx:640,rv:0,rph:0,met:0,cine:0,cined:0,walked:0,gi:0,gh:mem.done&&mem.nrec?compress(mem.nrec):null,help:0,edge:0,heard:-1,ht:0,stp:0,n:0,run:0,np:npMk(['clock',1330],['lamp',2000])});P.x=200;P.stone=1;P.min=120;camSet(P.x+60);after(3.6,()=>hint('Bir yere dokun, oraya yürüsün.'))},
tas(k){const s=this;s.rq=2;P.lock=0;inp.hold=0;inp.latch=0;mem.tas={m:k?'ani':'korku'};Snd.pluck(Snd.N[k?2:0]/2,.18);say(k?'“Anılar ağır olur.”':'“Korkular ağır olur.”',3.8)},
up8(dt){const s=this;if(!s.rq&&s.got[0]&&T-s.got[0]>4.2&&!npNear(s)&&!V.on&&txt.say>1e8){s.rq=1;P.lock=1;P.target=null;P.dir=s.rx<P.x?-1:1;say('“Elindeki taş ne?”',1e7);inp.btn=0}if(s.rq==1){P.dir=s.rx<P.x?-1:1;if(inp.btn)s.tas(1)}if(s.got[1]&&T-s.got[1]>5&&s.n==2&&!npNear(s)&&P.x>1720&&txt.say>1e8)V.come('s','“Adımların gıdıklıyor.”',{g:1});P.max=s.br>=1?3760:GAP[0]-44;moveP(dt);P.y=P.x>GAP[0]-30&&P.x<GAP[1]+30?bridgeY(P.x):vgy(P.x);
 s.stp=Math.abs(P.v)<3?s.stp+dt:0;npUp(s,dt);s.run=Math.abs(P.v)>20?s.run+dt:0;P.gs=ease(P.gs||0,s.got.filter(Boolean).length*.09,1.6,dt);const busy=npNear(s)||s.rq==1;const lis=!busy&&inp.hold>0||(!busy&&s.met&&s.stp>1.1&&s.got.includes(0));s.lis=ease(s.lis||0,lis?1:0,3,dt);s.walked+=Math.abs(P.v)*dt;
 if(inp.idle>60&&!s.cined)s.cine=1;if(s.cine){s.ct=(s.ct||0)+dt;if(inp.idle<1&&s.ct>2||s.ct>17){s.cine=0;s.cined=1}}
 const ft=s.cine?0:s.help?.34:lis?.42:Math.abs(P.v)>20?.97:.8;s.f=ease(s.f,ft,s.cine?.5:lis?.9:.5,dt);
 if(!s.fin&&s.rec.length<9000){s.rt+=dt;if(s.rt>.1){s.rt-=.1;s.rec.push([Math.round(P.x),lis?1:0])}}
 // sesler
 const n=s.got.indexOf(0);s.n=n;
 if(n>=0){const dx=SP[n]-P.x,ad=Math.abs(dx);s.ping=(s.ping||0)-dt;if(s.met&&!busy&&(lis||ad<520)&&s.ping<0){s.ping=[1.15,1.5,3.7][n];const v=(lis?.16+.42*cl(1-ad/800):.10*cl(1-ad/520)),pn=dx/420;s.pt=T;if(n==0)Snd.drop(v*1.9,pn);else if(n==1)Snd.rustle(v*1.45,pn);else Snd.nefes(v*3.4,pn)}
  if(lis){s.ht+=dt;if(s.ht>.9)s.heard=n}else s.ht=0;if(ad<210&&lis){s.lk+=dt;if(s.lk>1.2){s.got[n]=T;s.lk=0;s.ping=1;s.ht=-3;s.stp=-3;Snd.bell(Snd.N[n*2],.1);P.pop=1;if(n!=1)say(n?'Biri nefes alıyor.':'Filiz dinledikçe büyüyor.',3.6)}}else s.lk=Math.max(0,s.lk-dt)}
 // Radyo Baş
 if(!s.met&&P.x>s.rx-150){s.met=1;say('“Bir şarkı arıyorum. Benimle dinler misin?”',4.4);after(6,()=>{if(!s.got[0])hint('Basılı tut, dinlesin. Halkalar sana yönü gösterir.')})}
 let rt=0;if(s.met){const w=Math.min(P.x-125,GAP[0]-150);if(w-s.rx>16)rt=Math.min(150,(w-s.rx)*1.6)}s.rv=ease(s.rv,rt,4,dt);s.rx+=s.rv*dt;s.rph+=s.rv*dt*.06;
 Snd.hush(s.lis);snd.stat=s.met?(.004+.018*cl(1-Math.abs(s.rx-P.x)/500))*(1-s.lis*.8)*(n<0?.15:1):0;
 if(s.walked>90&&hintS.startsWith('Bir yere'))hint('');
 // yarık ve Örtülü
 const at=P.x>GAP[0]-190;
 if(at&&n>=0&&!s.edge){s.edge=1;say('Bir ses eksik. Geri dön.',4);after(7,()=>s.edge=0)}
 if(P.x>GAP[0]-72&&n<0&&!s.help){s.help=.01;P.lock=1;P.target=null;P.dir=1;say('Yol burada bitiyor.',3.4);after(4.6,()=>{Snd.flute(440,.08,3.4);after(2.4,()=>say('Biri sana yardım ediyor.',4.4))});}
 if(s.help){s.help+=dt;if(s.help>9.6&&s.br<1){s.br=Math.min(1,s.br+dt*.36);if(s.br>=1){Snd.bell(293.7,.09);P.lock=0}}if(s.br>=1&&P.x>GAP[0]+210&&!s.gone){s.gone=1}}
 if(s.gh)s.gi=Math.min(s.gh.length-1,s.gi+dt*10*(s.help?4:1));
 if(P.x>3690&&!s.fin){mem.rec=s.rec;save();finish('Örtüyü sana biri gönderdi.\nPeki neden yardım etti?')}
 camGo(s.help&&P.x<GAP[0]+170?GAP[0]+158:P.x+P.dir*VW*.08,dt,1.5);snd.breath=s.got[1]&&!s.got[2]?.15:.6},
draw(){const s=this;valley(s.f);ground(vgy,mix(AQ,JD,.24),mix(AQ,FOG,.3));cimen(vgy,mix(AQ,JD,.5),mix(AQ,JD,.3));
 SP.forEach((x,i)=>{const g=s.got[i],y=vgy(x);if(g){const u=T-g;glow(x,y-70,150,SUN,.6*Math.exp(-u*.25)+.15);if(i==0){for(let k=0;k<3;k++){const v=(T*.5+k/3)%1;dot(x,y-170+v*v*165,3.4*(1-v*.3),'#7FD0D3')}cx.strokeStyle='#ffffffb0';cx.lineWidth=2;cx.beginPath();cx.ellipse(x,y,14+(T*22%34),4+(T*6%9),0,0,TAU);cx.stroke()}else if(i==1)im('tree',x,y+4,ss(0,1.6,u)*1.25);else for(let k=0;k<5;k++)glow(x+Math.sin(T*.4+k*2)*50,y-30-((T*14+k*40)%170),34,'#ffffff',.5)}else if(s.n==i&&s.lis>.05){ringP(x,y-60,s.lis);glow(x,y-60,70+s.lk*40,SUN,s.lis*.6)}});
 for(const[id,x]of ECHO)np(id,x,vgy(x)-4,1,{a:.13,s:.92,dim:1,far:1});npDraw(s,vgy);if(s.help>4.6)ortu(ss(4.6,10,s.help),ss(0,1,s.br));
 const bt=s.met?Math.sin(T*2.1)*.02*(s.n<0?2:1):Math.sin(T*9)*.012;radioM(s.rx,vgy(s.rx),1,s.rv,s.rph,{r:bt,n:1});
 filiz(P);const gl=Math.max(s.lis,s.heard==s.n?.7:0);if(gl>.03&&s.n>=0&&s.met){const dx=SP[s.n]-P.x;for(let i=0;i<4;i++){const u=(T*.5+i/4)%1,X=P.x+Math.sign(dx)*(56+u*110);if(Math.abs(dx)>150){glow(X,P.y-62-Math.sin(u*3)*10,20,'#F2C766',gl*(1-u));dot(X,P.y-62-Math.sin(u*3)*10,4.6*(1-u*.5),`rgba(240,184,72,${gl*(1-u)})`)}}ringP(P.x,P.y-52,s.lis*.7)}
 puffs(.17+.22*s.f);fogHole(s.help?ease(P.x,GAP[0]+150,s.help,1):P.x,P.y-60,s.f);if(s.gh&&!s.help){const n=Math.round(Math.min(s.gh[s.gi|0][0],GAP[0]-60)/25);for(let i=0;i<16;i++){const x=(n-i)*25;if(x<150)break;cx.fillStyle=rg(NV,.42*(1-i/16));cx.beginPath();cx.ellipse(x,vgy(x)+((n-i)%2?10:17),8,3.6,0,0,TAU);cx.fill()}}
 if(s.met&&s.n>=0&&!s.help&&s.rq!=1&&!npNear(s)&&C.age>3)sesYeri(s.n,SP[s.n],s.lk/1.2);
 mist();ferns()}};
// ============ 2 EŞİK
const egy=sw(x=>520+7*Math.sin(x*.0035)+3*Math.sin(x*.013));
const EL=[L(wave(400,20,2,2),'#F6D3C6','#FBEBDD',.1),L(wave(470,14,3,1),mix(AQ,JD,.14),mix(AQ,FOG,.4),.4)];
const SK=[[0,'#F4C4B5','#FBE9CC'],[.3,'#EFA99A','#FBD9A6'],[.6,'#5C6FA6','#B9A7E0'],[.82,'#8E9BD0','#EBCBE0'],[1,'#F2B8A8','#FFF1D2']];
CH[1]={guide(){const s=this,mv=Math.abs(P.v)>12;if(s.st)return{};const G=npGuide(s);if(G)return G;if(s.run<1.7)return{t:'Kapıya yürü.'};return{a:'Bekle',hot:!s.b||mv,t:mv&&s.run>2?'Kapı kaçıyor. Bekle.':'',f:'Bekle.'}},
init(){const D=Math.min(560,VW*.52);const c=clusters().length;Object.assign(this,{fin:0,D,d:D,st:0,tx:120,tv:0,b:0,fl:cl(c+2,4,8),wt:0,run:0,np:npMk(['seed',500],['key',790])});P.x=300;P.stone=1;P.min=-1e9;camSet(P.x+D*.35);after(3.4,()=>hint('İleride bir kapı var.'))},
up8(dt){const s=this;moveP(dt,egy);const tam=s.np.every(n=>n.d);if(!s.st)npUp(s,dt);const mv=Math.abs(P.v)>12;
 if(s.st==0){if(mv){s.d=Math.min(s.D*1.14,s.d+Math.max(P.v,40)*dt*.34);if(tam)s.run+=dt;s.wt=0}else if(s.run>1.7){s.wt+=dt;if(s.wt>.5)s.d-=s.D/(inp.hold>0?10:13)*dt}
  const k=s.np[1];k.yr=0;if(k.d){if(!k.bas){k.bas=1;after(.9,()=>{if(s.st==0)P.target=P.x+430})}const f=P.x-86-k.x,hz=f>0?Math.min(150,f*2+30):mv&&P.dir>0&&f>-190?70:0;if(hz>4&&!(f>0&&f<4)){k.x+=hz*dt;k.yr=1}if(s.run>1.5&&!k.s){k.s=1;say('“Kapı bizden kaçıyor. Biraz bekleyelim.”',4.4)}}
  if(s.d<=2){s.st=1;s.s1=0;C.fin=1;P.lock=1;P.target=null;Snd.bell(293.7,.12);Snd.flute(587,.08,3.5);say('“Kilidi yokmuş ki. Zamanı varmış.”',4.4);after(3.6,()=>{fadeTo=1;fadeK=.7});after(5.4,()=>go(12))}}
 else s.s1+=dt;
 P.ip=s.np[0].d&&!s.np[0].pass?1:0;
 s.b=1-s.d/s.D;s.p=ease(s.p||0,cl(s.b),2.5,dt);if(s.st==0)s.dx=P.x+s.d;
 const tw=P.x-300;s.tv=ease(s.tv,cl((tw-s.tx)*.5,-46,46)*(Math.abs(tw-s.tx)>60?1:0),2,dt);s.tx+=s.tv*dt;camGo(s.st?P.x+s.D*.34:P.x+s.D*(VW<800?.44:.35),dt,2.4);snd.breath=.5},
draw(){const s=this,p=s.p||0;let i=0;while(i<SK.length-2&&p>SK[i+1][0])i++;const u=cl((p-SK[i][0])/(SK[i+1][0]-SK[i][0])),a=mix(SK[i][1],SK[i+1][1],u),b=mix(SK[i][2],SK[i+1][2],u),nt=ss(.35,.6,p)*(1-ss(.8,1,p));sky(a,b);$('say').classList.toggle('l',nt>.55);
 for(let k=0;k<46;k++){const X=(k*173.3%1000)/1000*VW+camX,Y=camY+(k*97.7%560)*VH/900;dot((X-camX+T*2*(1+k%3))%VW+camX,Y,1.2+k%3*.7,`rgba(255,255,255,${nt*(.5+.5*Math.sin(T*1.5+k))})`)}
 const sa=lerp(-.2,1.25,ss(0,.42,p)),sx=camX+VW*.66;if(p<.5)glow(sx,camY+VH*(.36+sa*.32),300,'#FFF3D4',.85);else glow(sx-60,camY+VH*(.75-ss(.75,1,p)*.3),360,'#FFF3D4',ss(.75,1,p)*.9);if(nt>0){const my=camY+VH*(.3-.06*p);glow(camX+VW*.3,my,110,'#ffffff',nt*.6);dot(camX+VW*.3,my,26,`rgba(255,250,235,${nt})`)}
 layer(0,EL[0]);band(470,70,b,.55);layer(1,EL[1]);if(nt>0){cx.fillStyle=rg('#5C6FA6',nt*.24);cx.fillRect(camX,camY,VW,VH)}
 const gate=(x,y,k,al)=>{cx.save();cx.globalAlpha*=al;glow(x,y-200*k,240*k,'#FFF3D4',.75);im('horn',x+76*k,y+12*k,.92*k);im('horn',x-76*k,y+12*k,.92*k,{f:-1});cx.restore()};
 {const kk=VW<800?.72:1,fl=s.st==0&&Math.abs(P.v)>12?Math.abs(Math.sin(T*9))*5:0;gate(s.dx||0,egy(s.dx||0)+26-fl,kk,1)}ground(egy,mix(AQ,JD,.42),mix(AQ,JD,.62));cimen(egy,mix(AQ,JD,.75),mix(AQ,JD,.55),32);if(p<.5)isik(sx,camY+VH*.1,'#FFF3D4',.14*(1-p*2));toz(12);
 npDraw(s,egy);const tx=s.tx,ty=egy(tx)-6+Math.sin(T*3)*(Math.abs(s.tv)>5?1.5:0);im('turtle',tx,ty,.82,{f:-1});for(let k=0;k<s.fl;k++){const g=ss(k/s.fl*.7+.06,k/s.fl*.7+.34,p)||.08,X=tx+(k-(s.fl-1)/2)*(118/s.fl)*1.05,b0=ty-80+Math.pow((X-tx)/62,2)*20,h=(16+((k*37)%26))*g+3,w=Math.sin(T*1.1+k)*3;line([X,b0+4,X+3,b0-h*.5,X+w,b0-h],3,JD);im(k%2?'fpink':'fwhite',X+w,b0-h,.85*g)}
 if(P.ip){const a=s.np[0].x+52,b=P.x-37*P.dir,y0=egy(a)-52,y1=P.y-50,n=26,yer=1-Math.exp(-Math.abs(b-a)/160);cx.strokeStyle='#E07A66';cx.lineWidth=3;cx.lineCap=cx.lineJoin='round';cx.beginPath();cx.moveTo(a,y0);for(let i=1;i<=n;i++){const u=i/n,x=lerp(a,b,u),h=Math.max(Math.pow(1-u,9),Math.pow(u,9))*yer;cx.lineTo(x,lerp(lerp(y0,y1,u),lerp(egy(x)+9+Math.sin(x*.05)*3,u<.5?y0:y1,h),yer))}cx.stroke()}
 filiz(P);if(inp.hold>0)ringP(P.x,P.y-52,cl(inp.hold)*.6);if(nt>0){cx.fillStyle=rg('#3B4E86',nt*.20);cx.fillRect(camX,camY,VW,VH);if(p>.5)for(let k=0;k<9;k++)glow(P.x-260+k*74+Math.sin(T*.7+k)*22,430-((k*53)%130)+Math.sin(T*.9+k*2)*14,13,SUN,nt*(.5+.5*Math.sin(T*2+k*1.7)))}ferns(1000)}};
// ============ 3 NEHİR
const RX=[980,2050],ngy=sw(x=>519+6*Math.sin(x*.005)+205*ss(RX[0]-30,RX[0]+230,x)*(1-ss(RX[1]-240,RX[1]+20,x))),surf=x=>lerp(552,512,cl((x-RX[0])/(RX[1]-RX[0])))+br(x)*.6;
const NL=[L(wave(300,46,2,0),mix(AQ,FOG,.5),FOG,.1),L(wave(420,30,2,3),mix(AQ,JD,.16),mix(AQ,FOG,.3),.3)];
CH[2]={guide(){const s=this;const G=npGuide(s);if(G)return G;if(s.st)return{f:'Sağa yürü.'};if(!s.inw)return C.age<7?{t:'Karşı kıyıya geç.'}:{f:'Sağa yürü.'};if(s.ta)return{f:'Sağa yürü.'};return s.zor?{a:'Suya bırak',k:'zor',hot:1}:{a:'Suya bırak',b:'Yanında taşı',k:'tas',hot:1,bf:()=>s.tasi()}},
tasi(){const s=this;s.ta=1;s.sl=0;s.try=0;P.lock=0;say('Ağır. Ama yürüyebiliyorsun.',3.6);Snd.pluck(98,.2)},
init(){mem.tas={m:'ani',...mem.tas};Object.assign(this,{ta:0,zor:0,dip:0,fin:0,open:0,st:0,try:0,fl:0,k:0,wt:0,inw:0,keepArm:1,np:npMk(['cloud',560],['mercan',810],['bowl',2330]),sx:0,sy:0,m:0,it:null,drops:[...Array(44)].map((_,i)=>({x:RX[0]+Math.random()*1070,o:Math.random(),v:40+Math.random()*50}))});P.x=330;P.stone=1;camSet(P.x+60);after(3.4,()=>hint('Suyun hangi yöne aktığına bak.'));after(9,()=>hint(''))},
up8(dt){const s=this,inw=P.x>RX[0]+70&&P.x<RX[1]-10;s.inw=inw;if(inw)s.wt+=dt;s.wet=ease(s.wet||0,inw?1:0,3,dt);P.sp=s.st==0&&inw?(s.ta?78:88):155;if(s.ta&&P.x>1560&&!s.dip&&txt.say>1e8){s.dip=1;say('Dipte başkalarının taşları da var.',4)}if(s.st>0&&P.x>2480&&P.x<2560&&txt.say>1e8)V.come('n','“Kuyruğuma selam söyle.”',{g:2});P.max=s.st==0?RX[1]-205:2800;P.tas2=s.np[1].d&&!s.np[1].pass&&s.st==0?1:0;if(s.np[1].d&&!s.np[1].pass&&!s.kd){s.kd=1;after(4,()=>YP.ekle('mercan2','b',810,P.y-120))}moveP(dt);npUp(s,dt);const gy=ngy(P.x);if(s.st>0)s.fl=Math.min(1,s.fl+dt*.42);const e=s.fl*s.fl*(3-2*s.fl),fy=Math.min(gy,surf(P.x)+22+Math.sin(T*1.6)*4);P.y=P.x>RX[0]-20&&P.x<RX[1]?lerp(gy,fy,e):gy;
 if(s.st==0&&P.x>=P.max-3){s.try+=dt;if(s.try>.3&&!s.sl){s.sl=1;P.lock=1;s.ta=0;s.zor=1;say('Bırakmazsan karşıya geçemezsin.',3.6);}}
 if(s.sl){P.x-=95*dt*Math.max(0,1-s.sl/1.6);s.sl+=dt;if(s.sl>1.7){s.sl=0;s.try=0;P.lock=0;P.target=null}}
 if(s.st==0){P.arm=ease(P.arm,inp.hold>0?1:0,2.5,dt);if(inp.hold>0&&inw&&!s.ta){s.open+=dt;if(s.open>1.4){s.st=1;s.iki=P.tas2;s.sx=P.x+36*P.dir;s.sy=P.y-74;s.t=0;P.stone=0;Snd.bell(493.9,.13);[0,1,2,3].forEach(i=>Snd.pluck(Snd.N[i+1],.12,i*.2,.3+i*.28));hint('');say('');P.pop=1;after(3,()=>say(s.iki?'Taşlar batmadı.':'Taş batmadı.',3.4));after(8.4,()=>say('“Ben de bir tane bırakayım.”',4));after(4.5,()=>{s.it=0})}}else{s.open=Math.max(0,s.open-dt);if(inp.hold>1.6&&!inw&&P.x<RX[0]&&!s.w&&!npNear(s)&&P.x>930){s.w=1;say('Burada değil.',2.6)}}}
 else{s.t+=dt;P.arm=ease(P.arm,0,1.2,dt);const g=ss(0,2.6,s.t);s.sx+=dt*lerp(6,215,ss(1,5,s.t));s.sy=lerp(s.sy,surf(s.sx)-6-Math.max(0,s.sx-RX[1])*.28,1-Math.exp(-dt*1.1*g))}
 if(s.it!=null)s.it+=dt;if(P.x>2640)finish('Bıraktığın kaybolmadı.\nPeki nehir onu nereye götürüyor?');
 camGo(s.st&&s.t<4.5?P.x+150:P.x+P.dir*VW*.08,dt,1.6);snd.water=.012+.05*cl(1-Math.max(0,RX[0]-P.x)/700)*(P.x>RX[1]?.6:1);snd.breath=.35},
draw(){const s=this;sky('#E4F4F3',mix(AQ,FOG,.4));glow(camX+VW*.76,camY+VH*.18,340,SUN,.8);kuslar(.16);layer(0,NL[0]);band(400,90,FOG,.6);layer(1,NL[1]);
 // uzaktaki nehir yokuş yukarı
 cx.save();const o=camX*.72+260;cx.translate(o,0);const R=x=>470-ss(300,1500,x)*250-26*Math.sin(x*.006);for(const[w,c]of[[1,'#7FD0D3'],[.55,'#A5E3E2']]){cx.fillStyle=c;cx.beginPath();for(let x=-1300;x<=1900;x+=20)cx[x>-1300?'lineTo':'moveTo'](x,R(x)-w*lerp(34,3,ss(100,1500,x)));for(let x=1900;x>=-1300;x-=20)cx.lineTo(x,R(x)+w*lerp(34,3,ss(100,1500,x)));cx.fill()}for(let i=0;i<26;i++){const x=-200+((i*73+T*46)%1800),w=lerp(24,2,ss(100,1500,x));dot(x,R(x)+Math.sin(i*5)*w,2.2,'#ffffffd0')}cx.restore();band(505,70,FOG,.35);
 ground(ngy,mix(AQ,JD,.5),mix(JD,NV,.18));cimen(x=>x>RX[0]-20&&x<RX[1]+6?1e4:ngy(x),mix(AQ,JD,.85),mix(AQ,JD,.6),30);toz(12);isik(camX+VW*.76,camY+VH*.05,'#FFF6DC',.1);for(const x of[1150,1290,1480,1640,1800])im('fern',x,ngy(x)+8,.62,{r:.14*Math.sin(T*.8+x),a:.55});
 golge(810,ngy(810),110,.25);im('mercan',810,ngy(810)+3,.88,{sy:1+B*.012});im('bush',930,ngy(930)+4,.55);im('tree',2500,ngy(2500)+4,1.5);im('bush',2600,ngy(2600)+4,.8);npDraw(s,ngy);if(s.ta||s.zor)for(let i=0;i<9;i++){const x=1240+i*74,y=ngy(x)-7;im('stone0',x,y,.7+(i%3)*.16,{r:i});glow(x,y,34,'#ffffff',.25+.25*Math.sin(T*1.3+i*2))}
 filiz(P);if(s.st==0&&P.arm>.05)ringP(P.x+30*P.dir,P.y-74,P.arm*.7);
 // su
 cx.beginPath();cx.moveTo(RX[0]-10,surf(RX[0]));for(let x=RX[0]-10;x<=RX[1]+16;x+=14)cx.lineTo(x,surf(x)+Math.sin(x*.02-T*1.7)*3.4);for(let x=RX[1]+16;x>=RX[0]-10;x-=14)cx.lineTo(x,Math.max(ngy(x),surf(x))+1);cx.closePath();const g=cx.createLinearGradient(0,520,0,730);g.addColorStop(0,'rgba(150,222,222,.62)');g.addColorStop(1,'rgba(95,184,192,.66)');cx.save();cx.fillStyle=g;cx.fill();cx.clip();cx.lineWidth=2;for(let r=0;r<7;r++)for(let k=0;k<34;k++){const x=RX[0]-30+((k*34+(r%2)*17+T*26)%1130),y=surf(x)+20+r*26;cx.strokeStyle=`rgba(235,252,250,${.42-r*.045})`;cx.beginPath();cx.arc(x,y,12,-1.2,1.2);cx.stroke()}for(const d of s.drops){const x=RX[0]+((d.x-RX[0]+T*d.v)%1070);dot(x,surf(x)+12+d.o*150,1.4+d.o*2,'rgba(255,255,255,.55)')}cx.restore();cx.strokeStyle='#F4FFFDd0';cx.lineWidth=3;cx.beginPath();for(let x=RX[0]-6;x<=RX[1]+10;x+=14)cx.lineTo(x,surf(x)+Math.sin(x*.02-T*1.7)*3.4);cx.stroke();
 if(s.st){glow(s.sx,s.sy,130,'#F4FFF6',.9);im('stone0',s.sx,s.sy,1.25,{r:s.t});if(s.iki)im('stone1',s.sx-46,s.sy+4+Math.sin(T*2)*3,1.1,{r:-s.t});for(let k=1;k<6;k++)dot(s.sx-k*17,s.sy+k*3+Math.sin(T*4+k)*5,3.4-k*.45,'#F4FFF6')}
 if(s.it!=null&&s.it<14){const X=852+s.it*s.it*11+s.it*26,Y=X<RX[0]?lerp(452,surf(RX[0]),ss(852,RX[0],X)):surf(X)-4;glow(X,Y,60,SUN,.8);dot(X,Y,13,'#EFA07E');dot(X-4,Y-4,3,'#ffffffc0')}
 puffs(.10);ferns(1100,200)}};
// ============ 4 DANS
// Halkadaki yerler. İyi geldiklerin (yeşil yaprak) ve Radyo Baş gelir, ötekilerin yeri boş kalır. Son yer Filiz'in.
const HLK=['radio','clock','shy','seed','key','cloud','mask','mercan','bowl','lamp','filiz'],HN=HLK.length,HR={radio:CU,clock:'#6F9BE0',shy:'#8FCFA8',seed:'#F0B7A4',key:'#A99BD8',cloud:SUN,mask:'#D3AECB',mercan:'#8FD8D2',bowl:'#EF9A86',lamp:'#3B5C92',filiz:BODY};
function halkaci(id,y,s){cx.save();cx.scale(s,s);if(id=='radio')radioM(0,y/s,1,0,0,{n:6});else if(id=='mercan')im('mercan',0,y/s,.5);else np(id,0,y/s,1,{ns:1,noK:1,dim:1});cx.restore()}
CH[3]={guide(){const s=this;if(s.st<0)return npGuide(s)||(C.age<7?{t:'Müziğe doğru yürü.'}:{f:'Sağa yürü.'});if(s.st==1)return{a:'Tık',b:'Tak',bf:()=>s.hit(1),hot:!s.beats.length,t:'Bir ritim tut.',p:[Math.min(8,s.beats.length),8]};if(s.st==2&&s.bn>9)return{a:'Katıl',hot:1,f:'Halkaya katıl.'};return{}},
press(){if(this.st!=1)return false;this.hit();return true},
init(){BR=0;Object.assign(this,{fin:0,st:-1,mu:2,pat:[],np:npMk(['shy',-330],['mask',-10]),beats:[],rot:0,rt:0,hop:0,nx:0,iv:.8,ql:0,q:.30,up:0,eye:0,lid:0,bn:0,px:0,py:0});P.stone=0;P.x=-640;P.min=-700;P.max=400;camSet(P.x+60);snd.music=false;$('say').classList.remove('l')},
var(id){if(id=='radio'||id=='seed'||id=='key')return 1;const n=this.np.find(n=>n.id==id);return n?n.d&&!n.pass?1:0:mem.yl[id]=='a'?1:0},
beat(){const s=this;s.rt+=.21;s.hop=1;const m=[0,2,4,3,1,3,4,5,4,2],tk=s.pat[s.bn%8]||0;Snd.pluck(Snd.N[m[s.bn%10]]/(tk?4:1),tk?.26:.18,Math.sin(s.bn));if(s.bn%4==0)Snd.pluck(98,.2);if(s.bn%4==2)Snd.pluck(Snd.N[m[s.bn%10]],.09,.4);s.bn++},
tap(x){if(this.st<0)P.target=x},hit(k=0){const s=this;if(s.st!=1)return;altF=()=>s.hit(1);s.pat.push(k);s.beats.push(T);s.beat();if(s.beats.length==1)hint('Doğru ritim yok. Seninki var.');if(s.beats.length>=8){const d=[];for(let i=1;i<s.beats.length;i++)d.push(s.beats[i]-s.beats[i-1]);d.sort((a,b)=>a-b);s.iv=cl(d[d.length>>1],.32,1.6);s.st=2;s.nx=s.iv;hint('');after(1.4,()=>{say('“Bu boşluk senin yerin.”',4.5);hint('Basılı tut, katılsın.')})}},
up8(dt){const s=this,X=700-Math.min(345,VW*.45);if(s.st<0){moveP(dt);npUp(s,dt);s.mu-=dt;if(s.mu<0){s.mu=.9;s.mi=(s.mi||0)+1;Snd.pluck(Snd.N[[0,2,4,3][s.mi%4]]/2,.03+.11*cl(1-(700-P.x)/1300),.6)}if(P.x>210){s.st=0;s.walk=1;P.lock=1;P.target=null;}}else for(const n of s.np)n.w=n.d&&!n.pass?Math.min(1,(n.w||0)+dt*.28):0;if(s.walk&&s.st==0){P.v=110;P.dir=1;P.x+=P.v*dt;P.ph+=P.v*dt*.062;if(P.x>=X){P.x=X;P.v=0;s.st=1;hint('Dokun. Ritim senin.')}}
 if(s.st>=2&&s.st<5){s.nx-=dt;if(s.nx<=0){s.nx+=s.iv;s.beat()}}
 s.hop=Math.max(0,s.hop-dt/Math.min(.5,s.iv*.9));s.rot=ease(s.rot,s.rt,7,dt);
 if(s.st==2){if(inp.hold>0&&s.bn>9){s.jo=(s.jo||0)+dt;P.arm=ease(P.arm,1,3,dt);if(s.jo>1.1){s.st=3;s.t=0;s.jx=P.x;s.jy=P.y;hint('');Snd.flute(587,.08,3)}}else s.jo=0}
 if(s.st>=3){s.t+=dt;s.join=ss(0,1.8,s.t);s.up=ss(5.2,10.4,s.t);if(s.t>1.6&&!s.yz){s.yz=1;const k=HLK.filter(id=>id!='filiz'&&!s.var(id)).length;say(k?k>1?'Gelmeyenlerin yeri boş kaldı.':'Gelmeyenin yeri boş kaldı.':'Herkes geldi.',4)}s.eye=ss(7.6,11.4,s.t);if(s.st==3&&s.t>11){s.st=4;Snd.bell(196,.16);Snd.flute(293.7,.09,4)}if(s.st==4&&s.t>17.5){s.st=5}if(s.st==5){s.lid=ss(17.5,19.4,s.t);if(s.t>20)finish('Yerin hep oradaydı.\nPeki seni kim gördü?')}}
 s.lid2=s.st==4&&s.t>14&&s.t<14.5?Math.sin((s.t-14)*TAU):0;
 const tx=cl((inp.x/W-.5)*2,-1,1),ty=cl((inp.y/H-.5)*2,-1,1);s.px=ease(s.px,tx,3,dt);s.py=ease(s.py,ty,3,dt);if(!s.walk||s.st<3)P.y=512;if(s.st<0)camGo(Math.min(P.x+VW*.1,700),dt,1.8);else camGo(700,dt,2);snd.breath=.45+s.eye},
draw(){const s=this,CX=700,u=s.up||0,cy0=lerp(500,camY+VH*.5,u),k=Math.max(.6,Math.min(VW/1230,1.05)),Rr=lerp(Math.min(270,VW*.36),196*k,u),q=lerp(.30,1,u);
 sky(mix('#B9A7E0',FOG,.35),mix('#B9A7E0',FOG,.75));for(let i=0;i<60;i++)dot(camX+(i*211.7%1000)/1000*VW,camY+(i*137.1%1000)/1000*VH,1.4+i%3,`rgba(255,255,255,${.35+.35*Math.sin(T+i)})`);
 // ters duran gökyüzü: yerde bulutlar
 if(u<1){cx.save();cx.globalAlpha=1-u;const g=cx.createLinearGradient(0,470,0,900);g.addColorStop(0,'#E3DCF4');g.addColorStop(1,'#CFC2EC');cx.fillStyle=g;cx.beginPath();cx.ellipse(camX+VW/2,560,Math.max(VW*.66,520),150,0,Math.PI,TAU);cx.fill();cx.fillRect(camX,558,VW,700);for(let i=0;i<6;i++)glow(camX+((i*260+T*7)%(VW+300))-150,640+i%3*70,120,'#ffffff',.55);cx.fillStyle='#ffffff66';cx.beginPath();cx.ellipse(CX,506,Rr*1.36,Rr*1.36*.3,0,0,TAU);cx.fill();s.np.forEach(n=>{if(!(n.w>0))np(n.id,n.x,514,n.e)});cx.restore()}
 const ew=590*k,eh=345*k*s.eye*(1-s.lid)*(1-Math.abs(s.lid2)*.92);
 cx.save();if(s.eye>0){cx.save();cx.beginPath();cx.moveTo(CX-ew,cy0);cx.bezierCurveTo(CX-ew*.55,cy0-eh*1.33,CX+ew*.55,cy0-eh*1.33,CX+ew,cy0);cx.bezierCurveTo(CX+ew*.55,cy0+eh*1.33,CX-ew*.55,cy0+eh*1.33,CX-ew,cy0);cx.save();cx.globalAlpha=ss(0,.25,s.eye);cx.lineWidth=9;cx.strokeStyle=mix('#B9A7E0',NV,.35);cx.lineJoin='round';cx.stroke();cx.restore();if(s.eye>.97)cx.clip();const g=cx.createLinearGradient(0,cy0-eh,0,cy0+eh);g.addColorStop(0,'#E9EEF0');g.addColorStop(.3,'#FBFDFB');g.addColorStop(1,'#E6E6EC');cx.fillStyle=g;cx.save();cx.globalAlpha=ss(0,.3,s.eye);cx.fill();cx.restore()}
 const ex=s.px*46*k*s.eye,ey=s.py*26*k*s.eye;cx.translate(ex,ey);
 if(u>0)im('iris',CX,cy0,k,{a:ss(.35,1,u),r:s.rot*.25});if(s.eye>0||u>.6){const pr=lerp(60,102,s.eye)*k*(1+.05*Math.sin(T*.9)+s.hop*.04);cx.save();cx.globalAlpha*=ss(.5,1,u);dot(CX+ex*.35,cy0+ey*.35,pr,NV);glow(CX+ex*.35-pr*.4,cy0+ey*.35-pr*.42,pr*.55,'#ffffff',.95);cx.restore()}
 // boş yerler ışıklı birer halka, gelenler el ele
 const pos=a=>[CX+Math.cos(a)*Rr,cy0+Math.sin(a)*Rr*q],aci=i=>s.rot+i*TAU/HN,flat=1-ss(.45,.75,u),tp=ss(.45,.75,u),S=lerp(VW<800?.5:.62,.56*k,u),S2=S*lerp(1,.9,tp);
 const el=HLK.map((_,i)=>{const p=pos(aci(i+.5));return[p[0],p[1]-52*S/.62*flat]});
 const ds=HLK.map((id,i)=>({id,i,a:aci(i)})).sort((a,b)=>Math.sin(a.a)-Math.sin(b.a));
 for(const{id,i,a}of ds){let[x,y]=pos(a);const fz=id=='filiz',n=s.np.find(n=>n.id==id),w=fz?s.join||0:n?ss(0,1,n.w||0):s.var(id);
  if(w<1&&(fz||!s.var(id))){const z=.5+.5*Math.sin(T*2+i),A=(fz&&s.st>=2?1:.62)*(1-w);cx.save();cx.globalAlpha*=A;cx.strokeStyle='#ffffff';cx.lineWidth=2.6;cx.setLineDash([7,7]);cx.beginPath();cx.ellipse(x,y,30*S/.62,30*S/.62*lerp(.32,1,u),0,0,TAU);cx.stroke();cx.setLineDash([]);if(fz)glow(x,y-34*flat,64,'#ffffff',.5+.4*z);cx.restore()}
  if(w<=0)continue;const h=Math.abs(Math.sin(s.hop*Math.PI))*13,yr=w<1&&!fz?Math.abs(Math.sin(T*9))*5:0;if(w<1){x=lerp(fz?s.jx:n.x,x,w);y=lerp(fz?s.jy:514,y,w)}
  const sy=y-h*flat-78*S*flat;
  if(w>.85)for(const E of[el[(i+HN-1)%HN],el[i]])line([x,sy,(x+E[0])/2,sy+(E[1]-sy)*.6,E[0],E[1]],6.5*lerp(1,k,u),HR[id]);
  const sc=lerp(1,S,w),sf=lerp(1,S*1.05,w);
  if(flat>0){cx.save();cx.globalAlpha*=flat;cx.translate(x,y-h-yr);cx.rotate(Math.sin(s.bn*Math.PI/2+i)*.05*s.hop);if(fz)filiz({x:0,y:0,dir:1,yap:1,v:0},{s:sf*1.12,ns:1});else halkaci(id,0,sc);cx.restore()}
  if(tp>0){cx.save();cx.globalAlpha*=tp;cx.translate(x,y);cx.rotate(a-Math.PI/2);if(fz)filiz({x:0,y:74*S2,dir:1,yap:1,v:0},{s:S2*1.12,ns:1});else halkaci(id,74*S2,S2);cx.restore()}}
 cx.restore();if(s.eye>0)cx.restore();
 if(s.st<3)filiz(P,{s:1});if(s.st==2&&inp.hold>0)ringP(P.x,P.y-52,cl(inp.hold));if(s.fin&&s.lid>=1){cx.strokeStyle=mix('#B9A7E0',NV,.45);cx.lineWidth=8;cx.lineCap='round';cx.beginPath();cx.moveTo(CX-ew,cy0);cx.quadraticCurveTo(CX,cy0+90*k,CX+ew,cy0);cx.stroke()}}};
// ============ 5 İZ
const igy=sw(x=>522+6*Math.sin(x*.0042)+3*Math.sin(x*.015)),IL=[L(wave(330,34,2,2.4),'#C4D8EA','#E6EFF7',.1),L(wave(440,16,3,.2),'#E3EEF7','#F6FAFC',.4)];
CH[4]={guide(){const s=this;if(s.map>.4)return{};const G=npGuide(s);if(G)return G;if(s.got)return{f:'Sağa yürü.'};if(P.x>2380)return{a:'Al',hot:1,f:'Taşı al.'};return C.age<8?{t:'İzleri takip et.'}:{f:'İzleri takip et.'}},
init(){const ko=mem.g.clock===0;NP.clock2.s1=ko?'“Bak, bu sefer yavaş yürüyorum.”':'“Artık hiç acelem yok.”';const c=clusters(),mp=x=>420+(x-330)*(1860/2620);Object.assign(this,{fin:0,pl:c.map(e=>({x:mp(e.x),tree:e.s>3.4,g:0})),got:0,map:0,pick:0,seen:0,np:npMk(['moon',980],['clock2',1880],['tek',2990])});this.np[1].e=1;let l=-1e9;this.pl=this.pl.filter(p=>p.x-l>70&&Math.abs(p.x-980)>150&&Math.abs(p.x-1880)>95&&(l=p.x));P.x=200;P.stone=0;camSet(P.x+60);P.max=3010;after(3.4,()=>hint('İzler senden önce gelmiş.'));after(8,()=>hint(''))},
up8(dt){const s=this;moveP(dt,igy);npUp(s,dt);const lk=inp.hold>0;s.lk=ease(s.lk||0,lk?1:0,3,dt);
 for(const p of s.pl){const d=Math.abs(p.x-P.x);if(d<150&&p.g<1){if(!p.g){Snd.pluck(Snd.N[(p.x|0)%5],.12,(p.x-P.x)/300);if(!s.seen){s.seen=1;say('Siste durduğun yerlerde bir şeyler büyümüş.',4.6);}else if(s.seen==1&&p.tree){s.seen=2;hint('');}}p.g=Math.min(1,p.g+dt*.6)}}
 if(P.x>1300&&hintS)hint('');
 if(P.x>1400&&P.x<1790&&!npNear(s)&&txt.say>1e8)V.come('i','“Nereye gidiyorsan oradan geliyorum.”',{g:3});
 if(!s.got){if(P.x>2440)P.max=2470;if(P.x>2380){if(!s.a){s.a=1;say('Bu senin taşın.',3.4);hint('Basılı tut, alsın.')}if(lk&&P.x>2370){s.pick+=dt;P.arm=ease(P.arm,1,3,dt);if(s.pick>1){s.got=1;P.stone=2;P.max=2905;P.pop=1;hint('');Snd.bell(659,.12);Snd.pluck(329.6,.2);s.c0=T;say(tasTur()=='isik'?'Anın bir ışığa dönmüş.':'Korkun bir tüy kadar hafif.',4)}}}}
 else P.arm=ease(P.arm,0,2,dt);
 const tg=s.np[2];if(tg.d&&!s.tk){s.tk=1;P.lock=1;if(tg.pass)after(3.4,()=>finish('Bir yol yürüdün.\nPeki yanındaki kimdi?'))}
 if(s.tk&&!tg.pass&&!s.fin){if(1)s.map=Math.min(1,s.map+dt*(s.map>.2?.13:.3));else s.map=Math.max(0,s.map-dt*.4);if(s.map>.5&&!s.m1){s.m1=1;hint('');P.lock=1;say('İki yol. Adım adım aynı.',5.5)}if(s.map>=1){s.mt=(s.mt||0)+dt;if(s.mt>3.2)finish('Bir yol yürüdün.\nPeki yanındaki kimdi?')}}
 camGo(s.tk?2900:P.x+P.dir*VW*.08,dt,1.7);snd.breath=.4;snd.water=.03*cl(1-Math.abs(P.x-2560)/500)},
draw(){const s=this;sky('#DDEBF7','#F8FAFA');glow(camX+VW*.2,camY+VH*.2,360,'#FFF3D4',.9);layer(0,IL[0]);band(430,80,'#F6FAFC',.75);layer(1,IL[1]);kuslar(.14);isik(camX+VW*.2,camY+VH*.05,'#FFF9E4',.2);
 ground(igy,'#EDF4F9','#D3E3EF',{duz:1});
 cx.save();cx.beginPath();cx.rect(camX,camY,VW,VH);cx.clip();cx.lineWidth=2;for(let r=0;r<11;r++){const w=52+r*13,y0=22+r*r*3.2+r*15,o=camX*(-.05*r),n0=Math.floor((camX-o)/w)-1;cx.strokeStyle=`rgba(176,205,228,${.6-r*.03})`;for(let k=n0;k*w+o<camX+VW+w;k++){const x=k*w+(r%2)*w/2+o;cx.beginPath();cx.arc(x,igy(x)+y0,w*.5,.25,2.9);cx.stroke()}}cx.restore();
 // önden giden izler
 for(let i=0;i<112;i++){const x=150+i*25,a=ss(330,180,x-P.x);if(x<camX-30||x>camX+VW+30||x>2930||a<=0||s.np[0].pass&&x<P.x&&x>700&&x<1500)continue;const f=x>P.x;cx.fillStyle=rg(f?'#8FA9C4':NV,a*(f?.5:.62));cx.beginPath();cx.ellipse(x,igy(x)+(i%2?9:15),8,3.6,0,0,TAU);cx.fill();cx.fillStyle=rg('#ffffff',a*.75);cx.beginPath();cx.ellipse(x+13,igy(x)+(i%2?27:33),8,3.6,0,0,TAU);cx.fill()}
 for(const p of s.pl){if(p.g<=0||p.x<camX-90||p.x>camX+VW+90)continue;const y=igy(p.x),e=ss(0,1,p.g);if(p.g<1)glow(p.x,y-40,110*e,SUN,.6*(1-p.g));if(p.tree)im('tree',p.x,y+3,1.55*e,{r:Math.sin(T*.8+p.x)*.02});else for(let k=0;k<3;k++){const X=p.x+(k-1)*19,h=(20+k*37%17)*e;line([X,y+4,X+2,y-h*.5,X+Math.sin(T+k)*2,y-h],3,JD);im(k%2?'fwhite':'fpink',X+Math.sin(T+k)*2,y-h,.95*e)}}
 // dere
 cx.fillStyle='#9ADADC';cx.beginPath();cx.moveTo(2540,igy(2540)+3);cx.quadraticCurveTo(2585,igy(2585)-3,2630,igy(2630)+3);cx.bezierCurveTo(2590,610,2760,650,2720,780);cx.bezierCurveTo(2690,900,2800,1000,2800,1300);cx.lineTo(2440,1300);cx.bezierCurveTo(2440,1000,2470,900,2520,780);cx.bezierCurveTo(2560,680,2470,610,2540,igy(2540)+3);cx.closePath();cx.fill();cx.strokeStyle='#ffffffb0';cx.lineWidth=2;for(let i=0;i<14;i++){const y=540+((i*37+T*26)%520);cx.beginPath();cx.arc(2606+Math.sin(i*3)*34,y+30,11,.3,2.8);cx.stroke()}
 if(!s.got){const y=igy(2508)-9;glow(2508,y,90,'#ffffff',.6+.3*B);tasCiz(tasTur(),2508,y,1.15)}if(s.c0&&T-s.c0<4){const u=(T-s.c0)/4;for(let i=0;i<12;i++){const a=i*TAU/12+u;glow(P.x+Math.cos(a)*u*190,P.y-70+Math.sin(a)*u*130,22,SUN,1-u)}}
 im('tree',1945,igy(1945)+4,1.9);npDraw(s,igy);im('tek',2990,igy(2990)+3,.92,{sy:1+B*.01});const ex=2990-6*.92+cl((P.x-2990)/60,-7,7),ey=igy(2990)-144*.92+2;dot(ex,ey,8.4,NV);dot(ex-3.4,ey-4,3,'#fff');if(Math.sin(T*.7)>.992){cx.fillStyle='#FBFDFB';cx.beginPath();cx.arc(2984.5,igy(2990)-131,19,0,TAU);cx.fill()}
 filiz(P);puffs(.12);
 if(s.map>0){const e=ss(0,.3,s.map),k=Math.min(1.25,VW*.92/490),mx=camX+VW/2-245*k,my=camY+VH*.5-150*k+(1-e)*60;cx.save();cx.globalAlpha=e;cx.fillStyle=rg('#F6FAFC',.6);cx.fillRect(camX,camY,VW,VH);im('map',mx,my,k);cx.translate(mx,my);cx.scale(k,k);const u=ss(.3,1,s.map),F=t=>[42+t*404,150+Math.sin(t*9)*46+Math.sin(t*21)*12-t*18];for(const[c,d]of[[NV,-11],[JD,11]])for(let i=0;i<46*u;i++){const t=i/46,p=F(t),n=F(t+.01),an=Math.atan2(n[1]-p[1],n[0]-p[0]);cx.save();cx.translate(p[0]-Math.sin(an)*d,p[1]+Math.cos(an)*d);cx.rotate(an);cx.fillStyle=c;cx.beginPath();cx.ellipse(0,i%2?2.4:-2.4,4.2,2,0,0,TAU);cx.fill();cx.restore()}for(const p of s.pl){const t=(p.x-200)/2700;if(t>u)continue;const a=F(t);im(p.tree?'tree':'fpink',a[0],a[1]-24,p.tree?.34:.5)}cx.restore()}
 ferns(1150,100)}};
// ============ 6 NEFES
CH[5]={keepArm:1,guide(){const s=this;switch(s.st){case 0:return P.x>-250?{a:'Al',hot:1,f:'Örtüyü al.'}:{f:'Sağa yürü.'};case 1:return Math.abs(P.x-165)<150?{a:'Ona ver',b:'Bende kalsın',hot:1,bf:()=>{s.sus=1}}:{f:P.x<165?'Sağa yürü.':'Geri dön.'};case 3:return P.x>GAP[1]?{}:C.go<6?{t:'Ondan önce karşıya geç.'}:{f:'Sağa yürü.'};case 4:return{a:'Ser',hot:1,f:'Örtüyü ser.'}}return{}},
init(){ECHO.forEach(e=>e.length=2);Object.assign(this,{fin:0,st:0,f:.35,k:0,g:null,gi:0,br:0,nr:[],rt:0,lie:1,lx:200,ld:1,lw:0,dn:0,end:0,sc:1,la:0,t:0,r:compress(mem.rec&&mem.rec.length>50?mem.rec:defRec(),16)});P.x=-330;P.stone=2;P.min=-420;camSet(P.x+80);P.max=-60;P.sp=172;after(3.4,()=>hint(''))},
up8(dt){const s=this;s.t+=dt;s.go=s.st==3?(s.go||0)+(txt.say<1e8?0:dt):0;if(s.st<8){moveP(dt);P.y=P.x>GAP[0]-60&&P.x<GAP[1]+50?516+Math.sin(T*1.4)*2:vgy(P.x)}
 if(s.st>=1){s.rt+=dt;if(s.rt>.1&&s.st<6&&s.nr.length<9000){s.rt-=.1;s.nr.push([Math.round(P.x),0])}}
 s.f=ease(s.f,s.st<1?.35:s.st>=7?.5:inp.hold>0?.5:.78,.6,dt);
 if(s.st==0){if(P.x>-250){if(!s.h)hint('Basılı tut, örtüyü alsın.'),s.h=1;if(inp.hold>0){s.k+=dt;P.arm=ease(P.arm,1,3,dt);if(s.k>.9){s.st=1;s.ct=0;P.max=290;hint('');Snd.flute(440,.08,3);}}else s.k=0}}
 if(s.st>=1&&s.st<6)P.cloak=Math.min(1,P.cloak+dt*.7);
 if(s.st==1&&P.x>-20&&!s.h2){s.h2=1;say(mem.g.cikar===0?'Labirentteki küçük. Tek başına çıkmış.':'Labirentteki küçük. Burada uyuyakalmış.',3.8);hint('Küçük biri uyuyor. Basılı tut.')}
 if(s.st==1&&Math.abs(P.x-165)<150&&(inp.hold>0||s.sus)){s.k2=(s.k2||0)+dt;if(s.k2>1.1){s.st=2;P.max=3720;P.stone=s.sus?2:0;mem.g.ver=s.sus?0:1;s.sg=T;hint('');Snd.bell(392,.12);if(s.sus)after(1.2,()=>say('Taşını sakladın. Küçük, kendi taşını buldu.',5));after(7,()=>{s.st=3;s.gi=0;Snd.pluck(392,.15)});after(12.5,()=>say('Bu adımları tanıyor musun?',4.4));after(18.5,()=>{if(s.st<5)say('Siste attığın adımlar bunlar.',4.4)})}}else if(s.st==1)s.k2=0;
 if(s.st>=3){s.lie=Math.max(0,s.lie-dt*.5);if(s.lie<=0&&s.gi<s.r.length-1){s.gi=Math.min(s.r.length-1,s.gi+dt*10);const e=s.r[s.gi|0],n=s.r[Math.min(s.r.length-1,(s.gi|0)+1)],x=Math.min(GAP[0]-50,lerp(e[0],n[0],s.gi%1));s.lv=(x-s.lx)/Math.max(dt,.001);if(Math.abs(s.lv)>8)s.ld=Math.sign(s.lv);s.lx=x;s.lh=e[1]}else if(s.br<1)s.lv=0;s.lph=(s.lph||0)+Math.abs(s.lv||0)*dt*.062}
 if(s.st==3&&P.x>1050&&!s.ec&&s.lie<=0){s.ec=1;0}
 if(s.st==3)for(const e of ECHO)if(P.x>e[1]&&!e[2]){e[2]=1;Snd.pluck(Snd.N[(e[1]/10|0)%6],.12,0)}
 if(s.st==3&&P.x>GAP[1]+70){s.st=4;hint('Basılı tut, örtüyü ser.')}
 if(s.st==4&&inp.hold>0&&P.x>GAP[1]+40){s.k3=(s.k3||0)+dt;P.arm=1;if(s.k3>.8){s.st=5;hint('');P.lock=1;P.dir=-1;P.x=Math.max(P.x,3440);Snd.flute(440,.08,3.5);say('Sisteki örtüyü sana gönderen sendin.',6)}}
 if(s.st==5){s.br=Math.min(1,s.br+dt*.42);if(s.br>=1){s.st=6;mem.nrec=s.nr;save();s.gi=Math.max(s.gi,s.r.length-60);P.lock=1;s.w=0}}
 if(s.st==6){P.cloak=Math.max(0,P.cloak-dt*.4);P.arm=ease(P.arm,0,2,dt);if(s.gi>=s.r.length-1){s.w+=dt;if(s.w>.8){const vv=s.lx<3560?150:0;s.lv=ease(s.lv||0,vv,4,dt);s.lx+=s.lv*dt;s.ld=1;if(s.lx>GAP[0]+130)P.gone=Math.min(1,(P.gone||0)+dt*.5);if(!vv&&s.lv<8){s.lb=(s.lb||0)+dt;if(s.lb>.5)s.ld=-1;if(s.lb>1&&!s.q1){s.q1=1;say('Seni göremiyor. Sen de görememiştin.',4.4);after(5.4,()=>{s.st=7;s.ld=1;two('Uyan','Kal',i=>choose(!i));say('İkisi de doğru.',1e7)})}}}}}
 // bitişler
 if(s.st==8){s.e+=dt;if(s.e>1.7&&!s.x){s.x=1;sonSec(0)}}if(s.st==9){s.e+=dt;P.sit=ss(0,1.5,s.e);if(s.e>8.4&&!s.x){s.x=1;sonSec(1)}}
 const la=s.st>=2&&s.st<4&&P.x<s.lx+400?P.x+60:P.x;camGo(s.st>=5?Math.max(GAP[1]-40,s.lx-20):s.st==1&&P.x>-60?Math.max(P.x,60)+60:la+P.dir*VW*.06,dt,1.5);snd.breath=s.st==8?1.8:.9;snd.stat=0},
draw(){const s=this;valley(s.f*.6);im('head',camX+VW*.5-(camX-3370)*.12+Math.max(300,VW*.3),452-B*6,.9,{a:ss(1400,3000,P.x)*(s.st>=5?1:.55)});band(530,90,FOG,.6);
 ground(vgy,mix(AQ,JD,.24),mix(AQ,FOG,.3));cimen(vgy,mix(AQ,JD,.5),mix(AQ,JD,.3));toz(16);im('bush',-140,vgy(-140)+4,1.05);if(s.st==0){cx.save();cx.translate(-140,vgy(-140)-58);cx.scale(1.15,.8);im('cloak',6,52,1);cx.restore();glow(-140,470,120,'#ffffff',.4+.2*B)}
 for(const[id,x]of[...ECHO,['clock',1330],['lamp',2000]]){const D=Math.abs(P.x-x),v=.2+.75*ss(330,90,D);np(id,x,vgy(x)-4,1,{a:v,s:.92,dim:D>330,far:1})}veil(s.br);
 if(s.st>=3)radioM(Math.min(Math.max(640,s.lx-125),GAP[0]-150),vgy(Math.min(Math.max(640,s.lx-125),GAP[0]-150)),1,s.lx>765?s.lv||0:0,s.lph||0,{a:.55,n:6});
 if(s.st>=1&&s.st<9||s.st==0||s.st==9){const X=s.lx,Y=X>GAP[0]-30&&X<GAP[1]+30?bridgeY(X):vgy(X);filiz({x:X,y:Y,dir:s.ld,leaf:1,v:s.lv||0,ph:s.lph||0,lie:s.lie,stone:s.st>=2?1:0},{a:s.st<1?0:.95});if(s.st>=2&&s.st<3)glow(X-40,Y-30,110,'#B8F2D2',cl(1-(T-s.sg)/4));if(s.lh&&s.lie<=0&&s.st<6)ringP(X,Y-52,.6)}
 if(!(P.gone>=1)||s.st==9){const a=s.st==9?1:1-(P.gone||0)*.82;if(P.cloak<1||s.st>=6){filiz({...P,cloak:0},{a:a*(1-P.cloak)})}if(P.cloak>0)filiz({...P,cloak:1},{a:a*P.cloak*.96});if(P.x>GAP[0]-60&&P.x<GAP[1]+50)glow(P.x,P.y+2,90,'#ffffff',.9)}
 if(inp.hold>0&&s.st<5)ringP(P.x,P.y-52,cl(inp.hold)*.7);puffs(.15+.2*s.f);fogHole(s.st>=5?GAP[1]-90:P.x,P.y-60,s.f*(s.st>=5?.7:1));if(s.st==9){cx.fillStyle=rg('#FBFDFC',ss(2.5,8,s.e));cx.fillRect(camX,camY,VW,VH)}else ferns()}};
function choose(k){const s=CH[5];if(C!=s||s.st!=7)return;$('two').classList.remove('s');say('');hint('');q=[];s.e=0;s.x=0;P.lock=1;Snd.init();if(k){s.st=8;fadeTo=1;fadeK=.8}else{s.st=9;P.gone=0;P.stone=0;P.v=0;P.target=null;after(1,()=>Snd.song(6,.95))}}
$('re').onclick=()=>{P.gone=0;go(-1)};

