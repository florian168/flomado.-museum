
// ===== CASINO (Demo) – "Private Boutique Casino" gegenüber der Straße =====
// Grundriss 14,5 × 14,5 m nach Plan, um 180° gedreht: Eingang zeigt zur Straße (Plan-Süden = Welt −z).
// Plan-Koordinaten: u = Plan-Ost (0…14,5), v = Plan-Süd (0…14,5)  →  Welt x = 29,25 − u, z = 48,5 − v.
// Spieltische/Slots sind nur Modelle mit festen IDs (CASINO.tables) – Spiellogik kann später pro Tisch angehängt werden.
const CASINO=(()=>{
 const X=u=>29.25-u,Z=v=>48.5-v,FY=.45,WH=4.6,CEIL=4.2,FOOT=[14.75,29.25,34,48.5];
 const CL=[],SEATS=[],TABLES=[],CLT=[];/* CL: statisch, CLT: mit Textur */
 const I=M.I(),col=c=>typeof c==="string"?hex(c):c;
 const o=(g,m,c,ex={})=>(ex.tex?CLT:CL).push({g,m,c:col(c),...ex});
 const bx=(x0,x1,y0,y1,z0,z1,c,ex)=>o(G.box,B(x0,x1,y0,y1,z0,z1),c,ex);
 const pbx=(u0,u1,y0,y1,v0,v1,c,ex)=>bx(X(u1),X(u0),y0,y1,Z(v1),Z(v0),c,ex);
 const solidW=(x0,x1,y0,y1,z0,z1)=>{COL.push([x0,x1,z0,z1,y1]);CAM.push([x0,x1,y0,y1,z0,z1])};
 const PM=(u,v,y,yaw)=>C(M.t(X(u),y,Z(v)),M.ry(yaw||0));
 // --- Geometrie-Helfer ---
 const boxW=(x0,x1,y0,y1,z0,z1,tu,tv)=>{const P=[],N=[],Uv=[],Ix=[],cx=(x0+x1)/2,cy=(y0+y1)/2,cz=(z0+z1)/2,hx=(x1-x0)/2,hy=(y1-y0)/2,hz=(z1-z0)/2;
  for(const[n,u,v,hn,hu,hv]of[[[0,0,1],[1,0,0],[0,1,0],hz,hx,hy],[[0,0,-1],[-1,0,0],[0,1,0],hz,hx,hy],[[1,0,0],[0,0,-1],[0,1,0],hx,hz,hy],[[-1,0,0],[0,0,1],[0,1,0],hx,hz,hy],[[0,1,0],[1,0,0],[0,0,-1],hy,hx,hz],[[0,-1,0],[1,0,0],[0,0,1],hy,hx,hz]]){
   const b=P.length/3;for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(cx+n[0]*hn+u[0]*a*hu+v[0]*c*hv,cy+n[1]*hn+u[1]*a*hu+v[1]*c*hv,cz+n[2]*hn+u[2]*a*hu+v[2]*c*hv);N.push(...n);Uv.push((a+1)*hu/tu,(c+1)*hv/tv)}Ix.push(b,b+1,b+2,b,b+2,b+3)}return mk(P,N,Uv,Ix)};
 const quadR=(w,h,ru,rv)=>mk([-w/2,-h/2,0,w/2,-h/2,0,w/2,h/2,0,-w/2,h/2,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,0,ru,0,ru,rv,0,rv],[0,1,2,0,2,3]);
 /* Ringsektor (r0=0: Kreissegment), Winkel ab +x Richtung +z; Oberseite planar UV (für Filz) */
 const arcSlab=(r0,r1,a0,a1,y0,y1,S)=>{const P=[],N=[],Uv=[],Ix=[],uv=(x,z)=>[.5-x/r1*.5,z/r1*.5+.5],q=(a,b,c,d,n,uvs)=>{const s=P.length/3;for(const p of[a,b,c,d])P.push(...p);for(let k=0;k<4;k++){N.push(...n);Uv.push(...(uvs?uvs[k]:[0,0]))}Ix.push(s,s+1,s+2,s,s+2,s+3)};
  for(let i=0;i<S;i++){const A=a0+(a1-a0)*i/S,Bq=a0+(a1-a0)*(i+1)/S,c0=Math.cos(A),s0=Math.sin(A),c1=Math.cos(Bq),s1=Math.sin(Bq),am=(A+Bq)/2;
   const o0=[c0*r1,s0*r1],o1=[c1*r1,s1*r1],i0=[c0*r0,s0*r0],i1=[c1*r0,s1*r0];
   q([i0[0],y1,i0[1]],[o0[0],y1,o0[1]],[o1[0],y1,o1[1]],[i1[0],y1,i1[1]],[0,1,0],[uv(...i0),uv(...o0),uv(...o1),uv(...i1)]);
   q([i0[0],y0,i0[1]],[i1[0],y0,i1[1]],[o1[0],y0,o1[1]],[o0[0],y0,o0[1]],[0,-1,0]);
   q([o0[0],y0,o0[1]],[o1[0],y0,o1[1]],[o1[0],y1,o1[1]],[o0[0],y1,o0[1]],[Math.cos(am),0,Math.sin(am)]);
   if(r0>0)q([i1[0],y0,i1[1]],[i0[0],y0,i0[1]],[i0[0],y1,i0[1]],[i1[0],y1,i1[1]],[-Math.cos(am),0,-Math.sin(am)])}
  for(const[A,sg]of[[a0,-1],[a1,1]]){const c=Math.cos(A),s=Math.sin(A),n=[-s*sg,0,c*sg];q([c*r0,y0,s*r0],[c*r1,y0,s*r1],[c*r1,y1,s*r1],[c*r0,y1,s*r0],n)}return mk(P,N,Uv,Ix)};
 // --- Texturen (alles gezeichnet, nur Boden & Teppiche sind Fotos) ---
 const woodLines=(x,w,h,r,a)=>{for(let i=0;i<70;i++){x.strokeStyle=`rgba(${r()<.5?20:90},${r()<.5?8:40},0,${a*(.3+r()*.7)})`;x.lineWidth=.6+r()*1.4;x.beginPath();let px=r()*w;x.moveTo(px,0);for(let y=0;y<=h;y+=16){px+=(r()-.5)*2.2;x.lineTo(px,y)}x.stroke()}};
 const panelT=cvT(512,512,(x,w,h)=>{const r=R(71);x.fillStyle="#4a2014";x.fillRect(0,0,w,h);woodLines(x,w,h,r,.25);
  const pan=(px,py,pw,ph)=>{x.fillStyle="rgba(0,0,0,.35)";x.fillRect(px,py,pw,ph);x.fillStyle="#5a2818";x.fillRect(px+8,py+8,pw-16,ph-16);x.fillStyle="rgba(255,190,140,.12)";x.fillRect(px+8,py+8,pw-16,5);x.fillRect(px+8,py+8,5,ph-16);
   x.fillStyle="rgba(0,0,0,.28)";x.fillRect(px+8,py+ph-13,pw-16,5);x.fillRect(px+pw-13,py+8,5,ph-16);x.strokeStyle="rgba(255,200,150,.10)";x.lineWidth=2;x.strokeRect(px+26,py+26,pw-52,ph-52)};
  pan(24,24,w-48,140);pan(24,190,w-48,298)});
 const brickT=cvT(256,256,(x,w,h)=>{const r=R(5);x.fillStyle="#3a2a22";x.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=-1;i<5;i++){const ox=(j%2)*32;x.fillStyle=`rgb(${110+r()*40|0},${44+r()*18|0},${30+r()*14|0})`;x.fillRect(i*64+ox+2,j*16+2,60,12)}});
 const slateT=cvT(256,256,(x,w,h)=>{const r=R(8);x.fillStyle="#1c1f26";x.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<9;i++){const ox=(j%2)*16,g=38+r()*22|0;x.fillStyle=`rgb(${g},${g+4},${g+12})`;x.fillRect(i*32+ox+1,j*32+1,30,30);x.fillStyle="rgba(0,0,0,.35)";x.fillRect(i*32+ox+1,j*32+27,30,4)}});
 const feltBJ=cvT(1024,1024,(x,w,h)=>{x.fillStyle="#0f4a2e";x.fillRect(0,0,w,h);const g=x.createRadialGradient(512,512,40,512,512,520);g.addColorStop(0,"rgba(255,255,255,.08)");g.addColorStop(1,"rgba(0,0,0,.25)");x.fillStyle=g;x.fillRect(0,0,w,h);
  x.strokeStyle="#d9c27a";x.lineWidth=5;x.beginPath();x.arc(512,512,330,.15*Math.PI,.85*Math.PI);x.stroke();x.beginPath();x.arc(512,512,250,.18*Math.PI,.82*Math.PI);x.stroke();
  for(let k=0;k<7;k++){const a=Math.PI*(k+1)/8,px=512-Math.cos(a)*420,py=512+Math.sin(a)*420;x.beginPath();x.ellipse(px,py,40,30,a-Math.PI/2,0,7);x.stroke()}
  x.fillStyle="#e8d58f";x.textAlign="center";x.font="700 34px Georgia, serif";x.fillText("BLACKJACK PAYS 3 TO 2",512,640);x.font="500 24px Georgia, serif";x.fillText("Dealer must stand on 17 and must draw to 16",512,690);x.fillText("INSURANCE PAYS 2 TO 1",512,800)});
 const feltR=cvT(512,1024,(x,w,h)=>{x.fillStyle="#0f4a2e";x.fillRect(0,0,w,h);const RED=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36],cw=96,ch=48,x0=112,y0=300;x.lineWidth=2;x.strokeStyle="#e9e2c9";x.textAlign="center";x.textBaseline="middle";
  x.fillStyle="#1c7a3e";x.fillRect(x0,y0-60,cw*3,58);x.strokeRect(x0,y0-60,cw*3,58);x.fillStyle="#fff";x.font="700 30px Georgia";x.fillText("0",x0+cw*1.5,y0-31);
  for(let n=1;n<=36;n++){const c=(n-1)%3,rw=Math.floor((n-1)/3),px=x0+c*cw,py=y0+rw*ch;x.strokeRect(px,py,cw,ch);x.fillStyle=RED.includes(n)?"#b3161c":"#111";x.beginPath();x.ellipse(px+cw/2,py+ch/2,26,18,0,0,7);x.fill();x.fillStyle="#fff";x.font="700 22px Georgia";x.fillText(n,px+cw/2,py+ch/2+1)}
  x.font="600 20px Georgia";x.fillStyle="#e9e2c9";["1st 12","2nd 12","3rd 12"].forEach((t,i)=>{x.strokeRect(x0-70,y0+i*ch*4,66,ch*4);x.save();x.translate(x0-37,y0+i*ch*4+ch*2);x.rotate(-Math.PI/2);x.fillText(t,0,0);x.restore()})});
 const wheelT=cvT(512,512,(x)=>{x.translate(256,256);x.fillStyle="#3b2414";x.beginPath();x.arc(0,0,256,0,7);x.fill();const ORD=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],RED=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
  ORD.forEach((n,i)=>{const a0=i/37*Math.PI*2,a1=(i+1)/37*Math.PI*2;x.fillStyle=n===0?"#1c7a3e":RED.includes(n)?"#b3161c":"#111";x.beginPath();x.moveTo(0,0);x.arc(0,0,230,a0,a1);x.closePath();x.fill();x.save();x.rotate((a0+a1)/2);x.fillStyle="#fff";x.font="700 15px Georgia";x.textAlign="center";x.fillText(n,205,5);x.restore()});
  x.fillStyle="#6b4424";x.beginPath();x.arc(0,0,150,0,7);x.fill();x.fillStyle="#c9a14a";for(let k=0;k<8;k++){x.save();x.rotate(k*Math.PI/4);x.fillRect(-6,-140,12,110);x.restore()}x.beginPath();x.arc(0,0,34,0,7);x.fill()});
 const slotT=k=>cvT(256,512,(x,w,h)=>{const r=R(90+k),g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#2a0f4a");g.addColorStop(1,"#0c0620");x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle="#ffcf3a";x.textAlign="center";x.font="900 46px Arial";x.shadowColor="#ff8a00";x.shadowBlur=16;x.fillText(["777","BAR","★★★","DIAMOND","LUCKY 7"][k],w/2,70);x.shadowBlur=0;
  x.font="700 18px Arial";x.fillStyle="#b9a6ff";x.fillText("JACKPOT  "+(12000+k*3371).toLocaleString("en"),w/2,112);
  for(let c=0;c<3;c++){x.fillStyle="#f6f2ea";x.fillRect(18+c*76,150,68,190);for(let rr=0;rr<3;rr++){const sym=["7","🍒","🔔","◆","BAR"][Math.floor(r()*5)];x.fillStyle=sym==="7"?"#d4141c":sym==="◆"?"#1f6fe0":"#222";x.font=sym==="BAR"?"800 22px Arial":"700 40px Arial";x.fillText(sym,52+c*76,196+rr*62)}}
  x.strokeStyle="#ff3b6b";x.lineWidth=3;x.beginPath();x.moveTo(12,258);x.lineTo(w-12,258);x.stroke();x.fillStyle="#0c0620";x.fillRect(0,360,w,h-360);x.font="600 16px Arial";x.fillStyle="#8ef";["CREDIT 0","BET 1","WIN 0"].forEach((t,i)=>x.fillText(t,45+i*83,400));
  x.fillStyle="#6a35c9";x.fillRect(20,430,w-40,50);x.fillStyle="#fff";x.font="700 22px Arial";x.fillText("INSERT COIN",w/2,463)});
 const signT=cvT(1024,128,(x,w,h)=>{x.fillStyle="#2a1a10";x.fillRect(0,0,w,h);x.strokeStyle="#c9a14a";x.lineWidth=6;x.strokeRect(6,6,w-12,h-12);x.fillStyle="#ffdca0";x.shadowColor="#ffb040";x.shadowBlur=14;x.font="700 62px Cinzel, Georgia, serif";x.textAlign="center";x.textBaseline="middle";x.fillText("PRIVATE BOUTIQUE CASINO",w/2,h/2+3)});
 const winT=night=>cvT(256,384,(x,w,h)=>{if(night){x.fillStyle="#0c1222";x.fillRect(0,0,w,h);const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"rgba(120,140,200,.18)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,w,h)}
   else{const g=x.createRadialGradient(w/2,h*.45,10,w/2,h*.45,h*.7);g.addColorStop(0,"#ffe2a6");g.addColorStop(.6,"#e0a15a");g.addColorStop(1,"#8a4f22");x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle="rgba(70,30,12,.45)";x.fillRect(40,250,w-80,10);x.fillRect(40,180,w-80,8)}
  for(const s of[-1,1]){const cx=s<0?0:w;x.fillStyle=night?"#3a1210":"#7a2318";x.beginPath();x.moveTo(cx,0);x.lineTo(cx-s*-62,0);x.quadraticCurveTo(cx-s*-30,h*.5,cx-s*-48,h);x.lineTo(cx,h);x.fill();
   x.strokeStyle="rgba(0,0,0,.25)";x.lineWidth=3;for(let k=1;k<4;k++){x.beginPath();x.moveTo(cx-s*-k*14,0);x.lineTo(cx-s*-k*12,h);x.stroke()}}
  x.fillStyle="#2a140b";for(let i=0;i<=3;i++)x.fillRect(i*(w-10)/3,0,10,h);for(let j=0;j<=4;j++)x.fillRect(0,j*(h-10)/4,w,10)});
 const tuftT=cvT(256,256,(x,w,h)=>{x.fillStyle="#6b2f17";x.fillRect(0,0,w,h);for(let j=0;j<5;j++)for(let i=0;i<5;i++){const px=i*64+(j%2)*32,py=j*64;const g=x.createRadialGradient(px,py,2,px,py,30);g.addColorStop(0,"rgba(0,0,0,.55)");g.addColorStop(1,"rgba(255,170,120,.06)");x.fillStyle=g;x.beginPath();x.arc(px,py,30,0,7);x.fill()}});
 const louverT=cvT(128,128,(x,w,h)=>{x.fillStyle="#7a3a1e";x.fillRect(0,0,w,h);x.fillStyle="#2a120a";x.beginPath();x.moveTo(24,120);x.lineTo(24,56);x.arc(64,56,40,Math.PI,0);x.lineTo(104,120);x.fill();x.fillStyle="#a85a30";for(let y=40;y<118;y+=10)x.fillRect(24,y,80,4)});
 const floorT=tex("casino/floor.jpg"),rugG=tex("casino/rug_green.jpg"),rugL=tex("casino/rug_grey.jpg");
 const MAH="#4a2014",DWOOD="#2a140c",BRASS="#c9a14a",GOLD=[1,.84,.5],GREENV="#1d4a34",LEATH="#6b2f17";
 // ===== Außen =====
 const EXT={ext:1};
 bx(14.75,29.25,0,FY,34,48.5,"#3a3532",EXT);solidW(14.75,29.25,0,FY,34,48.5);/* Sockel = Fußboden innen */
 bx(13,31,0,.03,30.6,34,"#6f6a63",EXT);/* Vorplatz */
 // Außenwände: außen (ext) und innen getrennt, damit Innenlicht nicht nach außen "durchscheint"
 const wallP=(x0,x1,z0,z1,y0,y1,ext,tx)=>{o(boxW(x0,x1,y0,y1,z0,z1,1.25,1.4),I,[1,1,1],{tex:tx||panelT,...(ext?EXT:{})})};
 const DX0=15.05,DX1=16.95,DH=3.25;/* Türöffnung */
 const shell=(x0,x1,z0,z1)=>{const outer=z0<34.1||z1>48.4||x0<14.8||x1>29.2;solidW(x0,x1,0,WH,z0,z1);return outer};
 // Front (z 34…34.3) mit Türöffnung
 for(const[a,b]of[[14.75,DX0],[DX1,29.25]]){wallP(a,b,34,34.15,FY,WH,1);wallP(a,b,34.15,34.3,FY,CEIL,0);shell(a,b,34,34.3)}
 wallP(DX0,DX1,34,34.15,DH+.25,WH,1);wallP(DX0,DX1,34.15,34.3,DH+.25,CEIL,0);CAM.push([DX0,DX1,DH+.25,WH,34,34.3]);
 // Rück- und Seitenwände
 wallP(14.75,29.25,48.35,48.5,FY,WH,1);wallP(14.75,29.25,48.2,48.35,FY,CEIL,0);shell(14.75,29.25,48.2,48.5);
 for(const[a,b,c,d]of[[14.75,14.9,14.9,15.05],[29.1,29.25,28.95,29.1]]){wallP(a,b,34,48.5,FY,WH,1);wallP(c,d,34.3,48.2,FY,CEIL,0);shell(Math.min(a,c),Math.max(b,d),34,48.5)}
 // Ziegel-Pilaster, Gesims
 for(const x of[14.75,17.55,20.35,29.25])o(boxW(x-.32,x+.32,0,WH+.1,33.78,34.12,1,1),I,[1,1,1],{tex:brickT,...EXT});
 for(const x of[14.75,29.25])for(const z of[48.5])o(boxW(x-.32,x+.32,0,WH+.1,z-.3,z+.22,1,1),I,[1,1,1],{tex:brickT,...EXT});
 bx(14.45,29.55,WH,WH+.42,33.7,48.8,DWOOD,EXT);bx(14.35,29.65,WH+.3,WH+.4,33.6,48.9,"#3b2216",EXT);
 // Walmdach (Schiefer) mit Spitze und 3 Gauben
 {const ax=22,az=41.25,AY=8.7,E0=WH+.4,c=[[14.2,33.45],[29.8,33.45],[29.8,49.05],[14.2,49.05]],P=[],N=[],U=[],Ix=[];
  for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4],p0=[a[0],E0,a[1]],p1=[b[0],E0,b[1]],p2=[ax,AY,az],e1=p1.map((v,k)=>v-p0[k]),e2=p2.map((v,k)=>v-p0[k]);let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...n);n=n.map(v=>v/l);if(n[1]<0)n=n.map(v=>-v);
   const s=P.length/3,L=Math.hypot(e1[0],e1[2]),sl=Math.hypot(AY-E0,7.8);P.push(...p0,...p1,...p2);for(let k=0;k<3;k++)N.push(...n);U.push(0,0,L/1.1,0,L/2.2,sl/1.1);Ix.push(s,s+1,s+2)}
  o(mk(P,N,U,Ix),I,[1,1,1],{tex:slateT,...EXT});
  o(G.cyl,C(M.t(ax,AY+.25,az),M.s(.22,.5,.22)),"#8a5a2a",EXT);o(G.cone,C(M.t(ax,AY+.9,az),M.s(.14,.9,.14)),"#a8703a",EXT);
  for(const x of[18.2,22,25.8]){const z=35.9,y=E0+(1-(az-z)/7.8)*(AY-E0);bx(x-.48,x+.48,y-.6,y+.45,z-.6,z+.6,"#7a3a1e",EXT);o(G.tri,C(M.t(x,y+.45,z),M.s(1.12,.5,1.3)),"#6a3218",EXT);
   o(G.quad,C(M.t(x,y-.05,z-.61),M.ry(Math.PI),M.s(.8,.85,1)),[1,1,1],{tex:louverT,...EXT})}}
 // Fenster (außen warm leuchtend, innen Nachtglas), Wandlaternen, Hecke
 for(const x of[27.3,25,22.7]){o(G.quad,C(M.t(x,2.35,33.985),M.ry(Math.PI),M.s(1.5,2.3,1)),[1,1,1],{tex:winT(0),unlit:1,...EXT});o(G.quad,C(M.t(x,2.35,34.315),M.s(1.5,2.3,1)),[1,1,1],{tex:winT(1),unlit:1});
  bx(x-.85,x+.85,1.12,1.22,33.86,34.02,BRASS,EXT);bx(x-.82,x+.82,3.5,3.62,33.9,34.02,DWOOD,EXT)}
 o(G.quad,C(M.t(18.95,3.0,33.985),M.ry(Math.PI),M.s(.9,.3,1)),[1,1,1],{tex:winT(0),unlit:1,...EXT});/* kleines Oberlicht (WC) */
 for(const x of[28.55,26.15,23.85,21.5,18.25]){bx(x-.04,x+.04,2.45,2.55,33.78,33.98,"#111",EXT);bx(x-.11,x+.11,2.55,2.95,33.62,33.84,"#141210",EXT);bx(x-.08,x+.08,2.6,2.9,33.64,33.82,"#ffd98c",{unlit:1,...EXT});LIGHTS.add([x,2.75,33.73],[1,.8,.5],1.1)}
 for(let x=20.9;x<=28.9;x+=.75)o(G.sph,C(M.t(x,.38,33.35),M.s(.9,.75,.75)),x%1.5<.75?"#14261a":"#18301f",EXT);
 for(const[x,z]of[[18.15,33.2],[13.95,33.4]]){o(G.cyl,C(M.t(x,.28,z),M.s(.6,.56,.6)),"#8b867d",EXT);o(G.cone,C(M.t(x,1.35,z),M.s(.75,1.6,.75)),"#15291b",EXT)}
 // Eingang: Stufen, Messinggeländer, Glasvordach mit Schild
 for(const[z0,z1,y]of[[33.1,34,.45],[32.7,33.1,.3],[32.3,32.7,.15]]){bx(14.6,17.4,0,y,z0,z1,"#9d978c",EXT);COL.push([14.6,17.4,z0,z1,y])}
 for(const x of[14.65,17.35]){for(const z of[32.35,33.95])o(G.cyl,C(M.t(x,z<33?.6:.95,z),M.s(.05,z<33?.9:1,.05)),BRASS,EXT);o(G.cyl,segM([x,1.05,32.35],[x,1.45,33.95],.028),BRASS,EXT)}
 {const y0=3.55;bx(14.55,17.55,y0,y0+.06,32.35,34,BRASS,EXT);bx(14.6,17.5,y0-.02,y0,32.4,34,"#ffe3b0",{unlit:1,...EXT});
  o(G.quad,C(M.t(16.05,y0+.32,32.33),M.ry(Math.PI),M.s(3.0,.42,1)),[1,1,1],{tex:signT,unlit:1,...EXT});bx(14.55,17.55,y0+.08,y0+.56,32.36,32.4,"#20140c",EXT);
  for(let k=0;k<7;k++){const x=14.75+k*.43;LIGHTS.add([x,y0-.06,33.1],[1,.85,.55],.45)}
  for(const x of[14.6,17.5])o(G.cyl,segM([x,y0+.5,32.4],[x,4.2,34],.03),BRASS,EXT)}
 // Doppel-Glastür (automatisch), Rahmen, Oberlicht
 bx(DX0-.08,DX0,FY,DH+.25,33.95,34.3,BRASS);bx(DX1,DX1+.08,FY,DH+.25,33.95,34.3,BRASS);bx(DX0,DX1,DH,DH+.08,33.95,34.3,BRASS);
 o(G.quad,C(M.t(16,DH+.17,33.96),M.ry(Math.PI),M.s(1.9,.16,1)),[1,.9,.7],{unlit:1,tr:1,a:.7});
 const DOOR={k:0,col:[DX0,DX1,33.9,34.12,9]};COL.push(DOOR.col);
 // ===== Innen =====
 o(boxW(14.9,29.1,FY,FY+.005,34.3,48.2,1.8,3.6),I,[.95,.95,.95],{tex:floorT});
 bx(14.9,29.1,CEIL,CEIL+.1,34.3,48.2,"#24120a");
 for(const[a,b,c,d]of[[15.05,28.95,34.3,34.36],[15.05,28.95,48.14,48.2],[15.05,15.11,34.3,48.2],[28.89,28.95,34.3,48.2]])bx(a,b,CEIL-.12,CEIL-.06,c,d,"#ffcf8a",{unlit:1});/* Lichtvoute */
 const inWall=(u0,u1,v0,v1,y0=FY,y1=CEIL)=>{const x0=X(u1),x1=X(u0),z0=Z(v1),z1=Z(v0);o(boxW(x0,x1,y0,y1,z0,z1,1.25,1.4),I,[1,1,1],{tex:panelT});COL.push([x0,x1,z0,z1,y1]);CAM.push([x0,x1,y0,y1,z0,z1])};
 // 01 Kasse/Sicherheitsbüro (verschlossen, Glasfenster)
 inWall(2.9,3.05,.15,1.0);inWall(2.9,3.05,3.2,4.1);inWall(2.9,3.05,4.9,5.3);inWall(2.9,3.05,1.0,3.2,FY,1.45);inWall(2.9,3.05,1.0,3.2,2.65,CEIL);inWall(.15,2.9,5.15,5.3);inWall(2.9,3.05,4.1,4.9,3.2,CEIL);
 pbx(2.92,3.03,FY,3.2,4.1,4.9,"#2e160c");COL.push([X(3.05),X(2.9),Z(4.9),Z(4.1),3.2]);pbx(3.0,3.04,1.7,1.8,4.75,4.8,BRASS);
 o(G.quad,C(M.t(X(2.975),2.05,Z(2.1)),M.ry(Math.PI/2),M.s(2.2,1.2,1)),[.75,.85,.9],{unlit:1,tr:1,a:.16});pbx(3.05,3.4,1.4,1.47,1.0,3.2,"#3b3530");
 pbx(.4,1.4,FY,1.9,.4,1.3,"#6f7377");o(G.cyl,C(PM(.9,1.31,1.2,0),M.rx(Math.PI/2),M.s(.5,.04,.5)),"#9aa0a6");pbx(1.2,2.7,FY,1.2,1.4,2.6,"#3a2416");pbx(1.7,2.2,1.2,1.55,1.6,1.68,"#111");o(G.quad,C(M.t(X(1.95),1.38,Z(1.69)),M.ry(Math.PI),M.s(.46,.3,1)),"#2a6ad0",{unlit:1});
 pbx(.3,.35,2.4,3.0,1.8,3.4,"#111");o(G.quad,C(M.t(X(.36),2.7,Z(2.6)),M.ry(-Math.PI/2),M.s(1.5,.55,1)),"#1d3a5a",{unlit:1});
 // 09 WC (verschlossen)
 inWall(9.8,9.95,10.2,14.25);inWall(9.95,12,10.2,10.35,FY,CEIL);inWall(11.95,12.1,10.35,14.25);
 pbx(10.6,11.4,FY,2.6,10.17,10.2,"#2e160c");pbx(11.25,11.3,1.5,1.6,10.13,10.17,BRASS);o(G.quad,C(M.t(X(11),2.3,Z(10.165)),M.s(.36,.12,1)),"#e9e2c9",{unlit:1});
 // 07 Empfang
 pbx(12.5,14.25,FY,1.5,7.9,8.6,MAH);pbx(12.45,14.25,1.5,1.56,7.85,8.65,"#3b3530");pbx(12.5,12.95,FY,1.5,7.0,7.9,MAH);COL.push([X(14.25),X(12.45),Z(8.65),Z(7.0),1.56]);
 pbx(13.0,13.5,1.56,1.9,7.95,8.0,"#111");o(G.quad,C(M.t(X(13.25),1.75,Z(7.94)),M.s(.44,.28,1)),"#cfe3ff",{unlit:1});
 {const m=PM(13.6,7.35,FY,Math.PI);o(G.box,C(m,M.t(0,.48,0),M.s(.6,.12,.6)),LEATH);o(G.box,C(m,M.t(0,.85,-.28),M.s(.6,.7,.12)),LEATH);o(G.cyl,C(m,M.t(0,.22,0),M.s(.08,.44,.08)),"#222")}
 o(G.quad,C(M.t(X(13.3),FY+.01,Z(13.7)),M.rx(-Math.PI/2),M.s(1.3,.8,1)),"#3a2e24");/* Fußmatte */
 // Teppiche (Spielbereich: grüner Perser, Lounge: grauer Hochflor)
 o(quadR(4.0,7.2,1,1),C(M.t(X(6.95),FY+.012,Z(2.65)),M.rx(-Math.PI/2),M.rz(Math.PI/2)),[1,1,1],{tex:rugG});
 o(quadR(3.2,3.6,1,1),C(M.t(X(12.55),FY+.012,Z(2.8)),M.rx(-Math.PI/2)),[1,1,1],{tex:rugG});
 o(quadR(4.6,4.4,1,1),C(M.t(X(7.3),FY+.014,Z(11.85)),M.rx(-Math.PI/2)),[1,1,1],{tex:rugL});
 // --- Sitzplätze: Modelle + Sitzpunkte (h = Sitzhöhe über Boden) ---
 const seat=(kind,x,z,yaw,h,look,lab,tid)=>{SEATS.push({kind,x,z,yaw,h,look,lab,tid})};
 const lookYaw=(x,z,L)=>Math.atan2(L[0]-x,L[2]-z);
 const armchairV=(x,z,yaw)=>{const m=C(M.t(x,FY,z),M.ry(yaw));o(G.box,C(m,M.t(0,.42,0),M.s(.58,.14,.56)),GREENV);o(G.box,C(m,M.t(0,.78,-.26),M.rx(-.1),M.s(.58,.62,.12)),GREENV);
  for(const s of[-1,1]){o(G.box,C(m,M.t(s*.3,.6,0),M.s(.08,.24,.5)),GREENV);for(const q of[-1,1])o(G.box,C(m,M.t(s*.24,.17,q*.22),M.s(.05,.34,.05)),DWOOD)}};
 const stool=(x,z,yaw,h,cush,back)=>{const m=C(M.t(x,FY,z),M.ry(yaw));o(G.cyl,C(m,M.t(0,.02,0),M.s(.42,.04,.42)),BRASS);o(G.cyl,C(m,M.t(0,h/2,0),M.s(.06,h,.06)),BRASS);o(G.cyl,C(m,M.t(0,.3,0),M.s(.36,.025,.36)),BRASS);
  o(G.cyl,C(m,M.t(0,h-.05,0),M.s(.44,.1,.44)),cush);if(back){o(G.box,C(m,M.t(0,h+.25,-.2),M.rx(-.12),M.s(.4,.32,.06)),cush)}};
 const sofa=(x,z,yaw,w)=>{const m=C(M.t(x,FY,z),M.ry(yaw));o(G.box,C(m,M.t(0,.16,0),M.s(w,.3,.9)),"#4e2210");o(G.box,C(m,M.t(0,.38,.04),M.s(w-.3,.16,.78)),LEATH,{tex:tuftT});
  o(G.box,C(m,M.t(0,.62,-.36),M.s(w,.56,.2)),LEATH,{tex:tuftT});for(const s of[-1,1])o(G.cyl,C(m,M.t(s*(w/2-.08),.52,0),M.rx(Math.PI/2),M.s(.24,.88,.24)),LEATH,{tex:tuftT})};
 // 02 Blackjack (7 Plätze, Dealer im Norden)
 {const u=5.6,v=1.9,cx=X(u),cz=Z(v),m=C(M.t(cx,FY,cz));o(arcSlab(0,1.32,Math.PI,2*Math.PI,0,.78,24),m,MAH);o(arcSlab(0,1.3,Math.PI,2*Math.PI,.78,.86,24),m,[1,1,1],{tex:feltBJ});
  o(arcSlab(1.26,1.46,Math.PI,2*Math.PI,.8,.92,24),m,"#2a120a");bx(cx-1.46,cx+1.46,FY,FY+.9,cz,cz+.12,MAH);bx(cx-.45,cx+.45,FY+.86,FY+.9,cz-.26,cz-.04,"#1a1a1a");
  for(let k=0;k<12;k++)o(G.cyl,C(M.t(cx-.38+k*.07,FY+.91,cz-.15),M.s(.05,.03,.05)),["#c81e1e","#1e4ec8","#111","#e9e9e9"][k%4]);bx(cx+.6,cx+.85,FY+.86,FY+.98,cz-.3,cz-.12,"#3a1a0e");
  COL.push([cx-1.0,cx+1.0,cz-1.3,cz+.15,FY+.92]);COL.push([cx-1.45,cx+1.45,cz-.55,cz+.15,FY+.92]);TABLES.push({id:"blackjack",x:cx,z:cz});
  bx(cx-.5,cx+.5,3.0,3.1,cz-.32,cz-.18,BRASS);o(G.cyl,segM([cx-.4,3.1,cz-.25],[cx-.4,CEIL,cz-.25],.01),"#111");o(G.cyl,segM([cx+.4,3.1,cz-.25],[cx+.4,CEIL,cz-.25],.01),"#111");bx(cx-.48,cx+.48,2.99,3.0,cz-.3,cz-.2,"#fff1c8",{unlit:1});
  for(const q of[-.3,0,.3])LIGHTS.add([cx+q,2.96,cz-.25],[1,.85,.55],.5);
  for(let k=0;k<7;k++){const a=Math.PI+Math.PI*(k+1)/8,x=cx+Math.cos(a)*1.9,z=cz+Math.sin(a)*1.9,L=[cx+Math.cos(a)*.4,FY+.86,cz+Math.sin(a)*.4],y=lookYaw(x,z,L);armchairV(x,z,y);seat("chair",x,z,y,.5,L,"blackjack seat "+(k+1),"blackjack")}}
 // 03 Roulette (Kessel im Norden, 7 Hocker)
 {const u=8.9,v=2.25,cx=X(u),cz=Z(v);bx(cx-.66,cx+.66,FY,FY+.82,cz-1.3,cz+1.3,MAH);bx(cx-.7,cx+.7,FY+.82,FY+.88,cz-1.34,cz+1.34,"#2a120a");
  o(G.quad,C(M.t(cx,FY+.885,cz-.3),M.ry(Math.PI),M.rx(-Math.PI/2),M.s(1.18,1.9,1)),[1,1,1],{tex:feltR});o(G.quad,C(M.t(cx,FY+.884,cz+.8),M.rx(-Math.PI/2),M.s(1.18,.95,1)),"#0f4a2e");
  o(G.cyl,C(M.t(cx,FY+.95,cz+.82),M.s(.9,.14,.9)),"#3b2414");o(G.quad,C(M.t(cx,FY+1.025,cz+.82),M.rx(-Math.PI/2),M.s(.8,.8,1)),[1,1,1],{tex:wheelT});o(G.cyl,C(M.t(cx,FY+1.06,cz+.82),M.s(.06,.1,.06)),BRASS);o(G.sph,C(M.t(cx,FY+1.12,cz+.82),M.s(.07,.07,.07)),BRASS);
  for(let k=0;k<5;k++)o(G.cyl,C(M.t(cx-.5,FY+.92,cz+.1+k*.06),M.rx(Math.PI/2),M.s(.05,.05,.05)),["#c81e1e","#1e4ec8","#e9e9e9","#111","#2ea84a"][k]);
  COL.push([cx-.75,cx+.75,cz-1.4,cz+1.4,FY+.9]);TABLES.push({id:"roulette",x:cx,z:cz});
  o(G.cone,C(M.t(cx,2.95,cz+.82),M.ry(0),M.s(.6,.3,.6)),BRASS);o(G.cyl,segM([cx,3.1,cz+.82],[cx,CEIL,cz+.82],.01),"#111");LIGHTS.add([cx,2.8,cz+.82],[1,.85,.55],.7);
  const st=(x,z,L,i)=>{const y=lookYaw(x,z,L);stool(x,z,y,.68,"#5b4a2a",1);seat("stool",x,z,y,.68,L,"roulette seat "+i,"roulette")};
  [-.75,0,.75].forEach((dz,i)=>{st(cx+1.15,cz-.3+dz,[cx,FY+.88,cz-.3+dz],i+1);st(cx-1.15,cz-.3+dz,[cx,FY+.88,cz-.3+dz],i+4)});st(cx,cz-1.85,[cx,FY+.88,cz-.6],7)}
 // 04 Slot-Nische (5 Automaten an der Nordwand) + Trennwand + Lichtblende
 inWall(10.7,10.85,.15,1.35);
 pbx(10.9,14.25,3.05,3.35,.15,1.0,DWOOD);pbx(10.95,14.2,3.03,3.05,.2,.95,"#ffd28a",{unlit:1});
 for(let k=0;k<5;k++){const u=11.2+k*.72,v=.6,cx=X(u),cz=Z(v),m=C(M.t(cx,FY,cz),M.ry(Math.PI));
  o(G.box,C(m,M.t(0,.48,0),M.s(.62,.96,.6)),"#16101c");o(G.box,C(m,M.t(0,1.42,-.06),M.s(.62,.92,.48)),"#1c1426");o(G.box,C(m,M.t(0,2.0,-.08),M.s(.62,.24,.44)),"#241a33");
  o(G.quad,C(m,M.t(0,1.42,.185),M.rx(-.08),M.s(.5,.82,1)),[1,1,1],{tex:slotT(k),unlit:1});o(G.quad,C(m,M.t(0,2.0,.141),M.s(.56,.18,1)),[1,.75,.25],{unlit:1});
  for(const s of[-1,1])o(G.box,C(m,M.t(s*.315,1.2,.1),M.s(.02,1.4,.04)),"#a46bff",{unlit:1});o(G.box,C(m,M.t(0,.98,.24),M.rx(.3),M.s(.56,.04,.2)),"#2a2a2a");
  for(let b=0;b<4;b++)o(G.box,C(m,M.t(-.18+b*.12,1.01,.27),M.s(.07,.03,.05)),["#ff3b3b","#ffcf3a","#3bff8a","#3b9bff"][b],{unlit:1});
  LIGHTS.add([cx,1.5,cz-.2],[.6,.45,1],.55,k,.7);TABLES.push({id:"slot"+(k+1),x:cx,z:cz});
  const sx=cx,sz=Z(1.45),L=[cx,1.55,cz-.2],y=lookYaw(sx,sz,L);stool(sx,sz,y,.74,"#3a2418",1);seat("stool",sx,sz,y,.74,L,"slot machine "+(k+1),"slot"+(k+1))}
 COL.push([X(14.25),X(10.9),Z(.9),Z(.15),FY+2.1]);
 // 05 Bar: geschwungener Tresen, Rückbuffet mit Flaschen, 6 Hocker
 {const cx=X(-2.5),cz=Z(9.6),a0=148.8*Math.PI/180,a1=210.3*Math.PI/180,m=M.t(cx,FY,cz);
  o(arcSlab(5.25,5.85,a0,a1,0,1.02,20),m,MAH);o(arcSlab(5.15,5.98,a0,a1,1.02,1.08,20),m,"#3b3530");o(arcSlab(5.98,6.0,a0,a1,.15,.2,20),m,BRASS);
  o(arcSlab(4.9,5.25,a0,a1,.7,.76,20),m,"#2a1a10");
  for(let i=0;i<6;i++){const a=a0+(a1-a0)*i/6,b=a0+(a1-a0)*(i+1)/6,am=(a+b)/2,r=5.55;COL.push([cx+Math.cos(am)*r-.45,cx+Math.cos(am)*r+.45,cz+Math.sin(am)*r-.5,cz+Math.sin(am)*r+.5,FY+1.08])}
  for(let k=0;k<6;k++){const a=a0+(a1-a0)*(k+.5)/6,x=cx+Math.cos(a)*6.5,z=cz+Math.sin(a)*6.5,L=[cx+Math.cos(a)*3.6,1.6,cz+Math.sin(a)*3.6],y=lookYaw(x,z,L);stool(x,z,y,.78,"#1d4a34",1);seat("barstool",x,z,y,.78,L,"bar stool "+(k+1),"bar")}
  for(const v of[8.0,11.2]){const a=Math.atan2(Z(v)-cz,0)+0,x=X(3.3),z=Z(v);o(G.sph,C(M.t(x,2.55,z),M.s(.26,.3,.26)),"#ffe2a8",{unlit:1});o(G.cyl,segM([x,2.7,z],[x,CEIL,z],.01),"#111");LIGHTS.add([x,2.55,z],[1,.82,.5],.9)}
  TABLES.push({id:"bar",x:X(3),z:Z(9.6)})}
 {const x0=X(.85),x1=X(.3);bx(x0,x1,FY,1.4,Z(13.2),Z(6.2),MAH,{tex:panelT});bx(x0-.05,x1,1.4,1.46,Z(13.2),Z(6.2),"#3b3530");COL.push([x0,x1,Z(13.2),Z(6.2),3]);
  for(let j=0;j<4;j++){const v0=6.35+j*1.7;bx(x1-.08,x1,1.5,3.7,Z(v0+1.5),Z(v0),"#c98d4e",{unlit:1});bx(x1-.42,x1,3.6,3.75,Z(v0+1.55),Z(v0-.05),DWOOD);for(const s of[0,1])bx(x0+.35,x1,1.5,3.7,Z(v0+(s?1.55:.05)),Z(v0+(s?1.5:-.05)),DWOOD);
   for(const y of[1.9,2.5,3.1]){bx(x1-.4,x1,y-.03,y,Z(v0+1.5),Z(v0),DWOOD);const r=R(j*10+y*10|0);for(let b=0;b<9;b++){const bz=Z(v0+.12+b*.16),hh=.2+r()*.1;o(G.cyl,C(M.t(x1-.2,y+hh/2,bz),M.s(.07,hh,.07)),["#5a2a08","#1f4a1a","#c9c3b0","#7a1a12","#a8701a"][Math.floor(r()*5)]);o(G.cyl,C(M.t(x1-.2,y+hh+.04,bz),M.s(.025,.08,.025)),"#111")}}}}
 // 06 Lounge: 2 Chesterfield-Sofas, 2 Sessel, Couchtisch, Beistelltisch mit Lampe
 {const T=[X(7.4),FY+.42,Z(11.8)];
  const sofaSeat=(u,v,yaw,w,n,lab)=>{const x=X(u),z=Z(v);sofa(x,z,yaw,w);for(let i=0;i<n;i++){const off=(i-(n-1)/2)*.75,sx=x+Math.cos(yaw)*off,sz=z-Math.sin(yaw)*off;seat("sofa",sx,sz,yaw,.46,T,lab)}};
  sofaSeat(9.15,11.3,Math.PI/2,2.0,2,"sofa");sofaSeat(7.5,13.65,0,2.0,2,"sofa");sofaSeat(7.3,9.95,Math.PI,1.05,1,"armchair");sofaSeat(5.55,12.8,-Math.PI/4,1.05,1,"armchair");
  o(G.cyl,C(M.t(T[0],FY+.38,T[2]),M.s(1.1,.06,.7)),"#3a1a0c");o(G.cyl,C(M.t(T[0],FY+.18,T[2]),M.s(.8,.34,.45)),"#2a120a");COL.push([T[0]-.5,T[0]+.5,T[2]-.32,T[2]+.32,FY+.42]);
  for(const[dx,dz,c]of[[-.15,0,"#eee"],[.1,.08,"#111"],[.2,-.06,"#eee"]])o(G.cyl,C(M.t(T[0]+dx,FY+.46,T[2]+dz),M.s(.05,.12,.05)),c);
  const sx=X(9.35),sz=Z(13.55);o(G.cyl,C(M.t(sx,FY+.3,sz),M.s(.45,.6,.45)),"#3a1a0c");o(G.cyl,C(M.t(sx,FY+.8,sz),M.s(.06,.4,.06)),BRASS);o(G.cone,C(M.t(sx,FY+1.1,sz),M.s(.42,.3,.42)),"#ffe2b0",{unlit:1});LIGHTS.add([sx,FY+1.05,sz],[1,.8,.5],.9)}
 // Eingangs-Leuchter
 {const x=X(13.2),z=Z(12.3);o(G.cyl,segM([x,3.5,z],[x,CEIL,z],.015),BRASS);o(G.cyl,C(M.t(x,3.45,z),M.s(.55,.05,.55)),BRASS);for(let k=0;k<6;k++){const a=k*Math.PI/3;o(G.sph,C(M.t(x+Math.cos(a)*.26,3.52,z+Math.sin(a)*.26),M.s(.07,.1,.07)),"#ffe8b8",{unlit:1});LIGHTS.add([x+Math.cos(a)*.26,3.52,z+Math.sin(a)*.26],[1,.85,.55],.28)}}
 // Lichter (xyz + Stärke): 0…9 innen, 10…15 außen
 const LT=[[X(5.6),2.9,Z(1.65),1.4],[X(8.9),2.8,Z(1.4),1.2],[X(12.6),2.9,Z(1.0),1.3],[X(3.3),2.5,Z(8),1.0],[X(3.3),2.5,Z(11.2),1.0],[X(9.35),1.5,Z(13.55),.8],[X(13.4),2.8,Z(7.6),.7],[X(13.2),3.3,Z(12.3),.9],[X(7.5),3.7,Z(6.8),1.1],[X(.6),2.4,Z(9.6),.9],
  [16.05,3.35,33.1,1.6],[28.55,2.75,33.5,.55],[26.15,2.75,33.5,.55],[23.85,2.75,33.5,.55],[21.5,2.75,33.5,.55],[18.25,2.75,33.5,.7]];
 const LTF=new Float32Array(LT.flat());
 // --- statisch zusammenfassen (wie beim Museum) ---
 const DR=[];{const groups=new Map();for(const q of CL){const k=[...q.c].map(v=>v.toFixed(3)).join()+"|"+(q.unlit?1:0)+(q.tr?1:0)+(q.ext?1:0)+"|"+(q.a??1);(groups.get(k)||groups.set(k,[]).get(k)).push(q)}
  for(const L of groups.values()){let P=[],N=[],U=[],Ix=[];const flush=()=>{if(Ix.length){const g=mk(P,N,U,Ix);delete g.raw;DR.push({g,m:I,nm:new Float32Array([1,0,0,0,1,0,0,0,1]),c:L[0].c,unlit:L[0].unlit,tr:L[0].tr,a:L[0].a,ext:L[0].ext})}P=[];N=[];U=[];Ix=[]};
   for(const q of L){const r=q.g.raw,m=q.m,nm=nmat(m),vc=r.P.length/3;if(P.length/3+vc>65000)flush();const b0=P.length/3;
    for(let i=0;i<vc;i++){const x=r.P[i*3],y=r.P[i*3+1],z=r.P[i*3+2];P.push(m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]);const a=r.N[i*3],b=r.N[i*3+1],c=r.N[i*3+2];N.push(nm[0]*a+nm[3]*b+nm[6]*c,nm[1]*a+nm[4]*b+nm[7]*c,nm[2]*a+nm[5]*b+nm[8]*c);U.push(r.Uv[i*2],r.Uv[i*2+1])}
    for(const ix of r.I)Ix.push(ix+b0)}flush()}}
 for(const q of CLT)DR.push(q);
 // --- eigenes Shader-Programm: warmes Innenlicht (16 Punktlichter), unabhängig von den Museums-Spots ---
 const FS2=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec3 uC,uEye,uFog;uniform vec4 uL[16];uniform sampler2D uT;uniform float uTex,uUnlit,uA,uExt;uniform vec2 uFR;varying vec3 vN,vW;varying vec2 vU;
void main(){vec4 t=uTex>.5?texture2D(uT,vU):vec4(1.);vec3 b=uC*t.rgb,N=normalize(vN),col;
 if(uUnlit>.5)col=b;else{vec3 L=(uExt>.5?vec3(.11,.12,.17):vec3(.2,.15,.12))*(.75+.25*(N.y*.5+.5));
  for(int i=0;i<16;i++){if((uExt>.5)!=(i>=10))continue;vec3 d=uL[i].xyz-vW;float dd=dot(d,d);L+=vec3(1.,.8,.58)*uL[i].w*(max(dot(N,normalize(d)),0.)*.85+.15)/(1.+dd*.28);}col=b*L;}
 float f=smoothstep(uFR.x,uFR.y,length(vW-uEye));gl_FragColor=vec4(mix(col,uFog,f),uA*t.a);}`;
 let p3=null,U3={};
 const prep=()=>{p3=gl.createProgram();gl.attachShader(p3,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p3,sh(gl.FRAGMENT_SHADER,FS2));gl.bindAttribLocation(p3,A.p,"p");gl.bindAttribLocation(p3,A.n,"n");gl.bindAttribLocation(p3,A.u,"u");gl.linkProgram(p3);
  if(!gl.getProgramParameter(p3,gl.LINK_STATUS)){console.error("casino shader",gl.getProgramInfoLog(p3));p3=false;return}
  for(const k of["uM","uVP","uN","uC","uEye","uFog","uT","uTex","uUnlit","uA","uExt","uFR","uL"])U3[k]=gl.getUniformLocation(p3,k);
  gl.useProgram(p3);gl.uniform4fv(U3.uL,LTF);gl.uniform1i(U3.uT,0);gl.uniform3fv(U3.uFog,[.07,.08,.11]);gl.uniform2fv(U3.uFR,[35,150])};
 const draw1=(q,m)=>{gl.uniformMatrix4fv(U3.uM,false,m);gl.uniformMatrix3fv(U3.uN,false,q.nm&&m===q.m?q.nm:(q.nm=nmat(m)));gl.uniform3fv(U3.uC,q.c);gl.uniform1f(U3.uTex,q.tex?1:0);if(q.tex)gl.bindTexture(gl.TEXTURE_2D,q.tex);
  gl.uniform1f(U3.uUnlit,q.unlit?1:0);gl.uniform1f(U3.uA,q.a??1);gl.uniform1f(U3.uExt,q.ext?1:0);const g=q.g;
  gl.bindBuffer(gl.ARRAY_BUFFER,g.p);gl.vertexAttribPointer(A.p,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,g.n);gl.vertexAttribPointer(A.n,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,g.u);gl.vertexAttribPointer(A.u,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ib);gl.drawElements(gl.TRIANGLES,g.c,gl.UNSIGNED_SHORT,0)};
 const glass={g:G.box,c:[1,.86,.62],unlit:1,tr:1,a:.22},handle={g:G.box,c:hex(BRASS)};
 // --- Sitzen: Kamera fest vor dem, was vor dem Spieler steht ---
 const ST={i:-1,k:0,t0:0,e0:null,T0:null};
 const inside=(x,z)=>x>14.9&&x<29.1&&z>34.3&&z<48.2;
 const api={tables:TABLES,seats:SEATS,inFoot:(x,z)=>x>14.75&&x<29.25&&z>34&&z<48.5,
  roofY:(x,z)=>WH+.4+(1-Math.max(Math.abs(x-22)/7.8,Math.abs(z-41.25)/7.8))*(8.7-WH-.4),
  seated:()=>ST.i>=0,sitK:()=>ST.k,drop:()=>ST.i>=0||ST.k>0?(.9-SEATS[Math.max(0,ST.i)].h)*ST.k:0,
  label:()=>near===-7&&api.cand>=0?"sit down · "+SEATS[api.cand].lab:"",cand:-1,
  step(dt){const want=Math.hypot(P.x-16,P.z-34)<2.7&&P.y<2.5?1:0;DOOR.k+=(want-DOOR.k)*Math.min(1,dt*(want?5:3));const open=DOOR.k>.55;DOOR.col[0]=open?1e4:DX0;DOOR.col[1]=open?1e4:DX1;
   ST.k+=((ST.i>=0?1:0)-ST.k)*Math.min(1,dt*7)},
  near(){api.cand=-1;if(!inside(P.x,P.z)||P.y>FY+.5)return;let best=.85;SEATS.forEach((s,i)=>{const d=Math.hypot(P.x-s.x,P.z-s.z);if(d<best){best=d;api.cand=i}});if(api.cand>=0)near=-7},
  sit(){const s=SEATS[api.cand];if(!s)return;ST.i=api.cand;ST.t0=performance.now();ST.e0=CAMV?CAMV.e.slice():null;ST.T0=CAMV?CAMV.T.slice():null;P.x=s.x;P.z=s.z;P.y=FY;P.yaw=s.yaw;P.moving=false;vy=0;FP=0;keys.clear()},
  stand(){const s=SEATS[ST.i];ST.i=-1;P.x=s.x-Math.sin(s.yaw)*.75;P.z=s.z-Math.cos(s.yaw)*.75;P.y=FY;collide();cy=s.yaw+Math.PI;cp=.12;camD=3},
  key(){if(ST.i>=0){api.stand();return true}if(near===-7&&api.cand>=0){api.sit();return true}return false},
  seatStep(dt){P.moving=false;FP=0;const pe=$("prompt");pe.hidden=!!modal;pe.innerHTML=TOUCH?"":"<kbd>E</kbd>";pe.append("stand up");$("eBtn").hidden=!(TOUCH&&!modal);if(TOUCH){$("eBtn").textContent="Stand";$("flyBtn").hidden=true}ambSet(false)},
  cam(){if(ST.i<0)return null;const s=SEATS[ST.i],hy=FY+s.h+.08+.95,f=[Math.sin(s.yaw),Math.cos(s.yaw)],rt=[-f[1],f[0]];
   const bk=s.kind==="sofa"?.25:.6,e=[s.x-f[0]*bk+rt[0]*.5,hy+.8,s.z-f[1]*bk+rt[1]*.5],T=[s.look[0]+rt[0]*.22,s.look[1],s.look[2]+rt[1]*.22],k=ease((performance.now()-ST.t0)/700);
   if(!ST.e0||k>=1)return{e,T};return{e:e.map((v,i)=>ST.e0[i]+(v-ST.e0[i])*k),T:T.map((v,i)=>ST.T0[i]+(v-ST.T0[i])*k)}},
  ceil:(q)=>inside(q[0],q[2])&&P.y<WH&&q[1]>CEIL-.25,
  draw(vpm,eye){if(p3===null)prep();if(!p3)return;const dx=eye[0]-22,dz=eye[2]-41.25;if(dx*dx+dz*dz>200*200)return;
   gl.useProgram(p3);gl.uniformMatrix4fv(U3.uVP,false,vpm);gl.uniform3fv(U3.uEye,eye);
   const k=ease(DOOR.k),dyn=[];for(const[hx,sg]of[[DX1,1],[DX0,-1]]){const W=C(M.t(hx,FY,34.02),M.ry(sg*k*1.45));dyn.push([glass,C(W,M.t(-sg*.47,1.4,0),M.s(.9,2.75,.04))]);
    for(const y of[.05,2.77])dyn.push([handle,C(W,M.t(-sg*.47,y,0),M.s(.94,.1,.06))]);for(const ex of[.02,.92])dyn.push([handle,C(W,M.t(-sg*ex,1.4,0),M.s(.05,2.8,.06))]);dyn.push([handle,C(W,M.t(-sg*.8,1.25,-.07),M.s(.03,.8,.03))]);dyn.push([handle,C(W,M.t(-sg*.8,1.25,.07),M.s(.03,.8,.03))])}
   gl.disable(gl.BLEND);for(const q of DR)if(!q.tr)draw1(q,q.m);for(const[q,m]of dyn)if(!q.tr)draw1(q,m);
   gl.enable(gl.BLEND);gl.depthMask(false);for(const q of DR)if(q.tr)draw1(q,q.m);for(const[q,m]of dyn)if(q.tr)draw1(q,m);gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(pr)}};
 CARBOX.push([14.2,29.8,32.3,49.1]);
 window.__cas=api;return api})();
