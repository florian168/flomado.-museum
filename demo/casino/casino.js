
// ===== CASINO (Demo v2) – "Private Boutique Casino" gegenüber der Straße =====
// Grundriss nach Plan (um 180° gedreht, Eingang zur Straße), Raum 16,5 × 14,5 m. Alles hier ist in "Bau-Koordinaten" geschrieben;
// das ganze Haus wird um DZ nach hinten geschoben (Parkplätze davor) – Kollision, Lichter, Sitze werden automatisch mitverschoben.
// Plan: u = Plan-Ost (0…16,5), v = Plan-Süd (0…14,5)  →  Welt x = 29,25 − u, z = 48,5 − v (+ DZ).
// Spieltische/Slots sind nur Modelle mit festen IDs (CASINO.tables) – Spiellogik kann später pro Tisch angehängt werden.
const CASINO=((COL0,CAM0,LIGHTS0,CARBOX0)=>{
 const DZ=3.5,X=u=>29.25-u,Z=v=>48.5-v,FY=.45,WH=4.6,CEIL=4.2,XL=12.75,XR=29.25;
 const COL={push:(...a)=>{for(const b of a){b[2]+=DZ;b[3]+=DZ;COL0.push(b)}}},CAM={push:(...a)=>{for(const b of a){b[4]+=DZ;b[5]+=DZ;CAM0.push(b)}}};
 const LIGHTS={add:(p,...r)=>LIGHTS0.add([p[0],p[1],p[2]+DZ],...r)},CARBOX={push:b=>{b[2]+=DZ;b[3]+=DZ;CARBOX0.push(b)}};
 const SH=M.t(0,0,DZ);
 const CL=[],CLT=[],SEATS=[],TABLES=[],ROT=[];
 const SPL=G.sphL,CYL=G.cylL||(G.cylL=cylT(.5,.5,10,false));
 const I=M.I(),col=c=>typeof c==="string"?hex(c):c;
 const o=(g,m,c,ex={})=>(ex.tex?CLT:CL).push({g,m:M.mul(SH,m),c:col(c),...ex});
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
  if(a1-a0<6.28)for(const[A,sg]of[[a0,-1],[a1,1]]){const c=Math.cos(A),s=Math.sin(A),n=[-s*sg,0,c*sg];q([c*r0,y0,s*r0],[c*r1,y0,s*r1],[c*r1,y1,s*r1],[c*r0,y1,s*r0],n)}return mk(P,N,Uv,Ix)};
 /* Kegelstumpf-Ring (Roulette-Kugelbahn): innen r0 auf Höhe y0, außen r1 auf Höhe y1 */
 const coneRing=(r0,y0,r1,y1,S)=>{const P=[],N=[],Uv=[],Ix=[],sl=Math.atan2(r1-r0,y1-y0);for(let i=0;i<=S;i++){const a=i/S*Math.PI*2,c=Math.cos(a),s=Math.sin(a);P.push(c*r0,y0,s*r0,c*r1,y1,s*r1);const nx=-Math.cos(sl),ny=Math.sin(sl);N.push(c*nx,ny,s*nx,c*nx,ny,s*nx);Uv.push(0,0,0,0)}
  for(let i=0;i<S;i++){const a=i*2;Ix.push(a,a+1,a+2,a+1,a+3,a+2)}return mk(P,N,Uv,Ix)};
 // --- Texturen ---
 const woodLines=(x,w,h,r,a)=>{for(let i=0;i<70;i++){x.strokeStyle=`rgba(${r()<.5?20:90},${r()<.5?8:40},0,${a*(.3+r()*.7)})`;x.lineWidth=.6+r()*1.4;x.beginPath();let px=r()*w;x.moveTo(px,0);for(let y=0;y<=h;y+=16){px+=(r()-.5)*2.2;x.lineTo(px,y)}x.stroke()}};
 const panelT=cvT(512,512,(x,w,h)=>{const r=R(71);x.fillStyle="#4a2014";x.fillRect(0,0,w,h);woodLines(x,w,h,r,.25);
  const pan=(px,py,pw,ph)=>{x.fillStyle="rgba(0,0,0,.35)";x.fillRect(px,py,pw,ph);x.fillStyle="#5a2818";x.fillRect(px+8,py+8,pw-16,ph-16);x.fillStyle="rgba(255,190,140,.12)";x.fillRect(px+8,py+8,pw-16,5);x.fillRect(px+8,py+8,5,ph-16);
   x.fillStyle="rgba(0,0,0,.28)";x.fillRect(px+8,py+ph-13,pw-16,5);x.fillRect(px+pw-13,py+8,5,ph-16);x.strokeStyle="rgba(255,200,150,.10)";x.lineWidth=2;x.strokeRect(px+26,py+26,pw-52,ph-52)};
  pan(24,24,w-48,140);pan(24,190,w-48,298)});
 const brickT=cvT(256,256,(x,w,h)=>{const r=R(5);x.fillStyle="#3a2a22";x.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=-1;i<5;i++){const ox=(j%2)*32;x.fillStyle=`rgb(${110+r()*40|0},${44+r()*18|0},${30+r()*14|0})`;x.fillRect(i*64+ox+2,j*16+2,60,12)}});
 const slateT=cvT(256,256,(x,w,h)=>{const r=R(8);x.fillStyle="#1c1f26";x.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<9;i++){const ox=(j%2)*16,g=38+r()*22|0;x.fillStyle=`rgb(${g},${g+4},${g+12})`;x.fillRect(i*32+ox+1,j*32+1,30,30);x.fillStyle="rgba(0,0,0,.35)";x.fillRect(i*32+ox+1,j*32+27,30,4)}});
 const feltBJ=cvT(1024,1024,(x,w,h)=>{x.fillStyle="#0f4a2e";x.fillRect(0,0,w,h);const g=x.createRadialGradient(512,512,40,512,512,520);g.addColorStop(0,"rgba(255,255,255,.08)");g.addColorStop(1,"rgba(0,0,0,.25)");x.fillStyle=g;x.fillRect(0,0,w,h);
  x.strokeStyle="#d9c27a";x.lineWidth=5;x.beginPath();x.arc(512,512,405,.16*Math.PI,.84*Math.PI);x.stroke();x.beginPath();x.arc(512,512,325,.19*Math.PI,.81*Math.PI);x.stroke();
  for(let k=0;k<7;k++){const a=Math.PI*(k+1)/8,px=512-Math.cos(a)*455,py=512+Math.sin(a)*455;x.beginPath();x.ellipse(px,py,34,26,a-Math.PI/2,0,7);x.stroke()}
  x.fillStyle="#e8d58f";x.textAlign="center";x.textBaseline="middle";
  /* Schrift folgt dem Bogen: jeder Buchstabe einzeln gesetzt und zur Tischmitte ausgerichtet */
  const arcText=(t,r,font,sp)=>{x.font=font;const ws=[...t].map(c=>x.measureText(c).width+sp),tot=ws.reduce((a,b)=>a+b,0);let a=Math.PI/2+tot/2/r;
   [...t].forEach((c,i)=>{const aa=a-ws[i]/2/r;x.save();x.translate(512+Math.cos(aa)*r,512+Math.sin(aa)*r);x.rotate(aa-Math.PI/2);x.fillText(c,0,0);x.restore();a-=ws[i]/r})};
  arcText("INSURANCE PAYS 2 TO 1",366,"600 30px Georgia, serif",3);arcText("BLACKJACK PAYS 3 TO 2",283,"700 34px Georgia, serif",3);arcText("Dealer must stand on 17 and must draw to 16",240,"500 19px Georgia, serif",1)});
 const feltR=cvT(512,1024,(x,w,h)=>{x.fillStyle="#0f4a2e";x.fillRect(0,0,w,h);const RED=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36],cw=96,ch=48,x0=112,y0=300;x.lineWidth=2;x.strokeStyle="#e9e2c9";x.textAlign="center";x.textBaseline="middle";
  x.fillStyle="#1c7a3e";x.fillRect(x0,y0-60,cw*3,58);x.strokeRect(x0,y0-60,cw*3,58);x.fillStyle="#fff";x.font="700 30px Georgia";x.fillText("0",x0+cw*1.5,y0-31);
  for(let n=1;n<=36;n++){const c=(n-1)%3,rw=Math.floor((n-1)/3),px=x0+c*cw,py=y0+rw*ch;x.strokeRect(px,py,cw,ch);x.fillStyle=RED.includes(n)?"#b3161c":"#111";x.beginPath();x.ellipse(px+cw/2,py+ch/2,26,18,0,0,7);x.fill();x.fillStyle="#fff";x.font="700 22px Georgia";x.fillText(n,px+cw/2,py+ch/2+1)}
  x.font="600 20px Georgia";x.fillStyle="#e9e2c9";["1st 12","2nd 12","3rd 12"].forEach((t,i)=>{x.strokeRect(x0-70,y0+i*ch*4,66,ch*4);x.save();x.translate(x0-37,y0+i*ch*4+ch*2);x.rotate(-Math.PI/2);x.fillText(t,0,0);x.restore()})});
 const ORD=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],REDN=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
 const wheelT=cvT(512,512,(x)=>{x.translate(256,256);x.fillStyle="#2a1a0e";x.fillRect(-256,-256,512,512);
  ORD.forEach((n,i)=>{const a0=i/37*Math.PI*2,a1=(i+1)/37*Math.PI*2;x.fillStyle=n===0?"#1c7a3e":REDN.includes(n)?"#b3161c":"#141414";x.beginPath();x.arc(0,0,256,a0,a1);x.arc(0,0,150,a1,a0,true);x.closePath();x.fill();
   x.save();x.rotate((a0+a1)/2);x.fillStyle="#f4efe2";x.font="700 22px Georgia";x.textAlign="center";x.translate(226,0);x.rotate(Math.PI/2);x.fillText(n,0,8);x.restore()});
  x.strokeStyle="#c9a14a";x.lineWidth=4;x.beginPath();x.arc(0,0,198,0,7);x.stroke()});
 const slotT=k=>cvT(256,512,(x,w,h)=>{const r=R(90+k),g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#2a0f4a");g.addColorStop(1,"#0c0620");x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle="#ffcf3a";x.textAlign="center";x.font="900 46px Arial";x.shadowColor="#ff8a00";x.shadowBlur=16;x.fillText(["777","BAR","★★★","DIAMOND","LUCKY 7"][k],w/2,70);x.shadowBlur=0;
  x.font="700 18px Arial";x.fillStyle="#b9a6ff";x.fillText("JACKPOT  "+(12000+k*3371).toLocaleString("en"),w/2,112);
  for(let c=0;c<3;c++){x.fillStyle="#f6f2ea";x.fillRect(18+c*76,150,68,190);for(let rr=0;rr<3;rr++){const sym=["7","🍒","🔔","◆","BAR"][Math.floor(r()*5)];x.fillStyle=sym==="7"?"#d4141c":sym==="◆"?"#1f6fe0":"#222";x.font=sym==="BAR"?"800 22px Arial":"700 40px Arial";x.fillText(sym,52+c*76,196+rr*62)}}
  x.strokeStyle="#ff3b6b";x.lineWidth=3;x.beginPath();x.moveTo(12,258);x.lineTo(w-12,258);x.stroke();x.fillStyle="#0c0620";x.fillRect(0,360,w,h-360);x.font="600 16px Arial";x.fillStyle="#8ef";["CREDIT 0","BET 1","WIN 0"].forEach((t,i)=>x.fillText(t,45+i*83,400));
  x.fillStyle="#6a35c9";x.fillRect(20,430,w-40,50);x.fillStyle="#fff";x.font="700 22px Arial";x.fillText("INSERT COIN",w/2,463)});
 const signT=cvT(1024,128,(x,w,h)=>{x.fillStyle="#2a1a10";x.fillRect(0,0,w,h);x.strokeStyle="#c9a14a";x.lineWidth=6;x.strokeRect(6,6,w-12,h-12);x.fillStyle="#ffdca0";x.shadowColor="#ffb040";x.shadowBlur=14;x.font="700 62px Cinzel, Georgia, serif";x.textAlign="center";x.textBaseline="middle";x.fillText("PRIVATE BOUTIQUE CASINO",w/2,h/2+3)});
 const winT=night=>cvT(256,384,(x,w,h)=>{if(night){x.fillStyle="#0c1222";x.fillRect(0,0,w,h);const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"rgba(120,140,200,.18)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,w,h)}
   else{const g=x.createRadialGradient(w/2,h*.45,10,w/2,h*.45,h*.7);g.addColorStop(0,"#ffe2a6");g.addColorStop(.6,"#e0a15a");g.addColorStop(1,"#8a4f22");x.fillStyle=g;x.fillRect(0,0,w,h)}
  for(const s of[-1,1]){const cx=s<0?0:w;x.fillStyle=night?"#3a1210":"#7a2318";x.beginPath();x.moveTo(cx,0);x.lineTo(cx+s*-62,0);x.quadraticCurveTo(cx+s*-30,h*.5,cx+s*-48,h);x.lineTo(cx,h);x.fill()}
  x.fillStyle="#2a140b";for(let i=0;i<=3;i++)x.fillRect(i*(w-10)/3,0,10,h);for(let j=0;j<=4;j++)x.fillRect(0,j*(h-10)/4,w,10)});
 const tuftT=cvT(256,256,(x,w,h)=>{x.fillStyle="#6e3018";x.fillRect(0,0,w,h);const r=R(3);for(let i=0;i<900;i++){x.fillStyle=`rgba(${r()<.5?0:255},${r()<.5?0:200},${r()<.5?0:160},${r()*.05})`;x.fillRect(r()*w,r()*h,2+r()*6,1+r()*3)}
  for(let j=0;j<5;j++)for(let i=0;i<5;i++){const px=i*64+(j%2)*32,py=j*64;x.strokeStyle="rgba(0,0,0,.28)";x.lineWidth=3;x.beginPath();x.moveTo(px-32,py);x.lineTo(px,py+32);x.lineTo(px+32,py);x.lineTo(px,py-32);x.closePath();x.stroke();
   const g=x.createRadialGradient(px,py,1,px,py,16);g.addColorStop(0,"rgba(0,0,0,.75)");g.addColorStop(.3,"rgba(40,10,0,.35)");g.addColorStop(1,"rgba(255,170,120,0)");x.fillStyle=g;x.beginPath();x.arc(px,py,16,0,7);x.fill();
   x.fillStyle="rgba(255,190,150,.18)";x.beginPath();x.arc(px+12,py-14,14,0,7);x.fill()}});
 const leathT=cvT(128,128,(x,w,h)=>{const r=R(12);x.fillStyle="#6e3018";x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=`rgba(${r()<.5?0:255},${r()<.5?0:190},${r()<.5?0:150},${r()*.06})`;x.fillRect(r()*w,r()*h,2+r()*5,1+r()*3)}});
 const louverT=cvT(128,128,(x,w,h)=>{x.fillStyle="#7a3a1e";x.fillRect(0,0,w,h);x.fillStyle="#2a120a";x.beginPath();x.moveTo(24,120);x.lineTo(24,56);x.arc(64,56,40,Math.PI,0);x.lineTo(104,120);x.fill();x.fillStyle="#a85a30";for(let y=40;y<118;y+=10)x.fillRect(24,y,80,4)});
 const labelT=cvT(256,256,(x)=>{const L=[["#efe6cf","#1a1a1a","XO","AGED 12 YEARS"],["#151515","#d9b45a","No. 7","SMALL BATCH"],["#f6f6f2","#1b4a8a","GIN","LONDON DRY"],["#8a1414","#f3e6c8","ROSSO","VERMOUTH"]];
  L.forEach(([bg,fg,t1,t2],i)=>{const ox=(i%2)*128,oy=Math.floor(i/2)*128;x.fillStyle=bg;x.fillRect(ox,oy,128,128);x.strokeStyle=fg;x.lineWidth=3;x.strokeRect(ox+8,oy+8,112,112);x.fillStyle=fg;x.textAlign="center";x.font="700 30px Georgia";x.fillText(t1,ox+64,oy+66);x.font="600 11px Georgia";x.fillText(t2,ox+64,oy+92);x.fillRect(ox+30,oy+32,68,3)})});
 const parkT=cvT(128,128,(x,w,h)=>{x.fillStyle="#1d4fa0";x.fillRect(0,0,w,h);x.strokeStyle="#fff";x.lineWidth=6;x.strokeRect(6,6,w-12,h-12);x.fillStyle="#fff";x.font="900 88px Arial";x.textAlign="center";x.textBaseline="middle";x.fillText("P",w/2,h/2+4)});
 const floorT=tex("casino/floor.jpg");/* gespiegelt kacheln: keine harten Kanten zwischen den Fotokacheln */gl.bindTexture(gl.TEXTURE_2D,floorT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT);const rugG=tex("casino/rug_green.jpg"),rugL=tex("casino/rug_grey.jpg");
 const MAH="#4a2014",DWOOD="#2a140c",BRASS="#c9a14a",GREENV="#1d4a34",LEATH="#6e3018";
 // ===== Außen =====
 const EXT={ext:1};
 bx(XL,XR,0,FY-.02,34,48.5,"#3a3532",EXT);solidW(XL,XR,0,FY,34,48.5);/* Sockel (Oberkante knapp unter dem Holzboden) */
 // Parkplatz: 5 großzügige Stellplätze (3,2 × 5,8 m) direkt von der Straße, Gehweg zum Eingang rechts
 {const PZ0=27.05,PZ1=33.2,PX0=17.4,SW=3.2;bx(PX0-.4,PX0+5*SW+.4,0,.025,PZ0,PZ1,"#2d2e32",EXT);
  for(let k=0;k<=5;k++)bx(PX0+k*SW-.06,PX0+k*SW+.06,.025,.033,PZ0+.6,PZ1-.1,"#e6e3da",EXT);
  for(let k=0;k<5;k++){const cx=PX0+k*SW+SW/2;bx(cx-.8,cx+.8,0,.12,PZ1-.6,PZ1-.4,"#a19c92",EXT)}
  bx(PX0-.4,PX0+5*SW+.4,0,.1,PZ1,PZ1+.18,"#b9b4aa",EXT);
  bx(12.2,16.9,0,.02,PZ0,34,"#6f6a63",EXT);bx(16.9,XR,0,.02,PZ1+.18,34,"#6f6a63",EXT);
 }
 const wallP=(x0,x1,z0,z1,y0,y1,ext,tx)=>{o(boxW(x0,x1,y0,y1,z0,z1,1.25,1.4),I,[1,1,1],{tex:tx||panelT,...(ext?EXT:{})})};
 const DX0=13.25,DX1=15.05,DH=FY+2.75,DC=(DX0+DX1)/2;
 for(const[a,b]of[[XL,DX0],[DX1,XR]]){wallP(a,b,34,34.15,FY,WH,1);wallP(a,b,34.15,34.3,FY,CEIL,0);solidW(a,b,0,WH,34,34.3)}
 wallP(DX0,DX1,34,34.15,DH+.35,WH,1);wallP(DX0,DX1,34.15,34.3,DH+.35,CEIL,0);CAM.push([DX0,DX1,DH+.35,WH,34,34.3]);
 wallP(XL,XR,48.35,48.5,FY,WH,1);wallP(XL+.15,XR-.15,48.2,48.35,FY,CEIL,0);solidW(XL,XR,0,WH,48.2,48.5);
 for(const[a,b,c,d]of[[XL,XL+.15,XL+.15,XL+.3],[XR-.15,XR,XR-.3,XR-.15]]){wallP(a,b,34,48.5,FY,WH,1);wallP(c,d,34.3,48.2,FY,CEIL,0);solidW(Math.min(a,c),Math.max(b,d),0,WH,34,48.5)}
 for(const[x,w]of[[XL+.1,.5],[17.75,.64],[20.35,.64],[XR-.1,.5]])o(boxW(x-w/2,x+w/2,0,WH+.1,33.78,33.995,1,1),I,[1,1,1],{tex:brickT,...EXT});
 for(const x of[XL+.1,XR-.1])o(boxW(x-.25,x+.25,0,WH+.1,48.505,48.72,1,1),I,[1,1,1],{tex:brickT,...EXT});
 bx(XL-.3,XR+.3,WH,WH+.42,33.7,48.8,DWOOD,EXT);bx(XL-.4,XR+.4,WH+.3,WH+.4,33.6,48.9,"#3b2216",EXT);
 const AX=(XL+XR)/2,AZ=41.25,AY=8.7,E0=WH+.4,HX=(XR-XL)/2+.55,HZ=7.8;
 {const c=[[AX-HX,AZ-HZ],[AX+HX,AZ-HZ],[AX+HX,AZ+HZ],[AX-HX,AZ+HZ]],P=[],N=[],U=[],Ix=[];
  for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4],p0=[a[0],E0,a[1]],p1=[b[0],E0,b[1]],p2=[AX,AY,AZ],e1=p1.map((v,k)=>v-p0[k]),e2=p2.map((v,k)=>v-p0[k]);let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...n);n=n.map(v=>v/l);if(n[1]<0)n=n.map(v=>-v);
   const s=P.length/3,L=Math.hypot(e1[0],e1[2]),sl=Math.hypot(AY-E0,7.8);P.push(...p0,...p1,...p2);for(let k=0;k<3;k++)N.push(...n);U.push(0,0,L/1.1,0,L/2.2,sl/1.1);Ix.push(s,s+1,s+2)}
  o(mk(P,N,U,Ix),I,[1,1,1],{tex:slateT,...EXT});
  o(G.cyl,C(M.t(AX,AY+.25,AZ),M.s(.22,.5,.22)),"#8a5a2a",EXT);o(G.cone,C(M.t(AX,AY+.9,AZ),M.s(.14,.9,.14)),"#a8703a",EXT);
  for(const x of[AX-4.4,AX,AX+4.4]){const z=35.9,y=E0+(1-(AZ-z)/HZ)*(AY-E0);bx(x-.48,x+.48,y-.6,y+.45,z-.6,z+.6,"#7a3a1e",EXT);o(G.tri,C(M.t(x,y+.45,z),M.s(1.12,.5,1.3)),"#6a3218",EXT);
   o(G.quad,C(M.t(x,y-.05,z-.63),M.ry(Math.PI),M.s(.8,.85,1)),[1,1,1],{tex:louverT,...EXT})}}
 for(const x of[27.3,25,22.7]){o(G.quad,C(M.t(x,2.35,33.955),M.ry(Math.PI),M.s(1.5,2.3,1)),[1,1,1],{tex:winT(0),unlit:1,...EXT});o(G.quad,C(M.t(x,2.35,34.335),M.s(1.5,2.3,1)),[1,1,1],{tex:winT(1),unlit:1});
  bx(x-.85,x+.85,1.12,1.22,33.86,33.98,BRASS,EXT);bx(x-.82,x+.82,3.5,3.62,33.9,33.98,DWOOD,EXT)}
 {const wx=X(12.95);bx(wx-.52,wx+.52,2.78,3.22,33.9,33.985,DWOOD,EXT);o(G.quad,C(M.t(wx,3.0,33.895),M.ry(Math.PI),M.s(.9,.3,1)),[1,1,1],{tex:winT(0),unlit:1,...EXT})}
 for(const x of[28.55,26.15,23.85,21.5,19.05]){bx(x-.04,x+.04,2.45,2.55,33.78,33.98,"#111",EXT);bx(x-.11,x+.11,2.55,2.95,33.62,33.84,"#141210",EXT);bx(x-.08,x+.08,2.6,2.9,33.64,33.82,"#ffd98c",{unlit:1,...EXT});LIGHTS.add([x,2.75,33.73],[1,.8,.5],1.1)}
 for(let x=18.4;x<=28.9;x+=.6)o(SPL,C(M.t(x,.3,33.62),M.s(.62,.58,.5)),Math.round(x*10)%12<6?"#14261a":"#18301f",EXT);
 for(const[x,z]of[[16.25,33.3],[11.95,33.45]]){o(G.cyl,C(M.t(x,.28,z),M.s(.6,.56,.6)),"#8b867d",EXT);o(G.cone,C(M.t(x,1.35,z),M.s(.75,1.6,.75)),"#15291b",EXT)}
 const SX0=DC-1.45,SX1=DC+1.45;for(const[z0,z1,y]of[[33.1,34,.45],[32.7,33.1,.3],[32.3,32.7,.15]]){bx(SX0,SX1,0,y,z0,z1,"#9d978c",EXT);COL.push([SX0,SX1,z0,z1,y])}
 for(const x of[SX0+.05,SX1-.05]){for(const z of[32.35,33.95])o(G.cyl,C(M.t(x,z<33?.6:.95,z),M.s(.05,z<33?.9:1,.05)),BRASS,EXT);o(G.cyl,segM([x,1.05,32.35],[x,1.45,33.95],.028),BRASS,EXT)}
 {const y0=3.75;bx(DC-1.5,DC+1.5,y0,y0+.06,32.35,33.97,BRASS,EXT);bx(DC-1.45,DC+1.45,y0-.02,y0,32.4,33.97,"#ffe3b0",{unlit:1,...EXT});
  o(G.quad,C(M.t(DC,y0+.32,32.33),M.ry(Math.PI),M.s(2.9,.42,1)),[1,1,1],{tex:signT,unlit:1,...EXT});bx(DC-1.5,DC+1.5,y0+.08,y0+.56,32.36,32.4,"#20140c",EXT);
  for(let k=0;k<7;k++)LIGHTS.add([DC-1.3+k*.43,y0-.06,33.1],[1,.85,.55],.45);
  for(const x of[DC-1.45,DC+1.45])o(G.cyl,segM([x,y0+.5,32.4],[x,4.3,33.97],.03),BRASS,EXT)}
 for(const[a,b]of[[DX0-.06,DX0+.06],[DX1-.06,DX1+.06]])bx(a,b,FY,DH+.08,33.93,34.37,BRASS);bx(DX0-.06,DX1+.06,DH,DH+.08,33.93,34.37,BRASS);
 bx(DX0+.06,DX1-.06,DH+.08,DH+.35,34.12,34.18,"#2a1a10");o(G.quad,C(M.t(DC,DH+.215,34.11),M.ry(Math.PI),M.s(DX1-DX0-.14,.2,1)),[1,.9,.7],{unlit:1,tr:1,a:.75});
 const DOOR={k:0,col:[DX0,DX1,33.9,34.12,9]};COL.push(DOOR.col);
 // ===== Innen =====
 o(boxW(XL+.3,XR-.3,FY-.02,FY+.008,34.3,48.2,1.8,3.6),I,[.95,.95,.95],{tex:floorT});
 bx(XL+.3,XR-.3,CEIL,CEIL+.1,34.3,48.2,"#24120a");
 for(const[a,b,c,d]of[[XL+.3,XR-.3,34.3,34.36],[XL+.3,XR-.3,48.14,48.2],[XL+.3,XL+.36,34.36,48.14],[XR-.36,XR-.3,34.36,48.14]])bx(a,b,CEIL-.12,CEIL-.06,c,d,"#ffcf8a",{unlit:1});
 const inWall=(u0,u1,v0,v1,y0=FY,y1=CEIL)=>{const x0=X(u1),x1=X(u0),z0=Z(v1),z1=Z(v0);o(boxW(x0,x1,y0,y1,z0,z1,1.25,1.4),I,[1,1,1],{tex:panelT});COL.push([x0,x1,z0,z1,y1]);CAM.push([x0,x1,y0,y1,z0,z1])};
 const DOORH=FY+2.3;
 const doorP=(u0,u1,v0,v1,face)=>{pbx(u0,u1,FY,DOORH,v0,v1,"#2e160c");
  if(face[0]){pbx(u0-.02,u1+.02,FY,DOORH+.07,v0-.07,v0,DWOOD);pbx(u0-.02,u1+.02,FY,DOORH+.07,v1,v1+.07,DWOOD);pbx(u0-.02,u1+.02,DOORH,DOORH+.07,v0,v1,DWOOD)}
  else{pbx(u0-.07,u0,FY,DOORH+.07,v0-.02,v1+.02,DWOOD);pbx(u1,u1+.07,FY,DOORH+.07,v0-.02,v1+.02,DWOOD);pbx(u0,u1,DOORH,DOORH+.07,v0-.02,v1+.02,DWOOD)}};
 // 01 Kasse/Sicherheitsbüro
 inWall(2.9,3.05,.15,1.0);inWall(2.9,3.05,3.2,4.1);inWall(2.9,3.05,4.9,5.3);inWall(2.9,3.05,1.0,3.2,FY,1.45);inWall(2.9,3.05,1.0,3.2,2.65,CEIL);inWall(.15,2.9,5.15,5.3);inWall(2.9,3.05,4.1,4.9,DOORH,CEIL);
 doorP(3.05,3.1,4.1,4.9,[1,0]);COL.push([X(3.1),X(2.9),Z(4.9),Z(4.1),DOORH]);pbx(3.1,3.14,1.4,1.5,4.75,4.8,BRASS);
 o(G.quad,C(M.t(X(2.975),2.05,Z(2.1)),M.ry(Math.PI/2),M.s(2.2,1.2,1)),[.75,.85,.9],{unlit:1,tr:1,a:.16});pbx(3.05,3.4,1.4,1.47,1.0,3.2,"#3b3530");
 pbx(.4,1.4,FY,1.9,.4,1.3,"#6f7377");o(G.cyl,C(PM(.9,1.32,1.2,0),M.rx(Math.PI/2),M.s(.5,.04,.5)),"#9aa0a6");pbx(1.2,2.7,FY,1.2,1.4,2.6,"#3a2416");pbx(1.7,2.2,1.2,1.55,1.6,1.68,"#111");o(G.quad,C(M.t(X(1.95),1.38,Z(1.70)),M.ry(Math.PI),M.s(.46,.3,1)),"#2a6ad0",{unlit:1});
 pbx(.3,.35,2.4,3.0,1.8,3.4,"#111");o(G.quad,C(M.t(X(.36),2.7,Z(2.6)),M.ry(-Math.PI/2),M.s(1.5,.55,1)),"#1d3a5a",{unlit:1});
 // 09 WC
 const WU0=11.8,WU1=14.1;inWall(WU0,WU0+.15,10.2,14.25);inWall(WU0+.15,WU1-.15,10.2,10.35);inWall(WU1-.15,WU1,10.35,14.25);
 doorP(12.55,13.35,10.13,10.2,[0,1]);pbx(13.2,13.25,1.4,1.5,10.09,10.13,BRASS);o(G.quad,C(M.t(X(12.95),DOORH-.3,Z(10.125)),M.s(.36,.12,1)),"#e9e2c9",{unlit:1});
 // 07 Empfang (Stuhl mit 4 Beinen)
 const RU=2;pbx(12.5+RU,14.25+RU-.01,FY,1.5,7.9,8.6,MAH);pbx(12.45+RU,14.25+RU-.01,1.5,1.56,7.85,8.65,"#3b3530");pbx(12.5+RU,12.95+RU,FY,1.5,7.0,7.9,MAH);COL.push([X(14.25+RU),X(12.45+RU),Z(8.65),Z(7.0),1.56]);
 pbx(13.0+RU,13.5+RU,1.56,1.9,7.95,8.0,"#111");o(G.quad,C(M.t(X(13.25+RU),1.75,Z(7.94)),M.s(.44,.28,1)),"#cfe3ff",{unlit:1});
 {const m=PM(13.6+RU,7.35,FY,Math.PI);COL.push([X(13.6+RU)-.3,X(13.6+RU)+.3,Z(7.35)-.3,Z(7.35)+.3,FY+1.25]);o(G.box,C(m,M.t(0,.5,0),M.s(.58,.1,.56)),LEATH,{tex:leathT});o(G.box,C(m,M.t(0,.9,-.26),M.rx(-.08),M.s(.58,.72,.1)),LEATH,{tex:tuftT});
  for(const s of[-1,1]){o(G.box,C(m,M.t(s*.3,.66,0),M.s(.07,.22,.5)),LEATH,{tex:leathT});for(const q of[-1,1])o(G.box,C(m,M.t(s*.23,.22,q*.22),M.s(.05,.45,.05)),DWOOD)}}
 o(G.quad,C(M.t(X(13.3+RU),FY+.03,Z(13.7)),M.rx(-Math.PI/2),M.s(1.3,.8,1)),"#3a2e24");
 // Teppiche
 o(quadR(4.0,8.6,1,1),C(M.t(X(7.6),FY+.022,Z(2.65)),M.rx(-Math.PI/2),M.rz(Math.PI/2)),[1,1,1],{tex:rugG});
 o(quadR(3.3,3.6,1,1),C(M.t(X(14.55),FY+.022,Z(2.8)),M.rx(-Math.PI/2)),[1,1,1],{tex:rugG});
 o(quadR(4.6,4.4,1,1),C(M.t(X(7.3),FY+.024,Z(11.85)),M.rx(-Math.PI/2)),[1,1,1],{tex:rugL});
 // --- Sitzplätze ---
 const seat=(kind,x,z,yaw,h,look,lab,tid)=>{SEATS.push({kind,x,z:z+DZ,yaw,h,look:[look[0],look[1],look[2]+DZ],lab,tid})};
 const lookYaw=(x,z,L)=>Math.atan2(L[0]-x,L[2]-z);
 const colR=(x,z,yaw,hw,hd,top)=>{const c=Math.abs(Math.cos(yaw)),s_=Math.abs(Math.sin(yaw)),ex=hw*c+hd*s_,ez=hw*s_+hd*c;COL.push([x-ex,x+ex,z-ez,z+ez,FY+top])};
 const armchairV=(x,z,yaw)=>{colR(x,z,yaw,.24,.24,.95);const m=C(M.t(x,FY,z),M.ry(yaw));o(G.box,C(m,M.t(0,.42,0),M.s(.58,.14,.56)),GREENV);o(G.box,C(m,M.t(0,.78,-.26),M.rx(-.1),M.s(.58,.62,.12)),GREENV);
  for(const s of[-1,1]){o(G.box,C(m,M.t(s*.3,.6,0),M.s(.08,.24,.5)),GREENV);for(const q of[-1,1])o(G.box,C(m,M.t(s*.24,.17,q*.22),M.s(.05,.34,.05)),DWOOD)}};
 const stool=(x,z,yaw,h,cush,back)=>{COL.push([x-.2,x+.2,z-.2,z+.2,FY+h+.4]);const m=C(M.t(x,FY,z),M.ry(yaw)),ph=h-.11;o(G.cyl,C(m,M.t(0,.02,0),M.s(.42,.04,.42)),BRASS);o(G.cyl,C(m,M.t(0,.04+ph/2,0),M.s(.06,ph-.04,.06)),BRASS);o(G.cyl,C(m,M.t(0,.3,0),M.s(.36,.025,.36)),BRASS);
  o(G.cyl,C(m,M.t(0,ph+.005,0),M.s(.3,.02,.3)),"#1a1a1a");o(G.cyl,C(m,M.t(0,h-.05,0),M.s(.44,.09,.44)),cush);o(G.cyl,C(m,M.t(0,h-.001,0),M.s(.4,.012,.4)),cush);
  if(back){o(G.box,C(m,M.t(0,h+.1,-.2),M.s(.04,.2,.03)),BRASS);o(G.box,C(m,M.t(0,h+.3,-.215),M.rx(-.1),M.s(.4,.26,.06)),cush)}};
 const sofa=(x,z,yaw,w,n)=>{colR(x,z,yaw,w/2-.05,.42,.85);const m=C(M.t(x,FY,z),M.ry(yaw)),D=.92;
  for(const sx of[-1,1])for(const sz of[-1,1])o(G.sph,C(m,M.t(sx*(w/2-.12),.045,sz*(D/2-.12)),M.s(.11,.09,.11)),"#2a140a");
  o(G.box,C(m,M.t(0,.19,0),M.s(w,.24,D)),LEATH,{tex:leathT});
  const cw=(w-.5)/n;for(let i=0;i<n;i++){const cx=-(w-.5)/2+cw*(i+.5);o(G.box,C(m,M.t(cx,.39,.06),M.s(cw-.02,.15,.62)),"#7a3a1e",{tex:leathT});o(G.cyl,C(m,M.t(cx,.39,.37),M.rz(Math.PI/2),M.s(.15,cw-.02,.15)),"#7a3a1e",{tex:leathT})}
  o(G.box,C(m,M.t(0,.58,-D/2+.12),M.rx(-.06),M.s(w-.1,.5,.2)),LEATH,{tex:tuftT});o(G.cyl,C(m,M.t(0,.84,-D/2+.1),M.rz(Math.PI/2),M.s(.2,w-.1,.2)),LEATH,{tex:leathT});
  for(const s of[-1,1]){o(G.box,C(m,M.t(s*(w/2-.11),.4,0),M.s(.22,.52,D)),LEATH,{tex:tuftT});o(G.cyl,C(m,M.t(s*(w/2-.1),.64,.01),M.rx(Math.PI/2),M.s(.28,D+.02,.28)),LEATH,{tex:leathT});
   o(G.cyl,C(m,M.t(s*(w/2-.1),.64,D/2+.03),M.rx(Math.PI/2),M.s(.2,.02,.2)),"#5a2612");o(G.sph,C(m,M.t(s*(w/2-.1),.64,D/2+.045),M.s(.035,.035,.02)),BRASS)}};
 // 02 Blackjack
 {const u=5.6,v=1.9,cx=X(u),cz=Z(v),m=C(M.t(cx,FY,cz));o(arcSlab(0,1.32,Math.PI,2*Math.PI,0,.78,24),m,MAH);o(arcSlab(0,1.3,Math.PI,2*Math.PI,.78,.86,24),m,[1,1,1],{tex:feltBJ});
  o(arcSlab(1.26,1.46,Math.PI,2*Math.PI,.8,.92,24),m,"#2a120a");bx(cx-1.46,cx+1.46,FY,FY+.9,cz+.001,cz+.12,MAH);bx(cx-.42,cx+.42,FY+.86,FY+.9,cz-.17,cz-.03,"#1a1a1a");
  for(let k=0;k<12;k++)o(G.cyl,C(M.t(cx-.38+k*.07,FY+.915,cz-.1),M.s(.05,.03,.05)),["#c81e1e","#1e4ec8","#111","#e9e9e9"][k%4]);bx(cx+.86,cx+1.1,FY+.86,FY+.98,cz-.2,cz-.04,"#3a1a0e");
  COL.push([cx-1.0,cx+1.0,cz-1.3,cz+.15,FY+.92]);COL.push([cx-1.45,cx+1.45,cz-.55,cz+.15,FY+.92]);TABLES.push({id:"blackjack",x:cx,z:cz+DZ});
  bx(cx-.5,cx+.5,3.0,3.1,cz-.32,cz-.18,BRASS);o(G.cyl,segM([cx-.4,3.1,cz-.25],[cx-.4,CEIL,cz-.25],.01),"#111");o(G.cyl,segM([cx+.4,3.1,cz-.25],[cx+.4,CEIL,cz-.25],.01),"#111");bx(cx-.48,cx+.48,2.985,2.995,cz-.3,cz-.2,"#fff1c8",{unlit:1});
  for(const q of[-.3,0,.3])LIGHTS.add([cx+q,2.96,cz-.25],[1,.85,.55],.5);
  for(let k=0;k<7;k++){const a=Math.PI+Math.PI*(k+1)/8,x=cx+Math.cos(a)*1.9,z=cz+Math.sin(a)*1.9,L=[cx+Math.cos(a)*.4,FY+.86,cz+Math.sin(a)*.4],y=lookYaw(x,z,L);armchairV(x,z,y);seat("chair",x,z,y,.5,L,"blackjack seat "+(k+1),"blackjack")}}
 // 03 Roulette – echter 3D-Kessel, dreht sich langsam
 const RW={x:0,y:0,z:0};
 {const u=10.1,v=2.25,cx=X(u),cz=Z(v);bx(cx-.66,cx+.66,FY,FY+.82,cz-1.3,cz+1.3,MAH);bx(cx-.7,cx+.7,FY+.82,FY+.88,cz-1.34,cz+1.34,"#2a120a");
  o(G.quad,C(M.t(cx,FY+.886,cz-.3),M.ry(Math.PI),M.rx(-Math.PI/2),M.s(1.18,1.9,1)),[1,1,1],{tex:feltR});o(G.quad,C(M.t(cx,FY+.885,cz+.8),M.rx(-Math.PI/2),M.s(1.18,.95,1)),"#0f4a2e");
  const wx=cx,wy=FY+.88,wz=cz+.78;RW.x=wx;RW.y=wy;RW.z=wz+DZ;const W=M.t(wx,wy,wz);
  o(arcSlab(.4,.5,0,Math.PI*2,0,.2,40),W,"#3b2414");o(arcSlab(.48,.515,0,Math.PI*2,.195,.215,40),W,BRASS);
  o(coneRing(.33,.115,.405,.19,40),W,"#4a2c16");o(arcSlab(.3,.335,0,Math.PI*2,.07,.115,40),W,"#2a1a0e");
  for(let k=0;k<8;k++){const a=k/8*Math.PI*2+.2;o(G.box,C(W,M.t(Math.cos(a)*.37,.16,Math.sin(a)*.37),M.ry(-a),M.rz(.5),M.s(.035,.012,.02)),BRASS)}
  for(let k=0;k<5;k++)o(G.cyl,C(M.t(cx-.5,FY+.92,cz+.1+k*.06),M.rx(Math.PI/2),M.s(.05,.05,.05)),["#c81e1e","#1e4ec8","#e9e9e9","#111","#2ea84a"][k]);
  COL.push([cx-.75,cx+.75,cz-1.4,cz+1.4,FY+.9]);TABLES.push({id:"roulette",x:cx,z:cz+DZ});
  o(G.cone,C(M.t(wx,2.95,wz),M.s(.6,.3,.6)),BRASS);o(G.cyl,segM([wx,3.1,wz],[wx,CEIL,wz],.01),"#111");LIGHTS.add([wx,2.8,wz],[1,.85,.55],.7);
  const st=(x,z,L,i)=>{const y=lookYaw(x,z,L);stool(x,z,y,.68,"#5b4a2a",1);seat("stool",x,z,y,.68,L,"roulette seat "+i,"roulette")};
  [-.75,0,.75].forEach((dz,i)=>{st(cx+1.15,cz-.3+dz,[cx,FY+.88,cz-.3+dz],i+1);st(cx-1.15,cz-.3+dz,[cx,FY+.88,cz-.3+dz],i+4)});st(cx,cz-1.85,[cx,FY+.88,cz-.6],7)}
 ROT.push({g:arcSlab(0,.3,0,Math.PI*2,.07,.085,48),m:I,c:[1,1,1],tex:wheelT});
 for(let i=0;i<37;i++){const a=i/37*Math.PI*2;ROT.push({g:G.box,m:C(M.ry(-a),M.t(.235,.1,0),M.s(.13,.03,.006)),c:hex(BRASS)})}
 ROT.push({g:arcSlab(.295,.31,0,Math.PI*2,.085,.11,48),m:I,c:hex(BRASS)});
 ROT.push({g:cylT(.5,.17,32,false),m:C(M.t(0,.115,0),M.s(.34,.06,.34)),c:hex("#6b4424")});
 ROT.push({g:G.cyl,m:C(M.t(0,.17,0),M.s(.035,.08,.035)),c:hex(BRASS)});ROT.push({g:G.sph,m:C(M.t(0,.225,0),M.s(.05,.05,.05)),c:hex(BRASS)});
 for(let k=0;k<4;k++){const a=k*Math.PI/2;ROT.push({g:G.box,m:C(M.ry(a),M.t(.06,.19,0),M.s(.12,.012,.012)),c:hex(BRASS)});ROT.push({g:G.sph,m:C(M.ry(a),M.t(.125,.19,0),M.s(.022,.022,.022)),c:hex(BRASS)})}
 // 04 Slot-Nische
 inWall(12.42,12.57,.15,1.35);
 pbx(12.6,16.18,3.05,3.35,.15,1.0,DWOOD);pbx(12.65,16.13,3.03,3.045,.2,.95,"#ffd28a",{unlit:1});
 for(let k=0;k<5;k++){const u=12.98+k*.7,v=.62,cx=X(u),cz=Z(v),m=C(M.t(cx,FY,cz),M.ry(Math.PI));
  o(G.box,C(m,M.t(0,.48,0),M.s(.62,.96,.6)),"#16101c");o(G.box,C(m,M.t(0,1.42,-.06),M.s(.62,.92,.48)),"#1c1426");o(G.box,C(m,M.t(0,2.0,-.08),M.s(.62,.24,.44)),"#241a33");
  o(G.quad,C(m,M.t(0,1.42,.19),M.rx(-.08),M.s(.5,.82,1)),[1,1,1],{tex:slotT(k),unlit:1});o(G.quad,C(m,M.t(0,2.0,.145),M.s(.56,.18,1)),[1,.75,.25],{unlit:1});
  for(const s of[-1,1])o(G.box,C(m,M.t(s*.32,1.2,.1),M.s(.02,1.4,.04)),"#a46bff",{unlit:1});o(G.box,C(m,M.t(0,.98,.24),M.rx(.3),M.s(.56,.04,.2)),"#2a2a2a");
  for(let b=0;b<4;b++)o(G.box,C(m,M.t(-.18+b*.12,1.02,.27),M.s(.07,.03,.05)),["#ff3b3b","#ffcf3a","#3bff8a","#3b9bff"][b],{unlit:1});
  LIGHTS.add([cx,1.5,cz-.2],[.6,.45,1],.55,k,.7);TABLES.push({id:"slot"+(k+1),x:cx,z:cz+DZ});
  const sx=cx,sz=Z(1.5),L=[cx,1.55,cz-.2],y=lookYaw(sx,sz,L);stool(sx,sz,y,.74,"#3a2418",1);seat("stool",sx,sz,y,.74,L,"slot machine "+(k+1),"slot"+(k+1))}
 COL.push([X(16.2),X(12.62),Z(.92),Z(.15),FY+2.1]);
 // 05 Bar
 {const cx=X(-2.5),cz=Z(9.6),a0=148.8*Math.PI/180,a1=210.3*Math.PI/180,m=M.t(cx,FY,cz);
  o(arcSlab(5.25,5.85,a0,a1,0,1.02,20),m,MAH);o(arcSlab(5.15,5.98,a0,a1,1.02,1.08,20),m,"#3b3530");o(arcSlab(5.98,6.0,a0,a1,.15,.2,20),m,BRASS);
  o(arcSlab(4.9,5.25,a0,a1,.7,.76,20),m,"#2a1a10");
  for(let i=0;i<6;i++){const a=a0+(a1-a0)*i/6,b=a0+(a1-a0)*(i+1)/6,am=(a+b)/2,r=5.55;COL.push([cx+Math.cos(am)*r-.45,cx+Math.cos(am)*r+.45,cz+Math.sin(am)*r-.5,cz+Math.sin(am)*r+.5,FY+1.08])}
  for(let k=0;k<6;k++){const a=a0+(a1-a0)*(k+.5)/6,x=cx+Math.cos(a)*6.5,z=cz+Math.sin(a)*6.5,L=[cx+Math.cos(a)*3.6,1.6,cz+Math.sin(a)*3.6],y=lookYaw(x,z,L);stool(x,z,y,.78,"#1d4a34",1);seat("barstool",x,z,y,.78,L,"bar stool "+(k+1),"bar")}
  for(const v of[8.0,11.2]){const x=X(3.3),z=Z(v);o(G.sph,C(M.t(x,2.55,z),M.s(.26,.3,.26)),"#ffe2a8",{unlit:1});o(G.cyl,segM([x,2.7,z],[x,CEIL,z],.01),"#111");LIGHTS.add([x,2.55,z],[1,.82,.5],.9)}
  TABLES.push({id:"bar",x:X(3),z:Z(9.6)+DZ})}
 {const x0=X(.85),x1=X(.3),r=R(4242),LP=[],LN=[],LU=[],LI=[];bx(x0,x1,FY,1.4,Z(13.2),Z(6.2),MAH,{tex:panelT});bx(x0-.05,x1,1.4,1.46,Z(13.2),Z(6.2),"#3b3530");COL.push([x0,x1,Z(13.2),Z(6.2),3]);
  const GLASS=[[.16,.32,.14],[.5,.26,.08],[.82,.86,.86],[.16,.24,.5],[.42,.08,.06]],LIQ=[[.25,.12,.02],[.55,.3,.05],[.85,.85,.8],[.6,.1,.05]];
  const label=(xc,yc,zc,w,h,cell)=>{const s=LP.length/3,uo=(cell%2)*.5,vo=Math.floor(cell/2)?0:.5;for(const[dz,dy,uu,vv]of[[w/2,-h/2,0,0],[-w/2,-h/2,1,0],[-w/2,h/2,1,1],[w/2,h/2,0,1]]){LP.push(xc,yc+dy,zc+dz);LN.push(-1,0,0);LU.push(uo+uu*.5,vo+vv*.5)}LI.push(s,s+1,s+2,s,s+2,s+3)};
  const bottle=(bx_,by,bz)=>{const t=Math.floor(r()*4),gc=GLASS[Math.floor(r()*GLASS.length)],lq=LIQ[Math.floor(r()*LIQ.length)],fill=.45+r()*.45,cap=r()<.5?"#1a1a1a":r()<.5?"#8a1a1a":BRASS;
   if(t===1){const w=.085,h=.17,d=.06;o(G.box,B(bx_-d/2,bx_+d/2,by,by+h,bz-w/2,bz+w/2),gc,{tr:1,a:.6});o(G.box,B(bx_-d/2+.006,bx_+d/2-.006,by+.004,by+h*fill,bz-w/2+.006,bz+w/2-.006),lq);
    o(CYL,C(M.t(bx_,by+h+.03,bz),M.s(.03,.06,.03)),gc,{tr:1,a:.6});o(CYL,C(M.t(bx_,by+h+.075,bz),M.s(.04,.035,.04)),cap);label(bx_-d/2-.003,by+h*.48,bz,w*.8,h*.5,Math.floor(r()*4));return}
   const rr=t===3?.05:t===0?.036:.04,hh=t===0?.17:t===3?.1:.2,ns=t===0?.1:.05;
   if(t===3){o(SPL,C(M.t(bx_,by+.06,bz),M.s(.12,.12,.12)),gc,{tr:1,a:.6});o(SPL,C(M.t(bx_,by+.055,bz),M.s(.1,.1*fill,.1)),lq)}
   else{o(CYL,C(M.t(bx_,by+hh/2,bz),M.s(rr*2,hh,rr*2)),gc,{tr:1,a:.6});o(CYL,C(M.t(bx_,by+.004+hh*fill/2,bz),M.s(rr*1.7,hh*fill,rr*1.7)),lq);o(SPL,C(M.t(bx_,by+hh,bz),M.s(rr*2,rr*1.3,rr*2)),gc,{tr:1,a:.6})}
   const ny=t===3?by+.11:by+hh+.02;o(CYL,C(M.t(bx_,ny+ns/2,bz),M.s(.026,ns,.026)),gc,{tr:1,a:.6});o(CYL,C(M.t(bx_,ny+ns+.015,bz),M.s(.032,.035,.032)),cap);
   if(t!==3)label(bx_-rr-.004,by+hh*.45,bz,rr*1.6,hh*.42,Math.floor(r()*4))};
  for(let j=0;j<4;j++){const v0=6.35+j*1.7;bx(x1-.08,x1-.001,1.5,3.7,Z(v0+1.5),Z(v0),"#c98d4e",{unlit:1});bx(x1-.42,x1,3.6,3.75,Z(v0+1.55),Z(v0-.05),DWOOD);for(const s of[0,1])bx(x0+.35,x1,1.5,3.7,Z(v0+(s?1.55:.05)),Z(v0+(s?1.5:-.05)),DWOOD);
   for(const y of[1.9,2.5,3.1]){bx(x1-.4,x1-.08,y-.03,y,Z(v0+1.5),Z(v0),DWOOD);bx(x1-.4,x1-.08,y-.035,y-.03,Z(v0+1.48),Z(v0+.02),"#ffd28a",{unlit:1});for(let b=0;b<8;b++)bottle(x1-.22+(r()-.5)*.06,y,Z(v0+.16+b*.17))}}
  o(mk(LP,LN,LU,LI),I,[.9,.88,.84],{tex:labelT})}
 // 06 Lounge
 {const T=[X(7.4),FY+.42,Z(11.8)];
  const sofaSeat=(u,v,yaw,w,n,lab)=>{const x=X(u),z=Z(v);sofa(x,z,yaw,w,n);for(let i=0;i<n;i++){const off=(i-(n-1)/2)*.75,sx=x+Math.cos(yaw)*off,sz=z-Math.sin(yaw)*off;seat("sofa",sx,sz,yaw,.47,T,lab)}};
  sofaSeat(9.15,11.3,Math.PI/2,2.1,2,"sofa");sofaSeat(7.5,13.6,0,2.1,2,"sofa");sofaSeat(7.3,9.95,Math.PI,1.1,1,"armchair");sofaSeat(5.55,12.8,-Math.PI/4,1.1,1,"armchair");
  o(G.cyl,C(M.t(T[0],FY+.38,T[2]),M.s(1.1,.06,.7)),"#3a1a0c");o(G.cyl,C(M.t(T[0],FY+.18,T[2]),M.s(.8,.34,.45)),"#2a120a");COL.push([T[0]-.5,T[0]+.5,T[2]-.32,T[2]+.32,FY+.42]);
  for(const[dx,dz,c]of[[-.15,0,"#eee"],[.1,.08,"#111"],[.2,-.06,"#eee"]])o(G.cyl,C(M.t(T[0]+dx,FY+.47,T[2]+dz),M.s(.05,.12,.05)),c);
  const sx=X(9.35),sz=Z(13.55);o(G.cyl,C(M.t(sx,FY+.3,sz),M.s(.45,.6,.45)),"#3a1a0c");o(G.cyl,C(M.t(sx,FY+.8,sz),M.s(.06,.4,.06)),BRASS);o(G.cone,C(M.t(sx,FY+1.1,sz),M.s(.42,.3,.42)),"#ffe2b0",{unlit:1});LIGHTS.add([sx,FY+1.05,sz],[1,.8,.5],.9)}
 {const x=X(15.2),z=Z(12.3);o(G.cyl,segM([x,3.5,z],[x,CEIL,z],.015),BRASS);o(G.cyl,C(M.t(x,3.45,z),M.s(.55,.05,.55)),BRASS);for(let k=0;k<6;k++){const a=k*Math.PI/3;o(G.sph,C(M.t(x+Math.cos(a)*.26,3.52,z+Math.sin(a)*.26),M.s(.07,.1,.07)),"#ffe8b8",{unlit:1});LIGHTS.add([x+Math.cos(a)*.26,3.52,z+Math.sin(a)*.26],[1,.85,.55],.28)}}
 // Lichter (xyz + Stärke): 0…9 innen, 10…15 außen. Kein Licht mehr in der Raummitte.
 const LT=[[X(5.6),2.9,Z(1.65),1.4],[X(10.1),2.8,Z(1.45),1.2],[X(14.55),2.9,Z(1.0),1.3],[X(3.3),2.5,Z(8),1.0],[X(3.3),2.5,Z(11.2),1.0],[X(9.35),1.5,Z(13.55),.8],[X(15.4),2.8,Z(7.6),.7],[X(15.2),3.3,Z(12.3),.9],[0,-50,0,0],[X(.6),2.4,Z(9.6),.9],
  [DC,3.55,33.1,1.6],[28.55,2.75,33.5,.55],[26.15,2.75,33.5,.55],[23.85,2.75,33.5,.55],[21.5,2.75,33.5,.55],[19.05,2.75,33.5,.55]];
 const LTF=new Float32Array(LT.map(q=>[q[0],q[1],q[2]+DZ,q[3]]).flat());
 const TXI=new Map(),bakeList=list=>{const out=[],groups=new Map();for(const q of list){if(q.tex&&!TXI.has(q.tex))TXI.set(q.tex,TXI.size);const k=(q.tex?"t"+TXI.get(q.tex):"")+"|"+[...q.c].map(v=>v.toFixed(3)).join()+"|"+(q.unlit?1:0)+(q.tr?1:0)+(q.ext?1:0)+"|"+(q.a??1);(groups.get(k)||groups.set(k,[]).get(k)).push(q)}
  for(const L of groups.values()){let P=[],N=[],U=[],Ix=[];const flush=()=>{if(Ix.length){const g=mk(P,N,U,Ix);delete g.raw;out.push({g,m:I,nm:new Float32Array([1,0,0,0,1,0,0,0,1]),c:L[0].c,tex:L[0].tex,unlit:L[0].unlit,tr:L[0].tr,a:L[0].a,ext:L[0].ext})}P=[];N=[];U=[];Ix=[]};
   for(const q of L){const r=q.g.raw,m=q.m,nm=nmat(m),vc=r.P.length/3;if(P.length/3+vc>65000)flush();const b0=P.length/3;
    for(let i=0;i<vc;i++){const x=r.P[i*3],y=r.P[i*3+1],z=r.P[i*3+2];P.push(m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14]);const a=r.N[i*3],b=r.N[i*3+1],c=r.N[i*3+2];N.push(nm[0]*a+nm[3]*b+nm[6]*c,nm[1]*a+nm[4]*b+nm[7]*c,nm[2]*a+nm[5]*b+nm[8]*c);U.push(r.Uv[i*2],r.Uv[i*2+1])}
    for(const ix of r.I)Ix.push(ix+b0)}flush()}return out};
 const DR=bakeList(CL.concat(CLT)),RB=bakeList(ROT);
 const FS2=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec3 uC,uEye,uFog;uniform vec4 uL[16];uniform sampler2D uT;uniform float uTex,uUnlit,uA,uExt;uniform vec2 uFR;varying vec3 vN,vW;varying vec2 vU;
void main(){vec4 t=uTex>.5?texture2D(uT,vU):vec4(1.);vec3 b=uC*t.rgb,N=normalize(vN),col;
 if(uUnlit>.5)col=b;else{vec3 A0=(uExt>.5?vec3(.11,.12,.17):vec3(.2,.15,.12))*(.75+.25*(N.y*.5+.5));float L=0.;
  if(uExt>.5){for(int i=10;i<16;i++){vec3 d=uL[i].xyz-vW;float dd=dot(d,d);L+=uL[i].w*(max(dot(N,d)*inversesqrt(dd),0.)*.85+.15)/(1.+dd*.28);}}
  else{for(int i=0;i<10;i++){vec3 d=uL[i].xyz-vW;float dd=dot(d,d);L+=uL[i].w*(max(dot(N,d)*inversesqrt(dd),0.)*.85+.15)/(1.+dd*.28);}}col=b*(A0+vec3(1.,.8,.58)*L);}
 float f=smoothstep(uFR.x,uFR.y,length(vW-uEye));gl_FragColor=vec4(mix(col,uFog,f),uA*t.a);}`;
 let p3=null,U3={};
 const prep=()=>{p3=gl.createProgram();gl.attachShader(p3,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p3,sh(gl.FRAGMENT_SHADER,FS2));gl.bindAttribLocation(p3,A.p,"p");gl.bindAttribLocation(p3,A.n,"n");gl.bindAttribLocation(p3,A.u,"u");gl.linkProgram(p3);
  if(!gl.getProgramParameter(p3,gl.LINK_STATUS)){console.error("casino shader",gl.getProgramInfoLog(p3));p3=false;return}
  for(const k of["uM","uVP","uN","uC","uEye","uFog","uT","uTex","uUnlit","uA","uExt","uFR","uL"])U3[k]=gl.getUniformLocation(p3,k);
  gl.useProgram(p3);gl.uniform4fv(U3.uL,LTF);gl.uniform1i(U3.uT,0);gl.uniform3fv(U3.uFog,[.07,.08,.11]);gl.uniform2fv(U3.uFR,[35,150])};
 const draw1=(q,m)=>{gl.uniformMatrix4fv(U3.uM,false,m);gl.uniformMatrix3fv(U3.uN,false,m===q.m?(q.nm||(q.nm=nmat(m))):nmat(m));gl.uniform3fv(U3.uC,q.c);gl.uniform1f(U3.uTex,q.tex?1:0);if(q.tex)gl.bindTexture(gl.TEXTURE_2D,q.tex);
  gl.uniform1f(U3.uUnlit,q.unlit?1:0);gl.uniform1f(U3.uA,q.a??1);gl.uniform1f(U3.uExt,q.ext?1:0);const g=q.g;
  gl.bindBuffer(gl.ARRAY_BUFFER,g.p);gl.vertexAttribPointer(A.p,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,g.n);gl.vertexAttribPointer(A.n,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,g.u);gl.vertexAttribPointer(A.u,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ib);gl.drawElements(gl.TRIANGLES,g.c,gl.UNSIGNED_SHORT,0)};
 const glass={g:G.box,c:[1,.86,.62],unlit:1,tr:1,a:.22},handle={g:G.box,c:hex(BRASS)},ball={g:G.sph,c:[.96,.95,.92]};
 // --- Sitzen: Ego-Perspektive aus dem Kopf, frei umsehen (begrenzt), Kamera leicht vor dem Gesicht ---
 const ST={i:-1,k:0,t0:0,e0:null,T0:null};
 const inside=(x,z)=>x>XL+.15&&x<XR-.15&&z>34.3+DZ&&z<48.2+DZ;
 const api={tables:TABLES,seats:SEATS,inFoot:(x,z)=>x>XL&&x<XR&&z>34+DZ&&z<48.5+DZ,
  roofY:(x,z)=>E0+(1-Math.max(Math.abs(x-AX)/HX,Math.abs(z-DZ-AZ)/HZ))*(AY-E0),
  seated:()=>ST.i>=0,sitK:()=>ST.k,drop:()=>ST.i>=0||ST.k>0?(.9-SEATS[Math.max(0,ST.i)].h)*ST.k:0,
  label:()=>near===-7&&api.cand>=0?"sit down · "+SEATS[api.cand].lab:"",cand:-1,
  step(dt){const want=Math.hypot(P.x-DC,P.z-34-DZ)<2.7&&P.y<2.5?1:0;DOOR.k+=(want-DOOR.k)*Math.min(1,dt*(want?5:3));const open=DOOR.k>.55;DOOR.col[0]=open?1e4:DX0;DOOR.col[1]=open?1e4:DX1;
   ST.k+=((ST.i>=0?1:0)-ST.k)*Math.min(1,dt*7)},
  near(){api.cand=-1;if(!inside(P.x,P.z)||P.y>FY+.5)return;let best=9;SEATS.forEach((s,i)=>{const d=Math.hypot(P.x-s.x,P.z-s.z)-(s.kind==="sofa"?.45:0);if(d<1.05&&d<best){best=d;api.cand=i}});if(api.cand>=0)near=-7},
  eyeOf(s){const f=[Math.sin(s.yaw),Math.cos(s.yaw)];return[s.x+f[0]*.24,FY+s.h+1.0,s.z+f[1]*.24]},
  sit(){const s=SEATS[api.cand];if(!s)return;ST.i=api.cand;ST.t0=performance.now();ST.e0=CAMV?CAMV.e.slice():null;ST.T0=CAMV?CAMV.T.slice():null;P.x=s.x;P.z=s.z;P.y=FY;P.yaw=s.yaw;P.moving=false;vy=0;FP=0;keys.clear();
   const e=api.eyeOf(s),d=[s.look[0]-e[0],s.look[1]-e[1],s.look[2]-e[2]],l=Math.hypot(...d);cy=Math.atan2(-d[0],-d[2]);cp=Math.asin(Math.max(-1,Math.min(1,-d[1]/l)));window.__cpmin=-.75},
  stand(){const s=SEATS[ST.i];ST.i=-1;window.__cpmin=undefined;const f=[Math.sin(s.yaw),Math.cos(s.yaw)],r=[f[1],-f[0]];
   const cand=(s.kind==="sofa"?[[f,.95],[f,1.3],[r,1.1],[r,-1.1]]:[[f,-.85],[f,-1.2],[r,.85],[r,-.85],[f,1.1]]).map(([d,k])=>[s.x+d[0]*k,s.z+d[1]*k]);
   const free=([x,z])=>inside(x,z)&&!COL0.some(b=>b.length>4&&b[4]>FY+.3&&x>b[0]-.42&&x<b[1]+.42&&z>b[2]-.42&&z<b[3]+.42);
   const pt=cand.find(free)||cand.find(([x,z])=>inside(x,z))||[s.x,s.z];P.x=pt[0];P.z=pt[1];P.y=FY;collide();
   if(!inside(P.x,P.z)){P.x=s.x;P.z=s.z}/* nie außerhalb des Casinos landen */cy=s.yaw+Math.PI;cp=.12;camD=3},
  key(){if(ST.i>=0){api.stand();return true}if(near===-7&&api.cand>=0){api.sit();return true}return false},
  seatStep(dt){P.moving=false;FP=0;const pe=$("prompt");pe.hidden=!!modal;pe.innerHTML=TOUCH?"":"<kbd>E</kbd>";pe.append("stand up");$("eBtn").hidden=!(TOUCH&&!modal);if(TOUCH){$("eBtn").textContent="Stand";$("flyBtn").hidden=true}ambSet(false)},
  cam(){if(ST.i<0)return null;const s=SEATS[ST.i],base=s.yaw+Math.PI;let d=Math.atan2(Math.sin(cy-base),Math.cos(cy-base));d=Math.max(-1.75,Math.min(1.75,d));cy=base+d;
   const e=api.eyeOf(s),L=[-Math.sin(cy)*Math.cos(cp),-Math.sin(cp),-Math.cos(cy)*Math.cos(cp)],T=[e[0]+L[0],e[1]+L[1],e[2]+L[2]],k=ease((performance.now()-ST.t0)/600);
   if(!ST.e0||k>=1)return{e,T};return{e:e.map((v,i)=>ST.e0[i]+(v-ST.e0[i])*k),T:T.map((v,i)=>ST.T0[i]+(v-ST.T0[i])*k)}},
  ceil:(q)=>inside(q[0],q[2])&&P.y<WH&&q[1]>CEIL-.25,
  draw(vpm,eye,t){if(p3===null)prep();if(!p3)return;const dx=eye[0]-21,dz=eye[2]-41.25-DZ;if(dx*dx+dz*dz>200*200)return;
   gl.useProgram(p3);gl.uniformMatrix4fv(U3.uVP,false,vpm);gl.uniform3fv(U3.uEye,eye);
   const k=ease(DOOR.k),dyn=[];for(const[hx,sg]of[[DX1,1],[DX0,-1]]){const W=C(M.t(hx,FY,34.02+DZ),M.ry(sg*k*1.45)),hw=(DX1-DX0)/2;dyn.push([glass,C(W,M.t(-sg*(hw-.02),1.37,0),M.s(hw-.08,2.66,.035))]);
    for(const y of[.05,2.69])dyn.push([handle,C(W,M.t(-sg*(hw-.02),y,0),M.s(hw-.04,.09,.055))]);for(const ex of[.04,hw-.03])dyn.push([handle,C(W,M.t(-sg*ex,1.37,0),M.s(.05,2.72,.055))]);dyn.push([handle,C(W,M.t(-sg*(hw-.17),1.25,-.06),M.s(.03,.8,.03))]);dyn.push([handle,C(W,M.t(-sg*(hw-.17),1.25,.06),M.s(.03,.8,.03))])}
   const WR=C(M.t(RW.x,RW.y,RW.z),M.ry(t*.55));for(const q of RB)dyn.push([q,M.mul(WR,q.m)]);
   {const a=-t*1.25;dyn.push([ball,C(M.t(RW.x+Math.cos(a)*.37,RW.y+.165,RW.z+Math.sin(a)*.37),M.s(.03,.03,.03))])}
   gl.disable(gl.BLEND);for(const q of DR)if(!q.tr)draw1(q,q.m);for(const[q,m]of dyn)if(!q.tr)draw1(q,m);
   gl.enable(gl.BLEND);gl.depthMask(false);for(const q of DR)if(q.tr)draw1(q,q.m);for(const[q,m]of dyn)if(q.tr)draw1(q,m);gl.depthMask(true);gl.disable(gl.BLEND);gl.useProgram(pr)}};
 CARBOX.push([XL-.5,XR+.5,33.3,49.1]);
 window.__cas=api;return api})(COL,CAM,LIGHTS,CARBOX);
