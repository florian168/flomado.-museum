 // ======================= NPC-Verkehr auf der Hauptstraße + Zebrastreifen in der Mitte (seit 14.12.2026 live) =======================
 // Rechtsverkehr: Richtung +x fährt auf z 25,75, Richtung −x auf z 22,25. 40 km/h, mit Licht, 6 Autos auf einer 600-m-Schleife (Wechsel im Nebel).
 // Autos halten, wenn ein Avatar (Spieler oder anderer Spieler zu Fuß) an einem Zebrastreifen oder auf der Kreuzung steht,
 // fahren hinter Autos her und überholen geparkte Autos, wenn die Gegenspur frei ist.
 {const VMAX=40/3.6,LOOP=300,SZ0=20.5,SZ1=27.5,HOME={1:25.75,"-1":22.25},ZEB=1.3,ACC=3.2,DEC=4.5;
  // ---- Zebrastreifen vor dem Museum (x = 0), gleiche Machart wie an den Kreuzungen ----
  const zb=mkB({name:"zebra",virt:1,x0:-3,x1:3,z0:17.5,z1:30.5,H:0,SF:0});
  for(let z=SZ0+.35;z<SZ1-.3;z+=1)bx(zb,-ZEB,ZEB,.035,.047,z,z+.5,"#eeebe3",{ext:1});
  {const tex=cvF(512,512,(x,W,H)=>{x.fillStyle="#e8e8e4";x.fillRect(0,0,W,H);x.fillStyle="#0b5bb5";x.fillRect(14,14,W-28,H-28);
    x.fillStyle="#fff";x.beginPath();x.moveTo(W/2,62);x.lineTo(W-52,H-66);x.lineTo(52,H-66);x.closePath();x.fill();
    x.fillStyle="#111";for(let i=0;i<5;i++){const x0=128+i*54;x.beginPath();x.moveTo(x0,H-92);x.lineTo(x0+34,H-92);x.lineTo(x0+26,H-118);x.lineTo(x0-8,H-118);x.closePath();x.fill()}/* Zebrastreifen */
    x.lineCap="round";x.lineJoin="round";x.strokeStyle="#111";x.beginPath();x.arc(W/2+14,186,25,0,7);x.fill();
    x.lineWidth=26;x.beginPath();x.moveTo(W/2+6,222);x.lineTo(W/2-8,300);x.stroke();/* Rumpf */
    x.lineWidth=20;x.beginPath();x.moveTo(W/2-8,300);x.lineTo(W/2-34,340);x.lineTo(W/2-62,376);x.moveTo(W/2-8,300);x.lineTo(W/2+22,336);x.lineTo(W/2+42,378);/* Beine */
    x.moveTo(W/2+4,234);x.lineTo(W/2-30,262);x.lineTo(W/2-46,296);x.moveTo(W/2+4,234);x.lineTo(W/2+36,258);x.lineTo(W/2+56,288);x.stroke()});/* Arme */
   // Schild 350 rechts vor dem Überweg, je Fahrtrichtung eins
   for(const[x,z,ry]of[[-2.1,28.75,-Math.PI/2],[2.1,19.25,Math.PI/2]]){o(zb,G.cyl,segM([x,0,z],[x,2.5,z],.035),"#8c9096",{ext:1});
    o(zb,G.box,C(M.t(x,2.25,z),M.ry(ry),M.t(0,0,.055),M.s(.6,.6,.03)),"#d9dbde",{ext:1});
    o(zb,G.quad,C(M.t(x,2.25,z),M.ry(ry),M.t(0,0,.073),M.s(.6,.6,1)),[.92,.92,.92],{tex,unlit:1});COL.push([x-.08,x+.08,z-.08,z+.08,3])}}
  // ---- Haltezonen: Zebrastreifen (x ±46, ±36, 0) und die Kreuzungen bei x = ±41 ----
  const ZONES=[];
  for(const xc of[-46,-36,0,36,46])ZONES.push({d0:xc-ZEB-.7,d1:xc+ZEB+.7,z0:SZ0-1.6,z1:SZ1+1.6,s0:xc-ZEB,s1:xc+ZEB});
  for(const s of[-1,1]){const a=s*37.5,b=s*44.5;ZONES.push({d0:Math.min(a,b),d1:Math.max(a,b),z0:SZ0-1,z1:SZ1+1,s0:s>0?34.7:-47.3,s1:s>0?47.3:-34.7})}
  // ---- Autos ----
  const F=FAM,lenOf=(c,Mo)=>{if(c.len)return c.len;let a=1e9,b=-1e9;for(const q of Mo.wh){a=Math.min(a,q.wh[1]);b=Math.max(b,q.wh[1])}return b>a?b-a+1.9:4.4};
  // Startverteilung zufällig: Richtung je Auto ausgewürfelt, Abstand in der Spur mind. 25 m
  const START=[];for(let i=0;i<6;i++){let dir,x,k=0;do{dir=Math.random()<.5?1:-1;x=(Math.random()*2-1)*(LOOP-20);k++}while(k<50&&START.some(q=>q[0]===dir&&Math.abs(q[1]-x)<25));START.push([dir,x])}
  const NPC=START.map(([dir,x],i)=>({dir,x,hold:0,z:HOME[dir],v:VMAX,h:dir*Math.PI/2,spin:0,c:null,L:4.4,hw:.95,wait:0,pass:null,
   cb:[1e4,1e4,1e4,1e4],col:[1e4,1e4,1e4,1e4],fc:[[1.1,1.1,1.1],[.9,1,1.15],[1.15,1,.9],[1,1.1,1],[1.1,.95,1.05],[.95,.95,.95]][i]}));
  for(const n of NPC){CARBOX.push(n.cb);COL.push(n.col)}
  window.__traffic=NPC;
  const eyeP=()=>CAMV&&CAMV.e?CAMV.e:[P.x,0,P.z];
  const pick=n=>{const used=new Set(NPC.map(q=>q.c&&q.c.id)),pool=F.ALL.filter(c=>{const Mo=F.MODEL[c.id];return Mo&&Mo.wh&&Mo.wh.length&&!used.has(c.id)});
   if(!pool.length)return;const slop=pool.filter(c=>c.slop),src=slop.length&&Math.random()<.65?slop:pool,c=src[Math.floor(Math.random()*src.length)],Mo=F.MODEL[c.id];
   n.c=c;n.L=lenOf(c,Mo);n.hw=c.hw||.95;let a=1e9,b=-1e9;for(const q of Mo.wh){a=Math.min(a,q.wh[1]);b=Math.max(b,q.wh[1])}
   n.fz=c.len?c.len/2:b+.95;n.rz=c.len?-c.len/2:a-.95};
  // Fahrmodelle der Slop-Autos nach und nach bestellen (max. 10, der Worker baut sie im Hintergrund)
  let asked=0,tAsk=4;const ask=()=>{if(asked>=10)return;const free=F.SLOP.filter(c=>!F.MODEL[c.id]&&!c.wantDrive);if(!free.length)return;asked++;F.slopWant(free[Math.floor(Math.random()*free.length)].id,1)};
  STEPS.push(dt=>{dt=Math.min(dt||0,.1);if(!dt)return;
   tAsk-=dt;if(tAsk<0){tAsk=asked<3?2.5:12;ask()}
   const e=eyeP();
   // Avatare zu Fuß
   const peds=[];if(!driving&&P.y<2.5)peds.push([P.x,P.z]);
   try{for(const p of MP.peers.values()){const b=p.r||p.b;if(b&&!(b[8]&8)&&b[1]<2.5)peds.push([b[0],b[2]])}}catch(_){}
   // andere Autos: eigenes (fahrend oder geparkt), die der anderen Spieler, die NPCs
   const cars=[];try{if(CAR&&!(CAR.y>1))cars.push({x:CAR.x,z:CAR.z,hl:2.3,st:Math.hypot(CAR.vx||0,CAR.vz||0)<.6,id:"me"})}catch(_){}
   try{for(const p of MP.peers.values()){const c=peerCar(p);if(c)cars.push({x:c.x,z:c.z,hl:2.3,st:true,id:p})}}catch(_){}
   for(const n of NPC)if(n.c)cars.push({x:n.x,z:n.z,hl:n.L/2,st:n.v<.3,id:n,npc:1});
   for(const n of NPC){
    // wartet unsichtbar am Rand (im Nebel) – zufällige Pausen ergeben mal Lücken, mal Kolonnen, mal mehrere aus einer Richtung
    if(n.hold>0||!n.c){n.cb[0]=n.cb[1]=n.col[0]=n.col[1]=1e4;n.hold-=dt;if(n.hold>0)continue;
     if(NPC.some(o=>o!==n&&o.c&&o.hold<=0&&o.dir===n.dir&&Math.abs(o.x-n.x)<30)){n.hold=1.5;continue}
     if(!n.c){pick(n);if(!n.c){n.hold=2;continue}}}
    const d=n.dir,hl=n.L/2,front=n.x+d*hl,home=HOME[d];let lim=VMAX,block=null;
    const stopAt=s=>{lim=Math.min(lim,Math.sqrt(2*DEC*Math.max(0,s)))};
    // Autos vor uns in derselben Spur
    for(const o of cars){if(o.id===n)continue;if(n.pass&&o.id===n.pass.id&&Math.abs(n.z-home)>1.9)continue;if(Math.abs(o.z-n.z)>2.0)continue;
     const s=(o.x-n.x)*d;if(s<=0||s>80)continue;const gap=s-hl-o.hl-2.2;if(gap<-1.5)continue;stopAt(gap);if(gap<7&&o.st&&!o.npc)block=o}
    // Avatar direkt in der Spur vor uns
    for(const[px,pz]of peds){if(Math.abs(pz-n.z)>2.4)continue;const s=(px-n.x)*d;if(s<hl-1||s>50)continue;stopAt(s-hl-3)}
    // Avatar am oder auf dem Zebrastreifen / auf der Kreuzung → vor der Haltelinie anhalten
    for(const zn of ZONES){if(!peds.some(([px,pz])=>px>zn.d0&&px<zn.d1&&pz>zn.z0&&pz<zn.z1))continue;
     const s=((d>0?zn.s0:zn.s1)-front)*d-1.2;if(s<-.6)continue;/* schon drauf → weiterfahren */if(n.v*n.v/(2*Math.max(s,.05))>9&&!n.zs)continue;/* zu spät zum Bremsen */
     stopAt(s);n.zs=1}
    if(lim>=VMAX-.01)n.zs=0;
    // Überholen: steht hinter einem geparkten Auto (Spieler) > 3 s und die Gegenspur ist frei
    if(!n.pass&&block&&n.v<.4){n.wait+=dt;if(n.wait>3){const z2=HOME[-d];
      const free=!cars.some(o=>o.id!==n&&o.id!==block.id&&Math.abs(o.z-z2)<2.3&&(o.x-n.x)*d>-10&&(o.x-n.x)*d<90)&&!peds.some(([px,pz])=>Math.abs(pz-z2)<2.6&&(px-n.x)*d>-4&&(px-n.x)*d<40);
      if(free){n.pass={id:block.id,x:block.x,hl:block.hl};n.wait=0}}}else if(!block)n.wait=0;
    if(n.pass){lim=Math.min(lim,9);if((n.pass.x-n.x)*d<-(hl+n.pass.hl+4))n.pass=null}
    const zt=n.pass?HOME[-d]:home;
    // Geschwindigkeit, Spurwechsel, Position
    n.brk=lim<n.v-.2;n.lim=lim;
    n.v=n.v<lim?Math.min(lim,n.v+ACC*dt):Math.max(lim,n.v-11*dt);
    const dz=zt-n.z,vz=Math.max(-1.6-.2*n.v,Math.min(1.6+.2*n.v,dz*1.4));n.z+=Math.abs(dz)<.01?dz:vz*dt;
    n.x+=d*n.v*dt;n.h=Math.atan2(d*Math.max(n.v,4),Math.abs(dz)<.01?0:vz);n.spin+=n.v*dt/.33;
    if(n.x*d>LOOP){const nd=Math.random()<.5?1:-1;n.dir=nd;n.x=-LOOP*nd;n.z=HOME[nd];n.h=nd*Math.PI/2;n.pass=null;n.wait=0;n.v=VMAX;n.c=null;n.hold=1+(-Math.log(1-Math.random()))*10;continue}
    const cx=Math.max(.2,hl-.3);n.cb[0]=n.x-cx;n.cb[1]=n.x+cx;n.cb[2]=n.z-.1;n.cb[3]=n.z+.1;
    n.col[0]=n.x-hl;n.col[1]=n.x+hl;n.col[2]=n.z-n.hw;n.col[3]=n.z+n.hw}});
  const LC={lamp:[1.6,1.5,1.3],tail:[.75,.05,.04],brake:[1.5,.1,.06]};
  // Lichtkegel: weich, hell am Auto (unten im Bild), nach vorn breiter und schwächer, ohne harte Kanten
  const BEAM=cvF(128,256,(x,W,H)=>{const im=x.createImageData(W,H),d=im.data,sm=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)};
    for(let y=0;y<H;y++){const t=(H-1-y)/(H-1),hw=.2+.8*t,fall=sm(0,.1,t)*Math.pow(1-t,1.6);for(let xx=0;xx<W;xx++){const u=Math.abs((xx+.5)/W*2-1)/hw,side=u>=1?0:Math.pow(1-u*u,1.5),k=(y*W+xx)*4;
     d[k]=d[k+1]=d[k+2]=255;d[k+3]=Math.round(255*fall*side)}}x.putImageData(im,0,0)});
  const GLOW=cvF(128,128,(x,W,H)=>{const g=x.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,W,H)});
  NPCS.push((D,t)=>{const e=eyeP();
   for(const n of NPC){if(!n.c)continue;const Mo=F.MODEL[n.c.id];if(!Mo)continue;const dc=Math.hypot(e[0]-n.x,e[2]-n.z);if(dc>150)continue;
    const W=C(M.t(n.x,0,n.z),M.ry(n.h)),near=dc<15;
    for(const q of Mo.body){if(q.lod&&!near)continue;const m=M.mul(W,q.m0);
     if(q.lt==="lamp")D.push({...q,c:LC.lamp,unlit:1,tr:0,a:1,m,nm:null});else if(q.lt==="tail")D.push({...q,c:n.brk||n.v<.5?LC.brake:LC.tail,unlit:1,tr:0,a:1,m,nm:null});else D.push({...q,m,nm:null})}
    /* je echter Lampe: Lichthof an der Lampe + weicher Lichtkegel auf der Straße; Rücklichter: roter Schein */
    const hl=Mo.hl||[],nh=hl.length,bw=nh>1?2.4:3.2,ba=nh>2?.28:nh>1?.4:.6;
    for(const q of hl){const hx=Math.max(.22,Math.min(1.8,q[3]*2.4+.12)),hy=Math.max(.2,Math.min(.6,q[4]*2.6+.1));if(dc<60)D.push({g:G.quad,m:C(W,M.t(q[0],q[1],q[2]+.04),M.s(hx,hy,1)),c:[1,.95,.82],tex:GLOW,unlit:1,tr:1,a:.75,nm:null});
     D.push({g:G.quad,m:C(W,M.t(q[0]*.6,.045,q[2]+3.1),M.rx(-Math.PI/2),M.s(Math.max(bw,q[3]*2+1.6),-7,1)),c:[1,.94,.8],tex:BEAM,unlit:1,tr:1,a:ba,nm:null})}
    const br=n.v<.5||n.brk;for(const q of Mo.tl||[]){const hx=Math.max(.18,Math.min(1.6,q[3]*2.4+.1)),hy=Math.max(.16,Math.min(.5,q[4]*2.4+.08));if(dc<60)D.push({g:G.quad,m:C(W,M.t(q[0],q[1],q[2]-.04),M.ry(Math.PI),M.s(hx,hy,1)),c:[1,.12,.08],tex:GLOW,unlit:1,tr:1,a:br?.85:.45,nm:null});
     D.push({g:G.quad,m:C(W,M.t(q[0],.045,q[2]-.6),M.rx(-Math.PI/2),M.s(1.3,1.3,1)),c:[1,.15,.1],tex:GLOW,unlit:1,tr:1,a:br?.4:.2,nm:null})}
    for(const q of Mo.wh){const wx=q.wh[0],wz=q.wh[1],wy=q.wy||.31;D.push({...q,m:C(W,M.t(wx,wy,wz),M.rx(n.spin),M.t(-wx,-wy,-wz),q.m),nm:null})}
    if(dc<35){if(near&&Mo.sw)for(const q of Mo.sw)D.push({...q,m:C(W,M.t(...q.t)),nm:null});
     if(Mo.drv){const tmp=[];figure(tmp,Mo.drv,n.fc,0,0,t,{st:1,dv:1});for(const q of tmp)D.push({...q,m:M.mul(W,q.m),nm:null})}}}});
 }
