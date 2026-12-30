'use strict';
/* ================= save */
const KEY='prawie2',SV={lv:0,st:[],co:60,li:5,lt:0,pend:0,mu:1,fx:1,vi:1,lang:0,tips:{},hats:[],hat:'',best:{n:0,mm:null},day:null,gift:{d:'',n:0},fin:0,rated:0,all:0};
try{const q=JSON.parse(localStorage.getItem(KEY));if(q)Object.assign(SV,q)}catch(e){}
const APP=!!window.AdBridge,toApp=o=>{try{window.AdBridge.postMessage(JSON.stringify(o))}catch(e){}};
const save=()=>{const s=JSON.stringify(SV);try{localStorage.setItem(KEY,s)}catch(e){}if(APP)toApp({type:'save',k:KEY,v:s})};
/* languages: 0 = like the phone, then the list below. Polish and English live in the code, the rest in lang.js */
const LG=[['','Auto'],['pl','Polski'],['en','English'],['es','Español'],['pt','Português'],['de','Deutsch'],['fr','Français'],['it','Italiano'],['ru','Русский'],['ja','日本語'],['ko','한국어'],['zh','中文']];
let LNG='en',LM=null;const setLang=()=>{const u=(navigator.languages&&navigator.languages[0]||navigator.language||'en').toLowerCase().slice(0,2);LNG=(LG[SV.lang]||LG[0])[0]||(LG.some(l=>l[0]==u)?u:'en');LM=LT[LNG]?new Map(LK.map((k,i)=>[k,LT[LNG][i]])):null;document.documentElement.lang=LNG=='zh'?'zh-Hans':LNG=='pt'?'pt-BR':LNG};setLang();
const t=(p,e)=>{if(LNG=='pl')return p;if(!LM||!e)return e;const n=[],k=e.trim().replace(/\d+(?:[.,]\d+)?/g,q=>{n.push(q);return'#'}),v=LM.get(k);if(v==null)return e;let i=0;return v.replace(/#/g,()=>n[i++])+(e.endsWith(' ')?' ':'')},nm=o=>t(o.pl,o.en);
const fmt=v=>(v<10?v.toFixed(1):Math.round(v)+'').replace('.','en ja ko zh'.includes(LNG)?'.':',');
const today=()=>{const d=new Date;return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const plu=(n,a,b,c)=>n==1?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
/* ================= lives: five, one back every 20 minutes, also while the game is closed */
const MAXL=5,REGEN=20*60e3,FREE_LV=5,ADL=3;
function lifeTick(){const n=Date.now();if(SV.li>=MAXL){SV.lt=0;return}if(!SV.lt||SV.lt>n)SV.lt=n;const k=floor((n-SV.lt)/REGEN);if(k>0){SV.li=min(MAXL,SV.li+k);SV.lt=SV.li>=MAXL?0:SV.lt+k*REGEN;save()}}
const lifeLeft=()=>SV.li>=MAXL?0:max(0,REGEN-(Date.now()-SV.lt)),mmss=ms=>{const s=Math.ceil(ms/1000);return floor(s/60)+':'+String(s%60).padStart(2,'0')};
function lifeLose(){lifeTick();if(SV.li>=MAXL)SV.lt=Date.now();SV.li=max(0,SV.li-1);SV.pend=0;save()}
if(SV.pend)lifeLose();lifeTick();
/* ================= ads. In the app these calls go to AdMob through AdBridge; here a labelled stand-in is shown */
const Ads=(()=>{let id=0,wait={},last=0,cnt=0;
 const fake=(kind,cb)=>{const o=$('ad');o.className='on';let n=kind=='rewarded'?4:3;$('adk').textContent=kind=='rewarded'?t('Reklama z nagrodą','Rewarded ad'):t('Reklama pełnoekranowa','Full-screen ad');$('adp').textContent=t('Tu w aplikacji pojawi się prawdziwa reklama z AdMob.','The real AdMob ad appears here in the app.');const b=$('adx');b.disabled=true;const tk=()=>{if(n<=0){b.disabled=false;b.textContent=kind=='rewarded'?t('Odbierz nagrodę','Collect reward'):t('Zamknij','Close');return}b.textContent=n--;setTimeout(tk,T_AD)};tk();b.onclick=()=>{o.className='';cb(true)}};
 const run=(type,cb)=>{last=Date.now();snd.pause(1);const fin=ok=>{snd.pause(0);last=Date.now();cb(ok)};if(APP){wait[++id]=r=>{if(r==='brak'&&type=='rewarded')toast(t('Reklama jeszcze się ładuje. Spróbuj za chwilę','The ad is still loading. Try again in a moment'));fin(r===true)};toApp({type,id})}else fake(type,fin)};
 const css=(k,v)=>document.documentElement.style.setProperty(k,(+v||0)+'px');
 window.SlingApp={result(i,r){const f=wait[i];delete wait[i];f&&f(r)},setInsets(a,b){css('--st',a);css('--sb',b);size()},setBannerHeight(h){css('--ban',h);size()},
  /* saves kept by the app itself: used only when the web storage is empty */
  restore(m){let own=null;try{own=localStorage.getItem(KEY)}catch(e){}if(own||!m[KEY])return;try{Object.assign(SV,JSON.parse(m[KEY]));save();setLang();snd.set(SV.fx,SV.mu);menu()}catch(e){}},
  back(){if($('ad').className=='on')return;if($('sheet').classList.contains('on')){$('shx').click();return}if(S.m=='menu'){if($('pan').classList.contains('on'))closeAll();else toApp({type:'exit'});return}if(S.paused){$('rs')&&$('rs').click();return}if(S.m!='end')pause()}};
 return{reward(cb){cnt=0;run('rewarded',ok=>ok&&cb())},
  /* full screen: only between levels, every 4th finished level, never before level 6, never twice within 75 s */
  between(cb){cnt++;if(cnt>=4&&SV.lv>=5&&Date.now()-last>75e3){cnt=0;run('interstitial',cb)}else cb()},get cnt(){return cnt},set cnt(v){cnt=v}}})();
let T_AD=1000,toT=0;const toast=s=>{const o=$('toast');o.textContent=s;o.className='on';clearTimeout(toT);toT=setTimeout(()=>o.className='',2600)};
window.appPause=()=>snd.pause(1);window.appResume=()=>snd.pause(0);
document.addEventListener('visibilitychange',()=>snd.pause(document.hidden));
const buzz=p=>{if(SV.vi)try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ================= words */
const RATE=[[2,'Niemożliwe!','Impossible!',40],[8,'Futrzak wstrzymał oddech','The furball held its breath',20],[20,'Wisi na włosku','Hanging by a thread',12],[45,'Pięknie','Beautiful',8],[90,'Dobrze','Good',5],[1e9,'Uff, wystarczy','Phew, that counts',3]];
const RATM=[[2,'W sam środek!','Dead centre!',40],[6,'Prawie idealnie','Almost perfect',20],[14,'Pięknie','Beautiful',12],[28,'Dobrze','Good',8],[1e9,'Mieści się','It fits',4]];
const rate=(z,mm)=>(z.t=='edge'?RATE:RATM).find(q=>mm<q[0]);
const TIPS={e:['Przesuń palcem w górę i puść. Zatrzymaj się za taśmą','Swipe up and let go. Stop past the tape'],b:['Teraz zatrzymaj się między liniami','Now stop between the two lines'],d:['Zatrzymaj się na podstawce','Stop on the coaster'],two:['To, co postawisz, zostaje na stole. Nie strąć tego','What you place stays on the table. Do not knock it off'],p:['Omiń łapę. Celuj w drugą stronę','Avoid the paw. Aim for the other side'],q:['Łapa zmienia strony. Wyczuj moment','The paw changes sides. Pick your moment'],w:['Kałuża: tu wszystko ślizga się dalej','A puddle: things slide further here'],h:['Miód: hamuje bardzo mocno','Honey: it brakes hard'],v:['Wiatr znosi na bok. Celuj pod wiatr','The wind pushes sideways. Aim into it'],o:['Omijaj przeszkody albo odbij się od nich','Go around obstacles or bounce off them'],c:['Luźne bile można rozepchnąć','Loose balls can be pushed away'],B:['Taśma przesuwa w bok i nie pozwala się zatrzymać','The belt carries things sideways, you cannot stop on it'],K:['Strąć wszystkie puszki ze stołu','Knock every can off the table'],R:['Uderz bilą w rzecz z żółtym kółkiem. To ona ma stanąć w celu','Hit the thing with the yellow ring. It must stop in the target'],H:['Uwaga, dziura w stole','Mind the hole in the table'],y:['Okrągły brzeg: po bokach jest bliżej','A round edge: it is closer at the sides'],s:['Statek się kołysze i znosi na boki','The ship sways and pulls sideways'],j:['Sprężyny odbijają z całej siły','Springs kick things back hard'],z:['Dopalacz: tu wszystko nagle przyspiesza','Booster: things suddenly speed up here'],g:['Autko jeździ w poprzek. Wyczuj moment','The toy car drives across. Pick your moment'],a:['Magnes przyciąga. Celuj trochę obok','The magnet pulls. Aim a little to the side'],t:['Niebieski portal przerzuca do pomarańczowego','The blue portal sends you to the orange one'],f:['Zapamiętaj linię, zaraz zniknie','Remember the line, it is about to vanish'],$:['Zbierz monety po drodze','Collect the coins on the way'],m:['Cel się rusza. Liczy się chwila zatrzymania','The target moves. The moment you stop is what counts'],narrow:['Wąski blat: można spaść też z boku','A narrow top: you can fall off the sides too'],cush:['Bandy odbijają. Skorzystaj z nich','Cushions bounce you back. Use them'],ice:['Lód: pchaj dużo delikatniej','Ice: push much more gently']};
const FALL=[['Za mocno!','Too hard!'],['Futrzak jest zachwycony','The furball is delighted'],['Prawie… ale nie','Almost… but no']],BORED=[['Za słabo. Futrzak ziewa','Too weak. The furball yawns'],['Nuda. Za krótko','Boring. Too short']],OVER=[['Za daleko','Too far'],['Obok celu','Missed the target']];

/* ================= state */
const S={shot:0,m:'menu',mode:'lvl',time:0,t:0,x:0,z:7,v:0,mood:'watch',close:0,push:0,slow:1,sw:0,pw:0,drag:0,fall:null,B:[],act:null,L:null,tries:3,zt:0,acc:0,q:[]};
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const IC={heart:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 20.500C5 15.700 2.500 12 2.500 8.300 2.500 5.300 4.800 3.200 7.400 3.200c1.900 0 3.600 1 4.600 2.800 1-1.800 2.700-2.800 4.600-2.800 2.600 0 4.900 2.100 4.900 5.100 0 3.700-2.500 7.400-9.500 12.200z"/></svg>',coin:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#f0a21c"/><circle cx="12" cy="12" r="7" fill="#ffd45a"/><path d="M12 8v8" stroke="#c67a08" stroke-width="2.400" stroke-linecap="round"/></svg>',star:'<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3.200l2.700 5.600 6.100.9-4.400 4.300 1 6.100-5.400-2.900-5.400 2.900 1-6.100L3.200 9.700l6.100-.9z"/></svg>',play:'<svg viewBox="0 0 24 24"><rect x="2" y="4.500" width="20" height="15" rx="4.500" fill="none" stroke="currentColor" stroke-width="2.200"/><path d="M10 8.800l5.200 3.200-5.200 3.200z" fill="currentColor"/></svg>',lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9.500" rx="3" fill="currentColor"/><path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2.400"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M8.500 6v12M15.500 6v12" stroke="currentColor" stroke-width="3.600" stroke-linecap="round"/></svg>',gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.500" cy="7" r="2.500"/><circle cx="8.500" cy="17" r="2.500"/></svg>',map:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2.500"/><rect x="13" y="3" width="8" height="8" rx="2.500"/><rect x="3" y="13" width="8" height="8" rx="2.500"/><rect x="13" y="13" width="8" height="8" rx="2.500"/></svg>',inf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"><path d="M12 12c-1.800-2.600-3.400-4-5.500-4a4 4 0 000 8c2.100 0 3.700-1.400 5.500-4s3.400-4 5.500-4a4 4 0 010 8c-2.100 0-3.700-1.400-5.500-4z"/></svg>',cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><rect x="3.500" y="5" width="17" height="15.500" rx="3.500"/><path d="M8 2.800v4M16 2.800v4M8.500 13.500l2.500 2.500 4.500-5"/></svg>',hat:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 18.500L2.800 7.500l5 3.800L12 4l4.200 7.300 5-3.800L20 18.500a1.500 1.500 0 01-1.500 1.300h-13A1.500 1.500 0 014 18.500z"/></svg>'};
const life='<svg viewBox="0 0 19 27"><path d="M2 2h15l-1.700 21.500a2 2 0 01-2 1.800H5.700a2 2 0 01-2-1.800z" fill="#fff3df" fill-opacity=".25" stroke="#fff3df" stroke-width="2" stroke-linejoin="round"/><path d="M3.400 9h12.200l-1.100 13.200a1 1 0 01-1 .9H5.500a1 1 0 01-1-.9z" fill="#ffbc3a"/></svg>';
/* ================= the rules of a round */
const extra=n=>{const c=floor(n/NL);if(c<25)return[];const R=rng(c*977+3),its=WO[chap(c).w].items,k=Object.keys(IT).filter(k=>!its.includes(k));return[k[floor(R()*k.length)],k[floor(R()*k.length)]]};
const lvOf=n=>{const[code,seed,size]=TU[n],q=chap(floor(n/NL)),L=build(q.w,code,seed,size,extra(n));L.mood=q.mood;return L};
function clearTable(){for(const b of S.B)if(b.q)freeIt(b.q);S.B=[];S.act=null;S.tgt=null;for(const o of obs)o.visible=false}
function hud(){$('try').innerHTML=[0,1,2].map(i=>i<S.tries?life:life.replace('<svg','<svg class="x"')).join('');
 $('lvn').innerHTML=S.mode=='lvl'?t('Poziom ','Level ')+(S.n+1):S.mode=='run'?`${t('Trafienia ','Hits ')}${S.cnt}<i>${SV.best.n?t('rekord ','best ')+SV.best.n:''}</i>`:t('Dzisiejszy strzał','Shot of the day');
 const q=$('que');if(S.mode=='lvl'&&S.all.length>1){q.innerHTML=S.all.map((o,i)=>`<img alt="" src="${icon(o.k)}" class="${o.ok?'ok':S.act&&S.act.o==o?'now':''}">`).join('');q.hidden=false}else q.hidden=true}
function setLevel(L){clearTable();S.L=L;place(L.w,L.mood||0);tableGeo(WO[L.w].w,L.cv,L.hole);snd.song(L.w);const used={};for(const o of L.obs){const k=o.k;used[k]=used[k]||0;let g=obs.filter(q=>q.k==k)[used[k]++];if(!g){g=mkObs(k);g.k=k;obs.push(g)}g.visible=true;g.position.set(o.x,0,o.z);g.hop=0;o.g=g}
 L.loose.forEach(o=>addLoose(o));
 boost.visible=false;for(const p of L.pud)if(p.t=='boost'){boost.visible=true;boost.position.x=p.x;boost.position.z=p.z}
 ports.forEach((g,i)=>{g.visible=!!L.por;if(L.por){const q=i?L.por.b:L.por.a;g.position.set(q.x,0,q.z)}});S.coins=L.coin.map(q=>({...q}));
 puds.forEach((g,i)=>{const p=L.pud.find(p=>p.t==(i?'honey':'wet'));g.visible=!!p;if(p){g.position.set(p.x,0,p.z);g.scale.set(p.rx,1,p.rz)}});
 belt.visible=!!L.belt;if(L.belt){belt.position.z=(L.belt.z0+L.belt.z1)/2;belt.scale.x=min(1,WO[L.w].w/4.8);beltT.repeat.x=8*belt.scale.x*(L.belt.v<0?-1:1)}
 S.zi=0;S.zt=0}
function addLoose(o){const b=mk(o.k,o.x,o.z,o);b.q=getIt(o.k,o.v||'');b.lo=1;b.set=1;b.def=o;if(o.tgt){b.tgt=1;S.tgt=b}S.B.push(b);return b}
const mkAll=L=>{const q=L.goal=='K'?L.loose.filter(o=>o.tgt).map((o,i)=>({k:'can',i,ok:false})):L.items.map((k,i)=>({k,i,ok:false}));if(L.goal!='S')S.shot=0;return q};
/* put the next thing at the near end */
function next(){for(const b of S.B)if(b.gone)freeIt(b.q);S.B=S.B.filter(b=>!b.gone);const L=S.L,o=S.all.find(o=>!o.ok),k=L.goal=='K'?L.shot[S.shot++%L.shot.length]:o.k;if(L.goal=='R'&&!S.B.some(q=>q.tgt))addLoose(L.loose[0]);const b=mk(k,0,Z0);b.o=o;b.q=getIt(k);S.B.push(b);S.act=b;S.zi=o.i;S.m='aim';S.t=0;S.mood='watch';S.drag=0;S.drop=.9;S.fall=null;S.sw=0;S.swd=0;S.x=0;S.z=Z0;S.v=0;S.frz=0;$('res').classList.remove('on');hud();tip()}
function tip(){const L=S.L,c=[];if(S.mode=='lvl'||S.mode=='day'){const W=WO[L.w];c.push(L.goal!='S'?L.goal:L.zone.t=='edge'?'e':L.zone.t=='band'?'b':'d');if(L.n>1&&S.all.some(o=>o.ok))c.push('two');if(W.w<3&&!W.cush)c.push('narrow');if(W.cush)c.push('cush');if(W.mu<.7)c.push('ice');if(L.paw)c.push(L.paw==2?'q':'p');for(const p of L.pud)c.push(p.t=='wet'?'w':p.t=='honey'?'h':'z');if(L.wind)c.push('v');if(L.hole.length)c.push('H');if(L.cv)c.push('y');if(L.sway)c.push('s');if(L.mag)c.push('a');if(L.por)c.push('t');if(L.fade)c.push('f');if(L.obs.some(o=>o.sp))c.push('j');if(L.obs.some(o=>o.mv))c.push('g');if(L.obs.some(o=>o.k<3))c.push('o');if(L.loose.some(o=>!o.tgt))c.push('c');if(L.coin.length)c.push('$');if(L.belt)c.push('B');if(L.mv)c.push('m')}
 S.tc=c;const nw=c.filter(k=>!SV.tips[k]),k=nw.length?nw[(S.tn=(S.tn||0)+1)%nw.length]:null;S.tip=k;(S.ts=S.ts||new Set()).add(k);const it=IT[S.act.k];
 if(k)hint(t(...TIPS[k]),0,1);else if(S.lastK!=S.act.k){const a=it.a;hint(nm(it)+' · '+(a<7.5?t('toczy się bardzo daleko','rolls very far'):a<8.6?t('ślizga się dalej','slides further'):a>9.8?t('szybko hamuje','stops quickly'):t('ślizga się średnio','slides normally')),1)}else hint('');
 $('hand').classList.toggle('on',S.mode=='lvl'&&S.n==0&&!S.fails);S.lastK=S.act.k}
function hint(s,sm,nw){if(s){$('ht').textContent=s;$('hint').className='t on'+(sm?' sm':'')+(nw?' nw':'');$('ht').dataset.n=t('Nowość','New');S.hh=$('hint').getBoundingClientRect().height+(nw?18:0)}else $('hint').className='t'}
function show(big,msg,mm,low){$('num').innerHTML=mm?`${big}<small>mm</small>`:big;$('msg').textContent=msg;$('res').className='t on '+(low?'hi':'lo')}
function push(s,ang,k){const v=k==null?speed(s,ang):speedK(s,k),b=S.act;b.vz=-v.v;b.vx=v.vx;b.on=true;b.z=S.z;S.m='slide';S.t=0;S.mood='hunt';S.acc=0;hint('');$('hand').classList.remove('on');snd.push(v.v)}
function fly(b,ax){b.f={ax,a:0,w:.6+hypot(b.vx,b.vz)*.12,y:0,vy:0,vx:b.vx,vz:b.vz,s:ax=='x'?Math.sign(b.x):-1};b.on=false}
function onEv(e,b,v,o){if(e=='boost')snd.boost();else if(e=='port'){snd.port();S.shake=.08}else if(e=='fall'){fly(b,b.ax);if(b.ax=='h')snd.plop();if(b==S.act&&S.L.goal=='S'){S.m='fall';S.t=0;S.fall=b.f}}else if(e=='knock'){snd.clink(IT[b.k].s,v*.3);snd.clink(IT[o.k].s,v*.3);S.shake=max(S.shake||0,min(.12,v*.02))}else if(e=='hit'){o.sp?snd.spring():snd.clink(['cer','hard','met','hard','hard','met','met'][o.k],v*.3);snd.clink(IT[b.k].s,v*.25);if(o.g)o.g.hop=min(1,v*.2)}else if(e=='cush')snd.clink('soft',v*.6)}
function miss(big,msg,mood,late=0){S.tries--;S.fails=(S.fails||0)+1;S.combo=0;S.m='lost';S.t=0;S.mood=mood;show(big,msg);snd.voice(S.swd?'joy':mood=='look'?'irr':mood=='look2'?'near':'dis',late);if(S.act&&!S.act.f)S.act.bye=1;hud()}
function crash(b){b.f.done=1;const s=IT[b.k].s,hole=b.ax=='h',G_=S.L.goal;if(!hole){burst(b.x,b.q.parts,max(-.75,min(b.z,9)));snd.crash(s);S.shake=.45;buzz(60)}b.gone=1;b.q.g.visible=false;if(G_!='S'){if(b.tgt&&G_=='K'){S.down=(S.down||0)+1;const o=S.all.find(o=>!o.ok);if(o)o.ok=true;hud()}return}
 if(b==S.act){const sw=S.swd;miss(sw?t('Pac!','Swat!'):t('Ups!','Oops!'),sw?t('Pac! Futrzak był szybszy','Swat! The furball was faster'):hole?t('Prosto do dziury','Straight into the hole'):t(...pick(FALL)),'look',.45)}
 else if(!b.lo){b.o.ok=false;if(S.m=='won'||S.m=='slide'||S.m=='stopped')S.extra=(S.extra||0)+1}}
/* everything stands still: judge */
function settle(){if(S.L.goal!='S'){settleG();return}const b=S.act,L=S.L;S.frz=1;const Z=zoneAt(L,S.zt,S.zi);snd.clink(IT[b.k].s,.7);b.on=false;
 for(const q of S.B)if(q.set&&!q.lo&&!q.st&&q.moved&&!L.mv&&!inZone(zoneAt(L,0,q.o.i),q,L)){q.o.ok=false;q.bye=1;S.extra=(S.extra||0)+1}
 if(!inZone(Z,b,L)){const e=L.zone.t,far=e=='edge'?0:b.z<Z.z-(Z.h||Z.r);miss(far?t('Prawie!','Almost!'):e=='edge'||b.z>Z.z?t('Słabo','Weak'):t('Obok','Missed'),far?t(...OVER[0]):b.z>Z.z&&abs(b.x-(Z.x||b.x))<1.2?t(...pick(BORED)):t(...OVER[1]),far?'look2':'yawn');knocked();return}
 const mm=score(Z,b,L),r=rate(Z,mm);b.set=1;b.o.ok=true;b.wob=Z.t=='edge'&&b.z<b.r?1:0;S.mm=mm;S.combo=(S.combo||0)+1;const g=r[3];S.gain+=g;SV.co+=g;
 show(fmt(mm),t(r[1],r[2]),1,1);S.mood=mm<(Z.t=='edge'?20:8)?'wow':'ok';S.m='won';S.t=0;snd.good(mm);snd.voice(S.all.length>1&&S.all.every(o=>o.ok)?'yay':'joy',.30);buzz(mm<20?[15,40,15]:12);coins(g);
 if(S.mode=='run'){S.cnt++;if(Z.t=='edge'&&(S.rmm==null||mm<S.rmm))S.rmm=mm}
 if(S.mode=='day'&&(S.dmm==null||mm<S.dmm))S.dmm=mm;
 save();knocked();hud()}
/* the two other goals: cans off the table, or a thing pushed by the ball */
function settleG(){const L=S.L,b=S.act,Z=zoneAt(L,S.zt,0);S.frz=1;b.on=false;if(!b.f)b.bye=1;let ok,g=0,big,msg,mm=0;
 if(L.goal=='K'){const n=S.down||0;S.down=0;ok=n>0;g=n*8;big=n>1?'×'+n:t('Bum!','Bang!');msg=n>1?t('Kilka za jednym razem!','Several in one go!'):S.all.every(o=>o.ok)?t('Wszystkie strącone','All of them are down'):t('Celny strzał','Good shot')}
 else{const q=S.tgt,al=q&&!q.f&&!q.gone;ok=al&&inZone(Z,q,L);if(ok){mm=score(Z,q,L);const r=rate(Z,mm);g=r[3]+6;big=fmt(mm);msg=t(r[1],r[2]);S.all[0].ok=true;S.mm=mm}else if(al)q.bye=1}
 if(!ok&&L.goal=='K'){const q=S.B.find(q=>q.tgt&&!q.st&&!q.nud&&q.def.z-ez(L,q.def.x)-(q.z-ez(L,q.x))>.35);if(q){q.nud=1;show(t('Blisko!','Close!'),t('Puszka drgnęła. Dobij ją, to nie była pomyłka','The can moved. Finish it, that was no mistake'));S.mood='wow';S.m='lost';S.t=0;snd.clink('met',.6);return}}
 if(!ok){miss(t('Pudło','Missed'),L.goal=='K'?t('Puszka ani drgnęła? Uderz mocniej','Not a single can. Hit harder'):t('Rzecz nie stanęła w celu','It did not stop in the target'),'yawn');return}
 S.combo=(S.combo||0)+1;S.gain+=g;SV.co+=g;show(big,msg,mm?1:0,1);S.mood='wow';S.m='won';S.t=0;snd.good(mm||20);snd.voice(S.all.length>1&&S.all.every(o=>o.ok)?'yay':'joy',.30);buzz([15,40,15]);coins(g);if(S.mode=='run'){S.cnt++}save();hud()}
function knocked(){if(S.extra){S.tries=max(0,S.tries-S.extra);S.extra=0;$('msg').textContent=t('Strąciłeś coś ze stołu!','You knocked something off!');S.m='lost';S.mood='look2';hud()}}
/* after the short pause: next thing, next level or the end */
function go_on(){const M=S.mode;
 if(M=='day'){if(S.tries>0&&S.shots<3-1){S.shots++;S.all[0].ok=false;for(const b of S.B)if(!b.lo)b.gone=1;S.tries=3;next();hudDay()}else dayEnd();return}
 if(S.tries<=0){fail();return}
 if(S.all.every(o=>o.ok)){if(M=='run'){runNext();return}clearLv();return}next()}
function startLevel(n){S.ts=null;S.tn=-1;n=min(n,TOTAL-1);if(n%NL>6)T_(chap(min(NCH-1,floor(n/NL)+1)).w);S.mode='lvl';S.n=n;S.tries=3;S.gain=0;S.cont=0;S.fails=0;S.combo=0;S.lastK='';const L=lvOf(n);setLevel(L);S.all=mkAll(L);if(n>=FREE_LV){SV.pend=0}inGame();next()}
function inGame(){closeAll();$('menu').classList.remove('on');$('top').classList.add('on');ban()}
function clearLv(){if(S.ts){for(const k of S.ts)if(k)SV.tips[k]=1;S.ts=null}const n=S.n,lost=3-S.tries+(S.cont?1:0),st=lost<=0?3:lost==1?2:1,old=SV.st[n]||0;const chest=n%NL==NL-1&&!old?100:0,bonus=(old?max(0,st-old)*10:10+st*10)+chest;SV.st[n]=max(old,st);SV.co+=bonus;S.gain+=bonus;if(n==SV.lv)SV.lv=min(TOTAL,n+1);save();S.m='end';S.t=0;S.mood='smug';$('res').classList.remove('on');$('que').hidden=true;snd.clear();confetti();winPanel(st,S.gain)}
function fail(){S.m='end';S.t=0;S.mood='smug';$('res').classList.remove('on');if(S.mode=='run'){S.cont?runEnd():contPanel();return}if(S.cont){failDone()}else{if(S.n>=FREE_LV){SV.pend=1;save()}contPanel()}}
function failDone(){if(S.mode=='run'){runEnd();return}if(S.n>=FREE_LV)lifeLose();failPanel()}
function cont(){S.cont=1;S.tries=2;SV.pend=0;save();closeAll();S.lastK='';next()}
/* ---- endless */
function startRun(){S.mode='run';S.cnt=0;S.rmm=null;S.tries=3;S.gain=0;S.cont=0;S.fails=0;S.lastK='';S.rs=Date.now()%1e6;inGame();runNext()}
const SOLO=TU.map((q,i)=>/1/.test(q[0])?i:-1).filter(i=>i>=0);
function runNext(){const open=SV.all?TOTAL:max(60,SV.lv),pool=SOLO.filter(i=>i<open),lo=min(pool.length-12,S.cnt*3),i=pool[max(0,lo)+(S.cnt*7+S.rs)%min(12,pool.length)],L=lvOf(i);setLevel(L);S.all=mkAll(L);next()}
function runEnd(){const b=SV.best,rec=S.cnt>b.n;if(rec)b.n=S.cnt;if(S.rmm!=null&&(b.mm==null||S.rmm<b.mm))b.mm=S.rmm;save();S.m='end';runPanel(rec)}
/* ---- one shot a day, the same table for everyone */
const DAYS=TU.map((q,i)=>/^[^bdKR]*e1/.test(q[0])?i:-1).filter(i=>i>=0);
function dayLv(){const d=new Date,k=floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);return lvOf(DAYS[(k*17)%DAYS.length])}
function startDay(){S.mode='day';S.shots=0;S.dmm=null;S.tries=3;S.gain=0;S.lastK='';const L=dayLv();setLevel(L);S.all=mkAll(L);inGame();next();hudDay()}
function hudDay(){$('try').innerHTML=[0,1,2].map(i=>i>=S.shots?life:life.replace('<svg','<svg class="x"')).join('')}
function dayEnd(){const d=SV.day&&SV.day.d==today()?SV.day:{d:today(),mm:null,x:0};if(S.dmm!=null&&(d.mm==null||S.dmm<d.mm))d.mm=S.dmm;SV.day=d;save();S.m='end';S.mood='smug';$('res').classList.remove('on');dayPanel()}

/* ================= shards, confetti */
const NS=54,shI=new G.InstancedMesh(new G.TetrahedronGeometry(.11),new G.MeshPhysicalMaterial({color:'#fff',roughness:.1,transparent:true,opacity:.9,envMapIntensity:1.8}),NS),sh=[];shI.frustumCulled=false;sc.add(shI);for(let i=0;i<NS;i++)sh.push({p:V(0,-50,0),v:V(),r:new G.Euler(),w:1,s:0});
function burst(x,cols,z=-.75){for(const q of sh){const a=random()*6.283,s=random();q.p.set(x+(random()-.5)*.5,-1.6,z+(random()-.5)*.5);q.v.set(cos(a)*(1+3*random()),6+6.5*random(),sin(a)*1.6);q.s=.35+random()**2*1.5;q.w=4+random()*9}for(let i=0;i<NS;i++)shI.setColorAt(i,new G.Color(cols[i%3?0:1]));shI.instanceColor.needsUpdate=true}
const NC=70,coI=new G.InstancedMesh(new G.PlaneGeometry(.13,.20),new G.MeshBasicMaterial({side:2,toneMapped:false}),NC),co=[];coI.frustumCulled=false;sc.add(coI);for(let i=0;i<NC;i++){co.push({p:V(0,-50,0),v:V(),r:random()*6,w:3+random()*6});coI.setColorAt(i,new G.Color(['#d9531e','#ffcf5a','#fff3df','#4ac0b0','#f48fa8'][i%5]))}
function confetti(){for(const c of co){const s=random()<.5?-1:1;c.p.set(s*2.6,.6+random(),.6+random());c.v.set(-s*(1+3.6*random()),4+5*random(),(random()-.5)*2)}}
const D=new G.Object3D();
function coins(n){const k=min(8,1+floor(n/5));for(let i=0;i<k;i++)snd.coin(i);$('cog').innerHTML=IC.coin+'+'+n;$('cog').className='';void $('cog').offsetWidth;$('cog').className='on'}

/* ================= one frame */
const QA=new G.Quaternion(),AX=V();
function step(dt0){S.time+=dt0;S.t+=dt0;const b=S.act,L=S.L;let near=0;
 if(S.m=='slide'&&b&&L){const Z=zoneAt(L,S.zt,S.zi);near=L.goal!='S'?0:Z.t=='edge'?(b.z-ez(L,b.x)<2.6&&b.z>0&&-b.vz<9):b.z-Z.z<1.9&&b.z>Z.z-1.4&&hypot(b.vx,b.vz)<5.5;S.nz=Z}
 const tg=near?mix(.32,.66,cl((S.nz.t=='edge'?b.z:abs(b.z-S.nz.z))/2.2)):S.m=='fall'&&S.t<.55?.34:1;S.slow=damp(S.slow,tg,tg<S.slow?12:7,dt0);const dt=dt0*S.slow;
 if(!S.frz||S.m=='aim')S.zt+=dt;const px=L&&L.paw&&!['menu','end','won'].includes(S.m)?pawX(L,S.pt||0):0;if(S.m!='swat')S.pt=(S.pt||0)+dt;if(S.m=='aim')S.ck=(S.ck||0)+dt;S.pw=px?Math.sign(px):0;S.near=near;
 if(S.m=='slide'||S.m=='won'||S.m=='lost'||S.m=='fall'){S.acc+=dt;let g=0;while(S.acc>=HS&&g++<40){S.acc-=HS;S.ck=(S.ck||0)+HS;tick(L,S.B,HS,onEv,S.ck);if(S.m=='slide'&&hitPaw(L,b,px)){S.m='swat';S.t=0;S.sw=.001;S.swd=1;break}}for(const q of S.B)if(q.set&&q.on)q.moved=1;
  if(S.m=='slide'&&b.on){for(const c of S.coins)if(!c.got&&hypot(c.x-b.x,c.z-b.z)<b.r+.22){c.got=1;SV.co+=3;S.gain+=3;snd.coin(0)}if(LOOK[L.w]==LOOK[15]&&b.z<11){const k=floor(b.z*2.2);if(k!=S.pk){S.pk=k;snd.key(floor(cl(5+b.x*2,0,10)+(k%3))%11)}}}
  if(S.m=='slide'&&!S.B.some(q=>q.on&&!q.st)&&!S.B.some(q=>(q!=b||L.goal!='S')&&q.f&&!q.f.done))settle();else if(S.m=='slide'&&S.t>14)settle()}
 if(S.m=='swat'){S.sw+=dt0;if(S.sw>.24){if(S.sw<.29&&!S.pat){S.pat=1;snd.pat()}b.z-=dt0*9;b.x-=S.pw*dt0*2.5;if(b.z<0){b.vz=-2.8;b.vx=0;b.st='fall';fly(b,'z');b.f.w=3.4;S.m='fall';S.t=0;S.fall=b.f}}}else{S.sw=0;S.pat=0}
 for(const q of S.B){const f=q.f;if(!f||f.done)continue;const gr=(WO[L.w].g||1);f.w+=dt*(f.a<1.2?9:1)*gr;f.a+=f.w*dt;const vz=f.ax=='z'?-cl(-f.vz,.5,2.6):0,vx=f.ax=='x'?f.s*cl(abs(f.vx),.6,2.4):f.vx*.5;q.z+=(f.w>3&&S.swd?-2.8:vz)*dt;q.x+=vx*dt;if(f.ax=='h'){q.x=damp(q.x,q.hx,9,dt);q.z=damp(q.z-vz*dt,q.hz,9,dt);f.a=min(f.a,.5)}if(f.a>.55||q.q.ball||f.ax=='h'){f.vy-=62*gr*dt;f.y+=f.vy*dt}if(f.y<(f.ax=='h'?-1.3:gr<1?-3:-7))crash(q)}
 if((S.m=='won'||S.m=='lost')&&S.t>1.7)go_on();
 if(S.act){S.x=S.act.x;S.z=S.m=='aim'?Z0-S.drag:S.act.z;S.v=hypot(S.act.vx,S.act.vz)}
 snd.slide(S.m=='slide'&&b.on?S.v:0,near);
 /* things */
 S.drop=max(0,(S.drop||0)-dt0*3.4);
 for(const q of S.B){const I=q.q,g=I.g;if(q.gone)continue;let y=0,x=q.x,z=q.z,wo=0;if(q==S.act&&S.m=='aim'){y=S.drop*S.drop*2.2;z=S.z}if(q.wob>0){q.wob=max(0,q.wob-dt0*.55);wo=sin(S.time*15)*.045*q.wob*q.wob;y+=abs(wo)*q.r*.6}
  if(q.bye){q.by=(q.by||0)+dt0;const k=ss(.75,1.15,q.by);g.scale.setScalar(max(.001,1-k));y+=k*.8;if(k>=1){q.gone=1;g.visible=false}}
  const f=q.f;g.position.set(x,y+(f?f.y:0),z);g.rotation.set(f&&f.ax!='x'?-f.a:-wo,q.k=='phone'?x*-.12:I.face?.0:0,f&&f.ax=='x'?-f.s*f.a:0);
  if(I.ball&&(q.vx||q.vz)&&q.on){const sp=hypot(q.vx,q.vz);AX.set(q.vz/sp,0,-q.vx/sp);QA.setFromAxisAngle(AX,sp*dt/q.r);I.ball.quaternion.premultiply(QA)}
  if(I.li){const a=q.on?(-.30*cl(-q.vz/6,-1,1)):0;I.lqv+=((a-I.lq)*130-I.lqv*3.4)*dt;I.lq+=I.lqv*dt;I.li.value.set(0,-I.lq*1.1)}}
 if(S.B.length>1){const o=S.B.filter(q=>!q.gone).sort((p,q)=>cam.position.distanceToSquared(q.q.g.position)-cam.position.distanceToSquared(p.q.g.position));o.forEach((q,i)=>{for(const[m,r]of q.q.tr)m.renderOrder=r+i*10})}
 for(const o of L?L.obs:[])if(o.mv){const x=obX(o,S.ck||0),d=cos(o.mv.s*(S.ck||0)+o.mv.p);o.g.position.x=x;o.g.rotation.y=damp(o.g.rotation.y,d>0?PI:0,10,dt0)}
 for(const o of obs)if(o.visible){if(o.wave){const k=1-(S.time*.6)%1;o.wave.scale.setScalar(.35+2*k);o.wave.material.opacity=.45*(1-k)}o.hop=max(0,(o.hop||0)-dt0*3);o.rotation.z=sin(S.time*30)*.10*o.hop;if(o.fl)o.fl.scale.set(1+.1*sin(S.time*13),1.9+.25*sin(S.time*17),1)}
 /* target */
 const on=L&&S.m!='menu';for(const o of tapes)o.visible=false;zone.visible=mid.visible=false;for(const c of coasts)c.visible=false;tgR.visible=false;
 S.fd=damp(S.fd??1,L&&L.fade&&(S.m=='slide'||S.m=='aim'&&S.t>1.5)?0:1,S.m=='aim'?3:9,dt0);
 if(on){const w=WO[L.w].w;if(L.zone.t=='disc'){for(let i=0;i<min(L.n,3);i++){const Z=zoneAt(L,S.zt,i),c=coasts[i];c.visible=true;c.position.set(Z.x,0,Z.z);const k=(Z.r+.10)*(i==S.zi%3&&S.m=='aim'&&L.n>1?1+.05*sin(S.time*7):1);c.scale.set(k,1,k)}}
  else if(L.zone.t!='none'){const Z=zoneAt(L,S.zt,S.zi),a=Z.z+Z.h,q=Z.z-Z.h;tTex.repeat.x=2*w/4.8;tapes[0].visible=S.fd>.02;setRib(tapes[0],a,a+.17,w,L.cv);tapes[0].material.opacity=.97*S.fd;if(Z.t=='band'){tapes[1].visible=S.fd>.02;setRib(tapes[1],q-.17,q,w,L.cv);tapes[1].material.opacity=.97*S.fd;mid.visible=S.fd>.5;setRib(mid,Z.z-.018,Z.z+.018,w,L.cv)}zone.visible=true;setRib(zone,Z.t=='edge'?.05:q,a,w,L.cv);zGl.opacity=(.11+.05*sin(S.time*2.4)+(S.m=='won'?.15:0))*S.fd}
  if(L.goal=='R'&&S.tgt&&!S.tgt.f&&!S.tgt.gone){const q=S.tgt;tgR.visible=true;tgR.position.x=q.x;tgR.position.z=q.z;tgR.scale.setScalar(q.r+.20+.05*sin(S.time*5))}
  if(L.por)for(const g of ports)g.d.material.uniforms.t.value=S.time;if(boost.visible)boostT.offset.y-=dt0*1.4;
  if(L.belt)beltT.offset.x-=dt*abs(L.belt.v)/1.2;
  for(const o of leafs){o.visible=!!L.wind;if(L.wind){const p=o.p;p[0]+=L.wind*dt0*2.4;if(abs(p[0])>4.6)p[0]=-4.5*Math.sign(L.wind);o.position.set(p[0],p[1]+.25*sin(S.time*2+p[3]),p[2]);o.rotation.set(S.time*2+p[3],S.time*3,p[3])}}}else{for(const o of leafs)o.visible=false;belt.visible=boost.visible=false;for(const p of puds)p.visible=false;for(const p of ports)p.visible=false}
 coinG.forEach((g,i)=>{const c=on&&S.coins&&S.coins[i];g.visible=!!c&&(!c.got||(c.u=(c.u||0)+dt0)<.35);if(g.visible){g.position.set(c.x,.30+.05*sin(S.time*3+i)+(c.u||0)*4,c.z);g.rotation.y=S.time*(c.got?16:2.6)+i;g.scale.setScalar(c.got?max(.01,1-(c.u||0)*2.6):1)}});moodStep(S.time);
 catStep(dt0);hatStep();
 for(const q of sh)if(q.p.y>-20){q.v.y-=22*dt0;q.p.addScaledVector(q.v,dt0);q.r.x+=q.w*dt0;q.r.y+=q.w*.7*dt0}
 for(let i=0;i<NS;i++){const q=sh[i];D.position.copy(q.p);D.rotation.copy(q.r);D.scale.set(q.s,q.s*.25,q.s);D.updateMatrix();shI.setMatrixAt(i,D.matrix)}shI.instanceMatrix.needsUpdate=true;
 coI.visible=co[0].p.y>-20||co[9].p.y>-20;if(coI.visible){for(let i=0;i<NC;i++){const c=co[i];c.v.y-=7*dt0;c.v.multiplyScalar(1-.9*dt0);c.p.addScaledVector(c.v,dt0);c.r+=c.w*dt0;D.position.copy(c.p);D.rotation.set(c.r,c.r*.7,c.r*.4);D.scale.setScalar(1);D.updateMatrix();coI.setMatrixAt(i,D.matrix)}coI.instanceMatrix.needsUpdate=true}
 camera(dt0);liftView(dt0)}
const C={yaw:0,pit:0,pu:.4,lid:.1,low:.06,ear:0,mo:0,hy:1.28,hz:-1.95,bt:2,rl:0};
function catStep(dt){const t=S.time,m=S.mood,out=S.fall&&S.fall.y<-.5;const ox=S.m=='menu'?sin(t*.5)*1.6:S.x,oz=S.m=='menu'?7:S.m=='aim'?Z0-S.drag:S.z,oy=out?-4:.6;const dz=max(oz+1.4,.9);
 let yaw=cl(atan2(ox,dz)*.75,-.6,.6),pit=cl(atan2(1.35-oy,dz)*.85,-.1,m=='look'&&S.t<1.0?.75:.55),lid=.10,low=.05,pu=.55,ear=0,mo=0,sm=.75,hy=1.28,hz=-1.95,rl=0;
 if(S.m=='slide'||S.m=='swat'){pu=mix(.55,1,ss(6,.4,S.z));lid=-.04;low=-.02;hy=1.28-.26*ss(6,1,S.z);ear=-.05;pit+=.05;sm=.35;mo=.34*ss(3.2,.6,S.z)}
 if(S.m=='fall'||m=='look'&&S.t<.9){hz=-2.75;pit+=.1}
 if(m=='yawn'){const y=sin(cl(S.t/1.5)*PI);lid=.12+.62*y;low=.05+.22*y;mo=1.25*y;sm=.2;pit-=.24*y;ear=.35*y;pu=.2;yaw*=.4}
 if(m=='look'){const u=S.t>.95;pu=u?1:.8;lid=u?.02:.1;hy=u?1.42:1.12;if(u){pit=.02;yaw=0;rl=.13;mo=.5*ss(.95,1.15,S.t);sm=1.25}else mo=.42;ear=u?0:.1}
 if(m=='wow'){pu=1;lid=-.06;low=-.03;hy=1.38;ear=-.12;mo=.75;sm=1.1}if(m=='ok'){const b=ss(.5,.9,S.t)*ss(1.6,1.2,S.t);lid=.12+.62*b;low=.05+.3*b;rl=-.07;sm=1.35;mo=.42*ss(.25,.5,S.t)}
 if(m=='smug'){sm=1.4;mo=.12+.16*max(0,sin(t*7))*(sin(t*.8)>.2?1:0);lid=.30;low=.22;pu=.42;rl=.12;yaw=0;pit=.04}
 if(S.m=='menu'){sm=1.1;mo=.40*max(0,sin(t*9))*(sin(t*1.1)>.55?1:0)}if(S.m=='aim'){mo=.32*max(0,sin(t*8))*(sin(t*.62+1)>.86?1:0);hy+=sin(t*1.5)*.02;if(S.drag>.2)pu=.7}
 C.bt-=dt;let bl=0;if(C.bt<.16){bl=sin(cl(C.bt/.16)*PI);if(C.bt<0)C.bt=1.8+random()*3.4}
 const k=9;C.yaw=damp(C.yaw,yaw,k,dt);C.pit=damp(C.pit,pit,k,dt);C.pu=damp(C.pu,pu,10,dt);C.lid=damp(C.lid,lid,12,dt);C.low=damp(C.low,low,12,dt);C.ear=damp(C.ear,ear,9,dt);C.mo=damp(C.mo,mo,16,dt);C.sm=damp(C.sm??.8,sm,8,dt);C.hy=damp(C.hy,hy,7,dt);C.hz=damp(C.hz,hz,S.m=='fall'?11:5,dt);C.rl=damp(C.rl,rl,6,dt);
 const up=S.m=='menu'||S.m=='end'||(m=='wow'||m=='ok')&&S.t>.12?1:0,g=S.pw&&S.m!='menu'&&S.m!='end'&&S.m!='won'?S.pw:0;const lift=S.pw>0&&S.sw>0&&S.sw<.22;C.up=damp(C.up||0,lift?1:up,lift?30:S.sw?40:up?8:10,dt);
 C.cx=damp(C.cx||0,g*.30*(1-(S.close||0))+(.22+S.x*.75)*(S.m=='menu'||S.m=='end'?0:S.close||0),5,dt);C.cz=damp(C.cz??-1.05,-1.05+(g?.40:0)+(C.hz+1.95)*.45,7,dt);cat.position.set(C.cx,0,C.cz);
 const cy=atan2(cam.position.x-C.cx,cam.position.z-C.cz);{const q=(S.m!='menu'&&S.m!='end'&&(S.close||0)>.35)||S.m=='menu'&&sin(t*.62)>.55||(S.m=='aim'||S.m=='slide')&&S.x<-.75?1:S.m=='menu'&&sin(t*.62)<-.70||(S.m=='aim'||S.m=='slide')&&S.x>.75?-1:0,q2=S.m=='aim'&&!q?(sin(t*.47)>.80?1:sin(t*.47)<-.80?-1:0):q;C.q=damp(C.q||0,q2,8,dt)}
 const res=mix(.27,.06,max(0,C.q));cat.rotation.y=Math.sign(cy)*max(0,abs(cy)-res);const far=1-cl(abs(cy)*1.6);
 const hop=(m=='wow'||m=='ok')&&S.m=='won'?abs(sin(S.t*8))*.13*ss(1.3,.5,S.t):0,br=sin(t*1.9);
 head.position.set(sin(t*.8)*.02+C.yaw*.22,.955+(C.hy-1.28)*.9+br*.012+hop,.12+C.pit*.30);const mad=S.m=='fall'||m=='look'&&S.t<.9?1:0;C.md=damp(C.md||0,mad,10,dt);head.rotation.set(cl(C.pit,-.32,.55)*.70,cl(C.yaw,-.42,.42)*mix(.25,1.15,far)-C.q*.16*far+sin(t*.55)*.05+C.md*sin(t*12)*.16,C.rl+sin(t*.7)*.018+(m=='look'&&S.t<.9?sin(t*17)*.055:0),'YXZ');
 torso.scale.set(1+br*.006,1+br*.012+hop*.4,1);
 {const U=face.U,l=max(C.lid,bl*.95),b=l>.55?1:l>.24?.5:0;C.b=damp(C.b||0,b,bl>0?45:22,dt);U.uB.value=C.b;U.uQ.value=Math.sign(C.q)*cl(abs(C.q)*1.04-.02);U.uP.value=1+.42*(C.pu-.55)*(1-C.b);U.uL.value.set(cl(C.yaw*14,-6,6)*far-(1-far)*5,cl(C.pit*12,-4,5));U.uM.value=C.mo;U.uS.value=cl(C.sm-.45,-.4,1);U.uTm.value=t;const tw=sin(t*.9)>.96?sin(t*42)*.10:0;U.uE.value.set(C.ear*.9+tw,C.ear*.9-(sin(t*.7+2)>.97?sin(t*42)*.10:0),0)}
 waveL.visible=C.up>.03;waveL.rotation.z=mix(-2.3,.02,C.up)+sin(t*(S.m=='won'?13:7.5))*.17*C.up*(S.m=='won'||sin(t*.55)>-.2?1:.15);waveL.position.y=mix(.1,.70,C.up)+hop;
 {const mv=S.m=='slide'||S.m=='swat',w=m=='wow',y=m=='yawn',sg=m=='smug',lo=m=='look'&&S.t<.9;const sp=mv?7.5:w||m=='ok'?11:sg?3:2.6,am=mv?.20:w||m=='ok'?.24:y?.06:.17,b0=w?1.35:mv?1.05:y?.35:sg?1.1:.95,cu=w?.1:y?-.75:sg?.7:.45,pf=w||lo?1.28:1;C.ph=(C.ph||0)+sp*dt;C.am=damp(C.am||.1,am,5,dt);C.cu=damp(C.cu||0,cu,4,dt);C.b0=damp(C.b0??.9,b0,5,dt);C.pf=damp(C.pf||1,pf,9,dt);tailL.U.uT.value.set(C.b0,C.cu,C.am,C.ph);tailL.U.uE.value.x=C.pf}
 cat.updateMatrixWorld(true);
 for(const a of arms){const on=g==a.s;A1.set(a.s*1.02,.64+hop*.5,.22);cat.localToWorld(A1);let x=A1.x+a.s*.16,z=.17,y=.05;if(a.s>0&&C.up>.05&&!on){y=-1.5;z=-.6}if(on){x=a.s*.95;z=1.02+sin(t*2.3)*.07;y=.06+max(0,sin(t*4.6))*.34}if((S.m=='fall'||m=='look')&&!on&&S.t<.9){const w=sin(t*15+a.s);x=A1.x+a.s*(.62+.10*w);y=1.32+.14*sin(t*15+a.s*2);z=A1.z+.28}if(S.m=='slide'&&!on)y+=max(0,sin(t*13+a.s))*.05;
  if(on&&S.sw){const u=S.sw;if(u<.22&&a.s>0){y=-1.5;a.py=-1.5;C.hit=1}else if(u<.22){y=1.15;z=1.0;x=S.x+a.s*.42}else{y=.25;z=.1;x=S.x-a.s*.25}}
  if(on&&S.sw>=.22&&C.hit){C.hit=0;a.py=1.1;a.px=S.x+.5;a.pz=.7}const q=S.sw?22:9;a.px=damp(a.px,x,q,dt);a.pz=damp(a.pz,z,q,dt);a.py=damp(a.py,y,q,dt);
  B1.set(a.px,a.py,a.pz);D1.subVectors(A1,B1);let L=D1.length()/1.39;D1.normalize();if(L>1.12){L=1.12;A1.copy(B1).addScaledVector(D1,L*1.39)}else if(L<.62)L=.62;N1.subVectors(cam.position,B1).normalize();X1.crossVectors(D1,N1).normalize();N1.crossVectors(X1,D1);
  a.o.matrix.makeBasis(X1.multiplyScalar(1.22),D1.multiplyScalar(L),N1).setPosition(A1);a.o.matrixWorldNeedsUpdate=true;a.o.visible=a.py>-1.2;
  if(on||!g){ring.position.set(a.px,.01,.80);ring.material.opacity=damp(ring.material.opacity,g&&(S.m=='aim'||S.m=='slide')?.55+.25*sin(t*4.6):0,g?8:20,dt)}
  a.b.position.set(a.px,.012,max(a.pz+.02,.30));a.b.material.opacity=cl(1-(a.py-.05)*1.1)*(a.py>-.2?1:0)}}
const ring=mesh(new G.RingGeometry(.70,.76,48),new G.MeshBasicMaterial({color:'#fff0d2',transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));ring.rotation.x=-PI/2;ring.renderOrder=-7;
const A1=V(),B1=V(),D1=V(),N1=V(),X1=V();
const cp=V(0,2.3,9.4),ct=V(0,1,-1.6),np=V(),nt=V();let fov=43;
function camera(dt){const A=cam.aspect,wide=cl((A-.46)/.3);let f=36;
 if(S.m=='menu'){np.set(sin(S.time*.25)*.7,2.3,9.0);nt.set(.12,1.02,-1.4);f=48-8*wide}
 else if(S.m=='end'){np.set(.2,2.2,8.6);nt.set(.12,-.30,-1.6);f=47-6*wide}
 else{np.set(0,6.7,17.6);nt.set(0,-.15,3.35);f=mix(40,37,wide);const L=S.L,b=S.act,e1=L.zone.t=='edge'&&L.goal=='S'&&!(S.fall&&S.fall.ax=='h');
  const cz=(S.m=='slide'&&S.near)||S.m=='swat'||S.m=='won'&&S.t<1.4||S.m=='fall'&&S.t<.62;S.close=damp(S.close,cz&&e1&&(!S.fall||S.fall.ax=='z')?1:0,cz?7:5,dt);const gz=L.goal!='S'&&(S.m=='slide'&&S.z<6.4||S.m=='won'&&S.t<1.3),gx=gz?0:S.x,gy=gz?(L.goal=='K'?1.6:S.tgt?S.tgt.z:2):S.z;S.gx=damp(S.gx??gx,gx,7,dt);S.gz=damp(S.gz??gy,gy,7,dt);S.push=damp(S.push,gz?.8:cz&&!e1&&S.m!='fall'?1:0,cz||gz?6:5,dt);
  if(S.close>.001){const e=S.close,z=cl(S.z,-.4,1.6);np.lerp(NV.set(6.5+S.x*.8,2.3,z*.35+5.0),e);nt.lerp(NW.set(S.x+.10,.62,z*.45-.45),e);f=mix(f,36,e)}
  if(S.push>.001){const e=S.push;np.lerp(NV.set(S.gx*.7+.4,4.6,S.gz+7.4),e);nt.lerp(NW.set(S.gx*.75,.35,S.gz-.9),e);f=mix(f,38,e)}}
 if(S.m=='menu'||S.m=='end'){S.close=damp(S.close,0,5,dt);S.push=damp(S.push,0,5,dt)}
 if(S.m=='menu'&&innerHeight<500&&A>1.2){np.x+=1.7;nt.x+=1.7}
 const k=S.m=='menu'||S.m=='end'?3.4:9;cp.x=damp(cp.x,np.x,k,dt);cp.y=damp(cp.y,np.y,k,dt);cp.z=damp(cp.z,np.z,k,dt);ct.x=damp(ct.x,nt.x,k,dt);ct.y=damp(ct.y,nt.y,k,dt);ct.z=damp(ct.z,nt.z,k,dt);fov=damp(fov,f,k,dt);
 S.shake=max(0,(S.shake||0)-dt);const q=S.shake*.22;cam.position.set(cp.x+(random()-.5)*q,cp.y+(random()-.5)*q,cp.z);cam.lookAt(ct);S.rl=damp(S.rl||0,S.L&&S.L.sway&&S.m!='menu'&&S.m!='end'?Math.sin(S.L.sway.s*(S.ck||0))*.050:0,6,dt);if(abs(S.rl)>.0005)cam.rotateZ(S.rl);if(abs(cam.fov-fov)>.01){cam.fov=fov;cam.updateProjectionMatrix()}}
const NV=V(),NW=V();
let PR=1;function liftView(dt){const b=S.vw,q=S.act;let n=0;if(!b)return;if(S.m=='aim'&&q&&$('hint').classList.contains('on')){PV.set(0,0,Z0+(q.r||.4)).project(cam);n=cl((1-PV.y)/2*b.height+(S.lf||0)-(b.height-S.hh-34),0,b.height*.16)}
 S.lf=damp(S.lf||0,n,7,dt);if(S.lf<.5&&!n){if(cam.view&&cam.view.enabled)cam.clearViewOffset();S.lf=0}else cam.setViewOffset(b.width,b.height,0,S.lf,b.width,b.height)}
const PV=V();
function size(){const b=$('g').getBoundingClientRect();S.vw=b;PR=min(devicePixelRatio||1,2);R.setPixelRatio(PR);R.setSize(b.width,b.height,false);cam.aspect=b.width/b.height;cam.updateProjectionMatrix()}addEventListener('resize',size);

/* ================= screens */
const btn=(id,s,c='')=>`<button id="${id}" class="${c}">${s}</button>`;
const on=(id,f)=>{const e=$(id);if(e)e.onclick=ev=>{ev.stopPropagation();snd.init();snd.pop();f(ev)}};
let panT=0;function pan(h,delay=0){clearTimeout(panT);const p=$('pan');p.innerHTML=h;panT=setTimeout(()=>p.classList.add('on'),delay)}
function sheet(title,h){$('shh').textContent=title;document.querySelectorAll('.buy').forEach(b=>b.remove());$('shb').innerHTML=h;$('shb').scrollTop=0;$('sheet').classList.remove('half');$('sheet').classList.add('on')}
function closeAll(){clearTimeout(panT);$('pan').classList.remove('on');const nl=$('nol');if(nl)nl.remove();$('sheet').classList.remove('on');$('veil').classList.remove('on')}
function ban(){}
function pills(){lifeTick();const l=lifeLeft();$('pl').innerHTML=`${IC.heart}<b>${SV.li}</b>${l?`<i>${mmss(l)}</i>`:''}`;$('pc').innerHTML=`${IC.coin}<b>${SV.co}</b>`;const e=$('ltm');if(e)e.textContent=mmss(l);if(l==0&&S.m=='menu'&&$('nol')&&$('pan').classList.contains('on'))closeAll()}
setInterval(pills,1000);
function menu(){closeAll();S.m='menu';S.mood='watch';S.t=0;S.fall=null;clearTable();S.L=null;const n=min(SV.lv,TOTAL-1),q=chap(floor(n/NL)),w=q.w;place(w,q.mood);tableGeo(WO[w].w,0,[]);snd.song(w);T_(chap(min(NCH-1,floor(n/NL)+1)).w);$('top').classList.remove('on');$('res').classList.remove('on');$('que').hidden=true;hint('');$('hand').classList.remove('on');$('menu').classList.add('on');pills();
 $('play').innerHTML=`${t('Graj','Play')}<i>${t('Poziom ','Level ')}${n+1} · ${nm(WO[w])}</i>`;
 const un=SV.lv>=8||SV.all;$('row').innerHTML=[['mm',IC.map,t('Poziomy','Levels')],['mr',un?IC.inf:IC.lock,t('Bez końca','Endless')],['md',un?IC.cal:IC.lock,t('Dzienny','Daily')],['mh',IC.hat,t('Szafa','Wardrobe')]].map(([i,a,b])=>`<button id="${i}" class="tl${i=='md'&&un&&!(SV.day&&SV.day.d==today())?' dot':''}">${a}<span>${b}</span></button>`).join('');
 on('mm',levels);on('mh',wardrobe);on('mr',()=>un?runIntro():lockMsg());on('md',()=>un?dayIntro():lockMsg());wear(SV.hat);
 if(SV.lv>=3&&SV.gift.d!=today())gift();else if(SV.lv>=10&&!SV.rated)askRate()}
const lockMsg=()=>pan(`<h2>${t('Jeszcze chwila','Not yet')}</h2><p>${t('Ten tryb otworzy się po 8 poziomie.','This mode opens after level 8.')}</p><div class="b">${btn('ok',t('Dobrze','OK'),'p')}</div>`)||veil()||on('ok',closeAll);
const veil=()=>{$('veil').classList.add('on')};
function play(n){if(n>=FREE_LV&&SV.li<=0){noLives(n);return}startLevel(n)}
on('shr',shareGame);on('play',()=>play(min(SV.lv,TOTAL-1)));on('pl',()=>SV.li<MAXL?noLives():pan(`<h2>${t('Masz komplet żyć','Your lives are full')}</h2><p>${t('Życie tracisz tylko wtedy, gdy przegrasz poziom. Wraca samo co 20 minut.','You only lose a life when you lose a level. One comes back every 20 minutes.')}</p><div class="b">${btn('ok',t('Dobrze','OK'),'p')}</div>`)||veil()||on('ok',closeAll));on('pc',wardrobe);on('set',settings);on('shx',()=>{$('sheet').classList.remove('on');wear(SV.hat);if(S.m=='menu')pills()});
on('pau',()=>{if(S.m=='end')return;pause()});$('veil').onclick=()=>{if(S.m=='menu')closeAll()};
function pause(){S.paused=1;veil();const los=S.mode=='lvl'&&S.n>=FREE_LV&&S.tries<3;pan(`<h2>${t('Pauza','Paused')}</h2><p>${los?t('Jeśli teraz wyjdziesz, stracisz jedno życie.','Leaving now costs one life.'):S.mode=='lvl'?nm(WO[S.L.w])+(S.L.mood?' '+t(...MOODN[S.L.mood]):''):''}</p><div class="b">${btn('ex',t('Do menu','Menu'),'s')}${btn('rs',t('Gram dalej','Resume'),'p')}</div>`+(S.tc&&S.tc.length?`<ul class="tp">${S.tc.map(k=>`<li>${t(...TIPS[k])}</li>`).join('')}</ul>`:''));const un=()=>{S.paused=0;closeAll()};on('rs',un);on('ex',()=>{un();if(los)lifeLose();if(S.mode=='run'&&S.cnt)runEnd();else menu()})}
const stars=n=>`<div class="st">${[0,1,2].map(i=>`<span class="${i<n?'f':''}" style="animation-delay:${.75+i*.22}s">${IC.star}</span>`).join('')}</div>`;
function winPanel(st,g){const n=S.n,last=n==TOTAL-1,cq=(n+1)%NL==0&&!last?chap((n+1)/NL):null,w=cq&&WO[cq.w];pan(`${stars(st)}<h2>${last?t('Ukończyłeś całą grę!','You finished the whole game!'):st==3?t('Bezbłędnie!','Flawless!'):st==2?t('Świetnie!','Great!'):t('Udało się!','You did it!')}</h2><p>${w?t('Następne miejsce: ','Next place: ')+nm(w)+(cq.mood?' '+t(...MOODN[cq.mood]):''):st<3?t('Bez pomyłki dostaniesz 3 gwiazdki','No mistakes earns 3 stars'):''}</p><div class="b">${btn('dbl',IC.play+`<b>${IC.coin}+${g}</b>`,'s ad')}${btn('nx',t('Dalej','Next'),'p')}</div>${btn('mn',t('Do menu','Menu'),'tx')}`,650);for(let i=0;i<st;i++)setTimeout(()=>snd.star(i),1400+i*220);
 on('nx',()=>Ads.between(()=>{if(last)menu();else play(n+1)}));on('mn',()=>Ads.between(menu));on('dbl',()=>Ads.reward(()=>{SV.co+=g;save();snd.coin();snd.coin(2);$('dbl').outerHTML=`<div class="got">${IC.coin}+${g*2}</div>`}))}
function contPanel(){pan(`<h2>${t('Koniec prób','Out of tries')}</h2><p>${t('Obejrzyj reklamę i dostań jeszcze 2 próby. Wszystko zostaje na stole.','Watch an ad for 2 more tries. Everything stays on the table.')}</p><div class="b">${btn('no',t('Nie, dzięki','No, thanks'),'s')}${btn('ct',IC.play+t('+2 próby','+2 tries'),'p ad')}</div>`,500);on('no',failDone);on('ct',()=>Ads.reward(cont))}
function failPanel(){pills();pan(`<h2>${t('Futrzak wygrał tę rundę','The furball wins this round')}</h2><p class="lf">${S.n>=FREE_LV?IC.heart+' '+SV.li+' / '+MAXL:t('Pierwsze poziomy nie zabierają żyć','The first levels cost no lives')}</p><div class="b">${btn('mn',t('Do menu','Menu'),'s')}${btn('ag',t('Jeszcze raz','Try again'),'p')}</div>`,120);const n=S.n;on('ag',()=>Ads.between(()=>play(n)));on('mn',()=>Ads.between(menu))}
function noLives(n){if(S.m!='menu')menu();veil();pan(`<i id="nol" hidden></i><div class="big">${IC.heart}</div><h2>${SV.li?t('Uzupełnij życia','Refill lives'):t('Nie masz już żyć','No lives left')}</h2><p>${t('Następne życie za','Next life in')} <b id="ltm">${mmss(lifeLeft())}</b></p><div class="b col">${btn('la',IC.play+(k=>t(`+${k} ${k==1?'życie':'życia'} za reklamę`,`+${k} ${k==1?'life':'lives'} for an ad`))(min(ADL,MAXL-SV.li)),'p ad')}${btn('lc',IC.coin+t('Komplet za 250','Full set for 250'),'s'+(SV.co<250?' off':''))}</div>${btn('mn',t('Zamknij','Close'),'tx')}`);
 on('mn',closeAll);on('la',()=>Ads.reward(()=>{lifeTick();SV.li=min(MAXL,SV.li+ADL);if(SV.li>=MAXL)SV.lt=0;save();pills();n!=null?play(n):closeAll()}));on('lc',()=>{if(SV.co<250)return;SV.co-=250;SV.li=MAXL;SV.lt=0;save();pills();n!=null?play(n):closeAll()})}
let opn=-1;function levels(){const tot=SV.st.reduce((a,b)=>a+(b||0),0),cur=min(NCH-1,floor(SV.lv/NL));if(opn<0)opn=cur;
 const row=c=>{const q=chap(c),lock=!SV.all&&c*NL>SV.lv,ws=SV.st.slice(c*NL,c*NL+NL).reduce((a,b)=>a+(b||0),0);return`<section data-c="${c}" class="${lock?'lk':''} md${q.mood}"><button class="wh" ${lock?'disabled':''} style="background-image:url(a/m${q.w}.jpg)"><b><u>${c+1}</u>${nm(WO[q.w])}${q.mood?` <i>${t(...MOODN[q.mood])}</i>`:''}</b><span>${lock?IC.lock:`${ws}/${NL*3}`}</span></button><div class="lg" ${c==opn&&!lock?'':'hidden'}></div></section>`};
 const fill=c=>{const e=$('shb').querySelector(`[data-c="${c}"] .lg`);e.hidden=false;e.innerHTML=[...Array(NL)].map((_,i)=>{const n=c*NL+i,o=SV.all||n<=SV.lv,s=SV.st[n]||0;return`<button data-n="${n}" ${o?'':'disabled'} class="${n==SV.lv?'cu':s?'dn':''}${i==NL-1?' bo':''}">${o?n+1:IC.lock}<em>${[0,1,2].map(k=>`<i class="${k<s?'f':''}"></i>`).join('')}</em></button>`}).join('');e.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{snd.pop();play(+b.dataset.n)})};
 sheet(t('Poziomy','Levels'),`<div class="sum"><span class="g">${IC.star}</span>${tot} / ${TOTAL*3}</div>`+[...Array(NCH)].map((_,c)=>row(c)).join(''));fill(opn);
 $('shb').querySelectorAll('.wh').forEach(b=>b.onclick=()=>{const c=+b.parentNode.dataset.c;snd.tick();$('shb').querySelectorAll('.lg').forEach(e=>e.hidden=true);if(opn==c){opn=-2;return}opn=c;fill(c)});
 const c=$('shb').querySelector(`[data-c="${max(0,opn)}"]`);if(c)$('shb').scrollTop=c.offsetTop-60}
function wardrobe(){let sel=SV.hat;const own=id=>!id||SV.hats.includes(id);const draw=()=>{const h=HATS.find(h=>h.id==sel),sy=$('sheet').classList.contains('half')?$('shb').scrollTop:0;sheet(t('Szafa futrzaka','Furball wardrobe'),`<div class="sum">${IC.coin}${SV.co}</div><div class="hg">${[{id:'',pl:'Bez niczego',en:'Nothing'}].concat(HATS).map(h=>`<button data-h="${h.id}" class="${sel==h.id?'se':''}">${h.id?`<img alt="" src="${hatIcon(h)}">`:`<u>${IC.x}</u>`}<b>${nm(h)}</b><span>${own(h.id)?SV.hat==h.id?t('Założone','Wearing'):t('Masz','Owned'):IC.coin+h.c}</span></button>`).join('')}</div>`);
  $('sheet').classList.add('half');$('shb').scrollTop=sy;$('shb').querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const id=b.dataset.h,h=HATS.find(q=>q.id==id);snd.pop();sel=id;wear(id);if(own(id)){SV.hat=id;save()}draw();if(!own(id)){$('sheet').appendChild(el(`<div class="buy">${SV.co>=h.c?btn('by',`${t('Kup za','Buy for')} ${IC.coin}${h.c}`,'p'):btn('by',IC.play+`${t('Brakuje','You need')} ${h.c-SV.co}. +50 ${t('za reklamę','for an ad')}`,'s ad')}</div>`));on('by',()=>{if(SV.co>=h.c){SV.co-=h.c;SV.hats.push(id);SV.hat=id;save();snd.clear();confetti();pills();draw()}else Ads.reward(()=>{SV.co+=50;save();pills();draw()})})}})};if(S.m!='menu')menu();draw()}
function settings(){const T=[['mu',t('Muzyka','Music')],['fx',t('Dźwięki','Sounds')],['vi',t('Wibracje','Vibration')]];$('sheet').classList.remove('half');sheet(t('Ustawienia','Settings'),T.map(([k,n])=>`<label class="sw"><span>${n}</span><input type="checkbox" data-k="${k}" ${SV[k]?'checked':''}><i></i></label>`).join('')+`<div class="sw"><span>${t('Język','Language')}</span><select id="lgs" aria-label="${t('Język','Language')}">${LG.map(([c,n],i)=>`<option value="${i}" ${SV.lang==i?'selected':''}>${n}</option>`).join('')}</select></div>${APP?'':`<label class="sw tst"><span>${t('Tryb testowy: otwórz wszystkie poziomy','Test mode: open every level')}<small>${t('Tylko w tej wersji do oceny','Only in this review build')}</small></span><input type="checkbox" data-k="all" ${SV.all?'checked':''}><i></i></label>`}<button id="rst" class="tx">${t('Zacznij grę od zera','Reset progress')}</button><p class="nm">${gameName().replace('&','&amp;')}<small>Cube Mobile Games</small></p>`);
 $('shb').querySelectorAll('[data-k]').forEach(i=>i.onchange=()=>{SV[i.dataset.k]=i.checked?1:0;save();snd.init();snd.set(SV.fx,SV.mu);snd.tick();if(i.dataset.k=='all')menu(),settings()});$('lgs').onchange=e=>{SV.lang=+e.target.value;setLang();save();snd.tick();menu();settings()};
 let a=0;on('rst',()=>{if(!a){a=1;$('rst').textContent=t('Na pewno? Dotknij jeszcze raz','Sure? Tap again');return}try{localStorage.removeItem(KEY)}catch(e){}location.reload()})}
function gift(){const G7=[40,60,80,100,120,150,300],n=(SV.gift.n||0)%7,c=G7[n];veil();pan(`<h2>${t('Prezent na dziś','Gift of the day')}</h2><div class="days">${G7.map((v,i)=>`<span class="${i<n?'o':i==n?'n':''}">${IC.coin}${v}</span>`).join('')}</div><div class="b">${btn('g2',IC.play+`<b>${IC.coin}${c*2}</b>`,'s ad')}${btn('g1',t('Odbierz','Collect'),'p')}</div>`,500);const get=k=>{SV.co+=c*k;SV.gift={d:today(),n:(SV.gift.n||0)+1};save();for(let i=0;i<5;i++)snd.coin(i);pills();closeAll()};on('g1',()=>get(1));on('g2',()=>Ads.reward(()=>get(2)))}
function askRate(){SV.rated=1;save();if(APP){toApp({type:'rate'});return}veil();pan(`<h2>${t('Podoba Ci się gra?','Enjoying the game?')}</h2><p>${t('W aplikacji pojawi się tu systemowe okno oceny.','The system rating window appears here in the app.')}</p><div class="b">${btn('ok',t('Dobrze','OK'),'p')}</div>`,400);on('ok',closeAll)}
function runIntro(){veil();pan(`<h2>${t('Bez końca','Endless')}</h2><p>${t('Coraz trudniej, aż do trzeciej pomyłki.','It keeps getting harder, until your third mistake.')}</p><dl><div><dt>${t('Rekord','Best')}</dt><dd>${SV.best.n}</dd></div><div><dt>${t('Najbliżej krawędzi','Closest to the edge')}</dt><dd>${SV.best.mm==null?'–':fmt(SV.best.mm)+' mm'}</dd></div></dl><div class="b">${btn('ok',t('Zamknij','Close'),'s')}${btn('gr',t('Graj','Play')+` <b>${IC.heart}1</b>`,'p')}</div>`);on('ok',closeAll);on('gr',()=>{if(SV.li<=0){noLives();return}lifeLose();startRun()})}
/* sending the game to friends. In the app the phone's own share sheet opens; put the shop address here once the game is out */
const SHOP='',gameName=()=>'Slide & Fluff';
async function shareGame(){snd.init();snd.pop();const s=t('Slide & Fluff: Popchnij rzeczy jak najbliżej krawędzi stołu, ale nic nie zrzuć. Dasz radę?','Slide & Fluff: Push things as close to the edge of the table as you can, but drop nothing. Can you do it?'),u=SHOP||(APP?'':location.href.split('#')[0]);
 if(APP){toApp({type:'share',text:s+(u?' '+u:'')});return}
 try{if(navigator.share&&/Android|iPhone|iPad|Macintosh/.test(navigator.userAgent)){await navigator.share({title:gameName(),text:s,url:u});return}}catch(e){if(e.name=='AbortError')return}
 let ok=1;try{await navigator.clipboard.writeText(s+' '+u)}catch(e){ok=0}
 veil();pan(`<h2>${ok?t('Skopiowane','Copied'):t('Wyślij znajomym','Send to friends')}</h2><p>${ok?t('Wklej wiadomość znajomym.','Paste the message to your friends.'):s}</p><div class="b">${btn('ok',t('Dobrze','OK'),'p')}</div>`);on('ok',closeAll)}
const share=async s=>{const b=$('sr');try{if(APP||/Android|iPhone|iPad/.test(navigator.userAgent)&&navigator.share){await navigator.share({text:s});return}}catch(e){if(e.name=='AbortError')return}try{await navigator.clipboard.writeText(s);b.textContent=t('Skopiowane','Copied')}catch(e){b.textContent=t('Nie udało się','Failed')}};
function runPanel(rec){S.mood='smug';if(rec)confetti();pan(`<h2>${rec?t('Nowy rekord!','New record!'):t('Koniec serii','End of the run')}</h2><dl><div><dt>${t('Trafienia','Hits')}</dt><dd>${S.cnt}</dd></div><div><dt>${t('Najbliżej','Closest')}</dt><dd>${S.rmm==null?'–':fmt(S.rmm)+' mm'}</dd></div></dl><div class="b">${btn('sr',t('Pochwal się','Share'),'s')}${btn('ag',t('Jeszcze raz','Play again')+` <b>${IC.heart}1</b>`,'p')}</div>${btn('mn',t('Do menu','Menu'),'tx')}`,300);const c=S.cnt,m=S.rmm;on('sr',()=>share(t(`Slide & Fluff: ${c} trafień z rzędu${m!=null?`, najbliżej ${fmt(m)} mm od upadku`:''}. Pobijesz?`,`Slide & Fluff: ${c} hits in a row${m!=null?`, closest ${fmt(m)} mm from falling`:''}. Can you beat it?`)));on('ag',()=>Ads.between(()=>{if(SV.li<=0){noLives();return}lifeLose();startRun()}));on('mn',()=>Ads.between(menu))}
function dayIntro(){if(SV.day&&SV.day.d==today()){if(S.m=='menu')veil();dayPanel();return}startDay()}
function dayPanel(){const d=SV.day;pan(`<h2>${d.mm==null?t('Dziś się nie udało','Not today'):t('Twój wynik dnia','Your shot of the day')}</h2><div class="dm">${d.mm==null?'–':fmt(d.mm)+'<small>mm</small>'}</div><p>${t('Ten sam stół mają dziś wszyscy. Nowy będzie jutro.','Everyone gets the same table today. A new one comes tomorrow.')}</p><div class="b">${d.x?'':btn('dx',IC.play+t('+3 strzały','+3 shots'),'s ad')}${btn('sr',t('Pochwal się','Share'),'p')}</div>${btn('mn',t('Do menu','Menu'),'tx')}`,S.m=='menu'?0:500);on('mn',menu);on('dx',()=>Ads.reward(()=>{d.x=1;save();startDay()}));on('sr',()=>share(d.mm==null?t('Slide & Fluff: Dziś wszystko spadło mi ze stołu. Spróbujesz?','Slide & Fluff: Everything fell off my table today. Your turn?'):t(`Slide & Fluff: Dzisiejszy strzał: ${fmt(d.mm)} mm od upadku. Ten sam stół mają dziś wszyscy. Pobijesz?`,`Slide & Fluff: Shot of the day: ${fmt(d.mm)} mm from falling. Everyone gets the same table. Can you beat it?`)))}

/* ================= input: a real flick */
let P=null;const Hh=()=>$('g').clientHeight;
$('g').addEventListener('pointerdown',e=>{snd.init();if(e.target.closest('button,#pan,#sheet,#veil,#menu'))return;e.preventDefault();if((S.m=='won'||S.m=='lost')&&S.t>.6){S.t=9;return}if(S.m!='aim'||S.paused)return;P={id:e.pointerId,y:e.clientY,x:e.clientX,h:[[e.timeStamp,e.clientX,e.clientY]]}},{passive:false});
addEventListener('pointermove',e=>{if(!P||P.id!=e.pointerId)return;const ce=e.getCoalescedEvents?.();for(const q of ce&&ce.length?ce:[e])P.h.push([q.timeStamp||e.timeStamp,q.clientX,q.clientY]);if(P.h.length>40)P.h.splice(0,20);S.drag=cl((P.y-e.clientY)/Hh()*7,-.5,1.5)});
/* where the finger points: its line on the screen is laid on the table, starting at the thing. Close to a target the shot leans towards it */
const R0=V(),R1=V(),R2=V();
function aimK(dx,dy){const b=S.vw,q=S.act;if(!b||!q||dy<=0)return 0;const x0=S.x,z0=Z0-S.drag,l=hypot(dx,dy);R0.set(x0,0,Z0).project(cam);R1.set(R0.x+dx/l*b.height*.2/b.width*2,R0.y+dy/l*.4,.5).unproject(cam).sub(cam.position);const m=-cam.position.y/R1.y;if(!(m>0))return cl(dx/dy,-1,1);
 R2.copy(cam.position).addScaledVector(R1,m);let k=cl((R2.x-x0)/max(.2,Z0-R2.z),-1.1,1.1);const T=S.L.goal!='S'?S.B.filter(o=>o.tgt&&!o.f&&!o.gone).map(o=>[o.x,o.z,o.r]):S.L.zone.t=='disc'?[(z=>[z.x,z.z,z.r*.6])(zoneAt(S.L,S.zt,S.zi))]:[];let best=null,e0=9;
 for(const[x,z,r]of T){const d=max(.8,Z0-z),e=k-(x-x0)/d,w=(r+(q.r||.4))/d*1.4;if(abs(e)<w&&abs(e)<e0){e0=abs(e);best=(x-x0)/max(.8,z0-z)+e*.5}}
 return best!=null?best:T.length?k:k*(.55+.45*ss(.05,.22,abs(k)))}
const rel=e=>{if(!P||P.id!=e.pointerId)return;const tm=e.timeStamp,l=P.h[P.h.length-1];let i=P.h.length-1;if(tm-l[0]<130)while(i>0&&l[0]-P.h[i-1][0]<95)i--;const a=P.h[i],dt=max(.016,(max(l[0],a[0]+16)-a[0])/1000),dy=(a[2]-l[2])/Hh(),dx=(l[1]-a[1])/Hh();P=null;const s=hypot(dx,dy)/dt,k=aimK(dx,dy);if(S.m!='aim')return;if(dy<.012||s<.18){S.drag=0;return}S.z=Z0-S.drag;S.drag=0;push(s,0,k)};
addEventListener('pointerup',rel);addEventListener('pointercancel',()=>{P=null;S.drag=0});addEventListener('contextmenu',e=>e.preventDefault());addEventListener('touchmove',e=>{if(!e.target.closest('#shb'))e.preventDefault()},{passive:false});
let kd=0;addEventListener('keydown',e=>{if(e.code!='Space'||e.repeat||document.activeElement?.tagName=='BUTTON')return;e.preventDefault();snd.init();kd=performance.now()});addEventListener('keyup',e=>{if(e.code=='Space'&&kd&&S.m=='aim'){S.z=Z0;push(cl((performance.now()-kd)/260,.4,8),0)}kd=0});

/* ================= loop, with a quality guard for slower phones */
let last=0,slowN=0;const manual=location.hash=='#manual';
function frame(tm){const raw=(tm-last)/1000,dt=min(.034,raw||.016);last=tm;if(!S.paused)step(dt);R.render(sc,cam);if(raw>.022&&raw<.2){if(++slowN>24&&PR>1){PR=max(1,PR-.25);R.setPixelRatio(PR);slowN=0}}else slowN=max(0,slowN-1);requestAnimationFrame(frame)}
const texOk=()=>[face,torso,tailL,waveL,arms[0].o,arms[1].o].every(o=>o.U.map.value.image?.complete)&&face.U.eyes.value.image?.complete&&face.U.map3.value.image?.complete&&T_(curW).t.image?.complete&&T_(curW).r.image?.complete;
size();snd.set(SV.fx,SV.mu);menu();S.time=.1;
/* studio intro, then the menu */
{const sp=$('splash'),v=$('bv');let done=0;const t0=performance.now(),end=()=>{if(done)return;done=1;const w=()=>{if(!texOk()&&performance.now()-t0<9000){setTimeout(w,60);return}sp.classList.add('hide');setTimeout(()=>sp.remove(),450)};w()};
 if(manual)sp.remove();else{let n=0;v.onended=()=>{if(++n<2)v.play().catch(end);else end()};v.onerror=end;const p=v.play();if(p)p.catch(()=>setTimeout(end,900));setTimeout(end,3600)}}
if(!manual)requestAnimationFrame(frame);else window.Q={S,SV,step,push,startLevel,lvOf,chap,startRun,startDay,menu,play,go_on,clearLv,fail,fmt,gift,levels,wardrobe,settings,noLives,Ads,place,LOOK,cam,lifeTick,T_,texOk,render:()=>R.render(sc,cam),fast:()=>T_AD=1};
