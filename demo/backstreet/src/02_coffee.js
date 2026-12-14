 // ======================= Rush Hour Coffee (hinter den 3 Läden, Tür zur Hinterstraße) =======================
 const CAF=mkB({name:"cafe",x0:-12,x1:12,z0:47,z1:58,H:3.6,RT:5.0,SF:.12,front:"+z",amb:"cafe"});
 const COF=(()=>{const b=CAF,SF=b.SF,GREEN="#1d3a2d",CREAM="#efe6d4";
  const herr=cvF(512,512,(x,w,h)=>{const r=R(41);x.fillStyle="#3a2414";x.fillRect(0,0,w,h);/* Fischgrät: 45°-Dielen */
   x.save();x.translate(w/2,h/2);for(let j=-12;j<12;j++)for(let i=-12;i<12;i++){const k=(i+j)&1,g=r()*28|0;x.save();x.translate(i*64,j*64+(k?32:0));x.rotate(k?Math.PI/4:-Math.PI/4);x.fillStyle=`rgb(${146+g},${98+g*.8|0},${58+g*.5|0})`;x.fillRect(-44,-11,88,21);x.restore()}x.restore();woodL(x,w,h,r,.1)});
  const plaster=cvF(256,256,(x,w,h)=>{const r=R(3);x.fillStyle="#cfc3ab";x.fillRect(0,0,w,h);noiseFill(x,w,h,r,.06,2500);for(let j=0;j<16;j++){x.fillStyle="rgba(0,0,0,.05)";x.fillRect(0,j*16,w,1)}});
  const tiles=cvF(256,256,(x,w,h)=>{x.fillStyle="#b9b4aa";x.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){const ox=(j%2)*32;x.fillStyle="#f4f2ec";x.fillRect(i*64+ox+2,j*32+2,60,28);x.fillStyle="rgba(255,255,255,.6)";x.fillRect(i*64+ox+4,j*32+4,56,4)}});
  const stripes=cvF(256,64,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?"#f1e8d3":"#24503a";x.fillRect(i*32,0,32,h)}});
  const signT=cvF(1024,256,(x,w,h)=>{x.fillStyle="#132a20";x.fillRect(0,0,w,h);x.strokeStyle="#c9a25a";x.lineWidth=6;x.strokeRect(10,10,w-20,h-20);x.fillStyle="#f3e7c9";x.textAlign="center";x.textBaseline="middle";
   x.font="600 112px 'Cormorant Garamond', Georgia, serif";x.fillText("Rush Hour Coffee",w/2,h/2-14);x.font="600 30px Inter, Arial, sans-serif";x.fillStyle="#c9a25a";x.fillText("ROASTERY  ·  ESPRESSO  ·  BAKERY",w/2,h/2+70)});
  const menuT=cvF(2048,376,(x,w,h)=>{x.fillStyle="#1c1f1d";x.fillRect(0,0,w,h);const r=R(5);for(let i=0;i<500;i++){x.fillStyle=`rgba(255,255,255,${r()*.035})`;x.fillRect(r()*w,r()*h,r()*80,r()*3)}
   x.fillStyle="#f2efe6";x.textBaseline="alphabetic";x.textAlign="left";x.font="600 64px 'Cormorant Garamond', Georgia, serif";x.fillText("today",60,92);
   const L=[["espresso","2"],["cappuccino","3"],["flat white","3"],["hot chocolate","3"]];x.font="500 40px Inter, Arial";L.forEach(([a2,p],i)=>{const cx=60+(i%2)*520,cy=172+Math.floor(i/2)*84;x.textAlign="left";x.fillText(a2,cx,cy);x.textAlign="right";x.fillText(p+" $",cx+440,cy)});
   x.strokeStyle="#e8b04a";x.lineWidth=4;x.strokeRect(1130,34,860,308);x.textAlign="left";x.fillStyle="#e8b04a";x.font="700 54px Inter, Arial";x.fillText("rush hour special",1170,104);
   x.fillStyle="#f2efe6";x.font="500 34px Inter, Arial";x.fillText("double shot, oat milk, a secret pinch of strength.",1170,158);x.font="800 82px Inter, Arial";x.fillStyle="#7fe08a";x.fillText("+50% speed",1170,262);
   x.font="600 36px Inter, Arial";x.fillStyle="#f2efe6";x.fillText("for 5 minutes",1170,310);x.font="800 76px Inter, Arial";x.fillStyle="#e8b04a";x.textAlign="right";x.fillText("4 $",1960,300)});
  shell(b,{floor:{tex:herr,tu:2.6,tv:2.6},facade:GREEN,ext:{tex:plaster,tu:3,tv:3},inner:CREAM,ceil:"#f3efe6",
   holes:[[-1.1,1.1,0,2.55,"door"],[-10.8,-2.2,.75,2.95,"win"],[2.2,10.8,.75,2.95,"win"]]});
  const FC=57.875;pane(b,"z",FC,-10.8,-2.2,.75,2.95,"#0f1f18");pane(b,"z",FC,2.2,10.8,.75,2.95,"#0f1f18");b.door=slideDoor(b,-1.1,1.1,FC,2.55,"#0f1f18");
  // Fassade: Sockel, Gesims, Schild, Markisen, Laternen
  for(const[a,c]of[[-12.02,-1.1],[1.1,12.02]])bx(b,a,c,0,.45,58,58.06,"#142a20",{ext:1});/* Sockel mit Lücke an der Tür */bx(b,-12.05,12.05,3.15,3.25,58,58.12,"#c9a25a",{ext:1});bx(b,-12.05,12.05,4.92,5.05,57.7,58.14,"#142a20",{ext:1});
  sign(b,signT,0,4.05,58.03,0,6.6,1.65);EXTL.push([0,4.6,59.4,.6]);for(const sx of[-1,1])o(b,G.cyl,segM([sx*2.4,4.9,58.05],[sx*2.4,4.9,58.5],.02),"#111",{ext:1});
  for(const[a,c]of[[-10.9,-2.1],[2.1,10.9]]){const cx=(a+c)/2,w=c-a,ang=.36;o(b,boxT(-w/2,w/2,-.012,.012,-.62,.62,w/8,1),C(M.t(cx,2.97,58.6),M.rx(ang)),[1,1,1],{tex:stripes,ext:1});
   o(b,boxT(-w/2,w/2,-.12,.12,-.01,.01,w/8,1),C(M.t(cx,2.62,59.18)),[1,1,1],{tex:stripes,ext:1});for(const s of[a,c])o(b,G.cyl,segM([s+(s===a?.05:-.05),3.17,58.05],[s+(s===a?.05:-.05),2.75,59.15],.012),"#222",{ext:1})}
  for(const sx of[-1,1])sconce(b,sx*1.6,2.35,58.06,0,1);
  // Tische draußen auf dem Gehweg
  for(const sx of[-1,1]){const x=sx*6.4,z=59.55;roundTable(b,x,z,.33,.74,"#1a1a1a","#1a1a1a");chair(b,x-.62,z,Math.PI/2,"#1d3a2d");chair(b,x+.62,z,-Math.PI/2,"#1d3a2d")}
  // Innen: Holzvertäfelung unten grün, Bilderleiste
  const IW=b.x0+.25,IE=b.x1-.25,IN=b.z0+.25,IS=b.z1-.25;
  for(const[x0,x1,z0,z1]of[[IW,IE,IN,IN+.03],[IW,IW+.03,IN,IS],[IE-.03,IE,IN,IS]]){bx(b,x0,x1,SF,1.1,z0,z1,GREEN);bx(b,x0-(x0===IW?0:.02),x1+(x1===IE?0:.02),1.1,1.14,z0-.01,z1+.01,"#c9a25a")}
  bx(b,IW,-1.25,SF,.75,IS-.03,IS,GREEN);bx(b,1.25,IE,SF,.75,IS-.03,IS,GREEN);
  // Wandbilder: Vintage-Kaffeeplakate
  const VP=[vintage({seed:3,bg:"#2f4a3b",c1:"#d8a24a",c2:"#f1e6c8",c3:"#b5452c",motif:"cup",t1:"fresh every morning",t2:"ESPRESSO",t3:"roasted · ground · served hot",t4:"est. 1952"}),
   vintage({seed:7,bg:"#8a2e22",c1:"#e3b75a",c2:"#3a2112",c3:"#f1e6c8",motif:"bean",t1:"the finest",t2:"COFFEE",t3:"from the hills of yesterday",t4:"pure arabica"}),
   vintage({seed:11,bg:"#23395b",c1:"#e8b04a",c2:"#d7c6a1",c3:"#f1e6c8",motif:"sun",t1:"wake up to",t2:"RUSH HOUR",t3:"the strongest cup in town",t4:"open from 6 am"}),
   vintage({seed:13,bg:"#5b4a2f",c1:"#2f4a3b",c2:"#f1e6c8",c3:"#c9a25a",motif:"cup",t1:"take a break",t2:"CAFÉ",t3:"cream · sugar · good company",t4:"since forever"})];
  framed(b,VP[0],IW+.04,2.05,51.6,Math.PI/2,.86,1.22);framed(b,VP[1],IW+.04,2.05,54.6,Math.PI/2,.86,1.22);framed(b,VP[2],IE-.04,2.05,51.6,-Math.PI/2,.86,1.22);framed(b,VP[3],IE-.04,2.05,54.6,-Math.PI/2,.86,1.22);
  // Rückwand: Fliesen, Regale, Menütafel
  o(b,boxT(-6,6,1.0,2.75,IN,IN+.02,.5,.5),I4b,[1,1,1],{tex:tiles});
  for(const y of[1.65,2.15]){bx(b,-5.6,-2.9,y,y+.04,IN,IN+.3,"#5b3a20");bx(b,2.9,5.6,y,y+.04,IN,IN+.3,"#5b3a20");const r=R(y*100|0);
   for(let x=-5.45;x<-3.0;x+=.26){const jar=r()<.5;jar?o(b,G.cyl16,C(M.t(x,y+.14,IN+.16),M.s(.17,.24,.17)),[.82,.88,.84],{}):o(b,G.cyl16,C(M.t(x,y+.07,IN+.16),M.s(.11,.1,.11)),"#f4f1ea")}
   for(let x=3.05;x<5.5;x+=.3){o(b,G.box,C(M.t(x,y+.13,IN+.15),M.s(.18,.24,.12)),r()<.5?"#8a5a2b":"#3c2a1d");o(b,G.box,C(M.t(x,y+.16,IN+.215),M.s(.12,.08,.003)),"#e9dcc0")}}
  o(b,G.box,C(M.t(0,2.62,IN+.05),M.s(5.2,1.0,.06)),"#3a2a1a");o(b,G.quad,C(M.t(0,2.62,IN+.085),M.s(5.0,.92,1)),[1,1,1],{tex:menuT,unlit:1});
  // Rücktresen mit Siebträgermaschine und Mühle
  bx(b,-5.6,5.6,SF,.93,IN,IN+.6,"#4a2e19");bx(b,-5.65,5.65,.93,.97,IN,IN+.64,"#efece6");solid(-5.6,5.6,IN,IN+.62,1.0);
  {/* Siebträgermaschine (2 Gruppen, E61-Stil): Edelstahl, rote Seitenteile, Manometer, Tassenwärmer mit Reling, Dampflanzen, Abtropfgitter */
   const mz=IN+.32,Z0=mz-.24,ZF=mz+.16,STL="#c9ccd0",CHR=[.86,.88,.9],RED="#a5141c",BLK="#141414",X0=-.68,X1=.68,EX={sh:1.2};
   const brushT=cvF(512,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#d9dcdf");g.addColorStop(.5,"#b9bdc1");g.addColorStop(1,"#cfd2d5");x.fillStyle=g;x.fillRect(0,0,w,h);const r=R(5);for(let i=0;i<900;i++){x.fillStyle=`rgba(${r()<.5?255:90},${r()<.5?255:95},${r()<.5?255:100},.07)`;x.fillRect(0,r()*h,w,1)}
    x.fillStyle="#a5141c";x.fillRect(0,h-30,w,30);x.fillStyle="#f4efe2";x.font="italic 700 22px Georgia";x.textAlign="center";x.textBaseline="middle";x.fillText("Rush Hour · Espresso",w/2,h-15);
    for(const cx of[w*.27,w*.73]){x.fillStyle="#2a2a2a";x.beginPath();x.arc(cx,64,16,0,7);x.fill();x.fillStyle="#3ad16b";x.beginPath();x.arc(cx,64,6,0,7);x.fill()}x.fillStyle="#2a2a2a";x.fillRect(w/2-30,52,60,24);x.fillStyle="#f6c34a";x.font="700 16px Inter";x.fillText("93°",w/2,64)});
   const gaugeT=cvF(256,256,(x,w,h)=>{x.fillStyle="#f6f3ea";x.beginPath();x.arc(128,128,120,0,7);x.fill();x.strokeStyle="#c9ccd0";x.lineWidth=14;x.beginPath();x.arc(128,128,121,0,7);x.stroke();x.strokeStyle="#c8281e";x.lineWidth=10;x.beginPath();x.arc(128,128,92,Math.PI*.95,Math.PI*1.25);x.stroke();x.strokeStyle="#2a8a3a";x.beginPath();x.arc(128,128,92,Math.PI*1.45,Math.PI*1.75);x.stroke();
    x.strokeStyle="#222";x.lineWidth=3;for(let k=0;k<=12;k++){const a=Math.PI*(.75+k/12*1.5);x.beginPath();x.moveTo(128+Math.cos(a)*100,128+Math.sin(a)*100);x.lineTo(128+Math.cos(a)*(k%3?88:80),128+Math.sin(a)*(k%3?88:80));x.stroke()}
    x.fillStyle="#222";x.font="700 20px Inter";x.textAlign="center";x.fillText("bar",128,180);x.strokeStyle="#c8281e";x.lineWidth=5;x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.cos(Math.PI*1.6)*84,128+Math.sin(Math.PI*1.6)*84);x.stroke();x.fillStyle="#222";x.beginPath();x.arc(128,128,10,0,7);x.fill()});
   const grateT=cvF(256,128,(x,w,h)=>{x.fillStyle="#2a2c2e";x.fillRect(0,0,w,h);x.fillStyle="#c9ccd0";for(let i=4;i<w;i+=12)x.fillRect(i,4,6,h-8);x.strokeStyle="#c9ccd0";x.lineWidth=6;x.strokeRect(3,3,w-6,h-6)});
   /* Korpus */bx(b,X0-.03,X1+.03,.97,1.0,Z0-.02,ZF+.24,"#2a2c2e");for(const[x,z]of[[X0+.05,Z0+.03],[X1-.05,Z0+.03],[X0+.05,ZF+.2],[X1-.05,ZF+.2]])o(b,G.cyl16,C(M.t(x,.985,z),M.s(.05,.03,.05)),BLK);
   bx(b,X0,X1,1.0,1.44,Z0,ZF,STL,EX);for(const s of[-1,1])bx(b,s<0?X0-.012:X1,s<0?X0:X1+.012,1.02,1.42,Z0+.02,ZF-.02,RED,EX);
   o(b,G.quad,C(M.t(0,1.235,ZF+.004),M.s(X1-X0-.04,.4,1)),[1,1,1],{tex:brushT,sh:1.1});
   /* Manometer */for(const x of[-.13,.13]){o(b,G.cyl16,C(M.t(x,1.37,ZF+.02),M.rx(Math.PI/2),M.s(.13,.04,.13)),CHR,EX);o(b,G.quad,C(M.t(x,1.37,ZF+.041),M.s(.115,.115,1)),[1,1,1],{tex:gaugeT})}
   /* Tassenwärmer mit Reling */bx(b,X0+.02,X1-.02,1.44,1.455,Z0+.02,ZF-.02,"#8f9396",EX);for(const z of[Z0+.03,ZF-.03])o(b,G.cyl,segM([X0+.03,1.53,z],[X1-.03,1.53,z],.008),CHR,EX);for(const x of[X0+.03,X1-.03]){o(b,G.cyl,segM([x,1.53,Z0+.03],[x,1.53,ZF-.03],.008),CHR,EX);for(const z of[Z0+.03,ZF-.03])o(b,G.cyl,segM([x,1.445,z],[x,1.53,z],.008),CHR,EX)}
   for(let k=0;k<8;k++){const x=X0+.12+k*.163,z=k%2?mz-.1:mz+.02;o(b,G.cyl16,C(M.t(x,1.49,z),M.rx(Math.PI),M.s(.075,.07,.075)),"#f5f3ee");o(b,G.cyl16,C(M.t(x,1.458,z),M.s(.11,.006,.11)),"#f5f3ee")}
   /* Brühgruppen + Siebträger */for(const x of[-.36,.36]){const gz=ZF+.07;o(b,G.cyl16,C(M.t(x,1.29,ZF+.05),M.rx(Math.PI/2),M.s(.16,.1,.16)),CHR,EX);o(b,G.cyl16,C(M.t(x,1.225,gz),M.s(.15,.06,.15)),CHR,EX);o(b,G.cyl16,C(M.t(x,1.255,gz),M.s(.17,.02,.17)),CHR,EX);
    o(b,G.cyl,segM([x,1.34,ZF+.08],[x,1.43,ZF+.18],.01),CHR,EX);o(b,G.sph8,C(M.t(x,1.435,ZF+.185),M.s(.04,.04,.04)),BLK);/* Hebel */
    o(b,G.cyl16,C(M.t(x,1.175,gz),M.s(.14,.05,.14)),CHR,EX);o(b,G.cyl,segM([x,1.17,gz+.06],[x,1.15,gz+.24],.022),BLK);o(b,G.sph8,C(M.t(x,1.149,gz+.245),M.s(.046,.046,.046)),BLK);/* Siebträger mit Griff */
    for(const dx of[-.02,.02])o(b,G.cyl,segM([x+dx,1.15,gz],[x+dx*1.4,1.12,gz],.006),CHR,EX)}/* Ausläufe */
   /* Abtropfschale */bx(b,X0+.05,X1-.05,1.0,1.045,ZF,ZF+.24,STL,EX);o(b,G.quad,C(M.t(0,1.047,ZF+.12),M.rx(-Math.PI/2),M.s(X1-X0-.14,.22,1)),[1,1,1],{tex:grateT});
   /* Dampflanzen + Heißwasser */for(const s of[-1,1]){const x=s*.6;o(b,G.cyl16,C(M.t(x,1.36,ZF+.03),M.rx(Math.PI/2),M.s(.06,.05,.06)),BLK);o(b,G.cyl,segM([x,1.3,ZF+.02],[x,1.3,ZF+.09],.012),CHR,EX);o(b,G.sph8,C(M.t(x,1.3,ZF+.09),M.s(.03,.03,.03)),CHR,EX);o(b,G.cyl,segM([x,1.3,ZF+.09],[x+s*.04,1.1,ZF+.13],.008),CHR,EX)}
   o(b,G.cyl,segM([0,1.2,ZF+.01],[0,1.2,ZF+.06],.01),CHR,EX);o(b,G.cyl,segM([0,1.2,ZF+.06],[0,1.12,ZF+.07],.008),CHR,EX);
   /* Mühle: Sockel, Motorgehäuse, Trichter mit Bohnen, Auslauf, Gabel */{const gx=1.15;bx(b,gx-.15,gx+.15,.97,1.03,mz-.15,mz+.18,"#1a1a1a");o(b,G.cyl16,C(M.t(gx,1.2,mz),M.s(.2,.34,.2)),"#1d1d1f",EX);o(b,G.cyl16,C(M.t(gx,1.38,mz),M.s(.22,.04,.22)),CHR,EX);
    o(b,G.cone32,C(M.t(gx,1.5,mz),M.rx(Math.PI),M.s(.24,.22,.24)),[.78,.7,.6],{tr:1,a:.45});o(b,G.cone32,C(M.t(gx,1.46,mz),M.rx(Math.PI),M.s(.19,.12,.19)),"#3a2010");o(b,G.cyl16,C(M.t(gx,1.615,mz),M.s(.2,.02,.2)),BLK);
    bx(b,gx-.04,gx+.04,1.18,1.26,mz+.09,mz+.16,"#1d1d1f");o(b,G.cyl,segM([gx-.04,1.1,mz+.14],[gx-.04,1.1,mz+.24],.006),CHR);o(b,G.cyl,segM([gx+.04,1.1,mz+.14],[gx+.04,1.1,mz+.24],.006),CHR);o(b,G.cyl16,C(M.t(gx,1.255,mz+.1),M.rx(Math.PI/2),M.s(.035,.02,.035)),CHR)}}
  // Vordertresen (Kunde steht bei z ≈ 50.1)
  const FZ0=49.0,FZ1=49.7;bx(b,-5.5,5.5,SF,1.0,FZ0,FZ1,GREEN);for(let x=-5.3;x<5.4;x+=.55)bx(b,x,x+.04,.2,.9,FZ1,FZ1+.012,"#c9a25a");bx(b,-5.55,5.55,1.0,1.05,FZ0-.04,FZ1+.05,"#5b3a20");solid(-5.5,5.5,FZ0,FZ1,1.05);
  bx(b,-5.5,5.5,SF,.18,FZ1,FZ1+.06,"#111");
  {/* Kuchenvitrine */const x0=2.0,x1=3.7;bx(b,x0,x1,1.05,1.09,FZ0+.05,FZ1-.05,"#222");bx(b,x0+.004,x1-.004,1.093,1.497,FZ0+.054,FZ1-.054,[.8,.9,.95],{tr:1,a:.16,unlit:1});bx(b,x0,x1,1.5,1.53,FZ0+.05,FZ1-.05,"#222");
   const r=R(77);for(let i=0;i<10;i++){const x=x0+.15+(i%5)*.33,z=FZ0+.22+(i<5?0:.22);o(b,G.sph8,C(M.t(x,1.13,z),M.ry(r()*3),M.s(.17,.06,.09)),i%3?"#c98a3b":"#8a4f22")}}
  {/* Kasse */bx(b,-3.8,-3.3,1.05,1.12,49.15,49.5,"#1a1a1a");o(b,G.box,C(M.t(-3.55,1.3,49.3),M.rx(-.35),M.s(.34,.24,.03)),"#1a1a1a");o(b,G.quad,C(M.t(-3.55,1.3,49.32),M.rx(-.35),M.s(.3,.2,1)),[.55,.8,.7],{unlit:1});
   o(b,G.cyl16,C(M.t(-2.7,1.12,49.5),M.s(.14,.14,.14)),[.85,.9,.9],{tr:1,a:.5})}
  for(let k=0;k<5;k++)o(b,G.cyl16,C(M.t(-1.7,1.09+k*.075,49.35),M.s(.09,.07,.09)),"#f4f1ea");
  bx(b,-.55,.55,SF,SF+.01,49.85,50.5,"#2b1e14");/* Fußmatte vor der Bestellstelle */
  // Tische & Stühle
  for(const x of[-9.4,-6.2,6.2,9.4])for(const z of[51.4,54.4]){roundTable(b,x,z,.36,.76,"#efece6","#1a1a1a",SF);chair(b,x-.66,z,Math.PI/2,"#4a2e19","#7d1f22",SF);chair(b,x+.66,z,-Math.PI/2,"#4a2e19","#7d1f22",SF);
   o(b,G.cyl16,C(M.t(x+.08,SF+.81,z+.05),M.s(.07,.08,.07)),"#f4f1ea")}
  // Fenstertheke mit Hockern
  for(const sx of[-1,1]){const a=sx*2.6,c=sx*10.4;bx(b,a,c,1.05,1.1,IS-.5,IS,"#5b3a20");for(const x of[a+sx*.3,c-sx*.3])bx(b,x-.03,x+.03,SF,1.05,IS-.3,IS-.24,"#111");solid(a,c,IS-.5,IS,1.1);
   for(let k=0;k<6;k++){const x=sx*(3.2+k*1.3),z=IS-.85;o(b,G.cyl16,C(M.t(x,SF+.74,z),M.s(.36,.05,.36)),"#7d1f22");o(b,G.cyl,C(M.t(x,SF+.37,z),M.s(.05,.74,.05)),"#111");o(b,G.torC,C(M.t(x,SF+.3,z),M.s(.4,.4,.4)),"#111");solid(x-.17,x+.17,z-.17,z+.17,.6);seat(b,x,z,0,SF+.77,SF,"sit at the window")}}
  for(const[x,z,s]of[[-11.25,47.9,1.3],[11.25,47.9,1.3],[-11.25,56.4,1.1],[11.25,56.4,1.1],[-6.4,48.2,.9],[6.4,48.2,.9]])plant(b,x,z,s,"#e9e2d4");
  // Hängelampen = Innenlichter
  const LT=[[-3.2,49.3],[0,49.3],[3.2,49.3],[-7.8,51.4],[7.8,51.4],[-7.8,54.4],[7.8,54.4],[0,53.8],[-6.5,56.9],[6.5,56.9]];
  LT.forEach(([x,z],i)=>{hang(b,x,z,3.57,2.75,.17);b.lt.push([x,2.55,z,i<3?.5:.42])});
  // ---------- Kaffee bestellen ----------
  const ST={on:false,t0:0,cup:null,hand:null},PRICE=4,DUR=5*60*1000;let boostEnd=0;try{boostEnd=+localStorage.getItem("flomado_coffee")||0}catch(e){}
  const hud=document.createElement("div");hud.className="balTxt cofTxt";hud.style.cssText="top:calc(var(--sat) + 86px);color:#9df5a6";hud.hidden=true;document.body.append(hud);
  const css=document.createElement("style");css.textContent="@media(max-width:600px){.cofTxt{top:calc(var(--sat) + 76px)!important}}";document.head.append(css);
  const drinkArm=t=>t<.5||t>3.9?0:t<1.3?sm(0,1,(t-.5)/.8):t<3.1?1:1-sm(0,1,(t-3.1)/.8);
  const order=()=>{const g=CASINO.game;if(g.bal()<PRICE){toast("not enough balance",2500);return}g.addBal(-PRICE);ST.on=true;ST.t0=now();ST.cup=[Math.max(-1.2,Math.min(1.2,P.x)),1.06,49.3];
   P.x=Math.max(-1.2,Math.min(1.2,P.x));P.z=50.15;P.yaw=Math.PI;P.moving=false;keys.clear();SND.grind(.7)};
  const T=()=>now()-ST.t0;
  INTER.push({b,x:0,z:50.15,r:1.5,ok:()=>!ST.on&&inB(b,P.x,P.z),label:()=>"order a rush hour special · "+PRICE+" $",btn:"Order",act:order});
  STEPS.push(dt=>{if(ST.on){const t=T();if(t>2.2&&!ST.st){ST.st=1;SND.steam(1.3)}if(t>3.5&&!ST.ck){ST.ck=1;SND.clink()}if(t>8.6){ST.on=false;ST.st=ST.ck=0;boostEnd=Date.now()+DUR;try{localStorage.setItem("flomado_coffee",String(boostEnd))}catch(e){}toast("☕ speed boost: +50% for 5 minutes",3500)}}
   const left=boostEnd-Date.now();if(left>0){const s=Math.ceil(left/1000);hud.hidden=false;const tx="☕ speed boost "+Math.floor(s/60)+":"+String(s%60).padStart(2,"0");if(hud.textContent!==tx)hud.textContent=tx}else hud.hidden=true});
  const baristaYaw=()=>{if(!ST.on)return 0;const t=T();return t<.6?Math.PI*sm(0,1,t/.6):t<3.2?Math.PI:t<3.8?Math.PI*(1-sm(0,1,(t-3.2)/.6)):0};
  NPCS.push((D,t)=>{const make=ST.on&&T()>.6&&T()<3.2,y=baristaYaw();const fg=figure(D,C(M.t(Math.max(-1,Math.min(1,ST.on?ST.cup[0]*.5:Math.sin(t*.2)*.6)),SF,48.45),M.ry(y),M.t(0,1,0),M.rx(.02),M.t(0,-1,0)),[1.1,1.1,1.1],0,0,t,{rc:0,rr:make?.55+.1*Math.sin(t*6):.15,lr:make?.5:.1,suit:[hex("#2f5a45"),hex("#2b2b2b"),hex("#1a1a1a")]})});/* Barista-Shirt: ganzer Oberkörper + Arme grün (kein aufgesetzter Kasten) */
  DYNS.push((out,t)=>{if(!ST.on)return;const tt=T(),dt=tt-4.0;if(tt<3.5)return;const a=dt>0?drinkArm(dt):0,h=ST.hand;let p=ST.cup.slice(),tilt=0,sc=tt<3.8?sm(0,1,(tt-3.5)/.3):1;
   if(h&&a>0){p=[p[0]+(h[0]-p[0])*a,p[1]+(h[1]+.02-p[1])*a,p[2]+(h[2]-p[2])*a];tilt=dt>1.3&&dt<3.1?.5*Math.sin(Math.PI*(dt-1.3)/1.8):0}if(dt>3.9)sc*=1-sm(0,1,(dt-3.9)/.7);if(sc<=.01)return;
   const M0=C(M.t(...p),M.ry(P.yaw),M.rx(-tilt),M.s(sc,sc,sc));out.push([{g:G.cyl16,c:col("#f6f4ef")},C(M0,M.t(0,.045,0),M.s(.085,.09,.085))]);out.push([{g:G.cyl16,c:col("#3a2112")},C(M0,M.t(0,.088,0),M.s(.074,.006,.074))]);
   out.push([{g:G.torC,c:col("#f6f4ef")},C(M0,M.t(.055,.05,0),M.rz(Math.PI/2),M.s(.05,.05,.05))]);if(a<.05&&dt<.5)out.push([{g:G.cyl16,c:col("#f6f4ef")},C(M.t(ST.cup[0],ST.cup[1]+.004,ST.cup[2]),M.s(.15*sc,.008,.15*sc))]);
   if(dt<1.3)for(let k=0;k<3;k++){const ph=(t*.7+k/3)%1;out.push([{g:G.sph8,c:[1,1,1],tr:1,a:.18*(1-ph),unlit:1},C(M.t(p[0]+Math.sin(t*2+k)*.02,p[1]+.12+ph*.25,p[2]),M.s(.05+ph*.06,.05+ph*.06,.05+ph*.06))])}});
  return{busy:()=>ST.on,step:dt=>{P.moving=false},speed:()=>boostEnd>Date.now()?1.5:1,arm:()=>ST.on&&T()>4?drinkArm(T()-4):0,setHand:h=>{ST.hand=h}}})();
 MODS.push(COF);
