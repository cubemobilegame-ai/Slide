/* ================= the furball: your picture, cut into layers and bent in 3D */
const morph=(g,f)=>{const p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);f(v);p.setXYZ(i,v.x,v.y,v.z)}return g};
const PX=1/178,ptex=f=>{const t=ld.load(f);t.anisotropy=4;t.generateMipmaps=true;t.minFilter=G.LinearMipmapLinearFilter;return t};
const VS=`varying vec2 vU;varying vec3 vN,vW;uniform vec4 uT;uniform vec3 uE;
void main(){vU=uv;vec3 p=position;
#ifdef TAIL
 float d=clamp(p.x/1.4,0.,1.3),a=uT.x+uT.y*d+uT.z*sin(uT.w-d*2.6)*(.25+d);float c=cos(a),s=sin(a);p.y*=mix(1.,uE.x,smoothstep(0.,.4,d));p=vec3(p.x*c-p.y*s,p.x*s+p.y*c,.12*sin(uT.w*.6-d*2.)*d);
#endif
#ifdef HEAD
 for(int i=0;i<2;i++){float q=i==0?-1.:1.;vec2 b=vec2(q*1.02,1.42),r=p.xy-b;float w=smoothstep(.05,.42,r.y+q*r.x*.55)*smoothstep(1.,.5,length(r));float a=(i==0?uE.x:-uE.y)*w;p.xy=b+mat2(cos(a),sin(a),-sin(a),cos(a))*r;}
#endif
 vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;uniform sampler2D map,map3,eyes;uniform float uSh,uK,uM,uS,uB,uP,uTm,uQ;uniform vec2 uL;uniform vec3 uC;varying vec2 vU;varying vec3 vN,vW;
#if defined(HEAD)&&!defined(SHELL)
/* lids come from your blink frames; c = where the eye sits now, f = where it sits on those frames */
vec3 eye(vec2 p,vec2 c,vec2 f,float sx,vec3 col){vec2 d=(p-c)/vec2(sx,1.),q=d/vec2(56.,42.);float w=smoothstep(1.,.62,length(q));if(w<=0.)return col;vec2 e=(f+d-vec2(370.,335.))/vec2(270.,100.);
 vec3 h=texture2D(eyes,vec2(e.x,1.-e.y*.5)).rgb,k=texture2D(eyes,vec2(e.x,.5-e.y*.5)).rgb;return mix(col,mix(h,k,smoothstep(.55,.85,uB)),w*smoothstep(.12,.42,uB));}
vec4 face(sampler2D tx,vec2 p,vec2 el,vec2 er,vec2 m,float sx){vec2 o=p;
 /* mouth: opens downwards, corners lift */
 float dx=p.x-m.x,w=smoothstep(105.,30.,abs(dx)),y=p.y-m.y,E=(-11.+uM*50.)*w,b=27.+E;
 y+=uS*7.*w*smoothstep(-45.,0.,y)*smoothstep(90.,20.,y)*(min(dx*dx/1225.,1.6)-.35);
 if(y>0.){y=y<b?y*27./b:27.+(y-b)*(140.+E)/140.;if(p.y-m.y>b+140.)y=p.y-m.y;}
 p.y=m.y+y;p.x=m.x+dx*(1.+.16*max(uM-.4,0.)*w*smoothstep(-20.,10.,y)*smoothstep(80.,40.,y));
 /* eyes: glance and grow */
 for(int i=0;i<2;i++){vec2 c=i==0?el:er,q=o-c;float k=smoothstep(60.,25.,length(q));p-=k*uL+k*q*(1.-1./uP);}
 p+=vec2(sin(o.y*.05+uTm*2.1),cos(o.x*.06+uTm*1.7))*1.3*smoothstep(150.,250.,length(o-vec2(503.,400.)));
 vec2 u=vec2((p.x-240.)/530.,1.-(p.y-140.)/460.);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);
 vec4 t=texture2D(tx,u);
#ifndef SHELL
 t.rgb=eye(o,el,vec2(415.,399.),sx,t.rgb);t.rgb=eye(o,er,vec2(591.,385.),1.,t.rgb);
#endif
 return vec4(t.rgb*t.a,t.a);}
#endif
void main(){
#ifdef SHELL
 vec2 p=vec2(240.+vU.x*530.,140.+(1.-vU.y)*460.),e0=(p-vec2(505.,392.))/vec2(262.,204.);float r=dot(e0,e0);if(r<.30||r>1.07)discard;
 vec4 t=texture2D(map,vU);t.a*=smoothstep(1.06,.81,r);if(t.a<.02)discard;vec3 c=t.rgb;c=mix(c,vec3(.80,.75,.70)*(.75+.5*(dot(c,vec3(.33))-.55)),.35);c*=mix(1.02,.80,uSh);
#elif defined(HEAD)
 /* turning the head: both pictures slide so that the features meet, then they cross over */
 vec2 p=vec2(240.+vU.x*530.,140.+(1.-vU.y)*460.),m=uQ<0.?vec2(1008.-p.x,p.y):p,s=vec2((55.+.085*(m.x-475.))*smoothstep(255.,40.,abs(m.x-475.))*smoothstep(260.,120.,abs(m.y-395.)),0.);float k=smoothstep(.4,.6,abs(uQ)),q=abs(uQ),sd=uQ<0.?-1.:1.;vec4 t=vec4(0.);
 if(k<1.)t+=(1.-k)*face(map,p+vec2(s.x*q*sd,0.),vec2(415.,399.),vec2(591.,385.),vec2(506.,424.),1.);
 if(k>0.)t+=k*face(map3,m-s*(1.-q),vec2(367.,397.),vec2(528.,388.),vec2(437.,425.),.78);
 {vec2 e=min(vU,1.-vU);t*=smoothstep(.002,.012,min(e.x,e.y));}
 if(t.a<.01)discard;vec3 c=t.rgb/t.a;
#else
 vec4 t=texture2D(map,vU);vec3 c=t.rgb;{vec2 e=min(vU,1.-vU);t.a*=smoothstep(.002,.012,min(e.x,e.y));}if(t.a<.01)discard;
#endif
 vec3 n=normalize(vN);
#ifdef TORSO
 c*=mix(.58,1.,smoothstep(.86,.60,vU.y));
#endif
 
#ifdef HEAD
 float l=.84+.22*dot(n,vec3(-.46,.68,.56));
#else
 float l=.90+.17*dot(n,vec3(-.52,.70,.48));
#endif
vec3 li=vec3(1.07,1.,.915)*l+vec3(.20,.10,.02)*pow(clamp(n.x*1.05,0.,1.),2.5);
 li*=mix(.74,1.,smoothstep(-.1,.75,vW.y+uK));c=pow(c,vec3(.94))*li*1.06*uC;gl_FragColor=vec4(c*t.a,t.a);}`;
function layer(file,x0,y0,w,h,ax,ay,def,ord,seg=1,par=sc){const g=new G.PlaneGeometry(w*PX,h*PX,seg,seg);g.translate((x0+w/2-ax)*PX,(ay-y0-h/2)*PX,0);
 const U={uC,map:{value:ptex(file)},eyes:{value:null},map3:{value:null},uQ:{value:0},uK:{value:0},uM:{value:.1},uSh:{value:0},uS:{value:.5},uB:{value:0},uP:{value:1},uTm:{value:0},uL:{value:new G.Vector2()},uT:{value:new G.Vector4()},uE:{value:V(1,0,0)}};
 const m=new G.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS,defines:def?{[def]:1}:{},transparent:true,depthWrite:false,side:2,premultipliedAlpha:true,blending:G.CustomBlending,blendSrc:G.OneFactor,blendDst:G.OneMinusSrcAlphaFactor,toneMapped:false});
 const o=mesh(g,m,par);o.renderOrder=ord;o.frustumCulled=false;o.U=U;return o}
const dome=(o,cx,cy,rx,ry,d)=>{morph(o.geometry,v=>{const q=1-((v.x-cx)/rx)**2-((v.y-cy)/ry)**2;v.z=d*max(0,q)});o.geometry.computeVertexNormals()};
const cat=new G.Group();cat.position.set(0,0,-1.75);sc.add(cat);
const tailL=layer('a/c_tail.webp',700,600,250,280,728,800,'TAIL',-10,30,cat);tailL.position.set(1.0,-.12,-.35);tailL.scale.setScalar(1.55);tailL.U.uK.value=1;
morph(tailL.geometry,v=>{const c=cos(-.70),s=sin(-.70),x=v.x*c-v.y*s;v.y=v.x*s+v.y*c;v.x=x});
const torso=layer('a/c_torso.webp',230,430,560,530,512,690,'TORSO',-9,24,cat);dome(torso,0,0,1.5,2.2,.5);torso.position.z=-.25;
for(let i=2;i>0;i--){const u=i/2,o=mesh(torso.geometry,torso.material,torso);o.position.z=-u*.95;const k=sqrt(1-.5*u*u);o.scale.set(k,.90+.10*k,1);o.renderOrder=-9-u*.5;o.frustumCulled=false}
const head=new G.Group();cat.add(head);const face=layer('a/c_head.webp',240,140,530,460,505,520,'HEAD',-8,44,head);face.U.eyes.value=ptex('a/c_eyes.webp');face.U.map3.value=ptex('a/c_head3.webp');dome(face,0,.80,1.42,1.30,1.02);
/* the head has real thickness: layers of fur behind the face, smaller and smaller, so a tilt shows its top, sides and chin */
const shells=[];for(let i=5;i>0;i--){const u=i/5,k=sqrt(1-.62*u*u),m=face.material.clone();m.uniforms={...face.U,uSh:{value:u}};m.defines={HEAD:1,SHELL:1};const g=new G.PlaneGeometry(530*PX,460*PX,12,12);g.translate((240+265-505)*PX,(520-140-230)*PX,0);morph(g,v=>{const x=v.x,y=v.y-.80;v.x=x*k;v.y=.80+y*k;const q=1-(x/1.42)**2-(y/1.30)**2;v.z=1.02*max(0,q)*(1-u)*.55-1.25*u});g.computeVertexNormals();const o=mesh(g,m,head);o.renderOrder=-8-u*.5;o.frustumCulled=false;shells.push(o)}
const waveL=layer('a/c_wave.webp',650,370,260,280,700,560,'',-7,1,cat);waveL.position.set(1.02,.72,.12);
/* arms: a sprite that turns around its own length to face the camera */
const blobT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'rgba(24,12,8,.7)');q.addColorStop(1,'rgba(24,12,8,0)');x.fillStyle=q;x.fillRect(0,0,64,64);return new G.CanvasTexture(c)})();
const arms=[-1,1].map(s=>{const o=layer('a/c_arm.webp',150,500,220,290,332,530,'',-6,1);const a=atan2(332-222,752-530);morph(o.geometry,v=>{const c=cos(a),n=sin(a),x=v.x*c-v.y*n;v.y=v.x*n+v.y*c;v.x=x*-s});o.matrixAutoUpdate=false;o.U.uK.value=.5;
 const b=mesh(new G.PlaneGeometry(.85,.55),new G.MeshBasicMaterial({map:blobT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));b.rotation.x=-PI/2;b.renderOrder=-7;return{o,b,s,px:s*1.35,pz:.1,py:.04}});

