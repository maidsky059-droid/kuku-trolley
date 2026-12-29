const $=i=>document.getElementById(i),ORDER=[5,2,3,4,6,7,8,9,1],KEY='kukuTrolley1'; // だんの順は教科書どおり
const S=Object.assign({stars:{},st:{},best:0,gems:0,spd:1,bgm:1,se:1,dans:[...ORDER],rmode:'pick'},(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}})());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const SPD=[['ゆっくり',15],['ふつう',10],['はやい',6]];
const COURSE=[{n:'じゅんばん コース',d:'×1から じゅんばんに。3つから えらぶ',mode:'pick'},{n:'バラバラ コース',d:'じゅんばんは ひみつ。3つから えらぶ',mode:'pick',mix:1,hp:3},{n:'いわくだき コース',d:'数字を うって、いわを こわす',mode:'key',mix:1,hp:3}];
const shuffle=a=>{for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const yomi=(a,b)=>YOMI[a][b-1].split('/');

/* ---- おと ---- */
let AC,mBgm,mSe,bufs={},vsrc,nextNote=0,beat=0;
function audio(){
 if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch{return}
  mBgm=AC.createGain();mSe=AC.createGain();mBgm.connect(AC.destination);mSe.connect(AC.destination);vol()}
 if(AC.state!=='running')AC.resume().catch(()=>{});
}
function vol(){if(AC){mBgm.gain.value=S.bgm?.16:0;mSe.gain.value=S.se?.9:0}}
function tone(f,t,d,type='triangle',v=.2,out=mSe,to){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);to&&o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d)}
function noise(t,d,v,fq){const b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**2;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=fq;g.gain.value=v;s.connect(f).connect(g).connect(mSe);s.start(t)}
function se(k){if(!AC||!S.se)return;const t=AC.currentTime;
 ({tap(){tone(620,t,.07,'square',.06)},ok(){[659,784,1047,1319].forEach((f,i)=>tone(f,t+i*.07,.3,'triangle',.22));noise(t,.25,.25,2400)},boom(){noise(t,.7,.8,700);tone(160,t,.5,'sawtooth',.25,mSe,40)},
 warn(){tone(880,t,.09,'square',.05)},go(){tone(520,t,.5,'square',.07,mSe,1040)},dash(){tone(260,t,.35,'sawtooth',.07,mSe,900)},win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,t+i*.13,.4,'triangle',.24))}})[k]()}
async function say(k){ // ことばが読み上げられる
 if(!AC||!S.se||!VOICE[k])return;
 const id=say.id=(say.id||0)+1;
 try{if(!bufs[k]){const b=atob(VOICE[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);bufs[k]=await new Promise((r,j)=>AC.decodeAudioData(u.buffer,r,j))}
  if(id!==say.id)return;try{vsrc&&vsrc.stop()}catch{}
  vsrc=AC.createBufferSource();vsrc.buffer=bufs[k];vsrc.connect(mSe);vsrc.start();
  if(S.bgm){const t=AC.currentTime;mBgm.gain.cancelScheduledValues(t);mBgm.gain.setValueAtTime(.05,t);mBgm.gain.setValueAtTime(.16,t+vsrc.buffer.duration)}}catch{}
}
const MEL=[0,4,7,9,7,4,2,4, 5,9,12,9,7,5,4,2, 0,4,7,12,11,9,7,4, 5,4,2,7,0,-1,0,-99],BAS=[0,0,5,5,0,0,5,7];
function music(){ // はずむ トロッコの曲
 if(!AC||AC.state!=='running'||!S.bgm)return;const step=G.fast?.15:.18;if(nextNote<AC.currentTime)nextNote=AC.currentTime+.05;
 while(nextNote<AC.currentTime+.25){const i=beat%32,b=130.8*2**(BAS[i>>2]/12),run=G.on&&G.ph!=='bad';
  if(MEL[i]>-9)tone(523.25*2**(MEL[i]/12),nextNote,.22,'triangle',.3,mBgm);
  if(i%2===0)tone(i%4?b*1.5:b,nextNote,.2,'square',.14,mBgm);
  if(run)tone(i%2?1900:1300,nextNote,.03,'square',i%4<2?.1:.03,mBgm);
  nextNote+=step;beat++}
}

/* ---- 出題 ---- */
const G={on:0,ph:'menu',paused:0,gate:null};
function choices(a,b){
 const n=a*b,near=shuffle([a*(b+1),a*(b-1),(a+1)*b,(a-1)*b]),odd=shuffle([n+10,n-10,n+1,n-1,n+2,n-2,n%10*10+(n/10|0)]);
 const o=[n];for(const v of[near[0],Math.random()<.4?odd[0]:near[1],...near,...odd])if(o.length<3&&v>0&&v<100&&!o.includes(v))o.push(v);
 return shuffle(o);
}
const weak=()=>Object.keys(S.st).filter(k=>S.st[k].weak).sort((p,q)=>S.st[q].ng-S.st[p].ng);
function start(cfg){
 audio();se('go');say('go');Object.assign(G,{on:1,ph:'intro',t:0,cfg,list:[...cfg.list],total:cfg.list.length,done:0,hp:cfg.hp||0,miss:[],gems:0,combo:0,n:0,gate:null,typed:'',paused:0,fast:cfg.rush});
 V.theme=cfg.theme;V.tracks=cfg.mode==='pick'?3:1;V.lane=0;V.spin=0;
 document.querySelectorAll('.scr').forEach(e=>e.hidden=true);$('menu').hidden=true;$('hud').hidden=$('pad').hidden=false;
 $('opts').hidden=cfg.mode!=='pick';$('keys').hidden=cfg.mode==='pick';
 document.querySelectorAll('#opts button').forEach(b=>{b.textContent='？';b.disabled=true});
 setEq();hud();layout();telop(`<em>${cfg.title}</em><small>しゅっぱつ しんこう！</small>`);
}
function rushFact(){
 const all=[];for(const a of S.dans)for(let b=1;b<10;b++){const k=a+'x'+b;if(!G.last||!G.last.includes(k))for(let i=S.st[k]&&S.st[k].weak?3:1;i--;)all.push([a,b])}
 return all[Math.random()*all.length|0];
}
function ask(){
 const q=G.cfg.rush?rushFact():G.list.shift();if(!q)return finish(true);
 const[a,b]=q;G.q=q;G.last=[...(G.last||[]).slice(-3),a+'x'+b];G.t=0;G.typed='';G.ans=null;G.ph='ask';G.beep=0;V.lane=0;V.spin=0;
 G.T=G.cfg.rush?Math.max(4.5,11-G.done*.16)*(G.cfg.mode==='key'?1.25:1):SPD[S.spd][1]*(G.cfg.mode==='key'?1.25:1);
 G.gate={kind:G.cfg.mode==='key'?'rock':'gate',q:`${a} × ${b}`,z:V.ZF,opts:G.cfg.mode==='key'?[]:choices(a,b)};
 document.querySelectorAll('#opts button').forEach((e,i)=>{e.disabled=false;e.classList.remove('sel');e.textContent=G.gate.opts[i]??''});
 telop('');setEq();
}
function answer(v,lane){
 if(G.ph!=='ask'||G.paused)return;const[a,b]=G.q;G.ans=v;G.right=v===a*b;G.ph='dash';G.left=1-G.t/G.T;G.t=0;G.z0=G.gate.z;se('dash');
 if(G.cfg.mode==='pick'){V.lane=lane-1;document.querySelectorAll('#opts button').forEach((e,i)=>{e.disabled=true;e.classList.toggle('sel',i===lane)})}
}
function mark(ok){const k=G.q.join('x'),r=S.st[k]||(S.st[k]={ok:0,ng:0,run:0,weak:0});if(ok){r.ok++;r.run++;if(r.run>=3)r.weak=0}else{r.ng++;r.run=0;r.weak=1}save()}
const COL=['#ffcf1c','#5fe0e0','#ff6fa5','#7ed058','#fff'];
function good(){
 mark(true);G.ph='good';G.t=0;G.done++;G.combo++;const p=10+Math.round(G.left*10)+Math.min(10,G.combo);G.gems+=p;S.gems+=p;save();
 const c=P(G.gate.kind==='rock'?0:V.lane*V.LW,1.3,G.gate.z);burst(c[0],c[1],RM?12:44,COL);if(G.gate.kind==='rock')burst(c[0],c[1],RM?8:30,['#a58e7c','#846d5e','#c4b09d'],1.3);
 G.gate=null;V.arms=1.3;V.flash=RM?0:1;se('ok');const y=yomi(...G.q);say(G.q.join('x'));
 telop(`${y[0]} <em>${y[1]}</em>${G.combo>=3?`<small>${G.combo}れんぞく せいかい！</small>`:''}`);
 if(G.cfg.rush&&G.done%10===0)V.theme=ORDER[(ORDER.indexOf(V.theme)+1)%9];hud();
}
function bad(){
 mark(false);G.ph='bad';G.t=0;G.combo=0;if(G.cfg.hp)G.hp--;const k=G.q.join('x');if(!G.miss.includes(k))G.miss.push(k);
 if(!G.cfg.rush)G.list.push(G.q);const c=P(V.cart,.8,2.7);burst(c[0],c[1],RM?8:26,['#a58e7c','#e5352b','#fff']);
 V.shake=1;V.spin=.32;G.gate=null;se('boom');$('warn').style.opacity=0;telop(G.ans==null?'じかんぎれ！':'ドッカーン！');hud();
}
function teach(){ // まちがえたら、かけ算の いみを 見せる
 const[a,b]=G.q,y=yomi(a,b);G.ph='teach';telop('');$('eW').textContent=G.ans==null?'じかんぎれ。いっしょに たしかめよう':`${G.ans} ではなかったね。たしかめよう`;
 $('eQ').innerHTML=`${a}×${b}＝<em>${a*b}</em>`;$('eY').textContent=y.join(' ');
 $('dots').innerHTML=Array.from({length:b},(_,i)=>`<div>${'<i></i>'.repeat(a)}<span>${a*(i+1)}</span></div>`).join('');
 $('eT').textContent=`${a}こずつが ${b}れつ`+(b>1?`。${a}×${b-1}の ${a*(b-1)}に ${a}を たすと ${a*b}`:'');
 $('teach').hidden=false;say(a+'x'+b);setTimeout(()=>$('eN').focus({preventScroll:true}),50);
}
function next(){$('teach').hidden=true;V.spin=0;if(G.cfg.hp&&G.hp<=0)return finish(false);ask()}
function finish(clear){
 G.ph='end';G.t=0;G.gate=null;telop('');const c=G.cfg,perfect=clear&&!G.miss.length;let star='';
 $('rP').textContent=`ほうせき ＋${G.gems}（ぜんぶで ${S.gems}）`;$('rA').textContent='もういちど';
 G.again=c;
 if(c.rush){const nb=G.done>S.best;if(nb)S.best=G.done;$('rT').textContent=`${G.done}もん せいかい！`;star=nb&&G.done?'しんきろく！':'';$('rP').textContent+=`　さいこう ${S.best}もん`}
 else{$('rT').textContent=!clear?'もう ちょっと！':perfect?'パーフェクト！':'ゴール！';
  if(clear&&c.dan){const a=S.stars[c.dan]||(S.stars[c.dan]=[0,0,0]);a[c.ci]=1;star=a.map(v=>v?'★':'☆').join('');
   if(c.ci<2){$('rA').textContent='つぎの コースへ';G.again=dcfg(c.dan,c.ci+1)}}}
 $('rs').textContent=star;$('rs').style.fontSize=c.rush?'34px':'';$('rs').style.letterSpacing=c.rush?0:'';$('rs').hidden=!star;
 $('rW').textContent=G.miss.length?'まちがえた九九： '+G.miss.map(k=>{const[a,b]=k.split('x');return`${a}×${b}＝${a*b}`}).join('、'):'';
 save();$('pad').hidden=$('hud').hidden=true;$('result').hidden=false;layout();
 if(clear||c.rush){se('win');V.arms=9;setTimeout(()=>G.ph==='end'&&say(perfect?'perfect':clear?'clear':'over'),700);burst(V.W/2,V.PH*.3,RM?10:70,COL)}else say('over');
}
const dcfg=(d,ci)=>{const c=COURSE[ci],l=Array.from({length:9},(_,i)=>[d,i+1]);return{title:`${d}のだん`,dan:d,ci,theme:d,mode:c.mode,hp:c.hp,get list(){return c.mix?shuffle([...l]):l}}};

/* ---- 1コマずつ すすめる ---- */
function step(dt){
 if(G.paused)return;G.t+=dt;const g=G.gate;let sp=G.on?6:3.2;
 if(G.ph==='intro'){if(G.t>1.7)ask()}
 else if(G.ph==='ask'){const p=G.t/G.T;g.z=V.ZF+(V.ZN-V.ZF)*p;const w=Math.max(0,(p-.72)/.28);$('warn').style.opacity=w*(RM?.5:.45+.35*Math.sin(G.t*14));
  if(w&&G.t>G.beep){se('warn');G.beep=G.t+.5-w*.3}if(p>=1)bad()}
 else if(G.ph==='dash'){$('warn').style.opacity=0;sp=20;
  if(g.kind==='gate'){const d=RM?.3:.5,k=Math.min(1,G.t/d);g.z=G.z0+(V.ZN-.1-G.z0)*k*k;if(k>=1)G.right?good():bad()}
  else{sp=8;const k=Math.min(1,G.t/.38),c=P(0,1.1,g.z),y0=V.PH*.75;
   if(k<1)g.shot={t:G.ans,x:V.cx+(c[0]-V.cx)*k,y:y0+(c[1]-y0)*k-Math.sin(k*3.14)*V.PH*.12,r:V.PH*.2*(1-k*.45)};
   else if(G.right)good();else{const j=Math.min(1,(G.t-.38)/.35);g.shot={t:G.ans,x:c[0]+j*V.W*.5,y:c[1]-j*V.PH*.5,r:V.PH*.11};g.z=G.z0+(V.ZN-G.z0)*j*j;if(j>=1)bad()}}}
 else if(G.ph==='good'){sp=11;if(G.t>(G.cfg.rush?1:1.7))ask()}
 else if(G.ph==='bad'){sp=0;if(G.t>1.1)teach()}
 else if(G.ph==='teach')sp=0;
 moveScene(dt,sp);
}
let lt=0;function loop(t){const dt=Math.min(.05,(t-lt)/1000||0);lt=t;step(dt);drawScene(G.gate);music();requestAnimationFrame(loop)}
function layout(){
 const wide=innerWidth>820&&innerWidth>innerHeight;
 if(G.ph==='menu')wide?resize(innerHeight,(innerWidth-560)/2/innerWidth):resize(innerHeight-document.querySelector('.side').offsetHeight);
 else resize(innerHeight-($('pad').hidden?0:$('pad').offsetHeight));
}
function telop(h){const e=$('telop');e.innerHTML=h;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
function hud(){
 $('hp').hidden=!G.cfg.hp;$('hp').innerHTML='♥'.repeat(Math.max(0,G.hp))+'<s>'+'♥'.repeat(Math.max(0,(G.cfg.hp||0)-G.hp))+'</s>';
 $('prog').style.visibility=G.cfg.rush?'hidden':'';$('prog').firstChild.style.width=G.done/G.total*100+'%';$('gem').textContent=G.cfg.rush?`${G.done}もん`:`ほうせき ${G.gems}`}
function setEq(){const e=$('eq');if(!e)return;const q=G.q&&G.ph==='ask'?G.q:null;e.innerHTML=`${q?q.join('×'):'？×？'} ＝ <b>${G.typed||'&nbsp;'}</b>`}
function key(k){
 if(G.ph!=='ask'||G.paused||G.cfg.mode!=='key')return;
 if(k==='del')G.typed=G.typed.slice(0,-1);else if(k==='ok'){if(G.typed)answer(+G.typed);return}else if(G.typed.length<2&&!(k==='0'&&!G.typed))G.typed+=k;
 se('tap');setEq();
}
function menu(){
 Object.assign(G,{on:0,ph:'menu',gate:null,paused:0,fast:0});V.tracks=1;V.lane=0;V.spin=0;V.arms=0;parts=[];$('warn').style.opacity=0;telop('');
 document.querySelectorAll('.scr').forEach(e=>e.hidden=true);$('hud').hidden=$('pad').hidden=true;$('menu').hidden=false;
 $('dans').innerHTML=ORDER.map(d=>{const s=S.stars[d]||[0,0,0];return`<button data-d="${d}" style="--c:${THEME[d].c}" aria-label="${d}のだん ほし${s.filter(Boolean).length}こ"><i></i><strong><b>${d}</b>のだん</strong><span class="st">${s.map(v=>v?'<u>★</u>':'★').join('')}</span></button>`}).join('');
 const w=weak().length;$('bWeak').disabled=!w;$('bWeak').textContent=w?`にがて たいじ（${w}）`:'にがて なし';
 $('spd').innerHTML=SPD.map((x,i)=>`<button data-s="${i}" aria-pressed="${S.spd===i}">${x[0]}</button>`).join('');
 $('snd').innerHTML=`<button data-m="bgm" aria-pressed="${!!S.bgm}">おんがく</button><button data-m="se" aria-pressed="${!!S.se}">こえ・おと</button>`;layout();
}
function openCourse(d){
 V.theme=d;const s=S.stars[d]||[0,0,0];$('cT').textContent=`${d}のだん・${THEME[d].n}`;
 $('cL').innerHTML=COURSE.map((c,i)=>`<button class="crs" data-c="${i}"><b>${c.n}</b><small>${c.d}</small><span class="${s[i]?'on':''}">★</span></button>`).join('');
 $('cL').onclick=e=>{const b=e.target.closest('[data-c]');b&&start(dcfg(d,+b.dataset.c))};$('course').hidden=false}
function openRush(){
 $('rB').textContent=S.best?`さいこう ${S.best}もん`:'';$('rD').innerHTML=[1,2,3,4,5,6,7,8,9].map(d=>`<button data-d="${d}" aria-pressed="${S.dans.includes(d)}">${d}</button>`).join('');
 $('rM').innerHTML=[['pick','3つから えらぶ'],['key','数字を うつ']].map(m=>`<button data-m="${m[0]}" aria-pressed="${S.rmode===m[0]}">${m[1]}</button>`).join('');$('rGo').disabled=!S.dans.length;$('rush').hidden=false}
function openTable(){
 $('tY').textContent='マスを おすと、となえるよ。';let h='<span>×</span>'+[1,2,3,4,5,6,7,8,9].map(b=>`<span>${b}</span>`).join('');
 for(let a=1;a<10;a++){h+=`<span>${a}</span>`;for(let b=1;b<10;b++){const r=S.st[a+'x'+b];h+=`<button data-k="${a}x${b}" class="${!r?'':r.weak?'ng':r.run>=3?'m2':'m1'}" aria-label="${a}かける${b}は${a*b}">${a*b}</button>`}}
 $('tbl').innerHTML=h;$('table').hidden=false}
function pause(on){if(!G.on||G.ph==='end'||G.ph==='teach')return;G.paused=on;$('pause').hidden=!on}

$('keys').innerHTML='<div id="eq"></div>'+['1','2','3','4','5','del','6','7','8','9','0','ok'].map(k=>`<button data-k="${k}" class="${k==='ok'?'w go':k==='del'?'w':''}">${k==='del'?'けす':k==='ok'?'こたえる':k}</button>`).join('');
addEventListener('pointerdown',audio,true);addEventListener('click',audio,true);
const on=(i,f)=>$(i).addEventListener('click',e=>{se('tap');f(e)}),near=(e,a)=>e.target.closest(`[data-${a}]`)?.dataset[a];
$('opts').addEventListener('pointerdown',e=>{const i=[...$('opts').children].indexOf(e.target.closest('button'));if(i>=0&&G.gate)answer(G.gate.opts[i],i)});
$('keys').addEventListener('pointerdown',e=>{const k=near(e,'k');k&&key(k)});
on('dans',e=>{const d=near(e,'d');d&&openCourse(+d)});on('bRush',openRush);on('bTbl',openTable);
on('bWeak',()=>{const l=weak().slice(0,10).map(k=>k.split('x').map(Number));l.length&&start({title:'にがて たいじ',theme:l[0][0],mode:'pick',list:l})});
on('spd',e=>{const s=near(e,'s');if(s){S.spd=+s;save();menu()}});on('snd',e=>{const m=near(e,'m');if(m){S[m]=S[m]?0:1;vol();save();menu()}});
on('rD',e=>{const d=+near(e,'d');if(d){S.dans=S.dans.includes(d)?S.dans.filter(x=>x!==d):[...S.dans,d];save();openRush()}});on('rM',e=>{const m=near(e,'m');if(m){S.rmode=m;save();openRush()}});
on('rGo',()=>start({title:'ゴールドラッシュ',rush:1,hp:3,theme:ORDER[Math.random()*9|0],mode:S.rmode,list:[]}));
on('tbl',e=>{const k=near(e,'k');if(k){const[a,b]=k.split('x');$('tY').textContent=`${a}×${b}＝${a*b}　${yomi(a,b).join(' ')}`;say(k)}});
on('eN',next);on('bPause',()=>pause(1));on('pC',()=>pause(0));on('pQ',menu);on('rA',()=>start(G.again));on('rH',menu);
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>{se('tap');menu()}));
addEventListener('keydown',e=>{if(!G.on||e.repeat||e.metaKey||e.ctrlKey)return;const k=e.key;
 if(k==='Escape')return pause(G.paused?0:1);if(G.ph!=='ask'||G.paused)return;
 if(G.cfg.mode==='key'){if(/^\d$/.test(k))key(k);else if(k==='Backspace')key('del');else if(k==='Enter')key('ok');else return;e.preventDefault()}
 else{const i={1:0,2:1,3:2,ArrowLeft:0,ArrowUp:1,ArrowRight:2}[k];if(i!=null){answer(G.gate.opts[i],i);e.preventDefault()}}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause(1);AC&&AC.suspend()}else audio()});
addEventListener('resize',layout);document.fonts&&document.fonts.ready.then(layout);
V.theme=5;menu();requestAnimationFrame(loop);
