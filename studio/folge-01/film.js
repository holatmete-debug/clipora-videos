import * as T from 'three';import {RoundedBoxGeometry as RB} from 'rb';import {RoomEnvironment as RE} from 're';
await document.fonts.load('80px Lil');
const TM=await (await fetch('timing.json')).json(),L=TM.lines,W=1080,H=1920;
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.12;const S=new T.Scene(),BG=new T.Group(),FGG=new T.Group();S.add(BG,FGG);let FG=false;const root=()=>FG?FGG:BG;const PM=new T.PMREMGenerator(r);S.environment=PM.fromScene(new RE(),.04).texture;S.environmentIntensity=.42;const cam=new T.PerspectiveCamera(50,W/H,.1,400);S.fog=new T.Fog(0xaee3ff,60,190);
const mats={},M=c=>mats[(FG?'f':'b')+c]??=new T.MeshStandardMaterial({color:c,roughness:FG?.36:.6});
const box=(p,w,h,d,c,x=0,y=0,z=0,rad=.12)=>{if(p===S)p=root();const m=new T.Mesh(rad?new RB(w,h,d,3,Math.min(rad,w/2.1,h/2.1,d/2.1)):new T.BoxGeometry(w,h,d),typeof c=='object'?c:M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const SKY=cv(8,512,(g,w,h)=>{const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#1d7cf2');a.addColorStop(.6,'#8fd6ff');a.addColorStop(1,'#d9f4ff');g.fillStyle=a;g.fillRect(0,0,w,h)});
const hemi=new T.HemisphereLight(0xdff1ff,0xa58fc0,1.25);S.add(hemi);const sun=new T.DirectionalLight(0xffe9c4,3.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:30,bottom:-26,far:120});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;S.add(sun,sun.target);const rim=new T.DirectionalLight(0x9fd8ff,1.6);rim.position.set(-14,12,-20);S.add(rim);
// city
box(S,400,1,400,0x7ed957,0,-.62,-60,0);box(S,12,1,260,0x4a5270,0,-.5,-60,0);
for(const s of[-1,1]){box(S,6,1.2,260,0xe9e4f2,s*9,-.45,-60,0);box(S,.35,1.3,260,0xffffff,s*6.1,-.45,-60,0)}
for(let z=60;z>-170;z-=6)box(S,.4,.06,3,0xffe14d,0,.02,z,0);
const pal=[0xff8fab,0xffc76b,0x8be0c2,0x9fb4ff,0xd6a4ff,0xffef9a,0x7fd4ff],dark=[0xd9486e,0xe07b1f,0x2a9d7c,0x4a63d9,0x8a4bd6,0xd9b021,0x1f8fcf];
for(const s of[-1,1])for(let k=0;k<15;k++){const h=9+R()*8,z=38-k*10,i=(k*3+(s>0?2:0))%7,x=s*17;box(S,10,h,9.4,pal[i],x,h/2,z,.2);box(S,10.6,.7,10,dark[i],x,h+.2,z,.2);
 for(let y=5.2;y<h-1;y+=3.1)for(const o of[-2.7,0,2.7]){box(S,.25,2,1.6,0xffffff,x-s*5,y,z+o,.05);box(S,.3,1.6,1.2,0x4fb6f5,x-s*5.02,y,z+o,.05)}
 box(S,.3,2.9,1.7,dark[i],x-s*5,1.5,z-2.6,.08);box(S,.3,2.2,4,0x4fb6f5,x-s*5,1.7,z+1.6,.08);
 for(let a=0;a<5;a++){const m=box(S,1.8,.16,.9,a%2?0xffffff:dark[i],x-s*5.7,3.35,z-.2+a*.9,.04);m.rotation.z=s*.35}
 if(k%2){box(S,.5,2.6,.5,0x8a5a3c,s*7.6,1.3,z+4.8);for(const[a,b,c,q]of[[0,3.6,0,2.4],[.6,4.6,.3,1.7],[-.6,4.4,-.4,1.6]])box(S,q,q,q,0x3fc45c,s*7.6+a,b,z+4.8+c,.5)}
 else{box(S,.2,5,.2,0x353b58,s*7,2.5,z+4.8,.05);box(S,.8,.7,.8,0xfff3b0,s*7,5.2,z+4.8,.15)}}
for(let k=0;k<16;k++){const h=35+R()*45,x=-70+k*9.5;box(S,8,h,8,[0x62c6f2,0x7ad7f7,0x4fa9ea][k%3],x,h/2,-150-R()*12,.2)}
{const z=-112;box(S,26,1.5,12,0xffffff,0,.7,z);box(S,22,13,8,0xfdf6e3,0,8,z-2);for(let k=0;k<6;k++)box(S,1.5,11,1.5,0xffffff,-9+k*3.6,7,z+4,.4);box(S,25,2.4,12,0xffffff,0,13.6,z);box(S,17,2,11,0xffd23f,0,15.7,z);box(S,9,2,10,0xffd23f,0,17.5,z);
const m=new T.Mesh(new T.PlaneGeometry(18,2.4),new T.MeshBasicMaterial({map:cv(900,120,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,900,120);g.fillStyle='#d9486e';g.font='104px Lil';g.textAlign='center';g.fillText('WÖRTER-BANK',450,98)})}));m.position.set(0,13.6,z+6.05);BG.add(m)}
const clouds=[];for(let k=0;k<12;k++){const g=new T.Group();for(let j=0;j<4;j++)box(g,7+R()*5,3+R()*2,4,new T.MeshBasicMaterial({color:0xffffff,fog:false}),j*4-6,R()*1.6,0,1.2).castShadow=false;g.position.set(-90+R()*180,42+R()*30,-120-R()*30);BG.add(g);clouds.push(g)}
// faces
const FC={};function face(m){return FC[m]??=cv(256,256,g=>{g.lineCap='round';g.lineWidth=11;g.strokeStyle=g.fillStyle='#231a2e';
 const eye=(x,s=1)=>{g.fillStyle='#fff';g.beginPath();g.ellipse(x,100,31*s,36*s,0,0,7);g.fill();g.fillStyle='#231a2e';g.beginPath();g.ellipse(x,104,17,21,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+6,95,7,0,7);g.fill();g.fillStyle='#231a2e'};
 const arc=(x,y,q,a,b)=>{g.beginPath();g.arc(x,y,q,a,b);g.stroke()},brow=(a,b)=>{g.beginPath();g.moveTo(50,a);g.lineTo(100,b);g.moveTo(206,a);g.lineTo(156,b);g.stroke()};
 if(m=='blink'){for(const x of[76,180]){g.beginPath();g.arc(x,92,26,.35,2.8);g.stroke()}g.beginPath();g.arc(128,146,38,.2,2.94);g.stroke()}else if(m=='love'){for(const x of[76,180]){g.fillStyle='#ff3b6b';g.font='92px sans-serif';g.textAlign='center';g.fillText('♥',x,132)}g.fillStyle='#231a2e';arc(128,152,34,.2,2.94)}
 else{const big=m=='shock'||m=='scream';eye(76,big?1.25:1);eye(180,big?1.25:1);
 if(m=='happy'){brow(52,46);arc(128,146,38,.2,2.94)}
 if(m=='talk'){brow(50,44);g.beginPath();g.arc(128,158,36,0,3.15);g.fill();g.fillStyle='#ff6b81';g.fillRect(108,178,40,12)}
 if(m=='sad'){brow(66,44);arc(128,204,34,3.5,5.92);g.fillStyle='#5cc8ff';g.beginPath();g.ellipse(52,156,10,17,0,0,7);g.fill()}
 if(m=='shock'){brow(38,34);g.beginPath();g.ellipse(128,190,18,24,0,0,7);g.fill()}
 if(m=='scream'){brow(40,58);g.beginPath();g.ellipse(128,196,48,44,0,0,7);g.fill();g.fillStyle='#ff6b81';g.beginPath();g.ellipse(128,222,28,15,0,0,7);g.fill()}
 if(m=='mute'){brow(64,48);g.beginPath();g.moveTo(82,180);g.lineTo(174,180);g.stroke();g.lineWidth=7;for(let x=92;x<174;x+=18){g.beginPath();g.moveTo(x,168);g.lineTo(x,192);g.stroke()}}
 if(m=='rich'){brow(46,58);g.beginPath();g.arc(128,160,34,0,3.15);g.fill();g.fillStyle='#ffd23f';g.fillRect(112,160,16,13)}}
 g.fillStyle='rgba(255,90,120,.35)';for(const x of[34,222]){g.beginPath();g.ellipse(x,152,20,13,0,0,7);g.fill()}})}
function char(o){const g=new T.Group(),b=new T.Group();g.add(b);const skin=o.skin||0xffcf9f;
 const limb=(x,y,w,h,c,e)=>{const p=new T.Group();p.position.set(x,y,0);box(p,w,h*.74,w*.98,c,0,-h*.37,0,.14);box(p,w*1.02,h*.3,w*(e?1.25:1),e||skin,0,-h*.85,e?.12:0,.14);b.add(p);return p};
 const q={g,b,lL:limb(-.5,2,.9,2,o.pants,o.shoe||0xffffff),lR:limb(.5,2,.9,2,o.pants,o.shoe||0xffffff),aL:limb(-1.42,3.85,.78,2,o.shirt),aR:limb(1.42,3.85,.78,2,o.shirt)};
 box(b,1.98,2,1.05,o.shirt,0,2.95,0,.16);const h=q.head=new T.Group();h.position.set(0,4,0);b.add(h);box(h,1.75,1.65,1.6,skin,0,.85,0,.3);
 q.f=new T.Mesh(new T.PlaneGeometry(1.6,1.6),new T.MeshBasicMaterial({transparent:true,toneMapped:false,map:face('happy')}));q.f.position.set(0,.82,.815);h.add(q.f);
 if(o.hair){box(h,1.95,.6,1.85,o.hair,0,1.7,-.04,.2);box(h,1.95,1.5,.6,o.hair,0,1.05,-.72,.2);box(h,1.5,.35,.35,o.hair,-.1,1.42,.8,.14)}
 if(o.bun)for(const s of[-1,1])box(h,.85,.85,.85,o.hair,s*1.05,2,-.1,.3);
 if(o.beanie){box(h,1.95,.75,1.85,o.beanie,0,1.8,0,.3);box(h,2.02,.34,1.92,0xffffff,0,1.45,0,.12);box(h,.6,.6,.6,0xffffff,0,2.4,0,.25)}
 if(o.top){box(h,2.5,.18,2.3,0x2a2438,0,1.72,0,.06);box(h,1.6,1.5,1.5,0x2a2438,0,2.5,0,.1);box(h,1.66,.3,1.56,0xffd23f,0,1.98,0,.05)}
 if(o.scarf){box(b,1.7,.45,1.35,o.scarf,0,4,0,.18);box(b,.45,1.3,.25,o.scarf,.45,3.4,.6,.1)}
 if(o.bib){box(b,1.35,1.2,.12,o.pants,0,2.75,.52,.05);for(const s of[-1,1])box(b,.25,1,.12,o.pants,s*.5,3.5,.52,.05)}
 if(o.chain)box(b,.7,.7,.15,0xffd23f,0,3,.58,.2);
 root().add(g);return q}
const crowd=[];for(let k=0;k<12;k++){const c=char({shirt:pal[k%7],pants:[0x3b4a7a,0x5b4636,0x444a66][k%3],hair:[0x3b2a20,0xd9a441,0x1d1d24,0x8c4a2b][k%4],skin:[0xffcf9f,0xb9794a,0xf6bd8b,0x7c4f33][(k*3)%4]});c.d=k%2?1:-1;c.z0=R()*70;c.x0=(k%4<2?-1:1)*(8.1+R()*1.6);crowd.push(c)}
const cars=[];for(let k=0;k<5;k++){const c=new T.Group();box(c,3.4,1.3,6.4,pal[(k*2)%7],0,1.1,0,.35);box(c,2.9,1.2,3.3,0xffffff,0,2.2,-.2,.35);box(c,3,.8,2.7,0x4fb6f5,0,2.2,-.2,.2);for(const a of[-1,1])for(const b of[-2,2])box(c,.6,1.1,1.1,0x23232e,a*1.6,.55,b,.3);for(const a of[-1,1])box(c,.6,.35,.2,0xff4d4d,a*1.1,1.3,3.2,.05);BG.add(c);c.k=k;cars.push(c)}
FG=true;const coins=[...Array(60)].map(()=>{const m=new T.Mesh(new T.CylinderGeometry(.27,.27,.09,20),new T.MeshStandardMaterial({color:0xffc21a,metalness:.55,roughness:.25,emissive:0x7a4a00}));m.castShadow=true;FGG.add(m);return m});let cn=0;
const milo=char({shirt:0xffb703,pants:0x3355aa,beanie:0x10b3a3,scarf:0xe63946,hair:0x5a3520}),lia=char({shirt:0xfff1f5,pants:0x8a4bd6,hair:0xff7a2f,bun:1,bib:1,skin:0xf6bd8b});
const man=char({shirt:0x3a86ff,pants:0x444a66,hair:0x2b1d14,skin:0xb9794a}),r1=char({shirt:0x7a1fa2,pants:0x2a2438,top:1,chain:1}),r2=char({shirt:0xc2185b,pants:0x2a2438,top:1,chain:1,skin:0x9c6440});
const poor=[0x8d99ae,0x9a8c98,0x7d8597,0xa5a58d].map((c,i)=>char({shirt:c,pants:0x555b6e,hair:[0x3b2a20,0xb08050,0x222222,0x777777][i],skin:[0xffcf9f,0xb9794a,0xf6bd8b,0x7c4f33][i]}));
const all=[milo,lia,man,r1,r2,...poor];
// piano
const piano=new T.Group();FGG.add(piano);box(piano,5,3.4,2.2,0x1c1a26,0,1.7,-.4,.12);box(piano,5,.5,1.4,0x1c1a26,0,1.5,1.2,.08);for(let k=0;k<14;k++)box(piano,.3,.12,1.1,0xffffff,-2.1+k*.325,1.82,1.25,.02);for(let k=0;k<13;k++)if(![2,6,9].includes(k))box(piano,.17,.18,.6,0x111111,-1.94+k*.325,1.9,1,.02);for(const s of[-1,1])box(piano,.4,1.4,.4,0x1c1a26,s*2.2,.6,1.6,.05);box(piano,5.2,.25,2.4,0xffd23f,0,3.4,-.4,.05);
const rope=box(S,.22,30,.22,0xc89b5a,0,0,0,.05);
const debris=[];for(let k=0;k<70;k++){const m=box(S,.2+R()*.9,.15+R()*.4,.2+R()*.5,k%4==0?0xffffff:k%7==0?0xffd23f:0x1c1a26,0,0,0,.03);m.u=[(R()-.5)*15,5+R()*13,(R()-.5)*13,R()*9];debris.push(m)}
const dust=[];for(let k=0;k<20;k++){const m=new T.Mesh(new T.SphereGeometry(1,12,9),new T.MeshStandardMaterial({color:0xf2ead8,transparent:true}));m.u=[k/20*6.28,.7+R()*.6];FGG.add(m);dust.push(m)}
// phone
const phone=new T.Group();FGG.add(phone);const hand=box(phone,2.2,2,1.4,0xffcf9f,0,-3.9,-.5,.4);const slv=box(phone,2.5,2.4,1.7,0xffb703,0,-5.7,-.5,.4);box(phone,4.4,7.6,.5,0x2a2438,0,0,0,.4);const scrs={};const scr=new T.Mesh(new T.PlaneGeometry(4,7.1),new T.MeshBasicMaterial({toneMapped:false}));scr.position.z=.27;phone.add(scr);
const screen=(n)=>scrs[n]??=cv(560,994,(g,w,h)=>{const z=n==0;g.fillStyle=z?'#ff3b55':'#12b886';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.font='64px Lil';g.fillText('MEIN KONTO',w/2,140);g.beginPath();g.roundRect(40,300,480,330,50);g.fill();g.fillStyle=z?'#ff3b55':'#0b7a58';g.font='190px Lil';g.fillText(n+' €',w/2,530);g.fillStyle='#fff';g.font='58px Lil';g.fillText(z?'0 WÖRTER':'= '+n/10+' WÖRTER',w/2,250)});
// sprites
const TX={};function tag(txt,k){return TX[txt+k]??=cv(640,300,(g,w,h)=>{g.font=(k=='say'?'150px':'140px')+' Lil';g.textAlign='center';const tw=Math.min(600,g.measureText(txt).width+80);g.lineWidth=14;if(k=='pay'){g.fillStyle='#ff2e4d';g.strokeStyle='#fff'}else{g.fillStyle='#fff';g.strokeStyle='#231a2e'}
 g.beginPath();g.roundRect((w-tw)/2,20,tw,200,60);if(k=='say'){g.moveTo(w/2-30,214);g.lineTo(w/2,280);g.lineTo(w/2+35,214)}g.fill();g.stroke();if(k=='say'){g.beginPath();g.moveTo(w/2-24,205);g.lineTo(w/2,262);g.lineTo(w/2+28,205);g.fill()}
 g.fillStyle=k=='pay'?'#fff':'#231a2e';g.fillText(txt,w/2,172)})}
const SP=[...Array(30)].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({transparent:true,depthTest:false,fog:false,toneMapped:false}));s.renderOrder=9;FGG.add(s);return s});let sp=0;
const E=x=>x<0?0:x>1?1:1-Math.pow(2,-9*x)*Math.cos(x*9),C=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>(x=C(x),x*x*(3-2*x)),mix=(a,b,k)=>a+(b-a)*k;
function put(tex,x,y,z,s,a=1,asp=640/300){const q=SP[sp++];if(!q)return;q.visible=true;q.material.map=tex;q.material.opacity=a;q.material.needsUpdate=true;q.position.set(x,y,z);q.scale.set(s*asp,s,1)}
const pay=(t,t0,x,y,z,s=1.5)=>{const u=t-t0;if(u<0||u>.95)return;put(tag('-10 €','pay'),x,y+u*2,z,s*E(u/.3),C((.95-u)/.25));for(let k=0;k<6;k++){const m=coins[cn++];if(!m)return;m.visible=true;const a=k*1.05+t0*9;m.position.set(x+Math.cos(a)*u*4.2,y-1+(4.5+k%3*1.6)*u-11*u*u,z+Math.sin(a)*u*2);m.rotation.set(u*13+k,u*9,k)}};
const say=(t,t0,w,x,y,z,s=1.8,d=9)=>{const u=t-t0;if(u<0||u>d)return;put(tag(w,'say'),x,y,z,s*E(u/.3))};
const heart=cv(128,128,g=>{g.fillStyle='#ff3b6b';g.font='120px sans-serif';g.textAlign='center';g.fillText('♥',64,106)});
const puff=cv(128,128,g=>{const a=g.createRadialGradient(64,64,4,64,64,60);a.addColorStop(0,'rgba(150,225,60,.95)');a.addColorStop(.6,'rgba(110,200,40,.6)');a.addColorStop(1,'rgba(110,200,40,0)');g.fillStyle=a;g.fillRect(0,0,128,128)});
const stink=(t,t0,x,y,z,n)=>{for(let k=0;k<n;k++){const u=t-t0-k*.13;if(u<0)continue;const q=(u*.8)%1;put(puff,x+Math.sin(k*2.4)*q*2.4,y-.35+q*1.5+Math.sin(k*5)*.3,z,.6+q*2,.8*(1-q),1)}};
function reset(){for(const c of all){c.g.visible=false;c.g.rotation.set(0,0,0);c.b.rotation.set(0,0,0);c.b.position.set(0,0,0);c.b.scale.set(1,1,1);c.head.rotation.set(0,0,0);for(const k of['aL','aR','lL','lR'])c[k].rotation.set(0,0,0)}piano.visible=rope.visible=phone.visible=false;piano.rotation.set(0,0,0);for(const m of[...debris,...dust])m.visible=false;for(const s of SP)s.visible=false;sp=0;cn=0;for(const m of coins)m.visible=false}
function at(c,x,z,ry,m,t,y=.15){c.g.visible=true;c.g.position.set(x,y,z);c.g.rotation.y=ry;if(m=='happy'&&(t*.43+x*.31+9)%1<.05)m='blink';c.f.material.map=face(m);const b=Math.sin(t*5+x);c.b.scale.y=1+b*.012;c.aL.rotation.z=-.07-b*.03;c.aR.rotation.z=.07+b*.03;c.head.rotation.z=Math.sin(t*3+x)*.04}
const walk=(c,t,a=.75)=>{const s=Math.sin(t*11)*a;c.lL.rotation.x=s;c.lR.rotation.x=-s;c.aL.rotation.x=-s;c.aR.rotation.x=s;c.b.position.y=Math.abs(Math.cos(t*11))*.18};
const look=(px,py,pz,x,y,z,f=50)=>{cam.fov=f+11;cam.updateProjectionMatrix();cam.position.set(px,py,pz);cam.lookAt(x,y,z)};
const talk=t=>Math.sin(t*22)>0?'talk':'happy',wt=(i,j)=>L[i].words[j][1];
const EV=[];window.EV=EV; // sfx
const PAY={1:[wt(1,1)+.12],9:[wt(9,2),wt(9,3),wt(9,4)]};
let speed=0,flash=0,shake=0,tint=0,blockY=0;
function phoneShot(t,n,col,skin,t0){phone.visible=true;phone.position.set(0,7,6);slv.material=M(col);hand.material=M(skin);scr.material.map=screen(n);scr.material.needsUpdate=true;const k=E((t-t0)/.35);phone.position.y=mix(-2,6.4,k);phone.rotation.set(-.05,Math.sin(t*2)*.12,.04);look(0,6.3,16.5-(t-t0)*.7,0,6,6,50)}
function scene(t){let i=L.findLastIndex(l=>t>=l.start-.06);i=Math.max(0,i);const s=L[i].start,u=t-s;speed=0;flash=0;shake=0;tint=0;
 if(i==0){if(u>1.05){const k=(u-1.05)/1.25;look(0,mix(26,9,sm(k)),mix(48,24,sm(k)),0,mix(5,5,k),-40,58);at(man,-8,6,0,'happy',t);at(r1,8.4,-4,0,'talk',t);walk(man,t);at(lia,-3,-14,.4,'happy',t);walk(lia,t)}
  else{at(man,mix(-1.4,-.4,u),1,.35,talk(t),t);man.aR.rotation.x=-1.2+Math.sin(t*14)*.4;at(r1,3.2,-1.5,-.5,talk(t+.1),t);look(.8,4.3,10.4-u*1.2,.7,4,0);for(let k=0;k<4;k++)pay(t,s-.12+k*.24,k%2?3.2:-.6,6.6,2,1.25)}}
 if(i==1){const a=PAY[1][0],sh=t>a+.35;at(man,0,2,0,sh?'shock':'talk',t);man.aR.rotation.x=sh?0:-2.7;man.aR.rotation.z=sh?.1:.3+Math.sin(t*16)*.3;if(sh){man.aL.rotation.x=man.aR.rotation.x=-2.9;man.aL.rotation.z=-.2;man.aR.rotation.z=.2}look(sh?-.8:1,4.4,sh?8.8:11-u,0,sh?5:4.6,2);if(!sh)say(t,s+.05,'HALLO!',0,7.7,2.2,1.7);pay(t,a+.35,0,7.2,2.5,2.1)}
 if(i==2){at(r1,-1.7,1,.5,Math.sin(t*20)>0?'rich':'happy',t);at(r2,1.7,1,-.5,Math.sin(t*20)<0?'rich':'happy',t);r1.aR.rotation.x=-1.3+Math.sin(t*13)*.4;r2.aL.rotation.x=-1.3+Math.cos(t*13)*.4;look(Math.sin(u)*2,4,12.6-u,0,4.9,1);for(let k=0;k<9;k++)pay(t,s+.05+k*.18,(k%2?2:-2)+Math.sin(k*3)*.7,7.2+(k%3)*.4,2.4,1.15);for(let k=0;k<3;k++)say(t,s+.1+k*.5,'BLA',k%2?2.4:-2.2,8.9+k*.2,1.5,1.25,.5)}
 if(i==3){tint=.42;poor.forEach((c,k)=>{at(c,-3.6+k*2.7,-k*.7,.1,'mute',t);c.head.rotation.x=.18});look(mix(-3.4,3.2,sm(u/1.5)),3.9,9.2,mix(-2.2,2.2,sm(u/1.5)),4.1,0)}
 if(i==4){const c=wt(4,3);if(t<c){at(milo,0,2,0,'happy',t);milo.aR.rotation.x=-2.8;milo.aR.rotation.z=.25+Math.sin(t*15)*.35;look(0,4.6,9.5-u*1.3,0,4.6,2);flash=C(.12-u,0,.12)*5}else phoneShot(t,30,0xffb703,0xffcf9f,c)}
 if(i==5){at(milo,0,2,Math.sin(t*4)*.1,'happy',t);milo.aL.rotation.x=milo.aR.rotation.x=-1.5;look(0,4.8,11.4,0,5.4,2);for(let k=0;k<3;k++)say(t,s+.12+k*.3,String(k+1),(k-1)*2.5,8.1+(k==1?.6:0),2,2)}
 if(i==6){const a=wt(6,5);if(t<a){at(lia,0,-1,.2,'happy',t);lia.aR.rotation.x=-.4;lia.head.rotation.z=Math.sin(t*4)*.12;look(1,4.4,6.8-u*.6,0,4.7,-1)}else{at(milo,-1.7,4,2.45,'love',t);at(lia,1.6,-5,.1,'happy',t);const v=t-a;milo.g.rotation.y=.55;look(-1.1,4.6,13.4-v*.7,-.2,4.6,2);for(let k=0;k<7;k++){const q=(v*1.1+k*.19)%1.3;if(v>k*.1)put(heart,-1.8+Math.sin(k*2+q*3)*1.3,6.6+q*2.4,4,.8,C(1.3-q),1)}}}
 if(i==7){at(lia,0,0,0,'happy',t);const y=11;piano.visible=rope.visible=true;piano.position.set(0,y,0);piano.rotation.z=Math.sin(t*4)*.07;rope.position.set(0,y+18.4,0);const k=sm(u/.9);look(3*(1-k)+1,mix(3,1.3,k),mix(9,10.6,k),0,mix(4.4,8,k),0,mix(48,66,k));shake=.05}
 if(i==8){piano.visible=rope.visible=true;const y=11-Math.max(0,u-.45)**2*4;piano.position.set(0,y,0);piano.rotation.z=u>.4?(u-.4)*.35:Math.sin(t*30)*.04;rope.position.set(0,u>.4?29.6+u*4:29.4,0);look(2,13.5,8.5,0,14-(u>.45?(u-.45)*3:0),0,55);shake=.13;flash=C(.4+.1-u,0,.1)*(u>.4?6:0)}
 if(i==9){at(milo,0,2,0,'scream',t);milo.aL.rotation.x=milo.aR.rotation.x=-2.5;milo.aL.rotation.z=-.55;milo.aR.rotation.z=.55;look(0,4.7,10.3-u*.75,0,4.9,2,50);speed=1;shake=.1;stink(t,s+.3,0,5,3,7);['LIA!','LAUF!','WEG!'].forEach((w,k)=>{const a=PAY[9][k];say(t,a-.04,w,0,7.9,2.4,1.8,(PAY[9][k+1]||99)-a-.04);pay(t,a+.05,k%2?-2:2,5.3,3.6,1.3)})}
 if(i==10){const im=.42,k=C(u/.6);at(lia,mix(0,3.5,sm(k)),mix(0,1.5,k),mix(0,.5,k),u<.7?'shock':'happy',t,.15+Math.sin(k*3.14)*2.6);if(k<1){lia.b.rotation.z=-k*6.28;lia.b.position.y=0}else lia.aL.rotation.x=lia.aR.rotation.x=-2.9;
  if(u<im){piano.visible=true;piano.position.set(0,mix(9,0,(u/im)**2),0);piano.rotation.z=.3}else{const v=u-im;shake=.45*Math.exp(-v*4);flash=C(.1-v,0,.1)*8;for(const m of debris){m.visible=true;const y=m.u[1]*v-14*v*v;m.position.set(m.u[0]*Math.min(v,.75)*.6,Math.max(.2,1+y),m.u[2]*Math.min(v,.75)*.6);m.rotation.set(m.u[3]*Math.min(v,.9),m.u[3]*v*.3,m.u[3])}for(const m of dust){m.visible=v<1.2;const q=1-Math.exp(-v*4);m.position.set(Math.cos(m.u[0])*q*6,.9*m.u[1],Math.sin(m.u[0])*q*5);m.scale.setScalar(m.u[1]*(.4+q*.9));m.material.opacity=C(1-v/1.2)*.9}}
  look(1.5,4.5,15,1.4,4,0,52)}
 if(i==11)phoneShot(t,0,0xffb703,0xffcf9f,s);
 if(i==12){tint=.3;at(milo,0,2,0,'sad',t);milo.head.rotation.x=.22;look(0,4.6,8.4+u*3,0,4.5,2)}
 if(i==13){const c=wt(13,5);if(t<c){const k=sm(u/1.15);at(milo,-1.8,2,.9,k>.7?'shock':'sad',t);at(lia,mix(7,1.7,k),mix(-3,2,k),-.95,'happy',t);if(k<.97)walk(lia,t);look(0,4.6,12.2-u*.7,0,4.3,2)}else phoneShot(t,30,0xfff1f5,0xf6bd8b,c)}
 if(i==14){const c=s+(L[14].end-s)*.52;if(t<c){at(milo,0,2,.12,'love',t);milo.b.position.y=Math.abs(Math.sin(t*8))*.25;look(.5,4.7,9.2-u*.8,0,4.9,2);for(let k=0;k<8;k++){const q=(u*1.1+k*.17)%1.3;put(heart,Math.sin(k*2.3+q*2)*2.6,5.6+q*2.8,3,.75,C(1.3-q),1)}}else{const v=t-c;at(lia,0,2,-.1,'happy',t);lia.b.scale.y=1+.06*sm(v/1.1);lia.head.rotation.x=-.12*sm(v/1.1);look(-.3,4.8,mix(9.4,6.9,sm(v/1.4)),0,mix(4.9,5,1),2)}}
 if(i==15){const a=wt(15,0),b=wt(15,1),c=wt(15,2),n=t>=c?2:t>=b?1:0;at(lia,0,2,0,n==2?'scream':'talk',t);if(n==2){lia.aR.rotation.x=-1.55;lia.aL.rotation.z=-.5;const v=t-c;if(v<.75){look(0,4.7,mix(9.8,8.2,sm(v/.12)),0,5.1,2);speed=1;shake=.12*Math.exp(-v*4)}else{lia.g.visible=false;at(milo,0,2,0,'shock',t);stink(t,c+.6,0,5,3,8);look(0,4.8,mix(9.5,7.6,sm((v-.75)/.8)),0,5,2)}}else look(0,4.7,10.2-n*.7,0,5.2,2);if(!(n==2&&t-c>.75))say(t,[a,b,c][n]-.03,['DU','HAST','IIIH!'][n],0,n==2?7.45:8.2,2.2,1.7);[a,b,c].forEach((q,k)=>{if(t-c<.75)pay(t,q+.05,k%2?-2.1:2.1,5.4,3.4,1.2)})}
 if(i>=16){tint=.22;at(milo,-1.6,2,.15,'mute',t);at(lia,mix(2.4,4.4,sm(u/1.6)),mix(1.5,-5,sm(u/1.6)),2.7,'happy',t);walk(lia,t);stink(t,s-.5,-1.6,5,3.1,8);milo.head.rotation.x=.12;look(0,4.8,mix(9.6,13.6,sm(u/2)),-.3,4.7,1)}
 for(const m of all)m.f.material.needsUpdate=true}
const out=document.createElement('canvas');out.width=W;out.height=H;const g=out.getContext('2d');
const CUTS=[0,1.05,...L.slice(1).map(l=>l.start-.06),wt(4,3),wt(6,5),wt(13,5),L[14].start+(L[14].end-L[14].start)*.52,wt(15,1),wt(15,2),wt(15,2)+.75].sort((a,b)=>a-b);
const HOT={Mundgeruch:'#a6f04a',liebe:'#ff9ad5',nichts:'#8fd6ff',kostet:'#ffe34d',zehn:'#ff4d67',Euro:'#ff4d67',weg:'#ff4d67',Hallo:'#ffe34d',stumm:'#8fd6ff',Milo:'#ffb703','dreißig':'#4dffa6',Lia:'#ff9ad5',drei:'#ffe34d',Wörter:'#ffe34d',Klavier:'#ff4d67','reißt':'#ff4d67',Lauf:'#ffe34d',Weg:'#ffe34d',Gerettet:'#4dffa6',Null:'#ff4d67',fühle:'#ff9ad5',alles:'#ffe34d',nie:'#ff4d67',Kommentare:'#ffe34d'};
const ALL=L.flatMap(l=>l.words.map(w=>[...w,l.end]));
const fm=new Set();FGG.traverse(o=>{if(o.material)fm.add(o.material)});const sm1=document.createElement('canvas');sm1.width=270;sm1.height=480;const g1=sm1.getContext('2d');
window.frame=t=>{reset();scene(t);crowd.forEach(c=>{c.g.visible=true;const z=8-((c.z0+(c.d>0?1:-1)*t*3.4+700)%70);c.g.position.set(c.x0,.15,z);c.g.rotation.y=c.d>0?3.14:0;walk(c,t+c.z0,.55)});cars.forEach(c=>{c.position.set(c.k%2?3.4:-3.4,0,-26-((c.k*17+t*13)%80));c.rotation.y=0});
 const cut=CUTS.findLast(c=>t>=c)??0,q=t-cut;cam.fov*=1+.13*Math.exp(-q*11);cam.updateProjectionMatrix();sun.position.set(18,34,26);const j=k=>Math.sin(t*k)*shake;cam.position.x+=j(71)+Math.sin(t*1.7)*.07;cam.position.y+=j(93)+Math.sin(t*2.3)*.05;
 S.background=SKY;BG.visible=true;for(const m of fm){m.colorWrite=false;m.depthWrite=false}r.shadowMap.autoUpdate=true;r.setViewport(0,0,W/2,H/2);r.render(S,cam);g.filter='blur(5px) saturate(1.08)';g.drawImage(r.domElement,0,H/2,W/2,H/2,-12,-20,W+24,H+40);g.filter='none';
 S.background=null;BG.visible=false;for(const m of fm){m.colorWrite=true;m.depthWrite=true}for(const q of SP)q.material.depthWrite=false;r.shadowMap.autoUpdate=false;r.setViewport(0,0,W,H);r.render(S,cam);g.filter='contrast(1.07) saturate(1.1)';g.drawImage(r.domElement,0,0);g.filter='none';
 g1.drawImage(out,0,0,270,480);g.save();g.globalCompositeOperation='screen';g.globalAlpha=.1;g.filter='blur(26px)';g.drawImage(sm1,0,0,W,H);g.restore();
 {const v=g.createRadialGradient(W/2,H*.45,H*.33,W/2,H*.45,H*.68);v.addColorStop(0,'rgba(20,10,60,0)');v.addColorStop(1,'rgba(20,10,60,.42)');g.fillStyle=v;g.fillRect(0,0,W,H)}
 if(tint){g.fillStyle=`rgba(40,60,110,${tint})`;g.fillRect(0,0,W,H)}
 if(speed){g.fillStyle='rgba(255,255,255,.8)';for(let k=0;k<44;k++){const a=k/44*6.283+Math.sin(Math.floor(t*15)*7+k*5)*.06,q=720+Math.sin(k*17+Math.floor(t*15)*3)*110,c=[W/2,H*.44];g.beginPath();g.moveTo(c[0]+Math.cos(a)*q,c[1]+Math.sin(a)*q*1.25);g.lineTo(c[0]+Math.cos(a-.018)*1900,c[1]+Math.sin(a-.018)*1900);g.lineTo(c[0]+Math.cos(a+.018)*1900,c[1]+Math.sin(a+.018)*1900);g.fill()}}
 if(flash>0){g.fillStyle=`rgba(255,255,255,${C(flash)})`;g.fillRect(0,0,W,H)}
 const k=ALL.findLastIndex(w=>t>=w[1]-.03);if(k>=0&&t<ALL[k][2]+.12){const raw=ALL[k][0],w=raw.replace(/[.,:]/g,''),key=w.replace(/[!?]/g,''),q=.72+.28*E((t-ALL[k][1]+.03)/.2);g.save();g.translate(W/2,H*.655);g.scale(q,q);g.font='138px Lil';const m=g.measureText(w.toUpperCase()).width;if(m>900)g.scale(900/m,900/m);g.textAlign='center';g.lineJoin='round';g.lineWidth=34;g.strokeStyle='#17122b';g.strokeText(w.toUpperCase(),0,8);g.fillStyle=HOT[key]||'#fff';g.fillText(w.toUpperCase(),0,0);g.restore()}
 return out.toDataURL('image/jpeg',.93)};
window.ready=TM.total;
