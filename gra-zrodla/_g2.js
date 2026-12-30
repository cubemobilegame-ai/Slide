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
