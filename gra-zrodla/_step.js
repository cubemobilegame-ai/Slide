const C={yaw:0,pit:0,pu:.4,lid:.1,low:.06,ear:0,mo:0,hy:1.28,hz:-1.95,bt:2,rl:0};
function catStep(dt){if(BE.partStep)BE.partStep(dt);const t=S.time,m=S.mood,out=S.fall&&S.fall.y<-.5;const ox=S.m=='menu'?sin(t*.5)*1.6:S.x,oz=S.m=='menu'?7:S.m=='aim'?Z0-S.drag:S.z,oy=out?-4:.6;const dz=max(oz+1.4,.9);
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
 head.position.set(sin(t*.8)*.02+C.yaw*.22,(BE.id?1.06:.955)+(C.hy-1.28)*.9+br*.012+hop,.12+C.pit*.30);const mad=S.m=='fall'||m=='look'&&S.t<.9?1:0;C.md=damp(C.md||0,mad,10,dt);head.rotation.set(cl(C.pit,-.32,.55)*.70,(cl(C.yaw,-.42,.42)*mix(.25,1.15,far)-C.q*(BE.id?.10:.16)*far)*(BE.id?1-.78*abs(C.q):1)+sin(t*.55)*.05+C.md*sin(t*12)*.16,C.rl+sin(t*.7)*.018+(m=='look'&&S.t<.9?sin(t*17)*.055:0),'YXZ');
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
  a.b.position.set(a.px,.012,max(a.pz+.02,.30));a.b.material.opacity=cl(1-(a.py-.05)*1.1)*(a.py>-.2?1:0)}
 handsStep(dt)}
const ring=mesh(new G.RingGeometry(.70,.76,48),new G.MeshBasicMaterial({color:'#fff0d2',transparent:true,opacity:0,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));ring.rotation.x=-PI/2;ring.renderOrder=-7;
const A1=V(),B1=V(),D1=V(),N1=V(),X1=V();
