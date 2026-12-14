 // ======================= An der linken Seitenstraße (x 45,5…54,5): Bob's Gaming (Arcade) + the fresh cut (Friseur) =======================
 /* eigene Pfeil-Embleme (SVG-Winkel) statt Textpfeilen */
 const ARW=(()=>{const sv=r=>`<svg viewBox="0 0 24 24" width="26" height="26"><path d="M9 4.5 16.5 12 9 19.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${r} 12 12)"/></svg>`;return{right:sv(0),down:sv(90),left:sv(180),up:sv(270)}})();
 // ---------- Frisuren & Bärte: werden auf den Kopf der eigenen Figur gezeichnet (nur lokal) ----------
 const HAIR=(()=>{const D2R=Math.PI/180;
  /* Haarkappe: Kugelsegment um den Kopf (Radien .2/.21/.2), Haaransatz vorn a°, seitlich b°, hinten c° (vom Scheitel gemessen) */
  const capG=(R,a,b,c)=>{const S=32,T=12,P=[],N=[],U=[],I=[];const th=f=>{const k=Math.cos(f);return(k>0?b+(a-b)*Math.pow(k,1.3):b+(c-b)*Math.pow(-k,1.3))*D2R};
   for(let i=0;i<=T;i++)for(let j=0;j<=S;j++){const f=j/S*Math.PI*2,t=th(f)*i/T,x=Math.sin(t)*Math.sin(f),y=Math.cos(t),z=Math.sin(t)*Math.cos(f);P.push(x*.2*R,y*.21*R,z*.2*R);N.push(x,y,z);U.push(0,0)}
   for(let i=0;i<T;i++)for(let j=0;j<S;j++){const a0=i*(S+1)+j,a1=a0+1,b0=a0+S+1,b1=b0+1;I.push(a0,b0,a1,a1,b0,b1)}return mk(P,N,U,I)};
  /* Bartfläche: Segment vorn unten (t0…t1 vom Scheitel, ±fm zur Seite) */
  const patchG=(R,t0,t1,fm)=>{const S=24,T=8,P=[],N=[],U=[],I=[];for(let i=0;i<=T;i++)for(let j=0;j<=S;j++){const f=(-fm+2*fm*j/S)*D2R,t=(t0+(t1-t0)*i/T)*D2R,x=Math.sin(t)*Math.sin(f),y=Math.cos(t),z=Math.sin(t)*Math.cos(f);P.push(x*.2*R,y*.21*R,z*.2*R);N.push(x,y,z);U.push(0,0)}
   for(let i=0;i<T;i++)for(let j=0;j<S;j++){const a0=i*(S+1)+j,a1=a0+1,b0=a0+S+1,b1=b0+1;I.push(a0,b0,a1,a1,b0,b1)}return mk(P,N,U,I)};
  const E=(x,y,z,sx,sy,sz,rx=0,rz=0)=>C(M.t(x,y,z),M.rx(rx),M.rz(rz),M.s(sx,sy,sz));const I0=M.t(0,0,0);let G2=null;
  const geo=()=>G2||(G2={crew:capG(1.05,55,96,112),part:capG(1.09,52,96,116),quiff:capG(1.06,58,96,112),afro:capG(1.55,42,96,118),afroIn:capG(1.08,45,96,114),mullet:capG(1.07,56,95,105),
   bob:capG(1.13,48,122,126),long:capG(1.1,48,112,120),tight:capG(1.05,52,100,118),perm:capG(1.3,46,112,124),stub:patchG(1.03,98,158,92),full:patchG(1.1,94,166,100)});
  /* Teile: [Geometrie, Matrix (Kopf-lokal), Volumen? (unter Mütze/Hut weglassen)] */
  const STY={
   m1:{n:"crew cut",sex:"m",p:g=>[[g.crew,I0]]},
   m2:{n:"side part",sex:"m",p:g=>[[g.part,I0],[G.sph,E(.05,.175,.08,.34,.1,.26,-.2,-.25),1]]},
   m3:{n:"quiff",sex:"m",p:g=>[[g.quiff,I0],[G.sph,E(0,.2,.1,.3,.17,.28,-.45),1],[G.sph,E(0,.22,-.02,.34,.12,.3),1]]},
   m4:{n:"afro",sex:"m",p:g=>[[g.afroIn,I0],[g.afro,E(0,.03,-.02,1,1,1),1]]},
   m5:{n:"mullet",sex:"m",p:g=>[[g.mullet,I0],[G.sph,E(0,-.11,-.16,.34,.34,.15,.25),0],[G.sph,E(0,-.22,-.15,.26,.2,.1,.2),0]]},
   w1:{n:"bob",sex:"w",p:g=>[[g.bob,I0],[G.sph,E(0,.12,.15,.38,.12,.12,-.3),0]]},
   w2:{n:"long",sex:"w",p:g=>[[g.long,I0],[G.sph,E(0,-.2,-.13,.42,.7,.16,.12),0],[G.sph,E(.18,-.14,-.02,.1,.48,.14),0],[G.sph,E(-.18,-.14,-.02,.1,.48,.14),0]]},
   w3:{n:"ponytail",sex:"w",p:g=>[[g.tight,I0],[G.cyl16,E(0,.06,-.215,.07,.05,.07,1.2),0],[G.sph,E(0,-.02,-.27,.13,.2,.13,.35),0],[G.sph,E(0,-.17,-.29,.11,.24,.11,.1),0],[G.sph,E(0,-.33,-.27,.07,.2,.07,-.15),0]]},
   w4:{n:"top bun",sex:"w",p:g=>[[g.tight,I0],[G.sph,E(0,.25,-.06,.21,.17,.21),1],[G.cyl16,E(0,.17,-.05,.1,.04,.1),1]]},
   w5:{n:"80s perm",sex:"w",p:g=>{const r=R(77),out=[[g.perm,I0]];for(let k=0;k<22;k++){const f=r()*Math.PI*2,t=(.15+r()*.75)*Math.PI*.62;if(Math.cos(f)>.55&&t>.6)continue;const x=Math.sin(t)*Math.sin(f)*.27,y=Math.cos(t)*.28,z=Math.sin(t)*Math.cos(f)*.27,s=.1+r()*.05;out.push([G.sph8,E(x,y,z,s,s,s),1])}return out}}};
  const BRD={b1:{n:"stubble",p:g=>[[g.stub,I0,0,1]]},b2:{n:"full beard",p:g=>[[g.full,I0],[G.sph,E(0,-.2,.08,.22,.17,.2)],[G.sph,E(0,-.075,.19,.17,.05,.07)]]},b3:{n:"moustache",p:()=>[[G.sph,E(-.045,-.07,.195,.1,.045,.06,0,.25)],[G.sph,E(.045,-.07,.195,.1,.045,.06,0,-.25)]]}};
  const COLS=[["black","#1d1813"],["brown","#4f3020"],["blonde","#d6ae66"],["red","#a9461f"],["grey","#9c9b98"]];
  let LOOK={h:"",b:"",c:0};try{const j=JSON.parse(localStorage.getItem("flomado_look")||"{}");if(j&&typeof j==="object")LOOK={h:STY[j.h]?j.h:"",b:BRD[j.b]?j.b:"",c:COLS[j.c]?j.c:0}}catch(e){}
  let PV=null;/* Vorschau beim Friseur */
  const draw=(D,hd,ins)=>{const L=PV||LOOK;if(!hd||!L.h&&!L.b)return;const g=geo(),c=hex(COLS[L.c][1]),cov=CAP.st===2||HAT.on,ex=ins?{in:1}:{};
   const put=list=>{for(const[gg,m,v,st]of list){if(v&&cov)continue;D.push({g:gg,m:C(hd,m),c:st?c.map(q=>q*.9):c,sh:.25,...(st?{tr:1,a:.62}:{}),...ex})}};
   if(L.h&&!cov)put(STY[L.h].p(g));/* Hut/Mütze auf: Frisur ausgeblendet */if(L.b)put(BRD[L.b].p(g))};
  const save=()=>{try{localStorage.setItem("flomado_look",JSON.stringify(LOOK))}catch(e){}};
  return{STY,BRD,COLS,draw,get:()=>LOOK,set:L=>{LOOK={...L};save()},preview:p=>{PV=p?{...p}:null}}})();

 // ---------- Bob's Gaming ----------
 const ARC=mkB({name:"arcade",x0:45.5,x1:54.5,z0:51.5,z1:61.5,H:3.4,RT:4.7,SF:.12,front:"-x",amb:"arcade",camMD:3.4});
 const ARCADE=(()=>{const b=ARC,SF=b.SF,FX=b.x0+.125,IB=b.x1-.25,IN=b.z0+.25,IS=b.z1-.25;
  const carpet=cvF(256,256,(x,w,h)=>{x.fillStyle="#140c24";x.fillRect(0,0,w,h);const r=R(31),C3=["#ff3fa4","#3df2ff","#f6e05e","#7c5cff"];x.lineWidth=4;
   for(let i=0;i<26;i++){x.strokeStyle=C3[i%4];x.globalAlpha=.75;const px=r()*w,py=r()*h;x.beginPath();if(i%3===0){x.arc(px,py,6+r()*8,0,7)}else if(i%3===1){x.moveTo(px,py);x.lineTo(px+14,py+10);x.lineTo(px+28,py)}else{x.rect(px,py,10,10)}x.stroke()}x.globalAlpha=1});
  const wallT=cvF(256,256,(x,w,h)=>{x.fillStyle="#1a1530";x.fillRect(0,0,w,h);const r=R(5);noiseFill(x,w,h,r,.05,900);x.fillStyle="rgba(124,92,255,.25)";for(let y=0;y<h;y+=64)x.fillRect(0,y,w,3)});
  shell(b,{floor:{tex:carpet,tu:2.2,tv:2.2},facade:"#141218",ext:{tex:wallT,tu:3,tv:3,c:[.7,.7,.75]},inner:{tex:wallT,tu:3,tv:3},ceil:"#0e0c16",roof:"#1d1d22",
   holes:[[55.6,57.4,0,2.6,"door"],[52.0,55.0,.7,2.6,"win"],[58.0,61.0,.7,2.6,"win"]]});
  pane(b,"x",FX,52.0,55.0,.7,2.6,"#0d0d10",[.45,.4,.7]);pane(b,"x",FX,58.0,61.0,.7,2.6,"#0d0d10",[.45,.4,.7]);b.door=slideDoorX(b,55.6,57.4,FX,2.6,"#0d0d10");
  bx(b,b.x0-.06,b.x0,0,.5,b.z0-.02,55.6,"#0b0b0e",{ext:1});bx(b,b.x0-.06,b.x0,0,.5,57.4,b.z1+.02,"#0b0b0e",{ext:1});bx(b,b.x0-.4,b.x0,4.55,4.7,b.z0-.05,b.z1+.05,"#0b0b0e",{ext:1});
  /* Neonschild über der Tür */
  const signT=cvF(1024,256,(x,w,h)=>{const neon=(fn,col,glow)=>{for(const[bl,a2]of[[34,.55],[16,.8],[5,1]]){x.save();x.shadowColor=glow;x.shadowBlur=bl;x.globalAlpha=a2;fn(col);x.restore()}x.save();fn("#fff8fd",1);x.restore()};
   neon((c2,core)=>{x.lineWidth=core?3:8;x.strokeStyle=c2;x.font="italic 800 120px 'Brush Script MT','Segoe Script',cursive";x.textAlign="center";x.textBaseline="middle";x.strokeText("Bob's",w/2-205,118)},"#ff3fa4","#ff1f8f");
   neon((c2,core)=>{x.lineWidth=core?2.5:7;x.strokeStyle=c2;x.font="900 92px Inter, Arial";x.textAlign="center";x.textBaseline="middle";x.strokeText("GAMING",w/2+175,124)},"#3df2ff","#00d9ff");
   neon((c2,core)=>{x.lineWidth=core?2:5;x.strokeStyle=c2;x.strokeRect(60,214,w-120,4)},"#f6e05e","#ffcc00")});
  sign(b,signT,b.x0-.03,3.7,56.5,-Math.PI/2,5.6,1.4);for(const z of[54.2,58.8])sconce(b,b.x0-.03,2.35,z,-1,0);
  /* Spiele */
  const GAMES=[{id:"star",name:"STAR LANE",col:"#3df2ff",acc:"#ff3fa4",body:"#14213a"},{id:"brick",name:"BRICK BLITZ",col:"#f6e05e",acc:"#ff6a3d",body:"#3a1414"},{id:"snake",name:"NEON SNAKE",col:"#6dff8a",acc:"#7c5cff",body:"#123a20"}];
  const scrT=gm=>cvF(256,192,(x,w,h)=>{x.fillStyle="#05050a";x.fillRect(0,0,w,h);x.fillStyle=gm.col;x.textAlign="center";x.font="900 30px Inter, Arial";x.shadowColor=gm.col;x.shadowBlur=12;x.fillText(gm.name,w/2,50);x.shadowBlur=0;
   if(gm.id==="star"){x.fillStyle="#fff";for(let i=0;i<30;i++)x.fillRect((i*53)%w,(i*37)%h,2,2);x.fillStyle=gm.col;x.beginPath();x.moveTo(128,150);x.lineTo(116,174);x.lineTo(140,174);x.fill();x.fillStyle=gm.acc;for(const[px,py]of[[70,95],[128,85],[186,100]]){x.beginPath();x.moveTo(px,py-9);x.lineTo(px+9,py);x.lineTo(px,py+9);x.lineTo(px-9,py);x.fill()}}
   if(gm.id==="brick"){const C4=["#ff3fa4","#ff6a3d","#f6e05e","#6dff8a"];for(let j=0;j<4;j++)for(let i=0;i<8;i++){x.fillStyle=C4[j];x.fillRect(12+i*29,70+j*13,26,10)}x.fillStyle="#fff";x.beginPath();x.arc(140,145,5,0,7);x.fill();x.fillStyle=gm.col;x.fillRect(100,170,56,7)}
   if(gm.id==="snake"){x.fillStyle=gm.col;for(let i=0;i<9;i++)x.fillRect(60+i*12,130-(i>5?(i-5)*12:0),10,10);x.fillStyle="#ff3fa4";x.fillRect(180,95,10,10)}
   x.fillStyle="#f6e05e";x.font="700 15px Inter, Arial";x.fillText("1 $ · PRESS START",w/2,h-6)});
  const marT=gm=>cvF(512,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,gm.body);g.addColorStop(.5,gm.acc);g.addColorStop(1,gm.body);x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle="#fff";x.textAlign="center";x.textBaseline="middle";x.font="italic 900 64px Inter, Arial";x.shadowColor=gm.col;x.shadowBlur=18;x.fillText(gm.name,w/2,h/2+4)});
  for(const g of GAMES){g.scr=scrT(g);g.mar=marT(g)}
  const CABS=[];const cab=(gm,cx,cz)=>{const R0=C(M.t(cx,SF,cz),M.ry(-Math.PI/2)),p=(g,m,c,ex)=>o(b,g,C(R0,m),c,ex);
   p(G.box,C(M.t(0,.9,0),M.s(.74,1.8,.72)),gm.body);for(const s of[-1,1])p(G.box,C(M.t(s*.385,.93,0),M.s(.03,1.86,.78)),"#111");
   p(G.box,C(M.t(0,1.36,.31),M.rx(-.18),M.s(.64,.56,.12)),"#0a0a0c");p(G.quad,C(M.t(0,1.36,.372),M.rx(-.18),M.s(.56,.42,1)),[1,1,1],{tex:gm.scr,unlit:1});
   p(G.box,C(M.t(0,.99,.42),M.rx(.32),M.s(.72,.07,.34)),"#1b1b20");p(G.cyl,C(M.t(-.16,1.06,.44),M.s(.025,.1,.025)),"#222");p(G.sph8,C(M.t(-.16,1.12,.44),M.s(.06,.06,.06)),"#d8262b");
   [[.04,gm.acc],[.14,gm.col],[.24,"#f2f2f2"]].forEach(([bxp,c2])=>p(G.cyl16,C(M.t(bxp,1.045,.45),M.rx(.32),M.s(.06,.025,.06)),c2,{unlit:1}));
   p(G.box,C(M.t(0,1.79,.27),M.s(.74,.24,.16)),"#111");p(G.quad,C(M.t(0,1.79,.352),M.s(.7,.2,1)),[1,1,1],{tex:gm.mar,unlit:1});
   p(G.box,C(M.t(0,.46,.365),M.s(.3,.26,.012)),"#2a2a2e");for(const dx of[-.06,.06])p(G.box,C(M.t(dx,.5,.373),M.s(.025,.06,.006)),"#ff9a3d",{unlit:1});
   solid(cx-.38,cx+.38,cz-.4,cz+.4,1.9);CABS.push({gm,x:cx,z:cz})};
  const CX=IB-.4;[[0,52.75],[0,53.95],[1,55.45],[1,56.65],[2,58.15],[2,59.35]].forEach(([g,z])=>cab(GAMES[g],CX,z));
  /* Deko: Neonleisten, Wechselautomat, Bank, Plakate */
  for(const[z,c2]of[[IN+.02,"#ff3fa4"],[IS-.02,"#3df2ff"]])bx(b,b.x0+.4,IB,3.3,3.34,z-.02,z+.02,c2,{unlit:1});bx(b,IB-.02,IB,3.3,3.34,IN,IS,"#f6e05e",{unlit:1});
  bx(b,47.2,47.9,SF,1.6,IS-.5,IS-.05,"#2a2a33");o(b,G.quad,C(M.t(47.55,1.25,IS-.51),M.ry(Math.PI),M.s(.5,.36,1)),[1,1,1],{unlit:1,tex:cvF(256,192,(x,w,h)=>{x.fillStyle="#0c2a3a";x.fillRect(0,0,w,h);x.fillStyle="#3df2ff";x.textAlign="center";x.font="900 40px Inter, Arial";x.fillText("CHANGE",w/2,70);x.fillStyle="#f6e05e";x.font="700 26px Inter, Arial";x.fillText("1 $ = 1 round",w/2,120);x.fillStyle="#fff";x.font="500 20px Inter, Arial";x.fillText("no prizes · just fun",w/2,160)})});solid(47.2,47.9,IS-.5,IS-.05,1.6);
  bx(b,49.0,51.2,SF,.45,IN+.1,IN+.5,"#2a2a33");bx(b,48.95,51.25,.45,.5,IN+.05,IN+.55,"#7c5cff");solid(49,51.2,IN+.1,IN+.5,.5);seat(b,49.6,IN+.3,0,.5+SF*0+.0,SF,"sit on the bench");seat(b,50.6,IN+.3,0,.5,SF,"sit on the bench");
  framed(b,vintage({seed:41,bg:"#120a2e",c1:"#ff3fa4",c2:"#3df2ff",c3:"#f6e05e",motif:"sun",t1:"high score night",t2:"INSERT COIN",t3:"every friday · 8 pm",t4:"Bob's Gaming"}),50.2,1.9,IS-.03,Math.PI,.9,1.27);
  framed(b,vintage({seed:43,bg:"#0c2a3a",c1:"#3df2ff",c2:"#f6e05e",c3:"#ff3fa4",motif:"keys",t1:"since 1984",t2:"GAME ON",t3:"three classics · six cabinets",t4:"Bob's Gaming"}),52.4,1.9,IS-.03,Math.PI,.9,1.27);
  b.lt.push([48.5,3.0,53.5,.35],[48.5,3.0,59.5,.35],[51.5,3.0,56.5,.4],[52.6,2.6,53.4,.3],[52.6,2.6,56,.3],[52.6,2.6,58.8,.3]);
  // ---------- Spielautomat-UI ----------
  const W=360,H=480,css=document.createElement("style");css.textContent=`.arcUI{position:fixed;inset:0;z-index:30;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(5,4,12,.6);touch-action:none;user-select:none;-webkit-user-select:none;cursor:none}
   .arcUI[hidden]{display:none}.arcUI canvas{position:static!important;inset:auto!important;height:min(74vh,calc(94vw * 4 / 3));width:auto;aspect-ratio:3/4;border:10px solid #1b1b22;border-radius:14px;box-shadow:0 0 0 2px #333,0 0 40px rgba(61,242,255,.25);background:#000;touch-action:none}
   .arcUI .ctls{display:flex;gap:36px;align-items:center}.arcUI .grp{display:flex;gap:10px;align-items:center}.arcUI .grp button{min-width:66px;min-height:58px;font:800 20px Inter,Arial,sans-serif;border-radius:14px;border:0;background:rgba(255,255,255,.16);color:#fff;touch-action:none}
   .arcUI .grp button.go{background:#ff3fa4;min-width:92px}.arcUI .dpad{display:grid;grid-template-columns:repeat(3,58px);grid-template-rows:repeat(2,52px);gap:6px}.arcUI .dpad button{min-width:0;min-height:0}.arcUI button svg,.barUI button svg{display:block;margin:auto;pointer-events:none}
   .arcUI .hint{color:#ddd;font:500 12px Inter,Arial,sans-serif;text-shadow:0 1px 3px #000;text-align:center}.arcUI .x{position:absolute;top:calc(var(--sat) + 12px);right:calc(var(--sar) + 14px)}
   body.touch .arcUI{cursor:auto}
   @media (orientation:landscape) and (max-height:620px){.arcUI canvas{height:88vh}.arcUI .ctls{position:absolute;inset:auto 0 18px 0;justify-content:space-between;padding:0 calc(var(--sar) + 18px)}}`;document.head.append(css);
  const ui=document.createElement("div");ui.className="arcUI";ui.hidden=true;document.body.append(ui);const cvs=document.createElement("canvas");cvs.width=W;cvs.height=H;const X=cvs.getContext("2d");
  const hint=document.createElement("div");hint.className="hint";const ctls=document.createElement("div");ctls.className="ctls";const xb=document.createElement("button");xb.className="exitR x";xb.textContent="leave";
  ui.append(cvs,ctls,hint);if(TOUCH)ui.append(xb);
  const A={on:false,gm:null,cab:null,st:"idle",s:null,t0:0,raf:0,last:0,inp:{l:0,r:0,u:0,d:0,fire:0,tx:null},fireEdge:0,best:{}};
  try{A.best=JSON.parse(localStorage.getItem("flomado_arcade")||"{}")||{}}catch(e){}
  const rnd=Math.random;
  /* --- STAR LANE: Schiff unten, Dauerfeuer, Wellen von oben --- */
  const STAR={init:()=>({x:W/2,shots:[],en:[],fx:[],t:0,sp:.6,score:0,lives:3,inv:0,ft:0,stars:Array.from({length:70},()=>[rnd()*W,rnd()*H,.4+rnd()*1.4])}),
   step:(s,dt,I)=>{s.t+=dt;if(I.tx!=null)s.x+=(I.tx*W-s.x)*Math.min(1,dt*14);else s.x+=(I.r-I.l)*280*dt;s.x=Math.max(18,Math.min(W-18,s.x));s.inv=Math.max(0,s.inv-dt);
    s.ft-=dt;if(s.ft<=0){s.shots.push({x:s.x,y:H-52});s.ft=.2}for(const q of s.shots)q.y-=560*dt;s.shots=s.shots.filter(q=>q.y>-10);
    s.sp-=dt;if(s.sp<=0){const hp=rnd()<Math.min(.35,.08+s.t*.004)?2:1;s.en.push({x:24+rnd()*(W-48),y:-16,vx:(rnd()-.5)*(60+s.t*1.5),vy:62+s.t*1.6+rnd()*40,hp,ph:rnd()*6});s.sp=Math.max(.32,1.05-s.t*.012)}
    for(const e of s.en){e.x+=e.vx*dt+Math.sin(s.t*2+e.ph)*20*dt;e.y+=e.vy*dt;if(e.x<14||e.x>W-14)e.vx*=-1}
    for(const e of s.en)for(const q of s.shots)if(!q.dead&&!e.dead&&Math.abs(q.x-e.x)<15&&Math.abs(q.y-e.y)<15){q.dead=1;e.hp--;if(e.hp<=0){e.dead=1;s.score+=10;for(let k=0;k<8;k++)s.fx.push({x:e.x,y:e.y,vx:(rnd()-.5)*200,vy:(rnd()-.5)*200,l:.5})}}
    for(const e of s.en){if(e.dead)continue;if(e.y>H+10){e.dead=1;s.lives--;s.inv=Math.max(s.inv,.6)}else if(s.inv<=0&&Math.abs(e.x-s.x)<20&&Math.abs(e.y-(H-40))<18){e.dead=1;s.lives--;s.inv=1.6}}
    s.en=s.en.filter(e=>!e.dead);s.shots=s.shots.filter(q=>!q.dead);for(const f of s.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.l-=dt}s.fx=s.fx.filter(f=>f.l>0);for(const st of s.stars){st[1]+=st[2]*60*dt;if(st[1]>H)st[1]=0}return s.lives<=0},
   draw:(s,x)=>{x.fillStyle="#04030a";x.fillRect(0,0,W,H);for(const st of s.stars){x.fillStyle=`rgba(255,255,255,${.3+st[2]*.4})`;x.fillRect(st[0],st[1],st[2]>1.2?2:1,st[2]>1.2?2:1)}
    x.fillStyle="#f6e05e";for(const q of s.shots)x.fillRect(q.x-1.5,q.y-8,3,10);for(const e of s.en){x.fillStyle=e.hp>1?"#ff6a3d":"#ff3fa4";x.beginPath();x.moveTo(e.x,e.y-12);x.lineTo(e.x+12,e.y);x.lineTo(e.x,e.y+12);x.lineTo(e.x-12,e.y);x.fill();x.fillStyle="#05050a";x.fillRect(e.x-3,e.y-3,6,6)}
    for(const f of s.fx){x.fillStyle=`rgba(255,${120+f.l*200|0},80,${f.l*2})`;x.fillRect(f.x,f.y,3,3)}
    if(!(s.inv>0&&(s.inv*10|0)%2)){x.fillStyle="#3df2ff";x.beginPath();x.moveTo(s.x,H-58);x.lineTo(s.x+16,H-28);x.lineTo(s.x,H-36);x.lineTo(s.x-16,H-28);x.fill()}}};
  /* --- BRICK BLITZ: Schläger, Ball, Steinreihen --- */
  const mkBricks=lv=>{const out=[],C4=["#ff3fa4","#ff6a3d","#f6e05e","#6dff8a","#3df2ff","#7c5cff"];for(let j=0;j<6;j++)for(let i=0;i<8;i++){if(lv>1&&(i+j+lv)%5===0)continue;out.push({x:8+i*43.5,y:64+j*18,w:40,h:14,c:C4[j]})}return out};
  const BRICK={init:()=>({px:W/2,pw:70,b:{x:W/2,y:H-48,vx:0,vy:0},stuck:1,br:mkBricks(1),lv:1,sp:300,score:0,lives:3}),
   step:(s,dt,I,fire)=>{if(I.tx!=null)s.px+=(I.tx*W-s.px)*Math.min(1,dt*18);else s.px+=(I.r-I.l)*400*dt;s.px=Math.max(s.pw/2+4,Math.min(W-s.pw/2-4,s.px));const b=s.b;
    if(s.stuck){b.x=s.px;b.y=H-46;if(fire){s.stuck=0;const a=-Math.PI/2+(rnd()-.5)*.6;b.vx=Math.cos(a)*s.sp;b.vy=Math.sin(a)*s.sp}return false}
    const n=Math.ceil(Math.hypot(b.vx,b.vy)*dt/6);for(let k=0;k<n;k++){b.x+=b.vx*dt/n;b.y+=b.vy*dt/n;
     if(b.x<6){b.x=6;b.vx=Math.abs(b.vx)}if(b.x>W-6){b.x=W-6;b.vx=-Math.abs(b.vx)}if(b.y<36){b.y=36;b.vy=Math.abs(b.vy)}
     if(b.vy>0&&b.y>H-44&&b.y<H-30&&Math.abs(b.x-s.px)<s.pw/2+6){const f=(b.x-s.px)/(s.pw/2),a=-Math.PI/2+f*1.05;b.vx=Math.cos(a)*s.sp;b.vy=Math.sin(a)*s.sp}
     for(const q of s.br){if(q.dead)continue;if(b.x>q.x-5&&b.x<q.x+q.w+5&&b.y>q.y-5&&b.y<q.y+q.h+5){q.dead=1;s.score+=10;const ox=Math.min(b.x-(q.x-5),q.x+q.w+5-b.x),oy=Math.min(b.y-(q.y-5),q.y+q.h+5-b.y);if(ox<oy)b.vx*=-1;else b.vy*=-1;break}}}
    s.br=s.br.filter(q=>!q.dead);if(!s.br.length){s.lv++;s.sp*=1.1;s.br=mkBricks(s.lv);s.stuck=1}
    if(b.y>H+10){s.lives--;s.stuck=1}return s.lives<=0},
   draw:(s,x)=>{x.fillStyle="#07040c";x.fillRect(0,0,W,H);x.strokeStyle="#2a2040";x.lineWidth=2;x.strokeRect(2,32,W-4,H-34);for(const q of s.br){x.fillStyle=q.c;x.fillRect(q.x,q.y,q.w,q.h);x.fillStyle="rgba(255,255,255,.25)";x.fillRect(q.x,q.y,q.w,3)}
    x.fillStyle="#f6e05e";x.fillRect(s.px-s.pw/2,H-38,s.pw,8);x.fillStyle="#fff";x.beginPath();x.arc(s.b.x,s.b.y,6,0,7);x.fill();if(s.stuck){x.fillStyle="#fff";x.font="700 14px Inter, Arial";x.textAlign="center";x.fillText(TOUCH?"tap LAUNCH":"SPACE to launch",W/2,H-70)}}};
  /* --- NEON SNAKE: Raster 18 × 22 --- */
  const GX=18,GY=22,CS=20;
  const SNAKE={init:()=>{const s={sn:[{x:6,y:11},{x:5,y:11},{x:4,y:11}],d:{x:1,y:0},q:[],t:0,iv:.15,score:0,lives:1};s.food=freeCell(s);return s},
   step:(s,dt,I)=>{s.t+=dt;if(s.t<s.iv)return false;s.t=0;if(s.q.length){const n=s.q.shift();if(n.x!==-s.d.x||n.y!==-s.d.y)s.d=n}
    const h={x:s.sn[0].x+s.d.x,y:s.sn[0].y+s.d.y};if(h.x<0||h.y<0||h.x>=GX||h.y>=GY||s.sn.some(p=>p.x===h.x&&p.y===h.y))return true;s.sn.unshift(h);
    if(h.x===s.food.x&&h.y===s.food.y){s.score+=10;s.iv=Math.max(.065,s.iv*.96);s.food=freeCell(s)}else s.sn.pop();return false},
   draw:(s,x)=>{x.fillStyle="#030806";x.fillRect(0,0,W,H);const oy=H-GY*CS;x.strokeStyle="#0d2416";x.lineWidth=1;for(let i=0;i<=GX;i++){x.beginPath();x.moveTo(i*CS,oy);x.lineTo(i*CS,H);x.stroke()}for(let j=0;j<=GY;j++){x.beginPath();x.moveTo(0,oy+j*CS);x.lineTo(W,oy+j*CS);x.stroke()}
    x.fillStyle="#ff3fa4";x.fillRect(s.food.x*CS+4,oy+s.food.y*CS+4,CS-8,CS-8);s.sn.forEach((p,i)=>{x.fillStyle=i?"#3fd96a":"#b6ffc6";x.fillRect(p.x*CS+2,oy+p.y*CS+2,CS-4,CS-4)})}};
  const freeCell=s=>{for(let k=0;k<500;k++){const c={x:rnd()*GX|0,y:rnd()*GY|0};if(!s.sn.some(p=>p.x===c.x&&p.y===c.y))return c}return{x:0,y:0}};
  const IMPL={star:STAR,brick:BRICK,snake:SNAKE};
  const hud=x=>{const g=A.gm,s=A.s;x.fillStyle="rgba(0,0,0,.55)";x.fillRect(0,0,W,30);x.font="800 16px Inter, Arial";x.textBaseline="middle";x.textAlign="left";x.fillStyle=g.col;x.fillText("SCORE "+(s?s.score:0),10,16);
   x.textAlign="right";x.fillStyle="#fff";x.fillText(g.id==="snake"?"BEST "+(A.best[g.id]||0):"♥".repeat(Math.max(0,s?s.lives:3))+"  BEST "+(A.best[g.id]||0),W-10,16)};
  const overlay=(x,t1,t2,t3)=>{x.fillStyle="rgba(0,0,0,.62)";x.fillRect(0,H/2-96,W,192);x.textAlign="center";x.textBaseline="middle";x.fillStyle=A.gm.col;x.font="900 34px Inter, Arial";x.fillText(t1,W/2,H/2-50);x.fillStyle="#fff";x.font="700 18px Inter, Arial";x.fillText(t2,W/2,H/2);x.fillStyle="#f6e05e";x.font="600 15px Inter, Arial";x.fillText(t3,W/2,H/2+42)};
  const frame=()=>{const t=performance.now()/1000,dt=Math.min(.05,t-(A.last||t));A.last=t;if(!A.on)return;const g=A.gm,G2=IMPL[g.id];
   if(A.st==="play"&&!document.hidden){const fire=A.fireEdge;A.fireEdge=0;const over=G2.step(A.s,dt,A.inp,fire);if(over){A.st="over";const sc=A.s.score;if(sc>(A.best[g.id]||0)){A.best[g.id]=sc;try{localStorage.setItem("flomado_arcade",JSON.stringify(A.best))}catch(e){}}}}
   if(A.s)G2.draw(A.s,X);else{X.fillStyle="#05050a";X.fillRect(0,0,W,H)}hud(X);
   const pk=TOUCH?"tap START":"press SPACE";if(A.st==="idle")overlay(X,g.name,"1 $ per round · no prizes",pk+" to insert 1 $");
   if(A.st==="over")overlay(X,"GAME OVER","score "+A.s.score+"  ·  best "+(A.best[g.id]||0),(TOUCH?"tap START":"SPACE")+" = play again (1 $)");
   A.raf=requestAnimationFrame(frame)};
  const start=()=>{const gb=CASINO.game;if(gb.bal()<1){toast("not enough balance – a round costs 1 $",2500);return}gb.addBal(-1);A.s=IMPL[A.gm.id].init();A.st="play";A.fireEdge=0;try{SND.clink()}catch(e){}};
  const press=()=>{if(A.st!=="play"){start();return}A.fireEdge=1};
  const buildCtl=()=>{ctls.innerHTML="";hint.textContent=TOUCH?"":A.gm.id==="snake"?"arrows / WASD steer · SPACE start · E leave":A.gm.id==="brick"?"← → / A D move · SPACE start & launch · E leave":"← → / A D move · fires by itself · SPACE start · E leave";if(!TOUCH)return;
   const hold=(lab,k)=>{const e=document.createElement("button");if(ARW[lab])e.innerHTML=ARW[lab];else e.textContent=lab;const on=v=>ev=>{ev.preventDefault();ev.stopPropagation();A.inp[k]=v};e.onpointerdown=on(1);e.onpointerup=on(0);e.onpointerleave=on(0);e.onpointercancel=on(0);return e};
   const tap=(lab,fn,cls)=>{const e=document.createElement("button");if(ARW[lab])e.innerHTML=ARW[lab];else e.textContent=lab;if(cls)e.className=cls;e.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();fn()};return e};
   const L=document.createElement("div");L.className="grp",Rg=document.createElement("div");Rg.className="grp";
   if(A.gm.id==="snake"){const pd=document.createElement("div");pd.className="dpad";const dir=(dx,dy)=>()=>{if(A.st==="play")A.s.q.push({x:dx,y:dy})};const sp=()=>document.createElement("span");
    pd.append(sp(),tap("up",dir(0,-1)),sp(),tap("left",dir(-1,0)),tap("down",dir(0,1)),tap("right",dir(1,0)));L.append(pd);Rg.append(tap("START",press,"go"))}
   else{L.append(hold("left","l"),hold("right","r"));Rg.append(tap(A.gm.id==="brick"?"LAUNCH":"START",press,"go"))}ctls.append(L,Rg)};
  /* Finger auf dem Bildschirm: ziehen = Schiff/Schläger folgt, wischen = Schlange lenkt, tippen = Start */
  let sw=null;cvs.addEventListener("pointerdown",e=>{if(!A.on)return;e.preventDefault();e.stopPropagation();const r=cvs.getBoundingClientRect();sw={x:e.clientX,y:e.clientY,t:performance.now()};if(A.gm.id!=="snake"&&A.st==="play")A.inp.tx=(e.clientX-r.left)/r.width;try{cvs.setPointerCapture(e.pointerId)}catch(_){}});
  cvs.addEventListener("pointermove",e=>{if(!A.on||!sw)return;const r=cvs.getBoundingClientRect();if(A.gm.id!=="snake"&&A.st==="play")A.inp.tx=(e.clientX-r.left)/r.width;
   if(A.gm.id==="snake"&&A.st==="play"){const dx=e.clientX-sw.x,dy=e.clientY-sw.y;if(Math.hypot(dx,dy)>28){A.s.q.push(Math.abs(dx)>Math.abs(dy)?{x:Math.sign(dx),y:0}:{x:0,y:Math.sign(dy)});sw={x:e.clientX,y:e.clientY,t:sw.t,moved:1}}}});
  const up=e=>{if(!A.on||!sw)return;const tapd=!sw.moved&&performance.now()-sw.t<260&&Math.hypot(e.clientX-sw.x,e.clientY-sw.y)<12;sw=null;A.inp.tx=null;if(tapd&&(A.st!=="play"||A.gm.id==="brick"))press()};
  cvs.addEventListener("pointerup",up);cvs.addEventListener("pointercancel",up);ui.addEventListener("pointerdown",e=>e.stopPropagation());ui.addEventListener("touchstart",e=>e.stopPropagation(),{passive:true});xb.onclick=e=>{e.stopPropagation();close()};
  const KM={arrowleft:"l",a:"l",arrowright:"r",d:"r",arrowup:"u",w:"u",arrowdown:"d",s:"d"};
  addEventListener("keydown",e=>{if(!A.on)return;const k=e.key.toLowerCase();e.stopImmediatePropagation();if(k==="e"||k==="escape"){e.preventDefault();if(!e.repeat&&now()-A.t0>.35)close();return}
   if(k===" "||k==="enter"){e.preventDefault();if(!e.repeat)press();return}const m=KM[k];if(m){e.preventDefault();A.inp[m]=1;if(A.gm.id==="snake"&&A.st==="play"&&!e.repeat){const dv={l:{x:-1,y:0},r:{x:1,y:0},u:{x:0,y:-1},d:{x:0,y:1}}[m];A.s.q.push(dv);if(A.s.q.length>3)A.s.q.shift()}}},true);
  addEventListener("keyup",e=>{if(!A.on)return;const m=KM[e.key.toLowerCase()];e.stopImmediatePropagation();if(m)A.inp[m]=0},true);
  const open=c=>{A.on=true;A.cab=c;A.gm=c.gm;A.st="idle";A.s=null;A.t0=now();A.inp={l:0,r:0,u:0,d:0,fire:0,tx:null};P.x=c.x-.85;P.z=c.z;P.yaw=Math.PI/2;P.moving=false;keys.clear();buildCtl();ui.hidden=false;A.last=0;cancelAnimationFrame(A.raf);A.raf=requestAnimationFrame(frame)};
  const close=()=>{A.on=false;ui.hidden=true;cancelAnimationFrame(A.raf);keys.clear();if(!TOUCH&&!modal&&!document.pointerLockElement)try{const pl=cv.requestPointerLock();pl&&pl.catch&&pl.catch(()=>{})}catch(e){}};
  for(const c of CABS)INTER.push({b,x:c.x-.85,z:c.z,r:.75,ok:()=>!A.on&&inB(b,P.x,P.z)&&!driving,label:()=>"play "+c.gm.name+" · 1 $ per round",btn:"Play",act:()=>open(c)});
  return{busy:()=>A.on,ui:()=>A.on,step:dt=>{P.moving=false},eBtn:()=>false,cam:()=>{if(!A.on)return null;const c=A.cab;return{e:[c.x-2.1,SF+1.85,c.z+.35],T:[c.x,SF+1.3,c.z]}},key:()=>{if(A.on){close();return true}return false}}})();
 MODS.push(ARCADE);

 // ---------- the fresh cut (Friseur) ----------
 const BRB=mkB({name:"barber",x0:45.5,x1:54.5,z0:40.5,z1:50,H:3.3,RT:4.5,SF:.12,front:"-x",amb:"barber",camMD:3.2});
 const BARBER=(()=>{const b=BRB,SF=b.SF,FX=b.x0+.125,IB=b.x1-.25,IN=b.z0+.25,IS=b.z1-.25,PH=50,PB=35;
  const checker=cvF(256,256,(x,w,h)=>{for(let j=0;j<4;j++)for(let i=0;i<4;i++){x.fillStyle=(i+j)%2?"#151517":"#ecebe6";x.fillRect(i*64,j*64,64,64)}});
  const tileT=cvF(256,256,(x,w,h)=>{x.fillStyle="#d9e6df";x.fillRect(0,0,w,h);x.strokeStyle="#b9c9c0";x.lineWidth=3;for(let i=0;i<=w;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}});
  const brick=brickTex(r=>`hsl(${8+r()*10},${38+r()*12}%,${26+r()*8}%)`,"#3a2c25",19);
  shell(b,{floor:{tex:checker,tu:2.4,tv:2.4},facade:{tex:brick,tu:3,tv:2},ext:{tex:brick,tu:3,tv:2},inner:{tex:tileT,tu:3,tv:2},ceil:"#f1efe8",roof:"#2a2622",
   holes:[[44.4,46.1,0,2.55,"door"],[41.1,43.9,.8,2.5,"win"],[46.6,49.4,.8,2.5,"win"]]});
  pane(b,"x",FX,41.1,43.9,.8,2.5,"#1d3a5a");pane(b,"x",FX,46.6,49.4,.8,2.5,"#1d3a5a");b.door=slideDoorX(b,44.4,46.1,FX,2.55,"#1d3a5a");
  bx(b,b.x0-.4,b.x0,4.35,4.5,b.z0-.05,b.z1+.05,"#1d3a5a",{ext:1});
  /* Markise rot-weiß, Schild, Barbierstange */
  const stripes=cvF(256,64,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?"#f2f0ea":"#b3171d";x.fillRect(i*32,0,32,h)}});
  for(const[z0,z1]of[[41.0,44.0],[46.5,49.5]])o(b,boxT(-.012,.012,-.6,.6,z0,z1,(z1-z0)/1.2,1),C(M.t(b.x0-.6,2.9,0),M.rz(-.38)),[1,1,1],{tex:stripes,ext:1});
  const signT=cvF(1024,256,(x,w,h)=>{x.fillStyle="#1d3a5a";x.fillRect(0,0,w,h);x.strokeStyle="#e8d6a8";x.lineWidth=6;x.strokeRect(14,14,w-28,h-28);x.fillStyle="#f4efe2";x.textAlign="center";x.textBaseline="middle";x.font="italic 600 104px 'Cormorant Garamond', Georgia, serif";x.fillText("the fresh cut",w/2,108);x.fillStyle="#e8d6a8";x.font="700 30px Inter, Arial";x.fillText("BARBERS  ·  HAIR  ·  BEARDS",w/2,196)});
  o(b,G.box,C(M.t(b.x0-.06,3.6,45.25),M.s(.06,1.15,4.6)),"#14283f",{ext:1});sign(b,signT,b.x0-.095,3.6,45.25,-Math.PI/2,4.4,1.05);for(const z of[43.2,47.3])sconce(b,b.x0-.03,2.75,z,-1,0);
  const poleT=cvF(128,256,(x,w,h)=>{x.fillStyle="#f4f2ec";x.fillRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.rotate(-.5);for(let i=-12;i<12;i++){x.fillStyle=i%2?"#b3171d":"#1d4fa8";x.fillRect(-200,i*36,400,14)}x.restore()});
  const poleG=lathe([[1,0],[1,1]],24,{caps:0}),PX=b.x0-.22,PZ=44.0;o(b,G.cyl16,C(M.t(PX,1.25,PZ),M.s(.2,.08,.2)),"#c9ccd0",{ext:1});o(b,G.cyl16,C(M.t(PX,2.37,PZ),M.s(.2,.06,.2)),"#c9ccd0",{ext:1});o(b,G.sph8,C(M.t(PX,2.46,PZ),M.s(.17,.17,.17)),"#c9ccd0",{ext:1});
  bx(b,PX+.08,b.x0,1.75,1.85,PZ-.03,PZ+.03,"#c9ccd0",{ext:1});o(b,G.cyl16,C(M.t(PX,1.81,PZ),M.s(.21,1.06,.21)),[.85,.9,.95],{tr:1,a:.25,ext:1});
  DYNS.push((out,t)=>{out.push([{g:poleG,c:[1,1,1],tex:poleT,unlit:1},C(M.t(PX,1.29,PZ),M.ry(t*1.6),M.s(.075,1.04,.075))])});
  /* Friseurstühle vor Spiegeln an der Rückwand, Ablage, Barbier */
  const chair=(cx,cz)=>{o(b,G.cyl16,C(M.t(cx,SF+.02,cz),M.s(.6,.04,.6)),"#c9ccd0");o(b,G.cyl16,C(M.t(cx,SF+.24,cz),M.s(.12,.42,.12)),"#c9ccd0");bx(b,cx-.27,cx+.27,SF+.45,SF+.6,cz-.26,cz+.26,"#8a1c1c");
   bx(b,cx-.34,cx-.24,SF+.58,SF+1.25,cz-.26,cz+.26,"#8a1c1c");bx(b,cx-.36,cx-.3,SF+1.18,SF+1.42,cz-.16,cz+.16,"#7a1818");for(const s of[-1,1]){bx(b,cx-.25,cx+.22,SF+.78,SF+.83,cz+s*.3-.04,cz+s*.3+.04,"#c9ccd0");o(b,G.cyl,segM([cx+.15,SF+.6,cz+s*.3],[cx+.15,SF+.8,cz+s*.3],.015),"#c9ccd0")}
   o(b,G.cyl,segM([cx+.27,SF+.5,cz],[cx+.48,SF+.2,cz],.02),"#c9ccd0");bx(b,cx+.42,cx+.6,SF+.16,SF+.2,cz-.18,cz+.18,"#c9ccd0");solid(cx-.35,cx+.3,cz-.3,cz+.3,.75)};
  const MIRT=cvF(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#9fb3bf");g.addColorStop(.5,"#d5e2ea");g.addColorStop(1,"#8a9fac");x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle="rgba(255,255,255,.5)";x.lineWidth=10;x.beginPath();x.moveTo(40,220);x.lineTo(120,140);x.stroke();x.beginPath();x.moveTo(90,230);x.lineTo(150,170);x.stroke()});
  const CH=[[52.95,43.0],[52.95,46.9]];for(const[cx,cz]of CH){chair(cx,cz);o(b,G.box,C(M.t(IB-.03,1.75,cz),M.s(.04,1.25,1.05)),"#2a1d12");o(b,G.quad,C(M.t(IB-.055,1.75,cz),M.ry(-Math.PI/2),M.s(.95,1.15,1)),[1,1,1],{tex:MIRT,sh:1.5});
   bx(b,IB-.42,IB,SF,.95,cz-.7,cz+.7,"#2b2b2e");bx(b,IB-.45,IB,.95,.99,cz-.72,cz+.72,"#ecebe6");solid(IB-.45,IB,cz-.72,cz+.72,1.0);
   for(let k=0;k<4;k++)o(b,G.cyl16,C(M.t(IB-.2,1.08,cz-.45+k*.2),M.s(.06,.17+k%2*.05,.06)),["#2a6a8a","#b3171d","#e8d6a8","#1d1d1d"][k]);bx(b,IB-.3,IB-.12,.99,1.03,cz+.35,cz+.55,"#111");o(b,G.cyl,segM([IB-.25,1.04,cz+.4],[IB-.15,1.04,cz+.5],.012),"#c9ccd0")}
  seat(b,CH[1][0],CH[1][1],Math.PI/2,SF+.6,SF,"sit in the barber chair");
  /* Wartebank, Garderobe, Preistafel, Pflanze */
  bx(b,FX+.35,FX+.8,SF,.5,41.3,43.7,"#5b3a20");bx(b,FX+.33,FX+.82,.5,.55,41.25,43.75,"#8a1c1c");solid(FX+.35,FX+.8,41.3,43.7,.55);for(const z of[41.9,43.1])seat(b,FX+.58,z,Math.PI/2,.55,SF,"sit on the bench");
  o(b,G.cyl,segM([FX+.5,SF,49.3],[FX+.5,SF+1.8,49.3],.025),"#2a2a2a");for(let k=0;k<4;k++){const a=k*Math.PI/2;o(b,G.cyl,segM([FX+.5,SF+1.7,49.3],[FX+.5+Math.cos(a)*.2,SF+1.6,49.3+Math.sin(a)*.2],.012),"#2a2a2a")}solid(FX+.35,FX+.65,49.15,49.45,1.8);
  const priceT=cvF(512,384,(x,w,h)=>{x.fillStyle="#141414";x.fillRect(0,0,w,h);x.strokeStyle="#c9a24a";x.lineWidth=8;x.strokeRect(10,10,w-20,h-20);x.fillStyle="#f4efe2";x.textAlign="center";x.font="italic 600 52px Georgia";x.fillText("the fresh cut",w/2,80);
   x.font="600 34px Inter, Arial";x.textAlign="left";[["new haircut","50 $"],["new beard","35 $"],["shave / clean up","free"]].forEach(([a,p],i)=>{x.fillStyle="#f4efe2";x.fillText(a,50,170+i*62);x.textAlign="right";x.fillStyle="#e8b04a";x.fillText(p,w-50,170+i*62);x.textAlign="left"})});
  o(b,G.box,C(M.t(48.6,2.0,IS-.03),M.s(1.3,.98,.04)),"#2a1d12");o(b,G.quad,C(M.t(48.6,2.0,IS-.06),M.ry(Math.PI),M.s(1.22,.9,1)),[1,1,1],{tex:priceT});plant(b,IB-.4,IS-.4,1.1,"#202226");
  framed(b,vintage({seed:51,bg:"#1d3a5a",c1:"#b3171d",c2:"#f4efe2",c3:"#e8b04a",motif:"keys",t1:"since 1984",t2:"SHARP",t3:"hair · beards · hot towels",t4:"the fresh cut"}),48.6,1.9,IN+.03,0,.85,1.2);
  b.lt.push([48.3,3.0,43,.5],[48.3,3.0,47.5,.5],[52.2,2.8,43,.42],[52.2,2.8,46.9,.42]);
  for(const[x,z]of[[50.2,43],[50.2,46.9]])hang(b,x,z,3.27,2.55,.12);
  /* Barbier */
  NPCS.push((D,t)=>{const cut=B.on&&now()-B.t0<3.5,x=CH[0][0]+(cut?-.45:(B.on?-.9:.55)),z=CH[0][1]-(cut?.95:(B.on?1.15:.75))+(cut?Math.sin(t*1.3)*.06:0);const fg=figure(D,C(M.t(x,SF,z),M.ry(cut?.2:Math.PI*.15+Math.sin(t*.3)*.2)),[1.1,1.1,1.1],0,0,t,{rc:0,rr:cut?.75+.12*Math.sin(t*9):.2,lr:cut?.6:.15,suit:[hex("#f2f2f2"),hex("#2b2b2b"),hex("#111")]});
   if(cut)D.push({g:G.box,m:C(fg.fas[0],M.t(0,-.42,.02),M.s(.03,.12,.01)),c:hex("#c9ccd0")})});
  // ---------- Friseur-UI: Pfeile links/rechts blättern, unten: umschalten Frisur/Bart · kaufen · verlassen ----------
  const css=document.createElement("style");css.textContent=`.barUI{position:fixed;inset:0;z-index:8;pointer-events:none;font:500 13px Inter,Arial,sans-serif;color:#f4efe2}.barUI[hidden]{display:none}
   .barUI .arw{position:absolute;top:50%;transform:translateY(-50%);width:64px;height:64px;border-radius:50%;border:0;background:rgba(18,18,22,.72);color:#fff;font:800 26px Inter,Arial,sans-serif;pointer-events:auto;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.45)}
   .barUI .arw.l{left:calc(var(--sal,0px) + 18px)}.barUI .arw.r{right:calc(var(--sar) + 18px)}
   .barUI .top{position:absolute;left:50%;top:calc(var(--sat) + 64px);transform:translateX(-50%);background:rgba(18,18,22,.8);border-radius:14px;padding:8px 16px;text-align:center;pointer-events:auto;box-shadow:0 6px 24px rgba(0,0,0,.4)}
   .barUI .nm{font:800 20px Inter,Arial,sans-serif;letter-spacing:.02em}.barUI .sub{opacity:.75;font-size:12px;margin-top:2px}.barUI .cols{display:flex;gap:6px;justify-content:center;margin-top:7px}
   .barUI .sw{width:24px;height:24px;border-radius:50%;border:2px solid rgba(255,255,255,.3);padding:0;cursor:pointer}.barUI .sw.on{border-color:#e8b04a;box-shadow:0 0 0 2px #e8b04a}
   .barUI .bot{position:absolute;left:50%;bottom:calc(var(--sab) + 14px - var(--gb));transform:translateX(-50%);display:flex;gap:10px;pointer-events:auto}
   .barUI .bot button{min-height:44px;padding:8px 16px;border-radius:12px;border:0;background:rgba(18,18,22,.86);color:#fff;font:700 14px Inter,Arial,sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.4);white-space:nowrap}
   .barUI .bot .buy{background:#b3171d}.barUI .bot .buy[disabled]{opacity:.45;cursor:default}
   @media(max-height:460px){.barUI .arw{width:50px;height:50px;font-size:20px}.barUI .top{top:calc(var(--sat) + 10px);padding:5px 12px}.barUI .nm{font-size:16px}.barUI .bot button{min-height:36px;padding:6px 11px;font-size:12px}}`;document.head.append(css);
  const ui=document.createElement("div");ui.className="barUI";ui.hidden=true;document.body.append(ui);ui.addEventListener("pointerdown",e=>e.stopPropagation());
  const B={on:false,t0:0,k:0,mode:"h",pv:null};
  const HL=["",...Object.keys(HAIR.STY)],BL=["",...Object.keys(HAIR.BRD)];
  const price=()=>{const L=HAIR.get(),p=B.pv;let h=0,bd=0;if(p.h!==L.h||(p.h&&p.c!==L.c))h=p.h?PH:0;if(p.b!==L.b||(p.b&&p.c!==L.c&&!(p.h&&h)))bd=p.b?PB:0;return{h,bd,sum:h+bd}};
  const mk=(t,fn,cls)=>{const e=document.createElement("button");e.textContent=t;if(cls)e.className=cls;e.tabIndex=-1;e.onmousedown=ev=>ev.preventDefault();e.onclick=ev=>{ev.stopPropagation();fn()};return e};
  const step=d=>{const L=B.mode==="h"?HL:BL,k=B.mode==="h"?"h":"b",i=L.indexOf(B.pv[k]);B.pv[k]=L[(i+d+L.length)%L.length];upd()};
  const colStep=d=>{B.pv.c=(B.pv.c+d+HAIR.COLS.length)%HAIR.COLS.length;upd()};
  const draw=()=>{ui.innerHTML="";const isH=B.mode==="h",L=isH?HL:BL,cur=B.pv[isH?"h":"b"],i=L.indexOf(cur);
   const nm=cur?(isH?HAIR.STY[cur].n+(HAIR.STY[cur].sex==="w"?" · women":" · men"):HAIR.BRD[cur].n):(isH?"bald":"no beard");
   const top=document.createElement("div");top.className="top";const a=document.createElement("div");a.className="nm";a.textContent=nm;const b2=document.createElement("div");b2.className="sub";
   b2.textContent=(isH?"hairstyle ":"beard ")+(i+1)+" / "+L.length+(TOUCH?"":"  ·  ← → browse · ↑ ↓ color");const cl=document.createElement("div");cl.className="cols";
   HAIR.COLS.forEach(([n,hx],k)=>{const e=mk("",()=>{B.pv.c=k;upd()},"sw"+(B.pv.c===k?" on":""));e.style.background=hx;e.title=n;cl.append(e)});top.append(a,b2,cl);
   const pr=price(),now0=HAIR.get(),same=B.pv.h===now0.h&&B.pv.b===now0.b&&B.pv.c===now0.c;
   const bot=document.createElement("div");bot.className="bot";const by=mk(same?"you're wearing this":pr.sum?"buy · "+pr.sum+" $":"apply · free",buy,"buy");if(same)by.disabled=true;
   bot.append(mk(isH?"switch to beard styles":"switch to hairstyles",()=>{B.mode=isH?"b":"h";draw()}),by,mk(TOUCH?"exit":"exit (E)",close));
   const al=mk("",()=>step(-1),"arw l"),ar=mk("",()=>step(1),"arw r");al.innerHTML=ARW.left;ar.innerHTML=ARW.right;ui.append(al,ar,top,bot)};
  const upd=()=>{HAIR.preview(B.pv);draw()};
  const buy=()=>{const pr=price(),g=CASINO.game;if(g.bal()<pr.sum){toast("not enough balance – this costs "+pr.sum+" $",2600);return}if(pr.sum)g.addBal(-pr.sum);HAIR.set(B.pv);B.t0=now();try{SND.noise(actx.currentTime,1.1,.05,"highpass",5200,.8)}catch(e){}
   toast(pr.sum?"✂ looking fresh · "+pr.sum+" $":"✂ done",2600);draw()};
  const open=()=>{B.on=true;B.t0=-99;B.o0=now();B.pv={...HAIR.get()};B.mode="h";const[cx,cz]=CH[0];P.x=cx;P.z=cz;P.y=SF;P.yaw=Math.PI/2;P.moving=false;keys.clear();HAIR.preview(B.pv);draw();ui.hidden=false;
   try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}};
  const close=()=>{B.on=false;ui.hidden=true;HAIR.preview(null);const[cx,cz]=CH[0];P.x=cx-.8;P.z=cz;P.y=SF;P.yaw=-Math.PI/2;keys.clear();if(!TOUCH&&!modal&&!document.pointerLockElement)try{const pl=cv.requestPointerLock();pl&&pl.catch&&pl.catch(()=>{})}catch(e){}};
  addEventListener("keydown",e=>{if(!B.on)return;const k=e.key.toLowerCase();e.stopImmediatePropagation();if(k==="e"||k==="escape"){e.preventDefault();if(!e.repeat&&now()-B.o0>.35)close();return}
   if(k==="arrowleft"||k==="a"){e.preventDefault();step(-1)}else if(k==="arrowright"||k==="d"){e.preventDefault();step(1)}else if(k==="arrowup"||k==="w"){e.preventDefault();colStep(-1)}else if(k==="arrowdown"||k==="s"){e.preventDefault();colStep(1)}
   else if(k==="tab"){e.preventDefault();B.mode=B.mode==="h"?"b":"h";draw()}else if(k==="enter"){e.preventDefault();const pr=price(),c0=HAIR.get();if(!(B.pv.h===c0.h&&B.pv.b===c0.b&&B.pv.c===c0.c))buy()}},true);
  INTER.push({b,x:CH[0][0],z:CH[0][1],r:1.1,ok:()=>!B.on&&inB(b,P.x,P.z)&&!driving,label:()=>"get a new look · hair 50 $ · beard 35 $",btn:"Cut",act:open});
  STEPS.push(dt=>{B.k+=((B.on?1:0)-B.k)*Math.min(1,dt*7)});
  return{busy:()=>B.on,ui:()=>B.on,eBtn:()=>false,step:dt=>{P.moving=false;const[cx,cz]=CH[0];P.x=cx;P.z=cz;P.y=SF;P.yaw=Math.PI/2},sitK:()=>B.k,drop:()=>B.k>.01?(.9-.6)*B.k:0,
   cam:()=>{if(!B.on)return null;const[cx,cz]=CH[0];return{e:[cx+1.3,SF+1.78,cz+.25],T:[cx,SF+1.62,cz]}},key:()=>{if(B.on){close();return true}return false}}})();
 MODS.push(BARBER);
