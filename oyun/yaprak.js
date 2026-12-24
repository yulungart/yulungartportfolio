// Yapraklar: her seçim Filiz'in başında kalıcı bir yaprak olur. a: yeşil, b: altın.
// a (yeşil): ona iyi geldin. b (sarı): onu olduğu gibi bıraktın. Yaprak yalnız karakterlerden gelir.
// Taş: anıysa ışığa, korkuysa tüye dönüşür.
const YAZI={a:'Ona iyi geldin.',b:'Onu olduğu gibi bıraktın.'},YK=['clock','lamp','kucuk','cloud','mercan','mercan2','bowl','shy','mask','moon'],yazi=(id,k)=>id=='mercan2'?'Kendini düşünmedin.':YAZI[k];
const YP={u:null,z:0,yeni:{},
 list(){return Object.entries(mem.yl||{}).filter(e=>YK.includes(e[0]))},
 ekle(id,k,x,y){if(!YK.includes(id))return;const ilk=!this.list().length;mem.yl=mem.yl||{};delete mem.yl[id];this.u={id,k,x,y,t:0,ilk};this.bekle=[id,k];Snd.flute(k=='a'?587:659,.06,1.6);save()},
 kon(){const[id,k]=this.bekle;mem.yl[id]=k;this.sk=k;this.sy=yazi(id,k);this.yeni[id]=T;save();P.pop=1;this.p=T;Snd.bell(k=='a'?784:880,.08);[0,2,4].forEach((n,i)=>Snd.pluck(Snd.N[(n+(k=='a'?0:1))%6],.17,0,i*.11));this.sayac();const e=$('yap').lastChild;if(e)e.className+=' yeni'},
 hub(){return ch==12||ch==13?[P.x,P.y]:[P.x,P.y-(P.lie>.5?40:126)]},
 up(dt){const u=this.u;if(u){u.t+=dt;if(u.t>=1.35){this.u=null;this.kon()}}this.z=ease(this.z,u||T-(this.p||-9)<1.5?1:0,2.2,dt)},
 sayac(){const e=$('yap');e.innerHTML='';for(const[,k]of this.list()){const i=document.createElement('i');i.className=k;e.append(i)}e.setAttribute('aria-label',this.list().length+' yaprak')},
 draw(){const u=this.u;let[hx,hy]=this.hub();if(u){const q=ss(0,1.35,u.t),x=lerp(u.x,hx,q),y=lerp(u.y,hy,q)-Math.sin(q*Math.PI)*120;for(let i=0;i<9;i++){const w=cl(q-i*.028),X=lerp(u.x,hx,w),Y=lerp(u.y,hy,w)-Math.sin(w*Math.PI)*120;glow(X,Y,16-i,u.k=='a'?'#B8F2D2':SUN,.7*(1-i/9))}glow(x,y,70,u.k=='a'?'#B8F2D2':SUN,.9);im(u.k=='a'?'yapA':'yapB',x,y+16,1.5*Math.min(1,u.t*3),{r:u.t*5})}
  const d=T-(this.p==null?-9:this.p);if(d<1.5){const e=ss(0,1.5,d);glow(hx,hy,170,'#FFF6D8',.95*(1-e));for(let i=0;i<2;i++){cx.strokeStyle=`rgba(255,248,220,${.9*(1-e)})`;cx.lineWidth=5*(1-e)+1;cx.beginPath();cx.arc(hx,hy,20+e*(90+i*50),0,TAU);cx.stroke()}for(let i=0;i<14;i++){const a=i*TAU/14,r=30+e*110;dot(hx+Math.cos(a)*r,hy+Math.sin(a)*r+e*e*30,4.5*(1-e),i%2?'#FFF0B8':'#CFF5DE')}}
  if(d<3){const a=ss(0,.35,d)*(1-ss(2.4,3,d)),y=hy-(ch>11?64:92)-d*5,ko=ch==12;cx.save();cx.globalAlpha=a;cx.font='italic 25px Ov,sans-serif';cx.textAlign='center';const w=cx.measureText(this.sy).width;{const z=1+this.z*.2,sol=hx-(hx-camX)/z,sag=sol+VW/z;hx=cl(hx,sol+w/2+48,sag-w/2-28)}cx.fillStyle=ko?'#1D2C50E0':'#FBFDFBE8';cx.beginPath();cx.roundRect(hx-w/2-40,y-26,w+58,38,19);cx.fill();im(this.sk=='a'?'yapA':'yapB',hx-w/2-19,y+8,.5,{r:.3});cx.fillStyle=ko?'#fff':NV;cx.fillText(this.sy,hx+10,y);cx.restore()}}};
const SLOT=[0,-.55,.55,-1.05,1.05,-1.5,1.5,-.28,.28,-.8,.8,-1.28,1.28,-1.75,1.75,0];
function yapraklar(o={}){const L=YP.list();L.map((e,i)=>[e,i]).sort((a,b)=>Math.abs(SLOT[b[1]%16])-Math.abs(SLOT[a[1]%16])||a[1]-b[1]).forEach(([[id,k],i])=>{const d=T-(YP.yeni[id]==null?-9:YP.yeni[id]),e=d<0?1:d<1.6?1-Math.exp(-d*5)*Math.cos(d*9):1,on=i>6,a=SLOT[i%16];im(k=='a'?'yapA':'yapB',Math.sin(a)*3,-124+Math.abs(a)*4+(on?3:0),(on?.78:1)*Math.max(0,e),{r:a+Math.sin(T*1.2+i)*.035})})}
// ---- taş
const tasTur=()=>(mem.tas||{}).m=='korku'?'tuy':'isik';
function tasCiz(t,x,y,s=1,r=0){if(t=='isik'){glow(x,y,64*s,'#FFE9A8',.95);dot(x,y,11*s,'#FFF7DC');dot(x,y,7*s,'#fff')}else if(t=='tuy'){glow(x,y-16*s,44*s,'#ffffff',.6);im('tuy',x,y+8*s,.95*s,{r:.35+r+Math.sin(T*1.4)*.12})}else im('stone0',x,y,1.05*s,{r})}
