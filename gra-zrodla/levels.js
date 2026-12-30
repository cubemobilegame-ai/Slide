'use strict';
/* Pure rules: things, places, physics, levels. No graphics here, so the same file is checked by a simulator.
   1 unit = 10 cm; the far edge of the table is z = 0; a push starts at z = Z0 */
const Z0=9.6,VN=Math.sqrt(2*9*Z0);
/* key: [braking, size, weight, sound, pl, en, ball] */
const IT={};for(const l of`glass 9 .33 1 glass|Lemoniada|Lemonade
milk 9.3 .33 1 glass|Mleko|Milk
mug 9.9 .40 1.2 cer|Kubek|Mug
egg 7.2 .30 .5 egg|Jajko|Egg|1
coffee 8.7 .52 1 cer|Filiżanka|Coffee cup
plate 7.7 .66 1.1 cer|Naleśniki|Pancakes
donut 10.4 .46 .6 soft|Pączek|Doughnut
jam 9 .36 1.2 glass|Dżem|Jam
cake 9.8 .40 .6 soft|Babeczka|Cupcake
latte 8.8 .32 1 glass|Latte|Latte
teapot 9.6 .55 1.8 cer|Czajniczek|Teapot
melon 7.3 .50 2 soft|Arbuz|Watermelon|1
can 8.3 .30 .7 met|Puszka|Can
ketchup 9.4 .32 .8 soft|Ketchup|Ketchup
burger 10.3 .48 .9 soft|Burger|Burger
phone 7.8 .46 .8 phone|Telefon|Phone
cactus 9.9 .38 1.1 cer|Kaktus|Cactus
duck 10.2 .42 .5 soft|Kaczuszka|Rubber duck
clock 8.8 .44 1 met|Budzik|Alarm clock
martini 8.4 .32 .7 glass|Oliwkowy koktajl|Olive cocktail
beer 9.3 .42 1.6 glass|Kufel|Tankard
blue 8.7 .33 1 glass|Błękitna laguna|Blue lagoon
ball8 6.9 .30 1.3 hard|Bila|Pool ball|1
chalk 10.2 .30 .5 hard|Kreda do kija|Cue chalk
cup 9.4 .38 1.6 met|Puchar|Trophy
sushi 8.3 .56 .8 hard|Sushi|Sushi
sake 9 .31 1 cer|Karafka|Carafe
ramen 9.7 .56 1.7 cer|Ramen|Ramen
globe 9.2 .44 1.5 glass|Śnieżna kula|Snow globe
cube 7.4 .40 1 glass|Kostka lodu|Ice cube
cocoa 9.7 .42 1.1 cer|Kakao|Cocoa
robot 9.1 .42 1.4 met|Robocik|Robot
gem 8.1 .38 1.2 glass|Kryształ|Crystal
ufo 7.6 .62 1 met|Spodek|Saucer
soap 7 .44 .6 soft|Mydło|Soap
paper 10.4 .40 .4 soft|Rolka papieru|Paper roll
perfume 8.9 .34 1 glass|Perfumy|Perfume
brush 9.5 .34 .8 cer|Kubek na szczoteczki|Toothbrush cup
coco 8 .42 1.3 hard|Kokos|Coconut|1
cone 10 .38 .6 soft|Lody|Ice cream
bucket 9.6 .42 .9 hard|Wiaderko|Sand bucket
shell 8.8 .42 .7 cer|Muszla|Seashell
buoy 9.2 .54 .9 soft|Koło ratunkowe|Life ring
bottle 8.6 .34 1.1 glass|List w butelce|Message in a bottle
compass 8.2 .42 1.2 met|Kompas|Compass
plane 7.9 .60 .6 hard|Samolocik|Toy plane
case 9.9 .52 1.7 soft|Walizka|Suitcase
juice 9.1 .30 .7 soft|Soczek|Juice box
tyre 9.8 .50 1.6 soft|Opona|Tyre
car 7.5 .52 1.1 met|Autko|Toy car
keys 8.4 .36 .5 met|Kluczyk|Car key
metro 9.4 .40 1.2 hard|Metronom|Metronome
rose 9 .32 1 glass|Róża|Rose
bell 8.5 .38 1.2 met|Dzwonek|Desk bell
pad 9.3 .54 .8 hard|Pad|Gamepad
token 7.3 .42 .7 met|Żeton|Token
stick 9.8 .44 1.2 hard|Dżojstik|Joystick
apple 8.6 .36 .8 soft|Jabłko|Apple
pens 9.7 .34 .9 hard|Kredki|Crayons
earth 9 .42 1.3 hard|Globus|Globe
blocks 9.9 .42 1 hard|Klocki|Toy blocks
ball 7.4 .42 .5 soft|Piłka|Ball|1
topp 7.8 .40 .7 hard|Bączek|Spinning top
pyramid 9.6 .50 2 hard|Piramidka|Pyramid
vase 9 .38 1.3 cer|Amfora|Amphora
scarab 8.2 .44 1 met|Skarabeusz|Scarab
mush 9.8 .44 .7 soft|Muchomor|Toadstool
pine 9.4 .40 1.3 soft|Ananas|Pineapple
frog 8.4 .44 .8 soft|Żabka|Frog
gear 8.8 .50 1.5 met|Zębatka|Gear
oil 8 .38 1.2 met|Olejarka|Oil can
helmet 9.3 .52 1 hard|Kask|Hard hat
potion 8.7 .38 1 glass|Eliksir|Potion
goblet 9.2 .34 1.4 met|Kielich|Goblet
crystal 7.6 .40 1.6 glass|Szklana kula|Crystal ball
pizza 8.4 .68 1.1 soft|Pizza|Pizza
cheese 9.9 .48 1.2 soft|Ser|Cheese
bread 10 .50 1 soft|Chlebek|Loaf
dragon 7.4 .40 1.4 egg|Smocze jajo|Dragon egg|1
torch 9.5 .34 1.2 hard|Pochodnia|Torch
rock 9 .48 2.2 hard|Głaz|Rock`.split('\n')){const[a,pl,en,b]=l.split('|'),[k,f,r,m,s]=a.split(' ');IT[k]={a:+f,r:+r,m:+m,s,pl,en,ball:b?1:0}}
IT.phone.half=.73;
/* w: half width, mu: grip, items, like: what suits the place */
const WO=[
 ['kitchen','Kuchnia','Kitchen',4.8,1,'glass mug milk egg','ow'],['breakfast','Śniadanie','Breakfast',4.8,1.1,'coffee plate donut jam egg','ho'],['cafe','Kawiarnia','Café',4.8,.96,'latte cake coffee teapot','pwy'],['garden','Ogród','Garden',4.8,1.04,'can melon ketchup burger glass','vhg'],['desk','Biurko','Desk',4.8,.98,'phone cactus duck clock mug','og'],
 ['bar','Nocny bar','Night bar',2.5,.94,'blue martini beer phone','wpo'],['pool','Bilard','Pool hall',3.1,1.18,'ball8 chalk cup beer','cj'],['sushi','Sushi','Sushi bar',4.8,.95,'sushi sake ramen phone','Bw'],['ice','Lodowisko','Ice rink',4.8,.66,'cube globe cocoa duck','Hmv'],['space','Kosmos','Space',3.6,.9,'robot gem ufo blue','mqat'],
 ['bath','Łazienka','Bathroom',4.8,.88,'soap paper perfume brush duck','Hwp'],['beach','Plaża','Beach',4.8,1.12,'coco cone bucket shell','vho'],['ship','Statek','Ship deck',4.8,1,'buoy bottle compass beer','swo'],['wing','Skrzydło samolotu','Plane wing',3.2,.86,'plane case juice phone','vzy'],['hood','Maska auta','Car bonnet',3.8,.84,'tyre car keys can','yzg'],
 ['piano','Fortepian','Grand piano',4.8,.9,'metro rose bell martini','ypf'],['arcade','Salon gier','Arcade',3.8,.92,'pad token stick can','jtz'],['class','Klasa','Classroom',4.8,1.02,'apple pens earth clock','fog'],['toys','Pokój zabaw','Playroom',4.8,1.1,'blocks ball topp robot duck','gjc'],['desert','Pustynia','Desert',4.8,1.14,'pyramid vase scarab cactus','vaH'],
 ['jungle','Dżungla','Jungle',3.4,1.06,'mush pine frog coco','hoH'],['factory','Fabryka','Factory',4.8,.94,'gear oil helmet robot','Bagz'],['castle','Zamek','Castle',4.8,1.05,'potion goblet crystal egg','tfo'],['pizzeria','Pizzeria','Pizzeria',4.8,1.16,'pizza cheese bread ketchup','ohy'],['volcano','Wulkan','Volcano',3.6,1,'dragon torch rock gem','Hzs']
].map(q=>({id:q[0],pl:q[1],en:q[2],w:q[3],mu:q[4],items:q[5].split(' '),like:q[6]}));
WO[6].cush=1;WO[9].g=.42;
/* 100 chapters of 10 levels: every ten levels a different place; each place comes back three more times, at another time of day */
const NL=10,NCH=100,TOTAL=NL*NCH;
const chap=c=>{const p=Math.floor(c/25),i=c%25;return{w:p?(i*[1,7,11,18][p]+[0,3,8,14][p])%25:i,mood:p}};
const MOODN=[['',''],['wieczorem','in the evening'],['nocą','at night'],['na imprezie','party time']];
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* goals: e edge, b between two lines, d on the coaster, K knock the cans off, R hit another thing so that IT stops in the zone. digit = how many
   p paw, q paw that changes sides, w wet, h honey, v wind, o obstacles, c loose balls, B belt, m moving target, H holes, y round edge, s swaying,
   j springs, z booster, g toy car driving across, a magnet, t portals, f the line fades away, $ coins on the way */
function build(w,code,seed,size,extra){
 const R=rng(seed*7919+13),W=WO[w],n=+(/\d/.exec(code)||[1])[0],has=k=>code.includes(k),sg=R()<.5?-1:1;
 const L={w,code,n,items:[],zone:null,paw:0,pud:[],obs:[],loose:[],belt:null,wind:0,mv:null,hole:[],cv:0,sway:null,mag:null,por:null,fade:has('f')?1:0,coin:[],goal:has('K')?'K':has('R')?'R':'S'};
 const pool=W.items.concat(extra||[]);let o=Math.floor(R()*pool.length),st=1+Math.floor(R()*(pool.length-1));for(let g=0;g<40&&L.items.length<n;g++){const k=pool[o%pool.length];o+=st;if(g>12)o++;if(!L.items.includes(k)||pool.length<n)L.items.push(k)}
 const lim=Math.min(W.w-1.1,2),B=has('B');
 if(has('y'))L.cv=.13+.05*R();
 if(L.goal=='K'){L.zone={t:'none',z:1,h:0};const zc=6.5-5.7*size,xs=n==1?[sg*R()*.7]:n==2?[-.75-R()*.4,.75+R()*.4]:[-1.35,0,1.35];xs.forEach((x,i)=>L.loose.push({x:x*Math.min(1,lim/1.5),z:zc+(i%2?.35:0)+L.cv*x*x,r:.27,m:1.35,a:9.6,k:'can',tgt:1}));let hv=pool.filter(k=>IT[k].m>=1);if(!hv.length)hv=[pool.slice().sort((a,b)=>IT[b].m-IT[a].m)[0]];L.items=[hv[Math.floor(R()*hv.length)]];L.shot=L.items}
 else if(L.goal=='R'){L.zone=R()<.55?{t:'edge',z:size/2,h:size/2}:{t:'band',z:1.9,h:size/2};const tk=L.items[0];L.loose.push({x:sg*R()*.35,z:5.2+R()*1.2,r:IT[tk].r,k:tk,tgt:1});L.items=['ball8']}
 else if(has('b')){const mid=[2.2,3.4,4.6,2.8,5.2][Math.floor(R()*5)]+(B?-.4:0);L.zone={t:'band',z:B?1.9:mid,h:size/2}}
 else if(has('d')){const x0=sg*(.45+R()*.55)*Math.min(lim,1.6),z0=B?1.6:1.5+R()*2;L.zone={t:'disc',x:x0,z:z0+L.cv*x0*x0,r:size};if(n>1)L.zone2={t:'disc',x:-x0*(.7+R()*.3),z:z0+(B?.5:R()<.5?1.3:.4),r:size};if(n>2)L.zone3={t:'disc',x:x0*.1,z:z0+2.1,r:size}}
 else L.zone={t:'edge',z:size/2,h:size/2};
 const Z=L.zone,zt=Z.t=='disc'?Math.max(Z.z,L.zone2?L.zone2.z:0,L.zone3?L.zone3.z:0)+.8:Z.t=='none'?Math.max(...L.loose.map(q=>q.z))+.3:Z.t=='edge'?2.2:Z.z+1.1;
 if(has('m'))L.mv=Z.t=='disc'?{x:.9,z:0,s:.75}:{x:0,z:.75,s:.7};
 if(has('p'))L.paw=sg;if(has('q'))L.paw=2;
 if(has('v'))L.wind=sg*(1.1+R()*.8);
 if(has('s'))L.sway={a:2.6+R(),s:1.15+R()*.3};
 if(B)L.belt={z0:4.1,z1:5.5,v:-sg*(2+R())};
 /* everything standing on the table keeps its distance */
 const busy=L.loose.map(q=>[q.x,q.z,q.r]);if(L.zone2||Z.t=='disc')for(const q of[Z,L.zone2,L.zone3])if(q)busy.push([q.x,q.z,1]);
 const free=(x,z,r,gap=.75)=>busy.every(q=>Math.hypot(q[0]-x,q[1]-z)>q[2]+r+gap)&&(!B||z+r<L.belt.z0-.1||z-r>L.belt.z1+.1);
 const put=(r,x0,x1,z0,z1,gap)=>{for(let g=0;g<70;g++){const x=x0+(x1-x0)*R(),z=z0+(z1-z0)*R();if(!free(x,z,r,gap))continue;busy.push([x,z,r]);return{x,z}}return null};
 const lo=Math.max(zt+.7,Z.t=='disc'||L.goal=='K'?2.2:0),hi=7.2;
 if(has('w')){const q=put(.8,-sg*1,sg*.3,Math.min(lo+.4,5),6,.1);if(q)L.pud.push({x:q.x,z:q.z,rx:1.25,rz:.75,k:.25,t:'wet'})}
 if(has('h')){const q=put(.6,-.7,.7,Math.min(lo+.2,5),Math.min(lo+1.6,6),.1);if(q)L.pud.push({x:q.x,z:q.z,rx:1.15,rz:.55,k:2.3,t:'honey'})}
 if(has('z')){const q=put(.7,-.6,.6,Math.max(lo,4.2),6.6,.1);if(q)L.pud.push({x:q.x,z:q.z,rx:.62,rz:.85,k:0,t:'boost'})}
 if(has('H'))for(let i=0;i<(R()<.45?2:1);i++){const r=.55+R()*.15,q=put(r,-lim,lim,Math.max(lo,2.4),6.4,.55);if(q)L.hole.push({...q,r})}
 if(has('t')){const a=put(.45,-.9,.9,5.4,6.8,.4),b=put(.45,-lim,lim,Math.max(lo,2.6),4.8,.3);if(a&&b)L.por={a,b,r:.46}}
 if(has('a')){const q=put(.34,sg*.9,sg*Math.min(lim,1.9),Math.max(lo-.4,2.4),5.4,.3);if(q){L.mag={...q,R:2.3,f:7.5};L.obs.push({...q,r:.32,k:6})}}
 if(has('g')){const z=Math.max(lo+.3,3.2)+R()*1.6;if(free(0,z,.4,.2)){L.obs.push({x:0,z,r:.42,k:5,mv:{a:Math.min(lim,1.9),s:.9+R()*.5,p:R()*6}});busy.push([-1,z,.5],[0,z,.5],[1,z,.5])}}
 if(has('j')){const k=1+Math.floor(R()*2);for(let i=0;i<k;i++){const q=put(.40,-lim,lim,Math.max(lo,2.6),6.6,.6);if(q)L.obs.push({...q,r:.40,k:4,sp:1})}}
 if(has('o')){const k=Z.t=='disc'?2:2+Math.floor(R()*2);for(let i=0;i<k;i++){const q=put(.34,-lim,lim,Math.max(2.6,Math.min(lo,4)),6.4,.7);if(q&&(Z.t!='band'||Math.abs(q.z-Z.z)>1.5))L.obs.push({...q,r:.34,k:(i+(seed%3))%3})}}
 if(has('c'))for(let i=0;i<3;i++){const q=put(.3,-1.7,1.7,4,6.4,.75);if(q&&(Z.t!='band'||Math.abs(q.z-Z.z)>1.5))L.loose.push({...q,r:.3,k:'ball8',v:i+1})}
 if(has('$')){const x=(R()-.5)*1.4;for(let i=0;i<4;i++)L.coin.push({x:x*(1-i*.28),z:7.4-i*1.15})}
 return L}
/* where the edge is at x */
const ez=(L,x)=>L.cv*x*x;
function zoneAt(L,t,i){const z=i%3==1&&L.zone2||i%3==2&&L.zone3||L.zone,m=L.mv;if(!m)return z;const q=Math.sin(t*m.s*2);return{t:z.t,x:(z.x||0)+m.x*q,z:z.z+m.z*q,h:z.h,r:z.r}}
const inZone=(z,b,L)=>{if(z.t=='none')return false;if(z.t=='disc')return Math.hypot(b.x-z.x,b.z-z.z)<=z.r;const d=b.z-(L?ez(L,b.x):0);return d>0&&Math.abs(d-z.z)<=z.h+1e-6};
/* how good: mm from falling, or mm from the middle */
const score=(z,b,L)=>Math.max(.1,100*(z.t=='edge'?b.z-(L?ez(L,b.x):0):z.t=='band'?Math.abs(b.z-(L?ez(L,b.x):0)-z.z):Math.hypot(b.x-z.x,b.z-z.z)));
const pawX=(L,t)=>L.paw==2?(Math.sin(t*1.25)>0?.95:-.95):L.paw*.95;
const speed=(s,ang)=>{const v=VN*(Math.min(9,Math.max(.35,s))/2.56)**.36;return{v,vx:v*Math.min(.23,Math.max(-.23,Math.tan(ang)*.55))}};
/* the same push, but along a line on the table: k = sideways per step forward. The reach forward does not change with the angle */
const speedK=(s,k)=>{const v=VN*(Math.min(9,Math.max(.35,s))/2.56)**.36*(1+k*k)**-.25;return{v,vx:v*k}};
const HS=1/240,obX=(o,t)=>o.mv?o.mv.a*Math.sin(o.mv.s*t+o.mv.p):o.x;
function patch(L,x,z){for(const p of L.pud){if(((x-p.x)/p.rx)**2+((z-p.z)/p.rz)**2<1)return p}return null}
/* one tick of everything that slides, tm = clock for moving parts. ev(type,body,other) reports hits */
function tick(L,B,h,ev,tm=0){const W=WO[L.w],sw=L.sway?L.sway.a*Math.sin(L.sway.s*tm):0;
 for(const b of B){if(b.st)continue;const bl=L.belt&&b.z>L.belt.z0&&b.z<L.belt.z1?L.belt.v:0;if(!b.on&&!bl)continue;
  const p=patch(L,b.x,b.z),a=b.a*W.mu*(p?p.k:1);let rx=b.vx-bl,rz=b.vz,sp;
  if(b.on&&!b.set){rx+=(L.wind+sw)*h;if(p&&p.t=='boost'){rz-=16*h;if(!b.bo){b.bo=1;ev&&ev('boost',b)}}
   if(L.mag){const dx=L.mag.x-b.x,dz=L.mag.z-b.z,d=Math.hypot(dx,dz);if(d<L.mag.R&&d>.1){const f=L.mag.f*(1-d/L.mag.R)*h/d;rx+=dx*f;rz+=dz*f}}}
  sp=Math.hypot(rx,rz);if(sp<=a*h){rx=rz=0}else{const k=1-a*h/sp;rx*=k;rz*=k}
  b.vx=rx+bl;b.vz=rz;b.x+=b.vx*h;b.z+=b.vz*h;b.on=!!(b.vx||b.vz);
  if(L.por&&!b.tp&&Math.hypot(b.x-L.por.a.x,b.z-L.por.a.z)<L.por.r){ev&&ev('port',b);b.x+=L.por.b.x-L.por.a.x;b.z+=L.por.b.z-L.por.a.z;b.tp=1}
  if(W.cush&&Math.abs(b.x)>W.w-b.r){const s=Math.sign(b.x);b.x=s*(W.w-b.r);if(b.vx*s>0){ev&&ev('cush',b,Math.abs(b.vx));b.vx*=-.72}}
  for(const o of L.obs){const ox=obX(o,tm),dx=b.x-ox,dz=b.z-o.z,d=Math.hypot(dx,dz),m=b.r+o.r;if(d<m&&d>0){const nx=dx/d,nz=dz/d,vn=b.vx*nx+b.vz*nz;b.x=ox+nx*m;b.z=o.z+nz*m;if(vn<0){ev&&ev('hit',b,-vn,o);const J=o.sp?-vn+Math.max(-vn*1.02,3.4):-1.5*vn;b.vx+=J*nx;b.vz+=J*nz}if(o.mv&&!b.on){b.on=true}}}
  for(const q of L.hole)if(Math.hypot(b.x-q.x,b.z-q.z)<q.r-.06){b.st='fall';b.ax='h';b.hx=q.x;b.hz=q.z;ev&&ev('fall',b);break}
  if(b.st)continue;
  if(b.z<ez(L,b.x)){b.st='fall';b.ax='z';ev&&ev('fall',b)}else if(Math.abs(b.x)>W.w){b.st='fall';b.ax='x';ev&&ev('fall',b)}}
 for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const p=B[i],q=B[j];if(p.st||q.st||!p.on&&!q.on)continue;const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz),m=p.r+q.r;if(d>=m||d==0)continue;
  const nx=dx/d,nz=dz/d,M=p.m+q.m,o=m-d;p.x-=nx*o*q.m/M;p.z-=nz*o*q.m/M;q.x+=nx*o*p.m/M;q.z+=nz*o*p.m/M;const vn=(q.vx-p.vx)*nx+(q.vz-p.vz)*nz;if(vn<0){const J=-(1.55)*vn/(1/p.m+1/q.m);p.vx-=J*nx/p.m;p.vz-=J*nz/p.m;q.vx+=J*nx/q.m;q.vz+=J*nz/q.m;p.on=q.on=true;ev&&ev('knock',p,-vn,q)}}}
const mk=(k,x,z,o)=>({k,x,z,vx:0,vz:0,r:o&&o.r||IT[k].r,a:o&&o.a||IT[k].a,m:o&&o.m||IT[k].m,on:false,st:null});
const hitPaw=(L,b,px)=>L.paw&&b.z<1.45&&b.z>-.1&&Math.abs(b.x-px)<b.r+.42;
if(typeof module!='undefined')module.exports={IT,WO,NL,NCH,TOTAL,chap,build,zoneAt,inZone,score,pawX,speed,tick,mk,hitPaw,ez,Z0,HS,rng};
