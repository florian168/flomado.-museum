 // ======================= RS MOTORS – Autohaus von Richards (alte Fabrik, Flachdach, Glasfront) =======================
 const CRB=mkB({name:"cars",x0:-33.5,x1:-4,z0:72.5,z1:92.5,H:6.0,RT:6.7,SF:.12,front:"-z",amb:"cars",camMD:5});
 const FAM=(()=>{const b=CRB,SF=b.SF;
  const CARS=[{id:"hatchback",name:"The Three",x:-7.0,paint:"#d6cfbd",top:115,acc:1.18,bars:3,sub:"3-door hatchback"},
   {id:"wagon",name:"The Six Estate",x:-12.6,paint:"#b8955c",top:125,acc:1.05,bars:3,sub:"woody station wagon"},
   {id:"coupe",name:"The Nine GT",x:-18.2,paint:"#b3171d",top:170,acc:1.65,bars:5,sub:"pop-up GT coupé"},
   {id:"pickup",name:"The Four",x:-23.8,paint:"#1f3a5c",top:105,acc:.95,bars:2,sub:"regular-cab pickup"},
   {id:"offroader",name:"The Eleven",x:-29.4,paint:"#33502f",top:110,acc:.88,bars:2,sub:"boxy 4x4"}],PZ=82.6,PRICE=10000;
  CARS.forEach((c,i)=>c.yaw=Math.PI+(i===2?0:(i<2?-.32:.32)));
  /* ai-slop shop: 50 Autos in 5 Reihen à 10, Front zum Eingang (+x) */
  const SLOP=SLOPGEN.list,SCOLX=[-52,-59.5,-67,-74.5,-82];SLOP.forEach((c,i)=>{c.x=SCOLX[Math.floor(i/10)];c.z=39.6+(i%10)*3.1;c.yaw=Math.PI/2;const R=c.R;c.hw=Math.max(R.W,(R.trF||0)+(R.tw||.2)/2,(R.trR||0)+(R.rtw||R.tw||.2)/2)+.05});const ALL=CARS.concat(SLOP);
  const dirty=brickTex(r=>{const g=r();return`rgb(${92+g*30|0},${52+g*16|0},${40+g*12|0})`},"#3b332c",57);
  const dirtyO=cvF(512,512,(x,w,h)=>{x.drawImage(dirty.cv,0,0,256,256,0,0,512,512);const r=R(91);for(let i=0;i<60;i++){const X=r()*w,len=40+r()*300,g=x.createLinearGradient(X,0,X,len);g.addColorStop(0,"rgba(15,12,10,.45)");g.addColorStop(1,"rgba(15,12,10,0)");x.fillStyle=g;x.fillRect(X,0,6+r()*24,len)}
   for(let i=0;i<25;i++){x.fillStyle=`rgba(${r()<.5?60:150},${r()<.5?55:130},${r()<.5?50:110},${.12+r()*.15})`;x.beginPath();x.ellipse(r()*w,r()*h,10+r()*60,6+r()*30,r()*3,0,7);x.fill()}});
  const whiteB=brickTex(r=>{const g=r()*14|0;return`rgb(${214+g},${210+g},${200+g})`},"#b9b3a6",33);
  const conc=cvF(512,512,(x,w,h)=>{const r=R(15);x.fillStyle="#9a9894";x.fillRect(0,0,w,h);for(let i=0;i<6000;i++){const g=120+r()*50|0;x.fillStyle=`rgba(${g},${g},${g-4},.08)`;x.fillRect(r()*w,r()*h,2+r()*5,2+r()*5)}x.fillStyle="rgba(0,0,0,.35)";x.fillRect(0,0,w,2);x.fillRect(0,0,2,h);
   const gr=x.createRadialGradient(w*.6,h*.4,20,w*.6,h*.4,w*.7);gr.addColorStop(0,"rgba(255,255,255,.08)");gr.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=gr;x.fillRect(0,0,w,h)});
  const letters=cvF(2048,384,(x,w,h)=>{x.textAlign="center";x.textBaseline="middle";x.font="900 250px Inter, Arial Black, Arial";for(const[bl,c]of[[40,"rgba(255,70,40,.85)"],[14,"#ff6a3c"],[0,"#fff1e6"]]){x.shadowColor="#ff3d1a";x.shadowBlur=bl;x.fillStyle=c;x.fillText("RS MOTORS",w/2,h/2+10)}});
  const subT=cvF(1024,128,(x,w,h)=>{x.fillStyle="#141414";x.fillRect(0,0,w,h);x.fillStyle="#f2efe6";x.textAlign="center";x.textBaseline="middle";x.font="700 54px Inter, Arial";x.fillText("by Richards  ·  since 1984",w/2,h/2+2)});
  const noteT=cvF(1024,768,(x,w,h)=>{x.fillStyle="#f4efe2";x.fillRect(0,0,w,h);x.fillStyle="#141414";x.fillRect(0,0,w,120);x.fillStyle="#ffcc33";x.font="900 64px Inter, Arial";x.textAlign="center";x.textBaseline="middle";x.fillText("PLEASE NOTE",w/2,62);
   x.fillStyle="#141414";x.font="700 50px Inter, Arial";x.fillText("cosmetic parts · colors · tuning",w/2,220);x.font="500 40px Inter, Arial";x.fillText("are only available for",w/2,300);x.font="900 110px Inter, Arial";x.fillStyle="#b3171d";x.fillText("THE SEVEN",w/2,410);
   x.fillStyle="#141414";x.font="500 38px Inter, Arial";x.fillText("get them at Richards Shop",w/2,530);x.fillText("(main street, next to deluxe)",w/2,585);x.font="italic 500 32px Georgia";x.fillStyle="#555";x.fillText("every car here: 10,000 $ – drive it home today",w/2,690)});
  const famPoster=tex("posters/seven_family.jpg");
  shell(b,{floor:{tex:conc,tu:5,tv:5},facade:{tex:dirtyO,tu:4,tv:4},ext:{tex:dirtyO,tu:4,tv:4},inner:{tex:whiteB,tu:2.2,tv:2.2},ceil:"#1c1d1f",roof:"#262422",
   holes:[[-33.0,-19.95,.5,5.3,"win"],[-19.95,-17.55,0,5.3,"door"],[-17.55,-4.5,.5,5.3,"win"]],holesL:[[77,79.5,2.6,4.4,"win"],[84,86.5,2.6,4.4,"win"]],holesR:[[86,88.5,2.6,4.4,"win"]]});
  const FC=72.625;pane(b,"z",FC,-33.0,-19.95,.5,5.3,"#1d1f22",null,2.6);pane(b,"z",FC,-17.55,-4.5,.5,5.3,"#1d1f22",null,2.6);b.door=slideDoor(b,-19.95,-17.55,FC,2.8,"#1d1f22");pane(b,"z",FC,-19.95,-17.55,2.86,5.3,"#1d1f22");
  bx(b,-33.0,-4.5,2.95,3.0,FC-.07,FC+.07,"#1d1f22",{ext:1});/* Kämpfer */
  // Seitenfenster zugenagelt (alte Fabrik)
  for(const[x,z0,z1,s]of[[b.x0,77,79.5,-1],[b.x0,84,86.5,-1],[b.x1,86,88.5,1]]){for(let k=0;k<4;k++){const y=2.75+k*.42;o(b,G.box,C(M.t(x+s*.03,y,(z0+z1)/2),M.rx((k%2?.04:-.05)),M.s(.04,.3,z1-z0+.3)),k%2?"#6d5a43":"#5a4a38",{ext:1})}bx(b,x-.12,x+.12,2.6,4.4,z0+.02,z1-.02,"#141414")}
  // Schild oben auf dem Dach: Stahlgerüst + Leuchtbuchstaben
  {const y0=6.75,y1=8.85,x0=-28.5,x1=-9;for(const x of[x0+.4,(x0+x1)/2,x1-.4]){o(b,G.box,C(M.t(x,(6.7+y1)/2,73.3),M.s(.12,y1-6.7,.12)),"#2a2a2a",{ext:1});o(b,G.cyl,segM([x,6.7,74.6],[x,y1-.3,73.35],.04),"#2a2a2a",{ext:1})}
   for(const y of[y0,y1])o(b,G.box,C(M.t((x0+x1)/2,y,73.2),M.s(x1-x0,.1,.1)),"#2a2a2a",{ext:1});sign(b,letters,(x0+x1)/2,(y0+y1)/2,73.12,Math.PI,x1-x0,(x1-x0)*384/2048*1.05);EXTL.push([-18.75,6.5,71.0,.8])}
  sign(b,subT,-18.75,6.05,72.46,Math.PI,5.2,.65);
  // Dach: Lüftungs- und Klimaanlagen (Kompaktgeräte, Verflüssiger, Kanäle, Pilz- und Turbinenlüfter)
  {const RT=b.RT,EX={ext:1},MT="#9ea3a8",DK="#3a3d41";
   const fanT=cvF(256,256,(x,w,h)=>{x.fillStyle="#2a2c2f";x.fillRect(0,0,w,h);x.strokeStyle="#8d9297";x.lineWidth=5;for(let r=20;r<124;r+=13){x.beginPath();x.arc(128,128,r,0,7);x.stroke()}for(let k=0;k<8;k++){const a=k/8*Math.PI*2;x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.cos(a)*124,128+Math.sin(a)*124);x.stroke()}x.fillStyle="#555a5f";x.beginPath();x.arc(128,128,16,0,7);x.fill()});
   const louvT=cvF(256,128,(x,w,h)=>{x.fillStyle="#a7acb1";x.fillRect(0,0,w,h);for(let y=6;y<h;y+=10){x.fillStyle="#5f6468";x.fillRect(6,y,w-12,4)}x.strokeStyle="#7d8287";x.lineWidth=4;x.strokeRect(2,2,w-4,h-4)});
   const unit=(cx,cz,w,d,h,fans,rot=0)=>{const R0=C(M.t(cx,RT,cz),M.ry(rot));o(b,G.box,C(R0,M.t(0,.06,0),M.s(w+.2,.12,d+.2)),DK,EX);/* Grundrahmen */
    o(b,G.box,C(R0,M.t(0,.12+h/2,0),M.s(w,h,d)),MT,EX);o(b,G.box,C(R0,M.t(0,.12+h+.02,0),M.s(w+.06,.04,d+.06)),"#8a8f94",EX);
    for(const s of[-1,1]){o(b,G.quad,C(R0,M.t(0,.12+h*.45,s*(d/2+.004)),M.ry(s>0?0:Math.PI),M.s(w*.86,h*.62,1)),[1,1,1],{tex:louvT,ext:1})}
    o(b,G.quad,C(R0,M.t(w/2+.004,.12+h*.45,0),M.ry(Math.PI/2),M.s(d*.8,h*.62,1)),[1,1,1],{tex:louvT,ext:1});
    fans.forEach((fx,i)=>{const fr=Math.min(d,w/fans.length)*.4;o(b,G.cyl48,C(R0,M.t(fx,.12+h+.08,0),M.s(fr*2,.12,fr*2)),DK,EX);o(b,G.quad,C(R0,M.t(fx,.12+h+.141,0),M.rx(-Math.PI/2),M.s(fr*1.9,fr*1.9,1)),[1,1,1],{tex:fanT,ext:1})});
    /* Serviceklappe, Typenschild */o(b,G.box,C(R0,M.t(-w/2-.01,.12+h*.5,0),M.s(.02,h*.6,d*.5)),"#8f9499",EX);o(b,G.box,C(R0,M.t(-w/2-.022,.12+h*.8,d*.3),M.s(.006,.12,.2)),"#e8e4da",EX)};
   const duct=(pts,wd)=>{for(let i=0;i+1<pts.length;i++){const[a1,b1]=[pts[i],pts[i+1]],len=Math.hypot(b1[0]-a1[0],b1[1]-a1[1],b1[2]-a1[2]);o(b,G.box,C(segM(a1,b1,1),M.s(wd,1,wd)),"#b5babe",EX);o(b,G.box,C(M.t(...a1),M.s(wd+.06,wd+.06,wd+.06)),"#9aa0a5",EX)}
    for(let i=0;i+1<pts.length;i++){const[a1,b1]=[pts[i],pts[i+1]];if(a1[1]===b1[1]&&a1[1]<RT+1)for(let k=1;k<4;k++){const f=k/4,x=a1[0]+(b1[0]-a1[0])*f,z=a1[2]+(b1[2]-a1[2])*f;o(b,G.box,C(M.t(x,(RT+a1[1]-wd/2)/2,z),M.s(.05,a1[1]-wd/2-RT,.05)),DK,EX)}}};
   const mush=(x,z,r=.22)=>{o(b,G.cyl16,C(M.t(x,RT+.3,z),M.s(r,.6,r)),"#a9aeb3",EX);o(b,G.cone,C(M.t(x,RT+.68,z),M.s(r*2.6,.16,r*2.6)),"#8a8f94",EX)};
   const turb=(x,z)=>{o(b,G.cyl16,C(M.t(x,RT+.25,z),M.s(.26,.5,.26)),"#a9aeb3",EX);for(let k=0;k<10;k++)o(b,G.box,C(M.t(x,RT+.68,z),M.ry(k/10*Math.PI),M.rz(.25),M.s(.5,.32,.03)),"#c2c6ca",EX);o(b,G.sph8,C(M.t(x,RT+.86,z),M.s(.36,.16,.36)),"#c2c6ca",EX)};
   unit(-25,83,2.6,1.4,1.2,[-.65,.65]);unit(-12,85,2.6,1.4,1.2,[-.65,.65],Math.PI/2);unit(-29.5,90,1.4,1.1,1.0,[0]);unit(-7,90.4,1.4,1.1,1.0,[0]);unit(-17.5,90.6,1.4,1.1,1.0,[0]);
   duct([[-23.6,RT+.95,83],[-20,RT+.95,83],[-20,RT+.95,79],[-20,RT-.1,79]],.5);duct([[-12,RT+.95,83.6],[-12,RT+.95,80],[-12,RT-.1,80]],.45);
   for(const[x,z]of[[-31,78],[-15.5,77.5],[-8,80],[-27.5,87]])mush(x,z);for(const[x,z]of[[-22,88.5],[-6.5,85]])turb(x,z);
   /* Rohre zwischen den Geräten */for(const[a1,b1]of[[[-29.5,RT+.2,89.4],[-25,RT+.2,83.8]],[[-7,RT+.2,89.8],[-12,RT+.2,85.8]],[[-17.5,RT+.2,90],[-12.7,RT+.2,85.6]]])o(b,G.cyl,segM(a1,b1,.035),"#3a3d41",EX)}
  // Halle: Stahlträger unter dem Flachdach, Stützen
  const IW=b.x0+.25,IE=b.x1-.25,IN=b.z0+.25,IS=b.z1-.25;
  for(let z=76;z<IS;z+=5){bx(b,IW,IE,5.55,5.95,z-.1,z+.1,"#3b3f44");bx(b,IW,IE,5.5,5.55,z-.18,z+.18,"#3b3f44");bx(b,IW,IE,5.95,6.0,z-.18,z+.18,"#3b3f44")}
  for(const x of[-26.6,-21.0,-15.4,-9.8])for(const z of[78.6,87.2]){bx(b,x-.12,x+.12,SF,5.5,z-.12,z+.12,"#3b3f44");solid(x-.14,x+.14,z-.14,z+.14,5.5)}
  // Plattformen (fest), LED-Ring, Preistafeln
  const FS={own:[],act:""};try{const j=JSON.parse(localStorage.getItem("flomado_fam")||"{}");if(Array.isArray(j.own))FS.own=j.own;if(j.act)FS.act=j.act}catch(e){}
  const save=()=>{try{localStorage.setItem("flomado_fam",JSON.stringify(FS))}catch(e){}};
  CARS.forEach(c=>{const x=c.x,z=PZ;o(b,G.cyl48,C(M.t(x,SF+.11,z),M.s(5.6,.22,5.6)),"#2b2d31");o(b,G.cyl48,C(M.t(x,SF+.225,z),M.s(5.5,.01,5.5)),"#4a4d52");o(b,G.ringT,C(M.t(x,SF+.12,z),M.s(5.62,5.62,5.62)),[1,1,1],{unlit:1});
   COL.push([x-2.5,x+2.5,z-2.5,z+2.5,SF+.23]);/* Plattform betretbar */COL.push(c.col=[x-.9,x+.9,z-2.3,z+2.3,1.6]);
});
  // Rückwand: Familienplakat, Hinweistafel, Theke, Wartebereich, Fässer
  o(b,G.box,C(M.t(-27,3.0,IS-.03),M.s(2.3,3.2,.05)),"#111");o(b,G.quad,C(M.t(-27,3.0,IS-.06),M.ry(Math.PI),M.s(2.1,2.97,1)),[1,1,1],{tex:famPoster});
  o(b,G.box,C(M.t(-10.5,2.6,IS-.03),M.s(2.9,2.2,.05)),"#111");o(b,G.quad,C(M.t(-10.5,2.6,IS-.06),M.ry(Math.PI),M.s(2.8,2.1,1)),[1,1,1],{tex:noteT});
  bx(b,-20.2,-16.0,SF,1.05,89.4,90.1,"#1e2226");bx(b,-20.25,-15.95,1.05,1.1,89.35,90.15,"#c9ccd0");solid(-20.2,-16.0,89.4,90.1,1.1);bx(b,-18.6,-18.2,1.1,1.2,89.6,89.9,"#111");o(b,G.box,C(M.t(-18.4,1.38,89.75),M.rx(.2),M.s(.42,.28,.03)),"#111");o(b,G.quad,C(M.t(-18.4,1.38,89.73),M.rx(.2),M.ry(Math.PI),M.s(.38,.24,1)),[.5,.75,.9],{unlit:1});
  for(const[x,z]of[[-14.2,88.6],[-13.2,88.6]]){chair(b,x,z,Math.PI,"#202226","#8a1c1c",SF)}roundTable(b,-13.7,87.7,.35,.5,"#c9ccd0","#202226",SF);
  for(const[x,z,c2]of[[-32.6,91.6,"#2f5d8a"],[-31.9,91.7,"#a33a1e"],[-32.5,90.9,"#5a5a52"]]){o(b,G.cyl16,C(M.t(x,SF+.45,z),M.s(.58,.9,.58)),c2);for(const y of[.25,.65])o(b,G.cyl16,C(M.t(x,SF+y,z),M.s(.6,.03,.6)),"#222");solid(x-.3,x+.3,z-.3,z+.3,1.0)}
  bx(b,-6.6,-4.6,SF,SF+.14,90.6,92.0,"#7a6248");solid(-6.6,-4.6,90.6,92.0,.3);plant(b,-5.0,74.0,1.4,"#202226");plant(b,-32.5,74.0,1.4,"#202226");
  // Lampen
  CARS.forEach(c=>{b.lt.push([c.x,5.0,PZ,.85]);o(b,G.cyl16,C(M.t(c.x,5.25,PZ),M.s(.7,.3,.7)),"#2a2d31");o(b,G.cyl16,C(M.t(c.x,5.09,PZ),M.s(.6,.02,.6)),[1,.95,.85],{unlit:1});o(b,G.cyl,segM([c.x,5.4,PZ],[c.x,5.95,PZ],.01),"#111")});
  b.lt.push([-12,4.6,76.0,.45],[-25,4.6,76.0,.45],[-18.1,3.6,89.2,.5],[-27,4.2,88.6,.4],[-10.5,4.2,88.6,.35]);
  // Verkäufer
  NPCS.push((D,t)=>{const typ=Math.max(0,Math.sin(t*.27+2))**3,fg=figure(D,C(M.t(-18.1,SF,90.75),M.ry(Math.PI),M.t(0,1,0),M.rx(.06),M.t(0,-1,0)),[1.1,1.1,1.1],0,0,t,{rc:0,rr:.3+typ*.06*Math.sin(t*11),lr:.3,suit:[hex("#2a3550"),hex("#1c1f26"),hex("#0d0d0d")]});
   D.push({g:G.box,m:C(fg.ch,M.t(0,.46,.122),M.rx(-.1),M.s(.15,.24,.03)),c:hex("#e8e4da")});D.push({g:G.box,m:C(fg.ch,M.t(0,.44,.14),M.rx(-.1),M.s(.036,.21,.012)),c:hex("#c81e1e")})});
  // ---------- Autos: Generator der Seven-Familie (leichte Version), erst nach dem Laden nach und nach gebaut ----------
  const STY={paint:{body:1},glass:{tr:1,a:.42},lens:{tr:1,a:.3},reflector:{lt:"lamp"},lamp:{lt:"lamp"},tailred:{lt:"tail"},amber:{lt:"amb"},reverse:{lt:"rev"}};
  let FBc=null;const figBounds=()=>{if(FBc)return FBc;const tmp=[];const fg=figure(tmp,M.t(0,0,0),[1,1,1],0,0,0,{st:1,dv:1});let mn=9;for(const q of tmp)if(q.g===G.foot)mn=Math.min(mn,q.m[13]);
   return FBc=[mn-.07,fg.hd[13]+.23]};/* Fußsohle / Scheitel (Figur-Einheiten) */
  const MODEL={};let queue=CARS.map(c=>c.id);
  const specFor=c=>({...FamGen.MODELS[c.id],lite:1});
  const buildModel=id=>{const c=CARS.find(q=>q.id===id),spec=specFor(c),car=FamGen.build(spec);finishModel(c,spec,car)};
  const finishModel=(c,spec,car)=>{const id=c.id,MAT=car.materials,body=[],wh=[],sw=[];
   const split=(p,idx)=>{const Pp=p.positions,Nn=p.normals,res=[];let map=new Map(),PP=[],NN=[],II=[];const flush=()=>{if(II.length){const g=mk(PP,NN,new Float32Array(PP.length/3*2),II);delete g.raw;res.push(g)}map=new Map();PP=[];NN=[];II=[]};
    for(let i=0;i<idx.length;i+=3){if(PP.length/3>64990)flush();for(let k=0;k<3;k++){const v=idx[i+k];let j=map.get(v);if(j===undefined){j=PP.length/3;map.set(v,j);PP.push(Pp[3*v],Pp[3*v+1],Pp[3*v+2]);NN.push(Nn[3*v],Nn[3*v+1],Nn[3*v+2])}II.push(j)}}flush();return res};
   for(const p of car.parts)for(const g of p.groups){const m=MAT[g.material],st=STY[m.name]||{},mc=m.name==="paint"?c.paint:m.color,base={hx:mc,c:hex(mc),sh:st.tr?1.4:.35,tr:st.tr,a:st.a,body:st.body,lt:st.lt};let sets=[[g.indices,base]];
    if(m.name==="amber"){const L=[],Rr=[],Pp=p.positions;for(let i=0;i<g.indices.length;i+=3){const x=Pp[3*g.indices[i]]+Pp[3*g.indices[i+1]]+Pp[3*g.indices[i+2]];(x>0?L:Rr).push(g.indices[i],g.indices[i+1],g.indices[i+2])}sets=[[L,{...base,lt:"ambL"}],[Rr,{...base,lt:"ambR"}]]}
    for(const[ix,o2]of sets)for(const gm of split(p,ix)){const t=p.translation;if(p.wheel)wh.push({...o2,g:gm,m:M.t(t[0],t[1],t[2]),wh:[t[0],t[2]],wy:t[1]});else body.push({...o2,g:gm,m0:M.t(t[0],t[1],t[2]),lod:p.name==="interior"||p.name==="badges"||p.name==="steering_wheel"?1:0})}}
   /* Fahrer passend zu Sitz und Dach: Becken hinten auf dem Sitzkissen, Kopf mit Luft unter dem Dach */
   const stP=car.parts.find(p=>p.name==="steering_wheel"),stZ=stP?stP.translation[2]:0,dX=stP?stP.translation[0]:.37,seatZ=stZ-.52,seatTop=.565+(spec.floor-.30);let roof=9;
   for(const p of car.parts){if(p.wheel||p.name==="interior"||p.name==="steering_wheel")continue;const Pp=p.positions,t=p.translation;for(let i=0;i<Pp.length;i+=3){const x=Pp[i]+t[0],y=Pp[i+1]+t[1],z=Pp[i+2]+t[2];if(Math.abs(x-dX)<.16&&Math.abs(z-(seatZ-.12))<.18&&y>seatTop+.3&&y<roof)roof=y}}
   if(car.roofY)roof=car.roofY;if(roof>8)roof=seatTop+1.1;const FB=figBounds(),room=roof-.06,flo=spec.floor+.015;/* Füße über dem Kabinenboden, Kopf unter dem Dach */
   let k=.68,base=seatTop-.02-.98*k;if(base+FB[0]*k<flo)base=flo-FB[0]*k;if(base+FB[1]*k>room)base=Math.max(flo-FB[0]*k,room-FB[1]*k);if(base+FB[1]*k>room){k=Math.max(.5,(room-flo)/(FB[1]-FB[0]));base=flo-FB[0]*k}
   const pel=base+.98*k,pz=seatZ-.1,drv=C(M.t(dX,base,pz),M.s(k,k,k)),eye=[dX,pel+.92*k+.045,pz-.1];
   /* Scheinwerfer/Rücklichter aus der echten Geometrie: Lampen-Vertices vorn bzw. hinten, nach x gruppiert (1, 2, 4 … Lampen je nach Modell) */
   const LV=[],TV=[];for(const p of car.parts){if(p.wheel)continue;const t=p.translation,Pp=p.positions;for(const g of p.groups){const nm=MAT[g.material].name,dst=nm==="lamp"||nm==="reflector"?LV:nm==="tailred"?TV:null;if(!dst)continue;
     const I=g.indices;for(let k=0;k<I.length;k+=3){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;for(let e=0;e<3;e++){const v=I[k+e],x=Pp[3*v]+t[0],y=Pp[3*v+1]+t[1],z=Pp[3*v+2]+t[2];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);z0=Math.min(z0,z);z1=Math.max(z1,z)}dst.push([x0,x1,y0,y1,z0,z1])}}}
   /* Dreiecke als x-Intervalle zusammenfassen: überlappende (±4 cm) gehören zu einer Lampe */
   const clus=(V,f)=>{if(!V.length)return[];let zE=f?-1e9:1e9;for(const v of V)zE=f?Math.max(zE,v[5]):Math.min(zE,v[4]);const U=V.filter(v=>f?v[5]>zE-.9:v[4]<zE+.9).sort((a,b)=>a[0]-b[0]),out=[];
    for(const v of U){const c=out[out.length-1];if(c&&v[0]<=c[1]+.04){c[1]=Math.max(c[1],v[1]);c[2]=Math.min(c[2],v[2]);c[3]=Math.max(c[3],v[3]);c[4]=Math.min(c[4],v[4]);c[5]=Math.max(c[5],v[5])}else out.push(v.slice())}
    return out.map(c=>[(c[0]+c[1])/2,(c[2]+c[3])/2,f?c[5]:c[4],(c[1]-c[0])/2,(c[3]-c[2])/2])};
   const hl=clus(LV,1),tl=clus(TV,0),hlp=hl.length>1?[hl[0],hl[hl.length-1]].map(q=>[q[0],q[1],q[2]+.02]):hl.length&&hl[0][3]>.3?[-1,1].map(sx=>[hl[0][0]+sx*hl[0][3]*.8,hl[0][1],hl[0][2]+.02]):hl.map(q=>[q[0],q[1],q[2]+.02]);
   MODEL[id]={body,wh,sw,drv,eye,hl,tl,hlp,dbg:{roof,seatTop,floor:spec.floor,feet:base+FB[0]*k,head:base+FB[1]*k,k}};if(FS.act===id)useCar()};
  /* ai-slop shop: Autos im Hintergrund bauen (Web Worker mit dem Slop-Generator). Ausstellungsmodell = alles je Material zusammengefasst (wenige Draw-Calls);
     Fahrmodell (Räder einzeln) nur für das eigene Auto. Ersatz ohne Worker: direkt bauen. */
  const DISP={},SQ=[],SB=new Set();let WK=null,wkBusy=false;
  /* Ausstellungsmodell: alles je Material zusammengefasst – im Worker berechnet (Hauptthread lädt nur noch hoch, damit Touch-Eingaben flüssig bleiben) */
  const SLOPMERGE=function(car){const fin=a=>({P:new Float32Array(a.P),N:new Float32Array(a.N),I:new Uint16Array(a.I)}),acc=new Map();
   for(const p of car.parts){const t=p.translation,P=p.positions,N=p.normals,lod=(p.name==="interior"||p.name==="steering_wheel")?1:0;
    for(const g of p.groups){const key=g.material+"_"+lod;let a=acc.get(key);if(!a){a={mi:g.material,lod,ch:[],P:[],N:[],I:[]};acc.set(key,a)}let map=new Map();const ix=g.indices;
     for(let i=0;i<ix.length;i++){if(i%3===0&&a.P.length/3>64990){a.ch.push(fin(a));a.P=[];a.N=[];a.I=[];map=new Map()}const v=ix[i];let j=map.get(v);if(j===undefined){j=a.P.length/3;map.set(v,j);a.P.push(P[3*v]+t[0],P[3*v+1]+t[1],P[3*v+2]+t[2]);a.N.push(N[3*v],N[3*v+1],N[3*v+2])}a.I.push(j)}}}
   const out=[];for(const a of acc.values()){if(a.I.length)a.ch.push(fin(a));for(const c of a.ch)out.push({mi:a.mi,lod:a.lod,P:c.P,N:c.N,I:c.I})}return out};
  const packCar=function(car,drive){const tr=[],disp=SLOPMERGE(car);for(const d of disp)tr.push(d.P.buffer,d.N.buffer,d.I.buffer);let parts=null;
   if(drive)parts=car.parts.map(p=>{const P=new Float32Array(p.positions),N=new Float32Array(p.normals);tr.push(P.buffer,N.buffer);return{name:p.name,wheel:p.wheel,translation:p.translation,positions:P,normals:N,groups:p.groups.map(g=>{const I=Uint32Array.from(g.indices);tr.push(I.buffer);return{material:g.material,indices:I}})}});
   return{res:{disp,parts,materials:car.materials,len:car.len,floor:car.floor,roofY:car.roofY},tr}};
  const UPQ=[];let upBusy=false;
  const upload=()=>{if(!UPQ.length){upBusy=false;return}upBusy=true;const{id,res}=UPQ.shift(),c=ALL.find(q=>q.id===id);
   try{if(!DISP[id]||res.parts==null){const items=[];for(const d of res.disp){const g=mk(d.P,d.N,new Float32Array(d.P.length/3*2),d.I);delete g.raw;const m=res.materials[d.mi],st=STY[m.name]||{},mc=m.name==="paint"?c.paint:m.color;
      items.push({g,hx:mc,c:hex(mc),sh:st.tr?1.4:.35,tr:st.tr,a:st.a,body:st.body,lod:d.lod})}DISP[id]={items}}
    if(res.parts&&(FS.act===id||c.wantDrive)&&!MODEL[id]){c.wantDrive=0;finishModel(c,{floor:res.floor},{parts:res.parts,materials:res.materials,roofY:res.roofY})}}catch(x){console.error(x)}
   setTimeout(upload,TOUCH?90:30)};
  const gotSlop=(id,res)=>{UPQ.push({id,res});if(!upBusy)upload()};
  try{if(window.Worker){const src="const buildSlop="+SLOPGEN.buildSlop.toString()+";const SLOPMERGE="+SLOPMERGE.toString()+";const packCar="+packCar.toString()+";self.onmessage=e=>{const{id,R,drive}=e.data;try{const car=buildSlop(R),pk=packCar(car,drive);self.postMessage({id,res:pk.res},pk.tr)}catch(err){self.postMessage({id,err:String(err)})}};";
   WK=new Worker(URL.createObjectURL(new Blob([src],{type:"text/javascript"})));
   WK.onmessage=e=>{wkBusy=false;const{id,res,err}=e.data;if(res)gotSlop(id,res);else if(err)console.error("slop",id,err);setTimeout(slopNext,TOUCH?120:20)};WK.onerror=e=>{console.error("slop worker",e.message);WK=null;wkBusy=false;setTimeout(slopNext,50)}}}catch(e){WK=null}
  const slopNext=()=>{if(wkBusy||!SQ.length)return;const pri=SQ.indexOf(FS.act);const id=pri>=0?SQ.splice(pri,1)[0]:SQ.shift();const c=ALL.find(q=>q.id===id);
   const drive=FS.act===id||!!c.wantDrive;if(WK){wkBusy=true;WK.postMessage({id,R:c.R,drive})}else{try{gotSlop(id,packCar(SLOPGEN.build(c),drive).res)}catch(e){console.error(e)}setTimeout(slopNext,150)}};
  const slopWant=(id,drive)=>{const c=ALL.find(q=>q.id===id);if(drive){if(MODEL[id])return;c.wantDrive=1;if(DISP[id]||!SB.has(id)){SB.add(id);SQ.unshift(id);slopNext()}return}if(SB.has(id))return;SB.add(id);SQ.push(id);slopNext()};
  const kick=()=>{if(FS.act&&FS.act[0]==="s")slopWant(FS.act,1);if(!queue.length)return;const id=FS.act&&queue.includes(FS.act)?FS.act:queue[0];queue=queue.filter(q=>q!==id);try{buildModel(id)}catch(e){console.error("famgen",id,e)}setTimeout(kick,350)};
  if(typeof FamGen!=="undefined")setTimeout(kick,900);
  const useCar=()=>{const c=ALL.find(q=>q.id===FS.act);if(c&&c.slop&&!MODEL[c.id])slopWant(c.id,1);if(!c||!MODEL[c.id]){window.__famD=null;window.__fam=null;return}window.__famD=MODEL[c.id];window.__fam={top:c.top,acc:c.acc,id:c.id,name:c.name}};useCar();
  b.big=(draw,eye,trPass)=>{if(Math.hypot(eye[0]+18.75,eye[2]-PZ)>70)return;const near=Math.hypot(eye[0]+18.75,eye[2]-PZ)<14;
   for(const c of CARS){const Mo=MODEL[c.id];if(!Mo)continue;const W=C(M.t(c.x,SF+.23,PZ),M.ry(c.yaw)),dn=Math.hypot(eye[0]-c.x,eye[2]-PZ)<9;
    for(const q of Mo.body){if(!!q.tr!==trPass||(q.lod&&!dn))continue;draw(q,M.mul(W,q.m0))}for(const q of Mo.wh){if(!!q.tr!==trPass)continue;draw(q,M.mul(W,q.m))}}};
  // ---------- ai-slop shop: riesige Lagerhalle rechts der rechten Seitenstraße (Erweiterung von RS Motors), 50 Autos ----------
  const SLB=mkB({name:"slop",x0:-90.5,x1:-45.5,z0:36.5,z1:69.5,H:9,RT:9.9,SF:.12,front:"+x",amb:"cars",camMD:6});
  {const w=SLB,SF2=w.SF,EX={ext:1},FX=w.x1-.125,IW=w.x0+.25,IE=w.x1-.25,IN=w.z0+.25,IS=w.z1-.25,STEEL="#3a3f45",YEL="#e8c21a";
   const corr=(base,dark,seed)=>cvF(256,256,(x,W2,H2)=>{const r=R(seed);for(let i=0;i<W2;i+=16){const g=x.createLinearGradient(i,0,i+16,0);g.addColorStop(0,dark);g.addColorStop(.5,base);g.addColorStop(1,dark);x.fillStyle=g;x.fillRect(i,0,16,H2)}
    for(let i=0;i<14;i++){const X=r()*W2,len=30+r()*160,g=x.createLinearGradient(X,0,X,len);g.addColorStop(0,"rgba(120,60,25,.35)");g.addColorStop(1,"rgba(120,60,25,0)");x.fillStyle=g;x.fillRect(X,0,3+r()*6,len)}noiseFill(x,W2,H2,r,.05,900)});
   const corrO=corr("#8c969c","#5d666c",41),corrI=corr("#c9ccc8","#a3a7a4",43);
   shell(w,{floor:{tex:conc,tu:4,tv:4},facade:{tex:corrO,tu:2.5,tv:3},ext:{tex:corrO,tu:2.5,tv:3},inner:{tex:corrI,tu:2.5,tv:3},ceil:"#2a2d31",roof:"#3b3e41",backH:9.6,sideH:9.6,
    holes:[[49,57,0,5.6,"door"],[38.5,47.5,6.4,8.4,"win"],[58.5,67.5,6.4,8.4,"win"]],holesL:[[-86,-50,6.4,8.4,"win"]],holesR:[[-86,-50,6.4,8.4,"win"]]});
   for(const[z0,z1]of[[38.5,47.5],[58.5,67.5]])pane(w,"x",FX,z0,z1,6.4,8.4,"#2a2c30",null,1.5);for(const zc of[w.z0+.125,w.z1-.125])pane(w,"z",zc,-86,-50,6.4,8.4,"#2a2c30",null,1.5);
   /* großes offenes Rolltor (aufgerollt), Führungsschienen, Poller, Rampe */
   o(w,G.cyl16,C(M.t(w.x1-.6,6.0,53),M.rx(Math.PI/2),M.s(.75,8.3,.75)),"#4a4f55");bx(w,w.x1-.7,w.x1-.2,6.0,6.45,48.8,57.2,"#33373b");
   for(const z of[48.9,57.1]){bx(w,w.x1-.4,w.x1-.2,0,5.7,z-.08,z+.08,STEEL);o(w,G.cyl16,C(M.t(w.x1+.5,.55,z+(z<53?-.45:.45)),M.s(.22,1.1,.22)),YEL,EX);o(w,G.cyl16,C(M.t(w.x1+.5,.8,z+(z<53?-.45:.45)),M.s(.23,.12,.23)),"#141414",EX)}
   bx(w,w.x1,w.x1+.06,5.6,6.3,48.6,57.4,"#1b1c1e",EX);bx(w,w.x1,w.x1+1.0,0,.06,48.8,57.2,"#8d8b86",EX);
   for(let k=0;k<8;k++)bx(w,w.x1+.0,w.x1+.07,5.6,5.72,48.6+k*1.1,48.6+k*1.1+.55,k%2?"#141414":YEL,EX);
   /* geschlossene Rolltore links und rechts */
   const slat=cvF(128,128,(x,W2,H2)=>{x.fillStyle="#9aa3a8";x.fillRect(0,0,W2,H2);for(let y=0;y<H2;y+=16){x.fillStyle="#6f777c";x.fillRect(0,y,W2,3);x.fillStyle="#b5bcc0";x.fillRect(0,y+4,W2,2)}});
   for(const[z0,z1]of[[39.5,46.5],[59.5,66.5]]){o(w,G.quad,C(M.t(w.x1+.03,2.5,(z0+z1)/2),M.ry(Math.PI/2),M.s(z1-z0,5,1)),[1,1,1],{tex:slat,ext:1});
    bx(w,w.x1,w.x1+.14,5,5.45,z0-.2,z1+.2,"#33373b",EX);for(const z of[z0-.12,z1+.12])bx(w,w.x1,w.x1+.1,0,5,z-.07,z+.07,"#33373b",EX);bx(w,w.x1,w.x1+.3,0,.04,z0,z1,YEL,EX);sconce(w,w.x1+.03,5.9,(z0+z1)/2,1,0)}
   /* Leuchtschrift + Unterzeile */
   const letT=cvF(2048,384,(x,W2,H2)=>{x.textAlign="center";x.textBaseline="middle";x.font="900 228px Inter, Arial Black, Arial";for(const[bl,c2]of[[46,"rgba(120,255,90,.8)"],[16,"#8dff5a"],[0,"#f4fff0"]]){x.shadowColor="#3dff2a";x.shadowBlur=bl;x.fillStyle=c2;x.fillText("AI-SLOP SHOP",W2/2,H2/2+8)}});
   for(const y of[6.62,8.3])bx(w,w.x1,w.x1+.12,y-.04,y+.04,47.6,58.4,"#2a2a2a",EX);sign(w,letT,w.x1+.14,7.46,53,Math.PI/2,10.8,10.8*384/2048*1.05);
   const subS=cvF(1024,128,(x,W2,H2)=>{x.fillStyle="#141414";x.fillRect(0,0,W2,H2);x.fillStyle="#f2efe6";x.textAlign="center";x.textBaseline="middle";x.font="700 44px Inter, Arial";x.fillText("by RS Motors  ·  50 cars  ·  1,000 $ each",W2/2,H2/2+2)});
   sign(w,subS,w.x1+.08,5.95,53,Math.PI/2,6.6,.82);
   for(const z of[49.5,56.5]){o(w,G.cyl,segM([w.x1,9.3,z],[w.x1+1.1,9.55,z],.03),"#2a2a2a",EX);o(w,G.cone,C(M.t(w.x1+1.15,9.42,z),M.s(.36,.24,.36)),"#2a2a2a",EX);o(w,G.cyl16,C(M.t(w.x1+1.15,9.3,z),M.s(.28,.015,.28)),[1,.95,.85],{unlit:1});EXTL.push([w.x1+1.4,8.4,z,.95])}
   /* Dachaufbauten */for(const[x,z]of[[-58,42],[-72,64],[-80,45]]){bx(w,x-1.2,x+1.2,9.35,10.4,z-.8,z+.8,"#9ea3a8",EX);o(w,G.cyl16,C(M.t(x,10.5,z),M.s(.9,.2,.9)),"#3a3d41",EX)}
   /* Fachwerkbinder, Pfetten, Lichtbänder */
   for(const z of[39.5,45,50.5,56,61.5,67]){bx(w,IW,IE,8.75,8.9,z-.08,z+.08,STEEL);bx(w,IW,IE,7.55,7.68,z-.08,z+.08,STEEL);
    for(let x=IW,k=0;x<IE-.1;x+=1.5,k++){const x2=Math.min(IE,x+1.5);o(w,G.cyl,segM([x,k%2?8.78:7.66,z],[x2,k%2?7.66:8.78,z],.035),STEEL)}
    bx(w,IW,IW+.3,SF2,8.9,z-.15,z+.15,STEEL);if(z<48.4||z>57.6)bx(w,IE-.3,IE,SF2,8.9,z-.15,z+.15,STEEL)}
   for(let x=IW+2;x<IE;x+=4.5)bx(w,x-.06,x+.06,8.9,8.97,IN,IS,STEEL);
   for(let x=-86;x<-48;x+=6.5)for(const z of[42.2,53,63.8])o(w,G.quad,C(M.t(x,8.965,z),M.rx(Math.PI/2),M.s(3.2,1.3,1)),[.72,.8,.88],{unlit:1});
   /* Hallenstrahler: 20 Leuchten, 10 echte Lichter */
   const LX=[-52,-59.5,-67,-74.5,-82];for(const x of LX)for(const z of[42.3,47.8,58.8,64.3]){o(w,G.cyl,segM([x,8.95,z],[x,6.95,z],.008),"#111");o(w,G.cone,C(M.t(x,6.8,z),M.s(.9,.42,.9)),"#2a2d31");o(w,G.cyl16,C(M.t(x,6.6,z),M.s(.64,.02,.64)),[1,.96,.88],{unlit:1})}
   for(const x of LX)for(const z of[45,61.5])w.lt.push([x,6.4,z,1.25]);
   /* Stellplätze: gelbe Linien + Nummern 21–70 auf dem Boden */
   const numT=cvF(1024,512,(x,W2,H2)=>{x.clearRect(0,0,W2,H2);x.fillStyle=YEL;x.textAlign="center";x.textBaseline="middle";x.font="900 74px 'Courier New', monospace";for(let i=0;i<50;i++){x.fillText(String(21+i),(i%10)*102.4+51.2,Math.floor(i/10)*102.4+53)}});
   SLOP.forEach((c,i)=>{const hx=c.len/2+.35,hz=Math.min(1.5,c.hw+.3);for(const[a,b2,z0,z1]of[[c.x-hx,c.x+hx,c.z-hz,c.z-hz+.07],[c.x-hx,c.x+hx,c.z+hz-.07,c.z+hz],[c.x-hx,c.x-hx+.07,c.z-hz,c.z+hz]])bx(w,a,b2,SF2,SF2+.004,z0,z1,YEL);
    const col=i%10,row=Math.floor(i/10);o(w,quadUV(.9,.9,col/10,1-(row+1)/5,(col+1)/10,1-row/5),C(M.t(c.x+hx+.55,SF2+.006,c.z),M.ry(Math.PI/2),M.rx(-Math.PI/2)),[1,1,1],{tex:numT,tr:1});
    COL.push([c.x-c.len/2,c.x+c.len/2,c.z-c.hw+.12,c.z+c.hw-.12,1.5])});
   /* Rückwand: Schwerlastregale mit Kartons und Reifen, Banner */
   for(let z=37.2;z<=68.8;z+=2.8)for(const x of[-90.1,-88.9])bx(w,x-.04,x+.04,SF2,5.2,z-.04,z+.04,"#2f5d8a");
   {const r=R(77);for(const y of[SF2+.12,1.7,3.3,4.9])for(let z=37.2;z<68.7;z+=2.8){if(y>.5)bx(w,-90.15,-88.85,y-.08,y,z,z+2.8,"#d06a2a");for(let k=0;k<3;k++){const zz=z+.5+k*.9;if(y>4.5||r()<.25)continue;
     if(r()<.35){for(let t=0;t<3;t++)o(w,G.cyl16,C(M.t(-89.5,y+.12+t*.24,zz),M.s(.62,.22,.62)),"#151515")}else{const hh=.35+r()*.6;bx(w,-89.9,-89.1+r()*.2,y,y+hh,zz-.38,zz+.38,["#b8925a","#a77f4a","#c9a46b"][Math.floor(r()*3)])}}}}
   solid(-90.2,-88.8,37,69,5.2);
   const banT=cvF(2048,256,(x,W2,H2)=>{x.fillStyle="#141414";x.fillRect(0,0,W2,H2);x.fillStyle=YEL;x.fillRect(0,0,W2,14);x.fillRect(0,H2-14,W2,14);x.fillStyle="#f2efe6";x.textAlign="center";x.textBaseline="middle";x.font="900 120px Inter, Arial";x.fillText("50 CARS · 50 SHAPES · ALL 1,000 $",W2/2,H2/2+6)});
   o(w,G.quad,C(M.t(w.x0+.27,6.7,53),M.ry(Math.PI/2),M.s(16,2,1)),[1,1,1],{tex:banT});
   /* Theke am Eingang + Verkäufer */
   bx(w,-48.2,-46.4,SF2,1.05,66.9,68.9,"#1e2226");bx(w,-48.25,-46.35,1.05,1.1,66.85,68.95,"#c9ccd0");solid(-48.2,-46.4,66.9,68.9,1.1);bx(w,-47.6,-47.2,1.1,1.2,67.6,67.9,"#111");
   o(w,G.box,C(M.t(-47.4,1.38,67.75),M.ry(-Math.PI/2),M.rx(.2),M.s(.42,.28,.03)),"#111");
   NPCS.push((D,t)=>{const typ=Math.max(0,Math.sin(t*.31+1))**3;figure(D,C(M.t(-47.3,SF2,69.05),M.ry(Math.PI),M.t(0,1,0),M.rx(.06),M.t(0,-1,0)),[1.1,1.1,1.1],0,0,t,{rc:0,rr:.3+typ*.06*Math.sin(t*11),lr:.3,suit:[hex("#3c5a3a"),hex("#1c1f26"),hex("#0d0d0d")]})});
   /* Fässer, Pylonen */for(const[x,z,c2]of[[-88.2,37.4,"#2f5d8a"],[-87.6,37.5,"#a33a1e"],[-46.6,37.4,"#5a5a52"],[-46.6,38.1,"#2f5d8a"]]){o(w,G.cyl16,C(M.t(x,SF2+.45,z),M.s(.58,.9,.58)),c2);solid(x-.3,x+.3,z-.3,z+.3,1.0)}
   for(const[x,z]of[[-48.6,49.4],[-48.6,56.6],[-86.5,68.6]]){o(w,G.cone,C(M.t(x,SF2+.35,z),M.s(.36,.7,.36)),"#e8641e");o(w,G.box,C(M.t(x,SF2+.02,z),M.s(.4,.04,.4)),"#222")}
  }
  /* Autos in der Halle zeichnen: nur in Sichtweite und im Bildausschnitt; Innenraum nur aus der Nähe */
  const VISF=(x,y,z,rad)=>{const m=window.__bkVPM;if(!m)return true;const cx=m[0]*x+m[4]*y+m[8]*z+m[12],cy=m[1]*x+m[5]*y+m[9]*z+m[13],cw=m[3]*x+m[7]*y+m[11]*z+m[15];if(cw<-rad)return false;const k=rad*2.6+.05;return cx>-cw-k&&cx<cw+k&&cy>-cw-k&&cy<cw+k};
  SLB.big=(draw,eye,trPass)=>{if(Math.hypot(eye[0]+68,eye[2]-53)>115)return;const far=62;/* auch auf dem Handy alle 50 Autos */
   const vis=[];for(const c of SLOP){if(!DISP[c.id])continue;const dn=Math.hypot(eye[0]-c.x,eye[2]-c.z);if(dn>far||!VISF(c.x,1,c.z,c.len/2+.6))continue;vis.push([dn,c])}
   for(const[dn,c]of vis){const Dm=DISP[c.id],Wm=c.Wm||(c.Wm=C(M.t(c.x,SLB.SF,c.z),M.ry(c.yaw))),near=dn<9;
    for(const q of Dm.items){if(!!q.tr!==trPass||(q.lod&&!near))continue;draw(q,Wm)}}};
  let slopReq=0;STEPS.push(()=>{if(slopReq||Math.hypot(P.x+68,P.z-53)>95)return;slopReq=1;[...SLOP].sort((a,c)=>Math.hypot(P.x-a.x,P.z-a.z)-Math.hypot(P.x-c.x,P.z-c.z)).forEach(c=>slopWant(c.id))});
  // ---------- Datenblatt: "Papier" fährt von unten hoch, Schreibmaschinen-Text; verschwindet beim Weggehen ----------
  const PAPER=(()=>{const css=document.createElement("style");css.textContent=`.specP{position:fixed;left:50%;bottom:0;z-index:6;width:min(430px,62vw);transform:translate(-50%,140%) rotate(-1.2deg);visibility:hidden;transition:transform .55s cubic-bezier(.2,.9,.25,1),visibility 0s .55s;pointer-events:none;
   background:#f4ecd8;background-image:radial-gradient(rgba(120,90,40,.08) 1px,transparent 1px),linear-gradient(#f6efdc,#ebdfc2);background-size:5px 5px,100% 100%;box-shadow:0 -6px 30px rgba(0,0,0,.45);padding:22px 26px 26px;border-radius:3px 3px 0 0;
   font:15px/1.42 'Special Elite','Courier New',Courier,monospace;color:#2a241c;white-space:pre-wrap;letter-spacing:.02em}
   .specP.on{transform:translate(-50%,calc(-1 * (var(--sab) + 124px - var(--gb)))) rotate(-1.2deg);visibility:visible;transition:transform .55s cubic-bezier(.2,.9,.25,1),visibility 0s}.specP .cur{display:inline-block;width:0;position:relative}.specP .cur::after{content:"";position:absolute;left:0;top:-.95em;width:.55em;height:1.15em;background:#2a241c;animation:spB .8s steps(1) infinite}@keyframes spB{50%{opacity:0}}
   .specP .specH{position:absolute;left:0;right:0;top:-30px;text-align:center;font:500 13px Inter,Arial,sans-serif;color:#f4ecd8;text-shadow:0 1px 4px rgba(0,0,0,.9);letter-spacing:.02em;white-space:nowrap}.specP:not(.on) .specH{opacity:0}.specP b{font-weight:700;color:#b3171d!important;-webkit-text-stroke:.6px #b3171d;}.specP b[style]{color:transparent!important;-webkit-text-stroke:0}.specP .x0{font-weight:400;color:#8a1c1c}@media(max-height:520px){.specP{font-size:clamp(8.5px,2.75vh,12px);line-height:1.25;padding:8px 14px 9px;width:auto;max-width:min(400px,54vw);min-height:0}.specP .specH{top:-19px;font-size:10.5px}.specP.on{transform:translate(-50%,calc(-1 * (var(--sab) + 6px))) rotate(-1.2deg)}body.specOn .prompt{left:auto;right:calc(var(--sar) + 16px);bottom:calc(var(--sab) + 160px - var(--gb));transform:none;text-align:right;white-space:normal;max-width:min(240px,28vw)}}
   @media(prefers-reduced-motion:reduce){.specP{transition:none}}`;document.head.append(css);
   const lk=document.createElement("link");lk.rel="stylesheet";lk.href="https://fonts.googleapis.com/css2?family=Special+Elite&display=swap";document.head.append(lk);
   const el=document.createElement("div");el.className="specP";document.body.append(el);let cur=null,txt="",n=0,acc=0,lastT=0;
   const dots=(a,v)=>a+" "+".".repeat(Math.max(2,15-a.length))+" "+v;
   const sheet=c=>{const own=FS.own.includes(c.id),act=FS.act===c.id;return[c.slop?"AI-SLOP SHOP · SPEC SHEET":"RS MOTORS · SPEC SHEET",c.slop?"by RS Motors · 50 cars, all unique":"by Richards · since 1984","--------------------------------",dots("MODEL",c.name.toUpperCase()),dots("TYPE",c.sub),dots("TOP SPEED",c.top+" km/h"),
    dots("ACCELERATION","#".repeat(c.bars)+"-".repeat(5-c.bars)+"  x"+c.acc.toFixed(2)),dots("PRICE","10,000 $"),dots("STATUS",act?"your car":own?"owned":"for sale"),"--------------------------------","note: cosmetics, colors & tuning","      only for THE SEVEN.","",
    TOUCH?(act?"tap to switch back to the Seven":own?"tap to drive the car":"tap to buy the car"):"press E to "+(act?"switch back to the Seven":own?"drive it":"buy it")].join("\n")};
   const tick=()=>{try{if(!SND.ok())return;const t=actx.currentTime,o2=actx.createBufferSource(),f=actx.createBiquadFilter(),g=actx.createGain(),bb=actx.createBuffer(1,600,actx.sampleRate),d=bb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);o2.buffer=bb;f.type="highpass";f.frequency.value=1800;g.gain.value=.12;o2.connect(f);f.connect(g);g.connect(AOUT);o2.start(t)}catch(e){}};
   const render=()=>{el.textContent="";const hn=document.createElement("div");hn.className="specH";hn.textContent="(walk away to make datasheet disappear)";el.append(hn);
    const ps=txt.indexOf("10,000 $"),pe=ps<0?-1:ps+8,seg=(a2,b2,vis)=>{if(b2<=a2)return;const add=(u,v,red)=>{if(v<=u)return;const sp=document.createElement(red?"b":"span");sp.textContent=txt.slice(u,v);if(!vis)sp.style.color="transparent";el.append(sp)};
     if(ps<0){add(a2,b2,0);return}add(a2,Math.min(b2,ps),0);add(Math.max(a2,ps),Math.min(b2,pe),1);add(Math.max(a2,pe),b2,0)};
    seg(0,n,1);const c2=document.createElement("span");c2.className="cur";el.append(c2);seg(n,txt.length,0)};
   return{show(c){if(cur===c)return;cur=c;this.lt=0;txt=sheet(c);n=0;acc=0;render();el.classList.add("on");document.body.classList.add("specOn")},hide(){if(!cur)return;cur=null;el.classList.remove("on");document.body.classList.remove("specOn")},
    refresh(){if(cur){const k=sheet(cur);txt=k;n=Math.min(n,k.length);render()}},
    step(dt){if(!cur||n>=txt.length)return;const tn=performance.now();dt=Math.min(.2,(tn-(this.lt||tn))/1000);this.lt=tn;acc+=dt*(n<4?40:110);let typed=0;while(acc>=1&&n<txt.length){acc-=1;n++;if(txt[n-1]!==" "&&txt[n-1]!=="\n")typed++}if(typed){render();const now2=performance.now();if(now2-lastT>55){tick();lastT=now2}}}}})();
  const nearCar=()=>{if(driving||P.y>1.5||modal)return null;let best=null,bd=3.7;if(inB(b,P.x,P.z)){for(const c of CARS){const d=Math.hypot(P.x-c.x,P.z-PZ);if(d<bd){bd=d;best=c}}return best}
   if(inB(SLB,P.x,P.z)){bd=1.75;for(const c of SLOP){const d=Math.hypot(Math.max(0,Math.abs(P.x-c.x)-c.len/2+.35),Math.max(0,Math.abs(P.z-c.z)-c.hw+.2));if(d<bd){bd=d;best=c}}}return best};
  STEPS.push(dt=>{const c=nearCar();c&&!c.slop?PAPER.show(c):PAPER.hide();PAPER.step(dt)});/* ai-slop shop: kein Datenblatt, nur die Kauf-Taste */
  ALL.forEach(c=>INTER.push({b:c.slop?SLB:b,x:c.x,z:c.slop?c.z:PZ,r:c.slop?c.len/2+2:3.7,ok:()=>nearCar()===c,btn:()=>FS.act===c.id?"Seven":FS.own.includes(c.id)?"Drive":"Buy",
   label:()=>FS.act===c.id?c.name+" is your car · switch back to the Seven":FS.own.includes(c.id)?"use "+c.name+" as your car":"buy "+c.name+" · "+(c.slop?"1,000 $":"10,000 $"),
   act:()=>{if(FS.act===c.id){FS.act="";save();useCar();PAPER.refresh();toast("the Seven is your car again",3200);return}
    if(!FS.own.includes(c.id)){const g=CASINO.game;const pr=c.slop?1000:PRICE;if(g.bal()<pr){toast("not enough balance – "+c.name+" costs "+(c.slop?"1,000 $":"10,000 $"),3000);return}g.addBal(-pr);FS.own.push(c.id);SND.clink()}
    FS.act=c.id;save();useCar();PAPER.refresh();toast(c.name+" is now your car – find it where you parked. Tuning & colors only work on the Seven.",5200)}}));
  return{MODEL,DISP,slopWant,ALL,CARS,SLOP}})();
