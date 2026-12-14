 // ======================= Side B Records (rechts neben der Jazzbar) mit Hörstation =======================
 const RCB=mkB({name:"records",x0:-2,x1:12,z0:72.5,z1:84,H:3.4,RT:4.8,SF:.12,front:"-z",amb:"rec"});
 const REC=(()=>{const b=RCB,SF=b.SF,TEAL="#16484c";
  const checker=cvF(256,256,(x,w,h)=>{for(let j=0;j<4;j++)for(let i=0;i<4;i++){x.fillStyle=(i+j)%2?"#1b1b1d":"#e9e5da";x.fillRect(i*64,j*64,64,64)}const r=R(4);noiseFill(x,w,h,r,.05,1500)});
  const wallT=cvF(256,256,(x,w,h)=>{const r=R(8);x.fillStyle="#e8e0cc";x.fillRect(0,0,w,h);noiseFill(x,w,h,r,.04,1800)});
  const signT=cvF(1024,256,(x,w,h)=>{/* Neon direkt auf der Wand – kein Schildträger */
   const neon=(fn,col,glow)=>{for(const[bl,a2]of[[38,.55],[18,.8],[6,1]]){x.save();x.shadowColor=glow;x.shadowBlur=bl;x.globalAlpha=a2;fn(col);x.restore()}x.save();fn("#fff6fb",1);x.restore()};
   /* Schallplatte als Neon-Ringe */const cx=150,cy=128;neon((c2,core)=>{x.strokeStyle=c2;x.lineWidth=core?3:9;for(const rr of[92,62,30]){x.beginPath();x.arc(cx,cy,rr,0,7);x.stroke()}},"#3df2ff","#00d9ff");
   neon((c2,core)=>{x.lineWidth=core?3:8;x.strokeStyle=c2;x.font="italic 700 128px 'Brush Script MT','Segoe Script',cursive";x.textBaseline="middle";x.strokeText("Side B",280,112)},"#ff3fa4","#ff1f8f");
   neon((c2,core)=>{x.lineWidth=core?2:6;x.strokeStyle=c2;x.font="800 54px Inter, Arial";x.textBaseline="middle";x.letterSpacing="14px";x.strokeText("RECORDS",300,200)},"#3df2ff","#00d9ff")});
  const sl=(t,bg)=>cvF(256,64,(x,w,h)=>{x.fillStyle=bg||"#f4efe2";x.fillRect(0,0,w,h);x.fillStyle="#111";x.textAlign="center";x.textBaseline="middle";x.font="800 30px Inter, Arial";x.fillText(t,w/2,h/2+1)});
  const listenT=cvF(1024,176,(x,w,h)=>{x.textAlign="center";x.textBaseline="middle";x.font="800 92px Inter, Arial";for(const[bl,c]of[[28,"rgba(255,80,140,.9)"],[10,"#ff8fb6"],[0,"#ffe3ee"]]){x.shadowColor="#ff3d7f";x.shadowBlur=bl;x.fillStyle=c;x.fillText("LISTENING STATION",w/2,h/2)}});
  const soonT=cvF(512,512,(x,w,h)=>{x.fillStyle="#101012";x.fillRect(0,0,w,h);x.fillStyle="#f4efe2";x.textAlign="center";x.font="600 44px 'Courier New', monospace";x.fillText("seven minutes",w/2,h/2-20);x.font="700 30px Inter";x.fillStyle="#e8b04a";x.fillText("07 · 07 · 2027",w/2,h/2+40)});
  const COVER={};for(const a of ALBUMS){if(a.id==="unnamed")continue;COVER[a.id]=tex(coverOf(a))}
  const LABEL={};for(const id in COVER){const c=document.createElement("canvas");c.width=c.height=256;const t=gl.createTexture();upT(t,c);const im=new Image();im.onload=()=>{const x=c.getContext("2d");x.fillStyle="#0d0d0e";x.fillRect(0,0,256,256);x.save();x.beginPath();x.arc(128,128,126,0,7);x.clip();x.drawImage(im,0,0,256,256);x.restore();x.fillStyle="#0d0d0e";x.beginPath();x.arc(128,128,9,0,7);x.fill();upT(t,c)};im.src=coverOf(ALBUMS.find(a=>a.id===id));LABEL[id]=t}
  shell(b,{floor:{tex:checker,tu:1.6,tv:1.6},facade:TEAL,ext:{tex:wallT,tu:3,tv:3,c:[.82,.8,.76]},inner:{tex:wallT,tu:3,tv:3},ceil:"#efe9dc",
   holes:[[4.0,6.0,0,2.6,"door"],[-1.2,3.3,.7,2.85,"win"],[6.7,11.2,.7,2.85,"win"]]});
  const FC=72.625;pane(b,"z",FC,-1.2,3.3,.7,2.85,"#0d0d0e");pane(b,"z",FC,6.7,11.2,.7,2.85,"#0d0d0e");b.door=slideDoor(b,4,6,FC,2.6,"#0d0d0e");
  for(const[a,c]of[[-2.02,4.0],[6.0,12.02]])bx(b,a,c,0,.55,72.44,72.5,"#0d0d0e",{ext:1});/* Sockel mit Lücke an der Tür */bx(b,-2.05,12.05,4.7,4.85,72.38,72.8,"#0d0d0e",{ext:1});
  sign(b,signT,5,3.72,72.475,Math.PI,5.2,1.3);/* Halter der Neonröhren */for(const[x,y]of[[3.0,3.3],[3.0,4.15],[4.6,3.95],[7.2,3.95],[6.4,3.3],[8.6,3.3]])o(b,G.cyl,segM([x,y,72.5],[x,y,72.47],.012),"#2a2a2e",{ext:1});
  for(const x of[3.55,6.45])sconce(b,x,2.3,72.47,0,-1);
  // Metallzaun quer über die Gasse zwischen Side B und The Low Note (x 12…16)
  {const z=72.75,x0=12.02,x1=15.98,top=2.2,MC="#25282c",EX={ext:1};for(const x of[x0+.04,x1-.04]){o(b,G.box,C(M.t(x,top/2+.05,z),M.s(.08,top+.1,.08)),MC,EX);o(b,G.sph8,C(M.t(x,top+.13,z),M.s(.1,.1,.1)),MC,EX)}
   for(const y of[.12,top-.08,top*.55])o(b,G.box,C(M.t((x0+x1)/2,y,z),M.s(x1-x0,.045,.03)),MC,EX);
   for(let x=x0+.16;x<x1-.1;x+=.12){o(b,G.cyl,segM([x,.04,z],[x,top+.04,z],.011),MC,EX);o(b,G.cone,C(M.t(x,top+.09,z),M.s(.05,.1,.05)),MC,EX)}
   COL.push([x0,x1,z-.06,z+.06,top+.2])}
  // Schaufenster: Staffeleien mit Covern (von außen sichtbar)
  [["flex",0.1],["visions",2.2],["skull",7.8],["seasons",9.9]].forEach(([id,x])=>{const z=73.2;o(b,G.box,C(M.t(x,1.25,z),M.rx(.12),M.s(.7,.7,.03)),"#111");o(b,G.quad,C(M.t(x,1.25,z-.017),M.rx(.12),M.ry(Math.PI),M.s(.64,.64,1)),[1,1,1],{tex:COVER[id]});
   o(b,G.cyl,segM([x-.25,SF,z+.35],[x-.2,1.6,z+.05],.012),"#5b3a20");o(b,G.cyl,segM([x+.25,SF,z+.35],[x+.2,1.6,z+.05],.012),"#5b3a20");bx(b,x-.45,x+.45,SF,SF+.25,72.85,73.6,"#2b2b2e");solid(x-.45,x+.45,72.85,73.6,1.6)});
  const IW=b.x0+.25,IE=b.x1-.25,IN=b.z0+.25,IS=b.z1-.25,ids=Object.keys(COVER).filter(i=>i!=="seven"),PAL=[[.82,.2,.18],[.15,.3,.55],[.9,.75,.3],[.12,.12,.14],[.3,.55,.35],[.85,.82,.76]];
  /* Hüllen in einer Kiste: Reihe entlang "ax" ("x" oder "z"), Front zeigt nach "face" */
  const sleeves=(cx,cz,len,ax,seed,coverId,faceDir)=>{const r=R(seed),n=Math.floor(len/.04);for(let k=0;k<n;k++){const t=-len/2+.02+k*.04,cc=PAL[r()*6|0],x=ax==="x"?cx+t:cx,z=ax==="z"?cz+t:cz;
    o(b,G.box,C(M.t(x,.89,z),ax==="z"?M.rx(-.18*faceDir):M.rz(.18*faceDir),ax==="z"?M.s(.31,.31,.006):M.s(.006,.31,.31)),cc)}
   if(coverId){const t=-len/2+.01;ax==="z"?o(b,G.quad,C(M.t(cx,.9,cz+t*faceDir*-1),M.rx(-.18*faceDir),M.ry(faceDir>0?Math.PI:0),M.s(.31,.31,1)),[1,1,1],{tex:COVER[coverId]}):0}};
  const genre=(x,y,z,ry,t)=>{o(b,G.quad,C(M.t(x,y,z),M.ry(ry),M.s(1.1,.28,1)),[1,1,1],{tex:sl(t,"#e8b04a")})};
  // linke Wand (+x): lange Plattenwand mit 3 Abteilungen
  {const x0=IE-.8,x1=IE;bx(b,x0,x1,SF,.72,74.2,81.9,"#7a5130");bx(b,x0-.02,x1,.72,.76,74.15,81.95,"#5b3a20");solid(x0,x1,74.2,81.9,.9);
   [["LO-FI",75.45],["SYNTHWAVE",78.05],["TECHNO",80.65]].forEach(([t,z],i)=>{const r=R(i*7+3);for(let k=0;k<26;k++){const zz=z-1.1+k*.085;o(b,G.box,C(M.t(IE-.42,.89,zz),M.rx(-.22),M.s(.31,.31,.006)),PAL[r()*6|0])}
    genre(IE-.02,2.1,z,-Math.PI/2,t)})}
  // rechte Wand (−x): zweite Plattenwand
  {const x0=IW,x1=IW+.8;bx(b,x0,x1,SF,.72,78.6,82.0,"#7a5130");bx(b,x0,x1+.02,.72,.76,78.55,82.05,"#5b3a20");solid(x0,x1,78.6,82.0,.9);
   [["HIP-HOP",79.45],["JAZZ",81.15]].forEach(([t,z],i)=>{const r=R(i*11+5);for(let k=0;k<18;k++){const zz=z-.75+k*.085;o(b,G.box,C(M.t(IW+.42,.89,zz),M.rx(-.22),M.s(.31,.31,.006)),PAL[r()*6|0])}genre(IW+.02,2.1,z,Math.PI/2,t)})}
  // zwei Inseln in der Mitte (Gang zur Hörstation bleibt frei)
  [[2.3,"NEW",["fragments","skull"]],[7.7,"CLASSICS",["flex","full"]]].forEach(([cx,t,cv],i)=>{const cz=77.4,W2=.45,L2=1.1;bx(b,cx-W2,cx+W2,SF,.72,cz-L2,cz+L2,"#7a5130");bx(b,cx-W2-.02,cx+W2+.02,.72,.76,cz-L2-.02,cz+L2+.02,"#5b3a20");solid(cx-W2,cx+W2,cz-L2,cz+L2,.9);
   const r=R(i*5+9);for(let k=0;k<24;k++){const zz=cz-L2+.12+k*.085;o(b,G.box,C(M.t(cx,.89,zz),M.rx(-.22),M.s(.31,.31,.006)),PAL[r()*6|0])}
   cv.forEach((id,j)=>{o(b,G.quad,C(M.t(cx+(j?.0:0),1.2+j*0,cz-L2-.01+j*0),M.ry(Math.PI),M.t(j?.18:-.18,0,0),M.s(.34,.34,1)),[1,1,1],{tex:COVER[id]})});
   o(b,G.box,C(M.t(cx,1.2,cz-L2+.03),M.s(.8,.42,.02)),"#111");o(b,G.cyl,segM([cx,.76,cz-L2+.03],[cx,1.0,cz-L2+.03],.015),"#111");o(b,G.quad,C(M.t(cx,.5,cz-L2-.006),M.ry(Math.PI),M.s(.7,.18,1)),[1,1,1],{tex:sl(t)})});
  // Kasse vorn rechts (−x, beim Eingang)
  bx(b,IW+.5,IW+1.15,SF,1.0,74.4,77.6,"#2b2b2e");bx(b,IW+.45,IW+1.2,1.0,1.04,74.35,77.65,"#5b3a20");solid(IW+.5,IW+1.15,74.4,77.6,1.04);
  bx(b,IW+.7,IW+1.0,1.04,1.14,75.6,76.0,"#111");o(b,G.box,C(M.t(IW+.85,1.3,75.8),M.ry(-Math.PI/2),M.rx(-.3),M.s(.32,.22,.03)),"#111");o(b,G.quad,C(M.t(IW+.87,1.3,75.8),M.ry(Math.PI/2),M.rx(-.3),M.s(.28,.18,1)),[.55,.85,.75],{unlit:1});
  o(b,G.quad,C(M.t(IW+1.19,.6,76),M.ry(Math.PI/2),M.s(1.2,.3,1)),[1,1,1],{tex:sl("PAY HERE")});
  // Hörstation hinten mittig: Konsole, Plattenspieler, Boxen, Neon, Cover-Reihe, Bodenmarkierung
  const LX=5,LZ=IS-.42;bx(b,3.5,6.5,SF,.92,IS-.8,IS,"#7a5130");bx(b,3.48,6.52,.92,.96,IS-.82,IS,"#3a2616");solid(3.5,6.5,IS-.8,IS,1.0);
  bx(b,LX-.24,LX+.24,.96,1.06,LZ-.22,LZ+.22,"#1b1b1d");o(b,G.cyl16,C(M.t(LX,1.065,LZ),M.s(.33,.012,.33)),"#3a3a3e");
  for(const s2 of[-1,1]){const x=LX+s2*1.1;bx(b,x-.17,x+.17,.96,1.55,IS-.55,IS-.2,"#151517");o(b,G.cyl16,C(M.t(x,1.36,IS-.56),M.rx(Math.PI/2),M.s(.2,.01,.2)),"#333");o(b,G.cyl16,C(M.t(x,1.12,IS-.56),M.rx(Math.PI/2),M.s(.1,.01,.1)),"#333")}
  sign(b,listenT,LX,2.95,IS-.03,Math.PI,3.6,.62);/* kein Glühpunkt vor der Schrift */
  ALBUMS.filter(a=>a.id!=="unnamed"&&a.id!=="seven").forEach((a,i)=>{const x=LX+(i-2.5)*.95,y=2.05,z=IS-.03;o(b,G.box,C(M.t(x,y,z),M.s(.8,.8,.03)),"#111");o(b,G.quad,C(M.t(x,y,z-.02),M.ry(Math.PI),M.s(.74,.74,1)),[1,1,1],{tex:COVER[a.id]})});
  o(b,G.ringT,C(M.t(LX,SF+.012,IS-1.45),M.s(1.4,1.4,1.4)),[1,.35,.6],{unlit:1});o(b,G.quad,C(M.t(LX,SF+.011,IS-1.45),M.ry(Math.PI),M.rx(-Math.PI/2),M.s(.9,.22,1)),[1,1,1],{tex:sl("LISTEN HERE","#ff8fb6")});
  // Poster, Pflanzen
  plant(b,IE-.45,IS-.45,1.2,"#2b2b2e");plant(b,IW+.45,IS-.45,1.2,"#2b2b2e");plant(b,IE-.45,73.4,1.0,"#2b2b2e");
  b.lt.push([2.3,2.9,77.4,.42],[7.7,2.9,77.4,.42],[LX,2.9,IS-1.2,.6],[IE-.7,2.8,76.2,.35],[IE-.7,2.8,80.4,.35],[IW+.7,2.8,80.3,.35],[IW+.9,2.8,76,.35],[1.1,2.6,73.6,.3],[9,2.6,73.6,.3],[5,3.0,75,.3]);
  for(const[x,z]of[[2.3,77.4],[7.7,77.4],[LX,IS-1.2]]){o(b,G.cyl16,C(M.t(x,3.2,z),M.s(.5,.06,.5)),"#111");o(b,G.cyl,segM([x,3.38,z],[x,3.23,z],.006),"#111");o(b,G.cyl16,C(M.t(x,3.165,z),M.s(.44,.01,.44)),[1,.92,.78],{unlit:1})}
  // Verkäuferin hinter der Kasse
  NPCS.push((D,t)=>{const typ=Math.max(0,Math.sin(t*.3+1))**3;figure(D,C(M.t(IW+.18,SF,76+Math.sin(t*.11)*.5),M.ry(Math.PI/2),M.t(0,1,0),M.rx(.08),M.t(0,-1,0)),[1.1,1.1,1.1],0,0,t,{rc:0,rr:.3+typ*.05*Math.sin(t*12),lr:.3,suit:[hex("#c0392b"),hex("#1f2a44"),hex("#f2f2f2")]})});
  // ---------- Hörstation: Album wählen, Platte dreht sich, Vorschau läuft ----------
  const S={ui:false,id:null,t0:0,arm:0},el=new Audio();el.loop=true;el.preload="none";el.setAttribute("playsinline","");let src=null,gn=null;
  const route=()=>{if(src||!actx||!AOUT)return;try{src=actx.createMediaElementSource(el);gn=actx.createGain();gn.gain.value=.9;src.connect(gn);gn.connect(AOUT)}catch(e){}};
  const play=id=>{const a=ALBUMS.find(q=>q.id===id);if(id==="seven"&&!released()){toast("seven minutes is still sealed – out 07.07.2027",3500);return}route();S.id=id;S.t0=now();el.src="audio/trunk/"+id+".mp3";el.currentTime=0;if(musicOn){const p=el.play();p&&p.catch&&p.catch(()=>{})}draw();toast("now playing: "+a.title,2500)};
  const stop=()=>{S.id=null;try{el.pause()}catch(e){}draw()};
  const css=document.createElement("style");css.textContent=`.recUI .row img{width:38px;height:38px;border-radius:4px;object-fit:cover;display:block}.recUI .row button{padding:5px 10px 5px 5px;gap:8px}.recUI .row button.on{outline:3px solid #e8b04a}.recUI .row{max-width:min(940px,96vw)}
   @media(max-height:460px){.recUI .row img{width:28px;height:28px}.recUI .row button{min-height:34px;font-size:12px}}`;document.head.append(css);
  const ui=document.createElement("div");ui.className="casUI recUI";ui.hidden=true;document.body.append(ui);
  const draw=()=>{ui.innerHTML="";const st=document.createElement("div");st.className="st";st.textContent=S.id?"♪ now playing: "+ALBUMS.find(a=>a.id===S.id).title:"LISTENING STATION · "+(TOUCH?"tap an album to play it":"press 1–6 to play an album");ui.append(st);const row=document.createElement("div");row.className="row";const row2=document.createElement("div");row2.className="row";
   ALBUMS.filter(a=>a.id!=="unnamed"&&a.id!=="seven").forEach((a,i)=>{const bt=document.createElement("button");bt.className="ghost"+(S.id===a.id?" on":"");bt.tabIndex=-1;bt.onmousedown=e=>e.preventDefault();const im=document.createElement("img");im.src=coverOf(a);bt.append(im,document.createTextNode((TOUCH?"":"("+(i+1)+") ")+a.title));bt.onclick=e=>{e.stopPropagation();play(a.id)};(i<3?row:row2).append(bt)});ui.append(row,row2);
   const r2=document.createElement("div");r2.className="row";const mk2=(t,fn,cls)=>{const e=document.createElement("button");e.className=cls||"ghost";e.textContent=t;e.tabIndex=-1;e.onmousedown=ev=>ev.preventDefault();e.onclick=ev=>{ev.stopPropagation();fn()};return e};
   r2.append(mk2(TOUCH?"stop":"stop (0)",stop),mk2(TOUCH?"close":"close (E)",close,"exitR"));ui.append(r2)};
  const open=()=>{S.ui=true;draw();ui.hidden=false;P.moving=false;keys.clear()};
  const close=()=>{S.ui=false;ui.hidden=true;if(S.id)stop();/* Verlassen beendet den Song */if(!TOUCH&&!modal&&!document.pointerLockElement)try{const pl=cv.requestPointerLock();pl&&pl.catch&&pl.catch(()=>{})}catch(e){}};
  addEventListener("keydown",e=>{if(!S.ui)return;const k=e.key;if(/^[1-6]$/.test(k)){e.stopImmediatePropagation();const a=ALBUMS.filter(q=>q.id!=="unnamed"&&q.id!=="seven")[+k-1];if(a)play(a.id)}else if(k==="0"){e.stopImmediatePropagation();stop()}},true);
  INTER.push({b,x:LX,z:IS-1.45,r:1.5,ok:()=>!S.ui&&inB(b,P.x,P.z),label:()=>S.id?"listening station · change the record":"listening station · play an album",btn:"Listen",act:open});
  STEPS.push(dt=>{const inside=inB(b,P.x,P.z);if(S.ui&&Math.hypot(P.x-LX,P.z-(IS-1.45))>2.4)close();if(S.id&&!inside){stop()}S.arm+=((S.id?1:0)-S.arm)*Math.min(1,dt*2);if(gn&&actx)gn.gain.setTargetAtTime(musicOn?.9:0,actx.currentTime,.2)});
  b.dyn=(out,t,eye)=>{if(Math.hypot(eye[0]-LX,eye[2]-LZ)>14)return;const spin=S.id?(now()-S.t0)*3.49:0,disc=C(M.t(LX,1.08,LZ),M.ry(-spin));
   out.push([{g:G.cyl16,c:col("#0d0d0e")},C(disc,M.s(.3,.006,.3))]);out.push([{g:G.cyl16,c:col("#1c1c1f")},C(disc,M.t(0,.001,0),M.s(.22,.006,.22))]);
   if(S.id)out.push([{g:G.quad,c:[1,1,1],tex:LABEL[S.id]},C(disc,M.t(0,.0042,0),M.rx(-Math.PI/2),M.s(.2,.2,1))]);else out.push([{g:G.cyl16,c:col("#e8b04a")},C(disc,M.t(0,.0045,0),M.s(.1,.002,.1))]);
   const piv=[LX+.18,1.1,LZ+.16],ang=-.25-S.arm*.42;out.push([{g:G.cyl,c:col("#c9ccd0")},C(M.t(...piv),M.ry(ang),M.t(0,0,-.13),M.rx(Math.PI/2),M.s(.012,.26,.012))]);out.push([{g:G.cyl16,c:col("#333")},C(M.t(...piv),M.s(.05,.05,.05))])};
  return{ui:()=>S.ui&&TOUCH,busy:()=>S.ui,step:dt=>{P.moving=false},eBtn:()=>false,key:()=>{if(S.ui){close();return true}return false}}})();
 MODS.push(REC);
