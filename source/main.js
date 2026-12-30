import * as T from 'three';
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,out=t=>1-(1-t)**3;
const S=window.STORIES,cvs=$('#gl');
let R;try{R=new T.WebGLRenderer({canvas:cvs,antialias:true,powerPreference:'high-performance'})}catch(e){document.body.classList.add('flat')}
if(R)start();
function start(){
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,60);sc.background=new T.Color('#ffffff');
sc.add(new T.HemisphereLight('#ffffff','#d9d9de',2.1));const sun=new T.DirectionalLight('#ffffff',2.3);sun.position.set(-4.5,10,3.5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=6;sun.shadow.bias=-.0015;Object.assign(sun.shadow.camera,{left:-8,right:8,top:9,bottom:-9,far:26});sc.add(sun);
const floor=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.2}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;sc.add(floor);
const L=new T.TextureLoader(),tex=(u,srgb=1)=>{const t=L.load(window.ART&&window.ART[u]||u);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t},crease=tex('art/crease.png',0);
/* ---------- a photo that can be a ball, a creased sheet or a smooth print ---------- */
const VS=`uniform float uT,uS,uAsp,uSeed,uTime;uniform sampler2D uH,uMask;varying vec2 vQ;varying float vK;
float hs(float n){return fract(sin(n*91.7+uSeed*47.3)*4375.5);}
vec3 paper(vec2 q){float m=1.-texture2D(uMask,q).r;float k=m*(1.-uS)*.94+.06;vK=k;float h=texture2D(uH,q*.8+uSeed*.19).b-.5,h2=texture2D(uH,q*.62+.05+uSeed*.3).b-.5;
 float w=uAsp>1.?uAsp:1.,H=uAsp>1.?1.:1./uAsp;float n=sqrt(uAsp>1.?uAsp:1./uAsp);w/=n;H/=n;
 vec3 s=vec3((q.x-.5)*w*(1.-.07*k),(q.y-.5)*H*(1.-.07*k),(h*.36+h2*.12)*k+(q.x-.5)*(q.x-.5)*.1*k);
 float th=(q.x-.5)*6.2832,ph=(q.y-.5)*3.1416;float h3=texture2D(uH,q*vec2(.97,.55)+vec2(.02,.4)).b-.5;float th2=th+h3*1.5+h*.5,ph2=ph*(1.+.0)+h2*1.1*cos(ph);vec3 dr=vec3(sin(th2)*cos(ph2),sin(ph2),cos(th2)*cos(ph2));float r=.46;for(int i=0;i<15;i++){float f=float(i);float zz=1.-2.*(f+.5)/15.,aa=f*2.39996+hs(f)*1.1,rr=sqrt(1.-zz*zz);vec3 nn=vec3(cos(aa)*rr,zz,sin(aa)*rr);float d=dot(dr,nn);if(d>.05)r=min(r,(.3+.09*hs(f+20.))/d);}r*=.93+.42*h3+.3*h2;vec3 b=dr*r;
 float t=smoothstep(0.,1.,uT);vec3 p=mix(b,s,t);p.z+=h2*.5*sin(t*3.1416);p.xy*=1.-.12*sin(t*3.1416);return p;}`;
const dummy=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);dummy.needsUpdate=true;
const geo=new T.PlaneGeometry(1,1,84,84);
function mk(o){const u={uT:{value:0},uS:{value:0},uAsp:{value:o.asp},uSeed:{value:o.seed},uTime:{value:0},uH:{value:crease},uMask:{value:dummy},uMap:{value:o.map},uBack:{value:null},uCol:{value:0},uHas:{value:0},uHot:{value:new T.Vector3(0,0,0)}};
  const m=new T.MeshStandardMaterial({roughness:.96,metalness:0,side:T.DoubleSide,flatShading:true});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VS).replace('#include <begin_vertex>','vQ=uv;vec3 transformed=paper(uv);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec2 vQ;varying float vK;uniform sampler2D uMap,uBack,uH;uniform float uCol,uHas,uAsp,uSeed,uT;uniform vec3 uHot;float gN(vec2 p){return texture2D(uH,p).b;}`)
    .replace('#include <map_fragment>',`vec3 pc;float bw=.03;vec2 bd=uAsp>1.?vec2(bw/uAsp,bw):vec2(bw,bw*uAsp);if(gl_FrontFacing){vec2 q=(vQ-bd)/(1.-2.*bd);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)pc=vec3(.97);else{pc=texture2D(uMap,q).rgb;float g=dot(pc,vec3(.3,.6,.1));float in_=smoothstep(.0,1.,uT);pc=mix(mix(pc,vec3(g),.62*in_)*mix(1.,.86,in_)+.06*in_,pc,uCol);}vec2 cg=texture2D(uH,vQ*.8+uSeed*.19).gr-.5;pc=mix(pc,vec3(.93),smoothstep(.2,.5,length(cg))*vK*.5);pc*=mix(1.,.66+.62*texture2D(uH,vQ*.8+uSeed*.19).b,vK*.8);float bl=1.-smoothstep(.0,.8,uT);float wn=gN(vQ*vec2(.8,.45)+vec2(.13+uSeed*.1,.3))+.55*(gN(vQ*vec2(.9,.6)+.05)-.5);pc=mix(pc,vec3(.95)*mix(.78,1.05,texture2D(uH,vQ*.8).b),bl*smoothstep(.6,.65,wn)*.9);}else{pc=uHas>.5?texture2D(uBack,vec2(1.-vQ.x,vQ.y)).rgb:vec3(.95);}diffuseColor.rgb=pc;`)
    .replace('#include <normal_fragment_maps>',`{vec3 dp1=dFdx(-vViewPosition),dp2=dFdy(-vViewPosition);vec2 d1=dFdx(vQ),d2=dFdy(vQ);float det=d1.x*d2.y-d1.y*d2.x;vec3 tg=normalize((dp1*d2.y-dp2*d1.y)*sign(det)),bt=normalize((dp2*d1.x-dp1*d2.x)*sign(det));vec2 g=(texture2D(uH,vQ*.8+uSeed*.19).gr-.5)*vec2(1.,1.);vec2 g2=(texture2D(uH,vQ*.62+.05+uSeed*.3).gr-.5);normal=normalize(normal-(tg*(g.x+g2.x*.5)+bt*(g.y+g2.y*.5))*vK*(2.7+3.6*(1.-smoothstep(0.,.8,uT)))*(gl_FrontFacing?1.:-1.));}`)
    .replace('#include <emissivemap_fragment>',`{float d=distance((vQ-uHot.xy)*vec2(uAsp,1.),vec2(0.));totalEmissiveRadiance+=vec3(1.,.27,.06)*uHot.z*exp(-d*d*42.)*.95;}`)};
  const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VS).replace('#include <begin_vertex>','vec3 transformed=paper(uv);')};
  const me=new T.Mesh(geo,m);me.customDepthMaterial=d;me.castShadow=true;me.receiveShadow=true;me.frustumCulled=false;me.userData.u=u;return me}
/* ---------- the bin and the machine ---------- */
const bin=new T.Group();{const P=[];for(let i=0;i<=20;i++){const v=i/20;P.push(new T.Vector2(.62+.24*v,v*1.75))}const m=new T.MeshStandardMaterial({color:'#17181a',roughness:.35,metalness:.2,side:T.DoubleSide}),b=new T.Mesh(new T.LatheGeometry(P,56),m),r=new T.Mesh(new T.TorusGeometry(.87,.045,14,60),m),f=new T.Mesh(new T.CircleGeometry(.62,40),m);r.rotation.x=Math.PI/2;r.position.y=1.75;f.rotation.x=-Math.PI/2;f.position.y=.02;bin.add(b,r,f);bin.traverse(o=>{o.castShadow=o.receiveShadow=true})}
const tip=new T.Group();tip.add(bin);sc.add(tip);
const xf=new T.Mesh(new T.PlaneGeometry(765/1758,1),new T.MeshBasicMaterial({map:tex('art/xerf.webp'),transparent:true,alphaTest:.02}));xf.geometry.translate(0,.5,0);sc.add(xf);
const xsh=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.13}));xsh.rotation.x=-Math.PI/2;sc.add(xsh);
/* ---------- balls ---------- */
const balls=S.map((s,i)=>{const me=mk({asp:s.asp,seed:(i*.618)%1,map:tex(`art/${s.k}.webp`)});sc.add(me);me.visible=false;return{i,s,me,p:new T.Vector3,v:new T.Vector3,r:.5,live:false,at:0,done:false,q:new T.Quaternion}});
let W,H,nar,ground={},unit=1,rad=.5;const ray=new T.Raycaster,pl=new T.Plane(new T.Vector3(0,1,0),0),V=new T.Vector3,V2=new T.Vector2;
const hit=(x,y)=>{V2.set(x*2-1,1-y*2);ray.setFromCamera(V2,cam);const o=new T.Vector3;return ray.ray.intersectPlane(pl,o)?o:null};
function size(){W=innerWidth;H=innerHeight;nar=W<H;R.setSize(W,H,false);cam.aspect=W/H;cam.fov=nar?40:34;cam.position.set(0,nar?9.4:8.2,nar?8.6:8.4);cam.lookAt(0,0,nar?.1:-.2);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  const a=hit(nar?.02:.04,nar?.47:.5),b=hit(nar?.02:.04,nar?.9:.93);ground={z0:a.z,x0:-a.x,z1:b.z,x1:-b.x};const area=(ground.x0+ground.x1)*(ground.z1-ground.z0);rad=cl(Math.sqrt(area/balls.length)*(nar?.5:.4),.36,1.05);balls.forEach(o=>{o.r=rad*(o.s.joke?.86:1.04)});
  const t=hit(nar?.27:.62,nar?.44:.43),k=nar?1.05:1.12;tip.position.set(t.x,0,t.z-.4);tip.scale.setScalar(k*(nar?.98:1.1));const x=hit(nar?.83:.885,nar?.41:.62);xf.position.set(x.x,0,x.z);xf.quaternion.copy(cam.quaternion);xf.rotation.set(-.42,0,0);const xs=nar?2.75:3.5;xf.scale.setScalar(xs);xsh.position.set(x.x,.01,x.z-.05);xsh.scale.set(xs*.17,xs*.09,1);xsh.rotation.x=-Math.PI/2}
addEventListener('resize',()=>{size();if(held)place(held)});size();
/* ---------- the spill ---------- */
let t0=0,mode='spill',held=null,wash=0,washTo=0;const bgA=new T.Color('#ffffff'),bgB=new T.Color('#ffffff'),bgN=new T.Color('#ffffff');
const order=balls.slice().sort((a,b)=>(a.s.joke?1:0)-(b.s.joke?1:0)).reverse();
function mouth(){V.set(0,1.62,0);return tip.localToWorld(V.clone())}
function spill(t){const u=t-t0;tip.rotation.set(0,nar?.5:-.35,0);const k=ease(cl((u-650)/800)),w=u<650?Math.sin(u/45)*.035*cl(u/300):0;tip.children[0].rotation.x=k*1.62+w;tip.children[0].position.y=k*.86*1;
  order.forEach((o,j)=>{if(!o.live&&u>1050+j*105){o.live=true;o.me.visible=true;const m=mouth();o.p.copy(m).add(V.set((Math.random()-.5)*.5,.25+Math.random()*.25,.1));const a=(Math.random()-.5)*(nar?1.5:2.3);o.v.set(Math.sin(a)*3.4+(nar?.7:-1.6),1.6+Math.random()*1.4,2.1+Math.random()*(nar?5.4:3.6))}});
  if(u>1050+order.length*105+900&&mode=='spill'){mode='room';document.body.classList.add('ready')}}
const ax=new T.Vector3,dq=new T.Quaternion;
function physics(dt){const n=3,h=dt/n;for(let s=0;s<n;s++){for(const o of balls){if(!o.live)continue;o.v.y-=16*h;o.p.addScaledVector(o.v,h);const R_=o.r*.78;if(o.p.y<R_){o.p.y=R_;if(o.v.y<0)o.v.y*=-.28;const f=Math.exp(-2.6*h);o.v.x*=f;o.v.z*=f}
      const u=cl((o.p.z-ground.z0)/(ground.z1-ground.z0)),bx=ground.x0+(ground.x1-ground.x0)*u-o.r*.85;if(o.p.x<-bx){o.p.x=-bx;o.v.x=Math.abs(o.v.x)*.4}if(o.p.x>bx){o.p.x=bx;o.v.x=-Math.abs(o.v.x)*.4}if(o.p.z>ground.z1-o.r*.5){o.p.z=ground.z1-o.r*.5;o.v.z=-Math.abs(o.v.z)*.35}if(o.p.z<ground.z0+o.r&&o.age>.8){o.v.z+=9*h}o.age=(o.age||0)+h;
      if(o.age>1.1){const s=tip.scale.x,bx_=tip.position.x+Math.sin(tip.rotation.y)*s*.9,bz=tip.position.z+Math.cos(tip.rotation.y)*s*.75,dx=o.p.x-bx_,dz=o.p.z-bz,d=Math.hypot(dx,dz),m=s*1.02+o.r*.6;if(d<m&&d>.01){const f=(m-d)*7*h;o.p.x+=dx/d*f;o.p.z+=Math.abs(dz)/d*f+f*.6}}
      ax.set(o.v.z,0,-o.v.x);const l=ax.length();if(l>.03){dq.setFromAxisAngle(ax.divideScalar(l),l*h/o.r);o.q.premultiply(dq)}}
    for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){const a=balls[i],b=balls[j];if(!a.live||!b.live)continue;V.subVectors(b.p,a.p);const d=V.length(),m=(a.r+b.r)*.82;if(d<m&&d>1e-4){V.divideScalar(d);const e=(m-d)*.5;a.p.addScaledVector(V,-e);b.p.addScaledVector(V,e);const rv=b.v.dot(V)-a.v.dot(V);if(rv<0){a.v.addScaledVector(V,rv*.55);b.v.addScaledVector(V,-rv*.55)}}}}
  for(const o of balls)if(o.live){o.me.position.copy(o.p);o.me.quaternion.copy(o.q);o.me.scale.setScalar(o.r*2.35)}}
/* ---------- one photo in your hands ---------- */
const HD=5;function frame(o){const vh=2*HD*Math.tan(cam.fov*Math.PI/360),vw=vh*cam.aspect,a=o.s.asp,n=Math.sqrt(a>1?a:1/a),w=(a>1?a:1)/n,h=(a>1?1:1/a)/n,top=nar?.25:.1,bot=nar?.15:.06,s=Math.min(vw*(nar?.9:.44)/w,vh*(1-top-bot)/h);return{s,y:vh*((bot-top)/2),x:nar?0:vw*.2,w:w*s,h:h*s}}
const up=new T.Vector3,ri=new T.Vector3,fo=new T.Vector3;function pose(o,x,y,d){cam.matrixWorld.extractBasis(ri,up,fo);return cam.position.clone().addScaledVector(fo,-d).addScaledVector(ri,x).addScaledVector(up,y)}
const M=document.createElement('canvas');M.width=M.height=128;const mx=M.getContext('2d'),mt=new T.CanvasTexture(M);let cells,cn,spin=0,spinTo=0,fin=0,rubbing=false,hint=0,touched=false,wob=[0,0];
function place(o){const f=frame(o);o.f=f;o.to=pose(o,f.x,f.y,HD)}
function take(o){if(mode!='room'||o.done&&!o.s.k)return;held=o;mode='rise';o.live=false;o.me.receiveShadow=false;o.t=performance.now();o.p0=o.me.position.clone();o.q0=o.me.quaternion.clone();o.s0=o.me.scale.x;place(o);const u=o.me.userData.u;u.uMask.value=mt;mx.fillStyle='#000';mx.fillRect(0,0,128,128);mt.needsUpdate=true;cells=new Uint8Array(110);cn=0;fin=0;spin=spinTo=0;touched=false;hint=0;
  if(!o.back&&!o.s.joke){o.back=back(o.s);u.uBack.value=o.back;u.uHas.value=1}
  bgB.set(o.s.bg);washTo=1;document.body.classList.toggle('dark',!!o.s.lite);document.body.classList.remove('ready','smooth','turned');document.body.classList.add('held');$('#q').textContent=o.s.q;$('#h').textContent=o.s.joke?'':'Smooth it out';$('#next').textContent=o.s.joke?'Throw it back':'Next';$('#say2').textContent=''}
function rub(cx,cy){const o=held;if(!o||mode!='hand')return;V2.set(cx/W*2-1,1-cy/H*2);ray.setFromCamera(V2,cam);cam.matrixWorld.extractBasis(ri,up,fo);const p=new T.Plane().setFromNormalAndCoplanarPoint(fo,o.to),q=new T.Vector3;if(!ray.ray.intersectPlane(p,q))return;q.sub(o.to);const u=q.dot(ri)/o.f.w+.5,v=q.dot(up)/o.f.h+.5;o.me.userData.u.uHot.value.set(u,v,o.s.k=='jaw'?1:0);
  if(u<-.1||u>1.1||v<-.1||v>1.1)return;const rx=.17*Math.max(1,1/o.s.asp)*128*.9,r=nar?.15:.14;mx.save();mx.translate(u*128,(1-v)*128);mx.scale(o.s.asp>1?1/o.s.asp:1,o.s.asp>1?1:o.s.asp);const g=mx.createRadialGradient(0,0,0,0,0,r*170);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(.55,'rgba(255,255,255,.4)');g.addColorStop(1,'rgba(255,255,255,0)');mx.fillStyle=g;mx.beginPath();mx.arc(0,0,r*170,0,7);mx.fill();mx.restore();mt.needsUpdate=true;
  for(let i=0;i<10;i++)for(let j=0;j<11;j++){const k=j*10+i;if(!cells[k]&&Math.hypot((u-(i+.5)/10)*Math.max(1,o.s.asp),(v-(j+.5)/11)*Math.max(1,1/o.s.asp))<r*.95){cells[k]=1;cn++}}
  o.me.userData.u.uCol.value=Math.max(o.me.userData.u.uCol.value,cn/110*.8);if(cn>72&&!fin)smooth()}
function smooth(){if(fin)return;fin=performance.now();$('#h').textContent='';document.body.classList.add('smooth');try{navigator.vibrate&&navigator.vibrate(30)}catch{}const o=held;o.done=true;if(!o.s.joke)keep(o);setTimeout(()=>{if(held==o&&mode=='hand')turn(1)},1500)}
function turn(v){if(!held||held.s.joke||!fin)return;spinTo=v;document.body.classList.toggle('turned',!!v);$('#say2').textContent=v?[held.s.t,held.s.w,'We do: '+held.s.do,'We don’t: '+held.s.no].join('. '):''}
function drop(){const o=held;if(!o)return;mode='leave';o.t=performance.now();o.p0=o.me.position.clone();o.q0=o.me.quaternion.clone();o.s0=o.me.scale.x;washTo=0;document.body.classList.remove('held','dark','smooth','turned');}
const slots=$$('#row b');let kept=0;function keep(o){const n=slots[o.slot??=kept++];n.style.backgroundImage=`url(art/${o.s.k}.webp)`;n.classList.add('on');const c=$('#c'+o.s.c);if(c)c.checked=true;msg()}
/* the back of the photo */
function back(s){const c=document.createElement('canvas'),x=c.getContext('2d'),w=s.asp>1?1240:1000,h=Math.round(w/s.asp);c.width=w;c.height=h;x.fillStyle='#fff';x.fillRect(0,0,w,h);const F=(z,b)=>x.font=`${b} ${z}px "Anek Latin",sans-serif`,P=w*.075;let y=P*1.05;const wr=(t,z,b,col,lh,mw=w-2*P,X=P)=>{F(z,b);x.fillStyle=col;let l='';for(const k of t.split(' ')){if(x.measureText(l+k).width>mw&&l){x.fillText(l,X,y+z*.8);y+=z*lh;l=''}l+=k+' '}x.fillText(l,X,y+z*.8);y+=z*lh};
  try{x.letterSpacing='-3px'}catch{}const big=s.asp>1?150:168;wr(s.t,big,600,'#111',.98);y+=big*.22;try{x.letterSpacing='0px'}catch{}wr(s.w,s.asp>1?66:74,500,'#111',1.13);y=Math.max(y+30,h-P-(s.asp>1?270:350));
  const row=(ok,t)=>{const r=30,Y=y+34;x.fillStyle=ok?'#0a7440':'#d23b2a';x.beginPath();x.arc(P+r,Y,r,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=7;x.lineCap='round';x.lineJoin='round';x.beginPath();if(ok){x.moveTo(P+r-13,Y+1);x.lineTo(P+r-3,Y+11);x.lineTo(P+r+14,Y-10)}else{x.moveTo(P+r-10,Y-10);x.lineTo(P+r+10,Y+10);x.moveTo(P+r+10,Y-10);x.lineTo(P+r-10,Y+10)}x.stroke();const y0=y;wr(t,s.asp>1?62:60,500,'#111',1.08,w-2*P-90,P+88);y=Math.max(y,y0+72)+24};row(1,s.do);row(0,s.no);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
/* ---------- the ending: every photo, kept ---------- */
const wall=[];let wt=0;function finale(){mode='end';wt=performance.now();document.body.classList.remove('ready','held');document.body.classList.add('end');bgB.set('#ffffff');
  if(!wall.length)window.KEEP.forEach((k,i)=>{const me=mk({asp:k.asp,seed:i*.31%1,map:tex(`art/${k.k}.webp`)});const u=me.userData.u;u.uT.value=1;u.uS.value=.9;u.uCol.value=1;me.castShadow=false;sc.add(me);wall.push({me,k,i})});wall.forEach(o=>o.me.visible=true);balls.forEach(o=>{o.live=false;o.me.visible=false});tip.visible=xf.visible=xsh.visible=false}
function endFrame(t){const u=(t-wt)/1000,d=7,vh=2*d*Math.tan(cam.fov*Math.PI/360),vw=vh*cam.aspect,P=window.KEEP.map(k=>nar?k.m:k.d);wall.forEach((o,i)=>{const e=out(cl((u-.15*i)/1.1)),[x,y,s,r]=P[i],dr=Math.sin(t/2300+i*1.7)*.012;const sp=(1-e);o.me.position.copy(pose(null,(x+(x>=0?1:-1)*sp*1.3)*vw,(y+dr-sp*.5)*vh,d-i*.05));o.me.quaternion.copy(cam.quaternion).multiply(dq.setFromAxisAngle(ax.set(0,0,1),r+sp*2.2));o.me.scale.setScalar(s*Math.min(vw,vh*(nar?1:.95)));o.me.userData.u.uT.value=.25+.75*e})}
/* ---------- loop ---------- */
const veil=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,fog:false}));sc.add(veil);veil.renderOrder=0;
let last=0;const qc=new T.Quaternion,qs=new T.Quaternion,Y=new T.Vector3(0,1,0),X=new T.Vector3(1,0,0);
function tick(t){requestAnimationFrame(tick);const dt=Math.min(.034,(t-last)/1000||.016);last=t;if(document.hidden)return;if(!t0)t0=t;if(mode!='end'){if(tip.children[0].rotation.x<1.6||mode=='spill')spill(t);physics(dt)}
  wash+=(washTo-wash)*Math.min(1,dt*6);bgA.lerp(bgB,Math.min(1,dt*9));veil.material.color.copy(bgA);veil.material.opacity=mode=='end'?1:wash;{const d=HD+2.2,vh=2*d*Math.tan(cam.fov*Math.PI/360);veil.position.copy(pose(null,0,0,mode=='end'?9:d));veil.quaternion.copy(cam.quaternion);veil.scale.set(vh*cam.aspect*1.5,vh*1.5,1)}veil.visible=veil.material.opacity>.004;
  if(held){const o=held,u=o.me.userData.u;qc.copy(cam.quaternion);spin+=(spinTo-spin)*Math.min(1,dt*5.5);qs.setFromAxisAngle(Y,spin*Math.PI+wob[0]*.16+Math.sin(t/1500)*.02);qc.multiply(qs).multiply(qs.setFromAxisAngle(X,-wob[1]*.12));
    if(mode=='rise'){const k=cl((t-o.t)/1150),e=ease(k);o.me.position.lerpVectors(o.p0,o.to,e).addScaledVector(up,Math.sin(e*Math.PI)*.6);o.me.quaternion.slerpQuaternions(o.q0,qc,ease(cl(k*1.2)));o.me.scale.setScalar(o.s0+(o.f.s-o.s0)*e);u.uT.value=ease(cl((k-.28)/.72));if(k>=1)mode='hand'}
    else if(mode=='hand'){o.me.position.copy(o.to);o.me.quaternion.copy(qc);o.me.scale.setScalar(o.f.s*(1+.02*Math.sin(spin*Math.PI)));if(fin){const f=cl((t-fin)/650);u.uS.value=out(f);u.uCol.value=Math.max(u.uCol.value,f)}else if(!touched){hint+=dt;if(hint>.7&&!o.s.joke){const a=(hint-.7)*2.1,k=a%6.28;const x=W*(nar?.5:.7)+Math.sin(a)*Math.min(W*.27,190),y=H*.52+Math.sin(a*.5)*H*.08;ring(x,y,1);if(a<6.3)rub(x,y)}}}
    else if(mode=='leave'){const j=o.s.joke||!o.done,k=cl((t-o.t)/(j?900:620)),e=j?ease(k):k*k;if(j){const m=mouth();o.me.position.lerpVectors(o.p0,m,e).addScaledVector(up,Math.sin(e*Math.PI)*1.3);o.me.scale.setScalar(o.s0+(rad*2.2-o.s0)*e);u.uT.value=1-ease(cl(k*1.6));u.uS.value*=.9;o.me.rotateX(dt*9)}else{const d=HD,vh=2*d*Math.tan(cam.fov*Math.PI/360),vw=vh*cam.aspect,b=slots[o.slot].getBoundingClientRect();o.me.position.lerpVectors(o.p0,pose(null,((b.left+b.width/2)/W-.5)*vw,(.5-(b.top+b.height/2)/H)*vh,d),e);o.me.quaternion.slerpQuaternions(o.q0,cam.quaternion,cl(k*1.5));o.me.scale.setScalar(o.s0*(1-e*.93))}
      if(k>=1){if(j&&!o.s.joke){o.live=true;o.me.receiveShadow=true;o.p.copy(mouth());o.v.set(nar?.6:-1.4,1.5,4.2);u.uT.value=0;u.uCol.value=0}else{o.me.visible=false;o.done=true;slots[o.slot]?.classList.add('in')}u.uMask.value=dummy;u.uHot.value.z=0;held=null;mode='room';if(kept==S.filter(s=>!s.joke).length)finale();else document.body.classList.add('ready')}}
    if(o.s.k=='jaw'&&!rubbing&&touched)u.uHot.value.z*=.92;else if(!touched&&mode=='hand'&&o.s.k!='jaw')u.uHot.value.z=0}
  if(mode=='end')endFrame(t);floor.visible=mode!='end';
  if(mode=='room'&&!calm){const b=balls[0];balls.forEach((o,i)=>{if(o.live&&!o.s.joke){const k=Math.max(0,Math.sin(t/420-i*.9));if(k>.992&&o.p.y<o.r&&Math.random()<.3){o.v.y=2.1;o.v.x+=(Math.random()-.5)*.5}}})}
  R.render(sc,cam)}
/* ---------- fingers ---------- */
const rg=$('#ring'),hp=$('#hp');function ring(x,y,on){const j=held&&held.s.k=='jaw';rg.style.transform=hp.style.transform=`translate(${x}px,${y}px)`;rg.classList.toggle('on',!!on&&!j);hp.classList.toggle('on',!!on&&!!j)}
function pick(x,y){let best=null,bd=1e9;for(const o of balls){if(!o.live)continue;V.copy(o.p).project(cam);const X_=(V.x+1)/2*W,Y_=(1-V.y)/2*H,d=Math.hypot(X_-x,Y_-y);V.copy(o.p).add(ri.setFromMatrixColumn(cam.matrixWorld,0).multiplyScalar(o.r)).project(cam);const r=Math.max(26,Math.abs((V.x+1)/2*W-X_)*1.15);if(d<r&&d<bd){bd=d;best=o}}return best}
function onX(x,y){const a=xf.position.clone().project(cam),b=xf.localToWorld(V.set(0,1,0)).project(cam),xa=(a.x+1)/2*W,ya=(1-a.y)/2*H,yb=(1-b.y)/2*H;return y<ya+10&&y>yb&&Math.abs(x-xa)<(ya-yb)*.24}
let dn=null;cvs.addEventListener('pointerdown',e=>{const x=e.clientX,y=e.clientY;dn=[x,y];try{cvs.setPointerCapture(e.pointerId)}catch{}if(mode=='room'||mode=='spill'){if(mode=='spill'&&performance.now()-t0<2300)return;mode='room';const o=pick(x,y)||(onX(x,y)&&balls.find(b=>b.s.k=='jaw'&&b.live));if(o)take(o)}else if(mode=='hand'&&!fin){touched=true;rubbing=true;ring(x,y,1);rub(x,y)}});
cvs.addEventListener('pointermove',e=>{const x=e.clientX,y=e.clientY;wob=[(x/W-.5),(y/H-.5)];if(rubbing&&mode=='hand'){const n=Math.max(1,Math.ceil(Math.hypot(x-dn[0],y-dn[1])/22));for(let i=1;i<=n;i++)rub(dn[0]+(x-dn[0])*i/n,dn[1]+(y-dn[1])*i/n);dn=[x,y];ring(x,y,!fin)}else if(mode=='room')cvs.style.cursor=pick(x,y)||onX(x,y)?'pointer':'default'});
const upf=e=>{if(mode=='hand'&&fin&&dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<12&&performance.now()-fin>900)turn(spinTo?0:1);rubbing=false;ring(0,0,0)};cvs.addEventListener('pointerup',upf);cvs.addEventListener('pointercancel',()=>{rubbing=false;ring(0,0,0)});
$('#next').onclick=drop;$('#wantit').onclick=()=>{$('#book').showModal()};
$('#key').onclick=()=>{if(mode=='room'){const o=balls.find(b=>b.live&&!b.s.joke);if(o)take(o)}else if(mode=='hand'&&!fin)smooth()};
$('#again').onclick=()=>location.reload();
window.__m={back,balls,take,smooth,drop,finale,turn,get mode(){return mode},get held(){return held}};
const fonts=document.fonts?Promise.all(['600 60px "Anek Latin"','400 60px "Anek Latin"','500 60px "Anek Latin"'].map(f=>document.fonts.load(f,'Aa'))).catch(()=>{}):0;Promise.race([fonts,new Promise(r=>setTimeout(r,1500))]).then(()=>requestAnimationFrame(tick));
}
/* ---------- booking ---------- */
function msg(){const l=$$('#cc input:checked').map(e=>e.nextElementSibling.textContent),n=$('#who').value.trim(),p=$('#ph').value.trim(),t='Hi Migakki, I would like a consultation'+(l.length?' about: '+l.join(', '):'')+'.'+(n?`\nName: ${n}`:'')+(p?`\nPhone: ${p}`:'');$('#mail').href='mailto:support@migakki.in?subject='+encodeURIComponent('Consultation request')+'&body='+encodeURIComponent(t);return t}
$('#f').addEventListener('input',msg);$('#f').addEventListener('submit',e=>{e.preventDefault();location.href=$('#mail').href});msg();
$$('[data-d]').forEach(b=>b.addEventListener('click',()=>$('#'+b.dataset.d).showModal()));$$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target==d||e.target.closest('.x'))d.close()})});
