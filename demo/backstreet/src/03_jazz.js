 // ======================= The Low Note – Jazzbar (gegenüber, links) mit spielbarem Flügel =======================
 const JAZ=mkB({name:"jazz",x0:16,x1:32,z0:72.5,z1:86,H:4.2,RT:5.6,SF:.12,front:"-z",amb:"jazz",camMD:3.6});
 const PNO=(()=>{const b=JAZ,SF=b.SF;
  const brickOut=brickTex(r=>`rgb(${78+r()*30|0},${30+r()*12|0},${24+r()*10|0})`,"#2a1d18",17),brickIn=brickTex(r=>`rgb(${96+r()*34|0},${40+r()*16|0},${30+r()*12|0})`,"#2e211b",23);
  const planks=cvF(512,512,(x,w,h)=>{const r=R(12);for(let j=0;j<8;j++){let X=-r()*200;while(X<w){const L=120+r()*220,g=r()*16|0;x.fillStyle=`rgb(${48+g},${30+g*.6|0},${20+g*.4|0})`;x.fillRect(X,j*64,L,63);x.fillStyle="rgba(0,0,0,.5)";x.fillRect(X,j*64,2,64);X+=L}x.fillStyle="rgba(0,0,0,.6)";x.fillRect(0,j*64+62,w,2)}woodL(x,w,h,r,.12)});
  const curtain=cvF(256,256,(x,w,h)=>{for(let i=0;i<w;i++){const v=.5+.5*Math.sin(i/w*Math.PI*2*6),c=60+v*70|0;x.fillStyle=`rgb(${c+40},${c*.12|0},${c*.16|0})`;x.fillRect(i,0,1,h)}});
  const neon=cvF(1024,256,(x,w,h)=>{x.textAlign="center";x.textBaseline="middle";x.font="italic 600 118px 'Cormorant Garamond', Georgia, serif";for(const[bl,c]of[[34,"rgba(80,170,255,.9)"],[14,"rgba(140,210,255,1)"],[0,"#eaf6ff"]]){x.shadowColor="#3aa0ff";x.shadowBlur=bl;x.fillStyle=c;x.fillText("The Low Note",w/2,h/2-6)}
   x.shadowBlur=0;x.font="600 30px Inter, Arial";x.fillStyle="#ffb35c";x.shadowColor="#ff8a1e";x.shadowBlur=12;x.fillText("JAZZ  ·  LIVE  ·  BAR",w/2,h/2+86)});
  const blade=cvF(256,1024,(x,w,h)=>{x.fillStyle="#141016";x.fillRect(0,0,w,h);x.strokeStyle="#d8a84a";x.lineWidth=10;x.strokeRect(10,10,w-20,h-20);x.textAlign="center";x.textBaseline="middle";x.font="800 190px Inter, Arial";
   "JAZZ".split("").forEach((ch,i)=>{x.shadowColor="#ff9a3c";x.shadowBlur=24;x.fillStyle="#ffd38a";x.fillText(ch,w/2,150+i*240)})});
  const poster=(a,b2,c,bg)=>cvF(512,724,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle="rgba(255,255,255,.08)";for(let i=0;i<10;i++){x.beginPath();x.arc(w/2,h*.42,40+i*28,0,7);x.lineWidth=6;x.strokeStyle="rgba(0,0,0,.18)";x.stroke()}
   x.fillStyle="#f2e6c8";x.textAlign="center";x.font="italic 600 64px 'Cormorant Garamond', Georgia, serif";x.fillText(a,w/2,120);x.font="800 92px Inter, Arial";x.fillText(b2,w/2,h*.62);x.font="600 30px Inter, Arial";x.fillText(c,w/2,h*.78);x.font="600 22px Inter, Arial";x.fillText("The Low Note · every night",w/2,h-50)});
  const sheet=cvF(256,128,(x,w,h)=>{x.fillStyle="#f4efe2";x.fillRect(0,0,w,h);x.strokeStyle="#333";x.lineWidth=1;for(let s=0;s<3;s++)for(let l=0;l<5;l++){x.beginPath();x.moveTo(10,14+s*38+l*5);x.lineTo(w-10,14+s*38+l*5);x.stroke()}const r=R(3);x.fillStyle="#111";for(let i=0;i<40;i++){x.beginPath();x.ellipse(16+r()*(w-30),12+Math.floor(r()*3)*38+r()*22,3,2.2,-.4,0,7);x.fill()}});
  shell(b,{floor:{tex:planks,tu:3,tv:3},facade:{tex:brickOut,tu:2.4,tv:2.4},ext:{tex:brickOut,tu:2.4,tv:2.4},inner:{tex:brickIn,tu:2.2,tv:2.2},ceil:"#0e0d0f",
   holes:[[23,25,0,2.6,"door"],[17.4,20.6,1.25,2.55,"win"],[27.4,30.6,1.25,2.55,"win"]]});
  const FC=72.625;pane(b,"z",FC,17.4,20.6,1.25,2.55,"#141016",[.95,.6,.3]);pane(b,"z",FC,27.4,30.6,1.25,2.55,"#141016",[.95,.6,.3]);b.door=slideDoor(b,23,25,FC,2.6,"#2a1c12");
  // Fassade: Vordach mit Glühbirnen, Neon, Fahnenschild, Lampen
  bx(b,21.9,26.1,2.85,3.1,71.1,72.5,"#141016",{ext:1});bx(b,21.9,26.1,3.1,3.14,71.1,72.5,"#d8a84a",{ext:1});for(let x=22.1;x<26;x+=.32){o(b,G.sph8,C(M.t(x,2.82,71.15),M.s(.06,.06,.06)),[1,.85,.55],{unlit:1});LIGHTS.add([x,2.82,71.15],[1,.75,.4],.55,x*3,2.2)}
  for(const z of[71.15])for(const x of[21.95,26.05]){o(b,G.sph8,C(M.t(x,2.82,z),M.s(.06,.06,.06)),[1,.85,.55],{unlit:1})}
  for(const x of[22.0,26.0])o(b,G.cyl,segM([x,3.1,71.2],[x,4.4,72.45],.015),"#111",{ext:1});
  sign(b,neon,24,4.15,72.46,Math.PI,6.4,1.6);EXTL.push([24,4.3,71.6,.45]);
  {const z=72.5,x=31.3;o(b,G.box,C(M.t(x,3.6,71.85),M.s(.12,2.2,1.1)),"#141016",{ext:1});for(const s of[-1,1])o(b,G.quad,C(M.t(x+s*.065,3.6,71.85),M.ry(s*Math.PI/2),M.s(1.0,2.0,1)),[1,1,1],{tex:blade,unlit:1});o(b,G.cyl,segM([x,4.75,72.45],[x,4.75,71.3],.02),"#111",{ext:1});LIGHTS.add([x,3.6,71.8],[1,.6,.25],2.2)}
  for(const x of[21.6,26.4])sconce(b,x,2.3,72.47,0,-1);
  // Innen: Bühne, Vorhang, Traverse
  const IW=b.x0+.25,IE=b.x1-.25,IN=b.z0+.25,IS=b.z1-.25,ST=.42;
  const SX0=IW,SX1=27.6,SZ0=81.6;mat(b,SX0,SX1,SF,ST,SZ0,IS,{tex:planks,tu:2,tv:2});bx(b,SX0,SX1,ST-.03,ST,SZ0-.02,SZ0,"#d8a84a");COL.push([SX0,SX1,SZ0,IS,ST]);
  for(const z of[SZ0+.7,SZ0+1.4])bx(b,SX1,SX1+.5,SF,SF+(z-SZ0)/2.2*.3,z-.35,z+.35,"#2a1c12");/* kleine Stufe seitlich */
  o(b,G.quad,C(M.t((SX0+SX1)/2,2.2,IS-.02),M.ry(Math.PI),M.s(SX1-SX0,3.6,1)),[1,1,1],{tex:curtain});
  bx(b,SX0,SX1,3.86,3.96,SZ0-.45,SZ0-.35,"#1a1a1a");for(const x of[18.2,21.2,24.4,26.6]){o(b,G.cyl16,C(M.t(x,3.7,SZ0-.4),M.rx(-.6),M.s(.2,.3,.2)),"#111");o(b,G.cyl16,C(M.t(x,3.6,SZ0-.27),M.rx(-.6),M.s(.15,.02,.15)),[1,.9,.7],{unlit:1})}
  // Flügel (lokal: Tastatur entlang x, Korpus nach +z; Welt: lokal z -> +x, lokal x -> -z)
  const PO=C(M.t(20.25,ST,83.2),M.ry(Math.PI/2)),pw=(lx,ly,lz)=>[20.25+lz,ST+ly,83.2-lx];
  const OUT=[[-.74,0],[.74,0],[.74,.35],[.72,.55],[.62,.78],[.46,1.0],[.3,1.22],[.22,1.42],[.18,1.6],[.11,1.75],[0,1.86],[-.22,1.92],[-.48,1.9],[-.74,1.82]];
  const BLK="#0a0a0b";o(b,prism(OUT,.6,.98),PO,BLK);o(b,prism(OUT.map(([x,z])=>[x*.93,z*.94+.04]),.9,.93),PO,"#b08d3c");o(b,prism(OUT.map(([x,z])=>[x*.96,z*.96+.02]),.87,.9),PO,"#5b3a1e");
  for(let k=0;k<26;k++){const x=-.62+k*.048;o(b,G.cyl,C(PO,segM([x,.935,.12],[x*.4,.935,1.55-Math.abs(x)*.6],.0025)),"#d9d2c0")}
  o(b,prism(OUT.map(([x,z])=>[x+.74,z]),0,.025),C(PO,M.t(-.74,.985,0),M.rz(.55)),BLK);/* Deckel, offen */
  o(b,G.cyl,C(PO,segM([.62,.98,.9],[.62+.0,1.62,.9],.012)),"#111");
  bx(b,0,0,0,0,0,0,BLK);o(b,G.box,C(PO,B(-.76,.76,.62,.72,-.2,.06)),BLK);for(const s of[-1,1])o(b,G.box,C(PO,B(s>0?.7:-.77,s>0?.77:-.7,.62,.83,-.2,.06)),BLK);
  o(b,G.box,C(PO,B(-.7,.7,.745,.87,.0,.05)),BLK);o(b,G.box,C(PO,M.t(0,1.03,.13),M.rx(.25),M.s(.9,.22,.02)),BLK);o(b,G.quad,C(PO,M.t(0,1.03,.118),M.rx(.25),M.ry(Math.PI),M.s(.5,.2,1)),[1,1,1],{tex:sheet});
  for(const[lx,lz]of[[-.6,.15],[.6,.15],[-.35,1.6]]){o(b,G.cyl16,C(PO,M.t(lx,.31,lz),M.s(.1,.62,.1)),BLK);o(b,G.cyl16,C(PO,M.t(lx,.03,lz),M.s(.085,.05,.085)),"#b08d3c")}
  o(b,G.box,C(PO,B(-.12,.12,.05,.55,.05,.12)),BLK);for(const x of[-.06,0,.06])o(b,G.box,C(PO,B(x-.012,x+.012,.06,.08,-.06,.08)),"#c9a24a");
  {/* Klavierbank */o(b,G.box,C(PO,B(-.42,.42,.48,.55,-.78,-.42)),"#0b0b0c");o(b,G.box,C(PO,B(-.41,.41,.55,.57,-.77,-.43)),"#2a1a12");for(const sx of[-.36,.36])for(const sz of[-.73,-.47])o(b,G.box,C(PO,B(sx-.025,sx+.025,0,.48,sz-.025,sz+.025)),"#0b0b0c")}
  {const c=pw(0,0,.9);COL.push([20.2,22.2,82.42,83.96,1.0])}COL.push([19.4,19.8,82.8,83.6,ST+.57]);CAM.push([20.2,22.2,ST,1.5,82.42,83.96]);
  // Kontrabass, Schlagzeug, Mikro
  {/* Kontrabass: echter Korpus-Umriss (Prisma), Decke mit f-Löchern, Steg, Saitenhalter, Griffbrett, Schnecke, 4 Saiten, Stachel */
   const x=24.7,z=85.0,y=ST,BC="#7a3a17",WD="#c9a26a",BL="#0c0c0c";const K=[[0,.05],[.04,.27],[.16,.36],[.34,.34],[.47,.25],[.58,.22],[.69,.26],[.8,.28],[.9,.22],[.97,.12],[1,.05]];
   const wAt=h=>{for(let i=1;i<K.length;i++)if(h<=K[i][0]){const[a0,w0]=K[i-1],[a1,w1]=K[i],t=(h-a0)/(a1-a0),e=t*t*(3-2*t);return w0+(w1-w0)*e}return .05},pts=[];
   for(let h=0;h<=1.0001;h+=.025)pts.push([wAt(h),h*1.12]);for(let h=1;h>=-.0001;h-=.025)pts.push([-wAt(h),h*1.12]);
   const W0=C(M.t(x,y+.24,z),M.ry(Math.PI),M.rx(-Math.PI/2+.12)),L=(m)=>C(W0,m);
   o(b,prism(pts,-.1,.1),W0,BC);o(b,prism(pts.map(([u,v])=>[u*.985,v]),-.104,-.1),W0,"#8a4a22");
   for(const sx of[-1,1])o(b,G.box,L(C(M.t(sx*.12,-.106,.5),M.ry(sx*.12),M.s(.012,.004,.22))),BL);
   o(b,G.box,L(C(M.t(0,-.13,.42),M.s(.17,.03,.1))),WD);o(b,G.box,L(C(M.t(0,-.118,.18),M.s(.08,.016,.26))),BL);
   o(b,G.box,L(C(M.t(0,-.09,1.55),M.s(.06,.05,1.02))),BC);o(b,G.box,L(C(M.t(0,-.122,1.5),M.s(.075,.022,1.05))),BL);o(b,G.box,L(C(M.t(0,-.085,2.11),M.s(.06,.07,.18))),BC);o(b,G.torC,L(C(M.t(0,-.08,2.24),M.rz(Math.PI/2),M.s(.12,.12,.12))),BC);
   for(const sx of[-1,1])for(const k of[0,1])o(b,G.cyl16,L(C(M.t(sx*.05,-.085,2.05+k*.08),M.rz(Math.PI/2),M.s(.02,.05,.02))),"#c9a24a");
   for(let k=0;k<4;k++){const u=(k-1.5)*.018,u2=(k-1.5)*.012;o(b,G.cyl,L(segM([u,-.13,.3],[u*1.6,-.15,.47],.0025)),"#ddd");o(b,G.cyl,L(segM([u*1.6,-.15,.47],[u2,-.135,2.0],.0025)),"#ddd")}
   o(b,G.cyl,L(segM([0,0,0],[0,0,-.25],.008)),"#9a9a9a");COL.push([x-.45,x+.45,z-.35,z+.35,1.8])}
  {/* Schlagzeug: Bassdrum, Snare, Hängetom, Standtom, Hi-Hat, Crash, Ride, Hocker – Kessel rund, Chromreifen, Böckchen */
   const x=26.4,z=84.1,y=ST,SH="#7d1418",CR="#c8ccd0",HD="#ece7d8",CY="#c9a24a";
   const drum=(cx,cy,cz,r,dep,horiz,tilt=0)=>{const R0=C(M.t(cx,cy,cz),horiz?M.rx(Math.PI/2):M.rx(tilt));o(b,G.cyl48,C(R0,M.s(2*r,dep,2*r)),SH);
    for(const s of[-1,1]){o(b,G.cyl48,C(R0,M.t(0,s*dep/2,0),M.s(2*r*.97,.006,2*r*.97)),HD);o(b,G.rimT,C(R0,M.t(0,s*(dep/2-.005),0),M.s(2*r*1.02,2*r*.4,2*r*1.02)),CR)}
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;o(b,G.box,C(R0,M.t(Math.cos(a)*r*1.02,0,Math.sin(a)*r*1.02),M.ry(-a),M.s(.02,dep*.5,.025)),CR)}};
   const stand=(sx,sz,top,legs=.26)=>{o(b,G.cyl,segM([sx,y,sz],[sx,y+top,sz],.011),CR);for(const a of[0,2.1,4.2])o(b,G.cyl,segM([sx,y+.22,sz],[sx+Math.cos(a)*legs,y+.005,sz+Math.sin(a)*legs],.008),CR)};
   const cym=(cx,cy,cz,r,tilt,ax=0)=>{o(b,G.cone32,C(M.t(cx,cy,cz),M.ry(ax),M.rx(tilt),M.s(2*r,.03,2*r)),CY);o(b,G.sph,C(M.t(cx,cy+.02,cz),M.ry(ax),M.rx(tilt),M.s(.06,.03,.06)),CY)};
   drum(x,y+.29,z,.28,.38,1);for(const s of[-1,1])o(b,G.cyl,segM([x+s*.22,y+.2,z-.12],[x+s*.33,y,z-.25],.01),CR);
   {const lg=cvF(256,256,(c2,w,h)=>{/* rundes Fell, Ecken durchsichtig */c2.fillStyle="#ece7d8";c2.beginPath();c2.arc(w/2,h/2,127,0,7);c2.fill();c2.fillStyle="#141414";c2.beginPath();c2.arc(w/2,h/2,80,0,7);c2.fill();c2.fillStyle="#ece7d8";c2.font="italic 700 46px Georgia";c2.textAlign="center";c2.textBaseline="middle";c2.fillText("Low",w/2,h/2-14);c2.font="700 26px Inter, Arial";c2.fillText("NOTE",w/2,h/2+26)});
    o(b,G.quad,C(M.t(x,y+.29,z-.198),M.ry(Math.PI),M.s(.52,.52,1)),[1,1,1],{tex:lg,tr:1})}
   o(b,G.box,C(M.t(x,y+.03,z+.33),M.s(.1,.04,.22)),"#222");
   drum(x-.52,y+.62,z-.28,.18,.14,0,.12);stand(x-.52,z-.28,.56);
   drum(x-.12,y+.8,z+.02,.15,.2,0,-.35);o(b,G.cyl,segM([x-.05,y+.47,z+.02],[x-.1,y+.74,z+.02],.012),CR);
   drum(x+.58,y+.42,z-.12,.22,.36,0);for(const a of[.6,2.7,4.7])o(b,G.cyl,segM([x+.58+Math.cos(a)*.24,y+.42,z-.12+Math.sin(a)*.24],[x+.58+Math.cos(a)*.3,y,z-.12+Math.sin(a)*.3],.01),CR);
   stand(x-.9,z-.05,.95);cym(x-.9,y+.93,z-.05,.18,0);cym(x-.9,y+.97,z-.05,.18,0);
   stand(x-.62,z+.5,1.32);o(b,G.cyl,segM([x-.62,y+1.32,z+.5],[x-.5,y+1.42,z+.3],.009),CR);cym(x-.5,y+1.43,z+.3,.23,.25,-.5);
   stand(x+.82,z+.38,1.15);o(b,G.cyl,segM([x+.82,y+1.15,z+.38],[x+.7,y+1.25,z+.2],.009),CR);cym(x+.7,y+1.26,z+.2,.27,.2,.6);
   o(b,G.cyl48,C(M.t(x,y+.5,z+.62),M.s(.36,.07,.36)),"#141414");stand(x,z+.62,.47,.22);COL.push([x-1.1,x+1.05,z-.55,z+.8,1.4])}
  {const x=23.6,z=82.3;o(b,G.cyl16,segM([x,ST,z],[x,ST+1.55,z],.012),"#222");o(b,G.sph,C(M.t(x,ST+1.6,z-.05),M.s(.06,.09,.06)),"#333");o(b,G.cyl48,C(M.t(x,ST+.01,z),M.s(.3,.02,.3)),"#222")}
  // Bar rechts (x+ Wand)
  const BX0=29.5,BX1=30.25,BZ0=74.2,BZ1=80.6;bx(b,BX0,BX1,SF,1.08,BZ0,BZ1,"#2a1a12");bx(b,BX0-.08,BX1+.02,1.08,1.13,BZ0-.06,BZ1+.06,"#4a2a18");o(b,G.cyl,segM([BX0-.22,.3,BZ0],[BX0-.22,.3,BZ1],.022),"#c9a24a");solid(BX0,BX1,BZ0,BZ1,1.13);
  bx(b,IE-.55,IE,SF,.95,BZ0,BZ1,"#2a1a12");bx(b,IE-.58,IE,.95,.99,BZ0,BZ1,"#4a2a18");solid(IE-.55,IE,BZ0,BZ1,1.0);
  {/* Spirituosen: Whiskey (eckig, bernstein), Rum (dunkel, bauchig), Gin (eckig, klar), Wodka (hoch, klar), Tequila (gold), Likör (grün/rot) */
   const r=R(9);
   const lab=(t1,t2,bg,fg,acc)=>cvF(256,192,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=acc;x.lineWidth=5;x.strokeRect(10,10,w-20,h-20);x.lineWidth=1.5;x.strokeRect(17,17,w-34,h-34);x.fillStyle=fg;x.textAlign="center";x.textBaseline="middle";
    x.font="italic 600 24px Georgia";x.fillText(t2,w/2,48);x.font="800 40px Georgia";x.fillText(t1,w/2,h/2+4);x.fillStyle=acc;x.fillRect(w/2-50,h/2+32,100,3);x.fillStyle=fg;x.font="500 17px Georgia";x.fillText("est. 1952 · 70 cl",w/2,h-40)});
   /* Profile [Radius relativ zu halber Breite, Höhe relativ] */
   const PR={whisky:[[.92,0],[1,.03],[1,.66],[.9,.74],[.55,.8],[.36,.84],[.33,.86],[.33,1]],rum:[[.82,0],[.95,.05],[1,.2],[1,.5],[.86,.64],[.5,.74],[.34,.8],[.32,1]],
    vodka:[[.9,0],[1,.03],[1,.6],[.9,.7],[.55,.78],[.3,.84],[.28,1]],tequila:[[.9,0],[1,.04],[1,.5],[.75,.6],[.38,.66],[.3,.7],[.3,1]],
    liq:[[.95,0],[1,.06],[1,.42],[.9,.55],[.55,.64],[.32,.68],[.3,1]],cognac:[[.7,0],[.95,.08],[1,.22],[.98,.38],[.85,.5],[.45,.6],[.3,.64],[.28,1]]};
   const KIND=[{n:"whisky",pr:"whisky",sq:1,w:.09,h:.31,c:[.72,.38,.1],cap:"#1a1a1a",L:lab("RESERVE","single malt","#efe6cf","#3a2a12","#7a5a2a")},
    {n:"bourbon",pr:"whisky",sq:1,w:.08,h:.33,c:[.6,.27,.07],cap:"#c9a24a",L:lab("BOURBON","kentucky straight","#1d1d1d","#e8d6a8","#c9a24a")},
    {n:"rum",pr:"rum",sq:0,w:.095,h:.3,c:[.32,.14,.05],cap:"#2a1a0a",L:lab("DARK RUM","caribbean","#e9dcbc","#5a1414","#b5452c")},
    {n:"gin",pr:"whisky",sq:1,w:.085,h:.31,c:[.36,.55,.6],cap:"#2b4a6b",L:lab("DRY GIN","london","#f2f1ea","#1d3a5a","#2b4a6b")},
    {n:"vodka",pr:"vodka",sq:0,w:.075,h:.36,c:[.55,.62,.66],cap:"#c81e1e",L:lab("VODKA","pure grain","#f4f4f2","#8a1a1a","#c81e1e")},
    {n:"tequila",pr:"tequila",sq:0,w:.085,h:.32,c:[.85,.6,.2],cap:"#1d1d1d",L:lab("AÑEJO","tequila","#1d1d1d","#f0d48a","#c9a24a")},
    {n:"liq",pr:"liq",sq:0,w:.09,h:.29,c:[.13,.3,.13],cap:"#c9a24a",L:lab("AMARO","herbal","#e9dcbc","#1f3a1f","#c9a24a")},
    {n:"cognac",pr:"cognac",sq:0,w:.105,h:.27,c:[.55,.24,.07],cap:"#111",L:lab("COGNAC","XO · fine","#2b1a10","#e8c98a","#c9a24a")}];
   for(const k of KIND){const pf=PR[k.pr];k.g=k.sq?lathe(pf.map(([q,y])=>[q*Math.SQRT2,y]),4,{flat:1,rot:Math.PI/4}):lathe(pf,20);
    /* Etikett: Bereich zwischen Fuß und Schulter */const ys=pf.find(q=>q[0]<.97&&q[1]>.1)[1],yl0=.12,yl1=Math.min(.6,ys-.06);k.ly=[yl0,yl1];
    if(!k.sq)k.lg=lathe([[1.015,yl0],[1.015,yl1]],12,{a0:Math.PI-1.05,a1:Math.PI+1.05,caps:0,fu:1});}
   for(const y of[1.3,1.75,2.2]){bx(b,IE-.3,IE-.02,y-.03,y,BZ0+.2,BZ1-.2,"#c9a24a");for(let z=BZ0+.35;z<BZ1-.3;z+=.15){const k=KIND[r()*KIND.length|0],x=IE-.16,hh=k.h*(.94+r()*.1),hw=k.w/2,W=C(M.t(x,y,z),M.ry(r()*.3-.15));
     o(b,k.g,C(W,M.s(hw,hh,hw)),k.c,{sh:1.6});
     if(k.sq)o(b,G.quad,C(W,M.t(-hw-.0015,hh*(k.ly[0]+k.ly[1])/2,0),M.ry(-Math.PI/2),M.s(k.w*.86,hh*(k.ly[1]-k.ly[0]),1)),[1,1,1],{tex:k.L});
     else o(b,k.lg,C(W,M.s(hw,hh,hw)),[1,1,1],{tex:k.L});
     /* Kapsel/Korken */o(b,G.cyl16,C(W,M.t(0,hh+.012,0),M.s(hw*.72,.035,hw*.72)),k.cap);o(b,G.cyl16,C(W,M.t(0,hh-.012,0),M.s(hw*.74,.012,hw*.74)),k.cap)}}
   /* dunkle Rückwand hinter dem Regal, damit die Flaschen satt davor stehen; Licht von vorn statt Glühpunkte */bx(b,IE-.02,IE,1.2,2.6,BZ0+.2,BZ1-.2,"#1c120c");}
  for(let z=BZ0+.45;z<BZ1-.2;z+=1.08){const x=BX0-.55;o(b,G.cyl16,C(M.t(x,.82,z),M.s(.38,.06,.38)),"#5a1414");o(b,G.cyl,C(M.t(x,.45,z),M.s(.05,.74,.05)),"#c9a24a");o(b,G.torC,C(M.t(x,.35,z),M.s(.38,.38,.38)),"#c9a24a");solid(x-.18,x+.18,z-.18,z+.18,.86);seat(b,x,z,Math.PI/2,.86,SF,"sit at the bar")}
  // Tische mit Kerzen
  const TB=[[18.3,75.3],[21.1,75.3],[26.6,75.3],[18.3,78.5],[21.1,78.5],[24.0,78.6],[26.6,78.5]];
  for(const[x,z]of TB){roundTable(b,x,z,.34,.74,"#1a1210","#111",SF);for(const a of[0,2.2,4.2]){const cx=x+Math.cos(a)*.66,cz=z+Math.sin(a)*.66;chair(b,cx,cz,Math.atan2(x-cx,z-cz),"#1b1312","#5a1414",SF)}
   o(b,G.cyl16,C(M.t(x,SF+.8,z),M.s(.09,.1,.09)),[.75,.15,.1],{tr:1,a:.7});o(b,G.sph8,C(M.t(x,SF+.83,z),M.s(.03,.045,.03)),[1,.75,.35],{unlit:1});LIGHTS.add([x,SF+.84,z],[1,.6,.25],.9,x+z,3.5)}
  // Plakate an der linken Wand (Innen)
  [[vintage({seed:21,bg:"#1d2b4a",c1:"#c9a24a",c2:"#e9dcbc",c3:"#141414",motif:"sax",t1:"tonight",t2:"THE TRIO",t3:"piano · bass · drums",t4:"The Low Note · 9 pm"}),74.6],
   [vintage({seed:23,bg:"#6b1f1f",c1:"#e8b04a",c2:"#f1e6c8",c3:"#141414",motif:"keys",t1:"sunday",t2:"OPEN MIC",t3:"bring your hands",t4:"The Low Note · 8 pm"}),77.4],
   [vintage({seed:29,bg:"#2b2b2b",c1:"#b5452c",c2:"#d8a24a",c3:"#e9dcbc",motif:"sun",t1:"late night",t2:"JAM",t3:"sessions till 2 am",t4:"The Low Note"}),80.2]].forEach(([t2,z])=>framed(b,t2,IW+.04,2.1,z,Math.PI/2,.9,1.27));
  // ---------- mehr Details: Instrumente, Bühnentechnik, Bar, Deko ----------
  {const GOLD="#d4a73a",BL="#111",y=ST;
   /* Saxofon auf Ständer */{const x=22.9,z=85.0;for(const a of[0,2.1,4.2])o(b,G.cyl,segM([x,y,z],[x+Math.cos(a)*.22,y+.02,z+Math.sin(a)*.22],.012),BL);o(b,G.cyl,segM([x,y,z],[x,y+.3,z],.015),BL);
    o(b,G.cyl,segM([x,y+.36,z],[x,y+.86,z],.045),GOLD);o(b,G.sph,C(M.t(x+.04,y+.34,z),M.s(.13,.1,.1)),GOLD);o(b,G.cyl,segM([x+.04,y+.34,z],[x+.13,y+.5,z],.05),GOLD);o(b,G.cone32,C(M.t(x+.16,y+.6,z),M.rz(-.25),M.s(.22,.22,.22)),GOLD);
    o(b,G.cyl,segM([x,y+.86,z],[x-.05,y+.98,z],.02),GOLD);o(b,G.cyl,segM([x-.05,y+.98,z],[x-.13,y+.96,z],.012),BL);for(let k=0;k<5;k++)o(b,G.sph,C(M.t(x+.045,y+.45+k*.08,z),M.s(.03,.03,.03)),"#e9dfc2")}
   /* Trompete auf kleinem Ständer */{const x=23.6,z=85.3;o(b,G.cyl,segM([x,y,z],[x,y+.45,z],.012),BL);o(b,G.cyl,segM([x-.2,y+.5,z],[x+.18,y+.5,z],.016),GOLD);o(b,G.cyl,segM([x-.12,y+.55,z],[x+.08,y+.55,z],.014),GOLD);
    o(b,G.cone32,C(M.t(x+.26,y+.5,z),M.rz(Math.PI/2),M.s(.16,.18,.16)),GOLD);for(const k of[-.04,0,.04])o(b,G.cyl,segM([x+k,y+.55,z],[x+k,y+.6,z],.008),GOLD)}
   /* Gitarren-Verstärker + E-Gitarre */{const x=27.05,z=85.25;bx(b,x-.32,x+.32,y,y+.55,z-.17,z+.17,"#1a1a1a");o(b,G.quad,C(M.t(x,y+.3,z-.172),M.ry(Math.PI),M.s(.56,.36,1)),"#3a3326");bx(b,x-.3,x+.3,y+.48,y+.53,z-.175,z-.168,"#c9a24a");
    const gx=26.5,gz=85.45;o(b,G.cyl,segM([gx,y,gz],[gx,y+.35,gz+.1],.012),BL);o(b,G.sph,C(M.t(gx,y+.45,gz),M.rx(-.25),M.s(.32,.42,.07)),"#8a1c1c");o(b,G.cyl,segM([gx,y+.62,gz-.05],[gx,y+1.15,gz-.17],.022),"#3a2616");o(b,G.box,C(M.t(gx,y+1.2,gz-.18),M.rx(-.25),M.s(.06,.12,.03)),BL)}
   /* Monitore (Keile) vorn, PA-Boxen an den Seiten */for(const x of[22.4,25.4]){o(b,G.box,C(M.t(x,y+.17,SZ0+.35),M.rx(.55),M.s(.55,.3,.35)),"#151515");o(b,G.quad,C(M.t(x,y+.2,SZ0+.24),M.rx(.55),M.ry(Math.PI),M.s(.46,.22,1)),"#2c2c2c")}
   for(const x of[16.75,27.25]){const z=SZ0+.25;o(b,G.cyl,segM([x,y,z],[x,y+1.75,z],.02),BL);for(const a of[0,2.1,4.2])o(b,G.cyl,segM([x,y+.3,z],[x+Math.cos(a)*.35,y,z+Math.sin(a)*.35],.012),BL);bx(b,x-.24,x+.24,y+1.75,y+2.5,z-.2,z+.2,"#151515");
    o(b,G.cyl48,C(M.t(x,y+1.95,z-.205),M.rx(Math.PI/2),M.s(.3,.01,.3)),"#2c2c2c");o(b,G.cyl48,C(M.t(x,y+2.32,z-.205),M.rx(Math.PI/2),M.s(.12,.01,.12)),"#2c2c2c")}
   /* Notenständer, Hocker, Kabel, Lichtkegel */for(const[x,z]of[[24.15,84.15],[25.55,83.35]]){o(b,G.cyl,segM([x,y,z],[x,y+1.05,z],.01),BL);o(b,G.box,C(M.t(x,y+1.12,z-.05),M.rx(-.5),M.s(.48,.32,.01)),BL);o(b,G.quad,C(M.t(x,y+1.13,z-.058),M.rx(-.5),M.ry(Math.PI),M.s(.4,.26,1)),[1,1,1],{tex:sheet})}
   o(b,G.cyl48,C(M.t(24.2,y+.33,84.55),M.s(.32,.05,.32)),"#5a1414");o(b,G.cyl,C(M.t(24.2,y+.16,84.55),M.s(.03,.32,.03)),"#c9a24a");
   for(const[a,c]of[[[16.9,82.3],[22.3,82.2]],[[22.4,82.3],[23.6,82.3]],[[27.1,85.0],[25.6,84.6]]])o(b,G.cyl,segM([a[0],y+.012,a[1]],[c[0],y+.012,c[1]],.012),BL);
   o(b,G.beamO,C(M.t(21.2,(y+.06+3.7)/2,83.2),M.s(2.4,3.64-y,2.4)),[1,.86,.6],{unlit:1,tr:1,a:.04});
   o(b,G.cyl48,C(M.t(26.4,y+.006,84.25),M.s(2.4,.01,2.0)),"#3a1d1d");
   /* Bar: Zapfhähne, Gläserregal, Kasse, Shaker, Lampen, Tafel */
   {/* Zapfanlage: Hähne und Griffe zum Barkeeper (+x) */const x=BX0+.3;bx(b,x-.08,x+.08,1.13,1.45,76.3,77.3,"#c9ccd0");for(const z of[76.5,76.8,77.1]){o(b,G.cyl,segM([x+.08,1.38,z],[x+.15,1.38,z],.014),"#c9ccd0");o(b,G.cyl,segM([x+.15,1.38,z],[x+.16,1.31,z],.01),"#c9ccd0");o(b,G.cyl,segM([x+.14,1.39,z],[x+.17,1.6,z],.018),z===76.8?"#c9a24a":BL);o(b,G.sph8,C(M.t(x+.17,1.61,z),M.s(.04,.04,.04)),z===76.8?"#c9a24a":BL)}
    bx(b,BX0+.02,BX0+.55,1.13,1.14,75.9,77.7,"#1a1a1a")}
   bx(b,BX0+.05,BX1-.05,2.32,2.36,75.0,79.8,"#3a2616");for(let z=75.15;z<79.7;z+=.2)for(const x of[BX0+.25,BX0+.5]){/* Weinglas kopfüber: Fuß im Regal, Stiel, Kelch hängt nach unten */o(b,G.cyl16,C(M.t(x,2.312,z),M.s(.07,.008,.07)),[.85,.9,.92],{tr:1,a:.5});o(b,G.cyl,segM([x,2.308,z],[x,2.196,z],.005),[.85,.9,.92],{tr:1,a:.5});o(b,G.cone,C(M.t(x,2.153,z),M.s(.085,.09,.085)),[.85,.9,.92],{tr:1,a:.4})}
   for(const z of[75.0,79.8])o(b,G.cyl,segM([BX0+.3,2.36,z],[BX0+.3,4.17,z],.01),BL);
   bx(b,BX0+.15,BX0+.55,1.13,1.33,79.7,80.2,"#2a2a2a");o(b,G.box,C(M.t(BX0+.3,1.42,79.95),M.rz(.3),M.s(.04,.16,.36)),"#2a2a2a");
   o(b,G.cyl16,C(M.t(BX0+.3,1.24,75.2),M.s(.09,.22,.09)),"#c9ccd0");o(b,G.cyl16,C(M.t(BX0+.35,1.21,78.4),M.s(.22,.16,.22)),"#c9ccd0");
   for(const[z,c]of[[77.9,[.25,.45,.2]],[78.05,[.6,.5,.25]],[74.6,[.45,.2,.1]]]){o(b,G.cyl16,C(M.t(BX0+.45,1.27,z),M.s(.07,.28,.07)),c,{tr:1,a:.85});o(b,G.cyl,C(M.t(BX0+.45,1.45,z),M.s(.025,.08,.025)),c)}
   for(const z of[75.4,77.4,79.4])hang(b,BX0+.2,z,4.17,2.75,.09,[1,.75,.45]);
   {const mt=cvF(512,384,(x,w,h)=>{x.fillStyle="#1c1f1d";x.fillRect(0,0,w,h);x.strokeStyle="#c9a24a";x.lineWidth=8;x.strokeRect(6,6,w-12,h-12);x.fillStyle="#f2efe6";x.textAlign="center";x.font="italic 600 54px 'Cormorant Garamond', Georgia, serif";x.fillText("cocktails",w/2,70);
     x.font="500 28px Inter, Arial";[["old fashioned","9"],["negroni","8"],["french 75","10"],["espresso martini","9"],["blue note sour","8"]].forEach(([a,p],i)=>{x.textAlign="left";x.fillText(a,40,130+i*48);x.textAlign="right";x.fillText(p+" $",w-40,130+i*48)})});
    o(b,G.box,C(M.t(IE-.03,2.1,81.55),M.s(.03,.95,1.25)),"#3a2616");o(b,G.quad,C(M.t(IE-.05,2.1,81.55),M.ry(-Math.PI/2),M.s(1.15,.86,1)),[1,1,1],{tex:mt})}
   /* Deko: Schallplatten über den Fenstern, Empfangspult, Garderobe, Neon LIVE */
   for(const x of[18.2,19.8,28.2,29.8]){o(b,G.box,C(M.t(x,3.25,IN+.02),M.s(.6,.6,.02)),"#c9a24a");o(b,G.cyl48,C(M.t(x,3.25,IN+.04),M.rx(Math.PI/2),M.s(.5,.008,.5)),"#0d0d0e");o(b,G.cyl16,C(M.t(x,3.25,IN+.046),M.rx(Math.PI/2),M.s(.16,.006,.16)),x<25?"#b3171d":"#e8b04a")}
   {const x=22.2,z=73.55;bx(b,x-.3,x+.3,SF,1.1,z-.22,z+.22,"#2a1a12");bx(b,x-.33,x+.33,1.1,1.14,z-.25,z+.25,"#4a2a18");o(b,G.box,C(M.t(x-.05,1.16,z),M.ry(.2),M.s(.3,.025,.22)),"#5a1414");o(b,G.cyl,segM([x+.2,1.14,z],[x+.2,1.4,z],.01),"#c9a24a");o(b,G.cone,C(M.t(x+.2,1.46,z),M.s(.16,.12,.16)),"#1d4a2a");LIGHTS.add([x+.2,1.38,z],[1,.85,.5],.6);solid(x-.3,x+.3,z-.22,z+.22,1.15)}
   {const x=26.0,z=73.15;o(b,G.cyl,segM([x,SF,z],[x,1.85,z],.025),"#2a1a12");for(const a of[0,1.6,3.2,4.8])o(b,G.cyl,segM([x,1.7,z],[x+Math.cos(a)*.2,1.8,z+Math.sin(a)*.2],.012),"#2a1a12");o(b,G.box,C(M.t(x+.12,1.35,z),M.rz(.1),M.s(.28,.7,.12)),"#2b3442");solid(x-.25,x+.25,z-.25,z+.25,1.9)}
   {const lv=cvF(256,96,(x,w,h)=>{x.textAlign="center";x.textBaseline="middle";x.font="800 64px Inter, Arial";for(const[bl,c]of[[20,"rgba(255,60,60,.9)"],[0,"#ffe0e0"]]){x.shadowColor="#ff2a2a";x.shadowBlur=bl;x.fillStyle=c;x.fillText("LIVE",w/2,h/2)}});sign(b,lv,IW+.03,3.3,83.4,Math.PI/2,1.1,.42)}}
  // Licht
  b.lt.push([21.2,3.5,83.2,.85],[24.6,3.5,84.3,.5],[26.4,3.5,84.0,.45],[30.6,2.6,75.6,.5],[30.6,2.6,79.2,.5],[18.6,2.3,75.9,.22],[18.6,2.3,79.0,.22],[22.6,2.3,77.0,.22],[26.6,2.3,77.0,.22],[24.0,3.1,73.6,.22]);
  for(const[x,z]of[[18.6,75.9],[18.6,79.0],[22.6,77.0],[26.6,77.0]])hang(b,x,z,4.17,2.6,.1,[1,.7,.4]);
  // ---------- Flügel spielen ----------
  const KW=1.2116/52,WK=[],BKs=[];{let wi=0;for(let m=21;m<=108;m++){const n=m%12,blk=[1,3,6,8,10].includes(n);if(blk)BKs.push({m,x:-.6058+wi*KW});else{WK.push({m,x:-.6058+(wi+.5)*KW});wi++}}}
  const DOWN=new Map();/* midi -> Zeit */
  const S={on:false,k:0,oct:4,sus:false,t0:0},voices=new Map();let bus=null,rv=null;
  const audio=()=>{if(!actx||!AOUT)return null;if(!bus){bus=actx.createGain();bus.gain.value=.55;const comp=actx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;bus.connect(comp);comp.connect(AOUT);
    rv=actx.createConvolver();const L=actx.sampleRate*1.6,ir=actx.createBuffer(2,L,actx.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6)}rv.buffer=ir;const wet=actx.createGain();wet.gain.value=.22;bus.connect(rv);rv.connect(wet);wet.connect(comp)}return bus};
  const noteOn=(m,vel=.8)=>{if(m<21||m>108)return;DOWN.set(m,now());const out=audio();if(!out||!musicOn)return;if(actx.state!=="running")try{actx.resume()}catch(e){}
   noteOff(m,true);const t=actx.currentTime,f=440*2**((m-69)/12),g=actx.createGain(),lp=actx.createBiquadFilter();lp.type="lowpass";lp.Q.value=.5;lp.frequency.setValueAtTime(Math.min(16000,f*9+900),t);lp.frequency.exponentialRampToValueAtTime(Math.min(9000,f*3+500),t+1.2);
   const dec=Math.max(.9,5.5-(m-21)*.055),amp=vel*.22*(m<48?1.1:m>84?.7:1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.005);g.gain.setTargetAtTime(amp*.35,t+.006,.12);g.gain.setTargetAtTime(0,t+.25,dec*.45);
   const osc=[];[[1,1,0],[2,.5,1.5],[3,.22,-2],[4,.12,3],[5,.06,0],[6,.035,2]].forEach(([h,a,dt2])=>{const fh=f*h*Math.sqrt(1+.00035*h*h);if(fh>18000)return;const o2=actx.createOscillator(),og=actx.createGain();o2.type=h===1?"triangle":"sine";o2.frequency.value=fh;o2.detune.value=dt2;og.gain.setValueAtTime(a,t);og.gain.setTargetAtTime(a*.25,t+.02,dec*.3/h);o2.connect(og);og.connect(lp);o2.start(t);osc.push(o2)});
   {const n=actx.createBufferSource(),nf=actx.createBiquadFilter(),ng=actx.createGain();n.buffer=SND.ok()?(()=>{const bb=actx.createBuffer(1,2048,actx.sampleRate),d=bb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);return bb})():null;if(n.buffer){nf.type="bandpass";nf.frequency.value=Math.min(6000,f*4);nf.Q.value=1;ng.gain.value=vel*.05;n.connect(nf);nf.connect(ng);ng.connect(lp);n.start(t)}}
   lp.connect(g);g.connect(out);const v={g,osc,held:true,t};voices.set(m,v);if(voices.size>28){const k0=voices.keys().next().value;noteOff(k0,true)}};
  const noteOff=(m,kill)=>{const v=voices.get(m);DOWN.delete(m);if(!v)return;v.held=false;if(S.sus&&!kill)return;const t=actx.currentTime;try{v.g.gain.cancelScheduledValues(t);v.g.gain.setTargetAtTime(0,t,kill?.02:.09);for(const o2 of v.osc)o2.stop(t+(kill?.2:.7))}catch(e){}voices.delete(m)};
  const susOff=()=>{S.sus=false;for(const[m,v]of[...voices])if(!v.held)noteOff(m)};
  // --- Bildschirm-Klaviatur (Touch + Maus), PC zusätzlich Tastatur ---
  const css=document.createElement("style");css.textContent=`.pnoUI{position:fixed;left:50%;bottom:calc(var(--sab) + 10px - var(--gb));transform:translateX(-50%);z-index:7;width:min(980px,calc(100vw - 20px));display:flex;flex-direction:column;gap:8px;user-select:none;-webkit-user-select:none;touch-action:none}
  .pnoUI .bar{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap}.pnoUI .bar button{min-height:38px;padding:7px 14px;font-size:14px}.pnoUI .bar .lab{color:#fff;font:600 14px Inter,sans-serif;background:rgba(10,10,12,.75);padding:8px 14px;border-radius:99px;min-width:54px;text-align:center}
  .pnoUI .bar button.on{background:#d8a84a;color:#111}.pnoUI .kb{position:relative;height:clamp(110px,26vh,210px);background:#0b0b0c;border-radius:10px;padding:6px 6px 8px;box-shadow:0 10px 30px rgba(0,0,0,.5)}
  .pnoUI .w{position:absolute;top:6px;bottom:8px;background:linear-gradient(#f6f3ea,#e8e3d6);border:1px solid #888;border-radius:0 0 6px 6px;display:flex;align-items:flex-end;justify-content:center;color:#666;font:700 12px Inter,sans-serif;padding-bottom:6px;box-sizing:border-box}
  .pnoUI .b{position:absolute;top:6px;height:60%;background:linear-gradient(#2a2a2d,#0c0c0d);border-radius:0 0 5px 5px;z-index:2;display:flex;align-items:flex-end;justify-content:center;color:#aaa;font:700 11px Inter,sans-serif;padding-bottom:5px;box-sizing:border-box}
  .pnoUI .w.dn{background:linear-gradient(#e4dccb,#d6cdb8)}.pnoUI .b.dn{background:#3d3d42}.pnoUI .hint{color:#ddd;font:500 12px Inter,sans-serif;text-align:center;text-shadow:0 1px 3px #000}
  @media(max-height:460px){.pnoUI .kb{height:clamp(90px,38vh,170px)}.pnoUI .bar button{min-height:32px;padding:5px 11px;font-size:12px}.pnoUI .hint{display:none}}`;document.head.append(css);
  const ui=document.createElement("div");ui.className="pnoUI";ui.hidden=true;document.body.append(ui);
  const PCW=["a","s","d","f","g","h","j","k","l",";","'"],PCB={w:1,r:3,t:6,y:8,u:10,o:13,p:15}/* E = aufstehen, daher D# auf R */;/* Halbtöne über dem Grundton */
  const pcMap=()=>{const base=12*S.oct+12,m={};const wSemi=[0,2,4,5,7,9,11,12,14,16,17];PCW.forEach((k,i)=>m[k]=base+wSemi[i]);for(const k in PCB)m[k]=base+PCB[k];return m};
  let keyEls=new Map();
  const buildKB=()=>{ui.innerHTML="";const bar=document.createElement("div");bar.className="bar";const mkB2=(t,fn,cls)=>{const e=document.createElement("button");e.className=cls||"ghost";e.textContent=t;e.tabIndex=-1;e.onmousedown=ev=>ev.preventDefault();e.onclick=ev=>{ev.stopPropagation();fn()};return e};
   const lab=document.createElement("span");lab.className="lab";lab.textContent="C"+S.oct;bar.append(mkB2("◀ octave",()=>{S.oct=Math.max(1,S.oct-1);buildKB()}),lab,mkB2("octave ▶",()=>{S.oct=Math.min(6,S.oct+1);buildKB()}));
   const sus=mkB2("sustain",()=>{S.sus?susOff():S.sus=true;sus.classList.toggle("on",S.sus)});sus.classList.toggle("on",S.sus);bar.append(sus,mkB2(TOUCH?"stand up":"stand up (E)",()=>stand(),"exitR"));ui.append(bar);
   const kb=document.createElement("div");kb.className="kb";ui.append(kb);keyEls=new Map();const base=12*S.oct+12,nW=15,map=pcMap(),inv={};for(const k in map)inv[map[k]]=k.toUpperCase();
   let wi=0;for(let m=base;m<=base+24;m++){const n=m%12;if([1,3,6,8,10].includes(n))continue;const e=document.createElement("div");e.className="w";e.style.left=`calc(6px + (100% - 12px) * ${wi/nW})`;e.style.width=`calc((100% - 12px) / ${nW} - 2px)`;if(!TOUCH&&inv[m])e.textContent=inv[m];e.dataset.m=m;kb.append(e);keyEls.set(m,e);wi++}
   wi=0;for(let m=base;m<=base+24;m++){const n=m%12;if([1,3,6,8,10].includes(n)){const e=document.createElement("div");e.className="b";e.style.left=`calc(6px + (100% - 12px) * ${wi/nW} - (100% - 12px) / ${nW} * .31)`;e.style.width=`calc((100% - 12px) / ${nW} * .62)`;if(!TOUCH&&inv[m])e.textContent=inv[m];e.dataset.m=m;kb.append(e);keyEls.set(m,e)}else wi++}
   const hint=document.createElement("div");hint.className="hint";hint.textContent=TOUCH?"tap or slide over the keys":"play with A S D F G H J K L ; ' and W R T Y U O P  ·  ← → octave  ·  hold Space for sustain  ·  E stand up";ui.append(hint);
   const ptr=new Map();const at=(x,y)=>{const e=document.elementFromPoint(x,y);return e&&e.dataset&&e.dataset.m?+e.dataset.m:null};
   kb.onpointerdown=e=>{e.preventDefault();e.stopPropagation();const m=at(e.clientX,e.clientY);if(m==null)return;try{kb.setPointerCapture(e.pointerId)}catch(_){}ptr.set(e.pointerId,m);const r=e.target.getBoundingClientRect(),vel=.55+.45*Math.min(1,(e.clientY-r.top)/r.height);noteOn(m,vel)};
   kb.onpointermove=e=>{if(!ptr.has(e.pointerId))return;const m=at(e.clientX,e.clientY),o2=ptr.get(e.pointerId);if(m!=null&&m!==o2){noteOff(o2);noteOn(m,.7);ptr.set(e.pointerId,m)}};
   const up=e=>{if(!ptr.has(e.pointerId))return;noteOff(ptr.get(e.pointerId));ptr.delete(e.pointerId)};kb.onpointerup=up;kb.onpointercancel=up;kb.onlostpointercapture=up};
  addEventListener("keydown",e=>{if(!S.on)return;const k=e.key.toLowerCase();e.stopImmediatePropagation();if(k==="escape"||k==="e"){e.preventDefault();if(!e.repeat&&now()-S.t0>350)stand();return}if(k===" "){e.preventDefault();if(!S.sus){S.sus=true;buildKB()}return}
   if(k==="arrowleft"||k==="arrowright"){e.preventDefault();S.oct=Math.max(1,Math.min(6,S.oct+(k==="arrowleft"?-1:1)));buildKB();return}if(e.repeat)return;const m=pcMap()[k];if(m!=null){e.preventDefault();noteOn(m,.8)}},true);
  addEventListener("keyup",e=>{if(!S.on)return;const k=e.key.toLowerCase();e.stopImmediatePropagation();if(k===" "){susOff();buildKB();return}const m=pcMap()[k];if(m!=null)noteOff(m)},true);
  const sit=()=>{S.on=true;S.t0=now();P.x=19.65;P.z=83.2;P.y=ST;P.yaw=Math.PI/2;P.moving=false;keys.clear();try{document.exitPointerLock&&document.exitPointerLock()}catch(e){}buildKB();ui.hidden=false;audio()};
  const stand=()=>{S.on=false;ui.hidden=true;for(const m of[...voices.keys()])noteOff(m,true);S.sus=false;P.x=18.85;P.z=83.2;P.y=ST;P.yaw=-Math.PI/2;cy=Math.PI/2;cp=.12;camD=2.6;if(!TOUCH&&!modal)try{const pl=cv.requestPointerLock();pl&&pl.catch&&pl.catch(()=>{})}catch(e){}};
  INTER.push({b,x:19.3,z:83.2,r:1.3,ok:()=>!S.on&&inB(b,P.x,P.z),label:"play the piano",btn:"Play",act:sit});
  STEPS.push(dt=>{S.k+=((S.on?1:0)-S.k)*Math.min(1,dt*7);if(S.on)for(const[m,e]of keyEls)e.classList.toggle("dn",DOWN.has(m))});
  b.dyn=(out,t,eye)=>{if(Math.hypot(eye[0]-21,eye[2]-83)>16)return;const wk={g:G.box,c:col("#f3efe4")},wkd={g:G.box,c:col("#cfc8b6")},bk={g:G.box,c:col("#111113")},bkd={g:G.box,c:col("#2c2c30")};
   for(const k of WK){const d=DOWN.has(k.m);out.push([d?wkd:wk,C(PO,B(k.x-KW*.47,k.x+KW*.47,.72-(d?.008:0),.745-(d?.008:0),-.17,0))])}
   for(const k of BKs){const d=DOWN.has(k.m);out.push([d?bkd:bk,C(PO,B(k.x-.0068,k.x+.0068,.745-(d?.007:0),.768-(d?.007:0),-.1,0))])}};
  // Barkeeper
  NPCS.push((D,t)=>{const wipe=Math.max(0,Math.sin(t*.21+1))**4,fg=figure(D,C(M.t(30.75,SF,77.4+Math.sin(t*.13)*.8),M.ry(-Math.PI/2),M.t(0,1,0),M.rx(.12),M.t(0,-1,0)),[1.1,1.1,1.1],0,0,t,{rc:0,rr:.5+wipe*.2*Math.sin(t*5),lr:.45,suit:[hex("#1a1a1c"),hex("#1a1a1c"),hex("#0d0d0d")]});
   D.push({g:G.box,m:C(fg.ch,M.t(0,.46,.122),M.rx(-.1),M.s(.15,.24,.03)),c:hex("#e8e4da")});D.push({g:G.box,m:C(fg.ch,M.t(0,.55,.14),M.s(.09,.03,.012)),c:hex("#7d1418")})});
  return{busy:()=>S.on,step:dt=>{P.moving=false},eBtn:()=>false,ui:()=>S.on,duck:()=>S.on,sitK:()=>S.k,drop:()=>(.9-.57)*S.k,reach:()=>S.k*.62,
   cam:()=>{if(!S.on)return null;const k=sm(0,1,(now()-S.t0)/.7),tch=TOUCH;const e=tch?[18.95,2.5,81.6]:[19.1,2.25,81.8],T2=tch?[20.6,.38,83.4]:[20.55,.78,83.35];if(k>=1||!CAMV)return{e,T:T2};return{e:CAMV.e.map((v,i)=>v+(e[i]-v)*k),T:CAMV.T.map((v,i)=>v+(T2[i]-v)*k)}},
   key:()=>{if(S.on){stand();return true}return false}}})();
 MODS.push(PNO);
