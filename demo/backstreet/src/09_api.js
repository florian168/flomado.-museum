 // ======================= Backen, Shader, Zeichnen, Schnittstelle =======================
 const bakeL=list=>{const groups=new Map(),out=[];for(const q of list){if(q.tex&&!q.tex.__k)q.tex.__k=++TKN;const k=[...q.c].map(v=>v.toFixed(3)).join()+"|"+(q.tex?q.tex.__k:0)+"|"+(q.unlit?1:0)+(q.tr?1:0)+(q.ext?1:0)+"|"+(q.a??1);(groups.get(k)||groups.set(k,[]).get(k)).push(q)}
  for(const L of groups.values()){let Pp=[],Nn=[],Uu=[],Ii=[];const f0=L[0],flush=()=>{if(Ii.length){const g=mk(Pp,Nn,Uu,Ii);delete g.raw;out.push({g,m:I4b,nm:new Float32Array([1,0,0,0,1,0,0,0,1]),c:f0.c,tex:f0.tex,unlit:f0.unlit,tr:f0.tr,ext:f0.ext,a:f0.a})}Pp=[];Nn=[];Uu=[];Ii=[]};
   for(const q of L){const r=q.g.raw,m=q.m,nm=nmat(m),vc=r.P.length/3;if(Pp.length/3+vc>65000)flush();const b0=Pp.length/3;
    for(let i=0;i<vc;i++){const x=r.P[i*3],y=r.P[i*3+1],z=r.P[i*3+2];Pp.push(m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]);const a=r.N[i*3],bb=r.N[i*3+1],c=r.N[i*3+2];
     let nx=nm[0]*a+nm[3]*bb+nm[6]*c,ny=nm[1]*a+nm[4]*bb+nm[7]*c,nz=nm[2]*a+nm[5]*bb+nm[8]*c;const l=Math.hypot(nx,ny,nz)||1;Nn.push(nx/l,ny/l,nz/l);Uu.push(r.Uv[i*2],r.Uv[i*2+1])}
    for(const ix of r.I)Ii.push(ix+b0)}flush()}return out};
 const RL=[...BLD.filter(b=>!b.virt)];for(const b of BLD){if(!b.virt)CARBOX.push([b.x0-.3,b.x1+.3,b.z0-.3,b.z1+.3]);b.D=bakeL(b.L);b.L=null;b.lt.slice(0,10).forEach((l,i)=>b.LT.set(l,i*4));b.cx=(b.x0+b.x1)/2;b.cz=(b.z0+b.z1)/2}
 const FS4=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec3 uC,uEye,uFog;uniform vec4 uL[16];uniform sampler2D uT;uniform float uTex,uUnlit,uA,uExt;uniform vec2 uFR;varying vec3 vN,vW;varying vec2 vU;uniform vec3 uHP[2],uHD,uHK;
vec3 hlL(vec3 N){vec3 a=vec3(0.);if(uHK.z>0.)for(int i=0;i<2;i++){vec3 q=vW-uHP[i];float dist=length(q)+1e-3;float k=smoothstep(uHK.x,uHK.y,dot(q/dist,uHD))*uHK.z/(1.+.022*dist*dist);a+=vec3(1.,.93,.8)*k*(max(dot(N,-q/dist),0.)*.85+.15);}return min(a,vec3(.85));}
void main(){vec4 t=uTex>.5?texture2D(uT,vU):vec4(1.);vec3 b=uC*t.rgb,N=normalize(vN),col;
 if(uUnlit>.5)col=b;else{vec3 A0=(uExt>.5?vec3(.11,.12,.17):vec3(.2,.15,.12))*(.75+.25*(N.y*.5+.5));float L=0.;
  if(uExt>.5){for(int i=10;i<16;i++){vec3 d=uL[i].xyz-vW;float dd=dot(d,d);L+=uL[i].w*(max(dot(N,d)*inversesqrt(dd),0.)*.85+.15)/(1.+dd*.28);}}
  else{for(int i=0;i<10;i++){vec3 d=uL[i].xyz-vW;float dd=dot(d,d);L+=uL[i].w*(max(dot(N,d)*inversesqrt(dd),0.)*.85+.15)/(1.+dd*.28);}}col=b*(A0+vec3(1.,.8,.58)*L+hlL(N));}
 float f=smoothstep(uFR.x,uFR.y,length(vW-uEye));gl_FragColor=vec4(mix(col,uFog,f),uA*t.a);}`;
 let p4=null;const U4={};
 const prep=()=>{p4=gl.createProgram();gl.attachShader(p4,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p4,sh(gl.FRAGMENT_SHADER,FS4));gl.bindAttribLocation(p4,A.p,"p");gl.bindAttribLocation(p4,A.n,"n");gl.bindAttribLocation(p4,A.u,"u");gl.linkProgram(p4);
  if(!gl.getProgramParameter(p4,gl.LINK_STATUS)){console.error("back shader",gl.getProgramInfoLog(p4));p4=false;return}
  for(const k of["uM","uVP","uN","uC","uEye","uFog","uT","uTex","uUnlit","uA","uExt","uFR","uL","uHP","uHD","uHK"])U4[k]=gl.getUniformLocation(p4,k);gl.useProgram(p4);gl.uniform1i(U4.uT,0);gl.uniform3fv(U4.uFog,[.07,.08,.11]);gl.uniform2fv(U4.uFR,[35,150])};
 const draw1=(q,m)=>{gl.uniformMatrix4fv(U4.uM,false,m);gl.uniformMatrix3fv(U4.uN,false,m===q.m&&q.nm?q.nm:nmat(m));gl.uniform3fv(U4.uC,q.c);gl.uniform1f(U4.uTex,q.tex?1:0);if(q.tex)gl.bindTexture(gl.TEXTURE_2D,q.tex);
  gl.uniform1f(U4.uUnlit,q.unlit?1:0);gl.uniform1f(U4.uA,q.a??1);gl.uniform1f(U4.uExt,q.ext?1:0);const g=q.g;
  gl.bindBuffer(gl.ARRAY_BUFFER,g.p);gl.vertexAttribPointer(A.p,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,g.n);gl.vertexAttribPointer(A.n,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,g.u);gl.vertexAttribPointer(A.u,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ib);gl.drawElements(gl.TRIANGLES,g.c,gl.UNSIGNED_SHORT,0)};
 const glassM={g:G.box,c:[.7,.82,.88],unlit:1,tr:1,a:.16};
 const B0=B;const doorDyn=(b,out)=>{for(const d of b.doors){const B=d.ax==="x"?(u0,u1,y0,y1,n0,n1)=>B0(n0,n1,y0,y1,u0,u1):B0;const w=(d.x1-d.x0)/2,k=sm(0,1,d.k),off=k*w*.92;for(const s of[-1,1]){const xa=s<0?d.x0-off:d.x0+w+off,xb=xa+w;const yt=d.yt||d.y1;out.push([glassM,B(xa+.03,xb-.03,.06,yt-.06,d.fc-.012,d.fc+.012)]);
   const fr={g:G.box,c:d.frameC,ext:1};out.push([fr,B(xa,xb,0,.07,d.fc-.03,d.fc+.03)]);out.push([fr,B(xa,xb,yt-.07,yt-.002,d.fc-.03,d.fc+.03)]);out.push([fr,B(xa,xa+.05,.002,yt-.002,d.fc-.03,d.fc+.03)]);out.push([fr,B(xb-.05,xb,.002,yt-.002,d.fc-.03,d.fc+.03)])}}};
 const doorStep=dt=>{for(const b of BLD)for(const d of b.doors){const X=d.ax==="x",pu=X?P.z:P.x,pn=X?P.x:P.z,cx=(d.x0+d.x1)/2,want=Math.abs(pu-cx)<(d.x1-d.x0)/2+1.2&&Math.abs(pn-d.fc)<2.6&&P.y<2.5?1:0;d.k+=(want-d.k)*Math.min(1,dt*(want?5:3));const open=d.k>.5,i0=X?2:0;d.col[i0]=open?1e4:d.x0;d.col[i0+1]=open?1e4:d.x1}};
 // --- Ambiente pro Haus ---
 const AMB={st:null,el:{},g:{},mur:null,murG:null,want:{}};
 const ambMix={cafe:{mur:.08,mus:["demo_audio/leaves_turn_brown.mp3",.22]},jazz:{mur:.07,mus:["audio/jazz3.mp3",.3]},rec:{mur:.025},cars:{mur:.02},arcade:{mur:.04},barber:{mur:.035}};
 const ambStep=()=>{if(!actx||!AOUT)return;const where=api.amb(P.x,P.z,P.y);if(!AMB.murG){AMB.murG=actx.createGain();AMB.murG.gain.value=0;AMB.murG.connect(AOUT);
   fetch("audio/indoor.mp3").then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>actx.decodeAudioData(b,ok,no))).then(buf=>{const n=actx.createBufferSource();n.buffer=buf;n.loop=true;n.connect(AMB.murG);n.start()}).catch(()=>{})}
  const mx=where?ambMix[where]:null,t=actx.currentTime;AMB.murG.gain.setTargetAtTime(mx?mx.mur:0,t,.6);
  for(const k in ambMix){const m=ambMix[k].mus;if(!m)continue;const on=where===k;let e=AMB.el[k];if(on&&!e){e=AMB.el[k]=new Audio(m[0]);e.loop=true;e.setAttribute("playsinline","");const g=AMB.g[k]=actx.createGain();g.gain.value=0;try{actx.createMediaElementSource(e).connect(g)}catch(_){}g.connect(AOUT)}
   if(!e)continue;const duck=k==="jazz"&&api.duck()?.08:1;AMB.g[k].gain.setTargetAtTime(on?m[1]*duck:0,t,on?.7:.9);if(on&&e.paused&&musicOn){const p=e.play();p&&p.catch&&p.catch(()=>{})}if(!on&&!e.paused&&AMB.g[k].gain.value<.005)e.pause()}};
 let EXTB=new Float32Array(24);
 const api={
  inAny:(x,z)=>RL.some(b=>inB(b,x,z)),
  amb:(x,z,y)=>{for(const b of RL)if(inB(b,x,z)&&y<b.H)return b.amb||"cafe";return false},
  camMD:(x,z)=>{for(const b of RL)if(inB(b,x,z))return b.camMD||3.4;return 0},
  litAt:(x,z,y)=>{for(const b of RL)if(inB(b,x,z,-.1)&&y<b.H)return b.LT;return null},
  floor:(x,z,y)=>{for(const b of RL)if(inB(b,x,z,-.05)&&y>b.H-.3)return b.RH;return null},
  ceil:(x,z,y)=>{for(const b of RL)if(inB(b,x,z))return y<b.H-.3?b.H-.15:48;return null},
  camCeil:q=>RL.some(b=>inB(b,q[0],q[2])&&inB(b,P.x,P.z)&&P.y<b.H&&q[1]>b.H-.25),
  busy:()=>MODS.some(m=>m.busy&&m.busy()),
  busyStep:dt=>{$("prompt").hidden=true;for(const m of MODS)if(m.busy&&m.busy()){m.step&&m.step(dt);break}if(TOUCH)$("flyBtn").hidden=true;$("eBtn").hidden=!(TOUCH&&MODS.some(m=>m.busy&&m.busy()&&m.eBtn&&m.eBtn()));
   if(!SEAT.busy()){const fl=floorAt(P.x,P.z,P.y);P.y=fl}ambSet(api.amb(P.x,P.z,P.y)||false)},
  cam:()=>{for(const m of MODS)if(m.cam){const c=m.cam();if(c)return c}return null},
  ui:()=>MODS.some(m=>m.ui&&m.ui()),
  hair:(D,hd,ins)=>{try{HAIR.draw(D,hd,ins)}catch(e){}},
  duck:()=>MODS.some(m=>m.duck&&m.duck()),
  sitK:()=>Math.max(0,...MODS.map(m=>m.sitK?m.sitK():0)),drop:()=>Math.max(0,...MODS.map(m=>m.drop?m.drop():0)),reach:()=>Math.max(0,...MODS.map(m=>m.reach?m.reach():0)),
  drinkArm:()=>Math.max(0,...MODS.map(m=>m.arm?m.arm():0)),
  speed:()=>MODS.reduce((k,m)=>k*(m.speed?m.speed():1),1),
  setHand:f=>{const h=f?[f[12]-.36*f[4],f[13]-.36*f[5],f[14]-.36*f[6]]:null;for(const m of MODS)m.setHand&&m.setHand(h)},
  cand:null,
  near:()=>{api.cand=null;if(driving||P.y>2.5)return;let best=1e9;for(const it of INTER){if(it.ok&&!it.ok())continue;const d=Math.hypot(P.x-it.x,P.z-it.z);if(d<it.r&&d<best){best=d;api.cand=it}}if(api.cand)near=-9},
  label:()=>api.cand?(typeof api.cand.label==="function"?api.cand.label():api.cand.label):"",
  btn:()=>api.cand?(typeof api.cand.btn==="function"?api.cand.btn():api.cand.btn)||"Use":"Use",
  key:()=>{for(const m of MODS)if(m.key&&m.key())return true;if(near===-9&&api.cand&&!driving){api.cand.act();return true}return false},
  step:dt=>{document.body.classList.toggle("bkUI",api.ui());doorStep(dt);for(const f of STEPS)f(dt);try{ambStep()}catch(e){}},
  npc:(D,t)=>{for(const f of NPCS){try{f(D,t)}catch(e){oops(e)}}},
  draw(vpm,eye,t){window.__bkVPM=vpm;if(p4===null)prep();if(!p4)return;
   /* Außenlichter: die 6 nächsten Laternen/Fassadenlampen um die Kamera *//* Außenlichter je Haus fest (nicht nach Kamera sortiert → kein Flackern beim Drehen) */if(!api.extDone){api.extDone=1;const c=STREETL.map(l=>[l.x,3.92,l.z,1.9]).concat(EXTL);for(const b of BLD){const dd=l=>{const dx=Math.max(b.x0-l[0],0,l[0]-b.x1),dz=Math.max(b.z0-l[2],0,l[2]-b.z1);return Math.hypot(dx,dz)-l[3]*.6};const s=c.slice().sort((p,q)=>dd(p)-dd(q));b.EXT=new Float32Array(24);for(let i=0;i<6;i++)b.EXT.set(s[i]||[0,-99,0,0],i*4);b.LT.set(b.EXT,40)}}
   gl.useProgram(p4);gl.uniformMatrix4fv(U4.uVP,false,vpm);gl.uniform3fv(U4.uEye,eye);if(window.__HL){gl.uniform3fv(U4.uHP,__HL[0]);gl.uniform3fv(U4.uHD,__HL[1]);gl.uniform3fv(U4.uHK,__HL[2])}
   const vis=BLD.filter(b=>Math.hypot(eye[0]-b.cx,eye[2]-b.cz)<160),dyn=new Map();for(const b of vis){const out=[];doorDyn(b,out);if(b.dyn)b.dyn(out,t,eye);dyn.set(b,out)}
   for(const f of DYNS){const out=[];f(out,t,eye);if(out.length){const b0=vis[0];if(b0)for(const q of out){const p=[q[1][12],q[1][14]],bb=BLD.find(b=>inB(b,p[0],p[1],-.5))||b0;(dyn.get(bb)||dyn.set(bb,[]).get(bb)).push(q)}}}
   gl.disable(gl.BLEND);for(const b of vis){gl.uniform4fv(U4.uL,b.LT);for(const q of b.D)if(!q.tr)draw1(q,q.m);for(const[q,m]of dyn.get(b)||[])if(!q.tr)draw1(q,m);if(b.big)b.big(draw1,eye,false)}
   gl.enable(gl.BLEND);gl.depthMask(false);for(const b of vis){gl.uniform4fv(U4.uL,b.LT);for(const q of b.D)if(q.tr)draw1(q,q.m);for(const[q,m]of dyn.get(b)||[])if(q.tr)draw1(q,m);if(b.big)b.big(draw1,eye,true)}
   gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(pr)}};
 window.__back=api;return api})();
