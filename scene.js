// けしき・トロッコ・問題の看板をえがく（奥行きは 1/z の えんきん法）
const INK='#2a1a12', LC=['#e5352b','#1273de','#0d8f47'], FONT='"M PLUS Rounded 1c","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif';
const THEME={ // だん → 世界
 5:{n:'はらっぱ',c:'#58b947',sky:['#3fa9f0','#d6f3ff'],g:['#7ed058','#6cc249'],far:['#a5dfb0','#7fcb84'],p:'tree'},
 2:{n:'きのこの もり',c:'#e8574a',sky:['#5fc3c4','#e6f8d8'],g:['#5aa657','#4d984d'],far:['#93cfab','#5fae80'],p:'mush'},
 3:{n:'うみべ',c:'#18a7c9',sky:['#1f9fe8','#c9f4f5'],g:['#f7dc9a','#efcf84'],far:['#58cbd8','#2bb0cb'],p:'palm',sea:1},
 4:{n:'おかしの くに',c:'#f27fae',sky:['#ff9cc4','#fff0d6'],g:['#ffe3b8','#ffd59d'],far:['#ffc6dc','#f79fc2'],p:'candy'},
 6:{n:'さばく',c:'#ee8a2f',sky:['#f2743c','#ffe0a0'],g:['#eab067','#e0a157'],far:['#e99a5e','#cf7443'],p:'cactus'},
 7:{n:'ゆきやま',c:'#8fc4e8',sky:['#4b8fd6','#e4f3ff'],g:['#f6fbff','#e2eff9'],far:['#c3dcf2','#9cc3e4'],p:'snow'},
 8:{n:'かざん',c:'#a6322a',sky:['#5a1f2e','#f0803a'],g:['#6b4038','#5d362f'],far:['#8f3a33','#6d2a2b'],p:'lava'},
 9:{n:'うちゅう',c:'#4a4bb8',sky:['#15164a','#6a4bb0'],g:['#8f86c9','#8178bd'],far:['#564a9e','#40388a'],p:'space',stars:1},
 1:{n:'きんの みやこ',c:'#d8a300',sky:['#2f8fd8','#fff2c0'],g:['#f3d98c','#eacb74'],far:['#f0c75a','#d9a637'],p:'gold'}};
const SPR={};
function sprite(k){
 if(SPR[k])return SPR[k];
 const v=document.createElement('canvas');v.width=240;v.height=340;const c=v.getContext('2d');
 c.lineWidth=7;c.strokeStyle=INK;c.lineJoin='round';
 const el=(x,y,r,s,f,st=1)=>{c.beginPath();c.ellipse(x,y,r,s,0,0,7);c.fillStyle=f;c.fill();st&&c.stroke()};
 const po=(a,f,st=1)=>{c.beginPath();a.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=f;c.fill();st&&c.stroke()};
 const rr=(x,y,w,h,r,f,st=1)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();st&&c.stroke()};
 el(120,328,70,10,'rgba(40,20,10,.25)',0);
 ({tree(){rr(104,220,32,108,6,'#9a6134');for(const p of[[72,176],[168,176],[120,110]])el(p[0],p[1],62,60,'#3f9f3a');c.beginPath();c.ellipse(120,160,74,60,0,0,7);c.fillStyle='#3f9f3a';c.fill();el(98,96,26,20,'#74c858',0);el(58,164,18,14,'#74c858',0);for(const p of[[150,140],[90,190],[172,196]])el(p[0],p[1],11,11,'#e5352b')},
 mush(){rr(88,180,64,146,26,'#fff1d8');rr(128,190,18,126,9,'#e8d0a8',0);c.beginPath();c.moveTo(16,196);c.bezierCurveTo(20,20,220,20,224,196);c.quadraticCurveTo(120,232,16,196);c.fillStyle='#e5352b';c.fill();c.stroke();for(const p of[[80,120,22],[150,96,16],[168,166,20],[108,180,13],[50,172,11]])el(p[0],p[1],p[2],p[2]*.8,'#fff',0)},
 palm(){c.lineWidth=34;c.beginPath();c.moveTo(100,326);c.quadraticCurveTo(100,200,134,110);c.stroke();c.lineWidth=20;c.strokeStyle='#b67b42';c.stroke();c.strokeStyle=INK;c.lineWidth=6;for(const a of[-2.9,-2.2,-1.2,-.3,.35,2.75]){c.save();c.translate(134,110);c.rotate(a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(54,-44,104,10);c.quadraticCurveTo(50,-4,0,0);c.fillStyle='#2ea35a';c.fill();c.stroke();c.restore()}el(122,122,14,14,'#8a5429');el(146,124,14,14,'#8a5429')},
 candy(){rr(111,170,18,156,8,'#fff');for(let y=186;y<310;y+=34)po([[114,y],[126,y-12],[126,y+4],[114,y+16]],'#e5352b',0);el(120,106,88,88,'#ff6fa5');c.lineWidth=20;c.strokeStyle='#fff';c.beginPath();for(let a=0;a<15;a+=.2)c.lineTo(120+Math.cos(a)*a*4.6,106+Math.sin(a)*a*4.6);c.stroke()},
 cactus(){rr(88,60,64,268,32,'#3f9b5a');rr(20,130,42,100,21,'#3f9b5a');rr(40,190,64,40,18,'#3f9b5a');rr(178,96,42,110,21,'#3f9b5a');rr(138,166,62,40,18,'#3f9b5a');rr(94,170,52,70,0,'#3f9b5a',0);c.lineWidth=5;c.strokeStyle='#8fd08a';for(const x of[106,124])c.strokeRect(x,96,0,210);el(120,58,18,13,'#ff6fa5')},
 snow(){rr(106,280,28,46,4,'#7d5233');for(const[y,w]of[[300,100],[220,80],[145,58]]){po([[120,y-130],[120+w,y],[120-w,y]],'#2f7f74');po([[120,y-130],[120+w*.45,y-72],[120+w*.12,y-84],[120-w*.1,y-66],[120-w*.45,y-72]],'#fff')}},
 lava(){po([[14,326],[74,120],[100,66],[142,70],[170,140],[226,326]],'#4a2a2a');po([[100,66],[142,70],[150,150],[128,240],[118,170],[104,210],[96,120]],'#ff8a1f',0);po([[108,68],[134,70],[134,130],[122,170],[110,120]],'#ffd84a',0);el(120,68,24,9,'#ffd84a')},
 space(){po([[60,326],[40,210],[80,120],[118,190],[116,326]],'#5fe0e0');po([[104,326],[100,150],[140,40],[180,150],[172,326]],'#ff8ad0');po([[140,40],[180,150],[172,326],[146,326]],'#d45cb0',0);po([[80,120],[118,190],[116,326],[88,326]],'#38b4c4',0)},
 gold(){rr(66,296,108,32,4,'#e0a500');rr(84,90,72,206,0,'#ffd23a');c.lineWidth=6;c.strokeStyle='#c98f00';for(const x of[104,122,140]){c.beginPath();c.moveTo(x,96);c.lineTo(x,290);c.stroke()}c.strokeStyle=INK;c.lineWidth=7;rr(62,64,116,30,4,'#e0a500');el(120,40,26,26,'#e5352b');el(112,32,8,7,'#ffb3a8',0)}
 })[k]();
 return SPR[k]=v;
}

const cv=document.getElementById('cv'),X=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const V={W:0,H:0,PH:0,cx:0,hy:0,f:1,LW:1.7,ZN:2.9,ZF:10.5,CZ:2.6,cam:0,cart:0,lane:0,spd:6,dist:0,t:0,bend:0,shake:0,theme:5,tracks:1,arms:0,spin:0,flash:0};
const props=[...Array(26)].map((_,i)=>({z:2+i*1.5,s:i%2?1:-1,x:Math.random(),k:.8+Math.random()*.5}));
let parts=[];
function resize(playH,cxr=.5){
 const d=Math.min(2,devicePixelRatio||1);V.W=innerWidth;V.H=innerHeight;
 if(cv.width!==Math.round(V.W*d)||cv.height!==Math.round(V.H*d)){cv.width=Math.round(V.W*d);cv.height=Math.round(V.H*d)}
 X.setTransform(d,0,0,d,0,0);V.PH=playH;V.cx=V.W*cxr;V.hy=playH*.4;V.f=playH*.9;
 V.LW=Math.max(.7,Math.min(1.7,V.W/2/V.f*V.ZN*.62));
}
const P=(x,y,z)=>{const s=V.f/z;return[V.cx+(x-V.cam)*s+V.bend*z*z*V.PH*.0004,V.hy+(1.5-y)*s,s]};
function rrect(x,y,w,h,r,fill,lw=0,st=INK){X.beginPath();X.roundRect(x,y,w,h,r);X.fillStyle=fill;X.fill();if(lw){X.lineWidth=lw;X.strokeStyle=st;X.stroke()}}
function text(t,x,y,size,fill,maxw,stroke){X.font=`900 ${size}px ${FONT}`;const w=X.measureText(t).width;if(maxw&&w>maxw){size*=maxw/w;X.font=`900 ${size}px ${FONT}`}
 X.textAlign='center';X.textBaseline='middle';if(stroke){X.lineJoin='round';X.lineWidth=size*.2;X.strokeStyle=stroke;X.strokeText(t,x,y+size*.04)}X.fillStyle=fill;X.fillText(t,x,y+size*.04)}
function burst(x,y,n,cols,pw=1){for(let i=0;i<n;i++){const a=Math.random()*6.3,v=(120+Math.random()*520)*pw;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-180,r:7+Math.random()*13,c:cols[i%cols.length],l:.7+Math.random()*.6,a,g:cols.length>3})}}

function moveScene(dt,speed){
 V.t+=dt;V.spd+=(speed-V.spd)*Math.min(1,dt*6);const d=V.spd*dt;V.dist+=d;
 V.bend+=(Math.sin(V.dist*.02)-V.bend)*Math.min(1,dt);
 V.cart+=(V.lane*V.LW-V.cart)*Math.min(1,dt*9);V.cam+=(V.cart*.5-V.cam)*Math.min(1,dt*7);
 V.shake=Math.max(0,V.shake-dt*2);V.arms=Math.max(0,V.arms-dt);V.flash=Math.max(0,V.flash-dt*3);
 for(const p of props){p.z-=d;if(p.z<1.1){p.z+=39;p.x=Math.random();p.k=.8+Math.random()*.5}}
 for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=900*dt;p.l-=dt;p.a+=dt*6}parts=parts.filter(p=>p.l>0);
}
function drawScene(gate){
 const T=THEME[V.theme],{W,PH,hy}=V;X.save();
 if(V.shake&&!RM)X.translate((Math.random()-.5)*V.shake*36,(Math.random()-.5)*V.shake*36);
 let g=X.createLinearGradient(0,0,0,hy);g.addColorStop(0,T.sky[0]);g.addColorStop(1,T.sky[1]);X.fillStyle=g;X.fillRect(-40,-40,W+80,hy+60);
 const vx=V.bend*-60-V.cam*14;
 if(T.stars){X.fillStyle='#fff';for(let i=0;i<60;i++)X.fillRect((i*197.3+vx*.3+W)%W,(i*71.7)%hy,i%5?2:4,i%5?2:4);X.beginPath();X.arc(W*.82+vx*.4,hy*.35,hy*.18,0,7);X.fillStyle='#ffc857';X.fill();X.beginPath();X.ellipse(W*.82+vx*.4,hy*.35,hy*.32,hy*.06,-.3,0,7);X.lineWidth=5;X.strokeStyle='#fff2c8';X.stroke()}
 else{X.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<5;i++){const s=hy*(.09+i%3*.03),x=((i*.27+.06)*W+vx*.5+V.t*4)%(W*1.2)-W*.06,y=hy*(.18+(i*37%50)/100);X.beginPath();for(const[a,b,r]of[[0,0,1],[1,-.35,1.15],[2.1,0,.95]]){X.moveTo(x+(a+r)*s,y+b*s);X.arc(x+a*s,y+b*s,r*s,0,7)}X.fill()}}
 T.far.forEach((c,i)=>{X.fillStyle=c;X.beginPath();X.moveTo(-40,hy+4);for(let x=-40;x<=W+40;x+=14){const u=(x-vx*(1+i))/PH;X.lineTo(x,T.sea?hy-PH*(.035-i*.02):hy-PH*((.13-i*.06)+(.05-i*.012)*Math.sin(u*3.1+i*2)+.025*Math.sin(u*7.3+i)))}X.lineTo(W+40,hy+4);X.fill()});
 X.fillStyle=T.g[0];X.fillRect(-40,hy,W+80,PH-hy+60);
 X.fillStyle=T.g[1];const off=V.dist%4;for(let z=42-off;z>.8;z-=4){const a=P(0,0,z)[1],b=P(0,0,Math.max(.8,z-2))[1];X.fillRect(-40,a,W+80,b-a)}
 const lanes=V.tracks===3?[-1,0,1]:[0],toff=V.dist%1;
 for(const L of lanes){const lx=L*V.LW;
  for(let z=30-toff;z>1.1;z-=1){const a=P(lx-.44,0,z),b=P(lx+.44,0,z),h=Math.max(1,a[1]-P(0,0,z+.28)[1]);X.fillStyle='#8a5a36';X.fillRect(a[0],a[1]-h,b[0]-a[0],h)}
  for(const e of[-.29,.29]){X.beginPath();const zs=[40,24,16,11,8,6,4.5,3.4,2.6,2,1.5,1.1];zs.forEach(z=>{const q=P(lx+e-.035,.06,z);X.lineTo(q[0],q[1])});[...zs].reverse().forEach(z=>{const q=P(lx+e+.035,.06,z);X.lineTo(q[0],q[1])});X.fillStyle='#4b5563';X.fill()}}
 const im=sprite(T.p),edge=(V.tracks===3?V.LW:0)+1.25;
 const L=props.map(p=>({z:p.z,d(){const q=P(p.s*(edge+p.x*4.5),0,p.z),h=q[2]*2.3*p.k,w=h*240/340;if(q[0]<-w||q[0]>W+w)return;X.globalAlpha=Math.min(1,(40-p.z)/6,(p.z-1)/.8);X.drawImage(im,q[0]-w/2,q[1]-h*.965,w,h);X.globalAlpha=1}}));
 if(gate)L.push({z:gate.z,d:()=>gate.kind==='rock'?drawRock(gate):drawGate(gate)});
 L.sort((a,b)=>b.z-a.z).forEach(o=>o.d());
 if(gate&&gate.shot)text(gate.shot.t,gate.shot.x,gate.shot.y,gate.shot.r,'#ffcf1c',0,INK);
 drawCart();
 for(const p of parts){X.globalAlpha=Math.min(1,p.l*2.5);X.save();X.translate(p.x,p.y);X.rotate(p.a);X.fillStyle=p.c;X.beginPath();for(const[a,b]of p.g?[[-1,-.3],[-.5,-.9],[.5,-.9],[1,-.3],[0,1]]:[[-1,-.6],[.3,-1],[1,.2],[.1,1],[-.9,.6]])X.lineTo(a*p.r,b*p.r);X.closePath();X.fill();X.lineWidth=2;X.strokeStyle=INK;X.stroke();X.restore();X.globalAlpha=1}
 if(V.flash){X.fillStyle=`rgba(255,255,255,${V.flash*.6})`;X.fillRect(-40,-40,W+80,PH+80)}
 X.restore();
}
function drawGate(g){
 const s=V.f/g.z,lw=Math.max(2,s*.035),LW=V.LW,gw=Math.min(1.25,LW*.92);
 for(const x of[-1.5,1.5]){const a=P(x*LW,2.7,g.z);rrect(a[0]-s*.06,a[1],s*.12,s*2.7,0,'#9a6134',lw)}
 {const a=P(-1.62*LW,2.3,g.z),b=P(1.62*LW,2.3,g.z);rrect(a[0],a[1],b[0]-a[0],s*.12,0,'#9a6134',lw)}
 g.opts.forEach((o,i)=>{const p=P((i-1)*LW,1.22,g.z),w=gw*s,h=1.22*s,x=p[0]-w/2,y=p[1];
  X.beginPath();X.moveTo(x,y+h);X.lineTo(x,y+h*.35);X.quadraticCurveTo(x,y,x+w/2,y);X.quadraticCurveTo(x+w,y,x+w,y+h*.35);X.lineTo(x+w,y+h);X.closePath();X.fillStyle=LC[i];X.fill();X.lineWidth=lw;X.strokeStyle=INK;X.stroke();
  X.fillStyle='rgba(42,26,18,.28)';X.fillRect(x+lw/2,y+h*.84,w-lw,h*.16);
  text(o,p[0],y+h*.46,s*.66,'#fff',w*.82)});
 const p=P(0,2.75,g.z),w=Math.min(LW*3.05,2.9)*s,h=1.38*s;rrect(p[0]-w/2,p[1],w,h,s*.14,'#fffdf5',lw*1.6);
 rrect(p[0]-w/2+lw*2,p[1]+lw*2,w-lw*4,h-lw*4,s*.09,'transparent',lw*.8,'#ffcf1c');text(g.q,p[0],p[1]+h/2,s*1.12,INK,w*.86);
}
function drawRock(g){
 const p=P(0,1.28,g.z),R=Math.min(1.35,V.W/2/V.f*V.ZN*.92)*p[2];X.save();X.translate(p[0],p[1]+(RM?0:Math.sin(V.t*9)*R*.025));
 X.fillStyle='rgba(40,20,10,.28)';X.beginPath();X.ellipse(0,R*1.02,R*.95,R*.13,0,0,7);X.fill();
 X.rotate(RM?0:Math.sin(V.t*5)*.05);
 const pts=[[-.95,-.25],[-.72,-.78],[-.2,-1],[.42,-.93],[.88,-.55],[1,.1],[.8,.7],[.3,.98],[-.4,.96],[-.86,.58]].map(([a,b])=>[a*R,b*R]);
 const path=()=>{X.beginPath();pts.forEach(q=>X.lineTo(...q));X.closePath()};
 path();X.fillStyle='#a58e7c';X.fill();X.save();X.clip();X.fillStyle='#846d5e';X.beginPath();X.ellipse(R*.75,R*.65,R*1.15,R*.8,-.6,0,7);X.fill();X.fillStyle='#c4b09d';X.beginPath();X.ellipse(-R*.5,-R*.82,R*.5,R*.2,-.5,0,7);X.fill();X.restore();
 path();X.lineWidth=Math.max(2,R*.035);X.lineJoin='round';X.strokeStyle=INK;X.stroke();
 for(const e of[-1,1]){X.beginPath();X.ellipse(e*R*.3,-R*.5,R*.16,R*.17,0,0,7);X.fillStyle='#fff';X.fill();X.stroke();X.beginPath();X.arc(e*R*.26,-R*.46,R*.07,0,7);X.fillStyle=INK;X.fill();X.lineWidth=R*.08;X.beginPath();X.moveTo(e*R*.5,-R*.78);X.lineTo(e*R*.13,-R*.62);X.stroke();X.lineWidth=Math.max(2,R*.035)}
 rrect(-R*.8,-R*.2,R*1.6,R*.78,R*.1,'#fffdf5',Math.max(2,R*.045));text(g.q,0,R*.19,R*.72,INK,R*1.45);X.restore();
}
function drawCart(){ // うしろから見た モグラのモグ
 const p=P(V.cart,0,V.CZ),u=V.PH*.0031*Math.min(1,V.W/V.PH*1.25);X.save();
 X.translate(p[0],Math.min(p[1],V.PH-6));X.scale(u,u);X.rotate(Math.max(-.14,Math.min(.14,(V.lane*V.LW-V.cart)*.12))+(RM?0:Math.sin(V.dist*3.1)*.012)+V.spin);
 if(!RM)X.translate(0,-Math.abs(Math.sin(V.dist*3.1))*1.6);
 X.lineWidth=3;X.strokeStyle=INK;X.lineJoin='round';
 const E=(x,y,a,b,f,r=0)=>{X.beginPath();X.ellipse(x,y,a,b,r,0,7);X.fillStyle=f;X.fill();X.stroke()};
 const up=V.arms>0;for(const e of[-1,1]){if(up){E(e*32,-78,7,19,'#6a4a3a',e*.35);E(e*39,-97,9,9,'#ffb09a')}}
 E(0,-56,27,29,'#6a4a3a');for(const e of[-1,1])E(e*24,-73,6,7,'#6a4a3a');E(0,-68,23,19,'#6a4a3a');
 X.beginPath();X.moveTo(-27,-73);X.bezierCurveTo(-26,-105,26,-105,27,-73);X.quadraticCurveTo(0,-65,-27,-73);X.fillStyle='#ffcf1c';X.fill();X.stroke();X.beginPath();X.moveTo(-6,-96);X.lineTo(-7,-70);X.lineTo(7,-70);X.lineTo(6,-96);X.closePath();X.fillStyle='#e5352b';X.fill();X.stroke();
 for(const e of[-1,1])E(e*26,-5,9,9,'#4b5563');
 X.beginPath();X.moveTo(-42,-47);X.lineTo(42,-47);X.lineTo(33,-8);X.lineTo(-33,-8);X.closePath();X.fillStyle='#c4472c';X.fill();X.stroke();
 X.beginPath();X.moveTo(18,-46);X.lineTo(40,-46);X.lineTo(32,-10);X.lineTo(14,-10);X.closePath();X.fillStyle='#9c3320';X.fill();
 X.beginPath();X.roundRect(-46,-52,92,10,4);X.fillStyle='#ffcf1c';X.fill();X.stroke();
 X.beginPath();X.arc(0,-26,12,0,7);X.fillStyle='#fffdf5';X.fill();X.stroke();X.font='900 15px '+FONT;X.textAlign='center';X.textBaseline='middle';X.fillStyle=INK;X.fillText('九',0,-25);
 if(!up)for(const e of[-1,1])E(e*30,-52,8,6,'#ffb09a');X.restore();
}
